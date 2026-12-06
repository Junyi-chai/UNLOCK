/* Make: three ways in. 1) make an object you want, 2) see what you can make from what you have,
   3) see exactly how an object is put together (that one opens the 3D studio).
   You type, or take a photo and Claude says what it can see. AI output is data: checked, escaped, never run. */
(()=>{
const U=window.U,{$,$$,esc,toast}=U,V=U.ai.V;
const MODES={
  make:{h:'Make the object you want',p:'Type what you want to make, or take a photo of an object (or your whole desk) and pick one to learn how to make it.',ph:'e.g. a desk lamp, a phone stand, a small speaker',go:'Show me how to make it'},
  from:{h:'What can I make with what I have?',p:'List what you have, or take a photo of your desk. You get a set of things you could build from it.',ph:'e.g. cardboard, 2 AA batteries, a small motor, rubber bands, tape',go:'Show me what I can make'}
};
let mode=null,photos=[],busy=false;
/* what you are making is kept on this device, so it is still there after a tab change or a reload, and Progress can list it */
const KEY='unlock-make-v1',L=U.LEARN;let ST={cur:null,items:[]};
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Array.isArray(x.items))ST={cur:x.cur||null,items:x.items.filter(i=>i&&i.g&&Array.isArray(i.g.steps)&&i.g.steps.length)}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};

/* offline: three small projects written by the team, so the page still works without Claude */
const LIB=[
 {name:'Cardboard phone stand',uses:'cardboard, ruler, scissors',kw:/card|box|paper|scissor|ruler|glue|tape/i,difficulty:'Easy',time:'20 minutes',learn:'Centre of mass and stability',
  materials:['Stiff cardboard, about 20 × 15 cm','Ruler and pencil','Scissors'],tools:['Scissors'],
  steps:[['Mark the shape','Draw a 20 × 10 cm rectangle and mark a fold line 7 cm from one short end.'],['Cut the slot','Cut a 1 cm deep slot across the long part, 2 cm from the end, for the phone to sit in.'],['Fold and stand','Fold along the line so the short part becomes a back leg at about 60°.'],['Test the balance','Put the phone in. If it tips back, shorten the leg angle so the centre of mass sits over the base.']],
  safety:['Cut away from your fingers.'],science:'The stand is stable while the phone\'s centre of mass is above the base. A wider base or a lower phone makes it harder to tip.'},
 {name:'Rubber-band car',uses:'cardboard, bottle caps, skewers, rubber band',kw:/rubber|band|cap|bottle|skewer|straw|wheel|lid/i,difficulty:'Easy',time:'40 minutes',learn:'Elastic energy turning into kinetic energy',
  materials:['Cardboard, 10 × 15 cm','4 bottle caps','2 wooden skewers','2 straws','1 rubber band','Tape'],tools:['Scissors','Something sharp to pierce the caps, with an adult'],
  steps:[['Build the chassis','Tape two straws across the cardboard, 10 cm apart. These are the axle bearings.'],['Fit the axles','Push a skewer through each straw and press a bottle cap on each end as a wheel.'],['Add the motor','Hook the rubber band to the front of the chassis and tie the other end to the middle of the rear axle.'],['Wind and release','Roll the car backwards to wind the band round the axle, put it down and let go.']],
  safety:['Ask an adult to pierce the bottle caps.','Trim the sharp skewer tips.'],science:'Winding stores elastic potential energy in the band. When released it becomes kinetic energy: more turns store more energy, until the wheels slip.'},
 {name:'Pocket LED torch',uses:'LED, coin cell or 2 AA batteries, tape, card',kw:/led|batter|cell|wire|foil|switch|bulb|motor/i,difficulty:'Medium',time:'30 minutes',learn:'A complete circuit, and why LEDs need the right way round',
  materials:['1 LED','1 coin cell (3 V) or 2 AA batteries in a holder','Aluminium foil or 2 short wires','Card and tape'],tools:['Scissors'],
  steps:[['Find the polarity','The LED\'s longer leg is positive. It must touch the + side of the battery.'],['Make the circuit','Tape the long leg to the + side. Lead the short leg to the − side with a strip of foil.'],['Add a switch','Leave a 5 mm gap in the foil path and fold a card flap with foil on it over the gap. Pressing the flap closes the circuit.'],['Wrap it','Roll card around the battery as a handle, leaving the LED and the flap free.']],
  safety:['Never join the two battery ends with foil alone: it gets hot.','Keep coin cells away from small children.'],science:'Current only flows round a complete loop. An LED is a diode, so it conducts in one direction only: 3 V is enough to light it without a resistor for a coin cell.'}
];

