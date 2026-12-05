---
id: dc-analysis
title: DC circuit analysis: Kirchhoff's laws, nodal and mesh methods, Thévenin and Norton
stage: Circuit theory
minutes: 110
summary: Analyse any network of sources and resistors systematically, reduce it to a two-terminal equivalent, and choose a load to get the power or the efficiency you want.
real: Why your headlights dim when the starter motor turns
keywords: kirchhoff, kcl, kvl, nodal analysis, node voltage, mesh analysis, loop current, superposition, thevenin, norton, equivalent circuit, source transformation, maximum power transfer, voltage divider, loaded divider, internal resistance, wheatstone bridge, load matching, how do i work out the current in each branch, my voltage drops when i connect the load, why does my battery voltage sag, two batteries in parallel, circuit with two sources, simultaneous equations circuit
builds: battery pack, phone charger, led lamp, sensor circuit, weather station, robot, e-bike, drone, solar charger, strain gauge scale, power supply, speaker amplifier, arduino project, battery monitor
prereq: none
---

## First look

Turn the key in an older car at night and the headlights dim for a moment. The battery has not run flat. The starter motor is drawing a few hundred amperes, and that current flowing through the battery's own small internal resistance pulls the terminal voltage down from about 12.6 V to about 10 V. Every lamp, sensor and computer in the car shares that sagging voltage. To predict it you need to treat the battery, the cables and the loads as one connected network.

In [[foundations/circuits]] you met Ohm's law, power, and series and parallel resistors. That is enough for circuits that can be collapsed step by step into one resistor. Most real circuits cannot be: they have several sources, bridges, and branches that are neither in series nor in parallel. This lesson gives you the general methods that always work. By the end you will be able to write and solve the equations for any network of resistors and sources, replace a complicated network by a simple two-terminal equivalent, and decide what load to connect to it.

## Circuits as models

A real circuit is made of wire, components and fields spread through space. Circuit analysis replaces it with a **lumped model**: a set of ideal elements joined by ideal wires. The model is valid when the circuit is much smaller than the wavelength of the signals in it, so that a voltage change appears everywhere on a wire at practically the same instant. At 50 Hz the wavelength is 6000 km, so every circuit you can hold in your hand qualifies. DC (direct current) means that the voltages and currents are constant in time.

Some vocabulary you will use in every problem:

- A **node** is a set of points joined by ideal wire. All points of a node are at the same potential, however the wire is drawn.
- A **branch** is one two-terminal element connected between two nodes.
- A **loop** is any closed path through the circuit. A **mesh** is a loop that has no other loop inside it (a "window pane" of a flat circuit diagram).
- The **reference node**, or ground, is the node we choose to call 0 V. Every other **node voltage** is measured relative to it. The choice is ours. It changes no current and no voltage *difference*.

The ideal elements are:

| Element | Law | Notes |
|---|---|---|
| Resistor | $v = iR$ | $R$ in ohms; conductance $G = 1/R$ in siemens (S) |
| Ideal voltage source | $v = V_s$ for any current | zero internal resistance |
| Ideal current source | $i = I_s$ for any voltage | infinite internal resistance |
| Ideal wire | $v = 0$ | carries any current |
| Open circuit | $i = 0$ | supports any voltage |

A real battery is modelled as an ideal voltage source (its EMF, $\mathcal{E}$) in series with a small **internal resistance** $r$. In this course resistors are drawn as boxes (the IEC symbol). You will also see a zigzag in American texts. They mean the same thing.

### Reference directions and the passive sign convention

Before you can write an equation you must choose, for every branch, an arrow for the current and a $+$ and $-$ for the voltage. These are **reference directions**. They are bookkeeping, not predictions: if you guess the wrong way, the answer simply comes out negative.

The **passive sign convention** ties the two choices together: draw the current arrow entering the terminal marked $+$. With that convention Ohm's law is $v = +iR$ and the power *absorbed* by the element is

$$p = v\,i$$

If $p$ is positive the element absorbs energy (a resistor heating, a battery charging). If $p$ is negative it delivers energy to the rest of the circuit.

> [!key] Signs are the whole game
> Almost every wrong answer in circuit analysis comes from a sign slip, not from wrong physics. Mark the reference directions on the diagram before writing anything, and never change them halfway.

## Kirchhoff's two laws

Gustav Kirchhoff published these laws in 1845, while still a student. They are conservation of charge and conservation of energy, written for circuits.

**Kirchhoff's current law (KCL).** Charge is conserved, and in the lumped model a node cannot store charge. So the charge arriving at a node each second equals the charge leaving it:

$$\sum_{k} i_k = 0 \quad \text{(currents leaving a node, counted with sign)}$$

**Kirchhoff's voltage law (KVL).** Potential is the potential energy per coulomb, and it has a single value at each node. If you carry a test charge round any closed path and return to the start, its potential energy is unchanged. So the voltage rises and drops round any loop add to zero:

$$\sum_{k} v_k = 0 \quad \text{(voltage drops round a closed loop, counted with sign)}$$

```figure
caption: At node A the current arriving equals the current leaving (KCL). Round any closed loop the voltage rises and drops cancel (KVL).
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M110 156 L110 70 L210 70" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M270 70 L450 70" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M510 70 L610 70 L610 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M610 210 L610 290 L110 290 L110 204" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M360 70 L360 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M360 210 L360 290" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(110 180)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(240 70)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(360 180) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(480 70)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(610 180) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <circle cx="360" cy="70" r="6" fill="#e4eeb2"/>
  <circle cx="360" cy="290" r="4.5" fill="#eef3e2"/>
  <text x="360" y="48" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">node A</text>
  <text x="240" y="48" fill="#eef3e2" font-size="15" text-anchor="middle">R1</text>
  <text x="480" y="48" fill="#eef3e2" font-size="15" text-anchor="middle">R3</text>
  <text x="384" y="186" fill="#eef3e2" font-size="15">R2</text>
  <text x="634" y="186" fill="#eef3e2" font-size="15">R4</text>
  <text x="56" y="186" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Vs</text>
  <line class="flow" x1="286" y1="96" x2="336" y2="96" stroke="#e4eeb2" stroke-width="3" marker-end="url(#al)"/>
  <text x="300" y="120" fill="#e4eeb2" font-size="15" font-weight="600">i1</text>
  <line class="flow" x1="336" y1="104" x2="336" y2="150" stroke="#e4eeb2" stroke-width="3" marker-end="url(#al)"/>
  <text x="308" y="146" fill="#e4eeb2" font-size="15" font-weight="600">i2</text>
  <line class="flow" x1="384" y1="96" x2="434" y2="96" stroke="#e4eeb2" stroke-width="3" marker-end="url(#al)"/>
  <text x="396" y="120" fill="#e4eeb2" font-size="15" font-weight="600">i3</text>
  <text x="212" y="96" fill="#a9bfb2" font-size="16" text-anchor="middle">+</text>
  <text x="268" y="96" fill="#a9bfb2" font-size="16" text-anchor="middle">−</text>
  <text x="240" y="100" fill="#a9bfb2" font-size="14" text-anchor="middle">v1</text>
  <path d="M190 215A44 44 0 1 1 262 232" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#aa)"/>
  <text x="226" y="206" fill="#f0a173" font-size="14" text-anchor="middle">loop</text>
  <text x="470" y="176" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">KCL at A:</text>
  <text x="470" y="198" fill="#e4eeb2" font-size="15" text-anchor="middle">i1 = i2 + i3</text>
  <text x="235" y="322" fill="#f0a173" font-size="15" text-anchor="middle">KVL round the loop: Vs − v1 − v2 = 0</text>
</svg>
```

### How many equations do you need?

Suppose a circuit has $b$ branches and $n$ nodes. There are $2b$ unknowns: a voltage and a current for each branch. The element laws give $b$ equations. The other $b$ must come from Kirchhoff's laws:

