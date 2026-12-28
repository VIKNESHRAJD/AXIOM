const fs = require('node:fs'),assert=require('node:assert/strict');
const nodes=new Map();
function item(s){
 if(!nodes.has(s)){
  const obj={value:'',textContent:'',hidden:false,style:{setProperty(){}},classList:{toggle(){},remove(){}},attrs:{},dataset:{},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(){},removeEventListener(){},scrollTo(){},querySelector:k=>k==='#field2'&&!nodes.has(k)?null:item(k),querySelectorAll:()=>[],focus(){},reset(){},get innerHTML(){return this.html||''},set innerHTML(v){
  this.html=v;
  if(s==='#app'){
   nodes.delete('#field0');nodes.delete('#field2');
   for(const [,n,a] of v.matchAll(/<input id="field([02])" value="([^"]*)"/g))item('#field'+n).value=a;
   if(v.includes('select id="field0"'))item('#field0').value='A';
  }
 }};
  nodes.set(s,obj)
 }
 return nodes.get(s)
}
const document=item('document'),window=item('window'),location={hash:'#/home'},localStorage={getItem(){return null},setItem(){}};
document.body=item('body');
const js=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0];
const exercise=()=>{
for(const hash of ['', '#', '#/']){location.hash=hash;render();assert($('#app').innerHTML.includes('Explore in<br>'))}
assert.equal(routePath480('#/career'),'career');assert.equal(routePath480('#/nexus/compiler'),'nexus/compiler');
location.hash='#/os';render();assert($('#app').innerHTML.includes('OS Studio'));
 for(const [id,[policies,fields]] of Object.entries(experiments)){
 fields.forEach((row,i)=>item('#osfield'+i).value=row[1]);
 location.hash='#/lab/'+id;render();
 assert($('#scene').innerHTML.includes('Step 1 /'),id);
 $('#forward').onclick();assert($('#scene').innerHTML.includes('Step 2 /'),id);
 $('#backstep').onclick();assert($('#scene').innerHTML.includes('Step 1 /'));
 if(fields.length){$('#osfield0').value='-3';$('#osapply').onclick();assert($('#lab-message').textContent.includes('Previous run retained'))}
 }
 for(const [k,v] of Object.entries({base:1,detect:90,falseRate:5,start:0,rate:.25,steps:1}))item('#s-'+k).value=v;
 location.hash='#/lab/bayes';render();assert($('#visual').innerHTML.includes('15.4%'));
 location.hash='#/lab/descent';render();assert($('#visual').innerHTML.includes('Loss 1.0000'));
 $('#finder').showModal=()=>{};findLesson();$('#findtext').value='page replacement';$('#findtext').oninput();assert($('#matches').innerHTML.includes('lab/faults'));
 console.log('OS controls, input guards, Bayes, gradient descent and search passed.');
 for(const id of studioIDs){
 location.hash='#/studio/'+id;render();
 assert($('#picture').innerHTML.length>50,id);assert($('#callout').innerHTML.includes('Step 01'));
 $('#more').onclick();$('#less').onclick();
 for(const tab of ['guide','check','notes','code']){
 $('#tabbar').onclick({target:{dataset:{tab}}});
 if(tab==='code')$('#language').onchange({target:{value:'1'}});
 if(tab==='notes')$('#dsnotes').oninput({target:{value:'Testing '+id}});
 if(tab==='check')$('#guide').onclick({target:{closest:()=>null,dataset:{pick:String(labs[id].answer)}}});
 assert($('#guide').innerHTML.length>50);
 }
 assert(state.verified[id]);
 }
 for(const [mode,size] of [['all',186],['dsa',10],['os',30],['core',168],['data',9],['ai',9]]){
 arena();
 const root=$('#arena');
 function hit(name,value){
 const el={dataset:{[name]:value},hasAttribute:n=>n==='data-'+name};
 root.onclick({target:{closest:()=>el}});
 }
 hit('mode',mode);
 for(let j=0;j<size;j++){hit('option','1');hit('next',true)}
 assert.equal(state.assessments[mode].total,size)
 }
 console.log('37 studio routes, tabs, next/previous controls, quiz saves and six assessment modes passed in the Node DOM stub.');
};
eval(js+'\n('+exercise.toString()+')()')
