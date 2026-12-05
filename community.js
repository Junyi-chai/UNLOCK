/* UNLOCK community: profile and onboarding (#join) plus AfterBell collaboration (#afterbell).
   Prototype: the profile, requests and rooms are stored on this device only. Every person shown is sample data. */
(()=>{
const {$,$$,esc,toast,RM}=window.U;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const PK='unlock-profile-v1',SK='unlock-afterbell-v1',IK='unlock-intro-seen';
const INTERESTS=['Flight','Robots','Electronics','Energy','Space','Vehicles','Music and sound','Structures','Coding','Nature and environment'];
const KNOWS=['Maths basics','Forces and motion','Circuits','Coding','CAD and 3D printing','Soldering','Hand tools','Sketching and design','Data and graphs'];
const HOURS=[['lt1','Under 1 hour'],['1-2','1 to 2 hours'],['3-5','3 to 5 hours'],['5+','More than 5 hours']];
const FORMATS=['Videos','Simulations','Reading','Hands-on'];
const TRACKS={middle:'Middle school',university:'University'};
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const low=s=>s.replace(/^[A-Z](?![A-Z])/,c=>c.toLowerCase());
const keep=(a,ok)=>Array.isArray(a)?a.filter(x=>ok.includes(x)):[];
const initial=n=>([...String(n).trim()][0]||'?').toUpperCase();
const AVC=['#2f6b54','#1d4a3a','#a8822c','#c2622f','#4f7d63','#7a6a2a'];
const avc=n=>AVC[[...String(n)].reduce((h,c)=>h*31+c.charCodeAt(0)>>>0,7)%AVC.length];
const av=(n,cls='')=>`<span class="cm-av ${cls}" style="background:${avc(n)}" aria-hidden="true">${esc(initial(n))}</span>`;

/* ---------- profile store ---------- */
function clean(p){if(!p||typeof p!=='object'||typeof p.name!=='string'||!p.name.trim())return null;
  return{name:p.name.trim().slice(0,24),track:TRACKS[p.track]?p.track:'middle',school:typeof p.school==='string'?p.school.trim().slice(0,60):'',
    interests:keep(p.interests,INTERESTS),knows:keep(p.knows,KNOWS),hours:HOURS.some(h=>h[0]===p.hours)?p.hours:null,formats:keep(p.formats,FORMATS),
    joined:typeof p.joined==='string'?p.joined:new Date().toISOString().slice(0,10)}}
let prof=clean(LS.get(PK,null));
U.profile=()=>prof?JSON.parse(JSON.stringify(prof)):null;
function setProfile(p){prof=p?clean(p):null;if(prof)LS.set(PK,prof);else LS.del(PK);document.dispatchEvent(new CustomEvent('unlock:profile'))}

/* ---------- styles ---------- */
const st=document.createElement('style');
st.textContent=`
.cm-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;flex:none;font:700 15px/1 var(--display);color:#fff}
.cm-av.lg{width:64px;height:64px;font-size:27px}.cm-av.sm{width:28px;height:28px;font-size:12.5px;border:2px solid var(--card)}
.cm-pf{position:relative;display:flex;align-items:center}
.cm-in,.cm-pbtn{display:inline-flex;align-items:center;gap:8px;min-height:40px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font-weight:600;font-size:15px;text-decoration:none;cursor:pointer}
.cm-in{padding:0 15px 0 10px}.cm-in svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2}
.cm-pbtn{padding:3px 14px 3px 3px}.cm-pbtn:hover,.cm-in:hover{border-color:var(--fern)}
body[data-view=home] .cm-in,body[data-view=home] .cm-pbtn{background:rgba(228,238,178,.08);border-color:rgba(228,238,178,.22);color:#eef3e2}
.cm-pn{max-width:12ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cm-menu{position:absolute;right:0;top:calc(100% + 10px);width:236px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px;box-shadow:0 22px 44px -20px rgba(18,41,31,.5);z-index:30;animation:pop .2s ease both}
.cm-menu>p{padding:8px 10px 6px;font-size:13.5px;color:var(--muted)}
.cm-menu button,.cm-menu a{display:flex;width:100%;align-items:center;min-height:42px;padding:0 12px;border:0;border-radius:10px;background:none;text-align:left;font-weight:600;font-size:15px;color:var(--ink);text-decoration:none;cursor:pointer}
.cm-menu button:hover,.cm-menu a:hover,.cm-menu :focus-visible{background:var(--card2)}
.cm-menu .cm-x{display:flex;gap:6px;padding:4px}.cm-menu .cm-x button{justify-content:center;min-height:38px;border:1.5px solid var(--line)}
.cm-menu .cm-x .go{background:var(--coral);border-color:var(--coral);color:#fff}
@media(max-width:900px){.nav .cm-pf{margin-left:auto}.nav .cm-pf+.btn{margin-left:0}}
@media(max-width:640px){.cm-pn,.cm-in span{display:none}.cm-pbtn{padding:3px}.cm-in{padding:0;width:40px;justify-content:center}.nav .in{gap:12px}}
.cm-hello{position:fixed;left:16px;bottom:16px;z-index:40;width:min(460px,calc(100vw - 32px));display:flex;gap:12px;align-items:center;background:var(--night);color:#eef3e2;border-radius:18px;padding:12px 10px 12px 16px;border:1px solid rgba(228,238,178,.22);box-shadow:0 20px 40px -18px rgba(18,41,31,.6);animation:cmUp .5s cubic-bezier(.2,.8,.2,1) both}
.cm-hello p{flex:1;font-size:14.5px;line-height:1.4}.cm-hello b{color:var(--lime)}
.cm-hello .x{width:40px;height:40px;flex:none;border-radius:50%;border:0;background:rgba(228,238,178,.1);color:#eef3e2;font-size:20px;cursor:pointer}
@keyframes cmUp{from{opacity:0;transform:translateY(20px)}}
@keyframes cmIn{from{opacity:0;transform:translateX(var(--dx,28px))}}
.cm-wiz{max-width:900px;margin:0 auto;overflow:hidden}
.cm-prog{padding:18px clamp(18px,3vw,30px) 0}
.cm-steps{list-style:none;margin:0 0 12px;padding:0;display:flex;justify-content:space-between;gap:6px}
.cm-steps li{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:var(--muted)}
.cm-steps i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12.5px;border:1.5px solid var(--line);background:var(--card);transition:background .3s,border-color .3s}
.cm-steps li.on{color:var(--ink)}.cm-steps li.on i{background:var(--forest);border-color:var(--forest);color:#fff}
.cm-steps li.done i{background:var(--fern);border-color:var(--fern);color:#fff}
.cm-bar{height:6px;border-radius:9px;background:var(--sage);overflow:hidden}
.cm-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--fern),var(--gold));transition:width .6s cubic-bezier(.2,.8,.2,1)}
.cm-stage{padding:clamp(22px,3.4vw,40px) clamp(18px,3vw,30px) 8px;min-height:340px}
.cm-stage.enter{animation:cmIn .45s cubic-bezier(.2,.8,.2,1) both}
.cm-stage>*+*{margin-top:18px}.cm-stage>.cm-fs+.cm-fs{margin-top:24px}
.cm-h{font-size:clamp(26px,3vw,36px);outline:none}
.cm-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px clamp(18px,3vw,30px) 22px;border-top:1px solid var(--line);margin-top:14px}
.cm-msg{padding:0 clamp(18px,3vw,30px);min-height:1.4em;font-weight:600;color:var(--coral);font-size:14.5px}
.cm-flow{display:flex;flex-wrap:wrap;gap:4px 8px;font:700 clamp(16px,2vw,20px)/1.3 var(--display);color:var(--muted)}
.cm-flow span{transition:color .3s}.cm-flow span.on{color:var(--forest)}.cm-flow em{font-style:normal;color:var(--line)}
.cm-loop{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cm-loop li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 12px;align-items:start;padding:14px;border-radius:16px;border:1px solid var(--line);background:var(--card);opacity:0;transform:translateY(14px) scale(.98);transition:opacity .5s ease,transform .55s cubic-bezier(.2,.8,.2,1),border-color .4s,background .4s}
.cm-loop li.in{opacity:1;transform:none}.cm-loop li.hot{border-color:var(--fern);background:var(--card2)}
.cm-loop .ico{grid-row:span 2;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--sage)}
.cm-loop li.hot .ico{background:var(--forest)}.cm-loop li.hot svg{stroke:var(--lime)}
.cm-loop svg{width:24px;height:24px;fill:none;stroke:var(--forest);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cm-loop b{font-family:var(--display);font-size:18px}.cm-loop span{font-size:14px;color:var(--muted);line-height:1.4}
.cm-optg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.cm-opt{position:relative;display:grid;gap:4px;padding:18px 18px 18px 52px;border-radius:16px;border:1.5px solid var(--line);background:var(--card);cursor:pointer;transition:border-color .15s,background .15s}
.cm-opt:hover{border-color:var(--leaf)}.cm-opt input{position:absolute;left:18px;top:21px;width:20px;height:20px;accent-color:var(--forest);margin:0}
.cm-opt:has(input:checked){border-color:var(--forest);background:var(--card2)}
.cm-opt b{font-family:var(--display);font-size:18px}.cm-opt small{font-size:14px;color:var(--muted)}
.cm-fs{border:0;padding:0;margin:0}.cm-fs legend{font-weight:700;padding:0;margin-bottom:8px}.cm-fs legend span{font-weight:500}
.cm-chips{display:flex;flex-wrap:wrap;gap:8px}
.cm-chips .chip[data-v="none"]{border-style:dashed}
.cm-proto{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:#f7f0dc;border:1px solid #e7d39e;font-size:14.5px;color:#5c4612}
.cm-proto::before{content:"i";flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--gold);color:#fff;font:700 13px/1 var(--display)}
.cm-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.cm-done{display:flex;gap:16px;align-items:center}
.cm-done svg{width:58px;height:58px;flex:none}.cm-done circle{fill:var(--forest)}.cm-done path{fill:none;stroke:var(--lime);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;animation:draw2 .7s ease .2s both;stroke-dashoffset:40}
.cm-recs{display:grid;gap:12px}
.cm-rec{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:center;padding:16px 18px;border-radius:16px;border:1px solid var(--line);background:var(--card);text-decoration:none;color:var(--ink);transition:border-color .15s,transform .2s}
.cm-rec:hover{border-color:var(--fern);transform:translateY(-2px)}
.cm-rec.top{background:var(--night);border-color:var(--night);color:#eef3e2}.cm-rec.top span span{color:#a9bfb2}.cm-rec.top i{background:var(--lime);color:var(--night)}
.cm-rt{display:grid;gap:3px}.cm-rec b{font-family:var(--display);font-size:19px}.cm-rec span span{font-size:14.5px;color:var(--muted)}
.cm-rec small{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--lime)}
.cm-rec i{font-style:normal;align-self:center;padding:8px 14px;border-radius:999px;background:var(--forest);color:#fff;font-weight:600;font-size:14px;white-space:nowrap}
.cm-me{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(18px,3vw,36px);align-items:start}
.cm-dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px 16px;margin:0;font-size:15px}.cm-dl dt{color:var(--muted);font-weight:600}.cm-dl dd{margin:0}
.cm-confirm{padding:14px 16px;border-radius:14px;background:#fbf0e8;border:1px solid #efcdb6}
@media(max-width:820px){.cm-me,.cm-optg,.cm-two{grid-template-columns:1fr}.cm-loop{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.cm-steps span{display:none}.cm-steps li.on span{display:inline}.cm-loop{grid-template-columns:1fr}.cm-loop li{padding:11px 12px}.cm-rec{grid-template-columns:1fr}.cm-rec i{justify-self:start}.cm-foot .note{display:none}}
.cm-hero{border-radius:28px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(12px,3vw,40px);align-items:center;padding:clamp(24px,4vw,56px);background:radial-gradient(55% 70% at 76% 48%,rgba(228,238,178,.17),transparent 70%),radial-gradient(50% 60% at 0% 100%,rgba(47,107,84,.5),transparent 70%),var(--night);overflow:hidden}
.cm-hero h1{font-size:clamp(38px,5vw,64px);letter-spacing:-.045em;color:#fbfcf4}.cm-hero h1 em{font-style:normal;color:var(--lime)}
.cm-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line);margin-top:26px}
.cm-stats div{padding:14px 4px 0;display:grid}.cm-stats div+div{padding-left:clamp(10px,2vw,22px);border-left:1px solid var(--line)}
.cm-stats b{font:700 clamp(24px,3vw,38px)/1.1 var(--display);color:var(--lime);font-variant-numeric:tabular-nums}.cm-stats div:nth-child(2) b{color:var(--coral)}
.cm-stats span{font-size:13.5px;color:var(--muted)}
.cm-globe{position:relative;width:100%;max-width:540px;aspect-ratio:1;justify-self:center}
.cm-globe canvas{display:block;width:100%;height:100%;cursor:grab;touch-action:pan-y}.cm-globe canvas:active{cursor:grabbing}
.cm-tip{position:absolute;z-index:2;width:220px;padding:10px 12px;border-radius:14px;background:var(--paper);border:1px solid var(--line);font-size:13.5px;line-height:1.4;pointer-events:none;transform:translate(-50%,calc(-100% - 16px));box-shadow:0 16px 30px -16px #000}
.cm-tip b{font-family:var(--display);font-size:16px;color:#fbfcf4}
.cm-legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13.5px;color:var(--muted);justify-content:center}
.cm-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:0}
.cm-sec{margin-top:clamp(44px,6vw,80px)}.cm-sec>.cm-hd{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:14px;margin-bottom:22px}
.cm-sample{display:inline-flex;gap:8px;align-items:center;font-size:13.5px;color:var(--muted)}.cm-sample::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--gold)}
.cm-ch{display:grid;grid-template-columns:minmax(0,1.4fr) auto auto;gap:18px 28px;align-items:center;padding:clamp(18px,2.6vw,28px);border-radius:22px;background:linear-gradient(110deg,var(--lime),#f3ead0);color:var(--night);margin-top:22px}
.cm-ch h3{font-size:clamp(20px,2.2vw,26px)}.cm-ch p{font-size:14.5px;color:#3d5148}
.cm-cd{display:flex;gap:8px}.cm-cd div{display:grid;text-align:center;min-width:54px;padding:6px 4px;border-radius:12px;background:rgba(18,41,31,.08)}
.cm-cd b{font:700 26px/1.1 var(--display);font-variant-numeric:tabular-nums}.cm-cd span{font-size:11.5px;color:#3d5148}
.cm-filt{display:grid;gap:12px;margin-bottom:20px}.cm-filt>div{display:grid;grid-template-columns:90px minmax(0,1fr);gap:10px;align-items:start}.cm-filt>div>span{padding-top:9px}
.cm-filt>div>span{font-weight:600;font-size:14.5px;color:var(--muted)}
.cm-for{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;margin-bottom:18px;background:var(--card2);border:1px solid var(--line);font-size:15px}
.cm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px}
.cm-b{display:grid;gap:12px;align-content:start;padding:18px;border-radius:18px;border:1px solid var(--line);background:var(--card)}
.cm-b header{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center}
.cm-b h3{font-size:18px}.cm-b .where{font-size:13.5px;color:var(--muted)}
.cm-score{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--fern) calc(var(--p)*1%),var(--sage) 0)}
.cm-score b{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--card);font:700 15px/1 var(--display)}
.cm-why{list-style:none;margin:0;padding:0;display:grid;gap:5px;font-size:14px}.cm-why li{display:grid;grid-template-columns:16px minmax(0,1fr) auto;gap:8px}
.cm-why li::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--fern);margin-top:7px}.cm-why em{font-style:normal;color:var(--muted);font-size:13px}
.cm-proj{font-size:14.5px;padding:10px 12px;border-radius:12px;background:var(--card2)}
.cm-acts{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.cm-link{border:0;background:none;padding:6px 2px;color:var(--muted);font-size:13.5px;text-decoration:underline;cursor:pointer}
.cm-rm{display:grid;gap:12px;align-content:start;padding:18px;border-radius:18px;border:1px solid var(--line);background:var(--card)}
.cm-rm.open{border-color:var(--forest);box-shadow:0 0 0 2px var(--forest) inset}
.cm-faces{display:flex}.cm-faces .cm-av+.cm-av{margin-left:-8px}.cm-faces em{font-style:normal;font-size:13px;color:var(--muted);margin-left:8px;align-self:center}
.cm-pb{height:8px;border-radius:8px;background:var(--sage);overflow:hidden}.cm-pb i{display:block;height:100%;background:var(--fern);border-radius:8px;transition:width .5s ease}
.cm-panel{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(18px,3vw,32px);animation:pop .35s ease both}
.cm-ck{list-style:none;margin:0;padding:0;display:grid;gap:8px}.cm-ck label{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);cursor:pointer}
.cm-ck input{width:20px;height:20px;accent-color:var(--fern);flex:none;margin:2px 0 0}.cm-ck input:checked+span{text-decoration:line-through;text-decoration-color:var(--fern);color:var(--muted)}
.cm-thread{display:flex;flex-direction:column;gap:8px;max-height:340px;overflow:auto;padding:4px}
.cm-thread .msg{max-width:92%}.cm-thread .mod{border-color:var(--goldlite);background:#f7f0dc}
.cm-send{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}
.cm-safe{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 32px}
.cm-safe>div{display:grid;grid-template-columns:42px minmax(0,1fr);gap:14px}
.cm-safe svg{width:42px;height:42px;padding:9px;border-radius:12px;background:rgba(228,238,178,.12);stroke:var(--lime);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cm-safe h3{font-size:17px;margin-bottom:4px}.cm-safe p{font-size:14.5px;color:var(--muted)}
@media(max-width:980px){.cm-ch{grid-template-columns:1fr}.cm-safe{grid-template-columns:1fr 1fr}}
@media(max-width:860px){.cm-hero{grid-template-columns:1fr}.cm-panel{grid-template-columns:1fr}}
@media(max-width:600px){.cm-safe{grid-template-columns:1fr}.cm-filt>div{grid-template-columns:1fr;gap:6px}.cm-filt>div>span{padding-top:0}.cm-filt .cm-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin-right:-18px;padding-right:18px}.cm-filt .chip{flex:none}.cm-cd div{min-width:0;flex:1}.cm-hero{border-radius:22px;padding:22px 18px}}
`;
document.head.appendChild(st);

/* ---------- views ---------- */
const mk=(id,html)=>{const s=document.createElement('section');s.className='view band';s.id='v-'+id;s.hidden=true;s.innerHTML=html;$('main').appendChild(s);return s};
mk('join',`<div class="app"><div class="apphead"><div><span class="tag">Your profile</span><h1 style="margin-top:12px" id="jTitle">Join UNLOCK</h1>
  <p class="lead" style="margin-top:10px" id="jLead">A one-minute intro, then a few quick questions so your mentor knows where to start.</p></div></div><div id="jBody"></div></div>`);
mk('afterbell',`<div class="app">
 <div class="cm-hero night">
  <div><span class="tag">AfterBell</span><h1 style="margin-top:14px">Build with people <em>around the world</em>.</h1>
   <p class="lead" style="margin-top:14px">Find classmates and school-approved builders who like the same things, share a project space, and plan who does what. The bell rings, the building keeps going.</p>
   <div class="row" style="margin-top:22px"><a class="btn lime" href="#abFind">Find teammates</a><a class="btn line" href="#abRooms">See project rooms</a></div>
   <div class="cm-stats" aria-label="Sample numbers"><div><b class="num" id="abN1">0</b><span>builders online</span></div><div><b class="num" id="abN2">0</b><span>countries</span></div><div><b class="num" id="abN3">0</b><span>projects in progress</span></div></div>
   <p class="cm-sample" style="margin-top:14px">Sample builders: this prototype shows example profiles, not real people.</p></div>
  <div class="stack"><div class="cm-globe" id="abGlobe"><canvas id="abCv" role="img" aria-label="A spinning globe with 20 sample builders and lines between those working together. Drag to turn it."></canvas><div class="cm-tip" id="abTip" hidden></div></div>
   <div class="cm-legend"><span><i style="background:#f0a173"></i>School groups (under 18)</span><span><i style="background:#e4eeb2"></i>University builders</span><span>Lines: teams working together</span></div>
   <div class="row" style="justify-content:center;gap:6px" role="group" aria-label="Turn the globe to">${[['Asia',105,15],['Oceania',150,-25],['Africa',20,5],['Europe',10,48],['Americas',-80,15]].map(r=>`<button class="chip" data-spin="${r[1]},${r[2]}">${r[0]}</button>`).join('')}</div>
   <p class="sr" id="abLive" aria-live="polite"></p></div>
 </div>
 <div class="cm-ch" id="abCh"></div>
 <section class="cm-sec" id="abFind" aria-labelledby="abFindH"><div class="cm-hd"><div><h2 id="abFindH">Find teammates</h2><p class="lead" style="margin-top:8px">Matches come from shared interests, skills that fit together and time zones that overlap. Every score shows its working.</p></div><span class="cm-sample">Sample builders, not real people</span></div>
  <div id="abFor"></div><div class="cm-filt" id="abFilt"></div><p class="sr" id="abMsg" aria-live="polite"></p><div class="cm-grid" id="abRes"></div>
  <div class="row" style="justify-content:center;margin-top:18px"><button class="btn ghost small" id="abMore">Show more builders</button></div></section>
 <section class="cm-sec" id="abRooms" aria-labelledby="abRoomsH"><div class="cm-hd"><div><h2 id="abRoomsH">Project rooms</h2><p class="lead" style="margin-top:8px">A shared space for one build: a checklist everyone can tick, a moderated chat and a regular meetup time.</p></div><span class="cm-sample">Sample rooms</span></div>
  <div class="cm-grid" id="abRm"></div><div id="abPanel"></div></section>
 <section class="cm-sec night card pad" style="border-radius:24px" aria-labelledby="abSafeH"><span class="tag">Safety first</span><h2 id="abSafeH" style="margin:12px 0 26px">Built for schools, not for strangers</h2><div class="cm-safe" id="abSafe"></div></section>
</div>`);

/* ---------- header control ---------- */
const pf=document.createElement('div');pf.className='cm-pf';
const navStart=$('#navStart');if(navStart)navStart.before(pf);else{const nin=$('header.nav .in');nin&&nin.appendChild(pf)}
let menuOpen=false,menuConfirm=false;
function drawPf(){
  if(!prof){pf.innerHTML=`<a class="cm-in" href="#join" aria-label="Sign in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span>Sign in</span></a>`;return}
  pf.innerHTML=`<button class="cm-pbtn" id="pfBtn" aria-haspopup="true" aria-expanded="${menuOpen}" aria-controls="pfMenu" aria-label="Your profile: ${esc(prof.name)}">${av(prof.name)}<span class="cm-pn">${esc(prof.name)}</span></button>
  <div class="cm-menu" id="pfMenu" role="menu" ${menuOpen?'':'hidden'}>${menuConfirm?`<p>Sign out? This clears your profile from this device.</p><div class="cm-x"><button role="menuitem" data-m="keep">Cancel</button><button role="menuitem" class="go" data-m="out2">Sign out</button></div>`:
  `<p>Signed in as <b>${esc(prof.name)}</b><br>${TRACKS[prof.track]}${prof.school?' · '+esc(prof.school):''}</p><button role="menuitem" data-m="edit">Edit profile</button><a role="menuitem" href="#afterbell" data-m="go">Community</a><button role="menuitem" data-m="out">Sign out</button>`}</div>`}
function setMenu(o,c=false){menuOpen=o;menuConfirm=c;drawPf();if(o){const f=$('#pfMenu [role=menuitem]');f&&f.focus()}}
pf.addEventListener('click',e=>{
  if(e.target.closest('#pfBtn')){setMenu(!menuOpen);if(!menuOpen)$('#pfBtn').focus();return}
  const m=e.target.closest('[data-m]');if(!m)return;const k=m.dataset.m;
  if(k==='edit'){setMenu(false);openJoin('edit')}
  else if(k==='go')setMenu(false);
  else if(k==='out')setMenu(true,true);
  else if(k==='keep')setMenu(true,false);
  else if(k==='out2'){setMenu(false);signOut()}});
pf.addEventListener('keydown',e=>{if(!menuOpen)return;const it=$$('#pfMenu [role=menuitem]');const i=it.indexOf(document.activeElement);
  if(e.key==='Escape'){setMenu(false);$('#pfBtn').focus()}
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();it[(i+(e.key==='ArrowDown'?1:-1)+it.length)%it.length].focus()}});
document.addEventListener('click',e=>{if(menuOpen&&!e.composedPath().includes(pf))setMenu(false)});
function signOut(){setProfile(null);toast('Signed out. Your profile was cleared from this device.');if(location.hash==='#join')drawJoin()}
function openJoin(mode){joinMode=mode;if(location.hash==='#join')drawJoin();else location.hash='join'}

/* first visit: a slim, dismissible invitation */
function hello(){
  if(prof||LS.get(IK,false)||location.hash==='#join'||$('.cm-hello'))return;
  const d=document.createElement('aside');d.className='cm-hello';d.setAttribute('aria-label','Welcome');
  d.innerHTML='<p><b>New here?</b> See how UNLOCK works and set up your profile.</p><a class="btn lime small" href="#join">Take the 1-minute intro</a><button class="x" aria-label="Dismiss">×</button>';
  const bye=()=>{LS.set(IK,true);d.remove()};d.querySelector('.x').onclick=bye;d.querySelector('a').onclick=bye;document.body.appendChild(d)}
setTimeout(hello,1400);

/* ---------- onboarding wizard ---------- */
const STEPS=['Intro','Sign in','About you','Interests','Done'];
const STAGES=[['Discover','Pick something you want to build or understand.','<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'],
 ['Learn','Your AI mentor explains the science, one small idea at a time.','<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>'],
 ['Experiment','Predict what happens, then test it in a simulation.','<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9"/>'],
 ['Apply','Solve a real problem with hints, not answers.','<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>'],
 ['Create','Build the real thing and test it until it works.','<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>'],
 ['Reflect','Look back at what worked and what you would change.','<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>']];
let step=0,draft=null,joinMode=null,timers=[];
const PROJ_FOR={Flight:'paper glider',Space:'paper glider',Robots:'buzzer alarm circuit',Electronics:'buzzer alarm circuit',Coding:'buzzer alarm circuit','Music and sound':'buzzer alarm circuit',Energy:'marble run',Vehicles:'balloon-powered car',Structures:'paper bridge','Nature and environment':'pinhole camera'};
const SIM_FOR={Flight:['proj','projectile motion'],Space:['proj','projectile motion'],Vehicles:['force','force and acceleration'],Robots:['force','force and acceleration'],Structures:['force','force and acceleration'],Electronics:['circuit','circuits'],Coding:['circuit','circuits'],Energy:['energy','energy and motion'],'Nature and environment':['energy','energy and motion'],'Music and sound':['waves','waves']};
const BUILD_FOR={Flight:'a drone',Space:'a weather balloon tracker',Robots:'a robot arm',Electronics:'a smart sensor',Coding:'a self-balancing robot',Energy:'a small wind turbine',Vehicles:'an electric skateboard','Music and sound':'a synthesiser',Structures:'a load-tested bridge','Nature and environment':'a garden soil sensor'};
function recs(p){const top=p.interests[0],sim=SIM_FOR[top]||['force','force and acceleration'];
  const main=p.track==='university'?{h:'#uni',t:'Describe your build',b:`Tell the AI what you want to make, like ${BUILD_FOR[top]||'a drone'}. It turns it into a roadmap of what to learn and build.`,c:'Make my roadmap'}
    :{h:'#explore',t:'Start the middle school track',b:`Pick an easy project${top?`, like the ${PROJ_FOR[top]}`:''}. Your mentor explains the science as you build.`,c:'Pick a project'};
  const r=[main,{h:'#sims',sim:sim[0],t:'Experiment first',b:`Try the ${sim[1]} simulation. Predict what will happen, then press play.`,c:'Open simulations'},
    {h:'#afterbell',t:'Find teammates',b:p.track==='university'?'Join an open project room with university builders who like what you like.':'Meet builders from school-approved groups. Your teacher approves every team-up.',c:'Visit AfterBell'}];
  if(p.formats.includes('Simulations')&&!p.formats.includes('Hands-on'))r.unshift(r.splice(1,1)[0]);return r}
const recHTML=p=>`<div class="cm-recs">${recs(p).map((r,i)=>`<a class="cm-rec ${i?'':'top'}" href="${r.h}"${r.sim?` data-sim-open="${r.sim}"`:''}><span class="cm-rt">${i?'':'<small>Start here</small>'}<b>${esc(r.t)}</b><span>${esc(r.b)}</span></span><i>${esc(r.c)}</i></a>`).join('')}</div>`;
const chips=(g,opts,sel,none=true)=>`<div class="cm-chips" data-g="${g}" role="group">${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return`<button type="button" class="chip ${sel.includes(v)?'on':''}" aria-pressed="${sel.includes(v)}" data-v="${esc(v)}">${esc(l)}</button>`}).join('')}${none?`<button type="button" class="chip" data-v="none" aria-pressed="false">Not sure yet</button>`:''}</div>`;
function stepHTML(){const d=draft;
  if(step===0)return`<h2 class="cm-h" tabindex="-1">Welcome to UNLOCK</h2><p class="lead">You choose something you want to build. An AI mentor teaches you the science behind it, step by step. Every project follows the same loop.</p>
   <p class="cm-flow" aria-label="Discover, Learn, Experiment, Apply, Create, Reflect">${STAGES.map((s,i)=>`<span data-f="${i}">${s[0]}</span>`).join('<em aria-hidden="true">→</em>')}</p>
   <ol class="cm-loop">${STAGES.map((s,i)=>`<li data-s="${i}"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${s[2]}</svg></span><b>${i+1}. ${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol>
   <div class="row" style="justify-content:space-between"><p class="note">Reflect leads back to Discover: each build gives you ideas for the next one.</p><button type="button" class="btn ghost small" id="jReplay">Replay</button></div>`;
  if(step===1)return`<h2 class="cm-h" tabindex="-1">How do you want to sign in?</h2>
   <div class="cm-optg" role="radiogroup" aria-label="Sign in method"><label class="cm-opt"><input type="radio" name="jHow" value="school" ${d.how==='school'?'checked':''}><b>Continue with school account</b><small>Use the class code your teacher gave you.</small></label>
   <label class="cm-opt"><input type="radio" name="jHow" value="device" ${d.how==='device'?'checked':''}><b>Create a profile on this device</b><small>Nothing leaves this browser. Good for trying things out.</small></label></div>
   <div class="cm-two" id="jSchool" ${d.how==='school'?'':'hidden'}><div><label class="f" for="jSch">School name</label><input type="text" id="jSch" maxlength="60" autocomplete="off" value="${esc(d.school)}"></div>
   <div><label class="f" for="jCode">Class code</label><input type="text" id="jCode" maxlength="16" autocomplete="off" placeholder="For example 8B-SCI" value="${esc(d.code||'')}"></div></div>
   <p class="cm-proto">Prototype: your profile stays on this device. In the real product, schools sign students in.</p>`;
  if(step===2)return`<h2 class="cm-h" tabindex="-1">About you</h2>
   <div style="max-width:440px"><label class="f" for="jName">First name or nickname</label><input type="text" id="jName" maxlength="24" autocomplete="nickname" value="${esc(d.name)}" aria-describedby="jNameNote"><p class="note" id="jNameNote" style="margin-top:6px">Please don't use your full name. A first name or nickname is all UNLOCK needs.</p></div>
   <fieldset class="cm-fs"><legend>Which track are you on?</legend><div class="cm-optg"><label class="cm-opt"><input type="radio" name="jTrack" value="middle" ${d.track==='middle'?'checked':''}><b>Middle school</b><small>Easy, guided projects like a paper bridge or a balloon car.</small></label>
   <label class="cm-opt"><input type="radio" name="jTrack" value="university" ${d.track==='university'?'checked':''}><b>University</b><small>Describe any build, like a drone or a robot arm, and get a full roadmap.</small></label></div></fieldset>`;
  if(step===3)return`<h2 class="cm-h" tabindex="-1">What are you into?</h2><p class="note">All optional. Pick what fits, or choose "Not sure yet".</p>
   <fieldset class="cm-fs"><legend>Interests <span class="muted">(pick any)</span></legend>${chips('interests',INTERESTS,d.interests)}</fieldset>
   <fieldset class="cm-fs"><legend>What you already know</legend>${chips('knows',KNOWS,d.knows)}</fieldset>
   <fieldset class="cm-fs"><legend>Time you have each week</legend>${chips('hours',HOURS,d.hours?[d.hours]:[])}</fieldset>
   <fieldset class="cm-fs"><legend>Ways you like to learn</legend><p class="note" style="margin-bottom:8px">These are preferences, not a fixed learning style. You will still get a mix, because mixing helps ideas stick.</p>${chips('formats',FORMATS,d.formats,false)}</fieldset>`;
  return`<div class="cm-done"><svg viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="29"/><path d="M17 30l8 8 16-17"/></svg><div><h2 class="cm-h" tabindex="-1">You're all set, ${esc(prof.name)}</h2><p class="muted" style="margin-top:6px">Saved on this device. Here is your starting point.</p></div></div>
   <h3>Your starting point</h3>${recHTML(prof)}<div class="row"><button type="button" class="btn ghost small" id="jSeeMe">See my profile</button></div>`}
function playIntro(){timers.forEach(clearTimeout);timers=[];const li=$$('.cm-loop li'),fw=$$('.cm-flow span');
  if(RM){li.forEach(l=>l.classList.add('in'));fw.forEach(f=>f.classList.add('on'));return}
  li.forEach(l=>l.classList.remove('in','hot'));fw.forEach(f=>f.classList.remove('on'));
  li.forEach((l,i)=>timers.push(setTimeout(()=>{l.classList.add('in','hot');fw[i].classList.add('on');if(li[i-1])li[i-1].classList.remove('hot')},250+i*520)));
  timers.push(setTimeout(()=>li.forEach(l=>l.classList.remove('hot')),250+6*520+600))}
function wizShell(){$('#jBody').innerHTML=`<div class="card cm-wiz"><div class="cm-prog"><ol class="cm-steps" id="jSteps"></ol><div class="cm-bar" role="progressbar" aria-label="Setup progress" aria-valuemin="1" aria-valuemax="5" id="jBar"><i></i></div></div>
  <div class="cm-stage" id="jStage"></div><p class="cm-msg" id="jMsg" aria-live="polite"></p>
  <div class="cm-foot" id="jFoot"><button type="button" class="btn ghost" id="jBack">Back</button><span class="note" id="jCount"></span><button type="button" class="btn" id="jNext">Next</button></div></div>`}
function goStep(n,dir=1){step=n;$('#jSteps').innerHTML=STEPS.map((s,i)=>`<li class="${i<n?'done':''} ${i===n?'on':''}" ${i===n?'aria-current="step"':''}><i>${i<n?'✓':i+1}</i><span>${s}</span></li>`).join('');
  $('#jBar').setAttribute('aria-valuenow',n+1);$('#jBar i').style.width=((n+1)/STEPS.length*100)+'%';
  const sg=$('#jStage');sg.innerHTML=stepHTML();sg.classList.remove('enter');sg.style.setProperty('--dx',(dir*28)+'px');void sg.offsetWidth;if(!RM)sg.classList.add('enter');
  $('#jMsg').textContent='';$('#jFoot').hidden=n===4;$('#jBack').style.visibility=n===0?'hidden':'visible';
  $('#jNext').textContent=['Set me up','Next','Next','Finish',''][n];$('#jCount').textContent=`Step ${n+1} of 5`;
  if(n===0)requestAnimationFrame(playIntro);const h=$('.cm-h',sg);if(h&&dir!==0)h.focus({preventScroll:true})}
function err(t){$('#jMsg').textContent=t;return false}
function collect(){const d=draft;
  if(step===1){const h=$('input[name=jHow]:checked');if(!h)return err('Choose how you want to sign in.');d.how=h.value;
    if(d.how==='school'){d.school=$('#jSch').value.trim();d.code=$('#jCode').value.trim();if(!d.school)return err('Type your school name.');if(!d.code)return err('Type the class code from your teacher.')}else d.school=''}
  if(step===2){d.name=$('#jName').value.trim().replace(/\s+/g,' ');const t=$('input[name=jTrack]:checked');
    if(!d.name)return err('Type a first name or nickname.');if(/[<>{}@]|\d{4,}/.test(d.name))return err('Use letters only, with no emails or numbers.');
    if(d.name.split(' ').length>1&&!d.warned){d.warned=true;return err('That looks like a full name. A first name or nickname is safer. Press Next again to keep it.')}
    if(!t)return err('Choose your track.');d.track=t.value}
  return true}
async function next(){if(!collect())return;
  if(step===1&&draft.how==='school'&&!draft.ok){const b=$('#jNext');b.disabled=true;$('#jMsg').style.color='var(--fern)';$('#jMsg').textContent='Checking your class code…';
    await new Promise(r=>setTimeout(r,RM?50:700));b.disabled=false;$('#jMsg').style.color='';draft.ok=true;toast(`Class found at ${draft.school}`)}
  if(step===3){const old=prof;setProfile({name:draft.name,track:draft.track,school:draft.school,interests:draft.interests,knows:draft.knows,hours:draft.hours,formats:draft.formats,joined:old&&old.joined||new Date().toISOString().slice(0,10)});
    LS.set(IK,true);$('.cm-hello')&&$('.cm-hello').remove()}
  goStep(step+1)}
function wizard(at=0){const p=prof||{};draft={how:p.school?'school':p.name?'device':null,school:p.school||'',code:'',name:p.name||'',track:p.track||null,interests:[...(p.interests||[])],knows:[...(p.knows||[])],hours:p.hours||null,formats:[...(p.formats||[])],ok:!!p.school};
  wizShell();goStep(at,0);
  $('#jNext').onclick=next;$('#jBack').onclick=()=>{collect();goStep(Math.max(0,step-1),-1)};
  $('#jStage').addEventListener('change',e=>{if(e.target.name==='jHow'){$('#jSchool').hidden=e.target.value!=='school';draft.how=e.target.value;if(e.target.value==='school')$('#jSch').focus()}});
  $('#jStage').addEventListener('input',e=>{if(e.target.id==='jName')draft.warned=false;if(e.target.id==='jSch'||e.target.id==='jCode')draft.ok=false});
  $('#jStage').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input[type=text]')){e.preventDefault();next()}});
  $('#jStage').addEventListener('click',e=>{
    if(e.target.closest('#jReplay'))return playIntro();if(e.target.closest('#jSeeMe')){joinMode=null;return drawJoin()}
    const c=e.target.closest('.cm-chips .chip');if(!c)return;const g=c.parentElement.dataset.g,v=c.dataset.v;
    if(g==='hours')draft.hours=v==='none'||draft.hours===v?null:v;
    else if(v==='none')draft[g]=[];else draft[g]=draft[g].includes(v)?draft[g].filter(x=>x!==v):[...draft[g],v];
    $$('.chip',c.parentElement).forEach(b=>{const on=b.dataset.v==='none'?false:g==='hours'?draft.hours===b.dataset.v:draft[g].includes(b.dataset.v);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    if(v==='none')$('#jMsg').textContent='No problem. You can add this later.'})}
function meView(){const p=prof,hrs=(HOURS.find(h=>h[0]===p.hours)||[0,'Not set'])[1],dash=a=>a.length?esc(a.join(', ')):'<span class="muted">Not set</span>';
  $('#jBody').innerHTML=`<div class="cm-me"><div class="card pad stack"><div class="row">${av(p.name,'lg')}<div><h2 style="font-size:30px">Hi, ${esc(p.name)}</h2><p class="note">On UNLOCK since ${esc(new Date(p.joined+'T12:00:00').toLocaleDateString([],{day:'numeric',month:'long',year:'numeric'}))}</p></div></div>
   <dl class="cm-dl"><dt>Track</dt><dd>${TRACKS[p.track]}</dd><dt>Signed in</dt><dd>${p.school?'School account: '+esc(p.school):'Profile on this device'}</dd><dt>Interests</dt><dd>${dash(p.interests)}</dd><dt>You know</dt><dd>${dash(p.knows)}</dd><dt>Each week</dt><dd>${esc(hrs)}</dd><dt>You like</dt><dd>${dash(p.formats)}</dd></dl>
   <p class="cm-proto">Prototype: your profile stays on this device. In the real product, schools sign students in.</p>
   <div class="row"><button class="btn small" id="jEdit">Edit profile</button><button class="btn ghost small" id="jIntro">Replay the intro</button><button class="btn ghost small" id="jOut">Sign out</button></div><div id="jConf" aria-live="polite"></div></div>
   <div class="stack"><h3>Your starting point</h3>${recHTML(p)}</div></div>`;
  $('#jEdit').onclick=()=>openJoin('edit');$('#jIntro').onclick=()=>openJoin('intro');
  $('#jOut').onclick=()=>{$('#jConf').innerHTML=`<div class="cm-confirm stack"><p><b>Sign out?</b> This clears your profile from this device. Saved progress in lessons is kept.</p><div class="row"><button class="btn ghost small" id="jKeep">Keep my profile</button><button class="btn small" id="jYes" style="background:var(--coral);border-color:var(--coral)">Yes, sign out</button></div></div>`;
    $('#jKeep').focus();$('#jKeep').onclick=()=>{$('#jConf').innerHTML='';$('#jOut').focus()};$('#jYes').onclick=signOut}}
function drawJoin(){timers.forEach(clearTimeout);const m=joinMode;joinMode=null;LS.set(IK,true);$('.cm-hello')&&$('.cm-hello').remove();
  $('#jTitle').textContent=prof&&m!=='intro'?m==='edit'?'Edit your profile':'Your UNLOCK profile':'Join UNLOCK';
  $('#jLead').textContent=prof?m==='edit'?'Change anything you like. Only your nickname is required.':'Everything here stays on this device. You can change it or sign out at any time.':'A one-minute intro, then a few quick questions so your mentor knows where to start.';
  if(prof&&!m)meView();else wizard(m==='edit'?2:0)}
U.inits.join=drawJoin;

/* ---------- AfterBell: sample data ---------- */
const B=[['Aisyah','Kuala Lumpur','Malaysia',3.14,101.69,'Asia/Kuala_Lumpur','middle',['Robots','Coding'],['Coding','Sketching and design'],'1-2','Line-following robot'],
 ['Wei Jie','Singapore','Singapore',1.35,103.82,'Asia/Singapore','university',['Flight','Electronics'],['CAD and 3D printing','Circuits'],'5+','Quadcopter with a 3D-printed frame'],
 ['Putri','Jakarta','Indonesia',-6.2,106.85,'Asia/Jakarta','middle',['Energy','Nature and environment'],['Data and graphs','Hand tools'],'1-2','Solar water heater from bottles'],
 ['Miguel','Manila','Philippines',14.6,120.98,'Asia/Manila','university',['Vehicles','Energy'],['Circuits','Soldering'],'3-5','Solar boat for the race'],
 ['Ploy','Bangkok','Thailand',13.75,100.5,'Asia/Bangkok','middle',['Music and sound','Electronics'],['Circuits','Sketching and design'],'lt1','Cardboard guitar with a pickup'],
 ['Minh','Hanoi','Vietnam',21.03,105.85,'Asia/Ho_Chi_Minh','university',['Robots','Coding'],['Coding','Maths basics'],'5+','Robot arm that sorts by colour'],
 ['Haruto','Tokyo','Japan',35.68,139.69,'Asia/Tokyo','university',['Space','Coding'],['Coding','Data and graphs'],'3-5','Weather balloon tracker'],
 ['Jiwoo','Seoul','South Korea',37.57,126.98,'Asia/Seoul','middle',['Structures','Space'],['Forces and motion','Sketching and design'],'1-2','Paper bridge for the world cup'],
 ['Ruby','Sydney','Australia',-33.87,151.21,'Australia/Sydney','university',['Energy','Structures'],['CAD and 3D printing','Forces and motion'],'3-5','Small wind turbine blades'],
 ['Tama','Auckland','New Zealand',-36.85,174.76,'Pacific/Auckland','middle',['Nature and environment','Coding'],['Data and graphs','Coding'],'1-2','Soil sensor for the school garden'],
 ['Arjun','Mumbai','India',19.08,72.88,'Asia/Kolkata','university',['Electronics','Robots'],['Soldering','Circuits'],'5+','Self-balancing robot'],
 ['Wanjiru','Nairobi','Kenya',-1.29,36.82,'Africa/Nairobi','middle',['Energy','Vehicles'],['Hand tools','Forces and motion'],'3-5','Wind-powered car'],
 ['Tobi','Lagos','Nigeria',6.52,3.38,'Africa/Lagos','university',['Coding','Music and sound'],['Coding','Circuits'],'3-5','Pocket synthesiser'],
 ['Nour','Cairo','Egypt',30.04,31.24,'Africa/Cairo','middle',['Flight','Structures'],['Maths basics','Sketching and design'],'1-2','Glider that flies 20 m'],
 ['Ellie','London','United Kingdom',51.51,-0.13,'Europe/London','middle',['Robots','Structures'],['CAD and 3D printing','Hand tools'],'lt1','Bristlebot race track'],
 ['Jonas','Berlin','Germany',52.52,13.4,'Europe/Berlin','university',['Vehicles','Coding'],['Coding','CAD and 3D printing'],'3-5','Electric skateboard controller'],
 ['Lucas','São Paulo','Brazil',-23.55,-46.63,'America/Sao_Paulo','university',['Flight','Energy'],['Maths basics','Data and graphs'],'1-2','Water rocket with a parachute'],
 ['Sofía','Mexico City','Mexico',19.43,-99.13,'America/Mexico_City','middle',['Space','Electronics'],['Circuits','Sketching and design'],'1-2','Model Mars rover'],
 ['Maya','Toronto','Canada',43.65,-79.38,'America/Toronto','middle',['Music and sound','Coding'],['Coding','Data and graphs'],'3-5','Light-up drum pads'],
 ['Sam','San Francisco','United States',37.77,-122.42,'America/Los_Angeles','university',['Robots','Flight'],['CAD and 3D printing','Coding'],'5+','Drone that maps a garden']
].map(([n,c,co,la,lo,tz,tr,int,sk,hrs,pj],id)=>({id,n,c,co,la,lo,tz,tr,int,sk,hrs,pj}));
const PAIRS=[[0,14],[2,11],[7,13],[9,18],[4,17],[1,19],[5,10],[6,16],[8,15],[3,12]];
const ROOMS=[
 {id:'solar',t:'Solar boat race',sub:'4 schools',kind:'middle',wd:3,h:8,who:['Putri','Wanjiru','Aisyah','Tama'],more:11,ck:[['Test two hull shapes in a water tray',1],['Measure the solar panel voltage in sun and shade',1],['Choose a motor and propeller',1],['Waterproof the wiring',0],['Race day: film a 5 m run',0]],
  chat:[['Putri','Our panel gave 5.2 V in full sun and 3.1 V under cloud.'],['Wanjiru','We tried a catamaran hull. It is much steadier!'],['Ms Rahman (teacher, moderator)','Great testing, everyone. Keep results here so all four schools can see them.',1]]},
 {id:'drone',t:'Drone build club',sub:'Open room, 9 countries',kind:'university',wd:6,h:14,who:['Wei Jie','Sam','Lucas'],more:23,ck:[['Pick a frame size and motor kV',1],['Print and test-fit the frame',1],['Tune the PID loop in the simulator',0],['First hover test outdoors, with a spotter',0]],
  chat:[['Sam','Our 5 inch frame cracked at the arm root. Adding a fillet in CAD.'],['Wei Jie','Same here. A 3 mm fillet fixed ours. Sharing the file in the room.'],['Room moderator','Reminder: test flights outdoors, away from people, with a spotter.',1]]},
 {id:'bridge',t:'Paper bridge world cup',sub:'6 schools',kind:'middle',wd:4,h:9,who:['Jiwoo','Nour','Ellie'],more:28,ck:[['Agree on the rules: one A4 sheet, 20 cm gap',1],['Each school tests three designs',1],['Share the best result with a photo of the bridge only',0],['Vote on the most clever design',0]],
  chat:[['Jiwoo','Folding the sheet into a W shape held 410 g!'],['Nour','Our tube design held 380 g. Trying triangles next.'],['Mr Okafor (teacher, moderator)','Lovely work. Photos of bridges only, please, no faces.',1]]},
 {id:'wind',t:'Wind turbine challenge',sub:'Open room, 5 countries',kind:'university',wd:2,h:19,who:['Ruby','Jonas','Miguel'],more:14,ck:[['Model blade angle against power output',1],['Print three blade sets',0],['Test with a fan at three distances',0],['Write up the best tip speed ratio',0]],
  chat:[['Ruby','A 12 degree pitch gave the most power at fan speed 2.'],['Jonas','Can someone check my torque maths before I print?'],['Room moderator','Keep files and feedback in the room so everyone can learn from them.',1]]},
 {id:'garden',t:'School garden sensors',sub:'3 schools',kind:'middle',wd:5,h:1,who:['Tama','Maya','Ploy'],more:7,ck:[['Wire the soil sensor',1],['Log readings for one week',0],['Make a graph and spot the pattern',0]],
  chat:[['Tama','Our soil reads 41% after rain and 18% after three dry days.'],['Maya','Cool! Ours dries faster in the sun. Graph coming soon.'],['Ms Chen (teacher, moderator)','Nice comparing. Next meetup we share graphs.',1]]}];
const CH=[['Marble run marathon','Make a marble take as long as possible to roll down one metre.'],['Egg drop rescue','Protect an egg dropped from 3 m using paper and tape only.'],['Balloon car sprint','Fastest balloon-powered car over 2 m.'],['Paper plane distance','Furthest flight from one sheet of paper.'],['Solar oven bake-off','Highest temperature from a cardboard solar oven in 30 minutes.'],['Water rocket height','Highest launch with a bottle rocket and a safe launcher.'],['Wind turbine power-up','Most power from a desk fan at 1 m.'],['Spaghetti tower','Tallest tower from 20 sticks of spaghetti that holds a marshmallow.'],['Rubber band boat','Furthest run across a water tray.'],['Catapult accuracy','Land a ping-pong ball closest to the target at 3 m.'],['Mini wind car','Furthest distance in front of a fan.'],['Paper bridge world cup','One sheet of A4 across a 20 cm gap. How much can it hold?']];
let AB=Object.assign({req:{},rooms:{},ch:false},LS.get(SK,{}));
const saveAB=()=>LS.set(SK,AB);
const tzOff=tz=>{try{const d=new Date();d.setSeconds(0,0);const f=z=>Date.parse(d.toLocaleString('en-US',{timeZone:z}));return(f(tz)-f('UTC'))/36e5}catch(e){return 0}};
const MYOFF=-new Date().getTimezoneOffset()/60;
const timeThere=tz=>{try{return new Date().toLocaleTimeString([],{timeZone:tz,hour:'numeric',minute:'2-digit'})}catch(e){return''}};

/* ---------- globe ---------- */
const LAND=[[[-165,68],[-157,71],[-140,70],[-110,73],[-95,72],[-82,70],[-80,63],[-65,60],[-56,52],[-66,45],[-70,42],[-76,38],[-81,31],[-80,26],[-84,30],[-90,29],[-97,27],[-97,22],[-94,18],[-88,21],[-87,15],[-83,9],[-78,8],[-80,7],[-86,12],[-92,14],[-105,20],[-112,29],[-117,32],[-122,37],[-124,42],[-124,48],[-130,54],[-137,58],[-150,60],[-160,58],[-165,62]],
 [[-55,60],[-44,60],[-22,70],[-18,77],[-30,83],[-60,82],[-72,78],[-58,70]],[[-24,64],[-13,64],[-15,66],[-22,66.5]],
 [[-77,8],[-72,12],[-62,11],[-52,5],[-35,-5],[-35,-9],[-39,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-41],[-68,-50],[-72,-54],[-75,-50],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,0]],
 [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[8,57],[5,62],[14,68],[25,71],[40,68],[60,70],[70,73],[80,73],[100,78],[115,74],[140,72],[160,70],[180,68],[180,64],[170,60],[160,58],[156,51],[142,47],[135,43],[130,42],[129,35],[126,35],[125,40],[122,40],[121,31],[117,24],[110,21],[106,20],[109,12],[105,9],[100,13],[101,6],[104,1.3],[100,4],[98,9],[98,16],[94,18],[91,22],[87,21],[80,15],[77,8],[73,17],[70,21],[67,25],[57,25],[56,27],[50,30],[48,29],[52,24],[56,24],[59,22],[52,16],[43,12],[39,22],[35,28],[33,31],[35,36],[28,37],[26,40],[23,36],[21,38],[19,41],[16,38],[12,44],[8,44],[3,43],[-1,37],[-6,36]],
 [[-5,50],[1,51],[2,53],[-2,56],[-2,58],[-6,58],[-5,54],[-3,52]],
 [[-17,21],[-10,30],[-6,36],[10,37],[11,33],[20,31],[25,32],[32,31],[34,27],[38,18],[43,12],[51,12],[48,5],[40,-3],[40,-10],[35,-20],[33,-26],[27,-34],[20,-35],[18,-30],[12,-18],[13,-8],[9,-1],[9,4],[4,6],[-8,4],[-13,8],[-17,14]],
 [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
 [[114,-22],[114,-34],[118,-35],[124,-33],[131,-31],[138,-35],[140,-38],[146,-39],[150,-37],[153,-30],[153,-25],[146,-19],[142,-11],[141,-17],[136,-12],[130,-12],[126,-14],[122,-17]],
 [[173,-35],[178,-38],[175,-41.5],[172,-40]],[[172,-41],[174,-41.5],[171,-44],[167,-46.5],[166,-45]],
 [[130,31],[132,34],[136,34],[140,35],[141,38],[142,42],[145,44],[141,45],[140,41],[139,38],[136,36.5],[131,34.5]],
 [[95,5.5],[98,4],[104,-2],[106,-6],[102,-4],[97,1]],[[106,-6],[114,-7],[115,-8.5],[106,-7.5]],[[109,1.5],[111,-3],[116,-4],[119,1],[117,7],[113,3]],
 [[131,-1],[138,-2],[147,-6],[150,-10],[142,-9],[138,-8],[132,-4]],[[120,18],[122,18.5],[124,13],[126,7],[125,6],[122,7],[120,10],[120,14]],[[119,-1],[121,1],[125,1.5],[121,-5],[120,-5]]];
const inPoly=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[e,f]=p[j];if((b>y)!==(f>y)&&x<(e-a)*(y-b)/(f-b)+a)c=!c}return c};
const RAD=Math.PI/180,vec=(la,lo)=>[Math.cos(la*RAD)*Math.sin(lo*RAD),Math.sin(la*RAD),Math.cos(la*RAD)*Math.cos(lo*RAD)];
const DOTS=[];{const N=5200,ga=Math.PI*(3-Math.sqrt(5));for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,la=Math.asin(y)/RAD,lo=((i*ga/RAD)%360+540)%360-180;if(la<-66||LAND.some(p=>inPoly(lo,la,p)))DOTS.push(vec(la,lo))}}
const GRAT=[];for(let la=-60;la<=60;la+=30){const l=[];for(let lo=-180;lo<=180;lo+=6)l.push(vec(la,lo));GRAT.push(l)}for(let lo=-180;lo<180;lo+=30){const l=[];for(let la=-84;la<=84;la+=6)l.push(vec(la,lo));GRAT.push(l)}
B.forEach(b=>b.v=vec(b.la,b.lo));
const ARCS=PAIRS.map(([a,b],k)=>{const A=B[a].v,C=B[b].v,om=Math.acos(Math.max(-1,Math.min(1,A[0]*C[0]+A[1]*C[1]+A[2]*C[2]))),pts=[];
  for(let i=0;i<=48;i++){const t=i/48,s1=Math.sin((1-t)*om)/Math.sin(om),s2=Math.sin(t*om)/Math.sin(om),h=1+Math.sin(Math.PI*t)*Math.min(.22,om*.1);pts.push([(A[0]*s1+C[0]*s2)*h,(A[1]*s1+C[1]*s2)*h,(A[2]*s1+C[2]*s2)*h])}return{pts,ph:k*.37,a,b}});
const V={lon:104,lat:12,tw:null,sel:null,hov:null,drag:null,last:0};
let cv,cx,W=0,DPR=1,gRaf=0,gT=0;
function rot([x,y,z]){const L=V.lon*RAD,P=V.lat*RAD,x1=x*Math.cos(L)-z*Math.sin(L),z1=x*Math.sin(L)+z*Math.cos(L);return[x1,y*Math.cos(P)-z1*Math.sin(P),y*Math.sin(P)+z1*Math.cos(P)]}
function sizeCv(){const r=cv.getBoundingClientRect();DPR=Math.min(2,devicePixelRatio||1);W=r.width;cv.width=Math.round(r.width*DPR);cv.height=Math.round(r.width*DPR);drawGlobe()}
function drawGlobe(){if(!W)return;const c=cx,s=DPR,R=W*.42,O=W/2,T=gT/1000;c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,W,W);
  const P=p=>[O+R*p[0],O-R*p[1]];
  let g=c.createRadialGradient(O,O,R*.9,O,O,R*1.18);g.addColorStop(0,'rgba(228,238,178,.22)');g.addColorStop(1,'rgba(228,238,178,0)');c.fillStyle=g;c.beginPath();c.arc(O,O,R*1.18,0,7);c.fill();
  g=c.createRadialGradient(O-R*.35,O-R*.4,R*.1,O,O,R);g.addColorStop(0,'#2c5c47');g.addColorStop(1,'#0f2219');c.fillStyle=g;c.beginPath();c.arc(O,O,R,0,7);c.fill();
  c.strokeStyle='rgba(228,238,178,.09)';c.lineWidth=1;GRAT.forEach(l=>{c.beginPath();let on=false;l.forEach(v=>{const r=rot(v);if(r[2]>0){const[a,b]=P(r);on?c.lineTo(a,b):c.moveTo(a,b);on=true}else on=false});c.stroke()});
  const dr=Math.max(1,R/190);DOTS.forEach(v=>{const r=rot(v);if(r[2]<=0)return;const[a,b]=P(r);c.globalAlpha=.25+.7*r[2];c.fillStyle=v[1]<-.91?'#b9cdbf':'#d5e6b0';c.fillRect(a-dr,b-dr,dr*2,dr*2)});c.globalAlpha=1;
  const vis=r=>r[2]>0||r[0]*r[0]+r[1]*r[1]>1.0;
  ARCS.forEach(A=>{const pr=A.pts.map(rot),col=B[A.a].tr==='middle'?'240,161,115':'228,238,178';c.lineWidth=1.6;c.strokeStyle=`rgba(${col},.4)`;c.beginPath();let on=false;
    pr.forEach(r=>{if(vis(r)){const[a,b]=P(r);on?c.lineTo(a,b):c.moveTo(a,b);on=true}else on=false});c.stroke();
    if(!RM){const k=((T*.35+A.ph)%1.4)/1.4*48|0;for(let j=0;j<8;j++){const r=pr[k-j];if(!r||!vis(r))continue;const[a,b]=P(r);c.fillStyle=`rgba(${col},${(1-j/8)*.95})`;c.beginPath();c.arc(a,b,2.6-j*.22,0,7);c.fill()}}});
  B.forEach(b=>{const r=rot(b.v);b.sx=null;if(r[2]<=.02)return;const[a,y]=P(r);b.sx=a;b.sy=y;const col=b.tr==='middle'?'240,161,115':'228,238,178',on=V.sel===b||V.hov===b;
    const pu=RM?0:(T*.6+b.id*.13)%1;g=c.createRadialGradient(a,y,0,a,y,on?18:12);g.addColorStop(0,`rgba(${col},.7)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.arc(a,y,on?18:12,0,7);c.fill();
    if(!RM){c.strokeStyle=`rgba(${col},${.6*(1-pu)})`;c.lineWidth=1.2;c.beginPath();c.arc(a,y,4+pu*12,0,7);c.stroke()}
    c.fillStyle=`rgb(${col})`;c.beginPath();c.arc(a,y,on?5:3.4,0,7);c.fill();if(on){c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke()}});
  const sh=V.sel||V.hov,tip=$('#abTip');if(sh&&sh.sx!=null){tip.hidden=false;tip.style.left=Math.max(112,Math.min(W-112,sh.sx))+'px';tip.style.top=Math.max(96,sh.sy)+'px'}else if(tip)tip.hidden=true}
