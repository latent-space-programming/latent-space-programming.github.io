window.LspGuides.mount=function(scope,embedded,pack){
'use strict';
const movie=embedded.file, data=pack.data, extra=pack.extra;
scope.innerHTML="<style>*{box-sizing:border-box}\n\nh1,h2,h3,p,figure,pre{margin:0}\nbutton,input,select{font:inherit;letter-spacing:inherit;color:inherit;accent-color:var(--fire)}\na{color:inherit;text-decoration-color:var(--muted);text-underline-offset:.17em}\nbutton,select,summary,a,input[type=range]{cursor:pointer}\nbutton{border:0;background:none;padding:0;touch-action:manipulation}\nbutton:disabled{cursor:default}\n:focus-visible{outline:2px solid var(--fire);outline-offset:3px}\n[hidden]{display:none!important}\n.wrap{width:min(1280px,92%);margin:0 auto}\nheader{border-bottom:var(--fine)}\n.mast,.brand,.meta,.foot,.controls,.sides,.framecap{display:flex;align-items:center}\n.mast,.meta,.sides,.framecap{justify-content:space-between}\n.mast{height:71px}\n.brand{font-weight:635;font-size:18px;letter-spacing:-.043em;gap:12px}\n.brand svg{color:var(--accent)}\n#theme{width:40px;height:40px;display:grid;place-items:center;border-radius:50%}\n#theme:hover,.back:hover:enabled{background:var(--sunk)}\n#theme svg{width:21px;stroke:currentColor;stroke-width:1.6;fill:none;stroke-linecap:round}\n.layout{display:grid;grid-template-columns:232px minmax(0,1fr);gap:clamp(28px,4.3cqw,66px);padding:39px 0 24px}\naside{padding-right:22px;border-right:var(--fine)}\nh1{font-size:26px;font-weight:640;letter-spacing:-.055em;margin-bottom:20px}\n#families{display:grid;gap:7px}\n#families a{display:flex;gap:11px;align-items:center;border-radius:7px;text-decoration:none;padding:14px 11px;margin-left:-10px}\n#families a:hover{background:var(--sunk)}\n#families a[aria-current]{background:var(--soft);color:var(--accent)}\n#families strong{display:block;font-size:14px;font-weight:635;line-height:1.35}\n#families small{display:block;margin-top:3px;font-size:12.5px;color:var(--muted)}\n#families svg{width:36px;flex-shrink:0}\n#picker{display:none}\nmain{min-width:0}\n.meta{font-size:14px;font-weight:560;gap:12px;line-height:1.45}\n#model{font-size:13px;font-weight:500;color:var(--muted)}\n#family{color:var(--accent)}\nh2{font-size:clamp(27px,2.63cqw,37px);font-weight:630;letter-spacing:-.055em;line-height:1.17;margin:9px 0 25px;text-wrap:balance}\n#steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-block:var(--fine);margin-bottom:29px}\n#steps button{position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;padding:15px 0 13px;color:var(--ink2);min-width:0}\n#steps button:hover{background:var(--sunk)}\n#steps button+button:before{position:absolute;content:'';width:clamp(18px,3cqw,44px);height:12px;top:calc(15px + var(--art)*.36);left:0%;transform:translate(-50%,-50%);background:currentColor;clip-path:polygon(0 43%,93% 43%,calc(100% - 7px) 0,calc(100% - 5px) 0,100% 50%,calc(100% - 5px) 100%,calc(100% - 7px) 100%,93% 57%,0 57%);opacity:.5}\n#steps button[aria-current]{color:var(--accent)}\n#steps button[aria-current]:after{content:'';height:2px;position:absolute;bottom:-1px;left:8%;right:8%;background:var(--fire)}\n#steps b{font-size:14px;line-height:1.24;font-weight:610;text-wrap:balance}\n#steps small{font-size:12px;line-height:1.3;order:3;color:var(--muted)}\n#steps button[aria-current] small{color:inherit}\n.lp-art{width:var(--art);aspect-ratio:110/80;display:block;fill:none;stroke:currentColor;stroke-width:1.95;stroke-linejoin:round;margin-bottom:3px}\n.lp-art rect:not([fill]){fill:var(--bg)}\n.lp-art text{fill:currentColor;stroke:none;text-anchor:middle;font:italic 40px Georgia,serif}\n.lp-art text[font-size]{font-size:30px}\n.lp-art .net-shade{fill:currentColor;opacity:.28}\n.work{display:grid;grid-template-columns:minmax(0,1.56fr) minmax(285px,1fr);gap:clamp(22px,2.6cqw,40px);align-items:start}\n#media{align-self:start;min-width:0}\n.player{position:relative;overflow:hidden;width:100%;background:var(--stage);border-radius:8px;isolation:isolate}\n.player video,.player .marks{position:absolute;display:block;max-width:none;border:0}\n.player video{pointer-events:none}\n.marks{inset:0;width:100%;height:100%;pointer-events:none}\n.player button{position:absolute;inset:0;width:100%;height:100%}\n.controls{gap:10px;padding:7px 0 0;font-size:12px;font-weight:500;color:var(--ink2);font-variant-numeric:tabular-nums}\n.controls button{display:grid;place-items:center;min-width:31px;height:32px;border-radius:50%}\n.controls button:hover{color:var(--accent)}\n.controls svg{width:17px;fill:currentColor}\n.controls input{flex:1;min-width:0}\ninput[type=range]{display:block;appearance:none;background:transparent;margin:0;height:29px;width:100%;--fill:0%}\ninput[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(to right,var(--fire) var(--fill),var(--rule) var(--fill));border-radius:3px}\ninput[type=range]::-webkit-slider-thumb{appearance:none;width:13px;height:13px;border-radius:50%;background:var(--fire);margin-top:-4.5px}\ninput[type=range]::-moz-range-track{height:4px;background:var(--rule)}\ninput[type=range]::-moz-range-progress{height:4px;background:var(--fire)}\ninput[type=range]::-moz-range-thumb{width:13px;height:13px;background:var(--fire);border:0;border-radius:50%}\n.framecap{font-size:12.5px;color:var(--muted);line-height:1.42;gap:10px;margin-top:6px}\n.framecap b{color:var(--ink2);font-weight:590}\n.framecap span:last-child{text-align:right}\n.copy{min-width:0}\n.kicker{font-variant-numeric:tabular-nums;font-size:13px;color:var(--accent);font-weight:580}\nh3{font-size:clamp(21px,1.78cqw,26px);line-height:1.16;letter-spacing:-.047em;font-weight:630;text-wrap:balance;margin:7px 0 12px}\n.copy p{font-size:clamp(15px,1.23cqw,17px);line-height:1.52;color:var(--ink2);text-wrap:pretty}\n.copy strong{color:var(--ink);font-weight:625}\n[data-skill=attention] #instruction p+p{margin-top:10px}\n#explore:not(:empty){margin-top:19px}\n#notes:not(:empty){margin-top:16px;font-size:13px}\nsummary{list-style:none;color:var(--ink2);font-weight:565;display:inline-flex;align-items:center;gap:6px;padding:4px 0}\nsummary::-webkit-details-marker{display:none}\nsummary:before{content:'+';font-weight:400;width:1em;color:var(--accent);text-align:center;font-size:17px}\ndetails[open] summary:before{content:'−'}\npre{background:var(--sunk);border-radius:5px;padding:12px;white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.65 ui-monospace,'SFMono-Regular',Consolas,monospace;margin:7px 0}\n#notes p,#explore .hint{font-size:13px;line-height:1.5;color:var(--muted);margin-top:7px}\n.foot{margin-top:28px;border-top:var(--fine);padding-top:17px;gap:12px}\n.foot button{font-weight:560;font-size:14px;padding:11px 16px;border-radius:7px}\n.count{font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}\n.back:disabled{opacity:.3}\n.forward{background:var(--ink);color:var(--bg);margin-left:auto}\n.forward:hover{opacity:.85}\n#source{font-size:12px;color:var(--muted);line-height:1.55;margin-top:21px;max-width:84ch}\n.sides{font-size:13px;color:var(--ink2);gap:10px;font-weight:540}\n.sides output,.sides strong{font-weight:625;color:var(--accent);font-variant-numeric:tabular-nums}\n.graph{width:100%;display:block;overflow:visible;font-family:Inter,sans-serif;letter-spacing:-.01em}\n.graph text{font-size:12px;font-weight:530;fill:var(--ink2)}\n.graph text.hot{fill:var(--accent);font-weight:635}\n.legend{font-size:12px;color:var(--muted);font-weight:505;line-height:1.45}\n.choice{display:flex;border-radius:6px;padding:3px;gap:3px;background:var(--sunk);margin:9px 0;flex-wrap:wrap}\n.choice button{flex:1 1 auto;font-size:13px;line-height:1.25;font-weight:550;color:var(--ink2);min-height:34px;border-radius:4px;padding:7px 5px}\n.choice button[aria-pressed=true]{color:var(--accent);background:var(--bg);box-shadow:0 1px 3px #0001}\n.choice button:hover{color:var(--accent)}\n.note{margin:15px 0 0;font-size:14px;padding:0 0 0 13px;line-height:1.52;border-left:2px solid var(--fire);color:var(--ink2)}\n#explore .graph{max-width:374px;margin:9px auto}\n#explore .go{padding:9px 12px;font-size:13.5px;font-weight:580;border-radius:6px;background:var(--soft);color:var(--accent)}\n#explore .go:hover{text-decoration:underline;text-underline-offset:4px}\n#explore .labels{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);letter-spacing:0}\n.work[data-narrow=true]{grid-template-columns:minmax(0,1.2fr) minmax(285px,1fr)}\n@media(prefers-reduced-motion:no-preference){\n .copy p,.copy #explore{animation:arrive .28s ease .24s both}\n .copy #explore{animation-delay:.42s}\n @keyframes arrive{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}\n}\n@container(max-width:1120px){\n .layout{grid-template-columns:196px minmax(0,1fr);gap:25px}\n #families svg{width:30px}#families a{padding-right:2px;gap:8px}\n #families strong{font-size:13px}aside{padding-right:12px}\n .wrap{width:94%}\n .work,.work[data-narrow=true]{grid-template-columns:minmax(0,1.27fr) minmax(265px,1fr)}\n}\n@container(max-width:940px){\n .layout{display:block;max-width:850px;padding-top:17px}.wrap{width:91%}\n aside{border:0;display:flex;gap:12px;align-items:center;justify-content:space-between;padding:0 0 17px;border-bottom:var(--fine);margin-bottom:20px}\n .mast{height:56px}\n h1{font-size:21px;margin:0}\n #families{display:none}\n #picker{display:block;font-size:14px;background:var(--sunk);border:1px solid var(--rule);padding:8px;border-radius:6px;max-width:65%}\n #steps{margin-bottom:20px}#steps b{font-size:13px}\n}\n@container(max-width:705px){\n #lesson{--art:48px}.work,.work[data-narrow=true]{grid-template-columns:minmax(0,1fr);gap:19px}\n .wrap{width:min(92%,555px)}.brand{font-size:16px;gap:8px}\n #theme{width:33px}\n h2{font-size:clamp(23px,5.6cqw,29px);margin:6px 0 15px}\n #steps{margin-bottom:16px}#steps b{font-size:11.5px;max-width:96%;min-height:2.4em;line-height:1.2;display:grid;place-content:center}\n #steps button{padding:10px 0 9px;gap:3px}#steps small{display:none}\n #steps button+button:before{top:calc(10px + var(--art)*.36);width:14px;height:10px}\n .lp-art{margin-bottom:2px}\n .framecap{font-size:12px;margin-top:2px}.controls{gap:6px}\n .meta,#model{font-size:12px}#model{text-align:right}\n aside{margin-bottom:15px;padding-bottom:12px}h1{font-size:18px}#picker{font-size:13px;padding:7px}\n #instruction h3{margin:4px 0 7px;font-size:22px}.copy p{font-size:15.5px}\n #explore:not(:empty){margin-top:14px}.foot{margin-top:21px;gap:9px}.foot button{font-size:13px;padding:11px 12px}.back span{display:none}\n #source{font-size:11.5px}.controls button{min-width:28px}\n}\n@container(max-width:390px){#lesson{--art:41px}#steps b{font-size:10.5px}.brand{font-size:15px}#steps button+button:before{width:12px}}\n@container(min-width:941px) and (max-height:920px){\n .mast{height:54px}.layout{padding-top:24px}\n h2{font-size:clamp(25px,2.3cqw,34px);margin:7px 0 18px}\n #lesson{--art:55px}\n #steps button{padding:10px 0;gap:4px}\n #steps button+button:before{top:calc(10px + var(--art)*.36)}\n #steps{margin-bottom:22px}\n .foot{margin-top:18px;padding:11px 0;background:var(--bg)}\n .copy h3{font-size:22px}.copy p{font-size:15.5px}\n #explore:not(:empty){margin-top:14px}\n #notes:not(:empty){margin-top:9px}\n #explore .graph{max-width:316px}\n}\n@container(max-width:705px){\n #steps b{max-width:90%}\n .foot{padding:10px 0;background:var(--bg)}\n}\nhtml{scroll-padding-bottom:74px}\n.depthCanvas{inset:0;display:block;position:absolute;width:100%;height:100%;cursor:crosshair}\n.depthStatus{position:absolute;top:10px;left:10px;background:#0b101bd9;border-radius:5px;padding:4px 9px;color:#fff;font-size:12px;font-weight:525;letter-spacing:0;pointer-events:none}\n.layerPanel{margin-top:12px}\n.featureOptions{margin-top:12px;font-size:13px}\n.featureOptions .layers,.featureOptions .legend{margin-top:8px}\n.layers{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px}\n.layers button{font-size:12px;font-weight:565;color:var(--ink2);padding-bottom:2px;line-height:1.35}\n.layers canvas{display:block;width:100%;aspect-ratio:16/9;margin-bottom:6px;border-radius:4px;outline-offset:2px}\n.layers button[aria-pressed=true] canvas{outline:2px solid var(--fire)}\n.layers button[aria-pressed=true],.stripNote button{color:var(--accent)}\n.layers button:hover canvas{outline:1.5px solid var(--fire)}\n.stripNote{margin-top:7px;display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;color:var(--muted)}\n.stripNote button{font-size:12px;font-weight:600;padding:5px 0}\n.stripNote button:disabled{color:var(--muted);opacity:.7}\n.stripNote button:enabled:hover{text-decoration:underline}\n.angleRow{margin-bottom:18px}\n.mapScale{flex:1 1 180px;min-width:0;max-width:100%;font-size:12px;line-height:1.35;color:var(--ink2);font-variant-numeric:tabular-nums}\n.mapScale i{display:block;height:8px;border-radius:3px;margin-bottom:4px;box-shadow:inset 0 0 0 1px #74757938}\n.mapScale div{display:flex;justify-content:space-between;gap:4px}\n.mapScale span:first-child{text-align:left}\n.mapScale span:last-child{text-align:right}\n.mapScale span:nth-child(2):not(:last-child){text-align:center}\n.featureKey{display:flex;align-items:center;justify-content:space-between;gap:8px 18px;margin:10px 0;flex-wrap:wrap}\n.featureKey .colorChips{margin:0}\n.colorChips{display:flex;align-items:center;gap:4px 15px;flex-wrap:wrap;font-size:12px;line-height:1.45;color:var(--ink2);margin:2px 0 10px}\n.colorChips span{display:flex;align-items:center;gap:6px}\n.colorChips i{height:12px;width:14px;border-radius:2px;box-shadow:inset 0 0 0 1px #797a7d60}\n.featureKey .mapScale+.colorChips i{height:17px;width:21px}\n#explore #reading{margin:7px 0 12px;font-size:13px}\n.mapScale.audioRamp{margin-top:10px}\n.mapScale.policyRamp{margin:7px 0 10px}\n.mapScale.policyRamp small{display:block;font-size:11.5px;color:var(--muted)}\n@container(max-width:550px){\n .mapScale,.colorChips{font-size:11.5px}\n .featureKey{column-gap:10px}\n .featureKey .mapScale+.colorChips i{width:17px;height:14px}\n .featureKey .mapScale{flex-basis:165px}\n .colorChips{column-gap:11px}\n}\n@container(max-width:705px){\n .depthStatus{font-size:10.5px;top:6px;left:6px}\n .layers{gap:7px}.layers button{font-size:11px}.stripNote,.stripNote button{font-size:11.5px}\n}\n.labels{display:flex;align-items:center;justify-content:space-between;gap:7px;font-size:12px;color:var(--muted);letter-spacing:0}\n.gainPlane,.fillProbe{position:absolute;inset:0;width:100%;height:100%;z-index:1;cursor:crosshair}\n.fillProbe{pointer-events:none}\n.fillLine{position:absolute;inset:0 auto 0 50%;width:2px;background:#fff;box-shadow:0 0 4px #1115;z-index:2;pointer-events:none}\n#compare84{display:block;margin-top:12px}\n#probeControl{margin-top:10px}\n.phaseBtns,.swapStrip{display:flex;gap:5px;margin-top:11px;align-items:stretch;flex-wrap:wrap}\n.phaseBtns button,.swapStrip button{border:var(--fine);padding:7px 5px;line-height:1.25;font-size:12px;font-weight:555;flex:1 1 auto;border-radius:5px}\n.phaseBtns button:hover,.phaseBtns button[aria-pressed=true],.swapStrip button[aria-pressed=true],.swapStrip button:hover{color:var(--accent);border-color:var(--accent);background:var(--soft)}\n.tokenExplorer{display:flex;gap:15px;align-items:center;justify-content:center;margin:14px 0}\n#tokenMap{width:min(62%,206px);aspect-ratio:1;display:grid;grid-template-columns:repeat(9,1fr);gap:2px}\n#tokenMap button{border-radius:1.5px}\n#tokenMap button:hover,#tokenMap button[aria-pressed=true]{outline:2px solid var(--ink);outline-offset:1px;z-index:1}\n.tokenKey{flex:1;font-size:13px;text-align:center}\n.tokenKey b{font-size:26px;letter-spacing:-.05em;display:block;margin-top:8px}\n.soundGrid{margin:13px 0}\n.latentTrack{margin-top:7px;position:relative}\n.latentTrack canvas{width:100%;height:87px;image-rendering:pixelated;display:block;border-radius:4px}\n.onset{position:absolute;top:0;bottom:0;width:2px;background:#fff;z-index:2;box-shadow:0 0 2px #0007}\n.noteRange{position:absolute;top:-3px;bottom:-3px;border:1px solid var(--muted)}\n.noteRange.selected{border:2px solid var(--fire);background:#ffbc4218;box-shadow:0 0 0 1px var(--bg);z-index:1}\n.strikeInfo{margin:18px 0 13px}\n.macros{display:grid;grid-template-columns:repeat(2,1fr);margin-top:16px;gap:10px}\n.macros.withDiff{grid-template-columns:repeat(3,1fr);gap:6px}\n.macros div{font-size:12px;color:var(--ink2);font-weight:570}\n.macros canvas{display:block;width:100%;border-radius:4px;background:var(--stage);margin-bottom:4px}\n.lensBox{position:absolute;z-index:2;border:1.5px solid #ffbc54;box-shadow:0 0 0 1.3px #20150d85;cursor:move;touch-action:none}\n.lensBox:before{position:absolute;content:'';width:9px;height:9px;background:#ffd58a;outline:1px solid #20150d55;bottom:-5px;right:-5px;border-radius:50%}\n.withDiff canvas{image-rendering:auto}\n.lensHelp{font-size:12px;line-height:1.45;color:var(--muted);margin-top:8px}\n#layerTip{min-height:3.1em}\n.cupTracker,.spanSelector{margin-top:15px}\n.cupPositions{display:grid;grid-template-columns:repeat(3,1fr);margin:6px 14%;gap:4px}\n.cupPositions span{text-align:center;background:var(--sunk);padding:6px 2px;border-radius:4px;font-size:13px;font-weight:600}\n.cupPositions span.carrying{background:var(--soft);color:var(--accent)}\n.cupPositions i{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--fire);margin-left:6px}\n.stripFocus>svg{margin-top:8px}\n@container(max-width:585px){.macros div,.labels{font-size:11.5px}.phaseBtns button,.swapStrip button{font-size:11px}.withDiff div{font-size:11px}.angleRow .labels{font-size:11px}}\n\n.fillDrag{position:absolute;inset:0;touch-action:none;cursor:ew-resize;z-index:4}\n.fillLine:after{content:'↔';display:grid;place-items:center;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;background:white;color:#111;font-size:17px;font-weight:630}\n.orbitPlan{display:flex;flex-direction:column-reverse;gap:2px;margin-bottom:12px}\n#explore .orbitPlan .graph{margin:3px 0 6px;max-width:312px}\n#media .labels{font-size:12px}\n@container(max-width:550px){.layers button{min-height:58px}.layers canvas{margin-bottom:6px}#media .labels{font-size:11.5px}}\n#explore .reviewLabel{margin-top:18px}\n#notes{container-type:inline-size}\n#notes pre{font-size:clamp(11.75px,4cqi,13px);letter-spacing:-.02em;line-height:1.64;padding:12px 10px;tab-size:4}\n.listingLine .comment{color:var(--muted);font-style:italic}\n.listingLine .keyword{color:var(--accent);font-weight:600}\n.listingLine .number{color:#175977}\n:host([data-theme=dark]) .listingLine .number{color:#86c7e5}\n.listingLine.selected{background:var(--soft);box-shadow:3px 0 var(--soft),-3px 0 var(--soft),-5px 0 var(--fire)}\n\n@container(min-width:706px) and (min-height:700px){\n .work:has(details[open]) #media{position:sticky;top:16px}\n}\n.strength{height:8px;border-radius:4px;overflow:hidden;background:var(--rule);margin:7px 0}\n.strength i{display:block;height:100%;background:var(--fire)}\n#lesson[data-skill=attention] .choice{margin-top:0}\n@container(max-width:705px){\n .copy{display:contents}\n #instruction{grid-row:1}\n .work,.work[data-narrow=true]{gap:13px}\n #explore:not(:empty),#notes:not(:empty){margin-top:0}\n #explore:empty,#notes:empty{display:none}\n}\n#source:empty{display:none}\n.cradlePlot{margin-top:15px}\n.cradleMap{display:block;width:100%;height:auto;background:#10161f;border-radius:7px;margin:6px 0 8px}\n.cradleMap[tabindex]{cursor:crosshair;touch-action:pan-y}\n.cradleMeter{display:grid;gap:7px;margin:16px 0}\n.cradleOverlay{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.cradleTag{position:absolute;left:1.5%;top:2%;padding:3px 7px;background:#080a10d9;color:#fff;border-radius:4px;font:520 clamp(10px,1.05cqw,13px)/1.25 Inter,sans-serif;pointer-events:none}\n.cradleTag.lower{top:52%}\n#lesson[data-skill=denoising] #explore .go{margin-top:12px}\n#lesson[data-skill=denoising] .framecap{gap:5px}\n#lesson[data-skill=denoising] #explore .choice{display:grid;grid-template-columns:repeat(2,1fr)}\n#lesson[data-skill=denoising] #explore .choice:has(> :nth-child(3):last-child){grid-template-columns:repeat(3,1fr)}\n#lesson[data-skill=denoising] #explore .choice:has(> :nth-child(5))>button:first-child{grid-column:1/-1}\n@container(max-width:430px){\n #lesson[data-skill=denoising] .framecap{font-size:11px}\n #lesson[data-skill=denoising] .cradleTag{font-size:10px;padding:2px 5px}\n}\n\n#lesson[data-skill=refining] .work[data-narrow=true]{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}\n#lesson[data-skill=refining] .work[data-narrow=true] figure{margin:auto;max-width:385px}\n.fitPanel{margin:16px 0 8px}\n.fitPanel output{font-variant-numeric:tabular-nums;color:var(--accent);font-weight:590}\n.zStudy{margin-top:10px;font-size:13px;border-block:var(--fine);padding:7px 0 12px}\n.paintLabels{display:grid;grid-template-columns:1fr 1fr;text-align:center;gap:6px;margin-bottom:7px;color:var(--ink2);font-size:13px}\n.paintLabels b{font-weight:610}\n.paintLabels .selected{color:var(--accent)}\n.paintPair::after{content:\"\";position:absolute;inset:0 auto 0 calc(50% - 2px);width:4px;background:var(--bg);pointer-events:none}\n.tipOverview::before{content:\"\";position:absolute;left:var(--red-x);top:var(--red-y);transform:translate(-50%,-50%);width:38%;aspect-ratio:1;box-sizing:border-box;border:1.4px solid #fff9ec;border-radius:50%;filter:drop-shadow(0 0 1px #211407)}\n.tipStage:first-child .tipOverview::before{border-style:dashed}\n.work.paintFull{display:block}\n.paintFull .copy,.paintFull .framecap{display:none}\n.work.knightFull{display:block}\n.knightFull .copy,.knightFull .framecap{display:none}\n.knightLabels{display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;margin-bottom:7px;color:var(--ink2);font-size:clamp(13px,1.6cqw,16px)}\n.knightLabels b{font-weight:610}\n.knightPair::after{content:\"\";position:absolute;inset:0 auto 0 calc(50% - 2px);width:4px;background:var(--bg);pointer-events:none}\n.planPair video{opacity:0}\n.planViews,.knightBias,.planGuide{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.planViews{background:var(--stage)}\n.knightBias{display:flex}\n.knightBias .gainPlane{position:static;width:50%;height:100%;flex:none}\n.planGuide{z-index:2}\n.planControls{display:flex;align-items:center;gap:16px;flex-wrap:wrap}\n.knightRef{display:flex;align-items:center;gap:13px;padding:13px 0;margin:2px 0 13px;border-block:var(--fine);font-size:14px}\n.knightRef>div:first-child{position:relative;flex:0 0 38%;max-width:150px}\n.knightRef img{width:100%;height:auto;display:block;border-radius:6px}\n.knightRef span{position:absolute;left:40%;top:39.2857%;width:20%;height:28.5714%;border:2px solid #ffcb70;box-shadow:0 0 0 1px #291c0ec9;border-radius:2px}\n#explore .knightRef p{font-size:13px;line-height:1.42;color:var(--ink2);margin-top:5px}\n#explore .knightToggle{padding:4px 0;font-weight:550;font-size:13px;color:var(--accent)}\n#explore .knightToggle:hover{text-decoration:underline;text-underline-offset:3px}\n#explore .restartChart .graph{margin:8px auto 1px;width:100%;max-width:none;overflow:hidden}\n.restartChart{padding:11px 0 14px;border-block:var(--fine);margin-bottom:13px}\n#lesson[data-skill=attention] .choice{margin-bottom:11px}\n.paintFull .paintLabels{font-size:clamp(13px,1.6cqw,16px)}\n.zStudy>summary{width:100%}\n.tipStages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0 16px}\n.tipStage b{font-weight:590;color:var(--ink2)}\n.tipStage canvas{display:block;width:100%;border-radius:5px;margin-top:5px}\n.tipOverview{position:relative}\n.tipOverview::after{content:\"\";position:absolute;left:51.724%;top:36.885%;width:37.931%;height:22.951%;box-sizing:border-box;border:1px solid #fff;border-radius:3px;box-shadow:0 0 0 1px #21140785}\n.zStudy .sides{margin-bottom:7px;flex-wrap:wrap;row-gap:2px}\n.tipBar{display:grid;align-items:center;grid-template-columns:3.6em 1fr 3.2em;gap:6px;margin:4px 0;color:var(--ink2);font-variant-numeric:tabular-nums}\n.tipBar b{text-align:right;font-weight:580}\n.tipBar i{background:var(--muted);height:7px;border-radius:2px}\n.tipBar+.tipBar i{background:var(--fire)}\n@container(max-width:705px){\n #lesson[data-skill=refining] .work[data-narrow=true]{grid-template-columns:minmax(0,1fr)}\n #lesson[data-skill=refining] .work[data-narrow=true] figure{max-width:312px}\n}\n\n#lesson[data-skill=attention] #steps{grid-template-columns:repeat(6,minmax(0,1fr))}\n@container(max-width:475px){\n #lesson[data-skill=attention]{--art:clamp(28px,8.5cqw,40px)}\n #lesson[data-skill=attention] #steps button+button:before{width:9px;height:8px}\n #lesson[data-skill=attention] #steps b{font-size:clamp(9.6px,3.1cqw,11.5px);max-width:100%}\n}\n.landing .player{aspect-ratio:440/352}\n.landing img{position:absolute;max-width:none;display:block;width:152.7273%;left:-6.3636%;top:-27.2727%}\n.landingTag{position:absolute;top:10px;left:10px;background:#151412df;border-radius:4px;color:#fff;padding:4px 9px;font-size:13px;font-weight:570}\n.checkRow{margin-top:10px;display:flex;align-items:center;gap:11px;font-size:13px;color:var(--ink2);font-weight:580;font-variant-numeric:tabular-nums}\n.checkRow input{min-width:0;flex:1}\n.checkRow button{display:grid;place-items:center;width:34px;height:34px;color:var(--accent);background:var(--soft);border-radius:6px}\n.checkRow button:disabled{color:var(--muted);background:var(--sunk);opacity:.55}\n.checkRow svg{width:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.searchScores{border-top:var(--fine);padding-top:13px;font-variant-numeric:tabular-nums}\n.checkNote,.copy p.scoreGoal{font-size:13px;line-height:1.45;color:var(--ink2);margin-top:7px;text-wrap:pretty}\n.checkNote{color:var(--muted)}\n.searchScores output,.searchChoice{font-weight:610;color:var(--accent)}\n.scoreBars,.scoreAxis{display:grid;grid-template-columns:58px 1fr;gap:12px}\n.scoreBars>div{height:80px;display:flex;justify-content:center;border-bottom:1px solid var(--muted)}\n.scoreBars>div>div{display:flex;align-items:flex-end;justify-content:center;flex:1}\n.scoreBars i{display:block;width:70%;max-width:22px;background:var(--muted);opacity:.55;border-radius:3px 3px 0 0}\n.scoreBars .picked i{position:relative;opacity:1;background:var(--fire)}\n.scoreBars .picked i:after{content:\"\";position:absolute;top:-11px;left:50%;transform:translateX(-50%);border:4px solid transparent;border-top:6px solid var(--accent)}\n.scoreAxis{text-align:center;font-size:12px;color:var(--ink2);margin-top:4px}\n.searchChoice{font-size:13px;text-align:center;margin-top:8px}\n:host{display:block;container-type:inline-size;--ink2:var(--ink-2);--muted:#686a70;--fire:#c95708;--soft:#f8eadd;--art:54px;--fine:1px solid var(--rule);font:16px/1.52 var(--sans);color:var(--ink);letter-spacing:-.019em;text-align:left}\n:host([data-theme=dark]){--muted:#aaa9a6;--fire:#ffb045;--soft:#30241b}\n#lesson{padding:8px 4px 23px;--art:54px}\n.meta{font-size:12.5px}\n#model{font-size:12.5px}\n#steps{scroll-margin-top:64px}\n#question{font:630 clamp(21px,3.1cqw,28px)/1.21 var(--display);letter-spacing:-.038em;margin:7px 0 18px}\n#instruction h3{font:620 clamp(19px,2.7cqw,23px)/1.2 var(--display);letter-spacing:-.03em}\n.copy p{font-size:clamp(14.5px,1.78cqw,16px);line-height:1.48}\n#steps button{padding:10px 0}\n#steps button+button:before{top:calc(10px + var(--art)*.36)}\n#steps{margin-bottom:21px}\n#source{margin-top:8px;max-width:none}\n.foot{margin-top:18px}\n@container(max-width:705px){\n #lesson{--art:44px;padding:4px 0 21px}\n #question{margin:6px 0 13px;font-size:21px}\n #steps{margin-bottom:15px}\n #steps b{font-size:clamp(10px,3.25cqw,12px)}\n #model,.meta{font-size:11.5px}\n #instruction h3{font-size:19px}\n #steps button+button:before{width:11px}\n .work,.work[data-narrow=true]{gap:12px}\n}\n@container(max-width:345px){\n #lesson{--art:38px}\n .framecap,.controls,.labels{font-size:11px}\n .foot button{padding:10px 8px;font-size:12px}\n .choice button{font-size:12px}\n .phaseBtns button{font-size:11px}\n}\n\n/* Lead with the current input or edit. Keep inspection controls optional. */\n#instruction h3 {margin-top:0;margin-bottom:8px}\n#explore .hint:empty {display:none}\n#explore .note:first-child {margin-top:0}\n#explore .featureOptions {margin-top:14px;font-size:13px}\n.featureOptions > summary {min-height:34px}\n.featureOptions .orbitPlan {margin-top:14px}\n.featureOptions .graph {max-width:270px}\n#lesson[data-skill=memory] #media #chart {max-width:430px;margin:auto}\n#lesson[data-skill=memory] #media #chart svg {margin-bottom:10px}\n#lesson[data-skill=memory] .choice:first-child {margin-top:0}\n#lesson[data-skill=memory] .spanSelector .lensHelp {font-size:14px;color:var(--ink2)}\n.pairedSound .latentTrack canvas {height:61px}\n.pairedSound .soundGrid:first-child {margin-top:0}\n.pairedSound + .strikeInfo {margin:9px 0}\n#explore .pairedSound + .strikeInfo ~ .hint {margin-top:4px}\n#instruction, .copy p, .copy #explore {animation:none}\n@container(max-width:705px){\n #lesson[data-skill=memory] .work:has(#media #chart) #explore {grid-row:2}\n #lesson[data-skill=memory] .work:has(#media #chart) #notes {grid-row:4}\n #lesson[data-skill=memory] #media #chart {max-width:360px}\n .featureOptions > summary, #notes summary {min-height:39px}\n .pairedSound .latentTrack canvas {height:52px}\n}\n.noiseGuide{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.player .noiseSwitch{display:flex;gap:8px;align-items:center;justify-content:center;position:absolute;inset:10px 10px auto auto;width:auto;height:auto;padding:8px 10px;color:#fffdf9;background:rgba(21,19,17,.86);font-weight:550;font-size:12.5px;line-height:1.2;border:1px solid #ffffff2b;border-radius:7px;box-shadow:0 1px 4px #0002}\n.noiseSwitch i{display:block;width:26px;height:15px;border-radius:12px;background:#777572;padding:2px}\n.noiseSwitch i:after{content:\"\";display:block;border-radius:50%;width:11px;height:11px;background:#fff}\n.noiseSwitch[aria-checked=true] i{background:#cb5805}\n.noiseSwitch[aria-checked=true] i:after{margin-left:auto}\n.noisePlot{position:relative;margin:9px 0 2px;border-radius:4px}\n.noisePlot:focus-within{outline:2px solid var(--fire);outline-offset:3px}\n#explore .noisePlot .graph{margin:0}\n.noisePlot .seekNoise{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:ew-resize;touch-action:pan-y}\n.restartChart .sides{font-size:14px}\n.restartChart output{font-size:18px;font-weight:620}\n#explore .noiseLegend{line-height:1.45;margin:2px 0 0}\n@container(max-width:345px){.player .noiseSwitch{font-size:11.5px;padding:7px 9px;inset:8px 8px auto auto}}\n</style><div id=\"lesson\" role=\"group\" aria-labelledby=\"question\">\n<div class=\"meta\"><span id=\"family\"></span><span id=\"model\"></span></div>\n<h2 role=\"heading\" aria-level=\"4\" id=\"question\"></h2>\n<nav id=\"steps\" aria-label=\"Walkthrough steps\"></nav>\n<div class=\"work\">\n<div id=\"media\"></div>\n<section class=\"copy\">\n<div id=\"instruction\" aria-live=\"polite\" aria-atomic=\"true\"></div>\n<div id=\"explore\"></div>\n<div id=\"notes\"></div>\n</section>\n</div>\n<div class=\"foot\">\n<button id=\"back\" class=\"back\">← <span>Back</span></button>\n<span class=\"count\" id=\"count\"></span>\n<button id=\"next\" class=\"forward\"></button>\n</div>\n<div id=\"source\"></div>\n</div>";
const symbols={"encoder":"<path d=\"M22 5L88 24V56L22 75Z\"/><text x=\"50\" y=\"54\">E</text>","decoder":"<path d=\"M22 24L88 5V75L22 56Z\"/><text x=\"60\" y=\"54\">D</text>","dit":"\n        <rect x=\"12\" y=\"5\" width=\"96\" height=\"59\"/><rect x=\"7\" y=\"10\" width=\"96\" height=\"59\"/><rect x=\"2\" y=\"15\" width=\"96\" height=\"59\"/>\n        <path stroke-width=\"1.1\" stroke-opacity=\".72\" fill=\"none\" d=\"M13 28H88M13 44H88M13 60H88M13 28L44 44 13 60 44 28 13 44 44 60ZM44 28V60\"/>\n        <g fill=\"currentColor\" stroke=\"none\"><path d=\"M9 24h8v8H9zM9 40h8v8H9zM9 56h8v8H9zM84 24h8v8H84zM84 40h8v8H84zM84 56h8v8H84z\"/>\n          <circle cx=\"64\" cy=\"28\" r=\"2.5\"/><circle cx=\"64\" cy=\"44\" r=\"2.5\"/><circle cx=\"64\" cy=\"60\" r=\"2.5\"/></g>\n        <rect x=\"40\" y=\"24\" width=\"8\" height=\"8\"/><rect x=\"40\" y=\"40\" width=\"8\" height=\"8\"/><rect x=\"40\" y=\"56\" width=\"8\" height=\"8\"/>\n      "}; const modelSymbol=id=>symbols[id];
  const repeat = (count, draw) => Array.from({length:count}, (_,i)=>draw(i)).join('');
  const dot = (x,y,r=4) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor" stroke="none"/>';
  const tile = (x,y,w,h,alpha=1) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="currentColor" stroke="none" opacity="'+alpha+'"/>';
  const latent = '<rect x="9" y="12" width="92" height="56" rx="1"/><path opacity=".32" stroke-width="1" d="M20.5 12v56M32 12v56M43.5 12v56M55 12v56M66.5 12v56M78 12v56M89.5 12v56M9 23.2h92M9 34.4h92M9 45.6h92M9 56.8h92"/>';
  const patch = tile(32,23,23,22.5,.32)+tile(43.5,45.5,23,11,.55);
  const notes = '<path d="M7 17H103M7 40H103M7 63H103" opacity=".24"/>';
  const signals = [4,9,18,12,6,10,22,30,13,6,3,7,13,7,16,26,19,9,4,7,12,6,3];
  const signal = repeat(signals.length,i=>tile(10+i*4,40-signals[i],2.4,2*signals[i]));
  const cells = repeat(5,i=>'<rect x="'+(8+i*20)+'" y="9" width="14" height="12" rx="2"/>');
  const grid = "\n          <rect x=\"19\" y=\"9\" width=\"78\" height=\"54\"/>\n          <rect x=\"14\" y=\"14\" width=\"78\" height=\"54\"/>\n          <rect x=\"9\" y=\"19\" width=\"78\" height=\"54\"/>\n          <path class=\"net-shade\" d=\"M9 19h78v54H9z\"/>\n          <path fill=\"none\" stroke-width=\"7.5\" stroke-opacity=\".36\" d=\"M10 23.5h17m9 0h17m8 0h25M18 32.5h26m17 0h9M10 41.5h8m9 0h26m17 0h8M18 50.5h17m26 0h25M10 59.5h26m8 0h18m8 0h8M10 68.5h8m17 0h9m9 0h17\"/>\n          <path fill=\"none\" stroke=\"var(--bg)\" stroke-width=\".9\" d=\"M17.7 20v52m8.6 0V20m8.7 0v52m8.7 0V20m8.6 0v52m8.7 0V20m8.7 0v52m8.6 0V20M10 28h76m0 9H10m0 9h76m0 9H10m0 9h76\"/>\n        ";
  const art = {
    encoder:modelSymbol('encoder'), decoder:modelSymbol('decoder'), dit:modelSymbol('dit'), grid,
    mask:latent+patch+'<path d="M32 23H55V45H66.5V57H43.5V45H32Z" stroke-dasharray="3 3" stroke-width="2.3"/>',
    noise:latent+patch+repeat(25,i=>dot(34+((i*7)%19),25+(i*5%18),1.3))+repeat(9,i=>dot(45+(i*5%20),47+(i*3%8),1.2))+
      '<text x="78" y="43" font-size="30">ε</text>',
    track:'<path d="M7 63Q51 8 102 24" stroke-dasharray="4 5"/><g opacity=".48"><rect x="8" y="44" width="21" height="21"/><rect x="37" y="21" width="21" height="21"/></g><rect x="72" y="9" width="26" height="26"/>'+dot(18.5,54)+dot(47.5,31.5)+dot(85,22,6),
    path:'<path d="M9 9V68H103" opacity=".4"/><path d="M15 59 Q47 -24 97 59" stroke-dasharray="4 4" opacity=".55"/><path class="lp-trace" d="M15 59Q62 -6 97 36M85 35L98 37L94 24"/>'+dot(15,59)+dot(47,25)+dot(76,21),
    shift:latent+tile(20.5,34,23,23,.19)+tile(66.5,23,23,23,.54)+
      '<path stroke-dasharray="3 3" d="M21 34h22v23H21Z"/><path class="lp-trace" d="M32 45Q38 15 73 31M63 32L73 31L68 22" stroke-width="2.3"/>',
    blend:'<rect x="5" y="17" width="100" height="46"/>'+repeat(9,i=>tile(8+i*11,20,7,40,[.15,.21,.25,.5,.8,.65,.23,.15,.12][i]))+
      '<path d="M39 10V70M72 10V70" stroke-dasharray="4 3"/>',
    tokens:cells+tile(48,9,14,12,.65)+
      '<path opacity=".5" d="M15 21L25 53M35 21L46 53M75 21L64 53M95 21L84 53M15 21L84 53M95 21L25 53"/><path stroke-width="2.6" d="M55 21L44 53M55 21L65 53"/><g transform="translate(0 44)">'+cells+'</g>',
    attention:repeat(40,i=>tile(12+11*(i%8),10+12*Math.floor(i/8),9.4,10.4,i%8===4&&i<25?.95:[.32,.07,.17,.1,.36,.14,.08][i*3%7]))+
      '<rect fill="none" x="54.5" y="8" width="14" height="38" rx="1"/>',
    error:'<path opacity=".4" d="M9 8V67H102"/><path stroke-dasharray="4 4" d="M12 55Q28 10 48 25T98 14"/><path d="M12 56C28 14 32 62 58 49S86 35 98 16"/><path class="lp-trace" d="M49 27V51M44 32L49 26L54 32M44 46L49 52L54 46"/>'+dot(49,27,2.6)+dot(49,51,2.6),
    adjust:'<g transform="translate(9 0) scale(.82)">'+grid+'</g><path d="M95 18Q108 41 93 60Q75 81 27 69L16 65M21 75L14 64L26 60" class="lp-trace"/>',
    frames:'<rect x="23" y="8" width="79" height="50"/><rect x="16" y="15" width="79" height="50" fill="var(--bg)"/><rect x="9" y="22" width="79" height="50" fill="var(--bg)"/><path d="M10 60L31 40L53 61L68 46L87 64V71H10Z" fill="currentColor" fill-opacity=".18"/>'+dot(65,34,6),
    window:repeat(8,i=>tile(8+i*12,21,10,38,i>1&&i<5?.58:.15))+'<path d="M32 12H66V68H32Z"/><path d="M8 65H25M73 65H102" opacity=".4"/>',
    context:'<rect x="7" y="11" width="65" height="31" rx="2"/><rect x="39" y="38" width="65" height="31" rx="2"/>'+repeat(6,i=>tile(10+10.3*i,14,8,25,i>2?.68:.14)+tile(42+10.3*i,41,8,25,i<3?.68:.14)),
    state:'<path d="M25 11H98V62M17 18H91V69"/><rect x="10" y="25" width="74" height="50"/>'+
      repeat(15,i=>tile(14+i%5*13.7,29+Math.floor(i/5)*14.5,11,12,[.13,.78,.13,.13,.56,.27,.13,.13,.5,.13,.13,.42,.13,.13,.73][i])),
    swap:'<g opacity=".48"><path d="M17 20V60M55 20V60M93 20V60" stroke-dasharray="3 4"/></g><path class="lp-trace" d="M17 20C17 37 55 38 55 60M55 20C55 40 17 39 17 60M93 20V60"/>'+
      dot(17,14,7)+dot(55,66,7)+'<circle cx="55" cy="14" r="6"/><circle cx="93" cy="14" r="6"/><circle cx="17" cy="66" r="6"/><circle cx="93" cy="66" r="6"/>',
    joints:'<path d="M7 69H43M15 68V59H35V68M24 58L44 22L81 32L88 45M78 51L96 42M78 51L85 64M96 42L103 54" stroke-width="3"/><path d="M20 28Q35 5 65 15" stroke-dasharray="4 4"/><g fill="var(--bg)"><circle cx="24" cy="58" r="6"/><circle cx="44" cy="22" r="7"/><circle cx="81" cy="32" r="5"/></g>',
    wave:signal,
    audio:tile(28,12,33,56,.15)+'<path d="M28 10V70M61 10V70" stroke-dasharray="4 4"/>'+signal,
    cache:'<rect x="8" y="9" width="41" height="62" rx="1"/><rect x="61" y="9" width="41" height="62" rx="1"/>'+
      repeat(5,i=>tile(12,14+i*11,33,8,i===1?.85:.2)+tile(65,14+i*11,33,8,i===1?.85:.2)),
    actions:notes+'<path class="lp-trace" d="M7 25C27 25 26 7 48 7S88 26 103 16M7 41C30 44 47 49 67 36S89 39 103 45M7 67C28 70 44 50 56 55S75 66 103 58"/>'
  };


// Each sequence isolates one skill. The last step can compare archived passes.
const lessons={
 transport:{
  example:'Orbit a dunk', model:'Cosmos3', title:'Can we move the camera without changing the dunk?',
  source:'',
  steps:[
   ['frames','Source video','Orbit 20° to the right and back','The crowd should shift behind the player as the camera moves. The ball should reach the rim at the same instant.'],
   ['encoder','VAE encoder','Separate the scene into layers','Astra groups encoder features by depth so the player and the stands can move by different amounts.',
    `# Inside the VAE encoder
F = encoder.conv_in(video)
mask = align(masks[t], F[t])

# Estimated depths in meters
plane[player] = at_depth(6)
plane[arena] = at_depth(12)
plane[board] = glass_plane
plane[brace] = support_plane
plane[rim] = hoop_plane
plane[ball] = plane[player]`,
    'Select a layer to see its plane. The backboard and its support move on separate planes. The preview shows two of 160 encoder channels recomputed from the saved clip.'],
   ['shift','Move features','Turn the view around the player','As you change the angle, the seats shift behind the player. The stripes mark gaps in the projected encoder features.',
    `view = orbit(pivot[t], angle)
rim_xy = lookup(view, plane[rim])
moved = empty_like(F[t])
for part in back_to_front:
    xy = lookup(view, plane[part])
    if part == ball:
        xy = mix(xy, rim_xy, w[t])
    a = sample(mask[part], xy)
    src = sample(F[t], xy)
    moved = blend(moved, src, a)
gaps = uncovered(moved)
fill_from_frames(moved, gaps)`,
    'The ball follows the player until it reaches the rim. As w[t] rises to 1, it follows the hoop. The preview stops before the program fills gaps using other frames and generated arena features.'],
   ['decoder','VAE decoder','Watch the backboard turn','The new view reveals seats behind the player and through the glass. Compare those areas with the gaps in the projected features.'],
   ['review','Compare','Did the jump stay in sync?','The close-ups show the same instant in the source and the selected attempt.']
  ]},
 refining:{
  example:'Separate the paints',model:'MiniMax-H3',title:'Can we separate the paints without changing the brush’s path?',
  source:'',
  steps:[
   ['frames','Input video','From red to orange','The painter finishes the red band. Watch the left side of the palette as the brush returns.'],
   ['encoder','VAE encoder','Separate the red and orange','Astra prompts MiniMax-H3 to generate a red dab and then edits the VAE encoder’s features to position it on bare wood while leaving only orange under the brush.',
    `red = generate_reference("red acrylic paint")
for t in frames:
    pose = track_palette(t)
    site = pose.map(red_position)
    dab = align(red, site)
    color = correct_orange(t)
    features[t] += project(
        dab, shadow, color
    )
z = finish_encoding(features)`,
    'The encoder receives the original frames. Its first convolution projects the red paint, shadow and color correction into features before temporal compression. Astra rotated the generated dab to match the lighting. The right panel shows the first decoded test, before latent refinement.'],
   ['adjust','Latent update','Keep the brush intact','Astra directly optimizes the video latents through the frozen VAE decoder to refine the paint boundaries and preserve the brush’s bristles and motion.',
    `for stage in [paint, brush]:
    delta = zeros_like(z)
    for i in stage.steps:
        shot = decoder(z + delta)
        loss = detail_error(shot)
        loss += motion_error(shot)
        loss += edge_error(shot)
        loss += paint_error(shot)
        loss += penalty(delta)
        keep_best(z + delta, loss)
        delta = adam_step(delta, loss)
    z = best_latents()`,
    'Two fits through the frozen VAE decoder. The second gives extra weight to the bristles where they cross the orange paint. Each trace shows that fit’s weighted loss.'],
   ['decoder','VAE decoder','Where does the brush land?','The VAE decodes the refined latents into video. On the left, the brush lands where the colors meet. On the right, it follows the same path and picks up only orange.'],
   ['review','Compare','','']
  ]},
 planning:{
  example:'Starship flight',model:'MiniMax-H3',title:'What if Starship’s thrust tilted 20° to the right?',
  source:'',
  steps:[
   ['frames','Source video','Watch the gap to the tower','Keep the booster’s starting position and velocity. Change only the direction of thrust.'],
   ['track','Estimate forces','Tilt the thrust, keep gravity fixed','Astra subtracts gravity from the measured acceleration, rotates the thrust component by 20°, then adds gravity back.',
    `dt = 1 / 24
# Separate thrust from gravity.
v = velocity(track, dt)
a = acceleration(v, dt)
for t in frames:
    thrust = a[t] - gravity
    tilt = turn_right(thrust, 20°)
    new_a[t] = tilt + gravity`,
    'Thrust here means the acceleration due to the engines. Only that component turns.'],
   ['path','Plan the path','Move the booster along the new path','The orange outline shows the predicted position at each frame. Astra moves the booster’s features there in the VAE encoder.',
    `p, v = initial_state(track)
for t in frames:
    target = camera.project(p)
    grid = hull_grid(t, target)
    hull = sample(features, grid)
    place_hull(t, hull, target)

    # Advance one frame.
    a = new_a[t]
    p += v*dt + .5*a*dt**2
    v += a*dt`,
    'The fixed camera projects each planned position into the video. The program uses these targets to move the hull’s encoder features. The exhaust is generated separately.'],
   ['decoder','VAE decoder','Watch the booster drift right','The decoder turns the shifted features and the regenerated exhaust plume into the new flight.'],
   ['review','Compare','Does the booster follow the plan?','Compare the booster’s position with the dashed path during the descent.']
  ]},
 denoising:{
  example:'Newton’s cradle',model:'MiniMax-H3',title:'How should Newton’s cradle move after impact?',
  source:'',
  steps:[
   ['frames','Input video','Two balls swing in from the left','The clip stops here. Two balls should swing out on the right. Their reflections should move with them while the stand stays still.'],
   ['mask','Moving mask','Follow the swing','Astra makes a rough draft of the swing, then marks the moving parts in orange. The mask follows the balls, wires, reflections and tool.',
    `for t in latent_times:
    mask[t] = zeros(30, 52)
    for f in frames_in(t):
        x = ball_positions(f)
        region = maximum(
            balls(x),
            .92 * reflections(x),
            .54 * wires(x),
            tool(f))
        mask[t] = maximum(
            mask[t], region)`,
    'A latent slice covers one or four frames. The mask keeps the largest weight each cell receives across those frames. The outlines follow the planned positions.'],
   ['noise','Denoise','Keep the stand steady','At each of 26 denoising steps, the mask sets how much of the model’s update to keep. Compare a ball with the stand.',
    `noise = randn_like(draft)
z = mix(draft, noise, .609375)
for s, next_s in schedule:
    new = denoise(z, s)
    new = align(new, draft)
    anchor = mix(
        draft, noise, next_s)
    z = mix(anchor, new, mask)

out = mix(draft, z, strength)`,
    'The anchor is the draft at the next noise level. The program also corrects drift in the overall layout and reduces the final blend near the posts. The percentages show the mask inside the loop.'],
   ['decoder','VAE decoder','Watch the first impact','Check the swing and its reflection at quarter speed. The mask shows where the sampler could change the draft.'],
   ['review','Compare','What did denoising change?','The draft already has the swing. Look for changes in the highlights on the steel and the reflections below.']
  ]},
 attention:{
  example:'Black’s knight',model:'MiniMax-H3',title:'Can we get Black’s knight to land on the right square?',
  source:'',
  steps:[
   ['frames','Earlier rollout','One square too far','MiniMax-H3 gets the first three moves right. Black’s knight should move from <strong>b8</strong> to <strong>c6</strong>, one square across and two forward. Instead, it passes over c6 and lands on <strong>c5</strong>.'],
   ['noise','Add noise','Redo the last move','Astra reuses the latents from the earlier rollout to preserve the first three moves. As the knight lifts, it mixes in more noise so MiniMax-H3 can try the landing again.',
    `old = earlier_rollout.latents
g = noise_map(time, position)
z = (1 - g)*old + g*noise
for s, next_s in schedule:
    z[:30] = opening[:30]
    time = 1 - g*s
    v = DiT(z, time, conditioning)
    z += g*(s - next_s)*v
    z[:30] = opening[:30]`,
    'The graph shows the mean starting noise weight across all 21 × 17 patches at the nearest latent timestep. The overlay uses a fixed grain pattern scaled by each patch’s weight, capped at 44% opacity to keep the board visible. The sampler keeps the first 30 latent slices fixed. Later, the noise fraction also scales each patch’s timestep and update.'],
   ['dit','DiT attention','Steer attention along the knight’s path','Astra chooses which patches should pay more attention to an earlier view of the knight on <strong>b8</strong>. Orange marks those patches.</p><p>When the knight passes over <strong>c6</strong>, the original plan still targets the fingers. Astra shifts the strongest attention boost to c6 <strong>nine frames earlier</strong> to help the knight land there instead of overshooting to c5.',
    `# Inside the diffusion transformer
for key in earlier_views(knight):
    # t is time in the video
    xy = interpolate(path[key], t)
    d = patch_centers - xy
    bias = strength(t) * gaussian(d)
    logits[patches, key] += bias

weights = softmax(logits)
output = weights @ values`,
    'Orange shows the bias Astra adds to the attention logits before softmax for one patch on b8 in frame 0. We reconstructed both maps from the saved programs. The peak first reaches the same patch over c6 at video time 223.5 frames in the original plan and 214.5 in the revision. Both plans apply the bias in odd-numbered DiT blocks 3 through 39 while the noise level exceeds 0.48.'],
   ['search','Latent search','Will the knight stop on c6?','Steering attention helps MiniMax-H3 follow the knight. But in the earlier rollout, the knight also passed over <strong>c6</strong> on its way to <strong>c5</strong>.</p><p>So Astra’s program looks ahead to the moment <strong>after the hand lifts</strong>. It tries different noise patterns in the latents around the knight and asks MiniMax-H3 to preview the landing for each one.',
    `# At each search step
best = z
top = score(preview(z))
for trial in vary_noise(z, region):
    board = preview(trial)
    if drops_move(board, z):
        continue
    value = score(board)
    if value > top + 0.018:
        best, top = trial, value
z = best`,
    'At each check, the program compares the current prediction with 7 to 12 alternatives. The score gives the most weight to Black’s knight and also accounts for earlier moves and the camera view. The program switches only if the score improves by more than 0.018 without a large drop on a move that already scored well.'],
   ['decoder','Revised rollout','The knight lands on c6','In the earlier rollout, the knight went one square too far. This time, the hand releases it on <strong>c6</strong>, leaving <strong>c5</strong> empty.'],
   ['review','Compare','','']
  ]},
 reuse:{
  example:'Guitar to piano',model:'MiniMax-H3',title:'Can we replace each guitar strum with a piano chord?',
  source:{1:'Latent maps average the stereo channels and use the piano sample’s scale.',2:'Latent maps average the stereo channels and use the piano sample’s scale.',4:'Each waveform is normalized separately.'},
  steps:[
   ['wave','Original audio','Keep the guitarist’s timing','Listen for three strums. Each piano chord should start as the hand crosses the strings.'],
   ['audio','Piano sample','Generate one clean chord','Astra prompts MiniMax-H3 to generate a G major piano chord and saves its audio latents. The white line marks its onset. The clip still plays the guitar.',
    `take = sample_piano(G3, B3, D4)
# Dampen the stray C sharp.
target = filter_partials(take)
z = audio_encoder(target)
for i in range(28):
    sound = audio_decoder(z)
    loss = spec_loss(sound, target)
    save_if_best(z, loss)
    z = adam_step(z, loss)

piano = best_latents()`,
    'The program matches the filtered recording through the frozen audio decoder. It keeps the original piano’s attack and room tone, then uses the best fit for all three downstrokes.'],
   ['window','Audio latents','Time the chord to each strum','Astra copies the chord into the audio latents at each downstroke. Choose a strum to see where it lands.',
    `room = piano[5:37]
tile = concat(room, reverse(room))
out = repeat_to_length(tile, 207)
frames = [18, 46, 80]
gain = [.975, 1, .966]
start = round(frames * 40/24) - 8
stop = [start[1], start[2], 207]
for i in range(3):
    a, b = start[i], stop[i]
    src = piano[40:40 + (b-a)]
    w = gain[i] * fade(b-a)
    blend_into(out[a:b], src, w)`,
    'Convert 24 fps video to 40 Hz audio, then allow eight rows before each attack. The chord starts at rows 22, 69 and 125. Each copy fades back into the looped room tone.'],
   ['wave','Edited audio','Listen to the downstrokes','Watch the hand cross the strings as each piano chord starts.'],
   ['review','Compare','Does each chord start on time?','Choose guitar or piano, then tap a strum to hear it.']
  ]},
 memory:{
  example:'Five cup swaps',model:'MiniMax-H3',title:'Where should the ball reappear after five swaps?',
  source:'',
  steps:[
   ['frames','Opening','Watch the middle cup','The ball stays under this cup as the cups change places. Try two swap orders and track where it ends up.'],
   ['swap','Cup order','Track cup B through the swaps','Astra records the cup positions after each swap. The orange line follows cup B, which hides the ball.',
    `order = [A, B, C]
hidden = order[1]
positions = [1]

for i, j in swaps:
    swap(order, i, j)
    ball = order.index(hidden)
    positions.append(ball)

reveal = positions[-1]`,
    'The program tracks cup identities outside the model. Each pair names two table positions. The location of cup B determines which lifts should be empty and which should reveal the ball.'],
   ['context','Latent context','Edit only the affected moments','Astra uses its swap record to determine which lifts should be empty and which should reveal the ball. It regenerates only the affected parts of the video, using the surrounding latents to keep the motion consistent.',
    [`# Order 1. Resample swap four.
z = copy(saved_latents)
context = z[60:97]
edit = complete(context, swap4,
                hole=(7, 23))

# Copy only the chosen rows.
z[0:2] = opening[0:2]
z[67:83] = edit[7:23]
z[145:162] = reveal_clip[145:162]`,
`# Order 2. Regenerate empty lifts.
z = copy(saved_latents)
holes = [(4, 11), (19, 25)]
patch = complete(z[120:157],
                 lifts, holes)
z[124:131] = patch[4:11]
z[139:145] = patch[19:25]
z[:7] = opening[:7]

# Recover foreground texture.
d = trial7 - trial4
z[150:162] += d[150:162]`],
    'Ranges include the first row and stop before the last index. The surrounding rows give the sampler context for each repair. Switch orders to see the corresponding program.'],
   ['decoder','VAE decoder','','<strong>Final output:</strong> The orange marker shows where the ball should be after each swap.'],
   ['review','Compare','The ball reappears under cup B','That’s the <strong>left cup</strong> in Order 1 and the <strong>right cup</strong> in Order 2.']
  ]}
};
const names=Object.keys(data.families);
const phases=['Input','Program','Program','Render','Review'];
const stageNames=['Input','Latent program · 1 of 2','Latent program · 2 of 2','Result','Review'];
art.review='<rect x="5" y="12" width="44" height="56" rx="2"/><rect x="61" y="12" width="44" height="56" rx="2"/><path d="M15 52 28 39 40 49M70 41 79 50 97 30" stroke-width="3"/><circle cx="34" cy="28" r="4"/>';

const $=s=>scope.querySelector(s);
const accent='var(--fire)',fg='var(--ink2)',faint='var(--rule)',soft='var(--soft)';
const shape=(d,stroke=fg,width=1.5,extra='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`;
const box=(x,y,w,h,fill,stroke='none',r=2,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const circ=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const txt=(x,y,label,hot=false,align='start')=>`<text x="${x}" y="${y}" text-anchor="${align}" class="${hot?'hot':''}">${label}</text>`;
const graph=(h,s,label)=>`<svg viewBox="0 0 310 ${h}" class="graph" role="img" aria-label="${label}">${s}</svg>`;
const sides=(label,value)=>`<div class="sides"><span>${label}</span><output>${value}</output></div>`;
const labels=(a,b)=>`<div class="labels"><span>${a}</span><span>${b}</span></div>`;
// Keep the meaning of a color with the plot that uses it.
function colorScale(type,stops,labels,title){
 const style='background:linear-gradient(to right,'+stops.join(',')+')';
 return '<div role="group" aria-label="'+title+'" class="mapScale '+type+'"><i aria-hidden="true" style="'+style+'"></i><div>'+labels.map(l=>'<span>'+l+'</span>').join('')+'</div></div>'
}
function colorChips(items){
 return '<div class="colorChips">'+items.map(([color,label])=>'<span><i aria-hidden="true" style="background:'+color+'"></i>'+label+'</span>').join('')+'</div>'
}
const hint=t=>`<p class="hint">${t}</p>`,note=t=>`<div class="note">${t}</div>`;
const go=(name,id='go')=>`<button id="${id}" class="go">${name}</button>`;
const graphSlot='<div id="chart"></div>';
const range=(label,a,b,value,inc=1)=>`<input id="parameter" aria-label="${label}" type="range" min="${a}" max="${b}" step="${inc}" value="${value}">`;
function fill(input){input.style.setProperty('--fill',100*(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min))+'%')}
function choices(label,names,index,fn,parent=$('#explore')){
 const el=document.createElement('div');el.className='choice';el.setAttribute('role','group');el.setAttribute('aria-label',label);
 names.forEach((text,i)=>{
  const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',String(i===index));
  b.addEventListener('click',()=>{for(const child of el.children)child.setAttribute('aria-pressed',String(child===b));fn(i)});
  el.append(b);
 });parent.append(el);
}
function speedControl(render){
 const el=$('#parameter');el.oninput=()=>{fill(el);render(Number(el.value))};el.oninput();
}
function controlsCompare(label,names){
 choices(label,names,variant,i=>{if(i===variant)return;variant=i;setFilm(frame);refresh()});
}
const swapPairs=[[[1,2],[0,1],[1,2],[0,1],[1,2]],[[0,1],[0,2],[1,2],[0,1],[0,2]]];
const places=['left','middle','right'];
function ledger(n){
 const pegs=['A','B','C']; const snapshots=[pegs.slice()];
 for(let [u,v] of swapPairs[order].slice(0,n)){
  [pegs[u],pegs[v]]=[pegs[v],pegs[u]]; snapshots.push(pegs.slice())
 }
 return snapshots;
}
let swapCount=1;
function cupsChart(n,reserve=false){
 const seq=ledger(reserve?5:n), pos=seq[n].indexOf('B');let s='',wires='';
 for(let i=0;i<seq.length;i++){
  if(i===n+1){s+='<g opacity=".42">';wires+='<g opacity=".32">'}
  let y=15+i*28;
  s+=txt(0,y+4,i?'Swap '+i:'Start',i===n);
  for(let j=0;j<3;j++){
   const x=104+j*84, name=seq[i][j], ball=name==='B';
   if(i){
    const prev=104+84*seq[i-1].indexOf(name);
    wires+=shape('M'+prev+' '+(y-27)+' L'+x+' '+y,ball&&i<=n?accent:faint,ball&&i<=n?2.5:1.45);
   }
  }
  for(let j=0;j<3;j++){
   const x=104+j*84, name=seq[i][j], ball=name==='B'&&i<=n;
   s+=box(x-15,y-10,30,20,ball?soft:'var(--bg)',ball?accent:faint,4)+txt(x,y+4,name,ball,'middle')
  }
 }
 if(seq.length>n+1){s+='</g>';wires+='</g>'}
 return graph(30+(reserve?5:n)*28,wires+s,'Cup identities after '+n+' swaps. The ball is under cup B on the '+places[pos]+'.')
}
function ledgerControl(){
 const out=$('#explore'),planning=step===1||step===2;
 const names=['Left','Middle','Right'];
 const full=step===1;
 const track=planning?$('#media'):out;
 if(planning)track.querySelector('#chart')?.remove();
 choices('Swap order',['Order 1','Order 2'],order,i=>{
  if(i===order)return;
  order=i;showProgram();
  if(!planning)setFilm(step===4?547:0);
  showTools();refresh()
 });
 if(full){
  out.insertAdjacentHTML('beforeend',sides('Swaps completed',swapCount+' / 5')+range('Swaps completed',0,5,swapCount))
 }
 if(step===3){
  out.insertAdjacentHTML('beforeend',go('Play from the first swap'));
  $('#go').onclick=()=>playFrom(data.cups[order][0]-4)
 }
 track.insertAdjacentHTML('beforeend',graphSlot);
 function draw(u){
  const at=ledger(u)[u].indexOf('B');
  if(full)$('#explore output').textContent=u+' / 5';
  const title=u===0?'Starting position':u===5?'Predicted reveal':('Swap '+swapPairs[order][u-1].map(j=>names[j].toLowerCase()).join(' and ')+' cups');
  $('#chart').innerHTML=cupsChart(u,planning||step===3)+sides(title,'Cup B · '+names[at])
 }
 if(full)speedControl(u=>{swapCount=u;draw(u)});
 else if(step===2)rowSpans(draw);
 else if(step===3){let prev=-1;onFrame=f=>{const u=data.cups[order].slice(1).filter(x=>f>=x-1).length;if(u!==prev)draw(u);prev=u}}
 else draw(5)
}
function forceGraph(frame){
 const [dx,dy]=data.flight[Math.max(0,Math.min(data.flight.length-1,frame-5))],theta=Math.atan2(dx,dy),len=Math.hypot(dx,dy)*3.5;
 function ray(a,n,color,dash=false){
  const x=114+n*Math.sin(a),y=89-n*Math.cos(a);
  return shape(`M114 89L${x} ${y}`,color,2.15,dash?'stroke-dasharray="4 4"':'')+
    shape(`M-4 6L0 0L4 6`,color,2,`transform="translate(${x} ${y}) rotate(${a*180/Math.PI})"`)
 }
 return graph(142,ray(theta-Math.PI/9,len,fg,true)+ray(theta,len,accent)+ray(Math.PI,9.80665*3.5,fg)+circ(114,89,3,fg)+
 shape('M179 44h18',fg,2,'stroke-dasharray="3 3"')+txt(206,48,'Original')+shape('M179 71h18',accent,2)+txt(206,75,'Tilted 20°',true)+shape('M188 94v15m-4 -5 4 5 4 -5',fg,1.7)+txt(206,106,'Gravity'),'Estimated thrust and gravity at this frame')
}
function waveGraph(index,f){
 const curve=data.wave[index];const p=5+300*f/124;
 return graph(96,shape('M5 37h300',faint,1)+curve.map((v,i)=>shape(`M${5+i*300/155} ${37-29*v} v${58*v}`,fg,1.15)).join('')+[18,46,80].map((t,i)=>{const x=5+300*t/124;return shape('M'+x+' 3v67',accent,1.5)+txt(x,86,String(i+1),true,'middle')}).join('')+shape('M'+p+' 5v64','var(--ink)',2),'Audio waveform with marks for the three strums')
}
function showTools(){
 let el=$('#explore');
 el.innerHTML='';
 onFrame=()=>{};
 const add=s=>el.insertAdjacentHTML('beforeend',s);
 if(active==='attention'){inspectChess();return}
 if(active==='denoising'){cradleExplorer();return}
 if(active==='refining'){paletteExplorer();return}
 if(active==='memory' && step>0){ledgerControl();if(step===3)addCupTrace();return}
 if(active==='reuse'){
  if(step===1||step===2){audioMap();return}
  let strum=0;
  const listen=()=>playFrom([18,46,80][strum]-7);
  if(step===4)choices('Sound',['Guitar','Piano'],variant,i=>{
   if(variant===i)return;
   variant=i;
   setFilm([18,46,80][strum]-7)
  });
  add(graphSlot);
  if(step===4)choices('Listen to a strum',['Strum 1','Strum 2','Strum 3'],0,i=>{strum=i;listen()});
  else add(hint('Each orange mark is a downstroke.'));
  onFrame=f=>{$('#chart').innerHTML=waveGraph(step===3||step===4&&variant===1?1:0,f)};return
 }
 if(step===0)return;
 if(active==='transport'){
  if(step===1||step===2){
   depthExplorer(step===2);return;
  }else if(step===3){
   fillComparison()
  }else{
   add('<div class="legend">Saved attempts · same frame</div>');
   controlsCompare('Matched frame',['Source','1','3','9','Final']);
   add('<div class="legend reviewLabel">Review focus</div>');
   choices('Review focus',['Follow ball','Backboard'],0,i=>{
    dunkFocus=i?'brace':'ball';customCrop=null;
    setFilm(i?105:93);refresh()
   });
   el.lastElementChild.id='focusModes';
   el.lastElementChild.lastElementChild.id='inspectBoard';
   add('<div id="finding" class="note"></div>');
   const brace=['Source view with the camera rig already removed.','The first orbit leaves gaps around the basket.','The arena fills in, but the support stretches.','The post briefly separates from the backboard.','Attempt 13 restores the top of the post and the diagonal brace.'];
   onFrame=()=>{
    const info=dunkFocus==='brace'?brace[variant]:'';
    $('#finding').hidden=!info;
    if($('#finding').textContent!==info)$('#finding').textContent=info
   };
  }
 }
 if(active==='planning'){
  if(step===1){
   add(graphSlot);
   onFrame=f=>{$('#chart').innerHTML=forceGraph(f)}
  }else if(step===2){
   choices('Projected target',['Recording','With target'],+targetOn,i=>{targetOn=!!i;refresh()})
  }else if(step===4){
   choices('View',['Recorded','Edited','Edited + path'],variant+Number(targetOn),i=>{
    const changed=variant!==Number(i!==0);
    variant=Number(i!==0);targetOn=i===2;
    if(changed)setFilm(frame);
    refresh()
   })
  }
 }
}

// The footage, source mask data, two measured feature planes, and a partial
// reprojection before filling the newly visible background are kept separate.
const depthCache=new Map();
function unpack(bytes){
 const data=Uint8Array.fromBase64?Uint8Array.fromBase64(bytes):Uint8Array.from(atob(bytes),ch=>ch.charCodeAt(0));
 return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer().then(x=>new Uint8Array(x));
}
function planes(f,projected){
 const key=(projected?'a':'s')+f;
 if(depthCache.has(key))return depthCache.get(key);
 const pair=embedded?embedded.plane(f,projected):Promise.resolve(projected?depthData.probe[f]:[depthData.seg[f],depthData.fields[f]]);
 const task=pair.then(input=>Promise.all(input.slice(0,2).map(unpack)));
 task.catch(()=>depthCache.delete(key));
 depthCache.set(key,task);
 if(depthCache.size>42)depthCache.delete(depthCache.keys().next().value);
 return task;
}
function sheet(w,h){
 const can=document.createElement('canvas');can.width=w;can.height=h;return can
}
function insert(parent,html){parent.insertAdjacentHTML('beforeend',html);return parent.lastElementChild}
function palette(stops){
 const rgb=new Uint8ClampedArray(1024);
 for(let k=0;k<256;k++){
  const u=k/255*(stops.length-1),n=Math.min(stops.length-2,Math.floor(u));
  for(let j=0;j<3;j++)rgb[4*k+j]=stops[n][j]*(1-(u-n))+stops[n+1][j]*(u-n);
  rgb[4*k+3]=255
 }
 return new Uint32Array(rgb.buffer)
}
const featureColors=[
 [[7,13,26],[23,51,73],[41,105,129],[110,181,186],[254,240,193]],
 [[98,210,227],[33,105,143],[12,21,34],[208,104,35],[255,226,152]]
];
const palettes=featureColors.map(palette);
function featureKey(display,gap=''){
 const stops=featureColors[display-1].map(c=>'rgb('+c.join(',')+')');
 const scale=display===1?['Lower activation','Higher activation']:['Negative','Zero','Positive'];
 const chip=gap==='stripes'?'repeating-linear-gradient(135deg,#211c1f 0 4px,#925d39 4px 6px)':'#0a1019';
 return colorScale('featureRamp',stops,scale,'Channel '+(display===1?69:66)+' activation')+
        (gap?colorChips([[chip,'Gap to fill']]):'')
}
function colorize(can,signals,ch){
 const ctx=can.getContext('2d'),im=ctx.createImageData(can.width,can.height),pixels=new Uint32Array(im.data.buffer),offset=ch*pixels.length,colors=palettes[ch];
 for(let i=0;i<pixels.length;i++)pixels[i]=colors[signals[i+offset]];
 ctx.putImageData(im,0,0)
}
const cutGroups=['Player','Ball','Rim & net','Board','Arena'];
const layerIndex=[4,3,3,2,4,0,1,-1];
const maskColors=['#ffb756','#e06325','#f7e2a9','#a2abbb','#1d2a3c'];
const maskPalette=layerIndex.map(i=>{
 const rgb=parseInt((maskColors[i]||'#161412').slice(1),16);
 return 0xff000000|(rgb&255)<<16|rgb&0xff00|rgb>>16
});
function depthExplorer(probe){
 const v=video,filmBox=$('.player'),tools=$('#explore'), media=$('#media');
 let selected=probe?-1:0,display=probe?1:0,solo=0,angle=probe?14:0,gaps=true;
 let request=0,current=null,waiting=null,lastrender=-1;
 const whole=sheet(640,360),part=sheet(640,360),matte=sheet(640,360),signal=sheet(probe?640:320,probe?360:180);
 const dest=sheet(960,540);dest.className='depthCanvas';dest.setAttribute('aria-label',probe?'Projected first-layer response at the chosen orbit angle':'Scene layers at the current frame');
 const bg=whole.getContext('2d'),maskctx=matte.getContext('2d'),maskimg=maskctx.createImageData(640,360),mask32=new Uint32Array(maskimg.data.buffer);
 const out=dest.getContext('2d'),cut=part.getContext('2d');
 const target=filmBox.querySelector('#toggle');filmBox.insertBefore(dest,target);
 const stamp=insert(filmBox,'<span class="depthStatus"></span>');
 const key=insert(media,'<div id="colorKey" class="featureKey" hidden></div>');
 const panel=insert(media,'<div class="layerPanel"></div>');
 if(probe){
  const anglebox=insert(panel,`<div class="angleRow">${sides('Change the orbit','14°')}${range('Orbit angle in degrees',0,20,angle)}${labels('0° · Original view','20° · Specified view')}</div>`);
  const slider=anglebox.querySelector('input');fill(slider);
  slider.oninput=()=>{angle=+slider.value;fill(slider);anglebox.querySelector('output').textContent=angle+'°';redraw()};
 }
 const strip=insert(panel,'<div class="layers" role="group" aria-label="Isolate a scene layer"></div>');
 const cards=cutGroups.map((name,i)=>{
  let b=insert(strip,`<button type="button" aria-label="Show ${name.toLowerCase()} layer"><canvas width="200" height="112"></canvas><span>${name}</span></button>`);
  b.onclick=()=>pick(i);return b
 });
 const wide=insert(panel,'<div class="stripNote"><span>Choose a layer or tap the frame.</span><button>Show all layers</button></div>');
 const all=wide.querySelector('button');all.onclick=()=>pick(-1);
 const text=insert(tools,'<div class="note" id="layerTip"></div>');
 const inspect=insert(tools,'<details class="featureOptions"><summary>'+(probe?'Inspect layers and channels':'Inspect channels and masks')+'</summary></details>');
 if(probe)inspect.append(strip,wide);
 const chart=probe?insert(inspect,'<div class="orbitPlan"></div>'):null;
 const signalNames=probe?['Ch. 69','Ch. 66']:['Video','Ch. 69','Ch. 66'];
 insert(inspect,'<div class="legend">VAE encoder · first convolution</div>');
 choices('Representation',signalNames,probe?0:display,i=>{
  display=i+(probe?1:0);
  if(solo===2){
   solo=0;
   tools.querySelectorAll('[aria-label="Layer view"] button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===0)))
  }
  redraw()
 },inspect);
 const explanation=insert(inspect,'<p class="hint" id="reading"></p>');
 if(probe){
   choices('Exposed areas',['Show gaps','Hide marks'],0,i=>{gaps=!i;redraw()},inspect);
 }else{
   choices('Layer view',['In context','Isolate','Mask'],0,i=>{solo=i;redraw()},inspect);
 }
 function markPlane(){
  if(probe)return;
  const lines=[['plane[player]'],['plane[ball]'],['plane[rim]'],['plane[board]','plane[brace]'],['plane[arena]']];
  highlightCode(...(lines[selected]||[]))
 }
 function pick(i){selected=selected===i?-1:i;markPlane();redraw()}
 markPlane();
 function rowBG(d,w,h){d.fillStyle='#0a1019';d.fillRect(0,0,w,h)}
 function applyMask(i,flat=false){
  const ids=current[0];
  for(let k=0;k<ids.length;k++){
   const id=ids[k];
   mask32[k]=(i<0?id!==7:layerIndex[id]===i)?0xffffffff:0
  }
  maskctx.putImageData(maskimg,0,0);
  cut.clearRect(0,0,640,360);cut.drawImage(whole,0,0);
  if(flat){cut.fillStyle='#ffc16c';cut.fillRect(0,0,640,360)}
  cut.globalCompositeOperation='destination-in';cut.drawImage(matte,0,0);cut.globalCompositeOperation='source-over'
 }
 function paint(){
  if(!current||v!==video||!dest.isConnected||(!display&&v.readyState<2))return;
  if(display){
   colorize(signal,current[1],display-1);
   bg.drawImage(signal,0,0,640,360)
  }else bg.drawImage(v,0,0,640,360);
  const allShown=selected===-1;
  rowBG(out,960,540);
  if(!allShown&&!solo&&!probe){out.globalAlpha=probe?.18:.24;out.drawImage(whole,0,0,960,540);out.globalAlpha=1}
  if(allShown){
   if(solo===2){
    const ids=current[0];for(let i=0;i<ids.length;i++)mask32[i]=maskPalette[ids[i]];
    maskctx.putImageData(maskimg,0,0);out.drawImage(matte,0,0,960,540)
   }else {applyMask(-1);out.drawImage(part,0,0,960,540)}
  }
  for(let i=0;i<5;i++){
   applyMask(i);
   const ctx=cards[i].querySelector('canvas').getContext('2d');
   rowBG(ctx,200,112);
   // Keep the thumbnails registered to the whole frame for every group.
   ctx.drawImage(part,0,0,200,112);
   cards[i].setAttribute('aria-pressed',String(selected===i));
   if(selected===i){
    if(solo===2)applyMask(i,true);
    if(!solo){
     out.shadowColor='#ffaf4b';out.shadowBlur=5;
     out.drawImage(part,0,0,960,540);
     out.shadowBlur=0
    }
    out.drawImage(part,0,0,960,540)
   }
  }
  if(probe&&angle>0&&gaps&&allShown){
   const ids=current[0];
   for(let k=0;k<ids.length;k++)mask32[k]=ids[k]===7?(((k%640+((k/640)|0))%14)<2?0xff34517c:0xff1f1c21):0;
   maskctx.putImageData(maskimg,0,0);out.drawImage(matte,0,0,960,540)
  }
  dest.dataset.index=String(current[2]);dest.dataset.mode=String(display);dest.dataset.layer=String(selected);
  all.disabled=allShown;
  if(chart){
   chart.innerHTML=orbitPlan(angle,selected);
   const opt=tools.querySelector('[aria-label="Exposed areas"]');opt.hidden=!allShown
  }
  const mask=solo===2;
  stamp.textContent=(allShown?'All layers':cutGroups[selected])+'  ·  '+(mask?'Mask':display?'Channel '+(display===1?'69':'66'):'Source');
  const tips=probe?
    ['The player stays near the pivot. The program transports his pose from the source frame.','The ball follows the player here. At the rim, the program switches it toward the hoop’s motion.','The rim turns around its center. The net follows the same transform.','The board and the steel brace rotate on different planes. This keeps the brace from stretching across the glass.','Distant seats shift farther. The first pass has no features for parts of the arena the source camera could not see.']:
    ['The player is about 6 m away. He stays at the center of the orbit.','The ball gets a separate mask so its motion can follow the hand and then the rim.','The rim and net stay attached as the camera turns.','The backboard and its support need separate planes. The program lets the crowd show through the glass.','The stands are about 12 m away. Dark gaps mark seats hidden behind the player and basket.'];
  const newtip=allShown?(probe&&angle>0&&gaps?'The program fills the gaps with features from other frames and newly generated detail.':probe?'The camera turns around the player. Later steps borrow features and generate what the new view exposes.':'Near and distant layers move by different amounts as the view turns.'):tips[selected];
  if(text.textContent!==newtip)text.textContent=newtip;
  const gap=probe&&angle>0&&allShown?(gaps?'stripes':'plain'):'';
  const mode=mask?'mask'+selected:display+gap;
  if(key.dataset.mode!==mode){
   key.dataset.mode=mode;
   key.hidden=!mask&&!display;
   if(mask){
    const items=allShown?cutGroups.map((s,i)=>[maskColors[i],s]):[['#ffc16c',cutGroups[selected]+' mask'],['#0a1019','Other layers']];
    key.innerHTML=colorChips(items)
   }else key.innerHTML=display?featureKey(display,gap):'';
   explanation.textContent=mask?'The mask shows which part of the frame belongs to each layer.':[
     'Choose a channel to see its response to the same frame.',
     'Dark blue marks lower activation. Pale yellow marks higher activation.',
     'Blue marks negative activation and orange marks positive activation. Near zero, the map is dark.'
   ][display];
   tools.querySelectorAll('[aria-label="Representation"] button').forEach((b,i)=>b.setAttribute('aria-pressed',String(!mask&&display===i+(probe?1:0))))
  }
  if(!probe){lastrender=current[2];$('#frame').textContent='Frame '+lastrender;$('#rate').textContent=mask?'Layer mask':display?'First convolution':'30 fps'}
 }
 function redraw(){
  if(v!==video||!dest.isConnected)return;
  const index=probe?angle:frame;
  if(current&&current[2]===index){if(waiting!==null){request++;waiting=null}paint();return}
  if(waiting===index)return;
  waiting=index;const token=++request;
  planes(index,probe).then(([seg,f])=>{
   if(v!==video||request!==token)return;
   waiting=null;current=[seg,f,index];paint()
  }).catch(()=>{stamp.textContent='Open in a recent browser to see layers';dest.hidden=true;});
 }
 function hit(e){
   if(!current)return;
   const r=dest.getBoundingClientRect(),x=Math.min(639,Math.max(0,Math.floor((e.clientX-r.left)*640/r.width))),y=Math.min(359,Math.max(0,Math.floor((e.clientY-r.top)*360/r.height)));
   const found=layerIndex[current[0][x+640*y]];
   if(probe&&!inspect.open)inspect.open=true;
   if(found>=0)pick(found);else pick(-1)
 }
 if(target)target.hidden=true;
 dest.onclick=hit;
 v.addEventListener('seeked',redraw);v.addEventListener('loadeddata',redraw);
 onFrame=redraw;redraw()
}

function orbitPlan(angle,which){
 // Sideways camera displacement in a schematic overhead view. The projection in
 // the main panel uses the source-relative pose and full 3-D plane transforms.
 const a=angle*Math.PI/180,x=74+47*Math.sin(a),y=64+47*Math.cos(a),tx=74-47*Math.tan(a);
 const ink='var(--ink2)',hot='var(--accent)';
 let s=shape('M12 17H139',which===4?hot:ink,2.3)+repeat(11,i=>box(15+i*11,9,7,5,which===4?accent:faint))+
 shape('M74 17V111',ink,1,'stroke-dasharray="3 4"')+shape('M74 111A47 47 0 0 0 90.08 108.17',fg,1.3)+
 shape('M'+x+' '+y+'L'+tx+' 17',accent,1.75)+
 circ(tx,17,3.3,hot)+circ(74,64,5.5,hot)+
 '<g transform="translate('+x+' '+y+') rotate('+-angle+')">'+box(-7,-4,14,10,accent)+shape('M-4 -4l-3 -4h14l-3 4',accent,1.6)+'</g>'+
 txt(154,19,'Arena plane',which===4)+txt(305,19,'12 m',which===4,'end')+
 txt(154,68,'Player pivot',which===0||which===1)+txt(305,68,'6 m',which===0||which===1,'end')+
 txt(154,112,'Camera orbit',true)+txt(305,112,angle+'°',true,'end');
 return graph(122,s,'Top view of approximate scene depths. The camera turns '+angle+' degrees around the player.')+'<div class="legend">Top view · estimated depths</div>'
}

// Measurements and comparisons are local to each archived experiment.
const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x));
// Two panels of the same half-speed strip share a time base. These landmarks
// follow the visible board boundaries in each crop. They are annotations only.
// [clip frame, left edge of c6, top of c6, border with c5, bottom of c5]
const squareEdges=[
 [[0,187,183,208,237],[9,183,183,207,235],[16,185,184,208,235],[21,185,185,209,236],
  [32,183,186,210,237],[38,183,187,211,239],[44,183,190,214,241],[49,184,194,219,246],
  [54,183,200,224,252],[59,184,207,231,258],[62,185,211,234,261],[65,186,213,236,262]],
 [[0,187,183,208,237],[9,183,183,207,235],[16,185,184,208,235],[21,184,185,209,236],
  [25,183,186,210,238],[32,182,188,212,240],[38,181,190,214,242],[44,181,193,218,245],
  [49,182,198,222,250],[54,183,203,227,255],[59,184,210,234,262],[62,185,212,236,262],[65,186,214,236,262]]
];
function knightMarks(f,after,paired=false,targetOnly=false,prediction=false){
 const points=squareEdges[+after];
 const i=Math.max(1,points.findIndex(p=>p[0]>=f));
 const a=points[i-1],b=points[i];
 const [,x,top,mid,end]=a.map((v,j)=>v+(b[j]-v)*(f-a[0])/(b[0]-a[0]));
 const gold='#ffcb70',white='#fffdf8';
 function label(text,y,color){
  return box(14,y-15,111,30,'#181613ef','none',6)+
   '<text x="69.5" y="'+(y+5.5)+'" fill="'+color+'" text-anchor="middle" font-size="16" font-weight="630">'+text+'</text>'
 }
 function edge(d,color){
  return shape(d,'#241b15cb',4.8)+shape(d,color,2.3)
 }
 // Leave the base of the piece visible, including where it occludes an edge.
 function mark(c6,text){
  const l=x-(c6?0:8),r=l+(c6?63:67),t=c6?top:mid,u=c6?mid:end;
  const color=c6?gold:white, y=(t+u)*.5;
  const outline=edge('M'+(l+6)+' '+(t+2)+' h-6 L'+(l-7)+' '+(u-1)+' L'+(r-3)+' '+u+' L'+r+' '+(t+3)+' h-6',color);
  if(paired)return outline;
  const ty=y+(c6?-12:12);
  return outline+edge('M121 '+ty+' H136 L'+(l-5)+' '+y,color)+label(text,ty,color)
 }
 if(targetOnly){
  const y=(top+mid)/2;
  return mark(true)+edge('M140 '+y+' H'+(x-4),gold)+box(105,y-13,39,26,'#181613ef','none',5)+
   '<text x="124.5" y="'+(y+5.5)+'" fill="'+gold+'" text-anchor="middle" font-size="16" font-weight="620">c6</text>'
 }
 if(paired)return f>=44?mark(after):'';
 if(!after&&f<13){
  const h=top-61;
  return edge('M121 '+h+' H138 L'+(x-13)+' '+(h+11),white)+label('Start · b8',h,white)+mark(true,'Target · c6')
 }
 if(prediction)return mark(true,'Knight · c6')+mark(false,'Empty · c5');
 if(after)return mark(true,f<28?'Target · c6':'Lands · c6')+(f>=43?mark(false,'Empty · c5'):'');
 return mark(true,'Target · c6')+(f>=29?mark(false,'Lands · c5'):'')
}
// Each saved preview is the chosen prediction of the same video frame.
// The rejected proposals have scores only.
function inspectSearch(checks){
 highlightCode('if value >');
 const panel=insert($('#media'),`<figure class="landing">
  <div class="player">
   <img alt="Predicted board with the black knight on c6 and c5 empty">
   <svg class="marks" viewBox="0 0 440 352" aria-hidden="true">${knightMarks(57,true,false,false,true)}</svg>
   <span class="landingTag"></span>
  </div>
  <figcaption><div class="checkRow">
   <button aria-label="Previous check">${icon('<path d="M15 5 8 12l7 7"/>')}</button>
   <label for="checkIndex"></label>
   <input type="range" id="checkIndex" min="1" max="${checks.length}" value="1" step="1" aria-label="Search check">
   <button aria-label="Next check">${icon('<path d="m9 5 7 7-7 7"/>')}</button>
  </div><p class="checkNote">Astra repeats the search as MiniMax-H3 generates the video. Each check shows a prediction of the same frame.</p></figcaption>
 </figure>`);
 const chart=insert($('#explore'),'<div class="searchScores" aria-live="polite"></div>');
 const slider=panel.querySelector('input'), picture=panel.querySelector('img');
 const [prev,next]=panel.querySelectorAll('button');
 function select(index){
  const {scores,selected,image}=checks[index];
  const n=scores.length-1, before=scores[0].toFixed(2), after=scores[selected].toFixed(2);
  const label='Check '+(index+1)+' of '+checks.length;
  slider.value=index+1;fill(slider);
  panel.querySelector('label').textContent=label;
  slider.setAttribute('aria-valuetext',label);
  prev.disabled=index===0;next.disabled=index===checks.length-1;
  picture.src=embedded?.image?embedded.image(image):'lessons/'+image;
  panel.querySelector('.landingTag').textContent=selected?'Preview · Variation '+selected:'Preview · Current version';
  const decision=selected?'MiniMax-H3 continues from variation '+selected+'.':'No variation scores better. MiniMax-H3 keeps the current latents.';
  const value=selected?before+' → '+after:before;
  const bars=scores.map((score,i)=>{
   const name=i?'Variation '+i:'Current';
   const text=name+' · '+score.toFixed(3)+(selected===i?' · selected':'');
   return '<div'+(i===selected?' class="picked"':'')+' role="img" aria-label="'+text+'" title="'+text+'"><i style="height:'+(score/5*100)+'%"></i></div>'
  });
  chart.innerHTML=sides('Board score',value)+
   '<p class="scoreGoal">Astra’s program gives higher scores to landings with the knight on <strong>c6</strong> and <strong>c5</strong> empty.</p>'+
   '<div class="scoreBars"><div>'+bars[0]+'</div><div>'+bars.slice(1).join('')+'</div></div>'+
   '<div class="scoreAxis"><span>Current</span><span>'+n+' variations</span></div>'+
   '<div class="searchChoice">'+decision+'</div>'
 }
 prev.onclick=()=>select(slider.valueAsNumber-2);
 next.onclick=()=>select(slider.valueAsNumber);
 slider.oninput=()=>select(slider.valueAsNumber-1);
 select(0)
}
// The archive records the starting mixture weight g per DiT patch. This
// stationary texture encodes g without changing or reading any source pixels.
function chessRestart(tools, data, rowAt, jump){
 const player=$('.player');
 const layer=insert(player,'<canvas class="noiseGuide" width="220" height="176" aria-hidden="true"></canvas>');
 const ctx=layer.getContext('2d');
 const {width:w,height:h}=layer,im=ctx.createImageData(w,h);
 const [ox,oy]=data.clip.origin,patch=new Uint16Array(w*h);
 let state=17,last=-1;
 const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)+.5)/4294967296;
 for(let i=0;i<patch.length;i++){
  const x=ox+2*(i%w),y=oy+2*Math.floor(i/w);
  patch[i]=Math.floor(x/32)+21*Math.floor(y/32);
  const n=Math.sqrt(-2*Math.log(random()))*Math.cos(2*Math.PI*random());
  im.data[4*i]=im.data[4*i+1]=im.data[4*i+2]=128+86*n
 }
 const switcher=insert(player,'<button type="button" role="switch" class="noiseSwitch" aria-checked="true">Noise overlay<i aria-hidden="true"></i></button>');
 switcher.onclick=()=>{
  layer.hidden=!layer.hidden;
  switcher.setAttribute('aria-checked',String(!layer.hidden))
 };
 const rows=Array.from({length:film.count},(_,f)=>rowAt(f));
 const levels=rows.map(r=>data.noise[r].reduce((a,b)=>a+b,0)/(64*data.noise[r].length));
 const x=f=>6+298*f/film.end,y=f=>71-63*levels[f];
 const d=levels.map((_,f)=>(f?'L':'M')+x(f)+' '+y(f)).join(' ');
 const chart=insert(tools,'<div class="restartChart">'+sides('Latent noise level','')+
  '<div class="noisePlot">'+graph(76,shape('M6 71H304',faint,1)+'<path fill="'+soft+'" d="'+d+' V71H6Z"/>'+shape(d,accent,2.4)+
  '<g class="now"><path stroke="'+fg+'" stroke-dasharray="3 4"/>'+circ(0,0,5,accent)+'</g>',
  'Mean noise weight across the frame as the knight moves.')+
  '<input class="seekNoise" type="range" min="0" max="'+film.end+'" step="1" aria-label="Scrub the latent noise graph"></div>'+
  labels('Before the move','After the move')+'</div>');
 const slider=chart.querySelector('input');
 slider.oninput=()=>jump(+slider.value);
 const stops=[2,14,22];
 choices('Jump to a moment in the move',['Before the lift','In the air','Over c6'],1,i=>jump(stops[i]));
 insert(tools,'<p class="hint noiseLegend">The grain illustrates each latent patch’s noise level. The graph shows the average across the frame.</p>');
 const marker=chart.querySelector('.now'), output=chart.querySelector('output');
 const buttons=[...tools.querySelectorAll('.choice button')];
 highlightCode('g =');
 onFrame=f=>{
  const r=rows[f];
  if(last!==r){
   const g=data.noise[r];
   // Cap opacity so the board remains legible at a noise weight of 1.
   for(let i=0;i<patch.length;i++)im.data[4*i+3]=255*.44*g[patch[i]]/64;
   ctx.putImageData(im,0,0);layer.dataset.row=r;last=r
  }
  marker.setAttribute('transform','translate('+x(f)+' '+y(f)+')');
  marker.querySelector('path').setAttribute('d','M0 0V'+(71-y(f)));
  slider.value=f;
  output.textContent=Math.round(100*levels[f])+'%';
  slider.setAttribute('aria-valuetext','Frame '+(data.clip.first+f)+', '+output.textContent+' noise');
  const selected=f<9?0:f<19?1:f<=23?2:-1;
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)))
 }
}
function inspectChess(){
 const tools=$('#explore'),data=extra.chess,v=video;
 const rowAt=f=>data.times.reduce((best,t,i)=>Math.abs(t-f-data.clip.first)<Math.abs(data.times[best]-f-data.clip.first)?i:best,0);
 const jump=f=>{v.pause();started=true;seek(f)};
 if(step===3){inspectSearch(data.search);return}
 if(step===5){
  const head=document.createElement('div');
  head.className='knightLabels';
  const stages=lessons.attention.steps;
  head.innerHTML='<b>'+stages[0][1]+' · c5</b><b>'+stages[4][1]+' · c6</b>';
  $('.player').before(head);
  $('.player').classList.add('knightPair');
  onFrame=f=>{$('.marks').innerHTML=knightMarks(f,false,true)+'<g transform="translate(440 0)">'+knightMarks(f,true,true)+'</g>'};
  return
 }
 if(step===0||step===4){
  const after=step===4;
  const stops=after?[32,49]:[0,22,49];
  choices('Jump to a moment in the move',after?['On c6','Hand lifts']:['On b8','Over c6','On c5'],stops.length-1,i=>jump(stops[i]));
  insert(tools,go('Replay the move')).onclick=()=>playFrom(0);
  onFrame=f=>{
   $('.marks').innerHTML=knightMarks(f,after);
   const phase=after?(f>=43?1:f>=28?0:-1):(f>=29?2:f>=20&&f<=23?1:f<13?0:-1);
   tools.querySelectorAll('.choice button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===phase)))
  };
  return
 }
 if(step===1){chessRestart(tools,data,rowAt,jump);return}
 // Show the programmed logit bias for one frame-zero key before normalization.
 // Both crops come from the same decoded frame of the earlier rollout.
 const player=$('.player'),head=document.createElement('div');
 head.className='knightLabels';
 head.innerHTML='<b>Original plan</b><b>Revised plan</b>';
 player.before(head);
 const cx=94,cy=20,w=220,h=288;
 player.style.aspectRatio=2*w+'/'+h;
 player.classList.add('knightPair','planPair');
 const views=insert(player,'<canvas class="planViews" width="'+(2*w)+'" height="'+h+'" aria-hidden="true"></canvas>');
 const ctx=views.getContext('2d');
 const layer=insert(player,'<div class="knightBias" role="img" aria-label="Both plans use the same footage. The strongest attention boost reaches the patch over c6 nine frames earlier in the revised plan."></div>');
 const maps=data.paths.map((_,i)=>{
  const canvas=insert(layer,'<canvas class="gainPlane" width="'+w+'" height="'+h+'" aria-hidden="true"></canvas>');
  canvas.dataset.plan=i?'revised':'original';
  return canvas.getContext('2d')
 });
 const guides=insert(layer,'<svg class="planGuide" viewBox="0 0 '+(2*w)+' '+h+'" aria-hidden="true"></svg>');
 const ref=insert(tools,'<div class="knightRef"><div><img width="160" height="112" alt="Black’s knight on b8 before the move" src="'+data.clip.reference+'"><span></span></div><div><strong>The knight before the move · b8</strong><p>The hand covers most of the knight as it moves. This earlier frame gives MiniMax-H3 a clear view of the piece.</p></div></div>');
 ref.querySelector('img').dataset.key=data.paths[1].source.join(',');
 const controls=insert(tools,'<div class="planControls"></div>');
 const replay=insert(controls,go('Replay to c6'));
 const toggle=insert(controls,'<button class="knightToggle">Hide overlay</button>');
 function showOverlay(visible){
  layer.hidden=!visible;
  toggle.textContent=visible?'Hide overlay':'Show overlay'
 }
 toggle.onclick=()=>showOverlay(layer.hidden);
 replay.onclick=()=>{showOverlay(true);playFrom(0)};
 const [ox,oy]=data.clip.origin;
 function drawBias(g,piece,row){
  const [x,y,gain]=piece.path[row],[sx,sy]=piece.width;
  const cell=Math.floor(x/32)+21*Math.floor(y/32);
  g.canvas.dataset.row=row;g.canvas.dataset.patch=cell;
  g.clearRect(0,0,w,h);
  for(let i=0;i<357;i++){
   const l=i%21*32,t=Math.floor(i/21)*32;
   const dx=(l+16-x)/sx,dy=(t+16-y)/sy;
   const bias=gain*Math.exp(-.5*(dx*dx+dy*dy));
   if(i===cell)g.canvas.dataset.value=bias;
   if(bias<.06)continue;
   g.fillStyle='rgba(255,134,12,'+(.76*bias/6)+')';
   g.fillRect(l-ox-cx,t-oy-cy,32,32);
   if(bias>.75){
    g.strokeStyle='rgba(255,216,147,'+Math.min(.96,bias*.3)+')';
    g.lineWidth=1.5;g.strokeRect(l-ox-cx+1,t-oy-cy+1,30,30)
   }
  }
 }
 function draw(f){
  if(v!==video||v.readyState<2||v.seeking)return;
  const row=rowAt(f);
  for(let i=0;i<2;i++){
   ctx.drawImage(v,film.crop[0]+cx,cy,w,h,i*w,0,w,h);
   drawBias(maps[i],data.paths[i],row)
  }
  const square=knightMarks(f,false,true,true);
  guides.innerHTML=[0,w].map(left=>'<g transform="translate('+(left-cx)+' '+(-cy)+')">'+square+'</g>').join('');
  views.dataset.frame=data.clip.first+f
 }
 v.addEventListener('seeked',()=>draw(frame));
 v.addEventListener('loadeddata',()=>draw(frame));
 highlightCode('logits[');
 onFrame=draw
}
const audioColors=[[34,169,194],[9,21,37],[252,185,102]];
function audioCells(parent,record,title){
 const p=insert(parent,'<div class="soundGrid"><div class="legend">'+title+'</div><div class="latentTrack"></div></div>');
 const t=p.lastElementChild,can=sheet(record[0].length,record.length),ctx=can.getContext('2d');
 const colors=palette(audioColors),pixels=ctx.createImageData(can.width,can.height),values=new Uint32Array(pixels.data.buffer);
 record.forEach((row,j)=>row.forEach((n,i)=>{values[j*can.width+i]=colors[Math.round((n+100)*255/200)]}));
 ctx.putImageData(pixels,0,0);t.append(can);
 can.setAttribute('aria-label',title+'. Each row is one audio channel. Time runs from left to right.');
 insert(p,colorScale('audioRamp',audioColors.map(c=>'rgb('+c.join(',')+')'),['Below mean','Channel mean','Above mean'],'Value relative to the piano sample, per channel'));
 return t
}
function audioMap(){
 let start=[22,69,125],end=[69,125,207],strikes=[18,46,80];
 const area=$('#explore');
 if(step===1){
  const t=audioCells(area,extra.piano.sample,'Saved piano sample · 32 channels');
  insert(t,'<div class="onset" style="left:9.76%"></div>');
  insert(area,hint('Time runs left to right. Each row is one audio channel.'));
  return
 }
 const controls=insert(area,'<div class="pairedSound"></div>');
 const one=audioCells(controls,extra.piano.sample,'Piano sample');
 one.parentNode.querySelector('.audioRamp').remove();
 const band=insert(one,'<div class="noteRange selected" style="left:0%"></div>');
 const strip=audioCells(controls,extra.piano.final,'Output audio latents · 40 steps per second');
 let cursor=insert(strip,'<div class="onset"></div>');
 let spans=start.map((n,i)=>insert(strip,`<div class="noteRange" style="left:${100*n/207}%;width:${100*(end[i]-n)/207}%"></div>`));
 const cap=insert(area,'<div class="strikeInfo"></div>');
 choices('Chord placement',['Strum 1','Strum 2','Strum 3'],0,i=>{video.pause();started=true;seek(strikes[i])});
 const prev=onFrame;
 onFrame=f=>{
   prev(f);
   const row=Math.round(f/24*40),n=row>=125?2:row>=69?1:0;
   cursor.style.left=100*row/207+'%';
   spans.forEach((x,i)=>x.classList.toggle('selected',n===i));
   area.querySelectorAll('.choice button').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
   band.style.width=100*(end[n]-start[n])/82+'%';
   cap.innerHTML=sides('Frame '+strikes[n]+' → onset at step '+(start[n]+8),'Strum '+(n+1));
 };
 insert(area,hint('Orange marks the copied segment. The white line tracks playback.'));
}
function hull(nx,ny,ex,ey,w){
 const x=(nx-200)*636/440,y=ny*520/360,theta=Math.atan2((nx-ex)*636/440,(ey-ny)*520/360)*180/Math.PI,L=Math.hypot((ex-nx)*636/440,(ey-ny)*520/360),r=w*.72;
 const d='M0 0L'+r+' '+(2*r)+'V'+(L-r)+'l'+(.32*r)+' '+r+'h'+(-2.64*r)+'l'+(.32*r)+' '+(-r)+'V'+(2*r)+'Z';
 return '<g transform="translate('+x+' '+y+') rotate('+theta+')">'+shape(d,'#39230d',5)+shape(d,'#ffbf58',3)+'<path d="'+d+'" fill="#ffb348" opacity=".2"/></g>'
}
function targetHull(t){
 const k=clamp(t-5,0,data.flight.length-1);
 const points=data.flight.map(g=>[(g[2]-200)*636/440,g[3]*520/360]);
 const [a,b,c,d,w]=data.flight[k].slice(4);
 const path='M'+points.join(' L');
 return shape(path,'#302215',5,'stroke-dasharray="9 10"')+shape(path,'#ffc363',2.75,'stroke-dasharray="9 10"')+
 hull(a,b,c,d,w)
}
function addCupTrace(){
 const area=$('#media'),previous=onFrame;
 const tab=insert(area,'<div class="cupTracker"><div class="cupPositions" aria-label="Expected cup positions"></div></div>');
 const button=insert(area,'<div class="swapStrip"></div>');
 for(let i=0;i<6;i++){
  const b=insert(button,'<button>'+(i?'Swap '+i:'Start')+'</button>');
  b.onclick=()=>{video.pause();started=true;seek(i?data.cups[order][i]-1:24)}
 }
 let n=-1;
 onFrame=f=>{
  previous(f);
  const rev=data.cups[order].slice(1).filter(x=>f>=x-1).length;
  if(rev!==n){
   n=rev;
   tab.querySelector('.cupPositions').innerHTML=ledger(n)[n].map(letter=>'<span class="'+(letter==='B'?'carrying':'')+'">'+letter+(letter==='B'?'<i></i>':'')+'</span>').join('');
   [...button.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  }
 }
}
// Magnified details keep their time and crop locked to the reviewed frame.
function detailLens(v){
 const media=$('#media'),pl=$('.player');
 if(step!==4||active!=='transport')return;
 const [W,H]=[1280,720];
 const reference=variant!==4?variant:dunkFocus==='brace'?3:0;
 const views=[['Source','Attempt 1','Attempt 3','Attempt 9'][reference],'Final · 13'];
 const pos=dunkFocus==='brace'?[.211,.255,.38]:[.5,.5,.32];
 const sw=Math.round(W*pos[2]),sh=Math.round(sw*.59);
 let x=Math.round(pos[0]*W-sw/2),y=Math.round(pos[1]*H-sh/2);
 if(customCrop)[x,y]=customCrop;
 const plate=insert(media,`<div class="macros"></div>`);
 const outputs=views.map((label,i)=>{
  const target=insert(plate,`<div><canvas width="${sw}" height="${sh}"></canvas><span>${label}</span></div>`);
  return target.querySelector('canvas').getContext('2d')
 });
 const box=insert(pl,'<div class="lensBox"></div>');
 const tool=insert(media,'<div class="lensHelp"></div>');
 tool.textContent='Drag the outline to compare another area.';
 {
  box.tabIndex=0;box.setAttribute('role','group');box.setAttribute('aria-label','Comparison region. Use arrow keys to reposition.');
  box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);move(e)};
  box.onpointermove=e=>{if(box.hasPointerCapture(e.pointerId))move(e)};
  box.onkeydown=e=>{
   const m={ArrowUp:[0,-8],ArrowDown:[0,8],ArrowLeft:[-8,0],ArrowRight:[8,0]}[e.key];
   if(!m)return;e.stopPropagation();e.preventDefault();x+=m[0];y+=m[1];moveCrop();
  };
 }
 function moveCrop(){
  customCrop=[clamp(x,0,W-sw),clamp(y,0,H-sh)];
  for(const b of scope.querySelectorAll('#focusModes button'))b.setAttribute('aria-pressed','false');
  draw()
 }
 function move(e){
  const bounds=pl.getBoundingClientRect();
  x=Math.round((e.clientX-bounds.left)*W/bounds.width-sw/2);y=Math.round((e.clientY-bounds.top)*H/bounds.height-sh/2);moveCrop()
 }
 let dual=null;
 {
  dual=document.createElement('video');dual.muted=true;dual.playsInline=true;dual.preload='auto';
  dual.onloadedmetadata=()=>{if(v===video)dual.currentTime=(frame+.08)/film.fps};
  dual.onseeked=()=>{if(v===video){if(Math.abs(dual.currentTime-v.currentTime)>.045)dual.currentTime=v.currentTime;else draw()}};
  const other=variant===4?(reference===3?'dunk-stage3':'dunk-source'):'dunk-media';
  dual.src=typeof movie==='function'?movie(other):'lessons/'+other+'.mp4';
  v.addEventListener('playing',()=>{dual.currentTime=v.currentTime;dual.play().catch(()=>{})});
  v.addEventListener('pause',()=>{dual.pause();if(dual.readyState>0)dual.currentTime=v.currentTime});
  v.cleanupLens=()=>{dual.onseeked=dual.onloadedmetadata=null;dual.pause();dual.removeAttribute('src');dual.load()};
 }
 function draw(){
  if(v!==video)return;
  if(dunkFocus==='ball'&&!customCrop){
   const [cx,cy]=data.ball[frame];
   x=Math.round(cx-sw/2);y=Math.round(cy-sh/2)
  }
  x=clamp(x,0,W-sw);y=clamp(y,0,H-sh);
  box.style.cssText='width:'+100*sw/W+'%;height:'+100*sh/H+'%;left:'+100*x/W+'%;top:'+100*y/H+'%;';
  if(v.readyState<2||v.seeking)return;
  if(dual){
   if(dual.readyState>=1&&Math.abs(dual.currentTime-v.currentTime)>.05)dual.currentTime=v.currentTime;
   if(dual.readyState<2||dual.seeking)return;
   const sources=variant===4?[dual,v]:[v,dual];
   sources.forEach((src,i)=>outputs[i].drawImage(src,x,y,sw,sh,0,0,sw,sh))
  }
  plate.dataset.at=frame
 }
 v.addEventListener('seeked',draw);v.addEventListener('loadeddata',draw);v.lens=draw;draw()
}
function fillComparison(){
 const v=video,p=$('.player'),tools=$('#explore');
 const canvas=sheet(640,360);canvas.className='fillProbe';canvas.hidden=true;p.append(canvas);
 const key=insert($('#media'),'<div class="featureKey" hidden>'+featureKey(1,'stripes')+'</div>');
 let pending=false;
 function dismiss(){pending=false;key.hidden=true;canvas.hidden=true;$('#probeControl').hidden=true;$('#compare84').hidden=false}
 const button=insert(tools,'<button class="go" id="compare84">See how the gaps were filled</button>');
 const ctrl=insert(tools,`<div id="probeControl" hidden>${range('Move the comparison divider',0,100,53)}${labels('Feature projection','Final render')}${hint('Drag the divider to compare channel 69 on the left with the final render on the right.')}</div>`);
 const handle=insert(p,'<div class="fillLine" hidden></div>');
 const leave=()=>{handle.hidden=true;canvas.style.pointerEvents='none';dismiss()};
 const slider=ctrl.querySelector('input');
 function wipe(){fill(slider);key.hidden=+slider.value===0;canvas.style.clipPath='inset(0 '+(100-slider.value)+'% 0 0)';handle.style.left=slider.value+'%'}
 slider.oninput=wipe;
 const drag=insert(p,'<div class="fillDrag" hidden></div>');
 drag.onpointerdown=e=>{drag.setPointerCapture(e.pointerId);adjust(e)};
 drag.onpointermove=e=>{if(drag.hasPointerCapture(e.pointerId))adjust(e)};
 function adjust(e){
  const r=drag.getBoundingClientRect();
  slider.value=Math.round(100*clamp((e.clientX-r.left)/r.width));wipe()
 }
 v.addEventListener('play',()=>drag.hidden=true);
 $('#scrub').addEventListener('input',()=>drag.hidden=true);
 button.onclick=async()=>{
  v.pause();started=true;seek(84);pending=true;
  const [seg,f]=await planes(20,true);if(v!==video||!pending)return;
  const ctx=canvas.getContext('2d'),z=ctx.createImageData(640,360),px=new Uint32Array(z.data.buffer);
  for(let i=0;i<px.length;i++)px[i]=seg[i]!==7?palettes[0][f[i]]:((i%640+((i/640)|0))%14<2?0xff34517c:0xff1f1c21);
  ctx.putImageData(z,0,0);button.hidden=true;drag.hidden=handle.hidden=ctrl.hidden=canvas.hidden=false;wipe()
 };
 v.addEventListener('play',leave);$('#scrub').addEventListener('input',leave);
}
function rowSpans(showPosition){
 const root=insert($('#explore'),'<div class="spanSelector"></div>');
 const names=order?['Opening','Lift 1','Lift 2','Texture']:['Opening','Swap 4','Reveal'];
 const operation=order?['The first seven latent slices come from the opening.','Astra regenerates the first empty lift.','Astra regenerates the second empty lift.','Astra adds back fine detail from a previous attempt.']:['The first two latent slices come from the opening.','Astra redraws the fourth swap, when cup B moves from the middle to the left.','Astra copies the latent slices that reveal the ball under the left cup.'];
 const cells=extra.cups[order];
 const panel=insert(root,'<div class="stripFocus"></div>');
 insert(root,colorChips([[accent,'Selected edit'],[fg,'Other edits'],[faint,'Kept']]));
 const buttons=insert(root,'<div class="phaseBtns"></div>');
 function draw(index){
  panel.innerHTML=sides('162 latent slices','Slices '+cells[index][0]+'–'+(cells[index][1]-1))+graph(28,repeat(162,k=>{const active=cells.findIndex(([a,b])=>k>=a&&k<b);return box(k*1.91,.5,1.62,23,active===index?accent:active<0?faint:fg,'none',0)}),'Replaced spans in the generated sequence');
  cap.textContent=operation[index];
  showPosition(index===0?0:!order&&index===1?4:5);
  const line=order?['z[:7]', 'z[124:131]', 'z[139:145]', 'z[150:162]']:['z[0:2]', 'z[67:83]', 'z[145:162]'];
  highlightCode(line[index]);
  [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)))
 }
 names.forEach((n,j)=>{const b=insert(buttons,'<button>'+n+'</button>');b.onclick=()=>draw(j)});
 const cap=insert(root,'<div class="lensHelp"></div>');draw(1)
}

