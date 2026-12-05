/* UNLOCK Reverse Engineering Studio.
   Pipeline: photos + details -> Claude analysis (stages A-C, streamed) -> Claude structured model (stage D, JSON)
   -> validation (schema, references, dependency loops, collisions) -> procedural 3D engine -> assembly and disassembly timeline.
   Nothing the AI returns is executed: it is data that is checked, clamped and then drawn. */
import * as THREE from './vendor/three.module.min.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {CSS2DRenderer,CSS2DObject} from './vendor/CSS2DRenderer.js';
import {MODELS,MODEL_LIST} from './studio-models.js';

const U=window.U,{$,$$,esc,toast,RM}=U;
const SHAPES=['box','cylinder','tube','sphere','cone','torus','capsule','gear','spring','wedge'];
const PROV=['observed','documented','inferred','estimated'];
const PROVTXT={observed:'Seen in the photo',documented:'From documentation',inferred:'Inferred (hidden or likely)',estimated:'Estimated'};
const STEP_T=2.4;

/* ================= validation ================= */
const num=(x,d,lo,hi)=>{const n=typeof x==='number'?x:parseFloat(x);return isFinite(n)?Math.min(hi,Math.max(lo,n)):d};
const str=(x,max=600)=>typeof x==='string'?x.trim().slice(0,max):'';
const vec=(a,d)=>Array.isArray(a)&&a.length===3?a.map((v,i)=>num(v,d?d[i]:0,-1e4,1e4)):d?d.slice():null;
const sid=x=>typeof x==='string'?x.toLowerCase().replace(/[^a-z0-9_-]+/g,'_').slice(0,40):'';
const hex=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x.trim())?x.trim():null;
function validate(raw){
  const fixes=[],m={};if(!raw||typeof raw!=='object')throw new Error('The model is not an object.');
  const o=raw.object||{};m.object={name:str(o.name,80)||'Unknown object',category:str(o.category,40),summary:str(o.summary,400),manufacturer:str(o.manufacturer,80)||null,model:str(o.model,80)||null,identification_confidence:num(o.identification_confidence,0.5,0,1)};
  m.sample=!!raw.sample;m.ai=!!raw.ai;m.units='mm';
  m.materials=(Array.isArray(raw.materials)?raw.materials:[]).slice(0,20).map(x=>({id:sid(x&&x.id),name:str(x&&x.name,60)||'Material',color:hex(x&&x.color)||'#9aa4ad'})).filter(x=>x.id);
  const seen=new Set();
  m.components=(Array.isArray(raw.components)?raw.components:[]).slice(0,60).map(c=>{if(!c||typeof c!=='object')return null;let id=sid(c.id);if(!id||seen.has(id)){fixes.push(`Dropped a part with a missing or repeated id (${str(String(c.id||"?"),40)}).`);return null}seen.add(id);
    let shape=SHAPES.includes(c.shape)?c.shape:'box';if(shape!==c.shape)fixes.push(`${id}: unknown shape "${str(String(c.shape),20)}" drawn as a box.`);
    const d=c.dims||{},L=(k,def)=>num(d[k],def,0.2,5000);
    const dims={w:L('w',50),h:L('h',50),d:L('d',50),r:L('r',10),ri:0,teeth:Math.round(num(d.teeth,16,6,120)),wire:L('wire',1),turns:num(d.turns,8,1,60),tube:L('tube',3)};
    dims.ri=num(d.ri,dims.r*0.7,0,dims.r*0.98);
    const mat=m.materials.find(x=>x.id===sid(c.material));
    return {id,name:str(c.name,80)||id,shape,dims,position:vec(c.position,[0,0,0]),rotation:vec(c.rotation,[0,0,0]),material:mat?mat.id:null,color:hex(c.color)||(mat&&mat.color)||'#9aa4ad',
      provenance:PROV.includes(c.provenance)?c.provenance:'estimated',hidden:!!c.hidden,confidence:num(c.confidence,0.5,0,1),
      function:str(c.function),shape_reason:str(c.shape_reason),material_reason:str(c.material_reason),physics:str(c.physics,800),igcse:(Array.isArray(c.igcse)?c.igcse:[]).map(x=>str(x,60)).filter(Boolean).slice(0,6),contribution:str(c.contribution)}}).filter(Boolean);
  if(!m.components.length)throw new Error('The model has no usable parts.');
  const ids=new Set(m.components.map(c=>c.id));
  m.connections=(Array.isArray(raw.connections)?raw.connections:[]).slice(0,120).map((j,i)=>{if(!j)return null;const a=sid(j.a),b=sid(j.b);if(!ids.has(a)||!ids.has(b)||a===b){fixes.push(`Dropped a joint between unknown parts (${str(String(j.a),40)} to ${str(String(j.b),40)}).`);return null}
    return {id:sid(j.id)||'j'+i,a,b,type:str(j.type,20)||'joint',point:vec(j.point,null)||null,reversible:j.reversible!==false,tool:str(j.tool,40)||null,note:str(j.note,200)}}).filter(Boolean);
  const used=new Set();
  m.assembly=(Array.isArray(raw.assembly)?raw.assembly:[]).slice(0,80).map(s=>{if(!s)return null;const c=sid(s.component);if(!ids.has(c)){fixes.push(`Dropped a step for an unknown part (${str(String(s.component),40)}).`);return null}if(used.has(c)){fixes.push(`${c}: appeared in two steps; kept the first.`);return null}used.add(c);
    let f=vec(s.from,[0,1,0]);const len=Math.hypot(...f);f=len>1e-6?f.map(v=>v/len):[0,1,0];
    return {component:c,from:f,distance:num(s.distance,-1,0,5000),action:str(s.action,300)||'Fit the part.',science:str(s.science,400),tool:str(s.tool,60)||null,caution:str(s.caution,200)||null}}).filter(Boolean);
  m.components.forEach(c=>{if(!used.has(c.id)){m.assembly.push({component:c.id,from:[0,1,0],distance:-1,action:`Fit the ${c.name.toLowerCase()}.`,science:'',tool:null,caution:null});fixes.push(`${c.name}: had no assembly step, so it was added at the end.`)}});
  m.tools=(Array.isArray(raw.tools)?raw.tools:[]).slice(0,12).map(t=>({name:str(t&&t.name,60),why:str(t&&t.why,160)})).filter(t=>t.name);
  m.sources=(Array.isArray(raw.sources)?raw.sources:[]).slice(0,8).map(s=>({title:str(s&&s.title,140),url:s&&typeof s.url==='string'&&/^https:\/\//.test(s.url)?s.url.slice(0,300):null,type:str(s&&s.type,30)})).filter(s=>s.title);
  m.assumptions=(Array.isArray(raw.assumptions)?raw.assumptions:[]).map(x=>str(x,240)).filter(Boolean).slice(0,10);
  m.warnings=(Array.isArray(raw.warnings)?raw.warnings:[]).map(x=>str(x,240)).filter(Boolean).slice(0,10);
  m.fixes=fixes;return m}

/* ================= geometry ================= */
function geom(c){const d=c.dims;let g;
  switch(c.shape){
   case 'cylinder':g=new THREE.CylinderGeometry(d.r,d.r,d.h,32);break;
   case 'cone':g=new THREE.ConeGeometry(d.r,d.h,32);break;
   case 'sphere':g=new THREE.SphereGeometry(d.r,32,20);break;
   case 'torus':g=new THREE.TorusGeometry(d.r,Math.min(d.tube,d.r*0.9),16,48);break;
   case 'capsule':g=new THREE.CapsuleGeometry(d.r,Math.max(0.1,d.h-2*d.r),8,20);break;
   case 'tube':{const h=d.h/2,pts=[[d.ri,-h],[d.r,-h],[d.r,h],[d.ri,h],[d.ri,-h]].map(([x,y])=>new THREE.Vector2(x,y));g=new THREE.LatheGeometry(pts,40);break}
   case 'spring':{const R=Math.max(0.2,d.r-d.wire),T=d.turns,H=d.h;const curve=new THREE.Curve();curve.getPoint=(t,o=new THREE.Vector3())=>o.set(R*Math.cos(t*T*2*Math.PI),-H/2+H*t,R*Math.sin(t*T*2*Math.PI));g=new THREE.TubeGeometry(curve,Math.round(T*24),d.wire,8,false);break}
   case 'gear':{const z=d.teeth,r=d.r,m=2*r/z,ra=r+m,rf=Math.max(r*0.3,r-1.25*m),s=new THREE.Shape();
     for(let i=0;i<z;i++){const a=i/z*2*Math.PI,p=2*Math.PI/z,P=[[rf,a-p*0.5],[rf,a-p*0.25],[ra,a-p*0.12],[ra,a+p*0.12],[rf,a+p*0.25]];P.forEach(([rr,aa],k)=>{const x=rr*Math.cos(aa),y=rr*Math.sin(aa);(i===0&&k===0)?s.moveTo(x,y):s.lineTo(x,y)})}
     s.closePath();const hole=new THREE.Path();hole.absarc(0,0,Math.max(1,r*0.16),0,Math.PI*2,true);s.holes.push(hole);
     g=new THREE.ExtrudeGeometry(s,{depth:d.h,bevelEnabled:false,curveSegments:4});g.translate(0,0,-d.h/2);g.rotateX(-Math.PI/2);break}
   case 'wedge':{const s=new THREE.Shape();s.moveTo(-d.w/2,-d.h/2);s.lineTo(d.w/2,-d.h/2);s.lineTo(-d.w/2,d.h/2);s.closePath();g=new THREE.ExtrudeGeometry(s,{depth:d.d,bevelEnabled:false});g.translate(0,0,-d.d/2);break}
   default:g=new THREE.BoxGeometry(d.w,d.h,d.d)}
  return g}
function matFor(c,model){const name=((model.materials.find(x=>x.id===c.material)||{}).name||'')+' '+c.material;
  const metal=/steel|metal|brass|alumin|iron|copper|chrome|zinc/i.test(name),wood=/wood|oak|beech|pine|ply|mdf|birch|walnut|bamboo/i.test(name),rubber=/rubber|silicone|foam|fabric/i.test(name),glass=/glass|acrylic|clear/i.test(name);
  return new THREE.MeshStandardMaterial({color:c.color,metalness:metal?0.75:0.02,roughness:metal?0.32:wood?0.72:rubber?0.92:glass?0.08:0.45,transparent:true,opacity:glass?0.55:1})}

/* ================= collision and sequence checks ================= */
function analyseSequence(model,meshes){
  const issues=[],box={},conn=new Set();model.connections.forEach(j=>{conn.add(j.a+'|'+j.b);conn.add(j.b+'|'+j.a)});
  const tmp=new THREE.Object3D();
  model.components.forEach(c=>{const g=meshes[c.id].geometry;g.computeBoundingBox();tmp.position.set(...c.position);tmp.rotation.set(...c.rotation.map(THREE.MathUtils.degToRad));tmp.updateMatrix();box[c.id]=g.boundingBox.clone().applyMatrix4(tmp.matrix)});
  const ext=b=>{const s=new THREE.Vector3();b.getSize(s);return [s.x,s.y,s.z].sort((a,b)=>a-b)};
  const fitsIn=(inner,outer)=>{const co=model.components.find(c=>c.id===outer);if(!co||!['tube','spring'].includes(co.shape))return false;const di=2*(co.shape==='spring'?co.dims.r-co.dims.wire:co.dims.ri)+0.6;const e=ext(box[inner]);return e[0]<=di&&e[1]<=di};
  const shrink=(b,k=1)=>b.clone().expandByScalar(-k);
  const placed=[];model.assembly.forEach((s,k)=>{const c=s.component;const b=box[c];const size=new THREE.Vector3();b.getSize(size);if(s.distance<0)s.distance=Math.max(60,size.length()*0.9);
    if(k>0&&!model.connections.some(j=>(j.a===c&&placed.includes(j.b))||(j.b===c&&placed.includes(j.a))))issues.push({level:'warn',step:k,text:`Step ${k+1}: ${nameOf(model,c)} is not joined to anything fitted before it, so it would float. Check the joints or the order.`});
    const hit=new Set();for(let i=0;i<=12;i++){const off=new THREE.Vector3(...s.from).multiplyScalar(s.distance*i/12);const mb=shrink(b).translate(off);
      placed.forEach(p=>{if(hit.has(p)||conn.has(c+'|'+p))return;if(mb.intersectsBox(shrink(box[p]))&&!fitsIn(c,p)&&!fitsIn(p,c)){hit.add(p)}})}
    hit.forEach(p=>issues.push({level:'collide',step:k,text:`Step ${k+1}: ${nameOf(model,c)} may pass through ${nameOf(model,p)} on its way ${s.from[1]>0.7?'down':s.from[1]<-0.7?'up':'in'}. Rough check with bounding boxes.`}));
    placed.push(c)});
  return {issues,box}}
const nameOf=(m,id)=>(m.components.find(c=>c.id===id)||{name:id}).name;

/* ================= view markup ================= */
const sec=document.createElement('section');sec.className='view band re';sec.id='v-reverse';sec.hidden=true;
sec.innerHTML=`<div class="app re-app">
 <div class="apphead"><div><span class="tag">Reverse Engineering Studio</span><h1 style="margin-top:12px">Take anything apart, then build it back</h1><p class="lead" style="margin-top:10px">Upload a photo of a real object. Claude identifies it, works out its parts, materials and joints, and the studio turns that into a 3D model you can take apart and rebuild step by step.</p></div>
  <span data-ai-badge></span></div>
 <form class="card pad re-input" id="reForm">
  <div class="re-drop" id="reDrop"><input type="file" id="rePhotos" accept="image/jpeg,image/png,image/webp" multiple hidden><button type="button" class="btn" id="rePick">Add photos</button><span class="note" id="rePhotoNote">Photos are the only thing you must give. Up to 4.</span><div class="re-thumbs" id="reThumbs"></div></div>
  <div class="re-fields">
   <label class="f">Object name<input id="reName" placeholder="e.g. folding chair"></label>
   <label class="f">Maker and model<input id="reMaker" placeholder="optional"></label>
   <label class="f">Rough size<input id="reSize" placeholder="e.g. 45 × 50 × 85 cm"></label>
   <label class="f">Product web page<input id="reUrl" placeholder="https://… (sent as text: the studio can't open web pages)"></label>
   <label class="f re-wide">Anything else, or paste text from the manual<textarea id="reNotes" rows="2" placeholder="Notes, materials you know, steps from the instructions…"></textarea></label>
  </div>
  <div class="row re-go"><div class="row" style="gap:6px"><span class="note">Or open a sample:</span><span id="reSamples" class="row" style="gap:6px"></span></div><div class="row" style="gap:8px"><button type="button" class="btn ghost small" id="reStop" hidden>Stop</button><button class="btn lime" id="reRun">Reverse-engineer it</button></div></div>
  <p class="note" id="reCost"></p>
 </form>
 <div class="re-stages card pad" id="reStages" hidden></div>
 <div class="re-main" id="reMain" hidden>
  <aside class="re-side card" id="reSide"><div class="re-side-h"><b>Parts</b><button class="ib" id="reSideT" aria-label="Collapse the parts list" aria-expanded="true">⟨</button></div><div class="re-legend"><span><i class="pv observed"></i>seen</span><span><i class="pv documented"></i>documented</span><span><i class="pv inferred"></i>inferred</span><span><i class="pv estimated"></i>estimated</span></div><ol id="reParts" class="re-parts"></ol></aside>
  <div class="re-view">
   <div class="re-vp" id="reVp"><div class="re-cv" id="reCv"></div><div class="re-hud"><b id="reTitle"></b><span id="reBadge"></span></div><div class="re-step" id="reStep" aria-live="polite"></div>
    <div class="re-tools"><label><input type="checkbox" id="reLabels" checked> Labels</label><label><input type="checkbox" id="reXray"> X-ray</label><label>Exploded<input type="range" id="reExplode" min="0" max="1" step="0.01" value="0"></label><label>See-through<input type="range" id="reFade" min="0.08" max="1" step="0.01" value="1"></label></div></div>
   <div class="re-tl card">
    <div class="row re-tl-top"><div class="cmp" role="group" aria-label="Mode"><button class="chip on" data-mode="assembly">Assembly</button><button class="chip" data-mode="disassembly">Disassembly</button></div>
     <div class="row re-btns"><button class="ib" id="reRestart" title="Rewind to the start" aria-label="Rewind">⏮</button><button class="ib" id="rePrev" aria-label="Previous step">◀</button><button class="ib big" id="rePlay" aria-label="Play">▶</button><button class="ib" id="reNext" aria-label="Next step">▶|</button>
      <select id="reSpeed" aria-label="Playback speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
      <button class="btn ghost small" id="reRec">Record video</button><button class="btn ghost small" id="reJson">Save model JSON</button></div></div>
    <div class="re-scrub"><input type="range" id="reScrub" min="0" max="1000" value="0" aria-label="Timeline"><div class="re-ticks" id="reTicks"></div></div>
    <div class="re-time"><span id="reTime">0.0 s</span><span id="reStepN"></span></div>
   </div>
  </div>
  <aside class="re-info"><div class="card pad stack" id="reInfo"></div></aside>
 </div>
 <div class="re-lower" id="reLower" hidden>
  <div class="card pad stack"><h3>Step-by-step instructions</h3><ol class="re-steps" id="reSteps"></ol></div>
  <div class="stack"><div class="card pad stack"><h3>Materials and parts needed</h3><div class="scroll"><table class="cls"><thead><tr><th>Material</th><th>Parts</th><th>Qty</th></tr></thead><tbody id="reBom"></tbody></table></div></div>
   <div class="card pad stack"><h3>Tools</h3><ul class="re-tlist" id="reTools"></ul></div>
   <div class="card pad stack"><h3>Checks and honesty report</h3><div id="reReport"></div></div></div>
 </div>
 <div class="re-modal" id="reModal" hidden><div class="card pad stack"><h3>Your video</h3><video id="reVideo" controls playsinline></video><p class="note" id="reVidNote"></p><div class="row"><button class="btn" id="reVidSave">Save video</button><button class="btn ghost" id="reVidClose">Close</button></div></div></div>
</div>`;
$('main').appendChild(sec);
const css=document.createElement('style');css.textContent=`
.re-app{max-width:1500px}
.re-input{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:20px;margin-bottom:18px}
.re-drop{border:1.5px dashed var(--line);border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:10px;align-items:flex-start;justify-content:center;background:var(--card2);min-height:150px;transition:border-color .2s,background .2s}
.re-drop.over{border-color:#3d8bfd;background:#eef5ff}
.re-thumbs{display:flex;gap:8px;flex-wrap:wrap}.re-thumbs figure{position:relative;margin:0}.re-thumbs img{width:70px;height:70px;object-fit:cover;border-radius:10px;display:block}
.re-thumbs button{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:0;background:var(--night);color:#fff;cursor:pointer;font-size:12px}
.re-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px}.re-fields .f{display:grid;gap:4px;font-size:13.5px;font-weight:600}.re-fields input,.re-fields textarea{font:inherit;font-weight:400;padding:9px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--card);width:100%;box-sizing:border-box}
.re-wide{grid-column:1/-1}.re-go{grid-column:1/-1;justify-content:space-between;gap:12px;flex-wrap:wrap}#reCost{grid-column:1/-1;margin:-8px 0 0}
.re-stages{margin-bottom:18px;display:grid;gap:12px}
.re-stg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.re-stg div{padding:10px 12px;border-radius:12px;background:var(--card2);font-size:13px;display:grid;gap:2px;border:1px solid var(--line)}
.re-stg div b{font-size:13.5px}.re-stg div.on{background:#eaf3ff;border-color:#3d8bfd}.re-stg div.done{background:var(--sage);border-color:var(--fern)}.re-stg div.bad{background:#fbf0e8;border-color:var(--coral)}
.re-anal{white-space:pre-wrap;font-size:14px;line-height:1.55;max-height:220px;overflow:auto;background:#0f1e19;color:#dfe9dc;border-radius:12px;padding:14px 16px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px}
.re-main{display:grid;grid-template-columns:250px minmax(0,1fr) 340px;gap:16px;align-items:start}
.re-main.collapsed{grid-template-columns:52px minmax(0,1fr) 340px}.re-main.collapsed .re-parts,.re-main.collapsed .re-legend,.re-main.collapsed .re-side-h b{display:none}
.re-side{padding:12px;position:sticky;top:90px;max-height:calc(100vh - 110px);overflow:auto}
.re-side-h{display:flex;justify-content:space-between;align-items:center;padding:2px 4px 8px}
.re-legend{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:11.5px;color:var(--muted);padding:0 4px 8px}
.pv{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px;vertical-align:0}.pv.observed{background:#2f6b54}.pv.documented{background:#3d8bfd}.pv.inferred{background:#f0a173}.pv.estimated{background:#c9b16a}
.re-parts{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.re-parts li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;padding:8px 8px;border-radius:10px;cursor:pointer;font-size:13.5px;border:1px solid transparent}
.re-parts li:hover{background:var(--card2)}.re-parts li.sel{background:#eaf3ff;border-color:#3d8bfd}.re-parts li.cur{box-shadow:inset 3px 0 0 #3d8bfd}
.re-parts li small{display:block;color:var(--muted);font-size:11.5px}.re-parts button{border:0;background:none;cursor:pointer;font-size:14px;opacity:.7}
.re-view{display:grid;gap:12px;min-width:0}
.re-vp{position:relative;height:min(62vh,600px);border-radius:20px;overflow:hidden;background:radial-gradient(120% 100% at 50% 10%,#335a4a 0%,#1a3128 55%,#10201a 100%);touch-action:none}
.re-vp canvas{display:block}.re-cv{position:absolute;inset:0}
.re-hud{position:absolute;left:16px;right:16px;top:14px;flex-wrap:wrap;display:flex;gap:10px;align-items:center;z-index:2;color:#eef3e2;pointer-events:none}.re-hud b{font-family:var(--display);font-size:18px}
.re-tag{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(240,161,115,.2);color:#f6c7a8}.re-tag.ai{background:rgba(61,139,253,.22);color:#b9d6ff}
.re-step{position:absolute;left:16px;right:16px;bottom:14px;z-index:2;color:#eef3e2;background:rgba(12,24,20,.78);backdrop-filter:blur(8px);border:1px solid rgba(228,238,178,.14);border-radius:14px;padding:12px 16px;font-size:14px;display:grid;gap:4px;pointer-events:none}
.re-step b{font-size:15px}.re-step .k{color:#9fc3ff;font-weight:700;font-size:12px;letter-spacing:.04em;text-transform:uppercase}.re-step:empty{display:none}
.re-tools{position:absolute;left:14px;right:14px;top:48px;z-index:2;display:flex;gap:8px;flex-wrap:wrap;color:#dfe9dc;font-size:12.5px}
.re-tools label{display:flex;gap:6px;align-items:center;background:rgba(12,24,20,.6);padding:5px 10px;border-radius:999px}.re-tools input[type=range]{width:80px;height:18px;accent-color:#3d8bfd}
.p3label{font:600 11.5px Figtree,sans-serif;color:#eef3e2;background:rgba(12,24,20,.72);padding:3px 8px;border-radius:999px;white-space:nowrap;pointer-events:none;border:1px solid rgba(228,238,178,.18)}
.p3label.cur{background:#3d8bfd;border-color:#3d8bfd;color:#fff}.p3label.sel{background:var(--lime);color:var(--forest)}
.re-tl{padding:12px 16px;display:grid;gap:8px}.re-tl-top{justify-content:space-between;gap:10px;flex-wrap:wrap}.re-btns{gap:6px;flex-wrap:wrap}
.re-btns .ib{width:38px;height:38px;font-size:13px}.re-btns .ib.big{width:46px;height:46px;background:var(--forest);color:var(--lime);border-color:var(--forest)}
.re-btns select{width:auto;font:inherit;padding:7px 8px;border-radius:10px;border:1.5px solid var(--line);background:var(--card)}
.re-scrub{position:relative}.re-scrub input{width:100%;accent-color:#3d8bfd}
.re-ticks{position:absolute;left:8px;right:8px;top:-2px;height:6px;pointer-events:none}.re-ticks i{position:absolute;top:0;width:2px;height:6px;background:var(--fern);opacity:.5}.re-ticks i.w{background:var(--coral);opacity:1;height:8px}
.re-time{display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}
.re-info{position:sticky;top:90px;max-height:calc(100vh - 110px);overflow:auto}
.re-info h3{font-size:22px}.re-info h4{margin:0 0 4px;font-size:13px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.re-chips{display:flex;flex-wrap:wrap;gap:6px}.re-chips span{font-size:12px;padding:3px 9px;border-radius:999px;background:var(--lime);color:var(--forest);font-weight:600}
.re-conf{height:6px;border-radius:999px;background:var(--card2);overflow:hidden}.re-conf i{display:block;height:100%;background:linear-gradient(90deg,#f0a173,#2f6b54)}
.re-edit{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.re-edit input{width:100%;box-sizing:border-box;padding:6px 8px;border-radius:8px;border:1.5px solid var(--line);font:inherit;font-size:13px}
.re-lower{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;margin-top:16px}
.re-steps{margin:0;padding:0;list-style:none;display:grid;gap:6px;counter-reset:s}
.re-steps li{display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;padding:10px 12px;border-radius:12px;cursor:pointer;border:1px solid var(--line);background:var(--card)}
.re-steps li::before{counter-increment:s;content:counter(s);width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--card2);font-weight:700;font-size:12.5px}
.re-steps li.cur{border-color:#3d8bfd;background:#f2f7ff}.re-steps li.cur::before{background:#3d8bfd;color:#fff}.re-steps li.done::before{content:"✓";background:var(--fern);color:#fff}
.re-steps li small{color:var(--muted);display:block}.re-steps .warn{color:var(--coral);font-weight:600}
.re-tlist{margin:0;padding-left:18px;display:grid;gap:4px;font-size:14.5px}
.re-rep{display:grid;gap:6px;font-size:13.5px}.re-rep div{padding:8px 10px;border-radius:10px;background:var(--card2)}.re-rep .collide{background:#fbf0e8}.re-rep .ok{background:var(--sage)}
.re-modal{position:fixed;inset:0;z-index:200;background:rgba(10,20,16,.6);display:grid;place-items:center;padding:20px}.re-modal .card{max-width:760px;width:100%}.re-modal video{width:100%;border-radius:12px;background:#000}
@media(max-width:1200px){.re-main{grid-template-columns:220px minmax(0,1fr)}.re-info{grid-column:1/-1;position:static;max-height:none}}
@media(max-width:860px){.re-input{grid-template-columns:1fr}.re-fields{grid-template-columns:1fr}.re-main,.re-main.collapsed{grid-template-columns:1fr}.re-side{position:static;max-height:240px;order:2}.re-view{order:1}.re-info{order:3}.re-lower{grid-template-columns:1fr}.re-stg{grid-template-columns:repeat(2,minmax(0,1fr))}.re-vp{display:flex;flex-direction:column;height:auto}.re-cv{position:relative;inset:auto;height:48vh;order:3}.re-hud{position:static;padding:12px 14px 0;order:1}.re-hud b{font-size:16px}.re-tools{position:static;order:2;padding:10px 12px 4px;gap:6px}.re-tools label{padding:4px 9px;font-size:12px}.re-tools input[type=range]{width:60px}.re-step{position:static;order:4;margin:0 10px 10px;font-size:13px}.re-step span:not(.k){display:none}}
`;document.head.appendChild(css);

/* ================= three.js scene ================= */
const vp=$('#reCv');let renderer=null,scene,camera,controls,labelR,root,ground,raf=0;
function initGL(){if(renderer)return true;
  try{renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});}catch(e){vp.insertAdjacentHTML('beforeend','<p class="note" style="color:#fff;padding:60px 20px">3D needs WebGL, which this browser has turned off.</p>');return false}
  renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
  vp.appendChild(renderer.domElement);
  labelR=new CSS2DRenderer();labelR.domElement.style.cssText='position:absolute;inset:0;pointer-events:none';vp.appendChild(labelR.domElement);
  scene=new THREE.Scene();scene.background=new THREE.Color(0x1f3a30);scene.fog=new THREE.Fog(0x1f3a30,14,40);camera=new THREE.PerspectiveCamera(40,1,0.01,500);
  scene.add(new THREE.HemisphereLight(0xeef6ff,0x22332b,1.1));const sun=new THREE.DirectionalLight(0xffffff,2.2);sun.position.set(4,8,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5});scene.add(sun);
  const fill=new THREE.DirectionalLight(0x9fc3ff,0.7);fill.position.set(-5,3,-4);scene.add(fill);
  ground=new THREE.Mesh(new THREE.CircleGeometry(6,64),new THREE.ShadowMaterial({opacity:0.28}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const grid=new THREE.GridHelper(12,24,0x3d8bfd,0x2a4a3e);grid.material.opacity=0.22;grid.material.transparent=true;scene.add(grid);ground.userData.grid=grid;
  controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=0.08;
  renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});renderer.domElement.addEventListener('pointerup',pick);
  new ResizeObserver(size).observe(vp);size();return true}