function tipFor(b){$('#abTip').innerHTML=`<b>${esc(b.n)}</b> <span class="tag" style="margin-left:4px">${b.tr==='middle'?'School group':'University'}</span><br>${esc(b.c===b.co?b.c:b.c+', '+b.co)} · ${esc(timeThere(b.tz))} there<br><span class="muted">Building: ${esc(b.pj)}</span>`}
function frame(t){gRaf=0;if($('#v-afterbell').hidden)return;const dt=Math.min(50,t-(V.last||t));V.last=t;gT=t;
  if(V.tw){const k=Math.min(1,(t-V.tw.t0)/900),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;V.lon=V.tw.l0+V.tw.dl*e;V.lat=V.tw.a0+(V.tw.a1-V.tw.a0)*e;if(k>=1)V.tw=null}
  else if(!V.drag&&!V.sel&&!V.hov)V.lon-=dt*.0045;
  drawGlobe();if(!RM)gRaf=requestAnimationFrame(frame)}
const kick=()=>{if(RM){drawGlobe()}else if(!gRaf){V.last=0;gRaf=requestAnimationFrame(frame)}};
function pick(e){const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=18*18;B.forEach(b=>{if(b.sx==null)return;const d=(b.sx-x)**2+(b.sy-y)**2;if(d<bd){bd=d;best=b}});return best}
function initGlobe(){cv=$('#abCv');cx=cv.getContext('2d');new ResizeObserver(sizeCv).observe(cv);
  cv.addEventListener('pointerdown',e=>{V.drag={x:e.clientX,y:e.clientY,l:V.lon,a:V.lat,m:false};V.tw=null});
  addEventListener('pointermove',e=>{if(V.drag){const dx=e.clientX-V.drag.x,dy=e.clientY-V.drag.y;if(Math.abs(dx)+Math.abs(dy)>5)V.drag.m=true;
      if(V.drag.m){V.lon=V.drag.l-dx*180/(W*.42*Math.PI);if(e.pointerType==='mouse')V.lat=Math.max(-50,Math.min(60,V.drag.a+dy*.25));if(RM)drawGlobe()}}});
  cv.addEventListener('pointermove',e=>{if(V.drag&&V.drag.m)return;const b=pick(e);cv.style.cursor=b?'pointer':'';if(b!==V.hov){V.hov=b;if(b&&!V.sel)tipFor(b);if(!b&&V.sel)tipFor(V.sel);if(RM)drawGlobe()}});
  cv.addEventListener('pointerleave',()=>{V.hov=null;if(V.sel)tipFor(V.sel);if(RM)drawGlobe()});
  addEventListener('pointerup',e=>{if(!V.drag)return;const m=V.drag.m;V.drag=null;if(m||e.target!==cv)return;const b=pick(e);V.sel=b===V.sel?null:b;
    if(V.sel){tipFor(V.sel);$('#abLive').textContent=`${V.sel.n} in ${V.sel.c} is building: ${V.sel.pj}`}if(RM)drawGlobe()});
  addEventListener('pointercancel',()=>{V.drag=null});
  $('#v-afterbell').addEventListener('click',e=>{const s=e.target.closest('[data-spin]');if(!s)return;const[lo,la]=s.dataset.spin.split(',').map(Number);V.sel=null;
    const dl=((lo-V.lon)%360+540)%360-180;if(RM){V.lon=lo;V.lat=la;drawGlobe()}else V.tw={t0:performance.now(),l0:V.lon,dl,a0:V.lat,a1:la};$('#abLive').textContent='Globe turned to '+s.textContent;kick()})}

