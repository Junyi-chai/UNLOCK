/* Spark: biology games. Each game is one SPARK.add({...}) block; see spark.js for the engine. */
{
const TAU=6.283,W=960,H=540;
const rg=(ctx,x,y,r,a,b)=>{const g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const lg=(ctx,y0,y1,a,b)=>{const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const ell=(ctx,x,y,rx,ry,fill,rot=0)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,TAU);ctx.fillStyle=fill;ctx.fill()};
/* the rule sign every game shows under the HUD, and a small progress bar */
const sign=(G,ctx,txt,col='#ffe66d',w=560)=>{G.rr(ctx,W/2-w/2,G.top+8,w,46,23);ctx.fillStyle='rgba(8,16,28,.72)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=2;ctx.stroke();G.text(ctx,txt,W/2,G.top+32,{size:22,color:col})};
const meter=(G,ctx,x,y,w,h,k,col)=>{G.rr(ctx,x,y,w,h,h/2);ctx.fillStyle='rgba(8,16,28,.6)';ctx.fill();if(k>0){G.rr(ctx,x,y,Math.max(h,w*Math.min(1,k)),h,h/2);ctx.fillStyle=col;ctx.fill()}};

/* Cell Defender: a white blood cell in a blood vessel. Engulf pathogens, leave the body's own cells alone. */
const PATH={bac:'bacteria',vir:'viruses',fun:'fungi'},CR={bac:22,vir:20,fun:24,rbc:24,plt:14,nerve:26,ab:18};
const mkCell=(G,k,x)=>({k,x,y:G.rnd(150,470),r:CR[k],vx:-(G.rnd(70,100)+G.level*9),ph:G.rnd(0,6),a:G.rnd(0,6),age:0});
const rbc=(ctx,x,y,r,a,al,ol)=>{ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(a);ctx.scale(1,.7);const g=ctx.createRadialGradient(0,0,r*.15,0,0,r);g.addColorStop(0,'#a81c2c');g.addColorStop(.6,'#ff5b62');g.addColorStop(1,'#d42a3a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();if(ol){ctx.strokeStyle='rgba(255,225,225,.85)';ctx.lineWidth=2.5;ctx.stroke()}ctx.restore()};
const yshape=(ctx,s)=>{ctx.strokeStyle='#7df9ff';ctx.lineWidth=Math.max(2.5,s*.3);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,s);ctx.lineTo(0,0);ctx.lineTo(-s*.8,-s);ctx.moveTo(0,0);ctx.lineTo(s*.8,-s);ctx.stroke()};
const germ=(G,ctx,k,x,y,r,a,tag)=>{if(k==='rbc')return rbc(ctx,x,y,r,a*.4,1,1);
 ctx.save();ctx.translate(x,y);ctx.lineCap='round';
 if(k==='bac'){ctx.rotate(Math.sin(a)*.3);ctx.strokeStyle='#d6ffc9';ctx.lineWidth=2.5;for(const d of[-6,6]){ctx.beginPath();ctx.moveTo(r*1.2,d*r/22);for(let t=1;t<=6;t++)ctx.lineTo(r*1.2+t*r*.32,d*r/22+Math.sin(G.t*12+t*1.3+a)*r*.22);ctx.stroke()}
  G.rr(ctx,-r*1.3,-r*.62,r*2.6,r*1.24,r*.62);ctx.fillStyle=lg(ctx,-r*.6,r*.6,'#c9f7a8','#3f9d4b');ctx.fill();ctx.strokeStyle='#eaffdf';ctx.lineWidth=2;ctx.stroke();for(let i=-1;i<=1;i++)G.circle(ctx,i*r*.6,Math.sin(i*2)*r*.14,r*.13,'rgba(30,90,40,.6)')}
 else if(k==='vir'){ctx.rotate(a);ctx.strokeStyle='#e7c6ff';ctx.lineWidth=3;for(let i=0;i<10;i++){const q=i/10*TAU,c=Math.cos(q),s=Math.sin(q);ctx.beginPath();ctx.moveTo(c*r*.7,s*r*.7);ctx.lineTo(c*r*1.2,s*r*1.2);ctx.stroke();G.circle(ctx,c*r*1.25,s*r*1.25,r*.17,'#f3dcff')}
  G.circle(ctx,0,0,r*.8,rg(ctx,0,0,r*.8,'#e3b3ff','#7b2fbf'));
  if(tag){G.glow(ctx,'#7df9ff',12);for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*2.1+.5);ctx.translate(0,-r*1.6);ctx.rotate(Math.PI);yshape(ctx,7);ctx.restore()}G.noglow(ctx)}}
 else if(k==='fun'){ctx.rotate(a*.5);ctx.strokeStyle='#f0c27a';ctx.lineWidth=r*.25;for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*TAU/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-r*.7);ctx.lineTo(-r*.45,-r*1.15);ctx.moveTo(0,-r*.7);ctx.lineTo(r*.45,-r*1.15);ctx.stroke();G.circle(ctx,-r*.45,-r*1.15,r*.21,'#fff1c9');G.circle(ctx,r*.45,-r*1.15,r*.21,'#fff1c9');ctx.restore()}G.circle(ctx,0,0,r*.3,'#e9a03b')}
 else if(k==='plt'){ctx.rotate(a);ctx.beginPath();for(let i=0;i<7;i++){const q=i/7*TAU,rr=r*(.75+(i*37%10)/28);ctx.lineTo(Math.cos(q)*rr,Math.sin(q)*rr)}ctx.closePath();ctx.fillStyle=rg(ctx,0,0,r,'#fff6d6','#e8c27a');ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke()}
 else if(k==='nerve'){ctx.strokeStyle='#ffd98a';ctx.lineWidth=4;for(let i=0;i<6;i++){const q=i/6*TAU+.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(q)*r*1.25,Math.sin(q)*r*1.25);ctx.stroke()}ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,0);for(let t=1;t<=6;t++)ctx.lineTo(t*11,Math.sin(t*1.1+G.t*2)*4);ctx.stroke();G.circle(ctx,0,0,r*.6,rg(ctx,0,0,r*.6,'#fff0c2','#f2a93b'));G.circle(ctx,0,0,r*.22,'#b3661a')}
 else{G.glow(ctx,'#7df9ff',16);ctx.rotate(Math.sin(a+G.t*2)*.4);yshape(ctx,r);G.noglow(ctx)}
 ctx.restore()};