/* the piece each step of the team's guides adds, for the 3D scene: [shape, how many, where, colour] */
const PARTS={'Cardboard phone stand':[['sheet',1,'base','card'],['none'],['sheet',1,'back','card'],['block',1,'top','black']],
 'Rubber-band car':[['sheet',1,'base','card'],['rod',2,'ends','wood'],['wire',1,'around','rubber'],['wheel',4,'corners','red']],
 'Pocket LED torch':[['cylinder',1,'middle','metal'],['ball',1,'front','red'],['sheet',1,'top','card'],['sheet',2,'sides','card']]};
LIB.forEach(l=>l.steps.forEach((x,i)=>{x[4]=PARTS[l.name][i]}));
/* numbers with units stand out so a builder can find them at a glance */
const hi=x=>esc(x).replace(/(\d[\d.,]*(?:\s?(?:to|×|x|-)\s?\d[\d.,]*)?\s?(?:%|°C|°|mm|cm|km|kg|mL|ml|minutes?|mins?|hours?|seconds?|turns?|V|A|W|L|g|m|s)(?![A-Za-z]))/g,'<mark>$1</mark>');
const M3={SHAPES:['sheet','block','rod','wheel','cylinder','ball','cone','wire','none'],PLACES:['base','top','middle','front','back','ends','left','right','sides','corners','around'],COLORS:['card','wood','metal','plastic','rubber','red','blue','yellow','green','white','black']};
const KINDS=['cut','drill','measure','join','glue','wire','fold','pour','sand','paint','test','assemble'];
const KRE=[['test',/\btest|check|try|balance|calibrat|measure the result/i],['drill',/drill|pierce|punch|hole/i],['cut',/\bcut|saw|trim|slice|scissor/i],['measure',/measure|mark|draw|rule|trace|find the/i],['glue',/glue|tape|seal|stick|gasket|wrap/i],['wire',/wire|solder|connect|circuit|battery|led|switch|plug/i],['fold',/fold|bend|crease|roll/i],['pour',/pour|fill|water|soak|wash|rinse|drain|mix/i],['sand',/sand|smooth|file|polish/i],['paint',/paint|decorat|colour|color|label/i],['join',/screw|bolt|attach|fix|fit|mount|fasten|push|hook|thread|insert|add/i]];
const kindOf=t=>(KRE.find(([,re])=>re.test(t))||['assemble'])[0];
/* one small looping animation per kind of action: what your hands do in that step */
const svg=x=>`<svg viewBox="0 0 200 120" aria-hidden="true"><rect class="bench" x="16" y="100" width="168" height="5" rx="2.5"/>${x}</svg>`;
const ART={
 cut:svg('<rect class="mat" x="40" y="60" width="58" height="40" rx="3"/><rect class="mat a-split" x="102" y="60" width="58" height="40" rx="3"/><path class="dash" d="M100 56v48"/><g class="a-down"><path class="tool" d="M100 44l-9-22M100 44l9-22"/><circle class="tool" cx="89" cy="16" r="6"/><circle class="tool" cx="111" cy="16" r="6"/></g>'),
 drill:svg('<rect class="mat" x="50" y="66" width="100" height="34" rx="4"/><circle class="hole a-pop" cx="100" cy="68" r="6"/><g class="a-drill"><rect class="tool fill" x="84" y="6" width="32" height="26" rx="6"/><path class="tool a-spin" d="M100 32v30M94 40l12 6M94 50l12 6"/></g><circle class="chip a-chip" cx="88" cy="62" r="2.5"/><circle class="chip a-chip d2" cx="112" cy="62" r="2.5"/>'),
 measure:svg('<rect class="mat" x="26" y="72" width="148" height="20" rx="3"/><path class="tick" d="M40 72v8M60 72v12M80 72v8M100 72v12M120 72v8M140 72v12M160 72v8"/><path class="draw a-draw" d="M40 54h120"/><g class="a-slide"><path class="tool fill" d="M40 54l8-22h8l-8 22z"/></g>'),
 join:svg('<rect class="mat" x="34" y="58" width="62" height="42" rx="4"/><g class="a-in"><rect class="mat alt" x="100" y="58" width="62" height="42" rx="4"/></g><g class="a-screw"><circle class="tool fill" cx="98" cy="40" r="9"/><path class="cross" d="M93 40h10M98 35v10"/></g>'),
 glue:svg('<rect class="mat" x="34" y="72" width="132" height="28" rx="4"/><rect class="mat alt a-press" x="44" y="48" width="112" height="18" rx="4"/><path class="bead a-draw" d="M44 70h112"/><g class="a-slide"><path class="tool fill" d="M40 66l6-26h10l-4 26z"/></g>'),
 wire:svg('<circle class="tool fill" cx="46" cy="74" r="10"/><circle class="tool fill" cx="154" cy="74" r="10"/><path class="bead a-draw" d="M46 74C70 20 130 20 154 74"/><path class="spark a-spark" d="M154 48l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>'),
 fold:svg('<rect class="mat" x="36" y="88" width="76" height="10" rx="3"/><g class="a-fold"><rect class="mat alt" x="112" y="88" width="62" height="10" rx="3"/></g><path class="dash" d="M112 80v24"/>'),
 pour:svg('<path class="tool" d="M62 52v44a6 6 0 0 0 6 6h64a6 6 0 0 0 6-6V52"/><rect class="water a-fill" x="66" y="60" width="68" height="38" rx="3"/><path class="tool fill a-tip" d="M84 8h30l-6 24H90z"/><circle class="drop a-drop" cx="100" cy="36" r="4"/><circle class="drop a-drop d2" cx="100" cy="36" r="4"/>'),
 sand:svg('<rect class="mat" x="30" y="80" width="140" height="20" rx="4"/><g class="a-rub"><rect class="tool fill" x="70" y="58" width="48" height="20" rx="5"/></g><circle class="chip a-chip" cx="80" cy="78" r="2.5"/><circle class="chip a-chip d2" cx="120" cy="78" r="2.5"/>'),
 paint:svg('<rect class="mat" x="30" y="66" width="140" height="34" rx="4"/><path class="stroke a-draw" d="M42 82h116"/><g class="a-slide"><rect class="tool fill" x="34" y="62" width="14" height="24" rx="3"/><path class="tool" d="M41 62V40"/></g>'),
 test:svg('<path class="tool" d="M46 92a54 54 0 0 1 108 0"/><path class="needle a-needle" d="M100 92V48"/><circle class="tool fill" cx="100" cy="92" r="6"/><g class="a-pop late"><circle class="ok" cx="160" cy="30" r="14"/><path class="cross" d="M153 30l5 5 9-10"/></g>'),
 assemble:svg('<rect class="mat" x="40" y="78" width="120" height="22" rx="4"/><g class="a-drop"><rect class="mat alt" x="70" y="48" width="60" height="28" rx="4"/></g><path class="spark a-spark" d="M150 44l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>'),
 idea:svg('<path class="bulb a-glow" d="M100 18a30 30 0 0 1 18 54v10H82V72a30 30 0 0 1 18-54z"/><path class="tool" d="M86 90h28M90 98h20"/><path class="spark a-spark" d="M150 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>')
};
const out=$('#mkOut');
const show=m=>{mode=m;ST.cur=null;save();$('#mkPick').hidden=!!m;$('#mkPanel').hidden=!m;$('#mkForm').hidden=false;out.innerHTML='';photos=[];thumbs();drawMine();if(!m)return;
  const M=MODES[m];$('#mkH').textContent=M.h;$('#mkP').textContent=M.p;$('#mkText').placeholder=M.ph;$('#mkText').value='';$('#mkGo').firstChild.textContent=M.go+' ';$('#mkText').focus()};
