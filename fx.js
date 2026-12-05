/* UNLOCK motion layer: nav indicator and menu, pointer spotlight, card tilt, button ripple.
   Everything here is decoration: the site works the same if this file fails to load. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const links=document.querySelector('.links'),menu=document.getElementById('navMenu');

/* the pill that slides under the current nav link */
const ind=document.createElement('i');ind.className='navind';ind.setAttribute('aria-hidden','true');links.prepend(ind);links.classList.add('fx');
function moveInd(){const a=links.querySelector('a.on');if(!a||!a.offsetWidth){ind.style.opacity=0;return}
  ind.style.opacity=1;ind.style.width=a.offsetWidth+'px';ind.style.height=a.offsetHeight+'px';ind.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`}
new MutationObserver(moveInd).observe(links,{subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',moveInd);document.fonts&&document.fonts.ready.then(moveInd);moveInd();

/* small-screen menu */
const setMenu=open=>{links.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)};
menu.onclick=e=>{e.stopPropagation();setMenu(!links.classList.contains('open'))};
document.addEventListener('click',e=>{if(!e.target.closest('#navMenu'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

addEventListener('scroll',()=>document.body.classList.toggle('scrolled',scrollY>24),{passive:true});

/* ripple: shows where a press landed */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.btn,.chip');if(!b||RM||b.disabled)return;
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('span');s.className='rip';
  s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);s.onanimationend=()=>s.remove()});

if(FINE){
  /* a soft light follows the pointer across cards */
  const SPOT='.proj,.tcard,.tp,.simtab,.stat,.dstat,.design,.choice,.dnode,.pnode,.part,.trust>div,.rung';
  const TILT='.tcard,.tp';let tilted=null;
  document.addEventListener('pointermove',e=>{const t=e.target;if(!t.closest)return;
    const el=t.closest(SPOT);if(el){const r=el.getBoundingClientRect();el.style.setProperty('--px',(e.clientX-r.left)+'px');el.style.setProperty('--py',(e.clientY-r.top)+'px')}
    if(RM)return;
    const c=t.closest(TILT);if(tilted&&tilted!==c){tilted.style.transform='';tilted=null}
    if(c){const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`perspective(1000px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg) translateY(-6px)`;tilted=c}
  },{passive:true});
  document.addEventListener('pointerleave',()=>{if(tilted){tilted.style.transform='';tilted=null}});
}
})();
