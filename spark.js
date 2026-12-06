/* Spark arcade: the engine every Spark game runs on, and the arcade page that lists them.
   A game is a plain object registered with SPARK.add({id, subject, title, skill, how, stars, init(G), update(G,dt), draw(G,ctx)}).
   The engine owns the loop, input, score, lives, particles, sound, the HUD and the start and end screens.
   The stage is always 960 x 540 logical pixels; the top 56 px belong to the HUD. Every game must be playable with the pointer alone. */
(()=>{
const W=960,H=540,ROOT=typeof window!=='undefined'?window:globalThis;
const games=[],SUBJECTS={math:['Maths','#f25c54'],physics:['Physics','#4d96ff'],chem:['Chemistry','#2fa37a'],bio:['Biology','#9b5de5']};
const FONT='Sora,Figtree,system-ui,sans-serif';
let actx=null,muted=false;
const TONES={good:[660,880,.09,'triangle'],bad:[200,110,.22,'sawtooth'],pop:[520,700,.05,'square'],shoot:[900,300,.08,'square'],level:[523,1046,.3,'triangle'],win:[660,1320,.45,'triangle'],tick:[1000,1000,.03,'square'],miss:[300,180,.12,'triangle']};
function sfx(name){if(muted||!actx)return;const t=TONES[name]||TONES.pop,o=actx.createOscillator(),g=actx.createGain(),n=actx.currentTime;
  o.type=t[3];o.frequency.setValueAtTime(t[0],n);o.frequency.exponentialRampToValueAtTime(t[1],n+t[2]);g.gain.setValueAtTime(.12,n);g.gain.exponentialRampToValueAtTime(.001,n+t[2]);o.connect(g).connect(actx.destination);o.start(n);o.stop(n+t[2]+.02)}

/* G is the one object a game talks to. Game state lives in G.s. */
function makeG(game){
  const G={w:W,h:H,top:56,t:0,dt:0,score:0,lives:3,level:1,time:null,combo:0,done:false,won:false,s:{},
    keys:{},_prev:{},pointer:{x:W/2,y:H/2,down:false},tap:null,parts:[],floats:[],_shake:0,_banner:null,
    rnd:(a,b)=>a+Math.random()*(b-a),int:(a,b)=>Math.floor(a+Math.random()*(b-a+1)),pick:a=>a[Math.floor(Math.random()*a.length)],
    shuffle:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
    clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),lerp:(a,b,k)=>a+(b-a)*k,dist:(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1),
    pressed:k=>!!G.keys[k]&&!G._prev[k],
    hit:(x,y,w,h)=>!!G.tap&&G.tap.x>=x&&G.tap.x<=x+w&&G.tap.y>=y&&G.tap.y<=y+h,
    hitc:(x,y,r)=>!!G.tap&&Math.hypot(G.tap.x-x,G.tap.y-y)<=r,
    over:(x,y,w,h)=>G.pointer.x>=x&&G.pointer.x<=x+w&&G.pointer.y>=y&&G.pointer.y<=y+h,
    /* scoring: good() pays more as the streak grows; bad() costs a life; miss() only breaks the streak */
    good(x,y,n=10){G.combo++;const v=n*Math.min(G.combo,5);G.score+=v;G.float('+'+v+(G.combo>2?'  x'+Math.min(G.combo,5):''),x,y,'#ffe66d');G.burst(x,y,'#ffe66d',16);sfx('good')},
    bad(x,y){G.combo=0;G.lives--;G.shake(12);G.burst(x,y,'#ff5d5d',22);G.float('Oops',x,y,'#ff8a8a');sfx('bad');if(G.lives<=0)G.end(false)},
    miss(x,y){G.combo=0;G.float('Miss',x,y,'#c9d6e3');sfx('miss')},
    levelUp(){G.level++;G._banner={text:'Level '+G.level,t:1.6};sfx('level')},
    banner(text){G._banner={text,t:1.6}},
    end(won){if(G.done)return;G.done=true;G.won=!!won;sfx(won?'win':'bad')},
    burst(x,y,color='#fff',n=14,speed=240){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=speed*(.3+Math.random()*.7);G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.5+Math.random()*.4,t:0,color,r:2+Math.random()*4})}if(G.parts.length>500)G.parts.splice(0,G.parts.length-500)},
    float(text,x,y,color='#fff'){G.floats.push({text:String(text),x,y,t:0,color})},
    shake(a=8){G._shake=Math.max(G._shake,a)},sfx,
    /* drawing helpers */
    rr(ctx,x,y,w,h,r=12){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()},
    text(ctx,s,x,y,o={}){ctx.font=`${o.weight||800} ${o.size||24}px ${FONT}`;ctx.textAlign=o.align||'center';ctx.textBaseline=o.base||'middle';
      if(o.stroke){ctx.lineWidth=o.strokeW||5;ctx.strokeStyle=o.stroke;ctx.lineJoin='round';ctx.strokeText(s,x,y)}ctx.fillStyle=o.color||'#fff';ctx.fillText(s,x,y)},
    bg(ctx,top,bottom){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bottom);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)},
    /* drifting dots: stars, bubbles or dust. dir 1 falls, -1 rises */
    drift(ctx,n=50,color='rgba(255,255,255,.7)',speed=20,dir=1){ctx.fillStyle=color;for(let i=0;i<n;i++){const sx=(i*137.5)%W,sp=speed*(.4+(i%7)/7),sy=(((i*71.3)+dir*G.t*sp)%H+H)%H;ctx.beginPath();ctx.arc(sx,sy,1+(i%3)*.8,0,6.283);ctx.fill()}},
    glow(ctx,color,blur=18){ctx.shadowColor=color;ctx.shadowBlur=blur},noglow(ctx){ctx.shadowBlur=0;ctx.shadowColor='transparent'},
    circle(ctx,x,y,r,fill,stroke,lw=3){ctx.beginPath();ctx.arc(x,y,r,0,6.283);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}},
    /* a big tappable button, drawn now; returns true on the frame it is tapped */
    button(ctx,label,x,y,w,h,o={}){const hov=G.over(x,y,w,h),c=o.color||'#ffffff';ctx.save();G.glow(ctx,'rgba(0,0,0,.35)',hov?22:12);G.rr(ctx,x,y+(hov?-2:0),w,h,o.r||18);ctx.fillStyle=c;ctx.fill();G.noglow(ctx);
      G.text(ctx,label,x+w/2,y+h/2+(hov?-2:0),{size:o.size||26,color:o.ink||'#142a23'});ctx.restore();return G.hit(x,y,w,h)},
    /* 2 to 4 answer buttons in a row; returns the index tapped (or the number key 1 to 4 pressed), otherwise -1 */
    choices(ctx,labels,o={}){const n=labels.length,gap=16,w=o.w||Math.min(210,(W-80-gap*(n-1))/n),h=o.h||70,y=o.y==null?H-h-26:o.y,x0=(W-(w*n+gap*(n-1)))/2,cols=o.colors||['#ffd166','#7bdff2','#b8f2a6','#f7aef8'];let r=-1;
      labels.forEach((l,i)=>{if(G.button(ctx,String(l),x0+i*(w+gap),y,w,h,{color:cols[i%cols.length],size:o.size||28})||G.pressed(String(i+1)))r=i});return r}
  };
  game.init(G);return G}

