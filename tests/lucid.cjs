const fs=require('node:fs'),assert=require('node:assert/strict')
const listeners={},styles={},classes=new Set()
let expiry
const card={style:{setProperty:(k,v)=>styles[k]=v},getBoundingClientRect:()=>({left:10,top:20,width:100,height:200}),classList:{add:v=>classes.add(v),remove:v=>classes.delete(v)},closest:()=>card}
const document={addEventListener:(name,fn)=>listeners[name]=fn}
const {point}=Function('document','setTimeout','clearTimeout',fs.readFileSync('src/lucid.js','utf8')+'\nreturn {point:lucidPoint481}')(document,fn=>{expiry=fn;return 1},()=>{})
assert.deepEqual(point(60,70,card.getBoundingClientRect()),[50,25])
assert.deepEqual(point(-10,500,card.getBoundingClientRect()),[0,100])
listeners.pointerdown({target:card,clientX:60,clientY:70,pointerType:'touch'})
assert.equal(styles['--lucid-x'],'50%');assert.equal(styles['--lucid-y'],'25%');assert(classes.has('lucidLit481'))
expiry();assert(!classes.has('lucidLit481'))
listeners.pointermove({target:card,clientX:110,clientY:220,pointerType:'mouse'})
assert.equal(styles['--lucid-x'],'100%')
listeners.keydown({target:card,key:'Enter'});assert(classes.has('lucidLit481'))
const ui=fs.readFileSync('src/curriculum-ui.js','utf8')
const group=Function(ui.slice(ui.indexOf('const lucidGroups481='),ui.indexOf('function lucidCard481'))+'return lucidGroups481')()
const ids=group.flatMap(g=>g[1].map(x=>x[0]))
assert.equal(ids.length,20);assert.equal(new Set(ids).size,20)
console.log('LUCID: 20 unique destinations, pointer position, touch glow, expiry and keyboard feedback passed.')
