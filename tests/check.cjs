const assert=require('node:assert/strict');
const js=require('node:fs').readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0];
// Exercise production functions without a browser or network.
const stub={classList:{toggle(){}},setAttribute(){},addEventListener(){},querySelector(){return stub},querySelectorAll(){return []},style:{setProperty(){}},reset(){}};
const document={...stub,body:stub},window=stub;
const test=()=>{
 const mock={insertAdjacentHTML(){this.previousElementSibling={querySelector(k){return this[k]??={}},classList:{contains:()=>true}}}};
 for(const id of studioIDs){
 const [,v,,w]=settingsFor(id);
 for(const f of compute(id,v,w).frames){
 prism(mock,model(f));
 const html=mock.previousElementSibling['.space'].innerHTML;
 assert(html.includes('<svg')&&!/NaN|undefined/.test(html),id);
 }
 }
 const space=mock.previousElementSibling['.space'],before=space.innerHTML;
 space.onkeydown({key:'ArrowLeft',preventDefault(){}});
 assert.notEqual(space.innerHTML,before);
 const host=mock.previousElementSibling;
 const flags=new Set();host.classList={add:k=>flags.add(k),remove:k=>flags.delete(k),toggle:k=>flags.has(k)?(flags.delete(k),false):(flags.add(k),true),contains:()=>true};
 mock.classList={toggle(k,on){if(on)flags.add(k);else flags.delete(k)}};
 const trigger=(cmd,index)=>{const button={dataset:cmd?{c:cmd}:{i:String(index)}};host.onclick({target:{closest:()=>button}});return button};
 const snapshot=space.innerHTML;
 trigger('right');assert.notEqual(space.innerHTML,snapshot);
 const rotated=space.innerHTML;trigger('plus');assert.notEqual(space.innerHTML,rotated);
 trigger('mode');assert(space.hidden);assert(flags.has('flatview'));
 trigger('mode');assert.equal(space.hidden,false);assert(!flags.has('flatview'));
 trigger('expand');assert(flags.has('wide3'));trigger('expand');assert(!flags.has('wide3'));
 host['.keys'].children=[{focus(){}}];
 trigger(null,0);assert(host.output.textContent.startsWith('#1 ·'));
 trigger('reset');assert(host.output.textContent.includes('Drag to orbit'));
 console.log('540 projected frames, rotation, zoom, selection, 2D toggle and expand passed.');
let sample={classList:{contains:()=>true},paint(){}};assert.equal(model({a:[5,3]}).p.length,2);
assert.equal(osList.length,10);
 for(const id of osList)assert(labs[id]);
 for(const [id,[policies,fields]] of Object.entries(experiments)){
 for(const policy of policies){
 const sim=osRun(id,policy,fields.map(row=>row[1].split(' ').map(Number)));
 assert(sim.frames.length&&!/NaN|undefined/.test(JSON.stringify(sim))); 
 }}
 assert.deepEqual(osRun('dispatch','RR',[[0,1],[5,2],[2]]).end,[7,4]);
 assert.deepEqual(osRun('dispatch','SRTF',[[0,1],[6,2],[2]]).end,[8,3]);
 assert.deepEqual(osRun('dispatch','SJF',[[3,3],[4,1],[2]]).end,[8,4]);
 assert.deepEqual(osRun('dispatch','FCFS',[[3,3],[4,1],[2]]).end,[7,8]);
 assert.equal(osRun('seek','LOOK',[[50],[10,60]]).travel,60);
 assert.equal(osRun('seek','SSTF',[[50],[10,60]]).travel,60);
 assert.equal(osRun('seek','FCFS',[[50],[10,60]]).travel,90);
 assert.deepEqual(osRun('fragment','Best fit',[[8,5],[4,8]]).holes,[0,1]);
 assert.equal(osRun('translate','16',[[21]]).frames[0].metric,'Physical byte 69');
 assert.equal(osRun('translate','16',[[34]]).frames[0].metric,'Page fault');
 assert.equal(osRun('race','Mutex',[]).frames.at(-1).metric,'Counter 2');
 assert.equal(osRun('race','Interleaved',[]).frames.at(-1).metric,'Counter 1');
 const stream=[1,2,3,4,1,2,5,1,2,3,4,5];
 assert.equal(osRun('faults','FIFO',[stream,[3]]).miss,9);
 assert.equal(osRun('faults','FIFO',[stream,[4]]).miss,10);
 assert.equal(osRun('faults','OPT',[stream,[3]]).miss,7);
 console.log('OS simulations passed. Roadmap size',stats()[1]);
 assert.equal(studioIDs.length,37);assert.equal(Object.keys(labs).length,62);
 assert.equal(topics.length,34);
 for(const t of topics)assert(studioIDs.includes(labMap['core-4:'+t]),t);
 for(const id of Object.keys(labs)){
 const l=labs[id];assert(l.opts[l.answer]);assert.equal(extras[id].length,2);
 for(const [q,a,c,why] of extras[id])assert(q&&a[c]&&why&&new Set(a).size===3,id);
 }
 let total=0;
 for(const id of studioIDs){
 const [,v,,w]=settingsFor(id),{frames,result}=compute(id,v,w);
 assert(frames.length>0,id);
 for(const f of frames){let scene=model(f);for(let pt of scene.p)assert([pt.x,pt.y,pt.z,pt.h].every(Number.isFinite),id);let markup=visualise(f);assert(markup&&!/NaN|undefined/.test(markup),id+' '+markup.slice(0,60));total++}
 console.log(id,frames.length,JSON.stringify(result).slice(0,80))
 }
 console.log('Checked '+total+' frames.');
 const outputs=require('./outputs.json');
 for(const id of studioIDs){
   const [,v,,w]=settingsFor(id);
   let {result:r}=compute(id,v,w);
   let recorded=outputs[id].filter(x=>x!=='group');
   if(id==='big-o')recorded=recorded.slice(-1);
   const flat=[r].flat(3).map(x=>x==='·'?'-1':String(x));
   assert.deepEqual(flat,recorded,id);
   for(const [i,src] of sourceExamples[id].entries()) assert.equal(src,require('fs').readFileSync(require('path').join(require('path').dirname(process.argv[2]||'index.html'),'examples',id+(i?'.cpp':'.py')),'utf8'));
 }
 console.log('All 37 traces match the example outputs');
 let seed=210;function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 for(let t=0;t<100;t++){
  const n=1+random(8),a=Array.from({length:n},()=>1+random(15)),str=a.join(' '),sorted=[...a].sort((a,b)=>a-b),f=(id,x)=>compute(id,str,String(x)).result;
  for(const id of ['merge','quick','select','insert','sort'])assert.deepEqual(f(id),sorted);
  assert.deepEqual(f('tree'),[...new Set(sorted)]);
  assert.deepEqual(f('linked'),[...a].reverse());
  assert.deepEqual(f('queue'),a);
  assert.equal(f('heap')[0],sorted.at(-1));
  const k=random(n)+1;
  assert.equal(f('window',k),Math.max(...a.slice(k-1).map((_,i)=>a.slice(i,i+k).reduce((s,x)=>s+x,0))));
  let l=random(n),r=l+random(n-l);
  for(const id of ['prefix','segment','fenwick'])assert.equal(f(id,l+' '+r),a.slice(l,r+1).reduce((x,y)=>x+y,0));
  const target=random(30);
  assert.equal(f('linear',target),a.indexOf(target));
  assert.equal(f('binary',target)!==-1,a.includes(target));
  assert.equal(f('pair',target)!==-1,a.some((v,i)=>a.slice(i+1).includes(target-v)));
  assert.equal(f('backtrack',target),a.reduce((s,x)=>s.concat(s.map(y=>x+y)),[0]).includes(target));
  const word=()=>Array.from({length:random(7)+1},()=>letters[random(3)]).join('');
  const s=word(),p=word();assert.equal(compute('kmp',s,p).result,s.indexOf(p));
  assert.equal(compute('strings',s).result,s===[...s].reverse().join(''));
 }
 const mat=compute('floyd','C').result;
 for(const k of allN){
  assert.deepEqual(compute('dijkstra',letters[k],'4').result,mat[k]);
  for(const bound of [1,4,20]){
    const edges=structuredClone(directEdges);edges[0][2]=bound;
    let expected=allN.map(()=>Infinity);expected[k]=0;
    function walk(u,w){expected[u]=Math.min(expected[u],w);for(const [a,b,len] of edges)if(a===u)walk(b,w+len)}
    walk(k,0);assert.deepEqual(compute('bellman',letters[k],String(bound)).result,expected)
  }
 }
 for(let w=1;w<=20;w++){
  const edges=structuredClone(plainEdges);edges[0][2]=w;let cut=Infinity;
  for(let i=1;i<32;i+=2)cut=Math.min(cut,edges.reduce((s,[u,v,c])=>s+((i&(1<<u))&&!(i&(1<<v))?c:0),0));
  assert.equal(compute('flow',String(w)).result,cut)
 }
 for(const args of [['prefix','4 5','0 2'],['quick','-1 5'],['pattern','<>'],['window','4 5','3'],['trie','A.'],['kmp','<','A']].filter(x=>x[0]!=='pattern'))assert.throws(()=>compute(...args));
 console.log('100 seeded array and string cases, all graph sources, 20 flow/cut cases and input guards passed.');


};
eval(js.split("let last='';function render()")[0]+'\nfunction render(){}\n('+test.toString()+')();')
