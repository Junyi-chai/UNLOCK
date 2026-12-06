/* Spark: maths games. Each game is one SPARK.add({...}) block; see spark.js for the engine. */

/* Multiple Meteor: a ship under a meteor shower. Shoot only the multiples of the number on the sign. */
SPARK.add({id:'multiple-meteor',subject:'math',title:'Multiple Meteor',skill:'Multiples and times tables',stars:[200,600,1200],
 how:'Move the ship with your mouse or finger (or the arrow keys). Tap or press space to fire. Shoot only the meteors that are multiples of the number shown. Shooting a wrong one costs a life.',
 init(G){G.s={x:G.w/2,n:G.pick([2,3,5]),rocks:[],shots:[],spawn:0,hits:0,cool:0,flame:0}},
 update(G,dt){const s=G.s;
  /* steer: keys win while held, otherwise the ship glides to the pointer */
  if(G.keys.left||G.keys.right)s.x+=(G.keys.right?1:-1)*520*dt;else s.x=G.lerp(s.x,G.pointer.x,Math.min(1,dt*10));
  s.x=G.clamp(s.x,40,G.w-40);s.cool-=dt;s.flame+=dt;
  if((G.tap||G.pressed('space'))&&s.cool<=0){s.shots.push({x:s.x,y:G.h-92});s.cool=.18;G.sfx('shoot')}
  s.spawn-=dt;
  if(s.spawn<=0){s.spawn=Math.max(.45,1.25-G.level*.09);
    const mult=Math.random()<.5,k=G.int(1,12);let v=mult?s.n*k:s.n*k+G.int(1,s.n-1);
    s.rocks.push({x:G.rnd(60,G.w-60),y:G.top-30,v,ok:v%s.n===0,r:G.rnd(30,40),vy:G.rnd(60,95)+G.level*9,spin:G.rnd(-2,2),a:G.rnd(0,6),seed:G.int(0,999)})}
  s.shots.forEach(b=>b.y-=760*dt);s.shots=s.shots.filter(b=>b.y>G.top-20&&!b.dead);
  s.rocks.forEach(r=>{r.y+=r.vy*dt;r.a+=r.spin*dt;
    const b=s.shots.find(b=>!b.dead&&G.dist(b.x,b.y,r.x,r.y)<r.r+6);
    if(b){b.dead=r.dead=true;if(r.ok){G.good(r.x,r.y,10);G.burst(r.x,r.y,'#ffb347',18);if(++s.hits%8===0){G.levelUp();s.n=G.pick([2,3,4,5,6,7,8,9].filter(x=>x!==s.n).slice(0,2+G.level))}}else G.bad(r.x,r.y)}
    else if(r.y>G.h-70){r.dead=true;if(r.ok)G.miss(r.x,G.h-90);G.burst(r.x,G.h-60,'#8892a6',8,120)}});
  s.rocks=s.rocks.filter(r=>!r.dead)},
 draw(G,ctx){const s=G.s;
  G.bg(ctx,'#0b1030','#3a1c5c');G.drift(ctx,70,'rgba(255,255,255,.75)',26);
  /* far planet and ground glow */
  const pg=ctx.createRadialGradient(780,150,10,780,150,90);pg.addColorStop(0,'#ffd6a5');pg.addColorStop(1,'#c9608e');G.circle(ctx,780,150,70,pg);
  const gg=ctx.createLinearGradient(0,G.h-70,0,G.h);gg.addColorStop(0,'#5b2a86');gg.addColorStop(1,'#1b0f3a');ctx.fillStyle=gg;ctx.beginPath();ctx.moveTo(0,G.h);for(let x=0;x<=G.w;x+=40)ctx.lineTo(x,G.h-58-Math.sin(x*.013)*12);ctx.lineTo(G.w,G.h);ctx.fill();
  /* meteors: craggy rocks with a hot trail */
  s.rocks.forEach(r=>{const tr=ctx.createLinearGradient(r.x,r.y-r.r*3,r.x,r.y);tr.addColorStop(0,'rgba(255,170,60,0)');tr.addColorStop(1,'rgba(255,170,60,.55)');ctx.fillStyle=tr;ctx.beginPath();ctx.moveTo(r.x-r.r*.8,r.y);ctx.lineTo(r.x,r.y-r.r*3.2);ctx.lineTo(r.x+r.r*.8,r.y);ctx.fill();
    ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);const g=ctx.createRadialGradient(-r.r*.3,-r.r*.3,2,0,0,r.r);g.addColorStop(0,'#b9a6c9');g.addColorStop(1,'#4a3b63');ctx.fillStyle=g;ctx.beginPath();
    for(let i=0;i<9;i++){const a=i/9*6.283,rr=r.r*(.82+((r.seed*(i+3))%17)/60);ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2;ctx.stroke();ctx.restore();
    G.text(ctx,String(r.v),r.x,r.y+1,{size:r.r*.72,stroke:'rgba(20,10,40,.8)'})});
  /* shots */
  G.glow(ctx,'#7df9ff',16);ctx.fillStyle='#d8fdff';s.shots.forEach(b=>{G.rr(ctx,b.x-3,b.y-14,6,24,3);ctx.fill()});G.noglow(ctx);
  /* ship */
  const x=s.x,y=G.h-78;ctx.fillStyle=`rgba(255,${150+Math.sin(s.flame*40)*60|0},60,.9)`;ctx.beginPath();ctx.moveTo(x-9,y+20);ctx.lineTo(x,y+38+Math.sin(s.flame*50)*6);ctx.lineTo(x+9,y+20);ctx.fill();
  const sg=ctx.createLinearGradient(x-30,y,x+30,y);sg.addColorStop(0,'#7bdff2');sg.addColorStop(.5,'#f2f7ff');sg.addColorStop(1,'#5aa9e6');ctx.fillStyle=sg;ctx.beginPath();ctx.moveTo(x,y-34);ctx.quadraticCurveTo(x+18,y-4,x+32,y+18);ctx.lineTo(x+10,y+22);ctx.lineTo(x-10,y+22);ctx.lineTo(x-32,y+18);ctx.quadraticCurveTo(x-18,y-4,x,y-34);ctx.fill();
  G.circle(ctx,x,y-6,8,'#1b2a4a','#fff',2);
  /* the rule sign */
  G.rr(ctx,G.w/2-150,G.top+8,300,46,23);ctx.fillStyle='rgba(255,255,255,.14)';ctx.fill();G.text(ctx,'Shoot multiples of '+s.n,G.w/2,G.top+32,{size:24,color:'#ffe66d'})}});

