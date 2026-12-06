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

const view=$('#v-make'),out=$('#mkOut');
const show=m=>{mode=m;$('#mkPick').hidden=!!m;$('#mkPanel').hidden=!m;out.innerHTML='';photos=[];thumbs();if(!m)return;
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
Write a build guide for a home or school workshop version they can really make (a simplified working model if the real thing needs a factory). 5 to 9 steps. Each step: a short imperative title and 2 to 3 sentences saying exactly what to do, with real sizes and numbers, and how they know it worked.
${SAFE}
Reply with only JSON: {"name":"","summary":"one sentence on what they end up with","difficulty":"Easy|Medium|Hard","time":"","materials":["item with size or quantity"],"tools":[""],"steps":[{"do":"","how":""}],"safety":[""],"science":"the physics or engineering that makes it work, 2 to 3 sentences"}`,{modelTier:'default'});
      if(r&&r.refused){put(`<div class="box warn"><p class="small">${esc(V.str(r.refused,300)||'Claude declined that request.')}</p></div>`);return}
      g={name:V.str(r.name,80)||name,summary:V.str(r.summary,240)||'',difficulty:V.pick(r.difficulty,['Easy','Medium','Hard'])||'Medium',time:V.str(r.time,30)||'',materials:V.arr(r.materials,20).map(x=>V.str(x,160)).filter(Boolean),tools:V.arr(r.tools,12).map(x=>V.str(x,120)).filter(Boolean),
        steps:V.arr(r.steps,10).map(s=>s&&[V.str(s.do,90),V.str(s.how,520)||'']).filter(s=>s&&s[0]),safety:V.arr(r.safety,8).map(x=>V.str(x,240)).filter(Boolean),science:V.str(r.science,600)||'',ai:true};
      if(g.steps.length<2)throw {code:'invalid_json'};
    }catch(e){put(`<div class="box warn"><p class="small">${esc(U.ai.why(e))}</p></div>`);return}
  }else{off=true;g=LIB.find(x=>x.name===name)||LIB.find(x=>x.kw.test(name))||LIB[0]}
  put(`<article class="card pad stack mk-guide">
   <div class="row" style="justify-content:space-between"><span class="row" style="gap:6px"><span class="tag">${esc(g.difficulty)}</span>${g.time?`<span class="note">${esc(g.time)}</span>`:''}</span>${g.ai?'<span class="tag aid">AI guide, unreviewed</span>':'<span class="tag rev">Written by the UNLOCK team</span>'}</div>
   <h2>How to make: ${esc(g.name)}</h2>${g.summary?`<p>${esc(g.summary)}</p>`:''}
   <div class="mk-lists"><div class="box"><h4>You need</h4><ul>${g.materials.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>${g.tools.length?`<div class="box"><h4>Tools</h4><ul>${g.tools.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}</div>
   ${g.safety.length?`<div class="box warn"><h4>Safety first</h4><ul>${g.safety.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
   <ol class="dsteps">${g.steps.map((s,i)=>`<li class="k${i%3}" style="--i:${i}"><span class="n">${i+1}</span><div><p class="do"><b class="act">${esc(s[0])}</b></p><p class="dd">${esc(s[1])}</p></div></li>`).join('')}</ol>
   ${g.science?`<div class="box real"><h4>Why it works</h4><p class="small">${esc(g.science)}</p></div>`:''}
   <div class="row"><button class="btn" data-inside="${esc(g.name)}">See how it fits together in 3D <span aria-hidden="true">→</span></button></div>
   ${g.ai?'<p class="note">Written by Claude for you. Check sizes and anything safety-related with a teacher or supervisor before you build.</p>':''}</article>`);
  if(off&&!$('.mk-off'))offlineNote(name&&g.name.toLowerCase()!==name.toLowerCase()?`A guide for "${name}" needs Claude.`:'')}

out.addEventListener('click',e=>{
  const m=e.target.closest('[data-make]');if(m&&!busy){guide(m.dataset.make,m.dataset.have||null);return}
  const i=e.target.closest('[data-inside]');if(i){location.hash='#reverse';setTimeout(()=>{const n=$('#reName');if(n){n.value=i.dataset.inside;n.focus()}},300)}});
$('#mkForm').onsubmit=e=>{e.preventDefault();go()};
U.inits.make=()=>{U.ai.paint();show(null)};
if(location.hash==='#make')U.route();
})();
