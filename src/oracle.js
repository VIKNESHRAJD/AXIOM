// ORACLE. Only an explicit click on the local model button can initiate a request.
let oracleTransfer520=null;
const orCases520=[
 ['Checkout latency','A store doubles its replicas. Median latency falls, but the 99th percentile rises during cache expiry.','Which measurement best tests a simultaneous cache miss storm?',['Average daily order value','Database requests and cache misses around expiry','Total replica count alone'],1,'Align miss and database request timestamps. If both spike together, test staggered expiration with the same workload.','architect'],
 ['Audio classification','A classifier scores 98% on random clips but struggles on new recordings. Many clips come from one recording.','Which validation design tests generalization to unseen recordings?',['Split by recording before extracting clips','Shuffle clips again','Augment all clips before splitting'],0,'Clips from one recording can share environmental cues. Hold entire recordings out and report per-class results.','academia'],
 ['Retrieval quality','An assistant gives unsupported answers. In 40 of 50 failures the needed passage is absent from the top five.','What should the next experiment isolate?',['Response font size','Longer generated answers','Recall at five against judged passages'],2,'Evaluate the retrieval stage on fixed queries. Then evaluate generation with known relevant context to isolate remaining errors.','genome'],
 ['Scheduling fairness','A stream of short jobs delays a long request indefinitely.','Which change directly targets starvation?',['Keep reducing priority as jobs wait','Increase priority with waiting time','Delete long requests'],1,'Aging can give waiting jobs higher priority. Compare maximum waiting time and throughput under the same arrivals.','os'],
 ['Imbalanced alerts','Only 10 of 1,000 validation cases are positive. A model always returns negative.','What is its positive-class recall?',['0%','99%','100%'],0,'There are zero true positives and ten false negatives. Accuracy alone hides every missed positive.','lab/confusion'],
 ['Ablation review','A team changes both architecture and training budget. Its best run gains two points.','What makes the component comparison more informative?',['Use only the best seed','Change the test split for each run','Match budgets and seeds, varying one component'],2,'Keep preprocessing and evaluation fixed. Report paired differences across runs with uncertainty.','academia']
];
const orTabs520=['Tutor','Visual lab','Debug','Mock exam','Mistakes','Cases','Papers','Interviews'];
function orClean520(raw){
 const r=raw||{},papers=[],marks={},log=[];
 for(const p of Array.isArray(r.papers)?r.papers.slice(0,30):[])if(p&&typeof p.title==='string'&&p.title.trim())papers.push(Object.fromEntries(['title','citation','claim','method','result','limit','replicate'].map(k=>[k,typeof p[k]==='string'?p[k].slice(0,k==='title'?180:1500):''])));
 for(const p of careerPrompts480)if(Array.isArray(r.marks?.[p.id]))marks[p.id]=p.rubric.map((_,i)=>r.marks[p.id][i]===true);
 for(const a of Array.isArray(r.log)?r.log.slice(-300):[])if(a&&geQuestionsById510.has(a.id)&&[0,1,2].includes(a.pick)&&Number.isSafeInteger(a.time)&&a.time>=0)log.push({id:a.id,pick:a.pick,time:a.time});
 return {papers,marks,log};
}
function orExam520(g,m,track,size){
 const recent=new Map(m.log.map(x=>[x.id,x.pick]));
 const order=q=>recent.has(q.id)?(recent.get(q.id)===0?4:0):g.answers[q.id]?.lastCorrect===false?1:g.answers[q.id]?3:2;
 return geQuestions510.filter(q=>track==='all'||geById510.get(q.skill).track===track).sort((a,b)=>order(a)-order(b)||a.id.slice(-1)-b.id.slice(-1)).slice(0,size);
}
function orDebug520(msg){
 for(const [pattern,hint] of [[/indexerror|out of bounds|out of range/i,'Compare the final index with length − 1. Watch the index just before access.'],[/division by zero|zerodivision|divide by zero/i,'Watch the denominator and test the zero case before division.'],[/nameerror|undeclared|not declared|undefined/i,'Check spelling and where the variable first becomes visible.'],[/syntax|parse|indent/i,'Inspect the reported line and the line above it for indentation, delimiters and punctuation.'],[/output differs/i,'Compare the first and final watch frames. Check the loop boundary, initial value and formatting against expected output.'],[/stopped after/i,'Check whether each iteration advances toward the stopping condition.'],[/test passed/i,'This input passed. Try another boundary value and update expected output.']])if(pattern.test(msg))return hint;
 return 'Add a watch line inside the loop, then compare consecutive frames.';
}
function oracle520(){
 const m=orClean520(state.oracle520),g=geClean510(state.genome510,infCatalog500());
 const ev=geEvidence510(g,state,curriculum),rank=geRank510(ev,g.goal);
 let tab=0,skill=rank[0].id,exam=[],picks=[],pos=0,finished=false,caseId=0,paper=-1,role='swe',prompt=null,controller=null,visual=0,step=0;
 const persist=()=>{state.oracle520=m;save()};
 const btn=(id,label)=>'<button id="'+id+'">'+esc(label)+'</button>';
 const link=(r,t)=>'<button class="primary" data-go="'+esc(r)+'">'+esc(t)+' ↗</button>';
 const options=(rows,sel)=>rows.map(([k,v])=>'<option value="'+esc(k)+'" '+(k===sel?'selected':'')+'>'+esc(v)+'</option>').join('');
 const panel=(h,b)=>'<section class="gePanel510"><h2>'+esc(h)+'</h2>'+b+'</section>';
 const split=(a,b)=>'<div class="geSplit510">'+a+b+'</div>';
 const field=(id,label,body)=>'<label class="acField490"><span>'+esc(label)+'</span><select id="'+id+'">'+body+'</select></label>';
 const misses=()=>[...new Map(m.log.map(a=>[a.id,a])).values()].filter(a=>a.pick!==0).reverse();
 function tutor(){
  const s=ev.find(x=>x.id===skill),next=s.topics.find(t=>state.done[t.id]!==true);
  return split(panel('Your next lesson',field('orSkill','Skill domain',options(ev.map(x=>[x.id,x.title]),skill))+'<p>'+s.reviewed+' of '+s.topics.length+' topics reviewed · '+s.due+' GENOME reviews due</p><h3>'+esc(next?.name||'Review the practice exercises')+'</h3><p>'+esc(next?.chapter||s.title)+'</p><div class="infActions500">'+(next?link(next.route,'Study chapter'):'')+link(s.practice,'Practice')+btn('orDrill','Check this skill')+'</div><h3>Why this recommendation?</h3><p>Initial suggestions prioritize due reviews, unseen checkpoints and incomplete labs in your GENOME goal. Your latest ORACLE misses appear under Mistakes.</p>') ,
  panel('Explain a concept',field('orConcept','Choose a question',options(s.questions.map((q,i)=>[q.id,'Question '+(i+1)]),s.questions[0].id))+'<h3 id="orPrompt"></h3><div id="orExplain"></div><details><summary>Ask a local Ollama model</summary><p>Only the displayed question, explanation and your follow-up go to 127.0.0.1:11434. Model output can be wrong.</p><label class="acField490"><span>Installed model</span><input id="orModel" value="qwen2.5:3b" maxlength="100"></label><label class="acField490"><span>Follow-up</span><textarea id="orAsk" maxlength="900">Give a worked example and one common misconception.</textarea></label>'+btn('orSend','Send to local model')+'<p role="status" id="orReply"></p></details>'));
 }
 function visuals(){
  return panel('Explore a worked example',field('orVisual','Experiment',options([[0,'Binary search · find 13'],[1,'Mean squared error · fit a slope'],[2,'Softmax · attention weights']],visual))+'<div id="orPlot"></div><label class="acField490"><span id="orValue"></span><input type="range" id="orSlide" min="0" max="'+[2,40,80][visual]+'" value="'+step+'"></label><div class="infActions500">'+btn('orPrev','← Back')+btn('orNext','Step →')+'</div><p id="orMath" aria-live="polite"></p>');
 }
 function plot(){
  const x=step/10,values=[1,3,5,7,9,11,13,15],mid=[3,5,6][step],a=[1,2,3],y=[2,4,6],weights=[1,Math.exp(x/2),Math.exp(x)],sum=weights.reduce((u,v)=>u+v);
  let bars,labels,note;
  if(!visual){bars=values.map((_,i)=>i===mid?90:i<[0,4,6][step]?12:48);labels=values;note='Middle value '+values[mid]+(step===2?' equals 13. Found at index 6.':' is below 13. Discard it and everything to its left.');}
  else if(visual===1){bars=a.map((v,i)=>(v*x-y[i])**2);labels=bars.map(v=>v.toFixed(2));note='For x = 1, 2, 3 and targets 2, 4, 6, each bar is a squared residual. MSE = '+(bars.reduce((u,v)=>u+v)/3).toFixed(3);bars=bars.map(v=>v/36*100)}
  else{bars=weights.map(v=>100*v/sum);labels=bars.map(v=>v.toFixed(1)+'%');note='Scores [0, '+x/2+', '+x+']. Exponentiate each score and divide by the sum. Increasing the gap concentrates attention.'}
  $('#orPlot').innerHTML=bars.map((v,i)=>'<div><strong>'+labels[i]+'</strong><i style="height:'+v*1.7+'px;background:hsl('+(336+i*47)%360+',73%,58%)"></i><small>'+(visual?'Item '+(i+1):i)+'</small></div>').join('');
  $('#orValue').textContent=['Search step '+(step+1),'Slope '+x,'Maximum score '+x][visual];$('#orMath').textContent=note;
 }
 function debug(){return split(panel('Find the off-by-one error','<p>Compute the sum from 1 through n. For n = 5, the buggy loop returns 10 instead of 15. Run the starter, inspect the watch frames, edit the bound and run it again.</p><div class="infActions500">'+btn('orPy','Debug Python')+btn('orCpp','Debug C++')+'</div>'),panel('Trace your own code','<p>Use a line such as <code># @watch i total</code> in Python or <code>// @watch i total</code> in C++. Run code for a local diagnostic hint and a step-by-step trace. The built-in interpreters support a subset of each language.</p>'+link('nexus/compiler','Open compiler')))}
 function mock(){
  if(!exam.length)return panel('Personalized mock exam',field('orTrack','Discipline',options([['all','Mixed exam'],...Object.entries(names)],g.goal))+field('orSize','Questions',options([6,12,24].map(v=>[v,v]),6))+'<p>Uses GENOME questions. Earlier mistakes and unseen questions receive priority. Submit to see explanations. Unsubmitted answers last until you leave ORACLE.</p>'+btn('orStart','Start exam'));
  if(finished)return panel(picks.filter(v=>v===0).length+' / '+exam.length+' correct',btn('orNew','New exam')+exam.map((q,i)=>'<details class="geDay510" '+(picks[i]?'open':'')+'><summary>'+esc(q.prompt)+'</summary><p>Your response — '+esc(q.options[picks[i]])+'</p><strong>'+esc(q.options[0])+'</strong><p>'+esc(q.explanation)+'</p></details>').join(''));
  const q=exam[pos];return panel('Question '+(pos+1)+' of '+exam.length,'<h3>'+esc(q.prompt)+'</h3><div class="geAnswers510">'+geOptions510(q,m.log.length).map((i,j)=>'<button data-opick="'+i+'" aria-pressed="'+(picks[pos]===i)+'"><strong>'+String.fromCharCode(65+j)+'</strong><span>'+esc(q.options[i])+'</span></button>').join('')+'</div><div class="infActions500">'+(pos?btn('orBack','Previous'):'')+btn('orForward',pos===exam.length-1?'Submit exam':'Next')+'</div>');
 }
 function mistakes(){return panel('Unresolved exam mistakes',misses().map(a=>{const q=geQuestionsById510.get(a.id);return '<article class="infTile500"><small>'+esc(geById510.get(q.skill).title)+' · '+m.log.filter(v=>v.id===a.id&&v.pick!==0).length+' missed attempts</small><h3>'+esc(q.prompt)+'</h3><p>Selected — '+esc(q.options[a.pick])+'</p><strong>'+esc(q.options[0])+'</strong><p>'+esc(q.explanation)+'</p><button data-retry="'+q.id+'">Retry question</button></article>'}).join('')||'<p>No unresolved mistakes in the last 300 submitted responses.</p>'+btn('orNew','Prepare an exam'))}
 function cases(){const c=orCases520[caseId];return panel('Case conference',field('orCase','Scenario',options(orCases520.map((v,i)=>[i,v[0]]),caseId))+'<p>'+esc(c[1])+'</p><h3>'+esc(c[2])+'</h3><div class="geAnswers510">'+c[3].map((v,i)=>'<button data-casepick="'+i+'"><b>'+String.fromCharCode(65+i)+'</b><span>'+esc(v)+'</span></button>').join('')+'</div><p role="status" id="orCaseResult"></p>'+link(c[6],'Related workspace'))}
 const fields={title:'Paper title',citation:'Citation or DOI',claim:'Central claim',method:'Method and data',result:'Key result and page',limit:'Limitations',replicate:'Replication plan'};
 function papers(){return split(panel('Reading notebook',field('orPaper','Saved papers',options([[-1,'New paper'],...m.papers.map((p,i)=>[i,p.title])],paper))+Object.entries(fields).map(([k,label])=>'<label class="acField490"><span>'+label+'</span><textarea id="orp'+k+'" maxlength="'+(k==='title'?180:1500)+'">'+esc(m.papers[paper]?.[k]||'')+'</textarea></label>').join('')+btn('orSave','Save paper')+btn('orExport','Export notes')+'<p>Save before switching papers. Up to 30 local records.</p>'),panel('Compare evidence',m.papers.map(p=>'<article class="infTile500"><h3>'+esc(p.title)+'</h3>'+Object.entries(fields).slice(1).map(([k,l])=>'<strong>'+l+'</strong><p>'+esc(p[k])+'</p>').join('')+'</article>').join('')||'<p>Record the claims, methods and limitations of each paper here to compare them.</p>'))}
 function interview(){
  const rows=careerPrompts480.filter(p=>p.role===role),score=p=>m.marks[p.id]?.filter(Boolean).length??-1;
  if(!prompt)prompt=rows.sort((a,b)=>score(a)-score(b))[0];
  return panel('Interview rehearsal',field('orRole','Target role',options(Object.entries(careerRoles480).map(([k,v])=>[k,v.title]),role))+'<small>'+esc(prompt.topic)+'</small><h3>'+esc(prompt.prompt)+'</h3><label class="acField490"><span>Practice answer · temporary</span><textarea rows="5" id="orDraft"></textarea></label><details><summary>Reveal rubric and sample answer</summary><div class="acChecklist490">'+prompt.rubric.map((t,i)=>'<label><input type="checkbox" data-rub="'+i+'" '+(m.marks[prompt.id]?.[i]?'checked':'')+'>'+esc(t)+'</label>').join('')+'</div><p>'+esc(prompt.answer)+'</p>'+btn('orGrade','Save self-review and choose next')+'</details><p>Unattempted prompts come first, followed by your lowest self-ratings. Only the checklist is saved.</p>');
 }
 function draw(){
  controller?.abort();
  app.innerHTML='<div class="wrap genome510 oracle520"><section class="geHero510"><div><small>AXIOM V5.2.0 · ORACLE</small><h1>Study with <em>Oracle.</em></h1><p>Start with your next topic, test your understanding, then revisit the mistakes that matter.</p></div><div class="orLens" aria-hidden="true"></div></section><nav class="infTabs500">'+orTabs520.map((v,i)=>'<button data-otab="'+i+'" aria-pressed="'+(i===tab)+'">'+v+'</button>').join('')+'</nav>'+[tutor,visuals,debug,mock,mistakes,cases,papers,interview][tab]()+'</div>';
  const root=$('.oracle520'),on=(id,fn)=>{const el=$('#'+id);if(el)el.onclick=fn};
  root.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
   if(d.otab!==undefined){tab=+d.otab;draw()}
   if(d.opick!==undefined){picks[pos]=+d.opick;draw()}
   if(d.retry)start([geQuestionsById510.get(d.retry)]);
   if(d.casepick!==undefined){const c=orCases520[caseId];$('#orCaseResult').textContent=(+d.casepick===c[4]?'Correct. ':'Reconsider. ')+c[5]}
  };
  function start(rows){if(exam.length&&!finished&&picks.length&&!confirm('Replace the current exam?'))return;exam=rows;picks=[];finished=false;pos=0;tab=3;draw()}
  if(tab===0){
   $('#orSkill').onchange=e=>{skill=e.target.value;draw()};
   const explain=()=>{controller?.abort();const q=geQuestionsById510.get($('#orConcept').value);$('#orPrompt').textContent=q.prompt;$('#orExplain').textContent=q.options[0]+'. '+q.explanation;$('#orReply').textContent=''};
   $('#orConcept').onchange=explain;explain();on('orDrill',()=>start(ev.find(s=>s.id===skill).questions));
   on('orSend',async()=>{
    const out=$('#orReply'),send=$('#orSend'),q=geQuestionsById510.get($('#orConcept').value),ac=new AbortController();controller=ac;const timeout=setTimeout(()=>ac.abort(),60000);
    send.disabled=true;out.textContent='Waiting for local Ollama…';
    try{const res=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',credentials:'omit',redirect:'error',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({model:$('#orModel').value.trim(),stream:false,prompt:[q.prompt,q.explanation,$('#orAsk').value].join('\n')})});if(!res.ok)throw Error();const data=await res.json();if(typeof data.response!=='string')throw Error();if(!ac.signal.aborted)out.textContent=data.response.slice(0,8000)}
    catch{if($('#orConcept')?.value===q.id)out.textContent='Local model unavailable. Check the model name, service and browser origin permissions. The offline explanation remains available.'}
    finally{clearTimeout(timeout);send.disabled=false}
   });
  }
  if(tab===1){plot();$('#orVisual').onchange=e=>{visual=+e.target.value;step=0;draw()};const slider=$('#orSlide');slider.oninput=()=>{step=+slider.value;plot()};on('orPrev',()=>{slider.stepDown();slider.oninput()});on('orNext',()=>{slider.stepUp();slider.oninput()})}
  for(const [id,lang] of [['orPy','Python'],['orCpp','C++']])on(id,()=>{oracleTransfer520=lang;go('nexus/compiler')});
  on('orStart',()=>start(orExam520(g,m,$('#orTrack').value,+$('#orSize').value)));
  on('orNew',()=>{if(exam.length&&!finished&&picks.length&&!confirm('Discard this exam?'))return;exam=[];tab=3;draw()});
  on('orBack',()=>{pos--;draw()});
  on('orForward',()=>{if(picks[pos]===undefined)return toast('Choose an answer first');if(pos<exam.length-1)pos++;else{finished=true;m.log=m.log.concat(exam.map((q,i)=>({id:q.id,pick:picks[i],time:Date.now()}))).slice(-300);persist()}draw()});
  if(tab===5)$('#orCase').onchange=e=>{caseId=+e.target.value;draw()};
  if(tab===6)$('#orPaper').onchange=e=>{paper=+e.target.value;draw()};
  on('orSave',()=>{const p=Object.fromEntries(Object.keys(fields).map(k=>[k,$('#orp'+k).value.trim()]));if(!p.title)return toast('Enter a title');if(paper<0){if(m.papers.length>=30)return toast('Notebook full');paper=m.papers.length}m.papers[paper]=p;persist();draw()});
  on('orExport',()=>{const a=document.createElement('a');a.download='oracle-papers.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(m.papers,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
  if(tab===7)$('#orRole').onchange=e=>{role=e.target.value;prompt=null;draw()};
  on('orGrade',()=>{m.marks[prompt.id]=$$('[data-rub]').map(el=>el.checked);persist();const old=prompt;prompt=careerPrompts480.filter(p=>p.role===role&&p!==old).sort((a,b)=>(m.marks[a.id]?.filter(Boolean).length??-1)-(m.marks[b.id]?.filter(Boolean).length??-1))[0];draw()});
 }
 draw();cleanup=()=>controller?.abort();
}
