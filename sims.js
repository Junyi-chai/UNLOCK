/* UNLOCK simulation lab: parameter-driven simulations from a registry.
   Physics lives in pure functions (PHYS) with reference tests (TESTS), kept apart from drawing and from any AI text. */
(()=>{
const {$,$$,esc,toast,RM}=window.U;

/* ---------- physics: pure, deterministic, tested ---------- */
const PHYS={
  G:{earth:9.8,moon:1.6,mars:3.7},
  accel:(F,m)=>m>0&&isFinite(F)?F/m:NaN,
  fromRest:(a,t)=>({v:a*t,s:0.5*a*t*t}),
  series:(r1,r2)=>r1+r2,
  parallel:(r1,r2)=>r1>0&&r2>0?r1*r2/(r1+r2):NaN,
  current:(V,R)=>R>0?V/R:NaN,
  dropSpeed:(h,g,loss)=>h>=0&&g>0?Math.sqrt(2*g*h*(1-loss)):NaN,
  gpe:(m,g,h)=>m*g*h,
  ke:(m,v)=>0.5*m*v*v,
  wavelength:(v,f)=>f>0?v/f:NaN,
  projectile:(u,deg,g)=>{const th=deg*Math.PI/180,vx=u*Math.cos(th),vy=u*Math.sin(th),T=2*vy/g;return{T,R:vx*T,H:vy*vy/(2*g),vx,vy}}
};
const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));
const TESTS=[
  ['F = ma: 10 N on 2 kg gives 5 m/s²',()=>near(PHYS.accel(10,2),5)],
  ['From rest at 2 m/s² for 3 s: 6 m/s after 9 m',()=>{const r=PHYS.fromRest(2,3);return near(r.v,6)&&near(r.s,9)}],
  ['A mass of zero is rejected, not divided by',()=>isNaN(PHYS.accel(5,0))],
  ['Series: 100 Ω + 200 Ω = 300 Ω',()=>near(PHYS.series(100,200),300)],
  ['Parallel: 100 Ω with 100 Ω = 50 Ω',()=>near(PHYS.parallel(100,100),50)],
  ['V = IR: 6 V across 300 Ω drives 0.02 A',()=>near(PHYS.current(6,300),0.02)],
  ['A 5 m drop with no losses reaches √98 = 9.90 m/s',()=>near(PHYS.dropSpeed(5,9.8,0),Math.sqrt(98))],
  ['Energy is conserved: mgh = ½mv² when nothing is lost',()=>near(PHYS.ke(2,PHYS.dropSpeed(3,9.8,0)),PHYS.gpe(2,9.8,3),1e-9)],
  ['v = fλ: 4 m/s at 2 Hz gives λ = 2 m',()=>near(PHYS.wavelength(4,2),2)],
  ['20 m/s at 30°: range = u² sin 2θ ÷ g = 35.3 m',()=>near(PHYS.projectile(20,30,9.8).R,400*Math.sin(Math.PI/3)/9.8,1e-9)],
  ['45° beats 44° and 46° for range',()=>{const r=a=>PHYS.projectile(20,a,9.8).R;return r(45)>r(44)&&r(45)>r(46)}],
  ['Complementary angles (30° and 60°) land together',()=>near(PHYS.projectile(15,30,9.8).R,PHYS.projectile(15,60,9.8).R,1e-9)]
];
const RESULTS=TESTS.map(([n,f])=>{let ok=false;try{ok=!!f()}catch(e){}return [n,ok]});

