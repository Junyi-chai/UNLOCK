/* Spark: physics games. Each game is one SPARK.add({...}) block; see spark.js for the engine. */
(()=>{
const PI=Math.PI;
/* the rule sign every game shows under the HUD */
const sign=(G,ctx,str,o={})=>{const size=o.size||20,w=str.length*size*.58+44,x=(o.x||G.w/2)-w/2,y=G.top+6+(o.dy||0);G.rr(ctx,x,y,w,40,20);ctx.fillStyle='rgba(8,16,28,.72)';ctx.fill();G.text(ctx,str,x+w/2,y+21,{size,color:o.color||'#ffe66d'})};
const panel=(G,ctx,x,y,w,h)=>{G.rr(ctx,x,y,w,h,14);ctx.fillStyle='rgba(8,16,28,.72)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=2;ctx.stroke()};
const arrow=(G,ctx,x,y,dx,dy,color)=>{const L=Math.hypot(dx,dy);if(L<5)return;const ux=dx/L,uy=dy/L,h=Math.min(16,L*.6),bx=x+ux*(L-h),by=y+uy*(L-h);G.glow(ctx,color,10);ctx.strokeStyle=ctx.fillStyle=color;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(bx,by);ctx.stroke();ctx.beginPath();ctx.moveTo(x+dx,y+dy);ctx.lineTo(bx-uy*h*.7,by+ux*h*.7);ctx.lineTo(bx+uy*h*.7,by-ux*h*.7);ctx.closePath();ctx.fill();G.noglow(ctx)};
const bar=(G,ctx,x,y,w,h,k,color)=>{G.rr(ctx,x,y,w,h,h/2);ctx.fillStyle='rgba(255,255,255,.16)';ctx.fill();k=G.clamp(k,0,1);if(k>.01){G.rr(ctx,x,y,Math.max(h,w*k),h,h/2);ctx.fillStyle=color;ctx.fill()}};

/* Gravity Lander: hold to fire the thruster and touch down gently. Real units: 1 m = 10 px, so heavier worlds really do pull harder. */
const WORLDS=[['Moon',1.6,'#05060f','#1c2140','#aeb4c2','#6f7688'],['Mars',3.7,'#3a1420','#d98a5f','#c8683f','#8a3f28'],['Venus',8.9,'#5a3a12','#e8b85a','#b98a3e','#7a5a26'],['Earth',10,'#2f7fd1','#c6e9ff','#5fae57','#3d7a3c'],['Super-Earth Kepler-10b',15,'#0b1f5c','#3f7fe0','#2a4fa8','#1b3478'],['Heavy exoplanet',25,'#5c3a22','#e0b48a','#c98f5f','#8f5f3a']];
const GLY=478,SAFE=4,TMAX=1.6;
function glSetup(G,keep){const s=G.s,w=WORLDS[(G.level-1)%6];if(!keep)s.m=G.level<2?100:G.pick([100,150,200,250]);
 /* fuel is a multiple of the burn time a perfect pilot needs on this world, and the multiple shrinks */
 Object.assign(s,{w,alt:32,v:2,thr:0,phase:'fly',wait:0});s.fuel0=s.fuel=8.16/Math.sqrt(w[1])*Math.max(1.4,2.3-.1*G.level)}
SPARK.add({id:'gravity-lander',subject:'physics',title:'Gravity Lander',skill:'Weight, gravity on other worlds, balanced and unbalanced forces',stars:[60,400,1000],
 how:'Hold the mouse button or your finger down (or hold space) to fire the thruster. Watch the two force arrows: when thrust is bigger than weight the lander slows down. Touch the pad slower than 4 m/s before the fuel runs out.',
 init(G){G.s={};glSetup(G)},
 update(G,dt){const s=G.s,g=s.w[1];
  if(s.phase!=='fly'){s.wait-=dt;if(s.wait<=0){const crash=s.phase==='crash';if(!crash)G.levelUp();glSetup(G,crash)}return}
  const on=(G.pointer.down||G.keys.space)&&s.fuel>0;
  s.thr=G.lerp(s.thr,on?1:0,Math.min(1,dt*9));s.fuel=Math.max(0,s.fuel-s.thr*dt);
  /* resultant force = weight - thrust, so acceleration = g x (1 - thrust/weight) */
  s.v+=g*(1-TMAX*s.thr)*dt;s.alt-=s.v*dt;
  if(s.alt>33){s.alt=33;s.v=Math.max(s.v,0)}
  if(s.thr>.3&&Math.random()<.4)G.burst(480+G.rnd(-6,6),GLY-s.alt*10+14,'#ffb347',1,80);
  if(s.alt<=0){s.alt=0;s.thr=0;const x=480,y=GLY-30;
   if(s.v<=SAFE){G.good(x,y,20+Math.round(20*s.fuel/s.fuel0));G.float('Soft landing: '+s.v.toFixed(1)+' m/s',x,y-60,'#b8f2a6');s.phase='landed';s.wait=1.6}
   else{G.bad(x,y);G.float('Too fast: '+s.v.toFixed(1)+' m/s',x,y-60,'#ff8a8a');G.burst(x,y,'#ffb347',30,340);s.phase='crash';s.wait=1.5}}},
 draw(G,ctx){const s=G.s,w=s.w,g=w[1],W=Math.round(s.m*g),T=Math.round(W*TMAX*s.thr),x=480,y=GLY-s.alt*10;
  G.bg(ctx,w[2],w[3]);G.drift(ctx,60,'rgba(255,255,255,.55)',6);
  const sg=ctx.createRadialGradient(150,150,6,150,150,70);sg.addColorStop(0,'rgba(255,255,255,.9)');sg.addColorStop(1,'rgba(255,255,255,0)');G.circle(ctx,150,150,70,sg);
  /* ground and pad */
  const gg=ctx.createLinearGradient(0,GLY-20,0,G.h);gg.addColorStop(0,w[4]);gg.addColorStop(1,w[5]);ctx.fillStyle=gg;ctx.beginPath();ctx.moveTo(0,G.h);for(let i=0;i<=G.w;i+=24)ctx.lineTo(i,GLY+8+Math.sin(i*.021+g)*9+Math.sin(i*.07)*3-(Math.abs(i-480)<110?0:6));ctx.lineTo(G.w,G.h);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<7;i++){ctx.beginPath();ctx.ellipse((i*151+60)%G.w,GLY+34+(i%3)*9,22+i%3*8,5,0,0,6.283);ctx.fill()}
  const pg=ctx.createLinearGradient(0,GLY,0,GLY+14);pg.addColorStop(0,'#eef2f8');pg.addColorStop(1,'#6b7488');G.rr(ctx,395,GLY,170,14,5);ctx.fillStyle=pg;ctx.fill();
  for(let i=0;i<5;i++)G.circle(ctx,410+i*35,GLY+7,3.5,(Math.floor(G.t*4)+i)%5?'#3b4252':'#7dffb0');
  if(s.phase!=='crash'){
   /* flame, legs, nozzle, body */
   if(s.thr>.02){const fl=s.thr*(44+Math.sin(G.t*50)*8),fg=ctx.createLinearGradient(0,y-10,0,y-10+fl);fg.addColorStop(0,'#fff6c2');fg.addColorStop(.4,'#ffb347');fg.addColorStop(1,'rgba(255,90,40,0)');ctx.fillStyle=fg;ctx.beginPath();ctx.moveTo(x-10,y-10);ctx.quadraticCurveTo(x,y-10+fl*1.5,x+10,y-10);ctx.fill()}
   ctx.strokeStyle='#cfd6e4';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-14,y-20);ctx.lineTo(x-27,y-2);ctx.moveTo(x+14,y-20);ctx.lineTo(x+27,y-2);ctx.moveTo(x-34,y-1);ctx.lineTo(x-20,y-1);ctx.moveTo(x+20,y-1);ctx.lineTo(x+34,y-1);ctx.stroke();
   ctx.fillStyle='#59627a';ctx.beginPath();ctx.moveTo(x-7,y-20);ctx.lineTo(x+7,y-20);ctx.lineTo(x+11,y-9);ctx.lineTo(x-11,y-9);ctx.fill();
   const bg=ctx.createLinearGradient(x-22,0,x+22,0);bg.addColorStop(0,'#9aa6bf');bg.addColorStop(.45,'#ffffff');bg.addColorStop(1,'#7f8aa6');G.rr(ctx,x-22,y-56,44,38,13);ctx.fillStyle=bg;ctx.fill();
   ctx.fillStyle='#f2c14e';ctx.fillRect(x-22,y-30,44,6);G.circle(ctx,x,y-43,8,'#1b2a4a','#7bdff2',2);G.circle(ctx,x-3,y-46,2.5,'rgba(255,255,255,.8)');
   ctx.strokeStyle='#cfd6e4';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+12,y-56);ctx.lineTo(x+18,y-68);ctx.stroke();G.circle(ctx,x+18,y-69,3,Math.sin(G.t*6)>0?'#ff5d73':'#7a2b3a');
   /* live force arrows: weight is fixed on this world, thrust grows while you hold */
   arrow(G,ctx,x-52,y-36,0,56,'#ff7a7a');G.text(ctx,'Weight '+W+' N',x-66,y-36,{size:18,align:'right',color:'#ffb3b3',stroke:'rgba(0,0,0,.6)'});
   arrow(G,ctx,x+52,y-36,0,-56*TMAX*s.thr,'#7df9ff');G.text(ctx,'Thrust '+T+' N',x+66,y-36,{size:18,align:'left',color:'#bdfcff',stroke:'rgba(0,0,0,.6)'})}
  /* world card */
  panel(G,ctx,20,118,236,176);G.text(ctx,w[0],36,144,{size:26,align:'left',color:'#ffe66d'});
  ['g = '+g+' N/kg','mass = '+s.m+' kg','weight = mass × g','= '+s.m+' × '+g+' = '+W+' N'].forEach((t,i)=>G.text(ctx,t,36,178+i*28,{size:19,align:'left',color:i===3?'#ffb3b3':'#fff'}));
  /* flight card */
  panel(G,ctx,704,118,236,206);const safe=s.v<=SAFE,bal=s.thr>0&&Math.abs(T-W)<W*.08;
  G.text(ctx,'Speed '+Math.abs(s.v).toFixed(1)+' m/s '+(s.v<-.05?'up':'down'),720,142,{size:19,align:'left',color:safe?'#b8f2a6':'#ff8a8a'});
  bar(G,ctx,720,158,204,12,Math.abs(s.v)/12,safe?'#3ddc97':'#ff5d5d');ctx.fillStyle='#fff';ctx.fillRect(720+204*SAFE/12-1,154,3,20);
  G.text(ctx,'Fuel',720,196,{size:19,align:'left'});bar(G,ctx,772,188,152,14,s.fuel/s.fuel0,s.fuel/s.fuel0<.25?'#ff5d5d':'#ffd166');
  G.text(ctx,'Height '+Math.round(s.alt)+' m',720,232,{size:19,align:'left'});
  G.text(ctx,bal?'Forces balanced':'Resultant force',720,266,{size:19,align:'left',color:bal?'#7dffb0':'#c9d6e3'});
  G.text(ctx,bal?'steady speed':Math.abs(T-W)+' N '+(T>W?'up':'down'),720,296,{size:19,align:'left',color:bal?'#7dffb0':T>W?'#bdfcff':'#ffb3b3'});
  sign(G,ctx,'Land on '+(w[0]==='Moon'?'the Moon':w[0])+' slower than '+SAFE+' m/s')}});

