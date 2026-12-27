const a=require('assert').strict,s=require('fs').readFileSync('index.html','utf8')
const answer=Function(s.slice(s.indexOf('function cxAnswer'),s.indexOf('function cxClean'))+';return cxAnswer')()
let d=100,r
for(let span of [1,3,7,14,30,30]){
 r=answer(r,true,d);a.equal(r.due,d+span);a.equal(answer(r,true,d).due,r.due);d=r.due
}
r=answer(r,false,d);a.equal(r.level,0);a.equal(r.due,d+1)
console.log('Cortex intervals passed')
