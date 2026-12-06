/* Spark: chemistry games. Each game is one SPARK.add({...}) block; see spark.js for the engine. */
{
const TAU=6.283,FONT='Sora,Figtree,system-ui,sans-serif';
/* shared drawing: a shaded ball, the rule sign under the HUD, and a conical flask of liquid */
const ball=(ctx,x,y,r,c1,c2)=>{const g=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()};
const sign=(G,ctx,str,w=520,x=G.w/2)=>{G.rr(ctx,x-w/2,G.top+6,w,44,22);ctx.fillStyle='rgba(8,16,28,.6)';ctx.fill();G.text(ctx,str,x,G.top+29,{size:22,color:'#ffe66d'})};
const flask=(G,ctx,x,y,col,lit,seed=0)=>{
  const path=()=>{ctx.beginPath();ctx.moveTo(x-11,y-46);ctx.lineTo(x-11,y-18);ctx.lineTo(x-36,y+30);ctx.quadraticCurveTo(x-41,y+42,x-28,y+42);ctx.lineTo(x+28,y+42);ctx.quadraticCurveTo(x+41,y+42,x+36,y+30);ctx.lineTo(x+11,y-18);ctx.lineTo(x+11,y-46);ctx.closePath()};
  ctx.save();if(lit)G.glow(ctx,'#ffe66d',28);path();ctx.fillStyle='rgba(255,255,255,.14)';ctx.fill();G.noglow(ctx);ctx.clip();
  ctx.fillStyle=col;ctx.fillRect(x-44,y-6+Math.sin(G.t*3+seed)*2,88,52);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x+8,y-10,40,56);
  for(let i=0;i<4;i++)G.circle(ctx,x-20+i*13,y+40-((G.t*24+i*17+seed*9)%42),2.5,'rgba(255,255,255,.65)');
  ctx.restore();path();ctx.strokeStyle=lit?'#fff':'rgba(255,255,255,.75)';ctx.lineWidth=3;ctx.stroke();
  G.rr(ctx,x-15,y-52,30,8,4);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-17,y-8);ctx.lineTo(x-28,y+26);ctx.stroke()};

/* Atom Builder: steer a nucleus through a stream of protons, neutrons and electrons and collect exactly what the target atom needs. */
const EL=[['H','Hydrogen',1],['He','Helium',4],['Li','Lithium',7],['Be','Beryllium',9],['B','Boron',11],['C','Carbon',12],['N','Nitrogen',14],['O','Oxygen',16],['F','Fluorine',19],['Ne','Neon',20],['Na','Sodium',23],['Mg','Magnesium',24],['Al','Aluminium',27],['Si','Silicon',28],['P','Phosphorus',31],['S','Sulfur',32],['Cl','Chlorine',35],['Ar','Argon',40],['K','Potassium',39],['Ca','Calcium',40]];
const ION={3:[1,'Lithium'],11:[1,'Sodium'],19:[1,'Potassium'],12:[2,'Magnesium'],20:[2,'Calcium'],13:[3,'Aluminium'],9:[-1,'Fluoride'],17:[-1,'Chloride'],8:[-2,'Oxide'],16:[-2,'Sulfide']};
const PK={p:['#ffb3a6','#c81d3a','+','Protons'],n:['#eef1f6','#6f7a8c','','Neutrons'],e:['#b5ddff','#1f5fd0','−','Electrons']};
const atomNext=G=>{const s=G.s,L=G.level,max=Math.min(20,3+L*2);let z;do z=G.int(L<2?2:1,max);while(s.tg&&z===s.tg.z);
  const [sym,name,A]=EL[z-1],ion=L>=5&&ION[z]&&Math.random()<.5?ION[z]:null,q=ion?ion[0]:0;
  /* mode 0 shows the numbers to collect, 1 only the periodic-table tile, 2 only the name and mass number */
  s.tg={z,sym,name:ion?ion[1]+' ion':name,A,p:z,n:A-z,e:z-q,q,mode:L<3?0:ion||L<5||Math.random()<.4?1:2};s.have={p:0,n:0,e:0};s.nuc=[];s.parts=[];s.win=0};