/* Mirror Maze: tap mirrors to turn them 45 degrees and bounce the laser into every crystal. */
const MC=11,MR=6,MS=64,MX=128,MY=112,mcx=c=>MX+c*MS+MS/2,mcy=r=>MY+r*MS+MS/2;
/* reflect direction (dx,dy) in a flat mirror lying at o x 45 degrees: the angle of reflection equals the angle of incidence */
const mmTurn=(o,dx,dy)=>o===0?[dx,-dy]:o===1?[dy,dx]:o===2?[-dx,dy]:[-dy,-dx];
function mmTrace(s){const pts=[[MX-26,mcy(s.r0)]];let c=-1,r=s.r0,dx=1,dy=0;s.gems.forEach(g=>g.lit=false);s.hits=[];
 for(let i=0;i<200;i++){c+=dx;r+=dy;const k=c<0||c>=MC||r<0||r>=MR?{wall:1}:s.grid[r*MC+c];
  if(!k)continue;
  if(k.wall){pts.push([mcx(c)-dx*MS/2,mcy(r)-dy*MS/2]);break}
  if(k.gem){k.lit=true;continue}
  const [nx,ny]=mmTurn(k.n%4,dx,dy);if(nx===dx&&ny===dy)continue;
  pts.push([mcx(c),mcy(r)]);s.hits.push([mcx(c),mcy(r),k]);dx=nx;dy=ny}
 s.beam=pts;return s.gems.every(g=>g.lit)}
/* always solvable: lay the beam path first and drop a mirror at each turn, then scramble the mirrors; decoys and walls only go on cells the path never uses */
function mmRoom(G){const s=G.s,L=G.level;
 for(let n=Math.min(L+1,6);n>0;n--)for(let t=0;t<200;t++){
  const grid=Array(MC*MR).fill(null),used=new Set(),inter=[],gems=[],r0=G.int(0,MR-1);let c=-1,r=r0,dx=1,dy=0,ok=true;
  for(let i=0;i<=n;i++){const opts=[];let cc=c,rr=r;
   for(let k=1;;k++){cc+=dx;rr+=dy;if(cc<0||cc>=MC||rr<0||rr>=MR||grid[rr*MC+cc])break;if(!used.has(rr*MC+cc))opts.push(k)}
   if(!opts.length){ok=false;break}
   const k=G.pick(opts);for(let j=1;j<k;j++){c+=dx;r+=dy;used.add(r*MC+c);inter.push(r*MC+c)}c+=dx;r+=dy;used.add(r*MC+c);
   if(i<n){const o=G.pick([1,3]);grid[r*MC+c]={mir:1,sol:o,n:0,a:0};[dx,dy]=mmTurn(o,dx,dy)}else{const g={gem:1,lit:false,c,r};grid[r*MC+c]=g;gems.push(g)}}
  if(!ok)continue;
  if(L>=4&&inter.length){const i=G.pick(inter),g={gem:1,lit:false,c:i%MC,r:Math.floor(i/MC)};grid[i]=g;gems.push(g)}
  const free=G.shuffle([...Array(MC*MR).keys()].filter(i=>!used.has(i)));
  for(let i=0;i<Math.min(4,L>>1)&&free.length;i++)grid[free.pop()]={mir:1,n:G.int(0,3),a:0};
  for(let i=0;i<Math.min(8,(L-1)*2)&&free.length;i++)grid[free.pop()]={wall:1};
  grid.forEach(k=>{if(k&&k.mir){if(k.sol)k.n=(k.sol+G.int(1,3))%4;k.a=k.n*PI/4}});
  Object.assign(s,{grid,gems,r0,phase:'play',wait:0});s.time0=s.time=Math.max(22,42-L*2)+n*2;
  if(!mmTrace(s))return}}