/* Fraction Pizzeria: customers order a fraction of the pizza; pick that many slices (equivalent fractions count) and serve before their patience runs out. */
{const PX=285,PY=408,PR=112,BX=500,BY=418,BW=230,BH=78,HUES=['#4d96ff','#2fa37a','#9b5de5','#ff9f1c','#e56b9f','#3fc1c9'],SKIN=['#f6c9a0','#d99c6c','#a86b42','#7a4a2a'];
const gcd=(a,b)=>b?gcd(b,a%b):a;
/* the order is always built from k of the N real slices, so it can always be served */
const order=G=>{if(!G.s.served&&!G.s.warm){G.s.warm=1;return{N:4,a:1,b:4}}/* the first order of a game is a gentle one */const L=G.level,N=G.pick(L<2?[4,6]:L<3?[4,6,8]:L<5?[6,8,10,12]:[8,9,10,12]),k=G.int(1,N-1),g=gcd(k,N);let a=k/g,b=N/g;
  if(L<2){a=k;b=N}else if(L>2){const m=G.pick([1,2,3].filter(m=>b*m!==N&&b*m<=24));a*=m;b*=m}return{N,a,b}};
const join=(G,x)=>{const s=G.s;s.q.push({x,hue:HUES[s.n++%HUES.length],skin:G.pick(SKIN),ph:G.rnd(0,6)})};
const leave=(G,happy)=>{const s=G.s,c=s.q.shift();c.happy=happy;c.out=true;s.gone.push(c);s.o=null};
const person=(G,ctx,c,mood)=>{const x=c.x,y=206+Math.sin(G.t*3+c.ph)*3;
  const bg=ctx.createLinearGradient(x-46,0,x+46,0);bg.addColorStop(0,c.hue);bg.addColorStop(1,'#2b1b2e');G.rr(ctx,x-46,y+32,92,110,30);ctx.fillStyle=bg;ctx.fill();
  if(c.out&&c.happy){G.rr(ctx,x-34,y+56,68,16,3);ctx.fillStyle='#f4e3c1';ctx.fill();ctx.strokeStyle='#b98952';ctx.lineWidth=2;ctx.stroke()}
  const hg=ctx.createRadialGradient(x-10,y-10,4,x,y,34);hg.addColorStop(0,'#fff1dc');hg.addColorStop(.25,c.skin);hg.addColorStop(1,c.skin);G.circle(ctx,x,y,32,hg);
  ctx.fillStyle='#2b1b2e';ctx.beginPath();ctx.arc(x,y-5,33,Math.PI*1.05,Math.PI*1.95);ctx.quadraticCurveTo(x,y-22,x-31,y-10);ctx.fill();
  const blink=Math.sin(G.t*1.7+c.ph)>.97?1:5;ctx.fillStyle='#1b1020';ctx.fillRect(x-14,y-2-blink/2,6,blink);ctx.fillRect(x+8,y-2-blink/2,6,blink);
  ctx.strokeStyle='#1b1020';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();
  if(mood>.5)ctx.arc(x,y+8,11,.15*Math.PI,.85*Math.PI);else if(mood>.25){ctx.moveTo(x-9,y+16);ctx.lineTo(x+9,y+16)}else ctx.arc(x,y+24,10,1.15*Math.PI,1.85*Math.PI);ctx.stroke()};
SPARK.add({id:'fraction-pizza',subject:'math',title:'Fraction Pizzeria',skill:'Equivalent fractions and fractions of a whole',stars:[150,500,1100],
 how:'Each customer orders a fraction of the pizza. Tap slices to pick them, then tap Serve (or press space). Count the slices: an order of 1/2 on a pizza cut into 8 needs 4 slices. Serve before the patience bar runs out.',
 init(G){G.s={q:[],gone:[],o:null,sel:[],pat:1,pmax:1,served:0,pop:1,n:G.int(0,5)};for(let i=0;i<4;i++)join(G,700+i*110)},
 update(G,dt){const s=G.s;s.pop=Math.min(1,s.pop+dt*5);
  s.q.forEach((c,i)=>{c.x=Math.max(640+i*110,c.x-260*dt)});while(s.q.length<4)join(G,Math.max(G.w+70,s.q[s.q.length-1].x+110));
  s.gone.forEach(c=>c.x-=340*dt);s.gone=s.gone.filter(c=>c.x>-80);
  const f=s.q[0];
  if(!s.o){if(f.x<=641){s.o=order(G);s.sel=Array(s.o.N).fill(false);s.pmax=s.pat=Math.max(8,17-G.level);s.pop=0}return}
  const o=s.o;s.pat-=dt;
  if(s.pat<=0){G.bad(f.x,190);leave(G,false);return}
  if(G.tap){const dx=G.tap.x-PX,dy=G.tap.y-PY;if(Math.hypot(dx,dy)<=PR+14){const i=Math.floor((Math.atan2(dy,dx)+Math.PI*2.5)%(Math.PI*2)/(Math.PI*2)*o.N)%o.N;s.sel[i]=!s.sel[i];G.sfx('pop')}}
  if(G.hit(BX,BY,BW,BH)||G.pressed('space')||G.pressed('enter')){const n=s.sel.filter(Boolean).length;
    if(!n)G.float('Pick slices first',PX,PY-PR-24);
    else if(n*o.b===o.a*o.N){G.good(f.x,170,10);G.burst(PX,PY,'#ffd166',22);leave(G,true);if(++s.served%4===0)G.levelUp()}
    else{G.bad(PX,PY);G.float(n+'/'+o.N+' is not '+o.a+'/'+o.b,PX,PY-PR-24);s.sel.fill(false)}}},
 draw(G,ctx){const s=G.s,o=s.o;
  G.bg(ctx,'#5a2a3a','#c96a45');ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<24;i++)for(let j=0;j<5;j++)if((i+j)%2)ctx.fillRect(i*40,100+j*40,40,40);
  /* pendant lamps and a striped awning */
  [505,860].forEach((x,i)=>{const y=132+Math.sin(G.t*1.3+i)*2;ctx.strokeStyle='#2b1b2e';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,96);ctx.lineTo(x,y);ctx.stroke();
    const lg=ctx.createRadialGradient(x,y+14,4,x,y+14,130);lg.addColorStop(0,'rgba(255,224,138,.5)');lg.addColorStop(1,'rgba(255,224,138,0)');G.circle(ctx,x,y+14,130,lg);
    ctx.fillStyle='#2b1b2e';ctx.beginPath();ctx.moveTo(x-26,y+14);ctx.quadraticCurveTo(x,y-24,x+26,y+14);ctx.fill();G.circle(ctx,x,y+15,7,'#fff3b0')});
  for(let i=0;i<16;i++){ctx.fillStyle=i%2?'#fff5e6':'#e63946';ctx.fillRect(i*60,56,60,22);ctx.beginPath();ctx.arc(i*60+30,78,30,0,Math.PI);ctx.fill()}
  /* chalkboard: the current rule */
  G.rr(ctx,36,128,400,140,10);ctx.fillStyle='#20352c';ctx.fill();ctx.strokeStyle='#b98952';ctx.lineWidth=8;ctx.stroke();
  G.text(ctx,'ORDER UP',236,154,{size:18,color:'#9fd8b8'});G.text(ctx,o?'Serve '+o.a+'/'+o.b+' of the pizza':'Next customer...',236,196,{size:28,color:'#ffe66d'});
  if(o)G.text(ctx,'This pizza is cut into '+o.N+' slices',236,238,{size:20,color:'#e8f5ee',weight:600});
  /* the queue, back to front, and customers walking away */
  s.gone.forEach(c=>person(G,ctx,c,c.happy?1:0));for(let i=s.q.length-1;i>=0;i--)person(G,ctx,s.q[i],i||!o?1:s.pat/s.pmax);
  if(o){const k=s.pat/s.pmax;G.glow(ctx,'rgba(0,0,0,.3)',14);G.rr(ctx,462,124,120,124,22);ctx.fillStyle='#fffaf0';ctx.fill();G.noglow(ctx);ctx.beginPath();ctx.moveTo(580,180);ctx.lineTo(604,194);ctx.lineTo(580,208);ctx.fill();
    G.text(ctx,String(o.a),522,158,{size:44,color:'#2b1b2e'});ctx.fillStyle='#2b1b2e';ctx.fillRect(490,184,64,5);G.text(ctx,String(o.b),522,218,{size:44,color:'#2b1b2e'});
    G.rr(ctx,462,258,120,14,7);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fill();G.rr(ctx,462,258,Math.max(14,120*k),14,7);ctx.fillStyle=k>.5?'#7be495':k>.25?'#ffd166':'#ff5d5d';ctx.fill()}
  /* counter */
  const cg=ctx.createLinearGradient(0,290,0,G.h);cg.addColorStop(0,'#d39a58');cg.addColorStop(1,'#7a4a22');ctx.fillStyle=cg;ctx.fillRect(0,290,G.w,250);ctx.fillStyle='#f0c489';ctx.fillRect(0,290,G.w,8);
  ctx.strokeStyle='rgba(90,50,20,.25)';ctx.lineWidth=2;for(let x=-40;x<G.w;x+=120){ctx.beginPath();ctx.moveTo(x,300);ctx.lineTo(x+60,G.h);ctx.stroke()}
  /* pizza on its board: picked slices slide out and glow */
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(PX+6,PY+10,PR+20,PR+16,0,0,6.283);ctx.fill();G.circle(ctx,PX,PY,PR+18,'#9c6a35','#6e4520',4);
  if(o){const N=o.N,da=Math.PI*2/N,R=PR*(.7+.3*s.pop),ch=ctx.createRadialGradient(PX-30,PY-30,10,PX,PY,PR);ch.addColorStop(0,'#ffeaa6');ch.addColorStop(1,'#f4b740');
    for(let i=0;i<N;i++){const a0=-Math.PI/2+i*da,am=a0+da/2,on=s.sel[i],off=on?14:0,cx=PX+Math.cos(am)*off,cy=PY+Math.sin(am)*off,wedge=r=>{ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a0,a0+da);ctx.closePath()};
      if(on)G.glow(ctx,'#fff3a0',22);wedge(R);ctx.fillStyle='#c8813a';ctx.fill();G.noglow(ctx);wedge(R-11);ctx.fillStyle=ch;ctx.fill();
      wedge(R);ctx.strokeStyle=on?'#ffffff':'rgba(140,70,20,.75)';ctx.lineWidth=on?4:2;ctx.stroke();
      G.circle(ctx,cx+Math.cos(am)*R*.55,cy+Math.sin(am)*R*.55,Math.min(13,R*.34*Math.sin(da/2)),'#c0392b','#8e1f14',2);G.circle(ctx,cx+Math.cos(am-da*.22)*R*.8,cy+Math.sin(am-da*.22)*R*.8,3.5,'#2f8f46')}
    G.text(ctx,s.sel.filter(Boolean).length+' of '+N+' slices picked',BX+BW/2,BY-30,{size:22,color:'#fff',stroke:'rgba(60,30,10,.7)'})}
  G.button(ctx,'Serve',BX,BY,BW,BH,{color:'#ffd166',size:32})}})}