SPARK.add({id:'cell-defender',subject:'bio',title:'Cell Defender',skill:'The immune system: pathogens and the body\'s own cells',stars:[300,1500,3500],
 how:'You are a white blood cell. Move your mouse or finger and the cell glides after it. Engulf the pathogens (rod-shaped bacteria, spiky viruses, branching fungi) but never touch the body\'s own cells. Pathogens that escape lower the health bar. Read the sign: sometimes only one type may be engulfed. Blue Y-shaped antibodies make viruses score double.',
 init(G){G.s={x:260,y:300,items:[],spawn:.2,hp:1,eaten:0,rule:null,ruleT:12,tag:0,safe:0,ab:8,gulp:0};for(let i=0;i<4;i++)G.s.items.push(mkCell(G,i%2?'rbc':G.pick(['bac','vir','fun']),520+i*130))},
 update(G,dt){const s=G.s,L=G.level,k=Math.min(1,dt*4.5),kids=[];
  s.x=G.clamp(G.lerp(s.x,G.pointer.x,k),40,W-40);s.y=G.clamp(G.lerp(s.y,G.pointer.y,k),150,470);s.safe-=dt;s.tag-=dt;s.gulp=Math.max(0,s.gulp-dt);
  /* from level 3 the sign sometimes allows only one type of pathogen */
  if(L>=3){s.ruleT-=dt;if(s.ruleT<=0){s.rule=s.rule?null:G.pick(['bac','vir','fun']);s.ruleT=s.rule?9:G.rnd(9,13);G.sfx('level')}}
  s.spawn-=dt;if(s.spawn<=0){s.spawn=Math.max(.42,1.15-L*.07);
   s.items.push(mkCell(G,Math.random()<.34?(Math.random()<.6?'rbc':'plt'):(s.rule&&Math.random()<.5?s.rule:G.pick(['bac','vir','fun'])),W+50))}
  if(L>=2){s.ab-=dt;if(s.ab<=0){s.ab=G.rnd(14,20);s.items.push(mkCell(G,'ab',W+50))}}
  for(const it of s.items){it.age+=dt;it.x+=it.vx*dt;it.y=G.clamp(it.y+Math.sin(G.t*1.5+it.ph)*18*dt,140,480);it.a+=dt*(it.k==='vir'?1.2:.6);
   const path=it.k in PATH,want=path&&(!s.rule||s.rule===it.k);
   /* bacteria divide in two if they are left alone (level 4 and up) */
   if(it.k==='bac'&&L>=4&&!it.split&&it.age>3&&it.x>220&&it.x<W-40){it.split=1;kids.push({...it,y:G.clamp(it.y+42,140,480),ph:it.ph+2});G.burst(it.x,it.y,'#c9f7a8',8,120);G.float('Divided!',it.x,it.y-30,'#c9f7a8')}
   if(G.dist(s.x,s.y,it.x,it.y)<30+it.r*.6){
    if(it.k==='ab'){it.dead=1;s.tag=10;G.float('Antibodies: viruses x2',G.clamp(it.x,170,790),it.y-30,'#7df9ff');G.burst(it.x,it.y,'#7df9ff',14);G.sfx('pop')}
    else if(want){it.dead=1;s.gulp=.25;G.good(it.x,it.y,it.k==='vir'&&s.tag>0?20:10);s.hp=Math.min(1,s.hp+.02);if(++s.eaten%10===0)G.levelUp()}
    else if(s.safe<=0){it.dead=1;s.safe=1.2;G.bad(it.x,it.y);G.float(path?'Wrong type!':'That is a body cell!',G.clamp(it.x,150,810),it.y-34,'#ff8a8a')}}
   else if(it.x<-50){it.dead=1;if(want){s.hp-=.08;G.shake(5);G.float('Escaped!',60,it.y,'#ff8a8a');if(s.hp<=0){s.hp=0;G.end(false)}}}}
  s.items=s.items.filter(it=>!it.dead).concat(kids)},
 draw(G,ctx){const s=G.s;
  G.bg(ctx,'#5a0f1e','#2a060f');const pg=ctx.createLinearGradient(0,110,0,510);pg.addColorStop(0,'#7a1626');pg.addColorStop(.5,'#c2384a');pg.addColorStop(1,'#7a1626');ctx.fillStyle=pg;ctx.fillRect(0,110,W,400);
  /* blood flow: streaks and three layers of far red blood cells */
  ctx.fillStyle='rgba(255,210,210,.13)';for(let i=0;i<14;i++)ctx.fillRect(W+100-((i*173+G.t*(160+i%4*40))%(W+200)),140+(i*53)%350,60,2);
  for(let i=0;i<26;i++){const l=i%3;rbc(ctx,W+60-((i*211+G.t*(30+l*28))%(W+120)),135+(i*83)%350,12+l*5,i+G.t*.4,.2+l*.1)}
  /* vessel walls */
  for(const d of[0,1]){ctx.fillStyle=lg(ctx,d?500:0,d?H:124,d?'#f08a8f':'#8c2f3d',d?'#8c2f3d':'#f08a8f');ctx.beginPath();ctx.moveTo(0,d?H:0);for(let x=0;x<=W;x+=24)ctx.lineTo(x,(d?506:118)+Math.sin(x*.02+G.t*1.4+d*2)*5);ctx.lineTo(W,d?H:0);ctx.fill()}
  s.items.forEach(it=>germ(G,ctx,it.k,it.x,it.y,it.r,it.a,s.tag>0));
  /* the white blood cell: a wobbling blob with a lobed nucleus and eyes that follow the pointer */
  ctx.save();ctx.translate(s.x,s.y);if(s.safe>0)ctx.globalAlpha=.55+.35*Math.sin(G.t*30);const R=34*(1+s.gulp*.8);G.glow(ctx,'#e8e4ff',22);ctx.fillStyle=rg(ctx,0,0,R,'#ffffff','#b3adf0');ctx.beginPath();
  for(let i=0;i<=28;i++){const a=i/28*TAU,rr=R*(1+.08*Math.sin(a*3+G.t*3)+.05*Math.sin(a*5-G.t*4));ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();ctx.fill();G.noglow(ctx);
  for(const[a,b,r]of[[-9,6,11],[5,10,10],[10,0,9]])G.circle(ctx,a,b,r,'rgba(123,92,196,.75)');
  const ang=Math.atan2(G.pointer.y-s.y,G.pointer.x-s.x);for(const d of[-9,9]){G.circle(ctx,d,-10,6.5,'#fff');G.circle(ctx,d+Math.cos(ang)*2.5,-10+Math.sin(ang)*2.5,3,'#1b2a4a')}ctx.restore();
  /* health bar and a key to the three pathogens */
  G.text(ctx,'Health',20,522,{size:18,align:'left',stroke:'rgba(0,0,0,.5)'});meter(G,ctx,92,513,170,18,s.hp,s.hp>.4?'#6fdc8c':'#ff6b6b');
  [['bac','Bacteria',340,58],['vir','Virus',540,24],['fun','Fungus',700,24]].forEach(([k,l,x,o])=>{germ(G,ctx,k,x,521,10,0);G.text(ctx,l,x+o,522,{size:18,align:'left',stroke:'rgba(0,0,0,.5)'})});
  sign(G,ctx,s.rule?'Engulf only the '+PATH[s.rule]:'Engulf the pathogens. Do not touch body cells',s.rule?'#7df9ff':'#ffe66d',600);
  if(s.tag>0)G.text(ctx,'Antibodies active: viruses score double',W/2,G.top+72,{size:18,color:'#7df9ff',stroke:'rgba(0,0,0,.6)'})}});

/* Food Chain Builder: tap the organisms in the order energy flows, from the producer to the top predator. */
const HABS=['Meadow','Pond','Ocean','Savannah','Woodland'],FRINGE={Meadow:'#3d9b45',Pond:'#2f7d4f',Ocean:'#1f8f7a',Savannah:'#b08a2e',Woodland:'#3f8a4a'},ROLE=['Producer','Primary consumer','Secondary consumer','Tertiary consumer','Quaternary consumer'];
const CHAINS=[['Meadow','Grass|grass|#4caf50','Grasshopper|bug|#8bc34a','Shrew|beast|#8d6e63','Owl|bird|#a1887f'],['Meadow','Clover|leaf|#43a047','Rabbit|beast|#bcaaa4','Fox|beast|#ef6c00'],['Meadow','Grass|grass|#4caf50','Vole|beast|#795548','Kestrel|bird|#c0763a'],
 ['Pond','Pondweed|weed|#2e9e5b','Tadpole|fish|#37474f','Diving beetle|bug|#5d4037','Perch|fish|#7cb342','Heron|bird|#90a4ae'],['Pond','Algae|dots|#66bb6a','Water flea|bug|#90a4ae','Stickleback|fish|#5c9ead','Pike|fish|#558b2f'],
 ['Ocean','Phytoplankton|dots|#26a69a','Zooplankton|bug|#f48fb1','Herring|fish|#78909c','Seal|seal|#757575','Orca|fish|#263238'],['Ocean','Kelp|weed|#8d7b2a','Sea urchin|urchin|#7e57c2','Sea otter|beast|#6d4c41'],
 ['Savannah','Grass|grass|#4caf50','Zebra|beast|#b0bec5','Lion|beast|#e0a93b'],['Savannah','Acacia tree|tree|#7cb342','Giraffe|giraffe|#e6b422','Lion|beast|#e0a93b'],['Savannah','Grass|grass|#4caf50','Gazelle|beast|#d7a86e','Cheetah|beast|#f0c060'],
 ['Woodland','Oak leaves|leaf|#558b2f','Caterpillar|bug|#9ccc65','Blue tit|bird|#42a5f5','Sparrowhawk|bird|#8d8d8d'],['Woodland','Oak tree|tree|#33691e','Wood mouse|beast|#a1887f','Tawny owl|bird|#8d6e63']]
 .map(c=>({hab:c[0],org:c.slice(1).map(o=>{const[n,t,col]=o.split('|');return{n,t,c:col}})}));
const slotX=(n,j)=>W/2+(j-(n-1)/2)*172,rowX=(n,j)=>W/2+(j-(n-1)/2)*152;
const nextChain=G=>{const s=G.s,max=G.level<2?3:G.level<3?4:5;let c;
 for(let k=0;k<5&&!c;k++){const l=CHAINS.filter(x=>x.hab===HABS[(s.hi+k)%5]&&x.org.length<=max&&x!==s.chain);if(l.length){c=G.pick(l);s.hi=(s.hi+k+1)%5}}
 s.chain=c;s.step=0;s.phase='build';s.tmax=s.t=Math.max(7,15-G.level*.8)+c.org.length;
 const list=c.org.map((o,i)=>({o,i}));
 /* from level 3 a visitor from a very different habitat joins as a decoy: sea animals on land, savannah animals in water */
 if(G.level>=3){const water=c.hab==='Pond'||c.hab==='Ocean';list.push({o:G.pick(CHAINS.filter(x=>x.hab===(water?'Savannah':'Ocean')).flatMap(x=>x.org.slice(1))),i:-1})}
 s.toks=G.shuffle(list).map((t,j,a)=>({...t,x:W/2,y:-60,tx:rowX(a.length,j),ty:215,ph:j*1.3}))};
const icon=(G,ctx,t,c,x,y,sc)=>{ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.lineCap='round';ctx.fillStyle=ctx.strokeStyle=c;
 if(t==='grass'){ctx.lineWidth=5;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*5,24);ctx.quadraticCurveTo(i*8,0,i*13+Math.sin(G.t*2+i)*3,-24+Math.abs(i)*6);ctx.stroke()}}
 else if(t==='leaf'){ctx.beginPath();ctx.moveTo(-24,18);ctx.quadraticCurveTo(-22,-22,24,-20);ctx.quadraticCurveTo(22,20,-24,18);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-24,18);ctx.lineTo(16,-14);ctx.stroke()}
 else if(t==='tree'){ctx.fillStyle='#8a5a34';ctx.fillRect(-5,0,10,26);for(const[a,b,r]of[[-14,-6,15],[13,-8,16],[0,-18,17]])G.circle(ctx,a,b,r,c)}
 else if(t==='weed'){ctx.lineWidth=6;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*14,26);for(let k=1;k<=5;k++)ctx.lineTo(i*14+Math.sin(k*1.3+G.t*2+i)*6,26-k*10);ctx.stroke()}}
 else if(t==='dots'){for(let i=0;i<8;i++)G.circle(ctx,Math.cos(i*2.4)*(6+i*2.4),Math.sin(i*2.4)*(6+i*2.4),4+i%3*2,c)}
 else if(t==='bug'){ctx.lineWidth=2.5;ctx.strokeStyle='rgba(20,30,40,.75)';for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*9-6,-18);ctx.lineTo(i*9,0);ctx.lineTo(i*9-6,18);ctx.stroke()}ctx.beginPath();ctx.moveTo(20,-4);ctx.lineTo(30,-16);ctx.moveTo(20,4);ctx.lineTo(30,16);ctx.stroke();ell(ctx,-2,0,20,11,c);ell(ctx,19,0,8,8,c);G.circle(ctx,21,-3,2,'#111')}
 else if(t==='fish'){ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(-32,-13);ctx.lineTo(-32,13);ctx.fill();ell(ctx,2,0,24,12,c);ell(ctx,4,5,16,5,'rgba(255,255,255,.45)');G.circle(ctx,16,-3,2.5,'#111')}
 else if(t==='bird'){ctx.beginPath();ctx.moveTo(-14,4);ctx.lineTo(-32,14);ctx.lineTo(-30,0);ctx.fill();ell(ctx,-2,4,19,13,c);G.circle(ctx,14,-10,10,c);ell(ctx,-5,5,11,7,'rgba(0,0,0,.22)',-.3);ctx.fillStyle='#f2a93b';ctx.beginPath();ctx.moveTo(22,-12);ctx.lineTo(33,-8);ctx.lineTo(22,-5);ctx.fill();G.circle(ctx,16,-12,2.2,'#111');ctx.strokeStyle='#f2a93b';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-4,16);ctx.lineTo(-4,25);ctx.moveTo(4,16);ctx.lineTo(4,25);ctx.stroke()}
 else if(t==='seal'){ctx.beginPath();ctx.moveTo(-30,8);ctx.quadraticCurveTo(-6,-16,18,-12);ctx.quadraticCurveTo(30,-10,26,2);ctx.quadraticCurveTo(0,20,-30,8);ctx.fill();ctx.beginPath();ctx.moveTo(-28,8);ctx.lineTo(-38,0);ctx.lineTo(-36,16);ctx.fill();ell(ctx,2,14,9,4,c,.4);G.circle(ctx,20,-6,2.2,'#111')}
 else if(t==='urchin'){ctx.lineWidth=3;for(let i=0;i<14;i++){const q=i/14*TAU;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(q)*26,Math.sin(q)*26);ctx.stroke()}G.circle(ctx,0,0,14,c)}
 else{const nk=t==='giraffe'?22:0;ctx.lineWidth=5;for(const lx of[-14,-7,8,15]){ctx.beginPath();ctx.moveTo(lx,6);ctx.lineTo(lx,24);ctx.stroke()}ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-20,0);ctx.quadraticCurveTo(-32,-2,-30,10);ctx.stroke();
  if(nk){ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(22,-nk-6);ctx.stroke()}
  ell(ctx,-2,2,21,12,c);G.circle(ctx,22,-8-nk,9,c);for(const e of[15,22]){ctx.beginPath();ctx.moveTo(e,-13-nk);ctx.lineTo(e+2,-24-nk);ctx.lineTo(e+7,-14-nk);ctx.fill()}G.circle(ctx,25,-10-nk,2.2,'#111')}
 ctx.restore()};
