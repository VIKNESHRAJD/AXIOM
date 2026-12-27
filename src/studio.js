function studio(id){
 const idx=studioIDs.indexOf(id),row=syllabus[idx],[,title,kind,cost,space,concept,outline]=row;
 const level=labMeta[id][1],l=labs[id],fields=settingsFor(id);
 if(sortingIDs.includes(id)&&sharedValues)fields[1]=sharedValues;
 const roadmapIndex=idx<34?idx:[0,8,8][idx-34],topic=topics[roadmapIndex];
 const g=curriculum.core[3].groups.findIndex(group=>group.includes(topic)),topicID=topicKey(curriculum.core[3],g,curriculum.core[3].groups[g].indexOf(topic));
 state.recent=id;save();
 let ix=0,handle=0,frames=[],rate=1,group=level,mode='guide',lastAnswer=null,lang=0;
 const order=[...studioIDs.slice(0,10),...studioIDs.slice(34),...studioIDs.slice(10,34)],n=order.indexOf(id);
 const btn=(k,icon,txt,cls='')=>`<button class="${cls}" id="${k}" aria-label="${txt}" title="${txt}">${mark(icon)}</button>`;
 app.innerHTML=`<div class="studio">
 <aside class="dsnav">
 <button id="dsdrawer" aria-expanded="false">${mark('list')} DSA Studio ${mark('down')}</button>
 <div id="dscatalog"><h2>DSA Studio</h2>
 <div class="dsprogress"><span>${studioIDs.filter(x=>state.verified[x]).length} of 37 checks passed</span><div class="progress"><i style="width:${100*studioIDs.filter(x=>state.verified[x]).length/37}%"></i></div></div>
 <label class="lookup">${mark('search',16)}<input type="search" placeholder="Find an algorithm" aria-label="Search DSA lessons" id="dsfind"></label>
 <div id="dslist"></div></div></aside>
 <section class="dsbody"><div class="dshead"><div><small>Computer Science &nbsp; / &nbsp; ${levels[level]} &nbsp; / &nbsp; ${String(n+1).padStart(2,'0')}</small>
 <h1>${esc(title)}</h1></div>
 <div class="dslinks">${btn('dsbookmark','book','Save lesson')}<button data-go="core/core-4">Roadmap ${mark('arrow',16)}</button></div></div>
 <div class="work"><div class="labmain">
 <div class="stage">
 <div class="stagetop"><small><i></i> Visual trace</small><div><button id="ed">${mark('edit',15)} Inputs</button>${btn('fs','expand','Toggle focus view')}</div></div>
 <form id="inputs" hidden>${fields.map((k,j)=>j%2?'':`<label>${esc(k)}${!j&&['graph','matrix','directed'].includes(kind)?`<select id="field0">${[...letters].map(x=>`<option>${x}</option>`).join('')}</select>`:`<input id="field${j}" value="${esc(fields[j+1])}" maxlength="64" required>`}</label>`).join('')}<button class="action">Apply</button><button type="button" id="restore">Example</button><div id="err" role="alert"></div></form>
 <div class="plot" id="picture"></div>
 <div class="transport"><div>${btn('repeat','reset','Restart')}${btn('less','back','Previous step')}${btn('start','play','Play','action')}${btn('more','next','Next step')}</div><input id="timeline" aria-label="Step" type="range" min="0" value="0"><output id="counter"></output><select aria-label="Speed" id="rate">${[.5,1,1.5,2,4].map(x=>`<option value="${x}" ${x===1?'selected':''}>${x}×</option>`).join('')}</select></div></div>
 <article id="callout" aria-live="polite"></article><div id="compare"></div>
 </div><section class="dsread"><div id="tabbar">${['Guide','Code','Check','Notes'].map(x=>`<button data-tab="${x.toLowerCase()}">${x}</button>`).join('')}</div><div id="guide"></div></section></div>
 <div class="dsfoot"><button data-go="studio/${order[(n+36)%37]}">${mark('back',16)} Previous</button><label><input type="checkbox" id="reviewed" ${state.done[topicID]?'checked':''}> Reviewed · ${esc(topic)}</label><button data-go="studio/${order[(n+1)%37]}">Next lesson ${mark('arrow',16)}</button></div>
 </section></div>`;
 function list(){
 const q=$('#dsfind').value.trim().toLowerCase();
 $('#dslist').innerHTML=levels.map((name,j)=>{
 const ids=order.filter(x=>labMeta[x][1]===j&&[syllabus[studioIDs.indexOf(x)][1],labMeta[x][2],x].join(' ').toLowerCase().includes(q));
 if(!ids.length)return '';
 return `<button data-gr="${j}" class="dslevel" aria-expanded="${!!q||group===j}"><i></i>${name} <small>${ids.length}</small>${mark('down',15)}</button>${q||group===j?ids.map(x=>`<button data-go="studio/${x}" class="dsitem ${x===id?'chosen':''}"><span>${state.verified[x]?'✓':String(order.indexOf(x)+1).padStart(2,'0')}</span>${esc(syllabus[studioIDs.indexOf(x)][1])}</button>`).join(''):''}`
 }).join('')||'<p>No matching lessons.</p>'
 }
 list();const active=$('.dsitem.chosen');if(active&&active.offsetTop>$('#dscatalog').clientHeight-70)$('#dscatalog').scrollTop=Math.max(0,active.offsetTop-240);$('#dsfind').oninput=list;$('#dslist').onclick=e=>{const b=e.target.closest('[data-gr]');if(b){group=+b.dataset.gr===group?-1:+b.dataset.gr;$('#dsfind').value='';list()}};
 $('#dsdrawer').onclick=e=>e.currentTarget.setAttribute('aria-expanded',String($('#dscatalog').classList.toggle('open')));
 function bookmark(){const b=$('#dsbookmark'),val=!!state.bookmarks[id];b.setAttribute('aria-pressed',val);b.title=val?'Remove bookmark':'Save lesson';b.setAttribute('aria-label',b.title)}
 bookmark();$('#dsbookmark').onclick=()=>{state.bookmarks[id]=!state.bookmarks[id];bookmark();save()};
 $('#reviewed').onchange=e=>{state.done[topicID]=e.target.checked;save()};
 function tab(){
 $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===mode));
 const host=$('#guide');
 if(mode==='guide')host.innerHTML=`<h3>How it works</h3><p>${esc(concept)}</p><div class="bounds"><div><small>Time</small><strong>${esc(cost)}</strong></div><div><small>Space</small><strong>${esc(space)}</strong></div></div><h3>Walkthrough</h3><ol>${outline.split(' / ').map(t=>`<li>${esc(t)}</li>`).join('')}</ol><button id="trycheck">Test yourself ${mark('arrow',16)}</button>${originals.has(id)?`<button data-go="classic/${id}">Original lab & code ↗</button>`:''}`;
 if(mode==='code'){
 const src=sourceExamples[id][lang];
 host.innerHTML=`<h3>Reference code</h3><select id="language" aria-label="Code language"><option value="0">Python 3</option><option value="1">C++17</option></select><p>Runs locally with the original example inputs. Changing the visual trace leaves this example unchanged.</p><pre tabindex="0"><code>${esc(src)}</code></pre><button id="downloadCode">Save ${id}.${lang?'cpp':'py'} ↓</button>`;
 $('#language').value=lang;$('#language').onchange=e=>{lang=+e.target.value;tab()};
 $('#downloadCode').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([src],{type:'text/plain'}));a.download=id+(lang?'.cpp':'.py');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 }
 if(mode==='check')host.innerHTML=`<small>Practice question</small><h3>${esc(l.q)}</h3>${l.opts.map((x,i)=>`<button class="dsanswer" data-pick="${i}" aria-pressed="${lastAnswer===i}">${esc(x)}</button>`).join('')}<p role="status">${lastAnswer===null?(state.verified[id]?'Previously passed.':'Choose one answer.'):lastAnswer===l.answer?'Correct. '+esc(l.why):'Try again. Return to the guide for a hint.'}</p><button data-go="assessment">Assessment Arena ↗</button>`;
 if(mode==='notes'){host.innerHTML=`<h3>Lesson notes</h3><textarea class="notearea" id="dsnotes" aria-label="Lesson notes" placeholder="What changed at this step?">${esc(state.notes[id]||'')}</textarea><p>Notes use this browser’s storage. Export a backup from Mission Control.</p><button data-go="progress">Mission Control ↗</button>`;$('#dsnotes').oninput=e=>{state.notes[id]=e.target.value;save()}}
 }
 tab();$('#tabbar').onclick=e=>{if(e.target.dataset.tab){mode=e.target.dataset.tab;tab()}};
 $('#guide').onclick=e=>{
 if(e.target.closest('#trycheck')){mode='check';tab()}
 if(e.target.dataset.pick!==undefined){
 lastAnswer=+e.target.dataset.pick;let ok=lastAnswer===l.answer;
 if(ok){state.verified[id]=true;save();list();let count=studioIDs.filter(x=>state.verified[x]).length;$('.dsprogress span').textContent=count+' of 37 checks passed';$('.dsprogress i').style.width=100*count/37+'%'}
 tone(ok?'success':'wrong');tab()
 }};