$('#mkPick').onclick=e=>{const c=e.target.closest('[data-mk]');if(!c)return;if(c.dataset.mk==='inside'){location.hash='#reverse';return}show(c.dataset.mk)};
$('#mkBack').onclick=()=>show(null);
$('#mkCam').onclick=()=>$('#mkFile').click();
$('#mkFile').onchange=e=>{[...e.target.files].filter(f=>/^image\/(jpeg|png|webp)$/.test(f.type)&&f.size<20e6).slice(0,3-photos.length).forEach(f=>photos.push(f));e.target.value='';thumbs()};
function thumbs(){const t=$('#mkThumbs');t.innerHTML='';photos.forEach((f,i)=>{const fig=document.createElement('figure'),img=document.createElement('img'),x=document.createElement('button');
  img.alt='Photo '+(i+1);img.src=URL.createObjectURL(f);x.type='button';x.textContent='×';x.setAttribute('aria-label','Remove photo '+(i+1));x.onclick=()=>{photos.splice(i,1);thumbs()};fig.append(img,x);t.append(fig)})}

const wait=msg=>{out.innerHTML=`<div class="card pad mk-wait" role="status"><span class="think"><i></i><i></i><i></i></span> ${esc(msg)}</div>`};
const fail=e=>{out.innerHTML=`<div class="box warn"><p class="small">${esc(e&&e.code==='offline'?'Claude is not connected in this view.':U.ai.why(e))}</p></div>`};
const SAFE='If the request is a weapon, or something dangerous or illegal to make, reply with {"refused":"one sentence why"} instead. Mention a supervisor for heat, sharp tools, mains power, lithium batteries or chemicals. Never present manufacturer specifications as fact.';

