(()=>{
 'use strict';
 const info={"edits":[["apple","Apple","Move the apple into the glass bowl. Keep the bowl and book in place."],["i559","Plant","Replace the woman at the table with a large potted plant."],["i28","Car","Add a vintage car on the left, matching the painting’s style."],["i283","Skyline","Replace the windmill and houses with a bustling city skyline."],["i538","Shirt","Remove the suit jacket and tie."],["i234","Beach","Replace the grassy hills with a beach and ocean waves."],["i628","Mug","Replace the giant boot with a large coffee mug."],["i356","Bird","Isolate the bird from the apples and the background."]]};
 const $=q=>document.querySelector(q);
 const el=(tag,txt)=>{const e=document.createElement(tag);e.textContent=txt;return e};
 const fmt=(v,n=3)=>v.toFixed(n);
 function choices(q,action,names){
   const parent=$(q);
   if(names)for(const name of names){
    const b=el('button',name);b.type='button';parent.append(b)
   }
   const buttons=[...parent.querySelectorAll('button')];
   const select=i=>{
     buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
     action(i)
   };
   buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
   select(0)
 }
 let example=0,method=0;
 const notes={
  apple:'Ours keeps the apple closer to its original size and shape.',
  i559:'The pot sits on the green chair. The program also fills in the seat and the rug where the dress used to be.',
  i283:'The skyline changes, but the canal, boat and bridge stay in place.',
  i538:'The model fills in the collar and shirt buttons where the tie used to be.',
  i234:'The waves meet the field just behind the sheep.',
  i628:'The mug keeps the blue and pink floral pattern of the boot.',
  i356:'Look at the bird’s feet and the tips of its feathers against the white background.',
  i28:'The car picks up the brushstrokes and shadows of the original painting.'
 };
 function edit(){
   const [id,label,goal]=info.edits[example];
   // The standalone apple demo has a native comparison only. Preserve
   // the reader's selected benchmark method when they return to those tabs.
   const apple=id==='apple',flow=!apple&&method;
   $('#image-method').hidden=apple;
   $('#image-goal').textContent=goal;
   const n=$('#image-note');n.textContent=notes[id];
   $('.imageTrio').querySelectorAll('div').forEach((box,i)=>{
    const title=['Source',flow?'FlowEdit':'Native Editor','Ours'][i], im=box.querySelector('img');
    box.querySelector('span').textContent=title;
    if(i===1)box.querySelector('small').textContent=flow?'(training-free, T2I pathway only)':'(trained I2I)';
    im.src=apple?'beyond/apple-'+['source','editor','lsp'][i]+'.png':'beyond/'+id+'_'+[0,flow?1:3,2][i]+'.jpg';
    im.alt=apple?['A red apple beside an empty glass bowl, with a green book behind it', 'The native editor places the apple inside the bowl behind the glass rim', 'LSP places the apple inside the bowl and fills in the tabletop where it stood'][i]:title+' · '+goal
   })
 }
 choices('#image-examples',i=>{example=i;edit()},info.edits.map(a=>a[1]));
 choices('#image-method',i=>{method=i;edit()});

 const tip=$('#metric-term');
 // Attach to the viewport so the definition stays next to the selected row,
 // even when the bottom of the table is offscreen or a parent clips overflow.
 document.body.append(tip);
 let active=null,pinned=null;
 function hide(){
   if(active)active.querySelector('button').setAttribute('aria-pressed','false');
   tip.hidden=true;active=pinned=null
 }
 function position(){
   if(!active)return;
   const rect=active.getBoundingClientRect();
   if(!rect.width||rect.bottom<=0||rect.top>=innerHeight){hide();return}
   const {width,height}=tip.getBoundingClientRect();
   const left=Math.min(innerWidth-width-10,Math.max(10,rect.left+2));
   const top=rect.bottom+height+12<innerHeight?rect.bottom+6:Math.max(6,rect.top-height-6);
   tip.style.left=left+'px';tip.style.top=top+'px'
 }
 function explainMetric(r,b,name,text){
   b.setAttribute('aria-pressed','false');b.setAttribute('aria-describedby','metric-term');
   function show(){
     if(active!==r){
       hide();active=r;b.setAttribute('aria-pressed','true');
       tip.replaceChildren(el('strong',name),el('span',text));
       tip.hidden=false
     }
     position()
   }
   r.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()});
   r.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&active===r&&pinned!==r&&document.activeElement!==b)hide()});
   b.addEventListener('focus',show);
   b.addEventListener('blur',()=>{if(active===r&&pinned!==r)hide()});
   r.addEventListener('click',()=>{if(pinned===r){hide();return}show();pinned=r});
 }
 for(const button of document.querySelectorAll('.metric-help')){
   explainMetric(button.closest('th'),button,button.dataset.term,button.dataset.definition);
 }
 document.addEventListener('pointerdown',e=>{if(active&&!active.contains(e.target))hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 window.addEventListener('scroll',position,{passive:true});
 window.addEventListener('resize',position);
 for(const b of document.querySelectorAll('.scoreExpand')){
   const controls=b.closest('.moreStudy').querySelectorAll('.scoreExpand');
   b.onclick=()=>{
     hide();
     const expanded=b.getAttribute('aria-expanded')!=='true';
     for(const button of controls){
       for(const id of button.getAttribute('aria-controls').split(' ')){
         document.getElementById(id).hidden=!expanded;
       }
       button.setAttribute('aria-expanded',String(expanded));
       const label=button.dataset.label||'edit types';
       button.title=(expanded?'Hide ':'Show ')+label;
       button.setAttribute('aria-label',button.textContent.replace(' ↑','')+' — '+button.title.toLowerCase());
     }
   }
 }
})();