/* one frame: used by the page loop and by the test script */
function step(G,game,dt,ctx){
  dt=Math.min(dt,.05);G.dt=dt;G.t+=dt;
  if(!G.done){game.update(G,dt);if(G.time!=null&&!G.done){G.time-=dt;if(G.time<=0){G.time=0;G.end(true)}}}
  G.parts=G.parts.filter(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt;return p.t<p.life});
  G.floats=G.floats.filter(f=>{f.t+=dt;return f.t<1});G._shake*=Math.pow(.02,dt);
  ctx.save();if(G._shake>.5)ctx.translate((Math.random()-.5)*G._shake,(Math.random()-.5)*G._shake);
  game.draw(G,ctx);
  G.parts.forEach(p=>{ctx.globalAlpha=1-p.t/p.life;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill()});ctx.globalAlpha=1;
  G.floats.forEach(f=>{ctx.globalAlpha=1-f.t;G.text(ctx,f.text,f.x,f.y-f.t*50,{size:24,color:f.color,stroke:'rgba(0,0,0,.55)'})});ctx.globalAlpha=1;
  ctx.restore();
  /* HUD */
  const hud=ctx.createLinearGradient(0,0,0,56);hud.addColorStop(0,'rgba(8,16,28,.82)');hud.addColorStop(1,'rgba(8,16,28,.0)');ctx.fillStyle=hud;ctx.fillRect(0,0,W,64);
  G.text(ctx,String(G.score),20,28,{size:30,align:'left',color:'#ffe66d',stroke:'rgba(0,0,0,.5)'});
  G.text(ctx,G.time!=null?Math.ceil(G.time)+' s':'Level '+G.level,W/2,28,{size:20,color:G.time!=null&&G.time<10?'#ff8a8a':'#fff',stroke:'rgba(0,0,0,.5)'});
  for(let i=0;i<Math.max(0,G.lives);i++){const x=W-28-i*30,y=27;ctx.fillStyle='#ff5d73';ctx.beginPath();ctx.moveTo(x,y+9);ctx.bezierCurveTo(x-16,y-3,x-7,y-14,x,y-5);ctx.bezierCurveTo(x+7,y-14,x+16,y-3,x,y+9);ctx.fill()}
  if(G._banner){const b=G._banner;b.t-=dt;const k=Math.min(1,(1.6-b.t)*5)*Math.min(1,b.t*3);ctx.globalAlpha=Math.max(0,k);G.text(ctx,b.text,W/2,H/2-40,{size:64,color:'#fff',stroke:'rgba(0,0,0,.6)',strokeW:8});ctx.globalAlpha=1;if(b.t<=0)G._banner=null}
  G._prev={...G.keys};G.tap=null}

