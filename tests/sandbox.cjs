const s=require('fs').readFileSync('index.html','utf8'),assert=require('assert').strict;
const [gen,net]=Function(s.slice(s.indexOf('function nxGenerate'),s.indexOf('function nxSandbox'))+';return [nxGenerate,nxNet]')()
for(let shape of ['XOR','Rings','Clusters']){
 let rows=gen(shape,.14,42);assert.deepEqual(rows,gen(shape,.14,42))
 let m=net(8,42),train=rows.filter((_,i)=>i%5),val=rows.filter((_,i)=>i%5===0),loss=m.score(train)[1]
 for(let i=0;i<500;i++)m.step(train,.5)
 assert(m.score(train)[1]<loss);console.log(shape,m.score(val))
}
