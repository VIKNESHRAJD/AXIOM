const assert = require('node:assert/strict')
const html=require('fs').readFileSync('index.html','utf8')
const model=html.slice(html.indexOf('const NexusModel='),html.indexOf('function nxPaint('))
const [m,cat,build]=new Function(model+';return [NexusModel,nxCatalog,nxBuild]')()
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,[a,b].join(' vs '))
for(let x=-3;x<3.01;x+=.25)for(let y=-3;y<3.01;y+=.25){
 let [dx,dy]=m.grad(x,y),h=.00001
 near(dx,(m.f(x+h,y)-m.f(x-h,y))/(2*h))
 near(dy,(m.f(x,y+h)-m.f(x,y-h))/(2*h))
}
for(let id in cat){
 let p=Object.fromEntries(cat[id][3].map(([key,,v])=>[key,key==='arr'?v.split(' ').map(Number):v]))
 let a=build(id,p);assert.deepEqual(a,build(id,p));assert(a.length>1)
}
for(let arr of [[1,1],[5,3,4,2,1],[1,3,1,5,1],[3,2,2],[1,2,3]]){
 for(let name of ['Bubble','Selection']){
  let a=m.sorting(arr,name)
  assert.deepEqual(a.at(-1).a.map(z=>z.v),arr.slice().sort((a,b)=>a-b))
  assert.deepEqual(a[0].a.map(z=>z.v),arr)
 }
}
assert.equal(m.schedule([6,2],Infinity).at(-1).wait,6)
assert.equal(m.schedule([6,2],2).at(-1).wait,4)
assert.deepEqual(m.schedule([6,2],6),m.schedule([6,2],Infinity))
assert.equal(m.cache({arr:[0,1,16,0],block:4,slots:4}).at(-1).hits,1)
near(m.packet({size:1500,hops:4,speed:10,delay:4}).at(-1).time,20.8)
let z=m.matrix({x:1,y:2,a:2,b:1,c:0,d:-3}).at(-1)
assert.deepEqual([z.X,z.Y,z.det],[4,-6,-6])
let sample=m.sample({n:8,seed:42}).at(-1)
assert.equal(sample.counts.reduce((a,b)=>a+b),1000)
assert(Math.abs(sample.sd-1/Math.sqrt(96))<.01)
console.log('PASS: seven models, deterministic replay, 625 numerical gradient checks and reference cases')
