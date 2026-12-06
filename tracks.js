/* UNLOCK tracks: start chooser, middle school projects, university drone track, hero drone mode, video reel, scroll motion */
{
const U=window.U;
const {$,$$,esc,toast,RM,sleep}=U;
const DKEY='unlock-tracks-v1';
const DBLANK={track:null,setup:null,done:{},known:{},open:null,seen:{},chat:[],calc:{w:900,n:4,t:1100,mah:1500,amp:28},pid:{kp:8,ki:0,kd:1}};
let D;
try{D=Object.assign(JSON.parse(JSON.stringify(DBLANK)),JSON.parse(localStorage.getItem(DKEY)||'{}'))}catch(e){D=JSON.parse(JSON.stringify(DBLANK))}
const dsave=()=>{try{localStorage.setItem(DKEY,JSON.stringify(D))}catch(e){}};
const fmt=(n,d=1)=>Number(n).toFixed(d);

/* ======================= HERO: bridge or drone ======================= */
const hero=$('#heroSvg');
const dg=document.createElementNS('http://www.w3.org/2000/svg','g');dg.id='droneG';dg.style.display='none';
const prop=x=>`<g transform="translate(${x} -40)"><ellipse rx="78" ry="6" fill="#e4eeb2" opacity=".12"/><ellipse class="blade" rx="72" ry="3.2" fill="#e4eeb2" opacity=".85"/></g>`;
dg.innerHTML=`<ellipse id="dPad" cx="600" cy="420" rx="120" ry="12" fill="#e4eeb2" opacity=".08"/><ellipse cx="600" cy="420" rx="70" ry="7" fill="none" stroke="#e4eeb2" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 6"/>
<ellipse id="dShadow" cx="600" cy="421" rx="150" ry="9" fill="#000" opacity=".25"/>
<g id="dBody"><path d="M-190 -14 H190" stroke="#3d5f4f" stroke-width="12" stroke-linecap="round"/>
<rect x="-212" y="-34" width="44" height="22" rx="5" fill="#2f6b54" stroke="#e4eeb2" stroke-opacity=".5" stroke-width="1.5"/><rect x="168" y="-34" width="44" height="22" rx="5" fill="#2f6b54" stroke="#e4eeb2" stroke-opacity=".5" stroke-width="1.5"/>
<rect x="-196" y="-40" width="12" height="6" rx="2" fill="#d9bf7a"/><rect x="184" y="-40" width="12" height="6" rx="2" fill="#d9bf7a"/>
${prop(-190)}${prop(190)}
<rect x="-80" y="-30" width="160" height="34" rx="12" fill="#1d4a3a" stroke="#e4eeb2" stroke-opacity=".45" stroke-width="1.5"/>
<rect x="-56" y="4" width="112" height="16" rx="5" fill="#d9bf7a"/><text x="0" y="16" text-anchor="middle" font-size="10" font-family="Figtree" font-weight="700" fill="#12291f">4S 1500 mAh</text>
<circle cx="64" cy="-13" r="9" fill="#12291f" stroke="#e4eeb2" stroke-width="2"/><circle cx="64" cy="-13" r="3.5" fill="#e4eeb2"/>
<circle cx="-50" cy="-13" r="3" fill="#f0a173"/>
<path d="M-120 -8 L-140 36 M120 -8 L140 36" stroke="#3d5f4f" stroke-width="5" stroke-linecap="round"/>
<g><line id="dTL" x1="-190" x2="-190" y1="-50" stroke="#e4eeb2" stroke-width="7" marker-end="url(#ag)"/><line id="dTR" x1="190" x2="190" y1="-50" stroke="#e4eeb2" stroke-width="7" marker-end="url(#ag)"/></g>
<text class="lbl" id="dLL" x="-250" y="-90" font-size="22" font-family="Figtree" font-weight="700" fill="#e4eeb2">T₁</text><text class="lbl" id="dLR" x="222" y="-90" font-size="22" font-family="Figtree" font-weight="700" fill="#e4eeb2">T₂</text></g>
<g><line id="dW" stroke="#f0a173" stroke-width="7" marker-end="url(#ah)"/></g>
<text class="lbl" id="dWl" font-size="22" font-family="Figtree" font-weight="700" fill="#f0a173">W</text>`;
hero.appendChild(dg);
U.heroMode='bridge';
const RD={bridge:['Left support pushes up',"Weight of the 200 g load",'Right support pushes up','2.0 N'],drone:['Left motor pair pushes up','The drone\'s weight (1.0 kg)','Right motor pair pushes up','9.8 N']};
function setHero(m,user){U.heroMode=m;$('#bridgeG').style.display=m==='bridge'?'':'none';dg.style.display=m==='drone'?'':'none';
  const r=RD[m];$('#rS1').textContent=r[0];$('#rSW').textContent=r[1];$('#rS2').textContent=r[2];$('#rW').textContent=r[3];
  $$('#heroTrack button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));$('#heroTrack').dataset.mode=m;
  if(user)heroAuto=false;if(RM)U.heroFrame(0)}
let heroAuto=true;
$('#heroTrack').onclick=e=>{const b=e.target.closest('[data-mode]');if(b)setHero(b.dataset.mode,true)};
setInterval(()=>{if(heroAuto&&!$('#v-home').hidden&&!RM)setHero(U.heroMode==='bridge'?'drone':'bridge')},9000);
U.droneFrame=t=>{
  const w=1700,th=RM?4:7*Math.sin(t/w);const cy=RM?270:272+9*Math.sin(t/820);
  const diff=RM?0:-0.7*Math.sin(t/w); // left minus right thrust drives the roll
  const TL=4.9+diff/2,TR=4.9-diff/2;
  $('#dBody').setAttribute('transform',`translate(600 ${cy.toFixed(1)}) rotate(${th.toFixed(2)})`);
  $$('#dBody .blade').forEach((b,i)=>b.setAttribute('transform',`scale(${(Math.abs(Math.sin(t/23+i))*0.9+0.1).toFixed(2)} 1)`));
  $('#dTL').setAttribute('y2',(-50-TL*14).toFixed(1));$('#dTR').setAttribute('y2',(-50-TR*14).toFixed(1));
  const w2=$('#dW');w2.setAttribute('x1',600);w2.setAttribute('x2',600);w2.setAttribute('y1',cy+30);w2.setAttribute('y2',cy+105);
  $('#dWl').setAttribute('x',614);$('#dWl').setAttribute('y',cy+100);
  const sh=$('#dShadow');sh.setAttribute('rx',(150-(cy-262)*1.5).toFixed(1));
  $('#r1').textContent=fmt(TL)+' N';$('#r2').textContent=fmt(TR)+' N';
  const d=Math.abs(TL-TR);
  $('#heq').textContent=d<0.05?'Hovering: 4.9 N + 4.9 N of thrust balances the 9.8 N weight':`The ${TL>TR?'left':'right'} motors push ${fmt(d)} N harder, so the drone rolls ${TL>TR?'right':'left'}. Total thrust still equals the 9.8 N weight, so it holds height.`;
};

/* ======================= START: choose a track ======================= */
U.inits.start=()=>{};
$('#v-start').addEventListener('click',e=>{const a=e.target.closest('[data-track]');if(a){D.track=a.dataset.track;dsave()}});

/* ======================= MIDDLE SCHOOL: projects ======================= */
const PROJ=[
{id:'bridge',name:'Paper bridge',age:'Ages 11 to 14',time:'2 weeks',live:true,blurb:'Make one sheet of paper hold a textbook.',
 path:[['Resultant force','Balanced and unbalanced forces'],['Mass and weight','Why grams become newtons'],['Moments','How loads turn about a support'],['Principle of moments','Balancing a beam'],['Centre of gravity','Why things tip over'],['Stiffness and bending','Why folds make paper strong']]},
{id:'car',sim:'force',name:'Balloon-powered car',age:'Ages 11 to 13',time:'1 week',blurb:'Build a car that races across the room on a balloon.',
 path:[['Forces in pairs','Newton\'s third law: the air pushes back'],['Friction','Wheels, axles and why things slow down'],['Speed','Distance, time and a fair race'],['Energy stores','Elastic energy into kinetic energy'],['Fair tests','Change one thing at a time']]},
{id:'circuit',sim:'circuit',name:'Buzzer alarm circuit',age:'Ages 11 to 14',time:'1 week',blurb:'Wire a door alarm that buzzes when the door opens.',
 path:[['Circuits and symbols','Drawing what you build'],['Current','What flows, and how we measure it'],['Voltage','The push from the battery'],['Series and parallel','Two ways to connect parts'],['Switches and sensors','Making the circuit react']]},
{id:'marble',sim:'energy',name:'Marble run',age:'Ages 11 to 12',time:'1 week',blurb:'Design a run where the marble just makes the final jump.',
 path:[['Gravity','The pull that starts it all'],['Energy transfers','Height into speed'],['Friction and drag','Where the energy goes'],['Slopes and speed','Steeper is faster, but by how much?']]},
{id:'glider',sim:'proj',name:'Paper glider',age:'Ages 12 to 14',time:'1 week',blurb:'Fold a glider that beats your class distance record.',
 path:[['Four forces of flight','Lift, weight, thrust, drag'],['Centre of mass','Why a paperclip on the nose helps'],['Air resistance','Shape matters'],['Measuring and averaging','Three throws, one fair result']]},
{id:'camera',name:'Pinhole camera',age:'Ages 11 to 13',time:'3 days',blurb:'Make a camera from a box and see the world upside down.',
 path:[['Light travels in straight lines','Rays and shadows'],['How images form','Why the picture flips'],['Brightness and size','Bigger hole, brighter but blurrier'],['The eye','Your own pinhole camera']]}];
const PICON={
 bridge:`<path d="M10 52h22v20H10zM88 52h22v20H88z" fill="#2f6b54"/><path class="pk-deck" d="M28 52 Q60 60 92 52" stroke="#12291f" stroke-width="3" fill="none"/><rect class="pk-car" x="50" y="40" width="20" height="10" rx="3" fill="#d9bf7a"/>`,
 car:`<g class="pk-roll"><rect x="20" y="44" width="56" height="14" rx="4" fill="#2f6b54"/><circle cx="32" cy="62" r="7" fill="#12291f"/><circle cx="66" cy="62" r="7" fill="#12291f"/><ellipse class="pk-balloon" cx="40" cy="32" rx="14" ry="12" fill="#f0a173"/><path d="M88 50h6M90 46h8M88 54h7" stroke="#2f6b54" stroke-width="2" stroke-linecap="round" class="pk-air"/></g>`,
 circuit:`<rect x="16" y="22" width="88" height="44" rx="6" fill="none" stroke="#12291f" stroke-width="3"/><rect x="10" y="36" width="12" height="16" fill="#d9bf7a"/><circle cx="92" cy="22" r="9" fill="#2f6b54"/><g class="pk-flow" fill="#f0a173"><circle cx="40" cy="22" r="3"/><circle cx="60" cy="66" r="3"/><circle cx="104" cy="44" r="3"/></g>`,
 marble:`<path d="M10 20 L70 44 L40 60 L104 70" stroke="#12291f" stroke-width="3" fill="none" stroke-linejoin="round"/><circle class="pk-marble" r="6" fill="#f0a173"/>`,
 glider:`<g class="pk-fly"><path d="M30 46 L96 40 L60 50 Z" fill="#2f6b54"/><path d="M60 50 L36 58 L52 48 Z" fill="#d9bf7a"/></g><path d="M10 64 Q60 54 110 62" stroke="#12291f" stroke-dasharray="4 5" stroke-width="2" fill="none"/>`,
 camera:`<rect x="10" y="26" width="46" height="40" rx="4" fill="#2f6b54"/><circle cx="56" cy="46" r="3" fill="#e4eeb2"/><g class="pk-rays" stroke="#d9bf7a" stroke-width="2"><path d="M56 46 L110 22"/><path d="M56 46 L110 70"/></g><path d="M100 20 l8 -10 l8 10 z" fill="#f0a173"/>`};
function drawExplore(){
  $('#projGrid').innerHTML=PROJ.map(p=>`<article class="proj${p.live?' live':''}" data-id="${p.id}">
   <svg viewBox="0 0 120 84" class="pico" aria-hidden="true">${PICON[p.id]}</svg>
   <div class="pmeta"><span>${p.age}</span><span>${p.time}</span></div>
   <h3>${esc(p.name)}</h3><p class="muted small">${esc(p.blurb)}</p>
   <ol class="mini">${p.path.map(([t])=>`<li>${esc(t)}</li>`).join('')}</ol>
   <div class="row">${p.live?`<a class="btn small" href="#goal" data-goal="I want to build a paper bridge that holds my textbook">Start this project</a>`:`<button class="btn small ghost" data-open="${p.id}">See the learning path</button>`}${p.sim?`<a class="btn small ghost" href="#sims" data-sim-open="${p.sim}">Try the simulation</a>`:p.live?`<a class="btn small ghost" href="#lab">Try the moments lab</a>`:''}</div>
   <div class="pdetail" hidden></div></article>`).join('');
}
$('#projGrid').addEventListener('click',e=>{
  const g=e.target.closest('[data-goal]');if(g){D.track='middle';dsave();setTimeout(()=>{const i=$('#goalIn');if(i)i.value=g.dataset.goal},50);return}
  const b=e.target.closest('[data-open]');if(!b)return;const card=b.closest('.proj');const p=PROJ.find(x=>x.id===b.dataset.open);const d=$('.pdetail',card);
  if(!d.hidden){d.hidden=true;b.textContent='See the learning path';return}
  d.hidden=false;b.textContent='Hide the path';
  d.innerHTML=`<ol class="ppath">${p.path.map(([t,s],i)=>`<li style="--i:${i}"><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join('')}<li class="end" style="--i:${p.path.length}"><b>Build: ${esc(p.name.toLowerCase())}</b><span>Then a challenge with no AI help</span></li></ol><p class="note">${p.sim?'The simulation for this project works now. ':''}Full lessons for this project are coming next. The paper bridge is fully playable in this prototype.</p>`;
});
U.inits.explore=()=>{D.track='middle';dsave()};
drawExplore();

/* ======================= UNIVERSITY: build anything ======================= */
/* detailed instructions for the built-in drone roadmap: one entry per step, in step order */
const DET={
'drone.newton':['Sketch the drone from the side. Draw one arrow up from each motor and label the total "thrust", then one arrow down from the centre labelled "weight = m × g". When it hovers the arrows are the same length.','Write F = ma, where F is the extra force left over after weight is cancelled. For a 0.80 kg drone climbing at 2 m/s² that is 0.80 × 2 = 1.6 N on top of the 7.84 N needed to hover.','Mark the step done once your hover thrust matches m × g. Then say out loud why a draining battery makes the drone sink: lower voltage means slower props and less thrust for the same stick position.'],
'drone.thrust':['Search for your motor and prop size plus the words "thrust table". Read the row for your battery voltage at 100% throttle and note the thrust in grams.','Multiply by 4 motors, then divide by the all-up weight with battery and camera fitted. A result of 2 is flyable, 3 or more feels sharp, and under 1.5 will struggle in wind.','Open the thrust calculator and try a racing set-up, a camera set-up and one that is too heavy. Write down the ratio and the flight time for each so you can see what you trade.'],
'drone.torque':['A moment is force × perpendicular distance from the pivot, in N m. Practise with a ruler balanced on a pencil: a small weight far out balances a big weight close in.','Take the difference in thrust between the left and right motors and multiply by the arm length. 2.0 N more at 0.12 m gives 0.24 N m, which rolls the drone towards the weaker side.','Each spinning prop twists the frame the other way. Two clockwise and two anticlockwise props cancel, so the drone only yaws when you speed one pair up on purpose.'],
'drone.props':['The first two digits are the diameter and the last two are the pitch, both in tenths of an inch. So 5045 is 5.0 inches across and moves 4.5 inches forward per turn.','Three blades grip more air, giving more thrust and sharper control, but draw more current and shorten flight time. Two blades are more efficient for cruising.','Measure from the motor shaft to the nearest part of the frame or the next prop. Keep at least 5 mm clear, and never test a prop that is chipped or bent.'],
'drone.motors':['KV is how many rpm the motor turns per volt with no prop on. Multiply KV by the battery voltage: 2400 KV at 14.8 V is about 35 500 rpm.','A big prop needs more twisting force, so it wants a low-KV motor that turns slower but harder. A high-KV motor on a big prop overheats and can burn out.','In the thrust table find the row for 50% throttle. Note the thrust and the current: this is close to hover, so it tells you how hard the battery works most of the flight.'],
'drone.esc':['The flight controller sends a pulse 50 to 500 times a second. 1000 microseconds means stop, 1500 is half throttle and 2000 is full.','DShot sends the throttle as a digital number with a checksum, so every ESC reads exactly the same value and there is no end-point calibration to do.','Look up the maximum current of your motor on your prop, then choose an ESC rated at least 20% above it. An undersized ESC is the usual cause of a mid-air cut-out.'],
'drone.ohm':['V = IR links voltage, current and resistance. P = VI gives power in watts. Work two examples by hand before you move on.','At hover a 5-inch quad draws roughly 12 A, and at full throttle it can pass 80 A. Multiply each by the battery voltage of 14.8 V to see the power.','Thin wire has more resistance, so at high current it wastes power as heat and can melt its insulation. That is why battery leads are the thickest wires on the drone.'],
'drone.lipo':['4S means four cells in series at 3.7 V each, so 14.8 V. 1500 mAh is the capacity. 100C is how fast it can safely be drained.','Turn mAh into Ah by dividing by 1000, then multiply by the C rating: 1.5 Ah × 100 C gives 150 A.','Charge only with a balance charger inside a fire-safe bag, and never leave it charging alone. A puffy, dented or hot pack is finished: take it to a battery recycling point with a teacher.'],
'drone.flighttime':['Draining a LiPo flat damages it, so plan to land with 20% left. A 1500 mAh pack gives you 1.2 Ah to use.','Divide the usable Ah by the hover current and multiply by 60: 1.2 ÷ 12 A × 60 gives 6 minutes.','Raise the battery size in the calculator. Capacity goes up, but so does weight, so hover current rises too. Find the size where flight time stops improving.'],
'drone.wiring':['Tin both the wire and the pad first, then join them with the iron for 2 to 3 seconds until the solder flows shiny. Soldering is hot: do it with a teacher and wear eye protection.','12 AWG is thicker than 16 AWG. Use 12 to 14 AWG for the battery lead and 18 to 20 AWG for motor wires on a 5-inch build.','A smoke stopper is a fuse or bulb that goes between the battery and the drone. If there is a short it limits the current instead of letting the LiPo burn. Always use it for the first power-up.'],
'drone.mcu':['Draw four boxes in a circle: read sensors, work out the error, command the motors, repeat. Label how long one lap takes.','Find the processor name printed on the board and look up its loop rate. Racing boards run the loop 4000 to 8000 times a second.','On any spare Arduino-style board, load the Blink example and change the delay. This proves you can upload code before you touch the real controller.'],
'drone.imu':['The gyro reports how fast the drone is turning in degrees per second on each axis. Wave the board in the configurator and watch the three traces.','When the board is still the accelerometer only feels gravity, so the direction of that pull tells you which way is down.','Leave the board still and watch the gyro angle creep: that is drift. Then tap the desk and watch the accelerometer jump: that is vibration noise.'],
'drone.fusion':['The filter trusts the gyro for fast changes and the accelerometer for the long-term average. Write the formula on paper with both inputs labelled.','With α = 0.98 the new angle is 98% gyro and 2% accelerometer. Try 0.90 and 0.995 on paper to see one become noisy and the other slow.','Write a loop that reads both values, applies the formula and prints the angle. Tilt the board to 30° and check the printed number settles there.'],
'drone.pid':['Start with I and D at zero. Raise P until the trace reaches the 30° target quickly, then keep going until it starts to wobble, and back off a little.','Raise D a small step at a time. The overshoot shrinks and the wobble dies away faster. Too much D makes the motors hot and noisy.','Add a small amount of I and watch the gust at 2.2 s. With I the angle returns to target, without it the drone stays leaning.'],
'drone.radio':['Put the receiver in bind mode, then the transmitter. With props off, move each stick and check the right channel moves in the configurator.','Set failsafe to cut the motors or to land. Never leave it on "hold last position", or a lost signal becomes a fly-away.','With props off and the battery in, arm the drone and switch the transmitter off. The motors must stop within about a second.'],
'drone.firmware':['Connect by USB, flash the firmware for your exact board, then calibrate the accelerometer with the drone sitting flat on a level table.','With props off, spin each motor from the motors tab. Check its position matches the diagram and that it turns the way the arrow shows.','Assign an arm switch you cannot knock by accident, and a beeper so you can find the drone in long grass.'],
'drone.frame':['Lay the props out on paper with 5 mm between the tips and measure diagonally between motor centres. That distance is your wheelbase.','Carbon fibre is stiffest for its weight. Plywood is cheap and easy to cut. Printed arms are quick to remake but flex more and pass on vibration.','Model the frame in CAD, check every clearance, then mount the flight controller on soft rubber grommets so motor vibration does not reach the gyro.'],
'drone.assembly':['Build in this order so nothing has to come apart again. Use thread-lock on metal-to-metal screws and check no screw touches a motor winding.','Power up through the smoke stopper first. If nothing heats up, spin each motor with props off and listen for grinding.','Print the pre-flight checklist and tick it before every flight. Most first-day crashes come from one skipped line.'],
'drone.first':['Look up the rules for your country: registration, height limit and how far to stay from people and airports. Ask a teacher if you are unsure.','Fly 5 hours in a simulator first. Then lift to 1 m in an open field with nobody nearby and hold it for 30 seconds.','Set a timer or a voltage alarm for 20% remaining. Landing early keeps the battery healthy and leaves power for a second attempt.'],
'drone.gps':['Mount the GPS on a mast at least 5 cm above the power wires, with its arrow pointing forward.','Outdoors and away from cars and metal fences, rotate the drone through every axis until the configurator says calibration is complete.','Wait for 8 or more satellites, then switch to position hold at 2 m. Only when it holds steady, fly a three-point mission in the simulator before trying it for real.']};
const mc=(q,o,a)=>({q,o,a}),num=(q,a,tol,u)=>({q,a,tol,u});
const T_=(id,ph,t,h,o)=>Object.assign({id,ph,t,h},o);
const UP={
drone:{name:'Quadcopter drone',kw:/drone|quad|uav|fpv|multirotor|copter/i,ex:'A quadcopter drone that I can fly and film with',tools:['thrust','pid'],
 ph:['Flight physics','Propulsion','Power','Sensing and computing','Control','Radio and firmware','Build and fly','Go further'],
 topics:[
 T_('newton',0,'Forces and Newton\'s laws',3,{skip:'physics',tool:'force',what:'Resultant force, F = ma, and what "balanced" means for a hovering drone.',why:'A drone hovers only when total thrust equals its weight. Every later calculation starts here.',steps:['Draw the forces on a hovering drone: thrust up, weight down.','Use F = ma to find the extra thrust needed to climb at 2 m/s².','Check your hover thrust equals the weight, then explain what changes as the battery drains.'],c:num('Your drone has a mass of 0.80 kg. What total thrust does it need to hover? (g = 9.8 N/kg)',7.84,0.08,'N')}),
 T_('thrust',0,'Thrust and thrust-to-weight ratio',2,{needs:['newton'],tool:'thrust',what:'How props make thrust, and why builders aim for a ratio of 2 or more.',why:'Without spare thrust the drone can hover but can\'t recover from a gust.',steps:['Find the maximum thrust per motor in a thrust table.','Multiply by the number of motors and divide by the all-up weight.','Try three set-ups in the thrust calculator and note which feels agile.'],c:num('Four motors each give 900 g of thrust. The drone weighs 1200 g. What is the thrust-to-weight ratio?',3,0.05,'')}),
 T_('torque',0,'Torque, roll and yaw',3,{needs:['newton'],what:'Moments about the centre, and why two props spin each way.',why:'A drone steers by pushing harder on one side, just like a seesaw.',steps:['Revise moments: force × perpendicular distance.','Work out the roll moment when one side pushes harder.','Explain why opposite props cancel each other\'s spin.'],c:num('A motor 0.12 m from the centre pushes 2.0 N more than the opposite motor. What is the roll moment?',0.24,0.01,'N m')}),
 T_('props',1,'Propellers: diameter and pitch',2,{needs:['thrust'],what:'How prop size and pitch trade thrust, speed and current.',why:'The prop decides how much thrust each motor makes and how hard the battery works.',steps:['Decode a prop: 5045 means 5.0 inches across, 4.5 inches of pitch.','Compare 2-blade and 3-blade props of the same size.','Pick a prop that fits your frame with 5 mm clearance.'],c:num('A prop is labelled 5045. What is its diameter in inches?',5,0.01,'in')}),
 T_('motors',1,'Brushless motors and KV',3,{needs:['props'],what:'How brushless motors work and what KV means.',why:'Motor KV and battery voltage set prop speed, thrust and current.',steps:['KV is rpm per volt with no load: multiply by the battery voltage.','See why big props need low-KV motors.','Read a thrust table at 50% throttle.'],c:num('A 2400 KV motor runs at 14.8 V. What is its no-load speed?',35520,150,'rpm')}),
 T_('esc',1,'ESCs and throttle signals',2,{needs:['motors'],what:'How an ESC turns a signal into motor power.',why:'The flight controller talks to every motor through an ESC.',steps:['Classic PWM: 1000 to 2000 microseconds means 0 to 100%.','See why digital DShot needs no calibration.','Check the ESC current rating beats the motor\'s maximum.'],c:num('Using classic PWM, a 1500 microsecond pulse means what percentage throttle?',50,0.5,'%')}),
 T_('ohm',2,'Voltage, current and power',2,{skip:'circuits',what:'Ohm\'s law and P = VI for a battery feeding four motors.',why:'You size wires, battery and ESCs from current and power.',steps:['Revise V = IR and P = VI.','Work out power at hover and full throttle.','Explain why more current needs thicker wire.'],c:num('A 14.8 V battery supplies 20 A. How much power is that?',296,1,'W')}),
 T_('lipo',2,'LiPo batteries and C rating',2,{needs:['ohm'],what:'What 4S, 1500 mAh and 100C mean, and LiPo safety.',why:'The battery is the heaviest part, and the most dangerous if damaged.',steps:['Decode the label: cells (S), capacity (mAh), discharge (C).','Max current = capacity in Ah × C.','Learn the rules: balance charge, never unattended, retire puffy packs.'],c:num('What is the maximum continuous current of a 1500 mAh, 100C battery?',150,1,'A')}),
 T_('flighttime',2,'Estimating flight time',1,{needs:['lipo','thrust'],tool:'thrust',what:'Capacity, hover current and the 80% rule.',why:'Pick a battery by how long you want to fly.',steps:['Use only 80% of the capacity.','Minutes = usable Ah ÷ hover amps × 60.','Change the battery in the calculator and watch weight fight flight time.'],c:num('1500 mAh, 12 A hover current, 80% rule. About how many minutes?',6,0.1,'min')}),
 T_('wiring',2,'Wiring, soldering and safety',3,{needs:['lipo'],skip:'solder',what:'Wire gauge, solder joints and a smoke stopper.',why:'Most first builds fail at a bad joint, and a LiPo short can start a fire.',steps:['Practise on scrap wire with a teacher nearby.','Smaller AWG number means thicker wire.','Always use a smoke stopper for the first power-up.'],c:mc('Which wire carries the most current safely?',['20 AWG','16 AWG','12 AWG'],2)}),
 T_('mcu',3,'The flight controller',3,{skip:'mcu',what:'Read sensors, compute, command motors, repeat.',why:'It\'s the brain. Its loop explains almost every setting.',steps:['Sketch the loop: sensors, maths, motors, repeat.','Find your controller\'s processor and loop rate.','Blink an LED on any microcontroller.'],c:mc('How often does a racing drone\'s flight controller run its loop?',['About 10 times a second','About 100 times a second','Thousands of times a second'],2)}),
 T_('imu',3,'Gyroscopes and accelerometers',2,{needs:['mcu'],what:'What each sensor measures and its weakness.',why:'The drone can only stay level if it knows which way is up.',steps:['A gyro measures rotation rate.','An accelerometer senses gravity, so it finds "down".','Gyros drift; accelerometers are noisy with vibration.'],c:mc('What does a gyroscope measure?',['The angle','How fast it is rotating','The height'],1)}),
 T_('fusion',3,'Sensor fusion',2,{needs:['imu'],what:'A complementary filter that blends both sensors.',why:'Fusion gives an angle that is smooth and doesn\'t drift.',steps:['Angle = α × gyro + (1 − α) × accelerometer.','Try α = 0.98.','Code it in five lines of Python.'],c:num('α = 0.98, gyro estimate 10°, accelerometer 14°. Fused angle?',10.08,0.01,'°')}),
 T_('pid',4,'PID control',4,{needs:['fusion','torque'],tool:'pid',what:'P, I and D, and what each one fixes.',why:'PID turns "I\'m tilted 5°" into exact motor commands.',steps:['In the PID tuner, raise P until it tracks but wobbles.','Add D to calm the wobble.','Add I so wind can\'t leave it leaning.'],c:mc('After a stick flick the drone wobbles fast. What do you change first?',['Raise P','Lower P or raise D','Raise I'],1)}),
 T_('radio',5,'Radio links and failsafe',2,{needs:['mcu'],what:'Binding, channels and what happens when signal is lost.',why:'A drone that loses signal must do something safe by itself.',steps:['Bind the receiver and check every channel.','Set failsafe to land or stop the motors.','Test it with props off.'],c:mc('What should failsafe do when the signal is lost?',['Keep the last stick position','Land or stop the motors safely','Climb as high as it can'],1)}),
 T_('firmware',5,'Flight firmware set-up',3,{needs:['radio','esc'],skip:'code',what:'Configuring Betaflight or ArduPilot: motor order, direction, modes.',why:'Wrong motor order flips a drone the instant it lifts.',steps:['Flash firmware and calibrate on a level surface.','Props off: check each motor\'s position and direction.','Set an arm switch and a beeper.'],c:mc('The drone flips the instant it lifts off. What do you check first?',['The camera angle','Motor order and spin direction','The battery colour'],1)}),
 T_('frame',6,'Frame design and materials',3,{needs:['props'],skip:'cad',what:'Wheelbase, stiffness and vibration.',why:'A floppy frame shakes the gyro and ruins your tune.',steps:['Measure the wheelbase your props need.','Compare carbon fibre, plywood and printed arms.','CAD the frame and soft-mount the flight controller.'],c:mc('Why do racing frames use carbon fibre?',['It is cheap','It is stiff and light','It bends in a crash'],1)}),
 T_('assembly',6,'Assembly and pre-flight checks',4,{needs:['wiring','frame','firmware'],what:'Build order and checks before props go on.',why:'Day-one crashes come from a loose screw or a missed check.',steps:['Frame, motors, ESC, controller, receiver, then battery strap.','Smoke-stopper power-up, then a props-off motor test.','Use the pre-flight checklist every time.'],c:mc('When do the props go on for the first time?',['Before power-up','After props-off tests pass','Before flashing firmware'],1)}),
 T_('first',6,'First hover, rules and safety',2,{needs:['assembly'],what:'Safe places to fly and the rules where you live.',why:'Fly safely and legally before you fly fast.',steps:['Check the drone rules where you live.','Practise in a simulator, then hover 1 m up in an open field.','Land with 20% battery left.'],c:mc('Where should your first hover be?',['Indoors near people','An open area away from people, within local rules','Over a road'],1)}),
 T_('gps',7,'GPS, position hold and missions',4,{needs:['first'],what:'GPS, compass, return-to-home and waypoint missions.',why:'Camera and mapping drones hold position and fly routes by themselves.',steps:['Mount GPS and compass away from power wires.','Calibrate the compass outdoors.','Test position hold, then a small mission in the simulator.'],c:mc('Why keep the compass away from power wires?',['To look tidy','Current makes a magnetic field that confuses it','To cool the battery'],1)})],
 bom:[['Frame','5-inch carbon fibre, 220 to 250 mm wheelbase','frame'],['Motors ×4','2207 size, 1800 to 2600 KV','motors'],['Propellers','5-inch, two each way, plus spares','props'],['ESC','4-in-1, rated above the motor maximum','esc'],['Flight controller','With a gyro, running Betaflight or ArduPilot','mcu'],['Radio and receiver','A matched pair with failsafe','radio'],['LiPo battery','4S 1300 to 1500 mAh','lipo'],['Charger and LiPo bag','Balance charger, fire-safe bag','lipo'],['Smoke stopper','A fuse for the first power-up','wiring']],
 build:[['Assemble the frame','Thread-lock on metal screws.','frame'],['Mount the motors','Screws must not touch the windings.','motors'],['Solder the ESC and power lead','Thick wires, shiny joints.','wiring'],['Fit the flight controller','Soft grommets, arrow forward.','mcu'],['Bind the receiver','Check every channel.','radio'],['Flash and configure','Calibrate, modes, failsafe.','firmware'],['Smoke-stopper power-up','Unplug at once if anything heats up.','wiring'],['Props-off motor test','Order and direction.','firmware'],['First hover','Open field, 1 m up.','first']],
 pre:['Props tight and undamaged','Battery strapped and not puffy','Failsafe tested this session','Flying area clear, within local rules']},

arm:{name:'Robot arm',kw:/arm|gripper|manipulator|pick.?and.?place|robot hand/i,ex:'A desktop robot arm that sorts objects by colour',tools:['pid'],
 ph:['Mechanics','Motors','Electronics','Control and code','Build and test'],
 topics:[
 T_('torque',0,'Torque in a robot arm',3,{skip:'physics',what:'Moments about each joint, with the arm stretched out.',why:'The shoulder motor must hold the whole arm plus the object at full reach.',steps:['Draw the arm straight out and mark each joint.','Torque = weight × horizontal distance from the joint.','Add the arm\'s own weight at its centre.'],c:num('A 0.20 kg object is held 0.25 m from the shoulder. What torque does its weight make? (g = 9.8 N/kg)',0.49,0.01,'N m')}),
 T_('kin',0,'Forward kinematics',3,{needs:['torque'],what:'Turning joint angles into the gripper\'s position.',why:'The code must know where the gripper is from the angles alone.',steps:['Use sine and cosine for each link.','Add the links up from the base.','Check with a paper model and a protractor.'],c:num('Two links of 0.20 m and 0.15 m both point straight out. How far is the gripper from the shoulder?',0.35,0.005,'m')}),
 T_('ik',0,'Inverse kinematics',4,{needs:['kin'],what:'Working backwards from a target point to joint angles.',why:'You want to say "go there", not "turn joint 2 by 37°".',steps:['Use the cosine rule for a 2-link arm.','Spot the two solutions: elbow up and elbow down.','Code it and test with points the arm can\'t reach.'],c:mc('A target point is further than the two links can reach. What should the code do?',['Crash','Report it as out of reach','Pick a random angle'],1)}),
 T_('servo',1,'Servos and steppers',2,{what:'How servos hold an angle and steppers count steps.',why:'Your motors decide how strong and how precise the arm is.',steps:['A servo takes an angle; a stepper takes a number of steps.','Convert stall torque from kg·cm to N m.','Keep a safety margin of two.'],c:num('A servo is rated 20 kg·cm. What is that in N m? (g = 9.8 N/kg)',1.96,0.02,'N m')}),
 T_('gears',1,'Gear ratios',2,{needs:['servo'],what:'Trading speed for torque with gears or belts.',why:'Small motors can lift heavy loads with the right ratio.',steps:['Ratio = teeth on the output gear ÷ teeth on the input gear.','Torque goes up by the ratio; speed goes down by it.','Pick a ratio that gives your shoulder torque with margin.'],c:num('A 5:1 reduction is driven by a motor making 0.30 N m. What is the output torque, ignoring losses?',1.5,0.01,'N m')}),
 T_('power',2,'Powering motors safely',2,{skip:'circuits',what:'Why servos need their own supply and a common ground.',why:'Servos pulling current through a microcontroller board reset it, or worse.',steps:['Add up the stall current of every servo.','Use a separate 5 to 6 V supply with a common ground.','Add a fuse and a power switch you can reach.'],c:mc('Why give the servos their own power supply?',['They look better','Their current spikes can reset the microcontroller','It makes them quieter'],1)}),
 T_('mcu',2,'Microcontroller and PWM',3,{skip:'mcu',what:'Generating servo signals and reading buttons and sensors.',why:'Everything the arm does starts as a line of code.',steps:['Make one servo sweep 0 to 180°.','Read a potentiometer and move the servo to match.','Move two joints at once smoothly.'],c:mc('A standard servo signal repeats about how often?',['Once a second','About 50 times a second','A million times a second'],1)}),
 T_('pid',3,'Smooth motion with PID',3,{needs:['mcu','gears'],tool:'pid',what:'Control that reaches a target fast without overshooting.',why:'Without it the arm jerks and swings, and drops what it holds.',steps:['Try P only in the PID tuner and watch it overshoot.','Add D to stop the swing.','Add I so the arm doesn\'t sag under load.'],c:mc('The arm sags a little under load and never quite reaches its target. Which term helps?',['P','I','D'],1)}),
 T_('vision',3,'Seeing colour with a camera',4,{needs:['mcu'],skip:'code',what:'Reading a camera image and finding coloured objects.',why:'Sorting by colour needs the arm to see.',steps:['Capture a frame in Python with OpenCV.','Convert to HSV and threshold one colour.','Find the centre of the blob and turn it into arm coordinates.'],c:mc('Why convert to HSV before picking out a colour?',['It is smaller','Hue separates colour from brightness','It is required by law'],1)}),
 T_('cad',4,'CAD and 3D printing the links',4,{needs:['torque'],skip:'cad',what:'Designing links that are stiff, light and printable.',why:'Floppy links make the arm miss its target.',steps:['Sketch each link around the motor and bearing.','Print the shoulder link first and test its stiffness.','Use bearings at joints, not just the motor shaft.'],c:mc('Which link needs to be the stiffest?',['The gripper','The one nearest the base','They all bend equally'],1)}),
 T_('test',4,'Calibration and a pick-and-place test',3,{needs:['ik','pid','cad','power'],what:'Setting zero positions and measuring accuracy.',why:'Real arms are never exactly where the maths says.',steps:['Home every joint to a known zero.','Move to 10 marked points and measure the error.','Run the sorting task 20 times and record the success rate.'],c:mc('The gripper is always 5 mm left of target at every point. What is most likely?',['A random fault','A calibration offset you can correct in code','A broken motor'],1)})],
 bom:[['Servos or steppers','Torque above your calculation with a 2× margin','servo'],['Microcontroller','Arduino, ESP32 or Raspberry Pi Pico','mcu'],['Motor power supply','5 to 6 V, rated for total stall current','power'],['Printed or cut links','PLA or plywood, designed in CAD','cad'],['Bearings','For every joint','cad'],['Gripper','Servo-driven claw','servo'],['USB camera','For colour sorting','vision']],
 build:[['Print or cut the links','Check every hole lines up.','cad'],['Fit bearings and motors','Joints should turn freely.','gears'],['Wire the power safely','Separate supply, common ground, fuse.','power'],['Test each joint alone','Sweep slowly, with a hand on the switch.','mcu'],['Add kinematics','Move to a point by coordinates.','ik'],['Tune the motion','Smooth, no swing.','pid'],['Add the camera','Find a coloured block.','vision'],['Run the sorting test','Record the success rate.','test']],
 pre:['Workspace clear of hands and faces','Emergency power switch within reach','Speed limited for the first test']},

balance:{name:'Self-balancing robot',kw:/balanc|segway|inverted pendulum|two.?wheel/i,ex:'A two-wheeled robot that balances itself',tools:['pid'],
 ph:['Physics','Sensing','Control','Build and test'],
 topics:[
 T_('pend',0,'The inverted pendulum',3,{skip:'physics',what:'Why a tall object falls, and how moving the base catches it.',why:'Your robot is a pendulum balanced upside down.',steps:['Balance a broom on your hand and notice how you move.','Find the torque from weight when the robot leans.','See why a higher centre of mass falls more slowly.'],c:num('A robot\'s 1.2 kg centre of mass is 0.10 m to one side of the wheels. What torque tips it? (g = 9.8 N/kg)',1.18,0.02,'N m')}),
 T_('motors',0,'DC motors and encoders',3,{needs:['pend'],what:'Speed, torque and counting wheel turns.',why:'The wheels must react fast and precisely.',steps:['Learn how an H-bridge drives a motor both ways.','Count encoder pulses to measure speed.','Measure how fast your motors respond.'],c:num('An encoder gives 360 pulses per wheel turn. You count 720 pulses in one second. How many turns per second?',2,0.01,'turns/s')}),
 T_('imu',1,'Measuring tilt with an IMU',2,{skip:'mcu',what:'Gyroscope and accelerometer, and their weaknesses.',why:'The robot must know its lean angle hundreds of times a second.',steps:['Read raw gyro and accelerometer values.','Find the angle from the accelerometer with atan2.','See the gyro drift and the accelerometer noise.'],c:mc('Which sensor drifts slowly over time?',['Accelerometer','Gyroscope','Encoder'],1)}),
 T_('fusion',1,'Complementary filter',2,{needs:['imu'],what:'Blending both sensors into one clean angle.',why:'A noisy angle makes the motors twitch.',steps:['Angle = α × (angle + gyro × dt) + (1 − α) × accel angle.','Start with α = 0.98.','Plot both and compare.'],c:num('α = 0.98, gyro estimate 4°, accelerometer 9°. Fused angle?',4.1,0.01,'°')}),
 T_('pid',2,'PID balancing',4,{needs:['fusion','motors'],tool:'pid',what:'Turning lean angle into wheel speed.',why:'This is the heart of the robot.',steps:['Practise in the PID tuner first.','On the robot: P only, until it oscillates.','Add D to damp it, then a little I.'],c:mc('The robot rocks back and forth faster and faster. What first?',['Raise P','Lower P or raise D','Remove the battery'],1)}),
 T_('drive',2,'Driving while balancing',3,{needs:['pid'],what:'A second loop that controls speed by changing the target lean.',why:'To move forward, it must lean forward first.',steps:['Add an outer speed loop.','Lean target = speed error × a small gain.','Test with gentle commands.'],c:mc('To drive forward, the robot must first…',['Lean backward','Lean forward','Stop the wheels'],1)}),
 T_('chassis',3,'Chassis and battery placement',2,{skip:'cad',what:'Where to put the heavy parts.',why:'Mass placement changes how hard it is to balance.',steps:['Mount the battery high to slow the fall.','Keep wires tidy so nothing drags.','Add bumpers for the first tests.'],c:mc('Mounting the battery higher makes the robot fall…',['Faster','More slowly, so it is easier to balance','The same'],1)}),
 T_('test',3,'Testing safely',2,{needs:['drive','chassis'],what:'Tether tests, a kill switch and logging.',why:'A runaway robot can hurt people or itself.',steps:['Add a tilt cut-off at 45°.','Test on a soft floor with a tether.','Log angle and motor output to tune.'],c:mc('What should happen if the robot tilts past 45°?',['Drive faster','Cut the motors','Nothing'],1)})],
 bom:[['DC gear motors with encoders','Two, matched','motors'],['Motor driver','Dual H-bridge rated for stall current','motors'],['IMU','6-axis gyro and accelerometer','imu'],['Microcontroller','Arduino, ESP32 or Pico','imu'],['Battery','2S or 3S with a fuse','chassis'],['Chassis','Tall frame with bumpers','chassis']],
 build:[['Build the chassis','Battery high, wheels firmly fixed.','chassis'],['Wire motors and driver','Fuse first.','motors'],['Read the IMU','Print angles live.','imu'],['Fuse the angle','Smooth and drift-free.','fusion'],['Tune balance','Tethered, soft floor.','pid'],['Add driving','Gentle commands.','drive']],
 pre:['Tilt cut-off tested','Soft floor and a tether','Kill switch within reach']},

greenhouse:{name:'Smart greenhouse',kw:/greenhouse|plant|garden|water|soil|irrigat|farm|hydropon/i,ex:'A smart greenhouse that waters plants by itself and sends me data',tools:[],
 ph:['Plants and sensing','Electronics','Code and data','Build and test'],
 topics:[
 T_('plants',0,'What plants need',2,{what:'Water, light, temperature and humidity ranges.',why:'Your system is only as good as the targets you set.',steps:['Pick one plant and research its ideal ranges.','Write them as numbers your code can use.','Decide what the system should do when each one is out of range.'],c:mc('Why control soil moisture instead of watering on a timer?',['Timers are illegal','Plants need water when the soil is dry, not at fixed times','Sensors are cheaper'],1)}),
 T_('sensors',0,'Moisture, temperature and humidity sensors',3,{needs:['plants'],what:'How each sensor works and how to calibrate it.',why:'Bad readings mean drowned or dried-out plants.',steps:['Read the sensor in dry soil and in wet soil.','Map raw readings to 0 to 100%.','Check for drift over a week.'],c:num('A moisture sensor reads 800 in dry soil and 400 in wet soil. A reading of 600 is what percentage moisture?',50,0.5,'%')}),
 T_('adc',1,'Analogue to digital conversion',2,{skip:'circuits',what:'How a microcontroller turns a voltage into a number.',why:'Most garden sensors give a voltage, not a number.',steps:['Learn resolution: a 10-bit ADC gives 0 to 1023.','Convert a reading to volts.','Average several readings to cut noise.'],c:num('A 10-bit ADC with a 5 V reference reads 512. About what voltage is that?',2.5,0.02,'V')}),
 T_('pump',1,'Pumps, relays and safe power',3,{needs:['adc'],what:'Switching a 12 V pump with a relay or transistor.',why:'Water and electricity together need care. Never use mains power here.',steps:['Use a 12 V pump and a matching supply, never mains.','Switch it with a relay module or a MOSFET.','Keep all electronics in a sealed box above the water.'],c:mc('Which pump is safest for a student greenhouse?',['A mains-powered pond pump','A 12 V DC pump with its own supply','Any pump that fits'],1)}),
 T_('logic',2,'Control logic with hysteresis',2,{skip:'code',what:'Switching on below one value and off above another.',why:'Without it the pump flickers on and off every second.',steps:['Water when moisture drops below 35%.','Stop when it rises above 55%.','Add a maximum run time as a safety stop.'],c:mc('Why use two thresholds instead of one?',['To use more water','To stop the pump flicking on and off','It is required by the sensor'],1)}),
 T_('iot',2,'Wi-Fi, data and a dashboard',4,{needs:['logic'],what:'Sending readings to a dashboard on your phone.',why:'Data shows you how your plants are really doing.',steps:['Connect an ESP32 to Wi-Fi.','Send readings every 10 minutes to a free dashboard service.','Make a chart and set an alert for low water.'],c:mc('Why send readings every 10 minutes, not every second?',['Plants change slowly, and it saves power and data','Wi-Fi only works every 10 minutes','It looks nicer'],0)}),
 T_('power',3,'Power budget',2,{needs:['pump'],what:'How long a battery or solar panel can run the system.',why:'An outdoor greenhouse may have no socket nearby.',steps:['Add up the current of each part.','Energy = power × time.','Size a battery or panel with margin.'],c:num('The system averages 2 W for 24 hours. How much energy is that?',48,0.5,'Wh')}),
 T_('test',3,'Waterproofing and a one-week test',2,{needs:['iot','power'],what:'Sealing the electronics and testing for a week.',why:'Most outdoor builds fail from water getting in.',steps:['Mount electronics high, in a sealed box with cable glands.','Run for one week and compare against hand measurements.','Fix the biggest problem and run again.'],c:mc('Where should the electronics box go?',['On the floor','Above the water line, sealed','Inside the water tank'],1)})],
 bom:[['ESP32','Wi-Fi microcontroller','iot'],['Capacitive moisture sensors','Two or three','sensors'],['Temperature and humidity sensor','Digital type','sensors'],['12 V pump and tubing','Never mains-powered','pump'],['Relay or MOSFET module','Rated for the pump','pump'],['Sealed box and cable glands','Waterproof','test'],['12 V supply or battery','Sized from your power budget','power']],
 build:[['Calibrate sensors','Dry and wet readings.','sensors'],['Wire the pump safely','12 V only, sealed box.','pump'],['Write the control logic','Two thresholds and a timeout.','logic'],['Send data to a dashboard','Every 10 minutes.','iot'],['Run the one-week test','Compare with hand readings.','test']],
 pre:['No mains power near water','Electronics sealed and above the water line','Pump has a maximum run time']},

rocket:{name:'Model rocket',kw:/rocket|launch|altitude|parachute/i,ex:'A model rocket with a parachute and an altimeter',tools:[],
 ph:['Physics','Design','Avionics','Launch'],
 topics:[
 T_('newton3',0,'Thrust and Newton\'s third law',2,{skip:'physics',what:'Action and reaction, and net force at lift-off.',why:'The rocket only rises if thrust beats its weight.',steps:['Draw the forces at lift-off.','Net force = thrust − weight.','Find the lift-off acceleration with F = ma.'],c:num('Thrust is 12 N, the rocket\'s mass is 0.20 kg. What is the net upward force? (g = 9.8 N/kg)',10.04,0.05,'N')}),
 T_('impulse',0,'Impulse and motor classes',2,{needs:['newton3'],what:'Total impulse, motor letters and why each letter doubles.',why:'The motor class sets how high your rocket can go. Use only certified commercial motors.',steps:['Impulse = average thrust × burn time.','Each letter (A, B, C...) has up to double the impulse of the last.','Read a certified motor\'s thrust curve.'],c:num('A motor gives an average 5 N for 1.6 s. What is its total impulse?',8,0.05,'N s')}),
 T_('stability',1,'Stability: centre of gravity and pressure',3,{needs:['newton3'],what:'Why the centre of gravity must be ahead of the centre of pressure.',why:'An unstable rocket loops and can fly at people.',steps:['Find the centre of gravity by balancing the rocket.','Estimate the centre of pressure with a cardboard cut-out or software.','Aim for at least one body diameter between them.'],c:mc('For a stable rocket, the centre of gravity should be…',['Behind the centre of pressure','Ahead of the centre of pressure','At the same point'],1)}),
 T_('drag',1,'Drag and fin design',2,{needs:['stability'],what:'Nose shapes, fin size and surface finish.',why:'Less drag means more height from the same motor.',steps:['Compare a pointed, rounded and flat nose.','Size fins to move the centre of pressure back.','Sand and paint for a smooth finish.'],c:mc('Bigger fins move the centre of pressure…',['Forward','Backward, making the rocket more stable','Nowhere'],1)}),
 T_('recovery',1,'Parachute recovery',2,{needs:['drag'],what:'Sizing a parachute for a safe landing speed.',why:'A rocket must come down slowly enough not to hurt anyone or break.',steps:['Aim for a landing speed of about 4 to 6 m/s.','Bigger chute, slower landing.','Add a heat-resistant wadding layer.'],c:mc('Doubling the parachute area makes the landing speed…',['Double','Lower','Stay the same'],1)}),
 T_('alt',2,'Altimeter and flight data',3,{skip:'mcu',what:'A small pressure sensor that logs height.',why:'Data lets you compare your design with your prediction.',steps:['Read a barometric sensor on a microcontroller.','Convert pressure change to height.','Log to memory and plot the flight.'],c:mc('An altimeter measures height mainly using…',['Air pressure','Temperature','Light'],0)}),
 T_('sim',2,'Simulating the flight',2,{needs:['impulse','drag'],skip:'code',what:'Predicting height with free simulation software.',why:'Simulate before you launch, every time.',steps:['Enter your rocket\'s dimensions and mass.','Pick a certified motor and simulate.','Check stability and landing speed.'],c:mc('What should you check in the simulation before launch?',['Only the colour','Stability and landing speed','Nothing'],1)}),
 T_('launch',3,'Launch safety code',2,{needs:['recovery','sim','stability'],what:'Range distances, a launch rail and countdowns.',why:'Model rocketry is safe only when the safety code is followed.',steps:['Use only certified commercial motors. Never make your own propellant.','Launch with a club or a teacher, using an electrical launch system and a rail.','Keep everyone back the safe distance for your motor class.'],c:mc('Who should supervise your first launch?',['Nobody','A teacher or a rocketry club','A friend with a phone'],1)})],
 bom:[['Body tube and nose cone','Cardboard or plastic kit parts','drag'],['Fins','Balsa or plywood','drag'],['Certified motors','Commercial only, the right class','impulse'],['Parachute and wadding','Sized for 4 to 6 m/s','recovery'],['Altimeter','Small barometric logger','alt'],['Launch rail and controller','From a club or school','launch']],
 build:[['Build the body and fins','Fins straight and square.','drag'],['Check stability','Centre of gravity ahead.','stability'],['Fit the recovery system','Pack the chute carefully.','recovery'],['Install the altimeter','Vent holes in the bay.','alt'],['Simulate','Stability and landing speed.','sim'],['Launch with supervision','Follow the safety code.','launch']],
 pre:['Certified commercial motor only','Supervised by a teacher or club','Safe distance and clear sky']}
};
const GEN={name:'',ex:'',tools:['pid'],ph:['Plan','The science','Power and electronics','Code','Make it','Test and improve'],
 make:g=>[
 T_('req',0,'Decide exactly what it must do',2,{what:`Turn "${g}" into three things it must do and how you'll measure each.`,why:'Clear targets stop you building the wrong thing.',steps:['Write three "it must…" sentences with numbers in them.','List what is out of scope for version one.','Agree the list with your supervisor.'],c:mc('Which is the best requirement?',['It should be good','It must run for 30 minutes on one charge','It must be cool'],1)}),
 T_('research',0,'See how others built it',2,{needs:['req'],what:'Find two similar projects and compare their designs.',why:'You learn faster from other people\'s mistakes.',steps:['Find two similar builds and note what they changed between versions.','List their parts and the problems they hit.','Pick the simplest design that meets your three targets.'],c:mc('You find a design that is far more complex than you need. What do you do?',['Copy it all','Take the ideas that meet your targets and keep it simple','Give up'],1)}),
 T_('physics',1,'The physics it depends on',3,{needs:['research'],skip:'physics',what:'The forces, energy or motion at the heart of the idea.',why:'A quick calculation now saves a failed prototype later.',steps:['Name the one physical quantity that decides success.','Estimate it with a simple formula.','Add a safety margin of two.'],c:mc('Why add a safety margin of two?',['Real parts are weaker and losses are bigger than the maths says','It doubles the price','It is tradition'],0)}),
 T_('power',2,'Power and electronics',3,{needs:['physics'],skip:'circuits',what:'Choosing a power source and switching it safely.',why:'Most builds fail on power: too little, or wired unsafely.',steps:['Add up the current of every part.','Pick a battery or supply with margin, plus a fuse.','Draw the circuit before you wire it.'],c:mc('What goes right after the battery in almost every circuit?',['A fuse','A light','Nothing'],0)}),
 T_('code',3,'Microcontroller and code',4,{needs:['power'],skip:'code',what:'Reading sensors and driving outputs in a loop.',why:'The code turns your design into behaviour.',steps:['Get one sensor reading on screen.','Make one output respond to it.','Add the rest one at a time, testing each.'],c:mc('Best way to add features to your code?',['All at once','One at a time, testing after each','Copy everything from online'],1)}),
 T_('control',3,'Control and feedback',3,{needs:['code'],tool:'pid',what:'Making it correct itself with feedback, such as PID.',why:'Anything that must hold a position, speed or temperature needs feedback.',steps:['Identify what you measure and what you change.','Try the PID tuner to feel each term.','Tune on the real build, one change at a time.'],c:mc('In feedback control, the controller compares…',['Two random numbers','The target with the measurement','Speed with colour'],1)}),
 T_('cad',4,'CAD and making the parts',4,{needs:['physics'],skip:'cad',what:'Designing parts to print, cut or buy.',why:'Good parts make everything else easier.',steps:['Model the parts in free CAD software.','Print or cut the riskiest part first.','Design for assembly: can you reach every screw?'],c:mc('Which part should you make first?',['The easiest one','The riskiest one','The prettiest one'],1)}),
 T_('test',5,'Prototype, test and improve',4,{needs:['control','cad'],what:'Testing against your three targets and improving.',why:'Every real build needs at least two versions.',steps:['Test each target and record the numbers.','Fix the biggest failure first.','Write down what you\'d change in version two.'],c:mc('Your test fails one target badly. What first?',['Fix that biggest failure','Repaint it','Start a new project'],0)}),
 T_('safety',5,'Safety review',1,{needs:['power'],what:'Checking heat, sharp edges, batteries, moving parts and mains power.',why:'A teacher must sign off anything with real risk.',steps:['List every hazard in your build.','Add a fix for each, such as a fuse, guard or switch.','Get a teacher\'s sign-off before the first full test.'],c:mc('Your build needs mains (wall-socket) power. What do you do?',['Wire it yourself','Use a sealed, certified adapter and get a teacher\'s sign-off','Ignore it'],1)})],
 bom:[['Microcontroller','Arduino, ESP32 or Pico','code'],['Power source','Battery or adapter with a fuse','power'],['Sensors and actuators','Chosen from your requirements','research'],['Made parts','Printed, cut or bought','cad']],
 build:[['Write the requirements','Three measurable targets.','req'],['Prototype the riskiest part','Fail early, cheaply.','cad'],['Power it safely','Fuse first.','power'],['Code one feature at a time','Test after each.','code'],['Test against targets','Record the numbers.','test']],
 pre:['Hazards listed and fixed','Teacher has signed off','Emergency stop within reach']};
/* ---- roadmap composer: any goal -> topics from the areas of science it needs ---- */
const MODS=[
{k:'vehicle',label:'a moving vehicle',kw:/\b(car|skateboard|scooter|bike|bicycle|kart|go-?kart|rover|vehicle|wheels?|tank|trolley|cart|buggy|longboard)\b/i,
 topics:[
 T_('v_force',1,'Forces on a moving vehicle',3,{skip:'physics',tool:'force',what:'Driving force, friction, air resistance and F = ma.',why:'The motor has to beat rolling resistance and drag, and still have force left to accelerate.',steps:['Draw every force on the vehicle at a steady speed.','Use F = ma to find the force needed to speed up.','Estimate rolling resistance as about 2% of the weight.'],c:num('A 70 kg rider and board should accelerate at 1.5 m/s². What resultant force is needed?',105,1,'N')}),
 T_('v_torque',1,'Torque, gearing and wheel speed',3,{needs:['v_force'],what:'How motor torque becomes force at the wheel, and motor rpm becomes km/h.',why:'The gear ratio decides your top speed and whether you can climb a hill.',steps:['Force at the wheel = wheel torque ÷ wheel radius.','A 3:1 reduction triples torque and divides speed by three.','Work out top speed from motor rpm, gear ratio and wheel size.'],c:num('A wheel of radius 0.05 m gets 4 N m of torque. What force does it push with?',80,1,'N')}),
 T_('v_brake',1,'Braking and stopping distance',2,{needs:['v_force'],tool:'energy',what:'Kinetic energy, braking force and why speed matters so much.',why:'Double the speed and the stopping distance is four times longer.',steps:['Kinetic energy = ½mv².','Braking work = braking force × distance.','Choose a safe top speed from the stopping distance you can test.'],c:num('A 70 kg rider moves at 5 m/s. What is their kinetic energy?',875,5,'J')})],
 bom:[['Drive motor and gearing','Hub or belt drive, torque from your calculation','v_torque'],['Wheels and brakes','Grip, and a reliable way to stop','v_brake']],
 build:[['Test the drive on a stand','Wheels off the ground first.','v_torque'],['Brake test at walking speed','Before any fast run.','v_brake']],
 pre:['Helmet on, brakes tested at walking speed']},
{k:'battery',label:'a battery pack',kw:/\b(electric|e-?bike|e-?scooter|skateboard|battery|batteries|power ?bank|charg\w*|ev)\b/i,
 topics:[
 T_('b_cell',2,'Battery packs: series, parallel and watt-hours',3,{skip:'circuits',what:'How cells combine for voltage and capacity, and how to get energy in watt-hours.',why:'The pack sets your range and power, and carries most of the risk.',steps:['Cells in series add voltage; strings in parallel add capacity.','Energy (Wh) = voltage × capacity (Ah).','Estimate range by dividing the pack Wh by the Wh used per km.'],c:num('A 36 V pack has a capacity of 5 Ah. How much energy does it store?',180,2,'Wh')}),
 T_('b_bms',2,'Battery management and safe charging',2,{needs:['b_cell'],what:'What a BMS does: balancing cells and cutting off over-current and over-heating.',why:'A lithium pack without protection can catch fire.',steps:['Never build a lithium pack without a matching BMS.','Charge with the right charger, on a non-flammable surface, while someone is there.','Have a supervisor check every pack before its first charge.'],c:mc('What protects a lithium pack from over-charging and over-current?',['A thicker case','A battery management system (BMS)','Electrical tape'],1)})],
 bom:[['Battery pack with BMS','Voltage and Wh from your range target','b_cell']],
 build:[['Assemble and check the pack','A supervisor checks it before first charge.','b_bms']],
 pre:['Pack checked for dents and swelling']},
{k:'water',label:'water and floating',kw:/\b(boat|ship|submarine|sub|pond|lake|river|float\w*|underwater|aquarium|raft|swim\w*|hull|kayak|canoe)\b/i,
 topics:[
 T_('w_buoy',1,'Buoyancy and Archimedes\' principle',3,{skip:'physics',what:'Upthrust equals the weight of the water pushed aside.',why:'The hull must displace more water than the boat weighs, with plenty to spare.',steps:['Each litre of water pushed aside gives about 9.8 N of upthrust (1 kg).','Work out the volume your hull must displace.','Keep at least 50% extra volume above the waterline.'],c:num('A boat has a mass of 2.4 kg. How many litres of water must it displace to float?',2.4,0.05,'L')}),
 T_('w_stab',1,'Stability: staying upright',2,{needs:['w_buoy'],what:'Centre of mass, centre of buoyancy and why low and wide is stable.',why:'A battery mounted high can flip the boat in the first gust.',steps:['Put the heaviest parts as low as possible.','A wider hull resists rolling.','Tilt-test the hull in a bath before adding electronics.'],c:mc('Where should the battery go?',['On the deck, high up','Low in the hull, near the middle','Right at the front'],1)}),
 T_('w_seal',4,'Waterproofing electronics',2,{needs:['w_buoy'],what:'Sealed boxes, cable glands and IP ratings.',why:'One drop on the circuit board ends the test.',steps:['Use a sealed box rated IP67 or better.','Bring cables in through cable glands.','Float-test the empty box for 10 minutes first.'],c:mc('What does an IP67 rating mean?',['Protected when briefly under water','Fire-proof','Splash-proof only'],0)})],
 bom:[['Hull','Foam, a plastic tub or printed, with spare buoyancy','w_buoy'],['Sealed box and cable glands','IP67 or better','w_seal']],
 build:[['Bath-test the hull','Load it and tilt it.','w_stab'],['Seal the electronics','Float-test the empty box.','w_seal']],
 pre:['A retrieval line or net ready; never wade in after it']},
{k:'solar',label:'solar power',kw:/\b(solar|sun\w*|photovoltaic|pv)\b/i,
 topics:[
 T_('s_pv',1,'Solar panels: power and efficiency',2,{what:'How panels turn light into electrical power, and why real output is below the label.',why:'Panel size decides whether your build runs or stalls.',steps:['Power = sunlight intensity × panel area × efficiency.','Full sun is about 1000 W/m²; cloudy days give far less.','Plan on 70% of the label rating.'],c:num('A 0.5 m² panel is 20% efficient in 1000 W/m² sunlight. What power does it make?',100,1,'W')}),
 T_('s_budget',2,'Energy budget and charging',2,{needs:['s_pv'],what:'Balancing the energy in from the sun against the energy used.',why:'A positive daily budget means it keeps running.',steps:['List each part\'s power and how many hours it runs.','Compare the total with the panel\'s energy per day.','Add a battery and charge controller to cover cloudy days.'],c:num('A 10 W panel gets 4 hours of full sun. How many watt-hours does it collect?',40,0.5,'Wh')})],
 bom:[['Solar panel','Rated with 30% to spare','s_pv'],['Charge controller','Matches the panel and battery','s_budget']],
 build:[['Measure the panel in real sun','Volts and amps at noon.','s_pv']],pre:[]},
{k:'flight',label:'winged flight',kw:/\b(plane|aeroplane|airplane|glider|wing|kite|aircraft|rc plane|paper plane)\b/i,
 topics:[
 T_('f_lift',1,'Lift, drag and wing loading',3,{skip:'physics',what:'How a wing makes lift, and how wing area and speed change it.',why:'The wing has to carry the whole weight at a speed you can control.',steps:['Lift grows with wing area and with the square of airspeed.','Wing loading = weight ÷ wing area; lower flies slower.','Compare your wing loading with a similar model that flies well.'],c:num('A plane weighs 6 N and has 0.3 m² of wing. What is its wing loading?',20,0.2,'N/m²')}),
 T_('f_cg',1,'Centre of gravity and stability',2,{needs:['f_lift'],what:'Where to balance a plane, and what the tail does.',why:'Most first flights fail because the balance point is wrong.',steps:['Balance it about a quarter of the way back from the wing\'s front edge.','A tail too small makes it wobble in pitch.','Glide-test by hand over long grass first.'],c:mc('Your plane noses up, stalls and drops. The centre of gravity is probably…',['Too far back','Too far forward','Exactly right'],0)})],
 bom:[['Airframe','Foam board or balsa: light first','f_lift']],
 build:[['Balance and glide-test','Over long grass.','f_cg']],
 pre:['Open field, away from people, roads and power lines']},
{k:'sound',label:'sound and audio',kw:/\b(speaker|guitar|music\w*|synth\w*|sound|audio|amp|amplifier|instrument|piano|drums?|pedal|headphones?)\b/i,
 topics:[
 T_('a_wave',1,'Sound waves, frequency and pitch',2,{skip:'physics',tool:'waves',what:'Frequency, wavelength, amplitude and v = fλ.',why:'Every audio build is about controlling frequency and amplitude.',steps:['Pitch is frequency; loudness is amplitude.','Use v = fλ, with sound at 340 m/s in air.','Check a note with a free phone tuner app.'],c:num('A note of 340 Hz travels at 340 m/s. What is its wavelength?',1,0.01,'m')}),
 T_('a_amp',2,'Amplifiers and speakers',3,{needs:['a_wave'],skip:'circuits',tool:'circuit',what:'How a small signal drives a speaker, and what impedance means.',why:'A mismatched amplifier distorts or overheats.',steps:['Match the amplifier\'s output to the speaker\'s ohms.','Speaker power P = V² ÷ R.','Start quiet, then turn it up slowly.'],c:num('An amplifier puts 4 V across an 8 Ω speaker. What power is that?',2,0.05,'W')})],
 bom:[['Speaker or pickup','Impedance matched to the amplifier','a_amp'],['Amplifier module','Enough power for the speaker','a_amp']],
 build:[['First sound test','Volume low.','a_amp']],pre:['Volume down before power-on']},
{k:'optics',label:'light and optics',kw:/\b(camera|telescope|microscope|laser|lens\w*|projector|optic\w*|light|lights|lamp|leds?|display|lighting)\b/i,
 topics:[
 T_('o_lens',1,'Lenses, focus and magnification',3,{skip:'physics',what:'How convex lenses form images, and what focal length means.',why:'Focus and magnification decide what your build can see or show.',steps:['Find a lens\'s focal length by focusing a distant window onto paper.','Magnification = image height ÷ object height.','Draw a ray diagram for your exact set-up.'],c:num('An image is 30 mm tall and the object is 10 mm tall. What is the magnification?',3,0.01,'×')}),
 T_('o_led',2,'LEDs and current-limiting resistors',2,{skip:'circuits',tool:'circuit',what:'Why every LED needs a resistor, and how to size it.',why:'Without one, an LED burns out in a moment.',steps:['R = (supply voltage − LED voltage) ÷ current.','Use about 20 mA for a standard LED.','Pick the next standard resistor value up.'],c:num('A 5 V supply drives a 2 V LED at 20 mA (0.02 A). What resistor do you need?',150,2,'Ω')})],
 bom:[['Lens or optics','Focal length from your ray diagram','o_lens'],['LEDs and resistors','Resistors sized for 20 mA','o_led']],
 build:[['Light up one LED','Resistor first.','o_led']],pre:['Lasers: class 2 or lower, never towards eyes']},
{k:'heat',label:'heat and temperature',kw:/\b(heat\w*|temperature|oven|cooler|cooling|fridge|incubator|thermo\w*|kettle|warm\w*|sous|coffee|egg|smoker|freez\w*)\b/i,
 topics:[
 T_('h_heat',1,'Specific heat capacity and energy',3,{skip:'physics',what:'E = mcΔT: how much energy heating something takes.',why:'It tells you the heater power you need and how long it will take.',steps:['Use E = mcΔT, with c = 4200 J/kg°C for water.','Time = energy ÷ heater power.','Insulate to cut the losses.'],c:num('How much energy heats 0.5 kg of water by 20 °C? (c = 4200 J/kg°C)',42000,200,'J')}),
 T_('h_sense',2,'Temperature sensors and calibration',2,{needs:['h_heat'],what:'Thermistors, digital sensors and calibrating them.',why:'Control is only as good as the measurement.',steps:['Read a digital sensor such as the DS18B20.','Calibrate in ice water (0 °C) and boiling water (about 100 °C).','Average several readings to smooth out noise.'],c:mc('What happens to a common (NTC) thermistor\'s resistance as it warms?',['It goes down','It goes up','It stays the same'],0)})],
 bom:[['Heater or cooler','Power from your energy calculation','h_heat'],['Temperature sensor','Digital, and calibrated','h_sense']],
 build:[['Calibrate the sensor','Ice water, then boiling water.','h_sense']],pre:['Thermal cut-off fitted; never left heating unattended']},
{k:'wireless',label:'wireless and phone control',kw:/\b(bluetooth|wi-?fi|app|phone|iot|remote|smart|tracker|gps|online|internet|wireless|lora|dashboard|alexa)\b/i,
 topics:[
 T_('r_wire',3,'Wireless links: Bluetooth, Wi-Fi and range',3,{skip:'code',what:'Choosing a radio and sending data reliably.',why:'Range, power use and pairing decide how it feels to use.',steps:['Bluetooth LE for a phone close by, Wi-Fi for the internet, LoRa for long range.','Send one value and show it on your phone.','Add a timeout so it fails safe if the link drops.'],c:mc('Your build must send data 2 km across a farm using very little power. Best choice?',['Bluetooth','LoRa','A very long USB cable'],1)}),
 T_('r_app',3,'A simple phone dashboard',2,{needs:['r_wire'],what:'Showing live data and buttons on a phone without writing a full app.',why:'A dashboard makes it testable, and demo-ready.',steps:['Use a no-code IoT dashboard, or a web page served by an ESP32.','Show live readings first.','Add one control button, then test what happens when the link drops.'],c:mc('What should the build do if it loses the phone link?',['Keep doing the last command forever','Go to a safe state','Restart at random'],1)})],
 bom:[['Wireless microcontroller','ESP32: Wi-Fi and Bluetooth built in','r_wire']],
 build:[['Phone dashboard working','Live readings first.','r_app']],pre:[]},
{k:'vision',label:'computer vision and AI',kw:/\b(detect\w*|recogni\w*|vision|sort\w*|identif\w*|face|ai|machine learning|ml|classif\w*|count\w* (cars|people|birds))\b/i,
 topics:[
 T_('cv_img',3,'Images as data',2,{skip:'code',what:'Pixels, colour channels and thresholds.',why:'Every vision system starts by turning pictures into numbers.',steps:['An image is a grid of numbers; colour images have three channels.','Threshold one colour to find an object.','Find the centre of the blob you found.'],c:num('How many pixels are in a 320 × 240 image?',76800,1,'')}),
 T_('cv_ml',3,'Training a small image model',3,{needs:['cv_img'],what:'Collecting labelled photos and training a classifier that runs on a small board.',why:'A model can spot things that simple thresholds can\'t.',steps:['Collect 50 or more photos of each class, in real lighting.','Train with a free no-code tool, then export it to your board.','Test on new photos and note what it gets wrong.'],c:mc('Your model works at home but fails at school. Most likely cause?',['Different lighting and backgrounds from the training photos','The model is too fast','It needs a bigger battery'],0)})],
 bom:[['Camera module','Matches your microcontroller','cv_img']],
 build:[['Collect training photos','In the real lighting.','cv_ml']],pre:[]},
{k:'body',label:'body sensing',kw:/\b(watch|wearable|glove|health|heart|pulse|fitness|posture|sleep|breath\w*|step count\w*|pedometer)\b/i,
 topics:[
 T_('bio_sig',1,'Measuring the body: pulse and motion',3,{what:'How optical pulse sensors and accelerometers work.',why:'Good data starts with knowing what a sensor really measures.',steps:['A pulse sensor sees blood flow change the reflected light.','An accelerometer measures acceleration, including gravity.','Count peaks over 15 seconds and multiply by 4.'],c:num('You count 18 pulse peaks in 15 seconds. What is the heart rate?',72,0.5,'bpm')}),
 T_('bio_eth',5,'Privacy and safety with body data',1,{needs:['bio_sig'],what:'Consent, storing data safely, and why it isn\'t a medical device.',why:'Health data is personal and has to be protected.',steps:['Only test on people who agree, and store no names.','Keep the data on the device where you can.','Say clearly that it is not a medical device.'],c:mc('Your wearable shows a strange heart rate. What should it tell the user?',['That they are ill','That it is not a medical device, and to see a doctor if worried','Nothing'],1)})],
 bom:[['Pulse sensor and accelerometer','Small I²C modules','bio_sig']],
 build:[['Compare with a real reading','Count your pulse by hand.','bio_sig']],pre:['Volunteers have agreed; no names stored']},
{k:'structure',label:'structures and mechanisms',kw:/\b(bridge|tower|crane|lift|catapult|trebuchet|gripper|arm|frame|shelf|chair|table|mechanism|gears?|clock|lever|hoist|winch)\b/i,
 topics:[
 T_('m_moment',1,'Moments, levers and gears',3,{skip:'physics',what:'Force × distance, mechanical advantage and gear ratios.',why:'Levers and gears decide how much force your build can apply.',steps:['Moment = force × perpendicular distance from the pivot.','Mechanical advantage = load ÷ effort.','A 20-tooth gear driving a 60-tooth gear gives three times the torque.'],c:num('A 40 N force acts 0.25 m from a pivot. What is the moment?',10,0.1,'N m')}),
 T_('m_struct',1,'Strength, triangles and safety factor',2,{needs:['m_moment'],what:'Tension, compression, and why triangles make strong frames.',why:'A structure fails at its weakest joint first.',steps:['Work out which parts are in tension and which in compression.','Triangulate frames so they can\'t fold.','Design for twice the load you expect.'],c:mc('Why do frames use triangles?',['They look good','A triangle can\'t change shape unless a side changes length','They are cheaper'],1)})],
 bom:[['Frame material','Strength for twice the expected load','m_struct']],
 build:[['Load test with a safety factor','Build up slowly, stand clear.','m_struct']],pre:['Stand clear of anything under load']},
{k:'generate',label:'generating electricity',kw:/\b(wind|turbine|generator|dynamo|hydro\w*|water ?wheel|crank|pedal power)\b/i,
 topics:[
 T_('g_ind',1,'Generators and electromagnetic induction',3,{skip:'physics',what:'Moving a magnet near a coil induces a voltage.',why:'Every turbine and dynamo depends on it.',steps:['Faster movement, more turns or a stronger magnet all give more voltage.','A generator\'s output rises with rpm.','Measure the voltage at three speeds and plot it.'],c:mc('Which of these does NOT increase a generator\'s voltage?',['Spinning it faster','More turns of wire','A bigger plastic case'],2)}),
 T_('g_wind',1,'Power in moving air or water',2,{needs:['g_ind'],what:'P = ½ρAv³, and why speed matters so much.',why:'Double the flow speed and the power available rises eight times.',steps:['Air density is about 1.2 kg/m³; water is 1000 kg/m³.','Swept area is πr² of the blades.','Real turbines capture well under half of it.'],c:num('The wind speed doubles. By what factor does the power in the wind rise?',8,0.01,'×')})],
 bom:[['Generator','A low-rpm motor works as a generator','g_ind'],['Rectifier and regulator','To charge things safely','g_ind']],
 build:[['Plot voltage against rpm','Three speeds at least.','g_ind']],pre:['Blades guarded; stand out of their plane']},
{k:'motion',label:'motors and movement',kw:/\b(robot\w*|rover|car|vehicle|maze|sumo|walking|legs|motors?|servos?|moving|move|drive|boat|skateboard|scooter|fan|pump|door|blinds|conveyor)\b/i,
 topics:[
 T_('mo_dc',2,'Motors and motor drivers',3,{skip:'circuits',what:'DC motors, servos and steppers, and why a microcontroller needs a driver.',why:'A microcontroller pin can\'t power a motor; a driver can.',steps:['DC motors for speed, servos for angle, steppers for precise steps.','Use an H-bridge driver to change direction.','Check the motor\'s stall current against the driver\'s rating.'],c:mc('Why not wire a motor straight to a microcontroller pin?',['It needs far more current than a pin can give','It would spin too fast','It is against the rules'],0)})],
 bom:[['Motor driver','Rated above the motor\'s stall current','mo_dc']],
 build:[['Spin one motor from code','Both directions.','mo_dc']],pre:['Fingers clear of moving parts']}
];
const CMP={};
function compose(g){
  if(CMP[g])return CMP[g];
  const mods=MODS.filter(m=>m.kw.test(g));
  const mechOnly=/\b(bridge|catapult|trebuchet|chair|table|shelf|kite|glider|tower|paper plane|clock)\b/i.test(g)&&!/motor|electric|led|sensor|smart|arduino|automatic|light|solar|app|battery|robot/i.test(g);
  const base=GEN.make(g),pick=id=>Object.assign({},base.find(t=>t.id===id),{ai:true});
  const sci=mods.flatMap(m=>m.topics.map(t=>Object.assign({},t,{needs:t.needs||['research']})));
  const first=sci.find(t=>t.ph===1);
  let ts=[pick('req'),pick('research')];
  if(!first)ts.push(pick('physics'));
  ts.push(...sci);
  const sid=first?first.id:'physics';
  if(!mechOnly){const pw=pick('power');pw.needs=[sid];ts.push(pw,pick('code'));
    if(/balanc|hold|temperat|speed|follow|track|level|steer|stabil|robot|heat|automatic|self|line|cruise|keep/i.test(g))ts.push(pick('control'))}
  const cad=pick('cad');cad.needs=[sid];ts.push(cad);
  const test=pick('test');test.needs=['cad'];ts.push(test);
  const saf=pick('safety');saf.needs=[mechOnly?'cad':'power'];ts.push(saf);
  ts=ts.filter((t,i)=>ts.findIndex(x=>x.id===t.id)===i).sort((a,b)=>a.ph-b.ph);
  let name=g.replace(/^(i\s+(want|would like|wanna|'d like)\s+to\s+|help me\s+|can you help me\s+)?(build|make|create|design|construct)\s+/i,'').replace(/^(a|an|the|my|some)\s+/i,'').split(/\s+(that|which|so|for|to|with|using|who|where)\s+/i)[0].replace(/[.!?]+$/,'').trim();
  if(name.length>42)name=name.slice(0,40).replace(/\s+\S*$/,'')+'…';
  name=name?name.charAt(0).toUpperCase()+name.slice(1):'Your build';
  const bom=mods.flatMap(m=>m.bom).concat(mechOnly?[['Materials','Chosen from your strength calculation','cad']]:GEN.bom).filter((b,i,a)=>a.findIndex(x=>x[0]===b[0])===i).slice(0,9);
  const gb=GEN.build.filter(b=>!mechOnly||!/power|code/i.test(b[2]));
  const build=[gb[0],gb[1]].concat(mods.flatMap(m=>m.build),gb.slice(2)).filter(Boolean).filter(b=>ts.some(t=>t.id===b[2]));
  const pre=mods.flatMap(m=>m.pre).concat(GEN.pre).slice(0,6);
  return CMP[g]={name,ex:'',tools:['pid'],ph:GEN.ph,topics:ts,bom,build,pre,mods,custom:true};
}

const EXAMPLES=[['drone','A quadcopter drone'],['arm','A robot arm that sorts by colour'],['balance','A self-balancing robot'],['greenhouse','A smart greenhouse'],['rocket','A model rocket with an altimeter'],[null,'An electric skateboard','An electric skateboard that goes 15 km on one charge'],[null,'A solar boat','A solar-powered boat for the school pond'],[null,'A wind turbine','A small wind turbine that charges my phone'],[null,'A Bluetooth speaker','A Bluetooth speaker with an amplifier I design myself']];
const EXP=[['physics','Mechanics and forces'],['circuits','Circuits and Ohm\'s law'],['solder','Soldering'],['mcu','Arduino or microcontrollers'],['code','Python or C coding'],['cad','CAD and 3D printing']];
function proj(){if(!D.setup)return null;const p=UP[D.setup.pid];if(p)return p;if(D.setup.ai&&D.setup.ai.topics)return D.setup.ai;return compose(D.setup.goal)}
const route=()=>proj()?proj().topics:[];
const TI=id=>route().find(t=>t.id===id);
const isKnown=t=>!!(D.setup&&t.skip&&D.setup.exp.includes(t.skip));
const isDone=t=>!!D.done[t.id]||isKnown(t);
const ready=t=>(t.needs||[]).every(n=>!TI(n)||isDone(TI(n)));
const nowNode=()=>route().find(t=>!isDone(t)&&ready(t));
const stateOf=t=>isKnown(t)?'known':D.done[t.id]?'done':t===nowNode()?'now':ready(t)?'open':'locked';


/* ---------- live AI roadmap: Claude plans, the page validates ---------- */
const EXPKEYS=['physics','circuits','solder','mcu','code','cad'];
function libMap(){const m={};MODS.forEach(md=>md.topics.forEach(t=>{m[t.id]=t}));Object.entries(UP).forEach(([k,p])=>p.topics.forEach(t=>{m[k+'.'+t.id]=t}));return m}
function normCheck(c){const V=U.ai.V;if(!c||typeof c!=='object')return null;const q=V.str(c.q,300);if(!q)return null;
  if(c.type==='mc'||Array.isArray(c.options)){const o=V.arr(c.options,4).map(x=>V.str(x,160)).filter(Boolean);const a=Math.round(V.num(c.answer,0,9)??-1);return o.length>=2&&a>=0&&a<o.length?mc(q,o,a):null}
  const a=V.num(c.answer);if(a===null)return null;let tol=V.num(c.tolerance,0,1e9);if(!tol)tol=Math.max(Math.abs(a)*0.02,0.01);return num(q,a,tol,V.str(c.unit,12)||'')}
function normAI(r,goal){const V=U.ai.V;if(!r||typeof r!=='object')throw {code:'invalid_json'};
  const ph=V.arr(r.phases,8).map(x=>V.str(x,40)).filter(Boolean);if(ph.length<2)throw {code:'invalid_json'};
  const LIB=libMap(),seen=new Set();
  let ts=V.arr(r.topics,24).map(t=>{if(!t||typeof t!=='object')return null;const id=V.id(t.id);if(!id||seen.has(id))return null;
    const base={id,ph:Math.min(ph.length-1,Math.max(0,Math.round(V.num(t.phase,0,20)??0))),needs:V.arr(t.needs,8).map(V.id).filter(Boolean),h:Math.round(V.num(t.hours,1,12)??2),skip:V.pick(t.skip_if,EXPKEYS),tool:V.pick(t.sim,['force','circuit','energy','waves','proj'])};
    const lib=typeof t.library_id==='string'&&LIB[t.library_id];
    if(lib){seen.add(id);return Object.assign(base,{t:lib.t,what:lib.what,why:V.str(t.why)||lib.why,steps:lib.steps,c:lib.c,lib:t.library_id,tool:base.tool||lib.tool||null,skip:base.skip||lib.skip||null})}
    const title=V.str(t.title,90),what=V.str(t.what),c=normCheck(t.check);let steps=V.arr(t.steps,5).map(x=>V.str(x,260)).filter(Boolean);
    if(!title||!what||!steps.length||!c)return null;while(steps.length<3)steps.push('Explain it out loud in your own words, as if teaching a friend.');seen.add(id);
    return Object.assign(base,{t:title,what,why:V.str(t.why)||'',steps:steps.slice(0,3),c,ai:true})}).filter(Boolean);
  if(ts.length<4)throw {code:'invalid_json'};
  const {fixes}=U.ai.validateGraph(ts);ts=ts.map((t,i)=>[t,i]).sort((a,b)=>a[0].ph-b[0].ph||a[1]-b[1]).map(x=>x[0]);
  const ids=new Set(ts.map(t=>t.id)),tid=x=>{const i=V.id(x);return ids.has(i)?i:ts[0].id};
  const bom=V.arr(r.parts,9).map(x=>x&&[V.str(x.part,70),V.str(x.spec,140)||'',tid(x.topic)]).filter(x=>x&&x[0]);
  const build=V.arr(r.build,8).map(x=>x&&[V.str(x.step,90),V.str(x.detail,160)||'',tid(x.topic)]).filter(x=>x&&x[0]);
  const pre=V.arr(r.safety,6).map(x=>V.str(x,140)).filter(Boolean);const sup=V.str(r.supervision,200);if(sup)pre.push(sup);
  return {name:V.str(r.name,50)||goal,summary:V.str(r.summary,240)||'',ex:'',tools:['pid'],ph,topics:ts,bom:bom.length?bom:GEN.bom,build:build.length?build:GEN.build,pre:pre.length?pre:GEN.pre,mods:[],live:true,fixes}}
function aiPrompt(goal,weeks,exp){const LIB=libMap();
  return `You are the planning engine of UNLOCK, an AI mentor that teaches students the science and engineering behind anything they want to build. Plan a step-by-step LEARNING roadmap for this build.

Build: "${goal.slice(0,400)}"
Time available: ${weeks} weeks
Already confident in: ${exp.length?exp.map(k=>(EXP.find(e=>e[0]===k)||[k,k])[1]).join(', '):'nothing listed'}

Reviewed module library (id | title). Reuse a module whenever it genuinely fits by setting "library_id" to its exact id. Only draft a new topic when nothing fits. Never invent a library_id.
${Object.entries(LIB).map(([k,t])=>k+' | '+t.t).join('\n')}

Rules:
- 8 to 18 topics in 3 to 7 phases, in a sensible order (for example: plan, the science, electronics, code and control, making it, testing).
- Each topic: what it is, why THIS build needs it, exactly 3 concrete steps, and one check question with a single correct answer that can be marked automatically. Prefer numeric checks with realistic numbers from this build, with answer and tolerance. Double-check the maths.
- "needs" lists ids of topics that must come first. No cycles.
- If the student said they already know a topic's area, set "skip_if" to one of: physics, circuits, solder, mcu, code, cad. Otherwise null.
- "sim" links a topic to one simulation only if it truly fits: force, circuit, energy, waves, proj. Otherwise null.
- Parts: 4 to 9 parts, each with the spec to look for and the topic id where it is learned. No brand names, no prices.
- Build steps: 4 to 8, each linked to a topic id.
- Safety: 3 to 6 short checks before every test. If the build involves mains electricity, heat, chemicals, pressure, lithium batteries, flight or fast-moving parts, say what supervision is needed in "supervision".
- If the request is dangerous or not a real build (weapons, explosives, harming people), return {"refuse":"short reason"} instead.
- Plain English for students. Never state manufacturer specifications as fact.

Reply with only JSON in this shape:
{"name":"short name","summary":"one sentence","phases":["Plan","..."],
 "topics":[{"id":"short-id","library_id":null,"phase":0,"title":"...","hours":2,"needs":[],"what":"...","why":"...","steps":["...","...","..."],
   "check":{"type":"num","q":"...","answer":12.5,"tolerance":0.2,"unit":"N"},"skip_if":null,"sim":null}],
 "parts":[{"part":"...","spec":"...","topic":"short-id"}],
 "build":[{"step":"...","detail":"...","topic":"short-id"}],
 "safety":["..."],"supervision":"..."}
A multiple-choice check looks like {"type":"mc","q":"...","options":["...","...","..."],"answer":1}.`}
async function aiRoadmap(goal,weeks,exp,onProgress){
  const r=await U.ai.json(aiPrompt(goal,weeks,exp),{onText:({text})=>onProgress&&onProgress(text.length)});
  if(r&&r.refuse)throw {code:'refused',message:String(r.refuse)};
  return normAI(r,goal)}
function logLine(log,l){const d=document.createElement('div');d.innerHTML='<span class="think"><i></i><i></i><i></i></span>';const s=document.createElement('span');s.textContent=l;d.appendChild(s);log.appendChild(d);
  return {set:t=>{s.textContent=t},done:t=>{if(t)s.textContent=t;const k=d.querySelector('.think');if(k)k.replaceWith(Object.assign(document.createElement('b'),{className:'ok',textContent:'✓'}))},fail:t=>{if(t)s.textContent=t;const k=d.querySelector('.think');if(k)k.replaceWith(Object.assign(document.createElement('b'),{className:'warnmark',textContent:'!'}))}}}

{const f=$('#dSetup');const bd=document.createElement('span');bd.setAttribute('data-ai-badge','');f.prepend(bd);const mh=$('.dmentor .mhead');if(mh){const b2=document.createElement('span');b2.setAttribute('data-ai-badge','');b2.style.marginLeft='auto';mh.appendChild(b2)}U.ai.paint()}
$('#dExp').innerHTML=EXP.map(([k,l])=>`<label class="chip"><input type="checkbox" value="${k}"> ${esc(l)}</label>`).join('');
$('#dEx').innerHTML=EXAMPLES.map(([k,l,g])=>`<button type="button" class="chip" data-ex="${k||''}" data-goal="${esc(g||'')}">${esc(l)}</button>`).join('');
$('#dEx').onclick=e=>{const b=e.target.closest('[data-ex]');if(!b)return;$('#dGoal').value=b.dataset.ex?UP[b.dataset.ex].ex:b.dataset.goal;$('#dGoal').focus()};
$('#dSetup').onsubmit=async e=>{e.preventDefault();
  const goal=$('#dGoal').value.trim();if(!goal){$('#dGoal').focus();return}
  const pid=Object.keys(UP).find(k=>UP[k].kw.test(goal))||null;const weeks=+$('#dWeeks').value,exp=$$('#dExp input:checked').map(i=>i.value);
  D.setup={goal,pid,weeks,exp};D.done={};D.open=null;D.seen={};D.det={};D.chat=[];D.bchk={};dsave();
  $('#dSetupCard').hidden=true;const log=$('#dBuild');log.hidden=false;log.innerHTML='';
  if(!pid){const ln=logLine(log,`Understanding your goal: "${goal}"`);const live=await U.ai.get();
    if(live){ln.set('Asking Claude to plan it, using the reviewed module library…');
      try{const ai=await aiRoadmap(goal,weeks,exp,n=>ln.set(`Claude is writing your roadmap… ${n.toLocaleString()} characters so far`));D.setup.ai=ai;dsave();ln.done(`Claude planned ${ai.topics.length} steps in ${ai.ph.length} stages`)}
      catch(err){ln.fail(err&&err.code==='refused'?'Claude would not plan this build: '+(err.message||'it may be unsafe')+'. Showing a general plan instead.':U.ai.why(err)+' Using the offline planner instead.')}}
    else ln.done('Planning with the offline engine (Claude is not connected here)');
    await sleep(300)}
  const p=proj(),n=p.topics.length,k=p.topics.filter(isKnown).length;
  if(p.live){const lib=p.topics.filter(t=>!t.ai).length,dr=n-lib;const L=[`Matched ${lib} step${lib===1?'':'s'} to reviewed library modules`,`${dr} step${dr===1?' is an AI draft':'s are AI drafts'}, labelled for teacher review`,`Checked every prerequisite: ${p.fixes.length?p.fixes.length+' problem'+(p.fixes.length===1?'':'s')+' fixed':'no loops or missing links'}`,`Skipping ${k} topic${k===1?'':'s'} you already know`,'Adding a parts list, build steps and safety checks'];
    for(const l of L){const x=logLine(log,l);await sleep(420);x.done()}
    await sleep(300);log.hidden=true;drawDrone(true);mentor(`Here's your roadmap for ${p.name.toLowerCase()}. ${p.summary?p.summary+' ':''}${nowNode()?`Start with ${nowNode().t.toLowerCase()}: ${nowNode().steps[0]}`:''}`);return}
  const lines=[...(pid?[`Understanding your goal: "${goal}"`]:[]),pid?`Matched it to a reviewed ${p.name.toLowerCase()} roadmap: ${p.ph.length} stages of learning`:(p.mods.length?`Spotted ${p.mods.map(m=>m.label).join(', ')}`:'No close match in the module library, so drafting general steps'),...(pid?[]:[`Pulling ${p.topics.filter(t=>!t.ai).length} reviewed modules from the library; ${p.topics.filter(t=>t.ai).length} steps are AI drafts, marked for review`]),`Skipping ${k} topic${k===1?'':'s'} you already know`,`Ordering ${n-k} topics so each one builds on the last`,'Adding detailed steps and a related topic to every stage, plus a parts list'];
  for(const l of lines){const d=document.createElement('div');d.innerHTML='<span class="think"><i></i><i></i><i></i></span>';const s=document.createElement('span');s.textContent=l;d.appendChild(s);log.appendChild(d);await sleep(700);d.querySelector('.think').replaceWith(Object.assign(document.createElement('b'),{className:'ok',textContent:'✓'}))}
  await sleep(350);log.hidden=true;drawDrone(true);
  mentor(`Here's your roadmap for ${p.name.toLowerCase()}. ${nowNode()?`Start with ${nowNode().t.toLowerCase()}: ${nowNode().steps[0]}`:''}`);
};
function drawDrone(fresh){
  const has=!!D.setup;$('#dSetupCard').hidden=has;$('#dMain').hidden=!has;if(!has)return;
  const p=proj(),r=route(),done=r.filter(isDone).length,left=r.filter(t=>!isDone(t)).reduce((a,t)=>a+t.h,0);
  $('#dName').textContent=p.name.charAt(0).toUpperCase()+p.name.slice(1);$('#dGoalTxt').textContent=`You asked: "${D.setup.goal}"`;
  $('#dSum').innerHTML=`<div class="dstat"><b>${done} of ${r.length}</b><span>steps done</span></div><div class="dstat"><b>${left} h</b><span>of learning left</span></div><div class="dstat"><b>${Math.ceil(left/Math.max(1,D.setup.weeks))} h</b><span>a week for ${D.setup.weeks} weeks</span></div>`;
  $('#dBar i').style.width=(done/r.length*100)+'%';
  let html='',k=0,pn=0;
  p.ph.forEach((ph,pi)=>{const ts=r.filter(t=>t.ph===pi);if(!ts.length)return;
    html+=`<div class="dphase"><h3><span>${++pn}</span>${esc(ph)}</h3><div class="dnodes">${ts.map(t=>{const s=stateOf(t);const need=(t.needs||[]).map(TI).filter(x=>x&&!isDone(x))[0];return `<button class="dnode ${s}${D.open===t.id?' sel':''}" data-id="${t.id}" style="--i:${k++}"><i>${s==='done'||s==='known'?'✓':''}</i><span><b>${esc(t.t)}${t.ai?' <em class="aitag">AI draft</em>':''}</b><small>${s==='known'?'You know this already':s==='done'?'Done':s==='now'?'Next up':s==='locked'?'After '+esc(need?need.t:'earlier steps'):'Ready when you are'}, ${t.h} h</small></span></button>`}).join('')}</div></div>`});
  const map=$('#dMap');map.innerHTML=html;map.classList.toggle('fresh',!!fresh);
  if(!D.open||!TI(D.open))D.open=(nowNode()||r[r.length-1]).id;
  openNode(D.open,false);
}
$('#dMap').onclick=e=>{const b=e.target.closest('.dnode');if(!b)return;openNode(b.dataset.id,true)};
async function openNode(id,scroll){
  const t=TI(id);if(!t)return;D.open=id;dsave();$$('#dMap .dnode').forEach(b=>b.classList.toggle('sel',b.dataset.id===id));
  const s=stateOf(t),pane=$('#dPane'),p=proj(),r=related(t),det=DET[(D.setup.pid||'x')+'.'+t.id]||(D.det||{})[(D.setup.pid||'x')+'.'+t.id];
  pane.innerHTML=`<div class="row" style="justify-content:space-between"><span class="row" style="gap:6px"><span class="tag">${esc(p.ph[t.ph])}</span>${t.ai?'<span class="tag aid" title="Drafted by the AI for your goal. A teacher has not reviewed it yet.">AI draft, unreviewed</span>':'<span class="tag rev" title="From the reviewed module library">Reviewed module</span>'}</span><span class="note">About ${t.h} hours</span></div>
   <h2 class="dtitle">${esc(t.t)}</h2><p>${esc(t.what)}</p>
   <div class="box"><h4>Why your build needs it</h4><p class="small">${esc(t.why)}</p></div>
   ${s==='locked'?`<div class="box real"><h4>Learn this first</h4><p class="small">${(t.needs||[]).map(TI).filter(x=>x&&!isDone(x)).map(x=>`<a href="#uni" data-go="${x.id}">${esc(x.t)}</a>`).join(', ')}</p></div>`:''}
   <ol class="dsteps" id="dSteps">${t.steps.map((x,i)=>{const m=/^(.{3,38}?):\s+(.*)$/.exec(x)||/^(\S+)\s+(.*)$/.exec(x)||[0,x,''];return `<li class="k${i%3}${/never|always|safety|smoke|props off|teacher|supervis/i.test(x)?' warn':''}" style="--i:${i}"><span class="n">${i+1}</span><div><p class="do"><b class="act">${esc(m[1])}</b> ${hi(m[2])}</p><p class="dd">${det?hi(det[i]||''):''}</p></div></li>`}).join('')}</ol>
   <p class="note" id="dDetNote">${det?'':'Short version shown. Detailed instructions load when Claude is connected.'}</p>
   <a class="reltopic" href="${r.href}" ${r.attr}><span class="eqn2">${esc(r.eq)}</span><span class="rt"><small>Related engineering topic</small><b>${esc(r.title)}</b><span>${esc(r.sub)}</span></span><span class="go">Learn it <span aria-hidden="true">→</span></span></a>
   <div class="donebar"><button class="btn" id="dDone" ${s==='locked'||D.done[t.id]?'disabled':''}>${D.done[t.id]?'Step done':s==='locked'?'Finish the earlier steps first':'Mark this step done'}</button><p class="fb ${isDone(t)?'ok':''}" id="dFb" aria-live="polite">${isKnown(t)?'Skipped because you said you know this.':D.done[t.id]?'Done. This step counts towards your build.':''}</p></div>`;
  if(U.engDeeper)U.engDeeper(t.t+' '+t.what+' '+(t.why||''),pane);
  if(!det){const got=await detail(t,p);if(D.open===id&&got){$$('#dSteps .dd').forEach((e,i)=>e.innerHTML=hi(got[i]||''));$('#dDetNote').innerHTML='<span class="tag aid">AI detail, unreviewed</span> Written by Claude for your build. Check anything important with your supervisor.'}}
  if(scroll&&innerWidth<900)pane.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});
}
/* colour for the things a builder must not miss: quantities, formulas, safety words */
function hi(x){return esc(x).replace(/\b(never|always|props off|smoke stopper|with a teacher|supervisor|unplug)\b/gi,'<mark class="w">$1</mark>')
  .replace(/(\d[\d.,]*\s?(?:%|°|N m|m\/s²|m\/s|rpm|mAh|Ah|kg|mm|cm|KV|Hz|AWG|microseconds|inches|N|V|A|W|g|m|s|h|S|C)(?![A-Za-z])|[A-Za-zα]+ = [^.,;:<]{1,30}?(?=\s(?:to|and|for|so|then|with|is)\s|[.,;:]|$))/g,'<mark>$1</mark>')}
/* every step points at one built-in topic to learn: the step's own tool, or the closest match by subject */
const REL=[[/\bpid\b|control|feedback|stabil|self-balanc|tuning/i,'pid'],[/torque|moment|lever|kinemat|gear|centre of|stabilit|frame|structure|beam|linkage|joint/i,'moments'],[/radio|wave|signal|sound|ultrason|frequency|wireless|bluetooth|antenna|gps|telemetry/i,'waves'],[/rocket|launch|trajector|projectile|parachute|altitude|recovery/i,'proj'],[/volt|current|ohm|circuit|batter|lipo|wir|solder|\besc|motor|sensor|led|power|controller|microcontroller|arduino|firmware|code|pump|relay|gyro|fusion/i,'circuit'],[/energy|speed|efficien|solar|heat|work done|drag/i,'energy']];
function related(t){const k=t.tool||(REL.find(([re])=>re.test(t.t+' '+t.what))||[0,'force'])[1];
  if(k==='pid'||k==='thrust')return{href:'#uni-lab',attr:`data-tool="${k}"`,eq:k==='pid'?'P · I · D':'T ÷ W',title:k==='pid'?'PID control':'Thrust and flight time',sub:'Practise it in the engineering lab'};
  const sm=(U.SIMS||[]).find(x=>x.id===k)||{id:'force',title:'Force and acceleration',eq:'F = ma'};
  return{href:'#sims',attr:`data-sim-open="${sm.id}"`,eq:sm.eq,title:sm.title,sub:'Learn it with a hands-on simulation'}}
/* detailed how-to for each step: written by the team for the drone, asked from Claude (once, then saved) for everything else */
async function detail(t,p){const key=(D.setup.pid||'x')+'.'+t.id;D.det=D.det||{};if(D.det[key])return D.det[key];
  try{const r=await U.ai.json(`A student is building: "${String(D.setup.goal).slice(0,300)}". They are on the learning step "${t.t}" (${t.what}).
Expand each numbered step below into detailed how-to instructions for a beginner: 2 to 3 sentences each saying exactly what to do, what to use, and how they will know it worked. Use realistic numbers. Plain English. If a step involves heat, sharp tools, mains power, lithium batteries, spinning parts or chemicals, say it must be done with a supervisor. Do not state manufacturer specifications as fact.
${t.steps.map((x,i)=>(i+1)+'. '+x).join('\n')}
Reply with only JSON: {"details":["...","...","..."]} with exactly ${t.steps.length} items in the same order.`);
    const a=U.ai.V.arr(r&&r.details,6).map(x=>U.ai.V.str(x,520)).filter(Boolean);if(a.length>=t.steps.length){D.det[key]=a;dsave();return a}}catch(e){}
  return null}
function typeInto(el,text){return new Promise(res=>{if(RM){el.textContent=text;return res()}let i=0;const iv=setInterval(()=>{i+=3;el.textContent=text.slice(0,i);if(i>=text.length){clearInterval(iv);res()}},12)})}
$('#dPane').addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();openNode(g.dataset.go,true);return}
  const tl=e.target.closest('[data-tool]');if(tl){D.tab=tl.dataset.tool;dsave();return}
  if(e.target.id==='dDone'){const t=TI(D.open);if(t)pass(t,true,'Done. This step counts towards your build.')}
});
function pass(t,ok,msg){const fb=$('#dFb');fb.className='fb '+(ok?'ok':'no');fb.textContent=msg;
  if(!ok)return;const first=!D.done[t.id];D.done[t.id]=true;dsave();
  if(first){const nx=nowNode();toast(nx?`Unlocked: ${nx.t}`:'Roadmap complete');setTimeout(()=>{if(nx)D.open=nx.id;drawDrone()},900);mentor(nx?`Nice work on ${t.t.toLowerCase()}. Next: ${nx.t.toLowerCase()}. ${nx.steps[0]}`:'That\'s every step. Open the build guide for the final checklist.')}}
