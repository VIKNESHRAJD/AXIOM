const assert=require('node:assert/strict'),fs=require('node:fs')
const f=Function('recordOpen','names','scholarDay440',fs.readFileSync('src/mentor.js','utf8')+'\n'+fs.readFileSync('src/architect.js','utf8')+'\nreturn {mentorBank450,mentorClean450,mentorStats450,mentorPick450,mentorAnswer450,architectClean450,architectModel450,architectStep450,architectScenarios450}')
const {mentorBank450:bank,mentorClean450:clean,mentorStats450:stats,mentorPick450:pick,mentorAnswer450:answer,architectClean450:ac,architectModel450:sim,architectStep450:step,architectScenarios450:scenarios}=f(x=>x!==null&&typeof x==='object'&&!Array.isArray(x),{core:'CS',data:'DS',ai:'AI'},(date,offset=0)=>new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()+offset)).toISOString().slice(0,10))
const date=new Date(2026,11,28); assert.equal(bank.length,18)
for(const track of ['core','data','ai']){
 const m=clean({track}),seen=[]
 for(let i=0;i<6;i++){const q=pick(m,track,seen,date);assert(q&&!seen.includes(q.id));seen.push(q.id);assert.equal(answer(m,q.id,q.correct,date).interval,1)}
 assert.equal(pick(m,track,[],date),null)
 const tomorrow=new Date(2026,11,29);const q=pick(m,track,[],tomorrow);assert(q)
 assert.equal(answer(m,q.id,q.correct,tomorrow).interval,3)
 assert.equal(answer(m,q.id,(q.correct+1)%3,tomorrow).interval,0)
 assert.equal(pick(m,track,[],tomorrow).id,q.id)
 assert.deepEqual(clean(m),m);assert.equal(stats(m,track,date).reduce((n,s)=>n+s.coverage,0),6)
}
assert.equal(clean({track:'__proto__',records:{m0:{attempts:-2}}}).track,'core')
assert.equal(answer(clean({}),'m0',9,date),null)
for(const scenario of Object.keys(scenarios)){
 for(let api=1;api<=8;api++)for(let cache=0;cache<=4;cache++)for(const failed of [0,1]){
  const s=ac({scenario,api,cache,failed}),r=sim(s)
  assert(r.served>=0&&r.served<=s.rate)
  assert(r.dbLoad<=r.dbCap+1e-8&&r.cacheLoad<=r.cacheCap+1e-8&&r.served<=r.apiCap+1e-8)
  assert(Math.abs(r.served-r.hits-r.dbLoad)<1e-8)
  assert(Math.abs(r.backlog+r.served-s.rate)<1e-8)
  if(api===1&&failed)assert.equal(r.served,0)
  if(!cache)assert.equal(r.hits,0)
 }
}
const r=sim({rate:1000,api:4,db:1,read:100,hit:0,cache:0});assert.equal(r.served,250);assert.equal(r.backlog,750);assert.equal(r.bottleneck,'db')
const improved=sim({rate:1000,api:4,db:1,read:100,hit:90,cache:1});assert.equal(improved.served,1000)
assert.equal(ac({rate:Infinity,api:99}).api,8)
assert.equal(step(0,{rate:1000,api:4,db:1,read:100,hit:0,cache:0}),750)
assert.equal(step(750,{rate:100,api:4,db:4,read:100,hit:0,cache:0}),0)
assert.equal(step(2000,{rate:100,api:4,db:4,read:100,hit:0,cache:0}),1100)
console.log('MENTOR: all 18 questions and review scheduling; ARCHITECT: 240 scenario configurations, capacity conservation, failures and cache cases passed')
