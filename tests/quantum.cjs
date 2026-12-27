const s=require('fs').readFileSync('index.html','utf8'),assert=require('assert').strict
const model=Function(s.slice(s.indexOf('function q37Model('),s.indexOf('function quantum37('))+';return q37Model')()
for(let seed=1;seed<=100;seed++){
 let p={seed,r:seed/51-1,angle:0},m=model(0,p)
 p.angle=m.theta*180/Math.PI;assert(Math.abs(model(0,p).kept-m.best)<1e-9)
 p.angle+=90;assert(Math.abs(model(0,p).kept+m.best-m.total)<1e-9)
}
for(let [span,t] of [[1,.682689492],[1.96,.95000421],[3,.997300204]])assert(Math.abs(model(1,{mu:0,mid:0,sd:1,span}).prob-t)<1e-8)
let p={mu:0,sd:2,n:25,level:1,count:40,seed:42},m=model(2,p)
assert.deepEqual(m,model(2,p));assert.equal(m.margin,2*model(2,{...p,n:100}).margin)
console.log('PCA, normal probability and coverage checks passed')