/* ---------- registry: concept -> simulation and parameter schema ---------- */
const SIMS=[
 {id:'force',title:'Force and acceleration',eq:'F = ma',run:'Push the trolley',
  vars:[['F','Push force',0,40,1,'N',12],['m','Mass of the trolley',0.5,20,0.5,'kg',2]],
  assume:'Constant force and mass, starting from rest, with no friction. The track is 20 m long.',
  real:'A loaded shopping trolley is much harder to speed up than an empty one.',
  predict:{q:'You double the mass but push with the same force. The acceleration…',o:['Doubles','Halves','Stays the same'],a:1,why:'a = F ÷ m, so twice the mass means half the acceleration.'},
  prob:{q:'A 4 kg trolley is pushed with 12 N. What is its acceleration?',a:3,tol:0.05,u:'m/s²',hint:'Which equation links force, mass and acceleration?',dir:'Rearrange F = ma to a = F ÷ m.',how:'a = F ÷ m = 12 ÷ 4 = 3 m/s²'}},
 {id:'circuit',title:'Low-voltage DC circuits',eq:'V = IR',
  vars:[['V','Battery voltage',1.5,12,0.5,'V',6],['r1','Resistor 1',10,500,10,'Ω',100],['r2','Resistor 2',10,500,10,'Ω',200]],
  modes:[['series','Series'],['parallel','Parallel']],
  assume:'An ideal battery and ideal wires. Resistors do not heat up or change value. Low voltage only.',
  real:'Lights in a house are wired in parallel, so each one gets the full voltage and can be switched alone.',
  predict:{q:'You switch the resistors from series to parallel. The current from the battery…',o:['Goes up','Goes down','Stays the same'],a:0,why:'In parallel there are two paths, so the total resistance is lower than either resistor and more current flows.'},
  prob:{q:'A 9 V battery drives a circuit of 450 Ω in total. What current flows?',a:20,tol:0.3,u:'mA',hint:'Which equation links voltage, current and resistance?',dir:'Use I = V ÷ R, then turn amps into milliamps (× 1000).',how:'I = V ÷ R = 9 ÷ 450 = 0.02 A = 20 mA'}},
 {id:'energy',title:'Energy and motion',eq:'mgh = ½mv²',run:'Drop the ball',
  vars:[['h','Drop height',0.5,20,0.5,'m',5],['m','Mass',0.1,5,0.1,'kg',1],['loss','Energy lost to air and friction',0,50,5,'%',0]],
  assume:'g = 9.8 N/kg. Losses are a fixed share of the energy, spread evenly over the fall.',
  real:'A roller coaster\'s first drop sets the energy for the whole ride.',
  predict:{q:'You double the drop height. The speed at the bottom…',o:['Doubles','Goes up about 1.4 times','Goes up four times'],a:1,why:'v = √(2gh), so doubling h multiplies v by √2, about 1.41. Mass makes no difference.'},
  prob:{q:'A ball drops 1.25 m with no energy lost. How fast is it going at the bottom? (g = 9.8 N/kg)',a:4.95,tol:0.04,u:'m/s',hint:'Where does the gravity store\'s energy go as it falls?',dir:'Set mgh = ½mv². The mass cancels, so v = √(2gh).',how:'v = √(2 × 9.8 × 1.25) = √24.5 ≈ 4.95 m/s'}},
 {id:'waves',title:'Waves',eq:'v = fλ',
  vars:[['f','How fast you shake it (frequency)',0.5,4,0.1,'Hz',1.5],['v','Wave speed on this rope',1,8,0.5,'m/s',4]],
  assume:'An ideal wave with no damping. The rope sets the speed; your hand sets the frequency.',
  real:'Pressing a guitar string shorter raises the frequency of the note.',
  predict:{q:'You shake the same rope faster. The wavelength…',o:['Gets longer','Gets shorter','Stays the same'],a:1,why:'The rope fixes the speed, so λ = v ÷ f gets shorter as f goes up.'},
  prob:{q:'A 680 Hz sound travels at 340 m/s. What is its wavelength?',a:0.5,tol:0.01,u:'m',hint:'Which equation links speed, frequency and wavelength?',dir:'Rearrange v = fλ to λ = v ÷ f.',how:'λ = v ÷ f = 340 ÷ 680 = 0.5 m'}},
 {id:'proj',title:'Projectile motion',eq:'R = u² sin 2θ ÷ g',run:'Launch',
  vars:[['u','Launch speed',5,30,1,'m/s',15],['ang','Launch angle',5,85,1,'°',30]],
  modes:[['earth','Earth'],['moon','Moon'],['mars','Mars']],
  assume:'Constant gravity, no air resistance, and it lands at the height it was launched from.',
  real:'A shot-putter launches a little below 45° because they release above the ground and air drags the shot.',
  predict:{q:'Which launch angle sends the ball furthest?',o:['30°','45°','60°'],a:1,why:'Range depends on sin 2θ, which is largest when 2θ = 90°, so θ = 45°. 30° and 60° land in the same place.'},
  prob:{q:'On the Moon (g = 1.6 N/kg) a ball is thrown at 8 m/s at 45°. How far does it travel?',a:40,tol:0.5,u:'m',hint:'Which angle gives sin 2θ = 1?',dir:'At 45°, R = u² ÷ g.',how:'R = u² sin 90° ÷ g = 64 ÷ 1.6 = 40 m'}},
 {id:'moments',title:'Moments and balance',eq:'M = Fd',link:'#lab'}
];
const SIM=id=>SIMS.find(s=>s.id===id);

/* ---------- state ---------- */
const KEY='unlock-sims-v1';
let ST={};try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
ST.cur=ST.cur&&SIM(ST.cur)&&!SIM(ST.cur).link?ST.cur:'force';ST.v=ST.v||{};ST.f=ST.f||{};ST.mode=ST.mode||{};
const vals=id=>{const s=SIM(id);ST.v[id]=ST.v[id]||{};s.vars.forEach(([k,,a,b,,,d])=>{let x=+ST.v[id][k];if(!isFinite(x))x=d;ST.v[id][k]=Math.min(b,Math.max(a,x))});return ST.v[id]};
const flow=id=>ST.f[id]=ST.f[id]||{pick:null,obs:false,tries:0,solved:false};
const mode=id=>ST.mode[id]||(SIM(id).modes?SIM(id).modes[0][0]:null);

