const assert=require('node:assert/strict'),fs=require('node:fs')
const f=Function('recordOpen',fs.readFileSync('src/tensor.js','utf8')+';return {tensorBPE470,tensorAttention470,tensorConv470,tensorKernel470,tensorRNN470,tensorCos470,tensorEmbed470,tensorOpt470,tensorSSM470,tensorDecode470,tensorClean470}')(x=>x!==null&&typeof x==='object'&&!Array.isArray(x))
const close=(a,b,tol=1e-9)=>assert(Math.abs(a-b)<tol,a+' != '+b)
for(const text of ['','aaaaaa','data data data','你好 你好','😀😀😀','ab ab ab'])for(let n=0;n<=12;n++){const r=f.tensorBPE470(text,n);assert.equal(r.tokens.join(''),text.replace(/ /g,'▁'));assert(r.tokens.length<=Array.from(text).length)}
for(let count=2;count<=6;count++)for(const temp of [.2,1,3])for(const causal of [true,false])for(const head of [0,1]){
 const r=f.tensorAttention470(count,temp,causal,head)
 for(let i=0;i<count;i++){close(r.weights[i].reduce((a,b)=>a+b,0),1);for(let j=0;j<count;j++){assert(r.weights[i][j]>=0);if(causal&&j>i)assert.equal(r.weights[i][j],0);close(r.scores[i][j],r.v[i].reduce((a,b,k)=>a+b*r.v[j][k],0)/Math.sqrt(2))}
 for(let k=0;k<2;k++)close(r.output[i][k],r.weights[i].reduce((a,w,j)=>a+w*r.v[j][k],0))}
}
const ones=Array.from({length:7},()=>Array(7).fill(1))
assert.equal(f.tensorConv470(ones,f.tensorKernel470.edges,0,1)[0][0],0)
close(f.tensorConv470(ones,f.tensorKernel470.blur,0,1)[0][0],1)
for(const pad of [0,1])for(const stride of [1,2])for(const k of Object.values(f.tensorKernel470))assert.equal(f.tensorConv470(ones,k,pad,stride).length,Math.floor((7+2*pad-3)/stride)+1)
const seq=[.1,1,-.4,.05,1,-1,.2,.05]
for(const w of [-1.8,-.5,0,.8,1.6])for(const u of [.2,1,2]){
 const r=f.tensorRNN470(seq,w,u),eps=1e-5
 const ending=h=>{for(const x of seq)h=Math.tanh(w*h+u*x);return h}
 close(r.initialGradient,(ending(eps)-ending(-eps))/(2*eps),1e-5)
}
for(const a of f.tensorEmbed470){close(f.tensorCos470(a,a),1);for(const b of f.tensorEmbed470)close(f.tensorCos470(a,b),f.tensorCos470(b,a))}
const path=f.tensorOpt470(.1,'gd',30);assert(path.at(-1).loss<path[0].loss);assert(f.tensorOpt470(.32,'gd',30).at(-1).loss>path[0].loss)
for(const decay of [0,.5,1])for(const selective of [false,true]){const r=f.tensorSSM470(seq,decay,selective);r.forEach((v,i)=>{assert(v.gate>=0&&v.gate<=1);close(v.h,decay*(r[i-1]?.h||0)+v.gate*seq[i])})}
for(let k=1;k<=6;k++)for(const t of [.2,1,3])for(const seed of [0,42,9999]){const r=f.tensorDecode470(t,k,seed);close(r.p.reduce((a,b)=>a+b,0),1);assert(r.chosen<k);assert.deepEqual(r,f.tensorDecode470(t,k,seed));assert(r.p.slice(k).every(p=>p===0))}
assert.equal(f.tensorClean470({mode:'bad',temp:Infinity,head:5,kernel:'__proto__'}).mode,'attention')
assert.equal(f.tensorClean470({count:999}).count,6)
console.log('TENSOR: 78 token round trips, 60 attention configurations, 12 convolution shapes, 15 finite-difference RNN gradients, cosine symmetry, optimization, state recurrence and 54 seeded decoding cases passed')