// The 124-frame motion draft and review use the same archived crop.
// The map below it spans the entire 832 × 480 field, including the wires.
function cradleExplorer(){
 const v=video,tools=$('#explore'),media=$('#media'),player=$('.player');
 const {slices,centers}=extra.cradle;
 const table=slices.map(([a,b,rows])=>{
  const masks=Array.from({length:5},()=>new Uint8Array(52*30));
  for(const [i,...p] of rows){
   masks[0][i]=Math.max(...p);
   for(let k=0;k<4;k++)masks[k+1][i]=p[k]
  }
  return {a,b,masks}
 });
 const rate=value=>{
  v.defaultPlaybackRate=v.playbackRate=value;
  $('#rate').textContent=value===.25?'¼ speed':value===.5?'½ speed':'1× speed'
 };
 const jump=f=>{v.pause();started=true;seek(f)};
 function caption(text){return insert(tools,'<div class="legend">'+text+'</div>')}
 if(step===0){
  insert(tools,go('Replay the release')).onclick=()=>playFrom(54);
  onFrame=f=>{
    const next=f>=61 ? .25 : 1;
    if(v.playbackRate!==next)v.playbackRate=next;
    $('#rate').textContent=next===1?'1×':'¼ speed'
  };
  return
 }
 rate(step===3?.25:.5);
 if(step===4){
  // One video carries three aligned strips. Show two at a time. The third
  // strip was measured at source resolution before encoding this clip.
  const top=insert(player,'<span class="cradleTag">Motion draft</span>');
  const bottom=insert(player,'<span class="cradleTag lower">After denoising</span>');

  choices('Review views',['Before and after','Difference'],0,i=>{
   v.style.top=i?'-50%':'0%';
   top.textContent=i?'After denoising':'Motion draft';
   bottom.textContent=i?'Absolute difference ×6':'After denoising';
   info.textContent=i?'Brighter pixels changed more. The map shows the mean absolute RGB difference, amplified 6×.':'';
   player.dataset.comparison=i?'difference':'paired'
  });
  const info=insert(tools,hint(''));
  caption('Jump to a moment').classList.add('reviewLabel');
  choices('Jump to a swing',['Contact','Right swing','Left swing'],1,i=>jump([0,4,14][i]));
  onFrame=f=>{
   tools.querySelectorAll('.choice:last-child button').forEach((button,i)=>button.setAttribute('aria-pressed',String(f===[0,4,14][i])))
  };
  return
 }
 if(step===3){
  const overlay=insert(player,'<canvas width="832" height="480" class="cradleOverlay" aria-hidden="true" hidden></canvas>');
  const ctx=overlay.getContext('2d');
  let visible=false,old=-1;
  choices('Show mask',['Render','Render + mask'],0,i=>{visible=!!i;old=-1;refresh()});
  const desc=insert(tools,hint('The generated continuation starts at frame 68.'));
  choices('Speed',['¼ speed','½ speed','1× speed'],0,i=>rate([.25,.5,1][i]));
  insert(tools,go('Replay the impact')).onclick=()=>playFrom(62);
  onFrame=f=>{
   overlay.hidden=!visible||f<68;
   desc.textContent=visible?(f<68?'The 68 input frames stay fixed.':'Stronger orange means the sampler keeps more of the model’s update.'):'The generated continuation starts at frame 68.';
   const j=table.findIndex(t=>f>=t.a&&f<=t.b);
   if(overlay.hidden||old===j||j<0)return;
   old=j;ctx.clearRect(0,0,832,480);
   table[j].masks[0].forEach((w,i)=>{
    if(!w)return;
    ctx.fillStyle='rgba(255,140,24,'+(.51*w/100)+')';
    ctx.fillRect(i%52*16,(i/52|0)*16,15,15)
   })
  };
  return
 }
 const selecting=step===2;
 const root=insert(media,'<div class="cradlePlot"></div>');
 const bar=insert(root,sides('Full mask · 52 × 30',''));
 const can=insert(root,'<canvas width="832" height="480" class="cradleMap"></canvas>');
 const ctx=can.getContext('2d');
 insert(root,colorScale('cradleScale',['#1c222c','#8c5934','#ffa331'],['0% · keep draft','100% · keep update'],'Weight of the denoising update'));
 let channel=0,track=0,pin=null,meter,choiceSet;
 const text=['Each cell takes the strongest weight across the four layers.','The mask follows the five balls across the swing.','The reflections move lower as the balls swing up.','The wires pivot around fixed points on the top bar.','The mask shrinks as the tool leaves the frame.'];
 if(!selecting){
  caption('Isolate a mask layer');
  choices('Mask layer',['All','Balls','Reflections','Wires','Tool'],0,i=>{
   channel=i;info.textContent=text[i];
   if(i===4&&frame>9)jump(0);
   refresh()
  });
  const info=insert(tools,hint(text[0]));

 }else{

  choices('Inspect a patch',['Ball','Reflection','Wire','Stand'],0,i=>{track=i;pin=null;refresh()});
  choiceSet=tools.lastElementChild;
  meter=insert(tools,'<div class="cradleMeter">'+sides('Model update','')+'<div class="strength"><i></i></div>'+sides('Draft at this noise level','')+'</div>');
  insert(tools,hint('Tap the grid to follow a fixed location as the balls swing past.'));
  can.tabIndex=0;can.setAttribute('role','slider');can.setAttribute('aria-valuemin','1');can.setAttribute('aria-valuemax','1560');
  can.onclick=e=>{
   const box=can.getBoundingClientRect();
   pin=clamp(Math.floor((e.clientX-box.left)*52/box.width),0,51)+52*clamp(Math.floor((e.clientY-box.top)*30/box.height),0,29);
   refresh()
  };
  can.onkeydown=e=>{
   const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-52,ArrowDown:52}[e.key];
   if(!d)return;
   e.preventDefault();e.stopPropagation();pin=clamp(+can.dataset.patch+d,0,1559);refresh()
  }
 }
 const anchors=[283,338,394,451,509];
 const cell=(x,y)=>Math.floor(x/16)+52*Math.floor(y/16);
 function renderMask(f){
  const t=f+68,row=table.find(s=>s.a<=t&&s.b>=t),p=centers[f],weights=row.masks[channel];
  const c=p[6]>451?3:1;
  const [x,y,rx,ry]=[p[2*c],p[2*c+1],p[10+2*c],p[11+2*c]];
  const idx=pin??[cell(x,y),cell(rx,ry),cell((x+anchors[c])/2,188),cell(390,51)][track];
  const weight=weights[idx];
  can.dataset.frame=t;can.dataset.layer=channel;can.dataset.patch=idx;can.dataset.weight=weight;
  bar.querySelector('output').textContent=row.a===row.b?'Frame '+row.a:'Frames '+row.a+'–'+row.b;
  bar.firstElementChild.textContent=['Full mask','Balls','Reflections','Wires','Tool'][channel]+' · 52 × 30';
  ctx.fillStyle='#10161f';ctx.fillRect(0,0,832,480);
  for(let i=0;i<weights.length;i++){
   const a=weights[i]/100;
   ctx.fillStyle=a?'rgb('+[28+227*a,34+129*a,44+5*a].join(',')+')':'#1c222c';
   ctx.fillRect(i%52*16,(i/52|0)*16,15,15)
  }
  // Schematic outlines establish scale. Only the cells encode weights.
  ctx.lineCap='round';ctx.lineJoin='round';
  function line(s,w,color){ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke(new Path2D(s))}
  line('M210 428H582 M241 416L220 77Q218 52 247 52H545Q574 52 572 80L555 417',9,'#b8c3d897');
  for(let i=0;i<5;i++){
   const [u,v,a,b]=[p[2*i],p[2*i+1],p[10+2*i],p[11+2*i]];
   line('M'+anchors[i]+' 52L'+u+' '+(v-19),2.6,'#fbe9cfab');
   for(const [X,Y,R] of [[u,v,20.5],[a,b,17]]){
    if(Y===b&&(X<214||X>581))continue;
    ctx.beginPath();ctx.arc(X,Y,R,0,Math.PI*2);
    ctx.strokeStyle='#35221988';ctx.lineWidth=5;ctx.stroke();
    ctx.strokeStyle=Y===b?'#fbedd9b0':'#fff6ea';ctx.lineWidth=2.8;ctx.stroke()
   }
  }
  if(selecting){
   const xx=idx%52*16,yy=(idx/52|0)*16;
   ctx.lineWidth=8;ctx.strokeStyle='#0b0d13';ctx.strokeRect(xx-3,yy-3,21,21);
   ctx.lineWidth=4;ctx.strokeStyle='#fff';ctx.strokeRect(xx-3,yy-3,21,21);
   const words='Column '+(idx%52+1)+', row '+(1+(idx/52|0))+', '+weight+'% update';
   can.setAttribute('aria-label','Inspect a latent cell');can.setAttribute('aria-valuenow',String(idx+1));can.setAttribute('aria-valuetext',words);
   const [model,draft]=meter.querySelectorAll('output');
   model.textContent=weight+'%';draft.textContent=(100-weight)+'%';
   meter.querySelector('i').style.width=weight+'%';
   [...choiceSet.children].forEach((e,i)=>e.setAttribute('aria-pressed',String(pin===null&&i===track)));
   highlightCode('z = mix(anchor')
  }else{
   can.setAttribute('aria-label','Mask across the full shot. '+text[channel]);
   highlightCode(['mask[t] = maximum','balls(x)', '.92 * reflections','.54 * wires','tool(f)'][channel])
  }
 }
 onFrame=renderMask
}

