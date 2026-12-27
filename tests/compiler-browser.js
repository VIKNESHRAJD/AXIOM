(async()=>{
 const q=s=>document.querySelector(s),click=s=>q(s).click()
 for(let lang of ['Python','C++']){
 let sel=q('.nxcode select');sel.value=lang;sel.onchange()
 for(let i of [0,1,2,3]){
 if(i<3)document.querySelectorAll('.examples43 button')[i].click()
 else{q('#nxstdin').value='4';q('#nxexpect').value='99'}
 click('#nxrun')
 while(q('#nxrun').disabled)await new Promise(r=>setTimeout(r,12))
 let log=q('#nxlog').textContent
 if(!log.startsWith(['15','720','21','3'][i]+'\n')||!log.includes(i===3?'Output differs':'Test passed'))throw Error(log)
 let scrub=q('#scrub43');scrub.value=scrub.max;scrub.oninput({target:scrub})
 console.error(lang,i,q('#memory43').textContent)
 }
 click('#history43 button:nth-child(2)')
 if(q('#nxstdin').value!=='8')throw Error('restore')
 }
 console.error('All runs passed')
})()