let down=null;
function size(){if(!renderer)return;const w=vp.clientWidth,h=vp.clientHeight;renderer.setSize(w,h);labelR.setSize(w,h);camera.aspect=w/Math.max(1,h);camera.updateProjectionMatrix()}

/* ================= model state ================= */
let M=null,meshes={},labels={},SEQ=null,scale=1,center=new THREE.Vector3(),markers=null;
const T={mode:'assembly',t:0,playing:false,speed:1,sel:null};
function order(){return T.mode==='assembly'?M.assembly:[...M.assembly].reverse()}
const total=()=>M.assembly.length*STEP_T;
function load(raw,how){
  let m;try{m=validate(raw)}catch(e){toast&&toast('That model could not be used: '+e.message);return false}
  if(!initGL())return false;
  if(root){scene.remove(root);markers&&markers.clear();root.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose&&o.material.dispose()});Object.values(labels).forEach(l=>l.element.remove())}
  M=m;M.how=how;meshes={};labels={};root=new THREE.Group();
  M.components.forEach(c=>{const mesh=new THREE.Mesh(geom(c),matFor(c,M));mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.id=c.id;mesh.rotation.set(...c.rotation.map(THREE.MathUtils.degToRad));mesh.position.set(...c.position);root.add(mesh);meshes[c.id]=mesh;
    const el=document.createElement('div');el.className='p3label';el.textContent=c.name;const lab=new CSS2DObject(el);mesh.add(lab);labels[c.id]=lab});
  SEQ=analyseSequence(M,meshes);
  // fit the model into a ~4 unit box resting on the grid
  const bb=new THREE.Box3();Object.values(SEQ.box).forEach(b=>bb.union(b));const sz=new THREE.Vector3();bb.getSize(sz);scale=4/Math.max(sz.x,sz.y,sz.z,1);bb.getCenter(center);
  root.scale.setScalar(scale);root.position.set(-center.x*scale,-bb.min.y*scale,-center.z*scale);scene.add(root);
  markers=new THREE.Group();root.add(markers);
  const r=Math.max(sz.x,sz.y,sz.z)*scale;camera.position.set(r*1.15,r*0.95,r*1.55);controls.target.set(0,sz.y*scale*0.45,0);camera.near=r/200;camera.far=r*40;camera.updateProjectionMatrix();controls.update();
  T.t=0;T.playing=false;T.sel=null;$('#reExplode').value=0;
  $('#reMain').hidden=false;$('#reLower').hidden=false;
  drawAll();size();kick();return true}