const SPARK={W,H,games,SUBJECTS,add:g=>games.push(g),makeG,step};ROOT.SPARK=SPARK;
if(typeof document==='undefined')return;

/* ---------- the arcade page ---------- */
const U=window.U,{$,esc}=U,KEY='unlock-spark-v1';
let best={};try{best=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const stars=(g,s)=>{const t=g.stars||[100,300,600];return t.filter(x=>s>=x).length};
const starRow=n=>'<span class="sp-stars" aria-label="'+n+' of 3 stars">'+[0,1,2].map(i=>`<i class="${i<n?'on':''}">★</i>`).join('')+'</span>';
const thumbs={};
/* a card picture is the game itself, a moment after it starts */
function thumb(g){if(thumbs[g.id])return thumbs[g.id];const c=document.createElement('canvas');c.width=480;c.height=270;const x=c.getContext('2d');x.scale(.5,.5);
  try{const G=makeG(g);for(let i=0;i<150;i++){if(i===149)x.clearRect(0,0,W,H);step(G,g,1/30,x)}}catch(e){console.error('Spark thumbnail',g.id,e)}return thumbs[g.id]=c.toDataURL('image/jpeg',.8)}
let filter='all',cur=null,G=null,raf=0,last=0,state='hub';
const cv=$('#spCv'),ctx=cv.getContext('2d');

function hub(){
  state='hub';cur=null;cancelAnimationFrame(raf);raf=0;$('#spHub').hidden=false;$('#spPlay').hidden=true;
  $('#spTabs').innerHTML=[['all','All games'],...Object.entries(SUBJECTS).map(([k,v])=>[k,v[0]])].map(([k,l])=>`<button class="sp-tab${k===filter?' on':''}" data-sub="${k}">${l}</button>`).join('');
  const total=games.reduce((a,g)=>a+stars(g,best[g.id]||0),0);$('#spTotal').textContent=`${total} of ${games.length*3} stars`;
  $('#spGrid').innerHTML=Object.entries(SUBJECTS).filter(([k])=>filter==='all'||filter===k).map(([k,[name,col]])=>{const list=games.filter(g=>g.subject===k);if(!list.length)return '';
    return `<section class="sp-sub" style="--sc:${col}"><h2>${name} <span class="note">${list.length} games</span></h2><div class="sp-cards">${list.map(g=>`<a class="sp-card" href="#ks3/${g.id}"><img src="${thumb(g)}" alt="" loading="lazy"><span class="sp-play" aria-hidden="true">▶</span><div class="sp-meta"><b>${esc(g.title)}</b><span>${esc(g.skill)}</span><div class="sp-row">${starRow(stars(g,best[g.id]||0))}<em>${best[g.id]?'Best '+best[g.id]:'New'}</em></div></div></a>`).join('')}</div></section>`}).join('')}
$('#spTabs').onclick=e=>{const b=e.target.closest('[data-sub]');if(b){filter=b.dataset.sub;hub()}};

function size(){const r=cv.getBoundingClientRect();if(!r.width)return;const k=Math.min(2,(devicePixelRatio||1))*r.width/W;cv.width=Math.round(W*k);cv.height=Math.round(H*k);ctx.setTransform(k,0,0,k,0,0)}
function open(g){
  cur=g;state='intro';$('#spHub').hidden=true;$('#spPlay').hidden=false;$('#spTitle').textContent=g.title;size();
  G=makeG(g);step(G,g,0,ctx);
  overlay(`<span class="sp-sub-tag" style="background:${SUBJECTS[g.subject][1]}">${SUBJECTS[g.subject][0]}</span><h2>${esc(g.title)}</h2><p class="sp-skill">You practise: ${esc(g.skill)}</p><p>${esc(g.how)}</p><button class="btn sp-go" data-sp="start">Play <span aria-hidden="true">▶</span></button>`)}
function overlay(html){const o=$('#spOver');o.innerHTML=html?`<div class="sp-panel">${html}</div>`:'';o.hidden=!html;if(html){const b=o.querySelector('button');b&&b.focus()}}
function start(){if(!actx){try{actx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}G=makeG(cur);state='play';overlay('');last=0;if(!raf)raf=requestAnimationFrame(loop)}
function finish(){state='over';const s=G.score,old=best[cur.id]||0,rec=s>old;if(rec){best[cur.id]=s;try{localStorage.setItem(KEY,JSON.stringify(best))}catch(e){}}
  overlay(`<h2>${G.won?'Nice work!':'Game over'}</h2><p class="sp-score">${s}</p>${starRow(stars(cur,s))}<p>${rec?'New best score!':'Your best: '+old}</p><p class="sp-skill">You practised: ${esc(cur.skill)}</p><div class="row" style="justify-content:center"><button class="btn sp-go" data-sp="start">Play again</button><a class="btn ghost" href="#ks3">All games</a></div>`)}
function loop(now){raf=0;if(state!=='play'||document.hidden||document.body.dataset.view!=='ks3')return;
  const dt=last?(now-last)/1000:0;last=now;
  try{step(G,cur,dt,ctx)}catch(e){console.error('Spark game',cur.id,e);state='over';overlay('<h2>This game hit a problem</h2><p>Sorry about that. Try another one.</p><a class="btn" href="#ks3">All games</a>');return}
  if(G.done){step(G,cur,0,ctx);setTimeout(finish,700);state='ending';return}
  raf=requestAnimationFrame(loop)}
const resume=()=>{if(state==='play'&&!raf){last=0;raf=requestAnimationFrame(loop)}};
document.addEventListener('visibilitychange',resume);addEventListener('resize',()=>{if(cur){size();if(state!=='play'&&G)step(G,cur,0,ctx)}});

/* input */
const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();const p=pos(e);Object.assign(G.pointer,p,{down:true});G.tap=p;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',e=>{if(G)Object.assign(G.pointer,pos(e))});
addEventListener('pointerup',()=>{if(G)G.pointer.down=false});
const KEYS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'space',Enter:'enter'};
const key=(e,v)=>{if(state!=='play'||e.target.closest('input,textarea'))return;const k=KEYS[e.key]||(e.key.length===1?e.key.toLowerCase():null);if(!k)return;G.keys[k]=v;if(KEYS[e.key])e.preventDefault()};
addEventListener('keydown',e=>key(e,true));addEventListener('keyup',e=>key(e,false));
$('#spOver').onclick=e=>{if(e.target.closest('[data-sp=start]'))start()};
$('#spMute').onclick=()=>{muted=!muted;$('#spMute').textContent=muted?'Sound off':'Sound on';$('#spMute').setAttribute('aria-pressed',muted)};

U.inits.ks3=()=>{const id=(location.hash.match(/^#ks3\/(.+)/)||[])[1],g=id&&games.find(x=>x.id===id);if(g)open(g);else hub()};
SPARK.ready=()=>{if(document.body.dataset.view==='ks3')U.inits.ks3()};
})();