/* ---------- AfterBell: matching, rooms, challenge ---------- */
const F={int:null,sk:null,tr:'all',n:6};
const hIdx=h=>HOURS.findIndex(x=>x[0]===h);
function score(b,v){const why=[];let s=0;
  const sh=b.int.filter(i=>v.interests.includes(i));if(sh.length){const p=Math.min(40,sh.length*20);s+=p;why.push([`You both like ${list(sh)}`,p])}
  const they=b.sk.filter(k=>!v.knows.includes(k)),you=v.knows.filter(k=>!b.sk.includes(k));
  if(they.length&&you.length){s+=25;why.push([`They know ${list(they.slice(0,2).map(low))}, you know ${list(you.slice(0,2).map(low))}`,25])}else if(they.length&&!v.guest){s+=10;why.push([`They can show you ${list(they.slice(0,2).map(low))}`,10])}
  let d=Math.abs(tzOff(b.tz)-MYOFF);d=Math.round(Math.min(d,24-d));const tp=d<=2?25:d<=5?15:5;s+=tp;
  why.push([d===0?'Same time zone: easy to meet live':d<=2?`Only ${d} hour${d>1?'s':''} apart: easy to meet live`:d<=5?`${d} hours apart: some shared hours each day`:`${d} hours apart: best for sharing updates, not live calls`,tp]);
  if(v.hours){const k=Math.abs(hIdx(v.hours)-hIdx(b.hrs));if(k<2){const p=k?5:10;s+=p;why.push([k?'Similar time each week':'Same time each week as you',p])}}
  return{s:Math.min(100,s),why}}