- KCL gives $n - 1$ independent equations. The equation at the last node is just the sum of all the others, so it adds nothing.
- KVL gives $b - (n - 1) = b - n + 1$ independent equations. For a flat (planar) circuit this is exactly the number of meshes.

Together that is $(n-1) + (b-n+1) = b$ equations, which is what is needed. The circuit in the figure has $b = 5$ and $n = 3$, so 2 KCL equations and 3 KVL equations. Nodal and mesh analysis, below, are tidy ways to write only the smaller of these two sets.

### Worked example: jump-starting a car

A healthy car battery (EMF 12.6 V, internal resistance 0.020 Ω) is connected by two jump leads of 0.010 Ω each to a flat battery (EMF 11.0 V, internal resistance 0.080 Ω), positive to positive and negative to negative. Find the charging current, the terminal voltage of the flat battery, and where the power goes.

**Step 1: draw and mark.** Everything is in one loop. Choose the current $i$ to flow out of the positive terminal of the healthy battery, through a lead, *into* the positive terminal of the flat battery, and back.

**Step 2: KVL round the loop.** Going round in the direction of $i$, we rise 12.6 V through the healthy EMF, drop across each resistance, and drop 11.0 V going through the flat EMF from $+$ to $-$:

$$12.6 - 0.020\,i - 0.010\,i - 11.0 - 0.080\,i - 0.010\,i = 0$$

$$i = \frac{12.6 - 11.0}{0.020 + 0.010 + 0.080 + 0.010} = \frac{1.6}{0.120} = 13.3\ \text{A}$$

**Step 3: terminal voltage.** The flat battery's terminals are its EMF plus the drop across its own internal resistance: $11.0 + 13.3 \times 0.080 = 12.07\ \text{V}$. The healthy battery's terminals are at $12.6 - 13.3 \times 0.020 = 12.33\ \text{V}$. The difference, 0.27 V, is dropped in the two leads.

**Step 4: power check.** The healthy EMF delivers $12.6 \times 13.3 = 168\ \text{W}$. The flat EMF absorbs $11.0 \times 13.3 = 146.7\ \text{W}$ (current enters its $+$ terminal, so it is charging). The resistances dissipate $i^2 R = 13.3^2 \times 0.120 = 21.3\ \text{W}$. And $146.7 + 21.3 = 168\ \text{W}$. Power delivered equals power absorbed. Always make this check: it catches sign errors.

## Dividers and loading

Two results from [[foundations/circuits]] are used so often that they deserve names. For two resistors in series across a voltage $V$, the same current flows through both, so the voltage splits in proportion to resistance. This is the **voltage divider**:

$$V_2 = V\,\frac{R_2}{R_1 + R_2}$$

For two resistors in parallel fed by a current $I$, both have the same voltage, so the current splits in proportion to conductance. This is the **current divider**, and note that the *other* resistor appears on top:

$$I_2 = I\,\frac{R_1}{R_1 + R_2}$$

The divider formula hides an assumption: nothing else is connected to the middle node. As soon as you connect a load there, some current leaves through the load, and the output voltage falls. This is called **loading**, and it is the most common reason a circuit that "works on paper" gives a wrong reading on the bench.

> [!real] The sagging car battery
> A starter motor in a family car draws roughly 150 to 300 A while it cranks. A healthy lead-acid battery has an internal resistance of only a few milliohms, yet at these currents that is enough to drop the terminal voltage by a volt or two. Battery testers in garages use exactly this effect: they apply a heavy load for a few seconds and measure how far the voltage sags. A large sag means high internal resistance, which means a worn battery.

### Worked example: a battery monitor that reads low

A drone's flight controller measures its 3-cell lithium battery (12.6 V when full) through a divider with $R_1 = 30\ \text{k}\Omega$ on top and $R_2 = 10\ \text{k}\Omega$ on the bottom. The analogue input behaves like a 100 kΩ resistor to ground. What does the input actually see?

**Unloaded.** $V_2 = 12.6 \times \dfrac{10}{30 + 10} = 3.15\ \text{V}$. This is what the designer intended, safely below the 3.3 V limit of the input.

**Loaded.** The input resistance is in parallel with $R_2$:

$$R_2 \parallel R_{in} = \frac{10 \times 100}{10 + 100} = 9.09\ \text{k}\Omega$$

$$V_2 = 12.6 \times \frac{9.09}{30 + 9.09} = 2.93\ \text{V}$$

The reading is 7.0% low. Software that expects 3.15 V at full charge will report a full battery as about 11.7 V and may land the drone early.

**The fix.** Either correct for it in software, or make the divider resistors much smaller than the input resistance (at the cost of more wasted current), or put a buffer amplifier between divider and input ([[electrical/op-amps]]). We return to this circuit below, where Thévenin's theorem gives the loaded voltage in one line.

## Nodal analysis

Nodal analysis is KCL written in terms of node voltages. It is the method circuit simulators use, and it is usually the fastest by hand.

1. Choose a reference node (often the one with the most connections, or the negative supply rail) and call it 0 V.
2. Label the voltage of every other node: $v_A, v_B, \dots$ A node joined to the reference by a voltage source has a known voltage, so it needs no equation.
3. At each remaining node write KCL: the sum of the currents *leaving* through every branch is zero. The current leaving node A through a resistor $R$ towards node B is $(v_A - v_B)/R$. A current source pushing current into the node counts as a negative leaving current.
4. Solve the simultaneous equations for the node voltages. Every branch current then follows from Ohm's law.

Because every equation is written in terms of node voltages, KVL is satisfied automatically: the voltage across any branch is a difference of two node voltages, and differences round any loop cancel.

If a voltage source sits between two unknown nodes, its current is not known from Ohm's law. Treat the two nodes as one **supernode**: write a single KCL equation for the pair, and add the source's constraint $v_A - v_B = V_s$ as the second equation.

```figure
caption: The circuit for nodal analysis. With the bottom rail as reference there are only two unknown voltages, at nodes A and B.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M90 156 L90 80 L170 80" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M230 80 L380 80" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M440 80 L640 80 L640 156" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M640 204 L640 290 L90 290 L90 204" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M300 80 L300 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M300 210 L300 290" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M520 80 L520 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M520 210 L520 290" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(90 180)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(200 80)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(300 180) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(410 80)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(520 180) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(640 180) rotate(-90)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-13 0H11M4 -7L12 0L4 7" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <circle cx="300" cy="80" r="6" fill="#e4eeb2"/>
  <circle cx="520" cy="80" r="6" fill="#e4eeb2"/>
  <circle cx="300" cy="290" r="4.5" fill="#eef3e2"/>
  <circle cx="520" cy="290" r="4.5" fill="#eef3e2"/>
  <path d="M394 290h32M400 297h20M406 304h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="300" y="56" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">A</text>
  <text x="520" y="56" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">B</text>
  <text x="200" y="56" fill="#eef3e2" font-size="15" text-anchor="middle">R1 2 kΩ</text>
  <text x="410" y="56" fill="#eef3e2" font-size="15" text-anchor="middle">R3 1 kΩ</text>
  <text x="322" y="176" fill="#eef3e2" font-size="15">R2</text>
  <text x="322" y="196" fill="#eef3e2" font-size="15">4 kΩ</text>
  <text x="542" y="176" fill="#eef3e2" font-size="15">R4</text>
  <text x="542" y="196" fill="#eef3e2" font-size="15">3 kΩ</text>
  <text x="40" y="186" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">12 V</text>
  <text x="678" y="134" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">2 mA</text>
  <text x="410" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">reference node: 0 V</text>
  <line x1="280" y1="104" x2="246" y2="104" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <line x1="320" y1="104" x2="354" y2="104" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <line x1="278" y1="114" x2="278" y2="148" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <text x="190" y="128" fill="#f0a173" font-size="14" text-anchor="middle">currents leaving A</text>
</svg>
```

### Worked example: two unknown nodes

In the circuit of the figure, find $v_A$ and $v_B$ and the current in every resistor.

