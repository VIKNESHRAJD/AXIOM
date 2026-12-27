const s=require('fs').readFileSync('index.html','utf8'),assert=require('assert').strict
const run=Function(s.slice(s.indexOf('function orbitTrace('),s.indexOf('function orbit39('))+';return orbitTrace')()
assert.equal(run('Routing',8,false)[0].via,1)
assert.equal(run('Routing',9,false)[0].via,2)
assert.equal(run('Routing',1,true).length,13)
for(let alt of [false,true]){
assert.equal(run('CPU',5,alt).pop().mem,alt?6:16)
assert.equal(run('Paging',3,alt).pop().faults,alt?8:9)
assert.deepEqual(run('Scheduling',2,alt).pop().done,alt?[6,9,14,16]:[15,11,16,8])
}