const habitat=(G,ctx,h)=>{const t=G.t;
 if(h==='Meadow'){G.bg(ctx,'#7cc8ff','#d8f5c0');G.glow(ctx,'#fff3a6',30);G.circle(ctx,820,140,44,'#fff3a6');G.noglow(ctx);for(let i=0;i<3;i++){const x=(i*360+t*14)%1100-80;ell(ctx,x,150+i*26,60,20,'rgba(255,255,255,.85)');ell(ctx,x+40,160+i*26,46,16,'rgba(255,255,255,.85)')}ell(ctx,260,400,440,130,'#7ccf6a');ell(ctx,760,420,460,140,'#5fbf5a')}
 else if(h==='Pond'){G.bg(ctx,'#a9defc','#dff3e6');ctx.fillStyle=lg(ctx,250,H,'#3fa7b5','#12525f');ctx.fillRect(0,250,W,H);for(let i=0;i<6;i++){ell(ctx,90+i*170,280+(i%2)*34+Math.sin(t+i)*3,44,13,'#4caf50');ell(ctx,60+i*150,262+Math.sin(t*1.5+i)*2,50,2,'rgba(255,255,255,.35)')}}
 else if(h==='Ocean'){G.bg(ctx,'#1479c9','#031c3a');ctx.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<5;i++){const x=80+i*200+Math.sin(t*.5+i)*30;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+70,0);ctx.lineTo(x+240,H);ctx.lineTo(x+60,H);ctx.fill()}G.drift(ctx,40,'rgba(255,255,255,.5)',30,-1)}
 else if(h==='Savannah'){G.bg(ctx,'#ff9f43','#ffe6a1');G.glow(ctx,'#fff1b8',40);G.circle(ctx,720,250,80,'#fff1b8');G.noglow(ctx);ctx.fillStyle=lg(ctx,300,H,'#d9b24a','#a37a25');ctx.fillRect(0,300,W,H);for(const[x,k]of[[190,1],[850,.6]]){ctx.fillStyle='#4a3520';ctx.fillRect(x-6*k,300-120*k,12*k,120*k);ell(ctx,x,300-128*k,110*k,26*k,'#4a5d23')}}
 else{G.bg(ctx,'#2f6b45','#0f2a1c');for(let i=0;i<7;i++){ctx.fillStyle=i%2?'#3b2a1c':'#4a3625';ctx.fillRect(30+i*150,0,34+i%3*10,H)}for(let i=0;i<9;i++)ell(ctx,i*120,20+i%2*24,90,46,'rgba(40,110,60,.9)');ctx.fillStyle='rgba(255,255,200,.07)';for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(200+i*260,0);ctx.lineTo(260+i*260,0);ctx.lineTo(140+i*260,H);ctx.lineTo(40+i*260,H);ctx.fill()}G.drift(ctx,30,'rgba(220,255,180,.5)',12)}
 ctx.strokeStyle=FRINGE[h];ctx.lineWidth=5;ctx.lineCap='round';for(let x=10;x<W;x+=22){const hh=26+(x*7%23);ctx.beginPath();ctx.moveTo(x,H);ctx.quadraticCurveTo(x,H-hh*.6,x+Math.sin(t*1.8+x*.05)*9,H-hh);ctx.stroke()}};
