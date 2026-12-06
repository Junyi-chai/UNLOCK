---
id: electric-machines
title: Electric machines and motor drives: magnetic circuits, DC and brushless motors, PWM and H-bridges
stage: Machines and drives
minutes: 120
summary: Predict the torque, speed, current and efficiency of DC and brushless motors from two laws and one constant, and design the PWM and H-bridge electronics that drive them.
real: How to choose a motor that will not stall, cook or drain the battery, and how to drive it
keywords: motor, dc motor, brushed motor, brushless motor, bldc, back-emf, back emf, torque constant, motor constant, kv rating, torque-speed curve, stall torque, stall current, no-load speed, pwm, pulse width modulation, duty cycle, h-bridge, motor driver, esc, electronic speed controller, commutation, commutator, hall sensor, magnetic circuit, reluctance, flux, electromagnet, solenoid, air gap, saturation, regenerative braking, shoot-through, freewheel diode, gearbox, how do i choose a motor, which motor do i need, my motor gets hot, my motor is too weak, my motor stalls, my motor driver burned out, how do i control motor speed, how do i reverse a motor, what does kv mean, how fast will my motor spin
builds: robot, drone, quadcopter, rc car, e-bike, electric skateboard, go-kart, robot arm, 3d printer, cnc machine, conveyor, electric fan, wind turbine, electromagnet, combat robot, rover, electric boat, camera gimbal, line follower, electric longboard
prereq: transients, semiconductors
---

## First look

Hold the shaft of a small toy motor while it runs and three things happen. The motor slows. It draws much more current. And it gets hot. Let go and it speeds up, the current falls and it cools. One idea explains all three, and it is the centre of this lesson: a spinning motor is also a generator. As it turns, it produces a voltage of its own that opposes the supply. This **back-EMF** rises with speed, and the difference between the supply voltage and the back-EMF is all that is left to push current through the windings.

From that idea you will be able to read a motor data sheet and predict the speed, current, power and efficiency at any load. You will see why a stalled motor burns out, why a gearbox usually makes a motor run cooler, and how a motor becomes a brake. The second half of the lesson is about the electronics that drive motors: pulse width modulation to set the speed, the H-bridge to set the direction, and the six-transistor inverter inside the electronic speed controller of every drone and e-bike. You will need first-order transients from [[electrical/transients]] and the MOSFET switch from [[electrical/semiconductors]].

## Two laws and one constant

Every electric machine rests on two experimental laws about a wire in a magnetic field. The strength of the field is the **flux density** $B$, measured in tesla (T).

**The motor law.** A wire of length $L$ carrying current $I$ at right angles to a field $B$ feels a force

$$F = BIL$$

The force is at right angles to both the wire and the field.

**The generator law.** A wire of length $L$ moving at speed $v$ at right angles to a field $B$ has a voltage induced along it. A voltage produced in this way is called an electromotive force, or EMF:

$$e = BLv$$

Both laws act at once in every machine. A wire that carries current in a field is pushed. As soon as it moves, an EMF appears in it. The direction of that EMF always opposes the current that causes the motion, which is why it is called a *back*-EMF. If it helped the current instead, the wire would speed up without limit and energy would come from nowhere.

Now build a motor. Wind a coil of $N$ turns on a rotor so that two sides of the coil, each of length $L$, lie along the rotor at radius $r$ from the axis. Shaped magnet poles make the field point radially through the gap, so each side always moves at right angles to the field.

*Torque.* Each side of each turn feels a force $BIL$ at radius $r$, giving a torque $BILr$. There are two sides and $N$ turns:

$$T = 2NBLr \times I$$

*EMF.* When the rotor turns at angular speed $\omega$ (in rad/s), each side moves at $v = \omega r$, so it generates $BL\omega r$. The $2N$ sides are in series:

$$E = 2NBLr \times \omega$$

The same group of quantities appears in both. Call it the **motor constant** $k = 2NBLr$:

$$T = kI \qquad\qquad E = k\omega$$

Torque is proportional to current. Back-EMF is proportional to speed. One number, fixed when the motor is built, links both. Its unit can be written as N m/A or as V s/rad, and these are the same unit.

This is no coincidence. The electrical power the supply delivers against the back-EMF is $EI = k\omega I$. The mechanical power at the shaft is $T\omega = kI\omega$ (power in rotation is torque times angular speed, from [[foundations/rotation]]). They are equal. The back-EMF is the mechanism by which electrical energy leaves the circuit and becomes mechanical work:

$$EI = T\omega$$

> [!key] The whole motor in two lines
> $T = kI$: the load decides the current. $E = k\omega$: the speed decides the back-EMF. Everything else in this lesson is these two lines combined with Kirchhoff's voltage law.

### Worked example: the constant of a small motor

A rotor has a coil of 100 turns. Each side is 30 mm long at a radius of 10 mm, in a gap field of 0.40 T. Find the motor constant, the torque at 2.0 A, and the back-EMF at 3000 rev/min.

**Constant.** $k = 2NBLr = 2 \times 100 \times 0.40 \times 0.030 \times 0.010 = 0.024\ \text{N m/A}$.

**Torque.** $T = kI = 0.024 \times 2.0 = 0.048\ \text{N m}$.

**Speed in SI units.** $\omega = 3000 \times 2\pi/60 = 314\ \text{rad/s}$.

**Back-EMF.** $E = k\omega = 0.024 \times 314 = 7.5\ \text{V}$.

To make $k$ larger you need more turns, a stronger field, or a longer and fatter rotor. More turns in the same slot means thinner wire and more resistance, so a motor designer is always trading one against another.

> [!real] The loudspeaker is a linear motor
> A loudspeaker cone is glued to a small coil of wire that sits in the ring-shaped gap of a permanent magnet. The amplifier drives current through the coil and the force $F = BIL$ pushes the cone in and out. Reverse the current and the force reverses, which is how an alternating signal becomes sound. The generator law works too: a dynamic microphone is the same structure used backwards, with sound moving the coil and the coil producing the signal.

## Magnetic circuits

A motor needs a strong field in the gap where its wires sit. Where does the field come from, and how do you calculate it? Either a permanent magnet or a coil provides the drive, and iron guides the field to where it is wanted. The tool for calculating it is the **magnetic circuit**, which looks just like the resistor circuits of [[electrical/dc-analysis]].

Take an iron ring of cross-section $A$ and path length $l$, wound with $N$ turns carrying current $I$. Three facts are needed.

1. The coil's driving effort is its **magnetomotive force** (mmf), $NI$, in ampere-turns. Ampère's law says this is shared along the path: $NI = Hl$, where $H$ is the magnetic field strength in A/m.
2. The material turns field strength into flux density: $B = \mu H$. The **permeability** is $\mu = \mu_r\mu_0$, with $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$ for empty space or air. The relative permeability $\mu_r$ is 1 for air and from several hundred to several thousand for iron and steel.
3. The **flux** is the flux density times the area: $\Phi = BA$, measured in webers (Wb).

Combine them: $NI = Hl = \dfrac{B}{\mu}l = \Phi\dfrac{l}{\mu A}$. This has the shape of Ohm's law:

$$NI = \Phi\,\mathcal{R} \qquad\text{with}\qquad \mathcal{R} = \frac{l}{\mu A}$$

$\mathcal{R}$ is the **reluctance** of the path, in A/Wb. The analogy is exact enough to use every method you already know:

| Electric circuit | Magnetic circuit |
|---|---|
| EMF or voltage $V$ (V) | mmf $NI$ (A) |
| current $I$ (A) | flux $\Phi$ (Wb) |
| resistance $R = l/(\sigma A)$ (Ω) | reluctance $\mathcal{R} = l/(\mu A)$ (A/Wb) |

Reluctances in series add, like resistors. That matters because every motor has an **air gap** between rotor and stator, and air has a permeability thousands of times lower than iron. A millimetre of air can have more reluctance than a metre of iron.

```figure
caption: A coil on an iron core with an air gap, and its equivalent circuit. The coil's mmf drives flux round the loop against two reluctances in series, and the short air gap is usually the larger of the two.
<svg viewBox="0 0 720 320">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M80 70H320V160H270V120H130V220H270V180H320V270H80Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path class="flow" d="M105 95H295V245H105Z" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="74" y1="142" x2="136" y2="130" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="74" y1="156" x2="136" y2="144" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="74" y1="170" x2="136" y2="158" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="74" y1="184" x2="136" y2="172" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="74" y1="198" x2="136" y2="186" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="74" y1="212" x2="136" y2="200" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M74 142 L40 142" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M74 212 L40 212" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="36" y="128" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">I</text>
  <text x="200" y="150" fill="#f0a173" font-size="14" text-anchor="middle">N turns</text>
  <text x="200" y="56" fill="#eef3e2" font-size="14" text-anchor="middle">iron core, area A</text>
  <text x="200" y="196" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">flux Φ</text>
  <line x1="326" y1="160" x2="350" y2="160" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="326" y1="180" x2="350" y2="180" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="356" y="175" fill="#eef3e2" font-size="14">air gap g</text>
  <text x="200" y="300" fill="#a9bfb2" font-size="14" text-anchor="middle">Magnetic circuit</text>
  <path d="M500 146 L500 90 L540 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(570 90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M600 90 L660 90 L660 140" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(660 170) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/></g>
  <path d="M660 200 L660 250 L500 250 L500 194" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(500 170)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <text x="466" y="176" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="end">NI</text>
  <text x="570" y="66" fill="#eef3e2" font-size="14" text-anchor="middle">core: l / (μA)</text>
  <text x="640" y="166" fill="#e4eeb2" font-size="14" text-anchor="end">gap:</text>
  <text x="640" y="184" fill="#e4eeb2" font-size="14" text-anchor="end">g / (μ0A)</text>
  <line x1="506" y1="108" x2="532" y2="108" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <text x="519" y="130" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Φ</text>
  <text x="580" y="300" fill="#a9bfb2" font-size="14" text-anchor="middle">Equivalent circuit of reluctances</text>
</svg>
```

Three more results follow.