SPARK.add({id:'mirror-maze',subject:'physics',title:'Mirror Maze',skill:'Reflection of light: angle of incidence = angle of reflection',stars:[100,600,1300],
 how:'A laser fires across the room. Tap a mirror to turn it by 45 degrees. Light bounces off a mirror at the same angle it arrives, so set the mirrors to steer the beam into every crystal before the room timer runs out. You have three minutes in total.',
 init(G){G.s={};G.time=180;mmRoom(G)},
 update(G,dt){const s=G.s;s.grid.forEach(k=>{if(k&&k.mir)k.a=G.lerp(k.a,k.n*PI/4,Math.min(1,dt*16))});
  if(s.phase==='won'){s.wait-=dt;if(s.wait<=0){G.levelUp();mmRoom(G)}return}
  if(G.tap){const c=Math.floor((G.tap.x-MX)/MS),r=Math.floor((G.tap.y-MY)/MS),k=c>=0&&c<MC&&r>=0&&r<MR&&s.grid[r*MC+c];if(k&&k.mir){k.n++;G.sfx('pop');G.burst(mcx(c),mcy(r),'#cfe8ff',5,90)}}
  if(mmTrace(s)){const g=s.gems[0];G.good(mcx(g.c),mcy(g.r),20+Math.round(10*s.time/s.time0));s.phase='won';s.wait=1.1;return}
  s.time-=dt;if(s.time<=0){G.miss(G.w/2,300);G.float('Time ran out: new room',G.w/2,260,'#ff8a8a');mmRoom(G)}},
 draw(G,ctx){const s=G.s,won=s.phase==='won',col=won?'#7dffb0':'#ff4d6d';
  G.bg(ctx,'#140b2e','#2a1650');G.drift(ctx,30,'rgba(190,160,255,.25)',8,-1);
  G.rr(ctx,MX-8,MY-8,MC*MS+16,MR*MS+16,16);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fill();ctx.strokeStyle='rgba(190,160,255,.35)';ctx.lineWidth=2;ctx.stroke();
  for(let i=0;i<MC*MR;i++){const c=i%MC,r=Math.floor(i/MC),x=MX+c*MS,y=MY+r*MS,k=s.grid[i];
   G.rr(ctx,x+2,y+2,MS-4,MS-4,8);ctx.fillStyle=(c+r)%2?'rgba(255,255,255,.045)':'rgba(255,255,255,.08)';ctx.fill();
   if(k&&k.wall){const wg=ctx.createLinearGradient(x,y,x,y+MS);wg.addColorStop(0,'#8a78b8');wg.addColorStop(1,'#3d3160');G.rr(ctx,x+5,y+5,MS-10,MS-10,9);ctx.fillStyle=wg;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+12,y+MS/2);ctx.lineTo(x+MS-12,y+MS/2);ctx.moveTo(x+MS/2,y+12);ctx.lineTo(x+MS/2,y+MS/2);ctx.stroke()}}
  /* emitter */
  const ey=mcy(s.r0),eg=ctx.createLinearGradient(0,ey-20,0,ey+20);eg.addColorStop(0,'#cfd6e4');eg.addColorStop(1,'#59627a');G.rr(ctx,MX-74,ey-20,50,40,9);ctx.fillStyle=eg;ctx.fill();ctx.fillStyle='#2b2f3a';ctx.fillRect(MX-26,ey-9,12,18);G.glow(ctx,col,14);G.circle(ctx,MX-52,ey,7+Math.sin(G.t*8),col);G.noglow(ctx);
  /* the beam, traced this frame */
  const path=()=>{ctx.beginPath();s.beam.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]))};
  ctx.lineJoin=ctx.lineCap='round';G.glow(ctx,col,22);ctx.strokeStyle=col;ctx.lineWidth=6+Math.sin(G.t*12);path();ctx.stroke();G.noglow(ctx);ctx.strokeStyle='#fff';ctx.lineWidth=2;path();ctx.stroke();
  const end=s.beam[s.beam.length-1];G.circle(ctx,end[0],end[1],5+Math.sin(G.t*20)*2,'#fff');
  /* dashed normal at each bounce: the beam makes equal angles either side of it */
  ctx.setLineDash([5,5]);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;s.hits.forEach(([x,y,k])=>{const a=k.a+PI/2;ctx.beginPath();ctx.moveTo(x-Math.cos(a)*28,y-Math.sin(a)*28);ctx.lineTo(x+Math.cos(a)*28,y+Math.sin(a)*28);ctx.stroke()});ctx.setLineDash([]);
  s.grid.forEach((k,i)=>{if(!k)return;const x=mcx(i%MC),y=mcy(Math.floor(i/MC));
   if(k.mir){ctx.save();ctx.translate(x,y);ctx.rotate(k.a);const g=ctx.createLinearGradient(0,-6,0,6);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#a9c4e6');g.addColorStop(1,'#5f7fae');G.glow(ctx,'rgba(160,200,255,.6)',10);G.rr(ctx,-28,-5,56,10,5);ctx.fillStyle=g;ctx.fill();G.noglow(ctx);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-20,-3,16,2);ctx.restore();G.circle(ctx,x,y,4,'#2b2f3a','#cfd6e4',1.5)}
   if(k.gem){const p=1+Math.sin(G.t*4+k.c)*.06,g=ctx.createLinearGradient(x-16,y-22,x+16,y+22);g.addColorStop(0,k.lit?'#f2fff7':'#cfe3ff');g.addColorStop(1,k.lit?'#2fc98a':'#4d6fd1');if(k.lit)G.glow(ctx,'#7dffb0',28);
    ctx.beginPath();ctx.moveTo(x,y-22*p);ctx.lineTo(x+17*p,y-5);ctx.lineTo(x,y+22*p);ctx.lineTo(x-17*p,y-5);ctx.closePath();ctx.fillStyle=g;ctx.fill();G.noglow(ctx);ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.5;ctx.stroke();ctx.beginPath();ctx.moveTo(x-17*p,y-5);ctx.lineTo(x+17*p,y-5);ctx.moveTo(x-7,y-5);ctx.lineTo(x,y+22*p);ctx.lineTo(x+7,y-5);ctx.stroke()}});
  /* room timer */
  bar(G,ctx,MX,MY+MR*MS+14,MC*MS,12,s.time/s.time0,s.time<8?'#ff5d5d':'#7bdff2');
  G.text(ctx,'Room',64,250,{size:20,color:'#c9b8ff'});G.text(ctx,String(G.level),64,284,{size:36});
  G.text(ctx,'Lit',896,250,{size:20,color:'#c9b8ff'});G.text(ctx,s.gems.filter(g=>g.lit).length+'/'+s.gems.length,896,284,{size:36,color:won?'#7dffb0':'#fff'});
  sign(G,ctx,'Angle in = angle out. Tap mirrors to light the crystal'+(s.gems.length>1?'s':''))}});

/* Circuit Fixer: rotate wire tiles until one complete loop runs from battery + through every bulb back to battery -. */
const CC=7,CR=4,CS=76,CX=250,CY=118,CEND=(CR-1)*CC,CB=[5,3,7],CDX=[0,1,0,-1],CDY=[-1,0,1,0],TW=160,TH=78,TY=450;
const ccx=i=>CX+(i%CC)*CS+CS/2,ccy=i=>CY+Math.floor(i/CC)*CS+CS/2,trayX=(i,n)=>516-(n*TW+(n-1)*14)/2+i*(TW+14);
/* sides are bits N=1 E=2 S=4 W=8; one clockwise turn shifts them round */
const cconn=k=>{let m=CB[k.t];for(let i=k.n%4;i>0;i--)m=((m<<1)&15)|(m>>3);return m},copp=b=>((b<<2)&15)|(b>>2);
const CITEMS=[['Copper coin',1,'coin'],['Iron nail',1,'nail'],['Graphite lead',1,'lead'],['Plastic ruler',0,'ruler'],['Rubber',0,'rubber'],['Wooden stick',0,'wood']];
/* shortcut: the walk stops after 30000 steps, so a board packed with joined-up T tiles could in theory miss a route; switch to a flow search if that ever shows.
   walk every route from + to -: a bulb lights if it sits on a complete route; a route with no bulb on it is a short circuit and nothing lights */