/* photo -> the things Claude can see in it */
async function identify(){
  if(!(await U.ai.canImages()))throw {code:'noimg'};
  const r=await U.ai.text(`Look at the attached photo(s) taken by a student. List every distinct physical object or material you can clearly see that a student could ${mode==='make'?'learn to make':'build something with'}. Reply with ONLY a list, one item per line, 2 to 5 words each, most prominent first, at most 12 lines. No people, no brand names, no commentary.`,{images:photos,cache:false});
  return String(r.text||'').split('\n').map(x=>V.str(x.replace(/^[\s\-*\d.)]+/,''),60)).filter(Boolean).slice(0,12)}

async function go(){
  if(busy)return;const text=$('#mkText').value.trim().slice(0,600);
  if(!text&&!photos.length){toast('Type something, or add a photo.');return}
  busy=true;$('#mkGo').disabled=true;
  try{
    const live=await U.ai.get();let seen=[];
    if(photos.length){
      if(!live){out.innerHTML='';offlineNote('Photos cannot be read here because Claude is not connected.')}
      else{wait('Looking at your photo…');try{seen=await identify()}catch(e){if(e.code!=='noimg')throw e;toast('Photos cannot be sent to Claude in this view, so only your text was used.')}}
    }
    if(mode==='make'){
      if(text)await guide(text,null);
      else if(seen.length)out.innerHTML=`<div class="card pad stack"><h3>I can see these. Which one do you want to make?</h3><div class="mk-chips">${seen.map(x=>`<button class="chip" data-make="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
      else if(live)out.innerHTML='<div class="box warn"><p class="small">I could not pick out an object in that photo. Try a closer photo, or type what you want to make.</p></div>';
      else await guide('',null);
    }else await ideas([text,...seen].filter(Boolean).join(', '),seen);
  }catch(e){fail(e)}finally{busy=false;$('#mkGo').disabled=false}}