**Step 1.** The bottom rail is the reference. The node at the top of the 12 V source is known: 12 V. Unknowns: $v_A$ and $v_B$. Work in volts, kilohms and milliamperes, which are consistent units ($\text{V} / \text{k}\Omega = \text{mA}$).

**Step 2: KCL at A** (currents leaving through $R_1$, $R_2$, $R_3$):

$$\frac{v_A - 12}{2} + \frac{v_A}{4} + \frac{v_A - v_B}{1} = 0 \quad\Rightarrow\quad 1.75\,v_A - v_B = 6$$

**Step 3: KCL at B** (leaving through $R_3$ and $R_4$, with 2 mA arriving from the source):

$$\frac{v_B - v_A}{1} + \frac{v_B}{3} - 2 = 0 \quad\Rightarrow\quad -v_A + \tfrac{4}{3}\,v_B = 2$$

**Step 4: solve.** From the second equation $v_A = \tfrac{4}{3}v_B - 2$. Substitute into the first:

$$1.75\left(\tfrac{4}{3}v_B - 2\right) - v_B = 6 \quad\Rightarrow\quad \tfrac{4}{3}v_B = 9.5 \quad\Rightarrow\quad v_B = 7.125\ \text{V}$$

Then $v_A = \tfrac{4}{3}(7.125) - 2 = 7.5\ \text{V}$.

**Step 5: branch currents and check.** Through $R_1$: $(12 - 7.5)/2 = 2.25\ \text{mA}$ into A. Through $R_2$: $7.5/4 = 1.875\ \text{mA}$. Through $R_3$: $(7.5 - 7.125)/1 = 0.375\ \text{mA}$ from A to B. Check KCL at A: $2.25 = 1.875 + 0.375$. Through $R_4$: $7.125/3 = 2.375\ \text{mA}$, which equals $0.375 + 2$ arriving at B. Both nodes balance.

## Mesh analysis

Mesh analysis is the mirror image: KVL written in terms of **mesh currents**. Imagine a current circulating round each mesh. A branch on the outside carries one mesh current. A branch shared by two meshes carries the sum or difference of the two.

1. Draw a mesh current $i_1, i_2, \dots$ in each mesh, all clockwise if you like.
2. Write KVL round each mesh, using Ohm's law with the *net* current in each resistor.
3. Solve for the mesh currents. Branch currents and voltages follow.

Mesh currents satisfy KCL automatically, because each one enters and leaves every node it passes through. If a current source lies on the outside of a mesh, that mesh current is known and needs no equation.

Which method should you choose? Count the unknowns. Nodal analysis needs one equation per unknown node voltage. Mesh analysis needs one per unknown mesh current. Circuits with many parallel branches between few nodes suit nodal analysis. Circuits that are long chains of loops with few of them suit mesh analysis. Mesh analysis only works for circuits that can be drawn flat without crossing wires. Nodal analysis works for anything.

### Worked example: two battery packs in parallel

An e-bike builder connects two packs in parallel to a 2.0 Ω load. Pack A has EMF 12.4 V and internal resistance 0.10 Ω. Pack B has EMF 12.0 V and internal resistance 0.20 Ω. Find the current from each pack and the load voltage.

**Step 1: mesh currents.** Let $i_A$ circulate through pack A and the load, and $i_B$ through pack B and the load, each leaving its pack's positive terminal. Both flow downwards through the load, so the load carries $i_A + i_B$.

**Step 2: KVL round each mesh.**

$$12.4 = 0.10\,i_A + 2.0\,(i_A + i_B) \quad\Rightarrow\quad 2.1\,i_A + 2.0\,i_B = 12.4$$

$$12.0 = 0.20\,i_B + 2.0\,(i_A + i_B) \quad\Rightarrow\quad 2.0\,i_A + 2.2\,i_B = 12.0$$

**Step 3: solve** by Cramer's rule. The determinant is $2.1 \times 2.2 - 2.0 \times 2.0 = 0.62$.

$$i_A = \frac{12.4 \times 2.2 - 2.0 \times 12.0}{0.62} = \frac{3.28}{0.62} = 5.29\ \text{A} \qquad i_B = \frac{2.1 \times 12.0 - 2.0 \times 12.4}{0.62} = \frac{0.40}{0.62} = 0.645\ \text{A}$$

**Step 4: interpret.** The load current is $5.29 + 0.645 = 5.94\ \text{A}$ and the load voltage is $2.0 \times 5.94 = 11.87\ \text{V}$. Pack A supplies 89% of the current although the EMFs differ by only 3%. Small voltage differences between parallel sources cause very unequal sharing, because only the small internal resistances limit the imbalance.

**Step 5: check with one nodal equation.** With the load's top node at $v$: $\dfrac{v - 12.4}{0.10} + \dfrac{v - 12.0}{0.20} + \dfrac{v}{2.0} = 0$ gives $15.5\,v = 184$, so $v = 11.87\ \text{V}$. The same answer from one equation instead of two: this circuit has one unknown node but two meshes.

## Linearity and superposition

Look at the equations in the last two examples. Every unknown appears to the first power, and every source appears alone on the right-hand side. Resistor circuits give **linear** equations. Two consequences follow.

- **Scaling.** Multiply every source by $k$ and every voltage and current is multiplied by $k$.
- **Superposition.** The response to several sources acting together is the sum of the responses to each source acting alone.

To use superposition, keep one independent source and switch the others off, solve, repeat for each source, and add the results with their signs. Switching off a source means setting its value to zero:

- a voltage source set to 0 V is a **short circuit** (a wire);
- a current source set to 0 A is an **open circuit** (a gap).

Superposition applies to voltages and currents. It does not apply to power, because power depends on the square of current: $(i_1 + i_2)^2 R \ne i_1^2 R + i_2^2 R$. Find the total current first, then the power.

Superposition is rarely the quickest route to a number. Its value is insight: it tells you *how much of an output is caused by each source*, which is what you need when one source is the signal and another is interference.

### Worked example: superposition on the two-node circuit

Use superposition to find $v_B$ in the nodal-analysis circuit, and say how much of it is due to each source.

**12 V source alone** (current source opened). Now $R_3$ and $R_4$ are in series, 4 kΩ, in parallel with $R_2 = 4\ \text{k}\Omega$, giving 2 kΩ. That forms a divider with $R_1$:

$$v_A' = 12 \times \frac{2}{2 + 2} = 6\ \text{V} \qquad v_B' = 6 \times \frac{3}{1 + 3} = 4.5\ \text{V}$$

**2 mA source alone** (voltage source shorted). Seen from node B, $R_4 = 3\ \text{k}\Omega$ is in parallel with $R_3$ in series with $R_1 \parallel R_2$:

$$R_1 \parallel R_2 = \frac{2 \times 4}{6} = 1.333\ \text{k}\Omega \qquad 3 \parallel (1 + 1.333) = \frac{3 \times 2.333}{5.333} = 1.3125\ \text{k}\Omega$$

$$v_B'' = 2\ \text{mA} \times 1.3125\ \text{k}\Omega = 2.625\ \text{V}$$

**Total.** $v_B = 4.5 + 2.625 = 7.125\ \text{V}$, as before. The voltage source contributes 63% of $v_B$ and the current source 37%.

## Thévenin and Norton equivalents

Here is the most useful idea in the lesson. Take any network of resistors and sources, however large, and bring out two terminals, a and b. From the outside, it behaves exactly like one voltage source in series with one resistor.

**Why.** Connect anything to the terminals and let it draw a current $i$ from terminal a. Replace that external thing by a current source of value $i$ (this changes nothing inside the network). By superposition, the terminal voltage $v$ is the sum of two parts: the voltage produced by the network's own sources with $i = 0$, and the voltage produced by the external current with the internal sources switched off. The first part is the **open-circuit voltage** $V_{oc}$. With its sources off, the network is just resistors, which look like a single resistance $R_{th}$, and the current $i$ drawn out through it lowers the terminal voltage by $i R_{th}$. So