$('#dReset').onclick=()=>{D.setup=null;dsave();$('#dSetupCard').hidden=false;$('#dMain').hidden=true;$('#dGoal').value='';scrollTo(0,0)};
U.inits.uni=()=>{D.track='university';dsave();drawDrone();drawChat()};

/* mentor chat */
function drawChat(){const b=$('#dChat');b.innerHTML='';if(!D.chat.length)D.chat=[['ai','Hi! Tell me anything you want to build and I\'ll tell you exactly what to learn, one step at a time. Ask me anything, or pick a question below.']];D.chat.forEach(([w,x,c])=>{const m=msgEl(w,w==='ai'?'':x,c);b.appendChild(m);if(w==='ai')renderAiMsg(m,x)});b.scrollTop=b.scrollHeight}
function msgEl(w,x,c=''){const d=document.createElement('div');d.className=`msg ${w} ${c}`;const s=document.createElement('span');s.className='who';s.textContent=w==='ai'?'Mentor':'You';d.appendChild(s);d.appendChild(document.createTextNode(x));return d}
async function mentor(text,cls=''){const b=$('#dChat');if(!b)return;const th=document.createElement('div');th.className='msg ai';th.innerHTML='<span class="think"><i></i><i></i><i></i></span>';b.appendChild(th);b.scrollTop=b.scrollHeight;await sleep(700);th.remove();
  const d=msgEl('ai','',cls);b.appendChild(d);const tn=d.lastChild;await new Promise(r=>{if(RM){tn.textContent=text;return r()}let i=0;const iv=setInterval(()=>{i+=3;tn.textContent=text.slice(0,i);b.scrollTop=b.scrollHeight;if(i>=text.length){clearInterval(iv);r()}},14)});
  D.chat.push(['ai',text,cls]);if(D.chat.length>30)D.chat.shift();dsave()}

