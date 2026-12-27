const s=require('fs').readFileSync('index.html','utf8'),a=require('assert').strict
const [trace,race]=Function(s.slice(s.indexOf('function trace40('),s.indexOf('function singular40('))+';return [trace40,race40]')()
a.equal(trace('n = 5\ni = 0\np = 1\ni = i + 1\np = p * i\nif i < n goto 4').pop().vars.p,120)
a.throws(()=>trace('if 1 == 1 goto 1'),/500/)
a.throws(()=>trace('a = unknown'))
for(let kind of [0,1])for(let x of [[1,2,3],[5,4,3,2,1],[3,1,3,7,5]]){
let t=race(x,kind)
a.deepEqual(t.at(-1).a,x.slice().sort((a,b)=>a-b))
a.equal(t.at(-1).swaps,x.reduce((n,v,i)=>n+x.slice(i+1).filter(z=>z<v).length,0))
}