const start=$('#start');
 function stop(){clearInterval(handle);handle=0;start.innerHTML=mark('play');start.title='Play';start.setAttribute('aria-label','Play')}
 function paint(){
 const f=frames[ix];$('#picture').innerHTML=visualise(f);prism($("#picture"),model(f));
 $('#timeline').max=frames.length-1;$('#timeline').value=ix;$('#timeline').style.setProperty('--at',100*ix/Math.max(1,frames.length-1)+'%');
 $('#counter').textContent=`${ix+1} / ${frames.length}`;$('#less').disabled=!ix;$('#more').disabled=ix===frames.length-1;
 start.disabled=frames.length===1;
 $('#callout').innerHTML=`<small>Step ${String(ix+1).padStart(2,'0')}</small><div><h3>${esc(f.title)}</h3><p>${esc(f.detail)}</p></div>`;
 if(ix===frames.length-1)stop();
 }
 function seek(i){stop();ix=Math.max(0,Math.min(i,frames.length-1));paint()}
 function run(){
 stop();try{const data=compute(id,$('#field0').value,$('#field2')?.value);frames=data.frames;seek(0);
 if(sortingIDs.includes(id)){
 sharedValues=$('#field0').value;
 const rows=sortingIDs.map(k=>{
 const last=compute(k,sharedValues).frames.at(-1);
 return `<tr><td><button data-go="studio/${k}">${esc(labs[k].title)} ↗</button></td><td>${last.comparisons}</td><td>${last.writes}</td></tr>`
 }).join('');
 $('#compare').innerHTML=`<details><summary>Compare five sorts on this input</summary><div style="overflow:auto"><table class="experiment-table"><thead><tr><th>Method</th><th>Comparisons</th><th>Writes</th></tr></thead><tbody>${rows}</tbody></table></div><p>Counts compare keys and count writes to the main array. Temporary buffers and self-swaps are excluded. Choose a method to replay this input.</p></details>`;
 }
 $('#err').textContent='';$('#inputs').hidden=true;$('#ed').setAttribute('aria-expanded','false')}
 catch(e){$('#err').textContent=e.message;if(!frames.length)throw e}
 }
 function play(){if(handle)return stop();if(frames.length<2)return;if(ix===frames.length-1)seek(0);
 start.title='Pause';start.setAttribute('aria-label','Pause');start.innerHTML=mark('pause');
 handle=setInterval(()=>{if(ix<frames.length-1){ix++;paint()}else stop()},1200/rate)}
 $('#timeline').oninput=e=>seek(+e.target.value);
 $('#start').onclick=play;$('#more').onclick=()=>seek(ix+1);$('#less').onclick=()=>seek(ix-1);$('#repeat').onclick=()=>seek(0);
 $('#rate').onchange=e=>{rate=+e.target.value;if(handle){stop();play()}};
 $('#inputs').onsubmit=e=>{e.preventDefault();run()};$('#restore').onclick=()=>{$('#inputs').reset();$('#field0').value=settingsFor(id)[1];run()};
 $('#ed').onclick=()=>{stop();let el=$('#inputs');el.hidden=!el.hidden;$('#ed').setAttribute('aria-expanded',!el.hidden);if(!el.hidden)$('#field0').focus()};
 $('#fs').onclick=()=>{$('.studio').classList.toggle('wide')};
 function keypress(e){if(e.defaultPrevented||e.target.closest?.('.prism3'))return;if(/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
 if(['ArrowRight','ArrowLeft',' '].includes(e.key)){e.preventDefault();if(e.key===' ')play();else seek(ix+(e.key==='ArrowLeft'?-1:1))}if(e.key==='Escape')$('.studio').classList.remove('wide')}
 document.addEventListener('keydown',keypress);cleanup=()=>{stop();document.removeEventListener('keydown',keypress)};
 run()
}