function levelSplit(text){const m=/^\s*\[(Level\s*\d[^\]]{0,40})\]\s*/i.exec(text);return m?[m[1],text.slice(m[0].length)]:[null,text]}
function renderAiMsg(d,text){const [lv,body]=levelSplit(text);let chip=d.querySelector('.lvl');if(lv){if(!chip){chip=document.createElement('em');chip.className='lvl';d.insertBefore(chip,d.childNodes[1]||null)}chip.textContent=lv}d.lastChild.textContent=body}
function mentorTurns(q){const p=proj(),r=route(),n=nowNode(),o=TI(D.open);
  const RULES=`You are the UNLOCK build mentor, talking with a student who is building: "${D.setup?D.setup.goal.slice(0,300):'something'}" (${p?p.name:''}).
Roadmap steps done: ${r.filter(isDone).map(t=>t.t).join('; ')||'none yet'}.
Next step: ${n?n.t+' (plan: '+n.steps.join(' / ')+')':'roadmap finished, now building'}.
Step they have open: ${o?o.t:'none'}.
Help them with progressive assistance. Choose the LOWEST level that will genuinely help and label it at the very start of your reply, like [Level 1 · Hint]:
Level 1 · Hint: a guiding question or small clue. Level 2 · Direction: suggest an approach without solving it. Level 3 · Concept: explain the principle and fix misconceptions. Level 4 · Example: a worked example with DIFFERENT numbers. Level 5 · Explanation: the full explanation, then one new question to check they can do it alone.
Go up a level when they say they are still stuck or have clearly tried; if they just want a fact, answering directly at level 3 is fine. Never just give the answer to the roadmap's own check question.
Under 120 words, plain text, no markdown. Say when you are unsure and suggest how to verify. For lithium batteries, mains power, heat, chemicals, flight or fast-moving parts, remind them about supervision. Refuse anything dangerous (weapons, explosives, defeating safety devices).`;
  const hist=D.chat.slice(-9,-1).filter(m=>m[1]).map(([w,x])=>({role:w==='me'?'user':'assistant',content:String(x).slice(0,1500)}));
  return [{role:'user',content:RULES},...hist,{role:'user',content:q}]}
