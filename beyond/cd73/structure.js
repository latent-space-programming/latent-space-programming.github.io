/* Five rigidly aligned meshes per protein. Each set shares one camera and
 * scale. The overlay changes opacity only. No interpolated coordinates. */
(() => {
  'use strict';
  const host = document.getElementById('cd73');
  if (!host) return;
  const base = document.currentScript.src;
  const asset = file => new URL(file, base).href;
  const find = s => host.querySelector(s);
  const button = name => find('[data-action="' + name + '"]');
  const modes = [...host.querySelectorAll('[data-mode]')];
  const choices = [...host.querySelectorAll('[data-protein]')];
  const evaluation = document.getElementById('cd-evaluation');
  const table = evaluation.querySelector('table');
  function revealEvaluation() {
    if (location.hash === '#cd-evaluation') evaluation.open = true;
  }
  revealEvaluation();
  window.addEventListener('hashchange', revealEvaluation);
  const refs = [...host.querySelectorAll('[data-ref]')];
  const stage = find('.cd-stage'), panels = find('.cd-panels'), mobile = find('.cd-mobile');
  const hint = find('#cd-hint');
  const film = document.querySelector('#cd-guide .cd-film');
  const dialog = document.getElementById('cd-film-dialog');
  const clip = document.getElementById('cd-clip');
  const notice = find('.cd-notice'), caption = find('figcaption'), slider = find('input');
  const media = matchMedia('(prefers-color-scheme:dark)');
  const isDark = () => (document.documentElement.dataset.theme || (media.matches ? 'dark' : 'light')) === 'dark';

  // Index 0 is the common seed-0 prediction. 1 and 2 are Astra's blind selections.
  const proteins = {
    cd73: {
      name:'CD73', file:'ribbons.bin', csv:'scores.csv', pdb:['7QGA','4H2I'],
      n:25592, width:84, height:91,
      scores:[[.62032,.92078],[.88236,.61674],[.62371,.91082]],
      hint:caption.textContent
    },
    flga: {
      name:'FlgA', file:'flga.bin', csv:'flga.csv', pdb:['3TEE','3VJP'],
      n:9436, width:58.3, height:59.7, breakAfter:147,
      scores:[[.69395,.66440],[.79191,.65366],[.62388,.85271]],
      hint:'FlgA starts closer to open. For “Closed”, the upper part swings inward and the gap shrinks by almost half.'
    },
    case16: {
      name:'βGlyBP', file:'case16.bin', csv:'case16.csv', pdb:['7C63','7C66'],
      n:20244, width:63, height:63.9,
      scores:[[.82142,.94227],[.93115,.83353],[.84018,.94260]],
      hint:'The change in βGlyBP is smaller. Choose Overlay and watch the upper left as you switch between the two experimental shapes.'
    }
  };
  const proteinSlug = key => key==='case16' ? 'bglybp' : key;
  const labels = ['ESMFold2','LSP · Open','LSP · Closed','',''];
  const tones = ['original','open','closed','open','closed'];
  let protein, request;
  const captions = {
    overlay: [
      'A higher TM-score means a closer match to the open reference in purple. Switch to closed and the score should fall for LSP Open and rise for LSP Closed.',
      'A higher TM-score means a closer match to the closed reference in purple. Switch to open and the score should rise for LSP Open and fall for LSP Closed.'
    ]
  };
  let mode = 'predictions', reference = 0, selected = 1, savedChoice = 1;
  let visible = false, loaded = false, loading = false, spinning = false;
  let data = [], views = [], zoom = 1, matrix = identity();
  const ring = 14;
  function identity() { return [1,0,0, 0,1,0, 0,0,1]; }
  // Each cross section has 14 vertices. Vertex records are 12 bytes long.
  function decode(buffer,offset,n){
    const markers=new Float32Array(buffer,offset,6);
    const p=new Int16Array(buffer,offset+24,n*6), norm=new Int8Array(buffer,offset+24,n*12);
    const raw=new Uint8Array(buffer,offset+24,n*12), v=new Float32Array(n*8);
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
    return {v,markers,preview};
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
  // The five panes share a camera. Fit the union of their projected extents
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
      const dpr=quick ? scale : Math.min(devicePixelRatio,scale);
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
        const fade=(1-lobe)*.26;
        for(let d=0;d<3;d++){
          const albedo=rgb[d]+(251-rgb[d])*fade;
          q[j+3+d]=albedo*light+225*gloss+(dark?12:5);
        }
      }
      // Do not bridge missing residues, including during low-resolution rotation.
      const gap=protein.breakAfter*sides;
      for(let a=0;a<v.length/8-sides;a++){
        if(a===gap){a+=sides-1;continue;}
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
      if (!mark) return;
      const points = [0,3].map(i => {
        const [x,y,z] = mesh.markers.subarray(i,i+3);
        return [w/2+s*(m[0]*x+m[1]*y+m[2]*z), h/2-s*(m[3]*x+m[4]*y+m[5]*z)];
      });
      const unit=scale*Math.max(.82,Math.min(1.2,width/320));
      const ink=dark?'#11141a':'#fffdf8';
      const accent=getComputedStyle(canvas.closest('.cd-pane').querySelector('b')).color;
      ctx.save();
      ctx.scale(outW/w,outH/h);
      ctx.beginPath(); ctx.moveTo(...points[0]); ctx.lineTo(...points[1]);
      ctx.lineCap='round'; ctx.lineWidth=5*unit; ctx.strokeStyle=ink; ctx.stroke();
      ctx.lineWidth=2.4*unit; ctx.strokeStyle=accent; ctx.stroke();
      for (const point of points) {
        ctx.beginPath(); ctx.arc(...point,5.35*unit,0,2*Math.PI);
        ctx.fillStyle=accent; ctx.fill(); ctx.strokeStyle=ink; ctx.lineWidth=2*unit; ctx.stroke();
      }
      ctx.restore();
    };
  }
  const palette = {
    original:[[146,158,177],[191,201,218]],
    open:[[58,165,228],[78,185,250]],
    closed:[[237,142,54],[255,168,64]],
    reference:[[156,94,226],[175,121,250]]
  };
  // One render queue for all panels. Redraw at full resolution on release.
  let frame=0, settle=0, quick=false, lastTime=0;
  function draw(fast=false) {
    quick=fast;
    if (!visible || !loaded || dialog.open) return;
    if (!frame) frame=requestAnimationFrame(paint);
    clearTimeout(settle);
    if (fast && !spinning) settle=setTimeout(()=>draw(),110);
  }
  function paint(now) {
    frame=0;
    if (!visible || dialog.open || !loaded) return;
    if (spinning) {
      rotate(Math.min(60,now-(lastTime||now))*.00038,0);
      lastTime=now;
    }
    const bounds=cameraBounds();
    let shared=null;
    for (const view of views) {
      if (!view.pane.clientWidth) continue;
      view.render(data[view.index],tones[view.index],quick||spinning,mode!=='overlay',bounds);
      if (mode!=='overlay') continue;
      // The reference is identical in all three panes. Rasterize it only once.
      if (!shared) {
        view.overlay(data[3+reference],'reference',quick||spinning,false,bounds);
        shared=view.ref;
      } else {
        const canvas=view.ref, ctx=canvas.getContext('2d');
        if (canvas.width!==shared.width) canvas.width=shared.width;
        if (canvas.height!==shared.height) canvas.height=shared.height;
        ctx.globalCompositeOperation='copy';
        ctx.drawImage(shared,0,0);
      }
    }
    if (spinning) draw(true);
  }
  function spin(on) {
    spinning=on; lastTime=0;
    button('spin').setAttribute('aria-pressed',String(on));
    draw();
  }
  function setZoom(value) {
    zoom=Math.min(2.6, Math.max(.65,value));
    button('out').disabled=zoom<=.65;
    button('in').disabled=zoom>=2.6;
    draw();
  }
  function reset() { spin(false); matrix=identity(); setZoom(1); }
  function controls(canvas) {
    const pointers=new Map();
    function span() {
      const [a,b]=pointers.values();
      return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    }
    canvas.addEventListener('pointerdown',e=>{
      if (e.button!==0 || pointers.size>=2) return;
      spin(false);
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,e);
    });
    canvas.addEventListener('pointermove',e=>{
      const old=pointers.get(e.pointerId);
      if (!old) return;
      const previous=pointers.size===2 ? span() : 0;
      pointers.set(e.pointerId,e);
      if (previous>0) setZoom(zoom*span()/previous);
      else {
        const speed=3.85/Math.max(240,canvas.clientWidth);
        rotate((e.clientX-old.clientX)*speed,(old.clientY-e.clientY)*speed);
      }
      draw(true);
    });
    canvas.addEventListener('lostpointercapture',e=>{pointers.delete(e.pointerId); draw();});
    canvas.addEventListener('dblclick',reset);
    canvas.addEventListener('keydown',e=>{
      const steps={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]};
      if (steps[e.key]) {spin(false); rotate(...steps[e.key]); draw();}
      else if (e.key==='+' || e.key==='=') setZoom(zoom*1.2);
      else if (e.key==='-') setZoom(zoom/1.2);
      else if (e.key==='Home') reset();
      else return;
      e.preventDefault();
    });
  }
  function makePane(slot) {
    const pane=document.createElement('div');
    pane.className='cd-pane';
    pane.innerHTML='<div class="cd-name"></div><div class="cd-canvas"><canvas tabindex="0" aria-describedby="cd-hint"></canvas><canvas hidden aria-hidden="true"></canvas></div><div class="cd-value"><span></span><b></b></div>';
    const [model,ref]=pane.querySelectorAll('canvas');
    controls(model);
    const choice=document.createElement('button');
    choice.type='button';
    choice.addEventListener('click',()=>{ selected=slot; updateSelection(); });
    panels.append(pane); mobile.append(choice);
    return {pane, model, ref, choice, render:makeRenderer(model), overlay:makeRenderer(ref)};
  }
  const slots=[0,1,2].map(makePane);
  function updateSelection() {
    views.forEach(({pane,choice},i)=>{
      pane.classList.toggle('cd-current',selected===i);
      choice.setAttribute('aria-pressed',String(i===selected));
    });
    const small=mobile.offsetWidth>0;
    hint.textContent=small ? 'Drag to rotate' : 'Drag to rotate '+(views.length===3?'all three':'both');
    draw();
  }
  function blend() {
    const amount=Number(slider.value);
    slider.style.setProperty('--pos',amount+'%');
    slider.setAttribute('aria-valuetext',(100-amount)+'% prediction, '+amount+'% experimental');
    for (const {model,ref} of views) {
      model.style.opacity=mode==='overlay'?1-amount/100:1;
      ref.style.opacity=amount/100;
    }
  }
  function updateValues() {
    if (mode==='overlay') caption.textContent=captions.overlay[reference];
    refs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===reference)));
    for (const {pane,index,model} of views) {
      let value='';
      if (mode==='overlay') value=protein.scores[index][reference].toFixed(3);
      else if (loaded) {
        const [a,b,c,x,y,z]=data[index].markers;
        value=Math.hypot(a-x,b-y,c-z).toFixed(1)+' Å';
      }
      pane.querySelector('.cd-value span').textContent=mode==='overlay'?'TM-score vs. '+(reference?'closed':'open'):'Gap';
      pane.querySelector('b').textContent=value;
      const description=mode==='overlay'?' over experimental '+(reference?'closed':'open')+', TM-score ':', gap ';
      model.setAttribute('aria-label',protein.name+' '+labels[index]+description+value+'. Arrow keys rotate, plus and minus zoom, Home resets.');
    }
    draw();
  }
  function show(next) {
    if (next!=='overlay') caption.textContent=captions[next];
    modes.forEach(b=>b.setAttribute('aria-pressed',String(next===b.dataset.mode)));
    if (next==='experimental' && mode!=='experimental') {
      savedChoice=selected;
      selected=mode==='overlay'?reference:Number(selected===2);
    } else if (next!=='experimental' && mode==='experimental') {
      reference=selected; selected=savedChoice;
    }
    mode=next;
    find('.cd-compare').hidden=mode!=='overlay';
    views=slots.slice(0,mode==='experimental'?2:3);
    slots.forEach(({pane,model,ref,choice},i)=>{
      choice.hidden=pane.hidden=i>=views.length;
      if (pane.hidden) return;
      const index=views[i].index=mode==='experimental'?3+i:i;
      pane.dataset.tone=choice.dataset.tone=tones[index];
      pane.querySelector('.cd-name').textContent=choice.textContent=labels[index];
      ref.hidden=mode!=='overlay';
    });
    updateSelection(); updateValues(); blend();
    if (visible) load();
  }
  modes.forEach(b=>b.addEventListener('click',()=>show(b.dataset.mode)));
  refs.forEach((b,i)=>b.addEventListener('click',()=>{reference=i; updateValues();}));
  slider.addEventListener('input',blend);
  button('reset').onclick=reset;
  button('in').onclick=()=>setZoom(zoom*1.2);
  button('out').onclick=()=>setZoom(zoom/1.2);
  button('spin').onclick=()=>spin(!spinning);
  function fullState() {
    const full=document.fullscreenElement===host||host.classList.contains('cd-full');
    const label=full?'Exit full screen':'Full screen';
    button('expand').setAttribute('aria-label',label); button('expand').title=label;
    draw();
  }
  button('expand').onclick=async()=>{
    if (document.fullscreenElement===host) await document.exitFullscreen();
    else if (host.classList.contains('cd-full')) host.classList.remove('cd-full');
    else try {await host.requestFullscreen();} catch {host.classList.add('cd-full');}
    fullState();
  };
  document.addEventListener('fullscreenchange',fullState);
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && host.classList.contains('cd-full')) {
      host.classList.remove('cd-full'); fullState();
    }
  });
  // Load only the requested cut. A local blob keeps seeking reliable on
  // static hosts that return a full MP4 for byte-range requests.
  const filmAsset = file => asset(file + '?v=flga-43');
  const videos=new Map();
  let movieRequest=0;
  async function themeFilm(time,resume) {
    const request=++movieRequest;
    const code=isDark()?'':'-light';
    const url=filmAsset('steering'+code+'.mp4');
    clip.poster=filmAsset('poster'+code+'.jpg');
    if (!videos.has(url)) {
      videos.set(url,fetch(url).then(response=>{
        if (!response.ok) throw Error('Video unavailable');
        return response.blob();
      }).then(blob=>URL.createObjectURL(blob)).catch(()=>url));
    }
    const src=await videos.get(url);
    if (request!==movieRequest || !dialog.open) return;
    if (clip.src!==src) clip.src=src;
    clip.currentTime=time;
    if (resume) clip.play().catch(()=>{});
  }
  function themeChanged() {
    film.href=filmAsset(isDark()?'steering.mp4':'steering-light.mp4');
    if (dialog.open) themeFilm(clip.currentTime,!clip.paused);
    draw();
  }
  new MutationObserver(themeChanged).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  media.addEventListener('change',themeChanged);
  themeChanged();
  // The section walkthrough is independent of the selected protein and view.
  film.addEventListener('click',e=>{
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !dialog.showModal) return;
    e.preventDefault();
    dialog.showModal();
    themeFilm(0,true);
  });
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{ if (e.target===dialog) dialog.close(); });
  dialog.addEventListener('close',()=>{
    movieRequest++;
    clip.pause();
    film.focus({preventScroll:true});
    lastTime=0;
    draw();
  });
  function chooseProtein(key) {
    if (protein===proteins[key]) {
      if (!loaded) show(mode);
      return;
    }
    // Never leave the last protein visible underneath a new label or score.
    request?.abort();
    data=[];
    loaded=loading=false;
    reset();
    protein=proteins[key];
    host.setAttribute('aria-label','Interactive 3D structures of '+protein.name);
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.protein===key)));
    labels[3]='Open · '+protein.pdb[0];
    labels[4]='Closed · '+protein.pdb[1];
    captions.predictions=protein.hint;
    captions.experimental='The dots mark the same two regions of '+protein.name+' in both experimental structures and all three predictions.';
    evaluation.querySelectorAll('[data-example]').forEach(el=>{
      el.hidden=!el.dataset.example.split(' ').includes(key);
    });
    evaluation.querySelector('#cd-eval-name').textContent=protein.name;
    table.setAttribute('aria-label','TM-scores against the two experimental '+protein.name+' structures');
    table.querySelectorAll('thead a').forEach((a,i)=>{
      a.textContent=protein.pdb[i];
      a.href='https://www.rcsb.org/structure/'+protein.pdb[i];
    });
    table.querySelectorAll('tbody tr').forEach((row,i)=>{
      row.querySelectorAll('td').forEach((cell,j)=>{
        cell.firstChild.nodeValue=protein.scores[i][j].toFixed(3);
      });
    });
    const link=evaluation.querySelector('#cd-download');
    link.href=asset(protein.csv);
    link.download=proteinSlug(key)+'-scores.csv';
    panels.style.visibility='hidden';
    notice.textContent='Loading '+protein.name+'…';
    notice.hidden=false;
    show(mode);
  }
  choices.forEach(b=>b.onclick=()=>{
    const key=b.dataset.protein;
    chooseProtein(key);
    const url=new URL(location.href);
    if (key==='flga') url.searchParams.delete('protein');
    else url.searchParams.set('protein',proteinSlug(key));
    url.hash='protein-folding';
    history.replaceState(history.state,'',url);
  });
  async function load() {
    if (loaded || loading) return;
    const controller=request=new AbortController();
    const {n,file}=protein;
    const stride=24+12*n;
    loading=true;
    try {
      const res=await fetch(asset(file),{signal:controller.signal});
      if (!res.ok) throw Error('Missing geometry');
      const buffer=await res.arrayBuffer();
      if (controller!==request) return;
      if (buffer.byteLength!==5*stride) throw Error('Incomplete geometry');
      data=labels.map((_,i)=>decode(buffer,i*stride,n));
      panels.style.visibility='';
      loaded=true; notice.hidden=true;
      updateValues();
    } catch {
      if (controller===request) notice.textContent='3D view unavailable. Select a view to retry.';
    } finally {if (controller===request) loading=false;}
  }
  const requested=new URLSearchParams(location.search).get('protein');
  const initial=requested==='bglybp' ? 'case16' : requested;
  chooseProtein(choices.some(b=>b.dataset.protein===initial)?initial:'flga');
  // Also catch height-only changes (e.g. rotating a phone in full screen).
  const resize = new ResizeObserver(updateSelection);
  resize.observe(stage);
  slots.forEach(({model})=>resize.observe(model));
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting; lastTime=0;
    if (visible) {load(); draw();}
  },{rootMargin:'240px'}).observe(host);
})();
