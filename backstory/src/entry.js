// Mounts Backstory into the #bs-app element on the standalone page, or adds a Backstory tab to Lagrangian.
// In Lagrangian it adds its own tab and view, and registers 'backstory' with the router, so the page itself
// only needs one <script type="module" src="backstory-lg.js"> tag.
import {mount} from './ui.js';
const engineURL=new URL('./backstory-engine.js',import.meta.url).href;

function lagrangian(){
  // the view
  let view=document.getElementById('v-backstory');
  if(!view){const after=document.getElementById('v-engineering')||document.querySelector('section.view:last-of-type');if(!after)return;
    view=document.createElement('section');view.className='view';view.dataset.v='backstory';view.id='v-backstory';view.hidden=true;after.after(view);}
  // the tab, after Engineering
  if(!document.querySelector('.tab[data-v="backstory"]')){const eng=document.querySelector('.tab[data-v="engineering"]');
    if(eng){const a=document.createElement('a');a.className='tab';a.setAttribute('role','tab');a.dataset.v='backstory';a.href='#backstory';a.textContent='Backstory';a.setAttribute('aria-selected','false');eng.after(a);}}
  // tell the router (and Hamilton's open_section tool, which uses the same list) about the view
  let routed=false;
  try{if(typeof VIEWS!=='undefined'&&Array.isArray(VIEWS)){if(!VIEWS.includes('backstory'))VIEWS.splice(Math.max(0,VIEWS.indexOf('engineering')+1),0,'backstory');routed=true;}}catch(e){}
  try{if(typeof VIEWNAME!=='undefined'&&VIEWNAME&&!VIEWNAME.backstory)VIEWNAME.backstory='Backstory';}catch(e){}
  const isOurs=()=>location.hash.slice(1).split('/')[0]==='backstory';
  if(routed){try{if(isOurs()&&typeof route==='function'&&document.getElementById('dash')?.classList.contains('on'))route();}catch(e){}}
  else{ // fallback: show the view ourselves after the page's own router has run
    const show=()=>{if(!isOurs())return;document.querySelectorAll('section.view').forEach(s=>{s.hidden=s!==view;});
      document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.v==='backstory')));};
    addEventListener('hashchange',()=>setTimeout(show,0));show();
    // the page's router also runs when the dashboard opens; take the view back whenever the address is ours
    let q=false;const mo=new MutationObserver(()=>{if(q||!isOurs()||!view.hidden)return;q=true;queueMicrotask(()=>{q=false;show();});});
    document.querySelectorAll('section.view').forEach(v=>mo.observe(v,{attributes:true,attributeFilter:['hidden']}));}
  // mount the first time the view is shown; pause when it is hidden
  let api=null;
  const check=()=>{const shown=!view.hidden;if(shown&&!api){const box=document.createElement('div');view.appendChild(box);api=mount(box,{engineURL});}
    else if(!shown&&api)api.pause();};
  new MutationObserver(check).observe(view,{attributes:true,attributeFilter:['hidden']});check();
}
function start(){const app=document.getElementById('bs-app');if(app){mount(app,{engineURL});return;}lagrangian();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
