function nexus(sid){
 const extra={compiler:["Compiler","Code studio"],helix:["Helix","Neural dynamics"],singularity:["Singularity","Learning universe"],orbit39:["Orbit","Systems lab"],matrix38:["Matrix","Deep learning lab"],quantum:["Quantum","Maths & statistics"],neuron:["Neuron","Network builder"],arena:["Arena","Coding interviews"],cortex:['Cortex','Daily revision'],sandbox:['Sandbox','Model comparison'],observatory:['Observatory','Data explorer'],synapse:['Synapse','Binary classifier']};let ext=Object.hasOwn(extra,sid)?extra[sid]:null;
 let id=Object.hasOwn(nxCatalog,sid)?sid:sid==='forge'?sid:'descent';
 const group=ext?.[0]||nxCatalog[id]?.[0]||'Forge',m=nxCatalog[id];
 let $n=q=>$(q,app),many=q=>$$(q,app);
 let icons={play:'M7 4L20 12L7 20Z',stop:'M7 5V19 M17 5V19',prev:'M5 5V19 M19 5L9 12L19 19Z',next:'M19 5V19 M5 5L15 12L5 19Z',reset:'M4 10A8 8 0 1 1 6 18 M4 4V10H10',expand:'M4 9V4H9 M15 4H20V9 M20 15V20H15 M9 20H4V15',vector:'M3 16L12 11L21 16L12 21Z M3 10L12 5L21 10L12 15Z',chronos:'M4 12A8 8 0 1 0 12 4H5 M5 4L8 1 M5 4L8 7 M12 8V13L16 15',kernel:'M5 5H19V19H5Z M9 9H15V15H9Z M9 2V5 M15 2V5 M9 19V22 M15 19V22 M2 9H5 M2 15H5 M19 9H22 M19 15H22',forge:'M7 7L2 12L7 17 M17 7L22 12L17 17 M14 4L10 20',prism:'M12 2L22 8V17L12 22L2 17V8Z M12 22V13L22 8 M2 8L12 13'};
 const ico=t=>`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="${t==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[t]}"/></svg>`;
 const btn=(key,title,txt)=>`<button id="nx-${key}" aria-label="${title}" title="${title}">${txt||ico(key)}</button>`;
 document.body.classList.add('nxmode');
 app.innerHTML=`<div class="nx"><div class="nxbar">
 <button class="nxbrand" data-go="home" aria-label="AXIOM home">${ico('prism')}AXIOM<span> / </span><b>V5.2.0</b></button>
 <nav aria-label="Interactive laboratories">${[['Compiler','compiler'],['Helix','helix'],['Singularity','singularity'],['Orbit','orbit39'],['Matrix','matrix38'],['Quantum','quantum'],['Neuron','neuron'],['Arena','arena'],['Cortex','cortex'],['Sandbox','sandbox'],['Observatory','observatory'],['Synapse','synapse'],['Vector','descent'],['Chronos','sort'],['Kernel','cpu'],['Forge','forge'],['Prism','studio/sort']].map(([g,x])=>`<button data-go="${g==='Prism'?x:'nexus/'+x}" class="${g===group?'active':''}">${ico(g==='Compiler'?'forge':g==='Helix'?'kernel':g==='Singularity'?'prism':g==='Orbit'?'kernel':g==='Matrix'?'kernel':g==='Quantum'?'vector':g==='Neuron'?'kernel':g==='Arena'?'forge':g==='Cortex'?'vector':g==='Sandbox'?'prism':g==='Observatory'?'vector':g==='Synapse'?'kernel':g.toLowerCase())}${g}</button>`).join('')}</nav>
 <div class="nxtools"><button id="nx-sound" aria-pressed="${state.sound}">Sound ${state.sound?'on':'off'}</button><button data-go="home">Courses →</button></div></div>
 <div class="nxbody"><div class="nxhead"><div><small>${group} &nbsp; / &nbsp; ${id==='forge'?'Code editor':'Interactive lab'}</small><h1>${ext?.[1]||m?.[1]||'Programming playground'}</h1></div>
 <div class="nxchoose"><select id="nx-select" aria-label="Choose experiment">${Object.entries({...extra,...nxCatalog}).map(([k,v])=>`<option value="${k}" ${k===(ext?sid:id)?'selected':''}>${v[0]} · ${v[1]}</option>`).join('')}<option value="forge" ${m||ext?'':'selected'}>Forge · Code editor</option></select>
 ${btn('expand','Toggle focus mode')}</div></div>
 <div id="nxwork"></div></div>
 <div class="nxfoot"><span>AXIOM &nbsp; V5.2.0 &nbsp; / &nbsp; OPEN</span><button data-go="labs">All labs ↗</button><button data-go="progress">My progress ↗</button><button data-go="scholar">Scholar ↗</button><button data-go="mentor">Mentor ↗</button><button data-go="architect">Architect ↗</button><button data-go="tensor">Tensor ↗</button><button data-go="career">Career ↗</button><button data-go="academia">Academia ↗</button><button data-go="infinity">Infinity ↗</button><button data-go="genome">Genome ↗</button><button data-go="settings">Settings ↗</button></div></div>`;
 let clean=[],root=$n('.nx'),work=$n('#nxwork');
 cleanup=()=>{clean.forEach(fn=>fn());document.body.classList.remove('nxmode')};
 const on=(k,fn)=>$n('#nx-'+k).onclick=fn;
 on('sound',()=>{$('#sound').click();$n('#nx-sound').textContent='Sound '+(state.sound?'on':'off');$n('#nx-sound').setAttribute('aria-pressed',String(state.sound))});
 $n('#nx-select').onchange=e=>go('nexus/'+e.target.value);
 $n('#nx-expand').setAttribute('aria-pressed','false');
 on('expand',()=>{const active=root.classList.toggle('focus');$n('#nx-expand').setAttribute('aria-pressed',String(active));window.scrollTo(0,0)});
 if(sid==="compiler"){nxForge(work,clean,true);return}if(sid==="helix"){neuron36(work,clean,true);return}if(sid==="singularity"){singular40(work,clean);return}if(sid==="orbit39"){orbit39(work,clean);return}if(sid==="matrix38"){matrix38(work,clean);return}if(sid==="quantum"){quantum37(work,clean);return}if(sid==="neuron"){neuron36(work,clean);return}if(sid==="arena"){arView(work,clean);return}if(sid==="cortex"){cxView(work,clean);return}if(sid==="sandbox"){nxSandbox(work,clean);return}if(ext){nxExplore(work,clean,sid==="synapse");return}if(!m){nxForge(work,clean);return}
 let restored=nxTransfer?.id===id?nxTransfer:null;nxTransfer=null;
 let p={},frames=[],k=0,playing=0,breaks=new Set(),cam,drag,cv;
 const science=id==='descent',pair=['sort','cpu'].includes(id),ix=state.nexusQuiz||{};
 const fmt=n=>Number.isInteger(n)?n:n.toFixed(4);
 work.innerHTML=`<div class="nxgrid"><section class="nxstage">
 <div class="nxcap"><div><i></i> ${({descent:'Loss surface',matrix:'Linear map',sample:'Distribution of means',sort:'Array values',cpu:'Execution order',cache:'Direct-mapped cache',packet:'Store and forward'})[id]}</div>
 ${science?`<div class="nxcam">${btn('top','Toggle 2D or 3D','2D')+btn('out','Zoom out','−')+btn('in','Zoom in','+')+btn('reset','Reset camera')}</div>`:''}</div>
 <canvas id="nxcanvas" tabindex="0" aria-label="${m[1]}. ${science?'Drag to rotate, Shift drag to pan or use arrow keys.':''} See readings and data below."></canvas>
 <div class="nxlegend">${science?'<span>Low</span><u></u><span>High loss</span><span>🟡 Current</span><span>╱ Path</span>':({sort:'▲ Active keys · Colours follow individual items',matrix:'● Cyan original &nbsp; ◆ Orange transformed',sample:'Bars count sample means in bins spaced by 0.05',cache:'Green row · hit &nbsp; / &nbsp; Rose row · miss',packet:'S source &nbsp; / &nbsp; R router &nbsp; / &nbsp; D destination',cpu:p.arr})[id]||''}</div>
 <div class="nxread"></div>
 <div class="nxplayer">${btn('start','Restart',ico('reset'))+btn('prev','Previous step')+btn('play','Play')+btn('next','Next step')}
 <input type="range" aria-label="Execution timeline" min="0" id="nx-time"><output id="nx-count"></output><select id="nx-speed" aria-label="Playback speed"><option>0.5×</option><option selected>1×</option><option>2×</option><option>4×</option></select></div>
 </section>
 <aside class="nxside"><div class="nxtabs">${['Controls','Trace','Quiz'].map((t,i)=>`<button data-tab="${i}" class="${i?'':'active'}">${t}</button>`).join('')}</div>
 <div class="nxpanel"><p>${m[2]}</p>
 ${m[3].map(([key,title,v,min,max,step])=>`<label>${title}<output id="v-${key}"></output><input data-field="${key}" value="${esc(restored?.inputs[key]??v)}" ${key==='arr'?'type="text" maxlength="100"':`type="range" min="${min}" max="${max}" step="${step}"`}></label>`).join('')}
 <div role="alert" id="nx-error"></div>
 <div class="nxformula">${m[4]}</div>
 <button id="nx-send">Open calculation in Forge →</button><button id="nx-default">Restore defaults</button></div>
 <div class="nxpanel" hidden><p>Jump to an operation or set a breakpoint to pause on its next occurrence.${pair?' The first method drives the trace until it finishes.':''}</p>
 ${m[5].map((t,i)=>`<div class="nxline"><input type="checkbox" aria-label="Break on ${t}" value="${i}"><button data-line="${i}">${i+1} &nbsp; ${t}</button></div>`).join('')}
 <pre id="nx-vars"></pre></div>
 <div class="nxpanel" hidden><h3>${m[6][0]}</h3>${[2,3].sort(()=>Math.random()-.5).map(i=>`<button data-choice="${i}">${m[6][i]}</button>`).join('')}<p role="status" id="nx-result">${ix[id]?'Previously solved · '+m[6][1]:''}</p></div>
 </aside></div>
 <div class="nxnote"><div><small>Observation</small><p id="nx-note"></p></div><details><summary>Step data</summary><pre id="nx-table"></pre></details></div>`;
 cv=$n('canvas');
 const time=$n('#nx-time'),speed=$n('#nx-speed'),play=$n('#nx-play'),err=$n('#nx-error');
 function camera(){cam={a:.49,t:.60,zoom:1,x:0,y:0,top:false};if(science)$n('#nx-top').textContent='2D'}
 camera();
 function plot(){nxPaint(id,cv,frames,k,p,cam)}
 function show(i){
  k=Math.max(0,Math.min(frames.length-1,i));time.value=k;time.style.setProperty("--run",100*k/(frames.length-1)+"%");$n('#nx-count').textContent=k+' / '+(frames.length-1);
  let z=frames[k],read,note;
  if(id==='descent'){
   read={'Loss':z.loss,'Gradient norm':Math.hypot(z.dx,z.dy),'x':z.x,'y':z.y};
   note=`${k?'Loss changed by '+(z.loss-frames[k-1].loss).toFixed(5)+' on the last update.':'Start at the yellow point.'} The next step subtracts ${p.rate} × (${fmt(z.dx)}, ${fmt(z.dy)}) from (x, y). Drag to orbit or use Shift and drag to pan.`
  }else if(id==='sample'){
   read={'Draws':z.total,'Mean':z.total?z.avg:'—','Observed SD':z.total?z.sd:'—','Expected SD':1/Math.sqrt(12*p.n)};
   note='Each bar counts means of '+p.n+' observations. Change the sample size and compare the observed standard deviation with the expected spread.'
  }else if(id==='matrix'){
   read={'x′':z.X,'y′':z.Y,'Determinant':z.det,'Area':Math.abs(z.det)};
   note=`The current matrix [[${fmt(z.A)}, ${fmt(z.B)}], [${fmt(z.C)}, ${fmt(z.D)}]] ${Math.abs(z.det)<1e-8?'collapses the square':z.det<0?'reverses orientation':'preserves orientation'}.`
  }else if(id==='cache'){
   read={'Address':z.addr??'—','Slot':z.i??'—','Hits':z.hits,'Misses':k-z.hits};
   note=k?`Block ${z.n} maps to slot ${z.i} with tag ${z.tag}. ${z.hit?'Hit. The tag matches.':'Miss. Load this block from memory.'}`:'All lines are initially empty.'
  }else if(id==='packet'){
   read={'Links crossed':Math.floor(z.at),'Tx ms':z.tx,'Elapsed ms':z.time,'Total ms':frames.at(-1).time};
   note=['Start at the source.','All bits have entered this link. Wait for the last bit to travel to the next node.','The receiver now holds the entire packet.'][z.line]
  }else if(id==='cpu'){
   read={'Tick':k,'FCFS avg wait':z.a.wait/p.arr.length,'RR avg wait':z.b.wait/p.arr.length};
   note='Mean waiting time accumulated so far. Each ready process adds one waiting tick while another executes.';
   $n('.nxlegend').innerHTML=p.arr.map((v,i)=>`<span style="color:${nxColors[i]}">■ P${i+1}</span>`).join('')
  }else{
   read={'Bubble checks':z.a.count,'Writes A':z.a.writes,'Selection checks':z.b.count,'Writes B':z.b.writes};
   note=['Both methods start with the same input.','Compare the marked keys.','Two positions exchanged values.','Sorting complete. Compare the writes and comparisons.'][z.line]
  }
  $n('.nxread').innerHTML=Object.entries(read).map(([n,v])=>`<div>${n}<strong>${typeof v==='number'?fmt(v):v}</strong></div>`).join('');
  $n('#nx-note').textContent=note;
  many('[data-line]').forEach(b=>b.classList.toggle('active',+b.dataset.line===z.line));
  let data=JSON.stringify(z,(key,val)=>typeof val==='number'?+val.toFixed(6):val,2);
  $n('#nx-vars').textContent=data;$n('#nx-table').textContent=data;
  plot();
 }
 function pause(){clearInterval(playing);playing=0;play.innerHTML=ico('play');play.title='Play';play.setAttribute('aria-label','Play')}
 function run(){
  if(playing)return pause();
  if(k===frames.length-1)show(0);
  play.innerHTML=ico('stop');play.title='Pause';play.setAttribute('aria-label','Pause');
  playing=setInterval(()=>{show(k+1);if(k===frames.length-1||breaks.has(frames[k].line)){pause();tone('success')}},(id==='sample'?80:480)/parseFloat(speed.value))
 }
 function rebuild(initial=false){
  pause();let data={};err.textContent='';
  for(let [key,t,v,lo,hi,step] of m[3]){
   let el=$n('[data-field="'+key+'"]');
   if(key==='arr'){
    let a=el.value.trim().split(/[\s,]+/);
    if(a.length<2||a.length>step||a.some(x=>!/^\d+$/.test(x)||+x<lo||+x>hi)){
     err.textContent=`Use 2–${step} integers between ${lo} and ${hi}. Showing the last valid input.`;return
    }
    data[key]=a.map(Number)
   }else{data[key]=+el.value;$n('#v-'+key).textContent=el.value}
  }
  p=data;frames=nxBuild(id,p);time.max=frames.length-1;
  show(initial?(restored?.k??({descent:5,matrix:40,sample:100,sort:2,packet:1,cpu:6,cache:3})[id]):Math.min(k,frames.length-1))
 }
 many('[data-field]').forEach(el=>el.oninput=()=>rebuild());
 many('[data-tab]').forEach((b,j)=>b.onclick=()=>{many('.nxpanel').forEach((d,i)=>d.hidden=i!==j);many('[data-tab]').forEach((d,i)=>d.classList.toggle('active',i===j))});
 many('[data-choice]').forEach(b=>b.onclick=()=>{let ok=b.dataset.choice==='2';if(ok){ix[id]=true;state.nexusQuiz=ix;save()}tone(ok?'success':'wrong');$n('#nx-result').textContent=ok?'Correct. '+m[6][1]:'Try again. Change the inputs and check the result.'});
 many('.nxline input').forEach(el=>el.onchange=()=>el.checked?breaks.add(+el.value):breaks.delete(+el.value));
 many('[data-line]').forEach(b=>b.onclick=()=>{pause();let next=frames.findIndex((z,i)=>i>k&&z.line===+b.dataset.line);if(next<0)next=frames.findIndex(z=>z.line===+b.dataset.line);if(next<0)toast('No matching step for this input.');else show(next)});
 on('send',()=>{
   if(err.textContent){toast('Correct the input before opening Forge.');return}
   let body=({
    sort:'const sorting = '+NexusModel.sorting+';\nconst pair = '+NexusModel.pair+';\nconst frames = pair(sorting(p.arr, "Bubble"),sorting(p.arr, "Selection"));',
    cpu:'const schedule = '+NexusModel.schedule+';\nconst pair = '+NexusModel.pair+';\nconst frames = pair(schedule(p.arr, Infinity),schedule(p.arr, p.q));'
   })[id]||((id==='descent'?'const f = '+NexusModel.f+';\nconst grad = '+NexusModel.grad+';\n':'')+NexusModel[id]+'\nconst frames = '+id+'(p);');
   nxTransfer={id,k,inputs:Object.fromEntries(many('[data-field]').map(el=>[el.dataset.field,el.value])),sample:[
    'const p = JSON.parse(input);\n'+body+'\nconsole.log(frames['+k+']);',JSON.stringify(p),JSON.stringify(frames[k])]};
   go('nexus/forge')
 });
 on('default',()=>{m[3].forEach(([key,t,v])=>$n('[data-field="'+key+'"]').value=v);camera();rebuild(true)});
 on('play',run);on('prev',()=>{pause();show(k-1)});on('next',()=>{pause();show(k+1)});on('start',()=>{pause();show(0)});
 speed.onchange=()=>{if(playing){pause();run()}};time.oninput=()=>{pause();show(+time.value)};
 if(science){
  let zoom=delta=>{cam.zoom=Math.max(.45,Math.min(2.8,cam.zoom+delta));plot()};
  on('top',()=>{cam.top=!cam.top;$n('#nx-top').textContent=cam.top?'3D':'2D';plot()});on('in',()=>zoom(.15));on('out',()=>zoom(-.15));on('reset',()=>{camera();plot()});
  cv.style.touchAction='none';cv.style.cursor='grab';
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
  cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=()=>drag=null;
  function orbit(x,y,pan){if(pan||cam.top){cam.x+=x;cam.y+=y}else{cam.a+=x*.011;cam.t=Math.max(.12,Math.min(1.5,cam.t+y*.009))}plot()}
  cv.onpointermove=e=>{if(drag){orbit(e.clientX-drag[0],e.clientY-drag[1],e.shiftKey);drag=[e.clientX,e.clientY]}};
  cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();orbit(({ArrowLeft:-10,ArrowRight:10})[e.key]||0,({ArrowUp:-10,ArrowDown:10})[e.key]||0,e.shiftKey)}}
 }
 rebuild(true);restored=null;
 let ro=new ResizeObserver(plot);ro.observe(cv);clean.push(pause,()=>ro.disconnect());
}

