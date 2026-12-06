---
id: circuits
title: Charge, current, voltage and resistance
stage: Electricity
minutes: 95
summary: Explain current, voltage and resistance from charges and fields, and use Ohm's law, resistivity, power, series and parallel rules and internal resistance to design and measure real circuits.
real: Why a battery's voltage sags under load and thin wires get hot
keywords: charge, current, voltage, potential difference, resistance, ohm's law, resistor, resistivity, wire gauge, cable size, voltage drop, electric field, potential, emf, power, watts, joule heating, series, parallel, voltage divider, potential divider, internal resistance, battery sag, short circuit, mah, amp hour, multimeter, voltmeter, ammeter, shunt, what resistor do i need for my led, how thick should my wire be, why does my battery get hot, why does the voltage drop when my motor starts, how long will my battery last, how do i measure current
builds: led lamp, solar charger, battery pack, robot, drone, electric go-kart, e-bike, speaker, phone charger, weather station, electromagnet, torch, rc car, heated glove, sensor circuit, power bank
prereq: units, energy
---

## First look

A drone sits on the ground with a freshly charged battery reading 12.6 V. Open the throttle and the reading drops to under 11 V in an instant. Close it and the voltage climbs straight back. Nothing has been used up in that second. Meanwhile the battery leads, which were cold, are now warm. Both effects have the same cause: pushing a large current through anything that has resistance costs voltage and makes heat, and that includes the inside of the battery itself.

This lesson builds the ideas needed to predict both effects. It starts with what charge, current and voltage actually are, in terms of the forces and energy you met in [[foundations/newton]] and [[foundations/energy]]. It then develops the working tools of circuit design: Ohm's law, resistivity, electrical power, the rules for series and parallel connections, the internal resistance of real sources, and how to measure all of these without disturbing the circuit. By the end you will be able to choose a resistor for an LED, size a cable for a motor, and predict what a battery pack will deliver under load.

## Charge and current

Matter is made of particles that carry **electric charge**. Electrons carry negative charge and protons carry an equal positive charge. Charge is measured in coulombs (C). The charge on one proton is the elementary charge,

$$e = 1.602\times10^{-19}\ \text{C}$$

and an electron carries $-e$. Like charges repel, unlike charges attract, and charge is conserved: it can be moved around but never created or destroyed.

In a metal, each atom gives up one or two outer electrons, which are then free to wander through the whole piece. A copper wire contains about $8.5\times10^{28}$ free electrons in every cubic metre. An **electric current** is a net flow of charge. The current $I$ through a surface is the rate at which charge crosses it:

$$I = \frac{dQ}{dt}$$

The unit is the ampere: $1\ \text{A} = 1\ \text{C/s}$. Going the other way, the charge that has passed is the integral of the current, $Q = \int I\,dt$, the area under a graph of current against time. Battery capacities are quoted this way. One ampere hour is the charge delivered by 1 A flowing for an hour, $1\ \text{A h} = 3600\ \text{C}$, so $1\ \text{mA h} = 3.6\ \text{C}$.

By convention, current is drawn flowing from the positive terminal of a source, around the circuit, to the negative terminal. This is the direction in which positive charge would move. In a metal the moving charges are electrons, which drift the opposite way. The convention was fixed before the electron was discovered. It makes no difference to any calculation, and everyone uses it.

### How fast do the electrons move?

Take a wire of cross-sectional area $A$ containing $n$ free electrons per cubic metre, drifting along the wire at an average speed $v_d$, the **drift velocity**. In a time $dt$ the electrons move a distance $v_d\,dt$, so all those in a volume $A v_d\,dt$ pass a given point. That is $nAv_d\,dt$ electrons, carrying a charge $dQ = nAv_d e\,dt$. Therefore

$$I = nAev_d$$

### Worked example: charging a phone

A charger delivers a steady 2.0 A for 1.5 hours through a copper cable whose conductors have a cross-section of 1.0 mm². Find (a) the charge delivered, in coulombs and in mA h, (b) the number of electrons that pass, and (c) the drift velocity of the electrons.

**(a)** $Q = It = 2.0 \times 1.5 \times 3600 = 10\,800\ \text{C}$. In ampere hours it is $2.0 \times 1.5 = 3.0\ \text{A h} = 3000\ \text{mA h}$.

**(b)** $N = Q/e = 10\,800 \div 1.602\times10^{-19} = 6.7\times10^{22}$ electrons.

**(c)** With $A = 1.0\ \text{mm}^2 = 1.0\times10^{-6}\ \text{m}^2$:

$$v_d = \frac{I}{nAe} = \frac{2.0}{8.5\times10^{28} \times 1.0\times10^{-6} \times 1.602\times10^{-19}} = 1.5\times10^{-4}\ \text{m/s}$$

That is 0.15 mm per second. An electron would take nearly two hours to travel one metre of cable. Yet the phone starts charging the moment you plug it in. The electrons are already everywhere in the wire, like water in a full pipe, and what travels quickly (at close to the speed of light) is the electric field that sets them all moving at once.

## Electric field and potential

What makes the charges move? A force. A charge $q$ feels a force from all the other charges around it. We describe this with the **electric field** $\mathbf{E}$, defined as the force per unit charge:

$$\mathbf{F} = q\mathbf{E}$$

The field has units of newtons per coulomb. It points in the direction a positive charge would be pushed.

The electric force is conservative, like gravity, so it has a potential energy. In [[foundations/energy]] you saw that a conservative force is the negative gradient of its potential energy. Dividing that potential energy by the charge gives a quantity that depends only on position, the **electric potential** $V$:

$$V = \frac{U}{q}$$

Its unit is the volt: $1\ \text{V} = 1\ \text{J/C}$. Only differences in potential matter. The **potential difference**, or **voltage**, between two points is the work done per coulomb when charge moves between them. A 12 V battery gives 12 J of energy to every coulomb that passes through it. Moving a charge $q$ through a potential difference $V$ transfers energy

$$W = qV$$

Dividing $F = -dU/dx$ by $q$ gives the link between field and potential:

$$E = -\frac{dV}{dx}, \qquad \Delta V = -\int \mathbf{E}\cdot d\mathbf{l}$$

The field points "downhill", from high potential to low, and its strength is the gradient of the potential. That is why the field can also be quoted in volts per metre: $1\ \text{N/C} = 1\ \text{V/m}$. Between two parallel plates a distance $d$ apart with a voltage $V$ across them, the field is uniform and

$$E = \frac{V}{d}$$

A good picture is a landscape. Potential is height, the field is the slope, and a positive charge is a ball that rolls downhill. A battery is a lift that carries charge back up to the top. The energy per coulomb that a source gives to the charge passing through it is called its **electromotive force**, or EMF, written $\varepsilon$. Despite the name it is a voltage, not a force.

### Worked example: a spark plug and a car battery

(a) Air stops insulating and sparks when the electric field in it exceeds about 3 MV/m. A spark plug has a gap of 0.80 mm. Roughly what voltage is needed to fire it? (b) A 12 V car battery has a capacity of 50 A h. How much energy can it deliver? (c) What force acts on an electron in a field of 3 MV/m?

**(a)** Treating the field in the gap as uniform, $V = Ed = 3\times10^{6} \times 0.80\times10^{-3} = 2400\ \text{V}$. Real plugs need several times more, because the gas in the cylinder is compressed and compressed gas is a better insulator. This is why an engine needs an ignition coil to step 12 V up to tens of kilovolts.

**(b)** The charge is $50 \times 3600 = 180\,000\ \text{C}$, and each coulomb carries 12 J:

$$W = QV = 180\,000 \times 12 = 2.16\times10^{6}\ \text{J} = 2.16\ \text{MJ}$$

which is $12\ \text{V} \times 50\ \text{A h} = 600\ \text{W h}$. Multiplying voltage by ampere hours always gives watt hours.

**(c)** $F = eE = 1.602\times10^{-19} \times 3\times10^{6} = 4.8\times10^{-13}\ \text{N}$. Tiny, but the electron's mass is only $9.11\times10^{-31}\ \text{kg}$, so its acceleration is over $5\times10^{17}\ \text{m/s}^2$.