SPARK.add({id:'atom-builder',subject:'chem',title:'Atom Builder',skill:'Protons, neutrons and electrons; atomic number and mass number',stars:[120,500,1200],
 how:'Move the nucleus with your mouse or finger, or tap a particle to grab it. Collect exactly the protons (red +), neutrons (grey) and electrons (blue -) the target needs. Protons = atomic number, neutrons = mass number minus atomic number. One too many of anything costs a life.',
 init(G){G.s={x:600,y:300,spawn:.2,built:0};atomNext(G)},
 update(G,dt){const s=G.s,tg=s.tg,k=Math.min(1,dt*10);
  s.x=G.lerp(s.x,G.clamp(G.pointer.x,300,G.w-90),k);s.y=G.lerp(s.y,G.clamp(G.pointer.y,G.top+60,G.h-50),k);
  if(s.win>0){s.win-=dt;if(s.win<=0)atomNext(G);return}
  s.spawn-=dt;
  if(s.spawn<=0){s.spawn=Math.max(.32,.8-G.level*.05);const need=['p','n','e'].filter(t=>s.have[t]<tg[t]),t=need.length&&Math.random()<.72?G.pick(need):G.pick(['p','n','e']);
    s.parts.push({k:t,x:G.w+20,y0:G.rnd(G.top+40,G.h-30),y:0,vx:Math.min(190,G.rnd(60,90)+G.level*10),ph:G.rnd(0,6),amp:G.rnd(8,34)})}
  const R=12+5.2*Math.sqrt(s.nuc.length);
  s.parts.forEach(p=>{p.x-=p.vx*dt;p.y=p.y0+Math.sin(G.t*1.6+p.ph)*p.amp;
    if(G.dist(p.x,p.y,s.x,s.y)<R+12||G.hitc(p.x,p.y,30)){p.dead=true;
      if(s.have[p.k]<tg[p.k]){s.have[p.k]++;if(p.k!=='e')s.nuc.push(p.k);G.score+=5;G.float('+5',p.x,p.y,PK[p.k][0]);G.burst(p.x,p.y,PK[p.k][0],6,120);G.sfx('pop')}
      else{G.bad(p.x,p.y);G.float('Too many '+PK[p.k][3].toLowerCase(),p.x,p.y-28,'#fff')}}});
  s.parts=s.parts.filter(p=>!p.dead&&p.x>236);
  if(['p','n','e'].every(t=>s.have[t]===tg[t])){G.good(s.x,s.y-40,20);['#ff8a8a','#e3e7ee','#7bbcff'].forEach(c=>G.burst(s.x,s.y,c,22,380));G.shake(7);s.win=1.4;s.parts=[];if(++s.built%2===0)G.levelUp()}},
 draw(G,ctx){const s=G.s,tg=s.tg,h=s.have,R=12+5.2*Math.sqrt(s.nuc.length),pulse=s.win>0?1+Math.sin(G.t*20)*.05:1;
  G.bg(ctx,'#071a2f','#123b4a');G.drift(ctx,40,'rgba(140,220,255,.35)',14,-1);
  ctx.strokeStyle='rgba(120,200,255,.07)';ctx.lineWidth=2;for(let i=1;i<6;i++){ctx.beginPath();ctx.arc(600,300,i*88+Math.sin(G.t+i)*6,0,TAU);ctx.stroke()}
  /* electron shells fill 2, 8, 8, 2 */
  let left=h.e,full=true;[2,8,8,2].forEach((cap,i)=>{const n=Math.min(cap,left),rr=(R+22+i*17)*pulse;left-=n;
    if(n||full){ctx.strokeStyle=n?'rgba(140,200,255,.55)':'rgba(140,200,255,.2)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,rr,0,TAU);ctx.stroke()}
    for(let j=0;j<n;j++){const a=G.t*(1.2-i*.2)*(i%2?-1:1)+j*TAU/n;G.glow(ctx,'#7bbcff',10);ball(ctx,s.x+Math.cos(a)*rr,s.y+Math.sin(a)*rr,6,PK.e[0],PK.e[1])}G.noglow(ctx);full=n===cap});
  /* the nucleus: nucleons packed in a spiral, in the order they were caught */
  const hg=ctx.createRadialGradient(s.x,s.y,2,s.x,s.y,R+26);hg.addColorStop(0,'rgba(255,220,150,.5)');hg.addColorStop(1,'rgba(255,220,150,0)');G.circle(ctx,s.x,s.y,R+26,hg);
  if(!s.nuc.length){ctx.setLineDash([6,6]);G.circle(ctx,s.x,s.y,14,null,'rgba(255,255,255,.8)',3);ctx.setLineDash([])}
  s.nuc.forEach((k,i)=>{const r=5.2*Math.sqrt(i+.3)*pulse,a=i*2.4+G.t*.3;ball(ctx,s.x+Math.cos(a)*r+Math.sin(G.t*9+i)*.8,s.y+Math.sin(a)*r+Math.cos(G.t*8+i*2)*.8,6.5,PK[k][0],PK[k][1])});
  /* the particle stream */
  s.parts.forEach(p=>{const c=PK[p.k];G.glow(ctx,c[1],14);ball(ctx,p.x,p.y,13,c[0],c[1]);G.noglow(ctx);if(c[2])G.text(ctx,c[2],p.x,p.y+1,{size:20})});
  if(s.win>0)G.text(ctx,tg.name+' complete!',600,G.clamp(s.y-R-100,G.top+90,G.h-40),{size:34,color:'#ffe66d',stroke:'rgba(0,0,0,.6)'});
  else sign(G,ctx,'Collect exactly what it needs',400,600);
  /* target card */
  G.rr(ctx,10,64,222,466,18);ctx.fillStyle='rgba(6,14,26,.82)';ctx.fill();ctx.strokeStyle='rgba(140,220,255,.4)';ctx.lineWidth=2;ctx.stroke();
  G.text(ctx,tg.q?'BUILD THIS ION':'BUILD THIS ATOM',121,86,{size:18,color:'#ffe66d'});
  const tgr=ctx.createLinearGradient(66,102,176,212);tgr.addColorStop(0,'#2f9e8f');tgr.addColorStop(1,'#1f5fd0');G.rr(ctx,66,102,110,110,14);ctx.fillStyle=tgr;ctx.fill();
  G.text(ctx,tg.mode<2?tg.sym:'?',121,160,{size:52});G.text(ctx,String(tg.A),74,118,{size:20,align:'left'});G.text(ctx,tg.mode<2?String(tg.z):'?',74,198,{size:20,align:'left',color:'#ffd6a5'});
  const ch=(Math.abs(tg.q)>1?Math.abs(tg.q):'')+(tg.q>0?'+':'−');if(tg.q)G.text(ctx,ch,168,118,{size:20,align:'right',color:'#ffe66d'});
  G.text(ctx,tg.name,121,236,{size:22});
  const info=tg.mode===0?['Atomic number '+tg.z,'Mass number '+tg.A]:tg.q?['Charge '+ch,'Count its electrons!']:tg.mode===1?['Top: mass number','Bottom: atomic no.']:['Mass number '+tg.A,'Atomic number: ?'];
  info.forEach((t,i)=>G.text(ctx,t,121,263+i*23,{size:18,color:'#bcd7e6',weight:700}));
  ['p','n','e'].forEach((k,i)=>{const y=326+i*48,c=PK[k],ok=tg.mode===0&&h[k]===tg[k];ball(ctx,36,y,12,c[0],c[1]);G.text(ctx,c[3],56,y,{size:18,align:'left',weight:700});
    G.text(ctx,tg.mode===0?h[k]+' / '+tg[k]:String(h[k]),222,y,{size:22,align:'right',color:ok?'#7dffb0':'#fff'})});
  G.text(ctx,'Neutrons = mass no.',121,478,{size:18,color:'#ffd6a5',weight:700});G.text(ctx,'− atomic no.',121,502,{size:18,color:'#ffd6a5',weight:700})}});

/* State Shifter: a capsule of a substance rides a pipe; heat or cool it so it is in the state each gate demands. */
const SUBS=[['Water',0,100,'#4fb3ff'],['Ethanol',-114,78,'#9fe8ff'],['Mercury',-39,357,'#cfd6dd'],['Iron',1538,2862,'#d98b5f'],['Oxygen',-219,-183,'#9ad1ff'],['Bromine',-7,59,'#e0703c'],['Lead',327,1749,'#a3aec2'],['Nitrogen',-210,-196,'#b8c6ff'],['Sulfur',115,445,'#f2d43d'],['Chlorine',-101,-34,'#b7e36a'],['Copper',1085,2562,'#e39a55']];
const SN=['SOLID','LIQUID','GAS'],SC=['#9fd8ff','#5aa2ff','#ffb347'],BX=420,PY=312,GAP=520;
const subSet=(G,i)=>{const s=G.s,[,mp,bp]=SUBS[i],sp=bp-mp;s.sub=i;s.lo=Math.max(-273,mp-sp*.6);s.hi=bp+sp*.6;s.T=G.clamp(20,s.lo+sp*.2,s.hi-sp*.2);s.st=s.T<mp?0:s.T<bp?1:2};
SPARK.add({id:'state-shifter',subject:'chem',title:'State Shifter',skill:'States of matter, melting and boiling points, the particle model',stars:[100,600,1500],
 how:'Hold on the top half of the screen (or the up arrow) to heat, the bottom half (or the down arrow) to cool. Watch the thermometer: below the melting point is solid, between the marks is liquid, above the boiling point is gas. Be in the state shown on each gate when you reach it.',
 init(G){G.s={parts:[...Array(16)].map(()=>({x:0,y:0,gx:G.rnd(-55,55),gy:G.rnd(-34,34),vx:G.pick([-1,1])*G.rnd(90,190),vy:G.pick([-1,1])*G.rnd(90,190),ph:G.rnd(0,6)})),gates:[],n:0,ok:0,heat:0,scroll:0};
  subSet(G,0);G.s.gates=[{x:860,need:G.s.st},{x:860+GAP,need:2}]},
 update(G,dt){const s=G.s,[name,mp,bp]=SUBS[s.sub],P=G.pointer,mid=(G.top+G.h)/2,rg=s.hi-s.lo;
  s.heat=(G.keys.up||(P.down&&P.y<mid)?1:0)-(G.keys.down||(P.down&&P.y>=mid)?1:0);
  /* the lab is at 20 C, so the capsule slowly drifts back towards room temperature */
  const room=G.clamp(20,s.lo,s.hi);s.T=G.clamp(s.T+s.heat*rg*.42*dt+G.clamp(room-s.T,-rg*.035*dt,rg*.035*dt),s.lo,s.hi);
  const st=s.T<mp?0:s.T<bp?1:2;if(st!==s.st){G.float(st>s.st?(st===1?'Melting!':'Boiling!'):(st===1?'Condensing!':'Freezing!'),BX,PY-96,SC[st]);G.sfx('pop');s.st=st}
  const v=Math.min(240,115+G.level*14);s.scroll+=v*dt;
  s.gates.forEach(g=>{g.x-=v*dt;if(!g.res&&g.x<=BX+80){s.n++;
    if(st===g.need){g.res=1;G.good(g.x,PY-80,10);if(++s.ok%5===0)G.levelUp()}else{g.res=-1;G.bad(g.x,PY-80);G.float(name+' was a '+SN[st].toLowerCase(),g.x,PY-150,'#fff')}
    if(s.n%3===0){let i;do i=G.int(0,Math.min(SUBS.length-1,1+G.level));while(i===s.sub);subSet(G,i);G.banner(SUBS[i][0])}}});
  s.gates=s.gates.filter(g=>g.x>-90);while(s.gates.length<3){const l=s.gates[s.gates.length-1];s.gates.push({x:l.x+GAP,need:G.pick([0,1,2].filter(k=>k!==l.need))})}
  /* particle model: lattice that vibrates, close rows that slide, or free fast particles */
  const k=Math.min(1,dt*9);s.parts.forEach((p,i)=>{p.gx+=p.vx*dt;p.gy+=p.vy*dt;if(Math.abs(p.gx)>58){p.vx*=-1;p.gx=G.clamp(p.gx,-58,58)}if(Math.abs(p.gy)>36){p.vy*=-1;p.gy=G.clamp(p.gy,-36,36)}
    let tx=p.gx,ty=p.gy;
    if(s.st===0){const j=1+2.5*(s.T-s.lo)/(mp-s.lo||1);tx=(i%4-1.5)*17+Math.sin(G.t*34+p.ph)*j;ty=((i>>2)-1.5)*17+Math.cos(G.t*31+p.ph*2)*j}
    else if(s.st===1){const r=i<6?0:i<11?1:2,j=i-(r?r*5+1:0),n=r?5:6;tx=(j-(n-1)/2)*19+Math.sin(G.t*2.2+r*2.1)*9+Math.sin(G.t*5+p.ph)*2;ty=32-r*16+Math.sin(G.t*4+p.ph)*2}
    p.x=G.lerp(p.x,tx,k);p.y=G.lerp(p.y,ty,k)})},
 draw(G,ctx){const s=G.s,[name,mp,bp,col]=SUBS[s.sub],mid=(G.top+G.h)/2,f=(s.T-s.lo)/(s.hi-s.lo),hue=215-f*200,next=s.gates.find(g=>!g.res);
  G.bg(ctx,'#1a1033','#0c2a3a');ctx.strokeStyle='rgba(255,255,255,.04)';ctx.lineWidth=2;for(let x=40;x<G.w;x+=80){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,G.h);ctx.stroke()}
  G.drift(ctx,30,'rgba(255,255,255,.18)',10,-1);
  /* heat and cool zones */
  if(s.heat>0){const g=ctx.createLinearGradient(0,G.top,0,mid);g.addColorStop(0,'rgba(255,120,40,.28)');g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.fillRect(0,G.top,G.w,mid-G.top)}
  if(s.heat<0){const g=ctx.createLinearGradient(0,mid,0,G.h);g.addColorStop(0,'rgba(80,180,255,0)');g.addColorStop(1,'rgba(80,180,255,.3)');ctx.fillStyle=g;ctx.fillRect(0,mid,G.w,G.h-mid)}
  [[-1,'HOLD UP HERE TO HEAT',140,'255,170,90',s.heat>0],[1,'HOLD DOWN HERE TO COOL',500,'130,210,255',s.heat<0]].forEach(([d,t,y,c,on])=>{const a=on?1:.6+Math.sin(G.t*3)*.15;
    G.text(ctx,t,720,y,{size:20,color:`rgba(${c},${a})`});ctx.fillStyle=`rgba(${c},${a})`;ctx.beginPath();ctx.moveTo(560,y+d*11);ctx.lineTo(574,y-d*9);ctx.lineTo(546,y-d*9);ctx.fill()});
  /* the pipe */
  const pg=ctx.createLinearGradient(0,PY-62,0,PY+62);pg.addColorStop(0,'rgba(190,215,240,.42)');pg.addColorStop(.25,'rgba(120,150,190,.16)');pg.addColorStop(.8,'rgba(60,80,120,.25)');pg.addColorStop(1,'rgba(20,30,60,.6)');ctx.fillStyle=pg;ctx.fillRect(0,PY-62,G.w,124);
  ctx.fillStyle='rgba(255,255,255,.1)';for(let x=-(s.scroll%90);x<G.w;x+=90){ctx.beginPath();ctx.moveTo(x+26,PY-22);ctx.lineTo(x,PY);ctx.lineTo(x+26,PY+22);ctx.lineTo(x+16,PY);ctx.fill()}
  ctx.fillStyle='rgba(220,235,255,.6)';ctx.fillRect(0,PY-64,G.w,4);ctx.fillRect(0,PY+60,G.w,4);
  /* burner below, cooler above */
  G.rr(ctx,BX-72,PY+104,144,14,7);ctx.fillStyle='#5d6d85';ctx.fill();G.rr(ctx,BX-72,PY-104,144,14,7);ctx.fillStyle='#4b7fb0';ctx.fill();
  if(s.heat>0)for(let i=0;i<5;i++){const x=BX-52+i*26,h=30+Math.sin(G.t*30+i*2)*8;ctx.fillStyle='#ff9f1c';ctx.beginPath();ctx.moveTo(x-11,PY+104);ctx.quadraticCurveTo(x,PY+104-h*2,x+11,PY+104);ctx.fill();ctx.fillStyle='#ffe66d';ctx.beginPath();ctx.moveTo(x-5,PY+104);ctx.quadraticCurveTo(x,PY+104-h,x+5,PY+104);ctx.fill()}
  if(s.heat<0){ctx.strokeStyle='#cfefff';ctx.lineWidth=2;for(let i=0;i<6;i++){const x=BX-60+i*24,y=PY-88+((G.t*50+i*11)%30);for(let a=0;a<3;a++){ctx.beginPath();ctx.moveTo(x-Math.cos(a*1.047)*6,y-Math.sin(a*1.047)*6);ctx.lineTo(x+Math.cos(a*1.047)*6,y+Math.sin(a*1.047)*6);ctx.stroke()}}}
  /* gates */
  s.gates.forEach(g=>{const c=g.res===1?'#7dffb0':g.res===-1?'#ff5d5d':SC[g.need];
    if(g.res!==1){ctx.globalAlpha=.3+Math.sin(G.t*6)*.08;ctx.fillStyle=c;ctx.fillRect(g.x-5,PY-60,10,120);ctx.globalAlpha=1}
    const mg=ctx.createLinearGradient(g.x-12,0,g.x+12,0);mg.addColorStop(0,'#4a556e');mg.addColorStop(.5,'#c6d3e6');mg.addColorStop(1,'#4a556e');ctx.fillStyle=mg;G.rr(ctx,g.x-12,PY-82,24,24,6);ctx.fill();G.rr(ctx,g.x-12,PY+58,24,24,6);ctx.fill();
    G.glow(ctx,c,16);G.rr(ctx,g.x-72,PY-132,144,46,14);ctx.fillStyle=c;ctx.fill();G.noglow(ctx);G.text(ctx,SN[g.need],g.x,PY-108,{size:26,color:'#0b1626'})});
  /* the capsule, tinted by temperature */
  G.glow(ctx,`hsl(${hue},90%,60%)`,24);G.rr(ctx,BX-78,PY-52,156,104,30);const cg=ctx.createLinearGradient(0,PY-52,0,PY+52);cg.addColorStop(0,`hsla(${hue},70%,32%,.92)`);cg.addColorStop(1,`hsla(${hue},80%,15%,.96)`);ctx.fillStyle=cg;ctx.fill();G.noglow(ctx);ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=3;ctx.stroke();
  s.parts.forEach(p=>ball(ctx,BX+p.x,PY+p.y,7.5,'#fff',col));
  G.rr(ctx,BX-58,PY-45,116,8,4);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fill();
  G.text(ctx,name+': '+SN[s.st].toLowerCase(),BX,PY+78,{size:20,color:SC[s.st],stroke:'rgba(0,0,0,.7)'});
  /* thermometer with the melting and boiling marks */
  const yT=T=>470-(T-s.lo)/(s.hi-s.lo)*320,ym=yT(mp),yb=yT(bp),y=yT(s.T);
  G.rr(ctx,10,108,204,424,18);ctx.fillStyle='rgba(6,14,26,.85)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2;ctx.stroke();
  G.text(ctx,Math.round(s.T)+' °C',112,130,{size:24,color:`hsl(${hue},95%,72%)`});
  [[ym,470,0],[yb,ym,1],[150,yb,2]].forEach(([a,b,i])=>{ctx.fillStyle=SC[i];ctx.globalAlpha=s.st===i?1:.35;ctx.fillRect(70,a+2,8,b-a-4);G.text(ctx,SN[i],150,i===1?(a+b)/2:i?a+16:b-14,{size:18,color:SC[i]});ctx.globalAlpha=1});
  G.rr(ctx,40,146,24,340,12);ctx.fillStyle='rgba(255,255,255,.16)';ctx.fill();
  const tg=ctx.createLinearGradient(0,150,0,490);tg.addColorStop(0,'#ff7a3d');tg.addColorStop(1,'#e5484d');ctx.fillStyle=tg;G.rr(ctx,46,y,12,484-y,6);ctx.fill();G.glow(ctx,'#ff5d5d',14);G.circle(ctx,52,494,17,'#e5484d','rgba(255,255,255,.5)',2);G.noglow(ctx);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(66,y);ctx.lineTo(80,y-8);ctx.lineTo(80,y+8);ctx.fill();
  [[yb,'boils '+bp+' °C'],[ym,'melts '+mp+' °C']].forEach(([yy,t])=>{ctx.fillStyle='#fff';ctx.fillRect(34,yy-1.5,56,3);G.text(ctx,t,94,yy,{size:18,align:'left',weight:700})});
  if(next)sign(G,ctx,'Make the '+name.toLowerCase()+' a '+SN[next.need]+' before the gate',600)}});