// FORGE • a fresh worker in a disposable opaque-origin frame for each run
/* JSCPP https://github.com/felixhao28/JSCPP
The MIT License (MIT)

Copyright (c) 2015 Felix Hao

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/* https://github.com/skulpt/skulpt
Copyright (c) 2009-2016 Scott Graham and contributors to the Skulpt Project

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.




Portions of the code were written with the benefit of viewing code that's in
the official "CPython" and "pypy" distribution and/or translated from code that's in the
official "CPython" and "pypy" distribution. As such, they are:

    Copyright (c) 2001 -- 2016 Python Software
    Foundation; All Rights Reserved"

per:

    http://www.python.org/psf/license/
    http://www.python.org/download/releases/2.6.2/license/
    https://bitbucket.org/pypy/pypy/src/default/LICENSE

The regionCurrencies table in src/lib/_locale.js is derived from Unicode CLDR
and is distributed under the following license:

UNICODE LICENSE V3

COPYRIGHT AND PERMISSION NOTICE

Copyright © 1991-2026 Unicode, Inc.

NOTICE TO USER: Carefully read the following legal agreement. BY
DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR
SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE
TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.

Permission is hereby granted, free of charge, to any person obtaining a
copy of data files and any associated documentation (the "Data Files") or
software and any associated documentation (the "Software") to deal in the
Data Files or Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, and/or sell
copies of the Data Files or Software, and to permit persons to whom the
Data Files or Software are furnished to do so, provided that either (a)
this copyright and permission notice appear with all copies of the Data
Files or Software, or (b) this copyright and permission notice appear in
associated Documentation.

THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF
THIRD PARTY RIGHTS.

IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE
BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES,
OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA
FILES OR SOFTWARE.

Except as contained in this notice, the name of a copyright holder shall
not be used in advertising or otherwise to promote the sale, use or other
dealings in these Data Files or Software without prior written
authorization of the copyright holder.

*/
const skBundle='@@ASSET:skulpt.js@@';
const cppBundle="@@ASSET:jscpp.js@@";
