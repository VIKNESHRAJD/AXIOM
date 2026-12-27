const s=require('fs').readFileSync('index.html','utf8'),assert=require('assert').strict
const net=Function(s.slice(s.indexOf('function nn36('),s.indexOf('function neuron36('))+';return nn36')()
for(let gate of [0,1,2]){
 let rows=[[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>[x,y,[x^y,x&y,x|y][gate]])
 let m=net([2,5,4,1]),g=m.batch(rows).g,h=1e-5
 m.W.forEach((l,i)=>l.forEach((w,j)=>w.forEach((v,k)=>{w[k]=v+h;let a=m.batch(rows).loss;w[k]=v-h;let b=m.batch(rows).loss;w[k]=v;assert(Math.abs((a-b)/(2*h)-g[i][j][k])<1e-6)})))
 for(let i=0;i<500;i++)m.apply(m.batch(rows).g,.5)
 assert(m.batch(rows).t.every((r,i)=>Number(r.p>=.5)===rows[i][2]))
}
console.log('132 gradient checks and 3 gate fits passed')