/* ================= animation ================= */
const MK={g:new THREE.SphereGeometry(1,16,12),lock:new THREE.MeshBasicMaterial({color:0x8fe3a1,transparent:true,opacity:0.9,depthTest:false}),release:new THREE.MeshBasicMaterial({color:0xf0a173,transparent:true,opacity:0.9,depthTest:false}),free:new THREE.MeshBasicMaterial({color:0x9fc3ff,transparent:true,opacity:0.9,depthTest:false})};
const ease=x=>x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function stepAt(t){return Math.min(M.assembly.length-1,Math.floor(t/STEP_T))}
function apply(t){
  const O=order(),k=stepAt(t),u=Math.min(1,(t-k*STEP_T)/STEP_T),xray=$('#reXray').checked,fade=+$('#reFade').value,expl=+$('#reExplode').value;
  const idx={};O.forEach((s,i)=>idx[s.component]=i);
  M.components.forEach(c=>{const s=O[idx[c.id]],i=idx[c.id],mesh=meshes[c.id],mat=mesh.material;let off=0,op=1,cur=false;
    if(T.mode==='assembly'){if(i<k)off=0;else if(i>k)off=1;else{off=1-ease(Math.min(1,Math.max(0,(u-0.18)/0.64)));cur=true}}
    else{if(i<k)off=1;else if(i>k)off=0;else{off=ease(Math.min(1,Math.max(0,(u-0.18)/0.64)));cur=true}}
    const waiting=off>=0.999&&!cur;op=waiting?0.13:1;
    if(!waiting&&!cur&&T.sel&&T.sel!==c.id)op*=fade;if(c.hidden&&!xray&&!cur&&T.sel!==c.id&&!waiting)op*=0.35;
        mesh.position.set(...c.position.map((p,j)=>p+s.from[j]*s.distance*(off+(off<0.001?expl:0))));
    mesh.rotation.set(...c.rotation.map(THREE.MathUtils.degToRad));
    const jt=M.connections.find(j=>(j.a===c.id||j.b===c.id)&&/screw|bolt|thread/.test(j.type));
    if(jt&&cur&&off>0)mesh.rotateOnWorldAxis(new THREE.Vector3(...s.from),off*Math.PI*4);
    mat.opacity=op;mat.depthWrite=op>0.6;mat.emissive.setHex(cur?0x2f7bff:T.sel===c.id?0x3a5f10:0x000000);mat.emissiveIntensity=cur?0.35+0.25*Math.sin(t*6):T.sel===c.id?0.35:0;
    mesh.castShadow=op>0.6;
    const L=labels[c.id];L.visible=$('#reLabels').checked?(cur||T.sel===c.id||(!waiting&&op>0.5&&M.components.length<=14)):(cur||T.sel===c.id);L.element.className='p3label'+(cur?' cur':T.sel===c.id?' sel':'')});
  // joint markers for the current step
  markers.clear();const s=O[k];if(s&&u>0.02){const ph=T.mode==='assembly'?(u>0.82?'lock':'free'):(u<0.18?'release':'free');
    M.connections.filter(j=>j.a===s.component||j.b===s.component).forEach(j=>{const other=j.a===s.component?j.b:j.a;const oi=O.findIndex(x=>x.component===other);const present=T.mode==='assembly'?oi<k:oi>k;if(!present)return;
      const p=j.point||M.components.find(c=>c.id===s.component).position;const mk=new THREE.Mesh(MK.g,MK[ph]);
      mk.scale.setScalar(0.05/scale*(1+0.25*Math.sin(t*10)));mk.position.set(...p);markers.add(mk)})}
  // overlay text
  const st=$('#reStep');if(s){const c=M.components.find(x=>x.id===s.component);const joints=M.connections.filter(j=>j.a===c.id||j.b===c.id);const perm=joints.some(j=>!j.reversible);
    st.innerHTML=`<span class="k">Step ${k+1} of ${O.length} · ${T.mode==='assembly'?'Attach':'Remove'}: ${esc(c.name)}</span><b>${esc(T.mode==='assembly'?s.action:disText(s,c,joints))}</b>${s.science?`<span>${esc(s.science)}</span>`:''}${T.mode==='disassembly'&&perm?'<span style="color:#f6c7a8">Permanent joint: in real life this would damage the part.</span>':''}`}
  $('#reScrub').value=Math.round(t/total()*1000);$('#reTime').textContent=t.toFixed(1)+' s of '+total().toFixed(1)+' s';$('#reStepN').textContent=`Step ${k+1} of ${O.length}`;
  $$('#reSteps li').forEach((li,i)=>{li.classList.toggle('cur',i===k);li.classList.toggle('done',i<k)});$$('#reParts li').forEach(li=>li.classList.toggle('cur',li.dataset.id===(s&&s.component)))}
