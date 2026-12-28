// Delegated pointer feedback works across rendered routes. Do not intercept navigation or gestures.
const lucidSurfaces481='.labcard,.track,.route,.lucidCard481,.careerMetric480,.atlas-detail,.level,.scholarPanel,.atlas-node,.infPanel500,.infTile500,.infMetric500,.infJourney500,.gePanel510,.geSkillCard510,.geMetric510,.geDay510'
function lucidPoint481(x,y,box){
 return [Math.max(0,Math.min(100,100*(x-box.left)/Math.max(1,box.width))),Math.max(0,Math.min(100,100*(y-box.top)/Math.max(1,box.height)))]
}
function lucidGlow481(el,x,y){
 if(!el)return
 if(Number.isFinite(x)&&Number.isFinite(y)&&typeof el.getBoundingClientRect==='function'){
  const [px,py]=lucidPoint481(x,y,el.getBoundingClientRect());el.style.setProperty('--lucid-x',px+'%');el.style.setProperty('--lucid-y',py+'%')
 }
 el.classList.add('lucidLit481');clearTimeout(el.lucidTimer481);el.lucidTimer481=setTimeout(()=>el.classList.remove('lucidLit481'),500)
}
document.addEventListener('pointerdown',e=>{
 const surface=e.target.closest?.(lucidSurfaces481),button=e.target.closest?.('button:not(:disabled),[role=button]')
 lucidGlow481(surface,e.clientX,e.clientY);if(button!==surface)lucidGlow481(button,e.clientX,e.clientY)
},{passive:true})
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 const el=e.target.closest?.(lucidSurfaces481);if(!el||typeof el.getBoundingClientRect!=='function')return
 const [px,py]=lucidPoint481(e.clientX,e.clientY,el.getBoundingClientRect());el.style.setProperty('--lucid-x',px+'%');el.style.setProperty('--lucid-y',py+'%')
},{passive:true})
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'&&e.key!==' ')return
 const button=e.target.closest?.('button:not(:disabled),[role=button]');if(button)lucidGlow481(button)
})
