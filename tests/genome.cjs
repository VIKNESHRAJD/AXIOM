const fs=require('node:fs'),assert=require('node:assert/strict')
const data=fs.readFileSync('src/genome-data.js','utf8'),src=fs.readFileSync('src/genome.js','utf8')
const {skills,questions,projects,clean,evidence,rank,plan,pick,answer,due,project,options,date}=Function(data+'\n'+src+'\nreturn {skills:geSkills510,questions:geQuestions510,projects:geProjects510,clean:geClean510,evidence:geEvidence510,rank:geRank510,plan:gePlan510,pick:gePick510,answer:geAnswer510,due:geDue510,project:geProject510,options:geOptions510,date:geDate510}')()
const start=fs.readFileSync('src/start.js','utf8'),ui=fs.readFileSync('src/curriculum-ui.js','utf8')
const curr=Function(start.slice(start.indexOf('const curriculum='),start.indexOf('const $='))+'return curriculum')()
const labs=Function(ui.slice(ui.indexOf('const labs='),ui.indexOf('const labMeta='))+'return labs')()
const now=Date.parse('2026-12-29T10:00:00Z')
assert.equal(skills.length,24);assert.equal(questions.length,72);assert.equal(projects.length,6)
assert.equal(new Set(questions.map(v=>v.prompt)).size,72)
const chapterIds=Object.values(curr).flat().map(v=>v.id),mapped=skills.flatMap(s=>s.chapters)
assert.equal(mapped.length,chapterIds.length);assert.deepEqual(mapped.slice().sort(),chapterIds.slice().sort())
const skillIds=new Set(skills.map(s=>s.id)),allLabs=skills.flatMap(v=>v.labs)
assert.equal(skillIds.size,24);assert.equal(new Set(allLabs).size,allLabs.length);assert(allLabs.every(id=>Object.hasOwn(labs,id)))
// DFS: no cyclic prerequisite path.
function visit(id,stack=[]){assert(!stack.includes(id),'cycle');assert(skillIds.has(id));for(const dep of skills.find(s=>s.id===id).deps)visit(dep,[...stack,id])}
for(const s of skills)visit(s.id)
const catalog=[{route:'genome'},...Object.entries(curr).flatMap(([t,ms])=>ms.map(m=>({route:t+'/'+m.id}))),...Object.keys(labs).map(id=>({route:'lab/'+id})),...skills.map(s=>({route:s.practice})),...projects.flatMap(p=>p[4].map(v=>({route:v[1]})))]
const model=clean({},catalog,now),raw={done:{},verified:{}}
const e=evidence(model,raw,curr,now);assert.equal(e.reduce((n,s)=>n+s.topics.length,0),603)
assert(e.every(s=>s.reviewed===0&&s.passed===0&&s.answered===0))
raw.done[e[0].topics[0].id]=true;raw.verified[skills[0].labs[0]]=true
const updated=evidence(model,raw,curr,now);assert.equal(updated[0].reviewed,1);assert.equal(updated[0].passed,1)
for(const q of questions){
 assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert(!q.options.includes(q.prompt));assert(q.explanation.length>20)
 for(let a=0;a<3;a++){assert.deepEqual(options(q,a).slice().sort(),[0,1,2]);assert.notEqual(options(q,a)[0],options(q,a+1)[0])}
}
let q=pick(model,'code',now);assert(q)
const wrong=answer(model,q.id,1,now);assert(!wrong.ok);assert.equal(wrong.due,now)
assert.notEqual(pick(model,'code',now,q.id).id,q.id)
let result;for(let i=0;i<6;i++)result=answer(model,q.id,0,now+i)
assert(result.ok);assert.equal(model.answers[q.id].streak,5);assert.equal(model.answers[q.id].attempts,7)
assert(due(model.answers[q.id])>now);assert.equal(model.answers[q.id].correct,6)
assert.equal(answer(model,'invalid',0,now),null)
assert.equal(answer(model,q.id,9,now),null)
const dirty={goal:'bad',daily:100,answers:{'code:0':{last:now+1,attempts:1,correct:1,lastCorrect:true},'code:1':{last:now,attempts:3,correct:99,streak:50,lastCorrect:true},bad:{last:now,attempts:1}},projects:{scheduler:{checks:[true,1,false,true],note:'<script>'.repeat(1000)}}}
const cleaned=clean(dirty,catalog,now);assert.equal(cleaned.goal,'all');assert.equal(cleaned.daily,30);assert.deepEqual(Object.keys(cleaned.answers),['code:1']);assert.equal(cleaned.answers['code:1'].correct,3);assert.equal(cleaned.answers['code:1'].streak,3);assert.equal(cleaned.projects.scheduler.note.length,3000);assert.deepEqual(cleaned.projects.scheduler.checks,[true,false,false,true])
for(const goal of ['all','core','data','ai'])for(const days of [7,14])for(const daily of [15,30,45,60,90]){
 const m={...model,goal,days,daily},ev=evidence(m,raw,curr,now),p=plan(m,ev,raw,now)
 assert(p.tasks.length<=days*daily/15);assert.equal(new Set(p.tasks.map(t=>t.id)).size,p.tasks.length)
 assert(p.tasks.every(t=>goal==='all'||skills.find(s=>s.id===t.skill).track===goal))
 for(let d=0;d<days;d++)assert(p.tasks.filter(t=>t.day===d).length<=daily/15)
 assert.equal(clean({...m,plan:p},catalog,now).plan.tasks.length,p.tasks.length)
 assert.deepEqual(plan(m,ev,raw,now),p)
}
const p=plan(model,updated,raw,now);p.tasks.push({...p.tasks[0],route:'https://not-allowed.example',id:'x'});assert(clean({...model,plan:p},catalog,now).plan.tasks.every(t=>t.route!=='https://not-allowed.example'))
assert.equal(rank(updated,'data').length,8)
assert.equal(date(now).length,10)
let frames=0;for(let a=-180;a<=180;a+=15)for(let b=-60;b<=60;b+=15)for(const z of [.7,1,1.3]){const p=project(a,b,z);assert.equal(p.length,24);assert(p.every(v=>Number.isFinite(v.x)&&Number.isFinite(v.y)&&v.x>=0&&v.x<=100&&v.y>=0&&v.y<=100));frames++}
assert.notDeepEqual(project(0,0,1),project(90,0,1))
console.log('GENOME: '+mapped.length+' chapters, 603 topic IDs, 24 domains, 72 distinct questions, six projects, 40 sprint configurations and '+frames+' projected views passed.')
