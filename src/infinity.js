// INFINITY — local, cross-workspace learning coordination. No simulated mastery.
const infTabs500=[['overview','Overview'],['universe','3D universe'],['journeys','Guided journeys'],['launchpad','Launchpad'],['focus','Focus sessions']];
const infJourneys500=[
 ['algorithms','Algorithms & interviews','core',[
 ['core/core-4','Review complexity and core data structures'],['studio','Trace a sorting algorithm and explain its invariants'],['lab/dijkstra','Compare shortest paths and edge relaxations'],['assessment','Solve and review an interview challenge'],['career','Practice explaining your approach']]],
 ['systems','Systems & architecture','core',[
 ['core/core-5','Review processes, scheduling and memory'],['os','Compare scheduling and page replacement'],['core/core-6','Review networking principles'],['architect','Design a service and test its bottlenecks'],['career','Explain a system design trade-off']]],
 ['data-science','Data science from scratch','data',[
 ['data','Review Python, data manipulation and statistics foundations'],['lab/regression','Fit regression and inspect residuals'],['nexus/quantum','Interpret probability and confidence intervals'],['lab/confusion','Evaluate a classification model'],['academia','Document an experiment and its limitations']]],
 ['ai-engineering','AI engineering workflow','ai',[
 ['ai','Review mathematical and neural network foundations'],['tensor','Explore attention, optimization and neural networks'],['nexus/sandbox','Compare models on an illustrative dataset'],['academia','Record evaluation and matched ablation evidence'],['architect','Reason about inference capacity and reliability']]],
 ['databases','SQL & data systems','core',[
 ['core/core-7','Review keys, normal forms and transactions'],['core/core-8','Review joins, grouping and SQL semantics'],['lab/joins','Inspect join behavior visually'],['career','Practice SQL with fixtures and explain results']]],
 ['research','Research & reproducibility','data',[
 ['academia','Formulate a question, hypothesis and primary outcome'],['nexus/quantum','Explore sampling and uncertainty'],['academia','Specify split, sample size and evaluation protocol'],['academia','Compare matched ablations and log a reproducible run'],['scholar','Document limitations and next research tasks']]]
];
const infNodes500=[
 ['core','CS',-1.6,.65,.2,'#ff467d'],['data','Data',1.45,.9,.15,'#20bfa7'],['ai','AI',.65,-1.4,.30,'#bf77fd'],
 ['nexus','Nexus',0,0,1.05,'#ff91b8'],['atlas','Atlas',-1.4,-1.0,-.55,'#68a5ff'],['scholar','Scholar',1.5,-.65,-.7,'#f8a54c'],
 ['academia','Research',.25,1.4,-1.0,'#49bdeb'],['career','Career',-.55,-.15,-1.3,'#ef82c7']
];
const infEdges500=[[0,3],[1,3],[2,3],[3,4],[3,5],[3,6],[3,7],[0,4],[1,6],[2,7],[5,6]];
const infMax500=4*60*60*1000;
function infCatalog500(){
 const rows=lucidGroups481.flatMap(g=>g[1].map(([route,title,desc])=>({route,title,desc,kind:'workspace',track:Object.hasOwn(names,route)?route:'all'}))).filter(x=>x.route!=='infinity');
 for(const [t,modules] of Object.entries(curriculum))for(const m of modules)rows.push({route:t+'/'+m.id,title:m.name,desc:m.groups.flat().join(', '),kind:'chapter',track:t});
 for(const [id,l] of Object.entries(labs))rows.push({route:'lab/'+id,title:l.title,desc:l.intro||'',kind:'lab',track:Object.hasOwn(names,l.track)?l.track:'all'});
 for(const [id,v] of Object.entries(nxCatalog))rows.push({route:'nexus/'+id,title:v[1],desc:v[2],kind:'lab',track:'all'});
 for(const [id,title] of [['compiler','Visual compiler'],['helix','Neural dynamics'],['orbit39','Systems lab'],['neuron','Network builder'],['arena','Coding interviews'],['cortex','Daily revision'],['observatory','Data explorer'],['synapse','Binary classifier'],['quantum','Maths & statistics'],['matrix38','Deep learning lab'],['sandbox','Model sandbox'],['singularity','Learning universe'],['forge','Programming playground']])if(!rows.some(x=>x.route==='nexus/'+id))rows.push({route:'nexus/'+id,title,desc:'Interactive Nexus workspace',kind:'lab',track:'all'});
 return rows;
}
function infClean500(raw,catalog,now=Date.now()){
 const x=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{},valid=new Set(catalog.map(v=>v.route));
 const journey=infJourneys500.find(v=>v[0]===x.journey)?.[0]||'algorithms';
 const known=new Set(infJourneys500.flatMap(([id,,,steps])=>steps.map((_,i)=>id+':'+i)));
 const checked=Object.fromEntries(Object.entries(x.checked&&typeof x.checked==='object'?x.checked:{}).filter(([id,v])=>known.has(id)&&v===true));
 const pins=Array.isArray(x.pins)?[...new Set(x.pins.filter(v=>valid.has(v)))].slice(0,30):['studio','academia','tensor'].filter(v=>valid.has(v));
 const time=v=>Number.isSafeInteger(v)&&v>=0&&v<=now;
 const sessions=Array.isArray(x.sessions)?x.sessions.filter(v=>v&&valid.has(v.route)&&time(v.start)&&time(v.end)&&v.end>v.start&&v.end-v.start<=infMax500).slice(-180).map(v=>({route:v.route,start:v.start,end:v.end})):[];
 const a=x.active,active=a&&valid.has(a.route)&&time(a.start)?{route:a.route,start:a.start}:null;
 return {tab:infTabs500.some(v=>v[0]===x.tab)?x.tab:'overview',journey,checked,pins,sessions,active};
}
function infFinish500(model,now=Date.now()){
 if(!model.active)return false;
 const a=model.active;model.active=null;
 if(!Number.isSafeInteger(now)||now<=a.start)return false;
 model.sessions=[...model.sessions,{route:a.route,start:a.start,end:Math.min(now,a.start+infMax500)}].slice(-180);return true;
}
function infProject500(yaw,pitch,zoom){
 const a=yaw*Math.PI/180,b=pitch*Math.PI/180,z=Math.max(.65,Math.min(1.25,zoom));
 return infNodes500.map(([id,label,x,y,depth,color])=>{
  const xx=x*Math.cos(a)+depth*Math.sin(a),zz=-x*Math.sin(a)+depth*Math.cos(a);
  const yy=y*Math.cos(b)-zz*Math.sin(b),d=y*Math.sin(b)+zz*Math.cos(b),p=4/(5-d)*z;
  return {id,label,color,x:50+xx*p*21,y:50-yy*p*25,depth:d,scale:p};
 });
}
function infDay500(t){const d=new Date(t);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function infWeek500(sessions,now=Date.now()){
 const days=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()-6+i);return {day:infDay500(+d),label:d.toLocaleDateString(undefined,{weekday:'short'}),ms:0}});
 for(const s of sessions){const day=days.find(d=>d.day===infDay500(s.end));if(day)day.ms+=s.end-s.start}
 return days;
}
function infClock500(ms){const s=Math.max(0,Math.floor(ms/1000));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')}
function infinity500(){
 const catalog=infCatalog500(),byRoute=new Map(catalog.map(v=>[v.route,v]));
 let m=infClean500(state.infinity500,catalog),query='',kind='all',trackFilter='all',limit=24,node='nexus',yaw=165,pitch=-30,zoom=1.1,timer=null;
 function persist(){state.infinity500=m;save()}
 function title(route){return byRoute.get(route)?.title||'Workspace'}
 function pinButton(route){return '<button class="infPin500" data-inf-pin="'+esc(route)+'" aria-pressed="'+m.pins.includes(route)+'">'+(m.pins.includes(route)?'Unpin':'Pin')+'</button>'}
 function openButton(route,label='Open ↗'){return '<button class="primary" data-go="'+esc(route)+'">'+esc(label)+'</button>'}
 function journey(){return infJourneys500.find(v=>v[0]===m.journey)}
 function completed(id,steps){return steps.filter((_,i)=>m.checked[id+':'+i]).length}
 function cards(rows){return rows.map(v=>'<article class="infTile500"><span class="infTag500">'+esc(v.kind==='chapter'?names[v.track]:v.kind)+'</span><h3>'+esc(v.title)+'</h3><p>'+esc(v.desc.slice(0,145))+(v.desc.length>145?'…':'')+'</p><div class="infActions500">'+openButton(v.route)+pinButton(v.route)+'</div></article>').join('')}
 function section(label,body){return '<section class="infPanel500"><h2>'+label+'</h2>'+body+'</section>'}
 function metric(label,value){return '<div class="infMetric500"><strong>'+esc(value)+'</strong><span>'+label+'</span></div>'}
 function refresh(){persist();draw()}
 function overview(){
  const [done,total]=stats(),passed=Object.keys(labs).filter(id=>state.verified?.[id]===true).length, research=acClean490(state.academia490).reproduce.runs.length,career=careerClean480(state.career480),sql=Object.values(career.sql).filter(Boolean).length;
  const [id,label,,steps]=journey(),i=steps.findIndex((_,i)=>!m.checked[id+':'+i]),next=i>=0?steps[i]:null;
  return '<div class="infMetrics500">'+metric('Topics reviewed',done+' / '+total)+metric('Lab quizzes passed',passed)+metric('Recorded research runs',research)+metric('SQL practice recorded',sql)+'</div><div class="infSplit500">'+section('Learning progress',Object.keys(names).map(t=>{const [d,n]=stats(t);return '<div class="infProgress500"><div><strong>'+names[t]+'</strong><span>'+d+' / '+n+'</span></div><progress max="'+n+'" value="'+d+'" aria-label="'+names[t]+' reviewed topics"></progress>'+openButton(t,'Open curriculum ↗')+'</div>'}).join(''))+section('Next step','<span class="infTag500">'+esc(label)+'</span><h3>'+esc(next?next[1]:'All journey steps checked')+'</h3><p class="muted">Self-reported journey steps · '+completed(id,steps)+' / '+steps.length+'</p><div class="infActions500">'+(next?openButton(next[0]):'')+'<button data-inf-tab="journeys">View journey →</button></div>'+(state.recent&&Object.hasOwn(labs,state.recent)?'<hr><p>Last opened: '+esc(labs[state.recent].title)+'</p>'+openButton('lab/'+state.recent,'Resume lab ↗'):'')+(m.active?'<hr><p>Focus session in progress</p><button data-inf-tab="focus">Open timer →</button>':''))+'</div>'+section('Pinned workspaces',m.pins.length?'<div class="infGrid500">'+cards(m.pins.map(r=>byRoute.get(r)))+'</div>':'<p class="muted">Pin a workspace or lab from Launchpad.</p><button data-inf-tab="launchpad">Browse launchpad →</button>');
 }
 function universe(){return '<div class="infSplit500 infUniverseSplit500">'+section('Workspace constellation','<div id="infMap" class="infMap500" aria-label="Rotatable workspace constellation"><svg id="infEdges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><div id="infNodes"></div></div><div class="infCamera500"><label>Rotate <input id="infYaw" type="range" min="-180" max="180" value="'+yaw+'"></label><label>Tilt <input id="infPitch" type="range" min="-75" max="75" value="'+pitch+'"></label><label>Zoom <input id="infZoom" type="range" min=".65" max="1.25" step=".05" value="'+zoom+'"></label><button id="infReset">Reset view</button></div><p class="muted">Drag the background to rotate, or use the camera controls. Select a node to open a workspace.</p>')+section('Inspect workspace','<label class="acField490"><span>Destination</span><select id="infNode">'+infNodes500.map(([r])=>'<option value="'+r+'" '+(node===r?'selected':'')+'>'+esc(title(r))+'</option>').join('')+'</select></label><div id="infInspect"></div><p class="muted">Links indicate suggested learning connections, not mandatory prerequisites.</p>')+'</div>'}
 function paintMap(){
  const points=infProject500(yaw,pitch,zoom),edges=$('#infEdges'),nodes=$('#infNodes');if(!edges||!nodes)return;
  edges.innerHTML=infEdges500.map(([a,b])=>'<line x1="'+points[a].x+'" y1="'+points[a].y+'" x2="'+points[b].x+'" y2="'+points[b].y+'"/>').join('');
  // Preserve the actual buttons when rotating so focus and click targets remain stable.
  if(!nodes.children.length)nodes.innerHTML=points.map(p=>'<button class="infNode500" data-inf-node="'+p.id+'" aria-label="'+esc(title(p.id))+'" style="--node:'+p.color+'"><span></span><b>'+esc(p.label)+'</b></button>').join('');
  points.forEach(p=>{const el=$('[data-inf-node="'+p.id+'"]');el.style.left=p.x+'%';el.style.top=p.y+'%';el.style.zIndex=String(10+Math.round((p.depth+2)*10));el.style.setProperty('--node-size',Math.round(22+14*p.scale)+'px');el.setAttribute('aria-pressed',String(p.id===node))});
  const v=byRoute.get(node);$('#infInspect').innerHTML='<h3>'+esc(v.title)+'</h3><p>'+esc(v.desc)+'</p><div class="infActions500">'+openButton(node)+pinButton(node)+'</div>';$('#infNode').value=node;
 }
 function journeys(){const [id,label,,steps]=journey();return '<div class="infSplit500">'+section('Choose a journey','<div class="infJourneyList500">'+infJourneys500.map(([k,t,discipline,s])=>'<button class="infJourney500" data-inf-journey="'+k+'" aria-pressed="'+(id===k)+'"><span>'+esc(names[discipline])+'</span><strong>'+esc(t)+'</strong><small>'+completed(k,s)+' / '+s.length+' steps checked</small></button>').join('')+'</div>')+section(esc(label),'<progress value="'+completed(id,steps)+'" max="'+steps.length+'" aria-label="Journey steps checked"></progress><p class="muted">Mark a step only after doing the activity. This checklist does not replace verified quizzes or topic review.</p><div class="infSteps500">'+steps.map(([r,task],i)=>'<article class="infTile500"><label><input type="checkbox" data-inf-check="'+id+':'+i+'" '+(m.checked[id+':'+i]?'checked':'')+'><strong>'+esc(task)+'</strong></label><p>'+esc(title(r))+'</p><div class="infActions500">'+openButton(r)+pinButton(r)+'</div></article>').join('')+'</div>')+'</div>'}
 function launchpad(){return section('Search the entire learning catalog','<div class="infFilters500"><label class="acField490"><span>Search</span><input id="infSearch" type="search" placeholder="e.g. probability, sorting, Python" value="'+esc(query)+'"></label><label class="acField490"><span>Content type</span><select id="infKind">'+[['all','All content'],['workspace','Workspaces'],['chapter','Chapters'],['lab','Labs']].map(([k,t])=>'<option value="'+k+'" '+(kind===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label class="acField490"><span>Discipline</span><select id="infTrack">'+[['all','All disciplines'],...Object.entries(names)].map(([k,t])=>'<option value="'+k+'" '+(trackFilter===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label></div><p id="infCount" class="muted" role="status"></p><div id="infResults" class="infGrid500"></div><button id="infMore">Show more</button>')}
 function results(){const list=catalog.filter(v=>(kind==='all'||kind===v.kind)&&(trackFilter==='all'||trackFilter===v.track)&&[v.title,v.desc].join(' ').toLowerCase().includes(query.toLowerCase().trim()));$('#infCount').textContent='Showing '+Math.min(limit,list.length)+' of '+list.length+' destinations';$('#infResults').innerHTML=cards(list.slice(0,limit))||'<p class="muted">No matching destinations. Try a different search.</p>';$('#infMore').hidden=list.length<=limit}
 function focus(){
  const week=infWeek500(m.sessions),total=week.reduce((a,d)=>a+d.ms,0),max=Math.max(60000,...week.map(d=>d.ms));
  const options=[...new Set([...m.pins,...catalog.filter(v=>v.kind==='workspace').map(v=>v.route)])];
  return '<div class="infSplit500">'+section('Focus timer','<p class="muted">Start a session intentionally. Elapsed time includes time away from AXIOM, not measured attention. Each session is capped at four hours.</p><div id="infClock" class="infClock500">00:00:00</div>'+(m.active?'<p>Current session: '+esc(title(m.active.route))+'</p><div class="infActions500"><button class="primary" id="infFinish">Finish & save</button><button id="infCancel">Discard session</button></div>':'<label class="acField490"><span>Study destination</span><select id="infTarget">'+options.map(r=>'<option value="'+esc(r)+'">'+esc(title(r))+'</option>').join('')+'</select></label><button class="primary" id="infStart">Start focus session</button>')+'<p id="infTimerInfo" class="muted" role="status"></p>')+section('Last seven days','<strong class="infTotal500">'+Math.round(total/60000)+' min</strong><div class="infWeek500">'+week.map((d,i)=>'<div><span>'+Math.round(d.ms/60000)+'m</span><div class="infBarTrack500"><i style="height:'+d.ms/max*100+'%;background:'+['#e95092','#ad76ec','#50a4ee','#29ad9e','#e9984f','#be83dc','#f04e73'][i]+'"></i></div><small>'+esc(d.label)+'</small></div>').join('')+'</div><p class="muted">Sessions are grouped by local end date. Time recorded is not a measure of mastery.</p>')+'</div>'+section('Session history','<div class="infHistory500">'+(m.sessions.length?m.sessions.slice().reverse().slice(0,30).map(s=>'<div><strong>'+esc(title(s.route))+'</strong><span>'+esc(new Date(s.end).toLocaleString())+'</span><b>'+infClock500(s.end-s.start)+'</b></div>').join(''):'<p class="muted">No completed focus sessions yet.</p>')+'</div><button id="infExport">Export INFINITY JSON ↓</button><p class="muted">Exports only this workspace’s pins, checklist and focus records. The full progress backup remains in Mission Control.</p>')
 }
 function tick(){if(!m.active)return;const el=$('#infClock'),now=Date.now();if(el)el.textContent=infClock500(Math.min(infMax500,now-m.active.start));const info=$('#infTimerInfo');if(info)info.textContent=now<m.active.start?'System clock changed. Discard this session.':now-m.active.start>=infMax500?'Four-hour cap reached. Finish to record the capped duration.':''}
 function draw(){
  clearInterval(timer);timer=null;
  app.innerHTML='<div class="wrap infinity500"><section class="infHero500"><div><small>AXIOM V5.0.0 · INFINITY</small><h1>Learning, connected.</h1><p>Navigate computer science, data science and AI engineering in one workspace. Connect study, experiments, research and preparation.</p><div class="infActions500"><button class="primary" data-inf-tab="universe">Explore 3D universe ↗</button><button data-go="home">Return home</button></div></div><div class="infHeroOrb500" aria-hidden="true"><i></i><i></i><i></i><b>∞</b></div></section><nav class="infTabs500" aria-label="Infinity sections">'+infTabs500.map(([id,label])=>'<button data-inf-tab="'+id+'" aria-pressed="'+(id===m.tab)+'">'+label+'</button>').join('')+'</nav><div id="infBody">'+({overview,universe,journeys,launchpad,focus}[m.tab]())+'</div><p class="muted infFooter500">Local-first workspace · Existing curriculum, lab verification and research evidence remain separate.</p></div>';
  const root=$('.infinity500');
  root.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
   if(d.infTab){m.tab=d.infTab;refresh()}
   else if(d.infPin&&byRoute.has(d.infPin)){if(m.pins.includes(d.infPin))m.pins=m.pins.filter(r=>r!==d.infPin);else if(m.pins.length<30)m.pins.push(d.infPin);else {toast('Pin limit: 30 destinations');return}persist();if(m.tab==='launchpad')results();else if(m.tab==='universe')paintMap();else draw()}
   else if(d.infJourney){m.journey=d.infJourney;refresh()}
   else if(d.infNode){node=d.infNode;paintMap()}
   else if(b.id==='infMore'){limit+=24;results()}
   else if(b.id==='infReset'){yaw=165;pitch=-30;zoom=1.1;camera()}
   else if(b.id==='infStart'){const route=$('#infTarget').value;if(byRoute.has(route)&&!m.active){m.active={route,start:Date.now()};refresh()}}
   else if(b.id==='infFinish'){if(infFinish500(m))refresh();else {refresh();toast('No elapsed time recorded')}}
   else if(b.id==='infCancel'){m.active=null;refresh()}
   else if(b.id==='infExport'){const url=URL.createObjectURL(new Blob([JSON.stringify({version:'5.0.0',infinity500:m},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='AXIOM-INFINITY.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  };
  root.onchange=e=>{const t=e.target;if(t.dataset.infCheck){if(t.checked)m.checked[t.dataset.infCheck]=true;else delete m.checked[t.dataset.infCheck];refresh()}else if(t.id==='infNode'){node=t.value;paintMap()}else if(t.id==='infKind'||t.id==='infTrack'){kind=$('#infKind').value;trackFilter=$('#infTrack').value;limit=24;results()}};
  function camera(){ $('#infYaw').value=yaw;$('#infPitch').value=pitch;$('#infZoom').value=zoom;paintMap()}
  if(m.tab==='universe'){
   paintMap();for(const [id,set] of [['infYaw',v=>yaw=v],['infPitch',v=>pitch=v],['infZoom',v=>zoom=v]])$('#'+id).oninput=e=>{set(+e.target.value);paintMap()};
   let drag=null;const map=$('#infMap');map.onpointerdown=e=>{if(e.button!==0||e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};map.setPointerCapture(e.pointerId)};
   map.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;yaw=((yaw+(e.clientX-drag.x)*.55+540)%360)-180;pitch=Math.max(-75,Math.min(75,pitch+(e.clientY-drag.y)*.4));drag.x=e.clientX;drag.y=e.clientY;camera()};
   map.onpointerup=map.onpointercancel=()=>{drag=null};
  }else if(m.tab==='launchpad'){$('#infSearch').oninput=e=>{query=e.target.value;limit=24;results()};results()}
  else if(m.tab==='focus'){tick();if(m.active)timer=setInterval(tick,1000)}
 }
 persist();draw();cleanup=()=>{clearInterval(timer)};
}