const osList=['lifecycle','schedule','dispatch','fragment','translate','pages','faults','race','deadlock','seek'];
function osLab(id,title,level,topic,intro,concept,example,code,questions){
 let [[q,opts,answer,why],...rest]=questions;
 labs[id]={track:'core',title,intro,concept,example,code,q,opts,answer,why};extras[id]=rest;labMeta[id]=[5,level,topic];labMap['core-5:'+topic]=id
}
osLab('lifecycle','Process states',0,'processes','Follow a process from admission through I/O and exit.','A ready process can run as soon as a CPU is available. A blocked process needs an event first. The dispatcher chooses a ready process, and preemption returns it to the ready queue.','A text editor waits for a file read. When the disk finishes, the editor joins the ready queue and may still have to wait for the processor.','on_io_complete(p):\n    p.state = READY\n    ready.push(p)',[
['Where does a blocked process usually go when I/O completes?',['Running immediately','Ready','Terminated'],1,'The scheduler must dispatch it before it can run.'],
['Which event can move Running to Ready?',['Time slice expires','Process exits','Disk read blocks'],0,'Preemption lets another process run.'],
['Which state needs an event before it can use a CPU?',['Ready','Running','Blocked'],2,'A waiting process is ineligible until the event occurs.']])
osLab('dispatch','CPU policy comparison',2,'scheduling trade-offs','Run four policies against the same arrivals and CPU bursts.','FCFS runs in arrival order. SJF chooses the shortest ready burst at dispatch. SRTF reconsiders remaining times each tick. Round robin (RR) gives each ready job up to a fixed quantum. This model uses one CPU, integer time, no I/O and free context switches. Ties use process number. At a quantum boundary new arrivals enter before the expired job.','A arrives at 0 with burst 6. B arrives at 1 with burst 2. FCFS makes B wait 5 ticks. SRTF starts B at tick 1. Waiting time is finish minus arrival minus burst.','while ready:\n    p = ready.pop_front()\n    run(p, min(p.left, quantum))\n    enqueue_arrivals()\n    if p.left: ready.push(p)',[
['A job arrives at 3, runs for 4 and finishes at 12. How long did it wait?',['5','9','4'],0,'12 − 3 − 4 = 5 ticks.'],
['Which policy can interrupt a long job for a shorter remaining time?',['FCFS','SRTF','Non-preemptive SJF'],1,'SRTF reevaluates the ready set on arrival.'],
['Which cost is omitted in this RR simulation?',['CPU bursts','Arrival delays','Context switches'],2,'Real switches take CPU time.']])
osLab('fragment','Contiguous allocation',1,'segmentation','Watch free holes shrink as requests arrive.','First fit uses the first adequate hole in address order. Best fit minimises the immediate leftover space. Worst fit chooses the largest hole. Holes are separated by occupied memory. Failed requests are skipped and nothing is freed.','With free holes of 8 and 5 KB, a 4 KB request leaves 4 and 5 KB under first fit. Best fit leaves 8 and 1 KB, preserving space for a later 8 KB request.','eligible = [i for i,h in enumerate(holes) if h >= size]\nif eligible:\n    i = min(eligible, key=lambda i: holes[i])\n    holes[i] -= size',[
['Two separated holes of 4 KB each cannot fit a contiguous 7 KB segment. Why?',['Internal fragmentation','External fragmentation','Page hit'],1,'The total is sufficient but split across separate holes.'],
['Which policy uses the smallest adequate hole?',['Best fit','First fit','Worst fit'],0,'It minimises the remainder for this request.'],
['Worst fit places 3 KB into which hole among 4, 9 and 6 KB?',['4 KB','6 KB','9 KB'],2,'9 KB is the largest available hole.']])
osLab('translate','Address translation',1,'paging','Split a virtual address and follow its page table entry.','A virtual address identifies a page number and a byte offset. The page table maps that page to a physical frame. The offset stays the same. In this example page 2 is valid but absent, so the OS must handle a page fault.','With 16-byte pages, virtual address 21 is page 1 plus 5 bytes. If page 1 maps to frame 4, the physical address is 4 × 16 + 5 = 69.','page, offset = divmod(address, size)\nframe = table[page]\nif frame is None: fault()\nelse: read(frame * size + offset)',[
['Which part is unchanged by paging?',['Frame number','Page number','Byte offset'],2,'A page and frame have equal size.'],
['What is the page number of byte 33 with 16-byte pages?',['1','2','3'],1,'The quotient is 2 and the offset is 1.'],
['A valid requested page is absent. What happens?',['Page fault','Normal hit','Automatic exit'],0,'The OS must arrange for the missing page to become resident.']])
osLab('faults','Page replacement replay',2,'Virtual memory','Compare FIFO, LRU and the optimal offline policy.','On a miss with full frames, FIFO evicts the earliest loaded page. LRU evicts the least recently used page. OPT evicts the one needed farthest in the future, treating never used again as infinitely far away. OPT is a benchmark because future references are generally unknown.','For 1, 2, 1, 3 with two frames, the second access to 1 protects it in LRU. FIFO still evicts 1 when 3 arrives.','if page not in frames:\n    if full: remove(least_recent)\n    load(page)\nlast_access[page] = now',[
['Which policy needs future references?',['FIFO','OPT','LRU'],1,'OPT uses the next access to each candidate.'],
['A hit changes which LRU property?',['Frame capacity','Page size','Recency'],2,'The accessed page becomes most recent.'],
['Starting empty, how many faults for 2, 2, 2 with one frame?',['1','2','3'],0,'The first access loads 2 and the others hit.']])
osLab('race','Thread synchronisation',1,'race conditions','Interleave two increments with and without a mutex.','An increment may consist of a read and a later write. Two threads can read the same old value, then overwrite each other. A mutex covering both operations makes that critical section mutually exclusive.','Both threads read 0 and each writes 1. The final count is 1 even though two increments were requested. Serialising the entire read and write produces 2.','with mutex:\n    old = shared\n    shared = old + 1',[
['Which pair must the mutex protect here?',['Read only','Write only','Read and write together'],2,'A stale read can still cause a lost update if only the write is protected.'],
['Two threads both read 5 and then each writes its copy plus 1. Final value?',['6','7','5'],0,'Both store the value 6.'],
['What does a mutex guarantee for cooperating threads?',['Fair scheduling','Mutual exclusion','No deadlocks ever'],1,'Only one holder can enter that critical section at once.']])
osLab('seek','Disk scheduling',2,'I/O','Compare head travel on a simplified rotating disk.','FCFS follows request order. SSTF picks the nearest pending cylinder, breaking ties by input order. LOOK moves toward larger cylinders first, then reverses at the final request in that direction. All requests are present at the start. Distance here excludes rotation and transfer time. SSDs have no moving head.','Starting at cylinder 50, visiting 10 then 60 costs 40 + 50 = 90 cylinders. Going to 60 first costs 10 + 50 = 60.','while requests:\n    nxt = min(requests, key=lambda x: abs(x-head))\n    travel += abs(nxt-head)\n    requests.remove(nxt)\n    head = nxt',[
['From 50, which does SSTF visit first among 10, 74, 55?',['55','10','74'],0,'55 is only five cylinders away.'],
['Where does LOOK reverse on its upward sweep?',['Always at zero','At the last pending request ahead','Always at the disk edge'],1,'It skips the unused stretch to the edge.'],
['What does this model measure?',['Throughput','Rotation time','Cylinder travel'],2,'The sum of absolute position changes measures distance.']])
function osStudio(){app.innerHTML=`<div class="wrap">${page('OS Studio','Computer Science / Operating systems','Trace a process, test a scheduling decision and see what happens inside memory.')}<div class="controls"><button class="primary" data-go="lab/${osList.find(id=>!state.verified[id])||osList[0]}">${osList.filter(id=>state.verified[id]).length} / 10 passed · Continue →</button><button data-go="core/core-5">OS roadmap ↗</button><a href="https://pages.cs.wisc.edu/~remzi/OSTEP/" target="_blank" rel="noopener">Read OSTEP ↗</a></div><section class="section"><div class="labgrid">${osList.map(labCard).join('')}</div></section></div>`}
const experiments={
 lifecycle:[['I/O wait','Preemption'],[]],
 dispatch:[['FCFS','SJF','SRTF','RR'],[['Arrival times','0 1 2 3',0,30,8],['CPU bursts','8 4 2 1',1,20,8],['RR quantum','2',1,20,1]]],
 fragment:[['First fit','Best fit','Worst fit'],[['Free holes · KB','8 5 6',1,999,10],['Requests · KB','4 8 5',1,999,15]]],
 translate:[['16','32','64'],[['Virtual byte addresses','21 34 7 56',0,63,16]]],
 faults:[['FIFO','LRU','OPT'],[['Page references','1 2 3 1 4 2 5 1 2 3 4 5',0,99,30],['Frames','3',1,6,1]]],
 race:[['Interleaved','Mutex','Serial'],[]],
 seek:[['FCFS','SSTF','LOOK'],[['Starting cylinder','50',0,199,1],['Queue','82 170 43 140 24 16 190',0,199,20]]]
};
function osRun(id,policy,[a,b,c]){
 const frames=[],push=(items,active,msg,metric,chart='')=>frames.push({items,active,msg,metric,chart});
 if(id==='dispatch'){
 let left=b.slice(),end=[],start=[],line=[],queue=[],t=0,now=-1,ticks=0;
 const enter=()=>a.forEach((v,j)=>{if(v===t)queue.push(j)});
 enter();
 while(left.some(Boolean)){
 if(policy==='SRTF'||(policy==='RR'&&ticks>=c[0])){if(now>=0)queue.push(now);now=-1}
 if(now<0){
 if(['SJF','SRTF'].includes(policy))queue.sort((i,j)=>left[i]-left[j]||i-j);
 now=queue.shift()??-1;ticks=0
 }
 let j=now;
 if(j>=0){start[j]=start[j]??t;left[j]--;ticks++;if(!left[j]){end[j]=t+1;now=-1}}
 line.push(j<0?'–':String(j+1));t++;enter();
 push(left.map((r,i)=>'P'+(i+1)+' · '+(a[i]>t?'due '+a[i]:r?r+' left':'done')),j,`Tick ${t-1} → ${t} · ${j<0?'Idle':'P'+(j+1)+(left[j]?' runs':' finishes')}. Ready at boundary: ${queue.map(i=>'P'+(i+1)).join(', ')||'none'}.`,'Time '+t,`<small>CPU timeline · process number per tick</small><div class="tape">${line.map(x=>`<b style="--h:${x==='–'?0:(+x*43+285)%360}">${x}</b>`).join('')}</div>`)
 }
 const avg=fn=>(a.reduce((s,v,i)=>s+fn(v,i),0)/a.length).toFixed(2);
 return {frames,result:avg((v,i)=>end[i]-v-b[i])+' wait · '+avg((v,i)=>start[i]-v)+' response',end}
 }
 if(id==='lifecycle'){
 let states=['New','Ready','Running','Blocked','Exited'];
 (policy==='I/O wait'?[0,1,2,3,1,2,4]:[0,1,2,1,2,4]).forEach((n,i)=>push(states,n,i===3&&n===1?'Quantum expired. The process is ready again.':i===4&&n===1?'The read completed. Wait for dispatch.':['Create a process descriptor.','Admit to the ready queue.','Dispatch onto the CPU.','A file read blocks this process.','Release process resources after exit.'][n],states[n]))
 return {frames,result:frames.length-1+' transitions'}
 }
 if(id==='race'){
 let x=0,r={A:'–',B:'–'};
 for(const j of (policy==='Interleaved'?'ABAB':'AABB')){
 let read=r[j]==='–';if(read)r[j]=x;else x=r[j]+1;
 push(['A read '+r.A,'Shared '+x,'B read '+r.B],j==='A'?0:2,(policy==='Mutex'?(read?'Lock. ':''):'')+j+(read?' reads '+x:' writes '+x)+(policy==='Mutex'&&!read?' and unlocks.':'.'),'Counter '+x)
 }return {frames,result:x+' / 2 updates retained'}
 }
 if(id==='fragment'){
 let h=a.slice(),fail=0;
 b.forEach(v=>{
 let pos=h.map((n,i)=>i).filter(i=>h[i]>=v);
 if(policy!=='First fit')pos.sort((i,j)=>(h[i]-h[j])*(policy==='Best fit'?1:-1));
 let k=pos[0]??-1;if(k<0)fail++;else h[k]-=v;
 let total=h.reduce((s,n)=>s+n,0);
 push(h.map((n,i)=>'H'+(i+1)+' · '+n+' KB'),k,v+' KB '+(k<0?total>=v?'blocked by fragmentation.':'exceeds free memory.':'placed in hole '+(k+1)+'.'),total+' KB free')
 });return {frames,result:fail+' failed',holes:h}
 }
 if(id==='translate'){
 let table=[3,4,null,1],fault=0;
 a.forEach(v=>{let p=Math.floor(v/+policy),offset=v%policy,f=table[p];if(f===null)fault++;
 push(table.map((n,i)=>'Page '+i+' → '+(n===null?'absent':'F'+n)),p,`Byte ${v} = ${p} × ${policy} + ${offset}. ${f===null?'OS intervention required. Each lookup uses the original table.':'Frame '+f+' × '+policy+' + '+offset+'.'}`,f===null?'Page fault':'Physical byte '+(f*policy+offset))
 });return {frames,result:fault+' faults · '+policy+' B pages'}
 }
 if(id==='faults'){
 let mem=Array(b[0]).fill(null),last=[],loaded=[],miss=0;
 a.forEach((v,i)=>{
 let j=mem.indexOf(v),msg='Hit '+v;
 if(j<0){miss++;j=mem.indexOf(null);msg='Load '+v;
 if(j<0){let score=mem.map((n,k)=>policy==='FIFO'?-loaded[k]:policy==='LRU'?-last[k]:(a.indexOf(n,i+1)===-1?Infinity:a.indexOf(n,i+1)));j=score.indexOf(Math.max(...score));msg+=' and evict '+mem[j]}
 loaded[j]=i;mem[j]=v}
 last[j]=i;push(mem.map(n=>n??'–'),j,msg+' · '+policy,miss+' faults',`<div class="tape">${a.map((n,k)=>`<b class="${k===i?'ref':''}">${n}</b>`).join('')}</div>`)
 });return {frames,result:miss+' faults',miss}
 }
 let x=a[0],q=b.slice(),travel=0,path=[x];
 if(policy==='LOOK')q=[...q.filter(n=>n>=x).sort((a,b)=>a-b),...q.filter(n=>n<x).sort((a,b)=>b-a)];
 while(q.length){
 let j=policy==='SSTF'?q.reduce((m,n,i)=>Math.abs(n-x)<Math.abs(q[m]-x)?i:m,0):0;
 let y=q.splice(j,1)[0],delta=Math.abs(x-y);travel+=delta;path.push(y);
 push(path.slice(),path.length-1,x+' → '+y+' · move '+delta+' cylinders',travel+' cylinders',`<svg viewBox="0 0 410 130" aria-label="Head path from cylinder 0 at left to 199 at right, time downward"><path d="M6 5V125M404 5V125" stroke="currentColor"/><polyline fill="none" stroke="var(--blue)" stroke-width="3" points="${path.map((n,i)=>[6+2*n,6+i*116/b.length].join(',')).join(' ')}"/></svg>`);x=y
 }return {frames,result:travel+' cylinders',travel}
}
function osMount(id){
 const [policies,fields]=experiments[id],controls=$('#controls'),view=$('#visual');
 view.innerHTML=`<div class="osconfig">${fields.map(([label,v,min,max,count],i)=>`<label>${label} · ${min}–${max}<input id="osfield${i}" value="${v}" maxlength="160"></label>`).join('')}<button id="osapply">Run from start ↻</button></div><div class="controls" id="choices">${policies.map((p,i)=>`<button data-policy="${i}">${p}${id==='translate'?' B':''}</button>`).join('')}</div><div id="scene"></div>`;
 controls.innerHTML='<div class="controls"><button id="backstep">← Back</button><button id="osplay">Play</button><button class="primary" id="forward">Next →</button></div><input style="width:100%" type="range" min="0" id="scrub" aria-label="Simulation step"><div id="summary"></div>';
 let results=[],at=0,k=0,timer;
 function stop(){clearInterval(timer);timer=null;$('#osplay').textContent='Play'}
 cleanup=stop;
 function draw(){
 let list=results[k].frames,f=list[at];
 $('#scene').innerHTML=`<small>Step ${at+1} / ${list.length}</small><h3>${f.metric}</h3><div class="ositems">${f.items.map((x,j)=>`<span class="${j===f.active?'active':''}">${x}</span>`).join('')}</div>${f.chart}<p>${f.msg}</p>`;
 $('#scrub').max=list.length-1;$('#scrub').value=at;$('#backstep').disabled=!at;$('#forward').disabled=at===list.length-1;
 if(at===list.length-1)stop();
 $$('#choices button').forEach((btn,i)=>btn.setAttribute('aria-pressed',k===i));
 }
 function run(){
 stop();let args=fields.map(([,v,min,max,count],i)=>{
 let raw=$('#osfield'+i).value.trim().split(/[\s,]+/);
 return raw.length<=count&&raw.every(x=>/^\d+$/.test(x)&&+x>=min&&+x<=max)?raw.map(Number):null
 });
 let error=args.indexOf(null);
 if(error>=0||id==='dispatch'&&args[0].length!==args[1].length){$('#lab-message').textContent=error>=0?'Use 1–'+fields[error][4]+' whole numbers within the shown range for '+fields[error][0]+'. Previous run retained.':'Match each arrival with one burst. Previous run retained.';return}
 $('#lab-message').textContent='';
 results=policies.map(p=>osRun(id,p,args));at=0;
 $('#summary').innerHTML=`<small>${id==='dispatch'?'Final averages · ticks':'Final results'}</small>${results.map((r,i)=>`<div><b>${policies[i]}</b> ${r.result}</div>`).join('')}`;draw()
 }
 $('#osapply').onclick=run;
 $$('.osconfig input').forEach(x=>{x.onkeydown=e=>{if(e.key==='Enter')run()};x.oninput=()=>{stop();$('#lab-message').textContent='Run from start to apply the new inputs.'}});
 $$('#choices button').forEach((btn,i)=>btn.onclick=()=>{stop();k=i;at=0;draw()});
 $('#forward').onclick=()=>{stop();at++;draw()};$('#backstep').onclick=()=>{stop();at--;draw()};
 $('#scrub').oninput=e=>{stop();at=+e.target.value;draw()};
 $('#osplay').onclick=()=>{if(timer)return stop();if(at===results[k].frames.length-1)at=0;draw();if(results[k].frames.length===1)return;$('#osplay').textContent='Pause';timer=setInterval(()=>{at++;draw()},850)};
 run()
}

