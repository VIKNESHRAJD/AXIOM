function m38conv(a,w){
 return Array.from({length:16},(_,k)=>{let terms=w.map((v,i)=>v*a[(Math.floor(k/4)+Math.floor(i/3))*6+k%4+i%3]);return {terms,sum:terms.reduce((x,y)=>x+y,0)}})
}
function m38seq(kind,seq,u,b){
 let h=0,c=0,s=x=>1/(1+Math.exp(-x));
 return seq.map(x=>{
 let prev=h,old=c,f=s(b+.3*h-.2*x),i=s(x-.4*h),o=s(.6*x+.3*h),r=s(.7*x-.2*h),z=s(b-.5*x+.3*h),g=Math.tanh(x+u*h);
 if(kind==='LSTM'){c=f*c+i*g;h=o*Math.tanh(c)}
 else if(kind==='GRU'){g=Math.tanh(x+u*r*h);h=z*h+(1-z)*g}
 else h=g;
 return {x,h,c,prev,old,f,i,o,r,z,g}
 })
}
function m38att(a,temp,mask){
 return a.map(([x,y],i)=>{
 let scores=a.map(([u,v],j)=>mask&&j>i?-Infinity:(x*u+y*v)/Math.sqrt(2)/temp),max=Math.max(...scores),s=scores.map(v=>Math.exp(v-max)),total=s.reduce((x,y)=>x+y,0),weights=s.map(v=>v/total);
 return {weights,scores,out:[0,1].map(k=>weights.reduce((v,w,j)=>v+w*a[j][k],0))}
 })
}
function matrix38(work,clean){
 const modes=['CNN','RNN','LSTM','GRU','Transformer'],q=s=>work.querySelector(s),fmt=x=>+x.toFixed(3),defaults=()=>[.9,-.4,.7,.1,-.8,.5,.3,-.2];
 let mode='CNN',pos=0,timer,seq=defaults(),pixels,kernel,emb,mask,temp,u,b;
 function reset(){seq=defaults();pixels=Array.from('001100011110110011110011011110001100',Number);kernel=[-1,0,1,-2,0,2,-1,0,1];emb=[[1,.2],[.6,.9],[-1,.3],[.1,1.5],[1.4,-.5]];mask=true;temp=1;u=.8;b=1}
 const range=(id,name,v,min,max)=>'<label>'+name+'<output>'+v+'</output><input type="range" id="'+id+'" value="'+v+'" min="'+min+'" max="'+max+'" step=".05"></label>';
 function grid(name,a,n,fn){return '<div class="ma38"><small>'+name+'</small><div style="display:grid;gap:4px;grid-template-columns:repeat('+n+',1fr)">'+a.map((x,i)=>fn(x,i)).join('')+'</div></div>'}
 function cell(v,i,type,focus=false,intensity=null){return '<button data-m38="'+type+'" data-index="'+i+'" style="background:rgba('+(v<0?'255,91,130':type==='pixel'?'89,205,255':'146,108,252')+','+(intensity??(.08+.6*Math.min(1,Math.abs(v))))+');'+(focus?'border-color:#ffd06a;box-shadow:inset 0 0 0 1px #ffd06a':'')+'">'+(v===null?'×':fmt(v))+'</button>'}
 function stop(){clearInterval(timer);timer=null;if(q('#mp38'))q('#mp38').textContent='Play'}
 function size(){return mode==='CNN'?16:mode==='Transformer'?5:seq.length}
 function init(){
 stop();pos=mode==='Transformer'?3:0;
 work.innerHTML='<div class="qx37">'+modes.map(t=>'<button class="'+(mode===t?'active':'')+'" data-model="'+t+'">'+t+'</button>').join('')+'</div><div class="nxgrid"><section class="nxstage"><div class="nxcap"><span id="title38"></span><button id="reset38">Reset lab</button></div><div id="plot38"></div><div class="nxread"></div><div class="nxplayer"><button id="prev38">←</button><button id="mp38">Play</button><button id="next38">→</button><input aria-label="Step" id="time38" type="range" min="0" max="'+(size()-1)+'"><output id="num38"></output></div></section><aside class="nxside"><small>Experiment controls</small><div id="settings38"></div><div class="nxformula"></div><p id="tip38"></p></aside></div><div class="nxnote"><div><small>Worked calculation</small><p id="result38"></p></div></div>';
 work.querySelectorAll('[data-model]').forEach(el=>el.onclick=()=>{mode=el.dataset.model;init()});
 q('#reset38').onclick=()=>{reset();init()};
 q('#prev38').onclick=()=>jump(Math.max(0,pos-1));q('#next38').onclick=()=>jump(Math.min(size()-1,pos+1));q('#time38').oninput=e=>jump(+e.target.value);
 q('#mp38').onclick=()=>{if(timer)return stop();if(pos===size()-1){pos=0;draw()}q('#mp38').textContent='Pause';timer=setInterval(()=>{pos++;draw();if(pos===size()-1)stop()},800)};
 draw()
 }
 function jump(i){stop();pos=i;draw()}
 function draw(update=true){
 let graph,inputs,formula,tip,result,metrics,title;
 if(mode==='CNN'){
 let a=m38conv(pixels,kernel),z=a[pos],row=Math.floor(pos/4),col=pos%4;
 title='2D convolution · stride 1';
 graph=grid('Input · 6 × 6',pixels,6,(v,i)=>cell(v,i,'pixel',i%6>=col&&i%6<col+3&&Math.floor(i/6)>=row&&Math.floor(i/6)<row+3))+grid('Filter',kernel,3,(v,i)=>cell(v,i,'kernel'))+grid('Feature map',a,4,(v,i)=>cell(v.sum,i,'out',i===pos));
 inputs='<p>Toggle input pixels. Click a filter weight to cycle from −2 to 2. Select an output to see its receptive field.</p><button id="edge38">Vertical edge</button> <button id="sharp38">Laplacian</button>';
 formula='Y[r,c] = Σ X[r+i,c+j] K[i,j]';tip='This CNN layer uses cross-correlation without padding. Gold outlines mark the active patch. Pink cells are negative, violet cells positive.';
 metrics={Row:row+1,Column:col+1,Response:z.sum,ReLU:Math.max(0,z.sum)};result='Nine products in row order: '+z.terms.map(x=>x<0?'('+x+')':x).join(' + ')+' = '+z.sum+'. ReLU clips negative responses to zero.'
 }else if(mode==='Transformer'){
 let a=m38att(emb,temp,mask),z=a[pos];
 title='Single-head self-attention';
 graph=grid('Query × key · attention weights',a.flatMap(v=>v.weights),5,(v,i)=>cell(mask&&i%5>Math.floor(i/5)?null:v,i,'att',Math.floor(i/5)===pos,.04+v*.91))+grid('Output vectors',a.flatMap(v=>v.out),2,(v,i)=>cell(v,i,'vec',Math.floor(i/2)===pos));
 inputs='<label><input type="checkbox" id="mask38" '+(mask?'checked':'')+'> Causal mask</label>'+range('temp38','Temperature',temp,.1,3)+range('x38','Token '+(pos+1)+' · x',emb[pos][0],-2,2)+range('y38','Token '+(pos+1)+' · y',emb[pos][1],-2,2);
 formula='A = softmax(QKᵀ / (√2 × T)) · output = AV';tip='Select a row to edit its token. This example uses the same two coordinates for Q, K and V. × blocks future tokens. Lower temperature concentrates weight on the largest score.';
 metrics={'Query':pos+1,'Row sum':fmt(z.weights.reduce((a,b)=>a+b)),'Output x':fmt(z.out[0]),'Output y':fmt(z.out[1])};result='Scaled scores ['+z.scores.map(v=>isFinite(v)?fmt(v):'−∞').join(', ')+']. Weighted x = '+z.weights.map((v,i)=>fmt(v)+' × ('+emb[i][0]+')').join(' + ')+' ≈ '+fmt(z.out[0])+'.'
 }else{
 let a=m38seq(mode,seq,u,b),z=a[pos],l=mode==='LSTM',g=mode==='GRU';title=mode+' · scalar sequence';
 graph=grid('Input sequence',seq,8,(v,i)=>cell(v,i,'seq',i===pos))+grid('Hidden state',a,8,(v,i)=>cell(v.h,i,'seq',i===pos));
 if(l)graph+=grid('Cell state',a,8,(v,i)=>cell(v.c,i,'seq',i===pos));
 let gates=l?{Forget:z.f,Input:z.i,Output:z.o}:g?{Reset:z.r,Update:z.z}:{};
 graph+='<div style="width:100%">'+Object.entries(gates).map(([n,v],i)=>'<p>'+n+' · '+fmt(v)+'<span style="display:block;background:'+nxColors[i]+';height:7px;border-radius:4px;width:'+v*100+'%"></span></p>').join('')+'</div>';
 inputs=range('in38','Input '+(pos+1),seq[pos],-2,2)+range('u38','Recurrent weight',u,-2,2)+(l||g?range('b38',l?'Forget bias':'Update bias',b,-4,4):'');
 formula=l?'c = f c₋ + i g · h = o tanh(c)':g?'g = tanh(x + u r h₋) · h = z h₋ + (1 − z) g':'h = tanh(x + u h₋)';
 tip='Select a time step and edit it. The sequence stays the same when switching models. Pink is negative, violet positive. Initial states are zero. '+(l?'f = σ(b + 0.3h₋ − 0.2x), i = σ(x − 0.4h₋), o = σ(0.6x + 0.3h₋), g = tanh(x + u h₋).':g?'r = σ(0.7x − 0.2h₋), z = σ(b − 0.5x + 0.3h₋).':'Try a negative recurrent weight.');
 metrics={Input:z.x,Previous:fmt(z.prev),Candidate:fmt(z.g),Hidden:fmt(z.h)};
 result=(l?'c = '+fmt(z.f)+' × '+fmt(z.old)+' + '+fmt(z.i)+' × '+fmt(z.g)+' ≈ '+fmt(z.c)+'. h = '+fmt(z.o)+' × tanh('+fmt(z.c)+')':g?'h = '+fmt(z.z)+' × '+fmt(z.prev)+' + (1 − '+fmt(z.z)+') × '+fmt(z.g):'h = tanh('+z.x+' + '+u+' × '+fmt(z.prev)+')')+' ≈ '+fmt(z.h)+'.'
 }
 q('#title38').textContent=title;q('#plot38').innerHTML=graph;q('.nxformula').textContent=formula;q('#tip38').textContent=tip;q('#result38').textContent=result;q('#time38').value=pos;q('#num38').textContent=(pos+1)+' / '+size();
 q('.nxread').innerHTML=Object.entries(metrics).map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('');
 if(update){
 q('#settings38').innerHTML=inputs;
 for(let [id,fn] of Object.entries({in38:v=>seq[pos]=v,u38:v=>u=v,b38:v=>b=v,temp38:v=>temp=v,x38:v=>emb[pos][0]=v,y38:v=>emb[pos][1]=v})){
 let el=q('#'+id);if(el)el.oninput=()=>{stop();fn(+el.value);el.previousElementSibling.textContent=el.value;draw(false)}
 }
 if(q('#mask38'))q('#mask38').onchange=e=>{stop();mask=e.target.checked;draw(false)};
 if(q('#edge38')){q('#edge38').onclick=()=>{kernel=[-1,0,1,-2,0,2,-1,0,1];jump(pos)};q('#sharp38').onclick=()=>{kernel=[0,1,0,1,-4,1,0,1,0];jump(pos)}}
 }
 q('#plot38').onclick=e=>{let el=e.target.closest('[data-m38]');if(!el)return;let i=+el.dataset.index,t=el.dataset.m38;if(t==='pixel')pixels[i]=1-pixels[i];else if(t==='kernel')kernel[i]=kernel[i]>=2||kernel[i]<-2?-2:kernel[i]+1;else pos=t==='att'?Math.floor(i/5):t==='vec'?Math.floor(i/2):i;jump(pos)}
 }
 reset();init();clean.push(stop)
}