function offlineNote(msg){out.insertAdjacentHTML('afterbegin',`<div class="box warn mk-off"><p class="small"><b>Offline demo.</b> ${esc(msg)} Showing projects written by the UNLOCK team instead. Open the published UNLOCK page in Claude for answers about your own objects.</p></div>`)}

/* what you have -> things you could build */
async function ideas(have,seen){
  let list,off=false;
  if(await U.ai.get()){wait('Working out what you could build…');
    const r=await U.ai.json(`A high school or university student has these things: "${have.slice(0,800)}".
Suggest 6 different things they could realistically build mostly from these, from quick to ambitious, each teaching some physics or engineering. Common extras like tape, glue, scissors and paper are allowed; say in "missing" anything else they would need.
${SAFE}
Reply with only JSON: {"ideas":[{"name":"","uses":"which of their things it uses","missing":"extra things needed, or empty","difficulty":"Easy|Medium|Hard","time":"e.g. 1 hour","learn":"the idea it teaches"}]}`);
    if(r&&r.refused){out.innerHTML=`<div class="box warn"><p class="small">${esc(V.str(r.refused,300)||'Claude declined that request.')}</p></div>`;return}
    list=V.arr(r&&r.ideas,8).map(x=>x&&{name:V.str(x.name,80),uses:V.str(x.uses,200)||'',missing:V.str(x.missing,200)||'',difficulty:V.pick(x.difficulty,['Easy','Medium','Hard'])||'Medium',time:V.str(x.time,30)||'',learn:V.str(x.learn,160)||''}).filter(x=>x&&x.name);
    if(!list.length)throw {code:'invalid_json'};
  }else{off=true;list=[...LIB].sort((a,b)=>b.kw.test(have)-a.kw.test(have))}
  out.innerHTML=`${seen.length?`<p class="note">In your photo: ${seen.map(esc).join(', ')}</p>`:''}<h3 class="mk-h3">You could make</h3><div class="mk-ideas">${list.map(x=>`<button class="card pad mk-idea" data-make="${esc(x.name)}" data-have="${esc(have)}"><span class="row" style="gap:6px"><span class="tag ${x.difficulty==='Hard'?'sun':''}">${esc(x.difficulty)}</span>${x.time?`<span class="note">${esc(x.time)}</span>`:''}</span><b>${esc(x.name)}</b><span class="small muted">Uses: ${esc(x.uses)}</span>${x.missing?`<span class="small mk-miss">Also needs: ${esc(x.missing)}</span>`:''}<span class="small">${esc(x.learn)}</span><span class="mk-open">How to make it →</span></button>`).join('')}</div><div id="mkGuide"></div>`;
  if(off)offlineNote('')}

