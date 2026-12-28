function arView(work,clean){const career=typeof careerArenaLaunch480!=='undefined'?careerArenaLaunch480:null;if(career)careerArenaLaunch480=null;let language=career?.language==='C++'?'C++':'Python';
 let q=s=>work.querySelector(s),id=Number.isInteger(career?.id)&&career.id>=0&&career.id<arBank.length?career.id:0,start=0,watch,active=false,local=[],history=state.arena34||(state.arena34={});
 function mount(){
 local.splice(0).forEach(fn=>fn());nxTransfer=null;nxForge(work,local);
 const [level,title,task,hint,follow,cases]=arBank[id];let key='challenge'+id;
 let editor=q('.nxeditor textarea'),run=q('#nxrun'),log=q('#nxlog'),execute=run.onclick,base='function solve(input) {\n  // Return your answer here\n\n}',old=editor.oninput;
 q('#nxstdin').parentElement.hidden=true;q('#nxexpect').parentElement.hidden=true;
 q('.nxconsole small').textContent=level+' · JavaScript';
 q('.nxconsole small').insertAdjacentHTML('afterend','<h2 style="font-size:24px;letter-spacing:-.6px">'+title+'</h2><p>'+task+'</p><pre>Input   '+JSON.stringify(cases[0][0])+'\nReturn  '+JSON.stringify(cases[0][1])+'</pre><details><summary>Show hint</summary><p>'+hint+'</p></details><p>Interview follow-up · '+follow+'</p>');
 work.insertAdjacentHTML('afterbegin','<div class="arbar"><select id="pick34" aria-label="Challenge">'+arBank.map(([l,t],i)=>'<option value="'+i+'" '+(i===id?'selected':'')+'>'+l+' · '+t+'</option>').join('')+'</select><span id="count34"></span><button id="clock34">Start 15 min</button><button id="next34">Next →</button><button data-go="assessment">Quiz bank ↗</button></div>');
 function status(){q('#count34').textContent=arBank.filter((_,i)=>history['challenge'+i+(language==='JavaScript'?'':language)]?.passed).length+' / '+arBank.length+ ' solved · Best '+(history[key]?.best||0)+'/5'}
 let picker=q('.nxcode select');picker.querySelector('option:last-child').remove();
picker.value=language;
const original=picker.onchange;
const jsBase=base;
function setLanguage(){
 language=picker.value;
 key='challenge'+id+(language==='JavaScript'?'':language);
 let sample=cases[0][0],cpp=language==='C++',py=language==='Python';
 base=py?'def solve(input):\n    # Return your answer here\n    return None':cpp?cppStarter(id):jsBase;
 editor.value=history[key]?.draft??base;old();
 q('.nxconsole small').textContent=level+' · '+language;
 q('#nxhelp').textContent=(py?'Define solve(input). Return a Python number, bool, list or None. Arena uses offline Skulpt with a Python 3 teaching subset. Some imports and modern syntax are unavailable.':cpp?'Local JSCPP teaching interpreter. Use simple loops and arrays. Print one JSON value with cout, including brackets for arrays or lowercase true, false or null. No STL containers.':'Write solve(input) and return a JSON-compatible result.')+' Five tests · four seconds after loading. Only run trusted code.';
 q('.nxconsole pre').textContent='Input   '+JSON.stringify(sample)+'\nReturn  '+JSON.stringify(cases[0][1])+(cpp?'\nStandard input   '+cppInput(sample):'');
 q('#nxstdin').parentElement.hidden=true;q('#nxexpect').parentElement.hidden=true;q('#nxexpect').value='';log.textContent='Ready';status()
}
picker.onchange=()=>{original();setLanguage()};
original();setLanguage();

 editor.oninput=()=>{old();history[key]={...history[key],draft:editor.value};save()};
 q('#nxexample').textContent='Reset code';q('#nxexample').onclick=()=>{if(confirm('Replace this draft with starter code?')){editor.value=base;editor.oninput();log.textContent='Ready'}};
 
 run.textContent='▶ Run 5 tests';
 run.onclick=()=>{editor.readOnly=true;q('#nxexample').disabled=true;execute()};
 const listener=e=>{
 const frame=q('iframe');if(!frame||frame.contentWindow!==e.source||!Array.isArray(e.data?.answers))return;
 const results=e.data.answers;
 let score=0;let report=cases.map(([input,expected],i)=>{let ok=false;try{ok=JSON.stringify(JSON.parse(results[i]))===JSON.stringify(expected)}catch{}if(ok)score++;return (ok?'✓ ':'✕ ')+JSON.stringify(input)+(ok?'':'\nExpected '+JSON.stringify(expected)+' · Got '+String(results[i]).slice(0,120))}).join('\n');
 history[key]={...history[key],best:Math.max(history[key]?.best||0,score),passed:score===5||!!history[key]?.passed};save();status();tone(score===5?'success':'wrong');
 e.data.log=score+'/5 passed\n'+report;
 };
 work.arListener=listener;q('#nxexpect').value='';
 let observer=new MutationObserver(()=>{picker.disabled=run.disabled;editor.readOnly=run.disabled;q('#nxexample').disabled=run.disabled});
 observer.observe(run,{attributes:true,attributeFilter:['disabled']});
 local.push(()=>{observer.disconnect();work.arListener=null});
 q('#pick34').onchange=e=>{id=+e.target.value;mount()};q('#next34').onclick=()=>{id=(id+1)%arBank.length;mount()};
 function clock(){if(!active)return;let t=Math.max(0,Math.ceil((start-Date.now())/1000));q('#clock34').textContent=t?'End · '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'):'Time up · Retry';if(!t)active=false}
 q('#clock34').onclick=()=>{if(active){active=false;q('#clock34').textContent='Start 15 min'}else{start=Date.now()+900000;active=true;clock()}};
 clock();watch=setInterval(clock,1000);local.push(()=>clearInterval(watch))
 }
 mount();clean.push(()=>local.splice(0).forEach(fn=>fn()))
}