function viewer(){return prof?{...prof,guest:false}:{guest:true,interests:F.int?[F.int]:[],knows:[],hours:null,track:null}}
function drawFor(){const p=prof;$('#abFor').innerHTML=p?`<div class="cm-for">${av(p.name)}<span><b>Matching for ${esc(p.name)}.</b> ${p.track==='middle'?'You only see builders from school-approved partner groups. Your teacher approves every team-up.':'You see university builders in open rooms. Middle school students are only in their school groups.'}</span><button class="btn ghost small" data-act="edit" style="margin-left:auto">Edit interests</button></div>`
  :`<div class="cm-for"><span><b>Create a profile to see who suits you best.</b> Without one, matches only use the filters below.</span><a class="btn small" href="#join" style="margin-left:auto">Create a profile</a></div>`}
function drawFilt(){const row=(k,lab,opts)=>`<div><span id="abL${k}">${lab}</span><div class="cm-chips" role="group" aria-labelledby="abL${k}">${opts.map(([v,l])=>`<button class="chip ${F[k]===v?'on':''}" aria-pressed="${F[k]===v}" data-f="${k}" data-v="${esc(v==null?'':v)}">${esc(l)}</button>`).join('')}</div></div>`;
  $('#abFilt').innerHTML=row('int','Interest',[[null,'All'],...INTERESTS.map(i=>[i,i])])+row('sk','Skill',[[null,'All'],...KNOWS.map(i=>[i,i])])+(prof?'':row('tr','Track',[['all','All'],['middle','Middle school groups'],['university','University']]))}
