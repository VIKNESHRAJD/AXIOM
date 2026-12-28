// GENOME — local evidence, transparent recommendations and learner-owned project records.
const geTabs510=[['overview','Skill dashboard'],['graph','Skill galaxy'],['diagnostic','Diagnostics'],['sprint','Study sprint'],['projects','Project studio'],['evidence','Evidence ledger']];
const geById510=new Map(geSkills510.map(s=>[s.id,s]));
const geQuestions510=geSkills510.flatMap(s=>geBank510[s.id].map((q,i)=>({id:s.id+':'+i,skill:s.id,prompt:q[0],options:q.slice(1,4),explanation:q[4]})));
const geQuestionsById510=new Map(geQuestions510.map(q=>[q.id,q]));
const geColors510={core:'#f05286',data:'#2cb9a9',ai:'#b77cf2'};
const geIntervals510=[1,3,7,14,30];
function geDate510(t){const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function geAddDays510(t,n){const d=new Date(t);d.setDate(d.getDate()+n);return +d}
function geDue510(r){return r.lastCorrect?geAddDays510(r.last,geIntervals510[Math.min(4,Math.max(0,r.streak-1))]):r.last}
function geDateKey510(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T12:00:00'))&&geDate510(new Date(s+'T12:00:00').getTime())===s}
function geClean510(raw,catalog,now=Date.now()){
 const r=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{},valid=new Set(catalog.map(v=>v.route)),answers={};
 const count=v=>Number.isSafeInteger(v)?Math.max(0,Math.min(10000,v)):0;
 for(const [id,v] of Object.entries(r.answers&&typeof r.answers==='object'?r.answers:{})){
  if(!geQuestionsById510.has(id)||!v||!Number.isSafeInteger(v.last)||v.last<0||v.last>now)continue;
  const attempts=count(v.attempts),correct=Math.min(count(v.correct),attempts);if(!attempts)continue;
  const lastCorrect=v.lastCorrect===true&&correct>0,streak=lastCorrect?Math.max(1,Math.min(5,count(v.streak),correct)):0;
  answers[id]={attempts,correct,lastCorrect,streak,last:v.last};
 }
 const projects={};
 for(const [id,,, ,steps] of geProjects510){
  const v=r.projects?.[id];if(!v||typeof v!=='object')continue;
  projects[id]={checks:steps.map((_,i)=>v.checks?.[i]===true),note:typeof v.note==='string'?v.note.slice(0,3000):''};
 }
 let plan=null;
 if(r.plan&&geDateKey510(r.plan.start)&&[7,14].includes(r.plan.days)&&[15,30,45,60,90].includes(r.plan.minutes)&&Array.isArray(r.plan.tasks)){
  const p=r.plan,seen=new Set(),limits=new Map(),max=p.days*p.minutes/15,task=[];
  for(const v of p.tasks.slice(0,max)){
   if(!v||typeof v.id!=='string'||seen.has(v.id)||!geById510.has(v.skill)||!valid.has(v.route)||!['chapter','lab','diagnostic'].includes(v.kind)||typeof v.title!=='string'||!Number.isInteger(v.day)||v.day<0||v.day>=p.days||(limits.get(v.day)||0)>=p.minutes/15)continue;
   const s=geById510.get(v.skill);
   if(v.kind==='chapter'&&(!s.chapters.includes(v.route.split('/')[1])||v.id!=='chapter:'+v.route)||v.kind==='lab'&&(!s.labs.includes(v.route.split('/')[1])||v.id!=='lab:'+v.route)||v.kind==='diagnostic'&&(v.route!=='genome'||v.id!=='diagnostic:'+v.skill))continue;
   seen.add(v.id);limits.set(v.day,(limits.get(v.day)||0)+1);task.push({id:v.id,skill:v.skill,route:v.route,kind:v.kind,title:v.title.slice(0,160),day:v.day,done:v.done===true});
  }
  if(task.length)plan={start:p.start,days:p.days,minutes:p.minutes,tasks:task};
 }
 return {tab:geTabs510.some(t=>t[0]===r.tab)?r.tab:'overview',goal:['all','core','data','ai'].includes(r.goal)?r.goal:'all',daily:[15,30,45,60,90].includes(r.daily)?r.daily:30,days:[7,14].includes(r.days)?r.days:7,skill:geById510.has(r.skill)?r.skill:'code',answers,projects,plan};
}
function geEvidence510(model,source,curr,now=Date.now()){
 const index=new Map(Object.entries(curr).flatMap(([t,ms])=>ms.map(m=>[m.id,{track:t,...m}])));
 return geSkills510.map(s=>{
  const chapters=s.chapters.map(id=>index.get(id)).filter(Boolean);
  const topics=chapters.flatMap(m=>m.groups.flatMap((g,j)=>g.map((name,i)=>({id:m.id+':'+j+':'+i,name,route:m.track+'/'+m.id,chapter:m.name}))));
  const reviewed=topics.filter(t=>source.done?.[t.id]===true).length;
  const passed=s.labs.filter(id=>source.verified?.[id]===true).length;
  const questions=geQuestions510.filter(q=>q.skill===s.id),records=questions.map(q=>model.answers[q.id]).filter(Boolean);
  const currentCorrect=records.filter(r=>r.lastCorrect).length,due=records.filter(r=>geDue510(r)<=now).length;
  const attempts=records.reduce((n,r)=>n+r.attempts,0),correct=records.reduce((n,r)=>n+r.correct,0);
  return {...s,topics,reviewed,passed,questions,answered:records.length,currentCorrect,due,attempts,correct,chapters};
 });
}
function geRank510(evidence,goal){
 // Independent evidence categories, prioritized transparently rather than claiming a mastery score.
 const selected=evidence.filter(s=>goal==='all'||s.track===goal);
 return selected.map(s=>{
  const unrevised=s.topics.length-s.reviewed,unseen=s.questions.length-s.answered,missingLabs=s.labs.length-s.passed;
  const deps=s.deps.map(id=>evidence.find(v=>v.id===id)).filter(v=>v&&v.reviewed<v.topics.length);
  const priority=s.due*5+unseen*3+(missingLabs?2:0)+(unrevised?2:0);
  return {...s,unrevised,unseen,missingLabs,depsOpen:deps.map(v=>v.id),priority};
 }).sort((a,b)=>b.priority-a.priority||geSkills510.indexOf(geById510.get(a.id))-geSkills510.indexOf(geById510.get(b.id)));
}
function geOptions510(q,attempts){const shift=((q.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0)+attempts)%3+3)%3;return [0,1,2].map((_,i)=>(i+shift)%3)}
function gePick510(model,skill,now=Date.now(),avoid=null,early=false){
 const all=geQuestions510.filter(q=>skill==='all'||q.skill===skill);
 const choices=all.filter(q=>!model.answers[q.id]||geDue510(model.answers[q.id])<=now||early);
 choices.sort((a,b)=>{
  const ar=model.answers[a.id],br=model.answers[b.id];
  return Number(a.id===avoid)-Number(b.id===avoid)||Number(!!ar)-Number(!!br)||(ar?geDue510(ar):0)-(br?geDue510(br):0)||a.id.localeCompare(b.id);
 });
 return choices[0]||null;
}
function geAnswer510(model,id,answer,now=Date.now()){
 const q=geQuestionsById510.get(id);if(!q||!Number.isInteger(answer)||answer<0||answer>2||!Number.isSafeInteger(now)||now<0)return null;
 const old=model.answers[id],ok=answer===0;
 const r={attempts:Math.min(10000,(old?.attempts||0)+1),correct:Math.min(10000,(old?.correct||0)+Number(ok)),lastCorrect:ok,streak:ok?Math.min(5,(old?.streak||0)+1):0,last:now};
 model.answers[id]=r;return {ok,due:geDue510(r)};
}
function gePlan510(model,evidence,source,now=Date.now()){
 const ranked=geRank510(evidence,model.goal),tasks=[],seen=new Set(),max=model.days*model.daily/15;
 const add=(skill,kind,route,title)=>{const id=kind+':'+(kind==='diagnostic'?skill:route);if(seen.has(id))return;seen.add(id);tasks.push({id,skill,kind,route,title,done:false})};
 // Revisit due checkpoints first. Then round-robin the skills so one chapter cluster cannot consume the sprint.
 for(const s of ranked)if(s.due)add(s.id,'diagnostic','genome','Revisit due checkpoints · '+s.title);
 const queues=ranked.map(s=>{const q=[];
  if(s.unseen)q.push(['diagnostic','genome','Try diagnostic questions · '+s.title]);
  for(const id of s.labs.filter(id=>source.verified?.[id]!==true))q.push(['lab','lab/'+id,'Run and check '+id.replace(/-/g,' ')]);
  for(const m of s.chapters)if(s.topics.some(t=>t.route===m.track+'/'+m.id&&source.done?.[t.id]!==true))q.push(['chapter',m.track+'/'+m.id,'Study '+m.name]);
  return {id:s.id,q};
 });
 while(tasks.length<max&&queues.some(v=>v.q.length))for(const s of queues){const t=s.q.shift();if(t&&tasks.length<max)add(s.id,...t)}
 return {start:geDate510(now),days:model.days,minutes:model.daily,tasks:tasks.slice(0,max).map((v,i)=>({...v,day:Math.floor(i/(model.daily/15))}))};
}
function geProject510(yaw,pitch,zoom){
 const a=yaw*Math.PI/180,b=pitch*Math.PI/180,z=Math.max(.7,Math.min(1.3,zoom));
 const points=geSkills510.map((s,i)=>{
  const lane=Math.floor(i/8),row=i%8,x=(lane-1)*1.55,y=(3.5-row)*.52,d=.55*Math.sin(row*1.3+lane*1.8);
  const xx=x*Math.cos(a)+d*Math.sin(a),zz=-x*Math.sin(a)+d*Math.cos(a),yy=y*Math.cos(b)-zz*Math.sin(b),depth=y*Math.sin(b)+zz*Math.cos(b),p=4/(5.3-depth)*z;
  return {id:s.id,x:xx*p*28,y:-yy*p*27,depth,scale:p};
 });
 const fit=Math.min(1,36/Math.max(1,...points.map(p=>Math.abs(p.x))),41/Math.max(1,...points.map(p=>Math.abs(p.y))));
 return points.map(p=>({...p,x:50+p.x*fit,y:50+p.y*fit}));
}
function genome510(){
 const catalog=infCatalog500();
 let m=geClean510(state.genome510,catalog),mapTrack='all',mode='2d',yaw=8,pitch=0,zoom=1,diagSkill='all',question=null,feedback=null,project=geProjects510.find(p=>m.goal===p[2])?.[0]||geProjects510[0][0];
 function saveGenome(){state.genome510=m;save()}
 function evidence(){return geEvidence510(m,state,curriculum)}
 function b(route,label='Open ↗'){return '<button class="primary" data-go="'+esc(route)+'">'+esc(label)+'</button>'}
 function panel(title,body,extra=''){return '<section class="gePanel510 '+extra+'"><h2>'+esc(title)+'</h2>'+body+'</section>'}
 function metric(label,value,id=''){return '<div class="geMetric510"><b '+(id?'id="'+id+'"':'')+'>'+esc(value)+'</b><span>'+esc(label)+'</span></div>'}
 function badge(s){return '<span class="geTrack510" style="--ge-track:'+geColors510[s.track]+'">'+esc(names[s.track])+'</span>'}
 function meter(label,a,n){return '<div class="geMeter510"><div><span>'+esc(label)+'</span><strong>'+a+' / '+n+'</strong></div>'+(n?'<progress max="'+n+'" value="'+a+'" aria-label="'+esc(label)+'"></progress>':'<small>No mapped verified labs</small>')+'</div>'}
 function goalOptions(){return [['all','All three paths'],...Object.entries(names)].map(([id,t])=>'<option value="'+id+'" '+(m.goal===id?'selected':'')+'>'+esc(t)+'</option>').join('')}
 function recCard(s){return '<article class="geSkillCard510" style="--ge-track:'+geColors510[s.track]+'">'+badge(s)+'<h3>'+esc(s.title)+'</h3><p>'+[s.due?s.due+' due':null,s.unseen?s.unseen+' unattempted checkpoint'+(s.unseen!==1?'s':''):null,s.unrevised?s.unrevised+' unreviewed topic'+(s.unrevised!==1?'s':''):null,s.missingLabs?s.missingLabs+' lab check'+(s.missingLabs!==1?'s':'')+' remaining':null].filter(Boolean).join(' · ')+'</p>'+(s.depsOpen.length?'<small class="muted">Suggested earlier domains: '+s.depsOpen.map(id=>esc(geById510.get(id).short)).join(', ')+'</small>':'')+'<div class="infActions500"><button data-ge-inspect="'+s.id+'">Inspect →</button><button data-ge-diagnose="'+s.id+'">Practice</button></div></article>'}
 function overview(){
  const e=evidence(),sum=k=>e.reduce((a,s)=>a+s[k],0),rank=geRank510(e,m.goal).filter(s=>s.priority>0);
  return '<div class="geMetrics510">'+metric('Topics reviewed',sum('reviewed')+' / '+e.reduce((a,s)=>a+s.topics.length,0))+metric('Mapped lab checks',sum('passed')+' / '+e.reduce((a,s)=>a+s.labs.length,0))+metric('Checkpoint coverage',sum('answered')+' / '+geQuestions510.length)+metric('Reviews due',sum('due'))+'</div><div class="geSplit510">'+panel('Personal study direction','<label class="acField490"><span>Target discipline</span><select id="geGoal">'+goalOptions()+'</select></label><p class="muted">Recommendations use unreviewed topics, unfinished lab checks and due or unattempted checkpoints. They are not predictions of ability or employment.</p><div class="infActions500"><button class="primary" data-ge-tab="sprint">Build a study sprint →</button><button data-ge-tab="diagnostic">Take a checkpoint</button></div>')+panel('Evidence by discipline',Object.keys(names).map(t=>{const rows=e.filter(s=>s.track===t);return '<div class="geDiscipline510" style="--ge-track:'+geColors510[t]+'"><h3>'+esc(names[t])+'</h3>'+meter('Topics reviewed',rows.reduce((a,s)=>a+s.reviewed,0),rows.reduce((a,s)=>a+s.topics.length,0))+meter('Latest checkpoint correct',rows.reduce((a,s)=>a+s.currentCorrect,0),rows.reduce((a,s)=>a+s.questions.length,0))+'</div>'}).join(''))+'</div>'+panel('Recommended next skills',rank.length?'<div class="geCards510">'+rank.slice(0,6).map(recCard).join('')+'</div>':'<p>No current gaps in the selected evidence groups. Explore new practice or revisit your projects.</p>');
 }
 function graph(){
  return '<div class="geSplit510 geGraphSplit510">'+panel('Interactive skill galaxy','<div class="geGraphTools510"><div class="infActions500"><button data-ge-mode="2d" aria-pressed="'+(mode==='2d')+'">2D map</button><button data-ge-mode="3d" aria-pressed="'+(mode==='3d')+'">3D orbit</button></div><label class="acField490"><span>Show discipline</span><select id="geMapTrack">'+[['all','All disciplines'],...Object.entries(names)].map(([k,t])=>'<option value="'+k+'" '+(mapTrack===k?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label></div><div id="geMap" class="geMap510" aria-label="Interactive knowledge skill graph"><svg id="geEdges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><div id="geNodes"></div></div><div class="geMapLegend510">'+Object.keys(names).map(t=>'<span style="--ge-track:'+geColors510[t]+'"><i></i>'+esc(names[t])+'</span>').join('')+'</div><div class="infCamera500" '+(mode==='2d'?'hidden':'')+'><label>Rotate<input id="geYaw" type="range" min="-180" max="180" value="'+yaw+'"></label><label>Tilt<input id="gePitch" type="range" min="-65" max="65" value="'+pitch+'"></label><label>Zoom<input id="geZoom" type="range" min=".7" max="1.3" step=".05" value="'+zoom+'"></label><button id="geReset">Reset</button></div><p class="muted">Select the skills or use the inspector dropdown. Lines suggest prerequisites, never locks. In 3D mode drag to orbit.</p>')+panel('Inspect skill','<label class="acField490"><span>Skill domain</span><select id="geSkill">'+geSkills510.map(s=>'<option value="'+s.id+'" '+(m.skill===s.id?'selected':'')+'>'+esc(s.title)+'</option>').join('')+'</select></label><div id="geInspect"></div>')+'</div>';
 }
 function paintGraph(){
  const nodes=$('#geNodes'),edges=$('#geEdges');if(!nodes||!edges)return;
  let pts=mode==='3d'?geProject510(yaw,pitch,zoom):geSkills510.map((s,i)=>({id:s.id,x:mapTrack==='all'?17+Math.floor(i/8)*33:50,y:7+(i%8)*12.1,depth:0,scale:1}));
  pts=pts.filter(p=>mapTrack==='all'||geById510.get(p.id).track===mapTrack);
  const map=new Map(pts.map(p=>[p.id,p])),e=evidence(),es=new Map(e.map(s=>[s.id,s]));
  edges.innerHTML=pts.flatMap(p=>geById510.get(p.id).deps.filter(d=>map.has(d)).map(d=>{const a=map.get(d);return '<line class="'+(p.id===m.skill||d===m.skill?'geActiveEdge510':'')+'" x1="'+a.x+'" y1="'+a.y+'" x2="'+p.x+'" y2="'+p.y+'"/>'})).join('');
  if(nodes.children.length!==pts.length||[...nodes.children].some(el=>!map.has(el.dataset.geNode)))nodes.innerHTML=pts.map(p=>{const s=es.get(p.id);return '<button class="geNode510" data-ge-node="'+s.id+'" aria-label="'+esc(s.title)+'" style="--ge-track:'+geColors510[s.track]+'"><i></i><b>'+esc(s.short)+'</b></button>'}).join('');
  for(const p of pts){const el=$('[data-ge-node="'+p.id+'"]'),s=es.get(p.id);el.style.left=p.x+'%';el.style.top=p.y+'%';el.style.zIndex=String(30+Math.round(p.depth*10));el.style.setProperty('--ge-size',Math.round(15+p.scale*10)+'px');el.setAttribute('aria-pressed',String(p.id===m.skill));el.setAttribute('title',s.title+' · '+s.reviewed+'/'+s.topics.length+' topics reviewed')}
  const s=es.get(m.skill);
  $('#geInspect').innerHTML=badge(s)+'<h3>'+esc(s.title)+'</h3>'+meter('Topics reviewed',s.reviewed,s.topics.length)+meter('Mapped lab checks',s.passed,s.labs.length)+meter('Latest checkpoint correct',s.currentCorrect,s.questions.length)+'<p class="muted">'+s.answered+' attempted · '+s.due+' due</p><div class="infActions500">'+b(s.practice,'Open practice ↗')+'<button data-ge-diagnose="'+s.id+'">Take checkpoint</button></div><h3>Suggested prerequisites</h3><div class="geChips510">'+(s.deps.map(id=>'<button data-ge-inspect="'+id+'">'+esc(geById510.get(id).short)+'</button>').join('')||'<span class="muted">Starting domain</span>')+'</div><h3>Linked curriculum</h3><div class="geChapterList510">'+s.chapters.map(c=>'<button data-go="'+c.track+'/'+c.id+'">'+esc(c.name)+' ↗</button>').join('')+'</div>';
  $('#geSkill').value=m.skill;
 }
 function diagnostics(){
  const e=evidence(),rows=diagSkill==='all'?e:e.filter(s=>s.id===diagSkill),q=question,record=q?m.answers[q.id]:null,options=q?geOptions510(q,feedback?Math.max(0,(record?.attempts||1)-1):record?.attempts||0):[];
  const body=q?'<div class="geQuestion510"><small>'+esc(geById510.get(q.skill).title)+'</small><h3>'+esc(q.prompt)+'</h3><div class="geAnswers510">'+options.map((i,j)=>'<button data-ge-answer="'+i+'" '+(feedback?'disabled':'')+' class="'+(feedback&&i===0?'geCorrect510':feedback&&feedback.choice===i&&!feedback.ok?'geWrong510':'')+'"><strong>'+String.fromCharCode(65+j)+'</strong><span>'+esc(q.options[i])+'</span></button>').join('')+'</div>'+(feedback?'<div class="geFeedback510 '+(feedback.ok?'geCorrect510':'geWrong510')+'" role="status"><strong>'+(feedback.ok?'Correct':'Review this concept')+'</strong><p>'+esc(q.explanation)+'</p><small>Next review '+(feedback.ok?esc(geDate510(feedback.due)):'is due now')+'.</small></div><div class="infActions500"><button class="primary" id="geNext">Next checkpoint →</button>'+b(geById510.get(q.skill).practice,'Open practice ↗')+'</div>':'<p class="muted">Select the best answer. This records an individual checkpoint result, not full skill mastery.</p>')+'</div>':'<div class="geEmpty510"><h3>No unseen or due checkpoints</h3><p>Choose another domain or practice ahead of your review schedule.</p><button id="geEarly">Practice ahead</button></div>';
  return '<div class="geSplit510">'+panel('Diagnostic checkpoints','<label class="acField490"><span>Checkpoint domain</span><select id="geDiagSkill"><option value="all">All skills</option>'+geSkills510.map(s=>'<option value="'+s.id+'" '+(diagSkill===s.id?'selected':'')+'>'+esc(s.title)+'</option>').join('')+'</select></label>'+body)+panel('Review schedule','<div class="geMiniMetrics510">'+metric('Questions available',rows.reduce((n,s)=>n+s.questions.length,0))+metric('Attempted',rows.reduce((n,s)=>n+s.answered,0))+metric('Latest correct',rows.reduce((n,s)=>n+s.currentCorrect,0))+metric('Due now',rows.reduce((n,s)=>n+s.due,0))+'</div><p class="muted">New questions first, then due reviews. Correct responses schedule 1, 3, 7, 14 or 30 days ahead. Incorrect responses remain due. This is a fixed heuristic, not a calibrated adaptive test.</p><p class="muted">Explanations appear only after answering. Repeated attempts are practice, not independent exam scores.</p>')+'</div>';
 }
 function sprint(){
  const p=m.plan;return '<div class="geSplit510">'+panel('Build a study sprint','<label class="acField490"><span>Target</span><select id="geGoal">'+goalOptions()+'</select></label><label class="acField490"><span>Daily time budget</span><select id="geDaily">'+[15,30,45,60,90].map(v=>'<option '+(m.daily===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label class="acField490"><span>Sprint length (days)</span><select id="geDays">'+[7,14].map(v=>'<option '+(m.days===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label><button class="primary" id="geGenerate">'+(p?'Generate replacement sprint':'Generate sprint')+'</button><p class="muted">Each task reserves 15 minutes. A large chapter may take multiple study sessions. Replacing a sprint replaces its self-reported checkmarks, never curriculum or quiz records.</p>')+panel('Sprint overview',p?'<div class="geMiniMetrics510">'+metric('Planned minutes',p.tasks.length*15)+metric('Checked tasks',p.tasks.filter(t=>t.done).length+' / '+p.tasks.length,'geSprintChecked')+metric('Starts',p.start)+metric('Daily budget',p.minutes+' min')+'</div><p class="muted">A plan is a snapshot of evidence at generation time. Check tasks only after doing the activity.</p>':'<p class="muted">Generate a plan using the selected goal and current evidence.</p>')+'</div>'+(p?panel('Daily plan','<div class="geDays510">'+Array.from({length:p.days},(_,day)=>{const list=p.tasks.filter(t=>t.day===day);return '<details class="geDay510" '+(day===0?'open':'')+'><summary><strong>Day '+(day+1)+' · '+esc(geDate510(geAddDays510(Date.parse(p.start+'T12:00:00'),day)))+'</strong><span>'+list.filter(t=>t.done).length+' / '+list.length+' · '+list.length*15+' min</span></summary>'+list.map(t=>'<div class="geTask510"><label><input type="checkbox" data-ge-task="'+esc(t.id)+'" '+(t.done?'checked':'')+'><span>'+esc(t.title)+'</span></label><button '+(t.kind==='diagnostic'?'data-ge-diagnose="'+t.skill+'"':'data-go="'+esc(t.route)+'"')+'>Open ↗</button></div>').join('')+(list.length?'':'<p class="muted">No additional unique tasks were needed.</p>')+'</details>'}).join('')+'</div>'):'');
 }
 function projects(){
  const p=geProjects510.find(v=>v[0]===project),record=m.projects[project]||{checks:p[4].map(()=>false),note:''};
  return '<div class="geSplit510">'+panel('Portfolio blueprints','<div class="geProjectList510">'+geProjects510.map(v=>'<button data-ge-project="'+v[0]+'" aria-pressed="'+(project===v[0])+'"><span>'+esc(names[v[2]])+'</span><strong>'+esc(v[1])+'</strong><small>'+(m.projects[v[0]]?.checks.filter(Boolean).length||0)+' / '+v[4].length+' milestones checked</small></button>').join('')+'</div>')+panel(p[1],'<p>'+esc(p[3])+'</p>'+meter('Self-reported milestones',record.checks.filter(Boolean).length,p[4].length)+'<div class="geMilestones510">'+p[4].map(([title,route],i)=>'<div class="geTask510"><label><input type="checkbox" data-ge-milestone="'+i+'" '+(record.checks[i]?'checked':'')+'><span>'+esc(title)+'</span></label><button data-go="'+esc(route)+'">Workspace ↗</button></div>').join('')+'</div><label class="acField490"><span>Project notes / evidence links (local)</span><textarea id="geProjectNote" maxlength="3000" rows="5" placeholder="Repository URL, test observations and limitations">'+esc(record.note)+'</textarea></label><button class="primary" id="geSaveNote">Save notes</button><p class="muted">Blueprints help you build your own work. Checking a milestone does not execute or verify a project.</p>')+'</div>';
 }
 function ledger(){
  const e=evidence();return panel('Skill evidence ledger','<p class="muted">Each count reflects its own evidence source. Topics are self-marked reviewed; lab checks are verified by existing AXIOM quizzes; checkpoints count the most recent answer. No composite mastery percentage.</p><div class="geLedger510"><table><thead><tr><th>Domain</th><th>Topics</th><th>Lab checks</th><th>Latest correct</th><th>Due</th></tr></thead><tbody>'+e.map(s=>'<tr><th><button data-ge-inspect="'+s.id+'">'+esc(s.title)+'</button></th><td>'+s.reviewed+'/'+s.topics.length+'</td><td>'+(s.labs.length?s.passed+'/'+s.labs.length:'—')+'</td><td>'+s.currentCorrect+'/'+s.questions.length+'</td><td>'+s.due+'</td></tr>').join('')+'</tbody></table></div><div class="infActions500"><button class="primary" id="geExport">Export evidence JSON ↓</button>'+b('progress','Mission Control ↗')+'</div><p class="muted">The export includes aggregate skill counts, checkpoint records, study sprint and project notes. It stays on your device unless you share it.</p>');
 }
 function pick(avoid=null,early=false){question=gePick510(m,diagSkill,Date.now(),avoid,early);feedback=null}
 function selectTab(tab){m.tab=tab;if(tab==='diagnostic'&&!question)pick();saveGenome();draw()}
 function inspect(id){m.skill=id;mapTrack='all';selectTab('graph')}
 function diagnose(id){diagSkill=id;pick();selectTab('diagnostic')}
 function projectRecord(){const p=geProjects510.find(v=>v[0]===project);return m.projects[project]??(m.projects[project]={checks:p[4].map(()=>false),note:''})}
 function draw(){
  if(m.tab==='diagnostic'&&!question&&!feedback)pick();
  app.innerHTML='<div class="wrap genome510"><section class="geHero510"><div><small>AXIOM V5.1.0 · GENOME</small><h1>Build your<br><em>knowledge genome.</em></h1><p>Discover the connections between 24 skill domains, practice with original checkpoints, plan your study time and build a portfolio backed by evidence.</p><div class="infActions500"><button class="primary" data-ge-tab="graph">Explore skill galaxy ↗</button><button data-go="infinity">Infinity workspace</button></div></div><div class="geHelix510" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<i style="--i:'+i+'"><b></b><b></b></i>').join('')+'</div></section><nav class="infTabs500" aria-label="Genome sections">'+geTabs510.map(([k,t])=>'<button data-ge-tab="'+k+'" aria-pressed="'+(m.tab===k)+'">'+esc(t)+'</button>').join('')+'</nav><div id="geBody">'+({overview,graph,diagnostic:diagnostics,sprint,projects,evidence:ledger}[m.tab]())+'</div><p class="muted geFooter510">Local-first · Evidence, personal goals and study records are kept separate.</p></div>';
  const root=$('.genome510');
  root.onclick=e=>{const el=e.target.closest('button');if(!el)return;const d=el.dataset;
   if(d.geTab){selectTab(d.geTab)}
   else if(d.geInspect)inspect(d.geInspect)
   else if(d.geDiagnose)diagnose(d.geDiagnose)
   else if(d.geMode){mode=d.geMode;draw()}
   else if(d.geNode){m.skill=d.geNode;saveGenome();paintGraph()}
   else if(d.geAnswer!==undefined&&question&&!feedback){const choice=Number(d.geAnswer),result=geAnswer510(m,question.id,choice);if(result){feedback={...result,choice};saveGenome();draw()}}
   else if(el.id==='geNext'){pick(question?.id);draw()}
   else if(el.id==='geEarly'){pick(null,true);draw()}
   else if(el.id==='geGenerate'){if(m.plan&&!window.confirm('Replace the existing sprint and its task checkmarks?'))return;m.plan=gePlan510(m,evidence(),state);saveGenome();draw()}
   else if(d.geProject){project=d.geProject;draw()}
   else if(el.id==='geSaveNote'){projectRecord().note=$('#geProjectNote').value.slice(0,3000);saveGenome();toast(blockedOpen?'Storage blocked; export your record':'Project note updated; check storage status');}
   else if(el.id==='geReset'){yaw=8;pitch=0;zoom=1;camera()}
   else if(el.id==='geExport'){
    const out={schema:1,version:'5.1.0',exported:new Date().toISOString(),skills:evidence().map(({id,track,title,reviewed,topics,passed,labs,answered,currentCorrect,due,attempts,correct})=>({id,track,title,reviewed,topics:topics.length,passed,labs:labs.length,answered,currentCorrect,due,attempts,correct})),genome510:m};
    const url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='AXIOM-GENOME.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
   }
  };
  root.onchange=e=>{const el=e.target;
   if(el.id==='geGoal'){m.goal=el.value;saveGenome();draw()}
   else if(el.id==='geDaily'){m.daily=+el.value;saveGenome()}
   else if(el.id==='geDays'){m.days=+el.value;saveGenome()}
   else if(el.id==='geSkill'){m.skill=el.value;mapTrack='all';saveGenome();draw()}
   else if(el.id==='geMapTrack'){mapTrack=el.value;draw()}
   else if(el.id==='geDiagSkill'){diagSkill=el.value;pick();draw()}
   else if(el.dataset.geTask){const t=m.plan?.tasks.find(t=>t.id===el.dataset.geTask);if(t){t.done=el.checked;saveGenome();const summary=el.closest('details').querySelector('summary span'),list=m.plan.tasks.filter(v=>v.day===t.day);summary.textContent=list.filter(v=>v.done).length+' / '+list.length+' · '+list.length*15+' min';$('#geSprintChecked').textContent=m.plan.tasks.filter(v=>v.done).length+' / '+m.plan.tasks.length;}}
   else if(el.dataset.geMilestone!==undefined){const i=+el.dataset.geMilestone,rec=projectRecord();if(i>=0&&i<rec.checks.length){const note=$('#geProjectNote');if(note)rec.note=note.value.slice(0,3000);rec.checks[i]=el.checked;saveGenome();draw()}}
  };
  function camera(){if($('#geYaw')){$('#geYaw').value=yaw;$('#gePitch').value=pitch;$('#geZoom').value=zoom}paintGraph()}
  if(m.tab==='graph'){paintGraph();if(mode==='3d'){for(const [k,set] of [['geYaw',v=>yaw=v],['gePitch',v=>pitch=v],['geZoom',v=>zoom=v]])$('#'+k).oninput=e=>{set(+e.target.value);paintGraph()};const map=$('#geMap');let drag=null;map.classList.add('geOrbit510');map.onpointerdown=e=>{if(e.button!==0||e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};map.setPointerCapture(e.pointerId)};map.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;yaw=((yaw+(e.clientX-drag.x)*.5+540)%360)-180;pitch=Math.min(65,Math.max(-65,pitch+(e.clientY-drag.y)*.35));drag.x=e.clientX;drag.y=e.clientY;camera()};map.onpointerup=map.onpointercancel=()=>{drag=null};}}
 }
 saveGenome();draw();
}