**Saturation.** Iron cannot carry unlimited flux. Above roughly 1.5 to 2 T its permeability collapses and extra current buys almost no extra flux. Designers size the iron so that it works just below this limit.

**Inductance.** The flux linking $N$ turns is $N\Phi$, and inductance is flux linkage per ampere: $L = N\Phi/I = N^2/\mathcal{R}$. This is where the inductance of a motor winding comes from.

**Force.** A magnetic field stores energy $B^2/(2\mu_0)$ in every cubic metre of gap. If an iron plate closes a gap of area $A$ by a small distance $\mathrm{d}x$, the volume $A\,\mathrm{d}x$ of stored energy disappears and becomes work $F\,\mathrm{d}x$. So the pull on each pole face is

$$F = \frac{B^2A}{2\mu_0}$$

At 1 T this is a pressure of about 400 kPa, four times atmospheric pressure.

### Worked example: an electromagnet with an air gap

A U-shaped steel core has a path length of 0.30 m, a cross-section of 4.0 cm² and $\mu_r = 2000$. It carries a coil of 400 turns at 1.5 A. A steel plate sits across the two pole faces, held 0.50 mm away from each by a brass shim, so the flux crosses 1.0 mm of gap in total. Find the flux density, the pull on the plate and the coil's inductance.

**mmf.** $NI = 400 \times 1.5 = 600\ \text{A}$.

**Reluctances.** With $A = 4.0 \times 10^{-4}\ \text{m}^2$:

$$\mathcal{R}_{core} = \frac{0.30}{2000 \times 4\pi \times 10^{-7} \times 4.0 \times 10^{-4}} = 2.98 \times 10^{5}\ \text{A/Wb}$$

$$\mathcal{R}_{gap} = \frac{1.0 \times 10^{-3}}{4\pi \times 10^{-7} \times 4.0 \times 10^{-4}} = 1.99 \times 10^{6}\ \text{A/Wb}$$

One millimetre of air has nearly seven times the reluctance of 300 mm of steel.

**Flux.** $\Phi = \dfrac{600}{2.98 \times 10^5 + 1.99 \times 10^6} = 2.62 \times 10^{-4}\ \text{Wb}$, so $B = \Phi/A = 0.66\ \text{T}$. This is well below saturation, so the model is valid.

**Force.** There are two pole faces: $F = 2 \times \dfrac{0.656^2 \times 4.0 \times 10^{-4}}{2 \times 4\pi \times 10^{-7}} = 137\ \text{N}$, enough to hold about 14 kg.

**Inductance.** $L = N^2/\mathcal{R} = 400^2/(2.29 \times 10^6) = 70\ \text{mH}$.

Halve the gap and the flux rises by 77%, so the force, which depends on $B^2$, roughly triples. That is why an electromagnet grips fiercely on contact and feebly at a distance, and why motor designers keep the air gap as small as bearings and tolerances allow.

> [!real] Holding a fire door with six watts
> The magnetic locks on office and fire doors are this worked example with the gap closed. A common size is rated for a holding force of about 2700 N (sold as "600 lb") and draws roughly half an ampere at 12 V, about 6 W. With the steel plate flat against the poles there is almost no air gap, so a small mmf drives a large flux. Cut the current and the door is free at once, which is why these locks fail safe when the fire alarm cuts their supply.

## The brushed DC motor

A permanent-magnet **brushed DC motor** has magnets on the stationary part (the **stator**) and coils on the rotating part (the **rotor** or **armature**). There is one problem to solve. After half a turn, a coil side that was under the north pole is under the south pole, and the force on it reverses. The **commutator** fixes this. It is a ring of copper segments on the shaft, touched by two carbon **brushes**. As the rotor turns, the segments swap the connections so that the current in each coil reverses every half turn and the torque always pushes the same way. Real rotors carry many coils on many segments, so the torque is nearly steady.

```figure
caption: Left: current in the rotor conductors crosses the field of the magnets, and the two forces form a torque. Right: the electrical model of the rotor winding is a resistance, an inductance and a back-EMF source in series.
<svg viewBox="0 0 720 310">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <rect x="50" y="100" width="56" height="120" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="294" y="100" width="56" height="120" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="78" y="168" fill="#eef3e2" font-size="18" font-weight="600" text-anchor="middle">N</text>
  <text x="322" y="168" fill="#eef3e2" font-size="18" font-weight="600" text-anchor="middle">S</text>
  <circle cx="200" cy="160" r="62" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="110" y1="130" x2="132" y2="130" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line x1="268" y1="130" x2="290" y2="130" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line x1="110" y1="160" x2="132" y2="160" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line x1="268" y1="160" x2="290" y2="160" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line x1="110" y1="190" x2="132" y2="190" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line x1="268" y1="190" x2="290" y2="190" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <circle cx="152" cy="160" r="10" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <circle cx="152" cy="160" r="3.5" fill="#e4eeb2"/>
  <circle cx="248" cy="160" r="10" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <line x1="242" y1="154" x2="254" y2="166" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="242" y1="166" x2="254" y2="154" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="152" y1="146" x2="152" y2="108" stroke="#f0a173" stroke-width="3.5" marker-end="url(#aa)"/>
  <line x1="248" y1="174" x2="248" y2="212" stroke="#f0a173" stroke-width="3.5" marker-end="url(#aa)"/>
  <text x="164" y="122" fill="#f0a173" font-size="16" font-weight="600">F</text>
  <text x="236" y="208" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">F</text>
  <text x="121" y="116" fill="#a9bfb2" font-size="15" text-anchor="middle">B</text>
  <path d="M166 76A90 90 0 0 1 234 76" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#am)"/>
  <text x="200" y="62" fill="#eef3e2" font-size="14" text-anchor="middle">torque</text>
  <text x="200" y="266" fill="#e4eeb2" font-size="13" text-anchor="middle">dot: current towards you</text>
  <text x="200" y="284" fill="#e4eeb2" font-size="13" text-anchor="middle">cross: current away from you</text>
  <path d="M440 146 L440 80 L480 80" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(510 80)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M540 80 L554 80" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(590 80)"><path d="M-36 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M626 80 L670 80 L670 136" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(670 160)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M670 184 L670 250 L440 250 L440 194" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(440 170)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <text x="408" y="176" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="end">V</text>
  <text x="510" y="56" fill="#eef3e2" font-size="15" text-anchor="middle">R</text>
  <text x="590" y="56" fill="#eef3e2" font-size="15" text-anchor="middle">L</text>
  <text x="636" y="158" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">E = kω</text>
  <text x="636" y="178" fill="#e4eeb2" font-size="13" text-anchor="end">back-EMF</text>
  <line class="flow" x1="452" y1="100" x2="486" y2="100" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <text x="468" y="122" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">I</text>
  <text x="555" y="290" fill="#a9bfb2" font-size="14" text-anchor="middle">Equivalent circuit of the armature</text>
</svg>
```

Electrically, the rotor winding is a resistance $R$, an inductance $L$ and the back-EMF $E = k\omega$ in series. Kirchhoff's voltage law round the loop gives

$$V = IR + L\frac{\mathrm{d}I}{\mathrm{d}t} + k\omega$$

In steady running the current is constant, so the inductor term vanishes:

$$V = IR + k\omega$$

Now substitute $I = T/k$ and solve for speed:

$$\omega = \frac{V}{k} - \frac{R}{k^2}T$$

This is the **torque-speed line**, the most useful graph of any motor. It is a straight line between two end points.

- **No-load speed.** With no torque, no current is needed, and the motor speeds up until the back-EMF equals the supply: $\omega_0 = V/k$.
- **Stall.** With the shaft held, $\omega = 0$, there is no back-EMF and the current is limited only by the resistance: $I_s = V/R$. The **stall torque** is $T_s = kV/R$.

Read the two equations again and notice who controls what. The *voltage* sets the speed. The *load torque* sets the current. A motor does not "draw its rated current"; it draws whatever current the load torque demands.

Hobby motors often quote a **Kv rating** in rev/min per volt instead of $k$. It is the same information upside down, since $\omega_0 = V/k$. Converting rev/min to rad/s gives

$$k = \frac{60}{2\pi K_v}$$

A low-Kv motor has a high $k$: it turns slowly and gives a large torque per ampere.

### Worked example: reading a motor data sheet

A 12 V motor's data sheet lists a stall current of 6.0 A, and a no-load speed of 5600 rev/min at a no-load current of 0.15 A. Find $R$, $k$ and the friction torque.

**Resistance.** At stall there is no back-EMF: $R = V/I_s = 12/6.0 = 2.0\ \Omega$.

**Constant.** At no load, $E = V - IR = 12 - 0.15 \times 2.0 = 11.7\ \text{V}$ and $\omega = 5600 \times 2\pi/60 = 586\ \text{rad/s}$. So $k = 11.7/586 = 0.020\ \text{N m/A}$.

**Friction.** The motor needs 0.15 A just to turn itself. That current produces a torque $kI_0 = 0.020 \times 0.15 = 3.0\ \text{mN m}$, which is what the bearings, brushes and air drag absorb. We call $I_0$ the **no-load current** and subtract it whenever we want the useful torque at the shaft: $T = k(I - I_0)$.

**Stall torque at the shaft.** $k(I_s - I_0) = 0.020 \times 5.85 = 0.117\ \text{N m}$.

Four numbers from a data sheet have given a complete model of the motor.

### Worked example: finding the operating point

The same motor drives a load that needs 0.040 N m. Find the current, speed, output power, efficiency and heat.

**Current.** $I = T/k + I_0 = 0.040/0.020 + 0.15 = 2.15\ \text{A}$.

**Back-EMF and speed.** $E = 12 - 2.15 \times 2.0 = 7.7\ \text{V}$, so $\omega = 7.7/0.020 = 385\ \text{rad/s}$, which is 3680 rev/min.

**Power.** Output: $T\omega = 0.040 \times 385 = 15.4\ \text{W}$. Input: $VI = 12 \times 2.15 = 25.8\ \text{W}$.

