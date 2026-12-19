// Adds a "Claude" tab to Lagrangian: a chat with Claude that runs on the visitor's own Claude account
// (through the page's built-in sample capability, so the page holds no API key), and a panel that turns
// the conversation into Claude API code for the student's own projects.
// The page only needs one <script type="module" src="claude-lg.js"> tag; the tab installs itself.

const KEY='lg-claude-v1', MODEL='claude-opus-5-5';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SUGG=[
  'Explain Fourier series with one worked example',
  'Check my proof that √2 is irrational, step by step',
  'Write a Python projectile simulation with air resistance',
  'Quiz me on organic chemistry functional groups'];
const MODELS=[
  ['Claude Opus 5.5',MODEL,'$4 / $20','The default for hard reasoning, maths and code.'],
  ['Claude Sonnet 5.5','claude-sonnet-5-5','$2 / $10','Fast and capable for everyday work.'],
  ['Claude Haiku 5.5','claude-haiku-5-5','$0.10 / $0.50','Cheapest, for simple high-volume tasks.']];
const HIDE=['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed','unavailable'];
function errMsg(e){const c=e?.code;
  if(c==='rate_limited')return e.reason==='usage_limit'?'You have reached your Claude usage limit. Try again later.':'Too many requests at once. Wait a moment, then try again.';
  if(c==='refused')return 'Claude declined this request. Rephrase it and try again.';
  if(c==='session_expired')return 'Your session expired. Sign in again, then retry.';
  if(c==='prompt_too_large')return 'That was too much at once. Start a new chat or shorten your message.';
  if(HIDE.includes(c))return 'Claude is not available in this view. Open Lagrangian on claude.ai while signed in.';
  return 'The connection dropped. Try again.';}

const RULES=`You are Claude, an AI assistant made by Anthropic. You are talking to a school student inside Lagrangian, a STEM planner for students from KS3 to the end of school.
Help with whatever they ask: explaining ideas, maths and science problems, code, writing, revision and planning. Be accurate and say plainly when you are not sure. Never invent sources, links or statistics.
When a problem looks like homework they are learning from, give a hint or a guiding question first and let them try, unless they ask for the full solution.
Write mathematics in LaTeX: $...$ inline and $$...$$ on its own line. Put code in fenced blocks with the language name. Use short paragraphs and "- " bullets; no tables and no headings.
Lagrangian also has its own assistant, Hamilton (the button at the bottom right), which knows the student's profile, roadmaps and checklist. If they ask about their own plan, suggest Hamilton.`;

// ---------- markdown: fenced code here, the rest through the page's own renderer (which handles LaTeX) ----------
function inlineMd(s){ // fallback when the page's md() is not there
  let h='',list=false;const fmt=x=>x.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
  for(const ln of esc(s).split('\n')){const m=ln.match(/^\s*[-*•]\s+(.*)/);
    if(m){if(!list){h+='<ul>';list=true;}h+=`<li>${fmt(m[1])}</li>`;}else{if(list){h+='</ul>';list=false;}if(ln.trim())h+=`<p>${fmt(ln)}</p>`;}}
  return h+(list?'</ul>':'');}