for(const [id,track,keyName,title,intro,concept,example,code,bank] of [
 ['bayes','data','data-5:Bayes','Bayes and rare events','Change the base rate and see how many alerts are correct.','Start with 10,000 simulated items. Among true cases the detection rate gives the fraction flagged. Among ordinary items the false positive rate gives the fraction wrongly flagged. Precision divides true alerts by all alerts. Each bar below has its own denominator.','With a 1% base rate, 90% detection and 5% false positives, expect 90 true alerts and 495 false ones. Only about 15.4% of alerts are true.','tp = cases * detection\nfp = (total - cases) * false_rate\nprecision = tp / (tp + fp) if tp + fp else None',[
 ['What is the denominator of precision?',['All alerts','All actual cases','All items'],0,'Precision asks what fraction of alerts are correct.'],
 ['If there are no alerts, precision is mathematically…',['100%','Undefined','50%'],1,'Its denominator is zero.'],
 ['90 true alerts and 10 false alerts give what precision?',['10%','80%','90%'],2,'90 divided by 100 is 0.9.']]],
 ['descent','ai','ai-3:optimisation','Gradient descent','Adjust the learning rate and follow one weight down a loss curve.','Here the loss is (w − 2)². Its derivative 2(w − 2) points uphill. Subtract a multiple of this derivative to descend. With a large step the weight may cross the minimum, or even move farther away.','At w = 0 the gradient is −4. With a learning rate of 0.25 the next weight is 1 and the loss drops from 4 to 1.','for step in range(10):\n    gradient = 2 * (w - 2)\n    w -= rate * gradient',[
 ['Where is the minimum of (w − 2)²?',['0','2','4'],1,'The square vanishes at w = 2.'],
 ['At w = 3, what is the derivative?',['2','1','−2'],0,'2 × (3 − 2) equals 2.'],
 ['Starting at zero with a rate of 1, what happens here?',['Stays at 0','Converges in one step','Oscillates between 0 and 4'],2,'The update reflects the weight around 2.']]]
]){
 const [[q,opts,answer,why],...rest]=bank;
 labs[id]={track,title,intro,concept,example,code,q,opts,answer,why};extras[id]=rest;labMap[keyName]=id
}
function mathLab(id){
 const v=$('#visual'),m=$('#lab-message'),c=$('#controls');
 if(id==='bayes'){
 sliders(c,[['base','Base rate %',1,99,1,1],['detect','Detection %',0,100,1,90],['falseRate','False positive %',0,100,1,5]],({base,detect,falseRate})=>{
 const tp=base*detect,fp=(100-base)*falseRate,all=tp+fp;
 v.innerHTML=`<small>10,000 items · expected counts</small><h2>${all?(tp*100/all).toFixed(1)+'%':'Undefined'} precision</h2>`+[[tp,base*100,'Actual cases flagged'],[fp,10000-base*100,'Ordinary items flagged'],[tp,all,'True alerts among alerts']].map(([x,n,label])=>`<p>${label} · ${x} / ${n}</p><div class="ratio"><div style="width:${n?100*x/n:0}%"></div></div>`).join('');
 m.textContent=all?`The system sends ${all} alerts. ${fp} are false alarms. Try raising only the base rate.`:'No alerts. Try raising detection.'
 });return}
 sliders(c,[['rate','Learning rate',0,1.2,.05,.25],['start','Initial weight',-2,6,1,0],['steps','Updates',0,10,1,1]],({rate,start,steps})=>{
 let a=[start];for(let i=0;i<steps;i++)a.push(a[i]-rate*2*(a[i]-2));
 let bound=Math.max(4,...a.map(n=>Math.abs(n-2))),x=w=>225+200*(w-2)/bound,y=w=>210-185*((w-2)/bound)**2,w=a[steps];
 v.innerHTML=`<svg viewBox="0 0 450 250" role="img" aria-label="Loss curve with weight updates"><path d="M25 25 Q225 395 425 25" stroke="var(--muted)" fill="none" stroke-width="2"/><polyline points="${a.map(n=>x(n)+','+y(n)).join(' ')}" stroke="var(--blue)" fill="none" stroke-width="2"/>${a.map((n,i)=>`<circle cx="${x(n)}" cy="${y(n)}" r="${i===steps?8:4}" fill="${i===steps?'var(--blue)':'var(--ink)'}"/>`).join('')}<text x="225" y="239" text-anchor="middle" fill="currentColor">Minimum at w = 2</text></svg><h3>Weight ${w.toFixed(4)} · Loss ${((w-2)**2).toFixed(4)}</h3>`;
 m.textContent='Next gradient = '+(2*(w-2)).toFixed(4)+'. The curve rescales for large steps.'
 })
}