SPARK.add({id:'food-chain',subject:'bio',title:'Food Chain Builder',skill:'Food chains: producers, consumers and the direction of energy flow',stars:[200,1000,2500],
 how:'Tap the organisms in the order that energy flows: start with the producer (the plant or alga), then what eats it, and so on up to the top predator. Each arrow means "is eaten by". Beat the timer. Later a visitor from the wrong habitat tries to trick you, and speed rounds ask you to tap the producer or a consumer.',
 init(G){G.s={hi:0,chain:null,done:0,toks:[]};nextChain(G)},
 update(G,dt){const s=G.s,n=s.chain.org.length,k=Math.min(1,dt*8);
  s.toks.forEach(t=>{t.x=G.lerp(t.x,t.tx,k);t.y=G.lerp(t.y,t.ty,k)});
  const tok=G.tap&&s.toks.find(t=>!t.placed&&!t.no&&G.dist(G.tap.x,G.tap.y,t.x,t.y)<56);
  if(s.phase==='build'){s.t-=dt;
   if(tok&&tok.i===s.step){tok.placed=1;tok.tx=slotX(n,s.step);tok.ty=405;s.toks.forEach(t=>t.no=0);G.good(tok.x,tok.y,10);G.float(ROLE[s.step],tok.tx,338,'#b8f2a6');
    if(++s.step===n){s.phase='done';s.pt=1.7;G.burst(W/2,405,'#b8f2a6',30,320);if(++s.done%2===0)G.levelUp();else G.sfx('win')}}
   else if(tok){tok.no=1;G.bad(tok.x,tok.y);G.float(tok.i<0?'Wrong habitat!':'Not the next link',tok.x,tok.y-60,'#ff8a8a')}
   else if(s.t<=0){G.bad(W/2,300);G.float('Out of time',W/2,260,'#ff8a8a');if(!G.done)nextChain(G)}}
  else if(s.phase==='done'){s.pt-=dt;if(s.pt<=0){if(G.level<2)return nextChain(G);
    /* speed round: the same organisms jump back up and one question is asked */
    s.phase='quiz';s.t=s.tmax=Math.max(3,6-G.level*.25);s.q=G.pick([['the producer',i=>i===0],['a primary consumer',i=>i===1],['a secondary consumer',i=>i===2],['the top predator',i=>i===n-1]]);
    const pos=G.shuffle(s.toks.map((t,j)=>j));s.toks.forEach((t,j)=>{t.placed=t.no=0;t.tx=rowX(s.toks.length,pos[j]);t.ty=215})}}
  else{s.t-=dt;
   if(tok&&s.q[1](tok.i)){G.good(tok.x,tok.y,15);nextChain(G)}
   else if(tok){tok.no=1;G.bad(tok.x,tok.y)}
   else if(s.t<=0){G.miss(W/2,300);nextChain(G)}}},
 draw(G,ctx){const s=G.s,c=s.chain,n=c.org.length;habitat(G,ctx,c.hab);
  /* the chain tray: one slot per link, arrows light up as the chain grows */
  G.rr(ctx,50,338,860,152,24);ctx.fillStyle='rgba(8,20,30,.66)';ctx.fill();
  for(let j=0;j<n;j++){const x=slotX(n,j);ctx.setLineDash([8,8]);G.circle(ctx,x,405,52,null,'rgba(255,255,255,.4)',3);ctx.setLineDash([]);
   if(j<n-1){const on=s.phase==='done'||(s.phase==='build'&&s.step>j+1),x0=x+58,x1=slotX(n,j+1)-58;ctx.strokeStyle=ctx.fillStyle=on?'#ffe66d':'rgba(255,255,255,.22)';ctx.lineWidth=6;ctx.lineCap='round';if(on)G.glow(ctx,'#ffe66d',14);
    ctx.beginPath();ctx.moveTo(x0,405);ctx.lineTo(x1-8,405);ctx.stroke();ctx.beginPath();ctx.moveTo(x1+4,405);ctx.lineTo(x1-12,394);ctx.lineTo(x1-12,416);ctx.fill();G.noglow(ctx);
    if(on)for(let k=0;k<3;k++)G.circle(ctx,x0+((G.t*.8+k/3)%1)*(x1-x0-12),405,4,'#fff')}}
  G.text(ctx,'Each arrow means "is eaten by": energy flows along it',W/2,514,{size:18,stroke:'rgba(0,0,0,.65)'});
  s.toks.forEach(t=>{const y=t.y+(t.placed?0:Math.sin(G.t*2.2+t.ph)*5);ctx.globalAlpha=t.no?.4:1;G.glow(ctx,'rgba(0,0,0,.45)',14);G.circle(ctx,t.x,y,50,rg(ctx,t.x,y,50,'#ffffff','#cfe6dc'));G.noglow(ctx);G.circle(ctx,t.x,y,50,null,t.placed?'#ffe66d':'#1f3b4d',4);
   icon(G,ctx,t.o.t,t.o.c,t.x,y,1.15);G.text(ctx,t.o.n,t.x,y+66,{size:18,stroke:'rgba(0,0,0,.8)'});ctx.globalAlpha=1});
  sign(G,ctx,s.phase==='quiz'?'Speed round: tap '+s.q[0]:s.phase==='done'?'Chain complete: energy flows!':s.step?c.hab+': what eats the '+c.org[s.step-1].n.toLowerCase()+'?':c.hab+': tap the producer to start the chain',s.phase==='quiz'?'#7df9ff':'#ffe66d',640);
  if(s.phase!=='done')meter(G,ctx,330,G.top+62,300,10,s.t/s.tmax,s.t<3?'#ff6b6b':'#b8f2a6')}});

/* Body Builder: drag each organ to its place in the body, or name its organ system. */
const SYS=['Nervous','Respiratory','Circulatory','Digestive','Excretory','Skeletal'],BS=.86;
const ORG=[['Brain',0,'controls the body',[[480,104]]],['Trachea',1,'carries air to the lungs',[[480,172]]],['Lungs',1,'gas exchange',[[440,222],[520,222]]],['Heart',2,'pumps blood around the body',[[484,238]]],['Liver',3,'makes bile',[[452,286]]],['Stomach',3,'churns food with acid',[[512,288]]],
 ['Kidneys',4,'filter the blood',[[446,330],[514,330]]],['Small intestine',3,'absorbs nutrients',[[480,372]]],['Large intestine',3,'absorbs water',[[428,366],[532,366]]],['Bladder',4,'stores urine',[[480,420]]],['Thigh bone',5,'supports the body',[[440,482]]]]
 .map(([n,sys,f,z])=>({n,sys,f,z:z.map(([x,y])=>[480+(x-480)*BS,y*BS+74]),cx:480+(z.reduce((a,p)=>a+p[0],0)/z.length-480)*BS,cy:z[0][1]*BS+74}));
