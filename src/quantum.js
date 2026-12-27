function q37Model(mode,p){
 let seed=p.seed||42;
 function normal(){let u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/4294967296;return Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u())}
 if(mode===0){
 let a=Array.from({length:70},()=>{let x=normal(),y=p.r*x+Math.sqrt(1-p.r*p.r)*normal();return [x,y]});
 let avg=f=>a.reduce((s,v)=>s+f(...v),0)/a.length,m=avg(x=>x),n=avg((x,y)=>y);a=a.map(([x,y])=>[x-m,y-n]);
 let A=avg(x=>x*x),B=avg((x,y)=>x*y),D=avg((x,y)=>y*y),theta=Math.atan2(2*B,A-D)/2,ang=p.angle*Math.PI/180,u=Math.cos(ang),v=Math.sin(ang),total=A+D;
 let best=(total+Math.hypot(A-D,2*B))/2,kept=avg((x,y)=>(x*u+y*v)**2);
 return {a,u,v,theta,best,kept,total,A,B,D}
 }
 if(mode===1){
 let pdf=x=>Math.exp(-.5*((x-p.mu)/p.sd)**2)/(Math.sqrt(2*Math.PI)*p.sd),lo=p.mid-p.span,hi=p.mid+p.span;
 let sum=0;for(let i=0;i<=1000;i++)sum+=(i===0||i===1000?1:i%2?4:2)*pdf(lo+(hi-lo)*i/1000);
 return {lo,hi,pdf,prob:Math.min(1,sum*(hi-lo)/3000)}
 }
 let se=p.sd/Math.sqrt(p.n),margin=[1.644853627,1.959963985,2.575829304][p.level]*se;
 let data=Array.from({length:p.count},()=>{let mean=p.mu+normal()*se;return {mean,hit:Math.abs(mean-p.mu)<=margin}});
 return {se,margin,data,hits:data.filter(r=>r.hit).length}
}
function quantum37(work,clean){
 const q=s=>work.querySelector(s),names=['Principal components','Normal probability','Confidence intervals'];
 const controls=[
 [['r','Population correlation',.85,-.98,.98,.01],['angle','Projection angle (°)',15,-90,90,.1],['seed','Seed',42,1,999,1]],
 [['mu','Mean',0,-4,4,.1],['sd','Standard deviation',1,.2,3,.1],['mid','Interval centre',0,-5,5,.1],['span','Half-width',1,.1,5,.1]],
 [['mu','Population mean',0,-4,4,.1],['sd','Known population SD',2,.2,4,.1],['n','Sample size',25,2,200,1],['level','Confidence level',1,0,2,1],['count','Intervals',40,10,100,5],['seed','Seed',42,1,999,1]]
 ];
 let mode=0,p={},model;
 work.innerHTML=`<div class="qx37">${names.map((t,i)=>'<button data-mode37="'+i+'">'+t+'</button>').join('')}</div><div class="nxgrid"><section class="nxstage"><div class="nxcap"><span id="qtitle"></span><button id="qreset">Reset</button></div><canvas id="qcanvas" role="img" aria-describedby="qnote" aria-label="Experiment graph"></canvas><div class="nxlegend"></div><div class="nxread"></div></section><aside class="nxside"><small>Experiment controls</small><div id="qfields"></div><button id="qaction"></button><div class="nxformula"></div></aside></div><details hidden id="intervalOpen"><summary>Inspect interval values</summary><div tabindex="0" role="region" aria-label="Scrollable confidence intervals"><table><caption>Sample means and interval endpoints, rounded to four decimals</caption><thead><tr><th scope="col">Row</th><th scope="col">Lower</th><th scope="col">Mean</th><th scope="col">Upper</th><th scope="col">Contains μ?</th></tr></thead><tbody></tbody></table></div></details><div class="nxnote"><div><small>Interpretation</small><p id="qnote"></p><details><summary>Try it yourself</summary><p id="qtry"></p></details></div></div>`;
 let cv=q('#qcanvas'),C=['#6ad9ff','#ffae6c','#ff71aa','#72edb7','#d8abff'],fmt=x=>Number(x.toFixed(4)),pct=x=>(100*x).toFixed(2)+'%';
 function draw(){
 let z=model=q37Model(mode,p),w=cv.clientWidth,h=cv.clientHeight,c=cv.getContext('2d');cv.width=w*2;cv.height=h*2;c.scale(2,2);
 let metrics,note,legend;
 function line(x,y,a,b,col='#ffffff22',th=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=th;c.stroke()}
 function dot(x,y,col,r=4){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()}
 function label(t,x,y,color='#e9deef'){c.fillStyle=color;c.font='11px sans-serif';c.textAlign='center';c.fillText(t,x,y)}
 if(mode===0){
 let {a,u,v,theta,total,best,kept}=z,R=Math.max(3,...a.map(([x,y])=>Math.hypot(x,y))),s=(Math.min(w,h)-54)/2/R,X=x=>w/2+x*s,Y=y=>h/2-y*s;
 for(let i=-Math.floor(R);i<=R;i++){line(X(i),Y(-R),X(i),Y(R));line(X(-R),Y(i),X(R),Y(i));if(i){label(i,X(i),Y(0)+14);label(i,X(0)-10,Y(i)+4)}}
 label('X',X(R)+12,Y(0));label('Y',X(0),Y(R)-10);
 function axis(x,y,color){line(X(-R*x),Y(-R*y),X(R*x),Y(R*y),color,2)}
 c.setLineDash([6,5]);axis(Math.cos(theta),Math.sin(theta),C[3]);c.setLineDash([]);axis(u,v,C[2]);
 for(let [x,y] of a){let t=x*u+y*v;line(X(x),Y(y),X(t*u),Y(t*v),'#e8beff45');dot(X(t*u),Y(t*v),C[1],2.5);dot(X(x),Y(y),C[0])}
 metrics={'Retained':pct(kept/total),'PC1 maximum':pct(best/total),'PC1 angle':fmt(theta*180/Math.PI)+'°','Mean error²':fmt(total-kept)};
 legend='● Cyan samples · Orange projections · Pink direction · Dashed green PC1';
 note='The selected line retains '+pct(kept/total)+' of the sample variance. PC1 maximises this fraction and minimises squared perpendicular distance. Sample covariance with divisor n is [['+fmt(z.A)+', '+fmt(z.B)+'], ['+fmt(z.B)+', '+fmt(z.D)+']].';
 }else{
 let left=mode===1?Math.min(p.mu-4*p.sd,z.lo):p.mu-6*z.se,right=mode===1?Math.max(p.mu+4*p.sd,z.hi):p.mu+6*z.se;
 let X=x=>40+(w-80)*(x-left)/(right-left);
 for(let i=0;i<=4;i++){let x=left+(right-left)*i/4;line(X(x),25,X(x),h-40);label(Number(x.toFixed(2)),X(x),h-21)}
 line(40,h-40,w-40,h-40,'#ffffff77');label(mode===1?'Value':'Population mean scale',w/2,h-5);
 if(mode===1){
 let Y=x=>h-40-z.pdf(x)/z.pdf(p.mu)*(h-88);
 let grad=c.createLinearGradient(0,30,0,h-40);grad.addColorStop(0,'#ff629ab0');grad.addColorStop(1,'#a374ff33');
 c.beginPath();c.moveTo(X(z.lo),h-40);for(let i=0;i<=400;i++){let x=z.lo+(z.hi-z.lo)*i/400;c.lineTo(X(x),Y(x))}c.lineTo(X(z.hi),h-40);c.closePath();c.fillStyle=grad;c.fill();
 for(let i=1;i<=700;i++){let x=left+i*(right-left)/700,t=x-(right-left)/700;line(X(t),Y(t),X(x),Y(x),C[0],2)}
 for(let x of [z.lo,z.hi])line(X(x),h-40,X(x),Y(x),C[2],2);
 label('Peak density '+fmt(z.pdf(p.mu)),X(p.mu),30);
 metrics={'Lower':fmt(z.lo),'Upper':fmt(z.hi),'Inside':pct(z.prob),'Outside':pct(1-z.prob)};
 legend='Cyan density curve · Shaded interval probability';note='The shaded area gives P('+fmt(z.lo)+' ≤ X ≤ '+fmt(z.hi)+'). Density is measured per unit. Its height can exceed one while the full area remains one. The vertical scale adapts to the peak.';
 }else{
 let conf=[90,95,99][p.level];line(X(p.mu),23,X(p.mu),h-40,C[4],2);label('μ = '+p.mu,X(p.mu),16,C[4]);
 z.data.forEach(({mean,hit},i)=>{let y=26+(h-70)*(i+.5)/p.count;line(X(mean-z.margin),y,X(mean+z.margin),y,hit?C[0]:C[2],hit?1.5:2.5);dot(X(mean),y,hit?C[0]:C[2],hit?2:3)});
 metrics={'Coverage':pct(z.hits/p.count),'Missed':p.count-z.hits,'Std. error':fmt(z.se),'Width':fmt(2*z.margin)};
 legend='Cyan covers μ · Pink misses μ · Violet population mean';
 note='Each row represents an independent normal sample mean drawn directly from its sampling distribution. '+z.hits+' of '+p.count+' intervals contain μ. The '+conf+'% level describes long-run coverage. The chart rescales with standard error, so use Width to compare sample sizes.'
 }}
 q('.nxread').innerHTML=Object.entries(metrics).map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('');
 intervalTableOpen(work,mode,z);q('.nxlegend').textContent=legend;q('#qnote').textContent=note;cv.setAttribute('aria-label',names[mode]+'. '+note)
 }
 function setup(i){
 mode=i;p={};work.querySelectorAll('[data-mode37]').forEach((b,j)=>b.classList.toggle('active',i===j));
 q('#qtitle').textContent=names[i];q('#qaction').textContent=['Align with PC1','Centre on mean','Resample'][i];
 q('.nxformula').textContent=['Variance along u = uᵀΣu','P(a ≤ X ≤ b) = Φ((b − μ)/σ) − Φ((a − μ)/σ)','Interval = x̄ ± z* σ / √n'][i];
 q('#qtry').textContent=['Align with PC1, then turn the line by 90°. Compare the two retained fractions. Their sum is 100%.','Set mean and centre to zero, SD to 1 and half-width to 1.96. About 95% lies inside.','Keep the seed fixed and increase n from 25 to 100. The interval width halves. Resample to see how coverage varies.'][i];
 q('#qfields').innerHTML=controls[i].map(([k,t,v,min,max,step])=>{p[k]=v;return '<label>'+t+'<output>'+(k==='level'?'95%':v)+'</output><input id="qf'+k+'" data-q="'+k+'" type="range" value="'+v+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>'}).join('');
 work.querySelectorAll('[data-q]').forEach(el=>el.oninput=()=>{let k=el.dataset.q;p[k]=+el.value;el.previousElementSibling.textContent=k==='level'?[90,95,99][p[k]]+'%':el.value;draw()});draw()
 }
 q('#qreset').onclick=()=>setup(mode);q('#qaction').onclick=()=>{let el=q('#qf'+['angle','mid','seed'][mode]);el.value=mode===0?model.theta*180/Math.PI:mode===1?p.mu:p.seed%999+1;el.oninput()};
 work.querySelectorAll('[data-mode37]').forEach((b,i)=>b.onclick=()=>setup(i));
 cv.onclick=e=>{if(mode)return;let a=Math.atan2(cv.clientHeight/2-e.offsetY,e.offsetX-cv.clientWidth/2)*180/Math.PI;let el=q('#qfangle');el.value=(a+270)%180-90;el.oninput()};
 setup(0);let ro=new ResizeObserver(draw);ro.observe(cv);clean.push(()=>ro.disconnect())
}