**Efficiency.** $\eta = 15.4/25.8 = 60\%$.

**Heat.** The difference, 10.4 W, is heat. Check it: copper loss $I^2R = 2.15^2 \times 2.0 = 9.2\ \text{W}$, plus friction $0.0030 \times 385 = 1.2\ \text{W}$. The books balance.

The load has pulled the speed down from 5600 to 3680 rev/min and nine tenths of the waste heat is $I^2R$ in the copper.

## Power, efficiency and where to run a motor

Where on the torque-speed line should a motor work? Ignore friction for a moment. The output power is the back-EMF times the current:

$$P_{out} = EI = (V - IR)I$$

This is zero at no load (no current) and zero at stall (no back-EMF), with a maximum between. Differentiate and set to zero: $V - 2IR = 0$, so $I = V/(2R)$, exactly half the stall current. The speed is then half the no-load speed and

$$P_{max} = \frac{V^2}{4R}$$

This is the maximum power transfer result of [[electrical/dc-analysis]] in a new setting: the winding resistance is the source resistance and the back-EMF is the load. As there, the efficiency at maximum power is only 50%, because half the supply voltage is lost across $R$.

Without friction the efficiency is simply $\eta = EI/(VI) = E/V = \omega/\omega_0$. The faster the motor runs as a fraction of its no-load speed, the more efficient it is. Friction spoils this at the very top of the range, because near no load almost all the current is the no-load current doing nothing useful. With friction included,

$$\eta = \frac{(V - IR)(I - I_0)}{VI}$$

Multiply out and divide by $VI$: $\eta = 1 - \dfrac{IR}{V} - \dfrac{I_0}{I} + \dfrac{I_0R}{V}$. Differentiating with respect to $I$ gives $-R/V + I_0/I^2 = 0$, so the best current is

$$I = \sqrt{\frac{VI_0}{R}} = \sqrt{I_0 I_s}$$

and substituting back, the best efficiency is

$$\eta_{max} = \left(1 - \sqrt{\frac{I_0}{I_s}}\right)^2$$

A good motor has a small no-load current and a large stall current, which means low friction and low resistance.

```figure
caption: Torque, output power and efficiency of the 12 V worked-example motor, each plotted as a fraction of its own maximum. Power peaks at about half the no-load speed. Efficiency peaks much closer to the no-load speed.
<svg viewBox="0 0 720 350">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="90" y1="290" x2="670" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="90" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <line x1="186.7" y1="290" x2="186.7" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="186.7" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1000</text>
  <line x1="283.3" y1="290" x2="283.3" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="283.3" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">2000</text>
  <line x1="380" y1="290" x2="380" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="380" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">3000</text>
  <line x1="476.7" y1="290" x2="476.7" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="476.7" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">4000</text>
  <line x1="573.3" y1="290" x2="573.3" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="573.3" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">5000</text>
  <line x1="670" y1="290" x2="670" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="670" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">6000</text>
  <line x1="84" y1="290" x2="90" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="295" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="84" y1="178.9" x2="90" y2="178.9" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="183.9" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <line x1="84" y1="67.8" x2="90" y2="67.8" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="72.8" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="380" y="338" fill="#a9bfb2" font-size="15" text-anchor="middle">Speed (rev/min)</text>
  <text x="38" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 38 170)">Fraction of maximum</text>
  <path d="M90 67.8 L95.4 70 L100.8 72.2 L106.2 74.4 L111.6 76.7 L117 78.9 L122.4 81.1 L127.8 83.3 L133.2 85.6 L138.6 87.8 L144 90 L149.4 92.2 L154.8 94.4 L160.2 96.7 L165.6 98.9 L171 101.1 L176.4 103.3 L181.8 105.6 L187.2 107.8 L192.6 110 L198 112.2 L203.4 114.4 L208.8 116.7 L214.2 118.9 L219.6 121.1 L225 123.3 L230.4 125.6 L235.8 127.8 L241.2 130 L246.6 132.2 L252 134.4 L257.4 136.7 L262.8 138.9 L268.2 141.1 L273.6 143.3 L279 145.6 L284.4 147.8 L289.8 150 L295.2 152.2 L300.6 154.4 L306 156.7 L311.4 158.9 L316.8 161.1 L322.2 163.3 L327.6 165.6 L333 167.8 L338.4 170 L343.8 172.2 L349.2 174.4 L354.6 176.7 L360 178.9 L365.4 181.1 L370.8 183.3 L376.2 185.6 L381.6 187.8 L387 190 L392.4 192.2 L397.8 194.4 L403.2 196.7 L408.6 198.9 L414 201.1 L419.4 203.3 L424.8 205.6 L430.2 207.8 L435.6 210 L441 212.2 L446.4 214.4 L451.8 216.7 L457.2 218.9 L462.6 221.1 L468 223.3 L473.4 225.6 L478.8 227.8 L484.2 230 L489.6 232.2 L495 234.4 L500.4 236.7 L505.8 238.9 L511.2 241.1 L516.6 243.3 L522 245.6 L527.4 247.8 L532.8 250 L538.2 252.2 L543.6 254.4 L549 256.7 L554.4 258.9 L559.8 261.1 L565.2 263.3 L570.6 265.6 L576 267.8 L581.4 270 L586.8 272.2 L592.2 274.4 L597.6 276.7 L603 278.9 L608.4 281.1 L613.8 283.3 L619.2 285.6 L624.6 287.8 L630 290" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 290 L93.6 284.1 L97.2 278.3 L100.8 272.6 L104.4 266.9 L108 261.4 L111.6 255.9 L115.2 250.5 L118.8 245.1 L122.4 239.9 L126 234.7 L129.6 229.6 L133.2 224.6 L136.8 219.6 L140.4 214.8 L144 210 L147.6 205.3 L151.2 200.7 L154.8 196.1 L158.4 191.7 L162 187.3 L165.6 183 L169.2 178.7 L172.8 174.6 L176.4 170.5 L180 166.5 L183.6 162.6 L187.2 158.8 L190.8 155 L194.4 151.4 L198 147.8 L201.6 144.3 L205.2 140.8 L208.8 137.5 L212.4 134.2 L216 131 L219.6 127.9 L223.2 124.8 L226.8 121.8 L230.4 119 L234 116.2 L237.6 113.4 L241.2 110.8 L244.8 108.2 L248.4 105.7 L252 103.3 L255.6 101 L259.2 98.7 L262.8 96.6 L266.4 94.5 L270 92.5 L273.6 90.5 L277.2 88.7 L280.8 86.9 L284.4 85.2 L288 83.6 L291.6 82 L295.2 80.6 L298.8 79.2 L302.4 77.9 L306 76.7 L309.6 75.5 L313.2 74.4 L316.8 73.5 L320.4 72.5 L324 71.7 L327.6 71 L331.2 70.3 L334.8 69.7 L338.4 69.2 L342 68.7 L345.6 68.4 L349.2 68.1 L352.8 67.9 L356.4 67.8 L360 67.8 L363.6 67.8 L367.2 67.9 L370.8 68.1 L374.4 68.4 L378 68.7 L381.6 69.2 L385.2 69.7 L388.8 70.3 L392.4 71 L396 71.7 L399.6 72.5 L403.2 73.5 L406.8 74.4 L410.4 75.5 L414 76.7 L417.6 77.9 L421.2 79.2 L424.8 80.6 L428.4 82 L432 83.6 L435.6 85.2 L439.2 86.9 L442.8 88.7 L446.4 90.5 L450 92.5 L453.6 94.5 L457.2 96.6 L460.8 98.7 L464.4 101 L468 103.3 L471.6 105.7 L475.2 108.2 L478.8 110.8 L482.4 113.4 L486 116.2 L489.6 119 L493.2 121.8 L496.8 124.8 L500.4 127.9 L504 131 L507.6 134.2 L511.2 137.5 L514.8 140.8 L518.4 144.3 L522 147.8 L525.6 151.4 L529.2 155 L532.8 158.8 L536.4 162.6 L540 166.5 L543.6 170.5 L547.2 174.6 L550.8 178.7 L554.4 183 L558 187.3 L561.6 191.7 L565.2 196.1 L568.8 200.7 L572.4 205.3 L576 210 L579.6 214.8 L583.2 219.6 L586.8 224.6 L590.4 229.6 L594 234.7 L597.6 239.9 L601.2 245.1 L604.8 250.5 L608.4 255.9 L612 261.4 L615.6 266.9 L619.2 272.6 L622.8 278.3 L626.4 284.1 L630 290" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 290 L91.8 289.3 L93.6 288.6 L95.4 287.9 L97.2 287.2 L99 286.5 L100.8 285.8 L102.6 285.1 L104.4 284.4 L106.2 283.7 L108 283 L109.8 282.3 L111.6 281.6 L113.4 280.9 L115.2 280.2 L117 279.5 L118.8 278.7 L120.6 278 L122.4 277.3 L124.2 276.6 L126 275.9 L127.8 275.2 L129.6 274.5 L131.4 273.8 L133.2 273.1 L135 272.4 L136.8 271.7 L138.6 271 L140.4 270.3 L142.2 269.6 L144 268.9 L145.8 268.2 L147.6 267.5 L149.4 266.8 L151.2 266.1 L153 265.4 L154.8 264.7 L156.6 264 L158.4 263.3 L160.2 262.6 L162 261.9 L163.8 261.2 L165.6 260.5 L167.4 259.8 L169.2 259.1 L171 258.5 L172.8 257.8 L174.6 257.1 L176.4 256.4 L178.2 255.7 L180 255 L181.8 254.3 L183.6 253.6 L185.4 252.9 L187.2 252.2 L189 251.5 L190.8 250.8 L192.6 250.1 L194.4 249.4 L196.2 248.7 L198 248 L199.8 247.3 L201.6 246.6 L203.4 245.9 L205.2 245.2 L207 244.5 L208.8 243.9 L210.6 243.2 L212.4 242.5 L214.2 241.8 L216 241.1 L217.8 240.4 L219.6 239.7 L221.4 239 L223.2 238.3 L225 237.6 L226.8 236.9 L228.6 236.2 L230.4 235.6 L232.2 234.9 L234 234.2 L235.8 233.5 L237.6 232.8 L239.4 232.1 L241.2 231.4 L243 230.7 L244.8 230 L246.6 229.4 L248.4 228.7 L250.2 228 L252 227.3 L253.8 226.6 L255.6 225.9 L257.4 225.2 L259.2 224.6 L261 223.9 L262.8 223.2 L264.6 222.5 L266.4 221.8 L268.2 221.1 L270 220.5 L271.8 219.8 L273.6 219.1 L275.4 218.4 L277.2 217.7 L279 217 L280.8 216.4 L282.6 215.7 L284.4 215 L286.2 214.3 L288 213.6 L289.8 213 L291.6 212.3 L293.4 211.6 L295.2 210.9 L297 210.3 L298.8 209.6 L300.6 208.9 L302.4 208.2 L304.2 207.6 L306 206.9 L307.8 206.2 L309.6 205.5 L311.4 204.9 L313.2 204.2 L315 203.5 L316.8 202.9 L318.6 202.2 L320.4 201.5 L322.2 200.8 L324 200.2 L325.8 199.5 L327.6 198.8 L329.4 198.2 L331.2 197.5 L333 196.8 L334.8 196.2 L336.6 195.5 L338.4 194.9 L340.2 194.2 L342 193.5 L343.8 192.9 L345.6 192.2 L347.4 191.5 L349.2 190.9 L351 190.2 L352.8 189.6 L354.6 188.9 L356.4 188.3 L358.2 187.6 L360 187 L361.8 186.3 L363.6 185.6 L365.4 185 L367.2 184.3 L369 183.7 L370.8 183 L372.6 182.4 L374.4 181.8 L376.2 181.1 L378 180.5 L379.8 179.8 L381.6 179.2 L383.4 178.5 L385.2 177.9 L387 177.3 L388.8 176.6 L390.6 176 L392.4 175.3 L394.2 174.7 L396 174.1 L397.8 173.4 L399.6 172.8 L401.4 172.2 L403.2 171.6 L405 170.9 L406.8 170.3 L408.6 169.7 L410.4 169.1 L412.2 168.4 L414 167.8 L415.8 167.2 L417.6 166.6 L419.4 166 L421.2 165.4 L423 164.8 L424.8 164.2 L426.6 163.6 L428.4 162.9 L430.2 162.3 L432 161.7 L433.8 161.1 L435.6 160.6 L437.4 160 L439.2 159.4 L441 158.8 L442.8 158.2 L444.6 157.6 L446.4 157 L448.2 156.4 L450 155.9 L451.8 155.3 L453.6 154.7 L455.4 154.2 L457.2 153.6 L459 153 L460.8 152.5 L462.6 151.9 L464.4 151.4 L466.2 150.8 L468 150.3 L469.8 149.7 L471.6 149.2 L473.4 148.7 L475.2 148.1 L477 147.6 L478.8 147.1 L480.6 146.6 L482.4 146.1 L484.2 145.6 L486 145 L487.8 144.6 L489.6 144.1 L491.4 143.6 L493.2 143.1 L495 142.6 L496.8 142.1 L498.6 141.7 L500.4 141.2 L502.2 140.8 L504 140.3 L505.8 139.9 L507.6 139.5 L509.4 139.1 L511.2 138.6 L513 138.2 L514.8 137.8 L516.6 137.5 L518.4 137.1 L520.2 136.7 L522 136.4 L523.8 136 L525.6 135.7 L527.4 135.4 L529.2 135.1 L531 134.8 L532.8 134.5 L534.6 134.2 L536.4 134 L538.2 133.7 L540 133.5 L541.8 133.3 L543.6 133.1 L545.4 133 L547.2 132.8 L549 132.7 L550.8 132.6 L552.6 132.6 L554.4 132.5 L556.2 132.5 L558 132.5 L559.8 132.6 L561.6 132.6 L563.4 132.7 L565.2 132.9 L567 133.1 L568.8 133.3 L570.6 133.6 L572.4 134 L574.2 134.3 L576 134.8 L577.8 135.3 L579.6 135.9 L581.4 136.6 L583.2 137.3 L585 138.1 L586.8 139 L588.6 140.1 L590.4 141.2 L592.2 142.5 L594 144 L595.8 145.5 L597.6 147.3 L599.4 149.3 L601.2 151.5 L603 153.9 L604.8 156.7 L606.6 159.8 L608.4 163.3 L610.2 167.2 L612 171.6 L613.8 176.7 L615.6 182.5 L617.4 189.2 L619.2 197 L621 206.1 L622.8 216.9 L624.6 229.8 L626.4 245.6 L628.2 265.2 L630 290" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="360" cy="67.8" r="6" fill="#f0a173"/>
  <circle cx="556.3" cy="132.4" r="6" fill="#eef3e2"/>
  <text x="103.5" y="63.8" fill="#e4eeb2" font-size="14" font-weight="600">torque: stall 0.117 N m</text>
  <text x="360" y="112.2" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">power: peak 17 W at half speed</text>
  <text x="544.3" y="118.4" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="end">efficiency: peak 71%</text>
  <text x="644.9" y="263.3" fill="#a9bfb2" font-size="13">no load</text>
</svg>
```

