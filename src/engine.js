function nxBuild(id,p){
 let m=NexusModel;
 if(id==='sort')return m.pair(m.sorting(p.arr,'Bubble'),m.sorting(p.arr,'Selection'));
 if(id==='cpu')return m.pair(m.schedule(p.arr,Infinity),m.schedule(p.arr,p.q));
 return m[id](p);
}

function nxPaint(id,cv,frames,k,p,cam){
 const ctx=cv.getContext('2d'),w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
 cv.width=w*dpr;cv.height=h*dpr;ctx.scale(dpr,dpr);
 const s=frames[k],C=nxColors,white='#fff6fc',muted='#c5b9cb',grid='#bea2da30';
 function path(points,fill,stroke,width=1){
  ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 function line(a,b,c=grid,d=1){path([a,b],null,c,d)}
 function text(t,x,y,color=white,size=12,align='center'){
  ctx.font='500 '+size+'px system-ui';ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(t,x,y)
 }
 function point([x,y],r,c){
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()
 }
 function box(x,y,W,H,c,r=5){ctx.beginPath();ctx.roundRect(x,y,W,H,r);ctx.fillStyle=c;ctx.fill()}
 if(id==='descent'){
  const top=cam.top,angle=cam.a,cos=Math.cos(angle),sin=Math.sin(angle),tilt=cam.t;
  const scale=cam.zoom*(top?Math.min(w,h)/7.9:Math.min(w/10.6,h/8.65));
  function proj(x,y,z=0){
   let X=x*cos-y*sin,Y=y*cos+x*sin;
   return [w/2+cam.x+scale*(top?x:X),h*(top?.5:.725)+cam.y-scale*(top?y:(Y*Math.sin(tilt)+(z-1.1)*Math.cos(tilt)))]
  }
  const f=NexusModel.f,N=52,points=[],cells=[];
  for(let i=0;i<=N;i++){
   let row=[];points.push(row);
   for(let j=0;j<=N;j++){
    let x=(i/N-.5)*6.6,y=(j/N-.5)*6.6,z=f(x,y);row.push(proj(x,y,z));
    if(i*j)cells.push({i,j,z:f(x-3.3/N,y-3.3/N),depth:x*sin+y*cos})
   }
  }
  for(let i=-3;i<=3;i++){
   line(proj(-3.4,i),proj(3.4,i));line(proj(i,-3.4),proj(i,3.4))
  }
  const palette=[[38,180,228],[68,73,198],[127,45,199],[209,29,142],[255,49,99],[255,154,97],[255,225,182]];
  function shade(z){let q=Math.max(0,Math.min(5.99,(z-.12)*1.41)),i=Math.floor(q);return 'rgb('+palette[i].map((a,j)=>Math.round(a+(q-i)*(palette[i+1][j]-a))).join(',')+')'}
  ctx.lineJoin='round';
  for(let {i,j,z} of cells.sort((a,b)=>b.depth-a.depth)){
   const a=points[i-1][j-1],b=points[i-1][j],c=points[i][j],d=points[i][j-1];
   let col=shade(z);path([a,b,c,d],col,col,1.15);path([b,c,d],null,'#ffeafc61',.6)
  }
  for(let i of [0,N]){path(points[i],null,'#ffdfecaa',1.3);path(points.map(r=>r[i]),null,'#ffdfecaa',1.3)}
  let trail=frames.slice(0,k+1).map(a=>proj(a.x,a.y,a.loss));
  path(trail,null,'#390327',5);path(trail,null,white,2.2);
  for(let a of trail)point(a,3,white);
  let q=trail.at(-1);
  ctx.shadowColor='#fcde51';ctx.shadowBlur=15;point(q,9,'#fff');ctx.shadowBlur=0;point(q,6,'#ffcc29');
  let tx=Math.min(w-58,Math.max(57,q[0]+(q[0]>w*.65?-59:59))),ty=Math.max(38,Math.min(h-25,q[1]-52));
  line(q,[tx,ty],'#fff9',1.3);box(tx-49,ty-16,98,29,'#100918ee',8);text('L = '+s.loss.toFixed(4),tx,ty+3,'#ffe59b');
  const X=48,Y=h-38;
  for(let [a,b,label,col] of [[1,0,'x',C[0]],[0,1,'y',C[3]],[0,0,'L',C[4]]]){
   if(top&&label==='L')continue;
   let dx=top?a:a*cos-b*sin,dy=top?b:(a*sin+b*cos)*Math.sin(tilt)+(label==='L'?Math.cos(tilt):0);
   line([X,Y],[X+25*dx,Y-25*dy],col,2);text(label,X+35*dx,Y-35*dy+4,col)
  }
 }else if(id==='matrix'){
  let range=Math.max(4,Math.abs(s.X)+1,Math.abs(s.Y)+1),u=Math.min(w,h)/2/range;
  let xy=(x,y)=>[w/2+u*x,h/2-u*y],tr=(x,y)=>xy(x*s.A+y*s.B,x*s.C+y*s.D);
  for(let i=-Math.ceil(range);i<=range;i++){
   for(let fn of [xy,tr]){
    let c=fn===xy?(i?grid:'#eee8'):'#a788ff55';
    line(fn(i,-range),fn(i,range),c);line(fn(-range,i),fn(range,i),c)
   }
  }
  for(let [fn,col] of [[xy,C[0]],[tr,C[1]]]){
   path([fn(0,0),fn(1,0),fn(1,1),fn(0,1)],col+'50',col,2);
   line(xy(0,0),fn(p.x,p.y),col,3);point(fn(p.x,p.y),6,col)
  }
  text('x',w-20,h/2+16);text('y',w/2+14,22);
 }else if(id==='sample'){
  let width=(w-66)/21,H=h-94,max=Math.max(...s.counts,1);
  text('Frequency',28,26,muted,12,'left');
  for(let i=0;i<=4;i++){let v=Math.round(max*i/4);line([35,h-50-H*v/max],[w-24,h-50-H*v/max]);text(v,29,h-46-H*v/max,muted,11,'right')}
  s.counts.forEach((n,i)=>{
   let x=39+i*width,y=h-50-H*n/max;
   if(n)box(x,y,width*.87,h-50-y,C[i%16],3);
   if(i%5===0)text(i/20,x+width*.45,h-31);
  });text('Sample mean',w/2,h-9,muted)
 }else if(id==='cpu'||id==='sort'){
  let cpu=id==='cpu',total=frames.length-1;
  for(let j=0;j<2;j++){
   let r=j?s.b:s.a,base=h*j/2,ty=base+h/2-28;
   text((cpu?['FCFS','Round robin']:['Bubble','Selection'])[j],20,base+28,white,15,'left');
   text(cpu?'Wait Σ '+r.wait+' ticks':r.count+' checks  ·  '+r.writes+' writes',w-18,base+28,muted,12,'right');
   if(cpu){
    let step=(w-40)/total;
    for(let i=0;i<total;i++){
     let pid=r.run[i];box(20+i*step,base+55,Math.max(1,step-.8),Math.max(25,h/2-123),pid==null?grid:C[pid],2);
     if(step>20&&pid!=null)text('P'+(pid+1),20+(i+.5)*step,base+75,'#120f20',11);
    }
    text('Remaining   '+r.left.join('  ·  '),20,ty,muted,12,'left');text('t = '+k,w-20,ty,white,12,'right')
   }else{
    let max=Math.max(...p.arr),step=(w-40)/r.a.length;
    r.a.forEach(({v,id},i)=>{
     let x=20+i*step,bh=(h/2-90)*v/max;
     let grad=ctx.createLinearGradient(0,ty-bh,0,ty);grad.addColorStop(0,C[id]);grad.addColorStop(1,C[id]+'66');
     box(x+1,ty-bh,step*.86,bh,grad,4);text(v,x+step*.45,ty-bh-6,white,12);
     if(i===r.i||i===r.j)text('▲',x+step*.45,ty+15,C[5]);
    })
   }
  }line([16,h/2],[w-16,h/2])
 }else if(id==='cache'){
  let row=Math.min(58,(h-72)/p.slots),x=w/2;
  ['Slot','Tag','Bytes'].forEach((v,i)=>text(v,w*(.16+.31*i),34,muted));
  s.lines.forEach((tag,i)=>{
   let a=(tag*p.slots+i)*p.block,y=44+i*row;
   box(15,y,w-30,row-4,i===s.i?(s.hit?'#205c4b':'#823554'):'#ffffff0c');
   [i,tag??'—',tag===null?'Empty':a+' – '+(a+p.block-1)].forEach((v,j)=>text(v,w*(.16+.31*j),y+row/2+3,C[i],14))
  })
 }else{
  let R=Math.min(23,w/(p.hops+1)/3),X=i=>32+(w-64)*i/p.hops,Y=h*.46;
  for(let i=0;i<=p.hops;i++){
   if(i<p.hops)line([X(i),Y],[X(i+1),Y],s.at>=i+1?C[3]:grid,4);
   point([X(i),Y],R,C[i]);text(i===0?'S':i===p.hops?'D':'R'+i,X(i),Y+4,'#11091c',11)
  }
  point([X(s.at),Y-42],8,C[5]);text('Packet',X(s.at),Y-62,C[5]);
  text('Source',32,Y+50);text('Target',w-32,Y+50);text('Elapsed   '+s.time.toFixed(3)+' ms',w/2,h*.78,white,18)
 }
}

let nxTransfer=null;
let nxData;
function nxParse(raw){
 let rows;
 if(raw.trim().startsWith('[')){
  const a=JSON.parse(raw);if(!Array.isArray(a)||a.some(x=>!x||typeof x!=='object'||Array.isArray(x)))throw Error('Use a JSON array of records.');
  const keys=Object.keys(a[0]||{});rows=[keys,...a.map(r=>keys.map(k=>Object.hasOwn(r,k)?r[k]:null))]
 }else{
  rows=[[]];let val='',quoted=false;
  raw=raw.trim().replace(/\r\n?/g,'\n')+'\n';
  for(let i=0;i<raw.length;i++){
   let c=raw[i];
   if(c==='"'){if(quoted&&raw[i+1]==='"'){val+='"';i++}else quoted=!quoted}
   else if(!quoted&&(c===','||c==='\n')){rows.at(-1).push(val);val='';if(c==='\n')rows.push([])}
   else val+=c;
   if(rows.length>5003||rows.at(-1).length>40)throw Error('Maximum 5,000 rows and 40 columns.')
  }
  if(quoted)throw Error('Unclosed quotation mark.');rows.pop()
 }
 let keys=rows.shift().map(x=>String(x).trim());
 if(keys.length<2||keys.length>40||keys.some(x=>!x||x.length>64)||new Set(keys).size!==keys.length||rows.length>5000||rows.length<3)throw Error('Use 2–40 distinct column names and 3–5,000 rows.');
 return {keys,rows}
}
function nxFit(points){
 let n=points.length,avg=f=>points.reduce((a,r)=>a+f(r),0)/n;
 let x=avg(r=>r.x),y=avg(r=>r.y),sx=Math.sqrt(avg(r=>(r.x-x)**2)),sy=Math.sqrt(avg(r=>(r.y-y)**2));
 if(!sx||!sy)throw Error('Choose two columns with variation.');
 let cov=avg(r=>(r.x-x)*(r.y-y)),b=cov/sx**2;
 return {x,y,sx,sy,b,a:y-b*x,r:cov/sx/sy}
}
function nxLearn(rows,rate,steps){
 let train=rows.filter((_,i)=>i%5),test=rows.filter((_,i)=>!(i%5));
 if(train.length<6||new Set(train.map(r=>r.c)).size<2)throw Error('Use at least 8 numeric rows and both classes in the training split.');
 let {x,y,sx,sy}=nxFit(train),w=[0,0,0],history=[];
 const features=r=>[(r.x-x)/sx,(r.y-y)/sy,1],predict=r=>1/(1+Math.exp(-features(r).reduce((s,v,i)=>s+w[i]*v,0)));
 for(let j=0;j<=steps;j++){
  let g=[0,0,0],loss=0;
  for(let r of train){let p=predict(r);loss-=Math.log(Math.max(1e-15,r.c?p:1-p));features(r).forEach((v,i)=>g[i]+=v*(p-r.c))}
  history.push(loss/train.length);
  if(j<steps)w=w.map((v,i)=>v-rate*g[i]/train.length)
 }
 let cm=[0,0,0,0];for(let r of test)cm[2*r.c+Number(predict(r)>=.5)]++;
 return {predict,history,cm,w,accuracy:(cm[0]+cm[3])/test.length}
}
function nxExplore(work,clean,ml){
 function demo(){
  let rows=Array.from({length:125},(_,i)=>{let c=i%2,x=4+2*c+2*Math.sin(i*1.91)+Math.sin(i*.55),y=4+2*c+.5*(x-5)+2*Math.cos(i*.91);return [x.toFixed(2),y.toFixed(2),c]});
  return {keys:['Width','Height','Class'],rows,name:'Seeded sample',ix:0,iy:1,ic:2}
 }
 let d=nxData||(nxData=demo()),model,rows=[],coords=[],tick=0,timer,selected=-1,dead=false;
 work.innerHTML=`<div class="nxgrid"><section class="nxstage"><div class="nxcap"><span id="dataset"></span><button id="switchlab">${ml?'Explore data':'Train classifier'} →</button></div>
 <canvas id="scatter" aria-label="Feature scatter plot. Select a point for its values."></canvas>
 <div class="nxlegend"><span style="color:#61d8ff">● Class 0</span> <span style="color:#ffac67">◆ Class 1</span> <span>${ml?'Ring = test row · shading = prediction':'White line = least squares'}</span></div>
 <div class="nxread"></div><div class="nxcap" id="point" style="padding-bottom:18px"></div></section>
 <aside class="nxside"><small>Local dataset</small><p>CSV with headers or a JSON array. Up to 1 MB. Choose two numeric features and an optional 0/1 class.</p>
 <input style="width:100%" type="file" accept=".csv,.json" id="upload"><div id="fields"></div><button id="demo">Sample data</button>
 ${ml?'<label>Learning rate <output id="eta">0.2</output><input type="range" id="rate" min=".01" max="1" step=".01" value=".2"></label><button id="train">Train</button> <button id="clear">Reset</button><canvas style="height:96px" id="loss" aria-label="Training loss by epoch"></canvas>':''}
 <p role="alert" id="problem" style="color:#ffabc4"></p></aside></div>
 <div class="nxnote"><div><small>${ml?'Logistic regression':'Linear regression'}</small><p id="output"></p><p>${ml?'Every fifth row starting at row 1 is held out. Scaling uses training rows only. Try lowering the learning rate and compare the loss curves. This ordered split may be biased.':'Choose a point to inspect its vertical error. Swap features to see how the fitted line changes. Correlation describes association, not causation.'}</p></div></div>`;
 const q=s=>$(s,work),cv=q('#scatter'),msg=q('#problem');
 function fields(){
 q('#fields').innerHTML=['Horizontal · X','Vertical · Y','Class'].map((name,i)=>'<label>'+name+'<select style="display:block;width:100%" data-col="'+i+'">'+(i===2?'<option value="-1">None</option>':'')+d.keys.map((k,j)=>'<option value="'+j+'" '+(j===[d.ix,d.iy,d.ic][i]?'selected':'')+'>'+esc(k)+'</option>').join('')+'</select></label>').join('');
 $$('[data-col]',work).forEach(el=>el.onchange=()=>{d[['ix','iy','ic'][el.dataset.col]]=+el.value;reset()})
 }
 function stop(){clearInterval(timer);timer=null;if(ml)q('#train').textContent=tick>=200?'Replay':tick?'Resume':'Train'}
 function reset(){stop();tick=0;selected=-1;if(ml)q('#train').textContent='Train';draw()}
 function draw(){
 let w=cv.clientWidth,h=cv.clientHeight,c=cv.getContext('2d');cv.width=w*2;cv.height=h*2;c.scale(2,2);
 coords=[];msg.textContent='';q('.nxread').innerHTML='';q('#point').textContent='';q('#output').textContent='';q('#dataset').textContent=d.name.slice(0,23);
 if(ml){q('#loss').width=q('#loss').clientWidth;q('#train').disabled=true}
 try{
 if(d.ix===d.iy||[d.ix,d.iy].includes(d.ic))throw Error('Choose distinct features and class.');
 if(ml&&d.ic<0)throw Error('Select a binary class column to train.');
 const num=v=>typeof v==='number'||typeof v==='string'&&v.trim()?Number(v):NaN;
 rows=d.rows.map((r,i)=>({x:num(r[d.ix]),y:num(r[d.iy]),c:d.ic<0?0:num(r[d.ic]),i})).filter(r=>[r.x,r.y,r.c].every(v=>Number.isFinite(v)&&Math.abs(v)<=1e12));
 if(rows.length<3||rows.some(r=>r.c!==0&&r.c!==1))throw Error('Need numeric X and Y. Choose 0/1 labels or None.');
 let fit=nxFit(rows),f=v=>Number(v.toPrecision(4)),ext=k=>{let a=rows.map(r=>r[k]),lo=Math.min(...a),hi=Math.max(...a),pad=(hi-lo)*.08;return [lo-pad,hi+pad-lo+pad]};
 let [x,X]=ext('x'),[y,Y]=ext('y'),W=w-92,H=h-70,px=v=>64+W*(v-x)/X,py=v=>20+H*(1-(v-y)/Y);
 function line(a,b,u,v,col){c.strokeStyle=col;c.beginPath();c.moveTo(a,b);c.lineTo(u,v);c.stroke()}
 if(ml){
 model=nxLearn(rows,+q('#rate').value,tick);q('#train').disabled=false;
 for(let i=0;i<W;i+=6)for(let j=0;j<H;j+=6){let p=model.predict({x:x+X*i/W,y:y+Y*(1-j/H)});c.fillStyle=p>.5?'#ff904025':'#57bfff25';c.fillRect(i+64,j+20,6,6)}
 let l=q('#loss'),g=l.getContext('2d');l.height=96;g.fillStyle='white';g.fillText('Training loss · epoch 0 to '+tick,5,17);g.strokeStyle='#ff6699';g.beginPath();model.history.forEach((v,i)=>g.lineTo(5+i*(l.width-10)/Math.max(1,tick),90-65*v/Math.max(...model.history)));g.stroke()
 }
 c.font='11px sans-serif';c.fillStyle='#ddd';
 for(let i=0;i<=4;i++){
 let u=64+i*W/4,v=20+i*H/4;line(u,20,u,H+20,'#fff2');line(64,v,64+W,v,'#fff2');c.textAlign='center';c.fillText(f(x+i*X/4),u,H+37,50);c.textAlign='right';c.fillText(f(y+Y-i*Y/4),58,v+4,51)
 }
 c.textAlign='center';c.fillText(d.keys[d.ix],w/2,h-8,W);c.fillText(d.keys[d.iy],w/2,13,W);
 c.save();c.beginPath();c.rect(64,20,W,H);c.clip();
 if(!ml)line(64,py(fit.a+x*fit.b),64+W,py(fit.a+(x+X)*fit.b),'white');
 rows.forEach((r,i)=>{let a=px(r.x),b=py(r.y);coords.push([a,b]);c.fillStyle=r.c?'#ffa563':'#61d8ff';c.beginPath();if(r.c){c.moveTo(a,b-5);c.lineTo(a+5,b);c.lineTo(a,b+5);c.lineTo(a-5,b);c.closePath()}else c.arc(a,b,4,0,7);c.fill();if((ml&&i%5===0)||i===selected){c.beginPath();c.arc(a,b,i===selected?10:6,0,7);c.strokeStyle=i===selected?'#ffef70':'white';c.stroke()}})
 c.restore();
 let metrics=ml?{'Epoch':tick,'Loss':f(model.history.at(-1)),'Test accuracy':f(model.accuracy*100)+'%'}:{'Rows':rows.length,'Mean X':f(fit.x),'Mean Y':f(fit.y),'Pearson r':f(fit.r)};
 q('.nxread').innerHTML=Object.entries(metrics).map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('');
 let r=rows[selected];q('#point').textContent=r?'Row '+(r.i+1)+' · ('+r.x+', '+r.y+') · '+(ml?'P(1) = '+f(model.predict(r)):'Residual = '+f(r.y-fit.a-r.x*fit.b)):'Select a point to inspect it.';
 q('#output').textContent=(ml?'Test counts · TN, FP, FN, TP = '+model.cm.join(', ')+' · Standardised weights and intercept = '+model.w.map(f).join(', '):'ŷ = '+f(fit.a)+' + ('+f(fit.b)+')x · R² = '+f(fit.r**2))+' · '+(d.rows.length-rows.length)+' rows excluded (missing, nonnumeric or outside ±10¹²).';
 }catch(e){stop();msg.textContent=e.message}
 }
 cv.onclick=e=>{let dist=15;coords.forEach(([a,b],i)=>{let t=Math.hypot(e.offsetX-a,e.offsetY-b);if(t<dist){dist=t;selected=i}});draw()};
 q('#switchlab').onclick=()=>go('nexus/'+(ml?'observatory':'synapse'));
 q('#demo').onclick=()=>{d=nxData=demo();fields();reset()};
 q('#upload').onchange=async e=>{let file=e.target.files[0];if(!file)return;stop();try{if(file.size>1000000)throw Error('File exceeds 1 MB');let a=nxParse(await file.text());if(dead)return;d=nxData={...a,name:file.name,ix:0,iy:1,ic:-1};fields();reset()}catch(error){msg.textContent=error.message}};
 if(ml){
 q('#rate').oninput=e=>{q('#eta').textContent=e.target.value;reset()};
 q('#clear').onclick=reset;
 q('#train').onclick=()=>{if(timer)return stop();if(tick>=200)tick=0;q('#train').textContent='Pause';timer=setInterval(()=>{tick+=5;draw();if(tick>=200)stop()},120)}
 }
 fields();reset();let ro=new ResizeObserver(draw);ro.observe(cv);clean.push(()=>{dead=true;stop();ro.disconnect()})
}

function nxGenerate(shape,noise,seed){
 let rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),a=[];
 for(let i=0;i<180;i++){
 let c=i%2,t=rand()*6.283185,r=(c?.73:.3)+noise*(rand()-.5),x=r*Math.cos(t),y=r*Math.sin(t);
 if(shape==='XOR'){x=(i%4<2?1:-1)*(.12+rand()*.65);y=Math.sign(x)*(c?-1:1)*(.12+rand()*.65)}
 if(shape==='Clusters'){x=(c?1:-1)*.45+.6*(rand()-.5);y=rand()*1.4-.7}
 let jitter=v=>Math.min(.98,Math.max(-.98,v+noise*(rand()-.5)));
 a.push([jitter(x),jitter(y),c])
 }return a
}
function nxNet(n,seed){
 let rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*2-1;
 let w=Array.from({length:n},()=>[rand()*2,rand()*2,rand(),rand()]),b=[0,0,0];
 const hidden=(a,x,y)=>Math.tanh(a[0]*x+a[1]*y+a[2]);
 function predict(x,y){let z=b[2]+x*b[0]+y*b[1];for(let a of w)z+=a[3]*hidden(a,x,y);return 1/(1+Math.exp(-z))}
 function step(data,rate){
 let g=w.map(()=>[0,0,0,0]),d=[0,0,0];
 for(let [x,y,c] of data){
 let err=predict(x,y)-c;d[2]+=err;if(!n){d[0]+=err*x;d[1]+=err*y}
 for(let j=0;j<n;j++){let h=hidden(w[j],x,y),v=err*w[j][3]*(1-h*h);g[j][0]+=v*x;g[j][1]+=v*y;g[j][2]+=v;g[j][3]+=err*h}
 }
 const update=(a,i)=>a.forEach((v,j)=>a[j]-=rate*i[j]/data.length);
 update(b,d);w.forEach((a,j)=>update(a,g[j]))
 }
 function score(data){let hit=0,loss=0;for(let [x,y,c] of data){let p=predict(x,y);hit+=Number((p>=.5)===!!c);loss-=Math.log(Math.max(1e-12,c?p:1-p))}return [hit/data.length,loss/data.length]}
 return {predict,step,score}
}
function nxSandbox(work,clean){
 work.innerHTML=`<div class="nxgrid"><section class="nxstage"><div class="nxcap"><span>Decision boundaries</span><button id="export32">Save CSV ↓</button></div>
 <div class="plots32">${['Logistic regression','Neural network'].map((v,i)=>'<div><strong>'+v+'</strong><canvas aria-label="'+v+' decision map"></canvas><div class="read32"></div></div>').join('')}</div>
 <div class="nxlegend"><span style="color:#61d8ff">● Class 0</span><span style="color:#ffad69">◆ Class 1</span>◯ Validation · Shading shows predicted class</div>
 <div class="nxplayer"><button id="nx-play" style="width:auto;padding:0 18px">Train</button><button id="step32">+1 epoch</button><button id="reset32">Reset</button><output id="epoch32"></output></div></section>
 <aside class="nxside"><small>Experiment settings</small><label>Dataset <select id="kind32"><option>Rings</option><option>XOR</option><option>Clusters</option></select></label>
 <label>Seed <input type="number" id="seed32" min="1" max="99999" value="42" style="width:94px;background:#201620;border:1px solid #ffffff33;border-radius:8px;padding:6px"></label>
 ${[['noise32','Noise',0,.8,.02,.14],['units32','Hidden neurons',2,16,1,8],['rate32','Learning rate',.01,1,.01,.5]].map(([key,t,min,max,step,v])=>'<label>'+t+'<output>'+v+'</output><input id="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join('')}
 <label>Draw on either plot <select id="brush32"><option>Class 0</option><option>Class 1</option></select></label>
 <button id="undo32">Undo point</button> <button id="send32">Observatory →</button><p>Changing data or settings restarts both models. Changing the dataset, seed or noise clears drawn points.</p></aside></div>
 <div class="nxnote"><div><small>Learning guide</small><p id="guide32"></p><p>Both models use the same points and full-batch updates. The neural network uses one tanh hidden layer. Every fifth point is reserved for validation. Both axes run from −1 to 1.</p></div></div>`;
 let q=s=>work.querySelector(s),plots=[...work.querySelectorAll('canvas')],data,models,train,val,k,timer;
 const seed=()=>Math.min(99999,Math.max(1,Math.round(+q('#seed32').value||1)));
 function stop(){clearInterval(timer);timer=null;q('#nx-play').textContent=k===500?'Replay':'Train'}
 function draw(){
 let results=models.map((m,i)=>{
 let canvas=plots[i],c=canvas.getContext('2d');canvas.width=canvas.height=480;
 for(let j=0;j<480;j+=6)for(let l=0;l<480;l+=6){
 let p=m.predict((j+3)/240-1,1-(l+3)/240);
 c.fillStyle=p>=.5?'rgba(255,132,61,'+(.12+.55*(p-.5))+')':'rgba(32,171,255,'+(.12+.55*(.5-p))+')';c.fillRect(j,l,6,6)
 }
 c.fillStyle='#ffffff30';for(let j=0;j<=480;j+=60){c.fillRect(j,0,1,480);c.fillRect(0,j,480,1)}
 data.forEach(([a,b,t],j)=>{let x=(1+a)*240,y=(1-b)*240;c.fillStyle=t?'#ffac64':'#65ddff';c.beginPath();if(t){c.moveTo(x,y-6);c.lineTo(x+6,y);c.lineTo(x,y+6);c.lineTo(x-6,y)}else c.arc(x,y,5,0,7);c.fill();if(j%5===0){c.strokeStyle='white';c.beginPath();c.arc(x,y,8,0,7);c.stroke()}});
 let [acc,loss]=m.score(val);canvas.nextElementSibling.textContent=(100*acc).toFixed(1)+'% validation · loss '+loss.toFixed(3);return acc
 });
 q('#epoch32').textContent='Epoch '+k+' / 500';q('#undo32').disabled=data.length<=180;
 q('#guide32').textContent=train.length+' training · '+val.length+' validation. '+(!k?'Predict which model can separate these points, then press Train.':Math.abs(results[1]-results[0])<.001?'Both models have equal validation accuracy. Compare their losses.':(results[1]>results[0]?'Neural network':'Logistic regression')+' leads by '+(100*Math.abs(results[1]-results[0])).toFixed(1)+' percentage points on this split. Try another seed to check whether the lead holds.')
 }
 function reset(fresh){k=0;stop();if(fresh)data=nxGenerate(q('#kind32').value,+q('#noise32').value,seed());models=[nxNet(0,seed()),nxNet(+q('#units32').value,seed())];train=data.filter((_,i)=>i%5);val=data.filter((_,i)=>i%5===0);draw()}
 function advance(n){for(let i=0;i<n&&k<500;i++,k++)models.forEach(m=>m.step(train,+q('#rate32').value));if(k===500)stop();draw()}
 q('#nx-play').onclick=()=>{if(timer)return stop();if(k===500)reset(false);q('#nx-play').textContent='Pause';timer=setInterval(()=>advance(5),85)};
 q('#step32').onclick=()=>{stop();advance(1)};q('#reset32').onclick=()=>reset(false);
 q('#kind32').onchange=()=>reset(true);q('#seed32').onchange=e=>{e.target.value=seed();reset(true)};
 work.querySelectorAll('input[type=range]').forEach(el=>el.oninput=()=>{el.previousElementSibling.textContent=el.value;reset(el.id==='noise32')});
 plots.forEach(cv=>cv.onclick=e=>{if(data.length>=500)return toast('500-point limit reached');data.push([2*e.offsetX/cv.clientWidth-1,1-2*e.offsetY/cv.clientHeight,q('#brush32').selectedIndex]);reset(false)});
 q('#undo32').onclick=()=>{if(data.length>180)data.pop();reset(false)};
 q('#send32').onclick=()=>{if(nxData&&!confirm('Replace the current Observatory data with these points?'))return;nxData={name:'Sandbox',keys:['X','Y','Class'],rows:data,ix:0,iy:1,ic:2};go('nexus/observatory')};
 q('#export32').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['X,Y,Class\n'+data.map(r=>r.join(',')).join('\n')],{type:'text/csv'}));a.download='axiom-'+seed()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
 clean.push(stop);reset(true)
}

function cxDay(date=new Date()){return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000}
function cxCards(){
 return Object.entries(labs).flatMap(([id,l])=>[[l.q,l.opts,l.answer,l.why],...extras[id]].map(([q,opts,correct,why],i)=>({id:id+'-'+i,lab:id,track:l.track,title:l.title,q,opts,correct,why})))
}
function cxAnswer(prev,ok,day){
 const level=ok?prev?.last===day&&prev.level?prev.level:Math.min(5,(prev?.level||0)+1):0;
 return {level,due:day+[1,1,3,7,14,30][level],miss:(prev?.miss||0)+Number(!ok),total:(prev?.total||0)+1,last:day}
}
function cxClean(o){
 const a={};
 for(let {id} of cxCards()){
 let v=o?.[id];if(v&&['level','due','miss','total','last'].every(k=>Number.isSafeInteger(v[k])&&v[k]>=0)&&v.level<=5&&v.miss<=v.total&&v.due<1000000)a[id]=v
 }return a
}
function cxRecord(id,ok){
 let a=state.cortex||(state.cortex={});a[id]=cxAnswer(a[id],ok,cxDay());state.cxLog={...state.cxLog,[cxDay()]:true};save()
}