function drawRes(){const v=viewer(),tr=prof?prof.track:F.tr;
  let r=B.filter(b=>(tr==='all'||b.tr===tr)&&(!F.int||b.int.includes(F.int))&&(!F.sk||b.sk.includes(F.sk))).map(b=>({b,...score(b,v)})).sort((x,y)=>y.s-x.s);
  const total=r.length;r=r.slice(0,F.n);$('#abMore').hidden=total<=F.n;
  $('#abMsg').textContent=`${total} sample builder${total===1?'':'s'} match these filters.`;
  $('#abRes').innerHTML=total?r.map(({b,s,why})=>{const q=AB.req[b.id];
    return`<article class="cm-b"><header>${av(b.n)}<div><h3>${esc(b.n)}</h3><p class="where">${esc(b.c===b.co?b.c:b.c+', '+b.co)} · ${esc(timeThere(b.tz))} there</p></div><div class="cm-score" style="--p:${s}" title="Match score"><b>${s}</b></div></header>
     <div class="row" style="gap:6px"><span class="tag ${b.tr==='middle'?'coral':''}">${b.tr==='middle'?'School group':'University'}</span>${b.int.map(i=>`<span class="tag">${esc(i)}</span>`).join('')}</div>
     <p class="cm-proj"><b>Building:</b> ${esc(b.pj)}</p><ul class="cm-why" aria-label="Why this match">${why.map(([t,p])=>`<li>${esc(t)}<em>+${p}</em></li>`).join('')}</ul>
     <div class="cm-acts">${!prof?`<a class="btn small ghost" href="#join">Create a profile to team up</a>`:q?`<button class="btn small" disabled>${q==='teacher'?'Waiting for teacher approval':'Request sent'}</button>`:`<button class="btn small" data-team="${b.id}">Ask to team up</button>`}<button class="cm-link" data-report="${b.id}">Report</button></div></article>`}).join('')
    :`<div class="card pad"><p>No sample builders match those filters. Try fewer filters.</p></div>`}