// The three crops share a source frame and scale. The two errors use the
// entire pickup, comparing the same brush-tip pixels before compression.
function brushComparison(tools,p){
 const {image,mae,frame:f,positions,start}=p.comparison;
 // Stage videos start at (12, 36) within the tile. The lossless still
 // starts at (28, 45). Both use pixels in the same registered frame.
 const [rx,ry]=positions[f-start][1];
 const time=clock((p.starts[1]+f)/24);
 const reduction=(100*(mae[0]-mae[1])/mae[0]).toFixed(1);
 const figures=['Input','Pass 1','Pass 2'].map(name=>`
   <div class="tipStage">
     <b>${name}</b>
     <div class="tipOverview" style="--red-x:${(rx-16)/116*100}%;--red-y:${(ry-9)/122*100}%"><canvas width="116" height="122" aria-label="${name} at ${time}"></canvas></div>
     <canvas width="44" height="28" aria-label="${name}, brush tip enlarged"></canvas>
   </div>`).join('');
 const bars=mae.map((value,i)=>`
   <div class="tipBar"><span>Pass ${i+1}</span>
     <i aria-hidden="true" style="width:${100*value/Math.max(...mae)}%"></i>
     <b>${value.toFixed(3)}</b>
   </div>`).join('');
 const d=insert(tools,`<details class="zStudy">
   <summary>Astra’s analysis across two passes</summary>
   <p class="hint">At ${time}, the circle shows where Astra added the red dab. The close-ups below show the brush tip inside the white box.</p>
   <div class="tipStages">${figures}</div>
   <div class="sides"><b>Brush tip color error</b><strong>${reduction}% lower</strong></div>
   ${bars}
 </details>`);
 const sheet=new Image();
 sheet.onload=()=>{
   d.querySelectorAll('.tipStage').forEach((stage,i)=>{
     const [whole,detail]=stage.querySelectorAll('canvas');
     whole.getContext('2d').drawImage(sheet,116*i,0,116,122,0,0,116,122);
     detail.getContext('2d').drawImage(sheet,116*i+60,45,44,28,0,0,44,28)
   })
 };
 sheet.src=image;
}