/* Equation Racer: a night road with three gates. Solve the equation on the gantry and drive through the gate showing x. */
{const HY=190,CY=452,ROAD=y=>40+(y-HY)/(540-HY)*380,LW=ROAD(CY)*2/3,Y=z=>HY+(CY-HY)*Math.pow(z,1.7),NEON=['#7bdff2','#ffd166','#f7aef8'];
const mk=G=>{const L=G.level,x=(L>5&&Math.random()<.4?-1:1)*G.int(1,L<3?9:12),a=G.int(2,L<6?6:9),b=G.int(1,L<6?10:15),type=L<2?G.int(0,1):L<3?G.int(0,3):L<5?G.int(2,5):G.int(4,8);let ans=x,t;
  switch(type){case 0:t=`x + ${b} = ${x+b}`;break;case 1:t=`x - ${b} = ${x-b}`;break;case 2:t=`${a}x = ${a*x}`;break;case 3:ans=a*x;t=`x / ${a} = ${x}`;break;
    case 4:t=`${a}x + ${b} = ${a*x+b}`;break;case 5:t=`${a}x - ${b} = ${a*x-b}`;break;case 6:ans=a*x;t=`x / ${a} + ${b} = ${x+b}`;break;case 7:t=`${a}(x + ${b}) = ${a*(x+b)}`;break;default:t=`${a*x+b} - ${a}x = ${b}`}
  const pool=G.shuffle([ans+1,ans-1,ans+2,ans-2,-ans,ans+a,ans-a]).filter((v,i,A)=>v!==ans&&A.indexOf(v)===i);
  return{t,ans,opts:G.shuffle([ans,pool[0],pool[1]]),z:0,done:false,pick:-1}};
SPARK.add({id:'equation-racer',subject:'math',title:'Equation Racer',skill:'Solving one-step and two-step linear equations',stars:[100,500,1100],
 how:'Solve the equation on the sign to find x. Steer the car with your mouse or finger (or the arrow keys) and drive through the gate that shows the value of x. A wrong gate costs a life.',
 init(G){G.s={x:480,tx:480,px:G.pointer.x,g:null,gap:.5,off:0,n:0,lean:0}},
 update(G,dt){const s=G.s,T=Math.max(3.6,6-G.level*.25);s.off=(s.off+dt/T/1.3)%1;
  if(Math.abs(G.pointer.x-s.px)>.5||G.tap){s.tx=s.px=G.pointer.x}
  const ln=G.clamp(Math.round((s.tx-480)/LW),-1,1);if(G.pressed('left'))s.tx=480+Math.max(-1,ln-1)*LW;if(G.pressed('right'))s.tx=480+Math.min(1,ln+1)*LW;
  s.tx=G.clamp(s.tx,200,760);const ox=s.x;s.x=G.lerp(s.x,s.tx,Math.min(1,dt*9));s.lean=G.lerp(s.lean,(s.x-ox)/Math.max(dt,.001)/900,Math.min(1,dt*10));
  const g=s.g;if(!g){s.gap-=dt;if(s.gap<=0)s.g=mk(G);return}
  g.z+=dt/T;
  if(g.done){if(g.z>1.25){s.g=null;s.gap=.35}return}
  if(g.z>=1){g.done=true;g.pick=G.clamp(Math.round((s.x-480)/LW),-1,1)+1;
    if(g.opts[g.pick]===g.ans){G.good(s.x,CY-60,10);if(++s.n%5===0)G.levelUp()}else{G.bad(s.x,CY-30);G.float('x = '+g.ans,480,260,'#9dffb0')}}},
 draw(G,ctx){const s=G.s,g=s.g;
  G.bg(ctx,'#060a22','#2a1552');G.drift(ctx,60,'rgba(255,255,255,.6)',3);
  G.glow(ctx,'#fdf3c8',30);G.circle(ctx,848,112,28,'#fdf3c8');G.noglow(ctx);G.circle(ctx,840,106,6,'rgba(200,190,150,.5)');
  /* skyline with lit windows */
  for(let i=0;i<24;i++){const h=24+(i*53)%64,x=i*40;ctx.fillStyle='#121738';ctx.fillRect(x,HY-h,36,h);ctx.fillStyle='rgba(255,214,102,.75)';for(let j=0;j<h-12;j+=12)if((i*7+j)%5<2)ctx.fillRect(x+6+(j%24),HY-h+6+j,5,6)}
  const gg=ctx.createLinearGradient(0,HY,0,G.h);gg.addColorStop(0,'#0f2a2e');gg.addColorStop(1,'#050d10');ctx.fillStyle=gg;ctx.fillRect(0,HY,G.w,G.h-HY);
  /* road, neon kerbs, moving lane dashes and lamp posts */
  const rg=ctx.createLinearGradient(0,HY,0,G.h);rg.addColorStop(0,'#23263a');rg.addColorStop(1,'#444963');ctx.fillStyle=rg;ctx.beginPath();ctx.moveTo(480-ROAD(HY),HY);ctx.lineTo(480+ROAD(HY),HY);ctx.lineTo(480+ROAD(G.h),G.h);ctx.lineTo(480-ROAD(G.h),G.h);ctx.fill();
  G.glow(ctx,'#ff5fa2',14);ctx.strokeStyle='#ff5fa2';ctx.lineWidth=4;[-1,1].forEach(b=>{ctx.beginPath();ctx.moveTo(480+b*ROAD(HY),HY);ctx.lineTo(480+b*ROAD(G.h),G.h);ctx.stroke()});G.noglow(ctx);
  for(let i=0;i<10;i++){const z=((i/10+s.off)%1)*1.3,y0=Y(z),y1=Y(z+.04),d=(y0-HY)/(CY-HY);
    [-1,1].forEach(b=>{ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1+5*d;ctx.beginPath();ctx.moveTo(480+b*ROAD(y0)/3,y0);ctx.lineTo(480+b*ROAD(y1)/3,y1);ctx.stroke();
      if(i%2===0){const x=480+b*(ROAD(y0)+14+30*d),ty=y0-4-56*d;ctx.strokeStyle='#39405e';ctx.lineWidth=1+3*d;ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,ty);ctx.stroke();G.glow(ctx,'#ffd166',12);G.circle(ctx,x,ty,2+5*d,'#ffd166');G.noglow(ctx)}})}
  /* gantry sign: the equation */
  ctx.strokeStyle='#39405e';ctx.lineWidth=8;[282,678].forEach(x=>{ctx.beginPath();ctx.moveTo(x,130);ctx.lineTo(x,HY+4);ctx.stroke()});
  const sg=ctx.createLinearGradient(0,64,0,140);sg.addColorStop(0,'#11705a');sg.addColorStop(1,'#0a3d33');G.rr(ctx,250,64,460,78,12);ctx.fillStyle=sg;ctx.fill();ctx.strokeStyle='#d8fff0';ctx.lineWidth=3;ctx.stroke();
  G.text(ctx,g?g.t:'Get ready...',480,92,{size:38});G.text(ctx,'Drive through the gate where x is correct',480,125,{size:18,color:'#bff5e2',weight:600});
  const gates=()=>{if(!g||g.z<.15)return;const y=Y(g.z),sc=.1+.9*Math.pow(g.z,1.7),h=120*sc,w=ROAD(y)*2/3*.84;ctx.globalAlpha=Math.max(0,Math.min(1,(g.z-.15)*6,(1.25-g.z)*4));
    for(let i=0;i<3;i++){const x=480+(i-1)*ROAD(y)*2/3,col=g.done?(g.opts[i]===g.ans?'#6dff9a':i===g.pick?'#ff5d5d':'#5a6078'):NEON[i];
      G.glow(ctx,col,16);ctx.strokeStyle=col;ctx.lineWidth=2+5*sc;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x-w/2,y-h);ctx.lineTo(x+w/2,y-h);ctx.lineTo(x+w/2,y);ctx.stroke();G.noglow(ctx);
      G.rr(ctx,x-w/2,y-h,w,h*.5,6*sc);ctx.fillStyle='rgba(8,12,36,.88)';ctx.fill();G.text(ctx,String(g.opts[i]),x,y-h*.74,{size:Math.max(18,50*sc),color:col,stroke:'rgba(0,0,0,.6)',strokeW:3})}
    ctx.globalAlpha=1};
  if(!g||g.z<1)gates();
  /* the car, seen from behind, with headlight beams */
  const x=s.x,y=CY+30,hb=ctx.createLinearGradient(0,y-200,0,y-20);hb.addColorStop(0,'rgba(255,240,180,0)');hb.addColorStop(1,'rgba(255,240,180,.26)');ctx.fillStyle=hb;ctx.beginPath();ctx.moveTo(x-26,y-24);ctx.lineTo(x-74,y-200);ctx.lineTo(x+74,y-200);ctx.lineTo(x+26,y-24);ctx.fill();
  ctx.save();ctx.translate(x,y+Math.sin(G.t*30)*.8);ctx.rotate(G.clamp(s.lean,-1,1)*.22);
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,32,48,11,0,0,6.283);ctx.fill();
  ctx.fillStyle='#0d0f1a';G.rr(ctx,-43,6,16,28,5);ctx.fill();G.rr(ctx,27,6,16,28,5);ctx.fill();
  const cg=ctx.createLinearGradient(0,-16,0,30);cg.addColorStop(0,'#ff8a98');cg.addColorStop(1,'#b3123a');G.glow(ctx,'#ff3b6b',18);G.rr(ctx,-37,-14,74,42,12);ctx.fillStyle=cg;ctx.fill();G.noglow(ctx);
  G.rr(ctx,-27,-36,54,30,11);ctx.fillStyle='#ff9aa6';ctx.fill();G.rr(ctx,-21,-31,42,19,7);ctx.fillStyle='#1b2a4a';ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-16,-28,14,4);
  G.glow(ctx,'#ff2e2e',14);ctx.fillStyle='#ff4b4b';G.rr(ctx,-33,0,17,9,3);ctx.fill();G.rr(ctx,16,0,17,9,3);ctx.fill();G.noglow(ctx);ctx.fillStyle='#f2f7ff';G.rr(ctx,-10,13,20,9,2);ctx.fill();ctx.restore();
  if(g&&g.z>=1)gates()}})}

