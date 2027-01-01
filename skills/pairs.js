// CD73 is a non-video lesson. Only the two middle diagrams are schematic.
// The four transparent views share the camera and scale of the CD73 viewer.
(() => {
  const art = {
    chain: '<path d="M12 50L33 22 57 49 79 20 99 48" stroke-width="3"/>' +
      [[12,50],[33,22],[57,49],[79,20],[99,48]].map(([x,y]) =>
        `<circle cx="${x}" cy="${y}" r="8" fill="var(--bg)" stroke-width="2.5"/>`).join(''),
    pairGrid: '<rect x="22" y="6" width="68" height="68" rx="3"/><path d="M22 23H90M22 40H90M22 57H90M39 6V74M56 6V74M73 6V74"/><path d="M56 23h17v17H56z" fill="currentColor"/>',
    pairEdit: '<rect x="11" y="10" width="88" height="18" rx="3"/><rect x="11" y="53" width="88" height="18" rx="3"/><path d="M33 10v18M55 10v18M77 10v18M33 53v18M55 53v18M77 53v18M55 31v17m-8-7 8 7 8-7"/><path d="M33 53h22v18H33zM77 53h22v18H77z" fill="currentColor"/>',
    fold: '<path d="M17 55C-5 17 71 -9 61 24S9 48 36 66 106 59 93 25 29 30 57 47 95 38 94 65" stroke-width="5" stroke-linecap="round"/>'
  };
  const lesson = {
    title: 'What does Astra edit when we ask for the closed form of CD73?',
    model: 'ESMFold2',
    stages: ['Task', 'Pair representation', 'Latent program', 'Result', 'Evaluation'],
    source: '',
    steps: [
      ['chain', 'CD73', 'One sequence, two shapes',
        'CD73 can open and close without changing its amino acid sequence. We asked Astra for the closed form. It chose its prediction before seeing either of these experimental structures.'],
      ['pairGrid', 'Pairs', 'Two positions, one cell',
        'Two amino acids far apart in the sequence can end up side by side when the protein folds. ESMFold2 keeps a list of learned features for each pair. That list is the <strong>pair representation</strong>.'],
      ['pairEdit', 'Edit', 'What did Astra change?',
        'Each feature is a number. Astra changed these numbers in two layers of ESMFold2’s folding trunk. The model used the updated features to predict where the atoms sit in 3D.'],
      ['fold', 'Prediction', 'Both predictions look closed',
        'The starting prediction was already close to the closed form. With the pair edit, the shape shifted slightly. We kept the amino acid sequence, random seed and model weights fixed.'],
      ['review', 'Compare', 'How close was the match?',
        'The starting prediction matched the experimental closed structure slightly better. The TM-score fell from <strong>0.921</strong> to <strong>0.911</strong> with the edit. A higher score means a closer match.']
    ]
  };
  const style = `
    .pair-view {display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;font-size:clamp(12px,1.7cqw,14px);font-weight:590}
    .pair-view figure {min-width:0}
    .pair-view figcaption {color:var(--ink2)}
    .pair-view figure:last-child figcaption {color:var(--accent)}
    .pair-protein {position:relative;aspect-ratio:1}
    .pair-view img {width:100%;height:100%;display:block}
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
  `;
  // Toy values explain the layout. These are not saved CD73 activations.
  const examples = [
    {pair:[2,5], before:['0.2','−0.6','0.1'], after:['0.5','−0.6','−0.3']},
    {pair:[1,3], before:['−0.4','0.3','0.7'], after:['−0.4','0.1','0.8']},
    {pair:[4,6], before:['0.6','0.2','−0.8'], after:['0.3','0.4','−0.8']}
  ];
  const label = (x,y,text,cls='') => `<text x="${x}" y="${y}" class="${cls}">${text}</text>`;
  const note = text => `<div class="pair-legend">${text}</div>`;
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
      label(362,129,'[ '+before.join(', ')+', … ]','selected number')+label(362,177,'One feature vector'));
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
      label(300,124,'Astra’s edit','selected')+
      list(155,after)+
      label(230,230,'Updated features'));
  }
  function mount(scope, options) {
    const css=document.createElement('style');
    css.textContent=style;
    scope.append(css);
    const media=scope.getElementById('media'), explore=scope.getElementById('explore');
    let selected=0, blend=45;
    const image=(id,other=false)=>`<img src="${options.image('cd73-'+id+'.webp')}" alt="" ${other?'class="reference"':''}>`;
    const protein=(id,title,score='')=>`<figure><figcaption>${title}</figcaption>
        <div class="pair-protein">${image(id)}${score?image('closed',true):''}</div>${score?`<b>${score}</b>`:''}</figure>`;
    function showPair(){
      media.innerHTML=grid(examples[selected])+note('Illustration with six sequence positions and example values');
      const [row,col]=examples[selected].pair;
      explore.querySelector('output').textContent='Row '+row+' and column '+col+' mark the pair.';
      explore.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selected)));
    }
    return step=>{
      explore.replaceChildren();
      if(step===0){
        media.innerHTML=`<div class="pair-view">${protein('open','Open')}${protein('closed','Closed')}</div>`+
          note('Experimental structures of CD73 · 7QGA and 4H2I');
      }else if(step===1){
        explore.innerHTML='<output class="pair-help"></output><div class="choice" role="group" aria-label="Example positions">'+
          examples.map(({pair:[a,b]})=>`<button type="button">${a} and ${b}</button>`).join('')+'</div>';
        explore.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{selected=i;showPair()});
        showPair();
      }else if(step===2){
        media.innerHTML=edit(examples[selected])+note('Illustration with example values. Orange marks the changes.');
      }else if(step===3){
        media.innerHTML=`<div class="pair-view">${protein('start','ESMFold2')}${protein('edited','With pair editing')}</div>`+
          note('CD73 predictions · Same view and scale');
      }else{
        media.innerHTML=`<div class="pair-view">${protein('start','ESMFold2','0.921')}${protein('edited','With pair editing','0.911')}</div>`+
          note('TM-score against the closed structure in purple');
        const href=document.getElementById('cd73')?'?protein=cd73#protein-folding':'https://latent-space-programming.github.io/?protein=cd73#protein-folding';
        explore.innerHTML=`<label class="pair-help" for="pair-blend">Overlay the closed structure</label>
          <input type="range" id="pair-blend" class="pair-slider" min="0" max="100" value="${blend}">
          <div class="pair-labels"><span>Prediction</span><span>Experimental</span></div>
          <a class="pair-link" href="${href}">Explore CD73 in 3D →</a>`;
        const slider=explore.querySelector('input');
        slider.oninput=()=>{
          blend=Number(slider.value);
          slider.style.setProperty('--fill',blend+'%');
          slider.setAttribute('aria-valuetext',`${100-blend}% prediction, ${blend}% experimental`);
          media.querySelectorAll('img').forEach(img=>img.style.opacity=img.classList.contains('reference')?blend/100:1-blend/100);
        };
        slider.oninput();
      }
    };
  }
  window.LspGuides.assets.pairs={data:{families:{pairs:'Pair representation editing'}},extra:{},art,lesson,mount};
})();