function cfSolve(s){const g=s.g,seen=new Set(),path=[];let count=0;s.lit=new Set();s.short=false;s.flow=null;
 const ok=i=>g[i]&&(!g[i].gap||s.bridged);
 const go=i=>{if(++count>30000)return;seen.add(i);path.push(i);
  if(i===CEND){if(cconn(g[i])&8){const b=path.filter(j=>g[j].bulb);if(!b.length)s.short=true;b.forEach(j=>s.lit.add(j));if(!s.flow||b.length>s.flowB){s.flow=[...path];s.flowB=b.length}}}
  else{const m=cconn(g[i]),c=i%CC,r=Math.floor(i/CC);for(let d=0;d<4;d++){const c2=c+CDX[d],r2=r+CDY[d],j=r2*CC+c2;if(!(m&1<<d)||c2<0||c2>=CC||r2<0||r2>=CR||seen.has(j)||!ok(j)||!(cconn(g[j])&copp(1<<d)))continue;go(j)}}
  seen.delete(i);path.pop()};
 if(ok(0)&&cconn(g[0])&8)go(0);if(s.short)s.lit.clear();return !s.short&&s.lit.size===s.bulbs}
/* always solvable: pick a wandering path from the + corner to the - corner, lay straight and corner tiles along it, then scramble. Path tiles have no spare ends, so decoys can never spoil the solution */
function cfBoard(G){const s=G.s,L=G.level,want=Math.min(2+2*L,20),gap=L>=3?1:0;let bulbs=L<3?1:L<6?2:3,best=[0,CC,2*CC,CEND];
 const masks=p=>p.map((i,j)=>{const b=q=>q==null?8:q===i-CC?1:q===i+1?2:q===i+CC?4:8;return b(p[j-1])|b(p[j+1])}),straight=p=>masks(p).filter(m=>m===5||m===10).length;
 for(let t=0;t<60;t++){const seen=new Set([0]),p=[0],go=i=>{if(i===CEND)return true;for(const d of G.shuffle([0,1,2,3])){const c=i%CC+CDX[d],r=Math.floor(i/CC)+CDY[d],j=r*CC+c;if(c<0||c>=CC||r<0||r>=CR||seen.has(j))continue;seen.add(j);p.push(j);if(go(j))return true;p.pop()}return false};
  go(0);if(straight(p)>=bulbs+gap&&Math.abs(p.length-want)<Math.abs(best.length-want))best=p}
 bulbs=Math.min(bulbs,straight(best)-gap);
 const g=Array(CC*CR).fill(null),m=masks(best);
 best.forEach((i,j)=>{const t=m[j]===5||m[j]===10?0:1;let n=0;while(cconn({t,n})!==m[j])n++;g[i]={t,n,sol:n}});
 const st=G.shuffle(best.filter(i=>g[i].t===0));st.slice(0,bulbs).forEach(i=>g[i].bulb=g[i].fixed=1);if(gap)g[st[bulbs]].gap=g[st[bulbs]].fixed=1;
 g.forEach((k,i)=>{if(!k){if(Math.random()<Math.min(.8,.25+L*.06))g[i]={t:G.pick([0,1,1,2]),n:G.int(0,3)}}else if(!k.fixed)k.n=k.sol+G.int(0,3)});
 const cond=G.shuffle(CITEMS.filter(c=>c[1])),ins=G.shuffle(CITEMS.filter(c=>!c[1]));
 Object.assign(s,{g,bulbs,bridged:null,phase:'play',wait:0,tray:gap?G.shuffle([...cond.slice(0,L>=6?2:1),...ins.slice(0,2)]).map(c=>({name:c[0],ok:c[1],kind:c[2]})):[]});
 s.time0=s.time=24+best.length*2.2;
 while(cfSolve(s)){const k=g[G.pick(best)];if(!k.fixed)k.n++}
 g.forEach(k=>{if(k)k.a=k.n*PI/2})}
