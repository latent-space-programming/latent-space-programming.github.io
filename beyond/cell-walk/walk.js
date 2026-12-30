(() => {
'use strict';
const panel=document.getElementById('cell-walkthrough');
if(!panel)return;
const src=new URL('.',document.currentScript.src);
const find=q=>panel.querySelector(q);
const stages=[...panel.querySelectorAll('.cw-steps button')];
const plots=find('.cw-plots'), slider=find('#cw-time'), info=find('.cw-info'), code=find('#cw-code');
const disclosure=panel.closest('details'), playButton=find('#cw-play');
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const GUIDE=0, SOLVER=1, RESULT=2;
const explanations=[
 find('.cw-copy').textContent,
 'The solver nudges the predicted outline toward the guide. CELL-Diff3D uses the updated volume for its next prediction.',
 'Both Astra programs recover the missing edge. The guided solver still misses some bright spots inside the nucleus.'
];
const pseudo=[
 ['for t in guide_times:\n    a = predict_clean(center + noise, phase, t)\n    b = predict_clean(center - noise, phase, t)\n    shape = merge_windows((a + b) / 2)\n    guide += weight[t] * shape',
 'At each of six noise levels, the program blends overlapping slices. The latest shape sets the center for the next pair.'],
 ['estimate = state + (1 - t) * velocity\nerror = blur_xy(estimate - guide)\nestimate -= strength(t) * error\nif step > 17:\n    estimate = held + support * (estimate - held)\nstate += fraction * (estimate - state)',
 'The network predicts a direction of change (velocity). At step 17 the solver saves the estimate and records where the guide and the prediction agree. It limits changes elsewhere in later steps.']
];
let step=GUIDE, renderID=0, started=false, playing=false, timer=0, inView=false;
function select(n){
 if(started && n===step)return;
 started=true;
 step=n;
 stages.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===step)));
 find('.cw-copy').textContent=explanations[step];
 find('.cw-tune').hidden=step!==SOLVER;
 info.hidden=step===RESULT;
 code.hidden=true;
 info.setAttribute('aria-expanded','false');
 if(pseudo[step]){
  find('#cw-code pre').textContent=pseudo[step][0];
  find('#cw-code p').textContent=pseudo[step][1];
 }
 diagram();
 playing=step===SOLVER && !reduceMotion.matches && +slider.value===1;
 update();
}
stages.forEach((button,i)=>button.onclick=()=>select(i));
info.onclick=()=>{
 if(playing)pause();
 code.hidden=!code.hidden;
 info.setAttribute('aria-expanded',String(!code.hidden));
};
// The network is a schematic. Microscopy panels below use measured and recorded numerical arrays.
function diagram(){
 const shell=find('.cw-network'), compact=panel.clientWidth<650;
 if(step===RESULT){shell.hidden=true;return}
 shell.hidden=false;
 let svg='';
 const path=(d,tone='',style='')=>{svg+='<path d="'+d+'" class="'+tone+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" '+style+'/>'};
 const arrow=(x1,y,x2,c='')=>path('M'+x1+' '+y+'H'+x2+'m-5 -4l5 4 -5 4',c);
 const box=(x,y,w,h,r,c='',fill=.07)=>{svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" class="'+c+'" fill="currentColor" fill-opacity="'+fill+'" stroke="currentColor" stroke-width="1.25"/>'};
 const txt=(x,y,t,c='',size=15)=>{svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" class="'+c+'">'+t+'</text>'};
 function volume(x,y,w,h,c,n=3){
  for(let j=n-1;j>=0;j--)box(x-w/2+j*3-3,y-h/2-j*3+3,w,h,2,c,.105);
 }
 function tiles(x,y,c,cols=5,rows=3){
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++) {
   const xx=x+(i-(cols-1)/2)*7,yy=y+(j-(rows-1)/2)*7;
   svg+='<rect x="'+(xx-2.5)+'" y="'+(yy-2.5)+'" width="5" height="5" rx="1" class="'+c+'" fill="currentColor" opacity="'+(.35+((j+i*3)%5)*.14)+'"/>';
  }
 }
 const isGuide=step===GUIDE;
 const tone='act',c=isGuide?'act':'net';
 const about=isGuide
  ? 'The frozen model processes opposite noise patterns. Their averaged predictions form the 3D shape guide.'
  : 'The solver corrects the estimate with the shape guide. The next network call uses the updated volume.';
 if(compact){
  const fs=12;
  volume(34,39,26,28,c);
  txt(34,77,isGuide?'± noise':'Input',c,fs);
  arrow(56,39,79,c);box(85,9,143,65,6,'net',.045);
  volume(109,30,12,19,'net',2);volume(131,38,10,13,'net',2);
  tiles(156,40,'net',3,2);
  volume(182,38,10,13,'net',2);volume(204,30,12,19,'net',2);
  path('M118 20H195','net','stroke-dasharray="3 3" opacity=".7"');
  txt(156,65,'Frozen network','net',fs);
  arrow(235,39,259,tone);
  box(265,14,73,52,6,tone);
  txt(301,36,isGuide?'Average':'Guided',tone,fs);
  txt(301,52,isGuide?'pairs':'solver',tone,fs);
  if(!isGuide){
   path('M301 69V95H73V49m-4 5l4 -5 4 5',tone);
   txt(183,111,'Repeat for 27 steps',tone,fs);
  }else txt(170,101,'Merge overlapping slices into a 3D guide','act',fs);
 }else{
  volume(47,56,34,38,'net');txt(47,104,'Phase stack','net');
  txt(100,62,'+','',22);
  if(isGuide){txt(151,63,'± ε','act',26)}else tiles(153,55,c,5,5);
  txt(153,104,isGuide?'Noise pairs':'Current state',c);
  arrow(189,56,222,c);
  box(230,6,335,102,9,'net',.045);
  txt(398,27,'CELL-Diff3D · frozen network','net',16);
  volume(264,57,16,29,'net');volume(296,63,14,20,'net');volume(327,68,12,13,'net');
  tiles(398,66,'net');volume(469,68,12,13,'net');volume(500,63,14,20,'net');volume(533,57,16,29,'net');
  path('M280 40H517M311 49H486','net','stroke-dasharray="3 4" opacity=".55"');
  arrow(346,66,369,'net');arrow(427,66,449,'net');
  txt(294,97,'3D encoder','net',14);txt(398,97,'Transformer','net',14);txt(503,97,'3D decoder','net',14);
  arrow(573,56,613,tone);
  box(622,22,126,69,8,tone);
  txt(685,51,isGuide?'Average':'Guided',tone,16);
  txt(685,73,isGuide?'pairs':'solver',tone,16);
  arrow(756,56,789,tone);volume(830,55,36,37,tone);
  txt(830,104,isGuide?'3D guide':'New state',tone);
  if(!isGuide){
   path('M685 94V130H500M320 130H153V114m-4 5l4 -5 4 5',tone);
   txt(410,135,'Repeat for 27 steps',tone,15);
  }else txt(398,135,'Combine overlapping slices at six noise levels',tone,15);
 }
 shell.innerHTML='<svg viewBox="0 0 '+(compact?'340 119':'880 146')+'" role="img" aria-label="'+about+'">'+svg+'</svg>';
}
const cache=new Map();
const pixels=280*210;
function load(group){
 const name=group+'-0.dat';
 if(cache.has(name))return cache.get(name);
 const keys={field:['phase','base','ref','fixed','guideIn','raw0','corrected0'],other:['a','b','guide','external','mix','delta'],steps:Array.from({length:26},(_,i)=>['raw'+(i+1),'corrected'+(i+1)]).flat()}[group];
 const task=fetch(new URL(name,src)).then(async r=>{
  if(!r.ok)throw Error(name);
  const data=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
  if(data.length!==pixels*keys.length)throw Error('Wrong data size');
  return Object.fromEntries(keys.map((key,i)=>[key,data.subarray(pixels*i,pixels*(i+1))]));
 }).catch(e=>{cache.delete(name);throw e});
 cache.set(name,task);return task;
}
function lut(colors){
 const out=new Uint8ClampedArray(1024);
 for(let i=0;i<256;i++){
  const f=i*(colors.length-1)/255, a=Math.min(colors.length-2,Math.floor(f));
  for(let c=0;c<3;c++)out[i*4+c]=colors[a][c]+(f-a)*(colors[a+1][c]-colors[a][c]);
  out[i*4+3]=255;
 }
 return new Uint32Array(out.buffer);
}
const fl=lut([[6,12,24],[12,53,72],[18,135,147],[94,223,186],[241,255,209]]);
function plane(a,key,label,action){
 const plot=document.createElement('div');plot.className='cw-plot';
 const name=document.createElement('div');name.className='cw-label';name.dataset.action=!!action;name.textContent=label;
 const wrap=document.createElement('div');wrap.className='cw-img';
 const cv=document.createElement('canvas');cv.width=280;cv.height=210;cv.setAttribute('role','img');cv.setAttribute('aria-label',label+' · missing edge · slice 16 of 40');
 const q=cv.getContext('2d'),im=q.createImageData(280,210),target=new Uint32Array(im.data.buffer);
 if(!a[key])throw Error('Missing plane '+key);
 for(let i=0;i<pixels;i++)target[i]=fl[a[key][i]];
 q.putImageData(im,0,0);wrap.append(cv);
 const marker=document.createElement('i');
 marker.className='cw-mark';marker.setAttribute('aria-hidden','true');
 // Circle centered on (58, 88) with radius 42 in the 280 by 210 source crop.
 const x=58,y=88,r=42;
 marker.style.cssText='left:'+(x-r)*100/cv.width+'%;top:'+(y-r)*100/cv.height+'%;width:'+2*r*100/cv.width+'%;height:'+2*r*100/cv.height+'%';
 wrap.append(marker);
 plot.append(name,wrap);return plot;
}
function observation(t){
 if(step===GUIDE)return 'The guide comes from the phase images alone. The measured stain shows the actual outline.';
 if(step===RESULT)return '';
 if(t<17)return 'Comparing blurred versions of the prediction and guide lets the solver focus on the overall shape.';
 if(t===17)return 'The solver saves this estimate and marks where the guide and prediction both show a signal.';
 if(t<24)return 'The solver now limits changes in areas that looked dim at step 17.';
 return 'The solver has stopped pulling the outline toward the guide.';
}
function panels(t){
 if(step===GUIDE)return [['base','CELL-Diff3D'],['guideIn','Shape guide',true],['ref','Measured stain']];
 if(step===SOLVER)return [['raw'+(t-1),'Before'],['guideIn','Shape guide'],['corrected'+(t-1),'After',true]];
 return [['base','CELL-Diff3D'],['external','Astra external'],['fixed','Astra + LSP',true],['ref','Measured stain']];
}
let viewWidth=panel.clientWidth;
new ResizeObserver(()=>{
 if(viewWidth!==panel.clientWidth){
  viewWidth=panel.clientWidth;
  if(started)diagram();
 }
}).observe(panel);
async function update(){
 stopTimer();
 const id=++renderID, t=Number(slider.value);
 find('.cw-tune output').textContent=t+' / 27';
 slider.style.setProperty('--pos',(t-1)/26*100+'%');
 slider.setAttribute('aria-valuetext','Step '+t+' of 27');
 const note=find('.cw-obs');
 note.textContent=observation(t);
 note.hidden=!note.textContent;
 plots.setAttribute('aria-busy','true');
 if(plots.dataset.view!==String(step)){
  plots.innerHTML='<div class="cw-loading">Loading microscopy data…</div>';
  plots.dataset.view=String(step);
 }
 try{
  const pieces=[load('field')];
  if(step===SOLVER && t>1)pieces.push(load('steps'));
  if(step===RESULT)pieces.push(load('other'));
  const data=Object.assign({},...await Promise.all(pieces));
  if(id!==renderID)return;
  plots.replaceChildren(...panels(t).map(([key,label,active])=>plane(data,key,label,active)));
  plots.setAttribute('aria-busy','false');
  syncPlayback();
  if(step===SOLVER && t===1)load('steps').catch(()=>{});
 }catch(err){
  if(id!==renderID)return;
  pause();
  plots.setAttribute('aria-busy','false');
  plots.innerHTML='<button type="button" class="cw-loading">Couldn’t load this slice. Try again</button>';
  plots.firstElementChild.onclick=update;
 }
}
function stopTimer(){clearTimeout(timer);timer=0}
function syncPlayback(){
 stopTimer();
 const atEnd=+slider.value===27;
 if(atEnd)playing=false;
 playButton.textContent=atEnd?'Replay':playing?'Pause':'Play';
 playButton.setAttribute('aria-label',playButton.textContent+' solver steps');
 if(!playing || step!==SOLVER || !disclosure.open || !inView || document.hidden || plots.getAttribute('aria-busy')==='true')return;
 const t=+slider.value;
 timer=setTimeout(()=>{
   if(!playing||!disclosure.open||step!==SOLVER||!inView||document.hidden)return;
   slider.value=String(t+1);update();
 }, t===1?1450:t===17?1800:550);
}
function pause(){playing=false;syncPlayback()}
playButton.onclick=()=>{
 if(playing){pause();return}
 playing=true;
 if(+slider.value===27){slider.value='1';update()}else syncPlayback();
};
slider.addEventListener('pointerdown',pause);
slider.oninput=()=>{pause();update()};
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches)pause()});
document.addEventListener('visibilitychange',syncPlayback);
disclosure.addEventListener('toggle',()=>{
 if(!disclosure.open){stopTimer();return}
 if(!started)select(GUIDE);else syncPlayback();
});
const observer=new IntersectionObserver(entries=>{
 const e=entries[entries.length-1];
 inView=e.isIntersecting&&e.intersectionRatio>=.32;
 syncPlayback();
},{threshold:[0,.32]});
observer.observe(plots);
if(disclosure.open)select(GUIDE);
})();
