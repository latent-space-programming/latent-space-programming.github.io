(() => {
 'use strict';
 const root=document.querySelector('#fixed-comparison');
 if(!root)return;
 const src=new URL('.',document.currentScript.src);
 const examples={"nucleus": [{"file": "nucleus-84.dat?v=fb15d40ff7d2", "width": 256, "note": "Both baselines merge two nuclei. LSP follows the diagonal boundary more closely, though its mask still extends past the outline.", "signal": "The boundary between the two nuclei is hard to see even in the measured stain.", "iou": [0.5473, 0.553, 0.7952], "mae": [0.07824612948980936, 0.06916808934396566, 0.07001775862429954]}, {"file": "nucleus-26.dat?v=fc71f595ef09", "width": 130, "note": "The original and external masks extend too far to the right. LSP follows the measured edge more closely.", "signal": "Look at the right edge of the nucleus. The original prediction extends into the dark gap.", "iou": [0.7423, 0.7216, 0.8699], "mae": [0.08012671468398236, 0.08343807398531503, 0.07942188041529681]}], "membrane": [{"file": "membrane-21.dat?v=4af525b29bd1", "width": 290, "note": "LSP recovers the lower-right corner of the cell that both other masks miss.", "signal": "The original prediction has a bright patch near the bottom. Both programs smooth out much of the texture.", "iou": [0.4267, 0.3892, 0.7063], "mae": [0.059347654169952496, 0.057699591645880455, 0.05548492120238303]}, {"file": "membrane-51.dat?v=f556759bdfb2", "width": 234, "note": "LSP captures more of the left side of this cell, though its top edge is still too flat.", "signal": "Both programs smooth out the bright spots along the membrane.", "iou": [0.3742, 0.376, 0.6713], "mae": [0.05346457087556872, 0.03979252458976377, 0.039482703615303524]}]};
 const groups=['nucleus','membrane'];
 const methods=['CELL-Diff3D','Astra external','Astra + LSP','Measured fluorescence'];
 const find=sel=>root.querySelector(sel);
 const plots=find('.fc-images'), targetBar=find('.fc-targets'), caseBar=find('.fc-cases'), modeBar=find('.fc-modes');
 let group=0,index=0,mode=0,near=false,rev=0;
 const saved=new Map();
 function press(bar,chosen){
   [...bar.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chosen)));
 }
 function load(rec){
   if(saved.has(rec.file))return saved.get(rec.file);
   const p=fetch(new URL(rec.file,src)).then(async response=>{
     if(!response.ok)throw Error('Unavailable');
     const data=new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
     if(data.length!==11*rec.width**2)throw Error('Length');
     return data;
   }).catch(e=>{saved.delete(rec.file);throw e});
   saved.set(rec.file,p);return p;
 }
 // Warm colors indicate larger errors on the same scale for every method and crop.
