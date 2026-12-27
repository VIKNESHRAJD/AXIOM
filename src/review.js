function cxView(work,clean){
 const cards=cxCards();state.cortex=cxClean(state.cortex);
 let filter='all',choice=null,current,day=cxDay(),prefs=state.cortexPrefs||{};
 let goal=[5,10,15].includes(prefs.goal)?prefs.goal:5;
 const q=s=>work.querySelector(s),a=state.cortex;
 function render(){
 day=cxDay();
 const group=cards.filter(c=>filter==='all'||filter===c.track),reviewed=cards.filter(c=>a[c.id]?.last===day),due=group.filter(c=>a[c.id]?.due<=day).sort((x,y)=>a[x.id].due-a[y.id].due||a[x.id].level-a[y.id].level);
 const fresh=group.filter(c=>!a[c.id]).sort((x,y)=>rank(x)-rank(y));
 function rank(c){return state.bookmarks[c.lab]?0:state.verified[c.lab]?1:state.recent===c.lab?2:3}
 const next=due[0]||fresh[0];
 if(choice===null)current=next;
 const c=current,done=reviewed.length,ok=reviewed.filter(x=>a[x.id].level).length;
 let streak=0,days=new Set(Object.keys(state.cxLog||{}).map(Number));
 for(let i=days.has(day)?day:day-1;days.has(i);i--)streak++;
 const missed=group.filter(v=>a[v.id]?.level===0),weak=[...new Set(missed.map(v=>v.lab))];
 let forecast=Array.from({length:7},(_,j)=>group.filter(v=>a[v.id]?.due===day+j+1).length);
 let hint=c?(choice!==null?'Answer review':a[c.id]?a[c.id].level===0?'Revisit a missed question':'Scheduled review':rank(c)===0?'From a bookmark':rank(c)===1?'From a passed lab':rank(c)===2?'Recently opened':'New question'):'Queue complete';
 work.innerHTML=`<div class="nxgrid"><section class="nxstage cxstage"><div class="nxcap"><select id="track33" aria-label="Study track">${Object.entries({all:'All tracks',...names}).map(([k,t])=>'<option value="'+k+'" '+(filter===k?'selected':'')+'>'+esc(t)+'</option>').join('')}</select><button data-go="assessment">Arena →</button></div>
 <div class="cxcard"><small>${hint}</small>${c?`<p>${esc(names[c.track])} / ${esc(c.title)}</p><h2>${esc(c.q)}</h2>
 ${c.opts.map((v,i)=>`<button class="cxopt ${choice===null?'':i===c.correct?'cxgood':i===choice?'cxmiss':''}" data-pick="${i}" ${choice===null?'':'disabled'}><b>${String.fromCharCode(65+i)}</b> ${esc(v)} ${choice!==null&&i===c.correct?' ✓':''}</button>`).join('')}
 ${choice===null?'':`<div role="status"><p><b>${choice===c.correct?'Correct.':'Review this one.'}</b> ${esc(c.why)}</p><small>Next review in ${a[c.id].due-day} day(s)</small></div><button id="next33">${next?'Next question →':'Finish'}</button>`} <button data-go="lab/${c.lab}">Open lesson ↗</button>`:'<h2>All caught up</h2><p>Try another track or revisit a lesson below.</p>'}</div></section>
 <aside class="nxside cxside"><small>Daily goal · all tracks</small><h2>${done} / ${goal}</h2><progress max="${goal}" value="${done}" style="width:100%;accent-color:#ff598d"></progress><p>${done>=goal?'Goal reached. ':''}${ok} correct on latest attempts · ${streak} day streak</p>
 <label>Questions per day <select id="goal33">${[5,10,15].map(g=>'<option '+(goal===g?'selected':'')+'>'+g+'</option>').join('')}</select></label>
 <small>Selected track</small><p>${due.length} due now · ${fresh.length} unseen · ${missed.length} to revisit</p>
 <small>Upcoming reviews</small><div class="cxbars">${forecast.map((v,i)=>'<div>'+v+'<i style="height:'+Math.max(2,64*v/Math.max(1,...forecast))+'px;background:'+nxColors[i]+'"></i>'+new Date((day+i+1)*86400000).toLocaleDateString('en',{weekday:'short',timeZone:'UTC'})+'</div>').join('')}</div>
 <p>Missed answers return tomorrow. Correct answers advance through 1, 3, 7, 14 and 30 days.</p></aside></div>
 <div class="nxnote"><div><small>Focus lessons</small><p>${weak.length?'These lessons contain questions you last answered incorrectly.':'No unresolved mistakes in this track. Due questions come first, followed by bookmarks and passed labs.'}</p>${weak.map(id=>'<button data-go="lab/'+id+'">'+esc(labs[id].title)+' ↗</button>').join(' ')}</div></div>`;
 q('#track33').onchange=e=>{filter=e.target.value;choice=null;render()};
 q('#goal33').onchange=e=>{goal=+e.target.value;state.cortexPrefs={goal};save();render()};
 work.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{if(choice!==null)return;choice=+b.dataset.pick;let right=choice===c.correct;cxRecord(c.id,right);tone(right?'success':'wrong');render()});
 if(q('#next33'))q('#next33').onclick=()=>{choice=null;render()}
 }
 render();let timer=setInterval(()=>{if(day!==cxDay()){choice=null;render()}},30000);clean.push(()=>clearInterval(timer))
}

