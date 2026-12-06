/* Learning: every idea a build can lean on, sorted into a few families.
   Each topic has a short plain explanation and where you meet it in a build. Other pages link here with #learning/<id>.
   Topic: [id, name, formula, what it is, where you meet it in a build, simulation id, words that mean this topic] */
(()=>{
const U=window.U,{$,esc}=U;
const CATS=[
['motion','Forces and motion','How things start, stop, turn and fly.',[
 ['force','Force and acceleration','F = ma','A force is a push or a pull. The bigger the force on a mass, the faster its speed changes; the bigger the mass, the slower.','Choosing a motor or a rubber band strong enough to get your build moving.','force','force|accelerat|newton'],
 ['momentum','Momentum','p = mv','Momentum is mass times velocity: how hard a moving thing is to stop. In a collision the total momentum stays the same.','Crash bumpers, launchers, and anything that hits or throws something.','','momentum|collision|collide|impact'],
 ['impulse','Impulse','FΔt = Δp','A force acting for a time changes momentum. Spreading a stop over a longer time makes the force smaller.','Padding, crumple zones and egg-drop landers.','','impulse|cushion|padding|crumple|shock absorb'],
 ['inertia','Inertia','','Things keep doing what they are doing, at rest or moving, until a force changes it. More mass means more inertia.','Flywheels, and why a heavy build is slow to start and slow to stop.','','inertia|flywheel'],
 ['friction','Friction','F = μN','Friction is the grip between two surfaces that resists sliding. It depends on the surfaces and how hard they are pressed together.','Wheel grip, brakes, and why axles need to turn freely.','force','friction|grip|slip|slide|traction'],
 ['gravity','Gravity and weight','W = mg','Weight is the pull of gravity on a mass: about 9.8 N for every kilogram on Earth.','Working out how much lift a drone needs or how much load a shelf carries.','','gravity|weight|heavy|load'],
 ['speed','Speed, velocity and acceleration','v = d / t','Speed is distance per time. Velocity is speed with a direction. Acceleration is how fast velocity changes.','Timing a car over a track to compare two designs fairly.','force','speed|velocity|how fast'],
 ['projectile','Projectile motion','range = v² sin 2θ / g','A thrown object moves sideways at steady speed while gravity pulls it down, so it follows a curve. About 45° gives the longest range.','Catapults, launchers and water rockets.','proj','projectile|launch|catapult|trajectory|throw'],
 ['circular','Circular motion','F = mv² / r','To move in a circle an object needs a force towards the centre. Faster or tighter turns need more force.','Spinning parts, turning cars, and why unbalanced wheels shake.','','circular|spin|rotat|centripetal|centrifug'],
 ['torque','Torque and moments','τ = F × d','A turning effect is force times distance from the pivot. A long handle turns the same bolt with less force.','Lever arms, motor torque, and balancing a see-saw or crane.','moments','torque|moment|turning|pivot|lever arm'],
 ['com','Centre of mass and stability','','The centre of mass is the balance point. A build tips over when its centre of mass moves outside its base.','Stands, towers, robots and anything that must not fall over.','moments','centre of mass|center of mass|balance|stable|stability|tip over|topple'],
 ['drag','Drag and air resistance','F = ½ρv²CdA','Air pushes back on anything moving through it. Drag grows with the square of speed and with frontal area.','Shaping cars, rockets and parachutes.','','drag|air resistance|streamlin|parachute|aerodynamic'],
 ['lift','Lift and thrust','','A wing or propeller pushes air one way and is pushed the other way. Lift holds a craft up; thrust drives it forward.','Propellers, gliders, fans and drones.','','lift|thrust|propeller|wing|glider|fan blade']
]],
['energy','Energy and heat','Where the energy comes from, where it goes, and how much is wasted.',[
 ['ke','Kinetic energy','Ek = ½mv²','The energy of movement. Doubling the speed gives four times the kinetic energy.','How far a car rolls, how hard a hammer hits.','energy','kinetic'],
 ['gpe','Gravitational potential energy','Ep = mgh','Energy stored by lifting something. It is released when the thing falls.','Ramps, marble runs, falling weights that drive a mechanism.','energy','potential energy|height|ramp|marble run|falling weight'],
 ['elastic','Elastic energy and springs','F = kx,  E = ½kx²','Stretching or squashing a spring or rubber band stores energy. The force grows in step with the stretch (Hooke\'s law).','Rubber-band cars, catapults, spring latches.','energy','elastic|rubber band|spring|stretch|hooke'],
 ['conservation','Conservation of energy','','Energy is never made or lost, only moved from one store to another. What looks lost has usually become heat.','Checking whether a design can work at all before you build it.','energy','conservation of energy|energy transfer|converts? .*energy|energy (is )?stored'],
 ['work','Work','W = Fd','Work is energy transferred when a force moves something through a distance.','Winding a spring, lifting a load with a winch.','','\\bwork done|winch|wind (it|the)'],
 ['power','Power','P = E / t','Power is how fast energy is transferred. A watt is one joule every second.','Picking a motor: the same job done faster needs more power.','','\\bpower\\b|watt'],
 ['efficiency','Efficiency','useful out ÷ total in','The fraction of the energy put in that does the job you wanted. The rest is wasted, mostly as heat and sound.','Comparing two gear trains, motors or lamps.','','efficien|wasted|losses'],
 ['heat','Heat transfer','','Heat moves by conduction through solids, convection in moving fluids, and radiation as infrared light.','Cooling a motor, insulating a cup, a solar oven.','','heat|insulat|conduct|convect|radiat|cool|warm|solar oven'],
 ['shc','Specific heat capacity','E = mcΔT','How much energy it takes to warm 1 kg of a material by 1 °C. Water needs a lot; metals need little.','Heaters, heat sinks and anything that warms water.','','specific heat|heat capacity|heat sink|warm.* water'],
 ['expansion','Thermal expansion','','Most materials grow slightly when they warm up and shrink when they cool.','Leaving gaps in tight fits, bimetal switches, why 3D prints warp.','','expan|warp|shrink'],
 ['phase','Melting and boiling','','Changing state takes energy without changing temperature: that is why hot glue and solder set as they cool.','Hot glue, solder, wax casting, 3D printing.','','melt|solder|hot glue|boil|evaporat|freez|3d print']
]],
['electric','Electricity and electronics','Circuits, the parts in them, and how to make them do something.',[
 ['current','Current','I = Q / t','Current is the flow of charge round a complete loop, measured in amps. No loop, no current.','Every circuit you build: one break anywhere stops it.','circuit','current|amp|complete (loop|circuit)|circuit'],
 ['voltage','Voltage','','Voltage is the push that drives current, measured in volts. Cells in series add their voltages.','Matching a battery to a motor or LED.','circuit','volt'],
 ['resistance','Resistance and Ohm\'s law','V = IR','Resistance opposes current. For a fixed voltage, more resistance means less current.','Choosing the resistor that protects an LED.','circuit','resist|ohm'],
 ['series','Series and parallel circuits','','In series there is one path and parts share the voltage. In parallel each branch gets the full voltage.','Wiring several LEDs or two motors from one battery.','circuit','series|parallel'],
 ['epower','Electrical power','P = IV','Power in a circuit is current times voltage. It tells you how hot a part gets and how fast a battery drains.','Battery life, wire thickness, why a resistor gets warm.','circuit','electrical power|battery life|drain'],
 ['battery','Cells and batteries','capacity = current × time','A cell turns chemical energy into electrical energy. Capacity in mAh says how long it lasts at a given current.','Picking AA, coin cell or lithium, and estimating run time.','','batter|coin cell|\\bcell\\b|\\bmah\\b|lithium'],
 ['led','LEDs and diodes','','A diode lets current through one way only. An LED is a diode that gives out light and needs its current limited.','Indicator lights, torches, getting the long leg on the + side.','','\\bled\\b|leds|diode|polarity'],
 ['switch','Switches','','A switch opens or closes a gap in the circuit. Push, slide, tilt and reed switches all do the same job differently.','On/off controls, alarms, limit stops.','','switch|button'],
 ['motor','Electric motors','','A coil carrying current in a magnetic field feels a force and turns. Reversing the current reverses the spin.','Wheels, fans, pumps, anything that moves by itself.','','motor|servo'],
 ['magnet','Electromagnets','','A coil of wire becomes a magnet while current flows. More turns or more current makes it stronger.','Relays, buzzers, speakers, a crane that drops its load.','','magnet|coil|solenoid|relay|speaker'],
 ['induction','Generators and induction','','Moving a magnet near a coil pushes a current round it. A motor run backwards is a generator.','Hand-crank chargers, wind turbines, dynamo lights.','','generat|induc|dynamo|turbine|crank charger'],
 ['capacitor','Capacitors','Q = CV','A capacitor stores a little charge and releases it quickly. It smooths a supply or sets a time delay.','Timers, smoothing a noisy motor supply, camera flashes.','','capacitor|smooth.* supply|timer circuit'],
 ['sensor','Sensors','','A sensor turns light, heat, distance or movement into a voltage a circuit can read.','Line followers, night lights, automatic doors.','','sensor|ldr|thermistor|ultrasonic|detect'],
 ['micro','Microcontrollers and code','','A microcontroller is a tiny computer that reads inputs, runs your code and switches outputs.','Arduino or micro:bit projects of every kind.','','microcontroller|arduino|micro:bit|raspberry|\\bcode\\b|program'],
 ['short','Short circuits and fuses','','A short circuit is a path with almost no resistance, so a huge current flows and things get hot. A fuse breaks first, on purpose.','Keeping bare wires apart; protecting batteries.','','short circuit|fuse|overheat|bare wire'],
 ['solar','Solar cells','','A solar cell turns light straight into electricity. More light and more area give more current.','Solar chargers, garden lights, sun-powered cars.','','solar (cell|panel)|photovoltaic']
]],
['materials','Materials and structures','Why things hold, bend or break, and how shape beats strength.',[
 ['tension','Tension and compression','','Tension pulls a part longer; compression squashes it shorter. String only takes tension; a column takes compression.','Deciding where to use string, where a strut.','','tension|compress|strut|\\bpull(ed|s)? tight'],
 ['stress','Stress and strain','σ = F / A,  ε = ΔL / L','Stress is force per area. Strain is the fraction a part stretches. Thicker parts carry the same force at lower stress.','Sizing a hook, a shelf bracket or a bridge member.','','stress|strain'],
 ['stiffness','Stiffness','E = σ / ε','Stiffness is how much a material resists being deformed. Steel is stiff, rubber is not. It is not the same as strength.','Choosing between card, wood, plastic and metal.','','stiff|rigid|flex|bend(s|y)?\\b|wobbl'],
 ['strength','Strength and fracture','','Strength is the stress a material takes before it yields or snaps. Cracks start at sharp corners and holes.','Rounding corners, keeping holes away from edges.','','strength|strong|snap|crack|fracture|break'],
 ['beam','Beams and bending','','A loaded beam is squashed along the top and stretched along the bottom. Depth matters far more than width.','Bridges, shelves, arms. Turn a ruler on edge to feel it.','','beam|bending|bridge|shelf|span|cantilever'],
 ['truss','Triangles and trusses','','A triangle cannot change shape without changing the length of a side, so it stays rigid. A square needs a diagonal.','Bridges, towers, frames, bracing a wobbly box.','','triang|truss|brace|bracing|diagonal|frame'],
 ['buckling','Buckling','','A long thin part under compression bows sideways and fails long before the material is crushed.','Tower legs, straw structures, thin columns.','','buckl|column|tower|thin leg'],
 ['density','Density','ρ = m / V','Density is mass per volume. It decides whether a part is heavy for its size, and whether it floats.','Light frames for things that fly; heavy bases for things that stand.','','densit|lightweight|light but'],
 ['fatigue','Fatigue','','Bending something back and forth many times breaks it at a load far below its strength.','Hinges, paper-clip springs, parts that flex every cycle.','','fatigue|repeated(ly)? bend|living hinge'],
 ['joints','Joints and adhesives','','A joint is usually the weakest place. Glue is strong in shear over a big area and weak when peeled.','Overlapping glued parts, adding gussets, choosing screws or glue.','','joint|glue|adhesive|tape|gusset|screw|bolt|overlap'],
 ['composite','Composites and layers','','Two materials together can beat either alone: corrugated card, plywood, fibreglass.','Laminating card with the grain crossed for a stiff panel.','','composite|laminat|corrugat|plywood|layer'],
 ['hardness','Hardness and wear','','Hard materials resist scratching and wear. A softer part rubbing a harder one wears first.','Axles in bearings, cutting tools, sliding parts.','','hardness|wear|scratch|abras|sandpaper']
]],
['machines','Machines and mechanisms','Parts that trade force for distance and turn one motion into another.',[
 ['lever','Levers','F₁d₁ = F₂d₂','A lever turns about a pivot. A long arm on your side multiplies your force but moves the load a shorter distance.','Catapult arms, grabbers, scissors, pedals.','moments','lever|catapult arm|grabber|pry'],
 ['advantage','Mechanical advantage','MA = load ÷ effort','How many times a machine multiplies your force. You always pay for it with distance.','Comparing a pulley system, a jack and a gear train.','','mechanical advantage|multipl(y|ies) (the|your) force'],
 ['gears','Gears and gear ratios','ratio = driven teeth ÷ driver teeth','A small gear driving a big one gives more torque and less speed. The other way round gives speed.','Gearing a motor down so a car can climb.','','gear|ratio|sprocket'],
 ['pulley','Pulleys and belts','','A pulley changes the direction of a pull. Several together share the load so each rope carries less.','Cranes, lifts, belt drives between two shafts.','','pulley|belt|hoist|crane|winch'],
 ['wheel','Wheels and axles','','A wheel and axle is a lever that goes all the way round. Big wheels cover more ground per turn.','Cars, carts, winders. Keep axles straight and parallel.','','wheel|axle|roll'],
 ['incline','Ramps, wedges and screws','','A ramp trades a longer distance for a smaller force. A screw is a ramp wrapped round a rod.','Screw jacks, wedged joints, lead screws in printers.','','ramp|wedge|incline|screw jack|lead screw|thread'],
 ['linkage','Linkages','','Bars joined by pivots turn one movement into another: push to pull, small to large, straight to curved.','Robot grippers, walking toys, folding stands.','','linkage|four-bar|pivot|hinge|gripper|scissor lift'],
 ['cam','Cams and cranks','','A cam or crank turns rotation into back-and-forth motion, or the other way round.','Automata, pumps, walking mechanisms.','','\\bcam\\b|cams|crank|follower|automat|piston'],
 ['bearing','Bearings and lubrication','','A bearing lets a shaft turn with little friction. Oil or a smooth sleeve keeps surfaces apart.','Straw bearings on a skewer axle; freeing a stiff wheel.','','bearing|lubric|bushing|turn(s)? freely|spin(s)? freely'],
 ['hydraulics','Hydraulics and pneumatics','p = F / A','Liquid or air in a closed tube passes pressure on. A small piston can push a large one with more force.','Syringe arms, lifts, air-powered launchers.','','hydraulic|pneumatic|syringe|piston|air pressure']
]],
['fluids','Waves, sound and fluids','Things that ripple, ring, float and flow.',[
 ['waves','Waves','v = fλ','A wave carries energy without carrying material. Frequency is how many per second; wavelength is the distance between peaks.','Speakers, antennas, anything that vibrates.','waves','\\bwave|frequency|wavelength'],
 ['sound','Sound','','Sound is a vibration travelling through air. Bigger vibrations are louder; faster ones are higher pitched.','Speakers, instruments, buzzers, soundproofing.','waves','sound|speaker|loud|pitch|buzzer|instrument|amplif'],
 ['resonance','Resonance and vibration','','Everything has a natural frequency. Push it at that frequency and the motion builds up.','Tuning strings and tubes; stopping a motor shaking its frame.','waves','resona|vibrat|natural frequency|shak'],
 ['pendulum','Pendulums and oscillation','T = 2π√(L / g)','A pendulum swings in a time set by its length, not its mass. A mass on a spring behaves in a similar way.','Clocks, metronomes, swing rides.','','pendulum|oscillat|swing|metronome'],
 ['light','Reflection and mirrors','','Light bounces off a mirror at the same angle it arrived. A curved mirror gathers light to a point.','Periscopes, torch reflectors, solar ovens.','','reflect|mirror|periscope|foil'],
 ['lens','Refraction and lenses','','Light bends when it changes speed between materials. A lens uses this to bring light to a focus.','Projectors, magnifiers, phone-camera microscopes.','','refract|lens|focus|magnif|projector|microscope'],
 ['buoyancy','Buoyancy and floating','upthrust = weight of fluid pushed aside','A fluid pushes up on anything in it. It floats if that push can match its weight.','Boats, submarines, balloons.','','buoyan|float|sink|boat|hull|upthrust|submarine'],
 ['pressure','Pressure','p = F / A','Pressure is force spread over an area. In a fluid it rises with depth and pushes in every direction.','Water rockets, sharp cutting edges, wide feet on soft ground.','','pressure|pump|water rocket|compressed'],
 ['bernoulli','Flow and Bernoulli\'s principle','','Where a fluid flows faster its pressure is lower. Narrowing a pipe speeds the flow up.','Nozzles, wings, spray bottles, vacuum cleaners.','','bernoulli|nozzle|flow|airflow|suction|vacuum'],
 ['tension2','Surface tension and capillary action','','The surface of a liquid acts like a stretched skin, and liquids creep up narrow gaps.','Wicks, self-watering planters, soap-powered boats.','','surface tension|capillar|wick|soap']
]],
['design','Design and testing','The habits that turn a first try into something that works.',[
 ['measure','Measurement and error','','Every measurement has an uncertainty. Repeat it, average it, and say how sure you are.','Timing runs, checking a part against its drawing.','','measure|accura|precis|calibrat|uncertaint|average'],
 ['tolerance','Tolerance and fit','','No part is exactly the size you drew. Tolerance is how far off it may be and still fit.','Press fits, sliding fits, holes for axles, 3D-printed joints.','','toleran|\\bfit\\b|snug|clearance|loose|tight'],
 ['fair','Fair tests and variables','','Change one thing at a time and keep the rest the same, or you cannot tell what made the difference.','Finding the best launch angle or wheel size.','','fair test|variable|change one|compare|experiment'],
 ['iterate','Prototyping and iteration','','Build a rough version fast, test it, find what fails, change one thing, test again.','Every build: the first version is for learning.','','prototyp|iterat|improve|redesign|test and'],
 ['safety','Safety factor','','Design a part to carry more than the largest load you expect, because loads and materials vary.','Anything that holds weight above people or equipment.','','safety factor|margin|overload|rated'],
 ['scale','Scale and proportion','','Double every length and area grows 4 times but volume and weight grow 8 times. Big versions behave differently from small ones.','Scaling a model up or down without it failing.','','scale|proportion|model of|twice the size'],
 ['feedback','Feedback and control','','A control loop measures the result, compares it with the target and corrects the difference.','Thermostats, line followers, self-balancing robots.','','feedback|control loop|thermostat|\\bpid\\b|self-balanc|line follow'],
 ['tradeoff','Trade-offs and constraints','','You cannot have the lightest, strongest and cheapest design at once. Decide what matters most and say why.','Choosing a material, a battery or a motor.','','trade-off|tradeoff|constraint|budget|cheaper|compromise']
]]
];
const TOPICS=[];
CATS.forEach(([cid,cname,,list])=>list.forEach(([id,name,eq,what,build,sim,kw])=>TOPICS.push({id,name,eq,what,build,sim,cid,cname,re:new RegExp(kw,'i')})));
const T=id=>TOPICS.find(t=>t.id===id);
/* which topics a piece of text is about: the ones whose words appear most */
const find=(text,n)=>TOPICS.map(t=>({t,s:(String(text).match(new RegExp(t.re.source,'gi'))||[]).length})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,n||5).map(x=>x.t);
U.LEARN={topics:TOPICS,get:T,find};
console.assert(new Set(TOPICS.map(t=>t.id)).size===TOPICS.length&&find('the car has more momentum',1)[0].id==='momentum','learning topics');

const card=t=>`<a class="lr-t" href="#learning/${t.id}" data-n="${esc((t.name+' '+t.re.source).toLowerCase())}"><b>${esc(t.name)}</b>${t.eq?`<span class="lr-eq">${esc(t.eq)}</span>`:''}${t.sim?'<span class="tag">simulation</span>':''}</a>`;
/* the notes page for a topic: key points, formulas, a worked example, the usual mistake and a question to try */
const N=U.NOTES||{};
function note(t){const n=N[t.id];if(!n)return '';
  return `<section class="lr-note" aria-label="Notes"><span class="lr-tab">Notes</span>
   <h2>${esc(t.name)}</h2>
   <h3>Key points</h3><ol class="lr-key">${n.k.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
   ${n.f?`<h3>Formulas</h3><div class="lr-fs">${n.f.map(([f,m])=>`<div class="lr-f"><b>${esc(f)}</b>${m?`<span>${esc(m)}</span>`:''}</div>`).join('')}</div>`:''}
   <h3>Worked example</h3><p class="lr-ex">${esc(n.ex)}</p>
   <p class="lr-trap"><b>Watch out</b>${esc(n.trap)}</p>
   <details class="lr-q"><summary><b>Check yourself</b>${esc(n.q[0])}</summary><p>${esc(n.q[1])}</p></details></section>`}
console.assert(TOPICS.every(t=>N[t.id]&&N[t.id].k.length>=4&&N[t.id].q.length===2),'every topic has notes');
function draw(){
  const id=(location.hash.match(/^#learning\/(.+)/)||[])[1],t=id&&T(id),box=$('#lrBody');
  $('#lrTop').hidden=!!t;
  if(!t){
    box.innerHTML=CATS.map(([cid,cname,sub,list])=>`<section class="lr-cat" id="lr-${cid}"><h2>${esc(cname)} <span class="note">${list.length} topics</span></h2><p class="muted">${esc(sub)}</p><div class="lr-grid">${list.map(x=>card(T(x[0]))).join('')}</div></section>`).join('')+'<p class="muted" id="lrNone" hidden>No topic matches that. Try a shorter word.</p>';
    filter();return}
  const sim=t.sim&&(U.SIMS||[]).find(s=>s.id===t.sim);
  box.innerHTML=`<article class="lr-one stack"><a class="btn ghost small" href="#learning" style="align-self:start">← All topics</a>
   <header class="lr-hero night"><span class="mk-eyebrow">${esc(t.cname)}</span><h1>${esc(t.name)}</h1>${t.eq?`<p class="lr-big">${esc(t.eq)}</p>`:''}</header>
   <div class="lr-two"><div class="card pad"><h3>What it is</h3><p>${esc(t.what)}</p></div><div class="card pad"><h3>Where you meet it in a build</h3><p>${esc(t.build)}</p></div></div>
   ${note(t)}
   ${sim?`<div class="row"><a class="btn" href="#sims" data-sim-open="${sim.id}">Try it: ${esc(sim.title)} simulation <span aria-hidden="true">→</span></a></div>`:''}
   <div id="lrDeep"></div>
   <div><h3 style="margin-bottom:10px">More in ${esc(t.cname)}</h3><div class="lr-grid">${TOPICS.filter(x=>x.cid===t.cid&&x!==t).map(card).join('')}</div></div></article>`;
  if(U.engDeeper)U.engDeeper(t.name+' '+t.what,$('#lrDeep'))}
function filter(){const q=$('#lrQ').value.trim().toLowerCase();let any=false;
  document.querySelectorAll('#lrBody .lr-cat').forEach(c=>{let n=0;c.querySelectorAll('.lr-t').forEach(a=>{const ok=!q||a.dataset.n.includes(q);a.hidden=!ok;n+=ok});c.hidden=!n;any=any||n>0});
  const none=$('#lrNone');if(none)none.hidden=any}
$('#lrQ').oninput=filter;
U.inits.learning=draw;
if(/^#learning/.test(location.hash))U.route();
})();