const organ=(G,ctx,i,x,y,sc)=>{ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.lineCap=ctx.lineJoin='round';
 if(i===0){ell(ctx,0,0,31,25,rg(ctx,0,0,31,'#ffc4d8','#e0789f'));ctx.strokeStyle='rgba(140,40,80,.6)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(0,24);for(const d of[-1,1]){ctx.moveTo(d*8,-14);ctx.quadraticCurveTo(d*20,-12,d*14,-2);ctx.quadraticCurveTo(d*8,8,d*22,10)}ctx.stroke()}
 else if(i===1){G.rr(ctx,-8,-24,16,48,7);ctx.fillStyle='#bfe6f5';ctx.fill();ctx.strokeStyle='#6aa9c4';ctx.lineWidth=2.5;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(-8,k*9);ctx.lineTo(8,k*9);ctx.stroke()}}
 else if(i===2){ctx.strokeStyle='#bfe6f5';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-26,-6);ctx.lineTo(0,-26);ctx.lineTo(26,-6);ctx.stroke();for(const d of[-1,1])ell(ctx,d*40,4,21,33,rg(ctx,d*40,4,33,'#ffc0c8','#e8697c'),d*.12)}
 else if(i===3){ctx.strokeStyle='#c81e3a';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(2,-8);ctx.lineTo(7,-23);ctx.stroke();ctx.fillStyle=rg(ctx,0,0,22,'#ff9a9a','#c81e3a');ctx.beginPath();ctx.moveTo(0,19);ctx.bezierCurveTo(-30,-2,-13,-24,0,-9);ctx.bezierCurveTo(13,-24,30,-2,0,19);ctx.fill()}
 else if(i===4){ctx.fillStyle=rg(ctx,0,0,34,'#d0705a','#8a3320');ctx.beginPath();ctx.moveTo(-32,-8);ctx.quadraticCurveTo(0,-24,30,-10);ctx.quadraticCurveTo(26,10,-4,12);ctx.quadraticCurveTo(-30,18,-32,-8);ctx.fill()}
 else if(i===5){ctx.fillStyle=rg(ctx,0,0,26,'#ffd0a8','#e8875a');ctx.beginPath();ctx.moveTo(-8,-24);ctx.quadraticCurveTo(24,-24,20,4);ctx.quadraticCurveTo(14,26,-12,20);ctx.quadraticCurveTo(-24,14,-10,6);ctx.quadraticCurveTo(0,-2,-8,-24);ctx.fill()}
 else if(i===6){for(const d of[-1,1]){ell(ctx,d*34,0,11,17,rg(ctx,d*34,0,17,'#d9667a','#8a2a3c'));G.circle(ctx,d*27,0,4,'#f2c0c8')}}
 else if(i===7){ctx.strokeStyle='#f5a3b8';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-22,-17);for(let k=0;k<4;k++){const yy=-17+k*11,d=k%2?-1:1;ctx.lineTo(d*22,yy);if(k<3)ctx.quadraticCurveTo(d*30,yy+5.5,d*22,yy+11)}ctx.stroke()}
 else if(i===8){ctx.strokeStyle='#d99273';ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(-52,32);ctx.lineTo(-52,-16);ctx.quadraticCurveTo(-52,-27,-40,-27);ctx.lineTo(40,-27);ctx.quadraticCurveTo(52,-27,52,-16);ctx.lineTo(52,30);ctx.quadraticCurveTo(50,42,30,40);ctx.stroke()}
 else if(i===9){ctx.fillStyle='#e8b830';ctx.fillRect(-3,10,6,11);ell(ctx,0,0,16,14,rg(ctx,0,0,16,'#fff2a8','#e8b830'))}
 else{ctx.strokeStyle='#f4f1e4';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(0,30);ctx.stroke();for(const[a,b]of[[-6,-34],[6,-34],[-6,34],[6,34]])G.circle(ctx,a,b,7,'#f4f1e4')}
 ctx.restore()};
const bodyRound=G=>{const s=G.s;s.placed=ORG.map(()=>0);s.queue=G.shuffle(ORG.map((o,i)=>i));s.card=null};
const bodyPlace=(G,i)=>{const s=G.s,o=ORG[i];s.placed[i]=1;s.card=null;s.snap=i;s.snapT=.7;s.fact=o.n+': '+o.f;s.factT=3.5;G.good(o.cx,o.cy,10);G.burst(o.cx,o.cy,'#7df9ff',14);G.float(s.fact,480,Math.max(150,o.cy-44),'#b8f2a6');
 if(s.placed.every(Boolean)){s.pulse=1.9;G.good(480,300,50);G.float('Body complete!',480,250,'#ffe66d');G.levelUp()}};
SPARK.add({id:'organ-sort',subject:'bio',title:'Body Builder',skill:'Organs and organ systems: where they are and what they do',stars:[200,900,2000],
 how:'An organ card slides in. Press on it, drag it to the glowing spot where it belongs in the body, and let go. Some cards ask a question instead: tap the organ system the organ belongs to. Each card has a timer. Fill the whole body for a bonus, then do it again, faster.',
 init(G){G.s={n:0,pulse:0,snap:-1,snapT:0,fact:'',factT:0};bodyRound(G)},
 update(G,dt){const s=G.s,c=s.card;s.snapT-=dt;s.factT-=dt;
  if(s.pulse>0){s.pulse-=dt;if(s.pulse<=0)bodyRound(G);return}
  if(!c){const i=s.queue.pop(),o=ORG[i],side=s.n%2,tm=Math.max(3.5,10.5-G.level*1.1);
   s.card={i,sys:s.n++%3===2,x:side?W+110:-110,y:290,tx:side?830:130,t:tm,tm,no:[],opts:G.shuffle([o.sys,...G.shuffle([0,1,2,3,4,5].filter(k=>k!==o.sys)).slice(0,3)])};return}
  c.t-=dt;
  if(c.drag){c.x=G.pointer.x;c.y=G.pointer.y;c.held+=dt;
   if(!G.pointer.down&&!G.tap){c.drag=0;const o=ORG[c.i],near=(q,r)=>q.z.some(z=>Math.hypot(c.x-z[0],c.y-z[1])<r);
    /* a release straight after the press is a stray tap, not an answer */
    if(c.held>.15){if(near(o,38))return bodyPlace(G,c.i);if(ORG.some(q=>q!==o&&near(q,30))){G.bad(c.x,c.y);G.float('Not there!',c.x,c.y-40,'#ff8a8a')}}}}
  else{const k=Math.min(1,dt*7);c.x=G.lerp(c.x,c.tx,k);c.y=G.lerp(c.y,290,k);if(!c.sys&&G.tap&&Math.abs(G.tap.x-c.x)<85&&Math.abs(G.tap.y-c.y)<85){c.drag=1;c.held=0}
   if(c.t<=0){G.miss(c.tx,290);s.queue.unshift(c.i);s.card=null}}},
 draw(G,ctx){const s=G.s,c=s.card,pulse=s.pulse>0;
  /* a body scanner: grid, sweeping beam, drifting specks */
  G.bg(ctx,'#0e3140','#06131c');ctx.strokeStyle='rgba(125,249,255,.07)';ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=W;x+=40){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=20;y<=H;y+=40){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();G.drift(ctx,24,'rgba(125,249,255,.35)',10,-1);
  ctx.save();ctx.translate(480,74);ctx.scale(BS,BS);
  const parts=()=>{ctx.beginPath();ctx.arc(0,104,40,0,TAU);ctx.fill();ctx.fillRect(-15,138,30,30);ctx.beginPath();ctx.moveTo(-92,182);ctx.quadraticCurveTo(-94,160,-66,160);ctx.lineTo(66,160);ctx.quadraticCurveTo(94,160,92,182);ctx.lineTo(74,320);ctx.lineTo(80,440);ctx.lineTo(-80,440);ctx.lineTo(-74,320);ctx.closePath();ctx.fill();
   for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(d*76,164);ctx.lineTo(d*100,172);ctx.lineTo(d*128,384);ctx.quadraticCurveTo(d*118,404,d*104,388);ctx.lineTo(d*84,236);ctx.closePath();ctx.fill();ctx.fillRect(d*42-34,420,68,140)}};
  ctx.fillStyle=lg(ctx,60,540,'#3aa0b8','#1c5d72');G.glow(ctx,pulse?'#b8f2a6':'#7df9ff',pulse?26+Math.sin(G.t*14)*14:22);parts();G.noglow(ctx);parts();ctx.restore();
  ctx.fillStyle='rgba(125,249,255,.14)';ctx.fillRect(370,120+(G.t*90)%420,220,5);
  ORG.forEach((o,i)=>{if(s.placed[i]){if(s.snap===i&&s.snapT>0)G.glow(ctx,'#fff',34);organ(G,ctx,i,o.cx,o.cy,BS);G.noglow(ctx)}
   else o.z.forEach(z=>G.circle(ctx,z[0],z[1],10+Math.sin(G.t*4+z[1])*2,'rgba(125,249,255,.22)','rgba(125,249,255,'+(c&&c.drag?.95:.5)+')',2))});
  if(c){const o=ORG[c.i];
   if(c.drag){G.glow(ctx,'#fff',24);organ(G,ctx,c.i,c.x,c.y,BS);G.noglow(ctx);G.text(ctx,o.n,c.x,c.y-56,{size:20,stroke:'rgba(0,0,0,.7)'})}
   else{G.glow(ctx,'rgba(0,0,0,.45)',16);G.rr(ctx,c.x-85,c.y-85,170,170,20);ctx.fillStyle=lg(ctx,c.y-85,c.y+85,'#2a6077','#123646');ctx.fill();G.noglow(ctx);ctx.strokeStyle='#7df9ff';ctx.lineWidth=3;ctx.stroke();
    organ(G,ctx,c.i,c.x,c.y-14+Math.sin(G.t*3)*3,1.15);G.text(ctx,o.n,c.x,c.y+62,{size:20});meter(G,ctx,c.x-75,c.y+94,150,10,c.t/c.tm,c.t<2?'#ff6b6b':'#ffd166')}
   sign(G,ctx,c.sys?'Which organ system? '+o.n:'Drag to its place in the body: '+o.n,c.sys?'#7df9ff':'#ffe66d',600);
   if(c.sys&&!G.done){const r=G.choices(ctx,c.opts.map(k=>SYS[k]),{y:H-88,h:62,size:22,colors:['#ffd166','#7bdff2','#b8f2a6','#f7aef8'].map((col,j)=>c.no[j]?'#5a6072':col)});
    if(r>=0&&!c.no[r]){if(c.opts[r]===o.sys)bodyPlace(G,c.i);else{c.no[r]=1;G.bad(c.tx,290);G.float('Not that system',c.tx,230,'#ff8a8a')}}}}
  else sign(G,ctx,pulse?'Body complete! Next round is faster':'Get ready',  '#b8f2a6',600);
  if(s.factT>0)G.text(ctx,s.fact,24,412,{size:18,align:'left',color:'#b8f2a6',stroke:'rgba(0,0,0,.6)'});
  G.text(ctx,'Placed '+s.placed.filter(Boolean).length+' of '+ORG.length,W-24,412,{size:18,align:'right',stroke:'rgba(0,0,0,.6)'})}});