$$v = V_{th} - i\,R_{th} \qquad\text{with}\qquad V_{th} = V_{oc}$$

That is the equation of a source $V_{th}$ in series with $R_{th}$: the **Thévenin equivalent**. The same straight line can be written $i = I_N - v/R_{th}$, a current source $I_N$ in parallel with the same resistance: the **Norton equivalent**. Setting $v = 0$ shows that $I_N$ is the **short-circuit current**, and

$$I_N = I_{sc} = \frac{V_{th}}{R_{th}}$$

Swapping between the two forms is called **source transformation**. Léon Thévenin, a French telegraph engineer, published the voltage form in 1883. Edward Norton of Bell Laboratories described the current form in 1926.

### Three ways to find the Thévenin resistance

1. **Switch off the sources and combine resistors.** Short the voltage sources, open the current sources, and find the resistance seen looking into the terminals. This is the quickest when it works. It does not work if the network contains dependent sources.
2. **Open-circuit voltage over short-circuit current.** $R_{th} = V_{oc} / I_{sc}$. This always works on paper. On the bench, shorting a strong source can be destructive.
3. **Two loads.** Measure the terminal voltage with two different load currents. The line through the two points has slope $-R_{th}$. This is how you measure a battery's internal resistance safely.

The battery-monitor divider shows the power of the idea. Its Thévenin voltage is the unloaded output, 3.15 V. Its Thévenin resistance, with the battery shorted, is $30 \parallel 10 = 7.5\ \text{k}\Omega$. Any load $R_L$ then sees $3.15 \times R_L / (R_L + 7.5\ \text{k}\Omega)$. For 100 kΩ that is 2.93 V, in one line, and now you can see the design rule: keep $R_{th}$ below 1% of the load resistance if you want less than 1% error.

```figure
caption: A strain-gauge bridge and its Thévenin equivalent. Seen from terminals a and b, the five-element network on the left behaves exactly like the two elements on the right.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M70 156 L70 60 L270 60" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M70 204 L70 300 L270 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M150 60 L150 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M150 150 L150 210" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M150 270 L150 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M270 60 L270 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M270 150 L270 210" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M270 270 L270 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(70 180)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(150 120) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(150 240) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(270 120) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(270 240) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/></g>
  <circle cx="150" cy="60" r="4.5" fill="#eef3e2"/>
  <circle cx="150" cy="300" r="4.5" fill="#eef3e2"/>
  <circle cx="150" cy="180" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <circle cx="270" cy="180" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="128" y="186" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">b</text>
  <text x="294" y="186" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">a</text>
  <text x="24" y="186" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">5 V</text>
  <text x="106" y="126" fill="#eef3e2" font-size="15" text-anchor="middle">350</text>
  <text x="106" y="246" fill="#eef3e2" font-size="15" text-anchor="middle">350</text>
  <text x="314" y="126" fill="#eef3e2" font-size="15" text-anchor="middle">350</text>
  <text x="322" y="246" fill="#e4eeb2" font-size="15" text-anchor="middle">350.7</text>
  <text x="210" y="186" fill="#e4eeb2" font-size="15" text-anchor="middle">Voc</text>
  <text x="210" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">Bridge (values in Ω)</text>
  <line x1="350" y1="180" x2="410" y2="180" stroke="#a9bfb2" stroke-width="3" marker-end="url(#aq)"/>
  <text x="380" y="162" fill="#a9bfb2" font-size="14" text-anchor="middle">same at a, b</text>
  <path d="M470 156 L470 100 L520 100" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M580 100 L640 100" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M470 204 L470 260 L640 260" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(470 180)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(550 100)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <circle cx="646" cy="100" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <circle cx="646" cy="260" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="672" y="106" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">a</text>
  <text x="672" y="266" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">b</text>
  <text x="550" y="76" fill="#eef3e2" font-size="15" text-anchor="middle">Rth = 350.2 Ω</text>
  <text x="508" y="186" fill="#eef3e2" font-size="15" font-weight="600">Vth = 2.50 mV</text>
  <text x="555" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">Thévenin equivalent</text>
</svg>
```

> [!real] Strain gauges, bridges and bathroom scales
> A metal-foil strain gauge changes its resistance by only about 0.2% when the steel it is glued to is strained to a typical working level. To measure such a small change, four resistors are arranged as a Wheatstone bridge, a circuit devised by Samuel Hunter Christie in 1833 and made famous by Charles Wheatstone ten years later. The bridge output is zero when balanced and proportional to the change in resistance. Every electronic kitchen and bathroom scale contains one, and so do the load cells that weigh lorries and the gauges that monitor aircraft wings and bridge girders during tests.

### Worked example: Thévenin equivalent of a strain-gauge bridge

A bridge has a 5.00 V supply. Three arms are 350.0 Ω. The fourth is a strain gauge that has increased to 350.7 Ω. (a) Find the Thévenin equivalent at the output terminals a and b in the figure. (b) An amplifier with input resistance 10 kΩ is connected across a and b. What voltage does it see?

**Step 1: open-circuit voltage.** With nothing connected, each side is a simple divider across 5 V.

$$v_a = 5.00 \times \frac{350.7}{350.0 + 350.7} = 2.50250\ \text{V} \qquad v_b = 5.00 \times \frac{350}{700} = 2.50000\ \text{V}$$

$$V_{th} = v_a - v_b = 2.50\ \text{mV}$$

Keep six figures in the intermediate steps: the answer is the small difference of two nearly equal numbers. A useful approximation for one active arm is $V_{th} \approx V_s\,\Delta R / (4R) = 5 \times 0.7 / 1400 = 2.50\ \text{mV}$.

**Step 2: Thévenin resistance.** Short the 5 V source. The top and bottom rails become the same node. Looking in at terminal b we see 350 Ω in parallel with 350 Ω. Looking in at terminal a we see 350 Ω in parallel with 350.7 Ω. Between a and b these two pairs are in series:

$$R_{th} = \frac{350 \times 350}{700} + \frac{350 \times 350.7}{700.7} = 175.0 + 175.2 = 350.2\ \Omega$$

**Step 3: connect the amplifier.** It forms a divider with $R_{th}$:

$$v = 2.498\ \text{mV} \times \frac{10\,000}{10\,000 + 350.2} = 2.41\ \text{mV}$$

The amplifier loads the bridge and loses 3.4% of the signal. To do this problem without Thévenin's theorem you would need to solve a bridge with five resistors, which is not a series-parallel circuit at all. This is why precision bridge amplifiers have input resistances of gigaohms.

## Maximum power transfer

Suppose a source is fixed: it has Thévenin voltage $V_{th}$ and resistance $R_{th}$, and you may choose the load $R_L$. Which load receives the most power?

The current is $i = V_{th} / (R_{th} + R_L)$, so the load power is

$$P_L = i^2 R_L = \frac{V_{th}^2\,R_L}{(R_{th} + R_L)^2}$$

If $R_L$ is very small the current is large but the load voltage is nearly zero. If $R_L$ is very large the voltage is large but the current is nearly zero. The maximum lies between. Differentiate with the quotient rule and set the result to zero:

$$\frac{dP_L}{dR_L} = V_{th}^2\,\frac{(R_{th} + R_L)^2 - 2R_L(R_{th} + R_L)}{(R_{th} + R_L)^4} = V_{th}^2\,\frac{R_{th} - R_L}{(R_{th} + R_L)^3} = 0$$

$$R_L = R_{th} \qquad\Rightarrow\qquad P_{max} = \frac{V_{th}^2}{4R_{th}}$$

The derivative is positive for $R_L < R_{th}$ and negative for $R_L > R_{th}$, so this is a maximum. The load is then said to be **matched** to the source.

Now look at the efficiency, the fraction of the power generated that reaches the load. The same current flows in both resistances, so

$$\eta = \frac{i^2 R_L}{i^2 (R_{th} + R_L)} = \frac{R_L}{R_{th} + R_L}$$