/* pH Sorter: flasks sink towards the bench; send each one to the acid, neutral or alkali tub before it lands. */
const PHI=[['Stomach acid',1],['Hydrochloric acid',1],['Sulfuric acid',1],['Nitric acid',1],['Lemon juice',2],['Cola',2.5],['Vinegar',3],['Orange juice',3.5],['Tomato juice',4],['Black coffee',5],['Milk',6.5],['Pure water',7],['Salt solution',7],['Sugar solution',7],['Baking soda',9],['Toothpaste',9],['Soap',10],['Milk of magnesia',10.5],['Ammonia solution',11],['Washing soda',11],['Limewater',12],['Bleach',12.5],['Oven cleaner',14],['Sodium hydroxide',14],['Potassium hydroxide',14]];
/* universal indicator: red, orange, yellow, green at 7, then blue to purple */
const UI=[[0,230,57,70],[2,235,80,50],[4,246,150,40],[6,245,215,60],[7,60,180,75],[8,40,160,150],[10,50,110,225],[12,80,65,200],[14,125,45,190]];
const phCol=(p,a=1)=>{let i=1;while(i<UI.length-1&&UI[i][0]<p)i++;const A=UI[i-1],B=UI[i],k=(p-A[0])/(B[0]-A[0]);return `rgba(${[1,2,3].map(j=>Math.round(A[j]+(B[j]-A[j])*k)).join(',')},${a})`};
const PC=['ACID','NEUTRAL','ALKALI'];
SPARK.add({id:'ph-sorter',subject:'chem',title:'pH Sorter',skill:'Acids, alkalis and neutral substances; the pH scale and universal indicator',stars:[100,600,1300],
 how:'Tap the ACID, NEUTRAL or ALKALI tub (or press left, down, right) to send the glowing flask there before it lands. pH below 7 is an acid, exactly 7 is neutral, above 7 is an alkali. Later you only get the name, or only the universal indicator colour.',
 init(G){G.s={fl:[],spawn:.3,ok:0,act:null}},
 update(G,dt){const s=G.s,L=G.level;s.spawn-=dt;
  if(s.spawn<=0){s.spawn=Math.max(1.5,3.4-L*.2);const c=Math.random()<.4?0:Math.random()<.37?1:2,[name,ph]=G.pick(PHI.filter(i=>(i[1]<7?0:i[1]>7?2:1)===c));
    /* mode 0 shows pH and colour, 1 the name only, 2 the indicator colour only (never for in-between colours) */
    let m=L<3?0:L<5?G.int(0,1):G.pick([0,1,1,1,2,2,2]);if(m===2&&ph>4&&ph<9&&ph!==7)m=1;if(ph===6.5)m=0;
    s.fl.push({name,ph,c,m,x:G.rnd(150,810),y:160,seed:G.rnd(0,6)})}
  const vy=Math.min(70,22+L*6),act=s.act=s.fl.filter(f=>!f.fly).sort((a,b)=>b.y-a.y)[0];
  let ch=-1;if(G.tap&&G.tap.y>=410)ch=G.clamp(Math.floor(G.tap.x/320),0,2);
  ['left','down','right'].forEach((k,i)=>{if(G.pressed(k)||G.pressed(String(i+1)))ch=i});
  if(ch>=0&&act){act.fly={t:0,x:act.x,y:act.y,to:ch};const bx=160+ch*320;
    if(ch===act.c){G.good(bx,410,10);if(++s.ok%6===0)G.levelUp()}else{G.bad(bx,410);G.float(act.name+' is '+['an acid','neutral','an alkali'][act.c]+' (pH '+act.ph+')',G.w/2,360,'#fff')}}
  s.fl.forEach(f=>{if(f.fly){f.fly.t+=dt*3.2;const k=Math.min(1,f.fly.t);f.x=G.lerp(f.fly.x,160+f.fly.to*320,k);f.y=G.lerp(f.fly.y,450,k)-Math.sin(k*3.14)*70;if(k>=1){f.dead=true;G.burst(f.x,440,phCol(f.ph),12,200);G.sfx('pop')}}
    else{f.y+=vy*dt;if(f.y>330){f.dead=true;G.bad(f.x,f.y);G.float('Too slow!',f.x,f.y-50,'#fff')}}});
  s.fl=s.fl.filter(f=>!f.dead)},
 draw(G,ctx){const s=G.s;
  G.bg(ctx,'#151a3d','#3b1f4f');G.drift(ctx,40,'rgba(190,230,255,.3)',16,-1);
  const lg=ctx.createRadialGradient(480,260,20,480,260,420);lg.addColorStop(0,'rgba(120,200,255,.16)');lg.addColorStop(1,'rgba(120,200,255,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,G.w,G.h);
  /* the pH scale in universal indicator colours */
  for(let p=0;p<15;p++){ctx.fillStyle=phCol(p);G.rr(ctx,61+p*56,112,54,28,6);ctx.fill();G.text(ctx,String(p),88+p*56,127,{size:18,stroke:'rgba(0,0,0,.55)',strokeW:4})}
  if(s.act&&!s.act.m){const x=88+s.act.ph*56;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,144);ctx.lineTo(x-10,158);ctx.lineTo(x+10,158);ctx.fill()}
  /* tubs */
  [['#e5484d','#f08a24'],['#3cb44b','#1f7a3a'],['#3f6fe0','#7b2cbf']].forEach(([a,b],i)=>{const x=12+i*320,hov=G.over(x,410,296,130),g=ctx.createLinearGradient(x,420,x+296,540);g.addColorStop(0,a);g.addColorStop(1,b);
    ctx.save();G.glow(ctx,a,hov?30:12);G.rr(ctx,x,420,296,140,24);ctx.fillStyle=g;ctx.fill();ctx.restore();G.rr(ctx,x+12,428,272,12,6);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fill();
    G.text(ctx,PC[i],x+148,474,{size:34,stroke:'rgba(0,0,0,.45)'});G.text(ctx,['pH below 7','pH exactly 7','pH above 7'][i],x+148,512,{size:19,weight:700})});
  /* flasks */
  s.fl.forEach(f=>{const x=f.x+(f.fly?0:Math.sin(G.t*2+f.seed)*4),lit=f===s.act,label=f.m===2?'Mystery liquid':f.name,w=label.length*11.5+28;
    flask(G,ctx,x,f.y,f.m===1?'rgba(205,232,245,.5)':phCol(f.ph,.95),lit,f.seed);
    G.text(ctx,f.m===0?'pH '+f.ph:'?',x,f.y+22,{size:f.m?26:20,stroke:'rgba(0,0,0,.7)'});
    if(!f.fly){G.rr(ctx,x-w/2,f.y+50,w,30,15);ctx.fillStyle=lit?'rgba(8,16,28,.92)':'rgba(8,16,28,.6)';ctx.fill();G.text(ctx,label,x,f.y+66,{size:20,color:lit?'#fff':'#c9d6e3'})}});
  sign(G,ctx,'Sort the glowing flask: acid, neutral or alkali?',600)}});