// The two rows in paint-stages are time-aligned. The first placement is
// a decoded encoder test. The two later passes use a slightly different site.
function paletteExplorer(){
 const p=extra.palette, tools=$('#explore');
 const jump=f=>{video.pause();started=true;seek(f)};
 const labelsForPair=names=>{
   const head=document.createElement('div');
   head.className='paintLabels';
   for(const name of names)insert(head,'<b>'+name+'</b>');
   $('.player').before(head);
   $('.player').classList.add('paintPair');
   return head
 };
 const mark=(f,tip)=>{
   const points=p.comparison.positions[f];
   const point=points[tip?2:step===1?0:1];
   const marks=$('.marks');
   if(!point){marks.replaceChildren();return}
   const [x,y]=point,r=tip?12:22;
   marks.innerHTML=[0,160].map(dx=>{
     // Leave the wood gap unobstructed above the new dab.
     const dash=tip?'':!dx&&step===1?' stroke-dasharray="5 4"':' pathLength="360" stroke-dasharray="281 79" transform="rotate(-16 '+(x+dx)+' '+y+')"';
     const ring='<circle cx="'+(x+dx)+'" cy="'+y+'" r="'+r+'" fill="none"'+dash;
     return ring+' stroke="#27180e" stroke-width="2.8" opacity=".65"/>'+ring+' stroke="#fff9ec" stroke-width="1.4"/>';
   }).join('')
 };
 if(!step){
   // Keep the full source clip available. Zoom only after the palette comes into view.
   const lead=p.lead, reduced=matchMedia('(prefers-reduced-motion:reduce)');
   const title=$('#instruction h3'), body=$('#instruction p');
   const intro=[title.textContent,body.textContent];
   const issue=['Red and orange touch','The brush should pick up only orange. We want a gap between the two dabs.'];
   const guide=$('.marks'), caption=$('.framecap b');
   insert(tools,go('Watch the brush'));
   const button=$('#go');
   button.onclick=()=>toggle();
   const set=(el,t)=>{if(el.textContent!==t)el.textContent=t};
   onFrame=f=>{
     const src=lead.start+f, i=src-lead.first, show=i>=0;
     const zoomed=src>=lead.zoomEnd;
     const copy=show?issue:intro;
     set(title,copy[0]);set(body,copy[1]);
     set(button,!video.paused?'Pause':f===0?'Watch the brush':f>=film.end?'Replay from the canvas':'Resume');
     const rate=show ? .5 : 1;
     if(video.playbackRate!==rate)video.playbackRate=rate;
     set($('#rate'),show?'½ speed':'1×');
     set(caption,zoomed?'Close-up':'Input video');
     if(src>lead.zoomStart&&(!reduced.matches||zoomed)){
       const [scale,angle,x,y]=lead.views[i];
       video.style.transform='scale('+scale+') rotate('+angle+'deg) translate('+x+'%,'+y+'%)';
     }else video.style.transform='none';
     if(show&&src<=lead.zoomStart){
       const [x,y]=lead.track[i];
       const opacity=Math.min(1,(i+1)/4,(lead.zoomStart+1-src)/4);
       const ring='<circle cx="'+(x+6)+'" cy="'+y+'" r="43" fill="none" ';
       guide.innerHTML='<g opacity="'+opacity+'">'+ring+'stroke="#281607" stroke-width="6" opacity=".65"/>'+ring+'stroke="#fff9ec" stroke-width="3.5"/></g>';
     }
   };
   return
 }
 if(step===1){
   labelsForPair(['Original','After the encoder edit']);
   const c=p.comparison;
   let marker=0;
   choices('Highlight the edit',['New red dab','Brush tip','Hide guides'],0,i=>{
     marker=i;if(i===1&&!c.positions[frame][2])jump(c.frame-c.start);
     refresh()
   });
   const help=insert(tools,hint(''));
   onFrame=f=>{
     if(marker<2)mark(f,marker===1);
     const text=marker===0?'The rings mark the same patch of wood in both views.':marker===1?'The brush follows the same path and picks up orange.':'';
     if(help.textContent!==text)help.textContent=text
   };
   insert(tools,go('Replay the edit'));
   $('#go').onclick=()=>playFrom(marker===1?69-c.start:0);
   return
 }
 if(step===2){
   const headers=labelsForPair(['Pass 1','Pass 2']);
   const c=p.comparison;
   let pass=0;
   choices('Refinement stage',['1 · Fit the paint','2 · Protect the brush'],0,i=>{
     pass=i;update();if(i===1&&!c.positions[frame][2])jump(c.frame-c.start);refresh()
   });
   const panel=insert(tools,'<div class="fitPanel"></div>');
   brushComparison(tools,p);
   const update=()=>{
     [...headers.children].forEach((el,i)=>el.classList.toggle('selected',i===pass));
     const ys=p.loss[pass],min=Math.min(...ys),max=Math.max(...ys);
     const path=ys.map((v,i)=>[6+i*298/(ys.length-1),8+58*(max-v)/(max-min)]);
     panel.innerHTML=sides('Weighted error',ys[0].toFixed(1)+' → '+min.toFixed(1))+
       graph(76,shape('M6 66H304',faint,1)+shape('M'+path.join(' L'),accent,2.2)+circ(...path[0],3,fg)+circ(...path.at(-1),3.5,accent),'Recorded fitting loss over '+ys.length+' iterations')+
       labels('Start',ys.length+' iterations')+hint(pass?'The second fit puts more weight on the dark bristles.':'The first fit checks paint color, edges and motion against the references.');
   };
   update();onFrame=f=>mark(f,pass===1);return
 }
 labelsForPair(['Original','Final video']);
 if(step===3){
   const review=p.review;
   const moments=[69,p.comparison.frame,98];
   choices('Inspect the brushstroke',['Approach','Contact','Lift'],1,i=>jump(moments[i]-review.start));
   insert(tools,go('Replay side by side'));
   const button=$('#go');
   button.onclick=()=>{if(video.paused)playFrom(film.start);else video.pause()};
   onFrame=f=>{
     const src=f+review.start;
     const i=src<70?0:src<moments[2]?1:2;
     tools.querySelectorAll('.choice button').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
     const label=video.paused?'Replay side by side':'Pause';
     if(button.textContent!==label)button.textContent=label
   };
   return
 }
}

