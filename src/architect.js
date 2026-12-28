// A deterministic fluid model: rates per second, not distributed-system benchmarks.
const architectScenarios450={
 commerce:{title:'E-commerce API',description:'Product reads, cart mutations and checkout traffic.',rate:900,read:80,hit:75,api:3,db:2,cache:1},
 analytics:{title:'Analytics dashboard',description:'Read-heavy analytical requests with reusable results.',rate:1500,read:95,hit:85,api:4,db:2,cache:2},
 inference:{title:'AI inference service',description:'Prediction requests with a lower cache hit rate and metadata writes.',rate:600,read:65,hit:20,api:2,db:2,cache:1}
}
const architectLimits450={rate:[0,3000],read:[0,100],hit:[0,100],api:[1,8],db:[1,6],cache:[0,4],failed:[0,1]}
function architectClean450(raw){
 const obj=recordOpen(raw)?raw:{},scenario=Object.hasOwn(architectScenarios450,obj.scenario)?obj.scenario:'commerce',base=architectScenarios450[scenario],res={scenario}
 for(const [k,[lo,hi]] of Object.entries(architectLimits450)){const v=obj[k];res[k]=Number.isInteger(v)?Math.min(hi,Math.max(lo,v)):(base[k]??0)}
 return res
}
function architectModel450(raw){
 const s=architectClean450(raw),lambda=s.rate,apiCap=Math.max(0,s.api-s.failed)*400,dbCap=s.db*250,cacheCap=s.cache*1000
 const readFraction=s.read/100,hit=s.cache? s.hit/100:0, dbFraction=1-readFraction*hit
 // Each accepted read hits the cache if enabled; misses and all writes go to DB.
 const bounds=[{id:'api',cap:apiCap},{id:'cache',cap:s.cache&&readFraction?cacheCap/readFraction:Infinity},{id:'db',cap:dbFraction?dbCap/dbFraction:Infinity}]
 const bottleneck=bounds.reduce((a,b)=>b.cap<a.cap?b:a),served=Math.min(lambda,bottleneck.cap),backlog=Math.max(0,lambda-served)
 const reads=served*readFraction, hits=reads*hit,dbLoad=served-hits
 return {served,backlog,apiCap,dbCap,cacheCap,reads,hits,dbLoad,cacheLoad:s.cache?reads:0,bottleneck:bottleneck.id,limit:bottleneck.cap,util:[apiCap?served/apiCap:0,cacheCap?reads/cacheCap:0,dbCap?dbLoad/dbCap:0]}
}
function architectStep450(queue,raw){const r=architectModel450(raw);return Math.max(0,queue+architectClean450(raw).rate-r.limit)}
function architect450(){
 let model=architectClean450(state.architect450),elapsed=0,history=[],timer=null,selected='api'
 app.innerHTML='<div class="wrap scholar440 learning450" id="architect450"></div>';const root=$('#architect450')
 function persist(){state.architect450=model;save()}
 function pause(){if(timer!==null){clearInterval(timer);timer=null}}
 cleanup=pause
 const fmt=x=>Math.round(x).toLocaleString()
 const descriptions={client:'Offered request rate. Unserved requests accumulate in an unbounded illustrative queue.',api:'Stateless API instances, 400 requests/s each. Failure removes one instance.',cache:'Optional cache, 1,000 read lookups/s per instance. Successful hits bypass the database.',db:'Idealized shared database capacity, 250 operations/s per instance. Assumes perfect partitioning; no replication cost.'}
 function draw(){
 const r=architectModel450(model),s=architectScenarios450[model.scenario]
 const node=(id,label,value,detail)=>`<button class="archNode450 arch-${id}" data-arch-node="${id}" aria-pressed="${selected===id}"><small>${label}</small><strong>${value}</strong><span>${detail}</span></button>`
 root.innerHTML=`<section class="scholarHero learnHero450"><div><small class="scholarEyebrow">ARCHITECT / SYSTEM DESIGN</small><h1>Design for<br>the real load<span>.</span></h1><p>Explore capacity, cache behavior, failure and bottlenecks through a deterministic request-flow simulation.</p><button data-go="mentor">Adaptive review ↗</button></div><div class="learnScore450"><strong>${fmt(r.served)}<small> /s</small></strong><small>Sustainable served requests</small><strong>${fmt(r.backlog)}<small> /s</small></strong><small>Unserved arrival rate</small></div></section>
 <div class="learnGrid450 archGrid450"><section class="scholarPanel"><div class="scholarHeading"><div><small>LIVE TOPOLOGY</small><h2>${s.title}</h2></div><span class="archState450">${timer!==null?'Running':'Paused'}</span></div><p>${s.description}</p><div class="archTopology450">${node('client','CLIENTS',fmt(model.rate)+'/s','Offered load')}<span class="archArrow450" aria-hidden="true">→</span>${node('api','API SERVICE',model.api-model.failed+' online',fmt(r.served)+'/s')}<span class="archArrow450" aria-hidden="true">→</span><div class="archBranches450">${node('cache','CACHE',model.cache?fmt(r.hits)+'/s':'Bypassed','Hits')}${node('db','DATABASE',fmt(r.dbLoad)+'/s','Misses + writes')}</div></div><p class="archInspect450" role="status">${esc(descriptions[selected])}</p>
 <h3>Capacity utilization</h3><div class="archBars450">${['API','Cache','Database'].map((n,i)=>`<div><label>${n} <b>${[r.apiCap,r.cacheCap,r.dbCap][i]?Math.round(r.util[i]*100)+'%':'Offline'}</b></label><div class="archBar450" style="--bar:${['#ff4b92','#48e5d0','#a18bff'][i]}"><i style="width:${Math.min(100,r.util[i]*100)}%"></i></div></div>`).join('')}</div>
 <div class="archTimeline450"><div class="scholarHeading"><div><small>SIMULATION CLOCK</small><h3 id="archElapsed">${elapsed}s elapsed</h3></div><strong id="archQueued">${fmt(history.at(-1)||0)} queued</strong></div><div class="archChart450" role="img" aria-label="Queued requests by simulated second">${history.length?history.slice(-24).map((v,i)=>`<i title="${fmt(v)} queued" style="height:${Math.max(2,100*v/Math.max(1,...history))}%;background:#eb76bf"></i>`).join(''):'<small>Run or step to observe queue growth or drainage.</small>'}</div><small>Pink bars: queued requests over time. ${r.backlog?'Capacity-limited at '+r.bottleneck.toUpperCase():'Current load fits within modeled capacity.'}</small></div><div class="scholarActions"><button class="primary" id="archRun">${timer!==null?'Pause':'Run'}</button><button id="archStep">Step 1s</button><button id="archReset">Reset clock</button></div>
 </section><section class="scholarPanel"><small class="scholarEyebrow">DESIGN CONTROLS</small><h2>Configure topology</h2><label for="archScenario">Scenario</label><select id="archScenario">${Object.entries(architectScenarios450).map(([id,v])=>`<option value="${id}" ${id===model.scenario?'selected':''}>${v.title}</option>`).join('')}</select><div class="archSliders450">${[['rate','Requests/s',50],['read','Read traffic %',5],['hit','Cache hit %',5],['api','API instances',1],['cache','Cache instances',1],['db','Database partitions',1]].map(([k,label,step])=>`<label for="arch-${k}"><span>${label}<b>${model[k]}</b></span><input id="arch-${k}" data-arch-control="${k}" type="range" min="${architectLimits450[k][0]}" max="${architectLimits450[k][1]}" step="${step}" value="${model[k]}"></label>`).join('')}</div><label class="scholarTask"><input id="archFailure" type="checkbox" ${model.failed?'checked':''}> Simulate one API instance failing</label><p class="muted">Model assumes fixed capacity, perfect load balancing and no network latency or retries. Not a production benchmark.</p></section></div>`
 $('#archScenario').onchange=e=>{pause();model=architectClean450({scenario:e.target.value});elapsed=0;history=[];persist();draw();$('#archScenario').focus()}
 $$('[data-arch-control]',root).forEach(b=>b.onchange=()=>{model[b.dataset.archControl]=Number(b.value);persist();draw();$('#'+b.id).focus()})
 $('#archFailure').onchange=e=>{model.failed=Number(e.target.checked);persist();draw();$('#archFailure').focus()}
 $$('[data-arch-node]',root).forEach(b=>b.onclick=()=>{selected=b.dataset.archNode;draw();root.querySelector('[data-arch-node="'+selected+'"]').focus()})
 function tick(){const queue=history.at(-1)||0;history.push(architectStep450(queue,model));if(history.length>120)history.shift();elapsed++;$('#archElapsed').textContent=elapsed+'s elapsed';$('#archQueued').textContent=fmt(history.at(-1))+' queued';$('.archChart450').innerHTML=history.slice(-24).map(v=>`<i title="${fmt(v)} queued" style="height:${Math.max(2,100*v/Math.max(1,...history))}%;background:#eb76bf"></i>`).join('')}
 $('#archRun').onclick=()=>{if(timer!==null)pause();else timer=setInterval(tick,1000);draw();$('#archRun').focus()}
 $('#archStep').onclick=()=>{pause();tick();$('#archStep').focus()}
 $('#archReset').onclick=()=>{pause();elapsed=0;history=[];draw();$('#archReset').focus()}
 }
 draw()
}
