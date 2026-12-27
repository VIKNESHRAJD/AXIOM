(()=>{
const q=s=>document.querySelector(s),hit=s=>q(s).click()
hit('#flow42');hit('#flow42')
for(let i=0;i<3;i++)hit('#step36')
q('#span42').value='6';q('#span42').onchange()
console.log(q('#legend42').textContent)
nexus('quantum')
let rows=[],ctx=q('#qcanvas').getContext('2d'),arc=ctx.arc
ctx.arc=function(x,y,...args){rows.push([x,y]);return arc.call(this,x,y,...args)}
hit('[data-mode37="2"]')
function verify(n){
if(rows.length!==n||rows.flat().some(x=>!Number.isFinite(x)))throw Error('Bad coordinates '+rows.length)
console.log(n+' intervals rendered',q('.nxread').textContent);rows=[]
}
verify(40);hit('#qaction');verify(40)
let cnt=q('#qfields').querySelectorAll('input')[4];cnt.value=100;cnt.dispatchEvent(new Event('input',{bubbles:true}));verify(100);hit('#qreset');verify(40)
})()