/* an object -> how to make it */
async function guide(name,have){
  const slot=$('#mkGuide')||out,put=h=>{slot.innerHTML=h;slot.scrollIntoView({behavior:U.RM?'auto':'smooth',block:'start'})};
  let g,off=false;
  if(await U.ai.get()){put(`<div class="card pad mk-wait" role="status"><span class="think"><i></i><i></i><i></i></span> Writing how to make ${esc(name)}…</div>`);
    try{const r=await U.ai.json(`A high school or university student wants to make: "${name.slice(0,300)}".${have?` They have: "${have.slice(0,600)}". Use those where possible.`:''}
Write a build guide for a home or school workshop version they can really make (a simplified working model if the real thing needs a factory). 5 to 9 steps. Each step: "do" is a short imperative title (2 to 5 words); "how" is at most 2 short sentences (under 35 words) saying exactly what to do with real sizes and numbers; "check" is one short phrase for how they know it worked; "kind" is the main action.
${SAFE}
Reply with only JSON: {"name":"","summary":"one sentence on what they end up with","difficulty":"Easy|Medium|Hard","time":"","materials":["item with size or quantity"],"tools":[""],"steps":[{"do":"","how":"","check":"","kind":"cut|drill|measure|join|glue|wire|fold|pour|sand|paint|test|assemble","part":{"shape":"sheet|block|rod|wheel|cylinder|ball|cone|wire|none","count":1,"where":"base|top|middle|front|back|ends|left|right|sides|corners|around","color":"card|wood|metal|plastic|rubber|red|blue|yellow|green|white|black"}}],"safety":[""],"science":"the physics or engineering that makes it work, 2 to 3 sentences","topics":["up to 5 ids of the ideas this build really uses, chosen only from: ${L.topics.map(t=>t.id).join(', ')}"]}`,{modelTier:'default'});
      if(r&&r.refused){put(`<div class="box warn"><p class="small">${esc(V.str(r.refused,300)||'Claude declined that request.')}</p></div>`);return}
      g={name:V.str(r.name,80)||name,summary:V.str(r.summary,240)||'',difficulty:V.pick(r.difficulty,['Easy','Medium','Hard'])||'Medium',time:V.str(r.time,30)||'',materials:V.arr(r.materials,20).map(x=>V.str(x,160)).filter(Boolean),tools:V.arr(r.tools,12).map(x=>V.str(x,120)).filter(Boolean),
        steps:V.arr(r.steps,10).map(s=>s&&[V.str(s.do,90),V.str(s.how,520)||'',V.str(s.check,160)||'',V.pick(s.kind,KINDS),s.part&&V.pick(s.part.shape,M3.SHAPES)?[s.part.shape,V.num(s.part.count,1,4)||1,V.pick(s.part.where,M3.PLACES)||'middle',V.pick(s.part.color,M3.COLORS)||'card']:null]).filter(s=>s&&s[0]),safety:V.arr(r.safety,8).map(x=>V.str(x,240)).filter(Boolean),science:V.str(r.science,600)||'',ai:true,topics:V.arr(r.topics,6).filter(x=>typeof x==='string'&&L.get(x))};
      if(g.steps.length<2)throw {code:'invalid_json'};
    }catch(e){put(`<div class="box warn"><p class="small">${esc(U.ai.why(e))}</p></div>`);return}
  }else{off=true;g=LIB.find(x=>x.name===name)||LIB.find(x=>x.kw.test(name))||LIB[0]}
  /* the ideas behind it: Claude's picks first, then any topic the guide's own words name */
  const txt=[g.name,g.summary,g.learn,g.science,...g.steps.map(x=>x[0]+' '+x[1])].join(' ');
  g.topics=[...new Set([...(g.topics||[]),...L.find(txt,5).map(t=>t.id)])].slice(0,5);
  let it=ST.items.find(x=>x.g.name===g.name);
  if(!it){it={g,ticks:[],step:0};ST.items.unshift(it);ST.items.length=Math.min(ST.items.length,12)}
  else if(g.ai){it.g=g;it.ticks=[];it.step=0}
  ST.cur=g.name;save();render(it,put);
  if(off&&!$('.mk-off'))offlineNote(name&&g.name.toLowerCase()!==name.toLowerCase()?`A guide for "${name}" needs Claude.`:'')}