## Resistance and Ohm's law

Apply a voltage across a piece of material and a current flows. How much current depends on the material and its shape. The **resistance** $R$ of a component is defined as the ratio of the voltage across it to the current through it:

$$R = \frac{V}{I}$$

The unit is the ohm: $1\ \Omega = 1\ \text{V/A}$. This is a definition, and it applies to anything.

For many materials, metals above all, something more is true. At a fixed temperature the current is proportional to the voltage, so $R$ is a constant that does not depend on $V$ or $I$. This is **Ohm's law**:

$$V = IR \quad\text{with } R \text{ constant}$$

A component that obeys it is called **ohmic**, and its graph of current against voltage is a straight line through the origin. Ohm's law is not a law of nature in the way that conservation of charge is. It is a description of how a certain class of materials behaves. Many important components do not obey it:

- A **filament lamp** is made of metal, but its filament heats up by over 2000 °C in use, and the resistance of a metal rises with temperature. Its resistance when lit is many times its resistance when cold.
- A **diode**, including a light-emitting diode (LED), passes almost no current until the voltage reaches a threshold, and then the current rises very steeply. It also conducts in one direction only.

For these, $R = V/I$ can still be worked out at any one operating point, but it changes from point to point.

```figure
caption: Current against voltage for three components. Only the resistor gives a straight line through the origin. The lamp's line bends over as its filament heats up, and the LED passes almost nothing until about 1.8 V.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Voltage across the component (V)</text>
  <text x="32" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 32 180)">Current (mA)</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="183.3" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="276.7" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="370" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <text x="463.3" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="556.7" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="650" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <line x1="183.3" y1="320" x2="183.3" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="276.7" y1="320" x2="276.7" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="370" y1="320" x2="370" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="463.3" y1="320" x2="463.3" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="556.7" y1="320" x2="556.7" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="650" y1="320" x2="650" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="78" y="145" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <text x="78" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">60</text>
  <line x1="84" y1="230" x2="90" y2="230" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="140" x2="90" y2="140" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="50" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="650" y2="50" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <path d="M90.0 320.0 L113.3 286.6 L136.7 269.3 L160.0 255.4 L183.3 243.2 L206.7 232.2 L230.0 222.1 L253.3 212.6 L276.7 203.6 L300.0 195.1 L323.3 186.9 L346.7 179.1 L370.0 171.6 L393.3 164.3 L416.7 157.2 L440.0 150.3 L463.3 143.6 L486.7 137.1 L510.0 130.7 L533.3 124.4 L556.7 118.3 L580.0 112.3 L603.3 106.4 L626.7 100.7 L650.0 95.0" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90.0 320.0 L211.3 319.7 L216.0 319.6 L220.7 319.4 L225.3 319.1 L230.0 318.6 L234.7 317.9 L239.3 316.8 L244.0 315.1 L248.7 312.6 L253.3 308.8 L258.0 303.0 L262.7 294.2 L267.3 280.9 L272.0 260.7 L276.7 230.0 L281.3 183.5 L286.0 112.9 L288.8 54.1" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="302" y="66" fill="#f0a173" font-size="15" font-weight="600">LED</text>
  <text x="500" y="92" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Resistor, 100 Ω</text>
  <text x="640" y="152" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Filament lamp</text>
  <text x="400" y="290" fill="#a9bfb2" font-size="14">Resistor: gradient = 1/R</text>
</svg>
```

> [!real] The current that trips the switch
> The human body is a non-ohmic conductor, and it is current, not voltage, that does harm. A current of only a few tens of milliamps across the chest can disturb the heart's rhythm. This is why household circuits are protected by residual-current devices (RCDs) that compare the current going out with the current coming back and disconnect within a fraction of a second if they differ by about 30 mA, a sign that current is leaking through something, or someone, to earth. You will meet the engineering of this in [[biomedical/bioinstrumentation]].

## Resistivity

Resistance depends on the size and shape of a conductor as well as its material. To separate the two, look inside. In an ohmic material the electric field drives a current that is proportional to it. Writing $J = I/A$ for the **current density** (current per unit cross-sectional area, in A/m²), the material's behaviour is

$$E = \rho J$$

where $\rho$ is the **resistivity** of the material, in ohm metres. Its inverse, $\sigma = 1/\rho$, is the **conductivity**.

Now take a uniform wire of length $L$ and cross-section $A$ with a voltage $V$ across its ends. The field inside is $E = V/L$ and the current density is $J = I/A$. Substituting:

$$\frac{V}{L} = \rho\frac{I}{A} \quad\Rightarrow\quad V = I\left(\frac{\rho L}{A}\right)$$

Comparing with $V = IR$:

$$R = \frac{\rho L}{A}$$

A longer wire has more resistance, in proportion. A thicker wire has less, in proportion to its area, so doubling the *diameter* cuts the resistance to a quarter.

| Material | Resistivity at 20 °C (Ω m) |
|---|---|
| Silver | $1.6\times10^{-8}$ |
| Copper | $1.68\times10^{-8}$ |
| Aluminium | about $2.7\times10^{-8}$ |
| Iron | about $1\times10^{-7}$ |
| Nichrome (heater wire) | about $1.1\times10^{-6}$ |
| Graphite | about $10^{-5}$ |
| Pure silicon | about $2\times10^{3}$ |
| Glass | $10^{10}$ or more |

No other common physical property spans such a range: more than twenty powers of ten separate a good conductor from a good insulator. Copper is used for wiring because only silver is better. Aluminium is used for overhead power lines because, for the same resistance, an aluminium cable weighs about half as much as a copper one.

Resistivity changes with temperature. For metals it rises almost linearly:

$$R = R_0\left[1 + \alpha(T - T_0)\right]$$

where $R_0$ is the resistance at a reference temperature $T_0$ and $\alpha$ is the **temperature coefficient of resistance**. For copper $\alpha \approx 0.0039$ per °C, so a copper winding has about 20 percent more resistance at 70 °C than at 20 °C.

### Worked example: the voltage lost in a cable

A 12 V supply feeds a pump motor 5.0 m away through twin copper cable with conductors of 0.75 mm². The motor draws 8.0 A. (a) Find the resistance of the cable and the voltage that actually reaches the motor. (b) What conductor area is needed to keep the loss below 3 percent of 12 V?

**(a)** The current must travel out and back, so the length of copper in the circuit is $2 \times 5.0 = 10\ \text{m}$. With $A = 0.75\times10^{-6}\ \text{m}^2$:

$$R = \frac{\rho L}{A} = \frac{1.68\times10^{-8} \times 10}{0.75\times10^{-6}} = 0.224\ \Omega$$

The voltage dropped along the cable is $IR = 8.0 \times 0.224 = 1.79\ \text{V}$. Only $12 - 1.79 = 10.2\ \text{V}$ reaches the motor, a loss of 15 percent. The pump will run slow.

**(b)** A 3 percent loss is $0.36\ \text{V}$, so the cable may have at most $0.36 \div 8.0 = 0.045\ \Omega$:

$$A = \frac{\rho L}{R} = \frac{1.68\times10^{-8} \times 10}{0.045} = 3.7\times10^{-6}\ \text{m}^2 = 3.7\ \text{mm}^2$$

The next standard size up is 4 mm², which gives $0.042\ \Omega$ and a drop of 0.34 V. Forgetting the return conductor is the commonest mistake in cable sizing, and it makes the answer wrong by a factor of two.

> [!real] Temperature from resistance
> Because the resistance of a pure metal rises so predictably with temperature, a coil of fine platinum wire makes an accurate thermometer. The standard industrial sensor, the Pt100, has a resistance of exactly 100 Ω at 0 °C, rising by about 0.385 Ω for each degree, so it reads 138.5 Ω at 100 °C. Pt100 probes measure temperature in chemical plants, ovens and engines, and they are read with the four-wire method described later in this lesson.

