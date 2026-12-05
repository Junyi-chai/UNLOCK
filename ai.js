/* UNLOCK AI layer: one place that talks to Claude.
   In the published artifact, claude.use("sample") gives real Claude calls on the viewer's own account.
   Anywhere else (a local file, a host without Claude) it resolves null and every feature falls back
   to the offline engine, which is labelled as such. */
(()=>{
const U=window.U;
let samplePromise=null,state='checking',denied=false;
function get(){
  if(denied)return Promise.resolve(null);
  if(!samplePromise){
    samplePromise=(window.claude&&typeof window.claude.use==='function')
      ?Promise.race([window.claude.use('sample').catch(()=>null),new Promise(r=>setTimeout(()=>r(null),12000))])
      :Promise.resolve(null);
    samplePromise.then(s=>{state=s?'live':'offline';paint()});
  }
  return samplePromise;
}
function paint(){document.querySelectorAll('[data-ai-badge]').forEach(b=>{b.className='aibadge '+state;b.textContent=state==='live'?'Live AI: Claude':state==='checking'?'Connecting to AI…':'Offline demo engine'; b.title=state==='live'?'Answers come from Claude, on your own Claude account. Check anything important.':'Claude is not available here, so a built-in rule-based engine answers instead.'})}
const COPY={not_granted:'You chose not to let this page use Claude, so the offline engine is answering.',sampling_disabled:'Claude is not available for this account, so the offline engine is answering.',rate_limited:'Claude is busy or your usage limit was reached. Try again in a little while.',session_expired:'Please sign in to Claude again, then retry.',refused:'Claude declined that request. Try rewording it.',invalid_json:'Claude\'s answer could not be read as data, so the offline engine took over.',image_rejected:'That photo could not be used. Try a JPEG or PNG under 20 MB.',images_unavailable:'Photos cannot be sent to Claude here, so only the text was used.',cancelled:'Stopped.',upstream_error:'The connection to Claude dropped. Try again.'};
const why=e=>COPY[e&&e.code]||COPY.upstream_error;
function onFail(e){if(e&&['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e.code)){denied=true;state='offline';paint()}}
async function json(prompt,opts={}){const s=await get();if(!s)throw {code:'offline',message:'offline'};try{return await s.json(prompt,opts)}catch(e){onFail(e);throw e}}
async function text(input,opts={}){const s=await get();if(!s)throw {code:'offline',message:'offline'};try{return await s(input,opts)}catch(e){onFail(e);throw e}}
async function canImages(){const s=await get();if(!s)return false;try{const l=await s.limits();return !!(l&&l.images)}catch(e){return false}}
/* small schema helpers: AI output is data, never code, and is checked before use */
const V={
  str:(x,max=400)=>typeof x==='string'&&x.trim()?x.trim().slice(0,max):null,
  num:(x,lo=-1e9,hi=1e9)=>{const n=typeof x==='number'?x:parseFloat(x);return isFinite(n)?Math.min(hi,Math.max(lo,n)):null},
  arr:(x,max=50)=>Array.isArray(x)?x.slice(0,max):[],
  id:x=>typeof x==='string'?x.toLowerCase().replace(/[^a-z0-9_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)||null:null,
  pick:(x,list)=>list.includes(x)?x:null
};
/* remove dependency cycles and unknown references; returns the list of problems fixed */
function validateGraph(items,idKey='id',needsKey='needs'){const ids=new Set(items.map(t=>t[idKey]));const fixes=[];
  items.forEach(t=>{const n=(t[needsKey]||[]).filter(x=>ids.has(x)&&x!==t[idKey]);if(n.length!==(t[needsKey]||[]).length)fixes.push(`${t[idKey]}: removed unknown prerequisite`);t[needsKey]=n});
  const state={},order=[];const visit=(id,stack)=>{const t=items.find(x=>x[idKey]===id);state[id]=1;t[needsKey]=t[needsKey].filter(n=>{if(state[n]===1){fixes.push(`${id}: removed circular prerequisite ${n}`);return false}if(!state[n])visit(n,stack);return true});state[id]=2;order.push(id)};
  items.forEach(t=>{if(!state[t[idKey]])visit(t[idKey])});return {fixes,order}}
U.ai={get,json,text,why,canImages,V,validateGraph,state:()=>state,paint};
setTimeout(get,0);
})();