const hues=['#4ddaff','#ffac48','#bc93ff','#58e9a6','#ff658d','#ffe368','#729bff','#ff84ed','#2ad4ca','#ff8050'];
function hue(i){return hues[i]||'hsl('+((i*137.508)%360)+' 84% 68%)'}
function model(f){
 let p=[],lines=[],add=(label,x,y,z,h=0,hot=false)=>p.push({label:String(label),x,y,z,h,hot});
 if(f.edges){
 [[-4,0,0],[-1.6,1.6,-1.3],[-1.6,-1.6,1.3],[1.6,1.6,1.3],[1.6,-1.6,-1.3],[4,0,0]].forEach((a,i)=>add('ABCDEF'[i]+(f.dist?' · '+(f.dist[i]??'–'):''),...a,0,i===f.u||i===f.edge[1]));
 lines=f.edges.map(([a,b,w])=>[a,b,f.showWeight?w:'',f.edge[0]===a&&f.edge[1]===b,f.directed])
 }else if(f.nodes){
 let depths=[],levels=[];
 f.nodes.forEach(({parent},i)=>{let d=depths[i]=parent<0?0:depths[parent]+1;(levels[d]=levels[d]??[]).push(i);if(parent>=0)lines.push([parent,i])});
 f.nodes.forEach(({value},i)=>{let d=depths[i],row=levels[d],j=row.indexOf(i);add(value,8*((j+.5)/row.length-.5),2-4*d/Math.max(1,levels.length-1),d*.45+(j%2)*.4,0,f.hot.includes(i))})
 }else if(f.m){
 let max=Math.max(1,...f.m.flat().filter(Number.isFinite).map(Math.abs));
 f.m.forEach((row,j)=>row.forEach((v,i)=>add(f.rows[j]+' / '+f.cols[i]+' = '+v,i-(row.length-1)/2,-1,j-(f.m.length-1)/2,Number.isFinite(v)?v*2/max||.035:.035,f.hot[0]===j&&f.hot[1]===i)))
 }else if(f.meetings){
 const max=Math.max(1,...f.meetings.map(pair=>pair[1]));
 f.meetings.forEach(([a,b],i)=>{let y=1.8-i*.72;add(a,8*a/max-4,y,0,0,f.i===i);add(b,8*b/max-4,y,0,0,f.i===i);lines.push([2*i,2*i+1,f.kept.includes(i)?'kept':'',f.i===i])})
 }else if(f.style==='curve'){
 let scale=Math.max(1,f.n*f.n);
 for(let k=1;k<=2;k++)for(let n=0;n<=f.i;n++){add('n='+n+' · '+(k===1?'linear ':'quadratic ')+n**k,8*n/f.n-4,4*n**k/scale-1,2*(k-1),0,n===f.i);if(n)lines.push([p.length-2,p.length-1,'',false,false,k===1?'#4ddaff':'#ffac48'])}

 }else{
 let a=f.a||[f.i,f.i**2],max=Math.max(1,...a.filter(Number.isFinite).map(Math.abs));
 a.forEach((v,i)=>add(f.style==='curve'?['n','n²'][i]+' = '+v:v,i-(a.length-1)/2,-1,0,f.style==='bars'?(Number.isFinite(v)?v*3/max||.04:.7):.65,f.hot?.includes(i)||f.i===i))
 }
 return {p,lines}
}
function prism(root,scene){
 if(!root?.insertAdjacentHTML)return;
 let host=root.previousElementSibling;
 if(!host?.classList.contains('prism3')){
 root.insertAdjacentHTML('beforebegin','<section class="prism3"><div class="ptools"><strong>3D LAB · PRISM</strong><button data-c="mode">2D view</button><button data-c="left" aria-label="Rotate left">↶</button><button data-c="right" aria-label="Rotate right">↷</button><button data-c="minus" aria-label="Zoom out">−</button><button data-c="plus" aria-label="Zoom in">+</button><button data-c="reset">Reset</button><button data-c="expand">Expand</button></div><div class="space" tabindex="0" aria-label="Rotate with arrow keys or drag. Select an item in the legend."></div><output></output><div class="keys"></div></section>');
 host=root.previousElementSibling;
 const space=host.querySelector('.space'),keys=host.querySelector('.keys'),out=host.querySelector('output');
 let yaw=-.28,pitch=.37,zoom=1,dx=0,dy=0,pick=-1,drag=null,flat=false;
 function draw(){
 let {p,lines}=host.scene;
 let scale=zoom*Math.min(65,515/Math.max(6,...p.map(o=>2*Math.hypot(o.x,o.z)+1)),160/Math.max(2,...p.map(o=>Math.max(Math.abs(o.y),Math.abs(o.y+o.h)))));
 function project(x,y,z){
 let X=x*Math.cos(yaw)+z*Math.sin(yaw),Z=z*Math.cos(yaw)-x*Math.sin(yaw),D=Z*Math.cos(pitch)+y*Math.sin(pitch);
 return [330+dx+scale*X,186+dy+scale*(Z*Math.sin(pitch)-y*Math.cos(pitch)),D]
 }
 let svg='',point=a=>a.slice(0,2).join(','),line=(a,b,c,w=1)=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+w+'"/>',label=(a,s)=>'<text x="'+a[0]+'" y="'+a[1]+'" fill="white" text-anchor="middle" stroke="#100c20" stroke-width="4" paint-order="stroke" font-size="15">'+esc(String(s))+'</text>';
 for(let i=-5;i<=5;i++)svg+=line(project(i,-1,-5),project(i,-1,5),'#ffffff19')+line(project(-5,-1,i),project(5,-1,i),'#ffffff19');
 let centers=p.map(o=>project(o.x,o.y+o.h,o.z));
 for(let [i,j,w,hot,dir,lineColor] of lines){
 let a=centers[i],b=centers[j];if(!a||!b)continue;
 svg+=line(a,b,hot?'#fff':(lineColor||hue(i)),hot?5:2);
 if(dir){let t=Math.atan2(b[1]-a[1],b[0]-a[0]),x=b[0]-23*Math.cos(t),y=b[1]-23*Math.sin(t);for(let u of [-.5,.5])svg+=line([x,y],[x-10*Math.cos(t+u),y-10*Math.sin(t+u)],hue(i),3)}
 if(w!=null&&w!=='')svg+=label([(a[0]+b[0])/2,(a[1]+b[1])/2-6],w)
 }
 let order=p.map((o,i)=>i).sort((a,b)=>centers[a][2]-centers[b][2]);
 for(let i of order){
 let {x,y,z,h,hot,label:name}=p[i],a=centers[i],c=hue(i),on=pick===i||hot;
 svg+='<g data-i="'+i+'"><title>'+esc(name)+'</title>';
 if(h){
 let corners=[[-1,-1],[1,-1],[1,1],[-1,1]],ring=v=>corners.map(([u,w])=>project(x+.34*u,v,z+.34*w)),v=[...ring(y),...ring(y+h)];
 let faces=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],depth=f=>f.reduce((r,j)=>r+v[j][2],0);
 for(let f of faces.sort((a,b)=>depth(a)-depth(b))){
 let pts=f.map(j=>point(v[j])).join(' ');
 svg+='<polygon points="'+pts+'" fill="'+c+'"/><polygon points="'+pts+'" fill="black" fill-opacity="'+(f[0]===4?0:f[1]%2?.16:.37)+'" stroke="'+(on?'white':'#ffffff44')+'" stroke-width="'+(on?2:1)+'"/>'
 }
 }else svg+='<defs><radialGradient id="orb'+i+'" cx=".3" cy=".24" r=".8"><stop stop-color="white"/><stop offset=".35" stop-color="'+c+'"/><stop offset="1" stop-color="#19152a"/></radialGradient></defs><circle cx="'+a[0]+'" cy="'+a[1]+'" r="19" fill="url(#orb'+i+')" stroke="'+(on?'white':c)+'" stroke-width="'+(on?4:1)+'"/>';
 if(on||p.length<=15)svg+=label([a[0],a[1]-(h?15:26)],name.length>13?'#'+(i+1):name);
 svg+='</g>'
 }
 space.innerHTML='<svg viewBox="0 0 660 375">'+svg+'</svg>';
 out.textContent=p[pick]?'#'+(pick+1)+' · '+p[pick].label:p.length?'Drag to orbit · Shift-drag to pan · Select a colour to inspect':'Empty state · advance the experiment';
 keys.innerHTML=p.map((o,i)=>'<button data-i="'+i+'" aria-pressed="'+(pick===i)+'"><i style="background:'+hue(i)+'"></i>'+ (o.hot?'◆ ':'')+esc(o.label)+'</button>').join('')
 }
 host.paint=draw;
 space.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch,dx,dy,e.target.closest('[data-i]')?.dataset.i];space.setPointerCapture?.(e.pointerId)};
 space.onpointermove=e=>{if(!drag)return;let x=e.clientX-drag[0],y=e.clientY-drag[1];if(e.shiftKey){dx=drag[4]+x;dy=drag[5]+y}else{yaw=drag[2]+x*.012;pitch=Math.max(-1.45,Math.min(1.45,drag[3]+y*.012))}draw()};
 space.onpointercancel=()=>drag=null;
 space.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5){pick=Number(drag[6]??-1);draw()}drag=null};
 space.onkeydown=e=>{if(e.key==='Escape'){host.classList.remove('wide3');host.querySelector('[data-c=expand]').textContent='Expand';return}if(e.key.startsWith('Arrow')){e.preventDefault();e.stopPropagation?.();yaw+=(e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0)*.18;pitch=Math.max(-1.45,Math.min(1.45,pitch+(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)*.12));draw()}};
 host.onclick=e=>{let b=e.target.closest('button');if(!b)return;let cmd=b.dataset.c;
 if(cmd==='mode'){host.classList.remove('wide3');host.querySelector('[data-c=expand]').textContent='Expand';flat=!flat;space.hidden=flat;b.textContent=flat?'3D view':'2D view';root.classList.toggle('flatview',flat);out.hidden=keys.hidden=flat}
 if(cmd==='expand'&&flat)host.querySelector('[data-c=mode]').click();if(cmd==='expand'){b.textContent=host.classList.toggle('wide3')?'Collapse':'Expand'}
 if(cmd==='left'||cmd==='right')yaw+=(cmd==='left'?-1:1)*.3;
 if(cmd==='reset'){yaw=-.28;pitch=.37;zoom=1;dx=dy=0;pick=-1}
 if(cmd==='plus'||cmd==='minus')zoom=Math.max(.4,Math.min(4,zoom*(cmd==='plus'?1.2:1/1.2)));
 if(b.dataset.i!=null)pick=+b.dataset.i===pick?-1:+b.dataset.i;
 draw();if(b.dataset.i!=null)keys.children[+b.dataset.i]?.focus({preventScroll:true})
 }
 }
 host.scene=scene;root.classList?.add?.("prism-ready");host.paint()
}
function connectLab(id){
 let root=$('#visual');if(!root?.insertAdjacentHTML)return;
 function update(){
 let query=s=>Array.from(root.querySelectorAll(s)),val=k=>Number($('#s-'+k)?.value),lines=[],data=[],points=false;
 if(id==='regression'){
 let m=val('m'),b=val('b');
 data=[2.3,3.8,4.6,6.2,6.8,8.3].map((y,i)=>['('+ (i+1)+', '+y+')',y,y-m*(i+1)-b]);
 data.forEach((a,i)=>{lines.push([i,i+6]);if(i)lines.push([i+5,i+6])});
 for(let i=1;i<=6;i++)data.push(['ŷ'+i+' = '+(m*i+b).toFixed(2),m*i+b,0]);points=true;
 }else if(id==='descent'){
 let w=val('start');for(let i=0;i<=val('steps');i++){data.push(['w '+w.toFixed(3)+' · loss '+((w-2)**2).toFixed(3),(w-2)**2,w]);if(i)lines.push([i-1,i]);w-=2*val('rate')*(w-2)}points=true
 }else if(id==='confusion')data=['tp','fn','fp','tn'].map(k=>[k.toUpperCase()+' '+val(k),val(k)]);
 else if(id==='bayes')data=query('.ratio div').map((el,i)=>[['Detection','False positives','Precision'][i]+' '+el.parentNode.previousElementSibling.textContent.split('·').pop(),parseFloat(el.style.width)]);
 else if(id==='attention')data=query('svg text').filter(e=>e.textContent.endsWith('%')).map((el,i)=>['K'+(i+1)+' '+el.textContent,parseFloat(el.textContent)]);
 else if(id==='neuron'){data=query('svg text').slice(0,4).map((e,i)=>[['X₁','X₂','Sum','Output'][i]+' '+e.textContent,Number(e.textContent)]);points=true;lines=[[0,2],[1,2],[2,3]]}
 else if(id==='schedule')data=query('svg rect').map((el,i)=>{let n=query('svg text').filter(t=>/^P\d/.test(t.textContent))[i]?.textContent;let v=val(['a','b','c'][Number(n?.[1])-1]);return [n+' · '+v,v]});
 else{
 let els=query('.ositems span');if(!els.length)els=query('.experiment-chips span,tbody tr');if(!els.length)els=query('svg text');
 data=els.map(e=>{let name=e.cells?Array.from(e.cells,c=>c.textContent).join(' · '):e.textContent;
 let n=name.match(/-?\d+(?:\.\d+)?/g);return [name,n?Number(n.at(-1)):1,0,e.matches('.active,.current,.active-row')]});
 if(['gitgraph','seek','tcp','dfa','deadlock','lifecycle'].includes(id)){points=true;lines=id==='gitgraph'?[[0,1],[0,2],[1,3],[2,3]]:data.slice(1).map((_,i)=>[i,i+1,'',false,true]);if(id!=='seek')data.forEach((a,i)=>{a[1]=i%2;a[2]=i%3})}
 }
 let max=Math.max(1,...data.map(a=>Math.abs(a[1])||0)),depth=Math.max(1,...data.map(a=>Math.abs(a[2])||0)),cols=id==='confusion'?2:Math.min(10,data.length);
 let p=data.map(([label,v,z,hot],i)=>{let h=Number.isFinite(v)?v*3/max:1;return {label,x:id==='regression'?(i%6-2.5)*1.3:points?i-(data.length-1)/2:(i%cols-(cols-1)/2)*(cols<=4?1.5:1),y:points?h-1:-1,z:points?(z||0)*2/depth:Math.floor(i/cols)*1.1,h:points?0:h||.04,hot}});
 if(id==='regression'||id==='descent'||id==='neuron')query('svg circle').forEach((e,i)=>e.setAttribute('fill',hue(i)));
 if(id==='attention'||id==='confusion')query('svg rect').forEach((e,i)=>e.setAttribute('fill',hue(id==='attention'?Math.floor(i/2):i)));
 query('.ratio div').forEach((e,i)=>e.style.background=hue(i));
 if(id==='deadlock'){
 p=['P1','R2','P2','R1'].map((label,i)=>({label,x:[-2,2,2,-2][i],y:i<2?1:-1,z:i%2,h:0}));
 lines=[[3,0,'owns',false,true],[1,2,'owns',false,true]];
 if($('#wait1').checked)lines.push([0,1,'waits',true,true]);
 if($('#wait2').checked)lines.push([2,3,'waits',true,true])
 }
 if(id==='lifecycle')lines=[[0,1],[1,2],[2,3],[3,1],[2,4]].map(([i,j])=>[i,j,'',p[j]?.hot,true]);
 if(id==='tcp'){
 let packet=query('svg text').map(t=>t.textContent).filter(t=>/^(SYN|ACK)/.test(t));
 p=[{label:'Client',x:-3,y:1,z:0,h:0},{label:'Server',x:3,y:1,z:0,h:0}];
 lines=[];
 packet.forEach((label,i)=>{let j=p.length,y=-.15-i*.85,reverse=label.startsWith('SYN-ACK');p.push({label,x:reverse?2:-2,y,z:i*.45,h:0},{label:'Received '+label,x:reverse?-2:2,y,z:i*.45,h:0});lines.push([j,j+1,label.split(' · ')[0],i===packet.length-1,true])});
 }
 if(id==='dfa'){
 const odd=root.textContent.includes('State: Odd');
 p=[{label:'EVEN',x:-2,y:.5,z:0,h:0,hot:!odd},{label:'ODD',x:2,y:.5,z:0,h:0,hot:odd}];lines=[[0,1,'1',false,true],[1,0,'1',false,true]];
 }
 if(id==='gates'){
 let a=+$('#ga').value,b=+$('#gb').value,g=$('#gate').value,z=g==='AND'?a&b:g==='OR'?a|b:g==='XOR'?a^b:1-(a&b);
 p=[{label:'A = '+a,x:-3,y:1,z:-.5,h:0,hot:!!a},{label:'B = '+b,x:-3,y:-1,z:.5,h:0,hot:!!b},{label:g,x:0,y:0,z:0,h:0},{label:'Y = '+z,x:3,y:0,z:0,h:0,hot:!!z}];lines=[[0,2,a,!!a,true],[1,2,b,!!b,true],[2,3,z,!!z,true]];
 }
 if(id==='seek')p=data.map(([label,v],i)=>({label:'Cylinder '+label,x:v/199*8-4,y:1.5-i*3/Math.max(1,data.length-1),z:0,h:0,hot:i===data.length-1}));

 if(id==='dispatch'||id==='fragment')p.forEach((o,i)=>{let n=data[i][0].split('·').at(-1).trim();o.h=/^\d/.test(n)&&!n.includes('due')?parseFloat(n):0}); 
 if(id==='dispatch'||id==='fragment'){let top=Math.max(1,...p.map(o=>o.h));p.forEach(o=>o.h=o.h*3/top||.04)}
 if(['pages','cache','joins','lifetime','subnet','translate','race','faults'].includes(id))p.forEach(o=>o.h=.65);
 prism(root,{p,lines})
 }
 function safeUpdate(){try{update()}catch(error){console.error('3D lab update failed',error);root.classList.remove('prism-ready');let host=root.previousElementSibling;if(host?.classList.contains('prism3'))host.remove();}}
 safeUpdate();let observer=new MutationObserver(safeUpdate);observer.observe(root,{subtree:true,childList:true,characterData:true});let end=cleanup;cleanup=()=>{observer.disconnect();end()}
}