/* Equation Balancer: step the coefficients until every element has the same number of atoms on both sides. */
const atoms=f=>{const st=[{}];f.replace(/([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g,(m,el,n,op,pn)=>{const t=st[st.length-1];if(el)t[el]=(t[el]||0)+(+n||1);else if(op)st.push({});else{st.pop();const u=st[st.length-1];for(const k in t)u[k]=(u[k]||0)+t[k]*(+pn||1)}});return st[0]};
const subs=f=>f.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),gcd=(a,b)=>b?gcd(b,a%b):a;
/* reactants=products, then the balanced coefficients (used for the time-up reveal and the load-time check) */
const EQS=['H2+O2=H2O 212','Mg+O2=MgO 212','H2+Cl2=HCl 112','Na+Cl2=NaCl 212','CaCO3=CaO+CO2 111','N2+H2=NH3 132','H2O2=H2O+O2 221','HCl+NaOH=NaCl+H2O 1111','CO+O2=CO2 212','Zn+HCl=ZnCl2+H2 1211','CH4+O2=CO2+H2O 1212','Li+O2=Li2O 412','Mg+HCl=MgCl2+H2 1211','Fe+O2=Fe2O3 432','Al+O2=Al2O3 432','Na+H2O=NaOH+H2 2221','CuO+HCl=CuCl2+H2O 1211','SO2+O2=SO3 212','Fe+Cl2=FeCl3 232','H2SO4+NaOH=Na2SO4+H2O 1212','K+H2O=KOH+H2 2221','Fe2O3+CO=Fe+CO2 1323','C2H4+O2=CO2+H2O 1322','C3H8+O2=CO2+H2O 1534']
  .map(e=>{const [q,a]=e.split(' '),[l,r]=q.split('=').map(x=>x.split('+'));return{f:[...l,...r],nl:l.length,ans:[...a].map(Number)}});
const tally=(e,c)=>{const L={},R={};e.f.forEach((f,i)=>{const t=i<e.nl?L:R,a=atoms(f);for(const k in a)t[k]=(t[k]||0)+a[k]*c[i]});const els=Object.keys(L);return{L,R,els,ok:els.every(k=>L[k]===R[k])&&Object.keys(R).every(k=>k in L)}};
EQS.forEach(e=>console.assert(tally(e,e.ans).ok&&e.ans.reduce(gcd)===1,'Spark chem: wrong stored answer for '+e.f.join(' ')));
const ELC={H:'#f1f5f9',O:'#ff6b6b',C:'#9aa5b1',N:'#6b9bff',Cl:'#6fdc6f',Na:'#b99aff',Mg:'#7bd389',Fe:'#e39a55',Al:'#c0c9d6',Ca:'#ffd166',Zn:'#8ab6d6',Cu:'#f08a6a',K:'#f49ac2',S:'#ffe66d',Li:'#ff9ecb'};
const eqNext=G=>{const s=G.s;let i;do i=s.i<EQS.length?s.i:G.int(8,EQS.length-1);while(s.i>=EQS.length&&s.eq===EQS[i]);s.i++;s.eq=EQS[i];
  /* start from all 1s; equations that are already balanced start scrambled instead */
  s.c=s.eq.f.map(()=>1);while(tally(s.eq,s.c).ok)s.c=s.c.map(()=>G.int(1,3));s.tmax=s.tl=Math.max(20,46-G.level*3);s.react=s.reveal=s.hint=0};
SPARK.add({id:'equation-balancer',subject:'chem',title:'Equation Balancer',skill:'Balancing chemical equations; atoms are conserved in a reaction',stars:[60,300,700],
 how:'Tap + and - under each substance to change how many of it there are (or press number keys 1 to 4). The dots above count the atoms of each element on both sides. Make every row equal, using the smallest whole numbers, before the bar runs out. You have 150 seconds.',
 init(G){G.time=150;G.s={i:0,solved:0};eqNext(G)},
 update(G,dt){const s=G.s;s.hint-=dt;
  if(s.react>0||s.reveal>0){s.react-=dt;s.reveal-=dt;if(s.react<=0&&s.reveal<=0)eqNext(G);return}
  s.c.forEach((_,i)=>{if(G.pressed(String(i+1)))s.c[i]=s.c[i]%6+1});
  s.tl-=dt;const ok=tally(s.eq,s.c).ok;
  if(ok&&s.c.reduce(gcd)===1){G.good(G.w/2,300,20);s.eq.f.forEach((f,i)=>{if(i>=s.eq.nl)Object.keys(atoms(f)).forEach(el=>G.burst(50+(i+.5)*860/s.eq.f.length,326,ELC[el]||'#fff',14,320))});G.shake(5);s.react=1.3;if(++s.solved%3===0)G.levelUp()}
  else{if(ok)s.hint=1.5;if(s.tl<=0){G.miss(G.w/2,300);s.c=s.eq.ans.slice();s.reveal=2.6}}},
 draw(G,ctx){const s=G.s,e=s.eq,n=e.f.length,t=tally(e,s.c),cw=860/n,busy=s.react>0||s.reveal>0,fs=n>3?34:42;
  G.bg(ctx,'#101a3a','#2a1150');G.drift(ctx,36,'rgba(160,255,220,.3)',16,-1);
  sign(G,ctx,'Balance it: equal atoms on both sides',500);G.text(ctx,'REACTANTS',120,86,{size:18,color:'#9fd4ff'});G.text(ctx,'PRODUCTS',840,86,{size:18,color:'#ffc9a3'});
  /* live atom tally: one row per element, dots for atoms on each side */
  G.rr(ctx,30,110,900,t.els.length*38+12,16);ctx.fillStyle='rgba(8,16,28,.55)';ctx.fill();
  t.els.forEach((el,j)=>{const y=135+j*38,ok=t.L[el]===(t.R[el]||0),col=ELC[el]||'#ddd';
    if(ok)G.glow(ctx,'#7dffb0',14);G.circle(ctx,480,y,17,col,ok?'#7dffb0':'#ff7a7a',3);G.noglow(ctx);G.text(ctx,el,480,y+1,{size:18,color:'#142a23'});
    [[t.L[el],-1],[t.R[el]||0,1]].forEach(([m,d])=>{G.text(ctx,String(m),480+d*46,y+1,{size:24,align:d<0?'right':'left',color:ok?'#7dffb0':'#ffb3b3'});
      for(let i=0;i<Math.min(m,16);i++)ball(ctx,480+d*(100+i*21),y+Math.sin(G.t*4+i+j)*1.5,8,'#fff',col);if(m>16)G.text(ctx,'+',480+d*436,y,{size:22})})});
  /* the equation */
  ctx.save();if(s.react>0)G.glow(ctx,'#7dffb0',30);G.rr(ctx,30,282,900,88,20);ctx.fillStyle=s.react>0?'rgba(30,90,70,.8)':'rgba(8,16,28,.6)';ctx.fill();ctx.restore();
  if(s.react>0){ctx.globalAlpha=s.react/1.3;G.circle(ctx,50+e.nl*cw,326,(1.3-s.react)*520,null,'#7dffb0',6);ctx.globalAlpha=1}
  e.f.forEach((f,i)=>{const cx=50+(i+.5)*cw,str=subs(f);
    if(i){const x=50+i*cw;if(i===e.nl){ctx.strokeStyle=ctx.fillStyle='#ffe66d';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x-22,326);ctx.lineTo(x+12,326);ctx.stroke();ctx.beginPath();ctx.moveTo(x+24,326);ctx.lineTo(x+8,316);ctx.lineTo(x+8,336);ctx.fill()}else G.text(ctx,'+',x,326,{size:34,color:'#9fb3c8'})}
    ctx.font='800 '+fs+'px '+FONT;const w=ctx.measureText(str).width,c0=fs*.8,x0=cx-(c0+w)/2;
    G.text(ctx,String(s.c[i]),x0+c0/2-3,326,{size:fs+6,color:s.reveal>0?'#9fd4ff':s.react>0?'#7dffb0':'#ffe66d'});G.text(ctx,str,x0+c0+w/2,327,{size:fs});
    if(G.button(ctx,'−',cx-70,382,64,58,{color:s.c[i]>1?'#ff9aa2':'#6b7280',size:38})&&!busy&&s.c[i]>1){s.c[i]--;G.sfx('tick')}
    if(G.button(ctx,'+',cx+6,382,64,58,{color:s.c[i]<6?'#b8f2a6':'#6b7280',size:38})&&!busy&&s.c[i]<6){s.c[i]++;G.sfx('tick')}});
  /* countdown for this equation, with a bubbling flask at each end */
  const k=Math.max(0,s.tl/s.tmax);G.rr(ctx,180,460,600,16,8);ctx.fillStyle='rgba(255,255,255,.15)';ctx.fill();G.rr(ctx,180,460,Math.max(16,600*k),16,8);ctx.fillStyle=k<.25?'#ff5d5d':'#7bdff2';ctx.fill();
  flask(G,ctx,90,486,s.react>0?'#7dffb0':'#7bdff2',s.react>0,1);flask(G,ctx,870,486,s.react>0?'#7dffb0':'#f7aef8',s.react>0,4);
  G.text(ctx,s.react>0?'Balanced! Atoms are conserved':s.reveal>0?'Time up! This is the balanced equation':s.hint>0?'Equal, but use the smallest whole numbers':'Equation '+(s.solved+1)+': make every row match',G.w/2,508,{size:22,color:s.react>0?'#7dffb0':s.reveal>0?'#9fd4ff':s.hint>0?'#ffe66d':'#fff'})}});