/* Sunlight Garden: move the plant to catch light, carbon dioxide and water; dodge everything else. */
const NEED={light:4,co2:6,h2o:6},OOPS={o2:'Oxygen is a product!',smoke:'Smoke!',salt:'Salt!',snow:'Too cold!'},LAB={light:'light',co2:'CO2',h2o:'H2O',o2:'O2',smoke:'smoke',salt:'salt',snow:'ice'},PIP={light:'#ffe66d',co2:'#c9d1da',h2o:'#6fc3ff'};
/* a chemical formula with its digits drawn as subscripts */
const chem=(G,ctx,str,x,y,size=20)=>{const o={size,stroke:'rgba(0,0,0,.65)',strokeW:4};if(!/\d/.test(str))return G.text(ctx,str,x,y,o);
 const ws=[...str].map(ch=>ch<'A'?size*.44:size*.76);let cx=x-ws.reduce((a,b)=>a+b,0)/2;[...str].forEach((ch,i)=>{const d=ch<'A';G.text(ctx,ch,cx+ws[i]/2,y+(d?size*.26:0),{...o,size:d?size*.7:size});cx+=ws[i]})};
const thing=(G,ctx,k,x,y,ph)=>{ctx.save();ctx.translate(x,y);ctx.lineCap='round';
 if(k==='light'){G.glow(ctx,'#ffe66d',22);ctx.rotate(G.t*2+ph);ctx.strokeStyle='#fff3a6';ctx.lineWidth=4;for(let i=0;i<8;i++){const q=i/8*TAU;ctx.beginPath();ctx.moveTo(Math.cos(q)*15,Math.sin(q)*15);ctx.lineTo(Math.cos(q)*23,Math.sin(q)*23);ctx.stroke()}G.circle(ctx,0,0,12,rg(ctx,0,0,12,'#fff','#ffc93c'));G.noglow(ctx)}
 else if(k==='co2'||k==='o2'){const d=k==='co2'?20:11;ctx.rotate(Math.sin(G.t*2+ph)*.4);ctx.strokeStyle='#fff';ctx.lineWidth=3;for(const o of[-4,4]){ctx.beginPath();ctx.moveTo(-d,o);ctx.lineTo(d,o);ctx.stroke()}for(const sg of[-1,1])G.circle(ctx,sg*d,0,11,rg(ctx,sg*d,0,11,'#ff9a9a','#d62839'));if(k==='co2')G.circle(ctx,0,0,10,rg(ctx,0,0,10,'#aab3bd','#3d444d'))}
 else if(k==='h2o'){G.glow(ctx,'#6fc3ff',10);ctx.fillStyle=rg(ctx,0,4,16,'#e2f6ff','#2f8fe0');ctx.beginPath();ctx.moveTo(0,-20);ctx.quadraticCurveTo(16,2,10.8,11.2);ctx.arc(0,6,12,.45,Math.PI-.45);ctx.quadraticCurveTo(-16,2,0,-20);ctx.fill();G.noglow(ctx)}
 else if(k==='smoke'){for(const[a,b,r]of[[-10,4,11],[6,6,12],[0,-6,12],[13,-4,8]])G.circle(ctx,a+Math.sin(G.t*3+ph+a)*1.5,b,r,'rgba(104,106,116,.94)')}
 else if(k==='salt'){ctx.rotate(.5+Math.sin(G.t+ph)*.3);ctx.fillStyle='#f4f6fa';ctx.fillRect(-11,-11,22,22);ctx.fillStyle='rgba(120,140,170,.45)';ctx.fillRect(-11,3,22,8);ctx.strokeStyle='#9fb0c8';ctx.lineWidth=2;ctx.strokeRect(-11,-11,22,22)}
 else{ctx.rotate(G.t+ph);ctx.strokeStyle='#e8f6ff';ctx.lineWidth=3;for(let i=0;i<6;i++){ctx.rotate(TAU/6);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-17);ctx.moveTo(0,-10);ctx.lineTo(-5,-15);ctx.moveTo(0,-10);ctx.lineTo(5,-15);ctx.stroke()}}
 ctx.restore()};