function dreply(q){const n=nowNode(),p=proj();
  if(/puff|swell|smok|fire|burn|spark|mains|shock/i.test(q))return['Stop and stay safe. Switch off and unplug only if you can do it without touching anything hot or wet, move away, and tell a teacher straight away. Anything with mains power, heat or a damaged battery needs a teacher\'s sign-off.','safety'];
  if(/just tell|give me the answer|answer is/i.test(q))return['I\'ll get you there, but you\'ll remember it far better if you work it out. Look at step 2 of the plan on the right. Which numbers does it ask you to combine?'];
  if(/wobbl|oscillat|shak|jitter|overshoot/i.test(q))return['Fast wobbles usually mean too much P or too little D. A slow lean that never corrects is often missing I. Try those exact cases in the PID tuner, then change one thing at a time on the real build.'];
  if(/flip|tips? over/i.test(q))return['A flip the moment it starts is usually something wired or set backwards: motor order, spin direction, or a sensor mounted the wrong way round. Check each one with the power limited, or the props off.'];
  if(/how long|flight time|battery|mah|range|charge/i.test(q))return['Run time ≈ usable battery capacity ÷ average current. Use only about 80% of the capacity. A bigger battery adds weight, so it\'s always a trade-off. For drones, try it in the thrust calculator.'];
  if(/buy|part|shop|cost|which motor/i.test(q))return['I won\'t pick a shop, but the build guide lists every part with the specs to look for, and each one links to the step that explains it. Match the specs first, then compare prices with your teacher.'];
  if(/new|different|instead|change.*project|build something else/i.test(q))return['Sure. Press "Start a new build" above and describe anything: a robot, a vehicle, a gadget, a machine. I\'ll make a fresh roadmap for it.'];
  if(/next|what.*learn|where.*start|what now|stuck/i.test(q))return[n?`Next up: ${n.t}. 1) ${n.steps[0]} 2) ${n.steps[1]} 3) ${n.steps[2]}`:'You\'ve finished the roadmap. Head to the build guide.'];
  return[n?`Good question. For your ${p.name.toLowerCase()}, it connects to ${n.t.toLowerCase()}, your next step. Start here: ${n.steps[0]}`:'Good question. Check the build guide, then ask me about any step.']}