const nextMeet=(wd,h)=>{const n=new Date(),d=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate(),h));let a=(wd-d.getUTCDay()+7)%7;if(!a&&d<=n)a=7;d.setUTCDate(d.getUTCDate()+a);return d};
const rs=id=>AB.rooms[id]||(AB.rooms[id]={joined:false,ck:{},msgs:[]});
const ckDone=(R,i)=>{const v=rs(R.id).ck[i];return v==null?!!R.ck[i][1]:v};
const pct=R=>Math.round(R.ck.filter((c,i)=>ckDone(R,i)).length/R.ck.length*100);
let openRoom=null;
function roomBtn(R){const s=rs(R.id);if(!prof)return`<button class="btn small ghost" data-room="${R.id}">Preview room</button>`;
  if(R.kind!==prof.track)return`<button class="btn small ghost" disabled>${R.kind==='middle'?'School groups only':'University room'}</button>`;
  return s.joined?`<button class="btn small" data-room="${R.id}">Open room</button>`:`<button class="btn small" data-join="${R.id}">Join room</button>`}
function drawRooms(){$('#abRm').innerHTML=ROOMS.map(R=>{const m=nextMeet(R.wd,R.h),p=pct(R);
  return`<article class="cm-rm ${openRoom===R.id?'open':''}"><div class="row" style="justify-content:space-between;gap:8px"><span class="tag ${R.kind==='middle'?'coral':''}">${R.kind==='middle'?'School-verified group':'Open room: university'}</span><span class="note">${esc(R.sub)}</span></div>
   <h3>${esc(R.t)}</h3><div class="cm-faces">${R.who.map(n=>av(n,'sm')).join('')}<em>${esc(list(R.who))} + ${R.more} more</em></div>
   <div><div class="row" style="justify-content:space-between;font-size:14px"><span>Progress</span><b class="num">${p}%</b></div><div class="cm-pb" role="progressbar" aria-label="${esc(R.t)} progress" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div></div>
   <p class="small"><b>Next meetup:</b> ${esc(m.toLocaleString([],{weekday:'long',hour:'numeric',minute:'2-digit'}))} your time<br><span class="note">${esc(m.toLocaleDateString([],{day:'numeric',month:'short'}))}, shown in your time zone</span></p><div>${roomBtn(R)}</div></article>`}).join('')}
