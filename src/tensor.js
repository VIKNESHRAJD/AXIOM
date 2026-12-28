// TENSOR: small, deterministic numerical teaching models, not pretrained neural networks.
const tensorModes470=[['tokens','Tokenization'],['attention','Attention'],['conv','Convolution'],['rnn','Recurrent network'],['embedding','Embeddings'],['optim','Optimization'],['ssm','Selective state space'],['decode','Decoding']]
const tensorClamp470=(n,a,b)=>Math.max(a,Math.min(b,n))
const tensorNum470=(n,a,b,fallback)=>typeof n==='number'&&Number.isFinite(n)?tensorClamp470(n,a,b):fallback
const tensorRound470=n=>Math.abs(n)<.00005?'0.000':n.toFixed(3)
function tensorSoftmax470(xs,temp=1){const m=Math.max(...xs),ex=xs.map(x=>Math.exp((x-m)/temp)),sum=ex.reduce((a,b)=>a+b,0);return ex.map(x=>x/sum)}
function tensorBPE470(text,steps){
 // Learn pair merges from this one example only. Whitespace is represented by a visible marker.
 let tokens=Array.from(text.replace(/ /g,'▁')),merges=[]
 for(let k=0;k<steps&&tokens.length>1;k++){
  const counts=new Map()
  for(let i=0;i<tokens.length-1;i++){const key=JSON.stringify([tokens[i],tokens[i+1]]);counts.set(key,(counts.get(key)||0)+1)}
  const best=[...counts].sort((a,b)=>b[1]-a[1])[0];if(best[1]<2)break
  const [a,b]=JSON.parse(best[0]),next=[];for(let i=0;i<tokens.length;i++){if(tokens[i]===a&&tokens[i+1]===b){next.push(a+b);i++}else next.push(tokens[i])}
  merges.push({pair:[a,b],count:best[1]});tokens=next
 }
 return {tokens,merges}
}
const tensorWords470=['data','model','learns','patterns','from','examples']
const tensorVectors470=[[1,0,.3,.6],[.7,.7,-.2,.5],[.3,1,.4,0],[.8,.4,.9,.3],[-.5,.4,0,.7],[.9,.2,.5,.8]]
function tensorAttention470(count,temperature,causal,head){
 const emb=tensorVectors470.slice(0,count),offset=head===1?2:0
 // Identity Q,K,V projections onto the two chosen coordinates, so every score is reproducible.
 const v=emb.map(x=>x.slice(offset,offset+2))
 const scores=v.map(q=>v.map(k=>q.reduce((a,b,j)=>a+b*k[j],0)/Math.sqrt(2)))
 const weights=scores.map((row,i)=>{let allowed=causal?row.slice(0,i+1):row;return [...tensorSoftmax470(allowed,temperature),...Array(count-allowed.length).fill(0)]})
 const output=weights.map(row=>[0,1].map(j=>row.reduce((a,w,i)=>a+w*v[i][j],0)))
 return {scores,weights,output,v}
}
const tensorKernel470={edges:[[-1,0,1],[-2,0,2],[-1,0,1]],blur:[[1/9,1/9,1/9],[1/9,1/9,1/9],[1/9,1/9,1/9]],sharpen:[[0,-1,0],[-1,5,-1],[0,-1,0]]}
function tensorConv470(input,kernel,pad,stride){
 const n=input.length,m=kernel.length,side=Math.floor((n+2*pad-m)/stride)+1
 return Array.from({length:side},(_,i)=>Array.from({length:side},(_,j)=>kernel.reduce((s,row,y)=>s+row.reduce((a,w,x)=>a+w*(input[i*stride+y-pad]?.[j*stride+x-pad]??0),0),0)))
}
function tensorRNN470(seq,w,u){
 let h=0;const states=seq.map(x=>h=Math.tanh(w*h+u*x))
 let g=1;const gradients=Array(states.length).fill(0)
 for(let i=states.length-1;i>=0;i--){gradients[i]=g;g*=w*(1-states[i]**2)}
 return {states,gradients,initialGradient:g}
}
const tensorEmbed470=[['cat',.86,.8,'Animals'],['dog',.93,.66,'Animals'],['whale',.58,.73,'Animals'],['car',-.75,.68,'Vehicles'],['bus',-.92,.48,'Vehicles'],['train',-.76,.9,'Vehicles'],['python',.6,-.78,'Computing'],['code',.83,-.61,'Computing'],['compiler',.49,-.94,'Computing']]
function tensorCos470(a,b){return (a[1]*b[1]+a[2]*b[2])/(Math.hypot(a[1],a[2])*Math.hypot(b[1],b[2]))}
function tensorOpt470(lr,method,steps){
 let x=3,y=-2,vx=0,vy=0;const path=[]
 for(let i=0;i<=steps;i++){path.push({x,y,loss:.5*(x*x+8*y*y)});const gx=x,gy=8*y
  if(method==='momentum'){vx=.8*vx+gx;vy=.8*vy+gy;x-=lr*vx;y-=lr*vy}else{x-=lr*gx;y-=lr*gy}
 }
 return path
}
function tensorSSM470(seq,decay,selective){
 let h=0;return seq.map(x=>{const gate=selective?1/(1+Math.exp(-3*(Math.abs(x)-.5))):.5;h=decay*h+gate*x;return {gate,h}})
}
function tensorDecode470(temp,k,seed){
 const logits=[3,2.5,1.7,.9,.1,-.5],vocab=['data','model','learns','patterns','today','again'];const p=tensorSoftmax470(logits.slice(0,k),temp)
 const r=((Math.imul(seed>>>0,1664525)+1013904223)>>>0)/4294967296
 let cumulative=0,chosen=k-1;for(let i=0;i<k;i++){cumulative+=p[i];if(r<cumulative){chosen=i;break}}
 return {vocab,logits,p:[...p,...Array(6-k).fill(0)],chosen,r}
}
function tensorClean470(raw){
 const s=recordOpen(raw)?raw:{}
 return {mode:tensorModes470.some(([id])=>id===s.mode)?s.mode:'attention',text:typeof s.text==='string'?s.text.slice(0,160):'data data model data model',merges:Math.round(tensorNum470(s.merges,0,12,5)),count:Math.round(tensorNum470(s.count,2,6,6)),temp:tensorNum470(s.temp,.2,3,1),causal:s.causal!==false,head:s.head===1?1:0,kernel:Object.hasOwn(tensorKernel470,s.kernel)?s.kernel:'edges',pad:s.pad===1?1:0,stride:s.stride===2?2:1,w:tensorNum470(s.w,-2,2,.8),u:tensorNum470(s.u,0,2,1),word:Math.round(tensorNum470(s.word,0,8,0)),lr:tensorNum470(s.lr,.01,.32,.12),method:s.method==='momentum'?'momentum':'gd',steps:Math.round(tensorNum470(s.steps,1,30,12)),decay:tensorNum470(s.decay,0,1,.85),selective:s.selective!==false,k:Math.round(tensorNum470(s.k,1,6,4)),seed:Math.round(tensorNum470(s.seed,0,9999,42))}
}
function tensor470(){
 let s=tensorClean470(state.tensor470),cell=[0,0],seq=[.1,1,-.4,.05,1,-1,.2,.05],pixels=Array.from({length:7},(_,y)=>Array.from({length:7},(_,x)=>Number(x>=3&&x<=5&&y>=1&&y<=5)))
 app.innerHTML='<div class="wrap scholar440 learning450 tensor470" id="tensor470"></div>';const root=$('#tensor470')
 const persist=()=>{state.tensor470=s;save()}
 const colors=['#ff5d9e','#62ddcc','#a98bff','#efb853','#6cb5ff','#e880cf']
 const slider=(key,label,min,max,step)=>`<label class="tensorControl470" for="tensor-${key}"><span>${label}<b>${s[key]}</b></span><input id="tensor-${key}" data-tensor-number="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${s[key]}"></label>`
 const select=(key,label,options)=>`<label class="tensorControl470">${label}<select data-tensor-select="${key}">${options.map(([v,l])=>`<option value="${v}" ${String(s[key])===String(v)?'selected':''}>${l}</option>`).join('')}</select></label>`
 const toggle=(key,label)=>`<label class="scholarTask"><input type="checkbox" data-tensor-toggle="${key}" ${s[key]?'checked':''}> ${label}</label>`
 const grid=(values,labels=[],click=false,kind='signed')=>{const max=Math.max(.00001,...values.flat().map(Math.abs));return `<div class="tensorMatrix470" style="--cols:${values[0].length}">${values.flatMap((row,i)=>row.map((v,j)=>`<button ${click?`data-tensor-cell="${i},${j}" aria-pressed="${cell[0]===i&&cell[1]===j}"`:'disabled'} title="${esc((labels[i]||i)+' → '+(labels[j]||j)+': '+tensorRound470(v))}" style="--heat:${Math.abs(v)/max};--rgb:${kind==='attention'?'238,66,153':v<0?'102,139,255':'48,194,169'}">${tensorRound470(v)}</button>`)).join('')}</div>`}
 const bars=(arr,labels,showSigned=false)=>`<div class="tensorBars470">${arr.map((v,i)=>`<div><label>${esc(String(labels[i]))}<strong>${tensorRound470(v)}</strong></label><div class="tensorBar470"><i style="width:${Math.min(100,Math.abs(v)/Math.max(.00001,...arr.map(Math.abs))*100)}%;background:${showSigned&&v<0?'#6cb5ff':colors[i%colors.length]}"></i></div></div>`).join('')}</div>`
 function draw(){
 let title='',desc='',visual='',controls='',detail=''
 if(s.mode==='tokens'){
  title='Byte-pair merge explorer';desc='Learn repeated adjacent symbol pairs directly from your sample. This character-level teaching tokenizer is not a production LLM vocabulary.'
  const r=tensorBPE470(s.text,s.merges);controls=`<label for="tensorText">Training text (160 characters max)</label><textarea id="tensorText" maxlength="160" rows="4">${esc(s.text)}</textarea><button id="tensorApply">Apply text</button>`+slider('merges','Merge iterations',0,12,1)
  visual=`<p class="scholarEyebrow">${Array.from(s.text).length} characters → ${r.tokens.length} tokens</p><div class="tensorTokens470">${r.tokens.map((t,i)=>`<span style="--token:${colors[i%6]}">${esc(t)}</span>`).join('')||'<p>Enter text to explore merges.</p>'}</div><h3>Learned merge operations</h3>${r.merges.map((m,i)=>`<div class="tensorRow470"><b>${i+1}. ${esc(m.pair.join(' + '))}</b><span>${m.count} adjacent occurrences</span></div>`).join('')||'<p>No repeated pairs available.</p>'}`;detail='Each iteration selects the most frequent adjacent pair, then replaces non-overlapping occurrences. ▁ marks a space.'
 }else if(s.mode==='attention'){
  title='Scaled dot-product attention';desc='Inspect attention scores and normalized token-to-token weights. Two illustrative heads use different coordinate pairs; toggle causal masking to block future tokens.'
  const r=tensorAttention470(s.count,s.temp,s.causal,s.head),i=Math.min(cell[0],s.count-1),j=Math.min(cell[1],s.count-1)
  controls=slider('count','Sequence length',2,6,1)+slider('temp','Softmax temperature',.2,3,.1)+select('head','Projection head',[[0,'Head 1 · coordinates 1–2'],[1,'Head 2 · coordinates 3–4']])+toggle('causal','Causal masking')
  visual=`<div class="tensorTokens470">${tensorWords470.slice(0,s.count).map((t,i)=>`<span style="--token:${colors[i]}">${i+1} · ${t}</span>`).join('')}</div><h3>Attention weights · query rows / key columns</h3>${grid(r.weights,tensorWords470,true,'attention')}<div class="tensorRead470"><b>${tensorWords470[i]} → ${tensorWords470[j]}</b><strong>${tensorRound470(r.weights[i][j])}</strong><span>${s.causal&&j>i?'Masked future position':'Scaled score '+tensorRound470(r.scores[i][j])}</span></div><h3>Output vector for ${tensorWords470[i]}</h3>${bars(r.output[i],['Coordinate 1','Coordinate 2'],true)}`;detail='Q, K and V use identity projections onto two fixed coordinates. Attention = softmax(QKᵀ/√2 ÷ temperature)V. Each unmasked row sums to one.'
 }else if(s.mode==='conv'){
  title='Convolution feature maps';desc='Change the image, filter, stride and padding. Inspect the signed feature map produced by a CNN-style cross-correlation.'
  const out=tensorConv470(pixels,tensorKernel470[s.kernel],s.pad,s.stride)
  controls=select('kernel','Kernel',[['edges','Vertical Sobel edges'],['blur','Mean blur'],['sharpen','Sharpen']])+select('pad','Zero padding',[[0,'Valid (0)'],[1,'Same at stride 1 (1)']])+select('stride','Stride',[[1,'1'],[2,'2']])+'<button id="tensorPixels">Reset input image</button>'
  visual=`<div class="tensorConv470"><div><h3>Input · click pixels</h3><div class="tensorMatrix470" style="--cols:7">${pixels.flatMap((row,i)=>row.map((v,j)=>`<button data-tensor-pixel="${i},${j}" aria-label="Pixel ${i+1}, ${j+1}" aria-pressed="${!!v}" style="--heat:${v};--rgb:238,66,153">${v}</button>`)).join('')}</div></div><div><h3>Kernel · 3 × 3</h3>${grid(tensorKernel470[s.kernel])}<h3>Output · ${out.length} × ${out.length}</h3>${grid(out)}</div></div>`;detail='Blue indicates negative output; teal indicates positive. The output uses zero outside the input and a sliding non-flipped kernel, as commonly used in CNN layers.'
 }else if(s.mode==='rnn'){
  title='Recurrent state and gradient flow';desc='Watch a scalar tanh RNN retain or forget inputs. The final-state gradient is calculated analytically through time.'
  const r=tensorRNN470(seq,s.w,s.u);controls=slider('w','Recurrent weight',-2,2,.05)+slider('u','Input weight',0,2,.05)
  visual='<h3>Input sequence</h3>'+bars(seq,seq.map((_,i)=>'t = '+(i+1)),true)+'<h3>Hidden state</h3>'+bars(r.states,seq.map((_,i)=>'t = '+(i+1)),true)+'<h3>∂ final state / ∂ hidden state</h3>'+bars(r.gradients,seq.map((_,i)=>'t = '+(i+1)),true);detail='hₜ = tanh(w hₜ₋₁ + u xₜ). Chain gradients multiply w(1 − hₜ²). Initial-state derivative: '+tensorRound470(r.initialGradient)+'. Negative bars are blue.'
 }else if(s.mode==='embedding'){
  title='Embedding similarity map';desc='Explore illustrative 2D word vectors and rank their cosine similarity. These are manually assigned teaching vectors, not learned embeddings.'
  const selected=tensorEmbed470[s.word],rank=tensorEmbed470.filter(x=>x!==selected).map(x=>({word:x[0],sim:tensorCos470(selected,x)})).sort((a,b)=>b.sim-a.sim)
  controls=select('word','Query vector',tensorEmbed470.map((x,i)=>[i,x[0]]))
  visual=`<div class="tensorScatter470" role="group" aria-label="Embedding coordinates">${tensorEmbed470.map((x,i)=>`<button data-tensor-word="${i}" class="${i===s.word?'chosen':''}" style="left:${50+x[1]*40}%;top:${50-x[2]*40}%;--point:${colors[Math.floor(i/3)]}" title="${x[0]} (${x[1]}, ${x[2]})">${x[0]}</button>`).join('')}</div><div class="tensorTokens470"><span style="--token:${colors[0]}">Animals</span><span style="--token:${colors[1]}">Vehicles</span><span style="--token:${colors[2]}">Computing</span></div><h3>Nearest to ${selected[0]}</h3>${bars(rank.map(x=>x.sim),rank.map(x=>x.word),true)}`;detail='Cosine similarity is the dot product divided by the product of vector norms; a negative value indicates opposing directions.'
 }else if(s.mode==='optim'){
  title='Optimization trajectory';desc='Compare gradient descent and momentum on a quadratic loss surface. High learning rates can diverge; the plot shows actual computed iterates.'
  const path=tensorOpt470(s.lr,s.method,s.steps),last=path.at(-1),max=Math.max(3,...path.flatMap(p=>[Math.abs(p.x),Math.abs(p.y)]))
  controls=slider('lr','Learning rate',.01,.32,.01)+slider('steps','Training updates',1,30,1)+select('method','Optimizer',[['gd','Gradient descent'],['momentum','Momentum (β = 0.8)']])
  visual=`<div class="tensorScatter470 tensorOpt470" role="img" aria-label="Optimization path, coordinates scaled to ±${tensorRound470(max)}">${path.map((p,i)=>`<i style="left:${50+40*p.x/max}%;top:${50-40*p.y/max}%;--point:${colors[i%6]}" title="Step ${i}, loss ${p.loss.toExponential(2)}"></i>`).join('')}</div><div class="tensorRead470"><b>Final loss</b><strong>${last.loss.toPrecision(4)}</strong><span>Scale ±${max.toPrecision(3)}</span></div><h3>Loss by update (last 10)</h3>${bars(path.slice(-10).map(p=>p.loss),path.slice(-10).map((_,i)=>'Step '+(Math.max(0,path.length-10)+i)))}`;detail='L = ½(x² + 8y²); ∇L = (x, 8y). Momentum accumulates velocity before applying the learning-rate step. Display scales adapt to divergence.'
 }else if(s.mode==='ssm'){
  title='Input-selective state space';desc='Compare an input-dependent gate with a constant gate, and explore memory decay. A scalar recurrence illustrates selection, not the full Mamba or Mamba-2 architecture.'
  const r=tensorSSM470(seq,s.decay,s.selective);controls=slider('decay','State retention',0,1,.01)+toggle('selective','Input-dependent gate')
  visual='<h3>Input signal</h3>'+bars(seq,seq.map((_,i)=>'t = '+(i+1)),true)+'<h3>Input gate</h3>'+bars(r.map(x=>x.gate),seq.map((_,i)=>'t = '+(i+1)))+'<h3>Accumulated state</h3>'+bars(r.map(x=>x.h),seq.map((_,i)=>'t = '+(i+1)),true);detail='hₜ = decay × hₜ₋₁ + gate(xₜ) × xₜ. The selective gate is sigmoid(3(|x| − 0.5)); the constant gate is 0.5.'
 }else{
  title='Next-token sampling';desc='Adjust top-k, temperature and seed. Observe the probability distribution of a fixed six-token logit vector and reproduce a sample.'
  const r=tensorDecode470(s.temp,s.k,s.seed);controls=slider('temp','Temperature',.2,3,.1)+slider('k','Top-k',1,6,1)+slider('seed','Random seed',0,9999,1)+'<button id="tensorSample">Next seed →</button>'
  visual=`<div class="tensorRead470"><b>Sampled token</b><strong>${r.vocab[r.chosen]}</strong><span>Uniform draw ${tensorRound470(r.r)}</span></div><h3>Softmax probabilities</h3>${bars(r.p,r.vocab)}<h3>Fixed logits</h3>${bars(r.logits,r.vocab,true)}`;detail='Top-k discards the lowest-scoring tokens, then softmax renormalizes the remainder. A seeded linear congruential generator selects from the cumulative distribution. No language model inference is running.'
 }
 root.innerHTML=`<section class="tensorHeader470"><div><small class="scholarEyebrow">TENSOR / DEEP LEARNING STUDIO</small><h1>Inside the model<span>.</span></h1><p>Explore neural computation through eight numerical experiments.</p></div><button data-go="mentor">Adaptive review ↗</button></section><nav class="tensorTabs470" aria-label="Tensor experiment">${tensorModes470.map(([id,label])=>`<button data-tensor-mode="${id}" aria-pressed="${s.mode===id}">${label}</button>`).join('')}</nav><div class="learnGrid450 tensorGrid470"><section class="scholarPanel"><small class="scholarEyebrow">NUMERICAL EXPERIMENT</small><h2>${title}</h2><p class="muted">${desc}</p><div class="tensorVisual470">${visual}</div><p class="tensorExplain470">${detail}</p></section><section class="scholarPanel tensorSettings470"><small class="scholarEyebrow">EXPERIMENT CONTROLS</small><h2>Parameters</h2>${controls}<button id="tensorReset">Reset parameters</button><p class="muted">Runs locally. Parameters are saved on this device. Input-image edits are session-only.</p><button data-go="nexus/helix">Open neural builder ↗</button><button data-go="nexus/sandbox">Open training lab ↗</button></section></div>`
 const redraw=(selector)=>{persist();draw();root.querySelector(selector)?.focus()}
 $$('[data-tensor-mode]',root).forEach(b=>b.onclick=()=>{s.mode=b.dataset.tensorMode;cell=[0,0];redraw('[data-tensor-mode="'+s.mode+'"]')})
 $$('[data-tensor-number]',root).forEach(b=>{b.oninput=()=>{b.previousElementSibling.querySelector('b').textContent=b.value};b.onchange=()=>{s[b.dataset.tensorNumber]=Number(b.value);redraw('#'+b.id)}})
 $$('[data-tensor-select]',root).forEach(b=>b.onchange=()=>{const key=b.dataset.tensorSelect;s[key]=['head','pad','stride','word'].includes(key)?Number(b.value):b.value;redraw('[data-tensor-select="'+key+'"]')})
 $$('[data-tensor-toggle]',root).forEach(b=>b.onchange=()=>{s[b.dataset.tensorToggle]=b.checked;redraw('[data-tensor-toggle="'+b.dataset.tensorToggle+'"]')})
 $$('[data-tensor-cell]',root).forEach(b=>b.onclick=()=>{cell=b.dataset.tensorCell.split(',').map(Number);draw();root.querySelector('[data-tensor-cell="'+cell.join(',')+'"]').focus()})
 $$('[data-tensor-pixel]',root).forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.tensorPixel.split(',').map(Number);pixels[i][j]=1-pixels[i][j];draw();root.querySelector('[data-tensor-pixel="'+i+','+j+'"]').focus()})
 $$('[data-tensor-word]',root).forEach(b=>b.onclick=()=>{s.word=Number(b.dataset.tensorWord);redraw('[data-tensor-word="'+s.word+'"]')})
 if($('#tensorText'))$('#tensorText').oninput=e=>{s.text=e.target.value.slice(0,160);persist()}
 if($('#tensorApply'))$('#tensorApply').onclick=()=>redraw('#tensorApply')
 if($('#tensorPixels'))$('#tensorPixels').onclick=()=>{pixels=Array.from({length:7},(_,y)=>Array.from({length:7},(_,x)=>Number(x>=3&&x<=5&&y>=1&&y<=5)));draw();$('#tensorPixels').focus()}
 if($('#tensorSample'))$('#tensorSample').onclick=()=>{s.seed=(s.seed+997)%10000;redraw('#tensorSample')}
 $('#tensorReset').onclick=()=>{s=tensorClean470({mode:s.mode});cell=[0,0];redraw('#tensorReset')}
 }
 draw()
}