art.search='<rect x="6" y="23" width="25" height="34" rx="3"/><rect x="42" y="11" width="26" height="46" rx="3" stroke-width="3"/><rect x="79" y="30" width="25" height="27" rx="3"/><path d="M48 34l5 5 10-12M4 66h102" stroke-width="3"/>';
const svg=(id)=>`<svg class="lp-art" viewBox="0 0 110 80" aria-hidden="true">${art[id]}</svg>`;
const light='<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
const dark='<path d="M20.75 14.4A9 9 0 0 1 9.6 3.25a9 9 0 1 0 11.15 11.15Z"/>';
const icon=(paths)=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+paths+'</svg>';
let useDark=matchMedia('(prefers-color-scheme:dark)').matches;
function applyTheme(){
 document.documentElement.dataset.theme=useDark?'dark':'light';
 $('#theme').innerHTML=icon(useDark?light:dark);
 $('#theme').setAttribute('aria-label','Switch to '+(useDark?'light':'dark')+' theme')
}
if(!embedded){
applyTheme();$('#theme').onclick=()=>{useDark=!useDark;applyTheme()};
const icons={transport:'shift',planning:'path',refining:'adjust',denoising:'noise',reuse:'audio',memory:'swap',attention:'attention'};
for(const k of names){
 const a=document.createElement('a');a.href='#'+k;a.dataset.family=k;
 a.innerHTML=svg(icons[k])+'<span><strong>'+data.families[k]+'</strong><small>'+lessons[k].example+'</small></span>';
 $('#families').append(a);
 $('#picker').append(new Option(data.families[k],k));
}
}
let dunkFocus='ball',customCrop=null;
let active,step,variant=0,focusLayer=1,order=0,targetOn=false;
let frame=0,video=null,film=null,scrub=null,started=false,onFrame=()=>{},timer=0;
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const views=['Source','Attempt 1','Attempt 3','Attempt 9','Final · 13'];
const stamp=(f)=>Math.max(film.start,Math.min(film.end,Math.round(f)));
function choose(){
 const draft=step<3;
 let url,count,start=0,caption,crop=null,spot=0,still=false,sound=false,fps;
 switch(active){
 case 'transport':
  url=['dunk-source','dunk-stage1','dunk-stage2','dunk-stage3','dunk-media'][variant];
  fps=30; count=121; spot=step===4?93:84; still=step===2;caption=[step===2?'Feature projection':views[variant],step===2?'Before filling gaps':'30 fps'];break;
 case 'denoising':
  url=['cradle-input','cradle-draft','cradle-draft','cradle-result','cradle-review'][step];
  fps=24;count=[68,124,124,192,124][step];spot=[67,58,58,72,4][step];
  crop=[[0,0,832,480],[0,0,443,136],[0,0,443,136],[0,0,832,480],[0,0,443,272]][step];
  caption=[['Input video','Motion draft','Motion draft','Final render','Close-up'][step],step===0?'24 fps':step===3?'¼ speed':'½ speed'];break;
 case 'refining':{
  const p=extra.palette;
  fps=24;
  if(step===0){
   url='paint-context';count=p.lead.count;crop=[0,0,640,480];
   caption=['Input video','1×'];break
  }
  if(step===1||step===2){
   const c=p.comparison;
   url='paint-stages';count=c.positions.length;spot=c.frame-c.start;
   crop=[0,step===1?0:184,320,184];
   caption=[step===1?'Before refinement':'Two refinement passes','½ speed'];break
  }
  if(step===3){
   url='paint-review';start=p.comparison.start-p.review.start;
   count=p.comparison.positions.length;spot=p.comparison.frame-p.review.start;
   crop=[0,184,320,184];caption=['Same frame','½ speed'];break
  }
  url='paint-full';count=p.review.frames;crop=[0,0,1280,480];
  caption=['Original on the left and final video on the right','1×'];break
 }
 case 'attention':
  url='chess-knight';fps=12;count=extra.chess.clip.count;spot=[49,14,23,0,49,49][step];
  if(step===2)count=spot+1; // Pause both attention plans at the crossing.
  crop=step===5?[440,0,880,352]:[step===4?880:440,0,440,352];
  caption=[step===5?'Earlier and revised rollouts':step===2?'Same footage':lessons.attention.steps[step===4?4:0][1],step===2?'¼ speed':'½ speed'];break;
 case 'reuse':
  url=['guitar','piano'][variant];fps=24;count=124;spot=18;sound=true;
  caption=[variant?'Piano':'Guitar','Sound on'];break;
 case 'planning':
  url='flight';fps=24;count=204;spot=step===1?18:step===2?90:draft?65:103;
  crop=[variant?644:0,100,636,520];caption=[variant?'Edited flight':'Recorded flight','24 fps'];break;
 case 'memory':
  url=order===0?'cups-a-media':'cups-b-media';fps=24;count=draft?25:549;spot=step===0?0:draft?22:step===3?0:547;
  caption=[draft?'Covering the ball':'Order '+(order+1),draft?'Opening':'24 fps'];break;
 }
 return {url,fps,start,count,end:start+count-1,crop,spot,still,caption,sound};
}
function drawMarks(){
 const el=$('.marks');if(!el)return;
 let s='';
 if(active==='planning' && step===2 && targetOn && frame>=5)s=targetHull(frame);
 if(active==='planning' && step===4 && variant && targetOn && frame>=5){
  const points=data.flight.map(g=>[(g[2]-200)*636/440,g[3]*520/360]),[x,y]=points[Math.min(frame-5,points.length-1)];
  const path='M'+points.join(' L');
  s=shape(path,'#352817',5,'stroke-dasharray="9 11"')+shape(path,'#ffc563',2.7,'stroke-dasharray="9 11"')+circ(x,y,6,'#291b08')+circ(x,y,4.5,'#ffc151')
 }
 el.innerHTML=s
}
function refresh(){
 if(!video)return;
 if(scrub){
  scrub.value=frame;fill(scrub);
  const rate=active==='attention'&&step===2?film.fps*.5:film.fps;
  $('#time').textContent=(active==='refining'||active==='attention')?((frame-film.start)/rate).toFixed(1)+' / '+(film.count/rate).toFixed(1)+'s':clock((frame-film.start)/film.fps)+' / '+clock(film.count/film.fps);
  $('#play').innerHTML=icon(video.paused?'<path d="M5 2 21 12 5 22Z"/>':'<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>');
  for(const b of [$('#play'),$('#toggle')])b.setAttribute('aria-label',video.paused?'Play clip':'Pause clip');
  const offset=active==='denoising'&&[1,2,4].includes(step)?68:0;
  if(active==='refining'){
   const p=extra.palette;
   const offset=step===0?p.lead.start:step===4?0:p.starts[1]+(step<3?p.comparison.start:p.review.start);
   const sourceFrame=frame+offset;
   $('#frame').textContent=clock(sourceFrame/film.fps)+' in video';
  }else if(active==='attention')$('#frame').textContent='Frame '+(extra.chess.clip.first+frame);
  else $('#frame').textContent='Frame '+(offset+frame);
  if(active==='transport'&&step>=2&&variant>0)$('#rate').textContent='Orbit '+Number(data.camera[frame][0].toFixed(1))+'°';
 }
 drawMarks();onFrame(frame);video?.lens?.()
}
function seek(t){
 frame=stamp(t);
 if(video.readyState>=1)video.currentTime=(frame+.08)/film.fps;
 refresh()
}
function playFrom(f){
 if(!video||film.still)return;
 started=true;seek(f);
 const old=video;
 old.play().catch(e=>{if(e.name!=='AbortError'&&video===old){$('#warning').hidden=false;$('#warning').textContent='Press play to start this clip.'}})
}
function toggle(){
 if(!video||film.still)return;
 if(!video.paused){video.pause();return}
 playFrom(!started || frame>=film.end?0:frame)
}
function dispose(){
 if(timer)cancelAnimationFrame(timer);
 timer=0;
 if(video){const prev=video;video=null;prev.pause();prev.cleanupLens?.();prev.removeAttribute('src');prev.load()}
}
function setFilm(at){
 dispose();film=choose();frame=stamp(at===undefined?film.spot:at);
 started=at!==undefined;const media=$('#media');
 if(active==='attention'&&step===3){
  media.replaceChildren();scrub=null;$('.work').dataset.narrow='true';return
 }
 if(active==='memory'&&(step===1||step===2)){
  media.replaceChildren();scrub=null;$('.work').dataset.narrow='false';return
 }
 $('.work').dataset.narrow=(!!film.crop && film.crop[2]/film.crop[3]<1.45);
 const [x,y,w,h]=film.crop||[0,0,active==='reuse'?960:1280,active==='reuse'?544:720];
 media.innerHTML=`<figure><div class="player" style="aspect-ratio:${w}/${h}">
  <video playsinline preload="auto" aria-label="${film.caption[0]} · ${lessons[active].example}"></video>
  <svg class="marks" viewBox="0 0 ${w} ${h}" aria-hidden="true"></svg>
  ${film.still?'':'<button id="toggle" aria-label="Play clip" tabindex="-1"></button>'}
 </div>
 ${film.still?'':`<div class="controls"><button id="play" aria-label="Play clip"></button><input type="range" id="scrub" aria-label="Video frame" min="${film.start}" max="${film.end}" value="${frame}" step="1"><span id="time"></span><button id="sound" aria-label="Mute sound" ${film.sound?'':'hidden'}></button></div>`}
 <figcaption class="framecap"><b>${film.caption[0]}</b><span id="frame">${film.still?'Frame 84':''}</span><span id="rate">${film.caption[1]}</span></figcaption></figure>
 <div id="warning" class="note" role="status" hidden></div>`;
 const v=video=$('video');
 const dims={'chess-knight':[1320,352],'paint-stages':[320,368],'paint-review':[320,736],flight:[1280,720],'cradle-draft':[444,136],'cradle-review':[444,408]};
 const [width,height]=dims[film.url]||[w,h];
 v.style.cssText=`left:${-100*x/w}%;top:${-100*y/h}%;width:${width*100/w}%;height:${height*100/h}%;object-fit:fill;visibility:hidden`;
 if((active==='refining'&&step>0&&step<4)||(active==='attention'&&step===2))v.defaultPlaybackRate=v.playbackRate=.5;
 // A preview can show a key moment while the first play starts at the beginning.
 if(film.url==='paint-full'){
  v.poster=extra.palette.review.poster;
  v.style.visibility='visible'
 }
 v.muted=!film.sound||mute;
 const updateSound=()=>{
  if(v!==video||!film.sound)return;
  $('#sound').innerHTML=icon('<path d="M2 8H6L12 3V21L6 16H2Z"/>'+(v.muted?'<path d="m16 9 6 6m-6 0 6-6" stroke="currentColor" stroke-width="2"/>':'<path d="M15 8Q19 12 15 16M18 5Q25 12 18 19" fill="none" stroke="currentColor" stroke-width="2"/>'));
  $('#sound').setAttribute('aria-label',v.muted?'Unmute sound':'Mute sound');$('#rate').textContent=v.muted?'Muted':'Sound on';
 };
 scrub=$('#scrub');
 if(scrub){
  $('#play').onclick=$('#toggle').onclick=toggle;
  scrub.oninput=()=>{started=true;const i=+scrub.value;v.pause();seek(i)};
  $('#sound').onclick=()=>{mute=!v.muted;v.muted=mute;updateSound()};updateSound();
 }
 function tick(){
  if(v!==video)return;
  let t=Math.max(film.start,Math.floor(v.currentTime*film.fps+.001));
  if(t>film.end){v.pause();seek(film.end);return}
  if(t!==frame){frame=t;refresh()}
  if(!v.paused)timer=requestAnimationFrame(tick)
 }
 v.onloadedmetadata=()=>{if(v===video&&(!v.poster||started))seek(frame)};
 v.onseeked=()=>{if(v===video)v.style.visibility='visible'};
 v.onloadeddata=()=>{if(v===video&&!v.seeking&&stamp(Math.floor(v.currentTime*film.fps))===frame)v.style.visibility='visible'};
 v.onplaying=()=>{if(v===video){v.style.visibility='visible';cancelAnimationFrame(timer);refresh();tick()}};
 v.onpause=()=>{if(v===video){cancelAnimationFrame(timer);refresh()}};
 v.onended=()=>{if(v===video){frame=film.end;refresh()}};
 v.onerror=()=>{if(v===video){$('#warning').hidden=false;$('#warning').textContent='This clip could not load. Please reload the page to try again.'}};
 v.src=typeof movie==='function'?movie(film.url):'lessons/'+film.url+'.mp4';
 detailLens(v);
 refresh();
}
let mute=false;
// Only local, illustrative code is displayed. Keep identifiers and indentation
// selectable as plain text, including when a different cup order is selected.
function showProgram(){
 const pre=$('#notes pre');
 if(!pre)return;
 const raw=lessons[active].steps[step][4];
 const code=Array.isArray(raw)?raw[order]:raw;
 pre.replaceChildren();
 for(const [i,line] of code.split('\n').entries()){
  if(i)pre.append('\n');
  const span=document.createElement('span');span.className='listingLine';
  for(const part of line.split(/(#.*|\b(?:for|if|in|None)\b|(?<![\w.])(?:\d*\.\d+|\d+)(?:e-?\d+)?\b)/g)){
   if(!part)continue;
   const typ=part.startsWith('#')?'comment':/^(for|if|in|None)$/.test(part)?'keyword':/^(\d|\.\d)/.test(part)?'number':'';
   if(!typ){span.append(part);continue}
   const token=document.createElement('span');token.className=typ;token.textContent=part;span.append(token)
  }
  pre.append(span)
 }
}
function highlightCode(...prefixes){
 for(const line of scope.querySelectorAll('.listingLine')){
  line.classList.toggle('selected',prefixes.some(s=>line.textContent.trimStart().startsWith(s)))
 }
}
function render(keepFocus=false){
 const lesson=lessons[active],parts=lesson.steps;
 const last=parts.length-1;
 const labels=last===4?phases:['Input',...Array(last-2).fill('Program'),'Render','Review'];
 const stages=lesson.stages || (last===4?stageNames:labels.map((name,i)=>name==='Program'?'Latent program · '+i+' of '+(last-2):name==='Render'?'Result':name));
 const [symbol,label,title,body,code,comment]=parts[step];
 if(active!==$('#lesson').dataset.skill){order=0;swapCount=1}
 $('#lesson').dataset.skill=active;
 if(!embedded)document.title=data.families[active]+' · Latent skills';
 for(const a of scope.querySelectorAll('#families a')){
  if(a.dataset.family===active)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 }
 if(!embedded)$('#picker').value=active;
 $('#question').textContent=lesson.title;
 $('#family').textContent=embedded?stages[step]:data.families[active];$('#model').textContent=lesson.model;
 $('#steps').innerHTML=parts.map(([sym,sub],i)=>`<button data-step="${i}" ${step===i?'aria-current="step"':''} aria-label="${i+1}. ${stages[i]} — ${sub}">${svg(sym)}<b>${sub}</b>${embedded?'':'<small>'+labels[i]+'</small>'}</button>`).join('');
 $('.work').classList.toggle('knightFull',active==='attention'&&step===last);
 $('.work').classList.toggle('paintFull',active==='refining'&&step===4);
 const heading=!title?'':`${embedded?'':'<div class="kicker">'+stages[step]+'</div>'}<h3>${title}</h3>`;
 $('#instruction').innerHTML=heading+(body?`<p>${body}</p>`:'');
 $('#notes').innerHTML=code?'<details><summary>See pseudocode</summary><pre></pre><p></p></details>':'';
 if(code){
  showProgram();$('#notes p').textContent=comment;
  $('#notes details').ontoggle=event=>{
   const panel=event.currentTarget;
   if(!embedded&&panel.open&&panel.isConnected)panel.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }
 }
 $('#count').textContent=(step+1)+' of '+parts.length;$('#back').disabled=step===0;
 const review=active==='refining'?'Compare videos':active==='attention'?'Compare moves':'Review';
 const next=step===last?(embedded?'Close example':'Next skill'):step===last-1?review:step===last-2?'See the result':active==='attention'&&step===2?'Check the landing':parts[step+1][1];
 $('#next').textContent=next+(embedded&&step===last?'  ↑':'  →');
 const source=typeof lesson.source==='string'?lesson.source:lesson.source[step]||'';
 $('#source').innerHTML=source;$('#source').hidden=!source;
 dunkFocus='ball';customCrop=null;
 focusLayer=1;variant=step<3?0:active==='transport'?4:1;
 targetOn=active==='planning'&&(step===2||step===4);
 onFrame=()=>{};
 if(renderGuide)renderGuide(step);
 else {setFilm();showTools();refresh()}
 if(keepFocus)$('#steps button[aria-current]').focus({preventScroll:true});
 if(embedded){embedded.align(keepFocus);return}
 if(window.scrollY>35)$('#lesson').scrollIntoView({block:'start',behavior:'instant'})
}
function route(){
 let [family,id]=location.hash.slice(1).split('/');
 if(!Object.hasOwn(lessons,family))family=names[0];
 id=/^[1-9]$/.test(id)&&Number(id)<=lessons[family].steps.length?Number(id)-1:0;
 if(active===family&&step===id)return;
 const focus=document.activeElement?.parentElement?.id==='steps';
 active=family;step=id;render(focus)
}
function goStep(i){
 if(embedded){
  if(i===lessons[active].steps.length){embedded.close();return}
  if(i<0||i===step)return;
  const moveFocus=scope.activeElement?.parentElement?.id==='steps';
  step=i;render(moveFocus);return
 }
 if(i===lessons[active].steps.length){location.hash=names[(names.indexOf(active)+1)%names.length];return}
 if(i<0||i===step)return;
 location.hash=active+(i===0?'':'/'+(i+1))
}
$('#steps').addEventListener('click',event=>{const b=event.target.closest('button');if(b)goStep(+b.dataset.step)});
if(!embedded)$('#picker').onchange=e=>{location.hash=e.target.value};
$('#back').onclick=()=>goStep(step-1);$('#next').onclick=()=>goStep(step+1);
if(!embedded)window.addEventListener('hashchange',route);
scope.addEventListener('keydown',e=>{
 if(e.target.matches('input,select,textarea')||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goStep(step+(e.key==='ArrowRight'?1:-1))}
 else if(e.code==='Space'&&e.target===document.body){e.preventDefault();toggle()}
});
// Static-data lessons share the walkthrough navigation without starting a video.
let renderGuide;
if(embedded){
 if(pack.lesson){
  lessons[embedded.key]=pack.lesson;
  Object.assign(art,pack.art);
  renderGuide=pack.mount(scope,embedded);
 }
 active=embedded.key;step=embedded.initial<lessons[active].steps.length?embedded.initial:0;render();
 embedded.go=goStep;
 embedded.pause=()=>video?.pause();
}else{
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&video)video.pause()});
 route()
}

};