function disText(s,c,joints){const how=joints.map(j=>j.type).filter((v,i,a)=>a.indexOf(v)===i);return `Release the ${how.join(' and ')||'joint'} and lift out the ${c.name.toLowerCase()}.`}
let last=0;
function loop(now){raf=0;if($('#v-reverse').hidden||!M)return;const dt=Math.min(0.05,(now-(last||now))/1000);last=now;
  if(T.playing){T.t+=dt*T.speed;if(T.t>=total()){T.t=total()-1e-3;T.playing=false;setPlay();if(rec)stopRec()}}
  apply(T.t);controls.update();renderer.render(scene,camera);labelR.render(scene,camera);raf=requestAnimationFrame(loop)}
const kick=()=>{if(!raf){last=0;raf=requestAnimationFrame(loop)}};
function setPlay(){$('#rePlay').textContent=T.playing?'❚❚':'▶';$('#rePlay').setAttribute('aria-label',T.playing?'Pause':'Play')}
function pick(e){if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5||!M)return;const r=renderer.domElement.getBoundingClientRect();const p=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const ray=new THREE.Raycaster();ray.setFromCamera(p,camera);
  const hit=ray.intersectObjects(Object.values(meshes),false).find(h=>h.object.material.opacity>0.2);select(hit?hit.object.userData.id:null)}