### Worked example: best power and best efficiency

For the 12 V motor ($R = 2.0\ \Omega$, $k = 0.020\ \text{N m/A}$, $I_0 = 0.15\ \text{A}$, $I_s = 6.0\ \text{A}$), find the points of maximum efficiency and maximum output power.

**Maximum efficiency.** $I = \sqrt{0.15 \times 6.0} = 0.95\ \text{A}$. Then $\eta_{max} = (1 - \sqrt{0.15/6.0})^2 = (1 - 0.158)^2 = 71\%$. The speed is $(12 - 0.95 \times 2.0)/0.020 = 505\ \text{rad/s}$, or 4820 rev/min. The shaft torque is $0.020 \times (0.95 - 0.15) = 16\ \text{mN m}$ and the output is 8.1 W.

**Maximum power.** With friction the peak moves slightly, to $I = (I_s + I_0)/2 = 3.08\ \text{A}$. The speed is $(12 - 6.15)/0.020 = 293\ \text{rad/s}$ (2790 rev/min), the torque is $0.020 \times 2.93 = 58.5\ \text{mN m}$ and the output is $0.0585 \times 293 = 17.1\ \text{W}$. The efficiency is $17.1/(12 \times 3.08) = 46\%$, so 20 W becomes heat.

The motor can deliver twice the power at the second point, but it wastes more than it delivers and a small motor will not survive 20 W of heating for long. The continuous rating of a motor is a thermal limit, set by how well it sheds heat, exactly as for the transistors in [[electrical/semiconductors]].

This is the reason for gearboxes. Motors are efficient at high speed and low torque. Most loads want low speed and high torque. A gearbox of ratio $n$ divides the speed by $n$ and multiplies the torque by $n$ (less a few per cent of loss), which moves the motor up its torque-speed line to where it runs cool. Choosing the ratio is taken further in [[robotics/actuators]].

> [!real] Nearly half the world's electricity turns a shaft
> The International Energy Agency estimates that electric motors and the systems they drive, such as pumps, fans, compressors and conveyors, use more than 40% of all the electricity generated in the world. That makes them the largest single use of electricity, well ahead of lighting. A gain of a few per cent in motor efficiency, or a variable-speed drive that lets a pump slow down instead of throttling its flow with a valve, saves energy on the scale of whole power stations.

## Starting, stopping and stalling

So far the motor has been in steady running. What happens when you first switch it on?

At the first instant the rotor is still, so there is no back-EMF and the current rushes towards the stall value $V/R$. That current gives a large torque, the rotor accelerates, the back-EMF grows, and the current falls. To find how fast, apply Newton's second law for rotation to a rotor and load with total moment of inertia $J$, against a load torque $T_L$:

$$J\frac{\mathrm{d}\omega}{\mathrm{d}t} = kI - T_L$$

The winding's inductance acts so quickly that we can ignore it here, so $I = (V - k\omega)/R$. Substituting and rearranging:

$$\frac{JR}{k^2}\frac{\mathrm{d}\omega}{\mathrm{d}t} + \omega = \frac{V}{k} - \frac{R}{k^2}T_L$$

This is the first-order equation of [[electrical/transients]]. The right-hand side is the final speed, which is the torque-speed line again. The speed approaches it exponentially with the **mechanical time constant**

$$\tau_m = \frac{JR}{k^2}$$

For the 12 V motor with $J = 2.0 \times 10^{-5}\ \text{kg m}^2$, $\tau_m = 2.0 \times 10^{-5} \times 2.0/0.020^2 = 0.10\ \text{s}$. It reaches 63% of its final speed in a tenth of a second and is within 1% after five time constants, half a second. The winding has its own **electrical time constant** $\tau_e = L/R$. With $L = 1.0\ \text{mH}$ that is 0.5 ms, two hundred times shorter, which justifies ignoring it.

Three practical consequences follow.

- **Starting current.** Every start draws close to the stall current for a moment. The supply, the wiring and the driver transistors must survive it. Large motors are started gently, by raising the voltage gradually, for this reason.
- **Stalling.** A jammed motor sits at the stall current indefinitely. The 12 V motor then takes $12 \times 6.0 = 72\ \text{W}$ and turns all of it into heat, seven times its heating at the normal operating point. Stalled motors burn out their windings unless a fuse or a current limit steps in.
- **Braking and generating.** Spin the shaft of an unpowered motor and $E = k\omega$ appears at its terminals: it is a generator. If a running motor's supply voltage is suddenly lowered below its back-EMF, the current reverses, the torque reverses, and the motor brakes the load while pushing energy back into the supply. This is **regenerative braking**.

> [!real] Braking that refills the battery
> An electric car, tram or train slows down mainly by using its drive motors as generators. The controller sets the motor voltage below the back-EMF, the current flows backwards into the battery or the overhead line, and the kinetic energy of the vehicle is recovered instead of being turned into heat in brake discs. The friction brakes are kept for emergency stops and for the last few metres, where the back-EMF is too small to be useful.