/* Angle Cannon: balloons float round a protractor. Read the angle on the card and pop the balloon that sits at that angle. */
{const OX=250,OY=478,R=150,rad=a=>a*Math.PI/180,BAL=['#ff5d73','#4d96ff','#ffd166','#7be495','#c77dff','#ff9f1c'];
const ask=G=>{const L=G.level,st=L<3?10:5,r=(a,b)=>G.int(Math.ceil(a/st),Math.floor(b/st))*st,t=L<3?0:G.int(L<5?0:1,L<4?2:L<6?4:6);let ans=r(20,160),lines=[ans+'°'];
  if(t===1)lines=['the angle on a','straight line','with '+(180-ans)+'°'];
  else if(t===2){ans=r(20,75);lines=['the angle that','makes 90° with',(90-ans)+'°']}
  else if(t===3){ans=r(20,120);const p=r(20,160-ans);lines=['the third angle','of a triangle:',p+'° and '+(180-ans-p)+'°']}
  else if(t===4)lines=['the angle','vertically','opposite '+ans+'°'];
  else if(t===5){ans=r(20,80);lines=['a base angle of','an isosceles','triangle, top '+(180-2*ans)+'°']}
  else if(t===6){ans=r(40,160);const rest=360-ans,p=r(30,Math.min(150,rest-60)),rem=rest-p,q=r(Math.max(30,rem-150),Math.min(150,rem-30));lines=['the 4th angle of','a quadrilateral:',p+'°, '+q+'°, '+(rem-q)+'°']}
  return{ans,lines}};
const round=G=>{const s=G.s,L=G.level,q=ask(G),sep=Math.max(15,30-L*3),n=Math.min(6,2+L),as=[q.ans];
  /* decoys: reading the wrong protractor scale (180 - answer) first, then others at least sep degrees apart */
  [180-q.ans,...G.shuffle(Array.from({length:33},(_,i)=>10+i*5))].forEach(a=>{if(as.length<n&&a>=10&&a<=170&&as.every(b=>Math.abs(a-b)>=sep))as.push(a)});
  s.q=q;s.tmax=s.tm=Math.max(6,14-L*.8);
  s.bal=as.map((a,i)=>{const c=Math.cos(rad(a)),sn=Math.sin(rad(a)),d=Math.min(G.rnd(270,420),(OY-150)/sn,c>0?(900-OX)/c:(OX-45)/-c);return{a,x:OX+c*d,y:OY-sn*d,r:24,hue:BAL[(i+s.n)%BAL.length],ph:G.rnd(0,6)}})};
SPARK.add({id:'angle-cannon',subject:'math',title:'Angle Cannon',skill:'Estimating and measuring angles in degrees',stars:[100,500,1100],
 how:'The card tells you an angle. Use the protractor to find the balloon that sits at that angle, aim the cannon with your mouse or finger and tap to fire. Popping the wrong balloon costs a life, and so does running out of time.',
 init(G){G.s={n:0,aim:45,cool:0,beam:0,bx:0,by:0,wait:0,bal:[],q:null};round(G)},
 update(G,dt){const s=G.s;s.cool-=dt;s.beam-=dt;
  let a=Math.atan2(OY-G.pointer.y,G.pointer.x-OX)*180/Math.PI;if(a<0)a=G.pointer.x>=OX?0:180;s.aim=a;
  if(s.wait>0){s.wait-=dt;s.bal.forEach(b=>b.y-=170*dt);if(s.wait<=0)round(G);return}
  s.tm-=dt;
  if(s.tm<=0){const t=s.bal.find(b=>b.a===s.q.ans);G.bad(t.x,t.y);G.float('It was '+t.a+'°',t.x,t.y-36);s.wait=.7;return}
  if((G.tap||G.pressed('space'))&&s.cool<=0){s.cool=.35;G.sfx('shoot');const ux=Math.cos(rad(a)),uy=-Math.sin(rad(a));let best=null,bt=760;
    s.bal.forEach(b=>{const t=(b.x-OX)*ux+(b.y-OY)*uy,p=Math.abs((b.x-OX)*uy-(b.y-OY)*ux);if(t>0&&p<b.r+2&&t<bt){bt=t;best=b}});
    s.beam=.22;s.bx=OX+ux*bt;s.by=OY+uy*bt;
    if(!best)G.miss(OX+ux*300,OY+uy*300);
    else{s.bal=s.bal.filter(b=>b!==best);G.burst(best.x,best.y,best.hue,20);
      if(best.a===s.q.ans){G.good(best.x,best.y,10);s.wait=.5;if(++s.n%4===0)G.levelUp()}else{G.bad(best.x,best.y);G.float('That was '+best.a+'°',best.x,best.y-36)}}}},
 draw(G,ctx){const s=G.s,ar=rad(s.aim),ux=Math.cos(ar),uy=-Math.sin(ar);
  G.bg(ctx,'#1d2b6b','#f39a6b');G.drift(ctx,30,'rgba(255,255,255,.45)',5,-1);
  const sun=ctx.createRadialGradient(800,470,10,800,470,220);sun.addColorStop(0,'rgba(255,236,170,.9)');sun.addColorStop(1,'rgba(255,236,170,0)');G.circle(ctx,800,470,220,sun);
  for(let i=0;i<3;i++){const x=(i*340+G.t*(8+i*3))%1100-70,y=96+i*26;ctx.fillStyle='rgba(255,255,255,.16)';[[0,0,26],[28,6,20],[-28,8,18]].forEach(c=>{ctx.beginPath();ctx.arc(x+c[0],y+c[1],c[2],0,6.283);ctx.fill()})}
  [['#3a2f73',440,40],['#2a2158',474,22]].forEach((h,i)=>{ctx.fillStyle=h[0];ctx.beginPath();ctx.moveTo(0,G.h);for(let x=0;x<=G.w;x+=30)ctx.lineTo(x,h[1]-Math.sin(x*.008+1+i*2)*h[2]-Math.sin(x*.021+i)*10);ctx.lineTo(G.w,G.h);ctx.fill()});
  const gg=ctx.createLinearGradient(0,496,0,G.h);gg.addColorStop(0,'#2f7a4f');gg.addColorStop(1,'#143524');ctx.fillStyle=gg;ctx.fillRect(0,496,G.w,44);
  /* protractor: ticks every 5 degrees, numbers every 30 (only 0, 90, 180 from level 5) */
  ctx.beginPath();ctx.arc(OX,OY,R,Math.PI,Math.PI*2);ctx.closePath();ctx.fillStyle='rgba(255,255,255,.13)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=3;ctx.stroke();
  for(let a=0;a<=180;a+=5){const c=Math.cos(rad(a)),sn=Math.sin(rad(a)),l=a%30===0?20:a%10===0?13:7;ctx.lineWidth=a%10===0?2.5:1.5;ctx.beginPath();ctx.moveTo(OX+c*R,OY-sn*R);ctx.lineTo(OX+c*(R-l),OY-sn*(R-l));ctx.stroke();
    if(a%30===0&&(G.level<5||a%90===0))G.text(ctx,a+'°',OX+c*(R+20),OY-sn*(R+20)-(a%180?0:10),{size:18,stroke:'rgba(20,20,60,.7)',strokeW:4})}
  /* balloons */
  s.bal.forEach(b=>{const y=b.y+Math.sin(G.t*2+b.ph)*3;ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(b.x,y+b.r*1.15);ctx.quadraticCurveTo(b.x+8*Math.sin(G.t*2+b.ph),y+b.r+24,b.x,y+b.r+44);ctx.stroke();
    const g=ctx.createRadialGradient(b.x-8,y-10,2,b.x,y,b.r*1.2);g.addColorStop(0,'#ffffff');g.addColorStop(.25,b.hue);g.addColorStop(1,b.hue);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(b.x,y,b.r,b.r*1.15,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=b.hue;ctx.beginPath();ctx.moveTo(b.x,y+b.r*1.1);ctx.lineTo(b.x-5,y+b.r*1.1+8);ctx.lineTo(b.x+5,y+b.r*1.1+8);ctx.fill()});
  /* aim guide and beam */
  ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2;ctx.setLineDash([6,10]);ctx.beginPath();ctx.moveTo(OX+ux*90,OY+uy*90);ctx.lineTo(OX+ux*760,OY+uy*760);ctx.stroke();ctx.setLineDash([]);
  if(s.beam>0){ctx.globalAlpha=Math.min(1,s.beam*5);G.glow(ctx,'#7df9ff',22);ctx.strokeStyle='#e6feff';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(OX+ux*80,OY+uy*80);ctx.lineTo(s.bx,s.by);ctx.stroke();G.noglow(ctx);ctx.globalAlpha=1}
  /* cannon: barrel turns about the centre of the protractor */
  ctx.save();ctx.translate(OX,OY);ctx.rotate(-ar);const kick=Math.max(0,s.cool)*30,bg=ctx.createLinearGradient(0,-17,0,17);bg.addColorStop(0,'#8fa0c4');bg.addColorStop(1,'#1f2a44');G.rr(ctx,-20-kick,-17,100,34,12);ctx.fillStyle=bg;ctx.fill();ctx.fillStyle='#ffd166';G.rr(ctx,70-kick,-20,12,40,4);ctx.fill();ctx.restore();
  ctx.fillStyle='#5a3b1a';ctx.beginPath();ctx.moveTo(OX-44,OY+22);ctx.lineTo(OX+44,OY+22);ctx.lineTo(OX+26,OY-4);ctx.lineTo(OX-26,OY-4);ctx.fill();
  G.circle(ctx,OX,OY,24,'#3a2a1a','#c9a56a',4);ctx.strokeStyle='#c9a56a';ctx.lineWidth=3;for(let i=0;i<4;i++){const a=i*Math.PI/4-ar;ctx.beginPath();ctx.moveTo(OX-Math.cos(a)*22,OY-Math.sin(a)*22);ctx.lineTo(OX+Math.cos(a)*22,OY+Math.sin(a)*22);ctx.stroke()}G.circle(ctx,OX,OY,6,'#ffd166');
  if(G.level<3){G.rr(ctx,OX-62,OY+26,124,32,16);ctx.fillStyle='rgba(12,18,44,.85)';ctx.fill();G.text(ctx,'Aim '+Math.round(s.aim)+'°',OX,OY+43,{size:20,color:'#7df9ff'})}
  /* the card: what to pop, and the time left */
  if(s.q){const big=s.q.lines.length<2,k=Math.max(0,s.tm/s.tmax);G.glow(ctx,'rgba(0,0,0,.4)',16);G.rr(ctx,690,140,254,196,18);ctx.fillStyle='rgba(12,18,44,.86)';ctx.fill();G.noglow(ctx);ctx.strokeStyle='#ffd166';ctx.lineWidth=3;ctx.stroke();
    G.text(ctx,'Pop the balloon at',817,170,{size:20});s.q.lines.forEach((l,i)=>G.text(ctx,l,817,big?238:210+i*30,{size:big?60:22,color:'#ffe66d'}));
    G.rr(ctx,710,306,214,12,6);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fill();G.rr(ctx,710,306,Math.max(12,214*k),12,6);ctx.fillStyle=k>.5?'#7be495':k>.25?'#ffd166':'#ff5d5d';ctx.fill()}}})}

/* Coordinate Dig: an island with a four-quadrant grid. Dig at the X that matches the coordinates (or the clue) before the fuse burns out. */
{const CX=335,CY=300,U=37,gx=x=>CX+x*U,gy=y=>CY-y*U,P=(x,y)=>'('+x+', '+y+')';
const deal=G=>{const s=G.s,L=G.level,r=()=>G.int(-5,5),nz=()=>G.pick([-5,-4,-3,-2,-1,1,2,3,4,5]),t=L<3?0:G.int(0,L<4?2:L<6?3:L<8?5:6),n=s.n?Math.min(12,L<5?L+2:L*2-2):2;/* the very first dig offers just two spots */
  let x=nz(),y=nz(),px=nz(),py=nz(),lines=[P(x,y)],src=null;
  if(t===1){x=px;y=-py;lines=['Reflect '+P(px,py),'in the x-axis']}
  else if(t===2){x=-px;y=py;lines=['Reflect '+P(px,py),'in the y-axis']}
  else if(t===3){do{px=r();py=r();x=r();y=r()}while(x===px||y===py||Math.abs(x-px)>4||Math.abs(y-py)>4);lines=['Translate '+P(px,py),'by '+Math.abs(x-px)+(x<px?' left':' right')+' and '+Math.abs(y-py)+(y<py?' down':' up')]}
  else if(t===4){x=-px;y=-py;lines=['Rotate '+P(px,py),'180° about (0, 0)']}
  else if(t===5){x=G.int(-4,4);y=G.int(-4,4);const ox=G.int(1,5-Math.abs(x)),oy=G.int(1,5-Math.abs(y))*G.pick([-1,1]);px=x-ox;py=y-oy;lines=['Midpoint of',P(px,py)+' and '+P(x+ox,y+oy)]}
  else if(t===6){while(px===py)py=nz();x=py;y=px;lines=['Reflect '+P(px,py),'in the line y = x']}
  if(t)src=[px,py];
  /* dig sites: the answer plus classic slips (swapped x and y, wrong sign, the starting point, one step off) */
  const pts=[[x,y]],add=p=>{if(pts.length<n&&Math.abs(p[0])<=5&&Math.abs(p[1])<=5&&!pts.some(q=>q[0]===p[0]&&q[1]===p[1]))pts.push(p)};
  [[y,x],...G.shuffle([[-x,y],[x,-y],[-x,-y],src||[x+1,y+1],[x+1,y],[x-1,y],[x,y+1],[x,y-1]])].forEach(add);for(let i=0;i<80&&pts.length<n;i++)add([r(),r()]);
  s.q=lines;s.sites=pts.map((p,i)=>({x:p[0]+0,y:p[1]+0,ok:!i,ph:G.rnd(0,6)}));s.holes=[];s.tmax=s.tm=Math.max(7,13-L*.6)+(s.n?0:8)};
SPARK.add({id:'coordinate-dig',subject:'math',title:'Coordinate Dig',skill:'Plotting coordinates in all four quadrants',stars:[100,500,1100],
 how:'The map card gives the treasure location as coordinates (x, y). Go along the x-axis first, then up or down. Tap the X at that point to dig before the fuse burns out. Digging in the wrong place costs a life. Later clues ask you to reflect, translate or rotate a point first.',
 init(G){G.s={n:0,wait:0,fx:null,sites:[],holes:[],q:[]};deal(G)},
 update(G,dt){const s=G.s;if(s.fx&&(s.fx.t+=dt)>1)s.fx=null;
  if(s.wait>0){s.wait-=dt;if(s.wait<=0)deal(G);return}
  s.tm-=dt;
  if(s.tm<=0){const t=s.sites.find(p=>p.ok);G.bad(gx(t.x),gy(t.y));G.float('It was here',gx(t.x),gy(t.y)-34);s.wait=.8;return}
  const p=G.tap&&s.sites.filter(p=>G.hitc(gx(p.x),gy(p.y),U*.62)).sort((a,b)=>G.dist(G.tap.x,G.tap.y,gx(a.x),gy(a.y))-G.dist(G.tap.x,G.tap.y,gx(b.x),gy(b.y)))[0];
  if(p){const x=gx(p.x),y=gy(p.y);s.sites=s.sites.filter(q=>q!==p);s.holes.push(p);
    if(p.ok){G.good(x,y-20,10);G.burst(x,y,'#ffd166',26);s.fx={x,y,t:0};s.wait=.8;if(++s.n%4===0)G.levelUp()}else{G.bad(x,y);G.float('That is '+P(p.x,p.y),x,y-34)}}},
 draw(G,ctx){const s=G.s;
  /* sea with rolling wave lines, and a little boat */
  G.bg(ctx,'#27c4d6','#0a5c8f');ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=3;for(let j=0;j<8;j++){ctx.beginPath();for(let x=-20;x<=G.w+20;x+=20)ctx.lineTo(x,80+j*62+Math.sin(x*.03+G.t*1.5+j*2)*6);ctx.stroke()}
  ctx.save();ctx.translate(770+Math.sin(G.t*.3)*40,430+Math.sin(G.t*2)*4);ctx.rotate(Math.sin(G.t*1.6)*.05);ctx.fillStyle='#7a4a22';ctx.beginPath();ctx.moveTo(-48,0);ctx.lineTo(48,0);ctx.lineTo(32,22);ctx.lineTo(-32,22);ctx.fill();
  ctx.strokeStyle='#4a2f12';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-68);ctx.stroke();ctx.fillStyle='#fff5e6';ctx.beginPath();ctx.moveTo(5,-64);ctx.lineTo(5,-8);ctx.lineTo(46,-8);ctx.fill();ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(0,-68);ctx.lineTo(-18,-61);ctx.lineTo(0,-54);ctx.fill();ctx.restore();
  /* island */
  G.rr(ctx,CX-236,CY-232+Math.sin(G.t*1.5)*2,472,468,100);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fill();
  const sg=ctx.createRadialGradient(CX,CY,40,CX,CY,300);sg.addColorStop(0,'#fff0b8');sg.addColorStop(1,'#e2b95c');G.rr(ctx,CX-225,CY-222,450,444,90);ctx.fillStyle=sg;ctx.fill();
  ctx.fillStyle='rgba(150,105,40,.25)';for(let i=0;i<40;i++)ctx.fillRect(CX-200+(i*97)%400,CY-195+(i*61)%390,3,3);
  /* palm tree */
  ctx.strokeStyle='#7a4a22';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(138,474);ctx.quadraticCurveTo(152,430,120,396);ctx.stroke();
  ctx.strokeStyle='#2fa35a';ctx.lineWidth=9;for(let k=0;k<5;k++){const a=-2.9+k*.72+Math.sin(G.t*1.4+k)*.07;ctx.beginPath();ctx.moveTo(120,396);ctx.quadraticCurveTo(120+Math.cos(a)*34,396+Math.sin(a)*34-16,120+Math.cos(a)*54,396+Math.sin(a)*54+6);ctx.stroke()}
  /* grid, axes and labels */
  ctx.strokeStyle='rgba(110,70,25,.38)';ctx.lineWidth=1.5;for(let i=-5;i<=5;i++){ctx.beginPath();ctx.moveTo(gx(i),gy(-5));ctx.lineTo(gx(i),gy(5));ctx.moveTo(gx(-5),gy(i));ctx.lineTo(gx(5),gy(i));ctx.stroke()}
  ctx.strokeStyle='#4a2f12';ctx.fillStyle='#4a2f12';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(gx(-5)-10,CY);ctx.lineTo(gx(5)+14,CY);ctx.moveTo(CX,gy(-5)+10);ctx.lineTo(CX,gy(5)-14);ctx.stroke();
  ctx.beginPath();ctx.moveTo(gx(5)+24,CY);ctx.lineTo(gx(5)+12,CY-7);ctx.lineTo(gx(5)+12,CY+7);ctx.fill();ctx.beginPath();ctx.moveTo(CX,gy(5)-24);ctx.lineTo(CX-7,gy(5)-12);ctx.lineTo(CX+7,gy(5)-12);ctx.fill();
  for(let i=-5;i<=5;i++)if(i){G.text(ctx,String(i),gx(i),CY+15,{size:18,color:'#4a2f12'});G.text(ctx,String(i),CX-17,gy(i),{size:18,color:'#4a2f12'})}
  G.text(ctx,'x',gx(5)+36,CY,{size:22,color:'#fff',stroke:'#4a2f12',strokeW:4});G.text(ctx,'y',CX+18,gy(5)-20,{size:22,color:'#fff',stroke:'#4a2f12',strokeW:4});
  /* dug holes, then the X marks */
  s.holes.forEach(p=>{ctx.fillStyle='#6b4420';ctx.beginPath();ctx.ellipse(gx(p.x),gy(p.y),13,8,0,0,6.283);ctx.fill();ctx.fillStyle='#2b1b0e';ctx.beginPath();ctx.ellipse(gx(p.x),gy(p.y)+1,9,5,0,0,6.283);ctx.fill()});
  s.sites.forEach(p=>{const x=gx(p.x),y=gy(p.y),near=!s.wait&&G.dist(G.pointer.x,G.pointer.y,x,y)<U*.5,k=(near?11:8)*(1+Math.sin(G.t*4+p.ph)*.1);
    G.circle(ctx,x,y,near?17:14,near?'rgba(255,255,255,.75)':'rgba(255,246,214,.7)');if(near)G.glow(ctx,'#fff',14);ctx.strokeStyle='#d62839';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-k,y-k);ctx.lineTo(x+k,y+k);ctx.moveTo(x+k,y-k);ctx.lineTo(x-k,y+k);ctx.stroke();G.noglow(ctx)});
  /* treasure chest popping out */
  if(s.fx){const f=s.fx,e=1-Math.pow(1-Math.min(1,f.t*2.5),3),x=f.x,y=f.y-e*34;ctx.globalAlpha=Math.min(1,(1-f.t)*4);G.glow(ctx,'#ffe66d',26);
    ctx.strokeStyle='rgba(255,230,109,.8)';ctx.lineWidth=3;for(let i=0;i<8;i++){const a=i*.785+G.t*2;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*30,y+Math.sin(a)*30);ctx.lineTo(x+Math.cos(a)*44,y+Math.sin(a)*44);ctx.stroke()}
    G.rr(ctx,x-22,y-6,44,24,4);ctx.fillStyle='#8a5a2b';ctx.fill();G.noglow(ctx);ctx.fillStyle='#a8703a';ctx.beginPath();ctx.moveTo(x-22,y-6);ctx.quadraticCurveTo(x,y-34,x+22,y-6);ctx.fill();
    ctx.fillStyle='#ffd166';ctx.fillRect(x-22,y-8,44,5);ctx.fillRect(x-4,y-10,8,12);ctx.globalAlpha=1}
  /* the map card with the clue and a burning fuse */
  const k=Math.max(0,s.tm/s.tmax),cg=ctx.createLinearGradient(0,84,0,300);cg.addColorStop(0,'#fff6dc');cg.addColorStop(1,'#efd49a');G.glow(ctx,'rgba(0,0,0,.35)',16);G.rr(ctx,596,84,348,216,16);ctx.fillStyle=cg;ctx.fill();G.noglow(ctx);ctx.strokeStyle='#a9773a';ctx.lineWidth=4;ctx.stroke();
  G.text(ctx,'Dig for the treasure at',770,116,{size:20,color:'#6b4420'});s.q.forEach((l,i)=>G.text(ctx,l,770,s.q.length<2?184:166+i*38,{size:s.q.length<2?58:l.length>18?22:26,color:'#2b1b0e'}));
  ctx.lineCap='round';ctx.strokeStyle='rgba(107,68,32,.25)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(650,266);ctx.lineTo(916,266);ctx.stroke();ctx.strokeStyle='#8a5a2b';ctx.beginPath();ctx.moveTo(650,266);ctx.lineTo(650+266*k,266);ctx.stroke();
  G.circle(ctx,634,266,15,'#2b1b2e');G.circle(ctx,629,261,4,'rgba(255,255,255,.5)');G.glow(ctx,'#ff9f1c',18);G.circle(ctx,650+266*k,266,5+Math.sin(G.t*30)*2,'#ffd166');G.noglow(ctx)}})}