// The page's md() escapes its input before formatting; check that before trusting it, and clean every result anyway.
let mdOK=null;
function pageMd(){if(mdOK===null){mdOK=false;try{if(typeof window.md==='function'){const o=String(window.md('<img src=x onerror=1> <b>"a"</b>'));mdOK=!/<img|<b>"/i.test(o);}}catch(e){}}return mdOK;}
const BAD=new Set(['SCRIPT','IFRAME','OBJECT','EMBED','STYLE','LINK','META','BASE','FORM','INPUT','TEXTAREA','SELECT','IMG','VIDEO','AUDIO','SOURCE','FRAME','FRAMESET','TEMPLATE','FOREIGNOBJECT','ANIMATE','SET','USE','IMAGE']);
function clean(html){const t=document.createElement('template');t.innerHTML=html;const walk=n=>{for(const c of [...n.children]){
    if(BAD.has(c.tagName.toUpperCase())){c.remove();continue;}
    for(const a of [...c.attributes]){const k=a.name.toLowerCase(),v=a.value.trim().toLowerCase();
      if(k.startsWith('on')||k==='srcdoc'||k==='formaction'||((k==='href'||k==='xlink:href'||k==='src'||k==='action')&&!v.startsWith('#')))c.removeAttribute(a.name);}
    walk(c);}};walk(t.content);return t.innerHTML;}
function render(s){return clean(renderRaw(s));}
function renderRaw(s){const parts=String(s??'').split(/```([^\n`]*)\n?([\s\S]*?)(?:```|$)/);let h='';
  for(let i=0;i<parts.length;i+=3){const t=parts[i];if(t&&t.trim())h+=pageMd()?window.md(t):inlineMd(t);
    if(i+2<parts.length){const lang=(parts[i+1]||'').trim();h+=`<div class="cx-pre"><div class="cx-pre-h"><span>${esc(lang||'code')}</span><button type="button" class="cx-cp">Copy</button></div><pre><code>${esc(parts[i+2].replace(/\n$/,''))}</code></pre></div>`;}}
  return h;}
function texScan(root){const k=window.katex;if(!k?.render)return;for(const el of root.querySelectorAll('.tx[data-tex]')){const src=el.dataset.tex,d=el.dataset.d==='1';el.removeAttribute('data-tex');
  try{k.render(src,el,{displayMode:d,throwOnError:false,strict:'ignore',trust:false});}catch(e){el.textContent=src;}}}
async function copy(text,btn){let ok=false;try{await navigator.clipboard.writeText(text);ok=true;}catch(e){
    try{const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.append(ta);ta.select();ok=document.execCommand('copy');ta.remove();}catch(e2){}}
  const old=btn.textContent;btn.textContent=ok?'Copied':'Select it and copy';setTimeout(()=>{btn.textContent=old;},1600);}

const CSS=`
#v-claude .cx-top{max-width:760px}
#v-claude .cx-grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:20px;margin-top:26px;align-items:start}
#v-claude .cx-chat{display:flex;flex-direction:column;padding:0;overflow:hidden;height:min(74vh,760px);min-height:460px}
#v-claude .cx-bar{display:flex;align-items:center;gap:10px;padding:12px 14px 12px 22px;border-bottom:1px solid var(--line,rgba(0,0,0,.08))}
#v-claude .cx-st{flex:1;font-size:14px;color:var(--ink2,#6e6e73);min-width:0}
#v-claude .cx-st b{color:var(--ink,#1d1d1f);font-weight:600}
#v-claude .cx-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#34c759;margin-right:7px;vertical-align:1px}
#v-claude .cx-dot.off{background:var(--ink3,#86868b)}
#v-claude .cx-ic{width:36px;height:36px;border-radius:50%;border:1px solid var(--line2,rgba(0,0,0,.15));background:#fff;font-size:17px;color:var(--ink2,#6e6e73);flex:none}
#v-claude .cx-msgs{flex:1;overflow-y:auto;padding:20px 22px;display:flex;flex-direction:column;gap:14px;overscroll-behavior:contain}
#v-claude .cx-m{max-width:88%;font-size:16px;line-height:1.55;overflow-wrap:anywhere}
#v-claude .cx-m p{margin:0 0 .6em}#v-claude .cx-m p:last-child{margin-bottom:0}
#v-claude .cx-m ul,#v-claude .cx-m ol{margin:.2em 0 .7em;padding-left:1.25em}
#v-claude .cx-m code{font-size:.9em;background:var(--fill,#f5f5f7);padding:1px 5px;border-radius:5px}
#v-claude .cx-me{align-self:flex-end;background:var(--acc,#0071e3);color:#fff;padding:9px 14px;border-radius:18px 18px 6px 18px;white-space:pre-wrap}
#v-claude .cx-me small{display:block;opacity:.8;font-size:12.5px;margin-top:3px}
#v-claude .cx-ai{align-self:flex-start;width:88%}
#v-claude .cx-sys{align-self:center;font-size:13px;color:var(--ink3,#86868b);text-align:center;max-width:90%}
#v-claude .cx-pre{border:1px solid var(--line,rgba(0,0,0,.08));border-radius:12px;margin:.4em 0 .8em;overflow:hidden;background:var(--fill,#f5f5f7)}
#v-claude .cx-pre-h{display:flex;justify-content:space-between;align-items:center;padding:5px 8px 5px 12px;font-size:12.5px;color:var(--ink2,#6e6e73);border-bottom:1px solid var(--line,rgba(0,0,0,.08))}
#v-claude .cx-pre pre{margin:0;padding:12px;overflow-x:auto;font-size:13.5px;line-height:1.5}
#v-claude .cx-pre pre code{background:none;padding:0;font-size:inherit}
#v-claude .cx-cp{border:0;background:none;color:var(--acc,#0071e3);font-size:13px;padding:4px 6px;border-radius:6px}
#v-claude .cx-empty{margin:auto 0;text-align:left;max-width:520px;color:var(--ink2,#6e6e73);font-size:16px;line-height:1.5}
#v-claude .cx-empty b{display:block;color:var(--ink,#1d1d1f);font-size:20px;font-weight:600;letter-spacing:-.02em;margin-bottom:6px}
#v-claude .cx-sugg{display:flex;flex-wrap:wrap;gap:8px;padding:0 22px 12px}
#v-claude .cx-sugg button{min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--line2,rgba(0,0,0,.15));background:#fff;font-size:14px;text-align:left;color:var(--ink,#1d1d1f)}
#v-claude .cx-thumbs{display:flex;gap:8px;padding:0 22px}
#v-claude .cx-thumbs:empty{display:none}
#v-claude .cx-thumbs figure{position:relative;margin:0 0 8px}
#v-claude .cx-thumbs img{width:58px;height:58px;object-fit:cover;border-radius:10px;border:1px solid var(--line,rgba(0,0,0,.08));display:block}
#v-claude .cx-thumbs button{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:0;background:var(--ink,#1d1d1f);color:#fff;font-size:13px;line-height:1}
#v-claude .cx-form{display:flex;gap:8px;align-items:flex-end;padding:10px 14px 12px;border-top:1px solid var(--line,rgba(0,0,0,.08))}
#v-claude .cx-form textarea{flex:1;resize:none;min-height:44px;max-height:160px;padding:11px 14px;border-radius:14px;border:1px solid var(--line2,rgba(0,0,0,.15));background:#fff;font:inherit;font-size:16px;line-height:1.4}
#v-claude .cx-send{width:44px;height:44px;border-radius:50%;border:0;background:var(--acc,#0071e3);color:#fff;flex:none;display:grid;place-items:center}
#v-claude .cx-send:disabled{opacity:.4}
#v-claude .cx-att{width:44px;height:44px;border-radius:50%;border:1px solid var(--line2,rgba(0,0,0,.15));background:#fff;color:var(--ink2,#6e6e73);flex:none;display:grid;place-items:center}
#v-claude .cx-typing{display:inline-flex;gap:4px;padding:6px 0}
#v-claude .cx-typing i{width:6px;height:6px;border-radius:50%;background:var(--ink3,#86868b);animation:cxb 1.2s infinite}
#v-claude .cx-typing i:nth-child(2){animation-delay:.15s}#v-claude .cx-typing i:nth-child(3){animation-delay:.3s}
@keyframes cxb{0%,80%,100%{opacity:.25}40%{opacity:1}}
@media (prefers-reduced-motion:reduce){#v-claude .cx-typing i{animation:none;opacity:.6}}
#v-claude .cx-side{display:flex;flex-direction:column;gap:20px}
#v-claude .cx-side h3{margin:0 0 6px;font-size:19px;letter-spacing:-.02em}
#v-claude .cx-side p{margin:0 0 12px;font-size:14.5px;line-height:1.5;color:var(--ink2,#6e6e73)}
#v-claude .cx-api pre{margin:12px 0 0;max-height:340px;overflow:auto;background:var(--fill,#f5f5f7);border-radius:12px;padding:12px;font-size:12.5px;line-height:1.5;white-space:pre}
#v-claude .cx-api-row{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#v-claude .cx-note{font-size:13.5px!important;margin:12px 0 0!important}
#v-claude .cx-note b{color:var(--ink,#1d1d1f)}
#v-claude .cx-models{list-style:none;margin:0;padding:0}
#v-claude .cx-models li{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 0;border-top:1px solid var(--line,rgba(0,0,0,.08));font-size:14.5px}
#v-claude .cx-models li:first-child{border-top:0;padding-top:2px}
#v-claude .cx-models b{font-weight:600}
#v-claude .cx-models span{color:var(--ink2,#6e6e73);font-variant-numeric:tabular-nums}
#v-claude .cx-models small{grid-column:1/-1;color:var(--ink2,#6e6e73);font-size:13.5px}
#v-claude .cx-models code{font-size:12.5px;color:var(--ink3,#86868b)}
#v-claude a.cx-lnk{color:var(--acc,#0071e3)}
#v-claude :focus-visible{outline:2px solid var(--acc,#0071e3);outline-offset:2px}
@media (max-width:980px){#v-claude .cx-grid{grid-template-columns:1fr}#v-claude .cx-chat{height:min(78vh,720px)}}
@media (max-width:600px){#v-claude .cx-msgs{padding:16px}#v-claude .cx-sugg{padding:0 16px 10px}#v-claude .cx-ai,#v-claude .cx-m{width:auto;max-width:96%}#v-claude .cx-bar{padding-left:16px}}
`;

function mount(view){
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
  let S;try{S=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){S={};}
  S.msgs=Array.isArray(S.msgs)?S.msgs.filter(m=>m&&typeof m.t==='string'&&['u','a','s'].includes(m.r)):[];S.tier=S.tier==='complex'?'complex':'quick';S.lang=['py','ts','sh'].includes(S.lang)?S.lang:'py';
  const save=()=>{try{S.msgs=S.msgs.slice(-40);localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
  view.innerHTML=`<div class="cx-top"><h1 class="h1">Claude</h1><p class="lead">Ask Claude anything: a proof, a physics problem, code, an essay plan, or a photo of your working.</p></div>
<div class="cx-grid">
 <section class="card cx-chat" aria-label="Chat with Claude">
  <div class="cx-bar"><div class="cx-st" data-r="st"><span class="cx-dot off"></span>Connecting…</div>
   <div class="seg sm" role="group" aria-label="Thinking depth"><button type="button" data-tier="quick">Fast</button><button type="button" data-tier="complex">Deep</button></div>
   <button type="button" class="cx-ic" data-r="new" aria-label="New chat" title="New chat">↺</button></div>
  <div class="cx-msgs" data-r="msgs" aria-live="polite"></div>
  <div class="cx-sugg" data-r="sugg"></div>
  <div class="cx-thumbs" data-r="thumbs"></div>
  <form class="cx-form" data-r="form">
   <button type="button" class="cx-att" data-r="att" aria-label="Add a photo" title="Add a photo"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="2.8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
   <input type="file" accept="image/*" multiple hidden data-r="file">
   <textarea rows="1" data-r="in" placeholder="Message Claude" aria-label="Message to Claude"></textarea>
   <button class="cx-send" data-r="send" aria-label="Send"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 14V4M4.5 8.5 9 4l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <button type="button" class="btn sm" data-r="stop" hidden>Stop</button>
  </form>
 </section>
 <aside class="cx-side">
  <section class="card cx-api" aria-label="Claude API">
   <h3>Use it in your own code</h3>
   <p>This chat as a Claude API request, ready for a project of your own. It updates as you talk.</p>
   <div class="cx-api-row"><div class="seg sm" role="group" aria-label="Language"><button type="button" data-lang="py">Python</button><button type="button" data-lang="ts">TypeScript</button><button type="button" data-lang="sh">cURL</button></div>
    <button type="button" class="btn sm" data-r="cpapi">Copy</button></div>
   <pre data-r="code" tabindex="0" aria-label="Code"></pre>
   <p class="cx-note"><b>Keep your API key secret.</b> Put it in an environment variable on your computer or server, never in a web page or a public repo: anyone could copy it and spend your credit. Get one at <a class="cx-lnk" href="https://platform.claude.com" target="_blank" rel="noopener">platform.claude.com</a>; API use is billed separately from a Claude plan.</p>
   <p class="cx-note">In the code, Fast becomes <code>effort: "low"</code> and Deep becomes <code>"high"</code>. If a safety check declines a request, <code>fallbacks</code> lets the API retry it on another model.</p>
  </section>
  <section class="card" aria-label="Claude models">
   <h3>Models</h3>
   <p>Price per million tokens in / out, checked November 2026. All three read up to 1M tokens.</p>
   <ul class="cx-models">${MODELS.map(m=>`<li><b>${m[0]}</b><span>${m[2]}</span><small>${m[3]} <code>${m[1]}</code></small></li>`).join('')}</ul>
  </section>
 </aside>
</div>`;
  const R={};view.querySelectorAll('[data-r]').forEach(e=>R[e.dataset.r]=e);
  let sample=null,lim=null,busy=false,ctl=null,photos=[];

  // ---- Claude, through the page ----
  const ready=(async()=>{try{sample=window.claude?.use?await window.claude.use('sample'):null;}catch(e){sample=null;}
    try{lim=sample?.limits?await sample.limits():null;}catch(e){lim=null;}
    const t=lim?.modelTiers;view.querySelector('[data-tier="complex"]').hidden=!!t&&!t.includes('complex');
    if(lim&&lim.images===false)R.att.hidden=true;
    status();return sample;})();
  function status(){R.st.innerHTML=sample?`<span class="cx-dot"></span><b>Claude</b> is ready, on your own Claude account`:`<span class="cx-dot off"></span>Open Lagrangian on claude.ai, signed in, to chat`;}

  // ---- drawing ----
  const msgHTML=m=>m.r==='u'?`<div class="cx-m cx-me">${esc(m.t)}${m.n?`<small>${m.n} photo${m.n>1?'s':''}</small>`:''}</div>`:m.r==='s'?`<p class="cx-m cx-sys">${esc(m.t)}</p>`:`<div class="cx-m cx-ai">${render(m.t)}</div>`;
  function draw(){R.msgs.innerHTML=S.msgs.length?S.msgs.map(msgHTML).join(''):`<div class="cx-empty"><b>What are you working on?</b>Ask a question, paste some code, or add a photo of a problem. Claude explains step by step, and for homework it gives you a hint first.</div>`;
    texScan(R.msgs);R.msgs.scrollTop=R.msgs.scrollHeight;
    R.sugg.innerHTML=S.msgs.length||busy?'':SUGG.map(q=>`<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join('');
    view.querySelectorAll('[data-tier]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tier===S.tier)));
    view.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===S.lang)));
    R.code.textContent=apiCode();}
  const grow=t=>{t.style.height='auto';t.style.height=Math.min(t.scrollHeight,160)+'px';};

  // ---- the conversation as Claude API code ----
  function apiCode(){const eff=S.tier==='complex'?'high':'low';
    let turns=S.msgs.filter(m=>m.r!=='s').slice(-6).map(m=>({role:m.r==='u'?'user':'assistant',content:m.t.length>700?m.t.slice(0,700)+' …':m.t}));
    while(turns.length&&turns[0].role!=='user')turns.shift();
    if(turns.length&&turns[turns.length-1].role==='assistant')turns.push({role:'user',content:'Your next message here'});
    if(!turns.length)turns=[{role:'user',content:'Explain Fourier series with one worked example'}];
    const sys='You are a patient STEM tutor for a school student. Explain step by step.';
    const J=(v,ind)=>JSON.stringify(v,null,4).replace(/\n/g,'\n'+ind);
    if(S.lang==='py')return `# pip install anthropic
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY

response = client.beta.messages.create(
    model="${MODEL}",
    max_tokens=16000,
    output_config={"effort": "${eff}"},
    betas=["server-side-fallback-2026-07-01"],
    fallbacks="default",
    system=${JSON.stringify(sys)},
    messages=${J(turns,'    ')},
)

if response.stop_reason == "refusal":
    print("Claude declined this request.")
else:
    print("".join(b.text for b in response.content if b.type == "text"))`;
    if(S.lang==='ts')return `// npm install @anthropic-ai/sdk
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const response = await client.beta.messages.create({
  model: "${MODEL}",
  max_tokens: 16000,
  output_config: { effort: "${eff}" },
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
  system: ${JSON.stringify(sys)},
  messages: ${J(turns,'  ')},
});

if (response.stop_reason === "refusal") {
  console.log("Claude declined this request.");
} else {
  for (const block of response.content) {
    if (block.type === "text") console.log(block.text);
  }
}`;
    const body=J({model:MODEL,max_tokens:16000,output_config:{effort:eff},fallbacks:'default',system:sys,messages:turns},'').replace(/'/g,"'\\''");
    return `curl https://api.anthropic.com/v1/messages \\
  -H "content-type: application/json" \\
  -H "x-api-key: $ANTHROPIC_API_KEY" \\
  -H "anthropic-version: 2026-10-21" \\
  -H "anthropic-beta: server-side-fallback-2026-07-01" \\
  -d '${body}' \\
  | jq -r '.content[] | select(.type == "text") | .text'`;}

  // ---- photos ----
  async function shrink(file,max=1568){const bmp=await createImageBitmap(file);const k=Math.min(1,max/Math.max(bmp.width,bmp.height));
    const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.88));return {blob,url:URL.createObjectURL(blob)};}
  async function addFiles(list){for(const f of [...list]){if(photos.length>=4)break;if(!/^image\//.test(f.type))continue;try{photos.push(await shrink(f));}catch(e){}}drawThumbs();}
  function drawThumbs(){R.thumbs.innerHTML=photos.map((p,i)=>`<figure><img alt="Photo ${i+1}" src="${p.url}"><button type="button" data-x="${i}" aria-label="Remove photo ${i+1}">×</button></figure>`).join('');}
  function clearPhotos(){photos.forEach(p=>URL.revokeObjectURL(p.url));photos=[];drawThumbs();}

  // ---- sending ----
  async function send(text){text=String(text??'').trim().slice(0,8000);if((!text&&!photos.length)||busy)return;if(!text)text='What is in this photo? Explain it.';
    await ready;if(!sample){S.msgs.push({r:'u',t:text},{r:'s',t:'Claude needs this page open on claude.ai while you are signed in.'});save();draw();return;}
    const imgs=photos.map(p=>p.blob);S.msgs.push({r:'u',t:text,n:imgs.length||undefined});clearPhotos();R.in.value='';grow(R.in);busy=true;save();draw();
    R.msgs.insertAdjacentHTML('beforeend',`<div class="cx-m cx-ai" data-live><span class="cx-typing" role="status" aria-label="Claude is writing"><i></i><i></i><i></i></span></div>`);R.msgs.scrollTop=R.msgs.scrollHeight;
    R.stop.hidden=false;R.send.disabled=true;ctl=new AbortController();
    const turns=[{role:'user',content:RULES},{role:'assistant',content:'Understood.'},...S.msgs.filter(m=>m.r!=='s').slice(-16).map(m=>({role:m.r==='u'?'user':'assistant',content:m.t}))];
    let raf=0,latest='';const paint=()=>{raf=0;const el=R.msgs.querySelector('[data-live]');if(!el)return;const stick=R.msgs.scrollHeight-R.msgs.scrollTop-R.msgs.clientHeight<80;el.innerHTML=render(latest);texScan(el);if(stick)R.msgs.scrollTop=R.msgs.scrollHeight;};
    const opts={signal:ctl.signal,modelTier:S.tier,cache:false,onText:({text})=>{latest=text;if(!raf)raf=requestAnimationFrame(paint);}};
    if(imgs.length)opts.images=imgs;
    try{const r=await sample(turns,opts);S.msgs.push({r:'a',t:(r.text||'')+(r.truncated?'\n\n(Cut short. Ask me to continue.)':'')});}
    catch(e){if(e?.text||latest)S.msgs.push({r:'a',t:(e?.text||latest)+' …'});if(e?.code!=='cancelled'&&e?.name!=='AbortError')S.msgs.push({r:'s',t:errMsg(e)});}
    cancelAnimationFrame(raf);busy=false;ctl=null;R.stop.hidden=true;R.send.disabled=false;save();draw();}

  // ---- events ----
  R.form.addEventListener('submit',e=>{e.preventDefault();send(R.in.value);});
  R.in.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send(R.in.value);}});
  R.in.addEventListener('input',()=>grow(R.in));
  R.in.addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])].filter(x=>/^image\//.test(x.type));if(f.length){e.preventDefault();addFiles(f);}});
  R.att.addEventListener('click',()=>R.file.click());
  R.file.addEventListener('change',()=>{addFiles(R.file.files);R.file.value='';});
  R.thumbs.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;URL.revokeObjectURL(photos[+b.dataset.x].url);photos.splice(+b.dataset.x,1);drawThumbs();});
  R.stop.addEventListener('click',()=>ctl?.abort());
  R.new.addEventListener('click',()=>{if(busy)ctl?.abort();S.msgs=[];save();draw();R.in.focus();});
  R.cpapi.addEventListener('click',()=>copy(R.code.textContent,R.cpapi));
  view.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.tier){S.tier=b.dataset.tier==='complex'?'complex':'quick';save();draw();}
    else if(b.dataset.lang){S.lang=b.dataset.lang;save();draw();}
    else if(b.dataset.q)send(b.dataset.q);
    else if(b.classList.contains('cx-cp')){const c=b.closest('.cx-pre')?.querySelector('code');if(c)copy(c.textContent,b);}});
  draw();
  return {stop(){ctl?.abort();}};
}