/* ================= panels ================= */
function select(id){T.sel=id;$$('#reParts li').forEach(li=>li.classList.toggle('sel',li.dataset.id===id));drawInfo()}
function drawAll(){
  $('#reTitle').textContent=M.object.name;$('#reBadge').innerHTML=M.sample?'<span class="re-tag">Sample model, written by the UNLOCK team</span>':M.ai?'<span class="re-tag ai">AI reconstruction: approximate, not verified</span>':'';
  $('#reParts').innerHTML=M.components.map(c=>`<li data-id="${esc(c.id)}"><i class="pv ${c.provenance}" title="${esc(PROVTXT[c.provenance])}"></i><span>${esc(c.name)}<small>${esc(PROVTXT[c.provenance])}${c.hidden?' · hidden':''} · ${Math.round(c.confidence*100)}%</small></span><button data-eye="${esc(c.id)}" aria-label="Show or hide ${esc(c.name)}" title="Show or hide">👁</button></li>`).join('');
  const w=new Set(SEQ.issues.filter(i=>i.level==='collide').map(i=>i.step));
  $('#reTicks').innerHTML=M.assembly.map((s,i)=>`<i class="${w.has(i)?'w':''}" style="left:${i/M.assembly.length*100}%"></i>`).join('');
  drawSteps();drawBom();drawReport();drawInfo();setPlay()}
function drawSteps(){const O=order(),w=new Set(SEQ.issues.filter(i=>i.level==='collide').map(i=>T.mode==='assembly'?i.step:M.assembly.length-1-i.step));
  $('#reSteps').innerHTML=O.map((s,i)=>{const c=M.components.find(x=>x.id===s.component);const joints=M.connections.filter(j=>j.a===c.id||j.b===c.id);
    return `<li data-step="${i}"><span><b>${esc(T.mode==='assembly'?s.action:disText(s,c,joints))}</b><small>${esc(c.name)}${s.tool?' · Tool: '+esc(s.tool):''}${joints.length?' · '+joints.length+' joint'+(joints.length>1?'s':''):''}</small>${s.caution?`<small class="warn">${esc(s.caution)}</small>`:''}${w.has(i)?'<small class="warn">Possible collision on this step: check the order.</small>':''}</span></li>`}).join('')}
function drawBom(){const g={};M.components.forEach(c=>{const k=c.material||'other';(g[k]=g[k]||[]).push(c)});
  $('#reBom').innerHTML=Object.entries(g).map(([k,cs])=>{const mt=M.materials.find(x=>x.id===k);return `<tr><td><i class="pv" style="background:${esc((mt&&mt.color)||cs[0].color)}"></i>${esc(mt?mt.name:'Unspecified')}</td><td>${cs.map(c=>esc(c.name)+' <small class="muted">('+dimTxt(c)+')</small>').join('<br>')}</td><td>${cs.length}</td></tr>`}).join('');
  $('#reTools').innerHTML=(M.tools.length?M.tools:[{name:'None listed',why:''}]).map(t=>`<li><b>${esc(t.name)}</b>${t.why?': '+esc(t.why):''}</li>`).join('')}
