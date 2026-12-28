const assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process')
const start=fs.readFileSync('src/start.js','utf8')
const curriculum=JSON.parse(start.slice(start.indexOf('const curriculum=')+17,start.indexOf(';\nconst $=')))
const names={core:'Computer Science',data:'Data Science',ai:'AI Engineering'}
const code=['scholar','mentor','career'].map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n')
const f=Function('curriculum','names','recordOpen','topicKey',code+';return {careerRoles480,careerPrompts480,careerSQLSetup480,careerSQL480,careerClean480,careerEvidence480,careerPlan480,scholarTopics440}')(curriculum,names,x=>x!==null&&typeof x==='object'&&!Array.isArray(x),(m,g,i)=>m.id+':'+g+':'+i)
assert.equal(f.careerPrompts480.length,15)
for(const role of Object.keys(f.careerRoles480))for(const language of ['Python','C++']){
 const m=f.careerClean480({role,language}),source={done:{},arena34:{}}
 const r=f.careerRoles480[role],e=f.careerEvidence480(m,source)
 assert.equal(e.mockTotal,5);assert.equal(e.codingTotal,r.coding.length);assert.equal(e.coding,0)
 for(const i of r.coding)source.arena34['challenge'+i+language]={best:5,passed:true}
 const first=f.scholarTopics440(r.track)[0];source.done[first.id]=true
 const p=f.careerPrompts480.find(x=>x.role===role);m.answers[p.id]={draft:'A reasoned answer',revealed:true,checks:[true,false,true,false]}
 const after=f.careerEvidence480(m,source);assert.equal(after.coding,r.coding.length);assert.equal(after.reviewed,1);assert.equal(after.mock,1);assert.deepEqual(f.careerClean480(m),m)
 assert(f.careerPlan480(m,after).length<=5);assert(!f.careerPlan480(m,after).some(x=>x[0].startsWith('Solve')))
}
const bad=f.careerClean480({role:'__proto__',language:'bad',minutes:-1,answers:{p0:{draft:'',revealed:true,checks:[true,true,true,true]},p1:{draft:'x'.repeat(4000),revealed:true}}})
assert.equal(bad.role,'ds');assert.equal(bad.minutes,10);assert.equal(bad.answers.p0.revealed,false);assert.equal(bad.answers.p1.draft.length,3000)
const sql=cp.execFileSync('python3',['-c',`import sqlite3,json,sys
x=json.load(sys.stdin)
db=sqlite3.connect(':memory:')
db.executescript(x['setup'])
for t in x['tasks']:
 c=db.execute(t['solution'])
 rows=[' | '.join(d[0] for d in c.description)]+[' | '.join(str(v) for v in r) for r in c]
 assert '\\n'.join(rows)==t['expected'],(t,rows)
print('SQLite reference queries verified')`],{input:JSON.stringify({setup:f.careerSQLSetup480,tasks:f.careerSQL480}),encoding:'utf8'})
console.log(sql.trim())
console.log('CAREER: six role/language configurations, 15 rubric prompts, persisted evidence, guarded imports and three SQL fixtures passed')