function drawPanel(){const R=ROOMS.find(r=>r.id===openRoom),el=$('#abPanel');if(!R){el.innerHTML='';return}const s=rs(R.id),can=prof&&s.joined;
  el.innerHTML=`<div class="card pad" style="margin-top:18px" role="region" aria-label="${esc(R.t)} room"><div class="row" style="justify-content:space-between"><div><span class="tag">${can?'You are in this room':'Preview'}</span><h3 style="font-size:26px;margin-top:8px">${esc(R.t)}</h3></div>
   <div class="row" style="gap:8px">${can?`<button class="btn ghost small" data-leave="${R.id}">Leave room</button>`:''}<button class="btn ghost small" data-close="1">Close</button></div></div>
   <div class="cm-panel"><div class="stack"><h4 style="margin:0">Shared checklist</h4><ul class="cm-ck">${R.ck.map((c,i)=>`<li><label><input type="checkbox" data-ck="${i}" ${ckDone(R,i)?'checked':''} ${can?'':'disabled'}><span>${esc(c[0])}</span></label></li>`).join('')}</ul>
    <p class="note">${can?'Ticks are saved on this device.':'Join the room to tick things off.'}</p><div class="box"><h4>Moderation</h4><p class="small">${R.kind==='middle'?'Teachers from every school in this group can read the room. ':'A trained moderator checks this room. '}Messages with phone numbers, emails or social media names are blocked. Anyone can press Report.</p></div></div>
   <div class="stack"><div class="row" style="justify-content:space-between"><h4 style="margin:0">Room chat</h4><span class="tag sun">Sample messages</span></div>
    <div class="cm-thread" id="abThread" aria-live="polite">${R.chat.map(([w,t,mod])=>`<div class="msg ai ${mod?'mod':''}"><span class="who">${esc(w)}</span>${esc(t)}</div>`).join('')}${s.msgs.map(t=>`<div class="msg me"><span class="who">${esc(prof?prof.name:'You')} (only on this device)</span>${esc(t)}</div>`).join('')}</div>
    ${can?`<form class="cm-send" id="abSend"><label class="sr" for="abTxt">Message the room</label><input type="text" id="abTxt" maxlength="280" placeholder="Share a result or ask a question" autocomplete="off"><button class="btn small">Send</button></form><p class="note" id="abSendMsg" aria-live="polite">Be kind. Never share contact details.</p>`
      :`<p class="note">${prof?'Join the room to post.':'<a href="#join">Create a profile</a> to join rooms and post.'}</p>`}</div></div></div>`;
  const th=$('#abThread');th.scrollTop=th.scrollHeight}
