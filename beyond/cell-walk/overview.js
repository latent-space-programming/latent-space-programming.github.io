(() => {
 'use strict';
 const root=document.querySelector('#staining-task');
 if(!root)return;
 const base=new URL('.',document.currentScript.src);
 const groups=[[1, 5, "volume-1.dat?v=f2cc96b2064d"], [6, 10, "volume-6.dat?v=10a8b5f3e793"], [11, 15, "volume-11.dat?v=984a01e8fca4"], [16, 20, "volume-16.dat?v=3624b8ff54b1"], [21, 21, "volume-21.dat?v=25f693ca6873"], [22, 25, "volume-22.dat?v=ddef5debfa06"], [26, 30, "volume-26.dat?v=3c03c3c5cb29"], [31, 35, "volume-31.dat?v=95723a6b44fe"], [36, 40, "volume-36.dat?v=78b63f6cb043"]];
 const find=sel=>root.querySelector(sel);
 const buttons=[...root.querySelectorAll('.switchBar button')];
 const plots=find('.st-view'),images=[...plots.querySelectorAll('canvas')],caption=find('.st-caption');
 const slider=find('#st-depth'),output=find('output'),retry=find('.st-retry');
 const cache=new Map();
 const channels=['nuclei','cell membranes'];
 const captions=['Nuclei appear as bright ovals.', 'Membranes trace the edges of the same cells.'];
 const pixels=256*256;
 let target=0,version=0;
 function plot(c,v,k){
  const g=c.getContext('2d'),im=g.createImageData(c.width,c.height);
  for(let j=0;j<v.length;j++){
   const l=v[j]/255,q=4*j;
   im.data[q]=k?7+235*l**2.6:v[j];
   im.data[q+1]=k?14+241*l:v[j];
   im.data[q+2]=k?24+190*l**.78:v[j];im.data[q+3]=255;
  }
  g.putImageData(im,0,0);
 }
 function load([start,end,name]){
   if(cache.has(start))return cache.get(start);
   const pending=fetch(new URL(name,base)).then(async response=>{
     if(!response.ok)throw Error('Missing depth data');
     const bytes=new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
     if(bytes.length!==(end-start+1)*pixels*5)throw Error('Incomplete depth data');
     return bytes;
   }).catch(err=>{cache.delete(start);throw err});
   cache.set(start,pending);
   return pending;
 }
 function groupFor(z){return groups.find(([a,b])=>z>=a&&z<=b)}
 async function draw(){
   const current=++version,z=Number(slider.value);
   const group=groupFor(z);
   output.textContent=z+' / 40';
   slider.style.setProperty('--pos',(z-1)/39*100+'%');
   slider.setAttribute('aria-valuetext','Slice '+z+' of 40');
   retry.hidden=true;
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===target)));
   plots.setAttribute('aria-busy','true');
   try{
     const data=await load(group);
     if(current!==version)return;
     const names=['Phase microscopy input','CELL-Diff3D prediction for '+channels[target],'Measured fluorescence (ground truth) for '+channels[target]];
     [0,1+target*2,2+target*2].forEach((k,i)=>{
       const pos=((z-group[0])*5+k)*pixels;
       plot(images[i],data.subarray(pos,pos+pixels),i);
       images[i].setAttribute('aria-label',names[i]+', slice '+z+' of 40');
     });
     plots.setAttribute('aria-busy','false');
     caption.textContent=captions[target];
   }catch(err){
     if(current!==version)return;
     retry.hidden=false;
     plots.setAttribute('aria-busy','false');
     for(const image of images){image.getContext('2d').clearRect(0,0,256,256);image.setAttribute('aria-label','Slice unavailable')}
   }
 }
 function primeDepth(){
   // Only the opening slice loads with the article. Fetch adjacent depths on demand.
   const z=Number(slider.value);
   for(const i of [z-1,z+1])if(i>0&&i<=40)load(groupFor(i)).catch(()=>{});
 }
 slider.addEventListener('pointerdown',primeDepth);
 slider.oninput=()=>{draw();primeDepth()};
 buttons.forEach((btn,i)=>btn.onclick=()=>{target=i;draw()});
 retry.onclick=draw;
 root.hidden=false;
 const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){observer.disconnect();draw()}
 },{rootMargin:'650px'});
 observer.observe(root);
})();