/* ---------- view markup ---------- */
const sec=document.createElement('section');sec.className='view band';sec.id='v-sims';sec.hidden=true;
sec.innerHTML=`<div class="app">
 <div class="apphead"><div><span class="tag">Simulation lab</span><h1 style="margin-top:12px">Experiment before you build</h1><p class="lead" style="margin-top:10px">Predict, change a variable, watch what happens, explain it, then solve a new problem on your own. Every simulation runs on tested equations, not AI guesses.</p></div>
  <button class="pill-ok" id="simTests" aria-expanded="false"></button></div>
 <div class="simtests card pad" id="simTestList" hidden></div>
 <div class="simtabs" id="simTabs" role="tablist" aria-label="Choose a simulation"></div>
 <div class="labgrid">
  <div class="stack">
   <div class="card qfig night simfig"><div class="simhead"><b id="simTitle"></b><span class="eqn" id="simEq"></span></div><canvas id="simCv" width="800" height="400" role="img"></canvas><div class="readout simread" id="simRead"></div></div>
   <div class="card pad stack" id="simFlow"></div>
  </div>
  <aside class="card pad ctrl">
   <div id="simModes"></div>
   <div id="simSliders" class="ctrl"></div>
   <div class="row" style="gap:8px"><button class="btn" id="simRun"></button><button class="btn ghost small" id="simReset">Reset</button></div>
   <div class="box"><h4>In the real world</h4><p class="small" id="simReal"></p></div>
   <details class="note" open><summary>Model assumptions</summary><p style="margin-top:6px" id="simAssume"></p></details>
  </aside>
 </div>
</div>`;
$('main').appendChild(sec);

const cv=$('#simCv'),cx=cv.getContext('2d');const W=800,H=400;
const C={lime:'#e4eeb2',apr:'#f0a173',gold:'#d9bf7a',fern:'#5d8a73',ink:'#eef3e2',mute:'rgba(228,238,178,.45)',faint:'rgba(228,238,178,.12)',grid:'rgba(228,238,178,.07)'};
function fit(){const d=Math.min(2,window.devicePixelRatio||1);if(cv.width!==W*d){cv.width=W*d;cv.height=H*d}cx.setTransform(d,0,0,d,0,0)}
const fmt=(x,dp=2)=>!isFinite(x)?'–':Math.abs(x)>=1000?Math.round(x).toLocaleString('en-GB'):(+x.toFixed(dp)).toString();
function arrow(x1,y1,x2,y2,col,w=4){cx.strokeStyle=col;cx.fillStyle=col;cx.lineWidth=w;cx.lineCap='round';cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();const a=Math.atan2(y2-y1,x2-x1),L=12;cx.beginPath();cx.moveTo(x2+Math.cos(a)*4,y2+Math.sin(a)*4);cx.lineTo(x2-Math.cos(a-.5)*L,y2-Math.sin(a-.5)*L);cx.lineTo(x2-Math.cos(a+.5)*L,y2-Math.sin(a+.5)*L);cx.closePath();cx.fill()}
function text(t,x,y,col=C.ink,size=14,align='left',weight=600){cx.fillStyle=col;cx.font=`${weight} ${size}px Figtree,system-ui,sans-serif`;cx.textAlign=align;cx.textBaseline='middle';cx.fillText(t,x,y)}
function rr(x,y,w,h,r){cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h)}

/* ---------- run state ---------- */
let run=null;   // {t0} while a run animates
let last=0,tWave=0,dotOff=[0,0,0];
const ghosts=ST.ghosts||[];  // projectile traces