/* Mixture Master: orders wait on the bench; pick the apparatus that separates the glowing one. */
/* job: mixture, what is wanted, station index, liquid colour, solid colours */
const JOBS=[['Sand and water','Get the sand',0,'#6fb7e9','#d9b26a'],['Muddy water','Remove the mud',0,'#9a7a55','#5a4128'],['Chalk powder in water','Get the chalk',0,'#cfe6f5','#ffffff'],
  ['Salt water','Get the salt',1,'#6fb7e9'],['Copper sulfate solution','Get the crystals',1,'#2f7de0'],['Sugar solution','Get the sugar',1,'#bfe3f7'],
  ['Salt water','Get the pure water',2,'#6fb7e9'],['Sea water','Get drinking water',2,'#3fa7c9'],['Ethanol and water','Get the ethanol',2,'#d4eef9'],
  ['Inks in a black pen','Separate the colours',3,'#1d1d2b'],['Food colouring','Separate the dyes',3,'#7a2fb5'],['Leaf pigments','Separate the pigments',3,'#3f8f3a'],
  ['Iron filings and sulfur','Get the iron',4,null,'#f2d43d','#6b7280'],['Steel and aluminium cans','Get the steel cans',4,null,'#c0c9d6','#8a94a3'],['Iron and copper filings','Get the iron',4,null,'#e39a55','#6b7280'],
  ['Rice and flour','Get the rice',5,null,'#f5f0e6','#e8d9a8'],['Gravel and sand','Get the gravel',5,null,'#d9b26a','#8d8d8d'],['Pebbles and soil','Get the pebbles',5,null,'#6b4a2f','#a8a8a8']];