// NEXUS • model layer. All traces are generated from the initial inputs.
const NexusModel=(()=>{
 const f=(x,y)=>1.25+.13*(x*x+y*y)+1.25*Math.sin(1.45*x)*Math.cos(1.2*y);
 const grad=(x,y)=>[.26*x+1.8125*Math.cos(1.45*x)*Math.cos(1.2*y),.26*y-1.5*Math.sin(1.45*x)*Math.sin(1.2*y)];
 function descent({x,y,rate}){
  let frames=[];
  for(let i=0;i<=48;i++){
   let [dx,dy]=grad(x,y);
   frames.push({x,y,loss:f(x,y),dx,dy,line:i?1:0});
   x-=rate*dx;y-=rate*dy;
  }return frames
 }
 function sorting(arr,method){
  let a=arr.map((v,id)=>({v,id})),frames=[],writes=0,count=0;
  const record=(i,j,line)=>frames.push({a:a.slice(),i,j,line,writes,count});
  record(-1,-1,0);
  for(let end=a.length-1;end>0;end--){
   let max=0,changed=false;
   for(let j=1;j<=end;j++){
    let i=method==='Bubble'?j-1:max;count++;record(i,j,1);
    if(a[i].v>a[j].v){
     if(method==='Bubble'){[a[i],a[j]]=[a[j],a[i]];writes+=2;changed=true;record(i,j,2)}
    }else max=j
   }
   if(method==='Selection'&&max!==end){[a[max],a[end]]=[a[end],a[max]];writes+=2;record(max,end,2)}
   if(method==='Bubble'&&!changed)break;
  }record(-1,-1,3);return frames
 }
 function schedule(arr,q){
  let left=arr.slice(),ready=arr.map((_,i)=>i),run=[],finished=[],frames=[],wait=0;
  const snap=(pid,line)=>frames.push({pid,line,run:run.slice(),left:left.slice(),ready:ready.slice(),wait});
  snap(-1,0);
  while(ready.length){
   let i=ready.shift(),slice=Math.min(q,left[i]);
   for(let t=0;t<slice;t++){
    run.push(i);left[i]--;wait+=ready.length;
    if(t===slice-1&&left[i])ready.push(i);
    snap(i,left[i]?1:2);
   }
  }return frames
 }
 function pair(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>({a:a[Math.min(i,a.length-1)],b:b[Math.min(i,b.length-1)],line:(a[i]||b[i]).line}))}
 function packet({size,hops,speed,delay}){
  let tx=size*8/(1000*speed),time=0,frames=[{at:0,line:0,time,tx}];
  for(let i=0;i<hops;i++){
   time+=tx;frames.push({at:i+.5,line:1,time,tx});
   time+=delay;frames.push({at:i+1,line:2,time,tx})
  }return frames
 }
 function cache({arr,slots,block}){
  let lines=Array(slots).fill(null),hits=0,frames=[{lines:lines.slice(),hits,line:0}];
  for(let addr of arr){
   let n=Math.floor(addr/block),i=n%slots,tag=Math.floor(n/slots),hit=lines[i]===tag;
   if(hit)hits++;lines[i]=tag;
   frames.push({addr,i,tag,n,hit,hits,lines:lines.slice(),line:hit?1:2})
  }return frames
 }
 function sample({n,seed}){
  let s=seed,counts=Array(21).fill(0),frames=[],sum=0,sq=0;
  for(let k=0;k<=200;k++){
   for(let r=0;k&&r<5;r++){
    let x=0;for(let j=0;j<n;j++){s=(Math.imul(s,1664525)+1013904223)>>>0;x+=s/4294967296}
    x/=n;sum+=x;sq+=x*x;counts[Math.round(x*20)]++
   }
   let total=k*5,avg=total?sum/total:0;
   frames.push({counts:counts.slice(),total,avg,sd:total?Math.sqrt(Math.max(0,sq/total-avg*avg)):0,line:k?1:0})
  }return frames
 }
 function matrix({a,b,c,d,x,y}){
  return Array.from({length:41},(_,i)=>{
   let t=i/40,A=1+t*(a-1),B=t*b,C=t*c,D=1+t*(d-1);
   return {A,B,C,D,X:A*x+B*y,Y:C*x+D*y,det:A*D-B*C,line:i?1:0}
  })
 }
 return {f,grad,descent,sorting,schedule,pair,packet,cache,sample,matrix}
})();
const nxCatalog={
 descent:['Vector','Gradient descent','Follow a point downhill on a loss surface. Adjust the learning rate to see how far each update moves.',[
 ['rate','Learning rate',.18,.01,.85,.01],['x','Initial x',2.6,-3,3,.1],['y','Initial y',-1.9,-3,3,.1]],
 'L = 1.25 + 0.13(x² + y²) + 1.25 sin(1.45x) cos(1.2y)',
 ['Set the initial position','Subtract η ∇L from the position'],
 ['Can a larger learning rate increase the loss?','Yes. A large step can overshoot the valley. Try 0.85 and watch the loss at consecutive steps.','Yes','No']],
 matrix:['Vector','Matrix transformations','Watch the unit square and a vector move as the identity matrix changes into your matrix.',[
 ...['a','b','c','d','x','y'].map((k,i)=>[k,['Row 1 · a','Row 1 · b','Row 2 · c','Row 2 · d','Vector x','Vector y'][i],[1.5,.5,-.5,1,1,2][i],-3,3,.25])],
 'M(t) = (1 − t)I + tA  ·  A = [[a,b],[c,d]]',['Start at I','Apply M(t) to the grid and vector'],
 ['What happens to the square if det A = 0?','The two columns become dependent. The area collapses to zero.','It flattens','It doubles']],
 sample:['Vector','Sampling distributions','Draw independent samples from Uniform(0, 1). Compare the spread of their means with the theoretical standard error.',[
 ['n','Sample size',8,1,80,1],['seed','Random seed',42,1,999,1]],
 'E[X̄] = ½  ·  SD(X̄) = 1 / √(12n)',['Initialise the seeded generator','Bin five more sample means'],
 ['If sample size quadruples, what happens to the theoretical spread?','Standard error scales as 1/√n. Four times the observations give half the spread.','Halves','Doubles']],
 sort:['Chronos','Sorting comparison','Bubble sort swaps adjacent inversions. Selection sort moves a maximum to the end of each pass. Compare their actions on one array.',[
 ['arr','Values · 2 to 16 integers','8 3 6 2 9 4 7 1 5',1,99,16]],
 'Each swap counts as two array writes. One frame represents one recorded action per active method.',['Read array','Compare two keys','Swap two keys','Finish'],
 ['Which method can finish a sorted array after one pass?','Bubble sort stops when a pass has no swaps. Selection still scans the remaining prefixes.','Bubble','Selection']],
 cpu:['Kernel','CPU scheduling','Compare first come, first served with round robin on one CPU. All processes arrive at tick zero. Switching has no cost.',[
 ['arr','CPU bursts · 2 to 8 processes','7 3 5 2',1,20,8],['q','Quantum · ticks',2,1,10,1]],
 'Mean wait = total ready-queue ticks / process count',['Enqueue processes','Execute one tick','Finish process'],
 ['When the quantum covers every burst, what happens?','Each process finishes in its first slice. Both schedules then agree.','Identical order','More preemptions']],
 packet:['Kernel','Packet transmission','Send one packet over identical store-and-forward links. Each router receives the whole packet before forwarding it. No queues or processing delays.',[
 ['size','Packet · bytes',1500,100,9000,100],['hops','Links',4,1,6,1],['speed','Rate · Mb/s',10,1,100,1],['delay','Propagation · ms',4,1,30,1]],
 'Total ms = links × (8 × bytes / (1000 × Mb/s) + propagation ms)',['Packet ready','Last bit leaves sender','Last bit arrives'],
 ['Does doubling the bit rate halve the propagation delay?','Propagation depends on distance and signal speed. Only the transmission time halves.','No','Yes']],
 cache:['Kernel','CPU cache','Trace byte reads through a direct-mapped cache. Repeated blocks hit until another tag takes the same slot.',[
 ['arr','Byte addresses · 2 to 16','0 1 4 8 16 0 9 12 13',0,255,16],['slots','Cache lines',4,2,8,1],['block','Block size · bytes',4,1,8,1]],
 'Block = ⌊address / bytes⌋  ·  slot = block mod lines  ·  tag = ⌊block / lines⌋',['Clear cache','Read matching line','Load block on miss'],
 ['With four 4-byte lines, can bytes 0 and 16 coexist?','Blocks 0 and 4 map to slot zero, so each evicts the other.','No','Yes']]
};
const nxColors=['#61d8ff','#ff9f60','#bc93ff','#78edbb','#ff749f','#ffda70','#819aff','#50caca','#df8aff','#b3e476','#fd8680','#c2bbff','#90ffe4','#e8b87c','#a1d6ff','#f196cc'];
