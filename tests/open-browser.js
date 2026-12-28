// Use an isolated, disposable profile only.
async function openSuite(){
 const assert=(v,msg)=>{if(!v)throw Error(msg)}
 const q=s=>document.querySelector(s)
 const route=async path=>{
   location.hash='/'+path
   await new Promise(resolve=>setTimeout(resolve,120))
   assert(q('#app').textContent.length>10,path)
   assert(document.documentElement.scrollWidth<=innerWidth+3,'Overflow '+path+' '+document.documentElement.scrollWidth)
 }
 assert(q('#nxrun'),'Startup')
 for(let path of ['core','data','ai']){
   await route(path)
   let box=q('[data-topic]');assert(box,'Missing topic')
   let id=box.dataset.topic,prev=box.checked;box.click()
   assert(JSON.parse(localStorage.getItem('axiom-v1')).done[id]!==prev,'Saved checkbox')
 }
 await route('home')
 const images=[...document.querySelectorAll('img[data-photo]')]
 assert(images.length===3,'Expected three observations')
 for(const image of images){
   await image.decode()
   const credit=image.closest('article').querySelector('.webbCredit')
   assert(image.naturalWidth>0 && credit && credit.getBoundingClientRect().height>0,'Offline photo and visible credit')
   assert(credit.querySelector('a').href.includes('esawebb.org/images/'),'Official source attribution')
 }
 await route('scholar')
 const track=q('#scholarTrack')
 track.value='data';track.dispatchEvent(new Event('change'))
 q('#scholarMinutes').value='20';q('#scholarMinutes').dispatchEvent(new Event('change'))
 q('#scholarGenerate').click()
 assert(q('.scholarWeek').textContent.includes('complete'),'Week generated')
 const first=q('[data-scholar-topic]');assert(first,'Suggested topic')
 const topic=first.dataset.scholarTopic;first.click()
 assert(state.done[topic]===true,'Scholar updates shared curriculum')
 q('[data-scholar-task]').click()
 q('#scholarNotes').value='Private experiment evidence'
 q('#scholarNotes').dispatchEvent(new Event('input'))
 assert(JSON.parse(localStorage.getItem('axiom-v1')).scholar440.projects.statistics.notes==='Private experiment evidence','Scholar saved')
 await route('progress');await route('scholar')
 assert(q('#scholarTrack').value==='data'&&q('#scholarNotes').value==='Private experiment evidence','Scholar reopens saved state')
 assert(q('[data-scholar-topic="'+topic+'"]').checked,'Study topic remains checked')
 await route('mentor')
 assert(q('[data-mentor-answer]'),'Mentor question shown')
 q('[data-mentor-answer]').click()
 assert(q('.mentorFeedback450')&&JSON.parse(localStorage.getItem('axiom-v1')).mentor450.records.m0.attempts===1,'Mentor answer saved')
 q('#mentorNext').click()
 await route('architect')
 assert(q('.archTopology450'),'Topology shown')
 q('#archFailure').click()
 q('#archStep').click()
 assert(q('#archElapsed').textContent==='1s elapsed','Clock steps')
 assert(JSON.parse(localStorage.getItem('axiom-v1')).architect450.failed===1,'Failure saved')
 await route('mentor');await route('architect')
 assert(q('#archFailure').checked,'Design reopened')
 await route('tensor')
 for(const id of ['tokens','attention','conv','rnn','embedding','optim','ssm','decode']){
   q('[data-tensor-mode="'+id+'"]').click()
   assert(q('.tensorVisual470').textContent.length>10,'Tensor '+id)
   assert(document.documentElement.scrollWidth<=innerWidth+3,'Tensor overflow '+id)
 }
 q('#tensorSample').click()
 assert(JSON.parse(localStorage.getItem('axiom-v1')).tensor470.seed===1039,'Tensor saved sample seed')
 await route('mentor');await route('tensor')
 assert(q('[data-tensor-mode="decode"]').getAttribute('aria-pressed')==='true','Tensor reopens')
 await route('nexus/singularity')
 assert(q('#start41'),'Pulse route')
 await route('nexus/quantum')
 q('[data-mode37="2"]').click()
 assert(q('.nxread').textContent.includes('92.50%'),'CI')
 assert(q('#qcanvas').getAttribute('aria-label').includes('37'),'CI equivalent')
 const cells=[...document.querySelectorAll('#intervalOpen tbody td:last-child')]
 assert(cells.length===40&&cells.filter(c=>c.textContent==='No').length===3,'Interval table')
 await route('not-a-route')
 assert(q('#app').textContent.includes('Page not found'),'Missing route')
 await route('nexus/helix')
 assert(q('#land42'),'Landscape')
 await route('nexus/compiler')
 assert(q('.nxeditor textarea').getAttribute('aria-label'),'Accessible name')
 console.log('OPEN checks complete')
 return true
}