## Electrical power

When a charge $dq$ moves through a potential difference $V$, the energy transferred is $dW = V\,dq$. Divide by the time taken:

$$P = \frac{dW}{dt} = V\frac{dq}{dt} = VI$$

Power is voltage times current. This holds for any component. It is the rate at which a source supplies energy to the charge, or the rate at which a load takes energy from it.

For a resistance, substituting $V = IR$ gives two more forms:

$$P = I^{2}R = \frac{V^{2}}{R}$$

In a resistor all of this power becomes heat, an effect called **Joule heating**. Sometimes that is the purpose, as in a kettle or a heated car window. More often it is a loss to be minimised and a temperature rise to be managed. Every resistor has a power rating, the most it can dissipate without overheating (commonly 0.25 W for small ones), and every cable has a current rating for the same reason.

Use $I^2R$ when you know the current through a part, as for parts in series. Use $V^2/R$ when you know the voltage across it, as for parts in parallel. Mixing them up gives opposite conclusions about whether a larger resistance means more heat or less.

In the cable example above, the cable itself dissipates $I^2R = 8.0^2 \times 0.224 = 14.3\ \text{W}$ along its length, about as much as a soldering iron on standby. Upgrading to 4 mm² cuts that to 2.7 W.

### Worked example: a resistor for an LED

A red LED needs 15 mA to light at full brightness, at which the voltage across it is 2.0 V. It is to be run from a 5.0 V supply. Find the series resistor needed, the power dissipated in the resistor and in the LED, and the efficiency of the arrangement.

The LED and resistor are in series, so they share the same current, and their voltages add up to the supply voltage. The resistor must therefore drop $5.0 - 2.0 = 3.0\ \text{V}$ while carrying 15 mA:

$$R = \frac{3.0}{0.015} = 200\ \Omega$$

Power in the resistor: $P = I^2R = 0.015^2 \times 200 = 0.045\ \text{W}$, well inside a 0.25 W rating. Power in the LED: $P = VI = 2.0 \times 0.015 = 0.030\ \text{W}$. The supply delivers $5.0 \times 0.015 = 0.075\ \text{W}$, so only 40 percent reaches the LED. The resistor is needed because the LED's steep curve means that a small change in voltage gives a huge change in current. The resistor makes the current insensitive to the exact LED voltage, as the last section shows.

> [!real] Why power lines run at 400 000 volts
> A power station must send, say, 100 MW to a city. Since $P = VI$, it can do so with a high voltage and a small current, or the reverse. The heat lost in the cables is $I^2R$, so it depends on the current squared. At 400 kV the current is 250 A. At 33 kV it would be about 3000 A, twelve times larger, and the loss in the same cables would be about 150 times greater. This is why Britain's national grid transmits at 400 kV and 275 kV and steps the voltage down with transformers near where it is used. [[energy/storage-grids]] takes this further.

## Series and parallel circuits

Two conservation laws govern every circuit. They are known as Kirchhoff's laws and are developed fully in [[electrical/dc-analysis]].

- **Charge is conserved.** The total current flowing into any junction equals the total current flowing out.
- **Energy is conserved.** Going once around any closed loop, the rises in potential (through sources) equal the drops (through loads). The potential at a point has one value, however you reach it.

Applied to the two simplest ways of connecting components, these give the rules used every day.

```figure
caption: In series the same current passes through each resistor and the voltages add. In parallel each resistor has the same voltage across it and the currents add.
<svg viewBox="0 0 720 300">
  <text x="190" y="50" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Series: same current</text>
  <line x1="50" y1="130" x2="100" y2="130" stroke="#a9bfb2" stroke-width="3"/>
  <line x1="170" y1="130" x2="210" y2="130" stroke="#a9bfb2" stroke-width="3"/>
  <line x1="280" y1="130" x2="330" y2="130" stroke="#a9bfb2" stroke-width="3"/>
  <path class="flow" d="M50 130 L100 130 M170 130 L210 130 M280 130 L330 130" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <rect x="100" y="116" width="70" height="28" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="210" y="116" width="70" height="28" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="135" y="135" fill="#eef3e2" font-size="14" text-anchor="middle">R₁</text>
  <text x="245" y="135" fill="#eef3e2" font-size="14" text-anchor="middle">R₂</text>
  <text x="60" y="110" fill="#e4eeb2" font-size="15" font-weight="600">I</text>
  <path d="M100 160 L100 168 L170 168 L170 160" fill="none" stroke="#f0a173" stroke-width="2"/>
  <path d="M210 160 L210 168 L280 168 L280 160" fill="none" stroke="#f0a173" stroke-width="2"/>
  <text x="135" y="190" fill="#f0a173" font-size="14" text-anchor="middle">V₁ = IR₁</text>
  <text x="245" y="190" fill="#f0a173" font-size="14" text-anchor="middle">V₂ = IR₂</text>
  <text x="190" y="238" fill="#eef3e2" font-size="15" text-anchor="middle">V = V₁ + V₂</text>
  <text x="190" y="266" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">R = R₁ + R₂</text>
  <line x1="372" y1="40" x2="372" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <text x="550" y="50" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Parallel: same voltage</text>
  <path d="M400 130 L430 130 M430 95 L430 165 M430 95 L515 95 M430 165 L515 165 M585 95 L670 95 M585 165 L670 165 M670 95 L670 165 M670 130 L700 130" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <path class="flow" d="M400 130 L430 130 L430 95 L515 95 M585 95 L670 95 L670 130 L700 130" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M430 130 L430 165 L515 165 M585 165 L670 165 L670 130" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <rect x="515" y="81" width="70" height="28" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="515" y="151" width="70" height="28" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="550" y="100" fill="#eef3e2" font-size="14" text-anchor="middle">R₁</text>
  <text x="550" y="170" fill="#eef3e2" font-size="14" text-anchor="middle">R₂</text>
  <circle cx="430" cy="130" r="4" fill="#eef3e2"/>
  <circle cx="670" cy="130" r="4" fill="#eef3e2"/>
  <text x="404" y="116" fill="#e4eeb2" font-size="15" font-weight="600">I</text>
  <text x="472" y="84" fill="#e4eeb2" font-size="14" text-anchor="middle">I₁</text>
  <text x="472" y="190" fill="#e4eeb2" font-size="14" text-anchor="middle">I₂</text>
  <text x="550" y="238" fill="#eef3e2" font-size="15" text-anchor="middle">I = I₁ + I₂</text>
  <text x="550" y="266" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">1/R = 1/R₁ + 1/R₂</text>
</svg>
```

### Series

Components are in **series** when they are connected end to end with no branches, so that the same current $I$ must pass through each. The voltages across them add: $V = IR_1 + IR_2 + \dots = I(R_1 + R_2 + \dots)$. The combination behaves as a single resistance

$$R_{series} = R_1 + R_2 + \dots$$

Because the current is common, each resistor takes a share of the total voltage in proportion to its resistance. Two resistors in series across a supply $V_{in}$ form a **potential divider**. The voltage across $R_2$ is

$$V_{out} = IR_2 = V_{in}\,\frac{R_2}{R_1 + R_2}$$

This little circuit is everywhere: in volume controls, in sensor inputs, in the feedback networks of power supplies.

### Parallel

Components are in **parallel** when both ends of each are joined to the same two points, so that each has the same voltage $V$ across it. The currents add: $I = V/R_1 + V/R_2 + \dots$. The combination behaves as a single resistance given by