function cfIcon(G,ctx,kind,x,y){ctx.save();ctx.translate(x,y);
 if(kind==='coin'){const g=ctx.createRadialGradient(-4,-4,2,0,0,15);g.addColorStop(0,'#ffc48a');g.addColorStop(1,'#b5652b');G.circle(ctx,0,0,14,g,'#8a4a1c',2);G.circle(ctx,0,0,9,null,'rgba(255,230,200,.6)',1.5)}
 else if(kind==='nail'){ctx.strokeStyle=ctx.fillStyle='#aeb6c2';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(16,0);ctx.stroke();ctx.beginPath();ctx.moveTo(16,-3);ctx.lineTo(27,0);ctx.lineTo(16,3);ctx.fill();ctx.fillRect(-25,-8,5,16)}
 else if(kind==='lead'){G.rr(ctx,-25,-4,50,8,4);ctx.fillStyle='#3a3f4a';ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(-20,-3,40,2)}
 else if(kind==='ruler'){G.rr(ctx,-27,-8,54,16,3);ctx.fillStyle='rgba(120,220,255,.8)';ctx.fill();ctx.strokeStyle='#1b4a66';ctx.lineWidth=1.5;ctx.beginPath();for(let i=-21;i<=21;i+=6){ctx.moveTo(i,-8);ctx.lineTo(i,(i+21)%12?-3:1)}ctx.stroke()}
 else if(kind==='rubber'){G.rr(ctx,-19,-10,38,20,5);ctx.fillStyle='#ff9bb3';ctx.fill();G.rr(ctx,-19,-10,15,20,5);ctx.fillStyle='#5aa9e6';ctx.fill()}
 else{G.rr(ctx,-27,-6,54,12,3);ctx.fillStyle='#a8713a';ctx.fill();ctx.strokeStyle='rgba(60,30,10,.55)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-20,-2);ctx.lineTo(18,-1);ctx.moveTo(-16,3);ctx.lineTo(22,2);ctx.stroke()}
 ctx.restore()}
SPARK.add({id:'circuit-fixer',subject:'physics',title:'Circuit Fixer',skill:'Complete circuits, series circuits, conductors and insulators',stars:[40,250,600],
 how:'Tap a wire tile to turn it. Build one unbroken loop from the + end of the battery, through every bulb, back to the - end. If there is a gap, tap an object that conducts electricity to bridge it. Picking an insulator, or running out of time, costs a life.',
 init(G){G.s={};cfBoard(G)},
 update(G,dt){const s=G.s;s.g.forEach(k=>{if(k)k.a=G.lerp(k.a,k.n*PI/2,Math.min(1,dt*16))});
  if(s.phase==='win'){s.wait-=dt;if(s.wait<=0){G.levelUp();cfBoard(G)}return}
  if(G.tap){const c=Math.floor((G.tap.x-CX)/CS),r=Math.floor((G.tap.y-CY)/CS),k=c>=0&&c<CC&&r>=0&&r<CR&&s.g[r*CC+c];
   if(k&&!k.fixed){k.n++;G.sfx('pop')}
   if(!s.bridged)s.tray.forEach((it,i)=>{const x=trayX(i,s.tray.length);if(it.gone||s.bridged||!G.hit(x,TY,TW,TH))return;
    if(it.ok){s.bridged=it;G.good(x+TW/2,TY,5);G.float(it.name+' conducts',x+TW/2,TY-34,'#b8f2a6')}
    else{it.gone=1;G.bad(x+TW/2,TY+20);G.float(it.name+' is an insulator',x+TW/2,TY-34,'#ff8a8a')}});
   if(G.done)return;
   if(cfSolve(s)){const b=s.flow.find(i=>s.g[i].bulb);G.good(ccx(b),ccy(b)-30,20+Math.round(20*s.time/s.time0));G.burst(ccx(b),ccy(b),'#fff3a6',26,300);s.phase='win';s.wait=2;return}}
  s.time-=dt;if(s.time<=0){G.bad(G.w/2,280);G.float('Out of time',G.w/2,236,'#ff8a8a');if(!G.done)cfBoard(G)}},
 draw(G,ctx){const s=G.s,win=s.phase==='win',hot=new Set(win?s.flow:[]),y0=ccy(0),y1=ccy(CEND);
  G.bg(ctx,'#0b2530','#0f3d3a');G.drift(ctx,36,'rgba(125,255,200,.16)',10,-1);
  G.rr(ctx,CX-12,CY-12,CC*CS+24,CR*CS+24,18);ctx.fillStyle='#0a332d';ctx.fill();ctx.strokeStyle='#1f7a5c';ctx.lineWidth=3;ctx.stroke();
  /* battery and its two leads */
  ctx.lineWidth=10;ctx.lineCap=ctx.lineJoin='round';
  ctx.strokeStyle=win?'#ffe66d':'#ff7a7a';ctx.beginPath();ctx.moveTo(150,214);ctx.lineTo(150,y0);ctx.lineTo(CX,y0);ctx.stroke();
  ctx.strokeStyle=win?'#ffe66d':'#6ea8ff';ctx.beginPath();ctx.moveTo(150,324);ctx.lineTo(150,y1);ctx.lineTo(CX,y1);ctx.stroke();
  const bt=ctx.createLinearGradient(118,0,182,0);bt.addColorStop(0,'#b8860b');bt.addColorStop(.4,'#ffe08a');bt.addColorStop(1,'#a8760a');G.rr(ctx,118,220,64,104,10);ctx.fillStyle=bt;ctx.fill();
  const bd=ctx.createLinearGradient(118,0,182,0);bd.addColorStop(0,'#1c2029');bd.addColorStop(.4,'#4a5266');bd.addColorStop(1,'#1c2029');G.rr(ctx,118,268,64,56,10);ctx.fillStyle=bd;ctx.fill();
  G.rr(ctx,138,210,24,12,4);ctx.fillStyle='#cfd6e4';ctx.fill();G.text(ctx,'+',150,244,{size:30,color:'#7a2b1a'});G.text(ctx,'−',150,298,{size:30,color:'#cfe0ff'});
  G.text(ctx,'Battery',150,y1+34,{size:18,color:'#bfe9d8'});
  /* tiles */
  s.g.forEach((k,i)=>{const x=ccx(i),y=ccy(i);G.rr(ctx,x-CS/2+3,y-CS/2+3,CS-6,CS-6,10);ctx.fillStyle=!k?'#0c3a33':k.fixed?'#1b4f5c':'#17695a';ctx.fill();if(!k)return;
   if(!k.fixed){ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=2;ctx.stroke()}
   const h=hot.has(i);ctx.save();ctx.translate(x,y);ctx.rotate(k.a);ctx.lineWidth=10;ctx.lineCap='round';ctx.strokeStyle=h?'#ffe66d':'#e09a5a';if(h)G.glow(ctx,'#ffe66d',14);ctx.beginPath();
   if(k.gap){ctx.moveTo(0,-CS/2);ctx.lineTo(0,-20);ctx.moveTo(0,20);ctx.lineTo(0,CS/2)}
   else for(let d=0;d<4;d++)if(CB[k.t]&1<<d){ctx.moveTo(0,0);ctx.lineTo(CDX[d]*CS/2,CDY[d]*CS/2)}
   ctx.stroke();G.noglow(ctx);
   if(k.gap){G.circle(ctx,0,-20,6,'#cfd6e4','#59627a',2);G.circle(ctx,0,20,6,'#cfd6e4','#59627a',2);
    if(s.bridged){ctx.rotate(PI/2);cfIcon(G,ctx,s.bridged.kind,0,0)}else{ctx.rotate(-k.a);G.text(ctx,'?',0,1,{size:24,color:'#ffe66d'})}}
   if(k.bulb){const lit=s.lit.has(i),bg=ctx.createRadialGradient(-5,-6,2,0,0,20);bg.addColorStop(0,lit?'#ffffff':'#d7e3ee');bg.addColorStop(1,lit?'#ffd23f':'#6f8296');if(lit)G.glow(ctx,'#ffe66d',30+Math.sin(G.t*10)*6);
    G.circle(ctx,0,0,19,bg,lit?'#fff3a6':'#c9d6e3',2);G.noglow(ctx);ctx.strokeStyle=lit?'#ff9f1c':'#3a4658';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-9,4);ctx.lineTo(-4,-6);ctx.lineTo(0,4);ctx.lineTo(4,-6);ctx.lineTo(9,4);ctx.stroke()}
   ctx.restore()});
  /* current dots flow round the finished loop, from + to - */
  if(win){const pts=[[150,214],[150,y0],[CX,y0],...s.flow.map(i=>[ccx(i),ccy(i)]),[CX,y1],[150,y1],[150,324]];let off=(G.t*130)%34;G.glow(ctx,'#fff',10);
   for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i],len=Math.hypot(bx-ax,by-ay);for(;off<len;off+=34)G.circle(ctx,ax+(bx-ax)*off/len,ay+(by-ay)*off/len,4.5,'#fff');off-=len}G.noglow(ctx)}
  /* tray of objects to bridge the gap */
  s.tray.forEach((it,i)=>{const x=trayX(i,s.tray.length),up=!it.gone&&!s.bridged&&G.over(x,TY,TW,TH)?-3:0;ctx.globalAlpha=it.gone||(s.bridged&&s.bridged!==it)?.3:1;
   G.glow(ctx,'rgba(0,0,0,.4)',12);G.rr(ctx,x,TY+up,TW,TH,14);ctx.fillStyle=s.bridged===it?'#b8f2a6':'#f4f7fb';ctx.fill();G.noglow(ctx);cfIcon(G,ctx,it.kind,x+TW/2,TY+26+up);G.text(ctx,it.name,x+TW/2,TY+58+up,{size:18,color:'#142a23'});ctx.globalAlpha=1});
  /* status */
  panel(G,ctx,806,118,140,190);G.text(ctx,'Time',876,142,{size:19,color:'#bfe9d8'});G.text(ctx,String(Math.ceil(s.time)),876,178,{size:38,color:s.time<8?'#ff8a8a':'#fff'});
  G.text(ctx,'Bulbs lit',876,222,{size:19,color:'#bfe9d8'});G.text(ctx,s.lit.size+'/'+s.bulbs,876,256,{size:32,color:win?'#ffe66d':'#fff'});
  if(s.short)G.text(ctx,'Short circuit!',876,288,{size:18,color:'#ffb347'});
  sign(G,ctx,s.tray.length&&!s.bridged?'Make a complete loop and bridge the gap with a conductor':'Turn the wires: one complete loop through every bulb')}});