function install(){
  let view=document.getElementById('v-claude');
  if(!view){const views=document.querySelectorAll('section.view');const last=views[views.length-1];if(!last)return;
    view=document.createElement('section');view.className='view';view.dataset.v='claude';view.id='v-claude';view.hidden=true;last.after(view);}
  const tabs=document.querySelector('.tabs');
  if(tabs&&!tabs.querySelector('.tab[data-v="claude"]')){const a=document.createElement('a');a.className='tab';a.setAttribute('role','tab');a.dataset.v='claude';a.href='#claude';a.textContent='Claude';a.setAttribute('aria-selected','false');const ov=tabs.querySelector('.tab[data-v="overview"]');if(ov)ov.after(a);else tabs.prepend(a);}
  const ours=()=>location.hash.slice(1).split('/')[0]==='claude';
  // The page's router does not know this view: show it ourselves after the router has run, and take it back
  // whenever the router hides it while the address is ours.
  const show=()=>{if(!ours())return;document.querySelectorAll('section.view').forEach(s=>{s.hidden=s!==view;});
    document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.v==='claude')));
    try{document.querySelector('.tab[data-v="claude"]')?.scrollIntoView({block:'nearest',inline:'nearest'});}catch(e){}};
  addEventListener('hashchange',()=>setTimeout(show,0));show();
  let q=false;const mo=new MutationObserver(()=>{if(q||!ours()||!view.hidden)return;q=true;queueMicrotask(()=>{q=false;show();});});
  const watch=()=>document.querySelectorAll('section.view').forEach(v=>mo.observe(v,{attributes:true,attributeFilter:['hidden']}));watch();
  setTimeout(watch,1500); // views other modules add later (Backstory) are watched too
  let api=null;const check=()=>{if(!view.hidden&&!api)api=mount(view);};
  new MutationObserver(check).observe(view,{attributes:true,attributeFilter:['hidden']});check();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