function dimTxt(c){const d=c.dims,f=x=>Math.round(x*10)/10;return c.shape==='box'||c.shape==='wedge'?`${f(d.w)} × ${f(d.h)} × ${f(d.d)} mm`:c.shape==='gear'?`${d.teeth} teeth, ${f(d.r*2)} mm across`:['cylinder','tube','cone','capsule','spring'].includes(c.shape)?`${f(d.r*2)} mm across, ${f(d.h)} mm long`:`${f(d.r*2)} mm across`}
function drawReport(){const col=SEQ.issues.filter(i=>i.level==='collide'),warn=SEQ.issues.filter(i=>i.level==='warn');const est=M.components.filter(c=>c.provenance!=='observed'&&c.provenance!=='documented').length;
  $('#reReport').innerHTML=`<div class="re-rep">
   <div class="${M.sample?'':'collide'}">${M.sample?'Sample model written by the UNLOCK team to test the studio. Typical sizes, not measured from a real product.':'AI reconstruction. Geometry is approximate and is <b>not</b> verified engineering documentation.'}</div>
   <div class="${col.length?'collide':'ok'}">${col.length?`${col.length} possible collision${col.length>1?'s':''} found:<br>`+col.map(i=>esc(i.text)).join('<br>'):'Collision check: no part passes through another on its path (rough check with bounding boxes).'}</div>
   ${warn.length?`<div class="collide">${warn.map(i=>esc(i.text)).join('<br>')}</div>`:'<div class="ok">Sequence check: every part joins something fitted before it.</div>'}
   <div>${est} of ${M.components.length} parts are inferred or estimated rather than seen or documented.</div>
   ${M.fixes.length?`<div>Validation fixed ${M.fixes.length} problem${M.fixes.length>1?'s':''} in the AI output:<br>${M.fixes.map(esc).join('<br>')}</div>`:'<div class="ok">The model passed validation with no fixes needed.</div>'}
   ${M.assumptions.length?`<div><b>Assumptions</b><br>${M.assumptions.map(esc).join('<br>')}</div>`:''}
   ${M.warnings.length?`<div class="collide"><b>Safety</b><br>${M.warnings.map(esc).join('<br>')}</div>`:''}
   <div><b>Sources</b><br>${M.sources.length?M.sources.map(s=>s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a> (not checked by UNLOCK)`:esc(s.title)+' (no link; not checked)').join('<br>'):M.sample?'None: written from general engineering knowledge.':'None. Claude cannot browse from this page, so it used its general knowledge and no documents were checked.'}</div></div>`}
function drawInfo(){const box=$('#reInfo');if(!M){box.innerHTML='';return}const c=M.components.find(x=>x.id===T.sel);
  if(!c){box.innerHTML=`<span class="tag">${esc(M.object.category||'object')}</span><h3>${esc(M.object.name)}</h3><p>${esc(M.object.summary)}</p>
   <div><h4>Identification confidence</h4><div class="re-conf"><i style="width:${Math.round(M.object.identification_confidence*100)}%"></i></div><p class="note">${Math.round(M.object.identification_confidence*100)}%${M.object.manufacturer?' · Maker: '+esc(M.object.manufacturer):''}${M.object.model?' · Model: '+esc(M.object.model):''}</p></div>
   <p class="note">Click a part in the 3D view or the list to see what it does, why it is that shape and material, and the physics behind it.</p>
   <div class="box"><h4>${M.components.length} parts · ${M.connections.length} joints · ${M.assembly.length} steps</h4><p class="small">${M.connections.filter(j=>!j.reversible).length} joints are permanent (glue, press fits or welds).</p></div>
   ${U.ai.state()==='live'&&!M.sample?`<div class="stack"><h4>Something wrong?</h4><textarea id="reFix" rows="2" placeholder="e.g. it has five legs, and the seat is plastic"></textarea><button class="btn small" id="reFixGo">Ask Claude to correct the model</button></div>`:''}`;return}
  const joints=M.connections.filter(j=>j.a===c.id||j.b===c.id);const mt=M.materials.find(x=>x.id===c.material);
  box.innerHTML=`<div class="row" style="justify-content:space-between"><span class="tag"><i class="pv ${c.provenance}"></i>${esc(PROVTXT[c.provenance])}</span><button class="btn ghost small" id="reDesel">All parts</button></div>
   <h3>${esc(c.name)}</h3><div class="re-conf" title="Confidence"><i style="width:${Math.round(c.confidence*100)}%"></i></div><p class="note">Confidence ${Math.round(c.confidence*100)}%${c.hidden?' · hidden inside, position estimated':''} · ${dimTxt(c)}${mt?' · '+esc(mt.name):''}</p>
   ${c.function?`<div><h4>What it does</h4><p>${esc(c.function)}</p></div>`:''}
   ${c.shape_reason?`<div><h4>Why this shape</h4><p>${esc(c.shape_reason)}</p></div>`:''}
   ${c.material_reason?`<div><h4>Why this material</h4><p>${esc(c.material_reason)}</p></div>`:''}
   ${c.physics?`<div class="box"><h4>Physics and maths</h4><p class="small">${esc(c.physics)}</p></div>`:''}
   ${c.igcse.length?`<div><h4>IGCSE links</h4><div class="re-chips">${c.igcse.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`:''}
   ${c.contribution?`<div><h4>Role in the whole object</h4><p>${esc(c.contribution)}</p></div>`:''}
   ${joints.length?`<div><h4>Joints</h4><ul class="re-tlist">${joints.map(j=>`<li>${esc(j.type)} to ${esc(nameOf(M,j.a===c.id?j.b:j.a))}${j.reversible?'':' (permanent)'}${j.tool?' · '+esc(j.tool):''}</li>`).join('')}</ul></div>`:''}
   <details><summary>Correct this part</summary><div class="stack" style="margin-top:8px"><label class="f">Name<input id="reEName" value="${esc(c.name)}"></label>
    <div class="re-edit">${(['box','wedge'].includes(c.shape)?[['w','Width'],['h','Height'],['d','Depth']]:[['r','Radius'],['h','Length']]).map(([k,l])=>`<label class="f">${l} (mm)<input type="number" step="any" min="0.2" data-dim="${k}" value="${Math.round(c.dims[k]*10)/10}"></label>`).join('')}</div>
    <div class="row"><button class="btn small" id="reESave">Apply</button><button class="btn ghost small" id="reEDel">Remove this part</button></div></div></details>`}

/* ================= interactions ================= */
$('#reParts').addEventListener('click',e=>{const eye=e.target.closest('[data-eye]');if(eye){const m=meshes[eye.dataset.eye];m.visible=!m.visible;eye.style.opacity=m.visible?0.7:0.25;return}const li=e.target.closest('li');if(li)select(T.sel===li.dataset.id?null:li.dataset.id)});
$('#reInfo').addEventListener('click',e=>{if(e.target.id==='reDesel')select(null);
  if(e.target.id==='reESave'){const c=M.components.find(x=>x.id===T.sel);const raw=JSON.parse(JSON.stringify(M));const rc=raw.components.find(x=>x.id===c.id);rc.name=$('#reEName').value.trim()||c.name;$$('#reInfo [data-dim]').forEach(i=>{const v=parseFloat(i.value);if(isFinite(v)&&v>0)rc.dims[i.dataset.dim]=v});rc.provenance='documented';rc.confidence=1;raw.assumptions=[...(raw.assumptions||[]),`${rc.name}: corrected by the student.`];const keep=c.id;load(raw,M.how);select(keep);toast&&toast('Part updated and checks re-run')}
  if(e.target.id==='reEDel'){const raw=JSON.parse(JSON.stringify(M));const id=T.sel;raw.components=raw.components.filter(x=>x.id!==id);raw.assembly=raw.assembly.filter(s=>s.component!==id);raw.connections=raw.connections.filter(j=>j.a!==id&&j.b!==id);load(raw,M.how);toast&&toast('Part removed and checks re-run')}
  if(e.target.id==='reFixGo')aiFix()});
$('#reSteps').addEventListener('click',e=>{const li=e.target.closest('[data-step]');if(li){T.t=+li.dataset.step*STEP_T+STEP_T*0.999;T.playing=false;setPlay();kick();$('#reVp').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}});
$('#rePlay').onclick=()=>{if(!M)return;if(T.t>=total()-0.01)T.t=0;T.playing=!T.playing;setPlay();kick()};
$('#reRestart').onclick=()=>{T.t=0;T.playing=false;setPlay();kick()};
const endOf=k=>(k+1)*STEP_T-1e-3;
$('#rePrev').onclick=()=>{if(!M)return;const k=stepAt(T.t);T.t=k>0?endOf(k-1):0;T.playing=false;setPlay();kick()};
$('#reNext').onclick=()=>{if(!M)return;const k=stepAt(T.t);T.t=T.t<endOf(k)-0.01?endOf(k):endOf(Math.min(M.assembly.length-1,k+1));T.playing=false;setPlay();kick()};
$('#reSpeed').onchange=e=>{T.speed=+e.target.value};
$('#reScrub').oninput=e=>{if(!M)return;T.t=Math.min(total()-1e-3,+e.target.value/1000*total());T.playing=false;setPlay();kick()};
document.querySelector('#reMain .cmp').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(!b||!M)return;T.mode=b.dataset.mode;$$('#reMain .cmp .chip').forEach(x=>x.classList.toggle('on',x===b));T.t=0;T.playing=false;setPlay();drawSteps();kick()});
['reLabels','reXray','reExplode','reFade'].forEach(id=>$('#'+id).addEventListener('input',kick));
$('#reSideT').onclick=()=>{const c=$('#reMain').classList.toggle('collapsed');$('#reSideT').textContent=c?'⟩':'⟨';$('#reSideT').setAttribute('aria-expanded',String(!c));setTimeout(size,50)};
addEventListener('keydown',e=>{if($('#v-reverse').hidden||!M||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;if(e.key===' '){e.preventDefault();$('#rePlay').click()}if(e.key==='ArrowRight')$('#reNext').click();if(e.key==='ArrowLeft')$('#rePrev').click()});

/* ================= video export ================= */
let rec=null,chunks=[],lastBlob=null;
function startRec(){if(!M)return;if(!window.MediaRecorder||!renderer.domElement.captureStream){toast&&toast('This browser cannot record video.');return}
  const types=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'];const type=types.find(t=>MediaRecorder.isTypeSupported(t));if(!type){toast&&toast('This browser cannot record video.');return}
  chunks=[];rec=new MediaRecorder(renderer.domElement.captureStream(30),{mimeType:type,videoBitsPerSecond:5e6});rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onstop=showVid;rec.start(250);
  T.t=0;T.playing=true;setPlay();$('#reRec').textContent='Recording… (stop)';kick()}
function stopRec(){if(rec&&rec.state!=='inactive')rec.stop();$('#reRec').textContent='Record video'}
function showVid(){const type=rec.mimeType||'video/webm';rec=null;lastBlob=new Blob(chunks,{type});$('#reVideo').src=URL.createObjectURL(lastBlob);$('#reModal').hidden=false;
  $('#reVidNote').textContent=`${T.mode==='assembly'?'Assembly':'Disassembly'} of the ${M.object.name.toLowerCase()}, ${(lastBlob.size/1e6).toFixed(1)} MB. Labels and the caption are not part of the video.`}
$('#reRec').onclick=()=>rec?stopRec():startRec();
$('#reVidClose').onclick=()=>{$('#reModal').hidden=true;$('#reVideo').pause()};
async function save(filename,data){let dl=null;try{dl=window.claude?await window.claude.use('downloads'):null}catch(e){}if(!dl){toast&&toast('Saving files is not available here.');return}
  try{await dl.save({filename,data});toast&&toast('Saved')}catch(e){if(e&&e.code!=='declined')toast&&toast('Could not save the file here.')}}
$('#reVidSave').onclick=()=>{if(lastBlob)save(`unlock-${(M.object.name||'object').toLowerCase().replace(/[^a-z0-9]+/g,'-')}-${T.mode}.${lastBlob.type.includes('mp4')?'mp4':'webm'}`,lastBlob)};
$('#reJson').onclick=()=>{if(!M)return;const out=JSON.parse(JSON.stringify(M));delete out.how;save(`unlock-${(M.object.name||'object').toLowerCase().replace(/[^a-z0-9]+/g,'-')}-model.json`,JSON.stringify(out,null,2))};

/* ================= input ================= */
let photos=[];
$('#reSamples').innerHTML=MODEL_LIST.map(([k,l])=>`<button type="button" class="chip" data-sample="${k}">${esc(l)}</button>`).join('');
$('#reSamples').onclick=e=>{const b=e.target.closest('[data-sample]');if(!b)return;$('#reStages').hidden=true;if(load(JSON.parse(JSON.stringify(MODELS[b.dataset.sample])),'sample')){T.playing=!RM;setPlay();$('#reMain').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}};
$('#rePick').onclick=()=>$('#rePhotos').click();
$('#rePhotos').onchange=e=>addPhotos(e.target.files);
const dz=$('#reDrop');['dragenter','dragover'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.add('over')}));['dragleave','drop'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.remove('over')}));dz.addEventListener('drop',e=>addPhotos(e.dataTransfer.files));
function addPhotos(fl){[...fl].filter(f=>/^image\/(jpeg|png|webp)$/.test(f.type)&&f.size<20e6).slice(0,4-photos.length).forEach(f=>photos.push(f));drawThumbs()}
function drawThumbs(){$('#reThumbs').innerHTML='';photos.forEach((f,i)=>{const fig=document.createElement('figure');const img=document.createElement('img');img.alt='Photo '+(i+1);img.src=URL.createObjectURL(f);const x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label','Remove photo '+(i+1));x.onclick=()=>{photos.splice(i,1);drawThumbs()};fig.append(img,x);$('#reThumbs').appendChild(fig)});$('#rePhotoNote').textContent=photos.length?`${photos.length} photo${photos.length>1?'s':''} ready. Different angles help.`:'Photos are the only thing you must give. Up to 4.'}

/* ================= the AI pipeline ================= */
const STG=[['A','Visual analysis','What is it, what parts can be seen'],['B','Research','Claude\'s own knowledge; no web access here'],['C','Engineering reasoning','Joints, loads, order of assembly'],['D','Structured model','Parts, sizes, positions, steps as data'],['✓','Validation','Schema, references, loops, collisions']];
function stages(on,bad){$('#reStages').hidden=false;const cur=$('#reStages .re-stg');const h=`<div class="re-stg">${STG.map(([k,n,d],i)=>`<div class="${i<on?'done':i===on?(bad?'bad':'on'):''}"><b>${k} · ${n}</b><span class="note">${d}</span></div>`).join('')}</div>`;if(cur)cur.outerHTML=h;else $('#reStages').insertAdjacentHTML('afterbegin',h)}
function analysisBox(){let b=$('#reAnal');if(!b){$('#reStages').insertAdjacentHTML('beforeend','<div class="re-anal" id="reAnal" aria-live="polite"></div><p class="note" id="reStageNote"></p>');b=$('#reAnal')}return b}
const BUDGET_KEY='unlock-re-budget';
function budget(){let b={day:'',n:0};try{b=JSON.parse(localStorage.getItem(BUDGET_KEY)||'{}')}catch(e){}const d=new Date().toISOString().slice(0,10);if(b.day!==d)b={day:d,n:0};return b}
function spend(){const b=budget();b.n++;try{localStorage.setItem(BUDGET_KEY,JSON.stringify(b))}catch(e){}}
const LIMIT=6;
function costNote(){const b=budget();$('#reCost').textContent=U.ai.state()==='live'?`Each reconstruction uses about two Claude requests on your own Claude account. ${Math.max(0,LIMIT-b.n)} of ${LIMIT} left today on this device.`:'Claude is not connected here, so photo reconstruction is off. The samples run on the same engine.'}
let ctl=null;
$('#reStop').onclick=()=>{if(ctl)ctl.abort()};
function info(){return {name:$('#reName').value.trim().slice(0,120),maker:$('#reMaker').value.trim().slice(0,120),size:$('#reSize').value.trim().slice(0,120),url:$('#reUrl').value.trim().slice(0,300),notes:$('#reNotes').value.trim().slice(0,4000)}}
const SCHEMA=`{"object":{"name":"","category":"furniture|mechanism|electrical|tool|appliance|toy|other","summary":"one or two sentences","manufacturer":null,"model":null,"identification_confidence":0.0},
"materials":[{"id":"short_id","name":"Beech wood","color":"#c89a62"}],
"components":[{"id":"short_id","name":"","shape":"box|cylinder|tube|sphere|cone|torus|capsule|gear|spring|wedge",
 "dims":{"w":0,"h":0,"d":0,"r":0,"ri":0,"teeth":0,"wire":0,"turns":0,"tube":0},
 "position":[x,y,z],"rotation":[rx,ry,rz],"material":"material id","color":"#hex",
 "provenance":"observed|documented|inferred|estimated","hidden":false,"confidence":0.0,
 "function":"","shape_reason":"","material_reason":"","physics":"","igcse":["topic"],"contribution":""}],
"connections":[{"id":"j1","a":"part id","b":"part id","type":"screw|bolt|dowel|glue|press-fit|snap|thread|slide|weld|rivet|hinge|terminal|solder|mesh|rest","point":[x,y,z],"reversible":true,"tool":null}],
"assembly":[{"component":"part id","from":[0,1,0],"distance":150,"action":"imperative instruction","science":"the principle behind this step","tool":null,"caution":null}],
"tools":[{"name":"","why":""}],"sources":[{"title":"","url":null,"type":"manual|datasheet|general"}],"assumptions":[""],"warnings":[""]}`;
const GEOM_RULES=`Geometry rules (the page builds the 3D model ONLY from these numbers, in millimetres, Y axis up, the object standing on y = 0):
- box: w (x), h (y), d (z). cylinder, cone, capsule: r and h, axis along Y. tube: r (outer), ri (inner), h, axis along Y. sphere: r. torus: r and tube. gear: r (pitch radius), teeth, h (thickness), axis along Y. spring: r, wire, turns, h, axis along Y. wedge: right-angle triangle w by h, extruded d.
- "position" is the CENTRE of the part. "rotation" is in degrees, applied in X, Y, Z order; use it to lay cylinders flat (e.g. [0,0,90] puts the axis along X).
- Parts that touch should share a face exactly, not overlap.
- "from" is the unit direction the part comes FROM when it is fitted (it slides in along -from); "distance" is how far away it starts, in mm. Disassembly is the exact reverse.
- "assembly" lists EVERY component once, in a physically possible order: a part is only fitted once the parts it attaches to are in place, and it must not pass through parts already fitted.
- Use 4 to 30 components. Repeated identical parts (four legs) are separate components. Group tiny fasteners as one component like "Screws (4)".`;
async function runAI(){const live=await U.ai.get();const inf=info();
  if(!live){const k=MODEL_LIST.find(([k,l])=>new RegExp(l.split(' ').pop(),'i').test(inf.name));stages(0,true);analysisBox().textContent='Claude is not connected in this view, so photos cannot be analysed here. Open the published UNLOCK page in Claude to use live reconstruction.'+(k?`\n\nOpening the sample "${k[1]}" instead, on the same engine.`:'\n\nTry one of the samples on the same engine.');if(k)$(`#reSamples [data-sample=${k[0]}]`).click();return}
  if(!photos.length&&!inf.name){toast&&toast('Add a photo, or at least type what the object is.');return}
  if(budget().n>=LIMIT){toast&&toast(`You have used today's ${LIMIT} reconstructions on this device. This limit protects your Claude usage.`);return}
  const imgOK=photos.length?await U.ai.canImages():false;
  ctl=new AbortController();$('#reRun').disabled=true;$('#reStop').hidden=false;spend();costNote();
  const ab=analysisBox();ab.textContent='Thinking…';stages(0);$('#reStageNote').textContent=photos.length&&!imgOK?'Photos cannot be sent to Claude in this view, so only your text was used.':'';
  const ctx=`Details from the student (may be empty): name: ${inf.name||'-'}; maker and model: ${inf.maker||'-'}; rough size: ${inf.size||'-'}; product page given (you cannot open it): ${inf.url||'-'}; notes or manual text: ${inf.notes||'-'}`;
  let analysis='';
  try{
    const p1=`You are the reverse-engineering engine of UNLOCK, an education platform for secondary and university students. ${photos.length&&imgOK?`Look at the ${photos.length} attached photo(s) of one physical object.`:'No photo is available: work from the description.'}
${ctx}
Write a careful engineering analysis in plain text with these headings:
A. IDENTIFICATION: what the object is, the likely maker/model ONLY if visible or given (otherwise say unknown), and your confidence.
B. RESEARCH: what you know about how objects of this kind are typically designed and assembled. You cannot browse: do not invent document titles, URLs or manufacturer specifications. If the student gave a maker and model, say which details you are unsure of.
C. ENGINEERING REASONING: each visible part, likely hidden parts (say they are inferred), materials, how parts are joined (screws, glue, dowels, press fits…), which joints are permanent, the load paths, and a physically possible assembly order.
UNCERTAINTIES: what cannot be known from the photo.
SAFETY: any hazards in taking it apart (springs, mains power, sharp edges, batteries, glued joints that would break).
Keep it under 450 words. If this is not a physical object, or it is a weapon, say so and stop.`;
    const r1=await U.ai.text(p1,{images:imgOK?photos:undefined,signal:ctl.signal,cache:false,onText:({text})=>{ab.textContent=text;ab.scrollTop=ab.scrollHeight;const s=/C\.\s*ENGINEERING/i.test(text)?2:/B\.\s*RESEARCH/i.test(text)?1:0;stages(s)}});
    analysis=r1.text;stages(3);$('#reStageNote').textContent='Turning the analysis into a structured 3D model…';
    const p2=`Convert this engineering analysis of a physical object into a structured model for a 3D assembly animation used to teach secondary school students (IGCSE level) and university students.

ANALYSIS:
${analysis.slice(0,9000)}

${ctx}

${GEOM_RULES}

Education fields for every component, in plain English for 14-year-olds: function (what it does), shape_reason (why that shape), material_reason (why that material), physics (the relevant physics and maths, with a worked number where possible), igcse (2 to 4 IGCSE Physics or Design and Technology topic names), contribution (its role in the whole object).
Mark provenance honestly: "observed" only if visible in the photo, "documented" only if the student supplied it, "inferred" for hidden or likely parts, "estimated" when you guessed the size. Set hidden true for parts inside. Confidence is 0 to 1.
"sources": include an entry ONLY if you are certain the document exists; otherwise return an empty list. Never invent manufacturer specifications or URLs.
Put every assumption about sizes, materials and joints in "assumptions", and hazards in "warnings".
Reply with only JSON in exactly this shape:
${SCHEMA}`;
    const r2=await U.ai.json(p2,{signal:ctl.signal,modelTier:'default',onText:({text})=>{$('#reStageNote').textContent=`Writing the structured model… ${text.length.toLocaleString()} characters`}});
    stages(4);r2.ai=true;
    if(load(r2,'ai')){stages(5);$('#reStageNote').textContent=`Built ${M.components.length} parts and ${M.assembly.length} steps. ${SEQ.issues.length?SEQ.issues.length+' check'+(SEQ.issues.length>1?'s':'')+' need attention: see the honesty report below.':'All checks passed.'}`;T.playing=!RM;setPlay();$('#reMain').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
    else{stages(4,true);$('#reStageNote').textContent='The AI output could not be turned into a model. Try again, or add a clearer photo or a name.'}
  }catch(e){const code=e&&e.code;stages(analysis?3:0,true);$('#reStageNote').textContent=code==='cancelled'?'Stopped.':U.ai.why(e);if(e&&e.text&&!analysis)ab.textContent=e.text}
  finally{$('#reRun').disabled=false;$('#reStop').hidden=true;ctl=null}}
