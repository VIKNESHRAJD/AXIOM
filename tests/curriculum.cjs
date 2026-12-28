const fs=require('node:fs'),assert=require('node:assert/strict')
const start=fs.readFileSync('src/start.js','utf8')
const ui=fs.readFileSync('src/curriculum-ui.js','utf8')
const lessons=fs.readFileSync('src/lessons.js','utf8')
const extract=(s,a,b,name)=>Function(s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))+';return '+name)()
const curriculum=extract(start,'const curriculum=','const $=','curriculum')
const labs=extract(ui,'const labs=','const labMeta=','labs')
const extras=extract(lessons,'const extras=','function arena()','extras')
const expected={core:[23,308,3],data:[39,147,1],ai:[43,148,1]}
const norm=s=>s.trim().replace(/\s+/g,' ').toLowerCase()
const chapterIds=new Set(),topicIds=new Set();let qs=0
for(const [track,modules] of Object.entries(curriculum)){
 const [chapters,topics,groups]=expected[track]
 assert.equal(modules.length,chapters)
 let count=0
 for(const m of modules){
  assert(m.id.startsWith(track+'-')&&!chapterIds.has(m.id),m.id)
  chapterIds.add(m.id);assert(m.name.trim());assert.equal(m.groups.length,groups,m.id)
  const seen=new Set()
  for(const [g,list] of m.groups.entries()){
   assert(list.length>0)
   for(const [i,n] of list.entries()){
    assert(typeof n==='string'&&norm(n)&&!seen.has(norm(n)),m.id+': '+n)
    seen.add(norm(n));const key=m.id+':'+g+':'+i
    assert(!topicIds.has(key));topicIds.add(key);count++
   }
  }
 }
 assert.equal(count,topics,track)
}
function quiz(q,opts,answer,why,id){
 assert(typeof q==='string'&&norm(q),id)
 assert(Array.isArray(opts)&&opts.length>=2,id)
 assert.equal(new Set(opts.map(norm)).size,opts.length,id)
 assert(!opts.some(o=>!norm(o)||norm(o)===norm(q)),id)
 assert(Number.isInteger(answer)&&answer>=0&&answer<opts.length,id)
 assert(typeof why==='string'&&norm(why),id);qs++
}
for(const [id,l] of Object.entries(labs)){
 assert(Object.hasOwn(expected,l.track),id)
 for(const k of ['title','intro','concept','example','code'])assert(typeof l[k]==='string'&&l[k].trim(),id+': '+k)
 quiz(l.q,l.opts,l.answer,l.why,id)
}
for(const [id,questions] of Object.entries(extras)){
 assert(Object.hasOwn(labs,id),id)
 for(const [q,opts,answer,why] of questions)quiz(q,opts,answer,why,id)
}
assert.equal(topicIds.size,603)
console.log('EVIDENCE: '+chapterIds.size+' chapters, '+topicIds.size+' topic IDs, '+qs+' quiz contracts passed')