> [!watch] No mechanical work does not mean no power
> A motor holding a robot arm still does zero mechanical work, because nothing moves. But it must still supply torque, torque needs current, and current in the winding resistance makes heat $I^2R$. Holding a load at standstill is a stall condition and is often the hardest thermal case in a design.

## Controlling speed and direction: PWM and the H-bridge

Speed follows voltage, so controlling a motor means controlling its voltage. A series resistor would do it, but would waste power as heat. The efficient way is to switch the full supply on and off rapidly with a transistor and let the motor respond to the average. This is **pulse width modulation** (PWM). The switch is on for a fraction $D$ of each cycle, the **duty cycle**, so the mean voltage at the motor is

$$V_{mean} = DV$$

The winding inductance is what makes this work. It resists changes of current, so if the switching period is much shorter than $\tau_e = L/R$ the current stays nearly steady while the voltage jumps between $V$ and zero. The motor then behaves as if it were connected to a smooth supply of $DV$, and all the earlier equations hold with $V$ replaced by $DV$.

The current is not perfectly smooth. While the switch is on, the voltage across the inductance is the supply minus the average motor voltage, $V - DV$. So the current rises at a rate $V(1 - D)/L$ for a time $D/f$, where $f$ is the switching frequency. The peak-to-peak **ripple** is

$$\Delta I = \frac{VD(1 - D)}{Lf}$$

It is largest at $D = 0.5$ and falls as the frequency rises. During the off time the current must keep flowing, because an inductor will not let it stop. It circulates through a **freewheel diode** or through a second transistor that is switched on for the purpose. Without that path the inductance would generate a voltage spike large enough to destroy the switch, as you saw with the relay coil in [[electrical/semiconductors]].

```figure
caption: Left: an H-bridge driving a motor forwards through Q1 and Q4. Closing Q3 and Q2 instead reverses the current. Right: with PWM the bridge output jumps between the supply and zero, and the winding inductance smooths the current into a small ripple about its mean.
<svg viewBox="0 0 720 350">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="80" y1="60" x2="360" y2="60" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="80" y1="300" x2="360" y2="300" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="70" y="65" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">+V</text>
  <text x="70" y="305" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">0 V</text>
  <g transform="translate(120 110) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="16" y2="-2" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round"/></g>
  <text x="98" y="115" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Q1</text>
  <g transform="translate(120 250) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <text x="98" y="255" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Q2</text>
  <g transform="translate(320 110) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <text x="342" y="115" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="start">Q3</text>
  <g transform="translate(320 250) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="16" y2="-2" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round"/></g>
  <text x="342" y="255" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="start">Q4</text>
  <path d="M120 60 L120 86" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M120 134 L120 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M120 274 L120 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 60 L320 86" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 134 L320 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 274 L320 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M120 180 L194 180" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M246 180 L320 180" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(220 180)"><circle r="26" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-10 9V-9L0 4L10 -9V9" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <circle cx="120" cy="180" r="4.5" fill="#eef3e2"/>
  <circle cx="320" cy="180" r="4.5" fill="#eef3e2"/>
  <path class="flow" d="M138 70V164H190M250 164H302V290" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#al)"/>
  <text x="220" y="336" fill="#a9bfb2" font-size="14" text-anchor="middle">Forward: Q1 and Q4 closed</text>
  <line x1="450" y1="150" x2="640" y2="150" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="450" y1="150" x2="450" y2="60" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <path d="M450 150V80H478.5V150H497.5V80H526V150H545V80H573.5V150H592.5V80H621V150H640" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="450" y1="108" x2="646" y2="108" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"/>
  <text x="652" y="104" fill="#eef3e2" font-size="13">mean</text>
  <text x="652" y="122" fill="#eef3e2" font-size="13">D × V</text>
  <text x="442" y="85" fill="#a9bfb2" font-size="13" text-anchor="end">V</text>
  <text x="442" y="155" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="452" y="50" fill="#e4eeb2" font-size="14" font-weight="600">bridge output voltage</text>
  <line x1="450" y1="290" x2="640" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="450" y1="290" x2="450" y2="200" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <path d="M450 252L478.5 228L497.5 252L526 228L545 252L573.5 228L592.5 252L621 228L640 252" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="452" y="196" fill="#f0a173" font-size="14" font-weight="600">motor current</text>
  <text x="442" y="295" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="622" y1="228" x2="622" y2="252" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/>
  <text x="614" y="274" fill="#eef3e2" font-size="13" text-anchor="end">ripple ΔI</text>
  <text x="545" y="316" fill="#a9bfb2" font-size="14" text-anchor="middle">time</text>
  <text x="545" y="336" fill="#a9bfb2" font-size="14" text-anchor="middle">PWM at duty D = 0.6</text>
</svg>
```

To reverse a motor you must reverse the current. The **H-bridge** does this with four switches, almost always MOSFETs, arranged with the motor as the crossbar of a letter H.

| Switches closed | Result |
|---|---|
| Q1 and Q4 | current flows left to right: forward |
| Q3 and Q2 | current flows right to left: reverse |
| Q2 and Q4 (both low) | motor terminals shorted together: brake |
| none | motor coasts |
| Q1 and Q2, or Q3 and Q4 | supply shorted: never allowed |

The braking state deserves a second look. With its terminals shorted, the motor's own back-EMF drives a current $E/R$ round the loop in the reverse direction and the torque opposes the motion. The kinetic energy becomes heat in the winding.

The last row is called **shoot-through**. If both switches in one leg conduct together, even for a microsecond, they short the supply and can destroy themselves. A MOSFET takes a finite time to turn off, so drivers insert a short **dead time**, with both switches off, at every changeover.

### Worked example: PWM frequency and bridge losses

The 12 V motor ($R = 2.0\ \Omega$, $L = 1.0\ \text{mH}$, $k = 0.020\ \text{N m/A}$) drives the 0.040 N m load from an H-bridge at 60% duty. Find the speed, the current ripple at 1 kHz and at 20 kHz, and the conduction loss in the bridge if each MOSFET has an on-resistance of 25 mΩ.

**Speed.** The load still needs 2.15 A. $V_{mean} = 0.60 \times 12 = 7.2\ \text{V}$, so $E = 7.2 - 2.15 \times 2.0 = 2.9\ \text{V}$ and $\omega = 2.9/0.020 = 145\ \text{rad/s}$, or 1380 rev/min.

**Ripple at 1 kHz.** $\Delta I = \dfrac{12 \times 0.6 \times 0.4}{1.0 \times 10^{-3} \times 1000} = 2.9\ \text{A}$. That is larger than the mean current. The period, 1 ms, is longer than $\tau_e = 0.5\ \text{ms}$, so the current is not being smoothed at all: it surges and dies in every cycle. The motor whines at 1 kHz and runs hotter, because heating depends on the square of the current.

**Ripple at 20 kHz.** $\Delta I = 2.88/20 = 0.14\ \text{A}$, under 7% of the mean, and 20 kHz is above the range of human hearing.

**Bridge loss.** The current always passes through two MOSFETs in series: $P = I^2 \times 2R_{on} = 2.15^2 \times 0.050 = 0.23\ \text{W}$. An older bridge built from bipolar transistors, which drops about 2 V in total, would waste $2.15 \times 2 = 4.3\ \text{W}$ and need a heatsink.

Higher frequency is not free. Each switching edge costs a little energy in the transistors, so switching loss rises with frequency. Small motor drives usually settle between about 16 and 40 kHz.

> [!try] Hear the PWM
> If you have a microcontroller and a motor driver board, run a small motor at 50% duty and change the PWM frequency from 200 Hz to 20 kHz. You will hear the pitch of the whine rise and then disappear. Feel which setting leaves the motor warmest after a minute under the same load.

## Brushless motors and electronic speed controllers

Brushes wear out, spark, and limit speed. They also put the heat-producing windings on the rotor, where heat can escape only through the air gap and the shaft. The **brushless DC motor** (BLDC) turns the machine inside out. The permanent magnets go on the rotor. The windings go on the stator, where they are bolted to the frame and easily cooled. Nothing touches the rotor except its bearings.

With no commutator, something else must switch the current in step with the rotor. That job passes to electronics. The stator has three windings, called phases A, B and C, joined at a common point. Each phase end connects to a half-bridge, one MOSFET to the positive rail and one to ground. Three half-bridges make six MOSFETs: this is a **three-phase inverter**, and together with a microcontroller it forms the **electronic speed controller** (ESC).