const CONTACT=/[\w.+-]+@[\w-]+\.\w|\+?\d[\d\s().-]{6,}\d|(^|\s)@\w{2,}|instagram|snapchat|whatsapp|tiktok|discord|telegram|wechat|facebook|my number|address is/i;
function drawCh(){const n=new Date(),c=CH[n.getMonth()],end=new Date(n.getFullYear(),n.getMonth()+1,1),ms=Math.max(0,end-n),u=[[864e5,'days'],[36e5,'hours'],[6e4,'min'],[1e3,'sec']];let r=ms;
  const parts=u.map(([d,l])=>{const v=Math.floor(r/d);r-=v*d;return[String(v).padStart(2,'0'),l]});
  const mon=n.toLocaleDateString([],{month:'long'});
  if(!$('#abCh').firstChild)$('#abCh').innerHTML=`<div><span class="note" style="color:#3d5148;font-weight:600">${esc(mon)} global challenge · 312 schools taking part (sample)</span><h3 style="margin-top:4px">${esc(c[0])}</h3><p>${esc(c[1])}</p></div>
   <div class="cm-cd" role="timer" aria-label="Time left in the challenge">${parts.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div><button class="btn" id="abChBtn" aria-live="polite"></button>`;
  else $$('#abCh .cm-cd b').forEach((b,i)=>b.textContent=parts[i][0]);
  $('#abChBtn').textContent=AB.ch?(prof&&prof.track==='middle'?'Entered: teacher will confirm':'You are in'):(prof&&prof.track==='middle'?'Enter with my class':'Count me in')}
const SAFE=[['Private school groups first','Students start in groups their school has checked. No public matching between children and strangers.','<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'],
 ['Teacher approval under 18','Under-18s only connect through school-approved groups, and a teacher approves every team-up.','<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
 ['Minimal profiles','A nickname and a city. No photos, no surnames, no exact age or school address on show.','<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'],
 ['No contact details','Phone numbers, emails and social media names are blocked in every message.','<path d="M4 5h16v11H8l-4 4z"/><path d="M9 9l6 4M15 9l-6 4"/>'],
 ['Moderated rooms','Teachers or trained moderators read rooms. University rooms are open, but still moderated.','<circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/>'],
 ['Report button everywhere','Anything that feels wrong can be reported in one tap. A real person looks at every report.','<path d="M5 21V4h11l-2 4 2 4H5"/>']];
$('#abSafe').innerHTML=SAFE.map(([h,p,i])=>`<div><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><div><h3>${h}</h3><p>${p}</p></div></div>`).join('');
const ab=$('#v-afterbell');
ab.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
  if(d.f){F[d.f]=d.v===''?null:d.v;if(d.f==='tr'&&!d.v)F.tr='all';F.n=6;drawFilt();drawRes();const nb=$(`[data-f="${d.f}"][data-v="${d.v}"]`);nb&&nb.focus()}
  else if(d.team){const b=B[+d.team],tch=prof.track==='middle';AB.req[b.id]=tch?'teacher':'sent';saveAB();drawRes();
    const m=tch?`Request sent to your teacher for approval. Once they say yes, you and ${b.n} can share a room.`:`Request sent to ${b.n}.`;$('#abMsg').textContent=m;toast(tch?'Sent to your teacher for approval':'Request sent')}
  else if(d.report){$('#abMsg').textContent='Thanks for reporting. A moderator will look at this profile. (Prototype: nothing is sent.)';toast('Thanks. A moderator will take a look.')}
  else if(d.act==='edit')openJoin('edit');
  else if(t.id==='abMore'){F.n+=6;drawRes()}
  else if(t.id==='abChBtn'){AB.ch=!AB.ch;saveAB();drawCh();toast(AB.ch?'You are in. Good luck!':'Entry withdrawn')}
  else if(d.join){rs(d.join).joined=true;saveAB();openRoom=d.join;drawRooms();drawPanel();toast('You joined the room');$('#abPanel').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
  else if(d.room){openRoom=d.room;drawRooms();drawPanel();$('#abPanel').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
  else if(d.leave){rs(d.leave).joined=false;saveAB();openRoom=null;drawRooms();drawPanel();toast('You left the room')}
  else if(d.close){const id=openRoom;openRoom=null;drawRooms();drawPanel();const b=$(`[data-room="${id}"],[data-join="${id}"]`);b&&b.focus()}});
ab.addEventListener('change',e=>{const i=e.target.dataset.ck;if(i==null||!openRoom)return;rs(openRoom).ck[i]=e.target.checked;saveAB();drawRooms()});
ab.addEventListener('submit',e=>{if(e.target.id!=='abSend')return;e.preventDefault();const inp=$('#abTxt'),t=inp.value.trim(),m=$('#abSendMsg');if(!t)return;
  if(CONTACT.test(t)){m.textContent='Blocked: that looks like contact details. Keep chats inside UNLOCK so everyone stays safe.';m.style.color='var(--coral)';return}
  rs(openRoom).msgs.push(t.slice(0,280));saveAB();drawPanel();$('#abTxt').focus()});
let counted=false,live=[1284,37,214],chTimer=0;
function counters(){const els=['#abN1','#abN2','#abN3'].map(s=>$(s));if(counted||RM){counted=true;els.forEach((e,i)=>e.textContent=live[i].toLocaleString());return}
  counted=true;const t0=performance.now(),go=t=>{const k=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-k,3);els.forEach((el,i)=>el.textContent=Math.round(live[i]*e).toLocaleString());if(k<1)requestAnimationFrame(go)};requestAnimationFrame(go)}
setInterval(()=>{if(ab.hidden||!counted)return;live[0]+=Math.round(Math.random()*8-4);if(Math.random()<.2)live[2]+=1;$('#abN1').textContent=live[0].toLocaleString();$('#abN3').textContent=live[2].toLocaleString()},4000);
let globeReady=false;
function drawAB(){drawFor();drawFilt();drawRes();drawRooms();drawPanel();drawCh()}
U.inits.afterbell=()=>{if(!globeReady){globeReady=true;initGlobe()}drawAB();counters();clearInterval(chTimer);chTimer=setInterval(()=>{if(ab.hidden)clearInterval(chTimer);else drawCh()},1000);kick()};

/* ---------- react to profile changes anywhere ---------- */
document.addEventListener('unlock:profile',()=>{drawPf();if(!ab.hidden)drawAB()});
addEventListener('hashchange',()=>{if(menuOpen)setMenu(false)});
drawPf();
})();