/* Float or Sink: work out the density before the object hits the liquid. Less dense than the liquid floats, more dense sinks. */
const LIQS=[['water',1,'#4db5ff','#1b5fae'],['salt water',1.2,'#4fd1c5','#1a7f86'],['cooking oil',.9,'#f6c453','#b9791f'],['mercury',13.6,'#dfe5ec','#7d8794']];
const FMATS=[['Cork',.2,'#c9a26b'],['Wood',.6,'#a8713a'],['Candle wax',.9,'#f3e3b0'],['Ice',.92,'#cfefff'],['Glass',2.5,'#9fd8d0'],['Stone',2.6,'#8d8f98'],['Aluminium',2.7,'#c9d1d9'],['Iron',7.9,'#7b8794'],['Lead',11.3,'#5d6470'],['Gold',19.3,'#f2c14e']];
const FDENS=[.2,.25,.4,.5,.6,.75,.8,1.1,1.25,1.5,2,2.5,3,4,5,8,10,12,15,16,20].map(d=>[0,d]);
const FSY=362,FTB=500,FX0=290,FX1=670,FHY=188;
function fsNext(G){const s=G.s,L=G.level;s.liq=LIQS[L<3?0:[1,2,0,3][(L-3)%4]];const rho=s.liq[1],fl=Math.random()<.5;
 /* the five candidates closest to the liquid's density on the chosen side, never a near tie */
 const near=a=>a.filter(d=>(d[1]<rho)===fl&&Math.abs(d[1]-rho)>.06*rho).sort((a,b)=>Math.abs(a[1]-rho)-Math.abs(b[1]-rho)).slice(0,5),mats=L>=3&&Math.random()<.5?near(FMATS):[];
 if(mats.length){const m=G.pick(mats);s.o={d:m[1],col:m[2],l1:m[0],l2:rho===1?'':m[1]+' g/cm³',why:m[0]+': '+m[1]+' g/cm³',side:G.int(50,74)}}
 else{const d=G.pick(near(FDENS))[1],V=G.pick([20,40,60,80,100,200,300,400,500].filter(v=>Math.abs(d*v-Math.round(d*v))<1e-6)),m=Math.round(d*V);
  s.o={d,col:G.pick(['#f25c54','#9b5de5','#2fa37a','#f7a072','#5aa9e6','#e8c547']),l1:m+' g',l2:V+' cm³',why:m+' ÷ '+V+' = '+d+' g/cm³',side:G.clamp(34+Math.sqrt(V)*2.2,44,84)}}
 Object.assign(s.o,{x:250,y:FHY,ph:'carry',t:0,ans:null})}
SPARK.add({id:'float-or-sink',subject:'physics',title:'Float or Sink',skill:'Density = mass ÷ volume, compared with the density of the liquid',stars:[100,600,1500],
 how:'The crane drops an object towards the tank. Work out its density (mass divided by volume) and tap FLOAT or SINK before it reaches the surface (or use the left and right arrow keys). It floats if it is less dense than the liquid. Watch the tank label: the liquid changes.',
 init(G){G.s={n:0};fsNext(G)},
 update(G,dt){const s=G.s,o=s.o,rho=s.liq[1];
  if(o.ph!=='show'&&!o.ans){o.ans=G.pressed('left')||G.hit(40,404,210,86)?'f':G.pressed('right')||G.hit(710,404,210,86)?'s':null;if(o.ans)G.sfx('pop')}
  if(o.ph==='carry'){o.t+=dt;const k=Math.min(1,o.t/.7);o.x=G.lerp(250,480,k*k*(3-2*k));if(k>=1)o.ph='drop'}
  else if(o.ph==='drop'){o.y+=(FSY-FHY)/Math.max(2.4,4.6-.25*G.level)*(o.ans?5:1)*dt;
   if(o.y+o.side/2>=FSY){o.fl=o.d<rho;o.ph='show';o.t=0;G.burst(480,FSY,s.liq[2],26,300);G.burst(480,FSY,'#ffffff',10,220);
    if(!o.ans){G.bad(480,FSY-50);G.float('Too slow!',480,FSY-100,'#ff8a8a')}
    else if((o.ans==='f')===o.fl){G.good(480,FSY-50,10);if(++s.n%5===0)G.levelUp()}
    else G.bad(480,FSY-50)}}
  else{o.t+=dt;/* a floating object sits with the fraction (its density / liquid density) under the surface */
   const ty=o.fl?FSY+o.side*(o.d/rho-.5)+Math.sin(G.t*3)*3:FTB-o.side/2-6;o.y=G.lerp(o.y,ty,Math.min(1,dt*(o.fl?6:2.4)));if(o.t>Math.max(1.2,2-.06*G.level))fsNext(G)}},
 draw(G,ctx){const s=G.s,o=s.o,q=s.liq,rho=q[1],h=o.side/2,show=o.ph==='show',tx=o.ph==='carry'?o.x:480;
  G.bg(ctx,'#1d3f63','#0d1b2a');
  ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=G.w;x+=60){ctx.moveTo(x,G.top);ctx.lineTo(x,476)}for(let y=116;y<=476;y+=60){ctx.moveTo(0,y);ctx.lineTo(G.w,y)}ctx.stroke();
  const fg=ctx.createLinearGradient(0,476,0,G.h);fg.addColorStop(0,'#44536b');fg.addColorStop(1,'#161d2a');ctx.fillStyle=fg;ctx.fillRect(0,476,G.w,G.h-476);
  /* crane: rail, trolley, cable and claw */
  const rg=ctx.createLinearGradient(0,112,0,126);rg.addColorStop(0,'#ffd166');rg.addColorStop(1,'#a8760a');ctx.fillStyle=rg;ctx.fillRect(0,112,G.w,14);ctx.fillStyle='rgba(0,0,0,.3)';for(let x=20;x<G.w;x+=60)ctx.fillRect(x,116,22,6);
  const cy=o.ph==='carry'?o.y-h:158+Math.sin(G.t*2)*3;ctx.strokeStyle='#cfd6e4';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(tx,130);ctx.lineTo(tx,cy-8);ctx.stroke();
  G.rr(ctx,tx-32,104,64,30,7);ctx.fillStyle='#55607a';ctx.fill();G.circle(ctx,tx-18,110,6,'#2b2f3a','#cfd6e4',2);G.circle(ctx,tx+18,110,6,'#2b2f3a','#cfd6e4',2);
  const cl=o.ph==='carry'?h+2:26;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(tx-cl,cy+10);ctx.lineTo(tx-cl,cy-8);ctx.lineTo(tx+cl,cy-8);ctx.lineTo(tx+cl,cy+10);ctx.stroke();
  /* liquid, then the object, then a thin wash of liquid over it so it looks submerged */
  const wave=()=>{ctx.beginPath();ctx.moveTo(FX0,FTB);for(let x=FX0;x<=FX1;x+=10)ctx.lineTo(x,FSY+Math.sin(x*.05+G.t*3)*3);ctx.lineTo(FX1,FTB);ctx.closePath()},lg=ctx.createLinearGradient(0,FSY,0,FTB);lg.addColorStop(0,q[2]);lg.addColorStop(1,q[3]);
  wave();ctx.fillStyle=lg;ctx.globalAlpha=.9;ctx.fill();ctx.globalAlpha=1;
  G.rr(ctx,o.x-h,o.y-h,o.side,o.side,9);ctx.fillStyle=o.col;ctx.fill();const sh=ctx.createLinearGradient(o.x-h,o.y-h,o.x+h,o.y+h);sh.addColorStop(0,'rgba(255,255,255,.5)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=sh;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=2;ctx.stroke();
  wave();ctx.fillStyle=q[2];ctx.globalAlpha=.38;ctx.fill();ctx.globalAlpha=1;
  ctx.save();ctx.beginPath();ctx.rect(FX0,FSY+6,FX1-FX0,FTB-FSY-6);ctx.clip();G.drift(ctx,60,'rgba(255,255,255,.35)',26,-1);ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=5;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(FX0,322);ctx.lineTo(FX0,FTB);ctx.lineTo(FX1,FTB);ctx.lineTo(FX1,322);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(FX0+10,336,10,FTB-350);
  G.rr(ctx,FX0-12,FTB+2,FX1-FX0+24,34,8);ctx.fillStyle='#10202f';ctx.fill();G.text(ctx,q[0]+':  '+rho+' g/cm³',480,FTB+20,{size:20,color:'#ffe66d'});
  /* the object's label */
  if(!show){const lx=o.x+h+16;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.x+h,o.y);ctx.lineTo(lx,o.y);ctx.stroke();G.rr(ctx,lx,o.y-32,156,64,12);ctx.fillStyle='#f4f7fb';ctx.fill();
   if(o.l2){G.text(ctx,o.l1,lx+78,o.y-13,{size:24,color:'#142a23'});G.text(ctx,o.l2,lx+78,o.y+15,{size:22,color:'#142a23'})}else G.text(ctx,o.l1,lx+78,o.y+1,{size:24,color:'#142a23'})}
  panel(G,ctx,24,184,244,100);G.text(ctx,'density =',146,216,{size:22,color:'#ffe66d'});G.text(ctx,'mass ÷ volume',146,250,{size:22});
  panel(G,ctx,692,184,250,100);
  if(show){G.text(ctx,o.why,817,216,{size:18});G.text(ctx,(o.fl?'less':'more')+' than '+rho+': '+(o.fl?'floats':'sinks'),817,250,{size:19,color:o.fl?'#b8f2a6':'#ffb4a2'})}
  else{G.text(ctx,'less dense: floats',817,216,{size:19,color:'#b8f2a6'});G.text(ctx,'more dense: sinks',817,250,{size:19,color:'#ffb4a2'})}
  G.button(ctx,'FLOAT',40,404,210,86,{color:'#b8f2a6',size:34});G.button(ctx,'SINK',710,404,210,86,{color:'#ffb4a2',size:34});
  if(o.ans){G.rr(ctx,o.ans==='f'?36:706,400,218,94,22);ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke()}
  sign(G,ctx,'Float or sink in '+q[0]+'? ('+rho+' g/cm³)')}});

