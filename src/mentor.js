// Evidence from answered questions only; this is a local heuristic, not a proficiency certification.
const mentorBank450=[
 ['core','Complexity','What is the worst-case search cost of binary search on a sorted array?',['O(n)','O(log n)','O(n²)'],1,'Each comparison halves the search interval.','studio/binary'],
 ['core','Complexity','A hash table lookup has many keys with the same hash. What can happen?',['Lookup becomes slower','Every key disappears','Memory use becomes zero'],0,'Collisions can increase probe or chain lengths.','studio/hash'],
 ['core','Complexity','Which strategy preserves earliest arrival order?',['Stack','Heap ordered by priority','FIFO queue'],2,'A FIFO queue removes items in arrival order.','studio/queue'],
 ['core','Systems','What is the purpose of a virtual memory page table?',['Encrypt files','Map virtual pages to physical frames','Schedule network packets'],1,'The page table records address translation and access metadata.','os'],
 ['core','Systems','Which condition describes deadlock?',['A circular wait can prevent progress','All threads are idle by design','A CPU cache hit'],0,'Circular wait is one of the necessary Coffman conditions.','os'],
 ['core','Systems','Which protocol delivers an ordered reliable byte stream?',['UDP','IP','TCP'],2,'TCP provides reliability and ordering over IP.','core'],
 ['data','Statistics','What happens to standard error of the mean when sample size quadruples, all else fixed?',['Doubles','Halves','Stays fixed'],1,'Standard error is proportional to 1/√n.','nexus/quantum'],
 ['data','Statistics','What does 95% confidence describe in repeated sampling?',['About 95% of constructed intervals cover the true parameter','95% of observations equal the mean','The parameter moves randomly between intervals'],0,'Coverage is a property of the interval-producing procedure.','nexus/quantum'],
 ['data','Statistics','Which summary is usually more robust to an extreme outlier?',['Mean','Range','Median'],2,'The median depends on ordering rather than the magnitude of extremes.','nexus/quantum'],
 ['data','Model evaluation','When should a scaler be fitted for evaluation?',['On train and test combined','On training data only','On test labels'],1,'Fitting preprocessing on held-out data leaks information.','nexus/matrix'],
 ['data','Model evaluation','Which metric uses true positives divided by all predicted positives?',['Precision','Recall','Specificity'],0,'Precision measures correctness among positive predictions.','nexus/matrix'],
 ['data','Model evaluation','What indicates overfitting during training?',['Both losses decrease','Both losses remain high','Training loss falls while validation loss rises'],2,'The model improves on training data but generalizes worse.','nexus/sandbox'],
 ['ai','Neural networks','Why use nonlinear activations in hidden layers?',['To eliminate all gradients','To represent nonlinear functions','To guarantee zero loss'],1,'Without nonlinear activation, stacked affine layers remain affine.','nexus/helix'],
 ['ai','Neural networks','What does backpropagation compute?',['Gradients via the chain rule','The exact optimal parameters','Random class labels'],0,'Backpropagation propagates derivatives through the computation graph.','nexus/helix'],
 ['ai','Neural networks','What can an excessively large learning rate cause?',['Guaranteed convergence','More training examples','Overshooting or divergence'],2,'Updates may step past regions of lower loss.','nexus/sandbox'],
 ['ai','Deployment','Why measure latency percentiles rather than only the mean?',['They replace accuracy','They expose slow-tail requests','They always equal the mean'],1,'Tail latency describes the slower portion of served requests.','architect'],
 ['ai','Deployment','What is data drift?',['A change in input distribution','An increase in GPU memory capacity','A fixed learning rate'],0,'Input distributions can change after deployment.','architect'],
 ['ai','Deployment','What is a benefit of a canary deployment?',['No monitoring is needed','All clients must receive the new version','A small traffic fraction can test the new version'],2,'A canary limits exposure while monitoring a new rollout.','architect']
].map((a,i)=>({id:'m'+i,track:a[0],topic:a[1],question:a[2],options:a[3],correct:a[4],explain:a[5],route:a[6]}))
function mentorClean450(raw){
 const obj=recordOpen(raw)?raw:{},out={track:Object.hasOwn(names,obj.track)?obj.track:'core',records:{}}
 for(const q of mentorBank450){const r=recordOpen(obj.records)?obj.records[q.id]:null
  if(recordOpen(r)&&Number.isInteger(r.attempts)&&r.attempts>0&&r.attempts<=100000&&Number.isInteger(r.correct)&&r.correct>=0&&r.correct<=r.attempts&&Number.isInteger(r.streak)&&r.streak>=0&&r.streak<=r.correct&&/^\d{4}-\d{2}-\d{2}$/.test(r.due))out.records[q.id]={attempts:r.attempts,correct:r.correct,streak:r.streak,due:r.due}
 }
 return out
}
function mentorAnswer450(model,id,answer,date=new Date()){
 const q=mentorBank450.find(q=>q.id===id);if(!q||!Number.isInteger(answer)||answer<0||answer>=q.options.length) return null
 const old=model.records[id]||{attempts:0,correct:0,streak:0}; const hit=answer===q.correct,streak=hit?old.streak+1:0
 const interval=hit?[1,3,7,14][Math.min(streak-1,3)]:0
 model.records[id]={attempts:Math.min(100000,old.attempts+1),correct:Math.min(100000,old.correct+Number(hit)),streak:Math.min(100000,streak),due:scholarDay440(date,interval)}
 return {hit,interval}
}
function mentorStats450(model,track,date=new Date()){
 const list=mentorBank450.filter(q=>q.track===track),today=scholarDay440(date)
 return [...new Set(list.map(q=>q.topic))].map(topic=>{const qs=list.filter(q=>q.topic===topic),rs=qs.map(q=>model.records[q.id]).filter(Boolean), attempts=rs.reduce((n,r)=>n+r.attempts,0),correct=rs.reduce((n,r)=>n+r.correct,0)
 return {topic,attempts,correct,coverage:rs.length,total:qs.length,due:rs.filter(r=>r.due<=today).length,route:qs[0].route}})
}
function mentorPick450(model,track,seen=[],date=new Date()){
 const today=scholarDay440(date), stats=mentorStats450(model,track,date)
 const rank=q=>{const r=model.records[q.id];const s=stats.find(x=>x.topic===q.topic);return !r?200+(s.attempts?1-s.correct/s.attempts:0):r.due<=today?300+(1-r.correct/r.attempts)*50:-1}
 return mentorBank450.filter(q=>q.track===track&&!seen.includes(q.id)&&rank(q)>=0).sort((a,b)=>rank(b)-rank(a))[0]||null
}
function mentor450(){
 let model=mentorClean450(state.mentor450),seen=[],q=mentorPick450(model,model.track),feedback=null,choice=-1
 app.innerHTML='<div class="wrap scholar440 learning450" id="mentor450"></div>';const root=$('#mentor450')
 const persist=()=>{state.mentor450=model;save()}
 function draw(){
 const stats=mentorStats450(model,model.track),tested=stats.reduce((n,s)=>n+s.coverage,0),due=stats.reduce((n,s)=>n+s.due,0)
 root.innerHTML=`<section class="scholarHero learnHero450"><div><small class="scholarEyebrow">MENTOR / ADAPTIVE REVIEW</small><h1>Learn from<br>every answer<span>.</span></h1><p>Practice the questions you have not mastered, revisit due concepts and connect mistakes to interactive lessons.</p><div class="scholarActions"><button data-go="scholar">Study planner ↗</button><button data-go="architect">Architecture studio ↗</button></div></div><div class="learnScore450"><strong>${tested}/6</strong><small>Questions attempted in this track</small><strong>${due}</strong><small>Reviews due now</small></div></section>
 <div class="learnGrid450"><section class="scholarPanel"><label for="mentorTrack">Learning path</label><select id="mentorTrack">${Object.entries(names).map(([id,label])=>`<option value="${id}" ${id===model.track?'selected':''}>${esc(label)}</option>`).join('')}</select>
 ${q?`<p class="scholarEyebrow">${esc(q.topic)} · ${seen.length+1} this session</p><h2>${esc(q.question)}</h2><div class="mentorOptions450">${q.options.map((opt,i)=>`<button data-mentor-answer="${i}" ${feedback?'disabled':''} class="${feedback?(i===q.correct?'answerRight450':i===choice?'answerWrong450':''):''}"><b>${'ABC'[i]}</b> ${esc(opt)}</button>`).join('')}</div>${feedback?`<div class="mentorFeedback450" role="status"><strong>${feedback.hit?'Correct':'Not quite'}</strong><p>${esc(q.explain)}</p><small>${feedback.interval?'Review in '+feedback.interval+' day(s).':'Available for another review today.'}</small></div><div class="scholarActions"><button class="primary" id="mentorNext">Next question →</button><button data-go="${q.route}">Explore concept ↗</button></div>`:''}`:`<h2>Session complete</h2><p>All currently eligible questions have been seen. Incorrect answers can be reviewed again today; correct answers follow their revision schedule.</p><button class="primary" id="mentorRestart">Start another session</button>`}
 </section><section class="scholarPanel"><small class="scholarEyebrow">REVIEW PROFILE</small><h2>Where to focus</h2>${stats.map(s=>`<div class="mentorTopic450"><strong>${esc(s.topic)}</strong><span>${s.attempts?Math.round(100*s.correct/s.attempts)+'% answer accuracy':'Not assessed'}</span><progress max="100" value="${s.attempts?100*s.correct/s.attempts:0}" aria-label="${esc(s.topic)} answer accuracy"></progress><small>${s.coverage}/${s.total} questions tried · ${s.due} due</small><button data-go="${s.route}">Review topic ↗</button></div>`).join('')}<p class="muted">Based on a small curated question bank. These scores do not measure overall curriculum mastery.</p></section></div>`
 $('#mentorTrack').onchange=e=>{model.track=e.target.value;seen=[];feedback=null;choice=-1;q=mentorPick450(model,model.track);persist();draw();$('#mentorTrack').focus()}
 $$('[data-mentor-answer]',root).forEach(b=>b.onclick=()=>{if(feedback)return;choice=Number(b.dataset.mentorAnswer);feedback=mentorAnswer450(model,q.id,choice);persist();tone(feedback.hit?'success':'wrong');draw();$('#mentorNext').focus()})
 if($('#mentorNext'))$('#mentorNext').onclick=()=>{seen.push(q.id);q=mentorPick450(model,model.track,seen);feedback=null;choice=-1;draw();root.querySelector('[data-mentor-answer],#mentorRestart')?.focus()}
 if($('#mentorRestart'))$('#mentorRestart').onclick=()=>{seen=[];feedback=null;q=mentorPick450(model,model.track);draw();root.querySelector('[data-mentor-answer],#mentorRestart')?.focus()}
 }
 draw()
}