SPARK.add({id:'photo-garden',subject:'bio',title:'Sunlight Garden',skill:'Photosynthesis: carbon dioxide + water make glucose + oxygen, using light',stars:[300,1500,3500],
 how:'Slide the plant left and right with your mouse or finger (or the arrow keys). Catch what photosynthesis needs: light, carbon dioxide (CO2) and water (H2O). Do not catch oxygen, smoke, salt or ice. Fill the recipe to make glucose: the plant grows and gives off oxygen. At night there is no light, so carbon dioxide cannot be used.',
 init(G){G.s={x:W/2,items:[],spawn:.3,have:{light:0,co2:0,h2o:0},glu:0,hgt:70,cyc:0,dark:0,night:false,bub:[]}},
 update(G,dt){const s=G.s,L=G.level;
  if(G.keys.left||G.keys.right)s.x+=(G.keys.right?1:-1)*560*dt;else s.x=G.lerp(s.x,G.pointer.x,Math.min(1,dt*10));s.x=G.clamp(s.x,70,W-70);
  /* from level 3 night falls for 8 seconds in every 26 */
  if(L>=3)s.cyc+=dt;const night=s.night=s.cyc%26>18;s.dark=G.lerp(s.dark,night?1:0,Math.min(1,dt*2));
  s.hgt=G.lerp(s.hgt,70+Math.min(s.glu,6)*22,Math.min(1,dt*3));const cy=490-s.hgt;
  s.spawn-=dt;if(s.spawn<=0){s.spawn=Math.max(.36,.72-L*.035);
   /* useful items the recipe still needs fall more often; oxygen is left out at night, when the plant takes it in for respiration */
   const good=(night?['co2','h2o']:['light','co2','h2o']).flatMap(k=>Array(1+NEED[k]-s.have[k]).fill(k)),bad=night?['smoke','salt','snow']:['o2','smoke','salt','snow'].slice(0,1+L);
   s.items.push({k:Math.random()<.68?G.pick(good):G.pick(bad),x:G.rnd(50,W-50),y:G.top-24,vy:G.rnd(105,135)+L*13,ph:G.rnd(0,6)})}
  for(const it of s.items){it.y+=it.vy*dt;
   if(Math.abs(it.y-cy)<16&&Math.abs(it.x-s.x)<66){it.dead=1;
    if(!(it.k in NEED)){G.bad(it.x,cy);G.float(OOPS[it.k],G.clamp(it.x,140,820),cy-34,'#ff8a8a')}
    else if(night&&it.k==='co2'){G.float('No light: no photosynthesis',G.clamp(it.x,200,760),cy-20,'#c9d6e3');G.sfx('tick')}
    else{s.have[it.k]=Math.min(NEED[it.k],s.have[it.k]+1);G.good(it.x,cy,10);
     if(Object.keys(NEED).every(k=>s.have[k]>=NEED[k])){s.have={light:0,co2:0,h2o:0};s.glu++;for(let i=0;i<6;i++)s.bub.push({x:s.x+G.rnd(-50,50),y:cy-G.rnd(0,30),vy:G.rnd(60,110),ph:G.rnd(0,6)});
      G.float('Glucose made! Oxygen released',G.clamp(s.x,220,740),cy-64,'#b8f2a6');G.burst(s.x,cy,'#b8f2a6',26,300);G.levelUp()}}}
   else if(it.y>486){it.dead=1;G.burst(it.x,488,'rgba(255,255,255,.5)',4,80)}}
  s.items=s.items.filter(it=>!it.dead);
  s.bub.forEach(b=>{b.y-=b.vy*dt;b.x+=Math.sin(G.t*3+b.ph)*20*dt});s.bub=s.bub.filter(b=>b.y>170)},
 draw(G,ctx){const s=G.s,cy=490-s.hgt,sway=Math.sin(G.t*1.6)*6;
  /* sky: day and night are cross-faded */
  G.bg(ctx,'#6ec3ff','#d9f2ff');
  if(s.dark>.01){ctx.globalAlpha=s.dark;G.bg(ctx,'#0a1238','#2b356a');G.drift(ctx,50,'#fff',2);G.circle(ctx,160,170,30,'#f4f1d0');G.circle(ctx,174,162,26,'#101a44');ctx.globalAlpha=1}
  ctx.globalAlpha=1-s.dark;ctx.save();ctx.translate(810,170);ctx.rotate(G.t*.3);ctx.strokeStyle='rgba(255,236,150,.7)';ctx.lineWidth=6;ctx.lineCap='round';for(let i=0;i<12;i++){ctx.rotate(TAU/12);ctx.beginPath();ctx.moveTo(52,0);ctx.lineTo(70+Math.sin(G.t*3+i)*6,0);ctx.stroke()}ctx.restore();
  G.glow(ctx,'#ffe66d',40);G.circle(ctx,810,170,42,rg(ctx,810,170,42,'#fff','#ffd23f'));G.noglow(ctx);
  for(let i=0;i<3;i++){const x=(i*380+G.t*12)%1120-80;ell(ctx,x,190+i*34,64,20,'rgba(255,255,255,.85)');ell(ctx,x+44,200+i*34,48,16,'rgba(255,255,255,.85)')}ctx.globalAlpha=1;
  ell(ctx,240,500,430,110,'#7ed07a');ell(ctx,770,512,470,120,'#5dbb63');
  ctx.fillStyle=lg(ctx,488,H,'#7a4f2a','#3d2613');ctx.fillRect(0,488,W,52);ctx.strokeStyle='#3d9b45';ctx.lineWidth=4;ctx.lineCap='round';for(let x=8;x<W;x+=18){ctx.beginPath();ctx.moveTo(x,490);ctx.lineTo(x+Math.sin(G.t*2+x*.07)*4,478-(x*5%9));ctx.stroke()}
  /* the plant: roots, stem, a leaf for each glucose, then flowers, and the collector leaf on top */
  ctx.strokeStyle='#c9a77a';ctx.lineWidth=3;for(const d of[-1,0,1]){ctx.beginPath();ctx.moveTo(s.x,492);ctx.quadraticCurveTo(s.x+d*14,508,s.x+d*26,528);ctx.stroke()}
  ctx.strokeStyle='#3f9d4b';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(s.x,492);ctx.quadraticCurveTo(s.x-sway,490-s.hgt/2,s.x,cy+8);ctx.stroke();
  const nl=Math.floor((s.hgt-40)/22);for(let i=0;i<nl;i++){const y=468-i*22,d=i%2?1:-1,lx=s.x+d*24-sway*.4;ell(ctx,lx,y,21,8,'#58c463',-d*.45);
   if(i<s.glu-6){for(let p=0;p<5;p++)G.circle(ctx,lx+d*20+Math.cos(p*1.257+G.t)*7,y-10+Math.sin(p*1.257+G.t)*7,5,'#ff9ecb');G.circle(ctx,lx+d*20,y-10,4,'#ffe66d')}}
  G.glow(ctx,'#b8f2a6',18*(1-s.dark));ctx.fillStyle=lg(ctx,cy-16,cy+26,'#9bea8f','#2e8b46');ctx.beginPath();ctx.moveTo(s.x-68,cy-14);ctx.quadraticCurveTo(s.x,cy+36,s.x+68,cy-14);ctx.quadraticCurveTo(s.x,cy+6,s.x-68,cy-14);ctx.fill();G.noglow(ctx);
  ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2;ctx.beginPath();for(const d of[-1,1]){ctx.moveTo(s.x,cy+14);ctx.lineTo(s.x+d*46,cy-4)}ctx.stroke();
  if(s.dark>.01){ctx.fillStyle='rgba(6,10,40,'+.42*s.dark+')';ctx.fillRect(0,0,W,H)}
  s.bub.forEach(b=>{G.circle(ctx,b.x,b.y,15,'rgba(200,240,255,.3)','rgba(255,255,255,.85)',2);chem(G,ctx,'O2',b.x,b.y,16)});
  s.items.forEach(it=>{thing(G,ctx,it.k,it.x,it.y,it.ph);chem(G,ctx,LAB[it.k],it.x,it.y+36,20)});
  G.text(ctx,'carbon dioxide + water → glucose + oxygen   (needs light and chlorophyll)',W/2,520,{size:18,color:'#ffe9c4',stroke:'rgba(0,0,0,.5)',strokeW:4});
  /* the recipe meter: what the next glucose still needs */
  G.rr(ctx,100,G.top+60,760,38,19);ctx.fillStyle='rgba(8,16,28,.72)';ctx.fill();
  [['light','Light'],['co2','CO2'],['h2o','Water']].forEach(([k,l],i)=>{const x=124+i*210;G.text(ctx,l,x,G.top+80,{size:18,align:'left',color:s.have[k]>=NEED[k]?'#b8f2a6':'#fff'});for(let j=0;j<NEED[k];j++)G.circle(ctx,x+70+j*17,G.top+79,6,j<s.have[k]?PIP[k]:'rgba(255,255,255,.18)')});
  G.text(ctx,'Glucose made: '+s.glu,842,G.top+80,{size:18,align:'right',color:'#ffe66d'});
  sign(G,ctx,s.night?'Night: no light, so the plant is only respiring':'Catch light, carbon dioxide and water',s.night?'#c9d6ff':'#ffe66d',640)}});

