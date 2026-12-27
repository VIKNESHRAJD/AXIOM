function orbitTrace(m,v,alt){
 let a=[]
 if(m==='Routing'){
 let top=v+4,low=12,via=!alt&&top<=low?1:2,ms=via===1?v:5,total=via===1?top:low
 for(let t=0;t<=total;t++)a.push({via,t,total,ms})
 }else if(m==='CPU'){
 let acc=0,mem=0
 ;['LOAD '+v,'ADD 3',alt?'SUB 2':'MUL 2','STORE M'].forEach((op,pc)=>{
 for(let phase of ['Fetch','Decode','Execute']){
 if(phase==='Execute'){if(pc===0)acc=v;if(pc===1)acc+=3;if(pc===2)acc=alt?acc-2:acc*2;if(pc===3)mem=acc}
 a.push({op,pc,phase,acc,mem})
 }})
 }else if(m==='Paging'){
 let frames=Array(v).fill(null),order=[],faults=0
 for(let p of [1,2,3,1,4,1,2,5,1,2,3,4]){
 let i=frames.indexOf(p),hit=i>=0,old=null
 if(!hit){faults++;i=order.length<v?order.length:order.shift();old=frames[i];frames[i]=p;order.push(i)}
 else if(alt){order.splice(order.indexOf(i),1);order.push(i)}
 a.push({frames:frames.slice(),p,i,hit,old,faults})
 }
 }else{
 let left=[6,3,5,2],queue=[0,1,2,3],done=[],line=[]
 while(queue.length){
 let i=queue.shift(),n=alt?left[i]:Math.min(v,left[i])
 while(n--){line.push(i);if(!--left[i])done[i]=line.length
 a.push({i,line:line.slice(),left:left.slice(),done:done.slice()})}
 if(left[i])queue.push(i)
 }
 }
 return a
}
function orbit39(work,clean){
 const modes=['Routing','CPU','Paging','Scheduling'],q=s=>work.querySelector(s)
 let mode=modes[0],timer,pos,v,alt,trace
 function reset(){v=[4,5,3,2][modes.indexOf(mode)];alt=false}
 function stop(){clearInterval(timer);timer=null;if(q('#mp38'))q('#mp38').textContent='Play'}
 function size(){return trace.length}
 function init(){
 stop();pos=0;trace=orbitTrace(mode,v,alt);
 work.innerHTML='<div class="qx37">'+modes.map(t=>'<button class="'+(mode===t?'active':'')+'" data-model="'+t+'">'+t+'</button>').join('')+'</div><div class="nxgrid"><section class="nxstage"><div class="nxcap"><span id="title38"></span><button id="reset38">Reset lab</button></div><div id="plot38"></div><div class="nxread"></div><div class="nxplayer"><button id="prev38">←</button><button id="mp38">Play</button><button id="next38">→</button><input aria-label="Step" id="time38" type="range" min="0" max="'+(size()-1)+'"><output id="num38"></output></div></section><aside class="nxside"><small>Experiment controls</small><div id="settings38"></div><div class="nxformula"></div><p id="tip38"></p></aside></div><div class="nxnote"><div><small>Execution trace</small><p id="result38"></p></div></div>';
 work.querySelectorAll('[data-model]').forEach(el=>el.onclick=()=>{mode=el.dataset.model;reset();init()});
 q('#reset38').onclick=()=>{reset();init()};
 q('#prev38').onclick=()=>jump(Math.max(0,pos-1));q('#next38').onclick=()=>jump(Math.min(size()-1,pos+1));q('#time38').oninput=e=>jump(+e.target.value);
 q('#mp38').onclick=()=>{if(timer)return stop();if(pos===size()-1){pos=0;draw()}q('#mp38').textContent='Pause';timer=setInterval(()=>{pos++;draw();if(pos===size()-1)stop()},800)};
 draw()
 }
 function jump(i){stop();pos=i;draw()}
 function draw(update=true){
 const k=modes.indexOf(mode),r=trace[pos],colors=['#ff669a','#64dfff','#bea1ff','#ffc470','#63efba']
 const box=(name,val,i,on)=>'<div style="min-width:70px;text-align:center;padding:14px 8px;border-radius:14px;border:1px solid '+colors[i]+(on?'':'55')+';background:'+colors[i]+(on?'33':'09')+'"><small>'+name+'</small><strong style="display:block;color:'+colors[i]+'">'+val+'</strong></div>'
 let graph,metrics,result
 if(!k){
 let {via,t,total,ms}=r,pts=[[65,150],[300,50],[300,250],[535,150]],j=t<ms?0:via,l=t<ms?via:3,f=t<ms?t/ms:(t-ms)/(total-ms),xy=i=>pts[j][i]*(1-f)+pts[l][i]*f
 graph='<svg style="width:100%!important;height:auto!important;max-width:700px;flex:none" viewBox="0 0 600 300" text-anchor="middle" font-size="17">'+[1,2].map(i=>'<path d="M65 150 L300 '+pts[i][1]+' L535 150" fill="none" stroke="'+colors[i]+'" stroke-width="3" opacity="'+(via===i?1:.28)+'" '+(i===1&&alt?'stroke-dasharray="6 8"':'')+'/><g fill="'+colors[i]+'" transform="translate(0 '+(i===1?72:237)+')"><text x="164">'+(i===1?(alt?'Offline':v+' ms'):'5 ms')+'</text><text x="436">'+(i===1?4:7)+' ms</text></g>').join('')+pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="42" fill="#201326" stroke="'+colors[i]+'"/><text x="'+x+'" y="'+(y+6)+'" fill="'+colors[i]+'">'+['Client','A','B','Server'][i]+'</text>').join('')+'<circle cx="'+xy(0)+'" cy="'+(xy(1)+(t===0||t===total||t===ms?23:0))+'" r="12" fill="#ff2778" stroke="white" stroke-width="2" style="filter:drop-shadow(0 0 9px #ff2778)"/></svg>'
 metrics={Router:via===1?'A':'B',Elapsed:t+' ms',Remaining:total-t+' ms',Latency:total+' ms'}
 result=(alt?'A is offline.':'A takes '+v+' + 4 = '+(v+4)+' ms.')+' B takes 5 + 7 = 12 ms. '+(t===total?'Delivered.':t===ms?'At the router.':t===0?'Ready to send.':'Packet in transit.')
 }else if(k===1){
 graph='<div style="width:100%;text-align:center">'+['Fetch','Decode','Execute'].map(p=>'<span style="padding:6px;color:'+(p===r.phase?colors[0]:'#96829a')+'">'+p+'</span>').join(' → ')+'</div>'+trace.filter((_,i)=>i%3===0).map((x,i)=>box('PC '+i,x.op,i,i===r.pc)).join('')+box('ACC',r.acc,4,true)+box('M',r.mem,1,true)
 metrics={Address:r.pc,Stage:r.phase,ACC:r.acc,Memory:r.mem}
 result=r.phase==='Fetch'?'Read instruction '+r.pc+' from program memory.':r.phase==='Decode'?'Identify the operation and operand for '+r.op+'.':r.op+' → '+(r.pc===3?'M receives ACC = '+r.mem:'ACC becomes '+r.acc+'.')
 }else if(k===2){
 graph=trace.map((x,i)=>'<button data-tick="'+i+'" style="padding:7px;color:'+colors[x.p-1]+';border-color:'+(i===pos?'white':'transparent')+'">'+x.p+'</button>').join('')+'<div style="width:100%;text-align:center">Physical frames</div>'+r.frames.map((x,i)=>box('F'+i,x??'—',x?x-1:0,i===r.i)).join('')
 metrics={Page:r.p,Event:r.hit?'Hit':'Fault',Faults:r.faults,Hits:pos+1-r.faults}
 result='Page '+r.p+(r.hit?' already occupies ':r.old?' replaces page '+r.old+' in ':' loads into empty ')+'frame '+r.i+'. '+(alt?'A hit refreshes the page’s recency.':'A hit leaves arrival order unchanged.')
 }else{
 let last=trace[15],avg=last.done.reduce((s,x)=>s+x,0)/4-4
 graph=r.left.map((x,i)=>box('P'+(i+1),x+' left',i,i===r.i)).join('')+'<div style="display:grid;width:100%;grid-template-columns:repeat(8,1fr);gap:5px">'+trace.map((x,i)=>'<button data-tick="'+i+'" style="padding:6px 0;color:'+colors[x.i]+';opacity:'+(i<=pos?1:.42)+';border-color:'+(i===pos?'white':'transparent')+'">'+(i+1)+'<br>P'+(x.i+1)+'</button>').join('')+'</div>'
 metrics={Time:pos+1,Running:'P'+(r.i+1),Finished:r.done.filter(Boolean).length,'Final avg wait':avg}
 result='P'+(r.i+1)+' ran from '+pos+' to '+(pos+1)+'. Final wait per process = completion time − burst length. P1 through P4 wait '+last.done.map((x,i)=>x-[6,3,5,2][i]).join(', ')+' ticks respectively.'
 }
 if(update&&!q('#value39')){
 q('#settings38').innerHTML='<label>'+['Link to A · ms','Initial operand','Frame count','Quantum · ticks'][k]+'<output>'+v+'</output><input type="range" id="value39" min="'+[1,0,2,1][k]+'" max="'+[15,20,5,6][k]+'" value="'+v+'"></label><label><input type="checkbox" id="alt39"> '+['Disconnect A','Subtract instead of multiply','Use LRU instead of FIFO','Use FCFS instead of round robin'][k]+'</label>'
 const change=()=>{stop();v=+q('#value39').value;alt=q('#alt39').checked;q('#value39').previousElementSibling.textContent=v;q('#value39').disabled=k===3&&alt;trace=orbitTrace(mode,v,alt);q('#time38').max=size()-1;pos=0;draw(false)}
 q('#value39').oninput=change;q('#alt39').onchange=change
 }
 q('#title38').textContent=['Packet routing','Instruction cycle','Virtual memory','CPU scheduling'][k]
 q('#plot38').innerHTML=graph
 q('#plot38').onclick=e=>{let t=e.target.closest('[data-tick]');if(t)jump(+t.dataset.tick)}
 q('.nxformula').textContent=['Route cost = sum of link delays','ACC ← (input + 3) '+(alt?'−':'×')+' 2',alt?'Evict least recently used':'Evict earliest arrival',alt?'Run each job to completion':'Rotate after at most '+v+' ticks'][k]
 q('#tip38').textContent=['Raise the first delay above 8 ms. The fastest path changes. Ties favor A. This model ignores queues.','One instruction takes three stages. Watch the accumulator change only at execution.','Select a reference above the frames. Compare the fault counts at the end of each policy.','All jobs arrive at zero with bursts 6, 3, 5 and 2. Select any tick to inspect it. Switching costs zero.'][k]
 q('#result38').textContent=result;q('#time38').value=pos;q('#num38').textContent=(pos+1)+' / '+size()
 q('.nxread').innerHTML=Object.entries(metrics).map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('')
 }
 reset();init();clean.push(stop)
}