$('#dForm').onsubmit=async e=>{e.preventDefault();const q=$('#dIn').value.trim();if(!q)return;$('#dIn').value='';const b=$('#dChat');b.appendChild(msgEl('me',q));D.chat.push(['me',q]);b.scrollTop=b.scrollHeight;
  if(U.engSuggest)U.engSuggest(q,b,proj()?proj().name:'');
  if(U.ai.state()==='live'){const d=msgEl('ai','');b.appendChild(d);d.lastChild.textContent='Thinking…';b.scrollTop=b.scrollHeight;$('#dForm button').disabled=true;
    try{const {text}=await U.ai.text(mentorTurns(q),{cache:false,modelTier:'quick',onText:({text})=>{renderAiMsg(d,text);b.scrollTop=b.scrollHeight}});renderAiMsg(d,text);D.chat.push(['ai',text]);if(D.chat.length>30)D.chat.shift();dsave();$('#dForm button').disabled=false;return}
    catch(err){d.remove();$('#dForm button').disabled=false;if(err&&err.code==='rate_limited'){mentor(U.ai.why(err));return}}}
  const [a,c]=dreply(q);mentor(a,c)};
$('#dQuick').innerHTML=['What should I learn next?','It wobbles when I test it','How long will the battery last?','Which parts do I need?','My battery looks puffy'].map(q=>`<button class="chip" type="button">${q}</button>`).join('');
$('#dQuick').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;$('#dIn').value=b.textContent;$('#dForm').requestSubmit()};