At the matched point $\eta = 50\%$. Half the power is wasted as heat inside the source. Maximum power and maximum efficiency are different goals, and you must know which one you want.

```figure
caption: Load power peaks when the load equals the source resistance, but the efficiency there is only 50% and keeps rising as the load gets larger.
<svg viewBox="0 0 720 360">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="90" y1="290" x2="680" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="90" y="314" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <line x1="204" y1="290" x2="204" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="204" y="314" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <line x1="318" y1="290" x2="318" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="318" y="314" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <line x1="432" y1="290" x2="432" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="432" y="314" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <line x1="546" y1="290" x2="546" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="546" y="314" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <line x1="660" y1="290" x2="660" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="660" y="314" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <line x1="84" y1="235" x2="90" y2="235" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="76" y="240" fill="#a9bfb2" font-size="13" text-anchor="end">0.25</text>
  <line x1="84" y1="180" x2="90" y2="180" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="76" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">0.50</text>
  <line x1="84" y1="125" x2="90" y2="125" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="76" y="130" fill="#a9bfb2" font-size="13" text-anchor="end">0.75</text>
  <line x1="84" y1="70" x2="90" y2="70" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="76" y="75" fill="#a9bfb2" font-size="13" text-anchor="end">1.00</text>
  <text x="385" y="342" fill="#a9bfb2" font-size="15" text-anchor="middle">Load resistance as a multiple of Rth</text>
  <text x="30" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 170)">Fraction</text>
  <line x1="204" y1="70" x2="204" y2="290" stroke="#f0a173" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
  <line x1="90" y1="180" x2="204" y2="180" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 6"/>
  <path d="M90 290 L94.9 255.3 L99.8 225.9 L104.7 201.1 L109.6 180 L114.5 162 L119.4 146.7 L124.2 133.7 L129.1 122.6 L134 113.1 L138.9 105.1 L143.8 98.3 L148.7 92.5 L153.6 87.7 L158.5 83.7 L163.4 80.3 L168.3 77.6 L173.2 75.4 L178.1 73.6 L183 72.3 L187.8 71.3 L192.7 70.6 L197.6 70.2 L202.5 70 L207.4 70 L212.3 70.3 L217.2 70.7 L222.1 71.2 L227 71.8 L231.9 72.6 L236.8 73.5 L241.7 74.4 L246.6 75.4 L251.5 76.5 L256.3 77.7 L261.2 78.9 L266.1 80.1 L271 81.4 L275.9 82.6 L280.8 84 L285.7 85.3 L290.6 86.7 L295.5 88 L300.4 89.4 L305.3 90.8 L310.2 92.2 L315.1 93.6 L319.9 95 L324.8 96.4 L329.7 97.8 L334.6 99.2 L339.5 100.6 L344.4 102 L349.3 103.3 L354.2 104.7 L359.1 106.1 L364 107.4 L368.9 108.7 L373.8 110.1 L378.7 111.4 L383.6 112.7 L388.4 114 L393.3 115.3 L398.2 116.6 L403.1 117.8 L408 119.1 L412.9 120.3 L417.8 121.5 L422.7 122.7 L427.6 123.9 L432.5 125.1 L437.4 126.3 L442.3 127.4 L447.2 128.6 L452 129.7 L456.9 130.9 L461.8 132 L466.7 133.1 L471.6 134.1 L476.5 135.2 L481.4 136.3 L486.3 137.3 L491.2 138.4 L496.1 139.4 L501 140.4 L505.9 141.4 L510.8 142.4 L515.6 143.4 L520.5 144.3 L525.4 145.3 L530.3 146.2 L535.2 147.2 L540.1 148.1 L545 149 L549.9 149.9 L554.8 150.8 L559.7 151.7 L564.6 152.6 L569.5 153.4 L574.4 154.3 L579.3 155.1 L584.1 156 L589 156.8 L593.9 157.6 L598.8 158.4 L603.7 159.2 L608.6 160 L613.5 160.8 L618.4 161.5 L623.3 162.3 L628.2 163.1 L633.1 163.8 L638 164.5 L642.9 165.3 L647.7 166 L652.6 166.7 L657.5 167.4 L662.4 168.1 L667.3 168.8 L672.2 169.5 L677.1 170.2" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 290 L94.9 280.9 L99.8 272.6 L104.7 264.9 L109.6 257.8 L114.5 251.1 L119.4 245 L124.2 239.2 L129.1 233.8 L134 228.7 L138.9 223.9 L143.8 219.4 L148.7 215.2 L153.6 211.2 L158.5 207.4 L163.4 203.8 L168.3 200.4 L173.2 197.2 L178.1 194.1 L183 191.2 L187.8 188.4 L192.7 185.7 L197.6 183.2 L202.5 180.7 L207.4 178.4 L212.3 176.1 L217.2 174 L222.1 171.9 L227 169.9 L231.9 168 L236.8 166.2 L241.7 164.4 L246.6 162.7 L251.5 161.1 L256.3 159.5 L261.2 157.9 L266.1 156.4 L271 155 L275.9 153.6 L280.8 152.3 L285.7 151 L290.6 149.7 L295.5 148.5 L300.4 147.3 L305.3 146.2 L310.2 145.1 L315.1 144 L319.9 142.9 L324.8 141.9 L329.7 140.9 L334.6 139.9 L339.5 139 L344.4 138.1 L349.3 137.2 L354.2 136.3 L359.1 135.5 L364 134.6 L368.9 133.8 L373.8 133.1 L378.7 132.3 L383.6 131.5 L388.4 130.8 L393.3 130.1 L398.2 129.4 L403.1 128.7 L408 128.1 L412.9 127.4 L417.8 126.8 L422.7 126.1 L427.6 125.5 L432.5 124.9 L437.4 124.4 L442.3 123.8 L447.2 123.2 L452 122.7 L456.9 122.1 L461.8 121.6 L466.7 121.1 L471.6 120.6 L476.5 120.1 L481.4 119.6 L486.3 119.1 L491.2 118.7 L496.1 118.2 L501 117.8 L505.9 117.3 L510.8 116.9 L515.6 116.5 L520.5 116.1 L525.4 115.6 L530.3 115.2 L535.2 114.8 L540.1 114.5 L545 114.1 L549.9 113.7 L554.8 113.3 L559.7 113 L564.6 112.6 L569.5 112.3 L574.4 111.9 L579.3 111.6 L584.1 111.2 L589 110.9 L593.9 110.6 L598.8 110.3 L603.7 110 L608.6 109.6 L613.5 109.3 L618.4 109 L623.3 108.7 L628.2 108.5 L633.1 108.2 L638 107.9 L642.9 107.6 L647.7 107.3 L652.6 107.1 L657.5 106.8 L662.4 106.5 L667.3 106.3 L672.2 106 L677.1 105.8" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="204" cy="70" r="7" fill="#f0a173"/>
  <circle cx="204" cy="180" r="5" fill="#eef3e2"/>
  <text x="218" y="60" fill="#f0a173" font-size="15" font-weight="600">Peak power at RL = Rth</text>
  <text x="430" y="194.8" fill="#e4eeb2" font-size="15" font-weight="600">Load power ÷ maximum</text>
  <text x="500" y="95.4" fill="#eef3e2" font-size="15" font-weight="600">Efficiency</text>
  <text x="216" y="200" fill="#eef3e2" font-size="14">only 50%</text>
</svg>
```

> [!real] Matched antennas, unmatched power stations
> Radio engineers match everything. A receiving antenna picks up microwatts or less, there is no more to be had, and so the receiver input is matched to the antenna and cable (commonly 50 Ω) to collect all that is available. Power engineers do the opposite. A large power-station generator is about 98 to 99% efficient, which is only possible because its internal impedance is tiny compared with the load. If the grid were matched, half of all the fuel burned would heat the generators. The same reasoning is why an audio amplifier with an output resistance of a fraction of an ohm drives an 8 Ω loudspeaker.

