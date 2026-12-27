function nn36(widths){
 let seed=42,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*2-1;
 let W=widths.slice(1).map((n,i)=>Array.from({length:n},()=>Array.from({length:widths[i]+1},rand)));
 function trace(row){
 let a=[row.slice(0,2)],last=W.length-1;
 W.forEach((layer,i)=>a.push(layer.map(w=>{
 let z=a[i].reduce((s,v,j)=>s+v*w[j],w.at(-1));return i===last?1/(1+Math.exp(-z)):Math.tanh(z)
 })));
 let p=a.at(-1)[0],d=[p-row[2]],g=[];
 for(let i=last;i>=0;i--){
 g[i]=d.map(v=>[...a[i],1].map(x=>x*v));
 d=a[i].map((x,j)=>(1-x*x)*d.reduce((s,v,k)=>s+v*W[i][k][j],0))
 }
 return {a,p,g,loss:-Math.log(Math.max(1e-15,row[2]?p:1-p))}
 }
 function batch(rows){
 let t=rows.map(trace),loss=t.reduce((s,r)=>s+r.loss,0)/t.length;
 let g=W.map((l,i)=>l.map((w,j)=>w.map((_,k)=>t.reduce((s,r)=>s+r.g[i][j][k],0)/t.length)));
 return {t,loss,g}
 }
 function apply(g,eta){W.forEach((l,i)=>l.forEach((w,j)=>w.forEach((v,k)=>w[k]=v-eta*g[i][j][k])))}
 return {W,batch,apply}
}
function neuron36(work,clean,helix=false){
 const q=s=>work.querySelector(s);
 work.innerHTML=`<div class="nxgrid"><section class="nxstage">
 <div class="nxcap"><span id="phase36"></span><button id="cam36">Reset view</button></div>
 <canvas tabindex="0" id="net36" aria-label="Network. Drag or use arrows to rotate. Click a neuron to inspect its incoming weights."></canvas>
 <div class="nxlegend"><span style="color:#6ae4ff">━ Positive</span><span style="color:#ff78a4">┄ Negative</span>Thickness = magnitude · Drag to orbit</div>
 <div class="nxread"></div><div class="nxplayer"><button id="train36">Train</button><button id="step36">Forward →</button><button id="reset36">Restart</button><span id="stage36"></span></div></section>
 <aside class="nxside"><small>Architecture</small>
 <label>Logic gate <select id="gate36"><option>XOR</option><option>AND</option><option>OR</option></select></label>
 <label>Inspect input <select id="sample36"><option>0, 0</option><option>0, 1</option><option>1, 0</option><option selected>1, 1</option></select></label>
 <label>Hidden layers <output>2</output><input type="range" min="1" max="3" value="2" id="depth36"></label>
 <div id="width36"></div>
 <label>Learning rate <output>0.5</output><input type="range" min=".01" max="1" step=".01" value=".5" id="rate36"></label>
 <small>Mean cross-entropy</small><canvas style="height:86px;min-height:0" id="curve36"></canvas><p>tanh hidden units · sigmoid output · four examples per update</p></aside></div>
 <div class="nxnote" style="display:block"><small>Weight inspector</small> <select id="node36" aria-label="Inspect neuron"></select> <select id="edge36" aria-label="Incoming connection"></select><p id="inspect36"></p><p id="why36"></p><div id="scores36" style="display:flex;gap:14px;flex-wrap:wrap"></div></div>`;
 let cache42,mesh42=[],frame42,flow42=false
 function surface42(){
 let el=q('#land42'),w=el.clientWidth,h=el.clientHeight,c=el.getContext('2d'),[l,j]=selected(),k=+q('#edge36').value,a=model.W[l][j],b=k===a.length-1?0:a.length-1,x=a[k],y=a[b],span=+q('#span42').value
 if(!w||!h)return
 if(!cache42||cache42.r!==r||cache42.key!==[l,j,k,span].join()){
 let data=[],min=Infinity,max=-Infinity
 try{
 for(let i=-7;i<=7;i++)for(let u=-7;u<=7;u++){
 a[k]=x+i*span/7;a[b]=y+u*span/7
 let loss=model.batch(rows).loss
 min=Math.min(min,loss);max=Math.max(max,loss);data.push({i,u,loss})
 }
 }finally{a[k]=x;a[b]=y}
 cache42={r,key:[l,j,k,span].join(),data,min,max}
 }
 el.width=2*w;el.height=2*h;c.scale(2,2)
 let {data,min,max}=cache42
 mesh42=data.map(({i,u,loss})=>{let f=(loss-min)/(max-min||1);return {x:w*(.5+.031*(i-u)),y:h*(.68+.017*(i+u)-.39*f),f,loss,i,u}})
 for(let i=0;i<14;i++)for(let u=0;u<14;u++){
 let n=i*15+u,p=mesh42[n]
 c.beginPath();for(let m of [n,n+1,n+16,n+15])c.lineTo(mesh42[m].x,mesh42[m].y)
 c.closePath();c.fillStyle='hsl('+(179+p.f*165)+' 75% '+(33+p.f*22)+'%)';c.fill();c.strokeStyle='#ffffff56';c.stroke()
 }
 let p=mesh42[112];c.beginPath();c.arc(p.x,p.y,6,0,7);c.fillStyle='white';c.fill();c.strokeStyle='#43112c';c.stroke()
 q('#legend42').textContent='Cyan · '+fmt(min)+'   /   Pink · '+fmt(max)+'   /   White · current loss '+fmt(r.loss)
 q('#probe42').textContent='Select a point to inspect loss. Axes vary '+(k===a.length-1?'bias and first weight':'selected weight and bias')+' by ±'+span+'.'
 el.onclick=e=>{let dist=p=>Math.hypot(p.x-e.offsetX,p.y-e.offsetY),p=mesh42.reduce((a,b)=>dist(a)<dist(b)?a:b)
 q('#probe42').textContent='X '+fmt(x+p.i*span/7)+' · Y '+fmt(y+p.u*span/7)+' · Loss '+fmt(p.loss)}
 }
 function flowLoop42(){
 if(!flow42)return
 draw();frame42=requestAnimationFrame(flowLoop42)
 }
 clean.push(()=>{flow42=false;cancelAnimationFrame(frame42)})

 if(helix){
 q('.nxplayer').insertAdjacentHTML('beforeend','<button id="flow42">Animate flow</button>')
 work.insertAdjacentHTML('beforeend','<section class="nxstage" style="margin-top:18px"><div class="nxcap">Loss landscape · four examples <label>Radius <select id="span42"><option>1</option><option selected>3</option><option>6</option></select></label></div><canvas id="land42" style="width:100%;height:310px;min-height:0;cursor:crosshair"></canvas><div class="nxlegend" id="legend42"></div><p style="text-align:center;padding:12px" id="probe42"></p></section>')
 q('#span42').onchange=surface42
 q('#flow42').onclick=()=>{flow42=!flow42;q('#flow42').textContent=flow42?'Stop flow':'Animate flow';cancelAnimationFrame(frame42);if(flow42)flowLoop42();else draw()}
 }
 let cv=q('#net36'),model,rows,r,epoch,phase,timer,hist,previous,angle=-.35,tilt=.16,drag,spots=[],width=[5,4,3],sizes;
 const fmt=x=>x.toFixed(5),eta=()=>+q('#rate36').value;
 function selected(){return q('#node36').value.split(',').map(Number)}
 function edges(){let [l]=selected();q('#edge36').innerHTML=Array.from({length:sizes[l]+1},(_,i)=>'<option value="'+i+'">'+(i===sizes[l]?'Bias':'From '+(i+1))+'</option>').join('')}
 function stop(){clearInterval(timer);timer=null;q('#train36').textContent='Train'}
 function init(){
 stop();epoch=0;phase=0;previous=null;
 rows=[[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>[x,y,[x^y,x&y,x|y][q('#gate36').selectedIndex]]);
 sizes=[2,...width.slice(0,+q('#depth36').value),1];model=nn36(sizes);r=model.batch(rows);hist=[r.loss];
 q('#node36').innerHTML=model.W.map((layer,i)=>layer.map((_,j)=>'<option value="'+i+','+j+'">'+(i===model.W.length-1?'Output':'Hidden '+(i+1)+' · Unit '+(j+1))+'</option>').join('')).join('');
 q('#node36').selectedIndex=q('#node36').options.length-1;edges();draw()
 }
 function update(){previous=r.g;model.apply(previous,eta());r=model.batch(rows);epoch++;hist.push(r.loss);phase=0}
 function draw(){
 let sample=q('#sample36').selectedIndex,t=r.t[sample],w=cv.clientWidth,h=cv.clientHeight,c=cv.getContext('2d'),[l,j]=selected(),k=+q('#edge36').value;
 cv.width=w*2;cv.height=h*2;c.scale(2,2);spots=[];
 let rad=Math.min(20,w/(sizes.length*3.7),h/(Math.max(...sizes)*2.8));
 const points=sizes.map((n,i)=>Array.from({length:n},(_,u)=>{
 let x=(i/(sizes.length-1)-.5)*1.65,y=(u-(n-1)/2)*1.38/Math.max(2,n-1),z=n<=2?0:Math.sin(u*2.4)*.21;
 let X=x*Math.cos(angle)+z*Math.sin(angle),Z=z*Math.cos(angle)-x*Math.sin(angle),Y=y*Math.cos(tilt)-Z*Math.sin(tilt),scale=1/(1+.15*(Z*Math.cos(tilt)+y*Math.sin(tilt)));
 return [w*(.5+.48*X*scale),h*(.5+.5*Y*scale),scale]
 }));
 c.textAlign='center';c.font='12px sans-serif';
 model.W.forEach((layer,i)=>layer.forEach((a,u)=>points[i].forEach(([x,y],v)=>{
 let [X,Y]=points[i+1][u],val=a[v],focus=i===l&&u===j&&v===k;
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=focus?'#ffda70':val>0?'#62d9ff99':'#ff4a8799';c.lineWidth=focus?3:Math.min(4,.5+Math.abs(val));c.setLineDash(val<0?[5,4]:[]);c.stroke();
 if(phase||timer||flow42){let cycle=performance.now()/1600%2,back=flow42?cycle>=1:phase===2,p=flow42?(back?2-cycle:cycle):phase===2?.33:.67;c.fillStyle=back?'#ffd777':'#fff';if(flow42&&back&&Math.abs(r.g[i][u][v])<1e-10)return;c.beginPath();c.arc(x+(X-x)*p,y+(Y-y)*p,flow42?Math.min(6,2+Math.abs(r.g[i][u][v])*35):2,0,7);c.fill()}
 })));
 c.setLineDash([]);
 points.forEach((layer,i)=>layer.forEach(([x,y,z],u)=>{
 let radius=rad*z,col=['#6cdcff','#b998ff','#ff71a6','#ffb15a','#73edba'][i===sizes.length-1?4:i],v=t.a[i][u];
 let g=c.createRadialGradient(x-radius*.38,y-radius*.45,0,x,y,radius);g.addColorStop(0,'white');g.addColorStop(.38,col);g.addColorStop(1,'#281327');
 c.beginPath();c.arc(x,y,radius,0,7);c.fillStyle=g;c.fill();c.strokeStyle=i===l+1&&u===j?'#ffe389':col;c.lineWidth=i===l+1&&u===j?3:1;c.stroke();
 c.fillStyle='#fff';c.fillText(v.toFixed(2),x,y+radius+13);if(i)spots.push({x,y,i,u})
 }));
 let loss=q('#curve36'),ctx=loss.getContext('2d');loss.width=loss.clientWidth;loss.height=86;ctx.strokeStyle='#ff7199';ctx.lineWidth=2;ctx.beginPath();let max=Math.max(...hist);hist.forEach((v,i)=>ctx.lineTo(4+i*(loss.width-8)/Math.max(1,epoch),80-72*v/max));ctx.stroke();
 q('#phase36').textContent=sizes.join(' → ')+' · '+q('#gate36').value;
 q('#stage36').textContent=timer?'Training':phase===1?'Forward pass':phase===2?'Backpropagation':epoch?'Updated':'Ready';
 q('#step36').textContent=['Forward →','Backpropagate','Apply update'][phase];
 q('.nxread').innerHTML=[['Epoch',epoch],['Loss',fmt(r.loss)],['P(1)',fmt(t.p)],['Correct',r.t.filter((v,i)=>Number(v.p>=.5)===rows[i][2]).length+'/4']].map(([a,b])=>'<div>'+a+'<strong>'+b+'</strong></div>').join('');
 let value=model.W[l][j][k],g=r.g[l][j][k];
 q('#inspect36').textContent='Weight '+fmt(value)+' · Mean gradient '+fmt(g)+' · Next weight '+fmt(value-eta()*g)+(previous?' · Last change '+fmt(-eta()*previous[l][j][k]):'');
 q('#why36').textContent=['Choose Forward to inspect activations. Select a neuron and an incoming connection below the graph.','Each unit combines weighted inputs and a bias. For this row the target is '+rows[sample][2]+' and the predicted probability is '+fmt(t.p)+'.','The selected example contributes a gradient of '+fmt(t.g[l][j][k])+'. Apply update subtracts the learning rate times the four-row mean gradient.'][phase];
 q('#scores36').innerHTML=rows.map(([x,y,b],i)=>'<span style="color:'+(Number(r.t[i].p>=.5)===b?'#75e3bd':'#ff87a6')+'">'+x+', '+y+' → '+r.t[i].p.toFixed(3)+' (target '+b+')</span>').join('')
 if(helix){
 if(flow42)q('#stage36').textContent=performance.now()/1600%2<1?'Forward · white':'Gradients · gold'
 if(!flow42||cache42?.r!==r||cache42?.key!==[l,j,k,+q('#span42').value].join())surface42()
 }
 }
 function widths(){q('#width36').innerHTML=width.slice(0,+q('#depth36').value).map((v,i)=>'<label>Layer '+(i+1)+' units <output>'+v+'</output><input type="range" min="1" max="8" value="'+v+'" data-unit="'+i+'"></label>').join('');work.querySelectorAll('[data-unit]').forEach(el=>el.oninput=()=>{width[el.dataset.unit]=+el.value;el.previousElementSibling.textContent=el.value;init()})}
 q('#depth36').oninput=e=>{e.target.previousElementSibling.textContent=e.target.value;widths();init()};
 q('#rate36').oninput=e=>{e.target.previousElementSibling.textContent=e.target.value;previous=null;draw()};
 q('#node36').onchange=()=>{edges();draw()};q('#edge36').onchange=q('#sample36').onchange=draw;
 q('#reset36').onclick=q('#gate36').onchange=init;
 q('#step36').onclick=()=>{stop();if(phase===2)update();else phase++;draw()};
 q('#train36').onclick=()=>{if(timer){stop();draw();return}phase=0;q('#train36').textContent='Pause';let end=epoch+500;timer=setInterval(()=>{for(let n=0;n<5;n++)update();if(epoch>=end)stop();draw()},70)};
 cv.style.touchAction='none';cv.style.cursor='grab';
 cv.onpointerdown=e=>{drag=[e.clientX,e.clientY,angle,tilt];cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!drag)return;angle=drag[2]+.009*(e.clientX-drag[0]);tilt=Math.max(-1,Math.min(1,drag[3]+.008*(e.clientY-drag[1])));draw()};
 cv.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5){let p=spots.find(s=>Math.hypot(s.x-e.offsetX,s.y-e.offsetY)<23);if(p){q('#node36').value=[p.i-1,p.u].join(',');edges();draw()}}drag=null};cv.onpointercancel=()=>drag=null;
 cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();angle+=e.key==='ArrowLeft'?-.12:e.key==='ArrowRight'?.12:0;tilt+=e.key==='ArrowUp'?-.1:e.key==='ArrowDown'?.1:0;draw()}};
 q('#cam36').onclick=()=>{angle=-.35;tilt=.16;draw()};
 widths();init();let ro=new ResizeObserver(draw);ro.observe(cv);clean.push(stop,()=>ro.disconnect())
}