/* home: university card types a goal, then its roadmap appears */
{const ex=['drone','arm','rocket','greenhouse','balance'];let k=0;const tt=$('#tcType'),road=$('#tcRoad');
 const show=async()=>{const p=UP[ex[k%ex.length]];k++;const words=p.name.toLowerCase().replace(/^(.)/,m=>m);const target=(/^[aeiou]/.test(words)?'an ':'a ')+words;
  if(RM){tt.textContent=target}else{for(let i=tt.textContent.length;i>=0;i--){tt.textContent=tt.textContent.slice(0,i);await sleep(18)}for(let i=1;i<=target.length;i++){tt.textContent=target.slice(0,i);await sleep(45)}}
  road.innerHTML=p.topics.slice(0,5).map((t,i)=>`<li style="--i:${i}">${esc(t.t)}</li>`).join('')+`<li style="--i:5">…then ${p.topics.length-5} more steps and a parts list</li>`};
 show();setInterval(()=>{if(!$('#v-home').hidden&&!document.hidden)show()},7000);}
/* ======================= ENGINEERING LAB: thrust calculator + PID tuner ======================= */
function setTab(t){D.tab=t;dsave();$$('#labTabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));$('#tabThrust').hidden=t!=='thrust';$('#tabPid').hidden=t!=='pid';if(t==='pid')pidDraw();else calc()}
$('#labTabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab)};
const CF=[['w','All-up weight',250,3000,10,'g'],['t','Max thrust per motor',300,3000,10,'g'],['mah','Battery capacity',450,10000,50,'mAh'],['amp','Max current per motor',8,60,1,'A']];
$('#cSliders').innerHTML=CF.map(([k,l,a,b,s,u])=>`<div class="sl"><div class="top"><label for="c_${k}">${l}</label><output id="o_${k}"></output></div><input type="range" id="c_${k}" min="${a}" max="${b}" step="${s}" data-k="${k}" data-u="${u}"></div>`).join('')+`<div class="sl"><div class="top"><span>Motors</span></div><div class="row" id="cN" role="group" aria-label="Number of motors">${[4,6,8].map(n=>`<button class="chip" data-n="${n}">${n}</button>`).join('')}</div></div>`;
$('#cSliders').addEventListener('input',e=>{const k=e.target.dataset.k;if(k){D.calc[k]=+e.target.value;dsave();calc()}});
$('#cN').onclick=e=>{const b=e.target.closest('[data-n]');if(b){D.calc.n=+b.dataset.n;dsave();calc()}};
$('#cPresets').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;Object.assign(D.calc,{race:{w:650,n:4,t:1500,mah:1300,amp:40},cam:{w:1400,n:4,t:1100,mah:4000,amp:25},heavy:{w:2600,n:4,t:600,mah:5000,amp:18}}[b.dataset.p]);dsave();calc()};
function calc(){const c=D.calc;CF.forEach(([k])=>{$('#c_'+k).value=c[k];$('#o_'+k).textContent=c[k]+' '+$('#c_'+k).dataset.u});$$('#cN .chip').forEach(b=>b.classList.toggle('on',+b.dataset.n===c.n));
  const tot=c.n*c.t,tw=tot/c.w,frac=Math.min(1,1/tw),thr=Math.sqrt(frac)*100,hi=c.n*c.amp*Math.pow(frac,1.5),mins=tw<1?0:c.mah/1000*0.8/hi*60;
  const v=tw<1?['Won\'t lift off','The motors can\'t make enough thrust to beat the weight.','no']:tw<1.6?['Barely flies','It can hover, but has almost no spare thrust for wind or recovery.','no']:tw<2.5?['Stable and calm','Good for camera and mapping drones.','ok']:tw<5?['Agile','Plenty of spare thrust for quick moves.','ok']:['Racing power','Huge spare thrust. Fast, but hungry for current.','ok'];
  $('#cOut').innerHTML=`<div class="big"><b>${fmt(tw,2)}</b><span>thrust-to-weight ratio</span></div><div class="cv ${v[2]}"><b>${v[0]}</b><span>${v[1]}</span></div>
   <div class="cgrid"><div><b>${tw<1?'–':Math.round(thr)+'%'}</b><span>hover throttle</span></div><div><b>${tw<1?'–':fmt(hi,1)+' A'}</b><span>hover current</span></div><div><b>${tw<1?'–':fmt(mins,1)+' min'}</b><span>flight time, about</span></div></div>
   <div class="bars"><div><span>Total max thrust</span><i style="--w:${Math.min(100,tot/Math.max(tot,c.w)*100)}%"></i><b>${tot} g</b></div><div class="wt"><span>Weight</span><i style="--w:${Math.min(100,c.w/Math.max(tot,c.w)*100)}%"></i><b>${c.w} g</b></div></div>`;
  const q=$('#cDrone');q.classList.toggle('fly',tw>=1);q.style.setProperty('--lift',tw<1?'0px':Math.min(70,20+tw*10)+'px');
}
/* PID tuner */
const PP=$('#pSliders');const PF=[['kp','P (proportional)',0,40,0.5],['ki','I (integral)',0,20,0.5],['kd','D (derivative)',0,10,0.1]];
PP.innerHTML=PF.map(([k,l,a,b,s])=>`<div class="sl"><div class="top"><label for="p_${k}">${l}</label><output id="po_${k}"></output></div><input type="range" id="p_${k}" min="${a}" max="${b}" step="${s}" data-k="${k}"></div>`).join('');
PP.addEventListener('input',e=>{const k=e.target.dataset.k;if(k){D.pid[k]=+e.target.value;dsave();pidDraw()}});
$('#pPresets').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;D.pid={low:{kp:4,ki:0,kd:2},osc:{kp:34,ki:0,kd:0.4},good:{kp:20,ki:8,kd:5.5}}[b.dataset.p];dsave();pidDraw()};
function pidSim(){const {kp,ki,kd}=D.pid;const dt=0.004,T=4;let th=0,om=0,ui=0,ua=0,prev=0;const out=[];
  for(let i=0,t=0;t<=T;i++,t=i*dt){const sp=t>=0.2?30:0;const gust=t>=2.2?-60:0;const e=sp-th;ui+=e*dt;ui=Math.max(-40,Math.min(40,ui));
    const u=Math.max(-900,Math.min(900,kp*e+ki*ui-kd*om));ua+=(u-ua)*dt/0.035;
    const al=ua*1.0+gust-0.8*om;om+=al*dt;th+=om*dt;if(i%5===0)out.push([t,th,sp])}
  return out}
function pidMetrics(d){const pre=d.filter(p=>p[0]>=0.2&&p[0]<2.2);const peak=Math.max(...pre.map(p=>p[1]));const os=Math.max(0,(peak-30)/30*100);
  let settle=null;for(let i=pre.length-1;i>=0;i--){if(Math.abs(pre[i][1]-30)>1.5){settle=i===pre.length-1?null:pre[i+1][0]-0.2;break}if(i===0)settle=0}
  const end=d.filter(p=>p[0]>3.6);const err=end.reduce((a,p)=>a+(30-p[1]),0)/end.length;return{os,settle,err}}
let pData=[],pRaf=0,pT0=0;
function pidDraw(){PF.forEach(([k])=>{$('#p_'+k).value=D.pid[k];$('#po_'+k).textContent=fmt(D.pid[k],k==='kd'?1:1)});
  pData=pidSim();const m=pidMetrics(pData);const s=$('#pSvg');const W=s.clientWidth||700,H=s.clientHeight||320;const L=44,R=12,Tp=16,B=34;
  const x=t=>L+t/4*(W-L-R),y=v=>Tp+(1-(v+10)/60)*(H-Tp-B);
  const line=pData.map((p,i)=>(i?'L':'M')+x(p[0]).toFixed(1)+' '+Math.max(-400,Math.min(H+400,y(p[1]))).toFixed(1)).join(' ');
  s.innerHTML=`<rect x="${x(2.2)}" y="${Tp}" width="${x(4)-x(2.2)}" height="${H-Tp-B}" fill="#f0a173" opacity=".1"/><text x="${x(2.2)+8}" y="${Tp+16}" font-size="12.5" fill="#9c4a1f" font-family="Figtree">Wind gust</text>
   ${[0,10,20,30,40,50].map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#d3e0d3"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="#4c6359" font-family="Figtree">${v}°</text>`).join('')}
   ${[0,1,2,3,4].map(t=>`<text x="${x(t)}" y="${H-12}" text-anchor="middle" font-size="12" fill="#4c6359" font-family="Figtree">${t} s</text>`).join('')}
   <path d="M${x(0)} ${y(0)} H${x(0.2)} V${y(30)} H${x(4)}" fill="none" stroke="#a8822c" stroke-width="2" stroke-dasharray="6 5"/>
   <path d="${line}" fill="none" stroke="#1d4a3a" stroke-width="3" stroke-linejoin="round"/><line id="pCur" y1="${Tp}" y2="${H-B}" stroke="#2f6b54" stroke-width="1.5" opacity=".5"/>`;
  const verdict=m.os>40?['Too wobbly','Big overshoot. Lower P or raise D.','no']:m.settle===null?['Never settles','It keeps oscillating. Lower P and raise D.','no']:Math.abs(m.err)>2?['Leans in the wind','A steady error after the gust. Add some I.','no']:m.settle>1.2?['Too slow','It gets there, but slowly. Raise P.','no']:['Well tuned','Fast, little overshoot, and it holds against the gust.','ok'];
  $('#pOut').innerHTML=`<div class="cgrid"><div><b>${fmt(m.os,0)}%</b><span>overshoot</span></div><div><b>${m.settle===null?'never':fmt(m.settle,2)+' s'}</b><span>time to settle</span></div><div><b>${fmt(Math.abs(m.err),1)}°</b><span>lean after the gust</span></div></div><div class="cv ${verdict[2]}"><b>${verdict[0]}</b><span>${verdict[1]}</span></div>`;
  pT0=performance.now();cancelAnimationFrame(pRaf);if(!$('#v-uni-lab').hidden)pRaf=requestAnimationFrame(pidAnim);
}
function pidAnim(now){const t=RM?4:((now-pT0)/1000*0.8)%4.6;const p=pData[Math.min(pData.length-1,Math.floor(Math.min(t,4)/0.02))];if(!p)return;
  $('#pQuad').style.transform=`rotate(${Math.max(-80,Math.min(80,p[1])).toFixed(1)}deg)`;$('#pAng').textContent=fmt(p[1],0)+'°';
  const s=$('#pSvg'),W=s.clientWidth||700;const c=$('#pCur');if(c){const xx=44+Math.min(t,4)/4*(W-56);c.setAttribute('x1',xx);c.setAttribute('x2',xx)}
  if(!RM&&!$('#v-uni-lab').hidden&&!$('#tabPid').hidden)pRaf=requestAnimationFrame(pidAnim)}
new ResizeObserver(()=>{if(!$('#tabPid').hidden&&!$('#v-uni-lab').hidden)pidDraw()}).observe($('#pFig'));
U.inits['uni-lab']=()=>{D.track='university';D.labUsed=true;dsave();setTab(D.tab==='pid'?'pid':'thrust')};

/* ======================= BUILD GUIDE (any project) ======================= */
function drawBuild(){D.bchk=D.bchk||{};const p=proj();$('#bNone').hidden=!!p;$('#bHas').hidden=!p;if(!p)return;
  $('#bTitle').textContent='Build guide: '+p.name.toLowerCase();
  const lk=t=>{const x=TI(t);return x?`<a href="#uni" data-learn="${t}">${esc(x.t)}</a>`:''};
  $('#bom').innerHTML=p.bom.map(([n,sp,t],i)=>`<tr><td><label class="ck"><input type="checkbox" data-b="b${i}"${D.bchk['b'+i]?' checked':''}> ${esc(n)}</label></td><td>${esc(sp)}</td><td>${lk(t)}</td></tr>`).join('');
  $('#dsteps').innerHTML=p.build.map(([n,sp,t],i)=>{const x=TI(t),ok=x&&isDone(x);return `<li class="${D.bchk['s'+i]?'done':''}"><label class="ck"><input type="checkbox" data-b="s${i}"${D.bchk['s'+i]?' checked':''}><span><b>${esc(n)}</b><span class="small muted">${esc(sp)}</span></span></label>${x?`<a class="tag ${ok?'':'sun'}" href="#uni" data-learn="${t}">${ok?'Learned':'Learn first'}: ${esc(x.t)}</a>`:''}</li>`}).join('');
  $('#prefl').innerHTML=p.pre.map((q,i)=>`<li><label class="ck"><input type="checkbox" data-b="p${i}"${D.bchk['p'+i]?' checked':''}> ${esc(q)}</label></li>`).join('');
  const n=p.build.filter((_,i)=>D.bchk['s'+i]).length;$('#bProg').textContent=`${n} of ${p.build.length} build steps done`;
  U.asmP=p;if(U.drawAssembly)U.drawAssembly(p);
}
$('#v-uni-build').addEventListener('change',e=>{const k=e.target.dataset.b;if(k){D.bchk[k]=e.target.checked;dsave();drawBuild()}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-learn]');if(a){D.open=a.dataset.learn;dsave()}});
U.inits['uni-build']=()=>{D.track='university';dsave();drawBuild()};
U.extraDone.uni=()=>!!D.setup&&route().every(isDone);
U.extraDone['uni-lab']=()=>!!D.labUsed;
U.extraDone['uni-build']=()=>{const p=proj();return !!p&&p.build.every((_,i)=>D.bchk&&D.bchk['s'+i])};

/* ======================= HOME: real videos ======================= */
const CH=window.CHAPTERS||[];
const vid=$('#demoVid');
if(vid){
  $('#chaps').innerHTML=CH.map((c,i)=>`<button class="chip" data-ch="${i}">${c[1]}</button>`).join('');
  const setIcon=p=>{$('#ppIcon').innerHTML=p?'<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>':'<path d="M8 5v14l11-7z" fill="currentColor"/>';$('#pp').setAttribute('aria-label',p?'Pause':'Play')};
  const play=()=>{vid.play().catch(()=>{});$('#bigPlay').hidden=true};
  $('#bigPlay').onclick=play;vid.addEventListener('play',()=>$('#player').classList.add('on'));vid.addEventListener('pause',()=>$('#player').classList.remove('on'));$('#pp').onclick=()=>vid.paused?play():vid.pause();
  vid.addEventListener('play',()=>setIcon(true));vid.addEventListener('pause',()=>setIcon(false));
  vid.addEventListener('click',()=>vid.paused?play():vid.pause());
  vid.addEventListener('timeupdate',()=>{const d=vid.duration||1;$('#vfill').style.width=(vid.currentTime/d*100)+'%';let k=0;CH.forEach((c,i)=>{if(vid.currentTime>=c[0])k=i});$$('#chaps .chip').forEach((b,i)=>b.classList.toggle('on',i===k));$('#capText').textContent=CH[k]?CH[k][2]:'';
    const mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');$('#vtime').textContent=mm(vid.currentTime)+' / '+mm(d)});
  $('#chaps').onclick=e=>{const b=e.target.closest('[data-ch]');if(!b)return;vid.currentTime=CH[+b.dataset.ch][0]+0.05;play()};
  $('#vbar').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();vid.currentTime=(e.clientX-r.left)/r.width*(vid.duration||0)};
}
$('#vidFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const z=$('#dropZone');z.innerHTML='';const v=document.createElement('video');v.controls=true;v.src=URL.createObjectURL(f);const n=document.createElement('span');n.className='note';n.textContent=f.name;z.append(v,n)};
/* reel: play muted loops only while on screen */
const reelIO=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting&&!RM)v.play().catch(()=>{});else v.pause()}),{threshold:.4});
$$('.reel video').forEach(v=>reelIO.observe(v));
$('#reelPrev').onclick=()=>$('#reel').scrollBy({left:-$('#reel').clientWidth*0.8,behavior:RM?'auto':'smooth'});
$('#reelNext').onclick=()=>$('#reel').scrollBy({left:$('#reel').clientWidth*0.8,behavior:RM?'auto':'smooth'});
$('#reel').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#reelNext').click();if(e.key==='ArrowLeft')$('#reelPrev').click()});

/* ======================= motion: reveal on scroll, pointer glow ======================= */
const revIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revIO.unobserve(en.target)}}),{threshold:.18,rootMargin:'0px 0px -8% 0px'});
function watchReveals(){$$('[data-rv]:not(.in)').forEach(el=>revIO.observe(el))}
watchReveals();
const heroEl=$('.hero');
/* count up numbers in the class table once visible */
const cntIO=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;cntIO.unobserve(en.target);en.target.classList.add('in')}),{threshold:.3});
$$('.cls,.trackcards').forEach(el=>cntIO.observe(el));

U.afterRoute=v=>{watchReveals();document.body.dataset.track=['uni','uni-lab','uni-build'].includes(v)?'university':['explore','goal','diagnostic','path','learn','lab','build','challenge','progress'].includes(v)?'middle':''};
setHero('bridge');
U.ready();
}