const ST=['Filtration','Evaporation','Distillation','Chromatography','Magnet','Sieving'],GLASS='rgba(255,255,255,.85)';
const flame=(ctx,x,y,h)=>[['#ff9f1c',11,h],['#ffe66d',5,h*.6]].forEach(([c,w,hh])=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,y-hh*2,x+w,y);ctx.fill()});
/* the six stations, each drawn around (x,y); on counts down from 1.5 while it is working */
const APP=[
 /* filter funnel and paper over a beaker */
 (G,ctx,x,y,on,t)=>{const lv=on?14+(1.5-on)*12:14;ctx.fillStyle='rgba(111,183,233,.85)';ctx.fillRect(x-24,y+52-lv,48,lv);
  ctx.strokeStyle=GLASS;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-26,y+16);ctx.lineTo(x-26,y+52);ctx.lineTo(x+26,y+52);ctx.lineTo(x+26,y+16);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.moveTo(x-38,y-50);ctx.lineTo(x+38,y-50);ctx.lineTo(x+5,y-8);ctx.lineTo(x+5,y+20);ctx.lineTo(x-5,y+20);ctx.lineTo(x-5,y-8);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#f4f1e8';ctx.beginPath();ctx.moveTo(x-30,y-46);ctx.lineTo(x+30,y-46);ctx.lineTo(x,y-10);ctx.fill();ctx.fillStyle='#b98b4a';ctx.beginPath();ctx.moveTo(x-16,y-29);ctx.lineTo(x+16,y-29);ctx.lineTo(x,y-11);ctx.fill();
  G.circle(ctx,x,y+22+((t*(on?3:.7))%1)*(28-lv),3.5,'#9fd4ff')},
 /* evaporating basin on a tripod over a flame */
 (G,ctx,x,y,on,t)=>{ctx.strokeStyle='#8a94a3';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-36,y+52);ctx.lineTo(x-28,y+4);ctx.lineTo(x+28,y+4);ctx.lineTo(x+36,y+52);ctx.stroke();
  flame(ctx,x,y+52,(on?22:13)+Math.sin(t*30)*3);
  ctx.fillStyle='#e9eef5';ctx.beginPath();ctx.ellipse(x,y-14,42,18,0,0,Math.PI);ctx.fill();ctx.fillStyle='#6fb7e9';ctx.beginPath();ctx.ellipse(x,y-14,38,6,0,0,TAU);ctx.fill();
  if(on)for(let i=0;i<5;i++)G.circle(ctx,x-24+i*12,y-14+(i%2)*2,2.5,'#fff');
  ctx.strokeStyle=`rgba(255,255,255,${on?.85:.35})`;ctx.lineWidth=3;for(let i=-1;i<2;i++){ctx.beginPath();for(let k=0;k<5;k++){const yy=y-24-k*8,xx=x+i*18+Math.sin(t*(on?8:3)+k+i)*5;k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}},
 /* distillation: heated flask, sloping condenser, collecting beaker */
 (G,ctx,x,y,on,t)=>{flame(ctx,x-38,y+54,(on?16:9)+Math.sin(t*30)*2);
  ctx.lineCap='round';ctx.strokeStyle='rgba(190,225,255,.4)';ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(x-30,y-34);ctx.lineTo(x+36,y+8);ctx.stroke();ctx.strokeStyle='#9fd4ff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-38,y-40);ctx.lineTo(x+42,y+12);ctx.stroke();ctx.lineCap='butt';
  ctx.strokeStyle=GLASS;ctx.lineWidth=3;ctx.strokeRect(x-44,y-44,12,36);G.circle(ctx,x-38,y+8,22,'rgba(111,183,233,.3)',GLASS,3);ctx.fillStyle='#3f8fd0';ctx.beginPath();ctx.arc(x-38,y+8,19,.15,2.99);ctx.fill();
  for(let i=0;i<3;i++)G.circle(ctx,x-48+i*10,y+20-((t*(on?40:12)+i*7)%14),2.5,'rgba(255,255,255,.8)');
  const lv=on?8+(1.5-on)*10:8;ctx.fillStyle='rgba(159,212,255,.9)';ctx.fillRect(x+28,y+52-lv,28,lv);ctx.beginPath();ctx.moveTo(x+26,y+24);ctx.lineTo(x+26,y+52);ctx.lineTo(x+58,y+52);ctx.lineTo(x+58,y+24);ctx.stroke();
  G.circle(ctx,x+42,y+14+((t*(on?3:.6))%1)*(36-lv),3,'#9fd4ff')},
 /* chromatography: the ink spot splits into bands as the solvent climbs the paper */
 (G,ctx,x,y,on,t)=>{const k=on?1-on/1.5:(t*.12)%1;ctx.fillStyle='rgba(111,183,233,.7)';ctx.fillRect(x-32,y+40,64,12);
  ctx.fillStyle='#f6f3ea';ctx.fillRect(x-20,y-48,40,94);ctx.fillStyle='rgba(111,183,233,.3)';ctx.fillRect(x-20,y+30-k*72,40,16+k*72);
  ctx.fillStyle='#8a94a3';ctx.fillRect(x-20,y+29,40,2);G.circle(ctx,x,y+30,4,'rgba(20,20,30,'+(1-k)+')');
  [['#2f6fdf',1],['#e0489a',.62],['#f2b01e',.3]].forEach(([c,r])=>{ctx.fillStyle=c;ctx.globalAlpha=Math.min(1,k*4);ctx.beginPath();ctx.ellipse(x,y+30-k*68*r,9,4+k*2,0,0,TAU);ctx.fill();ctx.globalAlpha=1});
  ctx.strokeStyle=GLASS;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-34,y-36);ctx.lineTo(x-34,y+52);ctx.lineTo(x+34,y+52);ctx.lineTo(x+34,y-36);ctx.stroke();G.rr(ctx,x-42,y-54,84,7,3);ctx.fillStyle='#b98b4a';ctx.fill()},
 /* horseshoe magnet lifting iron filings out of a pile */
 (G,ctx,x,y,on,t)=>{const my=y-28+Math.sin(t*2)*3,k=on?Math.min(1,(1.5-on)*1.8):0;
  ctx.fillStyle='#f2d43d';ctx.beginPath();ctx.ellipse(x,y+52,44,16,0,Math.PI,TAU);ctx.fill();
  ctx.lineWidth=16;ctx.strokeStyle='#e5484d';ctx.beginPath();ctx.arc(x,my,24,Math.PI,TAU);ctx.moveTo(x-24,my);ctx.lineTo(x-24,my+20);ctx.moveTo(x+24,my);ctx.lineTo(x+24,my+20);ctx.stroke();
  ctx.strokeStyle='#dfe6ee';ctx.beginPath();ctx.moveTo(x-24,my+20);ctx.lineTo(x-24,my+32);ctx.moveTo(x+24,my+20);ctx.lineTo(x+24,my+32);ctx.stroke();
  ctx.strokeStyle='#4b5563';ctx.lineWidth=3;for(let i=0;i<10;i++){const px=G.lerp(x-30+i*6.6,x+(i<5?-24:24)+(i%5-2)*3,k),py=G.lerp(y+44-(i*7%9),my+35+(i%3)*3,k);ctx.beginPath();ctx.moveTo(px-3,py-2);ctx.lineTo(px+3,py+2);ctx.stroke()}},
 /* sieve: big grains stay on the mesh, fine powder falls through */
 (G,ctx,x,y,on,t)=>{const sx=x+Math.sin(t*(on?28:3))*(on?6:2);
  for(let i=0;i<8;i++)G.circle(ctx,sx-26+i*7.5,y-8+((t*(on?90:25)+i*13)%54),2,'#f5f0e6');
  ctx.fillStyle='#f5f0e6';ctx.beginPath();ctx.ellipse(x,y+52,36,on?16:10,0,Math.PI,TAU);ctx.fill();
  G.rr(ctx,sx-42,y-34,84,24,6);ctx.fillStyle='#b98b4a';ctx.fill();ctx.fillStyle='#d9dee6';ctx.beginPath();ctx.ellipse(sx,y-34,42,10,0,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(40,50,70,.45)';ctx.lineWidth=1.5;for(let i=-3;i<4;i++){ctx.beginPath();ctx.moveTo(sx+i*11,y-43);ctx.lineTo(sx+i*11,y-25);ctx.stroke()}
  for(let i=0;i<6;i++)G.circle(ctx,sx-25+i*10,y-36+(i%2)*3,4.5,'#e8d9a8','#a08d55',1.5)}];