/* DNA Zipper: choose the partner for each base before it passes the gate. */
const ZX=430,BCOL={A:'#6fdc8c',T:'#ff7b7b',U:'#ffb347',C:'#6fb7ff',G:'#ffd84d'},DNA={A:'T',T:'A',C:'G',G:'C'};
const comp=(s,b)=>s.rna&&b==='A'?'U':DNA[b];
/* a base block: A and C carry a tab (pointed or round), T, U and G carry the matching notch, so a correct pair fits */
const baseBlock=(G,ctx,l,x,y,dir,al=1)=>{ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.scale(1,dir);const g=ctx.createLinearGradient(0,-58,0,12);g.addColorStop(0,'#fff');g.addColorStop(.3,BCOL[l]);g.addColorStop(1,BCOL[l]);ctx.fillStyle=g;
 ctx.beginPath();ctx.moveTo(-30,-58);ctx.lineTo(30,-58);ctx.lineTo(30,0);
 if(l==='A'){ctx.lineTo(14,0);ctx.lineTo(0,13);ctx.lineTo(-14,0)}else if(l==='C'){ctx.lineTo(13,0);ctx.arc(0,0,13,0,Math.PI)}else if(l==='G'){ctx.lineTo(13,0);ctx.arc(0,0,13,0,Math.PI,true)}else{ctx.lineTo(14,0);ctx.lineTo(0,-13);ctx.lineTo(-14,0)}
 ctx.lineTo(-30,0);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=2;ctx.stroke();ctx.restore();ctx.globalAlpha=al;G.text(ctx,l,x,y-dir*36,{size:30,color:'#142a23'});ctx.globalAlpha=1};
const zipAnswer=(G,i)=>{const s=G.s;if(G.done||s.mut||s.no[i])return;const cur=s.bases.find(b=>!b.p);if(cur.x>ZX+130)return;
 if(['A',s.rna?'U':'T','C','G'][i]!==comp(s,cur.b)){s.no[i]=1;return G.bad(cur.x,232)}
 cur.p=comp(s,cur.b);cur.pop=.2;s.no={};s.tw+=.7;G.good(cur.x,232,10);if(++s.pairs%10===0){G.levelUp();s.hold=1.6}
 /* now and then one finished pair is swapped for a wrong one: the player has to spot it */
 if(G.level>=2&&s.pairs%13===0&&!s.rna){const c=G.pick(s.bases.filter(b=>b.p&&b.x>60));c.real=c.p;c.p=G.pick([...'ACGT'].filter(l=>l!==DNA[c.b]));const t=Math.max(3.5,7-G.level*.3);s.mut={b:c,t,tm:t};G.sfx('level')}};
SPARK.add({id:'dna-zipper',subject:'bio',title:'DNA Zipper',skill:'DNA base pairing: A with T, C with G',stars:[300,1500,3500],
 how:'A strand of DNA slides past. For the base in the glowing frame, tap its partner before it reaches the red gate: A pairs with T, and C pairs with G (keys 1 to 4 or the letter keys work too). Look at the shapes: partners fit together. Later the sign switches to making mRNA, where A pairs with U, and sometimes you must tap a pair that does not fit.',
 init(G){const s=G.s={bases:[],pairs:0,tw:0,twist:0,rna:false,modeT:14,mut:null,no:{},hold:0};for(let i=0;i<14;i++){const b=G.pick([...'ATCG']);s.bases.push({b,x:120+i*84,p:i<5?DNA[b]:null,pop:0})}},
 update(G,dt){const s=G.s;s.twist=G.lerp(s.twist,s.tw,Math.min(1,dt*4));s.bases.forEach(b=>{if(b.pop>0)b.pop=Math.max(0,b.pop-dt)});
  if(s.mut){s.mut.t-=dt;const m=s.mut.b,b=G.tap&&G.tap.y>160&&G.tap.y<304&&s.bases.find(b=>b.p&&Math.abs(G.tap.x-b.x)<40);
   if(b&&b!==m)G.bad(b.x,232);else if(b||s.mut.t<=0){if(b)G.good(m.x,232,20);else G.miss(m.x,232);m.p=m.real;m.pop=.2;s.mut=null}
   return}
  /* the strand rushes the next base to the frame, then crawls at the level's speed */
  s.hold-=dt;const cur=s.bases.find(b=>!b.p),v=cur.x>ZX+110?640:s.hold>0?0:Math.min(130,58+G.level*8);
  s.bases.forEach(b=>b.x-=v*dt);
  if(cur.x<ZX-46){cur.p=comp(s,cur.b);cur.slow=1;cur.pop=.2;s.no={};G.miss(cur.x,232)}
  if(s.bases[0].x<-60)s.bases.shift();let last=s.bases[s.bases.length-1];while(last.x<W+100)s.bases.push(last={b:G.pick([...'ATCG']),x:last.x+84,p:null,pop:0});
  if(G.level>=3){s.modeT-=dt;if(s.modeT<=0){s.rna=!s.rna;s.modeT=s.rna?9:G.rnd(12,18);s.no={};G.sfx('level')}}
  const k=[['a'],['t','u'],['c'],['g']].findIndex(a=>a.some(x=>G.pressed(x)));if(k>=0)zipAnswer(G,k)},
 draw(G,ctx){const s=G.s,cur=s.bases.find(b=>!b.p),live=!s.mut&&cur.x<=ZX+130;
  G.bg(ctx,'#0e1440','#2a1050');G.drift(ctx,40,'rgba(160,200,255,.5)',14,-1);
  /* the double helix behind grows with every pair and twists on each correct answer */
  const len=Math.min(W-10,150+s.pairs*24),ph=s.twist+G.t*.6;ctx.lineCap='round';
  for(let x=20;x<len;x+=22){const a=x*.03+ph;ctx.strokeStyle=BCOL['ATCG'[(x/22|0)%4]];ctx.globalAlpha=.25+.4*Math.abs(Math.cos(a));ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,372+Math.sin(a)*30);ctx.lineTo(x,372-Math.sin(a)*30);ctx.stroke()}
  ctx.globalAlpha=.9;for(const sg of[1,-1]){ctx.strokeStyle=sg>0?'#7bdff2':'#f7aef8';ctx.lineWidth=6;ctx.beginPath();for(let x=10;x<=len;x+=8)ctx.lineTo(x,372+sg*Math.sin(x*.03+ph)*30);ctx.stroke()}ctx.globalAlpha=1;
  G.text(ctx,'Base pairs: '+s.pairs,W-24,326,{size:18,align:'right',color:'#c9d6ff'});
  /* the template strand, its finished partners, the gate and the frame */
  G.glow(ctx,'#7bdff2',12);ctx.strokeStyle='#7bdff2';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,170);ctx.lineTo(W,170);ctx.stroke();G.noglow(ctx);
  s.bases.forEach(b=>{baseBlock(G,ctx,b.b,b.x,232,1);if(b.p){const off=b.pop*260;ctx.strokeStyle=b.p==='U'?'#ffb347':'#f7aef8';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(b.x-42,294+off);ctx.lineTo(b.x+42,294+off);ctx.stroke();baseBlock(G,ctx,b.p,b.x,232+off,-1,b.slow?.55:1)}});
  G.glow(ctx,'#ff6b6b',14);ctx.strokeStyle='#ff8a8a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(ZX-46,152);ctx.lineTo(ZX-46,312);ctx.stroke();G.noglow(ctx);
  if(live){G.glow(ctx,'#ffe66d',18);G.rr(ctx,cur.x-38,160,76,144,12);ctx.strokeStyle='#ffe66d';ctx.lineWidth=4;ctx.stroke();G.noglow(ctx);G.text(ctx,'?',cur.x,266,{size:34,color:'#ffe66d'})}
  if(s.mut){sign(G,ctx,'Mutation! Tap the pair that does not fit','#ff9a9a',600);meter(G,ctx,330,G.top+62,300,10,s.mut.t/s.mut.tm,'#ff9a9a');G.text(ctx,'One pair above is wrong: tap it',W/2,H-60,{size:26,color:'#ff9a9a',stroke:'rgba(0,0,0,.6)'})}
  else{sign(G,ctx,s.rna?'Transcription: making mRNA, so A pairs with U':'DNA: A pairs with T, and C pairs with G',s.rna?'#ffb347':'#ffe66d',620);
   const ls=['A',s.rna?'U':'T','C','G'],r=G.choices(ctx,ls,{size:36,colors:ls.map((l,i)=>s.no[i]?'#5a6072':BCOL[l])});if(r>=0)zipAnswer(G,r)}}});
}