/* ---------- drawing per simulation ---------- */
const DRAW={
 force(el){const v=vals('force'),a=PHYS.accel(v.F,v.m),track=20,px=33,x0=70,gy=300;
  const tEnd=a>0?Math.min(4,Math.sqrt(2*track/a)):4;const t=run?Math.min(el,tEnd):(ST.done&&ST.done.force?ST.done.force:0);const {v:vel,s}=PHYS.fromRest(a,t);
  cx.strokeStyle=C.faint;cx.lineWidth=2;cx.beginPath();cx.moveTo(x0-20,gy);cx.lineTo(x0+track*px+20,gy);cx.stroke();
  for(let m=0;m<=track;m+=2){cx.fillStyle=C.mute;cx.fillRect(x0+m*px-1,gy+4,2,m%10?6:12);if(m%4===0)text(m+' m',x0+m*px,gy+28,C.mute,12,'center',500)}
  const cw=46+v.m*2.6,ch=26+v.m*1.4,x=x0+s*px;
  rr(x,gy-ch-12,cw,ch,7);cx.fillStyle='#2f6b54';cx.fill();cx.strokeStyle='rgba(228,238,178,.5)';cx.lineWidth=1.5;cx.stroke();
  text(fmt(v.m,1)+' kg',x+cw/2,gy-ch/2-12,C.lime,13,'center',700);
  cx.fillStyle='#12291f';cx.strokeStyle=C.gold;cx.lineWidth=2;[x+12,x+cw-12].forEach(wx=>{cx.beginPath();cx.arc(wx,gy-8,7,0,7);cx.fill();cx.stroke()});
  if(v.F>0){const L=14+v.F*2.4;arrow(x-L-6,gy-ch/2-12,x-6,gy-ch/2-12,C.apr,5);text('F = '+fmt(v.F,0)+' N',x-L/2-6,gy-ch/2-34,C.apr,13,'center',700)}
  // v-t graph
  const gx=470,gy0=40,gw=290,gh=150,vmax=Math.max(1,a*tEnd);
  cx.strokeStyle=C.mute;cx.lineWidth=1.2;cx.beginPath();cx.moveTo(gx,gy0);cx.lineTo(gx,gy0+gh);cx.lineTo(gx+gw,gy0+gh);cx.stroke();
  text('speed (m/s)',gx,gy0-14,C.mute,12,'left',500);text('time (s)',gx+gw,gy0+gh+16,C.mute,12,'right',500);text(fmt(vmax,1),gx-6,gy0,C.mute,11,'right',500);text('0',gx-6,gy0+gh,C.mute,11,'right',500);text(fmt(tEnd,1),gx+gw,gy0+gh+4,C.mute,11,'right',500);
  if(t>0){cx.strokeStyle=C.lime;cx.lineWidth=3;cx.beginPath();cx.moveTo(gx,gy0+gh);cx.lineTo(gx+gw*t/tEnd,gy0+gh-gh*(a*t)/vmax);cx.stroke()}
  return [[fmt(a)+' m/s²','Acceleration, a = F ÷ m'],[fmt(vel,1)+' m/s','Speed '+(t>=tEnd&&t>0?'at the end':'now')],[fmt(s,1)+' m','Distance after '+fmt(t,1)+' s']]},
 circuit(el,dt){const v=vals('circuit'),md=mode('circuit'),R=md==='series'?PHYS.series(v.r1,v.r2):PHYS.parallel(v.r1,v.r2),I=PHYS.current(v.V,R);
  const I1=md==='series'?I:v.V/v.r1,I2=md==='series'?I:v.V/v.r2;
  const sp=i=>18+260*i/(i+0.06);
  dotOff[0]+=sp(I)*dt;dotOff[1]+=sp(I1)*dt;dotOff[2]+=sp(I2)*dt;
  const L=120,Rr=680,T=80,B=330;
  const paths=md==='series'?[[[L,B],[L,T],[Rr,T],[Rr,B],[L,B]]]:[[[300,T],[L,T],[L,B],[Rr,B],[Rr,T],[560,T]],[[300,T],[560,T]],[[300,T],[300,205],[560,205],[560,T]]];
  cx.strokeStyle='rgba(228,238,178,.55)';cx.lineWidth=3;cx.lineJoin='round';
  paths.forEach(p=>{cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke()});
  if(md!=='series'){cx.fillStyle=C.lime;[[300,T],[560,T]].forEach(([x,y])=>{cx.beginPath();cx.arc(x,y,5,0,7);cx.fill()})}
  // dots: in parallel the outer loop runs from node B round to node A, then each branch from A to B
  const along=(p,d)=>{let segs=[],tot=0;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);segs.push(l);tot+=l}let o=((d%tot)+tot)%tot;for(let i=0;i<segs.length;i++){if(o<=segs[i]){const f=o/segs[i];return [p[i][0]+(p[i+1][0]-p[i][0])*f,p[i][1]+(p[i+1][1]-p[i][1])*f]}o-=segs[i]}return p[0]};
  const plen=p=>p.slice(1).reduce((a,q,i)=>a+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
  const drawDots=(p,off,dir)=>{const n=Math.max(2,Math.round(plen(p)/34));cx.fillStyle=C.gold;for(let k=0;k<n;k++){const [x,y]=along(p,(dir?-1:1)*off+k*plen(p)/n);cx.beginPath();cx.arc(x,y,3.6,0,7);cx.fill()}};
  if(md==='series')drawDots([...paths[0]].reverse(),dotOff[0],false);
  else{drawDots([...paths[0]].reverse(),dotOff[0],false);drawDots(paths[1],dotOff[1],false);drawDots(paths[2],dotOff[2],false)}
  // battery
  cx.fillStyle='#12291f';cx.fillRect(L-22,180,44,60);cx.strokeStyle=C.lime;cx.lineWidth=4;cx.beginPath();cx.moveTo(L-22,196);cx.lineTo(L+22,196);cx.stroke();cx.lineWidth=4;cx.beginPath();cx.moveTo(L-12,222);cx.lineTo(L+12,222);cx.stroke();
  text(fmt(v.V,1)+' V',L-34,210,C.lime,14,'right',700);text('+',L+30,192,C.mute,13,'left',700);
  // resistors
  const res=(x,y,val,lab)=>{cx.fillStyle='#1d4a3a';rr(x-40,y-14,80,28,6);cx.fill();cx.strokeStyle=C.apr;cx.lineWidth=2.5;cx.stroke();text(fmt(val,0)+' Ω',x,y,C.ink,13,'center',700);text(lab,x,y-28,C.mute,12,'center',500)};
  if(md==='series'){res(330,T,v.r1,'R1');res(500,T,v.r2,'R2')}else{res(430,T,v.r1,'R1');res(430,205,v.r2,'R2')}
  // ammeter
  cx.fillStyle='#12291f';cx.beginPath();cx.arc(Rr,230,22,0,7);cx.fill();cx.strokeStyle=C.lime;cx.lineWidth=2;cx.stroke();text('A',Rr,230,C.lime,15,'center',800);text(fmt(I*1000,0)+' mA',Rr+30,230,C.lime,14,'left',700);
  return md==='series'?[[fmt(R,0)+' Ω','Total resistance, R1 + R2'],[fmt(I*1000,1)+' mA','Current, I = V ÷ R'],[fmt(I*v.r1,2)+' V','Voltage across R1']]:[[fmt(R,1)+' Ω','Total resistance, less than either'],[fmt(I*1000,1)+' mA','Current from the battery'],[fmt(I1*1000,1)+' mA','Current through R1']]},
 energy(el){const v=vals('energy'),g=9.8,loss=v.loss/100,ae=g*(1-loss),gy=350,top=40,px=(gy-top)/20,bx=170;
  const tEnd=Math.sqrt(2*v.h/ae);const t=run?Math.min(el,tEnd):(ST.done&&ST.done.energy?tEnd:0);const d=Math.min(v.h,0.5*ae*t*t),vel=ae*t;
  cx.strokeStyle=C.faint;cx.lineWidth=2;cx.beginPath();cx.moveTo(40,gy);cx.lineTo(400,gy);cx.stroke();
  for(let m=0;m<=20;m+=5){text(m+' m',40,gy-m*px,C.mute,12,'left',500);cx.fillStyle=C.grid;cx.fillRect(80,gy-m*px,300,1)}
  cx.setLineDash([5,6]);cx.strokeStyle=C.mute;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(bx-40,gy-v.h*px);cx.lineTo(bx+40,gy-v.h*px);cx.stroke();cx.setLineDash([]);
  text('h = '+fmt(v.h,1)+' m',bx+48,gy-v.h*px,C.mute,12,'left',600);
  const r=9+v.m*3,by=gy-(v.h-d)*px-r;cx.fillStyle=C.apr;cx.beginPath();cx.arc(bx,by,r,0,7);cx.fill();
  if(t>0&&t<tEnd){arrow(bx+r+16,by-10,bx+r+16,by+10+Math.min(60,vel*3),C.lime,3)}
  // energy bars
  const E=PHYS.gpe(v.m,g,v.h),gpe=PHYS.gpe(v.m,g,v.h-d),ke=PHYS.ke(v.m,vel),lost=Math.max(0,E-gpe-ke);
  const bars=[['Gravity store',gpe,C.gold],['Kinetic',ke,C.lime],['Lost as heat',lost,C.apr]],bx0=470,bw=70,bh=250;
  bars.forEach(([n,e,col],i)=>{const x=bx0+i*(bw+26),hh=E>0?bh*e/E:0;cx.fillStyle=C.faint;cx.fillRect(x,gy-bh,bw,bh);cx.fillStyle=col;cx.fillRect(x,gy-hh,bw,hh);text(fmt(e,1)+' J',x+bw/2,gy-hh-14,col,13,'center',700);text(n,x+bw/2,gy+18,C.mute,12,'center',500)});
  return [[fmt(E,1)+' J','Energy at the top, mgh'],[fmt(t>=tEnd?PHYS.dropSpeed(v.h,g,loss):vel,2)+' m/s',t>=tEnd?'Speed at the bottom':'Speed now'],[fmt(tEnd,2)+' s','Time to fall']]},
 waves(el,dt){const v=vals('waves'),lam=PHYS.wavelength(v.v,v.f),px=170,x0=50,len=4.2,cy=210,A=62;tWave+=dt;
  cx.strokeStyle=C.faint;cx.lineWidth=1;cx.beginPath();cx.moveTo(x0,cy);cx.lineTo(x0+len*px,cy);cx.stroke();
  for(let m=0;m<=4;m++){text(m+' m',x0+m*px,cy+A+40,C.mute,12,'center',500);cx.fillStyle=C.mute;cx.fillRect(x0+m*px-1,cy+A+24,2,8)}
  const y=x=>cy-A*Math.sin(2*Math.PI*(v.f*tWave-x/lam));
  cx.strokeStyle=C.lime;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();for(let i=0;i<=360;i++){const x=i/360*len;i?cx.lineTo(x0+x*px,y(x)):cx.moveTo(x0+x*px,y(x))}cx.stroke();
  // hand
  cx.fillStyle=C.apr;cx.beginPath();cx.arc(x0,y(0),11,0,7);cx.fill();
  // marked point on the rope moves only up and down
  const mx=1.6;cx.fillStyle=C.gold;cx.beginPath();cx.arc(x0+mx*px,y(mx),8,0,7);cx.fill();text('this bit only moves up and down',x0+mx*px+14,cy-A-28,C.gold,12,'left',600);
  // wavelength bracket between two crests
  let c0=lam*(((v.f*tWave-0.25)%1+1)%1);while(c0+lam>len&&c0>0)c0-=lam;if(c0<0)c0+=lam;
  if(c0+lam<=len){const yb=cy-A-10;cx.strokeStyle=C.apr;cx.lineWidth=2;cx.beginPath();cx.moveTo(x0+c0*px,yb+6);cx.lineTo(x0+c0*px,yb);cx.lineTo(x0+(c0+lam)*px,yb);cx.lineTo(x0+(c0+lam)*px,yb+6);cx.stroke();text('λ = '+fmt(lam,2)+' m',x0+(c0+lam/2)*px,yb-12,C.apr,13,'center',700)}
  else text('λ = '+fmt(lam,2)+' m (longer than the screen)',x0+len*px/2,cy-A-22,C.apr,13,'center',700);
  return [[fmt(lam,2)+' m','Wavelength, λ = v ÷ f'],[fmt(1/v.f,2)+' s','Period, one shake'],[fmt(v.v,1)+' m/s','Speed, set by the rope']]},
 proj(el){const v=vals('proj'),g=PHYS.G[mode('proj')],cur=PHYS.projectile(v.u,v.ang,g);const ox=60,oy=345;
  const all=ghosts.concat([{u:v.u,ang:v.ang,g}]).map(o=>PHYS.projectile(o.u,o.ang,o.g));
  const Wm=Math.max(...all.map(r=>r.R))*1.08||10,Hm=Math.max(...all.map(r=>r.H))*1.3||5,sc=Math.min(690/Wm,290/Hm);
  const step=[1,2,5,10,20,50,100,200,500].find(s=>Wm/s<=8)||1000;
  for(let m=0;m<=Wm;m+=step){cx.fillStyle=C.grid;cx.fillRect(ox+m*sc,oy-290,1,290);text(m+' m',ox+m*sc,oy+18,C.mute,12,'center',500)}
  cx.strokeStyle=C.faint;cx.lineWidth=2;cx.beginPath();cx.moveTo(20,oy);cx.lineTo(780,oy);cx.stroke();
  const path=(r,col,dash,lab)=>{cx.setLineDash(dash);cx.strokeStyle=col;cx.lineWidth=2.5;cx.beginPath();for(let i=0;i<=80;i++){const t=r.T*i/80,x=r.vx*t,y=r.vy*t-0.5*(r.R?(2*r.vy/r.T):0)*t*t;i?cx.lineTo(ox+x*sc,oy-y*sc):cx.moveTo(ox,oy)}cx.stroke();cx.setLineDash([]);if(lab)text(lab,ox+r.R*sc,oy-12,col,12,'center',700)};
  ghosts.forEach(o=>{const r=PHYS.projectile(o.u,o.ang,o.g);path(r,C.mute,[4,6],o.ang+'°')});
  const dur=Math.min(3.2,Math.max(1.2,cur.T)),k=cur.T/dur;
  if(run){const t=Math.min(el*k,cur.T),x=cur.vx*t,y=cur.vy*t-0.5*g*t*t;
    cx.strokeStyle=C.lime;cx.lineWidth=3;cx.beginPath();for(let i=0;i<=60;i++){const tt=t*i/60;const xx=cur.vx*tt,yy=cur.vy*tt-0.5*g*tt*tt;i?cx.lineTo(ox+xx*sc,oy-yy*sc):cx.moveTo(ox,oy)}cx.stroke();
    cx.fillStyle=C.apr;cx.beginPath();cx.arc(ox+x*sc,oy-y*sc,9,0,7);cx.fill()}
  else{const L=30+v.u*2.4,a=v.ang*Math.PI/180;arrow(ox,oy,ox+L*Math.cos(a),oy-L*Math.sin(a),C.apr,4);text(v.ang+'°',ox+40,oy-14,C.apr,13,'left',700);cx.fillStyle=C.apr;cx.beginPath();cx.arc(ox,oy,9,0,7);cx.fill()}
  return [[fmt(cur.R,1)+' m','Range'],[fmt(cur.H,1)+' m','Highest point'],[fmt(cur.T,2)+' s','Time in the air']]}
};
const RUNLEN={force:()=>{const v=vals('force'),a=PHYS.accel(v.F,v.m);return a>0?Math.min(4,Math.sqrt(40/a)):0.5},energy:()=>{const v=vals('energy');return Math.sqrt(2*v.h/(9.8*(1-v.loss/100)))},proj:()=>{const v=vals('proj'),r=PHYS.projectile(v.u,v.ang,PHYS.G[mode('proj')]);return Math.min(3.2,Math.max(1.2,r.T))}};

