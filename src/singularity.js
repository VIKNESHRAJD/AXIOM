function trace40(src){
 const code=src.trim().split(/\n/).map(l=>l.trim()),vars={},steps=[]
 let pc=0
 while(pc<code.length){
 if(steps.length>=500)throw Error("500 steps reached. Check the loop condition.")
 let a=code[pc].split(/\s+/),next=pc+1
 const fail=()=>{throw Error("Check line "+(pc+1)+" · "+code[pc])}
 const val=x=>/^-?\d+$/.test(x)?Number(x):Object.hasOwn(vars,x)?vars[x]:fail()
 if(a[0]==='if'&&a.length===6&&a[4]==='goto'&&['<','>','==','!='].includes(a[2])){
 let x=val(a[1]),y=val(a[3]),n=Number(a[5])
 if(!Number.isInteger(n)||n<1||n>code.length)fail()
 if({'<':x<y,'>':x>y,'==':x===y,'!=':x!==y}[a[2]])next=n-1
 }else{
 if(!/^[a-z]\w*$/.test(a[0])||a[1]!=='='||![3,5].includes(a.length))fail()
 let x=val(a[2])
 if(a.length===5){let y=val(a[4]);x=({'+':x+y,'-':x-y,'*':x*y})[a[3]]}
 if(!Number.isSafeInteger(x))fail()
 vars[a[0]]=x
 }
 steps.push({pc,vars:{...vars},next});pc=next
 }
 return steps
}
function race40(input,kind){
 let a=input.slice(),s=[],swaps=0
 function compare(i,j){let swap=a[i]>a[j];if(swap){[a[i],a[j]]=[a[j],a[i]];swaps++}s.push({a:a.slice(),i,j,swaps});return swap}
 if(kind)for(let i=1;i<a.length;i++){for(let j=i;j>0&&compare(j-1,j);j--){}}
 else for(let end=a.length-1;end>0;end--){let changed=false;for(let j=0;j<end;j++)if(compare(j,j+1))changed=true;if(!changed)break}
 return s
}
function singular40(work,clean){
 const q=s=>work.querySelector(s),tabs=['Universe','Debugger','Neural builder','Sort race','Dashboard','Interviews','Pulse'],tracks=Object.keys(names),palette=['#ff70aa','#52e5e2','#bfa0ff']
 let store={},off=[],timer
 let locked=false
 try{
 let saved=JSON.parse(localStorage.getItem('axiom40'))
 if(saved!==null){
 if(!recordOpen(saved))throw Error()
 for(let item of Object.values(saved.pulse421||{}))if(!recordOpen(item)||!['miss','runs','seen'].every(k=>Array.isArray(item[k])))throw Error()
 store=saved
 }
 }catch{locked=true;storageAlertOpen()}
 function save40(){if(locked)return;try{localStorage.setItem('axiom40',JSON.stringify(store))}catch{storageAlertOpen()}}
 let goal=tracks.includes(store.goal)?store.goal:'core'
 const topics=()=>curriculum[goal],next=t=>curriculum[t].find(m=>m.groups.some((g,j)=>g.some((_,i)=>!state.done[topicKey(m,j,i)])))||curriculum[t][0]
 const stop=()=>{clearInterval(timer);off.splice(0).forEach(f=>f())}
 clean.push(stop)
 work.classList.add('sg')
 work.innerHTML='<div class="sgtabs">'+tabs.map((t,i)=>'<button data-tab40="'+i+'">'+t+'</button>').join('')+'</div><div id="scene40"></div>'
 const scene=q('#scene40')
 function pair(left,right){scene.innerHTML='<div class="nxgrid"><section class="nxstage">'+left+'</section><aside class="nxside">'+right+'</aside></div>'}
 function choose(){return '<label>Learning path<select id="goal40">'+tracks.map(t=>'<option value="'+t+'" '+(t===goal?'selected':'')+'>'+names[t]+'</option>').join('')+'</select></label>'}
 function wire(fn){q('#goal40').onchange=e=>{goal=store.goal=e.target.value;save40();fn()}}
 function open(i){
 stop();work.querySelectorAll('[data-tab40]').forEach((el,j)=>el.classList.toggle('active',i===j))
 scene.innerHTML=''
 ;[universe,debug,network,race,dashboard,interview,pulse][i]()
 }
 work.querySelectorAll('[data-tab40]').forEach((el,i)=>el.onclick=()=>open(i))
 function universe(){
 pair('<canvas id="cosmos" tabindex="0" aria-label="Curriculum orbits. Drag or press arrow keys to rotate."></canvas><div class="nxcap">Drag to rotate · Select a module<button id="spin40">Pause</button></div>',choose()+'<label>Module<select id="module40">'+topics().map((m,i)=>'<option value="'+i+'">'+m.name+'</option>').join('')+'</select></label><div id="detail40"></div><button id="dash40">My dashboard ↗</button>')
 wire(()=>open(0));q('#dash40').onclick=()=>open(4)
 let cv=q('#cosmos'),ctx=cv.getContext('2d'),angle=.2,tilt=.45,drag,spots=[],raf,spin=!matchMedia('(prefers-reduced-motion: reduce)').matches
 function detail(m){
 q('#module40').value=topics().indexOf(m)
 q('#detail40').innerHTML='<small>'+m.groups.flat().length+' topics</small><h2>'+m.name+'</h2><p>'+m.groups.flat().slice(0,4).join(' · ')+'</p><button class="hot" data-go="'+goal+'/'+m.id+'">Open module →</button>'
 }
 detail(next(goal));q('#module40').onchange=e=>detail(topics()[+e.target.value])
 function pause(v){spin=v;q('#spin40').textContent=spin?'Pause':'Rotate'}
 pause(spin);q('#spin40').onclick=()=>pause(!spin)
 function draw(){
 let w=cv.clientWidth,h=cv.clientHeight,R=Math.min(w*.38,h*.43),c=ctx
 if(cv.width!==2*w||cv.height!==2*h){cv.width=w*2;cv.height=h*2}
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,w,h);c.translate(w/2,h/2)
 if(spin&&!drag)angle+=.002
 for(let i=1;i<220;i++){c.fillStyle='rgba(255,220,245,'+(.15+i%5*.1)+')';c.fillRect(Math.sin(i*97)*w/2,Math.cos(i*i)*h/2,i%3*.65+1,1.4)}
 spots=[]
 tracks.forEach((t,j)=>{
 function point(a){let x=R*(.66+j*.16)*Math.cos(a),z=R*(.66+j*.16)*Math.sin(a),y=z*Math.sin(tilt+j*.18),d=1/(1+z*Math.cos(tilt+j*.18)/(4*R||1)),b=(j-1)*.73
 return {x:(x*Math.cos(b)-y*Math.sin(b))*d,y:(x*Math.sin(b)+y*Math.cos(b))*d,d}}
 c.beginPath();for(let i=0;i<=120;i++){let p=point(i*Math.PI/60);c.lineTo(p.x,p.y)}c.strokeStyle=palette[j]+'80';c.stroke()
 curriculum[t].forEach((m,i)=>spots.push({...point(angle+j+i*2*Math.PI/curriculum[t].length),t,m,i,j}))
 })
 let g=c.createRadialGradient(0,0,0,0,0,R*.52||1);['#fff','#ff94cc','#ff15699a','#ff006600'].forEach((v,i)=>g.addColorStop([0,.11,.32,1][i],v));c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R)
 spots.sort((a,b)=>a.d-b.d)
 let label;for(let {x,y,d,t,m,i,j} of spots){
 let active=t===goal&&i===+q('#module40').value
 c.beginPath();c.arc(x,y,(active?9:5)*d,0,7);c.fillStyle=palette[j];c.shadowBlur=13;c.shadowColor=palette[j];c.fill();c.shadowBlur=0
 if(active){c.strokeStyle='white';c.stroke();label=m.name}
 }
 if(label){c.font='bold 14px sans-serif';c.textAlign='center';c.fillStyle='#ffffff';c.fillText(label,0,h/2-15,w*.88)}
 c.textAlign='left';c.font='12px sans-serif';tracks.forEach((t,i)=>{c.fillStyle=palette[i];c.fillText('●  '+names[t],16-w/2,24+i*18-h/2)})
 raf=requestAnimationFrame(draw)
 }
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,tilt]}
 cv.onpointermove=e=>{if(drag){angle=drag[2]+(e.clientX-drag[0])*.01;tilt=drag[3]+(e.clientY-drag[1])*.01}}
 cv.onpointercancel=()=>drag=null
 cv.onpointerup=e=>{if(!drag)return;let tap=Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<7;drag=null;if(!tap)return
 let hit=spots.slice().reverse().find(p=>Math.hypot(p.x+cv.clientWidth/2-e.offsetX,p.y+cv.clientHeight/2-e.offsetY)<14)
 if(hit){goal=store.goal=hit.t;save40();q('#goal40').value=goal;q('#module40').innerHTML=topics().map((m,i)=>'<option value="'+i+'">'+m.name+'</option>').join('');detail(hit.m);pause(false)}}
 cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();angle+=e.key==='ArrowLeft'?-.15:.15}}
 draw();off.push(()=>cancelAnimationFrame(raf))
 }
 function player(n,paint){
 clearInterval(timer)
 let p=0,bar=q('#play40')
 bar.innerHTML='<button>Back</button><button class="hot">Play</button><button>Step</button><input aria-label="Step" type="range" min="0" max="'+(n-1)+'"><output></output>'
 let [back,play,step,slider,out]=bar.children
 function pause(){clearInterval(timer);play.textContent='Play'}
 function show(i){p=Math.min(n-1,Math.max(0,i));slider.value=p;out.textContent=(p+1)+' / '+n;paint(p);if(p===n-1)pause()}
 back.onclick=()=>{pause();show(p-1)};step.onclick=()=>{pause();show(p+1)}
 slider.oninput=()=>{pause();show(+slider.value)}
 play.onclick=()=>{if(play.textContent==='Pause')return pause();if(p===n-1)show(0);play.textContent='Pause';timer=setInterval(()=>show(p+1),420)}
 show(0)
 }
 function debug(){
 pair('<div class="pad40"><small>Program · integer pseudocode</small><textarea aria-label="Pseudocode" spellcheck="false" id="code40"></textarea><button class="hot" id="trace40">Trace program</button><p id="err40" role="alert"></p><div id="play40"></div></div>','<small>After execution</small><h2 id="line40"></h2><div id="vars40"></div><p>Separate tokens with spaces. Use +, − (type -), * or a conditional jump with &lt;, &gt;, == or !=. Line numbers start at 1.</p><button data-go="nexus/forge">Open code editor ↗</button>')
 let editor=q('#code40');editor.value=store.code||'n = 5\ni = 0\nproduct = 1\ni = i + 1\nproduct = product * i\nif i < n goto 4'
 editor.oninput=()=>{clearInterval(timer);for(let id of ['play40','vars40','line40','err40'])q('#'+id).textContent=''}
 function run(){editor.oninput();try{
 let steps=trace40(editor.value);store.code=editor.value;save40()
 player(steps.length,i=>{let r=steps[i];q('#line40').textContent='Line '+(r.pc+1)+' · '+editor.value.trim().split('\n')[r.pc]
 q('#vars40').innerHTML=Object.entries(r.vars).map(([k,v])=>'<p class="stat40">'+k+'<b style="color:'+(steps[i-1]?.vars[k]!==v?'#ff85b0':'white')+'">'+v+'</b></p>').join('')+(i===steps.length-1?'Finished':'Next line '+(r.next+1))})
 }catch(e){q('#err40').textContent=e.message}}
 q('#trace40').onclick=run;run()
 }
 function network(){
 scene.innerHTML='<div class="sgtabs"><small>Reset topology</small></div><div id="net40"></div>'
 const net=q('#net40');neuron36(net,off)
 for(let shape of [[3],[6,3],[8,5,2]]){
 let b=document.createElement('button');b.textContent=[2,...shape,1].join(' → ');q('#scene40 .sgtabs').append(b)
 b.onclick=()=>{let d=q('#depth36');d.value=shape.length;d.dispatchEvent(new Event('input'));shape.forEach((n,i)=>{let el=net.querySelectorAll('[data-unit]')[i];el.value=n;el.dispatchEvent(new Event('input'))})}
 }
 }
 function race(){
 pair('<div class="pad40"><div id="bars40"></div><div id="play40"></div></div>','<small>Shared input</small><label>3–16 integers · 1 to 99<input id="arr40" type="text" value="8,3,7,1,6,2,9,4"></label><button id="start40" class="hot">Load race</button> <button id="shuffle40">Shuffle</button><p id="win40"></p><p>One comparison per tick. Outlined bars show the pair just compared. Both algorithms stop early on sorted input.</p>')
 function run(){
 let a=q('#arr40').value.split(',').map(Number)
 if(a.length<3||a.length>16||a.some(x=>!Number.isInteger(x)||x<1||x>99)){clearInterval(timer);q('#bars40').textContent='Check your input.';q('#play40').innerHTML='';q('#win40').textContent='';return}
 let traces=[race40(a,0),race40(a,1)],n=Math.max(...traces.map(t=>t.length))
 player(n,p=>{
 q('#bars40').innerHTML=traces.map((t,k)=>{let r=t[Math.min(p,t.length-1)]
 return '<p class="stat40">'+['Bubble','Insertion'][k]+'<b>'+Math.min(p+1,t.length)+' comparisons · '+r.swaps+' swaps</b></p><div class="bars40">'+r.a.map((x,i)=>'<span style="height:'+(20+75*x/Math.max(...a))+'%;background:hsl('+((x*47)%360)+' 75% 68%);outline:'+([r.i,r.j].includes(i)?'2px solid white':'none')+'">'+x+'</span>').join('')+'</div>'}).join('')
 let diff=traces[0].length-traces[1].length;q('#win40').textContent=p<n-1?'Race in progress':diff===0?'Equal comparisons':(diff>0?'Insertion':'Bubble')+' wins by '+Math.abs(diff)+' comparisons.'
 })}
 q('#start40').onclick=run;q('#shuffle40').onclick=()=>{q('#arr40').value=Array.from({length:10},()=>1+Math.floor(Math.random()*20)).join(',');run()};run()
 }
 function dashboard(){
 pair('<div class="pad40"><small>Curriculum progress</small>'+tracks.map((t,i)=>'<h2>'+names[t]+'</h2><progress style="accent-color:'+palette[i]+';width:100%" value="'+stats(t)[0]+'" max="'+stats(t)[1]+'"></progress><p>'+stats(t).join(' / ')+' topics · '+pct(t)+'%</p>').join('')+'</div>',choose()+'<small>Continue learning</small><h2>'+next(goal).name+'</h2><button class="hot" data-go="'+goal+'/'+next(goal).id+'">Open course →</button><p>Latest mock · '+esc(String(store[goal]||'No attempt yet'))+'</p><button class="hot" id="pulse41">Pulse · '+history41().miss.length+' to review</button><button id="mock40">Practice interview</button><button data-go="nexus/cortex">Daily review</button>')
 wire(dashboard);q('#pulse41').onclick=()=>open(6);q('#mock40').onclick=()=>open(5)
 }
 const bank41={
 core:[
 ['DSA','Which traversal guarantees the fewest edges in an unweighted graph?','Breadth-first search','Depth-first search','Inorder traversal','BFS visits vertices by increasing distance from the source.'],
 ['Operating systems','With three empty frames and FIFO, how many faults occur for 1, 2, 3, 1, 4, 1?','5','4','6','The first three accesses fault. The hit on 1 does not refresh it. Page 4 evicts 1, so the last 1 faults again.'],
 ['C++','Which parameter allows a function to modify the original integer directly with x = 3?','int& x','int x','const int& x','A mutable reference aliases the caller’s object. A value is a copy and a const reference forbids assignment.'],
 ['Networks','Two routes take 3 + 8 ms and 5 + 4 ms. Which delivers first with no queues?','Second by 2 ms','First by 2 ms','Both together','The total delays are 11 and 9 ms. Hop count alone cannot distinguish them.'],
 ['Databases','Which clause filters groups by COUNT(*) after aggregation?','HAVING','WHERE','ORDER BY','WHERE filters input rows. HAVING applies a condition to aggregated groups.'],
 ['Complexity','A loop repeatedly halves a positive integer until zero. How does the iteration count grow?','Logarithmically','Linearly','Quadratically','Each division removes one binary digit. Doubling the input adds one iteration.']],
 data:[
 ['Metrics','A classifier produces 18 true positives, 6 false positives and 2 false negatives. What is precision?','75%','90%','69%','Precision is 18 / (18 + 6). Recall would be 18 / (18 + 2).'],
 ['Statistics','Which location measure resists a single extreme outlier best?','Median','Mean','Midrange','The median depends on rank, so moving the largest value farther away leaves the middle unchanged.'],
 ['Validation','How should you estimate performance on future sales?','Train on earlier dates and validate later','Randomly split all rows','Validate on the training rows','A chronological holdout mimics forecasting and keeps future observations out of the training window.'],
 ['SQL','A column contains 3, NULL, 3, 7. What does COUNT(column) return?','3','2','4','COUNT(column) skips NULL and counts repeated non-null values. COUNT(*) counts all four rows.'],
 ['Probability','Two independent events each have probability 0.4. What is the probability of both?','0.16','0.8','0.4','Independence allows multiplication. 0.4 × 0.4 = 0.16.'],
 ['Preprocessing','Where should a standard scaler learn its mean for each validation fold?','Training portion only','All folds together','Validation portion only','Fit inside each training fold and reuse its statistics on the held-out rows to avoid leakage.']],
 ai:[
 ['CNN','A 6 × 6 input uses a 3 × 3 filter, stride 1 and no padding. What is the output grid?','4 × 4','3 × 3','6 × 6','Each dimension has 6 − 3 + 1 valid starting positions.'],
 ['Attention','For a causal decoder, which keys can query 3 attend to using one-based positions?','1 through 3','Only 3','All positions','The causal mask excludes future keys while retaining the current token and its history.'],
 ['Optimization','A weight is 2, the gradient is 3 and the learning rate is 0.1. What does one plain SGD step produce?','1.7','2.3','0.3','Subtract learning rate times gradient. 2 − 0.1 × 3 = 1.7.'],
 ['Networks','How many parameters connect 4 inputs to 3 dense units with one bias each?','15','12','7','There are 12 weights and 3 biases.'],
 ['RAG','A relevant passage exists but never appears in the top five retrieved results. Which metric directly measures this failure across queries?','Recall at 5','Generation speed','GPU utilization','Recall at 5 measures the fraction of relevant passages present among the first five results.'],
 ['Training','Training loss falls while validation loss rises steadily. What is the most likely issue?','Overfitting','Underfitting both sets','Perfect generalization','The widening gap suggests learning training-specific patterns. Try early stopping or regularization.']]
 }
 function history41(){return (store.pulse421||{})[goal]||{miss:[],runs:[],seen:[]}}
 function pulse(){
 let h=history41(),bank=bank41[goal],queue=[],index=0,total=0,review=false
 function menu(){
 pair('<div class="pad40"><small>PULSE / 01 &nbsp; • &nbsp; '+names[goal]+'</small><h2>Placement practice</h2><p>Choose an answer, check the reasoning, then retry the questions you missed.</p><div class="tiles41">'+bank.map(([title],i)=>'<div class="'+(h.miss.includes(i)?'bad41':h.seen.includes(i)?'good41':'')+'">'+title+'<br><small>'+(h.miss.includes(i)?'Review':h.seen.includes(i)?'Correct':'New')+'</small></div>').join('')+'</div><button class="hot" id="start41">Start 6 questions →</button> <button id="review41" '+(h.miss.length?'':'disabled')+'>Retry missed · '+h.miss.length+'</button></div>',choose()+'<small>Latest rounds</small><div id="scores41"></div><button id="dashboard41">Dashboard →</button>')
 q('#scores41').textContent=h.runs.length?h.runs.join('  ·  '):'No rounds yet'
 wire(pulse);q('#start41').onclick=()=>begin(false);q('#review41').onclick=()=>begin(true);q('#dashboard41').onclick=()=>open(4)
 }
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function begin(r){review=r;queue=shuffle(r?h.miss.slice():bank.map((_,i)=>i));index=total=0;ask()}
 function persist(){store.pulse421=store.pulse421||{};store.pulse421[goal]=h;save40()}
 function ask(){
 let id=queue[index],row=bank[id]
 pair('<div class="pad40"><small>'+row[0]+' · '+(index+1)+' / '+queue.length+'</small><h2>'+row[1]+'</h2>'+shuffle([2,3,4]).map((n,j)=>'<button class="opt41" data-choice="'+n+'">'+String.fromCharCode(65+j)+' &nbsp; '+row[n]+'</button>').join('')+'<div id="why41" aria-live="polite"></div></div>','<small>'+names[goal]+'</small><h2 id="score41">'+total+' correct</h2><progress style="width:100%;accent-color:#ff377d" max="'+queue.length+'" value="'+index+'"></progress><p>Missed questions stay in your review queue until you answer them correctly.</p><button id="quit41">Back to practice</button>')
 let heading=scene.querySelector('h2');heading.tabIndex=-1;heading.focus();q('#quit41').onclick=menu
 scene.querySelectorAll('.opt41').forEach(b=>b.onclick=()=>{
 let ok=b.dataset.choice==='2';total+=Number(ok)
 if(!h.seen.includes(id))h.seen.push(id)
 h.miss=h.miss.filter(x=>x!==id);if(!ok)h.miss.push(id)
 index++;let end=index===queue.length
 if(end)h.runs=[(review?'Retry ':'Round ')+total+'/'+index,...h.runs].slice(0,5)
 persist()
 scene.querySelectorAll('.opt41').forEach(el=>{el.disabled=true;if(el.dataset.choice==='2')el.classList.add('good41');else if(el===b)el.classList.add('bad41')})
 q('#score41').textContent=total+' correct';q('progress').value=index
 q('#why41').innerHTML='<p><b>'+(ok?'Correct.':'Answer · '+row[2]+'.')+'</b> '+row[5]+'</p>'+(end?'<h2>'+total+' / '+index+' · '+h.miss.length+' to review</h2>':'')+'<button class="hot" id="next41">'+(end?'View practice summary':'Next question →')+'</button>'
 q('#next41').onclick=end?menu:ask;q('#next41').focus()
 })
 }
 menu()
 }

 function interview(){
 let bank={
 core:[['How do you find the first repeated integer?','Scan left to right with a set. Return on the first hit. Expected O(n) time and O(n) space. Define a no-match result.'],['Why can round robin improve responsiveness?','Each ready task gets a bounded slice. Short slices increase context-switch costs.'],['When does TCP retransmit?','Loss can be inferred from a timeout or duplicate acknowledgments. Sequence numbers let the receiver reorder data.']],
 data:[['How would you prevent leakage in a churn model?','Define a prediction cutoff, exclude later events and fit preprocessing only on training rows.'],['Why can 99% accuracy be misleading?','A majority-only predictor can miss every positive at 1% prevalence. Inspect recall, precision and error costs.'],['How would you test a checkout redesign?','Randomize users, predefine conversion and guardrails, size the test and report uncertainty in the effect.']],
 ai:[['Why mask attention during language model training?','Future tokens reveal the answer. Mask their logits before softmax so only current and earlier tokens contribute.'],['How would you diagnose a weak RAG answer?','Check whether relevant evidence was retrieved, then evaluate faithfulness given that evidence. Test retrieval and generation separately.'],['How would you deploy a faster model safely?','Benchmark quality and tail latency, shadow traffic, canary a small fraction and define rollback thresholds.']]
 }[goal],i=0,score=0,miss=[],start=Date.now()
 function ask(){
 pair('<div class="pad40"><small>Mock interview · '+(i+1)+' / 3</small><h2>'+bank[i][0]+'</h2><textarea aria-label="Your answer" placeholder="Explain your approach and trade-offs…"></textarea><button id="reveal40" class="hot">Review answer</button><div id="answer40"></div></div>',choose()+'<p>Self-assessment · Compare your explanation with the key points. Switching paths restarts this round.</p><button data-go="nexus/arena">Coding interviews ↗</button>')
 wire(interview)
 q('#reveal40').onclick=()=>{q('#reveal40').disabled=true;q('#answer40').innerHTML='<p>'+bank[i][1]+'</p><button id="miss40">Needs practice</button> <button id="pass40">Covered it</button>'
 function mark(pass){if(pass)score++;else miss.push(bank[i][0]);if(++i<3)return ask()
 store[goal]=score+'/3 · '+Math.round((Date.now()-start)/1000)+' seconds';save40()
 scene.innerHTML='<div class="nxstage pad40"><small>Self-rated result</small><h2>'+store[goal]+'</h2>'+miss.map(m=>'<p>Review · '+m+'</p>').join('')+'<button id="again40">Retry</button> <button id="report40">Dashboard →</button></div>'
 q('#again40').onclick=interview;q('#report40').onclick=()=>open(4)}
 q('#miss40').onclick=()=>mark(false);q('#pass40').onclick=()=>mark(true)}
 }
 ask()
 }
 open(6)
}

