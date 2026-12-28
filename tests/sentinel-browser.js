(async()=>{
 const q=s=>document.querySelector(s)
 const sel=q('.nxcode select')
 sel.value='JavaScript';sel.onchange()
 q('.nxcode textarea').value='console.log("Offline JavaScript")'
 q('#nxexpect').value='Offline JavaScript'
 q('#nxrun').click()
 const frame=q('iframe')
 if(!frame||frame.getAttribute('sandbox')!=='allow-scripts'||!frame.srcdoc.includes("connect-src 'none'"))throw Error('Incorrect offline sandbox policy')
 const deadline=Date.now()+12000
 while(q('#nxrun').disabled&&Date.now()<deadline)await new Promise(r=>setTimeout(r,25))
 if(!q('#nxlog').textContent.includes('Test passed'))throw Error(q('#nxlog').textContent)
 if(q('iframe'))throw Error('Worker frame was not removed')
 console.log('SENTINEL: offline JavaScript completed and sandbox removed')
})()
