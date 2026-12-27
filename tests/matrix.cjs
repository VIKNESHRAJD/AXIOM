const s=require('fs').readFileSync('index.html','utf8'),assert=require('assert').strict;
const [conv,seq,att]=Function(s.slice(s.indexOf('function m38conv('),s.indexOf('function matrix38('))+';return [m38conv,m38seq,m38att]')()
assert.deepEqual(conv(Array(36).fill(1),Array(9).fill(1)).map(v=>v.sum),Array(16).fill(9))
const close=(a,b)=>assert(Math.abs(a-b)<1e-10),sig=x=>1/(1+Math.exp(-x)),t=Math.tanh
close(seq('RNN',[1,0],.8,1)[1].h,t(.8*t(1)))
close(seq('LSTM',[1],.8,1)[0].h,sig(.6)*t(sig(1)*t(1)))
close(seq('GRU',[1],.8,1)[0].h,(1-sig(.5))*t(1))
for(const k of ['LSTM','GRU','RNN'])close(seq(k,[0,0],.8,1)[1].h,0)
for(const mask of [true,false]){
const a=att([[1,0],[0,1]],1,mask)
for(const r of a)close(r.weights.reduce((x,y)=>x+y),1)
if(mask)assert.deepEqual(a[0].out,[1,0])
else close(a[0].out[0],sig(1/Math.sqrt(2)))
}
console.log('Matrix passed')