/* Energy Coaster: set the start height so the cart has just enough energy to clear the hill and stop in the brake zone. Energy is tracked in "metres of height": 1 m = cart mass x 10 N/kg joules. */
const EX={xs:120,xv:330,xc:500,xp:680,xb:692,lz:112,xe:912,gy:470,k:6};
const ecH=(s,x)=>x<=EX.xs?s.h0:x<EX.xv?s.h0*(1+Math.cos(PI*(x-EX.xs)/(EX.xv-EX.xs)))/2:x<EX.xc?s.hm*Math.sin(PI*(x-EX.xv)/(EX.xc-EX.xv))**2:x<EX.xp?s.h1*(1-Math.cos(PI*(x-EX.xc)/(EX.xp-EX.xc)))/2:s.h1,ecY=(s,x)=>EX.gy-ecH(s,x)*EX.k;
const ecReset=s=>Object.assign(s,{phase:'aim',x:EX.xs-22,dir:1,xmax:EX.xs,ke:0,heat:0,brake:0,out:null,wait:0});
/* hill heights are chosen so the height needed after the friction loss is a whole number of metres */
function ecTrack(G){const s=G.s,L=G.level;s.loss=L<4?0:G.pick(L<7?[.2,.25]:[.1,.2,.25,.5]);const step={0:1,.1:9,.2:4,.25:3,.5:1}[s.loss],hi=s.loss===.5?24:34;
 s.h1=step*G.int(Math.ceil((s.loss?14:22)/step),Math.floor(hi/step));s.w=Math.max(4,Math.round(15-1.2*L));s.hm=L>=3?G.int(4,s.h1-8):0;s.m=L<3?100:G.pick([100,200,500]);ecReset(s)}