function render(it,put){
  const g=it.g,n=g.steps.length,tick=i=>it.ticks[i]?' checked':'';
  put(`<article class="mk-guide">
   <div class="mk-top"><button class="btn ghost small" data-mknew>← Make something else</button><span class="note">Saved on this device. Find it again in Make or Progress.</span></div>
   <header class="mk-hero night"><div class="row" style="justify-content:space-between;gap:8px"><span class="mk-eyebrow">How to make</span>${g.ai?'<span class="tag aid">AI guide, unreviewed</span>':'<span class="tag rev">Written by the UNLOCK team</span>'}</div>
    <h2>${esc(g.name)}</h2>${g.summary?`<p>${esc(g.summary)}</p>`:''}
    <div class="mk-stats"><span><b>${esc(g.difficulty)}</b>level</span>${g.time?`<span><b>${esc(g.time)}</b>to build</span>`:''}<span><b>${n}</b>steps</span><span><b>${g.materials.length}</b>things needed</span></div></header>
   ${g.safety.length?`<div class="mk-safe"><b>Safety first</b>${g.safety.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}
   <section class="mk-need"><h3>Gather these <span class="note">tick them off as you find them</span></h3><div class="mk-items">${g.materials.map((x,i)=>`<label class="mk-item"><input type="checkbox"${tick(i)}><i></i><span>${hi(x)}</span></label>`).join('')}${g.tools.map((x,i)=>`<label class="mk-item tool"><input type="checkbox"${tick(g.materials.length+i)}><i></i><span>${hi(x)}</span></label>`).join('')}</div></section>
   <section><div class="mk-stephead"><h3>Build it, step by step</h3><div class="mk-nav"><button class="ib" data-mkgo="-1" aria-label="Previous step">←</button><span class="mk-count" id="mkCount">1 / ${n}</span><button class="ib" data-mkgo="1" aria-label="Next step">→</button></div></div>
    <div class="mk-bar"><i id="mkBarI"></i></div>
    <div class="mk-stage" id="mkStage"><div class="mk-cap"><span id="mkCapN"></span><b id="mkCapT"></b></div><span class="note mk-stagenote">3D diagram: simple shapes stand in for the real parts.</span></div>
    <ol class="mk-steps" id="mkSteps" tabindex="0" aria-label="Build steps, scroll sideways">${g.steps.map((s,i)=>{const k=s[3]||kindOf(s[0]+' '+s[1]);return `<li class="mk-step k${i%4}${i?'':' on'}"><div class="mk-art">${ART[k]}<span class="mk-kind">${k}</span></div><span class="mk-num">${i+1}</span><h4>${esc(s[0])}</h4><p>${hi(s[1])}</p>${s[2]?`<p class="mk-check"><b>It worked if</b> ${hi(s[2])}</p>`:''}</li>`}).join('')}
     ${g.science?`<li class="mk-step mk-why night"><div class="mk-art">${ART.idea}</div><span class="mk-num">★</span><h4>Why it works</h4><p>${hi(g.science)}</p></li>`:''}</ol></section>
   ${(g.topics||[]).some(L.get)?`<section class="mk-learn"><h3>Learn the ideas behind it</h3>${g.topics.map(L.get).filter(Boolean).map(t=>`<a class="mk-topic" href="#learning/${t.id}">${esc(t.name)}</a>`).join('')}</section>`:''}
   <div class="row"><button class="btn" data-inside="${esc(g.name)}">See how it fits together in 3D <span aria-hidden="true">→</span></button></div>
   ${g.ai?'<p class="note">Written by Claude for you. Check sizes and anything safety-related with a teacher or supervisor before you build.</p>':''}</article>`);
  /* one step is "on" at a time: its card is lit and its animation plays. Arrows, a click on a card, or a swipe on a phone move it */
  const strip=$('#mkSteps'),cards=[...strip.children];let cur=0;
  const set=(j,scroll)=>{cur=Math.max(0,Math.min(cards.length-1,j));cards.forEach((e,i)=>e.classList.toggle('on',i===cur));
    $('#mkCount').textContent=cur<n?`${cur+1} / ${n}`:'Why it works';$('#mkBarI').style.transform=`scaleX(${Math.min(1,(cur+1)/n)})`;
    if(it.step!==cur){it.step=cur;save()}
    $('#mkCapN').textContent=cur<n?`Step ${cur+1} of ${n}`:'Finished build';$('#mkCapT').textContent=cur<n?g.steps[cur][0]:g.name;if(U.mkFilm)U.mkFilm($('#mkStage'),g,cur);
    if(scroll)strip.scrollTo({left:cards[cur].offsetLeft-strip.offsetLeft-(strip.clientWidth-cards[cur].offsetWidth)/2,behavior:U.RM?'auto':'smooth'})};
  strip.mkSet=d=>set(cur+d,true);
  strip.addEventListener('click',e=>{const c=e.target.closest('.mk-step');if(c)set(cards.indexOf(c),true)});
  strip.addEventListener('scroll',()=>{if(strip.clientWidth>=cards[0].offsetWidth*2)return;const mid=strip.scrollLeft+strip.clientWidth/2;let j=0;cards.forEach((e,i)=>{if(e.offsetLeft-strip.offsetLeft<=mid)j=i});if(j!==cur)set(j)},{passive:true});
  strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();set(cur+(e.key==='ArrowRight'?1:-1),true)}});
  const boxes=[...strip.closest('.mk-guide').querySelectorAll('.mk-item input')];
  boxes.forEach((b,i)=>b.onchange=()=>{it.ticks[i]=b.checked;save()});
  set(Math.min(it.step||0,cards.length-1),!!it.step)}

/* saved makes: listed under the three options and on the Progress page; Open brings one back exactly as it was left */
function drawMine(){
  const h=ST.items.length?`<h3 style="margin-bottom:6px">Your makes</h3>${ST.items.map(it=>{const g=it.g,n=g.steps.length,need=g.materials.length+g.tools.length,got=(it.ticks||[]).filter(Boolean).length,st=Math.min((it.step||0)+1,n);
    return `<div class="trow"><div><b>${esc(g.name)}</b><div class="note">${esc(g.difficulty)}${g.time?' · '+esc(g.time):''} · ${got} of ${need} things gathered</div></div><div><div class="meter"><i style="width:${st/n*100}%;background:var(--leaf)"></i></div><div class="note">step ${st} of ${n}</div></div><a class="btn small ghost" href="#make" data-mkopen="${esc(g.name)}">Open</a></div>`}).join('')}`:'';
  $('#mkMine').innerHTML=h;$('#mkMine').hidden=!h||$('#mkPick').hidden;['#pgMakes','#fgMakes'].forEach(q=>{$(q).innerHTML=h;$(q).hidden=!h})}
function open(name){const it=ST.items.find(x=>x.g.name===name);if(!it)return;
  mode=null;ST.cur=name;save();$('#mkPick').hidden=true;$('#mkMine').hidden=true;$('#mkPanel').hidden=false;$('#mkForm').hidden=true;render(it,h=>{out.innerHTML=h})}
document.addEventListener('click',e=>{const a=e.target.closest('[data-mkopen]');if(a)open(a.dataset.mkopen)});

out.addEventListener('click',e=>{
  if(e.target.closest('[data-mknew]')){show(null);return}
  const st=e.target.closest('[data-mkgo]');if(st){$('#mkSteps').mkSet(+st.dataset.mkgo);return}
  const m=e.target.closest('[data-make]');if(m&&!busy){guide(m.dataset.make,m.dataset.have||null);return}
  const i=e.target.closest('[data-inside]');if(i){location.hash='#reverse';setTimeout(()=>{const n=$('#reName');if(n){n.value=i.dataset.inside;n.focus()}},300)}});
$('#mkForm').onsubmit=e=>{e.preventDefault();go()};
/* coming back to Make leaves the page as it was; after a reload the make you had open comes back */
U.inits.make=()=>{U.ai.paint();drawMine()};
U.inits.forge=drawMine;const dp=U.inits.progress;U.inits.progress=()=>{dp&&dp();drawMine()};
drawMine();if(ST.cur)open(ST.cur);else show(null);
if(location.hash==='#make')U.route();
})();