const heat=Array.from({length:256},(_,k)=>{
 const stops=[[0,8,13,24],[62,80,36,60],[106,188,64,39],[166,245,156,52],[255,255,248,201]];
 const next=stops.findIndex((p,i)=>i>0&&p[0]>=k);
 const a=stops[next-1],b=stops[next],t=(k-a[0])/(b[0]-a[0]);
 return [1,2,3].map(c=>Math.round(a[c]+(b[c]-a[c])*t));
});
function draw(canvas,values,size,method,mode){
 const masks=mode===0,errors=mode===2&&method!==3;
 const n=size*size, img=values.subarray(n*method,n*(method+1)),selected=values.subarray(n*(method+4)),truth=values.subarray(n*7,n*8)
 canvas.width=size*2; canvas.height=size*2
 const ctx=canvas.getContext('2d'), buffer=ctx.createImageData(size,size), colors=buffer.data
 for(let i=0;i<n;i++){
   let v=img[i]/255;const k=i*4
   if(errors){
     const color=heat[values[n*(8+method)+i]];
     colors[k]=color[0];colors[k+1]=color[1];colors[k+2]=color[2];
   } else if(masks){
     if(selected[i]){colors[k]=22+60*v;colors[k+1]=143+72*v;colors[k+2]=151+56*v}
     else{colors[k]=8+48*v;colors[k+1]=16+54*v;colors[k+2]=26+65*v}
   } else {
     colors[k]=7+235*Math.pow(v,2.6);colors[k+1]=14+241*v;colors[k+2]=24+190*Math.pow(v,.78)
   }
   colors[k+3]=255
 }
 const layer=document.createElement('canvas');layer.width=layer.height=size
 layer.getContext('2d').putImageData(buffer,0,0)
 ctx.drawImage(layer,0,0,size*2,size*2)
 if(masks){
   ctx.beginPath()
   for(let i=0;i<n;i++){
     if(!truth[i])continue
     const x=i%size*2,y=Math.floor(i/size)*2
     if(!truth[i-1]){ctx.moveTo(x,y);ctx.lineTo(x,y+2)}
     if(!truth[i+1]){ctx.moveTo(x+2,y);ctx.lineTo(x+2,y+2)}
     if(!truth[i-size]){ctx.moveTo(x,y);ctx.lineTo(x+2,y)}
     if(!truth[i+size]){ctx.moveTo(x,y+2);ctx.lineTo(x+2,y+2)}
   }
   ctx.lineCap='round';ctx.strokeStyle='#ffca63';ctx.lineWidth=Math.max(2,size*.015);ctx.stroke()
 }
}

 function show(){
   const version=++rev;
   const masks=mode===0,errors=mode===2;
   const rec=examples[groups[group]][index];
   press(targetBar,group);press(caseBar,index);press(modeBar,mode);
   root.querySelectorAll('.fc-scores').forEach((section,i)=>section.hidden=i!==group);
   find('.fc-keys').hidden=!masks;
   find('.fc-scale').hidden=!errors;
   find('.fc-label').textContent=group?'Membrane examples':'Nuclei examples';
   find('.fc-note').textContent=errors?'Brighter areas show larger differences from the measured stain.':masks?rec.note:rec.signal;
   find('.fc-detail').textContent=errors?'Mean absolute error (MAE) reflects this crop at three depths after matching brightness and contrast. Lower is better.':masks?'Overlap measures the intersection over union of the predicted and reference masks for this object.':'Each panel shows the brightest signal across the same three depths. All predictions share a scale. The measured image uses its own intensity range.';
   if(!near)return;
   if(plots.dataset.sample!==rec.file){
     plots.dataset.sample=rec.file;
     plots.replaceChildren(); plots.setAttribute('aria-busy','true');
   }
   load(rec).then(data=>{
     if(rev!==version)return;
     const tiles=methods.map((name,j)=>{
       const tile=document.createElement('div');
       const title=document.createElement('b');title.textContent=j===3?'Measured':name;
       const canvas=document.createElement('canvas');
       canvas.setAttribute('role','img');
       const score=j===3?'Reference':errors?'MAE '+rec.mae[j].toFixed(4):Math.round(100*rec.iou[j])+'% overlap';
       canvas.setAttribute('aria-label',name+(masks||errors?' · '+score:' · fluorescence'));
       draw(canvas,data,rec.width,j,mode);
       tile.append(title,canvas);
       if(masks||errors){
         const caption=document.createElement('span');
         caption.textContent=score;
         tile.append(caption);
       }
       return tile;
     });
     plots.replaceChildren(...tiles);plots.setAttribute('aria-busy','false');
   }).catch(()=>{
     if(rev!==version)return;
     delete plots.dataset.sample;
     const retry=document.createElement('button');retry.type='button';
     retry.textContent='Couldn’t load the example. Try again';retry.onclick=show;
     plots.replaceChildren(retry);plots.setAttribute('aria-busy','false');
   });
 }
 function wire(bar,action){
   [...bar.children].forEach((btn,i)=>btn.onclick=()=>{action(i);near=true;show()});
 }
 wire(targetBar,i=>{if(i!==group)index=0;group=i});
 wire(caseBar,i=>index=i);
 wire(modeBar,i=>mode=i);
 show();
 const io=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){io.disconnect();near=true;show()}
 },{rootMargin:'600px'});
 io.observe(root);
})();