SPARK.add({id:'energy-coaster',subject:'physics',title:'Energy Coaster',skill:'Gravitational potential energy, kinetic energy and conservation of energy',stars:[60,400,900],
 how:'Drag the yellow handle up or down to set the start height (or use the up and down keys), then tap LAUNCH. The cart needs just enough energy to climb the hill and stop in the green brake zone. Too little and it rolls back. Far too much and it smashes into the buffer. Later tracks lose some energy as heat, so start higher.',
 init(G){G.s={h0:20};ecTrack(G)},
 update(G,dt){const s=G.s,p=G.pointer;
  if(s.phase==='aim'){if(p.down&&p.x<230&&p.y>80)s.h0=G.clamp(Math.round((EX.gy-p.y)/EX.k),10,60);
   if(G.pressed('up'))s.h0=Math.min(60,s.h0+1);if(G.pressed('down'))s.h0=Math.max(10,s.h0-1);s.e0=s.h0;
   if(G.hit(770,484,170,48)||G.pressed('space')||G.pressed('enter')){s.phase='run';s.x=EX.xs;G.sfx('shoot')}return}
  if(s.phase==='result'||s.out==='back'){s.wait-=dt;if(s.wait<=0){if(s.out==='ok'){if(G.level>=12){G.end(true);return}G.levelUp();ecTrack(G)}else ecReset(s);return}if(s.phase==='result')return}
  for(let i=0;i<4&&s.phase==='run';i++){
   /* total energy never changes: start GPE = GPE now + KE + heat (track friction, then the brakes) */
   s.heat=s.loss*s.e0*G.clamp((s.xmax-EX.xs)/(EX.xp-EX.xs),0,1);s.brake=Math.max(0,(s.x-EX.xb)/EX.lz)*s.w;s.ke=s.e0-s.heat-s.brake-ecH(s,s.x);
   const slope=(ecH(s,s.x+1)-ecH(s,s.x-1))/2*EX.k,y=ecY(s,s.x);
   if(s.out!=='back'&&s.x>=EX.xb){
    if(s.ke<=.02){const f=(s.x-EX.xb)/EX.lz;s.phase='result';s.wait=1.5;if(f<=1){G.good(s.x,y-50,20+Math.round(10*(1-Math.abs(f-.5)*2)));s.out='ok'}else{G.miss(s.x,y-50);G.float('Past the zone: a little too much',s.x-80,y-86,'#ffe66d');s.out='past'}break}
    if(s.x>=EX.xe-24){G.bad(EX.xe-10,y-20);G.float('Too much energy!',EX.xe-90,y-70,'#ff8a8a');s.out='over';s.phase='result';s.wait=1.5;break}}
   else if(s.ke<=.02&&s.x>EX.xv&&!s.out){s.out='back';s.wait=1.3;G.miss(s.x,y-40);G.float('Not enough energy',s.x,y-76,'#ffe66d')}
   if(s.out==='back'&&s.ke<=.02)s.dir=slope>0?-1:1;
   /* KE = half m v squared, so v = root(2 x 10 x height of KE) */
   const v=Math.max(Math.sqrt(20*Math.max(s.ke,0)),s.out||s.x<EX.xv?2.5:0);
   s.x=Math.max(60,s.x+s.dir*v*EX.k*2.8*dt/4/Math.hypot(1,slope));s.xmax=Math.max(s.xmax,s.x)}},
 draw(G,ctx){const s=G.s,aim=s.phase==='aim',M=s.m/100,hy=EX.gy-s.h0*EX.k,py=EX.gy-s.h1*EX.k;
  G.bg(ctx,'#4aa8e8','#d9f3ff');
  const sun=ctx.createRadialGradient(610,330,10,610,330,120);sun.addColorStop(0,'rgba(255,250,210,.95)');sun.addColorStop(1,'rgba(255,250,210,0)');G.circle(ctx,610,330,120,sun);
  ctx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<4;i++){const x=(i*290+G.t*14)%1160-100,y=250+(i*53)%130;G.circle(ctx,x,y,22,ctx.fillStyle);G.circle(ctx,x+26,y+6,17,ctx.fillStyle);G.circle(ctx,x-24,y+7,15,ctx.fillStyle)}
  ctx.fillStyle='rgba(60,140,110,.45)';ctx.beginPath();ctx.moveTo(0,EX.gy);for(let x=0;x<=G.w;x+=40)ctx.lineTo(x,EX.gy-40-Math.sin(x*.008+1)*26-Math.sin(x*.021)*10);ctx.lineTo(G.w,EX.gy);ctx.fill();
  const gg=ctx.createLinearGradient(0,EX.gy,0,G.h);gg.addColorStop(0,'#3d8a45');gg.addColorStop(1,'#173d22');ctx.fillStyle=gg;ctx.fillRect(0,EX.gy,G.w,G.h-EX.gy);
  /* height ruler */
  ctx.strokeStyle='#16324f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(40,EX.gy);ctx.lineTo(40,EX.gy-360);for(let m=0;m<=60;m+=10){ctx.moveTo(34,EX.gy-m*EX.k);ctx.lineTo(46,EX.gy-m*EX.k)}ctx.stroke();
  for(let m=10;m<=60;m+=10)G.text(ctx,String(m),30,EX.gy-m*EX.k,{size:18,align:'right',color:'#16324f'});
  /* dashed guide at the height of the hill */
  ctx.setLineDash([8,7]);ctx.strokeStyle='rgba(22,50,79,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(46,py);ctx.lineTo(EX.xp,py);ctx.stroke();ctx.setLineDash([]);
  G.text(ctx,'hill '+s.h1+' m',400,py-16,{size:20,color:'#16324f',stroke:'rgba(255,255,255,.7)',strokeW:4});
  /* track: fill, supports, rail */
  const tp=()=>{ctx.beginPath();ctx.moveTo(56,ecY(s,56));for(let x=60;x<=EX.xe;x+=4)ctx.lineTo(x,ecY(s,x))};
  tp();ctx.lineTo(EX.xe,EX.gy);ctx.lineTo(56,EX.gy);ctx.closePath();ctx.fillStyle='rgba(70,50,110,.3)';ctx.fill();
  ctx.strokeStyle='rgba(70,50,110,.55)';ctx.lineWidth=3;ctx.beginPath();for(let x=64;x<=EX.xe;x+=28){ctx.moveTo(x,ecY(s,x));ctx.lineTo(x,EX.gy)}ctx.stroke();
  ctx.lineJoin=ctx.lineCap='round';tp();ctx.strokeStyle='#3a2a5c';ctx.lineWidth=10;ctx.stroke();tp();ctx.strokeStyle='#ff7a59';ctx.lineWidth=4;ctx.stroke();
  /* brake zone and buffer */
  G.glow(ctx,'#3ddc97',aim?10+Math.sin(G.t*5)*6:8);G.rr(ctx,EX.xb,py-6,EX.lz,12,6);ctx.fillStyle='#3ddc97';ctx.fill();G.noglow(ctx);ctx.fillStyle='rgba(255,255,255,.55)';for(let x=EX.xb+8;x<EX.xb+EX.lz-8;x+=20)ctx.fillRect(x,py-3,9,6);
  G.text(ctx,'BRAKE ZONE',EX.xb+EX.lz/2,py+28,{size:19,stroke:'rgba(20,40,30,.75)'});G.text(ctx,'zone stops up to '+Math.round(s.w*M)+' kJ',EX.xb+EX.lz/2+10,py+54,{size:18,stroke:'rgba(20,40,30,.75)'});
  G.rr(ctx,EX.xe-10,py-40,16,40,4);ctx.fillStyle='#e63946';ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(EX.xe-10,py-28,16,7);ctx.fillRect(EX.xe-10,py-14,16,7);
  /* drag handle */
  if(aim){ctx.strokeStyle='rgba(22,50,79,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(46,hy);ctx.lineTo(EX.xs,hy);ctx.stroke()}
  G.glow(ctx,'#ffe66d',aim?14+Math.sin(G.t*6)*6:0);G.circle(ctx,60,hy,15,'#ffd166','#fff',3);G.noglow(ctx);ctx.fillStyle='#7a4a00';ctx.beginPath();ctx.moveTo(60,hy-10);ctx.lineTo(66,hy-3);ctx.lineTo(54,hy-3);ctx.moveTo(60,hy+10);ctx.lineTo(66,hy+3);ctx.lineTo(54,hy+3);ctx.fill();
  G.text(ctx,s.h0+' m',150,hy-52,{size:24,color:'#16324f',stroke:'rgba(255,255,255,.8)',strokeW:4});
  /* cart */
  const x=s.x,y=ecY(s,x);ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(-(ecH(s,x+2)-ecH(s,x-2))*EX.k,4));if(s.out==='over')ctx.rotate(-.5);
  const cg=ctx.createLinearGradient(0,-28,0,-8);cg.addColorStop(0,'#ff7b8f');cg.addColorStop(1,'#b3123f');G.rr(ctx,-21,-27,42,19,7);ctx.fillStyle=cg;ctx.fill();ctx.fillStyle='#ffe66d';ctx.fillRect(-21,-17,42,4);
  G.circle(ctx,-2,-34,7,'#ffd6a5');ctx.fillStyle='#2b4a8a';ctx.beginPath();ctx.arc(-2,-35,7.5,PI,0);ctx.fill();G.circle(ctx,-12,-6,5.5,'#2b2f3a','#e8edf5',2);G.circle(ctx,12,-6,5.5,'#2b2f3a','#e8edf5',2);ctx.restore();
  /* energy bars: the three always add up to the start GPE */
  const tot=s.e0||s.h0,gpe=aim?tot:ecH(s,x),ke=aim?0:Math.max(0,s.ke),ht=aim?0:tot-gpe-ke;
  panel(G,ctx,690,112,256,108);[['GPE',gpe,'#7bdff2'],['KE',ke,'#ffe66d'],['Heat',ht,'#ff8a5c']].forEach(([n,v,c],i)=>{const yy=136+i*30;G.text(ctx,n,702,yy,{size:18,align:'left',color:c});bar(G,ctx,756,yy-8,104,16,v/tot,c);G.text(ctx,Math.round(v*M)+' kJ',868,yy,{size:18,align:'left'})});
  G.text(ctx,'GPE = m × g × h = '+s.m+' × 10 × '+s.h0+' = '+s.h0*M+' kJ',20,508,{size:19,align:'left',stroke:'rgba(10,30,15,.7)'});
  if(aim)G.button(ctx,'LAUNCH',770,484,170,48,{color:'#ffd166',size:24});else G.text(ctx,s.out==='ok'?'Perfect stop!':s.out==='back'?'Rolled back':s.out==='over'?'Overshot!':s.out==='past'?'Stopped too late':'Total energy '+Math.round(tot*M)+' kJ',855,508,{size:20,stroke:'rgba(10,30,15,.7)'});
  sign(G,ctx,'Clear the '+s.h1+' m hill and stop in the brake zone');
  if(s.loss)sign(G,ctx,'Track loses '+Math.round(s.loss*100)+'% of the energy as heat',{dy:46,x:430,size:19,color:'#ffb347'})}});
})();
