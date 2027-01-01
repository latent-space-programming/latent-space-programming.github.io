// The article remains usable with its small static diagrams if a guide fails to load.
(()=>{
 'use strict';
 const base=new URL('./',document.currentScript.src);
 const version=new URL(document.currentScript.src).search;
 const jobs=new Map(),mounted=new Map(),requested=new Map();
 const existing={"chess-knight":"../media/revisions/knight.mp4","flight":"../media/starship-v12-pair.mp4","guitar":"../media/sound_g1_own.mp4","piano":"../media/sound_g1_lsp.mp4"};
 const assets=Object.create(null);
 const library=window.LspGuides={assets};
 function load(name){
  if(!jobs.has(name))jobs.set(name,new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.src=new URL(name+'.js'+version,base).href;
   s.onload=()=>{s.remove();resolve(assets[name])};
   s.onerror=()=>{jobs.delete(name);s.remove();reject(new Error('Could not read '+name))};
   document.head.append(s)
  }));
  return jobs.get(name)
 }
 function pauseOthers(except){
  for(const [row,panel] of mounted)if(row!==except)panel.pause?.()
 }
 const dark=matchMedia('(prefers-color-scheme:dark)');
 function theme(){
  const value=document.documentElement.dataset.theme||(dark.matches?'dark':'light');
  for(const p of mounted.values())p.host.dataset.theme=value
 }
 new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 dark.addEventListener('change',theme);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseOthers()});
 document.addEventListener('play',()=>pauseOthers(),true);
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const e of entries)if(!e.isIntersecting)mounted.get(e.target)?.pause?.()
 }):null;
 async function expand(row){
  const key=row.dataset.family;
  if(!row.open){mounted.get(row)?.pause?.();return}
  if(mounted.has(row)){
   const target=requested.get(row);
   if(target!==undefined)mounted.get(row).go(target);
   requested.delete(row);return
  }
  const region=row.querySelector('.skill-diagram');
  const helper=row.querySelector('.skill-load');
  helper.textContent='Loading example…';
  try{
   await Promise.all([load('walk'),load(key)]);
   if(!row.open||mounted.has(row))return;
   const host=document.createElement('div'),scope=host.attachShadow({mode:'open'});
   host.className='skill-view';
   let first=true;
   const summary=row.querySelector('summary');
   const options={key,host,load,initial:requested.get(row)??0,
    align(){
     const target=first?summary:scope.getElementById('steps');
     const y=target.getBoundingClientRect().top;
     const shortView=y>Math.max(120,window.innerHeight*.33);
     if((first&&shortView)||(!first&&y<58)){
      target.scrollIntoView({block:'start',behavior:'instant'})
     }else if(!first&&y>100){
      const excess=scope.getElementById('next').getBoundingClientRect().bottom-window.innerHeight+16;
      if(excess>0)window.scrollBy({top:Math.min(excess,y-76),behavior:'instant'})
     }
     first=false
    },
    close(){row.open=false;summary.focus({preventScroll:true});summary.scrollIntoView({block:'center',behavior:'instant'})},
    image:name=>new URL('lessons/'+name+version,base).href,
    file:name=>new URL(existing[name]||'lessons/'+name+'.mp4'+(name.startsWith('paint-')?version:''),base).href,
    async plane(i,projection){
     const batch=projection?2:8;
     const group=(projection?'projection':'layers')+Math.floor(i/batch);
     const frames=await load(group);
     return frames[i%batch]
    }
   };
   scope.addEventListener('play',()=>{
    pauseOthers(row);
    for(const v of document.querySelectorAll('video,audio'))if(!v.paused)v.pause()
   },true);
   region.after(host);
   try{library.mount(scope,options,assets[key])}
   catch(err){host.remove();throw err}
   region.hidden=true;requested.delete(row);mounted.set(row,options);theme();observer?.observe(row)
  }catch(error){
   console.warn('Walkthrough unavailable',key,error);
   helper.textContent='The interactive example could not load. Reopen this section to retry.';
   return
  }
  helper.textContent=''
 }
 const rows=[...document.querySelectorAll('#skill-library details[data-family]')];
 for(const row of rows){
  row.addEventListener('toggle',()=>expand(row));
  if(row.open)expand(row)
 }
 function jump(){
  const match=/^#(skill-[a-z]+)(?:-([1-6]))?$/.exec(location.hash);
  const found=match&&rows.find(row=>row.id===match[1]);
  if(!found||(match[2]==='6'&&found.dataset.family!=='attention'))return;
  requested.set(found,Number(match[2]||1)-1);
  if(found.open)expand(found);else found.open=true;
  requestAnimationFrame(()=>found.scrollIntoView({block:'start',behavior:'instant'}))
 }
 window.addEventListener('hashchange',jump);jump()
})();
