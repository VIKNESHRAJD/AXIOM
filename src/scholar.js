// Local study planning. Dates are calendar days in the learner's browser.
const scholarProjects440=[
 {id:'systems',track:'core',title:'Systems observatory',brief:'Build a comparison of FIFO and LRU page replacement using a fixed reference string.',route:'nexus/orbit39',tasks:['Define the reference string and available frames.','Run both policies, recording misses and hit rates.','Explain the trade-off with at least one counterexample.'],rubric:'Correct trace (40%) · comparison (30%) · explanation and reproducibility (30%).'},
 {id:'algorithms',track:'core',title:'Algorithm expedition',brief:'Compare sorting algorithms on sorted, reversed and random arrays.',route:'nexus/sort',tasks:['Select three inputs of equal length.','Record comparisons and swaps where exposed.','Explain why operation counts vary; distinguish them from wall-clock time.'],rubric:'Test design (30%) · correct metrics (40%) · explanation (30%).'},
 {id:'statistics',track:'data',title:'Sampling explorer',brief:'Investigate how confidence interval width and coverage change with sample size.',route:'nexus/quantum',tasks:['Record the population assumptions and confidence level.','Compare three sample sizes and at least two seeds.','Explain why observed coverage can differ from nominal coverage.'],rubric:'Experimental design (30%) · numeric evidence (40%) · interpretation (30%).'},
 {id:'regression',track:'data',title:'Regression investigator',brief:'Explore a linear model and explain residuals, error and model assumptions.',route:'lab/regression',tasks:['Identify the relationship and relevant variables.','Compare fits before and after adjusting the experiment.','Describe residual behavior and one limitation of the model.'],rubric:'Correct interpretation (40%) · comparison (30%) · limitation (30%).'},
 {id:'neural',track:'ai',title:'Neural dynamics notebook',brief:'Follow forward propagation, gradients and the effect of a weight update.',route:'nexus/helix',tasks:['Record a starting prediction and loss.','Inspect a gradient and apply an update.','Compare the new loss and explain the learning-rate effect.'],rubric:'Trace accuracy (40%) · experiment (30%) · explanation (30%).'},
 {id:'classifier',track:'ai',title:'Classifier evaluation',brief:'Compare model behavior and discuss the distinction between training and evaluation.',route:'nexus/sandbox',tasks:['Choose a dataset and two configurations.','Record visible metrics and compare convergence.','Explain a limitation and propose held-out validation.'],rubric:'Method (30%) · evidence (40%) · evaluation reasoning (30%).'}
]
const scholarMinutes440=[20,40,60,90]
function scholarDay440(date=new Date(),offset=0){
 const d=new Date(date.getFullYear(),date.getMonth(),date.getDate()+offset,12)
 return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
}
function scholarTopics440(track){
 return Object.hasOwn(curriculum,track)?curriculum[track].flatMap(m=>m.groups.flatMap((g,j)=>g.map((name,i)=>({id:topicKey(m,j,i),name,chapter:m.name,route:track+'/'+m.id})))):[]
}
function scholarClean440(raw){
 const safe=recordOpen(raw)?raw:{},track=Object.hasOwn(curriculum,safe.track)?safe.track:'core'
 const result={track,minutes:scholarMinutes440.includes(safe.minutes)?safe.minutes:40,plans:{},projects:{}}
 for(const [key,p] of Object.entries(recordOpen(safe.plans)?safe.plans:{}).slice(-120)){
  if(!/^\d{4}-\d{2}-\d{2}:(core|data|ai)$/.test(key)||!recordOpen(p)||!scholarMinutes440.includes(p.minutes)||!Array.isArray(p.topics))continue
  const t=key.split(':')[1],valid=new Set(scholarTopics440(t).map(x=>x.id)), project=scholarProjects440.find(x=>x.track===t&&x.id===p.project)
  if(!project||p.topics.length>8||p.topics.some(x=>!valid.has(x))||new Set(p.topics).size!==p.topics.length)continue
  result.plans[key]={minutes:p.minutes,topics:[...p.topics],project:project.id,practice:p.practice===true}
 }
 for(const project of scholarProjects440){
  const p=recordOpen(safe.projects)&&recordOpen(safe.projects[project.id])?safe.projects[project.id]:{}
  result.projects[project.id]={tasks:project.tasks.map((_,i)=>p.tasks?.[i]===true),notes:typeof p.notes==='string'?p.notes.slice(0,2000):''}
 }
 return result
}
function scholarCapacity440(minutes){return Math.max(1,Math.floor((minutes-10)/10))}
function scholarGenerate440(track,minutes,done,plans,date=new Date()){
 const all=scholarTopics440(track), reserved=new Set()
 // Existing future or current plans are stable, so avoid allocating the same unread topic twice.
 for(const [key,p] of Object.entries(plans))if(key.endsWith(':'+track)&&key.slice(0,10)>=scholarDay440(date))for(const id of p.topics)reserved.add(id)
 const remaining=all.filter(t=>done[t.id]!==true&&!reserved.has(t.id))
 const project=scholarProjects440.find(p=>p.track===track)
 const created={}
 for(let day=0;day<7;day++){
  const key=scholarDay440(date,day)+':'+track
  if(plans[key])continue
  created[key]={minutes,topics:remaining.splice(0,scholarCapacity440(minutes)).map(t=>t.id),project:project.id,practice:false}
 }
 return created
}
function scholarSummary440(model,done,track){
 const list=scholarTopics440(track),reviewed=list.filter(x=>done[x.id]===true).length
 const projects=scholarProjects440.filter(p=>p.track===track)
 return {reviewed,total:list.length,complete:projects.filter(p=>model.projects[p.id].tasks.every(Boolean)).length,projects:projects.length}
}
function scholarReport440(model,done,track,date=new Date()){
 const summary=scholarSummary440(model,done,track),all=new Map(scholarTopics440(track).map(x=>[x.id,x]))
 const lines=['# AXIOM Scholar study worksheet','',names[track],'Generated '+scholarDay440(date),'',summary.reviewed+' / '+summary.total+' curriculum topics reviewed (self-reported).','', '## Seven-day plan']
 for(let i=0;i<7;i++){
  const day=scholarDay440(date,i),p=model.plans[day+':'+track]
  lines.push('', '### '+day)
  if(!p){lines.push('No plan generated.');continue}
  lines.push('Estimated '+p.minutes+' min')
  for(const id of p.topics)lines.push('- ['+(done[id]===true?'x':' ')+'] '+all.get(id).name+' ('+all.get(id).chapter+')')
  lines.push('- ['+(p.practice?'x':' ')+'] Practice / review')
 }
 for(const project of scholarProjects440.filter(p=>p.track===track)){
  lines.push('','## '+project.title,project.brief)
  project.tasks.forEach((t,i)=>lines.push('- ['+(model.projects[project.id].tasks[i]?'x':' ')+'] '+t))
  lines.push('Rubric: '+project.rubric)
  // Exclude personal notes from shareable worksheets by design.
 }
 return lines.join('\n')+'\n'
}
function scholar440(){
 let model=scholarClean440(state.scholar440), track=model.track, selectedProject=scholarProjects440.find(p=>p.track===track).id
 const today=scholarDay440(), fmt=day=>new Date(day+'T12:00:00').toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})
 function persist(){state.scholar440=model;save()}
 app.innerHTML='<div class="wrap scholar440" id="scholar440"></div>'
 const root=$('#scholar440')
 function draw(){
  const summary=scholarSummary440(model,state.done,track),all=new Map(scholarTopics440(track).map(t=>[t.id,t])),percent=Math.round(100*summary.reviewed/summary.total)
  const plan=model.plans[today+':'+track],project=scholarProjects440.find(p=>p.id===selectedProject),record=model.projects[project.id]
  const week=Array.from({length:7},(_,i)=>{const day=scholarDay440(new Date(),i),p=model.plans[day+':'+track];return {day,p}})
  const planned=week.filter(x=>x.p).length
  root.innerHTML=`
   <section class="scholarHero"><div><small class="scholarEyebrow">SCHOLAR / STUDY WORKSPACE</small><h1>Build your<br>learning rhythm<span>.</span></h1><p>Turn the AXIOM curriculum into a weekly study plan, practical assignments and an honest record of what you have reviewed.</p><div class="scholarActions"><button class="primary" id="scholarGenerate">Generate 7-day plan</button><button id="scholarExport">Export worksheet ↓</button><button data-go="mentor">Adaptive review ↗</button><button data-go="architect">System design ↗</button><button data-go="tensor">Deep learning ↗</button><button data-go="career">Placement prep ↗</button></div></div><div class="scholarMeter"><div class="scholarRing" style="--pct:${percent}%" role="img" aria-label="${percent}% curriculum topics reviewed"><div><strong>${percent}%</strong><small>reviewed</small></div></div><strong>${summary.reviewed} of ${summary.total} topics</strong><small>Self-reported progress · not a mastery grade</small></div></section>
   <div class="scholarControls"><label>Learning path<select id="scholarTrack">${Object.entries(names).map(([id,n])=>`<option value="${id}" ${id===track?'selected':''}>${esc(n)}</option>`).join('')}</select></label><label>Daily study budget<select id="scholarMinutes">${scholarMinutes440.map(n=>`<option value="${n}" ${n===model.minutes?'selected':''}>${n} minutes</option>`).join('')}</select></label><div><small>Week of study</small><strong>${planned}/7 days planned</strong></div><div><small>Projects self-checked</small><strong>${summary.complete}/${summary.projects}</strong></div></div>
   <div class="scholarLayout"><section class="scholarPanel"><div class="scholarHeading"><div><small>TODAY · ${esc(fmt(today))}</small><h2>Study session</h2></div>${plan?`<small>${plan.minutes} min estimated</small>`:''}</div>
   ${plan?`<div class="scholarTopics">${plan.topics.map(id=>{const t=all.get(id);return `<div class="scholarTopic"><label><input type="checkbox" data-scholar-topic="${id}" ${state.done[id]===true?'checked':''}><span><strong>${esc(t.name)}</strong><small>${esc(t.chapter)}</small></span></label><button data-go="${t.route}">Open ↗</button></div>`}).join('')||'<p>No remaining unplanned topics for this session. Use the practice activity or revisit past topics.</p>'}
   <div class="scholarTopic"><label><input type="checkbox" id="scholarPractice" ${plan.practice?'checked':''}><span><strong>Practical review</strong><small>10 min · record an observation or review a concept</small></span></label><button data-go="${scholarProjects440.find(p=>p.id===plan.project).route}">Open lab ↗</button></div></div>`:'<p class="muted">Generate a plan to select the next unread topics and a practice activity. Existing plans will remain unchanged.</p>'}
   </section><section class="scholarPanel"><div class="scholarHeading"><div><small>NEXT SEVEN DAYS</small><h2>Your study calendar</h2></div></div><div class="scholarWeek">${week.map(({day,p})=>{const n=p?p.topics.filter(id=>state.done[id]===true).length+Number(p.practice):0;return `<div class="scholarDay ${day===today?'today':''}"><strong>${esc(fmt(day))}</strong><span>${p?`${n}/${p.topics.length+1} complete`:'Not planned'}</span>${p?`<progress aria-label="${esc(fmt(day))} completion" value="${n}" max="${p.topics.length+1}"></progress><small>${esc(p.topics.map(id=>all.get(id).name).join(' · ')||'Practice only')}</small>`:''}</div>`}).join('')}</div></section></div>
   <section class="scholarPanel scholarProject"><div class="scholarHeading"><div><small>PROJECT STUDIO</small><h2>Learn through evidence</h2></div><button data-go="${project.route}">Open related lab ↗</button></div><div class="scholarProjectChoices">${scholarProjects440.filter(p=>p.track===track).map(p=>`<button data-scholar-project="${p.id}" aria-pressed="${p.id===selectedProject}">${esc(p.title)}</button>`).join('')}</div><h3>${esc(project.title)}</h3><p>${esc(project.brief)}</p><div class="scholarProjectGrid"><div><h4>Assignment checklist</h4>${project.tasks.map((t,i)=>`<label class="scholarTask"><input type="checkbox" data-scholar-task="${i}" ${record.tasks[i]?'checked':''}><span>${esc(t)}</span></label>`).join('')}<p class="muted">Suggested rubric · ${esc(project.rubric)}</p></div><div><label for="scholarNotes">Private experiment notes</label><textarea id="scholarNotes" maxlength="2000" rows="5" placeholder="Record inputs, results, and what you learned…">${esc(record.notes)}</textarea><small>Saved on this device; omitted from the shareable worksheet. Project completion is self-assessed.</small></div></div></section><p class="scholarPrivacy">Local workspace · no account, classroom server or automatic grading. Study durations are estimates.</p>`
  $('#scholarTrack').onchange=e=>{track=model.track=e.target.value;selectedProject=scholarProjects440.find(p=>p.track===track).id;persist();draw();$('#scholarTrack').focus()}
  $('#scholarMinutes').onchange=e=>{model.minutes=Number(e.target.value);persist();draw();$('#scholarMinutes').focus()}
  $('#scholarGenerate').onclick=()=>{Object.assign(model.plans,scholarGenerate440(track,model.minutes,state.done,model.plans));model=scholarClean440(model);persist();draw();$('#scholarGenerate').focus();toast('Study plan saved. Existing days preserved.')}
  $('#scholarExport').onclick=()=>{const url=URL.createObjectURL(new Blob([scholarReport440(model,state.done,track)],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='AXIOM-Scholar-'+today+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  $$('[data-scholar-topic]',root).forEach(b=>b.onchange=()=>{const id=b.dataset.scholarTopic;state.done[id]=b.checked;persist();draw();root.querySelector('[data-scholar-topic="'+id+'"]')?.focus()})
  if(plan)$('#scholarPractice').onchange=e=>{plan.practice=e.target.checked;persist();draw();$('#scholarPractice').focus()}
  $$('[data-scholar-project]',root).forEach(b=>b.onclick=()=>{selectedProject=b.dataset.scholarProject;draw();root.querySelector('[data-scholar-project="'+selectedProject+'"]')?.focus()})
  $$('[data-scholar-task]',root).forEach(b=>b.onchange=()=>{const i=Number(b.dataset.scholarTask);record.tasks[i]=b.checked;persist();draw();root.querySelector('[data-scholar-task="'+i+'"]')?.focus()})
  $('#scholarNotes').oninput=e=>{record.notes=e.target.value.slice(0,2000);persist()}
 }
 draw()
}
