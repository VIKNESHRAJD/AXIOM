// Run only in an isolated test profile.
(()=>{
const q=s=>document.querySelector(s),hit=s=>q(s).click(),check=v=>{if(!v)throw Error('Pulse assertion failed')}
hit('[data-tab40="6"]')
const keys={core:['Breadth-first search','5','int& x','Second by 2 ms','HAVING','Logarithmically'],data:['75%','Median','Train on earlier dates and validate later','3','0.16','Training portion only'],ai:['4 × 4','1 through 3','1.7','15','Recall at 5','Overfitting']}
for(let track of Object.keys(keys)){
let sel=q('#goal40');sel.value=track;sel.dispatchEvent(new Event('change'))
for(let pass=0;pass<3;pass++){
hit(pass===0?'#start41':'#review41')
let found=new Set()
for(let i=0;i<6;i++){
let buttons=[...document.querySelectorAll('.opt41')],texts=buttons.map(b=>b.textContent.slice(1).trim()),prompt=q('#scene40 h2').textContent
check(new Set(texts).size===3&&!texts.includes(prompt))
let correct=texts.findIndex(x=>keys[track].includes(x));check(correct>=0);found.add(texts[correct])
if(prompt.startsWith('Training loss'))check(texts.includes('Perfect generalization')&&texts[correct]==='Overfitting')
buttons[(correct+pass+1)%3].click()
check(buttons[correct].classList.contains('good41')&&q('#score41').textContent===(pass===2?i+1:0)+' correct')
hit('#next41')
}
check(found.size===6&&q('#review41').disabled===(pass===2))
}
console.log(track+' passed')
}
})()