const arBank=[
['Genesis','First duplicate','Return the first number encountered twice, or null if none repeats.','Keep a Set of previously seen numbers.','How would a stream change the memory requirement?',[[[2,5,5,2],5],[[],null],[[0,0],0],[[3,4],null],[[-3,1,-3],-3]]],
['Genesis','Balanced brackets','Return true for correctly nested strings of (), [] and {}. The empty string is balanced.','Push opening brackets and check the most recent one on closing.','Why does counting each type fail on crossed pairs?',[['([])',true],['([)]',false],['',true],[']',false],['{{}',false]]],
['Genesis','Running totals','Return an array of cumulative sums in the original order.','Carry a running sum through the array.','Can you reuse the input array? What does your caller lose?',[[[2,-1,4],[2,1,5]],[[],[]],[[0],[0]],[[-1,-3],[-1,-4]],[[1,1,1],[1,2,3]]]],
['Genesis','ReLU layer','Apply max(0, x) to each activation. Return the resulting array.','Map each input to its positive part.','What happens to the gradient for negative inputs?',[[[-2,1,0],[0,1,0]],[[],[]],[[.5,-.3],[.5,0]],[[3],[3]],[[-1,-1],[0,0]]]],
['Forge','Median','Return the median of an unsorted numeric array, or null for an empty array.','Use numeric sorting. Average the two middle values for even lengths.','Can selection avoid sorting every item?',[[[8,2,3],3],[[10,2,8,4],6],[[],null],[[-4,-1],-2.5],[[9],9]]],
['Forge','Maximum subarray','Return the largest sum of a nonempty contiguous slice. Return 0 for an empty array.','Track the best sum ending here and the best sum overall.','Why does resetting every negative result to zero fail?',[[[-2,3,-1,4,-9],6],[[-4,-2],-2],[[],0],[[0],0],[[1,2,3],6]]],
['Forge','Binary precision','Each pair is [actual, predicted]. Return precision rounded to 3 decimals as a number. Use 0 for no positive predictions.','Divide true positives by all positive predictions.','When is recall more useful than precision?',[[[[1,1],[0,1],[1,0]],.5],[[],0],[[[1,0]],0],[[[1,1],[1,1],[0,1]],.667],[[[1,1]],1]]],
['Forge','Merge windows','Merge overlapping or touching closed intervals. Return results in ascending order.','Sort by start. Extend the end of the last merged window.','What changes for half-open intervals?',[[[[3,5],[1,3]],[[1,5]]],[[],[]],[[[0,7],[2,4]],[[0,7]]],[[[4,5],[1,2]],[[1,2],[4,5]]],[[[1,2],[2,3],[3,8]],[[1,8]]]]],
['Apex','Longest unique substring','Return the length of the longest substring without repeated characters. Input is ASCII.','Move the left edge past a repeated character without moving backwards.','What is the complexity if you scan each substring again?',[['abba',2],['abcabcbb',3],['',0],['aaaa',1],['pwwkew',3]]],
['Apex','Products except self','Return the product of all other values at each index. The empty product is 1. Try without division.','Combine left and right cumulative products.','Can the output double as your prefix buffer?',[[[1,2,3,4],[24,12,8,6]],[[0,2,3],[6,0,0]],[[0,1,0],[0,0,0]],[[8],[1]],[[-2,3], [3,-2]]]],
['Apex','Shortest route','Given a directed adjacency list, return the fewest edges from node 0 to the last node. Return -1 if unreachable. At least one node exists.','Explore breadth first and mark nodes when enqueuing.','How would weighted edges affect your choice of algorithm?',[[[[1,2],[2],[]],1],[[[]],0],[[[1],[0],[]],-1],[[[1],[2],[]],2],[[[],[]],-1]]],
['Apex','Minimum coins','Input is [positive coin values, target]. Return the fewest coins with unlimited reuse, or -1 when impossible.','Build minimum counts from amount zero upwards.','Give a counterexample to always choosing the largest coin.',[[[[1,3,4],6],2],[[[2],3],-1],[[[],0],0],[[[5,2],9],3],[[[],5],-1]]]
];
function cppInput(a){
 if(typeof a==='string')a=Array.from(a,x=>x.charCodeAt(0));
 if(Array.isArray(a[0])&&typeof a[1]==='number')return [a[0].length,...a[0],a[1]].join(' ');
 return [a.length,...a.flatMap(v=>Array.isArray(v)?[v.length,...v]:[v])].join(' ')
}
function cppStarter(id){
 const matrix=[6,7,10].includes(id);
 return '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n'+(matrix?
 '    int a[32][32], lengths[32];\n    for (int i=0; i<n; i++) {\n        cin >> lengths[i];\n        for (int j=0; j<lengths[i]; j++)\n            cin >> a[i][j];\n    }\n':
 '    '+(id===3?'double':'int')+' a[64];'+([1,8].includes(id)?' // ASCII codes':'')+'\n    for (int i=0; i<n; i++) cin >> a[i];\n'+(id===11?'    int target; cin >> target;\n':''))+'\n    // Print one JSON value with cout\n    return 0;\n}'
}

