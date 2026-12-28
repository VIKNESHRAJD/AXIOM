const assert=require('node:assert/strict'),fs=require('node:fs')
const code=fs.readFileSync('src/scholar.js','utf8')
const start=fs.readFileSync('src/start.js','utf8')
const curriculum=JSON.parse(start.slice(start.indexOf('const curriculum=')+17,start.indexOf(';\nconst $=')))
const names={core:'Computer Science',data:'Data Science',ai:'AI Engineering'}
const fn=Function('curriculum','names','recordOpen','topicKey',code+';return {scholarDay440,scholarTopics440,scholarClean440,scholarGenerate440,scholarSummary440,scholarReport440,scholarCapacity440,scholarProjects440}')(curriculum,names,x=>x!==null&&typeof x==='object'&&!Array.isArray(x),(m,g,i)=>m.id+':'+g+':'+i)
const {scholarDay440:day,scholarTopics440:topics,scholarClean440:clean,scholarGenerate440:generate,scholarSummary440:summary,scholarReport440:report,scholarCapacity440:capacity,scholarProjects440:projects}=fn
const date=new Date(2026,11,28,23,30)
assert.equal(day(date,4),'2027-01-01')
assert.equal(day(new Date(2028,1,28),1),'2028-02-29')
for(const [track,total] of [['core',308],['data',147],['ai',148]]){
 assert.equal(topics(track).length,total)
 for(const minutes of [20,40,60,90]){
  const done={[topics(track)[0].id]:true}
  const plan=generate(track,minutes,done,{},date)
  assert.equal(Object.keys(plan).length,7)
  const ids=Object.values(plan).flatMap(x=>x.topics)
  assert.equal(ids.length,7*capacity(minutes))
  assert.equal(new Set(ids).size,ids.length)
  assert(!ids.includes(topics(track)[0].id))
  assert.deepEqual(generate(track,minutes,done,plan,date),{})
  const next=generate(track,minutes,done,plan,new Date(2026,11,29))
  assert.equal(Object.keys(next).length,1)
  const future=Object.values(plan).slice(1).flatMap(x=>x.topics)
  assert(next['2027-01-04:'+track].topics.every(id=>!future.includes(id)))
  assert(next['2027-01-04:'+track].topics.includes(Object.values(plan)[0].topics[0]))
  const model=clean({track,minutes,plans:plan})
  assert.deepEqual(model.plans,plan)
  assert.equal(summary(model,done,track).reviewed,1)
  const p=projects.find(x=>x.track===track)
  model.projects[p.id].notes='private note must stay on device'
  model.projects[p.id].tasks=[true,true,true]
  assert.equal(summary(model,done,track).complete,1)
  const text=report(model,done,track,date)
  assert(text.includes('Seven-day plan')&&text.includes(p.title)&&!text.includes('private note'))
 }
}
const cleanBad=clean({track:'__proto__',minutes:-1,plans:{'2026-12-28:core':{minutes:20,topics:['bogus'],project:'systems'}},projects:{systems:{tasks:[true,'true',false],notes:'x'.repeat(3000)}}})
assert.equal(cleanBad.track,'core');assert.equal(cleanBad.minutes,40);assert.deepEqual(cleanBad.plans,{})
assert.deepEqual(cleanBad.projects.systems.tasks,[true,false,false]);assert.equal(cleanBad.projects.systems.notes.length,2000)
console.log('SCHOLAR: 12 study configurations, unique topic allocation, date rollover, preserved plans, project rubrics and private-note exclusion passed')