(()=>{
 'use strict';
 const root=document.querySelector('#audiotime');
 if(!root)return;
 const clips=[{"name":"Order","prompt":"Chirping and tweeting occur twice, followed by three instances of croaking.","note":"","tracks":[{"file":"order-base.wav","peaks":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,29,80,88,12,8,61,93,94,61,7,36,97,88,92,10,6,65,92,90,61,9,42,100,94,91,14,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,68,86,76,14,19,90,90,87,11,8,77,98,90,47,8,16,90,94,90,11,10,84,93,86,46,12,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,33,46,40,39,27,14,67,69,71,67,46,37,63,63,56,58,53,54,50,46,42,37,37,37,35,32,17,6,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]},{"file":"order-lsp.wav","peaks":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,19,71,77,13,7,64,91,78,36,7,36,94,94,86,10,6,63,95,84,74,8,23,98,98,93,17,8,68,89,90,33,1,1,1,1,1,1,1,1,1,1,1,1,1,1,6,69,75,61,8,33,93,77,81,9,13,83,100,89,28,6,27,92,95,88,9,11,86,99,86,39,8,24,89,90,69,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,31,43,55,66,72,72,72,71,73,71,69,52,1,1,1,1,1,1,1,1,1,29,55,67,70,69,72,69,65,65,41,1,1,1,1,1,1,1,1,1,1,1,31,43,55,66,72,72,72,71,73,71,69,53,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]}]},{"name":"Count","prompt":"A dog yips three times at intervals.","note":"AudioX-MAF generates four yips. With LSP, the dog yips three times at even intervals.","tracks":[{"file":"count-base.wav","peaks":[1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,16,39,93,100,81,58,44,29,23,17,13,10,5,1,0,0,0,0,0,0,0,0,0,0,2,20,38,88,94,80,59,46,30,22,17,13,10,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,28,50,94,89,73,61,40,28,21,16,12,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,27,47,94,86,79,55,39,28,23,15,13,8,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,7]},{"file":"count-lsp.wav","peaks":[1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,16,39,93,100,81,58,43,29,23,17,13,10,5,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,28,50,93,89,73,61,40,28,21,16,12,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,27,46,94,86,79,55,39,28,23,15,12,8,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]}]},{"name":"Timing","prompt":"A whistle occurs from 1.254 to 2.388 seconds, followed by dings at 4.67-4.978, 6.136-6.444, and 7.482-7.79 seconds.","note":"Listen for the chimes at 4.67, 6.14 and 7.48 seconds. Astra places the same bell sound at all three points in latent space.","tracks":[{"file":"timing-base.wav","peaks":[2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,77,100,96,94,70,18,8,5,3,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,21,55,58,42,46,56,58,57,54,58,58,53,52,53,54,55,54,47,25,14,7,7,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,9,35,52,56,58,58,56,55,54,54,54,52,51,49,49,40,11,5,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2]},{"file":"timing-lsp.wav","peaks":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,15,41,44,31,34,42,43,43,40,44,44,39,39,40,40,42,42,42,41,36,19,10,5,5,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,3,3,99,90,58,42,27,15,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,3,100,90,57,42,22,10,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,3,99,91,57,41,24,9,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]}]},{"name":"Duration","prompt":"A train whistle sounded for 3.672 seconds, then a doorbell rang for 0.982 seconds.","note":"Astra extends the whistle and removes the second doorbell ring.","tracks":[{"file":"duration-base.wav","peaks":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,97,100,95,94,94,93,93,94,88,96,91,88,89,93,87,75,90,89,91,95,93,93,91,89,88,91,90,88,91,91,93,90,91,90,89,92,90,88,83,81,76,71,56,39,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,52,71,63,56,55,54,52,71,78,75,78,78,78,75,72,67,59,56,55,52,42,33,10,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,72,64,55,54,52,50,65,77,78,71,79,79,76,74,69,62,56,56,54,46,37,29,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,15]},{"file":"duration-lsp.wav","peaks":[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,97,100,96,94,94,94,93,94,88,96,92,89,90,93,87,76,90,89,91,96,94,94,92,89,88,92,90,88,92,92,93,91,91,90,90,92,91,90,86,86,91,93,93,94,88,96,92,89,90,93,87,76,90,89,91,96,94,94,92,89,88,92,90,88,92,92,93,91,91,90,90,92,91,89,84,82,77,72,57,40,1,1,1,1,1,1,1,1,1,1,1,1,1,52,72,63,56,55,54,52,72,79,75,79,79,79,76,73,67,60,57,55,53,42,34,10,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]}]}];
 const host=root.querySelector('.atTracks'), tabs=root.querySelector('.moreTabs');
 const duration=483328/44100;
 const ticks=[0,2,4,6,8,10];
 const tracks=[];
 const status=document.createElement('div');
 status.setAttribute('role','status');
 root.append(status);
 function track(title,lsp){
   const button=document.createElement('button');
   button.className='atPlay';
   button.type='button';
   button.innerHTML='<svg viewBox="0 0 36 36" fill="currentColor" aria-hidden="true"><path class="atTriangle" d="M14 10.5 26 18 14 25.5Z"/><path class="atPause" d="M12 11h4v14h-4zM20 11h4v14h-4z"/></svg>';
   button.append(title);
   const wave=document.createElement('div');
   wave.className='atWave';
   if(lsp){button.dataset.lsp='';wave.dataset.lsp=''}
   wave.innerHTML='<svg viewBox="0 0 944 100" preserveAspectRatio="none" aria-hidden="true"><g class="atTicks"></g><path/></svg><span class="atStamp" aria-hidden="true"></span><input type="range" min="0" step="0.01">';
   const slider=wave.querySelector('input'), stamp=wave.querySelector('span');
   wave.querySelector('g').innerHTML=ticks.map(v=>'<line x1="'+v*944/duration+'" x2="'+v*944/duration+'" y1="2" y2="98"/>').join('');
   slider.max=duration;
   slider.setAttribute('aria-label','Seek in '+title);
   const audio=document.createElement('audio');
   audio.preload='none';
   host.append(button,wave,audio);
   let raf=0;
   function hint(t){
     wave.style.setProperty('--hover',(100*t/duration)+'%');
     stamp.textContent=t.toFixed(1)+'s';
   }
   function draw(){
     const t=audio.currentTime||0;
     wave.toggleAttribute('data-started',t>0&&!audio.ended);
     wave.style.setProperty('--progress',(100*t/duration)+'%');
     slider.value=t;
     slider.setAttribute('aria-valuetext',t.toFixed(1)+' seconds');
     if(document.activeElement===slider&&!wave.matches(':hover'))hint(t);
   }
   function sync(){
     const playing=!audio.paused&&!audio.ended;
     button.toggleAttribute('data-playing',playing);
     button.setAttribute('aria-label',(playing?'Pause ':'Play ')+title);
     cancelAnimationFrame(raf);
     function tick(){draw();if(!audio.paused)raf=requestAnimationFrame(tick)}
     tick();
   }
   function play(){
     status.textContent='';
     for(const item of tracks)if(item.audio!==audio)item.audio.pause();
     audio.play().catch(err=>{
       if(err.name==='AbortError')return;
       status.textContent='Couldn’t play this clip. Try again or open the recording directly. ';
       const link=document.createElement('a');
       link.href=audio.src;link.textContent=title;status.append(link);
       sync();
     });
   }
   button.onclick=()=>audio.paused?play():audio.pause();
   slider.oninput=()=>{
     audio.currentTime=+slider.value;
     hint(+slider.value);
     draw();
   };
   slider.onchange=()=>{if(audio.paused)play()};
   slider.onpointermove=e=>{
     const b=slider.getBoundingClientRect();
     hint(Math.min(1,Math.max(0,(e.clientX-b.left)/b.width))*duration);
   };
   slider.onfocus=()=>hint(+slider.value);
   for(const event of ['play','pause','ended','loadedmetadata','seeked'])audio.addEventListener(event,sync);
   return {audio,load(data){
     audio.pause();
     audio.src='beyond/audio/'+data.file;
     wave.querySelector('path').setAttribute('d',data.peaks.map((v,i)=>{
       const y=Math.max(.33,v*.45);return 'M'+(i*4+2)+' '+(50-y).toFixed(2)+'v'+(y*2).toFixed(2);
     }).join(''));
     sync();
   }};
 }
 tracks.push(track('AudioX-MAF',false),track('With LSP',true));
 const axis=document.createElement('div');
 axis.className='atAxis';
 axis.setAttribute('aria-hidden','true');
 axis.innerHTML=ticks.map(t=>'<span style="left:'+100*t/duration+'%">'+t+'s</span>').join('');
 host.append(axis);
 function select(i){
   status.textContent='';
   const clip=clips[i];
   [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   root.querySelector('.editGoal').textContent=clip.prompt;
   root.querySelector('figcaption').textContent=clip.note;
   tracks.forEach((track,j)=>track.load(clip.tracks[j]));
 }
 clips.forEach((clip,i)=>{
   const b=document.createElement('button');
   b.type='button';b.textContent=clip.name;b.onclick=()=>select(i);tabs.append(b);
 });
 const pause=()=>tracks.forEach(t=>t.audio.pause());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()}).observe(root);
 select(0);
})();