const beaker=(G,ctx,x,y,j,seed)=>{
  if(j[3]){ctx.fillStyle=j[3];G.rr(ctx,x-29,y-12+Math.sin(G.t*2+seed)*1.5,58,45,6);ctx.fill()}
  if(j[4])for(let i=0;i<16;i++)G.circle(ctx,x-24+(i*37%49),y+29-(i*13%(j[3]?8:24)),j[3]?3:4.5,j[5]&&i%2?j[5]:j[4]);
  ctx.strokeStyle=GLASS;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-35,y-37);ctx.lineTo(x-31,y-34);ctx.lineTo(x-31,y+28);ctx.quadraticCurveTo(x-31,y+34,x-25,y+34);ctx.lineTo(x+25,y+34);ctx.quadraticCurveTo(x+31,y+34,x+31,y+28);ctx.lineTo(x+31,y-37);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(x-22,y-26);ctx.lineTo(x-22,y+20);ctx.stroke()};
const mmSpawn=G=>{const s=G.s,free=[0,1,2].filter(i=>!s.orders.some(o=>o.slot===i));if(!free.length)return;
  const job=G.pick(JOBS.filter(j=>j!==s.last&&!s.orders.some(o=>o.job===j))),max=Math.max(8,17-G.level);s.last=job;s.orders.push({slot:free[0],job,pat:max,max,id:++s.uid})};