```figure
caption: A brushless motor drive. Six switches connect each of the three stator windings to either supply rail. Here A is high and B is low, so current flows in through A and out through B, and the stator field they create pulls the magnet rotor round. The controller steps through six such patterns per electrical revolution.
<svg viewBox="0 0 720 360">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="50" y1="60" x2="320" y2="60" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="50" y1="300" x2="320" y2="300" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="44" y="50" fill="#eef3e2" font-size="15" font-weight="600">+V</text>
  <text x="44" y="326" fill="#eef3e2" font-size="15" font-weight="600">0 V</text>
  <g transform="translate(100 110) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="16" y2="-2" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(100 250) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M100 60 L100 86" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100 134 L100 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100 274 L100 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="100" cy="180" r="4.5" fill="#eef3e2"/>
  <path d="M100 180 L128 180" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="134" cy="180" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="146" y="186" fill="#e4eeb2" font-size="17" font-weight="600">A</text>
  <g transform="translate(190 110) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(190 250) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="16" y2="-2" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M190 60 L190 86" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M190 134 L190 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M190 274 L190 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="190" cy="180" r="4.5" fill="#eef3e2"/>
  <path d="M190 180 L218 180" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="224" cy="180" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="236" y="186" fill="#e4eeb2" font-size="17" font-weight="600">B</text>
  <g transform="translate(280 110) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(280 250) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M280 60 L280 86" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M280 134 L280 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M280 274 L280 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="280" cy="180" r="4.5" fill="#eef3e2"/>
  <path d="M280 180 L308 180" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="314" cy="180" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="326" y="186" fill="#e4eeb2" font-size="17" font-weight="600">C</text>
  <text x="185" y="346" fill="#a9bfb2" font-size="14" text-anchor="middle">Six switches: three half-bridges</text>
  <circle cx="540" cy="180" r="118" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3"/>
  <circle cx="540" cy="180" r="96" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <g transform="translate(540 106) rotate(0)"><rect x="-24" y="-13" width="48" height="26" rx="3" fill="#4f9a6e" stroke="#e4eeb2" stroke-width="2.5"/></g>
  <text x="540" y="50" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">A</text>
  <g transform="translate(475.9 217) rotate(-120)"><rect x="-24" y="-13" width="48" height="26" rx="3" fill="#4f9a6e" stroke="#e4eeb2" stroke-width="2.5"/></g>
  <text x="422.2" y="254" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">B</text>
  <g transform="translate(604.1 217) rotate(-240)"><rect x="-24" y="-13" width="48" height="26" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/></g>
  <text x="657.8" y="254" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">C</text>
  <g class="spin"><circle cx="540" cy="180" r="40" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/><path d="M500 180A40 40 0 0 1 580 180Z" fill="#e4eeb2" stroke="#eef3e2" stroke-width="2.5"/><circle cx="540" cy="180" r="7" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/></g>
  <text x="540" y="346" fill="#a9bfb2" font-size="14" text-anchor="middle">Stator windings and magnet rotor</text>
  <line class="flow" x1="352" y1="180" x2="404" y2="180" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
</svg>
```

In the simplest scheme, **six-step commutation**, the controller connects one phase to the positive rail and one to ground, and leaves the third floating. The two driven windings produce a stator field, and the rotor magnet turns to follow it. Before the rotor catches up, the controller moves on to the next pair. Six patterns make one electrical revolution, and the stator field always stays ahead of the rotor.

To switch at the right moments the controller must know where the rotor is. There are two common methods. **Hall-effect sensors** in the stator detect the rotor magnets directly, which works from standstill. **Sensorless** drives measure the back-EMF on the floating phase, which crosses zero at a known rotor position. This needs no extra parts, but at standstill there is no back-EMF to measure, so a sensorless ESC starts the motor blind, stepping slowly until a signal appears.

A rotor with $p$ pairs of magnet poles passes through $p$ electrical revolutions per mechanical turn. At $n$ rev/min the electrical frequency is

$$f_e = \frac{p\,n}{60}$$

The useful surprise is that, seen from the DC supply, a brushless motor with its controller obeys the same equations as a brushed motor: $T = kI$, $E = k\omega$ and $V_{mean} = IR + k\omega$. The ESC applies PWM to the active switches, so the throttle signal is simply the duty cycle. Everything you learned about torque-speed lines, efficiency and stall carries over, with $R$ taken as the resistance of the two windings in series.

Better drives replace the six steps with smoothly varying sinusoidal currents in all three windings. This is **field-oriented control**. It measures the phase currents and steers them so that the stator field stays exactly 90° ahead of the rotor, which gives the most torque per ampere, less noise and smooth torque at low speed. The three currents are the three-phase set you met in [[electrical/ac-circuits]]. Electric cars, e-bikes and robot joints all use it.

### Worked example: a drone motor in a climb

A quadcopter motor is rated at 920 Kv. The resistance between two phases is 0.12 Ω and the no-load current is 0.50 A. The battery gives 11.1 V. In a fast climb the propeller needs 0.10 N m at 6000 rev/min. Find the motor current, the duty cycle the ESC must apply, the efficiency, and the electrical frequency if the rotor has 14 poles.

**Constant.** $k = \dfrac{60}{2\pi \times 920} = 0.0104\ \text{N m/A}$.

**Current.** $I = T/k + I_0 = 0.10/0.0104 + 0.50 = 10.1\ \text{A}$.

**Voltage.** $\omega = 6000 \times 2\pi/60 = 628\ \text{rad/s}$, so $E = 0.0104 \times 628 = 6.52\ \text{V}$. Then $V_{mean} = 6.52 + 10.1 \times 0.12 = 7.74\ \text{V}$.

**Duty.** $D = 7.74/11.1 = 70\%$. There is throttle in reserve.

**Efficiency.** Output: $0.10 \times 628 = 62.8\ \text{W}$. Input: $7.74 \times 10.1 = 78.4\ \text{W}$. $\eta = 80\%$. Of the 15.6 W lost, 12.3 W is $I^2R$ in the windings.

**Battery current.** The battery supplies 78.4 W at 11.1 V, which is 7.1 A. This is less than the 10.1 A in the motor. The ESC and the winding inductance together act as a step-down converter: lower voltage, higher current, the same power.

**Electrical frequency.** 14 poles is 7 pole pairs: $f_e = 7 \times 6000/60 = 700\ \text{Hz}$. With six steps per electrical cycle the ESC changes its switch pattern 4200 times a second.

At full throttle and no load the motor would approach $920 \times 11.1 = 10\,200$ rev/min. The propeller's torque rises steeply with speed, so the real top speed is well below that.

> [!real] Flying on Mars at 2400 rev/min
> NASA's Ingenuity helicopter made the first powered flight on another planet on 19 April 2021. The atmosphere of Mars is only about 1% as dense as Earth's at the surface, so to lift its 1.8 kg mass the two 1.2 m rotors had to spin at about 2400 rev/min, several times faster than the rotor of a passenger helicopter on Earth. Brushless motors drove them. They were the natural choice: light and efficient, with no brushes to wear out or arc in the thin, dusty atmosphere, and with their speed set precisely by the electronics.

## Going deeper

**The full dynamic model.** Keeping the inductance, a DC motor with no load torque obeys two coupled equations:

$$L\frac{\mathrm{d}I}{\mathrm{d}t} + RI + k\omega = V \qquad\qquad J\frac{\mathrm{d}\omega}{\mathrm{d}t} = kI$$

Use the second to replace $I$ by $(J/k)\,\mathrm{d}\omega/\mathrm{d}t$ in the first and divide by $k$:

$$\tau_m\tau_e\frac{\mathrm{d}^2\omega}{\mathrm{d}t^2} + \tau_m\frac{\mathrm{d}\omega}{\mathrm{d}t} + \omega = \frac{V}{k}$$

This is the second-order equation of the series RLC circuit in [[electrical/transients]]. The comparison is exact if the spinning rotor is treated as a capacitor of value $J/k^2$: it stores energy $\tfrac{1}{2}J\omega^2$ and its "voltage" is the back-EMF. The response is overdamped when $\tau_m > 4\tau_e$, which is true of most motors, so the first-order model is usually enough. This pair of equations is the starting point for the motor models in [[robotics/modelling]] and the speed and position loops of [[robotics/pid]].

**The operating envelope.** A real drive has two limits, not one. The supply voltage sets the torque-speed line: above it there is not enough voltage to overcome the back-EMF. The controller's current limit sets a ceiling on torque, $T_{max} = k(I_{max} - I_0)$, to protect the transistors and the windings. The usable region is the area under both. At low speed the drive is current-limited and torque is constant. At high speed it is voltage-limited and torque falls along the line.

### Worked example: an e-bike on a hill

An e-bike has a 36 V battery and a direct-drive hub motor with $k = 1.2\ \text{N m/A}$ and $R = 0.25\ \Omega$ in a wheel of radius 0.33 m. Bike and rider have a mass of 100 kg. The rolling resistance coefficient is 0.008, the drag area $C_dA$ is 0.50 m² and the air density is 1.2 kg/m³. With the motor alone at full throttle, find the steady speed up a 6% slope, the current and the efficiency. Ignore the motor's own friction. Then find the steepest slope it can climb if the controller limits the current to 20 A.

**Force needed.** At speed $v$, the resisting force is weight component plus rolling resistance plus drag:

$$F = mg(0.06 + 0.008) + \tfrac{1}{2}\rho C_dA v^2 = 66.7 + 0.30v^2$$

**Force available.** The wheel turns at $\omega = v/r$, so $I = (V - kv/r)/R$ and the drive force is $kI/r$. Both sides depend on $v$, so iterate. Guess that drag is zero.

- $F = 66.7\ \text{N}$. Torque $= 66.7 \times 0.33 = 22.0\ \text{N m}$. $I = 22.0/1.2 = 18.3\ \text{A}$. $E = 36 - 18.3 \times 0.25 = 31.4\ \text{V}$. $\omega = 31.4/1.2 = 26.2\ \text{rad/s}$, so $v = 8.64\ \text{m/s}$.
- Now include drag at that speed: $F = 66.7 + 0.30 \times 8.64^2 = 89.1\ \text{N}$, giving $I = 24.5\ \text{A}$ and $v = 8.22\ \text{m/s}$.
- Again: $F = 87.0\ \text{N}$, $I = 23.9\ \text{A}$, $v = 8.26\ \text{m/s}$.

The answer has settled at $v = 8.25\ \text{m/s}$ (30 km/h) with $F = 87.1\ \text{N}$ and $I = 24.0\ \text{A}$.

**Efficiency.** Output: $Fv = 87.1 \times 8.25 = 719\ \text{W}$. Input: $36 \times 24.0 = 863\ \text{W}$. $\eta = 83\%$, and 144 W heats the windings.

**With the 20 A limit.** The motor cannot reach 24 A, so it cannot hold this speed on this hill. The most torque available is $1.2 \times 20 = 24\ \text{N m}$, a drive force of $24/0.33 = 72.7\ \text{N}$. At low speed drag is negligible, so the steepest slope $s$ satisfies $mg(s + 0.008) = 72.7$, giving $s = 72.7/981 - 0.008 = 6.6\%$. On anything steeper the rider must pedal.

On the flat the same method gives 33 km/h at 9.2 A and 94% efficiency. A direct-drive motor is at its best cruising fast and at its worst grinding slowly up a hill, which is why many e-bikes put the motor at the crank so that it works through the bicycle's gears.