/* ---------- loop ---------- */
let raf=0;
function frame(now){raf=0;if($('#v-sims').hidden)return;const dt=Math.min(0.05,(now-(last||now))/1000);last=now;
  fit();cx.clearRect(0,0,W,H);const id=ST.cur,el=run?(now-run.t0)/1000:0;
  const reads=DRAW[id](el,RM?0:dt);
  $('#simRead').innerHTML=reads.map(([b,s])=>`<div><b>${b}</b><span>${esc(s)}</span></div>`).join('');
  if(run&&el>=RUNLEN[id]()){run=null;ST.done=ST.done||{};ST.done[id]=id==='force'?RUNLEN.force():1;if(id==='proj'){const v=vals('proj');ghosts.push({u:v.u,ang:v.ang,g:PHYS.G[mode('proj')]});if(ghosts.length>4)ghosts.shift();ST.ghosts=ghosts}save();observed()}
  if(run||id==='circuit'||id==='waves')raf=requestAnimationFrame(frame);
}
const kick=()=>{if(!raf){last=0;raf=requestAnimationFrame(frame)}};

/* ---------- learning flow: predict, change, observe, explain, new problem ---------- */
const STEPS=['Predict','Change','Observe','Explain','Solve a new one'];
function stage(f){return f.solved?5:f.obs?4:f.pick!=null?1:0}
function drawFlow(){const s=SIM(ST.cur),f=flow(s.id),k=stage(f),p=s.predict,q=s.prob;
  let h=`<ol class="sflow">${STEPS.map((n,i)=>`<li class="${i<k?'done':''} ${i===Math.min(k,4)?'on':''}"><i>${i<k?'✓':i+1}</i>${n}</li>`).join('')}</ol>`;
  if(f.pick==null){h+=`<div class="stack"><b class="sq">Predict first: ${esc(p.q)}</b><div class="choices">${p.o.map((o,i)=>`<button class="choice" data-pick="${i}"><b>${'ABC'[i]}</b>${esc(o)}</button>`).join('')}</div><p class="note">Guessing is fine. Predictions make you notice what the model shows.</p></div>`}
  else if(!f.obs){h+=`<div class="box"><h4>Your prediction: ${esc(p.o[f.pick])}</h4><p class="small">${s.run?`Now change the variables, then press "${esc(s.run)}" and watch.`:'Now change the variables and watch what happens.'}</p></div>`}
  else{const right=f.pick===p.a;
    h+=`<div class="box ${right?'':'warn'}"><h4>${right?'Your prediction was right.':'The model disagrees with your prediction.'}</h4><p class="small"><b>Explain:</b> ${esc(p.why)}</p></div>`;
    h+=`<div class="checkq"><b>New problem, no simulation: ${esc(q.q)}</b><div class="ans"><input type="number" step="any" id="simAns" placeholder="Your answer" aria-label="Your answer"${f.solved?' disabled':''}><span class="u">${esc(q.u)}</span><button class="btn" id="simGo"${f.solved?' disabled':''}>Check</button></div><p class="fb" id="simFb" aria-live="polite"></p>
      <div class="helplvl" aria-label="Help level"><span>Help used</span>${['Hint','Direction','Worked answer'].map((n,i)=>`<i class="${f.tries>i?'on':''}">${n}</i>`).join('')}</div></div>`}
  $('#simFlow').innerHTML=h;
  if(f.obs)showFb(f);
}
function showFb(f){const s=SIM(ST.cur),q=s.prob,fb=$('#simFb');if(!fb)return;
  if(f.solved){fb.className='fb ok';fb.textContent=f.tries===0?'Correct, first time and with no help. That counts as evidence you can apply it.':`Correct. ${q.how}`;return}
  if(f.tries===0){fb.textContent='';return}
  fb.className='fb no';fb.innerHTML=f.tries===1?`Not yet. <b>Hint:</b> ${esc(q.hint)}`:f.tries===2?`Not yet. <b>Direction:</b> ${esc(q.dir)}`:`<b>Worked answer:</b> ${esc(q.how)}. Enter it to finish, and try the next simulation without help.`}