$$\frac{1}{R_{parallel}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$

For two resistors this rearranges to $R = \dfrac{R_1R_2}{R_1 + R_2}$, "product over sum". Adding a resistor in parallel always *lowers* the total resistance, because it opens another path for current. The total is always smaller than the smallest branch. The current divides in inverse proportion to resistance: the smaller resistor carries the larger current.

House wiring is parallel: every socket gets the full supply voltage, and each appliance switched on adds its current to the total. That total is what a fuse or circuit breaker limits.

### Worked example: a mixed network

A 12 V supply feeds a 4.0 Ω heater element in series with a parallel pair of elements of 6.0 Ω and 12 Ω. Find the current from the supply, the current in each element and the power in each. Check that energy is conserved.

Reduce the network from the inside out. The parallel pair:

$$R_p = \frac{6.0 \times 12}{6.0 + 12} = \frac{72}{18} = 4.0\ \Omega$$

This is in series with 4.0 Ω, so the supply sees $4.0 + 4.0 = 8.0\ \Omega$ and delivers $I = 12 \div 8.0 = 1.5\ \text{A}$.

Now work back out. The 4.0 Ω element carries the full 1.5 A and drops $1.5 \times 4.0 = 6.0\ \text{V}$. The remaining 6.0 V appears across the parallel pair, so the 6.0 Ω element carries $6.0 \div 6.0 = 1.0\ \text{A}$ and the 12 Ω element carries $6.0 \div 12 = 0.50\ \text{A}$. These add to 1.5 A, as they must at the junction.

Powers: $1.5^2 \times 4.0 = 9.0\ \text{W}$, $6.0^2 \div 6.0 = 6.0\ \text{W}$ and $6.0^2 \div 12 = 3.0\ \text{W}$, a total of 18 W. The supply delivers $12 \times 1.5 = 18\ \text{W}$. The books balance.

### Worked example: reading a temperature sensor

A thermistor is a resistor made from a material whose resistance falls steeply as it warms. One with a resistance of 10 kΩ at 25 °C and 2.5 kΩ at 60 °C is connected in series with a fixed 10 kΩ resistor across a 3.3 V supply. A microcontroller reads the voltage across the fixed resistor. Find that voltage at each temperature, and the current drawn.

The fixed resistor is the lower half of a potential divider, with the thermistor $R_T$ as the upper half:

$$V_{out} = 3.3 \times \frac{10}{R_T + 10}$$

with resistances in kΩ. At 25 °C: $V_{out} = 3.3 \times 10 \div 20 = 1.65\ \text{V}$. At 60 °C: $V_{out} = 3.3 \times 10 \div 12.5 = 2.64\ \text{V}$. The voltage rises as the temperature rises, and the microcontroller can convert it back to a temperature.

The current at 25 °C is $3.3 \div 20\,000 = 165\ \mu\text{A}$, and the power wasted is $3.3 \times 165\times10^{-6} = 0.54\ \text{mW}$. Large resistances keep the drain on a battery small. They also keep the thermistor from heating itself and spoiling its own reading. The price of large resistances appears in the measurement section below.

## Internal resistance

An ideal voltage source would hold its voltage whatever current is drawn. No real source does. A battery's chemicals, plates and connectors all resist the flow of charge. A good model of a real source is an ideal EMF $\varepsilon$ in series with a small **internal resistance** $r$. When a current $I$ flows, a voltage $Ir$ is dropped inside the source, so the voltage at its terminals is

$$V = \varepsilon - Ir$$

With no current, $V = \varepsilon$: the open-circuit voltage is the EMF. As the current rises the terminal voltage falls in a straight line. This is the sag that the drone pilot sees. If the terminals are joined by a thick wire, the only resistance left is $r$, and the **short-circuit current** is

$$I_{sc} = \frac{\varepsilon}{r}$$

For a low-resistance battery this is enormous, which is why shorting a lithium or lead-acid battery melts tools and starts fires.

```figure
caption: A real battery behaves as an ideal EMF in series with an internal resistance. The ammeter is in series with the load; the voltmeter is in parallel with it and reads the terminal voltage, which is less than the EMF whenever current flows.
<svg viewBox="0 0 720 380">
  <path d="M150 238 L150 290 L660 290 L660 210 M150 222 L150 180 M150 120 L150 90 L360 90 M400 90 L660 90 L660 170 M560 90 L560 150 M560 230 L560 290" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path class="flow" d="M150 120 L150 90 L360 90 M400 90 L560 90 L560 150 M560 230 L560 290 L150 290 L150 238" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <rect x="100" y="104" width="182" height="158" rx="8" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="138" y="120" width="24" height="60" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="128" y1="222" x2="172" y2="222" stroke="#eef3e2" stroke-width="3"/>
  <line x1="139" y1="238" x2="161" y2="238" stroke="#eef3e2" stroke-width="5"/>
  <text x="122" y="218" fill="#eef3e2" font-size="15" text-anchor="end">+</text>
  <text x="182" y="155" fill="#eef3e2" font-size="15">r = 0.03 Ω</text>
  <text x="182" y="236" fill="#eef3e2" font-size="15">ε = 12.6 V</text>
  <text x="88" y="186" fill="#a9bfb2" font-size="15" text-anchor="end">Battery</text>
  <circle cx="380" cy="90" r="20" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="380" y="96" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">A</text>
  <text x="380" y="134" fill="#a9bfb2" font-size="14" text-anchor="middle">ammeter in series</text>
  <rect x="548" y="150" width="24" height="80" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="536" y="195" fill="#eef3e2" font-size="15" text-anchor="end">load R</text>
  <circle cx="660" cy="190" r="20" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="660" y="196" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">V</text>
  <text x="700" y="324" fill="#a9bfb2" font-size="14" text-anchor="end">voltmeter in parallel</text>
  <circle cx="560" cy="90" r="4" fill="#eef3e2"/>
  <circle cx="560" cy="290" r="4" fill="#eef3e2"/>
  <text x="260" y="72" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">current I</text>
  <text x="400" y="200" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">V = ε − Ir</text>
  <text x="400" y="226" fill="#eef3e2" font-size="14" text-anchor="middle">I = ε / (R + r)</text>
</svg>
```

Connect a load of resistance $R$. The EMF drives current through $R$ and $r$ in series, so

$$I = \frac{\varepsilon}{R + r}, \qquad V = IR = \varepsilon\,\frac{R}{R + r}$$

The source and its load form a potential divider. If $R$ is much larger than $r$, almost all the EMF reaches the load. The power $I^2r$ dissipated inside the battery heats it, and the fraction of the source's power that reaches the load, its efficiency, is $R/(R + r)$.

Cells are combined into packs. In **series**, EMFs add and so do internal resistances. In **parallel**, identical cells give the same EMF as one, but the capacity adds and the internal resistance is divided by the number of cells. A pack described as "4S2P" has four cells in series, in two parallel strings.

### Worked example: a drone battery under load

A three-cell lithium-polymer battery has an EMF of 12.6 V when fully charged. Its terminal voltage is measured as 12.45 V while supplying 5.0 A and 11.70 V while supplying 30 A. (a) Find its internal resistance and confirm the EMF. (b) Find the terminal voltage, the power delivered and the heat generated in the battery in a 12 A hover and in a 60 A full-throttle climb. (c) Find the short-circuit current.

**(a)** The terminal voltage falls linearly with current, with gradient $-r$:

$$r = \frac{12.45 - 11.70}{30 - 5.0} = \frac{0.75}{25} = 0.030\ \Omega$$

Then $\varepsilon = V + Ir = 12.45 + 5.0 \times 0.030 = 12.60\ \text{V}$, as stated.

**(b)** Hover: $V = 12.6 - 12 \times 0.030 = 12.24\ \text{V}$. Power delivered $= 12.24 \times 12 = 147\ \text{W}$. Heat in the battery $= I^2r = 144 \times 0.030 = 4.3\ \text{W}$.

Full throttle: $V = 12.6 - 60 \times 0.030 = 10.8\ \text{V}$. Power delivered $= 10.8 \times 60 = 648\ \text{W}$. Heat in the battery $= 3600 \times 0.030 = 108\ \text{W}$.

Five times the current gives 25 times the heating. At full throttle one seventh of the battery's output never leaves it, which is why hard-flown packs come down hot and why their voltage, and so the motors' top speed, sags just when it is most wanted.

**(c)** $I_{sc} = 12.6 \div 0.030 = 420\ \text{A}$, enough to vaporise a thin wire.

### Maximum power

How much power can a source deliver? The power in the load is

$$P = I^{2}R = \frac{\varepsilon^{2}R}{(R + r)^{2}}$$

It is zero when $R = 0$ (plenty of current, no voltage across the load) and tends to zero when $R$ is very large (plenty of voltage, no current). In between there must be a maximum. Find it as in [[foundations/derivatives]], by differentiating with the quotient rule:

$$\frac{dP}{dR} = \varepsilon^{2}\,\frac{(R + r)^{2} - 2R(R + r)}{(R + r)^{4}} = \varepsilon^{2}\,\frac{r - R}{(R + r)^{3}}$$

This is zero when $R = r$. The greatest power reaches the load when its resistance equals the internal resistance of the source, and it is

$$P_{max} = \frac{\varepsilon^{2}}{4r}$$

At that point the load voltage is exactly half the EMF and the efficiency is only 50 percent: as much power heats the source as reaches the load. For the drone battery $P_{max} = 12.6^2 \div (4 \times 0.030) = 1323\ \text{W}$, at 210 A and 6.3 V. No sensible design runs a battery there. Power systems are designed for efficiency, with $R$ much greater than $r$. Matching is used where the signal is weak and every microwatt counts, as with radio antennas. You will meet the general theorem in [[electrical/dc-analysis]].

```figure
caption: Power delivered to the load by a 12.6 V battery with 0.03 Ω internal resistance. It peaks at 1323 W when the load resistance equals the internal resistance, but half the power is then wasted inside the battery.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Load resistance R (Ω)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Power in the load (W)</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="202" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.03</text>
  <text x="314" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.06</text>
  <text x="426" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.09</text>
  <text x="538" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.12</text>
  <text x="650" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.15</text>
  <line x1="202" y1="320" x2="202" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="314" y1="320" x2="314" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="426" y1="320" x2="426" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="538" y1="320" x2="538" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="650" y1="320" x2="650" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="225" fill="#a9bfb2" font-size="13" text-anchor="end">500</text>
  <text x="78" y="125" fill="#a9bfb2" font-size="13" text-anchor="end">1000</text>
  <line x1="84" y1="220" x2="90" y2="220" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="120" x2="90" y2="120" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="202" y1="55.4" x2="202" y2="320" stroke="#f0a173" stroke-width="2" stroke-dasharray="7 6"/>
  <path d="M90.0 320.0 L94.7 279.4 L99.3 244.8 L104.0 215.5 L108.7 190.4 L113.3 169.0 L118.0 150.7 L122.7 135.0 L127.3 121.6 L132.0 110.1 L136.7 100.3 L141.3 91.9 L146.0 84.8 L150.7 78.8 L155.3 73.7 L160.0 69.5 L164.7 66.0 L169.3 63.1 L174.0 60.8 L178.7 59.0 L183.3 57.6 L188.0 56.6 L192.7 55.9 L197.3 55.5 L202.0 55.4 L206.7 55.5 L211.3 55.8 L216.0 56.3 L220.7 57.0 L225.3 57.8 L230.0 58.7 L234.7 59.7 L239.3 60.8 L244.0 62.0 L248.7 63.3 L253.3 64.6 L258.0 66.0 L276.7 71.9 L295.3 78.3 L314.0 84.8 L332.7 91.3 L351.3 97.7 L370.0 104.0 L388.7 110.1 L407.3 115.9 L426.0 121.6 L444.7 126.9 L463.3 132.1 L482.0 137.1 L500.7 141.8 L519.3 146.3 L538.0 150.7 L556.7 154.8 L575.3 158.8 L594.0 162.6 L612.7 166.2 L631.3 169.7 L650.0 173.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="202" cy="55.4" r="6" fill="#f0a173"/>
  <text x="218" y="42" fill="#f0a173" font-size="15" font-weight="600">R = r: 1323 W, efficiency 50%</text>
  <circle cx="538" cy="150.7" r="6" fill="#e4eeb2"/>
  <text x="538" y="190" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">R = 4r: 847 W, efficiency 80%</text>
  <text x="250" y="260" fill="#eef3e2" font-size="14">Left of the peak the battery wastes</text>
  <text x="250" y="282" fill="#eef3e2" font-size="14">more power than it delivers</text>
</svg>
```

> [!real] Starting a car
> A car's starter motor draws a few hundred amps for a second or two. To deliver that from 12 V, the battery's internal resistance must be only a few thousandths of an ohm, which is why starter batteries have many thin plates with a large surface area, and why the cables to the starter are as thick as a finger. In cold weather the chemistry slows and the internal resistance rises, so the terminal voltage sags further under the same current. That is why a tired battery fails on the first frosty morning. Its headlights still work, because lights draw only a few amps.

## Measuring voltage, current and resistance

Every measurement connects an instrument to the circuit, and the instrument is itself a component. A good measurement is one that changes the circuit as little as possible.

**Voltage** is measured between two points, so a **voltmeter** is connected in parallel with the part of interest. It diverts a little current through itself. To keep that small, a voltmeter has a very high resistance. A typical digital multimeter presents about 10 MΩ.

**Current** is measured through a point, so an **ammeter** must be inserted in series: the circuit is broken and the meter completes it. It adds its own resistance to the circuit and drops a little voltage. To keep that small, an ammeter has a very low resistance. For the same reason, connecting an ammeter directly across a battery is a short circuit and will blow its fuse.

Inside, an ammeter is usually a small, accurately known resistor called a **shunt**, with a voltmeter across it. The current follows from Ohm's law, $I = V/R_{shunt}$. A drone's power module uses a shunt of a milliohm or less: at 30 A, a 1.0 mΩ shunt gives a signal of 30 mV while wasting only $30^2 \times 0.001 = 0.9\ \text{W}$.

**Resistance** is measured by a multimeter passing a small known current through the component and measuring the voltage across it. The component must be disconnected from any circuit first, or the meter measures the component in parallel with everything else.

For very small resistances, the resistance of the meter's own leads and contacts, perhaps 0.1 to 0.5 Ω, swamps the reading. The cure is the **four-wire** (Kelvin) method: one pair of wires carries the test current, and a separate pair, connected right at the component, senses the voltage. Almost no current flows in the sense wires, so their resistance drops no voltage and does not matter.

### Worked example: when the meter changes the answer

Two 100 kΩ resistors in series are connected across a 9.0 V battery. (a) What is the voltage across the lower resistor? (b) What does a voltmeter of resistance 1.0 MΩ read when connected across it? (c) Repeat for a 10 MΩ meter.

**(a)** By the potential divider rule, $9.0 \times 100 \div 200 = 4.50\ \text{V}$.

**(b)** The meter is now in parallel with the lower resistor. Together they make

$$R_p = \frac{100 \times 1000}{100 + 1000} = 90.9\ \text{k}\Omega$$

The divider has become 100 kΩ over 90.9 kΩ, and the meter reads

$$V = 9.0 \times \frac{90.9}{100 + 90.9} = 4.29\ \text{V}$$

That is 4.8 percent low. The meter is working perfectly. It is correctly reporting the voltage of the circuit it has just altered. This is called **loading**.

**(c)** With 10 MΩ: $R_p = 99.0\ \text{k}\Omega$ and the reading is $9.0 \times 99.0 \div 199.0 = 4.48\ \text{V}$, only 0.5 percent low.

The rule of thumb: a voltmeter's resistance should be at least a hundred times the resistance of the circuit it is measuring. The same applies to a microcontroller's analogue input reading a sensor divider, which is the hidden cost of the large resistors chosen for the thermistor circuit earlier. [[electrical/op-amps]] shows how a buffer amplifier removes the problem.

> [!try] Measure a battery's internal resistance
> With a multimeter, measure the voltage of an AA cell with nothing connected. Then connect a 10 Ω resistor across the cell and measure the voltage across the resistor while it is connected (a second or two is enough, since the resistor will warm up). The current is $V/10$, and the internal resistance is the drop in voltage divided by that current. Compare a fresh cell with a nearly flat one. A flat cell often still shows almost its full voltage with no load, which is why the open-circuit voltage is a poor test of a battery.

## Going deeper

### Why metals obey Ohm's law

A force on a free electron should make it accelerate without limit. Yet in a wire a steady field produces a steady drift, as if the electrons were falling at a terminal speed. A simple model due to Paul Drude, from 1900, explains why.

Picture the free electrons as a gas of particles moving at random at high speed and colliding frequently with the vibrating lattice of ions. Each collision scatters an electron in a random direction, wiping out any drift it had gained. Between collisions the field accelerates it at $a = eE/m$, where $m$ is the electron's mass. If the average time between collisions is $\tau$, the average drift speed that survives is

$$v_d = \frac{eE}{m}\tau$$

Because $\tau$ is set by the random thermal motion, which is far faster than the drift, it does not depend on $E$. So the drift speed is proportional to the field. Put this into $I = nAev_d$:

$$J = \frac{I}{A} = nev_d = \frac{ne^{2}\tau}{m}E$$

This is $E = \rho J$, with

$$\rho = \frac{m}{ne^{2}\tau}$$

Ohm's law is the result of a constant collision time. For copper, the measured resistivity gives $\tau = m/(ne^2\rho) = 9.11\times10^{-31} \div (8.5\times10^{28} \times (1.602\times10^{-19})^2 \times 1.68\times10^{-8}) = 2.5\times10^{-14}\ \text{s}$. The model also explains why resistance rises with temperature: hotter ions vibrate more, collisions are more frequent, and $\tau$ falls. And it explains Joule heating: the energy the field gives each electron is handed to the lattice at the next collision. The model is not the full story, which needs quantum mechanics and is taken up in [[materials/structure-bonding]], but its form survives.

### Solving a circuit with a non-ohmic part

The LED calculation earlier assumed the LED would sit at exactly 2.0 V. Is that safe? Model the LED's curve near its working point as an exponential,

$$I = I_0\,e^{(V - V_0)/V_T}$$

with $I_0 = 20\ \text{mA}$ at $V_0 = 2.0\ \text{V}$ and $V_T = 0.12\ \text{V}$ (the orange curve in the first figure). The resistor imposes a second relation between the same $V$ and $I$, called the **load line**: $I = (V_s - V)/R$. The circuit settles where both hold. No algebraic solution exists, so iterate. Start by guessing $V = 2.0\ \text{V}$ with $V_s = 5.0\ \text{V}$ and $R = 200\ \Omega$:

1. The resistor gives $I = (5.0 - 2.0) \div 200 = 15.0\ \text{mA}$.
2. The LED carrying 15.0 mA has $V = 2.0 + 0.12\ln(15.0 \div 20) = 1.965\ \text{V}$.
3. The resistor then gives $I = (5.0 - 1.965) \div 200 = 15.17\ \text{mA}$, and the LED voltage becomes 1.967 V.

A further step changes nothing in the fourth figure: the answer is 15.2 mA at 1.967 V. The first guess was within about 1 percent. Now see what the resistor is for. If the supply rises by 10 percent to 5.5 V, the current rises to about 17.6 mA, a 16 percent change. Had the LED been connected directly to a source of 2.0 V, a rise of just 0.1 V would have multiplied its current by $e^{0.1/0.12} = 2.3$. The series resistor turns a voltage source into something close to a current source, which is what a steep-curved device needs. Semiconductor devices are the subject of [[electrical/semiconductors]].

### Worked example: designing a battery pack and cable for an electric kart

An electric kart's motor controller must be supplied with 1500 W. The pack is built from lithium-ion cells, each with an EMF of 3.6 V, a capacity of 2.5 A h and an internal resistance of 20 mΩ, arranged as 10 in series by 4 in parallel (10S4P). The pack is joined to the controller by 3.0 m of twin copper cable with 6.0 mm² conductors. Find (a) the pack's EMF, internal resistance and stored energy, (b) the cable resistance, (c) the current drawn, (d) the voltage at the controller and the losses, and (e) the running time and the current per cell.

**(a)** Ten cells in series give $\varepsilon = 10 \times 3.6 = 36\ \text{V}$ and a string resistance of $10 \times 0.020 = 0.20\ \Omega$. Four strings in parallel divide that by four: $r = 0.050\ \Omega$. The capacity is $4 \times 2.5 = 10\ \text{A h}$, so the stored energy is $36 \times 10 = 360\ \text{W h}$.

**(b)** Out and back is 6.0 m of copper: $R_c = 1.68\times10^{-8} \times 6.0 \div 6.0\times10^{-6} = 0.0168\ \Omega$.

**(c)** The controller takes a fixed power, not a fixed resistance, so Ohm's law cannot be applied to it directly. The voltage reaching it is $\varepsilon - IR_t$, where $R_t = r + R_c = 0.0668\ \Omega$. Its power is that voltage times the current:

$$(\varepsilon - IR_t)\,I = P \quad\Rightarrow\quad R_tI^{2} - \varepsilon I + P = 0$$

$$I = \frac{\varepsilon - \sqrt{\varepsilon^{2} - 4R_tP}}{2R_t} = \frac{36 - \sqrt{1296 - 400.8}}{0.1336} = \frac{36 - 29.92}{0.1336} = 45.5\ \text{A}$$

The smaller root is the one wanted. The other, 493 A, is the same power delivered on the wrong side of the maximum-power peak, at a disastrous efficiency. A naive estimate, $1500 \div 36 = 41.7\ \text{A}$, is 8 percent too low, because it ignores the sag.

**(d)** Voltage at the controller: $1500 \div 45.5 = 33.0\ \text{V}$. Heat in the pack: $45.5^2 \times 0.050 = 104\ \text{W}$. Heat in the cable: $45.5^2 \times 0.0168 = 35\ \text{W}$. The pack's chemistry supplies $36 \times 45.5 = 1638\ \text{W}$, so the efficiency of delivery is $1500 \div 1638 = 91.6$ percent.

**(e)** Running time: $10\ \text{A h} \div 45.5\ \text{A} = 0.22\ \text{h} = 13\ \text{minutes}$. Each cell carries $45.5 \div 4 = 11.4\ \text{A}$, which is 4.6 times its capacity per hour. That is a heavy demand, and the designer would check it against the cell's rated continuous current and consider a fifth parallel string. The 104 W of heat must also be removed from the pack. Every number in this design came from four ideas: series and parallel, resistivity, $P = VI$ and internal resistance. Battery behaviour is treated more fully in [[materials/electrochemistry]].

## Explore it

```lab
title: A battery under load
intro: Connect a load to a real battery through a cable. Watch how the terminal voltage, the power delivered and the heat in the battery change as you vary the load.
var E = 12.6 | 3..50 step 0.1 | Battery EMF | V
var r = 0.03 | 0.005..0.5 step 0.005 | Internal resistance | Ω
var Rc = 0.01 | 0..0.2 step 0.005 | Cable resistance | Ω
var R = 0.2 | 0.01..2 step 0.01 | Load resistance | Ω
out I = E/(r+Rc+R) | Current | A
out Vt = E-I*r | Terminal voltage of the battery | V
out VL = I*R | Voltage at the load | V
out PL = I^2*R | Power in the load | W
out Pb = I^2*r | Heat in the battery | W
out eff = 100*PL/(E*I) | Efficiency | %
plot PL, Pb vs R | Load power and battery heating against load resistance
line Pmax = E^2/(4*(r+Rc)) | Greatest possible load power
try: Predict the load resistance that gives the greatest load power, then find it with the slider. What is the efficiency there, and what is the voltage at the load compared with the EMF? Now find the smallest load resistance that keeps the efficiency above 90 percent. How much power does the load get, as a fraction of the maximum?
```

## Formulas to know

- $I = \dfrac{dQ}{dt} = nAev_d$ :: current is the rate of flow of charge; in a wire it is set by the density, charge and drift velocity of the carriers
- $E = -\dfrac{dV}{dx},\quad E = \dfrac{V}{d}$ :: the electric field is the gradient of potential; between parallel plates it is the voltage divided by the gap
- $W = qV$ :: energy transferred when charge $q$ moves through a potential difference $V$
- $V = IR$ :: Ohm's law for a component of constant resistance $R$
- $R = \dfrac{\rho L}{A}$ :: resistance of a uniform conductor of resistivity $\rho$, length $L$ and cross-section $A$
- $R = R_0\left[1 + \alpha(T - T_0)\right]$ :: change of a metal's resistance with temperature
- $P = VI = I^{2}R = \dfrac{V^{2}}{R}$ :: electrical power; the last two forms apply to a resistance
- $R_{series} = R_1 + R_2,\quad \dfrac{1}{R_{parallel}} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$ :: combining resistances in series and in parallel
- $V_{out} = V_{in}\,\dfrac{R_2}{R_1 + R_2}$ :: potential divider: the voltage across $R_2$ when $R_1$ and $R_2$ are in series across $V_{in}$
- $V = \varepsilon - Ir,\quad I = \dfrac{\varepsilon}{R + r}$ :: terminal voltage and current for a source of EMF $\varepsilon$ and internal resistance $r$ feeding a load $R$
- $P_{max} = \dfrac{\varepsilon^{2}}{4r}\ \text{at}\ R = r$ :: the greatest power a source can deliver, reached at 50 percent efficiency

## Watch out

- Current is not used up as it goes round a circuit. The same current that enters a component leaves it. What falls is the potential, and what is transferred is energy.
- Voltage is always between two points. "The voltage at a point" only has meaning relative to a chosen reference, usually called ground.
- Ohm's law with a constant $R$ is a property of some materials, not a universal law. LEDs, lamps, motors and batteries do not obey it.
- A cable has two conductors. The length in $R = \rho L/A$ is the full path out and back, and the area must be in m², not mm² ($1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$).
- Adding a resistor in parallel lowers the total resistance and raises the total current. The combined resistance is always less than the smallest branch.
- Use $P = I^2R$ for parts carrying a known current and $P = V^2/R$ for parts with a known voltage across them. Applied to the wrong situation they give opposite trends.
- A battery's label voltage is not what your circuit receives under load. Subtract $Ir$ for the battery and $IR$ for the cables.
- An ammeter goes in series and a voltmeter in parallel. An ammeter connected across a supply is a short circuit.

## Check yourself

1. [mcq] In a copper wire carrying a current from left to right (conventional direction), the free electrons drift
   - ( ) from left to right, at close to the speed of light
   - ( ) from left to right, slowly
   - (x) from right to left, slowly
   - ( ) not at all; only the field moves
   > Electrons are negative, so they drift against the conventional current, at a fraction of a millimetre per second. The fast thing is the field that sets them moving.
2. [mcq] Which of these is equal to one volt?
   - ( ) one coulomb per second
   - (x) one joule per coulomb
   - ( ) one joule per second
   - ( ) one newton per coulomb
   > Potential difference is energy transferred per unit charge. A coulomb per second is an ampere, a joule per second is a watt, and a newton per coulomb is a unit of field.
3. [mcq] A copper wire is replaced by one of the same material that is twice as long and has twice the diameter. Its resistance is
   - ( ) the same
   - ( ) doubled
   - (x) halved
   - ( ) quartered
   > $R = \rho L/A$. Doubling the diameter multiplies the area by four. Doubling the length doubles $L$. Overall $R$ changes by $2/4 = \tfrac12$.
4. [mcq] Two identical resistors are connected in parallel. Compared with one of them alone, the combination has
   - ( ) twice the resistance
   - ( ) the same resistance
   - (x) half the resistance
   - ( ) a quarter of the resistance
   > $1/R_p = 1/R + 1/R = 2/R$, so $R_p = R/2$. A second path doubles the current for the same voltage.
5. [mcq] The terminal voltage of a battery falls when a large current is drawn mainly because
   - ( ) the battery's EMF falls as soon as current flows
   - ( ) charge is used up in the load
   - (x) voltage is dropped across the battery's internal resistance
   - ( ) the load's resistance increases
   > $V = \varepsilon - Ir$. The EMF is nearly unchanged over a short time; the drop $Ir$ inside the battery grows with the current.
6. [mcq] Electrical power is transmitted over long distances at very high voltage because
   - ( ) high voltage makes the electrons travel faster
   - ( ) the resistance of the cables is lower at high voltage
   - (x) for a given power the current is smaller, so the $I^2R$ loss in the cables is smaller
   - ( ) high voltage is safer
   > $P = VI$, so raising $V$ lowers $I$ for the same power, and the cable loss depends on $I^2$.
7. [mcq] To measure the current through a motor, a multimeter set to measure current should be connected
   - ( ) across the motor's terminals, in parallel with it
   - ( ) across the battery's terminals
   - (x) in series with the motor, so that the motor's current passes through the meter
   - ( ) between the motor's case and ground
   > An ammeter has a very low resistance and must carry the current being measured. Connected in parallel with the motor or the battery it would act as a short circuit.
8. [num] A steady current of 0.50 A flows for 2.0 minutes. How much charge passes, in coulombs?
   = 60 ± 0.6 C | calc: 0.5*2*60
   > $Q = It = 0.50 \times 120 = 60\ \text{C}$.
9. [num] Two parallel plates in a touch sensor are 3.0 mm apart with 12 V between them. Find the electric field between the plates, in V/m.
   = 4000 ± 40 V/m | calc: 12/0.003
   > For a uniform field $E = V/d = 12 \div 0.0030 = 4000\ \text{V/m}$.
10. [num] A 470 Ω resistor is connected across a 9.0 V battery of negligible internal resistance. Find the current, in milliamps.
   = 19.1 ± 0.2 mA | calc: 9/470*1000
   > $I = V/R = 9.0 \div 470 = 0.0191\ \text{A} = 19.1\ \text{mA}$.
11. [num] Find the resistance of a single copper conductor 20 m long with a cross-section of 1.5 mm². Take $\rho = 1.68\times10^{-8}\ \Omega\,\text{m}$. Answer in ohms.
   = 0.224 ± 0.003 Ω | calc: 1.68e-8*20/1.5e-6
   > $R = \rho L/A = 1.68\times10^{-8} \times 20 \div 1.5\times10^{-6} = 0.224\ \Omega$. Remember $1.5\ \text{mm}^2 = 1.5\times10^{-6}\ \text{m}^2$.
12. [num] A 100 Ω resistor is connected in series with a parallel pair of 220 Ω and 330 Ω, across a 9.0 V supply. Find the current drawn from the supply, in milliamps.
   = 38.8 ± 0.4 mA | calc: 9/(100+220*330/(220+330))*1000
   > Parallel pair: $220 \times 330 \div 550 = 132\ \Omega$. Total: $100 + 132 = 232\ \Omega$. $I = 9.0 \div 232 = 38.8\ \text{mA}$.
13. [num] A potential divider is made from a 6.8 kΩ resistor (top) and a 3.3 kΩ resistor (bottom) across a 12 V supply. Find the voltage across the 3.3 kΩ resistor, in volts.
   = 3.92 ± 0.04 V | calc: 12*3.3/(6.8+3.3)
   > $V_{out} = 12 \times 3.3 \div (6.8 + 3.3) = 3.92\ \text{V}$.
14. [num] A battery with an EMF of 9.0 V and an internal resistance of 1.5 Ω is connected to a 16.5 Ω load. Find the terminal voltage, in volts.
   = 8.25 ± 0.08 V | calc: 9*16.5/(16.5+1.5)
   > $I = \varepsilon/(R + r) = 9.0 \div 18 = 0.50\ \text{A}$. $V = \varepsilon - Ir = 9.0 - 0.75 = 8.25\ \text{V}$.
15. [num] A power bank contains a 3.7 V cell with a capacity of 10 000 mA h. How much energy does it store, in kilojoules?
   = 133 ± 1.5 kJ | calc: 3.7*10*3600/1000
   > $10\,000\ \text{mA h} = 10\ \text{A h} = 36\,000\ \text{C}$. Energy $= QV = 36\,000 \times 3.7 = 133\,200\ \text{J} = 133\ \text{kJ}$ (which is 37 W h).
16. [num] Three white LEDs, each needing 3.1 V at 20 mA, are connected in series with one resistor across a 12 V supply. Find the resistance needed, in ohms.
   = 135 ± 1.5 Ω | calc: (12-3*3.1)/0.02
   > The LEDs drop $3 \times 3.1 = 9.3\ \text{V}$, leaving 2.7 V for the resistor at 20 mA: $R = 2.7 \div 0.020 = 135\ \Omega$.
17. [num] A battery's terminal voltage is 11.9 V when it supplies 2.0 A and 11.3 V when it supplies 8.0 A. Find its EMF, in volts.
   = 12.1 ± 0.05 V | calc: 11.9+2*(11.9-11.3)/(8-2)
   > $V = \varepsilon - Ir$ is a straight line of gradient $-r$: $r = (11.9 - 11.3) \div (8.0 - 2.0) = 0.10\ \Omega$. Then $\varepsilon = 11.9 + 2.0 \times 0.10 = 12.1\ \text{V}$.
18. [num] A 24 V pump is installed 15 m from its supply and draws 10 A. The voltage lost in the copper cable must not exceed 5 percent of 24 V. Find the smallest conductor cross-section, in mm². Take $\rho = 1.68\times10^{-8}\ \Omega\,\text{m}$.
   = 4.2 ± 0.05 mm² | calc: 1.68e-8*30*10/(0.05*24)*1e6
   > Allowed drop: $0.05 \times 24 = 1.2\ \text{V}$, so $R \le 1.2 \div 10 = 0.12\ \Omega$. The current path is $2 \times 15 = 30\ \text{m}$. $A = \rho L/R = 1.68\times10^{-8} \times 30 \div 0.12 = 4.2\times10^{-6}\ \text{m}^2 = 4.2\ \text{mm}^2$. Choose the next standard size up, 6 mm².
19. [num] A car battery has an EMF of 12.6 V and an internal resistance of 0.020 Ω. It cranks a starter motor that behaves as a resistance of 0.040 Ω, through cables with a total resistance of 0.010 Ω. Find the voltage across the starter motor, in volts.
   = 7.2 ± 0.08 V | calc: 12.6/(0.02+0.04+0.01)*0.04
   > Everything is in series: $I = 12.6 \div 0.070 = 180\ \text{A}$. Voltage across the motor $= 180 \times 0.040 = 7.2\ \text{V}$. Of the rest, 3.6 V is lost inside the battery and 1.8 V in the cables.
20. [num] A sensor circuit is a potential divider of two 47 kΩ resistors across 5.0 V. Its output, taken across the lower resistor, is read by an instrument with an input resistance of 200 kΩ. What voltage does the instrument read, in volts?
   = 2.24 ± 0.025 V | calc: 5*(47*200/247)/(47*200/247+47)
   > The instrument is in parallel with the lower resistor: $R_p = 47 \times 200 \div 247 = 38.06\ \text{k}\Omega$. Reading $= 5.0 \times 38.06 \div (38.06 + 47) = 2.24\ \text{V}$, about 10 percent below the unloaded 2.50 V.
21. [num] A copper motor winding has a resistance of 2.00 Ω at 20 °C. After a long run its resistance is measured as 2.60 Ω. Taking the temperature coefficient of copper as 0.0039 per °C, estimate the temperature of the winding, in °C.
   = 96.9 ± 1 °C | calc: 20+(2.6/2-1)/0.0039
   > $R/R_0 = 1 + \alpha(T - T_0)$, so $T - T_0 = (1.30 - 1) \div 0.0039 = 76.9\ \text{°C}$ and $T = 96.9\ \text{°C}$. This is how winding temperatures are measured in practice, with no sensor inside the motor.
22. [num] A battery pack is built as 4S3P from cells that each have an EMF of 3.7 V and an internal resistance of 25 mΩ. Find the pack's terminal voltage when it supplies 30 A, in volts.
   = 13.8 ± 0.15 V | calc: 4*3.7-30*(4*0.025/3)
   > EMF: $4 \times 3.7 = 14.8\ \text{V}$. Each string of four has $4 \times 0.025 = 0.10\ \Omega$; three strings in parallel give $0.10 \div 3 = 0.0333\ \Omega$. $V = 14.8 - 30 \times 0.0333 = 13.8\ \text{V}$.
23. [open] Show that a source of EMF $\varepsilon$ and internal resistance $r$ delivers the greatest power to a load when the load resistance equals $r$, and find that power. Then explain why a mains power system or an electric vehicle is never designed to operate at this condition.
   > Load power: $P = I^2R = \varepsilon^2R/(R + r)^2$. Differentiate: $dP/dR = \varepsilon^2[(R + r)^2 - 2R(R + r)]/(R + r)^4 = \varepsilon^2(r - R)/(R + r)^3$, which is zero at $R = r$; $P$ is zero at $R = 0$ and tends to zero as $R \to \infty$, so this is a maximum. There $I = \varepsilon/2r$ and $P_{max} = \varepsilon^2/4r$. At this point the terminal voltage is $\varepsilon/2$ and the efficiency $R/(R + r)$ is 50 percent: half the energy heats the source. A power system is judged on efficiency and on heating of the source, so it is run with $R \gg r$ (efficiency near 100 percent, voltage near $\varepsilon$), accepting that the power is far below the theoretical maximum. A full answer notes that the heat $I^2r$ at matching would destroy a battery.
24. [open] A student needs to check the resistance of a current-sensing shunt that should be 5 mΩ. Their multimeter, on its resistance range, reads 0.3 Ω with the probes touched together and 0.3 Ω with the shunt connected. Explain why the meter cannot make this measurement, and describe a method, using a power supply and the multimeter's voltage range, that can. Include suitable values and the precautions needed.
   > The reading is dominated by the resistance of the leads and probe contacts (about 0.3 Ω), sixty times larger than the shunt; the two-wire method measures everything in the loop, and the meter's resolution is too coarse. Use the four-wire (Kelvin) method: pass a known current, say 2.0 A from a current-limited supply (measured with an ammeter in series), through the shunt using one pair of leads, and measure the voltage directly across the shunt's own terminals with the voltmeter on a millivolt range using separate leads. Expected voltage: $2.0 \times 0.005 = 10\ \text{mV}$; then $R = V/I$. Because the voltmeter draws almost no current, the resistance of its leads and contacts drops no voltage. Precautions: connect the sense leads inside the current connections, keep the current low enough that the shunt does not heat ($I^2R = 20\ \text{mW}$ here), allow for the temperature coefficient, check the meter's zero, and reverse the current and average to cancel small thermoelectric voltages.

## Key terms

- **Charge**: the property of matter that causes electrical forces, measured in coulombs.
- **Current**: the rate of flow of charge, in amperes.
- **Drift velocity**: the slow average velocity of charge carriers along a conductor.
- **Electric field**: the force per unit charge at a point, in N/C or V/m.
- **Potential difference**: the energy transferred per unit charge between two points, in volts; also called voltage.
- **Electromotive force**: the energy per unit charge that a source gives to the charge passing through it; its open-circuit voltage.
- **Resistance**: the ratio of the voltage across a component to the current through it, in ohms.
- **Ohmic**: describes a component whose resistance is constant, so that current is proportional to voltage.
- **Resistivity**: the property of a material that sets the resistance of a conductor of given length and cross-section, in ohm metres.
- **Joule heating**: the conversion of electrical energy to heat in a resistance, at a rate $I^2R$.
- **Potential divider**: two resistances in series that share a voltage in proportion to their values.
- **Internal resistance**: the resistance inside a source, which lowers its terminal voltage when current flows.
- **Short-circuit current**: the current a source delivers when its terminals are joined by a negligible resistance.
- **Shunt**: a small, accurately known resistance used to measure current from the voltage across it.
- **Loading**: the change a measuring instrument makes to the circuit it is connected to.