**Other machines.** The same two laws run every electric machine. An induction motor, the workhorse of industry since Nikola Tesla's patents of 1888, has no magnets or brushes: a rotating three-phase stator field induces the rotor currents it then pushes against. The generators in power stations and wind turbines, described in [[energy/wind-hydro]], are synchronous machines, close relatives of the brushless motor run in reverse. The transformer is a magnetic circuit with two coils and no moving part at all.

> [!real] The first motor was a wire in a cup of mercury
> In September 1821, at the Royal Institution in London, Michael Faraday hung a stiff wire so that its lower end dipped into a pool of mercury with a bar magnet standing upright in the middle. When he passed a current down the wire and out through the mercury, the wire circled the magnet for as long as the current flowed. It did no useful work, but it was the first device to turn electric current into continuous rotation. Ten years later Faraday found the generator law as well.

## Explore it

```lab
title: Load the motor
intro: Raise the load torque on a DC motor and watch where the input power goes, then change the supply voltage and the motor's two constants.
var TL = 40 | 0..110 step 1 | Load torque | mN m
var V = 12 | 3..24 step 0.5 | Supply voltage | V
var R = 2 | 0.5..5 step 0.1 | Winding resistance | Ω
var k = 20 | 10..60 step 1 | Motor constant | mN m/A
const I0 = 0.15
out I = min(TL/k + I0, V/R) | Current | A
out w = max(0, (V - I*R)*1000/k) | Angular speed | rad/s
out n = w*60/(2*pi) | Rotational speed | rev/min
out Pout = TL*w/1000 | Mechanical output power | W
out heat = V*I - Pout | Heat produced in the motor | W
out eff = 100*Pout/(V*I) | Efficiency | %
plot Pout, heat vs TL | Output power and heat against load torque
try: The starting values are the 12 V motor of the worked examples. Before you move anything, predict the load torque at which the output power peaks and the torque at which the motor stalls, then check both on the plot. Find the torque at which the heat overtakes the output power: what is the efficiency there, and why? Now raise the supply to 24 V at the 40 mN m load. Which outputs change and which stay the same? Explain each using T = kI and E = kω.
```

## Formulas to know

- $F = BIL$ :: force on a wire of length $L$ carrying current $I$ across a field $B$
- $T = kI \qquad E = k\omega$ :: the two motor equations: torque from current, back-EMF from speed, with the same constant
- $V = IR + k\omega$ :: steady-state voltage equation of a DC motor
- $\omega = \dfrac{V}{k} - \dfrac{R}{k^2}T$ :: the torque-speed line, from no-load speed $V/k$ down to stall torque $kV/R$
- $k = \dfrac{60}{2\pi K_v}$ :: motor constant in N m/A from a Kv rating in rev/min per volt
- $P_{max} = \dfrac{V^2}{4R}$ :: greatest output power, at half the no-load speed, with friction ignored
- $\eta_{max} = \left(1 - \sqrt{I_0/I_s}\right)^2$ :: best efficiency, from the no-load and stall currents
- $\tau_m = \dfrac{JR}{k^2}$ :: mechanical time constant for speeding up
- $V_{mean} = DV \qquad \Delta I = \dfrac{VD(1-D)}{Lf}$ :: mean voltage and current ripple with PWM at duty $D$ and frequency $f$
- $\mathcal{R} = \dfrac{l}{\mu A} \qquad \Phi = \dfrac{NI}{\mathcal{R}}$ :: reluctance of a magnetic path and the flux an mmf drives through it
- $F = \dfrac{B^2A}{2\mu_0}$ :: pull on a pole face of area $A$
- $f_e = \dfrac{p\,n}{60}$ :: electrical frequency of a brushless motor with $p$ pole pairs at $n$ rev/min

## Watch out

- Speed must be in rad/s in $E = k\omega$ and $P = T\omega$. Convert first: $\omega = 2\pi n/60$ for $n$ in rev/min.
- A motor does not draw its "rated current" by itself. The load torque sets the current. The rating is the most the motor can carry continuously without overheating.
- Stall is not a safe resting state. With no back-EMF the current is $V/R$ and all the input power becomes heat.
- Maximum power and maximum efficiency are different operating points. At maximum power the efficiency is below 50%.
- The voltage that matters with PWM is the mean, $DV$, but only if the switching period is much shorter than $L/R$. Too low a PWM frequency gives a large current ripple, noise and extra heating.
- Never let both transistors in one leg of a bridge conduct together. Check that your driver inserts dead time.
- In a magnetic circuit the air gap usually dominates. Leaving it out, or forgetting that the flux crosses two gaps, gives answers wrong by a large factor.
- A Kv rating is a speed per volt with no load. It says nothing about power. A higher Kv motor of the same size is not stronger: it gives less torque per ampere.

## Check yourself

1. [mcq] A DC motor runs with no load from a fixed voltage. What stops it from speeding up for ever?
   - ( ) the winding resistance limits the current
   - (x) the back-EMF rises until it nearly equals the supply, leaving almost no current
   - ( ) the magnets become saturated
   - ( ) the inductance of the winding limits the speed
   > $E = k\omega$ grows with speed. When $E$ approaches $V$ the current $(V - E)/R$ falls to the small value needed for friction, the torque balances and the speed settles at about $V/k$.
2. [mcq] Why does a stalled motor draw its largest current?
   - ( ) the load torque is largest at stall
   - ( ) the winding resistance falls when the rotor stops
   - (x) there is no back-EMF, so the whole supply voltage appears across the winding resistance
   - ( ) the commutator shorts the supply when stationary
   > $I = (V - k\omega)/R$. At $\omega = 0$ this is $V/R$, the largest value it can have with the supply in the forward direction.
3. [num] A wire 50 mm long carries 5.0 A at right angles to a field of 0.80 T. Find the force on it in newtons.
   = 0.2 ± 0.005 N | calc: 0.8*5*0.05
   > $F = BIL = 0.80 \times 5.0 \times 0.050 = 0.20\ \text{N}$.
4. [num] A motor has $k = 0.050\ \text{N m/A}$. Find its back-EMF in volts at 3000 rev/min.
   = 15.7 ± 0.2 V | calc: 0.05*3000*2*pi/60
   > $\omega = 3000 \times 2\pi/60 = 314\ \text{rad/s}$, so $E = k\omega = 0.050 \times 314 = 15.7\ \text{V}$.
5. [mcq] A steel core 400 mm long has a 1 mm air gap cut in it. Why does the gap have such a large effect on the flux?
   - ( ) flux cannot cross air at all
   - ( ) the gap reduces the number of turns that link the flux
   - (x) the permeability of air is thousands of times lower than that of steel, so the short gap has a reluctance comparable to or larger than the whole core
   - ( ) the gap makes the core saturate
   > $\mathcal{R} = l/(\mu A)$. With $\mu_r$ of a few thousand for steel and 1 for air, 1 mm of air is worth metres of steel.
6. [num] A coil of 500 turns carrying 2.0 A is wound on a core with a single 2.0 mm air gap. Treat the iron as having no reluctance. Find the flux density in the gap in tesla.
   = 0.628 ± 0.01 T | calc: 4e-7*pi*500*2/0.002
   > $\Phi = NI/\mathcal{R}_{gap}$ and $B = \Phi/A$, so $B = \mu_0NI/g = 4\pi \times 10^{-7} \times 1000/0.0020 = 0.63\ \text{T}$. The area cancels.
7. [num] A 24 V motor has $R = 0.80\ \Omega$ and $k = 0.060\ \text{N m/A}$. Ignoring friction, find its stall torque in N m.
   = 1.8 ± 0.03 N m | calc: 0.06*24/0.8
   > $I_s = V/R = 30\ \text{A}$ and $T_s = kI_s = 0.060 \times 30 = 1.8\ \text{N m}$.
8. [num] For the motor of question 7, find the ideal no-load speed in rev/min.
   = 3820 ± 30 rev/min | calc: 24/0.06*60/(2*pi)
   > $\omega_0 = V/k = 400\ \text{rad/s}$, and $400 \times 60/(2\pi) = 3820\ \text{rev/min}$.
9. [num] The motor of question 7 drives a load of 0.45 N m. Find its speed in rev/min.
   = 2865 ± 25 rev/min | calc: (24-0.45/0.06*0.8)/0.06*60/(2*pi)
   > $I = T/k = 7.5\ \text{A}$. $E = 24 - 7.5 \times 0.80 = 18\ \text{V}$. $\omega = 18/0.060 = 300\ \text{rad/s} = 2865\ \text{rev/min}$. The efficiency is $E/V = 75\%$.
10. [mcq] Two brushless motors are the same size and mass. One is rated 500 Kv and the other 1000 Kv. Which statement is true?
   - ( ) the 1000 Kv motor gives twice the torque at the same current
   - (x) the 500 Kv motor gives twice the torque at the same current, and half the speed at the same voltage
   - ( ) the 1000 Kv motor is twice as powerful
   - ( ) Kv does not affect torque
   > $k = 60/(2\pi K_v)$, so halving Kv doubles $k$. Torque per ampere doubles and speed per volt halves. The power the motor can handle depends on its size and cooling, not on Kv.
11. [num] A small drone motor is rated at 2300 Kv. Find its motor constant in mN m/A.
   = 4.15 ± 0.05 mN m/A | calc: 60/(2*pi*2300)*1000
   > $k = 60/(2\pi \times 2300) = 4.15 \times 10^{-3}\ \text{N m/A}$.
12. [mcq] A motor is driven by PWM at 50% duty. The PWM frequency is raised from 2 kHz to 20 kHz. What changes?
   - ( ) the mean voltage and the speed rise tenfold
   - ( ) the mean voltage falls
   - (x) the mean voltage is unchanged and the current ripple falls to a tenth
   - ( ) nothing changes at all
   > $V_{mean} = DV$ does not depend on frequency. $\Delta I = VD(1-D)/(Lf)$ is inversely proportional to it.
