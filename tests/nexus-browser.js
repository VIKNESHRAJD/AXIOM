// Load after the app in a test copy only. Run with console open.
(async()=>{
 const wait=t=>new Promise(resolve=>setTimeout(resolve,t));
 const check=(v,label)=>{if(!v)throw Error(label)};
 async function until(fn,label){for(let j=0;j<300;j++){if(fn())return;await wait(20)}throw Error(label)}
 const click=s=>document.querySelector(s).click(), log=()=>document.querySelector('#nxlog').textContent;
 for(let id of Object.keys(nxCatalog)){
   go('nexus/'+id);await until(()=>document.querySelector('.nx h1')?.textContent===nxCatalog[id][1],id);
   click('#nx-start');let first=document.querySelector('#nx-table').textContent;click('#nx-next');
   let second=document.querySelector('#nx-table').textContent;check(first!==second,id+' step failed');
   click('#nx-prev');check(document.querySelector('#nx-table').textContent===first,id+' rewind failed');
   click('#nx-next');check(document.querySelector('#nx-table').textContent===second,id+' replay failed');
   click('#nx-send');await until(()=>document.querySelector('#nxrun'),'missing editor');
   click('#nxrun');await until(()=>document.querySelector('#nxrun').disabled===false,'running '+id);
   check(log().includes('Test passed'),id+' in Forge '+log().slice(-150));
   click('#nxwork [data-go]');await until(()=>document.querySelector('#nx-table'),'return to lab');
   check(document.querySelector('#nx-table').textContent===second,id+' lost step');
   console.error('PASS '+id);
 }
 go('nexus/forge');await until(()=>document.querySelector('#nxrun'),'editor');
 const editor=document.querySelector('.nxeditor textarea');
 editor.value='console.log(6 * 7)';click('#nxrun');await until(()=>log().includes('42'),'actual JS');
 editor.value='while(true){}';click('#nxrun');await until(()=>log().includes('Stopped after'),'timeout');
 console.error('PASS execution, timeout, all experiments and replay');
})().catch(e=>console.error('FAIL '+e.message))