function observed(){const f=flow(ST.cur);if(f.pick!=null&&!f.obs){f.obs=true;save();drawFlow();toast&&toast('Observed. Now explain it.')}}
$('#simFlow').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');const f=flow(ST.cur);
  if(b){f.pick=+b.dataset.pick;save();drawFlow();return}
  if(e.target.closest('#simGo')){const q=SIM(ST.cur).prob,x=parseFloat($('#simAns').value);if(!isFinite(x)){$('#simFb').className='fb no';$('#simFb').textContent='Type a number first.';return}
    if(Math.abs(x-q.a)<=q.tol){f.solved=true;save();drawFlow();drawTabs();toast&&toast('Solved: '+SIM(ST.cur).title)}else{f.tries++;save();drawFlow()}}});
$('#simFlow').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='simAns'){e.preventDefault();$('#simGo').click()}});

/* ---------- controls ---------- */
function drawTabs(){$('#simTabs').innerHTML=SIMS.map(s=>`<button role="tab" class="simtab ${s.id===ST.cur?'on':''}" aria-selected="${s.id===ST.cur}" data-sim="${s.id}"${s.link?` data-link="${s.link}"`:''}><b>${esc(s.title)}</b><span>${esc(s.eq)}</span>${ST.f[s.id]&&ST.f[s.id].solved?'<i class="ok">✓</i>':''}</button>`).join('')}
function drawCtl(){const s=SIM(ST.cur),v=vals(s.id);
  $('#simTitle').textContent=s.title;$('#simEq').textContent=s.eq;$('#simReal').textContent=s.real;$('#simAssume').textContent=s.assume;
  cv.setAttribute('aria-label',`${s.title} simulation. ${s.assume}`);
  $('#simModes').innerHTML=s.modes?`<div class="row" role="group" style="gap:6px">${s.modes.map(([k,l])=>`<button class="chip ${mode(s.id)===k?'on':''}" data-mode="${k}">${l}${s.id==='proj'?` (g = ${PHYS.G[k]})`:''}</button>`).join('')}</div>`:'';
  $('#simSliders').innerHTML=s.vars.map(([k,l,a,b,st,u])=>`<div class="sl"><div class="top"><label for="sv_${k}">${esc(l)}</label><output id="so_${k}">${fmt(v[k],2)} ${esc(u)}</output></div><input type="range" id="sv_${k}" min="${a}" max="${b}" step="${st}" value="${v[k]}" data-k="${k}"><div class="rng"><span>${a} ${esc(u)}</span><span>${b} ${esc(u)}</span></div></div>`).join('');
  $('#simRun').hidden=!s.run;$('#simRun').textContent=s.run||'';
}
function pick(id){const s=SIM(id);if(!s)return;if(s.link){location.hash=s.link.slice(1);return}ST.cur=id;run=null;save();drawTabs();drawCtl();drawFlow();kick()}
$('#simTabs').onclick=e=>{const b=e.target.closest('[data-sim]');if(b)pick(b.dataset.sim)};
$('#simSliders').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;const s=SIM(ST.cur),d=s.vars.find(x=>x[0]===k);const v=vals(ST.cur);v[k]=Math.min(d[3],Math.max(d[2],+e.target.value));$('#so_'+k).textContent=fmt(v[k],2)+' '+d[5];
  if(ST.done)delete ST.done[ST.cur];run=null;save();kick();if(!s.run)observed()});
