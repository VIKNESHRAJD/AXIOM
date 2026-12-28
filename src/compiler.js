function watch43(src,lang){
 return src.split('\n').map((line,i)=>{
 let m=line.match(/^(\s*)(#|\/\/)\s*@watch\s+([a-zA-Z_]\w*(?:\s+[a-zA-Z_]\w*)*)\s*$/)
 if(!m||m[2]!== (lang==='Python'?'#':'//'))return line
 let keys=m[3].trim().split(/\s+/),tag='"@@AX43 '+(i+1)+'"'
 return m[1]+(lang==='Python'?'print('+tag+', '+keys.map(k=>'"'+k+'=", '+k).join(', ')+')':'cout << '+tag+keys.map(k=>' << " '+k+'= " << '+k).join('')+' << endl;')
 }).join('\n')
}
function parse43(s){
 let frames=[],out=[]
 for(let line of s.split('\n')){
 let m=line.match(/^@@AX43 (\d+) (.*)$/)
 if(m)frames.push({line:+m[1],vars:m[2]});else out.push(line)
 }
 return {frames,out:out.join('\n').trim()}
}

function runtimePolicy432(lang,offlinePython=false){
  const origin=lang==='Python'&&!offlinePython?'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/':lang==='SQL'?'https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/':'';
  return "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob: "+origin+"; worker-src blob:; connect-src "+(origin||"'none'")+"; object-src 'none'; base-uri 'none'; form-action 'none'";
}
function nxForge(work,clean,studio=false){
 const career=!studio&&typeof careerSQLLaunch480!=='undefined'?careerSQLLaunch480:null;if(career)careerSQLLaunch480=null;
 let starters={
 JavaScript:['const values = input.trim().split(/\\s+/).map(Number);\nlet total = 0;\nfor (const value of values) {\n  total += value;\n}\nconsole.log(total);','3 5 8','16'],
 Python:['values = list(map(int, input().split()))\nprint(sum(values))','3 5 8','16'],
 'C++':['#include <iostream>\nusing namespace std;\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n    cout << a + b + c << endl;\n    return 0;\n}','3 5 8','16'],
 SQL:['CREATE TABLE scores (n INTEGER);\nINSERT INTO scores VALUES (3), (5), (8);\nSELECT SUM(n) AS total FROM scores;','','total\n16']
 };
 if(studio){
 starters={Python:['n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\n    # @watch i total\nprint(total)','5','15'],'C++':['#include <iostream>\nusing namespace std;\nint main() {\n    int n, total = 0;\n    cin >> n;\n    for (int i = 1; i <= n; i++) {\n        total += i;\n        // @watch i total\n    }\n    cout << total << endl;\n    return 0;\n}','5','15']}
 }else if(nxTransfer)starters.JavaScript=nxTransfer.sample;
 if(career)starters.SQL=[career.source,'',career.expected];
 work.innerHTML=`${nxTransfer?'<button style="margin-bottom:12px" data-go="nexus/'+nxTransfer.id+'">← Return to '+nxCatalog[nxTransfer.id][1]+'</button>':''}<div class="nxgrid"><section class="nxstage nxcode"><div class="nxcap"><select aria-label="Language">${Object.keys(starters).map(t=>`<option>${t}</option>`).join('')}</select><button id="nxexample">Reset example</button></div>
 <div class="nxeditor"><pre aria-hidden="true"></pre><textarea spellcheck="false" aria-label="Source code" maxlength="30000"></textarea></div>
 <div class="nxcap"><button id="nxrun">▶ Run code</button><button id="nxstop" disabled>Stop</button><button id="nxfile">Save source ↓</button></div></section>
 <aside class="nxside nxconsole"><small>Test case</small><label>Input<textarea id="nxstdin" maxlength="8000"></textarea></label><label>Expected output<textarea id="nxexpect" maxlength="2000"></textarea></label><small>Console</small><pre aria-live="polite" id="nxlog">Ready</pre></aside></div>
 <div class="nxnote"><p id="nxhelp"></p></div>`;
 const get=s=>$(s,work),editor=get('.nxeditor textarea'),hi=get('.nxeditor pre'),sel=get('select'),log=get('#nxlog'),run=get('#nxrun'),stop=get('#nxstop'),stdin=get('#nxstdin'),expect=get('#nxexpect');
 let lang,frame,timer,started,cppURL,drafts={};
 let runs43=[],current43,frames43=[],idx43=0
 function paint43(){
 let f=frames43[idx43],box=get('#memory43')
 box.textContent=""
 get('#scrub43').max=Math.max(0,frames43.length-1);get('#scrub43').value=idx43
 get('#position43').textContent=f?'Line '+f.line+' · '+(idx43+1)+' / '+frames43.length:'Run to capture values'
 for(let el of work.querySelectorAll('#trace43 button,#trace43 input'))el.disabled=!f
 if(!f)return
 let pairs=Array.from(f.vars.matchAll(/(\w+)= (.*?)(?= \w+= |$)/g)).slice(0,12)
 for(let [_,key,value] of pairs){
 let tile=document.createElement('div'),name=document.createElement('small'),v=document.createElement('strong')
 name.textContent=key;v.textContent=value;tile.append(name,v);box.append(tile)
 }
 }
 function trace43(text){
 let result=parse43(text);frames43=result.frames;idx43=0;paint43();return result.out
 }
 function archive43(msg){
 if(!current43)return
 let item={...current43,msg,frames:frames43};current43=null
 runs43.unshift(item);runs43.length=Math.min(8,runs43.length)
 let list=get('#history43');list.textContent=""
 runs43.forEach((r,i)=>{
 let b=document.createElement('button');b.textContent=r.lang+' · '+(r.msg.includes('Test passed ·')?'Passed':r.msg.includes('Output differs')?'Mismatch':r.msg.includes('Finished ·')?'Ran':'Check')+' · #'+(i+1)
 b.onclick=()=>{if(!run.disabled){if(editor.value!==r.code&&!confirm('Restore this run and replace the current editor contents?'))return;sel.value=r.lang;load(false);editor.value=r.code;stdin.value=r.input;expect.value=r.expected;highlight();log.textContent=r.msg;frames43=r.frames;idx43=0;paint43()}}
 list.append(b)
 })
 }
 if(studio){
 work.classList.add('desk43')
 let side=get('.nxconsole')
 side.insertAdjacentHTML('afterbegin','<div id="trace43"><small>Variable replay</small><p id="position43"></p><div id="memory43"></div><div class="row43"><button aria-label="Previous frame">←</button><input id="scrub43" aria-label="Trace frame" type="range" min="0"><button aria-label="Next frame">→</button></div></div>')
 work.insertAdjacentHTML('beforeend','<section class="nxstage" style="padding:20px"><small>Run history · last 8 in this workspace</small><div id="history43">Select a completed run to restore it.</div></section>')
 get('#scrub43').oninput=e=>{idx43=+e.target.value;paint43()}
 work.querySelectorAll('#trace43 button').forEach((b,i)=>b.onclick=()=>{idx43=Math.max(0,Math.min(frames43.length-1,idx43+(i?1:-1)));paint43()})
 editor.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run.click()}if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end');highlight()}})
 }

 function sync(){hi.scrollTop=editor.scrollTop;hi.scrollLeft=editor.scrollLeft}
 function highlight(){
  hi.innerHTML=esc(editor.value).replace(/\b(const|int|main|return|let|if|else|map|for|of|using|namespace|print|SELECT|INSERT|CREATE|FROM|AS|INTO|VALUES|TABLE|SUM|INTEGER|function|while|def|in|async|await|new|class|include)\b/g,'<b>$1</b>').replace(/\b(\d+)\b/g,'<i>$1</i>')+'\n';sync()
 }
 editor.oninput=highlight;editor.onscroll=sync;
 function finish(msg){
  clearTimeout(timer);if(cppURL){URL.revokeObjectURL(cppURL);cppURL=null}if(frame){frame.contentWindow?.postMessage('stop','*');frame.remove()}frame=null;stop.disabled=true;run.disabled=false;log.textContent=msg;if(studio){if(msg!=='Ready')get('#nxhelp').textContent=orDebug520(msg);archive43(msg);editor.readOnly=stdin.readOnly=expect.readOnly=sel.disabled=get("#nxexample").disabled=false}
 }
 function load(reset){
  if(lang&&!reset)drafts[lang]=[editor.value,stdin.value,expect.value];
  lang=sel.value;let data=!reset&&drafts[lang]||starters[lang];
  [editor.value,stdin.value,expect.value]=data;stdin.parentElement.hidden=lang==='SQL';highlight();finish('Ready');
  if(studio){frames43=[];paint43();get('#nxhelp').textContent=(lang==='Python'?'Python subset · Skulpt · # @watch i total':'C++ subset · JSCPP · // @watch i total (requires cout and endl in scope)')+' — Place watch comments on their own lines after assignments. Replay scalar values after running. Ctrl/⌘ + Enter runs your code. Use the expand icon for focus mode.';return}
  get('#nxhelp').textContent=(lang==='JavaScript'?'Use input for standard input and console.log for output. JavaScript runs locally.':({Python:'Python uses Pyodide.',SQL:'SQL uses a fresh in-memory SQLite database.', 'C++':'JSCPP interprets a teaching subset of C++. Full compiler features are unavailable.'})[lang]+' Requires internet to load the runtime.')+' Run only trusted code. Drafts last until you leave Forge. Execution stops after 4 seconds, excluding setup.'
 }
 sel.onchange=()=>load(false);get('#nxexample').onclick=()=>load(true);if(career)sel.value='SQL';load(true);
 if(career)work.insertAdjacentHTML('afterbegin','<button style="margin-bottom:12px" data-go="career">← Return to Career</button>');
 if(studio){
 let base=starters
 function sample43(py,cpp,n,answer){
 return {Python:['n = int(input())\n'+py,n,answer],'C++':['#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    '+cpp+'\n    return 0;\n}',n,answer]}
 }
 let samples=[base,
 sample43('product = 1\nfor i in range(1, n + 1):\n    product *= i\n    # @watch i product\nprint(product)','int product = 1;\n    for (int i = 1; i <= n; i++) {\n        product *= i;\n        // @watch i product\n    }\n    cout << product << endl;','6','720'),
 sample43('a = 0\nb = 1\nfor i in range(n):\n    temp = a + b\n    a = b\n    b = temp\n    # @watch i a b\nprint(a)','int a = 0, b = 1;\n    for (int i = 0; i < n; i++) {\n        int temp = a + b;\n        a = b;\n        b = temp;\n        // @watch i a b\n    }\n    cout << a << endl;','8','21')]
 let bar=document.createElement('div');bar.className='examples43';bar.innerHTML='<small>Examples</small>'
 ;['Sum 1…n','Factorial','Fibonacci'].forEach((title,i)=>{
 let b=document.createElement('button');b.textContent=title
 b.onclick=()=>{if(run.disabled)return;if(editor.value!==starters[lang][0]&&!confirm('Replace the current source with this example?'))return
 starters=samples[i];load(true);bar.querySelectorAll('button').forEach(el=>el.classList.toggle('active',el===b))}
 if(!i)b.className='active';bar.append(b)})
 work.prepend(bar)
 if(oracleTransfer520){
  sel.value=oracleTransfer520;oracleTransfer520=null;load(true);
  editor.value=editor.value.replace('n + 1','n').replace('i <= n','i < n');highlight();
  work.insertAdjacentHTML('afterbegin','<button data-go="oracle">Return to Oracle</button>')
 }
 }

 get('#nxfile').onclick=()=>{let a=document.createElement('a');a.download='axiom.'+({JavaScript:'js',Python:'py','C++':'cpp',SQL:'sql'})[lang];a.href=URL.createObjectURL(new Blob([editor.value],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
 stop.onclick=()=>finish('Stopped.');
 let expected,ready;
 function receive(e){
  if(!frame||e.source!==frame.contentWindow)return;
  let v=e.data;if(!v||typeof v!=='object')return;
  if(v.answers&&(!Array.isArray(v.answers)||v.answers.length!==5||v.answers.some(a=>typeof a!=='string'||a.length>500)))return;
  if(v.answers&&work.arListener)work.arListener(e);
  if(v.ready===true){if(ready)return;ready=true;log.textContent='Running…';clearTimeout(timer);started=performance.now();timer=setTimeout(()=>finish('Stopped after 4 seconds. Check your loops.'),4000);return}
  if(typeof v.error==='string'){v.error=v.error.slice(0,2000);v.log=typeof v.log==='string'?v.log.slice(0,32000):'';if(studio){v.log=trace43(String(v.log||''));v.error=String(v.error)+'\n'+(/nameerror|undefined|declared/i.test(v.error)?'Check variable spelling and scope.':/syntax|parse/i.test(v.error)?'Check punctuation, indentation and matching brackets.':/zero/i.test(v.error)?'Check the divisor before dividing.':'Check the input format and supported language features.')}finish((ready?'Program error':'Runtime unavailable. Check the connection or CDN access.')+'\n'+v.error+'\n'+(v.log||''));return}
  if(typeof v.log!=='string')return;
  let raw=v.log.slice(0,32000),out=studio?trace43(raw):raw.trim();finish((out||'(no output)')+'\n\n'+(expected?(out===expected?'Test passed':'Output differs from expected'):'Finished')+' · '+(performance.now()-started).toFixed(1)+' ms')
 }
 window.addEventListener('message',receive);
 run.onclick=()=>{
  stop.disabled=false;run.disabled=true;expected=expect.value.trim();ready=false;log.textContent='Loading runtime…';
  if(editor.value.length>30000||stdin.value.length>8000){finish('Source limit: 30,000 characters. Input limit: 8,000 characters.');return}
  let payload={lang,code:editor.value,input:stdin.value};if(studio){frames43=[];paint43();current43={...payload,expected};payload.studio=true;payload.code=watch43(payload.code,lang);editor.readOnly=stdin.readOnly=expect.readOnly=sel.disabled=get('#nxexample').disabled=true}
  if(get('#pick34'))payload.tests=arBank[+get('#pick34').value][5].map(t=>t[0]);
  const policy=runtimePolicy432(lang,!!(payload.tests||studio));
  if(payload.tests&&lang==='C++')payload.inputs=payload.tests.map(cppInput);
  if(lang==='C++'||lang==='Python'&&(payload.tests||studio))payload.cppSource=new TextDecoder().decode(Uint8Array.from(atob(lang==='C++'?cppBundle:skBundle),v=>v.charCodeAt(0)));
  let target=document.createElement('iframe');frame=target;target.hidden=true;target.setAttribute('sandbox','allow-scripts');
  const worker='('+nxWorker.toString()+')()';
  target.srcdoc=`<meta http-equiv="Content-Security-Policy" content="${policy}"><script type="text/javascript">
   let w,started=false,workerURL,cppURL;const stop=()=>{if(w)w.terminate();if(workerURL)URL.revokeObjectURL(workerURL);if(cppURL)URL.revokeObjectURL(cppURL)};onmessage=e=>{if(e.source!==parent)return;if(e.data==='stop'){stop();return}if(started)return;started=true;workerURL=URL.createObjectURL(new Blob([${JSON.stringify(worker)}],{type:'text/javascript'}));w=new Worker(workerURL);
   w.onmessage=e=>parent.postMessage(e.data,'*');w.onerror=e=>parent.postMessage({error:e.message||'Worker could not start'},'*');if(e.data.cppSource){e.data.cppURL=cppURL=URL.createObjectURL(new Blob([e.data.cppSource],{type:'text/javascript'}));delete e.data.cppSource}w.postMessage(e.data);setTimeout(stop,50000)}
   <\/script>`;
  target.onload=()=>{if(target===frame)target.contentWindow.postMessage(payload,'*')};
  work.append(target);timer=setTimeout(()=>finish('Runtime could not load within 45 seconds.'),45000)
 };
 clean.push(()=>{finish('');window.removeEventListener('message',receive)})
}