SPARK.add({id:'mixture-master',subject:'chem',title:'Mixture Master',skill:'Separating mixtures: filtration, evaporation, distillation, chromatography, magnets and sieving',stars:[100,500,1300],
 how:'Each beaker on the bench is an order: a mixture and what the customer wants from it. The glowing order is the one you are working on (tap another beaker to switch). Tap the apparatus that will separate it. The wrong apparatus, or letting an order run out of time, costs a life.',
 init(G){G.s={orders:[],spawn:3,sel:0,uid:0,served:0,last:null,act:[0,0,0,0,0,0]};mmSpawn(G);mmSpawn(G)},
 update(G,dt){const s=G.s;s.act=s.act.map(a=>Math.max(0,a-dt));
  s.spawn-=dt;if(!s.orders.length)s.spawn=Math.min(s.spawn,.5);
  if(s.spawn<=0&&s.orders.length<Math.min(3,1+G.level)){mmSpawn(G);s.spawn=Math.max(1.3,3.6-G.level*.25)}
  s.orders.forEach(o=>{o.pat-=dt;if(G.hit(30+o.slot*303,108,294,188))s.sel=o.id;if(o.pat<=0){o.dead=true;G.bad(177+o.slot*303,200);G.float('Too slow!',177+o.slot*303,160,'#fff')}});
  s.orders=s.orders.filter(o=>!o.dead);
  let cur=s.orders.find(o=>o.id===s.sel);if(!cur&&s.orders.length){cur=s.orders.reduce((a,b)=>a.pat<b.pat?a:b);s.sel=cur.id}
  for(let i=0;i<6&&cur;i++)if(G.hit(9+i*157,322,157,212)){const x=87+i*157;
    if(cur.job[2]===i){G.good(x,390,10);G.burst(177+cur.slot*303,200,'#7dffb0',18);s.act[i]=1.5;s.orders=s.orders.filter(o=>o!==cur);if(++s.served%5===0)G.levelUp()}else G.bad(x,390)}},
 draw(G,ctx){const s=G.s;
  G.bg(ctx,'#2b2440','#3a2a3f');G.drift(ctx,26,'rgba(255,240,200,.2)',8,-1);
  const wl=ctx.createRadialGradient(480,150,20,480,150,460);wl.addColorStop(0,'rgba(255,220,160,.16)');wl.addColorStop(1,'rgba(255,220,160,0)');ctx.fillStyle=wl;ctx.fillRect(0,0,G.w,G.h);
  const wd=ctx.createLinearGradient(0,298,0,322);wd.addColorStop(0,'#c98f52');wd.addColorStop(1,'#7a4f2a');ctx.fillStyle=wd;ctx.fillRect(0,298,G.w,24);ctx.fillStyle='#1a1528';ctx.fillRect(0,322,G.w,G.h-322);
  /* orders */
  s.orders.forEach(o=>{const x=30+o.slot*303,cx=x+147,j=o.job,sel=o.id===s.sel,k=Math.max(0,o.pat/o.max);
    ctx.save();if(sel)G.glow(ctx,'#ffe66d',20+Math.sin(G.t*6)*6);G.rr(ctx,x,108,294,188,18);ctx.fillStyle=sel?'rgba(44,56,92,.96)':'rgba(20,28,48,.82)';ctx.fill();ctx.restore();ctx.strokeStyle=sel?'#ffe66d':'rgba(255,255,255,.25)';ctx.lineWidth=sel?4:2;ctx.stroke();
    beaker(G,ctx,cx,158+(k<.25?Math.sin(G.t*30)*2:0),j,o.id);G.text(ctx,j[0],cx,220,{size:20});G.text(ctx,j[1],cx,248,{size:19,color:'#ffe66d'});
    G.rr(ctx,x+27,270,240,12,6);ctx.fillStyle='rgba(255,255,255,.15)';ctx.fill();G.rr(ctx,x+27,270,Math.max(12,240*k),12,6);ctx.fillStyle=k>.5?'#7dffb0':k>.25?'#ffd166':'#ff5d5d';ctx.fill();
    if(sel){ctx.fillStyle='#ffe66d';ctx.beginPath();ctx.moveTo(cx-14,300);ctx.lineTo(cx+14,300);ctx.lineTo(cx,316+Math.sin(G.t*8)*3);ctx.fill()}});
  /* stations */
  ST.forEach((name,i)=>{const x=9+i*157,on=s.act[i],hov=G.over(x,322,157,212);
    ctx.save();if(on)G.glow(ctx,'#7dffb0',26);G.rr(ctx,x+2,328,153,204,18);const g=ctx.createLinearGradient(0,328,0,532);g.addColorStop(0,on?'#2f6f5e':hov?'#43548a':'#2b3558');g.addColorStop(1,'#151b33');ctx.fillStyle=g;ctx.fill();ctx.restore();ctx.strokeStyle=on?'#7dffb0':'rgba(255,255,255,.3)';ctx.lineWidth=2;ctx.stroke();
    APP[i](G,ctx,x+78,412,on,G.t+i);G.text(ctx,name,x+78,509,{size:18,weight:600,color:on?'#7dffb0':'#fff'})});
  sign(G,ctx,s.orders.length?'Tap the apparatus for the glowing order':'Next order coming up...',560)}});
}