### Worked example: loading a thermoelectric generator

A thermoelectric module on a camping stove has an open-circuit voltage of 4.2 V and an internal resistance of 2.1 Ω at its working temperature. (a) What is the most power it can deliver, and into what load? (b) A designer instead uses a load of 8.4 Ω. Find the power and efficiency. (c) Which choice is right?

**(a)** Matched load: $R_L = 2.1\ \Omega$.

$$P_{max} = \frac{4.2^2}{4 \times 2.1} = 2.10\ \text{W}$$

The current is $4.2/4.2 = 1.0\ \text{A}$, the load voltage is 2.1 V, and another 2.10 W heats the module.

**(b)** With $R_L = 8.4\ \Omega$: $i = 4.2/(2.1 + 8.4) = 0.40\ \text{A}$, so $P_L = 0.40^2 \times 8.4 = 1.34\ \text{W}$ and $\eta = 8.4/10.5 = 80\%$.

**(c)** It depends on what is scarce. Here the heat is free and the module is the expensive part, so you want every watt it can give: match the load, accept 50%. This is why solar and thermoelectric chargers contain a converter that keeps adjusting the effective load to the maximum power point ([[energy/solar-pv]]). For a battery the stored energy is what is scarce, so you choose $R_L \gg r$ and efficiency close to 100%.

## Going deeper

### Nodal analysis as a matrix equation

Write the two equations of the nodal worked example with conductances $G_k = 1/R_k$ and collect the terms:

$$\begin{pmatrix} G_1 + G_2 + G_3 & -G_3 \\ -G_3 & G_3 + G_4 \end{pmatrix} \begin{pmatrix} v_A \\ v_B \end{pmatrix} = \begin{pmatrix} G_1 V_s \\ I_s \end{pmatrix}$$

This has the form $\mathbf{G}\,\mathbf{v} = \mathbf{i}$, and the pattern is general. The diagonal entry for a node is the sum of all conductances attached to it. The off-diagonal entry for two nodes is minus the conductance joining them. The right-hand side is the source current pushed into each node. For a network of resistors and independent sources the matrix is symmetric, and you can write it down by inspection for a circuit with a thousand nodes as easily as for two. Solving it is then a job for linear algebra, by hand for two or three unknowns and by computer otherwise.

> [!real] How a chip is checked before it is made
> SPICE (Simulation Program with Integrated Circuit Emphasis) was written at the University of California, Berkeley, and released in 1973. It builds exactly this matrix, extended to handle voltage sources and non-linear devices, and solves it over and over. Its descendants are still used to simulate every integrated circuit before it is manufactured, because a design with billions of transistors cannot be prototyped on a breadboard and a failed manufacturing run costs millions.

### Dependent sources

Amplifying devices are modelled with **dependent sources**: sources whose value is set by a voltage or current somewhere else in the circuit. A transistor, for instance, behaves like a current source whose current is $\beta$ times a small controlling current ([[electrical/semiconductors]]). Circuits with dependent sources are still linear, so nodal analysis, mesh analysis and Thévenin's theorem all still apply, with two changes:

- A dependent source is never switched off when using superposition or finding $R_{th}$. It is part of the network, not an input.
- Because of that, method 1 for $R_{th}$ fails. Use $V_{oc}/I_{sc}$, or switch off the independent sources, apply a **test source** $v_t$ to the terminals, calculate the current $i_t$ it supplies, and take $R_{th} = v_t / i_t$.

Dependent sources can make $R_{th}$ far smaller, or far larger, than any resistor in the circuit. That is how amplifiers achieve nearly ideal behaviour.

### Worked example: output resistance of a transistor buffer

A sensor is modelled as $V_s = 2.0\ \text{V}$ in series with $R_s = 10\ \text{k}\Omega$. It drives a transistor buffer, modelled as follows. A resistance $r_\pi = 2.5\ \text{k}\Omega$ joins the sensor to the output node and carries a current $i_b$ towards the output. A dependent current source delivers a further $\beta i_b$ into the output node from the power supply, with $\beta = 100$. A resistor $R_E = 1.0\ \text{k}\Omega$ joins the output node to ground. Find the Thévenin equivalent seen at the output.

**Step 1: open-circuit voltage.** Let the output node voltage be $v$. The controlling current is

$$i_b = \frac{V_s - v}{R_s + r_\pi}$$

KCL at the output node: the current arriving is $i_b + \beta i_b$, and it leaves through $R_E$:

$$(\beta + 1)\,\frac{V_s - v}{R_s + r_\pi} = \frac{v}{R_E} \quad\Rightarrow\quad v = V_s\,\frac{(\beta + 1) R_E}{R_s + r_\pi + (\beta + 1) R_E}$$

$$V_{th} = 2.0 \times \frac{101 \times 1.0}{10 + 2.5 + 101 \times 1.0} = 2.0 \times \frac{101}{113.5} = 1.78\ \text{V}$$

**Step 2: short-circuit current.** Short the output to ground, so $v = 0$ and $R_E$ carries nothing. Then $i_b = V_s / (R_s + r_\pi) = 2.0 / 12.5\ \text{k}\Omega = 0.160\ \text{mA}$ and

$$I_{sc} = (\beta + 1)\,i_b = 101 \times 0.160 = 16.16\ \text{mA}$$

**Step 3: Thévenin resistance.**

$$R_{th} = \frac{V_{th}}{I_{sc}} = \frac{1.780\ \text{V}}{16.16\ \text{mA}} = 110\ \Omega$$

**Step 4: make sense of it.** Algebraically, $R_{th} = R_E \parallel \dfrac{R_s + r_\pi}{\beta + 1} = 1000 \parallel 123.8 = 110\ \Omega$. The dependent source has divided the 12.5 kΩ in the signal path by 101. A 200 Ω load connected directly to the sensor would receive $2.0 \times 200/10\,200 = 0.039\ \text{V}$. Through the buffer it receives $1.78 \times 200/(200 + 110) = 1.15\ \text{V}$, nearly thirty times more. No arrangement of resistors alone could do this.

## Explore it

```lab
title: Load a real source
intro: A source with open-circuit voltage and internal resistance drives a load. Change the load and watch power and efficiency pull in different directions.
var Vth = 12 | 1..24 step 0.5 | Open-circuit voltage | V
var Rth = 2 | 0.1..20 step 0.1 | Source (Thévenin) resistance | Ω
var RL = 2 | 0.1..40 step 0.1 | Load resistance | Ω
out I = Vth/(Rth+RL) | Current | A
out VL = I*RL | Load voltage | V
out PL = I^2*RL | Power in the load | W
out Pint = I^2*Rth | Power wasted in the source | W
out eta = 100*RL/(Rth+RL) | Efficiency | %
plot PL vs RL | Load power against load resistance
line Pm = Vth^2/(4*Rth) | Maximum available power
try: Before moving anything, predict the load resistance that makes the curve touch the line, then check. Now find two different loads that each receive 75% of the maximum power. Which of the two would you choose for a battery-powered build, and why? Use the efficiency formula to explain.
```

## Formulas to know

- $\sum i_k = 0$ :: Kirchhoff's current law: the signed currents leaving any node add to zero (charge is conserved)
- $\sum v_k = 0$ :: Kirchhoff's voltage law: the signed voltage drops round any closed loop add to zero (energy is conserved)
- $V_2 = V\,\dfrac{R_2}{R_1 + R_2}$ :: voltage divider, valid only when nothing draws current from the middle node
- $I_2 = I\,\dfrac{R_1}{R_1 + R_2}$ :: current divider for two parallel resistors: the other resistor goes on top
- $v = V_{th} - i\,R_{th}$ :: terminal behaviour of any linear two-terminal network (Thévenin form)
- $R_{th} = \dfrac{V_{oc}}{I_{sc}}$ :: Thévenin resistance from the open-circuit voltage and the short-circuit current
- $P_{max} = \dfrac{V_{th}^2}{4R_{th}}$ :: the most power a source can deliver, reached when $R_L = R_{th}$
- $\eta = \dfrac{R_L}{R_{th} + R_L}$ :: efficiency of power transfer from a source to a resistive load
- $\mathbf{G}\,\mathbf{v} = \mathbf{i}$ :: nodal analysis in matrix form: conductance matrix times node voltages equals injected currents