$('#simModes').onclick=e=>{const b=e.target.closest('[data-mode]');if(!b)return;ST.mode[ST.cur]=b.dataset.mode;save();drawCtl();kick();if(!SIM(ST.cur).run)observed()};
$('#simRun').onclick=()=>{if(ST.done)delete ST.done[ST.cur];run={t0:performance.now()};kick()};
$('#simReset').onclick=()=>{const id=ST.cur;delete ST.v[id];delete ST.mode[id];if(ST.done)delete ST.done[id];if(id==='proj'){ghosts.length=0;ST.ghosts=[]}run=null;save();drawCtl();kick();toast&&toast('Reset to the starting values')};
const passN=RESULTS.filter(r=>r[1]).length;
$('#simTests').innerHTML=`<i>✓</i> ${passN} of ${RESULTS.length} physics checks pass`;
$('#simTestList').innerHTML=`<h4>Reference checks run in your browser on every visit</h4><ul class="tl">${RESULTS.map(([n,ok])=>`<li class="${ok?'ok':'no'}"><i>${ok?'✓':'✗'}</i>${esc(n)}</li>`).join('')}</ul><p class="note">The simulations draw from these same functions, so a failing check would show here first.</p>`;
$('#simTests').onclick=()=>{const l=$('#simTestList');l.hidden=!l.hidden;$('#simTests').setAttribute('aria-expanded',String(!l.hidden))};

U.inits.sims=()=>{if(U.simPick&&SIM(U.simPick)&&!SIM(U.simPick).link)ST.cur=U.simPick;U.simPick=null;drawTabs();drawCtl();drawFlow();kick()};
addEventListener('resize',()=>{if(!$('#v-sims').hidden)kick()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-sim-open]');if(a){U.simPick=a.dataset.simOpen}},true);
U.SIMS=SIMS;U.PHYS=PHYS;U.SIMTESTS=RESULTS;
})();
