// Four aligned ribbon meshes are loaded only when a step displays a structure.
// The selectable pair vectors are illustrations, separate from the measured scores.
(() => {
  'use strict';
  const style = `
    .work {grid-template-columns:minmax(0,1.35fr) minmax(285px,1fr)}
    .pair-more summary {list-style:revert;display:list-item;min-height:0;padding:0}
    .pair-more summary::before {content:none}
    .pair-drawing {aspect-ratio:460/248}
    .pair-load {text-align:center;margin:12px 0;color:var(--ink2);font-size:14px}
    .pair-load button {font-weight:600;color:var(--accent);text-decoration:underline}
    @container(max-width:705px) {
      .work {grid-template-columns:minmax(0,1fr)}
      #explore:not(:empty) {margin:0}
      #instruction+#explore {grid-row:2}
      #media {grid-row:3}
    }
    .pair-view {display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;font-size:clamp(12px,1.7cqw,14px);font-weight:590}
    .pair-view figure {min-width:0}
    .pair-view figcaption {color:var(--ink2)}
    .pair-view .pair-pdb {color:inherit;font-size:.89em;font-weight:500;text-underline-offset:.18em;text-decoration-color:var(--muted);margin-left:.15em}
    .pair-view .pair-pdb:hover {color:var(--accent)}
    .pair-view .pair-result figcaption {line-height:1.2;min-height:1.4em;display:grid;place-content:center}
    .pair-view figcaption {overflow-wrap:anywhere}
    .pair-view .pair-protein {cursor:grab;touch-action:none;user-select:none}
    .pair-view .pair-protein:active {cursor:grabbing}
    .pair-rotate {display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:3px 12px;margin-top:5px;font-size:12.5px;color:var(--ink2)}
    .pair-rotate button {border:0;background:none;font:inherit;font-weight:570;color:var(--accent);padding:3px;text-decoration:underline;text-underline-offset:3px}
    .pair-more {font-size:13px;line-height:1.5;color:var(--ink2);margin-top:15px}
    .pair-more summary {font-size:13px;cursor:pointer;color:var(--accent);font-weight:550}
    .pair-more div {margin-top:6px}
    .pair-more a {color:inherit;text-underline-offset:2px}
    .pair-view .pair-result:last-child figcaption {color:#116b9d}
    @media(prefers-color-scheme:dark){.pair-view .pair-result:last-child figcaption {color:#68c9f8}}
    :host([data-theme=dark]) .pair-view .pair-result:last-child figcaption {color:#68c9f8}
    :host([data-theme=light]) .pair-view .pair-result:last-child figcaption {color:#116b9d}
    @container(max-width:385px){.pair-view .pair-result figcaption {min-height:2.45em}.pair-rotate {font-size:11.5px;gap:2px 5px}}
    .pair-view .pair-protein {isolation:isolate}
    .pair-view .pair-protein .reference {mix-blend-mode:plus-lighter}
    .pair-labels span:last-child {text-align:right}
    .pair-help {line-height:1.4}
    .pair-slider {cursor:ew-resize}
    .pair-protein {position:relative;aspect-ratio:1}
    .pair-view canvas {width:100%;height:100%;display:block}
    .pair-view .reference {position:absolute;inset:0}
    .pair-view b {font-weight:590;font-variant-numeric:tabular-nums}
    .pair-legend {font-size:13px;line-height:1.45;color:var(--muted);margin:9px auto 0;text-align:center}
    .pair-drawing {display:block;width:100%;max-width:485px;margin:auto;font:540 16px var(--sans);fill:var(--ink2);text-anchor:middle}
    .pair-drawing .selected {fill:var(--accent);font-weight:650}
    .pair-drawing .number {font-variant-numeric:tabular-nums}
    .pair-drawing .guide {fill:none;stroke:var(--fire);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    .pair-help {display:block;font-size:14px;font-weight:550;color:var(--ink2);margin-top:16px}
    .pair-slider {width:100%;display:block;margin:6px 0 2px}
    .pair-labels {display:flex;justify-content:space-between;color:var(--ink2);font-size:13px;gap:15px}
    #explore .pair-link {display:inline-block;margin-top:16px;color:var(--accent);font-size:14px;font-weight:560}
    @container(max-width:705px) {
      .pair-view {max-width:425px;margin:auto}
      .pair-drawing {max-width:410px}
      .pair-help {margin-top:10px}
      .pair-legend {font-size:12px}
    }


    #explore .pair-link {text-underline-offset:3px;line-height:1.45;text-wrap:pretty;}
    .cap-note {display:flex;gap:7px;align-items:center;justify-content:center;font-size:13px;color:var(--ink2);margin-top:4px}
    .cap-note::before {content:'';width:10px;height:10px;background:#e87d21;border-radius:50%}
    .scores {width:100%;border-collapse:collapse;font-size:14px;line-height:1.35;font-variant-numeric:tabular-nums;color:var(--ink2);margin-top:14px}
    .scores th,.scores td {border-bottom:1px solid var(--rule);padding:8px 7px;text-align:right}
    .scores th {font-weight:550}
    .scores th:first-child {text-align:left;padding-left:0}
    .scores td {width:23%}
    .scores strong {color:var(--accent);font-weight:700}
    .scores td.best {background:var(--soft)}
    .scores thead th {font-size:13px}
    .pair-controls {margin:15px auto 0}
    .pair-controls .choice {margin:6px 0 3px}
    .pair-controls .choice button {padding:6px 4px}
    .pair-controls .pair-help {margin:0}
    .pair-controls .pair-slider {margin:4px 0 0}
    .pair-rotate + .pair-controls {max-width:425px}
    @container(max-width:705px){
      .scores {font-size:13px;margin-top:10px}
      .scores th,.scores td {padding:6px 5px}
      .pair-controls {margin-top:12px}
      .pair-controls .choice {margin-top:4px}
      .pair-more {margin-top:10px}
    }
  `;
  const labels = {"open": "Open", "closed": "Closed", "start": "Starting prediction", "edited": "After Astra’s edit"};
  const captions = [
    "Experimental structures of β-phosphoglucomutase (βPGM)",
    "A simplified grid with example values",
    "The numbers are illustrative. Orange marks the changes.",
    "Same sequence, seed (0) and model weights",
    "The experimental structure is shown in purple."
  ];
  const lesson = {
    title: "What did Astra edit inside ESMFold2?",
    model: 'ESMFold2',
    stages: ["Task", "Pair representation", "Latent program", "Result", "Evaluation"],
    source: '',
    steps: [
      ["chain", "βPGM", "Predicting the open form of βPGM", "The part of βPGM shown in orange acts like a lid. In the open form, this <strong>cap</strong> swings away from the rest of the protein. ESMFold2 can predict both shapes but has no built-in control for choosing between them. We asked Astra to steer it toward the open form."],
      ["pairGrid", "Pairs", "Reading the grid", "Amino acids far apart in the sequence can end up side by side when the protein folds. In ESMFold2’s <strong>pair representation</strong>, the row and column identify a pair of positions. Each cell holds 256 numbers describing that pair."],
      ["pairEdit", "Edit", "Where Astra made the edit", "ESMFold2 uses a <strong>diffusion head</strong> to turn its internal features into a 3D structure. Astra changed some of the pair features inside this part of the model, before it generated the coordinates."],
      ["fold", "Prediction", "The cap moves outward", "ESMFold2’s first prediction looked closed. After the edit, the cap sits farther from the core. Astra chose this prediction from three attempts without seeing the experimental structures or TM-scores."],
      ["review", "Compare", "Which shape is closer?", "The <strong>TM-score</strong> measures how closely a prediction matches the experimental structure. Higher is better. Against the open form of βPGM, the score rose from <strong>0.76552</strong> to <strong>0.79968</strong>."]
    ]
  };
  const art = {
    review: '<rect x="5" y="12" width="44" height="56" rx="2"/><rect x="61" y="12" width="44" height="56" rx="2"/><path d="M15 52 28 39 40 49M70 41 79 50 97 30" stroke-width="3"/><circle cx="34" cy="28" r="4"/>',
    chain: '<path d="M12 50L33 22 57 49 79 20 99 48" stroke-width="3"/>' +
      [[12,50],[33,22],[57,49],[79,20],[99,48]].map(([x,y]) =>
        `<circle cx="${x}" cy="${y}" r="8" fill="var(--bg)" stroke-width="2.5"/>`).join(''),
    pairGrid: '<rect x="22" y="6" width="68" height="68" rx="3"/><path d="M22 23H90M22 40H90M22 57H90M39 6V74M56 6V74M73 6V74"/><path d="M56 23h17v17H56z" fill="currentColor"/>',
    pairEdit: '<rect x="11" y="10" width="88" height="18" rx="3"/><rect x="11" y="53" width="88" height="18" rx="3"/><path d="M33 10v18M55 10v18M77 10v18M33 53v18M55 53v18M77 53v18M55 31v17m-8-7 8 7 8-7"/><path d="M33 53h22v18H33zM77 53h22v18H77z" fill="currentColor"/>',
    fold: '<path d="M17 55C-5 17 71 -9 61 24S9 48 36 66 106 59 93 25 29 30 57 47 95 38 94 65" stroke-width="5" stroke-linecap="round"/>'
  };

  // Toy values explain the layout. These are not saved βPGM activations.
  const examples = [
    {pair:[2,5], before:['0.2','−0.6','0.1'], after:['0.5','−0.6','−0.3']},
    {pair:[1,3], before:['−0.4','0.3','0.7'], after:['−0.4','0.1','0.8']},
    {pair:[4,6], before:['0.6','0.2','−0.8'], after:['0.3','0.4','−0.8']}
  ];
  const label = (x,y,text,cls='') => `<text x="${x}" y="${y}" class="${cls}">${text}</text>`;
  const drawing = (alt,content) => `<svg class="pair-drawing" viewBox="0 0 460 248" role="img" aria-label="${alt}">${content}</svg>`;
  function grid({pair:[row,col],before}) {
    const x = n => 23 + 31*n, y = n => 23 + 31*n;
    let cells='';
    for(let i=1;i<=6;i++){
      cells+=label(18,y(i)+5,i,i===row?'selected':'')+label(x(i),23,i,i===col?'selected':'');
      for(let j=1;j<=6;j++){
        const color = i===row && j===col ? 'var(--fire)' : i===row || j===col ? 'var(--soft)' : 'var(--sunk)';
        cells+=`<rect x="${x(j)-14}" y="${y(i)-14}" width="28" height="28" rx="3" fill="${color}"/>`;
      }
    }
    const target=x(col)+5;
    return drawing(`Row ${row} and column ${col} identify a single feature vector.`,
      cells + `<path d="M${target} ${y(row)} H235 V124 H261 m-6 -6 6 6 -6 6" class="guide"/>`+
      label(362,79,`Positions ${row} and ${col}`,'selected')+
      `<rect x="273" y="102" width="178" height="44" rx="6" fill="var(--soft)"/>`+
      label(362,129,'[ '+before.join(', ')+', … ]','selected number')+label(362,177,'Pair features'));
  }
  function edit({pair:[row,col],before,after}) {
    const list = (y,values) => [...values,'…'].map((n,i)=>{
      const hot=values===after && before[i]!==after[i];
      return `<rect x="${78+i*77}" y="${y}" width="73" height="42" rx="4" fill="${hot?'var(--soft)':'var(--sunk)'}"/>`+
        label(114.5+i*77,y+27,n,hot?'number selected':'number');
    }).join('');
    return drawing(`Example only. Two values in the vector for positions ${row} and ${col} change.`,
      label(230,24,`Features for positions ${row} and ${col}`)+
      list(42,before)+
      '<path class="guide" d="M230 94v50 m-6-6 6 6 6-6"/>'+
      label(300,124,'Example edit','selected')+
      list(155,after)+
      label(230,230,'Updated features'));
  }
  // Rigid, core-aligned ribbon meshes. The same rotation applies to both panes and the overlay.
  function sharedView(scope, media, options){
    const names=['open','closed','start','edited'], tones=['reference','reference','original','open'];
    const ring=14, zoom=1, protein={width:0,height:0,n:0};
    const dark=matchMedia('(prefers-color-scheme:dark)');
    const theme=scope.host || document.documentElement;
    const isDark=()=>theme.dataset.theme?theme.dataset.theme==='dark':dark.matches;
    let data=[],matrix=identity(),panels=[],raf=0,fast=false,held=null;
    function identity() { return [1,0,0, 0,1,0, 0,0,1]; }
    // Each cross section has 14 vertices. Vertex records are 12 bytes long.
    function decode(buffer,offset,n){
      const p=new Int16Array(buffer,offset,n*6), norm=new Int8Array(buffer,offset,n*12);
      const raw=new Uint8Array(buffer,offset,n*12), v=new Float32Array(n*8);
      for(let i=0;i<n;i++){
        const j=i*8;
        for(let d=0;d<3;d++){
          v[j+d]=p[i*6+d]/512;
          v[j+3+d]=norm[i*12+6+d]/127;
        }
        v[j+6]=.18+.82*(raw[i*12+9]/255)**3;
        v[j+7]=raw[i*12+10]/255;
      }
      // Also keep a lighter, seven-sided ribbon for pointer motion and spin.
      const preview=new Float32Array(n*4);
      for (let i=0;i<n;i+=2) {
        for (let d=0;d<8;d++) preview[i*4+d]=v[i*8+d];
      }
      return {v,preview};
    }
    function rotate(x,y){
      const cy=Math.cos(x),sy=Math.sin(x),cx=Math.cos(y),sx=Math.sin(y);
      for(let j=0;j<3;j++){
        const a=matrix[j],b=matrix[3+j],c=matrix[6+j];
        const z=c*cy-a*sy;
        matrix[j]=a*cy+c*sy;
        matrix[3+j]=b*cx+z*sx;
        matrix[6+j]=z*cx-b*sx;
      }
    }
    // The panes share a camera. Fit the union of their projected extents
    // at 1x, including when a long axis swings toward the edge of a panel.
    function cameraBounds() {
      let horizontal=protein.width/2, vertical=protein.height/2;
      const m=matrix;
      for (const {v} of data) {
        for (let i=0;i<v.length;i+=8*7) {
          const x=v[i],y=v[i+1],z=v[i+2];
          horizontal=Math.max(horizontal,Math.abs(m[0]*x+m[1]*y+m[2]*z)+3);
          vertical=Math.max(vertical,Math.abs(m[3]*x+m[4]*y+m[5]*z)+3);
        }
      }
      return [horizontal*2,vertical*2];
    }
    const scratch=document.createElement('canvas').getContext('2d');
    function makeRenderer(canvas){
      const ctx=canvas.getContext('2d');
      let q=new Float32Array(0);
      let image,depth,pixels,w,h;
      // Barycentric shading with a depth buffer, so loops occlude correctly.
      function triangle(i,j,k){
        const ax=q[i],ay=q[i+1], bx=q[j],by=q[j+1],cx=q[k],cy=q[k+1];
        const ex=bx-ax,ey=by-ay,fx=cx-ax,fy=cy-ay;
        const area=ex*fy-ey*fx;
        if(Math.abs(area)<.002)return;
        const lo=Math.max(0,Math.ceil(Math.min(ax,bx,cx)));
        const hi=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)));
        const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy)));
        const y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
        for(let y=y0;y<=y1;y++){
          let pt=y*w+lo;
          for(let x=lo;x<=hi;x++,pt++){
            const u=((x-ax)*fy-(y-ay)*fx)/area;
            if(u<-.0001||u>1.0001)continue;
            const v=(ex*(y-ay)-ey*(x-ax))/area,t=1-u-v;
            if(v<-.0001||t<-.0001)continue;
            const z=t*q[i+2]+u*q[j+2]+v*q[k+2];
            if(z<=depth[pt])continue;
            depth[pt]=z;
            const a=4*pt;
            pixels[a]=t*q[i+3]+u*q[j+3]+v*q[k+3];
            pixels[a+1]=t*q[i+4]+u*q[j+4]+v*q[k+4];
            pixels[a+2]=t*q[i+5]+u*q[j+5]+v*q[k+5];
            pixels[a+3]=255;
          }
        }
      }
      return function render(mesh,tone,quick,mark,bounds){
        const width=canvas.clientWidth,height=canvas.clientHeight;
        if(!width||!height)return;
        const scale=Math.min(quick?1.4:Math.max(devicePixelRatio,3), (quick?640:1640)/Math.max(width,height));
        const dark=isDark(), rgb=palette[tone][dark?1:0];
        const W=Math.round(width*scale),H=Math.round(height*scale);
        // Downsample explicitly to avoid aliasing thin ribbons at noninteger pixel ratios.
        const dpr=quick ? scale : Math.min(Math.max(devicePixelRatio,2),scale);
        const outW=Math.round(width*dpr), outH=Math.round(height*dpr);
        if (canvas.width!==outW) canvas.width=outW;
        if (canvas.height!==outH) canvas.height=outH;
        if(w!==W||h!==H){
          w=W;h=H;
          image=ctx.createImageData(w,h);pixels=image.data;depth=new Float32Array(w*h);
        }
        const s=zoom*Math.min(w/bounds[0],h/bounds[1]),m=matrix;
        const v=quick?mesh.preview:mesh.v, sides=quick?ring/2:ring;
        if (q.length<6*protein.n) q=new Float32Array(6*protein.n);
        pixels.fill(0);depth.fill(-Infinity);
        for(let i=0,j=0;i<v.length;i+=8,j+=6){
          const x=v[i],y=v[i+1],z=v[i+2],a=v[i+3],b=v[i+4],d=v[i+5];
          q[j]=w*.5+s*(m[0]*x+m[1]*y+m[2]*z);
          q[j+1]=h*.5-s*(m[3]*x+m[4]*y+m[5]*z);
          const dz=q[j+2]=m[6]*x+m[7]*y+m[8]*z;
          let nx=m[0]*a+m[1]*b+m[2]*d,ny=m[3]*a+m[4]*b+m[5]*d,nz=m[6]*a+m[7]*b+m[8]*d;
          if(nz<0){nx=-nx;ny=-ny;nz=-nz}
          const ao=v[i+6],lobe=v[i+7];
          const key=Math.max(0,.29+.71*(-.51*nx+.69*ny+.51*nz));
          const bounce=Math.max(0,.07+.83*(.52*nx-.78*ny+.34*nz));
          const rim=Math.max(0,.81*nx+.52*ny-.18*nz)**2,edge=(1-nz)**2;
          let spec=Math.max(0,-.277*nx+.466*ny+.84*nz);
          spec*=spec;spec*=spec;spec*=spec;spec*=spec;
          let cool=Math.max(0,.555*nx+.581*ny+.595*nz);
          cool*=cool;cool*=cool;cool*=cool;
          const fog=Math.min(1,Math.max(0,.43+dz*.027));
          const light=(.38+.60*key+.20*bounce+.22*rim+.05*edge)*(.57+.50*fog)*ao;
          const gloss=(.16*spec+.24*spec*spec*spec+.3*cool+.21*edge+.46*rim)*ao*(.46+.54*fog);
          // Use the cap mask already stored on each of the collaborator’s meshes.
          const capWeight=mark?lobe:0;
          const capColor=palette.cap[dark?1:0];
          const fade=(1-lobe)*.26;
          for(let d=0;d<3;d++){
            const baseColor=rgb[d]+(251-rgb[d])*fade;
            const albedo=baseColor+(capColor[d]-baseColor)*capWeight;
            q[j+3+d]=albedo*light+225*gloss+(dark?12:5);
          }
        }
        for(let a=0;a<v.length/8-sides;a++){
          const i=a*6,j=(a%sides===sides-1?a+1-sides:a+1)*6;
          triangle(i,j,j+sides*6);triangle(j+sides*6,i+sides*6,i);
        }
        if (w===outW && h===outH) ctx.putImageData(image,0,0);
        else {
          if (scratch.canvas.width!==w) scratch.canvas.width=w;
          if (scratch.canvas.height!==h) scratch.canvas.height=h;
          scratch.putImageData(image,0,0);
          ctx.save();
          ctx.imageSmoothingQuality='high';
          ctx.globalCompositeOperation='copy';
          ctx.drawImage(scratch.canvas,0,0,outW,outH);
          ctx.restore();
        }
      };
    }
    const palette = {
      cap:[[242,128,29],[255,159,53]],
      original:[[146,158,177],[191,201,218]],
      open:[[58,165,228],[78,185,250]],
      closed:[[237,142,54],[255,168,64]],
      reference:[[156,94,226],[175,121,250]]
    };

    function show(quick=false) {
      fast=quick;
      if(!raf && panels.length) raf=requestAnimationFrame(()=>{
        raf=0;
        if(!panels.length||!media.isConnected)return;
        const bounds=cameraBounds();
        const markCap=!media.querySelector("canvas.reference");
        panels.forEach(({draw,index})=>draw(data[index],tones[index],fast,markCap,bounds));
      });
    }
    function move(x,y){
      rotate(x,y);
      show(true);
    }
    function reset(){
      matrix=identity();
      show();
    }
    const resize=new ResizeObserver(()=>show());
    const themeChange=new MutationObserver(()=>show());
    themeChange.observe(theme,{attributes:true,attributeFilter:['data-theme']});
    dark.addEventListener('change',()=>show());
    let pending;
    async function loadMeshes(){
      // Each of the four meshes has 760 cross sections of 14 twelve-byte vertices.
      const response=await fetch(options.image('bpgm.bin'));
      if(!response.ok)throw Error('Could not load the βPGM structures');
      const buffer=await response.arrayBuffer();
      const n=760*ring, stride=n*12;
      if(buffer.byteLength!==names.length*stride)throw Error('Incomplete βPGM geometry');
      protein.n=n;
      data=names.map((_,i)=>decode(buffer,i*stride,n));
    }
    return function bind(){
      resize.disconnect();
      held=null;
      media.querySelectorAll('.pair-rotate,.pair-load').forEach(node=>node.remove());
      panels=[];
      const panes=media.querySelectorAll('.pair-protein');
      if(!panes.length)return;
      if(!data.length){
        const notice=document.createElement('div');
        notice.className='pair-load';
        notice.setAttribute('role','status');
        notice.textContent='Loading structures…';
        media.append(notice);
        if(!pending)pending=loadMeshes();
        pending.then(()=>{
          if(media.contains(notice))bind();
        },()=>{
          pending=null;
          if(!media.contains(notice))return;
          notice.innerHTML='Could not load the structures. <button type="button">Retry</button>';
          notice.querySelector('button').onclick=bind;
        });
        return;
      }
      media.insertAdjacentHTML('beforeend','<div class="pair-rotate"><span>Drag either structure to rotate both</span><button type="button">Reset view</button></div>');
      media.querySelector('.pair-rotate button').onclick=reset;
      for(const pane of panes){
        pane.querySelectorAll('canvas').forEach(canvas=>panels.push({draw:makeRenderer(canvas),index:names.indexOf(canvas.dataset.mesh)}));
        pane.onpointerdown=e=>{
          if(!e.isPrimary||e.button!==0||held)return;
          held={x:e.clientX,y:e.clientY,id:e.pointerId};
          pane.setPointerCapture(e.pointerId);
        };
        pane.onpointermove=e=>{
          if(!held||held.id!==e.pointerId)return;
          move((e.clientX-held.x)*.013,(held.y-e.clientY)*.013);
          held.x=e.clientX;held.y=e.clientY;
        };
        pane.onpointerup=pane.onpointercancel=pane.onlostpointercapture=e=>{
          if(held?.id===e.pointerId){held=null;show()}
        };
        pane.onkeydown=e=>{
          const delta={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowDown:[0,-.18],ArrowUp:[0,.18]}[e.key];
          if(!delta&&e.key!=='Home')return;
          e.preventDefault();e.stopPropagation();
          if(delta){rotate(...delta);show()}else reset();
        };
        resize.observe(pane);
      }
      show();
    };
  }

  function mount(scope, options) {
    const css=document.createElement('style');
    css.textContent=style;
    scope.append(css);
    const more=document.getElementById('protein-folding')?'#protein-folding':'https://latent-space-programming.github.io/#protein-folding';
    let current=0;
    const note=()=>`<div class="pair-legend">${captions[current]}</div>`;
    const media=scope.getElementById('media'), explore=scope.getElementById('explore');
    let selected=0, blend=45, ref='open';
    const pdb={open:'2WFA',closed:'2WF5'};
    const refLink=id=>pdb[id]?` <a class="pair-pdb" aria-label="View ${pdb[id]} in the Protein Data Bank" href="https://www.rcsb.org/structure/${pdb[id]}" target="_blank" rel="noopener noreferrer">${pdb[id]}</a>`:'';
    const bind=sharedView(scope,media,options);
    const descriptions={
      open:'Open βPGM, with its cap raised away from the core.',
      closed:'Closed βPGM, with its cap near the core.',
      start:'The cap in the starting prediction is close to the core.',
      edited:'The cap moves outward after the pair edit.'
    };
    const image=(id,other=false)=>`<canvas aria-hidden="true" data-mesh="${id}" ${other?'class="reference"':''}></canvas>`;
    const protein=(id,overlay=false)=>`<figure class="${pdb[id]?'pair-source':'pair-result'}"><figcaption>${labels[id]}${refLink(id)}</figcaption>
        <div class="pair-protein" role="group" tabindex="0" aria-label="${descriptions[id]} Arrow keys rotate both structures. Home resets the view.">${image(id)}${overlay?image(ref,true):''}</div></figure>`;
    function showPair(){
      media.innerHTML=grid(examples[selected])+note();
      explore.querySelector('output').textContent='Choose a pair of sequence positions.';
      explore.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selected)));
    }
    return step=>{
      current=step;
      explore.replaceChildren();
      if(step===0){
        media.innerHTML=`<div class="pair-view">${protein('open')}${protein('closed')}</div>`+
          note()+'<div class="cap-note">Cap</div>';
        explore.innerHTML=`<a class="pair-link" href="${more}">See examples of steering toward both open and closed forms&nbsp;→</a><details class="pair-more"><summary>About the experimental structures</summary><div>Both reference chains differ from the input sequence at positions 125 and 206. The closed structure ends at position 218. For comparison, the viewer shows positions 1–218 in all four structures, aligned on the core.</div></details>`;
      }else if(step===1){
        explore.innerHTML='<output class="pair-help"></output><div class="choice" role="group" aria-label="Example positions">'+
          examples.map(({pair:[a,b]})=>`<button type="button">${a} and ${b}</button>`).join('')+'</div>';
        explore.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{selected=i;showPair()});
        showPair();
      }else if(step===2){
        media.innerHTML=edit(examples[selected])+note();
      }else if(step===3){
        media.innerHTML=`<div class="pair-view">${protein('start')}${protein('edited')}</div>`+
          note()+'<div class="cap-note">Cap</div>';
      }else{
        media.innerHTML=`<div class="pair-view">${protein('start',true)}${protein('edited',true)}</div>`+note();
        explore.innerHTML=`
          <table class="scores">
            <thead><tr><th scope="col">TM-score</th><th scope="col">Open</th><th scope="col">Closed</th></tr></thead>
            <tbody>
              <tr><th scope="row">${labels.start}</th><td>0.76552</td><td class="best"><strong>0.96166</strong></td></tr>
              <tr><th scope="row">${labels.edited}</th><td class="best"><strong>0.79968</strong></td><td>0.77834</td></tr>
            </tbody>
          </table>
          <div class="pair-controls">
            <div class="pair-help">Experimental overlay</div>
            <div class="choice" role="group" aria-label="Experimental structure">
              <button type="button" data-ref="open">Open · 2WFA</button>
              <button type="button" data-ref="closed">Closed · 2WF5</button>
            </div>
            <input type="range" aria-label="Experimental overlay opacity" id="pair-blend" class="pair-slider" min="0" max="100" value="${blend}">
            <div class="pair-labels"><span>Prediction</span><span id="overlay-name"></span></div>
          </div>
          <details class="pair-more"><summary>How we scored the predictions</summary><div>We used TM-align on the original structures with a fixed distance scale of 3.5 Å.</div></details>`;
        const choices=explore.querySelectorAll('button[data-ref]');
        const updateRef=()=>{
          choices.forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.ref===ref)));
          explore.querySelector('#overlay-name').textContent=ref==='open'?'Open structure':'Closed structure';
          media.querySelectorAll('canvas.reference').forEach(c=>c.dataset.mesh=ref);
        };
        choices.forEach(b=>b.onclick=()=>{
          ref=b.dataset.ref;
          updateRef();
          bind();
        });
        updateRef();
        const slider=explore.querySelector('input');
        slider.oninput=()=>{
          blend=Number(slider.value);
          slider.style.setProperty('--fill',blend+'%');
          slider.setAttribute('aria-valuetext',`${100-blend}% prediction, ${blend}% experimental`);
          media.querySelectorAll('canvas').forEach(img=>img.style.opacity=img.classList.contains('reference')?blend/100:1-blend/100);
        };
        slider.oninput();
      }
      bind();
    };
  }
  window.LspGuides.assets.pairs={data:{families:{pairs:'Pair representation editing'}},extra:{},art,lesson,mount};
})();
