const assert=require('node:assert/strict'),s=require('fs').readFileSync('index.html','utf8')
let bank=Function(s.slice(s.indexOf('const arBank='),s.indexOf('function arView'))+';return arBank')()
let answers=[
 a=>a.find((x,i)=>a.indexOf(x)<i)??null,
 s=>{while(/\(\)|\[\]|\{\}/.test(s))s=s.replace(/\(\)|\[\]|\{\}/g,'');return !s},
 a=>a.map((_,i)=>a.slice(0,i+1).reduce((x,y)=>x+y,0)),
 a=>a.map(x=>Math.max(0,x)),
 a=>{a.sort((x,y)=>x-y);return a.length?(a[a.length>>1]+a[(a.length-1)>>1])/2:null},
 a=>a.length?Math.max(...a.flatMap((_,i)=>a.slice(i).map((_,j)=>a.slice(i,i+j+1).reduce((x,y)=>x+y)))):0,
 a=>+(a.filter(([x,y])=>x&&y).length/(a.filter(x=>x[1]).length||1)).toFixed(3),
 a=>a.sort((x,y)=>x[0]-y[0]).reduce((r,p)=>{if(r.length&&r.at(-1)[1]>=p[0])r.at(-1)[1]=Math.max(r.at(-1)[1],p[1]);else r.push(p);return r},[]),
 s=>{let z=0;for(let i=0;i<s.length;i++)for(let j=i+1;j<=s.length;j++)if(new Set(s.slice(i,j)).size===j-i)z=Math.max(z,j-i);return z},
 a=>a.map((_,i)=>a.reduce((p,x,j)=>i===j?p:p*x,1)),
 a=>{let d=[0],q=[0];for(let i of q)for(let j of a[i])if(d[j]==null){d[j]=d[i]+1;q.push(j)}return d[a.length-1]??-1},
 ([a,n])=>{let d=[0];for(let i=1;i<=n;i++)d[i]=1+Math.min(...a.filter(x=>x<=i).map(x=>d[i-x]));return isFinite(d[n])?d[n]:-1}
]
let out,self={},worker=Function('self','postMessage',s.slice(s.indexOf('function nxWorker()'),s.indexOf('function nxForge('))+';nxWorker()')(self,x=>out=x)
;(async()=>{for(let [i,b] of bank.entries()){await self.onmessage({data:{lang:'JavaScript',code:'const solve='+answers[i],input:'',tests:b[5].map(t=>t[0])}});assert.deepEqual(out.answers,b[5].map(t=>JSON.stringify(t[1])),b[1])}console.log('60 cases passed')})()