13. [num] The 12 V motor of the worked examples ($R = 2.0\ \Omega$, $k = 0.020\ \text{N m/A}$) is driven at 75% duty and draws 1.0 A. Find its speed in rev/min.
   = 3342 ± 30 rev/min | calc: (0.75*12-1*2)/0.02*60/(2*pi)
   > $V_{mean} = 9.0\ \text{V}$. $E = 9.0 - 1.0 \times 2.0 = 7.0\ \text{V}$. $\omega = 7.0/0.020 = 350\ \text{rad/s} = 3342\ \text{rev/min}$.
14. [num] A motor winding of inductance 0.50 mH is driven from 24 V by PWM at 10 kHz and 50% duty. Find the peak-to-peak current ripple in amperes.
   = 1.2 ± 0.03 A | calc: 24*0.5*0.5/(0.5e-3*1e4)
   > $\Delta I = \dfrac{VD(1-D)}{Lf} = \dfrac{24 \times 0.25}{0.50 \times 10^{-3} \times 10^4} = 1.2\ \text{A}$.
15. [mcq] In an H-bridge, what happens if the upper and lower transistors of the same leg are both on?
   - ( ) the motor runs at double speed
   - ( ) the motor brakes gently
   - (x) the supply is short-circuited through the two transistors, which can destroy them
   - ( ) nothing, because no current reaches the motor
   > This is shoot-through. Only the two small on-resistances limit the current. Dead time between switching one transistor off and the other on prevents it.
16. [mcq] Why must a PWM motor drive provide a path for current during the off time?
   - ( ) to keep the brushes clean
   - (x) the winding inductance keeps the current flowing, and with no path it would produce a destructive voltage spike
   - ( ) to stop the back-EMF from falling to zero
   - ( ) to charge the supply capacitor
   > $v = L\,\mathrm{d}i/\mathrm{d}t$. Forcing the current to stop at once demands a huge voltage. A freewheel diode or a second transistor lets the current circulate instead.
17. [num] A motor and its load have $J = 5.0 \times 10^{-5}\ \text{kg m}^2$. The motor has $R = 1.2\ \Omega$ and $k = 0.030\ \text{N m/A}$. Find the mechanical time constant in milliseconds.
   = 66.7 ± 1 ms | calc: 5e-5*1.2/0.03^2*1000
   > $\tau_m = JR/k^2 = 5.0 \times 10^{-5} \times 1.2/9.0 \times 10^{-4} = 0.067\ \text{s}$.
18. [num] A brushless motor has 14 magnet poles and spins at 9000 rev/min. Find the electrical frequency in hertz.
   = 1050 ± 5 Hz | calc: 7*9000/60
   > 14 poles is 7 pole pairs. $f_e = pn/60 = 7 \times 9000/60 = 1050\ \text{Hz}$.
19. [mcq] A motor runs from a fixed voltage. With a certain load its speed is 10% below the no-load speed. The load torque is then doubled. Ignoring friction, the speed is now
   - ( ) half of what it was
   - (x) 20% below the no-load speed
   - ( ) 10% below the no-load speed, because voltage sets the speed
   - ( ) zero, because the motor stalls
   > $\omega = V/k - (R/k^2)T$. The drop in speed below $V/k$ is proportional to torque, so doubling the torque doubles the drop from 10% to 20%.
20. [num] A 24 V motor has a stall current of 30 A and a no-load current of 0.60 A. Find its maximum efficiency in per cent.
   = 73.7 ± 0.5 % | calc: (1-sqrt(0.6/30))^2*100
   > $\eta_{max} = (1 - \sqrt{I_0/I_s})^2 = (1 - \sqrt{0.020})^2 = (1 - 0.141)^2 = 0.737$. It occurs at $I = \sqrt{0.60 \times 30} = 4.2\ \text{A}$.
21. [num] A lifting electromagnet has 600 turns carrying 0.80 A on a U-shaped core. Each of its two pole faces has an area of 3.0 cm² and is 0.30 mm from a steel plate. Treat the steel as having no reluctance. Find the total pull on the plate in newtons.
   = 241 ± 5 N | calc: (4e-7*pi*600*0.8/0.0006)^2*3e-4/(4e-7*pi)
   > The flux crosses both gaps, 0.60 mm in total. $B = \mu_0NI/g = 4\pi \times 10^{-7} \times 480/0.00060 = 1.005\ \text{T}$. Each face pulls with $B^2A/(2\mu_0) = 120.6\ \text{N}$, so two faces give 241 N. At 1.0 T the steel is not yet saturated, so the answer is believable.
22. [num] A 4.0 kg robot climbs a 15° ramp at a steady 0.50 m/s. It has two driven wheels of radius 30 mm, each with its own motor and a 30:1 gearbox of efficiency 80%. Each motor has $k = 0.012\ \text{N m/A}$ and $R = 3.0\ \Omega$. Ignoring rolling resistance and motor friction, find the voltage each motor needs. Take $g = 9.81\ \text{m/s}^2$.
   = 7.59 ± 0.1 V | calc: 0.5/0.03*30*0.012 + 4*9.81*sin(15*pi/180)*0.03/2/(30*0.8)/0.012*3
   > Force up the slope: $mg\sin 15° = 10.16\ \text{N}$, so each wheel supplies $10.16 \times 0.030/2 = 0.152\ \text{N m}$. Motor torque: $0.152/(30 \times 0.80) = 6.35\ \text{mN m}$, so $I = 0.529\ \text{A}$. Wheel speed: $0.50/0.030 = 16.7\ \text{rad/s}$, so the motor turns at 500 rad/s and $E = 6.0\ \text{V}$. $V = E + IR = 6.0 + 1.59 = 7.59\ \text{V}$.
23. [num] An e-bike hub motor has $k = 1.2\ \text{N m/A}$ and $R = 0.25\ \Omega$ in a wheel of radius 0.33 m. Travelling at 8.0 m/s, the controller makes the motor brake regeneratively with a current of 15 A. Find the electrical power returned to the battery in watts.
   = 380 ± 5 W | calc: 15*1.2*8/0.33 - 15^2*0.25
   > $\omega = 8.0/0.33 = 24.2\ \text{rad/s}$. Braking torque $= 1.2 \times 15 = 18\ \text{N m}$, so the mechanical power taken from the bike is $18 \times 24.2 = 436\ \text{W}$. The winding loses $I^2R = 56\ \text{W}$. The rest, 380 W, goes to the battery.
24. [open] Explain, using back-EMF, why a motor draws a large current when it starts and when it is stalled, and describe two things a designer can do about it.
   > A good answer: the current is $(V - k\omega)/R$. At standstill $\omega = 0$, so nothing opposes the supply except the small winding resistance and the current is $V/R$, many times the running current. At start this lasts a few mechanical time constants. At stall it lasts until something fails, with all the input power becoming heat. Remedies: ramp the PWM duty up gradually (soft start), add a current limit in the driver that reduces the duty when the measured current is too high, fit a fuse or thermal cut-out, or choose a gear ratio so that the load cannot stall the motor.
25. [open] A robot arm uses a geared DC motor to hold a camera out horizontally. The motor gets very hot although nothing is moving. Explain why, and suggest two changes to the design.
   > A good answer: holding a load still needs torque, torque needs current ($T = kI$), and current in the winding makes heat $I^2R$ whether or not the shaft turns. No mechanical work is done, so the efficiency is zero and all the input is heat. Changes: a higher gear ratio, which cuts the motor torque and so the current (heat falls with the square of the current); a counterweight or spring to carry the static load; a worm gear or a brake that holds position with no current; or a motor with a larger $k$ or lower resistance.
26. [open] You are choosing between a brushed motor with an H-bridge and a brushless motor with an ESC for a small electric boat that runs for hours at a time. Compare them and justify a choice.
   > A good answer weighs: the brushed motor needs only two wires and a simple bridge and costs less, but its brushes wear, spark and limit its life, and its heat is produced on the rotor where it is hard to remove. The brushless motor needs a three-phase inverter and rotor position sensing, but has no wearing parts except bearings, higher efficiency, better cooling because the windings are on the stator, and more power for its mass. For long running hours, where efficiency sets battery life and wear matters, the brushless motor is the better choice. A sensible answer also mentions sealing against water and choosing a low enough Kv to turn the propeller without a gearbox.

## Key terms

- **Flux density** ($B$): the strength of a magnetic field, in tesla; flux per square metre.
- **Back-EMF**: the voltage a turning motor generates in its own windings, proportional to speed and opposing the supply.
- **Motor constant** ($k$): the torque per ampere and also the back-EMF per rad/s of a motor.
- **Kv rating**: the no-load speed of a motor in rev/min for each volt applied.
- **Magnetomotive force** (mmf): the driving effort of a coil in a magnetic circuit, turns times current.
- **Reluctance**: the opposition of a magnetic path to flux, $l/(\mu A)$; the magnetic counterpart of resistance.
- **Saturation**: the limit, near 1.5 to 2 T in iron, above which more current gives little more flux.
- **Commutator**: the segmented copper ring that, with the brushes, reverses the current in each rotor coil every half turn.
- **Torque-speed line**: the straight-line graph from stall torque at zero speed to zero torque at the no-load speed.
- **Stall**: the condition of a powered motor that is not turning: no back-EMF, maximum current and maximum heating.
- **No-load current**: the current a motor draws just to overcome its own friction.
- **Pulse width modulation** (PWM): switching the supply on and off rapidly so that the mean voltage is the duty cycle times the supply.
- **Duty cycle**: the fraction of each PWM period for which the switch is on.
- **H-bridge**: four switches arranged so that a motor can be driven in either direction, braked or left to coast.
- **Shoot-through**: a short circuit across the supply through both transistors of one bridge leg.
- **Dead time**: a short interval with both transistors of a leg off, inserted to prevent shoot-through.
- **Brushless DC motor**: a motor with magnets on the rotor and windings on the stator, commutated electronically.
- **Electronic speed controller** (ESC): a three-phase inverter and its controller, which drive a brushless motor.
- **Regenerative braking**: slowing a load by running the motor as a generator and returning the energy to the supply.