## Watch out

- Switching off a voltage source means replacing it with a wire, not removing it. Switching off a current source means leaving a gap. Mixing these up is the most common error in superposition and Thévenin problems.
- Superposition does not work for power. Add the currents or voltages first, then calculate $i^2R$.
- The voltage-divider formula assumes no current is drawn from the output. With a load attached, use the Thévenin equivalent of the divider instead.
- Maximum power transfer means 50% efficiency. It is the right target for weak signal sources and energy harvesters, and the wrong target for batteries and power supplies.
- A negative answer for a current or voltage is not a mistake. It means the true direction is opposite to your reference arrow. Do not go back and flip the arrow halfway through.
- The Thévenin equivalent reproduces the terminal voltage and current only. It does not tell you the power dissipated inside the original network.
- Never switch off a dependent source when finding $R_{th}$ or using superposition.

## Check yourself

1. [mcq] Kirchhoff's current law is a direct statement of which conservation principle?
   - ( ) conservation of energy
   - (x) conservation of charge
   - ( ) conservation of momentum
   - ( ) conservation of power
   > Charge cannot pile up at a node in the lumped model, so the charge arriving each second equals the charge leaving. KVL is the one that expresses energy conservation.
2. [mcq] A planar circuit has 6 branches and 4 nodes. How many independent KVL equations can be written?
   - ( ) 2
   - (x) 3
   - ( ) 4
   - ( ) 6
   > Independent loops $= b - n + 1 = 6 - 4 + 1 = 3$. KCL supplies the other $n - 1 = 3$ equations.
3. [mcq] Using the passive sign convention, an element has $v = +5\ \text{V}$ and $i = -2\ \text{A}$. The element is
   - ( ) absorbing 10 W
   - (x) delivering 10 W
   - ( ) absorbing 2.5 W
   - ( ) not allowed by Ohm's law
   > $p = vi = -10\ \text{W}$ absorbed, which means 10 W delivered to the rest of the circuit. It must be a source.
4. [mcq] To find the Thévenin resistance of a network that contains only resistors and independent sources, you switch off the sources. That means
   - ( ) removing all sources and leaving gaps
   - ( ) replacing all sources with wires
   - (x) replacing voltage sources with wires and current sources with gaps
   - ( ) replacing voltage sources with gaps and current sources with wires
   > A voltage source set to zero holds 0 V across itself, which is a wire. A current source set to zero carries 0 A, which is an open circuit.
5. [mcq] In a resistor circuit with two sources, source 1 alone puts 2 A through a 5 Ω resistor and source 2 alone puts 1 A through it in the same direction. With both sources on, the power in the resistor is
   - ( ) 25 W
   - ( ) 20 W
   - (x) 45 W
   - ( ) 15 W
   > Superpose the currents: 3 A. Then $P = 3^2 \times 5 = 45\ \text{W}$. Adding the separate powers ($20 + 5 = 25\ \text{W}$) is wrong because power is not linear in current.
6. [mcq] A source has a Thévenin resistance of 8 Ω. A load of 8 Ω is connected. Which statement is true?
   - ( ) The load receives all the power the source generates
   - ( ) The efficiency is at its maximum
   - (x) The load power is at its maximum and the efficiency is 50%
   - ( ) The load voltage equals the open-circuit voltage
   > Matching gives the greatest load power, but the same power is dissipated in the source resistance, so the efficiency is 50% and the load voltage is half the open-circuit voltage.
7. [mcq] A circuit has 2 unknown node voltages and 5 meshes. Which method needs fewer simultaneous equations?
   - (x) nodal analysis, with 2 equations
   - ( ) mesh analysis, with 2 equations
   - ( ) mesh analysis, with 5 equations
   - ( ) both need the same number
   > Nodal analysis needs one equation per unknown node voltage (2). Mesh analysis needs one per unknown mesh current (5).
8. [num] A 9.0 V supply is connected across a 6.8 kΩ resistor in series with a 3.3 kΩ resistor. Find the voltage across the 3.3 kΩ resistor in volts.
   = 2.94 ± 0.03 V | calc: 9*3.3/(6.8+3.3)
   > $V = 9.0 \times \dfrac{3.3}{6.8 + 3.3} = 2.94\ \text{V}$.
9. [num] A current of 3.0 A flows into a parallel pair of resistors, 4.0 Ω and 12 Ω. Find the current in the 12 Ω resistor in amperes.
   = 0.75 ± 0.01 A | calc: 3*4/(4+12)
   > Current divider: the other resistor goes on top. $I = 3.0 \times \dfrac{4}{16} = 0.75\ \text{A}$. The larger resistor carries the smaller share.
10. [num] A 24.0 V charger with negligible internal resistance charges an 18.0 V battery pack through a total series resistance of 0.50 Ω. How much power, in watts, is being stored by the pack's EMF?
   = 216 ± 2 W | calc: (24-18)/0.5*18
   > KVL: $i = (24.0 - 18.0)/0.50 = 12\ \text{A}$. Power absorbed by the EMF is $18.0 \times 12 = 216\ \text{W}$. A further $12^2 \times 0.5 = 72\ \text{W}$ is lost as heat, and $216 + 72 = 288 = 24 \times 12$.
11. [num] Node X is joined to a 10 V source through 2.0 Ω, to a 4.0 V source through 4.0 Ω, and to ground through 4.0 Ω. Both sources have their negative terminals grounded. Find the voltage of node X in volts.
   = 6 ± 0.05 V | calc: (10/2+4/4)/(1/2+1/4+1/4)
   > KCL at X: $\dfrac{v - 10}{2} + \dfrac{v - 4}{4} + \dfrac{v}{4} = 0$, so $v\,(0.5 + 0.25 + 0.25) = 5 + 1$ and $v = 6.0\ \text{V}$.
12. [num] A divider is made from a 12 V supply, 6.0 kΩ on top and 3.0 kΩ on the bottom. A 4.7 kΩ load is connected across the bottom resistor. Use the Thévenin equivalent to find the load voltage in volts.
   = 2.81 ± 0.03 V | calc: 12*3/9*4.7/(4.7+6*3/9)
   > $V_{th} = 12 \times 3/9 = 4.0\ \text{V}$ and $R_{th} = 6 \parallel 3 = 2.0\ \text{k}\Omega$. Load voltage $= 4.0 \times \dfrac{4.7}{4.7 + 2.0} = 2.81\ \text{V}$.
13. [num] A black box has an open-circuit voltage of 9.0 V and a short-circuit current of 1.5 A. What current, in amperes, does it drive through a 12 Ω load?
   = 0.5 ± 0.005 A | calc: 9/(9/1.5+12)
   > $R_{th} = V_{oc}/I_{sc} = 6.0\ \Omega$. Then $i = 9.0/(6.0 + 12) = 0.50\ \text{A}$.
14. [num] A 12.0 V battery has an internal resistance of 0.40 Ω. What is the greatest power, in watts, that it can deliver to any resistive load?
   = 90 ± 1 W | calc: 12^2/(4*0.4)
   > $P_{max} = \dfrac{V_{th}^2}{4R_{th}} = \dfrac{144}{1.6} = 90\ \text{W}$, into a 0.40 Ω load. The battery would dissipate another 90 W internally, so this is not a sensible way to use it.