async function aiFix(){const note=$('#reFix').value.trim();if(!note||!M)return;if(budget().n>=LIMIT){toast&&toast('Daily limit reached on this device.');return}spend();const b=$('#reFixGo');b.disabled=true;b.textContent='Claude is correcting the model…';
  const cur=JSON.parse(JSON.stringify(M));delete cur.how;delete cur.fixes;
  try{const r=await U.ai.json(`A student says this AI-generated 3D object model is wrong: "${note.slice(0,800)}"
Return the corrected model as JSON in exactly the same shape. Change only what the correction needs, keep ids stable where possible, keep every assembly rule:
${GEOM_RULES}
CURRENT MODEL:
${JSON.stringify(cur).slice(0,60000)}`,{modelTier:'default'});r.ai=true;r.assumptions=[...(Array.isArray(r.assumptions)?r.assumptions:[]),`Corrected after the student said: "${note.slice(0,140)}"`];if(load(r,'ai'))toast&&toast('Model corrected and re-checked')}
  catch(e){toast&&toast(U.ai.why(e))}finally{b.disabled=false;b.textContent='Ask Claude to correct the model'}}
$('#reForm').onsubmit=e=>{e.preventDefault();runAI()};

U.inits.reverse=()=>{U.ai.paint();costNote();if(M){size();kick()}};
window.addEventListener('resize',()=>{if(!$('#v-reverse').hidden)size()});
U.studio={load,validate,MODELS,get model(){return M},get checks(){return SEQ},T};
if(location.hash==='#reverse')U.route();