15. [num] Node X is joined to a 9.0 V source through 3.0 Ω and to ground through 6.0 Ω. A 2.0 A current source also pushes current into node X from ground. Use superposition to find the voltage of node X in volts.
   = 10 ± 0.1 V | calc: 9*6/(3+6)+2*(3*6/(3+6))
   > Voltage source alone (current source open): divider, $9 \times 6/9 = 6.0\ \text{V}$. Current source alone (voltage source shorted): 2.0 A into $3 \parallel 6 = 2.0\ \Omega$ gives 4.0 V. Total 10.0 V.
16. [num] A 10 V source feeds node A through 1.0 kΩ. Node A is joined to ground through 2.0 kΩ and to node B through 2.0 kΩ. Node B is joined to ground through 1.0 kΩ, and a 5.0 mA current source pushes current into node B from ground. Find the voltage of node B in volts.
   = 5.45 ± 0.05 V | calc: (2*5+0.5*10)/(2*1.5-0.25)
   > KCL at A: $(v_A - 10)/1 + v_A/2 + (v_A - v_B)/2 = 0$, so $2v_A - 0.5v_B = 10$. KCL at B: $(v_B - v_A)/2 + v_B/1 = 5$, so $-0.5v_A + 1.5v_B = 5$. Determinant $= 2 \times 1.5 - 0.25 = 2.75$. $v_B = (2 \times 5 + 0.5 \times 10)/2.75 = 5.45\ \text{V}$ and $v_A = 17.5/2.75 = 6.36\ \text{V}$.
17. [num] A strain-gauge bridge has a 10.0 V supply. Three arms are 120.0 Ω and the fourth, a gauge in the lower arm of one side, is 120.6 Ω. Find the open-circuit output voltage in millivolts.
   = 12.47 ± 0.15 mV | calc: 1000*10*(120.6/240.6-0.5)
   > Gauge side: $10 \times 120.6/240.6 = 5.01247\ \text{V}$. Other side: 5.00000 V. Difference 12.47 mV. The approximation $V_s \Delta R/(4R) = 12.5\ \text{mV}$ is close.
18. [num] A battery measures 12.6 V on open circuit and 11.4 V when supplying 30 A. Assuming it behaves as a Thévenin source, find the maximum power in watts it could deliver to a matched load.
   = 992 ± 10 W | calc: 12.6^2/(4*(12.6-11.4)/30)
   > $r = (12.6 - 11.4)/30 = 0.040\ \Omega$. $P_{max} = 12.6^2/(4 \times 0.040) = 992\ \text{W}$.
19. [num] Battery A (EMF 12.8 V, internal resistance 0.050 Ω) and battery B (EMF 12.2 V, internal resistance 0.100 Ω) are connected in parallel across a 1.50 Ω load. Find the current in battery B in amperes, counting it positive if B is discharging and negative if B is being charged.
   = -1.26 ± 0.05 A | calc: (12.2-(12.8/0.05+12.2/0.1)/(1/0.05+1/0.1+1/1.5))/0.1
   > One nodal equation for the common terminal voltage: $v\left(\tfrac{1}{0.05} + \tfrac{1}{0.1} + \tfrac{1}{1.5}\right) = \tfrac{12.8}{0.05} + \tfrac{12.2}{0.1}$, so $30.67\,v = 378$ and $v = 12.326\ \text{V}$. Then $i_B = (12.2 - 12.326)/0.100 = -1.26\ \text{A}$. The terminal voltage is above B's EMF, so A is charging B as well as feeding the load.
20. [num] A transistor buffer has output resistance $R_E \parallel \dfrac{R_s + r_\pi}{\beta + 1}$. Find it in ohms for $R_E = 470\ \Omega$, $R_s = 4.7\ \text{k}\Omega$, $r_\pi = 1.3\ \text{k}\Omega$ and $\beta = 150$.
   = 36.6 ± 0.4 Ω | calc: 1/(1/470+151/(4700+1300))
   > $(R_s + r_\pi)/(\beta + 1) = 6000/151 = 39.7\ \Omega$. In parallel with 470 Ω: $\dfrac{470 \times 39.7}{509.7} = 36.6\ \Omega$.
21. [num] A source has $V_{th} = 20\ \text{V}$ and $R_{th} = 5.0\ \Omega$. A load must receive exactly 15 W. Two load resistances do this. Find the one that gives the higher efficiency, in ohms.
   = 15 ± 0.15 Ω | calc: (250+sqrt(250^2-4*15*375))/30
   > $\dfrac{400\,R_L}{(5 + R_L)^2} = 15$ gives $15R_L^2 - 250R_L + 375 = 0$, so $R_L = \dfrac{250 \pm 200}{30} = 15\ \Omega$ or $1.67\ \Omega$. Efficiency is $R_L/(R_L + 5)$: 75% for 15 Ω and 25% for 1.67 Ω. Choose 15 Ω.
22. [open] A student says: "The maximum power transfer theorem proves that a power station should have the same resistance as the town it supplies." Explain what is wrong with this, and describe one situation where matching really is the right design choice.
   > Mark scheme: the theorem answers "which load gets most power from a fixed source", not "which source is best for a fixed load". At matching, efficiency is 50%, so half the generated power would heat the generator and lines. For a fixed load, power delivered is greatest and losses least when the source resistance is as small as possible. Matching is right when the source is weak and fixed and its energy is free or cannot be increased: an antenna feeding a receiver, a thermoelectric or solar generator, a sensor producing a tiny signal.
23. [open] You are given a sealed box with two terminals and told it contains only resistors and batteries. Describe two different sets of measurements that would let you find its Thévenin equivalent, and explain which you would use if the box might contain a large battery.
   > Mark scheme: (1) measure the open-circuit voltage with a high-resistance voltmeter to get $V_{th}$, then the short-circuit current with an ammeter, and take $R_{th} = V_{oc}/I_{sc}$. (2) Measure terminal voltage with two known loads (or open circuit and one load); the line $v = V_{th} - iR_{th}$ through the two points gives both values. Method 2 is safer: shorting a large battery can drive hundreds of amperes, damaging the box, the meter and the leads. A full answer notes the voltmeter must have resistance much greater than $R_{th}$.
24. [open] Use superposition to explain why any linear two-terminal network must have a straight-line relationship $v = V_{th} - iR_{th}$ at its terminals.
   > Mark scheme: replace whatever is connected by a current source drawing $i$ from the terminals (substitution changes nothing inside). The terminal voltage is the sum of the response to the internal sources alone (with $i = 0$, giving $V_{oc}$) and the response to the external current alone (internal independent sources off, network reduces to a resistance $R_{th}$, giving $-iR_{th}$). The sum is $v = V_{oc} - iR_{th}$, a straight line, which is the equation of a voltage source in series with a resistor.

## Key terms

- **Node**: a set of points joined by ideal wire, all at one potential.
- **Branch**: a single two-terminal element connected between two nodes.
- **Mesh**: a loop of a planar circuit that contains no other loop inside it.
- **Reference node (ground)**: the node chosen as 0 V, from which all node voltages are measured.
- **Passive sign convention**: the current reference arrow enters the terminal marked positive, so that $p = vi$ is the power absorbed.
- **Kirchhoff's current law (KCL)**: the signed currents leaving any node add to zero.
- **Kirchhoff's voltage law (KVL)**: the signed voltage drops round any closed loop add to zero.
- **Nodal analysis**: a systematic method that writes KCL at each unknown node in terms of node voltages.
- **Mesh analysis**: a systematic method that writes KVL round each mesh in terms of mesh currents.
- **Superposition**: in a linear circuit, the response to several sources is the sum of the responses to each acting alone.
- **Thévenin equivalent**: a voltage source $V_{th}$ in series with a resistance $R_{th}$ that behaves identically to a linear network at its two terminals.
- **Norton equivalent**: a current source $I_N$ in parallel with $R_{th}$; the same network in its other form.
- **Loading**: the fall in a circuit's output voltage when a load draws current from it.
- **Matched load**: a load resistance equal to the source's Thévenin resistance, which receives the maximum possible power.
- **Dependent source**: a source whose value is controlled by a voltage or current elsewhere in the circuit.
