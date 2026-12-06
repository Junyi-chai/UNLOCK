---
id: wind-hydro
title: Wind and hydro power: taking energy from a moving fluid
stage: Renewable generation
minutes: 100
summary: Calculate the power carried by wind and water, derive the Betz limit, match a rotor's speed to the wind, and size wind and hydro turbines for a real site.
real: Why no wind turbine can ever capture more than 59.3% of the wind, and why hydro turbines pass 90%
keywords: wind turbine, wind power, power in the wind, betz limit, power coefficient, tip-speed ratio, rotor diameter, how big should my turbine blades be, how fast should my turbine spin, cut-in speed, rated power, power curve, my wind turbine makes no power, wind speed and height, savonius, hydro, hydropower, head, flow rate, penstock, pelton wheel, francis turbine, kaplan turbine, water wheel, micro-hydro, tidal turbine, how much power from a stream
builds: wind turbine, water wheel, micro-hydro generator, anemometer, savonius rotor, off-grid weather station, pico-hydro phone charger, tidal turbine model, kite power rig, wind-powered water pump
prereq: energy-systems
---

## First look

Double the length of a wind turbine's blades and it produces four times the power. Double the wind speed and it produces eight times the power. Stand it in a wind half as strong and it produces one eighth. Those three facts explain why turbines have grown to the height of skyscrapers, why they are built on hilltops and at sea, and why a small turbine on a suburban roof is usually a disappointment.

This lesson treats wind and water together, because they are the same problem: take energy from a moving fluid. You will derive how much power a stream of fluid carries, prove that a rotor in open flow can never capture more than 16/27 of it, and learn how designers choose a rotor's diameter and rotational speed. Then you will see why water behind a dam escapes that limit, and size both a small wind turbine and a micro-hydro scheme.

## Power in a moving fluid

Consider fluid of density $\rho$ moving at speed $v$ through an imaginary hoop of area $A$ held square to the flow. In a time $\Delta t$ a cylinder of fluid of length $v\,\Delta t$ passes through, with mass $\rho A v\,\Delta t$. The **mass flow rate** is therefore

$$\dot m = \rho A v .$$

Each kilogram carries kinetic energy $\tfrac12 v^{2}$, so the kinetic energy crossing the hoop each second is

$$P_\text{fluid} = \tfrac12\,\dot m\,v^{2} = \tfrac12\,\rho A v^{3} .$$

This is the power *in* the flow. Speed enters three times: once because faster flow brings more mass each second, and twice more through the kinetic energy of each kilogram. Dividing by area gives the **power density**, $\tfrac12\rho v^{3}$, in W/m².

| Wind speed (m/s) | Description | Power density (W/m²), $\rho = 1.225\ \text{kg/m}^3$ |
|---|---|---|
| 3 | light breeze | 17 |
| 6 | moderate breeze | 132 |
| 9 | fresh breeze | 447 |
| 12 | strong breeze | 1058 |
| 25 | storm | 9570 |

A turbine captures only a fraction of this. The fraction is the **power coefficient**, $C_p$:

$$P = C_p \times \tfrac12\,\rho A v^{3} .$$

For a horizontal-axis rotor of radius $R$ the **swept area** is $A = \pi R^{2}$, so power grows with the square of the blade length.

Air density matters too. It falls with altitude and rises in the cold: about 1.225 kg/m³ at sea level and 15 °C, about 1.0 kg/m³ at 2000 m. Water is about 800 times denser than air, so a water current carries the same power density at a much lower speed.

### Worked example: a small turbine in two winds

A turbine has a rotor diameter of 2.0 m and a power coefficient of 0.35. Find the power in the wind through the rotor, and the turbine's output, at 6 m/s and at 12 m/s. Take $\rho = 1.225\ \text{kg/m}^3$.

Swept area: $A = \pi \times 1.0^{2} = 3.14\ \text{m}^2$.

At 6 m/s: $P_\text{wind} = \tfrac12 \times 1.225 \times 3.14 \times 6^{3} = 416\ \text{W}$, and the output is $0.35 \times 416 = 145\ \text{W}$.

At 12 m/s: $P_\text{wind} = \tfrac12 \times 1.225 \times 3.14 \times 12^{3} = 3325\ \text{W}$, and the output is $1164\ \text{W}$.

The wind doubled and the power rose eightfold. A turbine sold as "1 kW" reaches that only in a 12 m/s wind, which most sites see for a few hours a year. In a typical 6 m/s breeze it gives 145 W. Always ask at what wind speed a turbine's rating applies.

## The Betz limit

Why can a rotor not take all the power in the wind? To take all of the kinetic energy it would have to bring the air to rest. Stationary air behind the rotor would pile up and block the flow, so nothing more could pass through. At the other extreme, a rotor that does not slow the air at all takes nothing. The best lies in between, and it can be found exactly.

### The model

Replace the rotor by a thin, permeable **actuator disc** of area $A$ that extracts energy uniformly. Follow the **stream tube**, the tube of air that passes through the disc. Assume:

- steady flow that is incompressible (air speeds are far below the speed of sound) and frictionless outside the disc;
- uniform speed across each cross-section, with no rotation in the wake;
- pressure equal to atmospheric pressure, $p_0$, far upstream and far downstream.

Let the speed be $v_1$ far upstream, $v_d$ at the disc and $v_2$ far downstream in the wake.

```figure
caption: The stream tube through a rotor working at the Betz limit. The air slows to two thirds of its speed at the rotor and one third in the wake, so the tube must widen to carry the same mass flow.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="av" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path d="M40 113 C200 113 290 106 360 100 C440 93 540 71 680 71 L680 269 C540 269 440 247 360 240 C290 234 200 227 40 227 Z" fill="#2f6b54" opacity="0.55"/>
  <path d="M40 113 C200 113 290 106 360 100 C440 93 540 71 680 71" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M40 227 C200 227 290 234 360 240 C440 247 540 269 680 269" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path class="flow" d="M40 141.5 C200 141.5 290 138 360 135 C440 131.5 540 120.5 680 120.5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M40 170 L680 170" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M40 198.5 C200 198.5 290 202 360 205 C440 208.5 540 219.5 680 219.5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="360" y1="100" x2="360" y2="240" stroke="#e4eeb2" stroke-width="6" stroke-linecap="round"/>
  <text x="40" y="92" fill="#eef3e2" font-size="15" font-weight="600">Upstream: area ⅔ A</text>
  <text x="360" y="82" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Rotor disc: area A</text>
  <text x="680" y="52" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Wake: area 2A</text>
  <line x1="70" y1="312" x2="190" y2="312" stroke="#f0a173" stroke-width="4" marker-end="url(#av)"/>
  <line x1="320" y1="312" x2="400" y2="312" stroke="#f0a173" stroke-width="4" marker-end="url(#av)"/>
  <line x1="610" y1="312" x2="650" y2="312" stroke="#f0a173" stroke-width="4" marker-end="url(#av)"/>
  <text x="130" y="296" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Speed v₁</text>
  <text x="360" y="296" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">⅔ v₁</text>
  <text x="630" y="296" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">⅓ v₁</text>
</svg>
```

### Step 1: continuity

No air crosses the wall of the stream tube, so the mass flow is the same at every section:

$$\dot m = \rho A_1 v_1 = \rho A v_d = \rho A_2 v_2 .$$

Since the air slows down, the tube must widen: $A_1 < A < A_2$.

### Step 2: momentum

The disc pushes back on the air with a force, the **thrust** $T$. That force equals the rate at which the air loses momentum between far upstream and far downstream:

$$T = \dot m\,(v_1 - v_2) = \rho A v_d\,(v_1 - v_2) .$$

### Step 3: Bernoulli on each side of the disc

Energy is removed at the disc, so Bernoulli's equation (see [[mechanical/fluid-mechanics]]) cannot be applied across it. It can be applied upstream of the disc and, separately, downstream. Let the pressure just in front of the disc be $p^{+}$ and just behind it $p^{-}$. The speed is $v_d$ on both faces, because the disc is thin and mass is conserved.

$$\text{Upstream:}\quad p_0 + \tfrac12\rho v_1^{2} = p^{+} + \tfrac12\rho v_d^{2}$$

$$\text{Downstream:}\quad p^{-} + \tfrac12\rho v_d^{2} = p_0 + \tfrac12\rho v_2^{2}$$

Subtract the second from the first:

$$p^{+} - p^{-} = \tfrac12\rho\,(v_1^{2} - v_2^{2}) .$$

The thrust is this pressure difference acting on the disc area: $T = A\,(p^{+} - p^{-}) = \tfrac12\rho A\,(v_1^{2} - v_2^{2})$.

### Step 4: the speed at the disc

Set the two expressions for thrust equal:

$$\rho A v_d\,(v_1 - v_2) = \tfrac12\rho A\,(v_1 - v_2)(v_1 + v_2) \quad\Rightarrow\quad v_d = \frac{v_1 + v_2}{2} .$$

The speed at the disc is the average of the upstream and wake speeds. Half of the slowing happens before the air reaches the rotor and half after it.

It is convenient to define the **axial induction factor** $a$, the fraction by which the air has slowed when it reaches the disc:

$$v_d = v_1(1 - a), \qquad\text{so}\qquad v_2 = v_1(1 - 2a) .$$

### Step 5: the power

The power extracted is the thrust times the speed of the air through the disc, $P = T v_d$. (Check: it also equals the rate of loss of kinetic energy, $\tfrac12\dot m(v_1^{2} - v_2^{2})$, which is the same expression.) Substituting,

$$P = \tfrac12\rho A\,(v_1^{2} - v_2^{2})\,v_d = \tfrac12\rho A\,v_1^{3}\;\big[1 - (1-2a)^{2}\big](1 - a) = \tfrac12\rho A v_1^{3} \times 4a(1-a)^{2} .$$

So the power coefficient of an ideal rotor is

$$C_p = 4a\,(1-a)^{2} .$$

### Step 6: the maximum

Differentiate with respect to $a$ and set the result to zero:

$$\frac{dC_p}{da} = 4(1-a)^{2} - 8a(1-a) = 4(1-a)(1-3a) = 0 .$$

The root $a = 1$ gives $C_p = 0$ (the air is stopped at the disc). The other root is $a = \tfrac13$. The second derivative there is $-8$, which is negative, so it is a maximum:

$$C_{p,\text{max}} = 4 \times \tfrac13 \times \left(\tfrac23\right)^{2} = \frac{16}{27} = 0.593 .$$

This is the **Betz limit**. At the optimum the air passes through the rotor at two thirds of the wind speed and leaves in the wake at one third. The thrust coefficient, $C_T = T/(\tfrac12\rho A v_1^{2}) = 4a(1-a)$, is then $8/9$: the rotor is pushed downwind almost as hard as a solid disc would be.

> [!key] What the Betz limit says
> No device that extracts energy from an open, unconfined stream can capture more than $16/27 \approx 59.3\%$ of the kinetic energy flux through its own area. The limit comes from conservation of mass, momentum and energy alone. It does not depend on the number of blades or their shape.

> [!note] Who found it
> The result was published by the German physicist Albert Betz in 1920. The British engineer Frederick Lanchester had reached the same conclusion in 1915. The same actuator-disc model, run in reverse with energy added to the air, gives the theory of propellers and hovering rotors in [[aerospace/propulsion]].

Real turbines reach $C_p$ of about 0.45 to 0.50 at their best. The shortfall has three causes: the wake rotates, the blade tips shed vortices, and the blades have drag.

### Worked example: a rotor at the Betz optimum

A rotor of diameter 80 m stands in a steady 10 m/s wind and operates at the Betz optimum. Find the air speeds at the rotor and in the wake, the areas of the stream tube upstream and downstream, the power and the thrust. Take $\rho = 1.225\ \text{kg/m}^3$.

**Speeds.** With $a = \tfrac13$: $v_d = 10 \times \tfrac23 = 6.67\ \text{m/s}$ and $v_2 = 10 \times \tfrac13 = 3.33\ \text{m/s}$.

**Areas.** $A = \pi \times 40^{2} = 5027\ \text{m}^2$. From continuity, $A_1 = A\,v_d/v_1 = \tfrac23 A = 3351\ \text{m}^2$ and $A_2 = A\,v_d/v_2 = 2A = 10\,053\ \text{m}^2$. The rotor draws its energy from a tube of air only two thirds of its own area, and leaves a wake of twice its area.

**Power.** Power in the wind through the disc area: $\tfrac12 \times 1.225 \times 5027 \times 10^{3} = 3.08\ \text{MW}$. At the Betz limit, $P = \tfrac{16}{27} \times 3.08 = 1.82\ \text{MW}$.

**Thrust.** $T = \tfrac89 \times \tfrac12 \times 1.225 \times 5027 \times 10^{2} = 274\ \text{kN}$.

**Check.** $P = T v_d = 274\ \text{kN} \times 6.67\ \text{m/s} = 1.82\ \text{MW}$, as before.

A thrust of 274 kN, the weight of about 28 tonnes, pushes on the top of the tower. The tower and its foundation are designed for this overturning load, not only for the weight of the machine.

## Matching the rotor to the wind: tip-speed ratio

A rotor's power coefficient is not a fixed number. It depends on how fast the blades move compared with the wind. The **tip-speed ratio** is

$$\lambda = \frac{\omega R}{v},$$

where $\omega$ is the rotor's angular speed in rad/s, $R$ its radius and $v$ the wind speed. It is the speed of the blade tip divided by the speed of the wind.

Each blade is a wing (see [[aerospace/lift]]). It meets air that is the vector sum of the wind and the blade's own motion, and the lift on it has a component that drives the rotor round. There is a best speed.

- If the rotor turns **too slowly**, each blade meets the air at a steep angle and stalls, and much of the air slips through the gaps between blades untouched.
- If it turns **too fast**, each blade runs into the disturbed air left by the one in front, the rotor behaves like a solid wall, and drag losses grow.

In between, $C_p$ peaks. The value of $\lambda$ at the peak depends on the design.

| Rotor | Best tip-speed ratio | Peak $C_p$ (typical) | Character |
|---|---|---|---|
| Savonius (two scoops, vertical axis) | about 0.8 to 1 | about 0.15 to 0.2 | drag driven, very simple |
| Many-bladed windpump | about 1 | about 0.3 | high torque at low speed |
| Darrieus (vertical axis, lift) | about 5 | about 0.35 to 0.4 | no need to face the wind |
| Three-bladed modern turbine | about 6 to 8 | about 0.45 to 0.5 | high speed, low torque |

Since power is torque times angular speed, $P = Q\omega$, a rotor's torque is

$$Q = \frac{P}{\omega} = \frac{C_p}{\lambda}\times\tfrac12\rho A v^{2} R .$$

For the same power, a slow rotor needs a large torque and a fast rotor a small one. A windpump must start a piston against a column of water, so it wants torque and has many blades. A generator wants speed, so an electricity turbine has few, slender blades and a high tip-speed ratio. Generators and how they are matched to a shaft are covered in [[electrical/electric-machines]].

```figure
caption: Power coefficient against tip-speed ratio. Each rotor has a best tip-speed ratio. Even an ideal rotor (dashed) falls short of the Betz limit at low tip-speed ratio, because slow, high-torque rotors leave the wake spinning.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="34" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="63" x2="680" y2="63" stroke="#f0a173" stroke-width="2.5"/>
  <polyline points="90.0 300.0 102.0 229.6 114.0 184.4 138.0 133.6 162.0 109.2 186.0 95.6 210.0 86.8 330.0 72.0 450.0 67.6 570.0 66.0 666.0 65.2" fill="none" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="7 6" stroke-linejoin="round"/>
  <polyline points="162.0 280.0 186.0 261.8 210.0 239.8 234.0 216.1 258.0 192.4 282.0 170.4 306.0 151.1 330.0 135.1 354.0 122.9 378.0 114.4 402.0 109.5 426.0 108.0 450.0 109.4 474.0 113.3 498.0 119.3 522.0 126.8 546.0 135.6 570.0 145.3 594.0 155.4 618.0 165.8 642.0 176.3 666.0 186.5" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="94.8 299.6 104.4 284.0 114.0 244.6 123.6 204.3 133.2 182.5 142.8 182.2 152.4 196.8 162.0 217.8 171.6 239.1 181.2 257.3 190.8 271.3 200.4 281.5 210.0 288.4 219.6 292.9 229.2 295.8 238.8 297.5" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="385" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Tip-speed ratio</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Power coefficient</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="186" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="282" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="378" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="474" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">8</text>
  <text x="570" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="666" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">12</text>
  <text x="78" y="225" fill="#a9bfb2" font-size="13" text-anchor="end">0.2</text>
  <text x="78" y="145" fill="#a9bfb2" font-size="13" text-anchor="end">0.4</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">0.6</text>
  <text x="104" y="48" fill="#f0a173" font-size="15" font-weight="600">Betz limit 16/27 = 0.593</text>
  <text x="676" y="96" fill="#a9bfb2" font-size="14" text-anchor="end">Ideal rotor with wake rotation</text>
  <text x="426" y="152" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Three-bladed turbine</text>
  <text x="150" y="164" fill="#eef3e2" font-size="14">Windpump</text>
</svg>
```

### Worked example: how fast should it spin?

(a) A small three-bladed turbine has blades 1.2 m long and its best tip-speed ratio is 6. Find the rotor speed that gives peak $C_p$ in an 8 m/s wind, and the shaft torque if $C_p = 0.40$. (b) A large turbine has a 120 m rotor with a best tip-speed ratio of 7.5 and $C_p = 0.45$. Find its rotor speed, tip speed and torque in a 10 m/s wind.

**(a)** $\omega = \lambda v/R = 6 \times 8/1.2 = 40\ \text{rad/s}$, which is $40 \times 60/2\pi = 382\ \text{rev/min}$. The tips move at $6 \times 8 = 48\ \text{m/s}$.

$P = 0.40 \times \tfrac12 \times 1.225 \times \pi \times 1.2^{2} \times 8^{3} = 567\ \text{W}$, so $Q = P/\omega = 567/40 = 14.2\ \text{N m}$.

**(b)** $\omega = 7.5 \times 10/60 = 1.25\ \text{rad/s}$, which is 11.9 rev/min. The tips move at 75 m/s, or 270 km/h.

$P = 0.45 \times \tfrac12 \times 1.225 \times \pi \times 60^{2} \times 10^{3} = 3.12\ \text{MW}$, so $Q = 3.12\times10^{6}/1.25 = 2.49\ \text{MN m}$.

Both rotors have tips moving several times faster than the wind, but the large one turns once every five seconds. Its shaft carries an enormous torque at a very low speed. A conventional generator turning at 1500 rev/min would need a gearbox with a ratio of about 126. Some designs avoid the gearbox by using a very large, slow generator instead. For the small turbine, note the consequence of holding $\lambda$ constant: to stay at peak $C_p$ the rotor speed must rise in proportion to the wind speed, so a good controller varies the speed all the time.

> [!real] Rotors wider than two football pitches
> The largest offshore wind turbines now have rotors more than 200 m in diameter and are rated at 12 MW or more. Their tips move at about 90 m/s, roughly 320 km/h, which is close to the practical limit set by noise and by erosion of the blade's leading edge by rain. With tip speed fixed, a longer blade means a slower rotor: a 220 m rotor at that tip speed turns at only about 8 revolutions a minute.

## Power curves and the wind resource

### The power curve

A real turbine's output against wind speed is its **power curve**. It has four regions.

1. Below the **cut-in speed**, about 3 m/s, the wind cannot overcome friction and the rotor stands idle.
2. Between cut-in and the **rated speed**, about 11 to 13 m/s, the controller holds the best tip-speed ratio and power rises roughly as $v^{3}$.
3. Above the rated speed the generator is at its limit. The blades are turned (pitched) to spill the excess, so power stays constant at the **rated power** while $C_p$ falls as $1/v^{3}$.
4. Above the **cut-out speed**, about 25 m/s, the turbine shuts down and turns its blades edge-on to protect itself.

```figure
caption: The power curve of a 3 MW turbine with a 90 m rotor. Output follows the cube law up to the rated wind speed, is held constant by pitching the blades, and stops at cut-out.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="153" y1="300" x2="153" y2="278" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="342" y1="300" x2="342" y2="90" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 5"/>
  <polyline points="342.0 90.0 344.1 84.6 346.2 79.2 348.3 73.6 350.4 67.9 352.5 62.2" fill="none" stroke="#f0a173" stroke-width="3" stroke-dasharray="6 5"/>
  <polyline points="90 300 153.0 300.0 163.5 298.0 174.0 295.4 184.5 292.1 195.0 287.9 205.5 282.8 216.0 276.7 226.5 269.4 237.0 261.0 247.5 251.3 258.0 240.1 268.5 227.5 279.0 213.3 289.5 197.5 300.0 179.9 310.5 160.4 321.0 139.0 331.5 115.6 342.0 90.0 615.0 90.0 615.0 300.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="385" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Wind speed at hub height (m/s)</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Power output (MW)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="195" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="300" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="405" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <text x="510" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">20</text>
  <text x="615" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">25</text>
  <text x="78" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="78" y="165" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="78" y="95" fill="#a9bfb2" font-size="13" text-anchor="end">3</text>
  <text x="140" y="266" fill="#eef3e2" font-size="14" text-anchor="middle">Cut-in</text>
  <text x="330" y="80" fill="#eef3e2" font-size="14" text-anchor="end">Rated speed</text>
  <text x="630" y="74" fill="#eef3e2" font-size="14" text-anchor="middle">Cut-out</text>
  <text x="366" y="64" fill="#f0a173" font-size="14">Power in the wind keeps rising</text>
  <text x="478" y="124" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Rated power 3 MW</text>
  <text x="478" y="146" fill="#a9bfb2" font-size="14" text-anchor="middle">blades pitched to spill power</text>
  <text x="170" y="200" fill="#e4eeb2" font-size="15" font-weight="600">Cube law</text>
</svg>
```

### The wind is not steady

A site is described by the distribution of its wind speeds. A good first model, needing only the mean speed $\bar v$, is the **Rayleigh distribution**. Its probability density, the fraction of time per unit of speed spent near speed $v$, is

$$f(v) = \frac{\pi v}{2\bar v^{2}}\exp\!\left(-\frac{\pi v^{2}}{4\bar v^{2}}\right),$$

and the fraction of time for which the wind is below $v$ is $F(v) = 1 - \exp\!\left(-\pi v^{2}/4\bar v^{2}\right)$.

Because power goes as $v^{3}$, the mean power is *not* the power at the mean speed. Gusts count for far more than lulls. For a Rayleigh distribution the average of the cube is

$$\overline{v^{3}} = \frac{6}{\pi}\,\bar v^{3} = 1.91\,\bar v^{3},$$

so the mean power density is $\tfrac12\rho \times 1.91\,\bar v^{3}$, nearly twice the naive value. At a site with $\bar v = 7\ \text{m/s}$ the naive figure is 210 W/m² and the true mean is 401 W/m².

### Wind and height

Friction with the ground slows the wind near the surface. Over a range of heights the mean speed is often fitted by a power law,

$$\frac{v(h)}{v(h_0)} = \left(\frac{h}{h_0}\right)^{\alpha},$$

where the **shear exponent** $\alpha$ is about 0.1 over open sea, about 0.14 over open grassland and 0.25 or more among trees and buildings. If a mast measures 5.0 m/s at 10 m over grassland, the speed at 80 m is about $5.0 \times 8^{0.14} = 6.7\ \text{m/s}$, and the power density is $8^{0.42} = 2.4$ times greater. Height is the cheapest way to buy wind.

### Worked example: yearly energy from a power curve

A 3 MW turbine with a 90 m rotor has cut-in 3 m/s, rated speed 12 m/s and cut-out 25 m/s. Between cut-in and rated its output is $P = 3\,(v^{3} - 27)/1701$ MW, with $v$ in m/s. The site has a Rayleigh wind distribution with a mean of 7.5 m/s at hub height. Estimate the yearly energy and the capacity factor using speed bins.

The hours per year in a bin from $v_a$ to $v_b$ are $8760\,[F(v_b) - F(v_a)]$. Take the power in each bin at its mid-point.

| Bin (m/s) | Hours per year | Power at mid-point (MW) | Energy (MWh) |
|---|---|---|---|
| 0 to 3 | 1034 | 0 | 0 |
| 3 to 5 | 1547 | 0.065 | 101 |
| 5 to 7 | 1759 | 0.333 | 586 |
| 7 to 9 | 1592 | 0.855 | 1362 |
| 9 to 11 | 1210 | 1.716 | 2076 |
| 11 to 13 | 790 | 3.000 | 2370 |
| 13 to 25 | 826 | 3.000 | 2478 |
| above 25 | 1 | 0 | 0 |
| Total | 8760 | | 8973 |

For example, in the 7 to 9 m/s bin, $F(9) - F(7) = e^{-\pi 49/225} - e^{-\pi 81/225} = 0.5045 - 0.3227 = 0.1818$, giving 1592 hours, and the mid-point power is $3 \times (512 - 27)/1701 = 0.855\ \text{MW}$.

Yearly energy is about 8970 MWh, and the capacity factor is $8973/(3 \times 8760) = 0.34$. A finer calculation with narrow bins gives 8830 MWh, so the coarse table is within 2%.

Look at where the energy comes from. Winds above 9 m/s blow for less than a third of the year but deliver more than three quarters of the energy. The turbine spends most of its life far below its rating, which is exactly what the capacity factor in [[energy/energy-systems]] records.

> [!watch] Never cube the mean wind speed
> Using the mean speed in $\tfrac12\rho A v^{3}$ underestimates the energy by almost half, and using a brochure's rated power overestimates it several times over. Use the distribution, or at least the factor 1.91 for a Rayleigh site.

## Hydro power: head and flow

Water behind a dam stores gravitational potential energy. If water of density $\rho$ falls through a vertical height $H$, called the **head**, each kilogram gives up $gH$ joules. With a volume flow rate $Q$ in m³/s, the mass flow is $\rho Q$, so the power available is $\rho g Q H$. A turbine and generator with overall efficiency $\eta$ deliver

$$P = \eta\,\rho\,g\,Q\,H .$$

With $\rho = 1000\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$, this is roughly $P \approx 10\,\eta\,Q H$ in kilowatts.

Head and flow are interchangeable: a mountain stream with a small flow and a 300 m drop can match a lowland river with a huge flow and a 5 m weir. The machinery, though, is very different, as the next section shows.

Why does hydro escape the Betz limit? The Betz limit applies to an open stream, where the fluid can spread around the rotor and must be left with enough speed to get away. In a hydro scheme the water is confined in a pipe. Every kilogram must pass through the turbine, and the energy taken is pressure energy built up by the head, not kinetic energy of the approaching flow. The water can leave slowly through a wide outlet. Large hydro turbines convert 90 to 95% of the available power, and they are the most efficient prime movers ever built.

The comparison of energy density is stark. One cubic metre of water falling 10 m gives up 98 kJ. One cubic metre of air moving at 10 m/s carries 61 J.

Water reaches the turbine through a pipe called the **penstock**. Friction in the pipe uses up part of the head. The **gross head** is the height difference between the two water surfaces. The **net head** is what remains at the turbine after pipe losses:

$$H_\text{net} = H_\text{gross} - h_f .$$

```figure
caption: A hydro scheme. Water falls through the head H in a closed penstock, so all of it passes through the turbine. Power is proportional to head times flow.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path d="M40 96 L232 96 L210 130 L40 130 Z" fill="#2f6b54"/>
  <path d="M40 310 L40 130 L210 130 L240 90 L270 90 L470 270 L585 270 L585 296 L690 296 L690 310 Z" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M585 276 L690 276 L690 296 L585 296 Z" fill="#2f6b54"/>
  <line x1="40" y1="96" x2="232" y2="96" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="585" y1="276" x2="690" y2="276" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M222 118 L285 118 L440 250 L512 250" fill="none" stroke="#4f9a6e" stroke-width="11" stroke-linejoin="round"/>
  <path class="flow" d="M222 118 L285 118 L440 250 L512 250" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <rect x="485" y="205" width="100" height="65" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M530 268 L530 284 L600 284" fill="none" stroke="#e4eeb2" stroke-width="3"/>
  <g class="spin">
    <circle cx="530" cy="250" r="18" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="3"/>
    <line x1="530" y1="232" x2="530" y2="268" stroke="#e4eeb2" stroke-width="3"/>
    <line x1="512" y1="250" x2="548" y2="250" stroke="#e4eeb2" stroke-width="3"/>
  </g>
  <line x1="240" y1="96" x2="668" y2="96" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="640" y1="102" x2="640" y2="270" stroke="#f0a173" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>
  <text x="652" y="190" fill="#f0a173" font-size="16" font-weight="600">Head H</text>
  <text x="56" y="82" fill="#eef3e2" font-size="15" font-weight="600">Reservoir</text>
  <text x="255" y="76" fill="#a9bfb2" font-size="14" text-anchor="middle">Dam</text>
  <text x="250" y="216" fill="#eef3e2" font-size="15" font-weight="600">Penstock, flow Q</text>
  <text x="535" y="194" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Turbine and generator</text>
  <text x="638" y="326" fill="#a9bfb2" font-size="14" text-anchor="middle">Tailrace</text>
</svg>
```

### Worked example: a micro-hydro scheme and its wind equivalent

A hillside stream can supply 20 L/s through a gross head of 35 m. Pipe friction loses 10% of the head, the turbine is 75% efficient and the generator 90%. (a) Find the electrical power. (b) The stream runs well enough to give a capacity factor of 0.60; find the yearly energy. (c) What rotor diameter would a wind turbine need to give the same yearly energy, if it has $C_p = 0.35$ at its rated wind speed of 11 m/s and a capacity factor of 0.20?

**(a)** $Q = 0.020\ \text{m}^3/\text{s}$. Gross power: $\rho g Q H = 1000 \times 9.81 \times 0.020 \times 35 = 6867\ \text{W}$.

Overall efficiency: $0.90 \times 0.75 \times 0.90 = 0.608$. So $P = 0.608 \times 6867 = 4170\ \text{W}$.

**(b)** $E = 4.17 \times 8760 \times 0.60 = 21\,900\ \text{kWh}$ a year, enough for several homes.

**(c)** The average power is $4170 \times 0.60 = 2500\ \text{W}$. A wind turbine with capacity factor 0.20 needs a rating of $2500/0.20 = 12.5\ \text{kW}$. At the rated speed,

$$A = \frac{P}{C_p \times \tfrac12\rho v^{3}} = \frac{12\,500}{0.35 \times 0.5 \times 1.225 \times 11^{3}} = 43.9\ \text{m}^2, \qquad D = 2\sqrt{A/\pi} = 7.5\ \text{m}.$$

A pipe carrying a flow you could collect in two buckets a second matches a wind rotor 7.5 m across on a tall mast. Where a site has both head and reliable flow, small hydro is hard to beat.

> [!real] An Olympic pool every three seconds
> The Three Gorges Dam on the Yangtze in China is the world's largest power station by capacity, at about 22.5 GW. Its main Francis turbines are rated at 700 MW each and work under a head of roughly 80 m. From $P = \eta\rho g Q H$ with an efficiency of 0.94, each one passes about 950 m³ of water every second. That would fill an Olympic swimming pool in under three seconds, through one machine.

## Hydro turbines and water wheels

### Impulse turbines: the Pelton wheel

For high heads, the water's pressure energy is first turned entirely into kinetic energy in a nozzle. Applying Bernoulli between the reservoir surface and the jet gives the jet speed

$$v_j = C_v\sqrt{2gH},$$

where $C_v \approx 0.97$ is the nozzle's velocity coefficient. The jet strikes a ring of cup-shaped buckets on the rim of a wheel. This is the **Pelton wheel**. The wheel spins in air at atmospheric pressure, and only the jet's momentum drives it, so it is called an **impulse turbine**.

How fast should the buckets move? Let the bucket speed be $u$. Relative to a bucket, the water arrives at speed $v_j - u$. The bucket turns it through an angle $\theta$ and, ignoring friction, it leaves at the same relative speed. The change in the water's velocity component along the jet direction is $(v_j - u)(1 - \cos\theta)$. Because the buckets follow one another, the whole jet flow $\rho Q$ is intercepted, so the force on the wheel is

$$F = \rho Q\,(v_j - u)(1 - \cos\theta),$$

and the power is $P = Fu = \rho Q\,(1 - \cos\theta)\,u\,(v_j - u)$. Differentiate with respect to $u$:

$$\frac{dP}{du} = \rho Q\,(1-\cos\theta)(v_j - 2u) = 0 \quad\Rightarrow\quad u = \frac{v_j}{2} .$$

The best bucket speed is half the jet speed. Then $P = \rho Q\,(1 - \cos\theta)\,v_j^{2}/4$, and dividing by the jet's kinetic power $\tfrac12\rho Q v_j^{2}$ gives the efficiency

$$\eta_\text{wheel} = \frac{1 - \cos\theta}{2} .$$

A flat paddle turns the water through 90° and can capture at most half the jet's energy. A cup that sends the water straight back ($\theta = 180°$) captures all of it: the water leaves with zero speed over the ground, having given up everything. Real buckets turn the jet through about 165°, so that the outgoing water clears the next bucket, and the ideal efficiency is $(1 + \cos 15°)/2 = 0.98$.

### Reaction turbines

For medium and low heads the flow needed is too large for a jet. A **reaction turbine** runs full of water, and the pressure falls as the water passes through the runner. The blades act as curved passages and hydrofoils.

| Turbine | Typical head | How it works |
|---|---|---|
| Pelton | high, roughly 150 m to over 1000 m | free jets strike buckets (impulse) |
| Francis | medium, roughly 20 m to 700 m | water flows inwards through a spiral casing, then turns to leave along the axis |
| Kaplan | low, roughly 2 m to 40 m | a propeller with adjustable blades in a tube |
| Water wheel or Archimedes screw | very low, 1 m to 10 m | water's weight turns a slow wheel or screw |

Choosing between them comes down to rotational speed. For a given power, a low head means a large flow, and a machine that passes a large flow at low pressure must have wide passages and a propeller-like shape. A high head means a small flow at high speed, which suits a small jet on a large wheel.

### Water wheels

A water wheel is the turbine you are most likely to build. An **overshot wheel** takes water at the top and lets its weight carry the buckets down, so it uses potential energy directly, with the wheel's diameter roughly equal to the head. An **undershot wheel** dips flat paddles into a fast stream and uses kinetic energy. The paddle analysis above, with $\theta = 90°$, shows why the undershot wheel is the poorer machine: at best it can take half.

> [!real] The experiment that settled it
> In 1759 the English engineer John Smeaton published careful experiments on model water wheels. He showed that overshot wheels were roughly twice as efficient as undershot ones, about two thirds against under one third. Mill builders across Britain changed their designs as a result. It is one of the earliest examples of engineering practice being changed by systematic model testing, and Smeaton is often called the first civil engineer.

### Worked example: designing a Pelton wheel

A Pelton turbine is to deliver 500 kW of shaft power from a net head of 250 m with an overall hydraulic efficiency of 0.85. It will drive a generator at 750 rev/min. Take $C_v = 0.97$ and a bucket speed of 0.46 times the jet speed (slightly below one half, which works best in practice). Find the jet speed, the flow, the jet diameter and the wheel diameter.

**Jet speed.** $v_j = 0.97\sqrt{2 \times 9.81 \times 250} = 67.9\ \text{m/s}$.

**Flow.** $Q = \dfrac{P}{\eta\rho g H} = \dfrac{500\,000}{0.85 \times 1000 \times 9.81 \times 250} = 0.240\ \text{m}^3/\text{s}$.

**Jet diameter.** Jet area $= Q/v_j = 0.240/67.9 = 3.53\times10^{-3}\ \text{m}^2$, so $d = \sqrt{4 \times 3.53\times10^{-3}/\pi} = 0.067\ \text{m}$.

**Wheel diameter.** Bucket speed $u = 0.46 \times 67.9 = 31.2\ \text{m/s}$. Angular speed $\omega = 750 \times 2\pi/60 = 78.5\ \text{rad/s}$. Since $u = \omega D/2$,

$$D = \frac{2u}{\omega} = \frac{2 \times 31.2}{78.5} = 0.80\ \text{m}.$$

Half a megawatt comes from a jet of water 67 mm across striking a wheel 0.8 m in diameter. The wheel is about 12 times the jet diameter, which is typical. If the head were lower, the jet would be slower and wider, the wheel would have to be larger and slower for the same generator, and at some point a Francis turbine becomes the better choice.

> [!real] A jet at 690 km/h
> The Bieudron power station in the Swiss Alps holds the record for the highest head used by a hydro plant, 1883 m. Water from the Grande Dixence reservoir drives three Pelton turbines of about 420 MW each. From $v = \sqrt{2gH}$, the jets leave the nozzles at about 190 m/s, or 690 km/h. At that speed water cuts steel, so the buckets must be shaped and finished with great care.

## Going deeper

### Why the wake rotates, and what it costs

The Betz analysis assumed no rotation in the wake. But a rotor delivers power as torque, and by Newton's third law the air receives an equal and opposite torque. The wake therefore spins in the opposite direction to the rotor, and the kinetic energy of that spin is lost.

The torque needed for a given power is $Q = P/\omega$. A slow rotor needs a large torque and so leaves a strongly spinning wake. A fast rotor needs little torque and leaves almost none. The British aerodynamicist Hermann Glauert worked out the best possible $C_p$ once wake rotation is included. It depends only on the tip-speed ratio:

| Tip-speed ratio | 0.5 | 1 | 2 | 5 | 10 |
|---|---|---|---|---|---|
| Best possible $C_p$ | 0.29 | 0.42 | 0.51 | 0.57 | 0.585 |

The Betz value of 0.593 is reached only as $\lambda$ becomes large. This is the dashed curve in the earlier figure, and it is the deeper reason why electricity-generating turbines run at high tip-speed ratios.

### Drag machines

A cup anemometer, a Savonius rotor and a paddle pushed by the wind all work by drag. Their limit is far below Betz, and a short calculation shows why.

A surface of area $A$ and drag coefficient $C_D$ moves directly downwind at speed $u$ in a wind of speed $v$. It feels a relative wind of $v - u$, so the drag force is $\tfrac12\rho A C_D (v-u)^{2}$ and the power delivered is

$$P = \tfrac12\rho A\,C_D\,(v - u)^{2}\,u .$$

Differentiate with respect to $u$: $dP/du = \tfrac12\rho A C_D\,(v-u)(v - 3u) = 0$, so the best speed is $u = v/3$. Then

$$C_{p,\text{max}} = C_D \times \left(\tfrac23\right)^{2} \times \tfrac13 = \tfrac{4}{27}\,C_D .$$

Even a cup with $C_D = 1.4$ gives $C_p \approx 0.21$, and a real rotor does worse because the returning side moves against the wind. A drag surface can never move faster than the wind ($\lambda < 1$). A blade using lift can move many times faster than the wind, so it sweeps through far more air per second for the same amount of material. That is why every large turbine uses lift.

### How much head should a penstock lose?

Pipe friction grows with the square of the flow. For a given pipe, the head lost is $h_f = kQ^{2}$, where the Darcy-Weisbach equation (see [[mechanical/fluid-mechanics]]) gives, for a pipe of length $L$, diameter $D$, cross-section $A_p$ and friction factor $f$,

$$h_f = f\,\frac{L}{D}\,\frac{v^{2}}{2g} = \frac{fL}{2gDA_p^{2}}\,Q^{2}, \qquad\text{so}\qquad k = \frac{fL}{2gDA_p^{2}} .$$

The power delivered is $P = \eta\rho g\,Q\,(H_g - kQ^{2})$, where $H_g$ is the gross head. A small flow wastes little head but carries little power. A large flow loses most of the head to friction. Differentiating,

$$\frac{dP}{dQ} = \eta\rho g\,(H_g - 3kQ^{2}) = 0 \quad\Rightarrow\quad h_f = kQ^{2} = \frac{H_g}{3} .$$

A given pipe delivers its greatest power when exactly one third of the gross head is lost to friction. This has the same structure as the Betz limit and the maximum power point of a solar cell: push a source too gently and you get little, push it too hard and it collapses.

### Worked example: choosing a penstock

A micro-hydro site has a gross head of 40 m. The penstock is 200 m long with a friction factor of 0.02, and the turbine and generator together are 70% efficient. (a) For a pipe of 100 mm bore, find the flow that gives maximum power, and that power. (b) In the dry season the stream supplies only 12 L/s. Find the power through the 100 mm pipe and through a 150 mm pipe, and comment.

**(a)** Pipe area: $A_p = \pi \times 0.10^{2}/4 = 7.854\times10^{-3}\ \text{m}^2$.

$$k = \frac{0.02 \times 200}{2 \times 9.81 \times 0.10 \times (7.854\times10^{-3})^{2}} = 33\,050\ \text{s}^2/\text{m}^5$$

Maximum power needs $kQ^{2} = H_g/3 = 13.33\ \text{m}$:

$$Q = \sqrt{\frac{13.33}{33\,050}} = 0.0201\ \text{m}^3/\text{s} = 20.1\ \text{L/s}.$$

The water speed in the pipe is $0.0201/7.854\times10^{-3} = 2.56\ \text{m/s}$. The net head is $40 - 13.33 = 26.67\ \text{m}$, so

$$P = 0.70 \times 1000 \times 9.81 \times 0.0201 \times 26.67 = 3680\ \text{W}.$$

**(b)** At $Q = 0.012\ \text{m}^3/\text{s}$ in the 100 mm pipe, $h_f = 33\,050 \times 0.012^{2} = 4.76\ \text{m}$, which is 12% of the head.

$$P = 0.70 \times 1000 \times 9.81 \times 0.012 \times (40 - 4.76) = 2900\ \text{W}$$

For the 150 mm pipe, $A_p = 0.01767\ \text{m}^2$ and $k = 4352\ \text{s}^2/\text{m}^5$, so $h_f = 0.63\ \text{m}$ and

$$P = 0.70 \times 1000 \times 9.81 \times 0.012 \times (40 - 0.63) = 3240\ \text{W}.$$

**Comment.** The one-third rule gives the most power from a given *pipe* when water is plentiful. It is a poor way to use scarce *water*: at the optimum, a third of every litre's energy heats the pipe. When the stream limits the flow, as in part (b), the right question is how much the last few metres of head are worth. The larger pipe recovers 340 W, 12% more, for all the hours the scheme runs, and friction falls steeply with diameter (as $1/D^{5}$ for a fixed flow). Designers of real schemes usually accept a friction loss of 5 to 15% and choose the pipe by weighing its extra cost against the extra energy, using the levelised-cost method from [[energy/energy-systems]].

## Explore it

```lab
title: Size a wind turbine
intro: Choose a rotor and a tip-speed ratio, then sweep the wind speed and compare the turbine's output with the Betz limit.
var v = 8 | 2..25 step 0.5 | Wind speed | m/s
var D = 2 | 0.5..12 step 0.1 | Rotor diameter | m
var lam = 7 | 1..12 step 0.25 | Tip-speed ratio |
const rho = 1.225
out A = pi*D^2/4 | Swept area | m²
out Pw = 0.5*rho*A*v^3 | Power in the wind | W
out Cp = 0.48*((lam/7)*exp(1-lam/7))^3 | Power coefficient of this rotor |
out P = Cp*Pw | Turbine output | W
out Pb = 16/27*Pw | Betz limit | W
out rpm = lam*v/(D/2)*60/(2*pi) | Rotor speed | rev/min
out Q = P/(lam*v/(D/2)) | Shaft torque | N m
plot P, Pb vs v | Output and the Betz limit against wind speed
try: You need 300 W in a 6 m/s wind. Predict the rotor diameter with the power equation, then check. Now halve the tip-speed ratio: what happens to the output, the rotor speed and the torque? Explain each change. Finally, double the diameter at a fixed tip-speed ratio and explain why the rotor speed halves while the torque rises eightfold.
```

## Formulas to know

- $P_\text{fluid} = \tfrac12\rho A v^{3}$ :: the kinetic power carried by a fluid stream through area $A$
- $P = C_p\,\tfrac12\rho A v^{3}$ :: turbine output; $C_p$ is the power coefficient
- $C_p = 4a(1-a)^{2}$ :: ideal power coefficient for axial induction factor $a$, where the speed at the rotor is $v_1(1-a)$
- $C_{p,\text{max}} = \dfrac{16}{27} \approx 0.593$ :: the Betz limit, reached at $a = \tfrac13$
- $\lambda = \dfrac{\omega R}{v}$ :: tip-speed ratio, blade tip speed over wind speed
- $Q = \dfrac{P}{\omega}$ :: shaft torque from power and angular speed
- $\overline{v^{3}} = \dfrac{6}{\pi}\,\bar v^{3}$ :: mean cube of the wind speed for a Rayleigh distribution with mean $\bar v$
- $\dfrac{v(h)}{v(h_0)} = \left(\dfrac{h}{h_0}\right)^{\alpha}$ :: power-law growth of wind speed with height
- $P = \eta\rho g Q H$ :: hydro power from flow $Q$ falling through net head $H$
- $v_j = C_v\sqrt{2gH}$ :: speed of the jet from a nozzle under head $H$
- $u = \tfrac12 v_j$ :: the bucket speed that gives a Pelton wheel its maximum power

## Watch out

- Wind power goes with the cube of speed. A site with 20% more wind has 73% more power, and a turbine in half the wind has one eighth of the power.
- Do not use the mean wind speed in the cube law. The mean of $v^{3}$ is about 1.9 times the cube of the mean.
- The Betz limit refers to the power in the wind through the rotor's own swept area. It is a limit on $C_p$, and it is not the efficiency of the generator or gearbox.
- A turbine's rated power applies only at and above its rated wind speed. Yearly energy is rated power times 8760 h times the capacity factor, which is typically 0.2 to 0.45.
- Hydro power needs both head and flow. A wide, slow river with no drop has almost no usable power, however much water it carries.
- Use net head, after pipe friction, in the hydro power equation. A long, thin pipe can waste most of the gross head.
- Roof-mounted turbines sit in slow, turbulent air. A turbine needs clean wind well above nearby roofs and trees.
- Tip-speed ratio uses angular speed in rad/s. Convert from rev/min with $\omega = 2\pi N/60$.

## Check yourself

1. [mcq] The wind speed at a site rises from 5 m/s to 10 m/s. The power in the wind through a rotor
   - ( ) doubles
   - ( ) rises four times
   - (x) rises eight times
   - ( ) rises sixteen times
   > Power is proportional to $v^{3}$, and $2^{3} = 8$.
2. [mcq] The blades of a turbine are made twice as long. In the same wind and with the same power coefficient, the power
   - ( ) doubles
   - (x) rises four times
   - ( ) rises eight times
   - ( ) is unchanged
   > Power is proportional to swept area $\pi R^{2}$, so doubling $R$ gives four times the power.
3. [mcq] At the Betz optimum, the speed of the air far downstream in the wake is
   - ( ) zero
   - (x) one third of the upstream wind speed
   - ( ) one half of the upstream wind speed
   - ( ) two thirds of the upstream wind speed
   > With $a = \tfrac13$, $v_2 = v_1(1 - 2a) = v_1/3$. The speed at the rotor itself is two thirds of the wind speed.
4. [mcq] Why can a rotor in open air not capture all of the wind's kinetic energy?
   - ( ) The blades are not strong enough
   - ( ) Friction in the bearings wastes the rest
   - (x) The air must keep enough speed to leave, or the flow through the rotor would stop
   - ( ) Air is too thin to push hard on the blades
   > Taking all the kinetic energy would bring the air to rest behind the rotor and block the flow. The best compromise leaves the wake at one third of the wind speed.
5. [mcq] A rotor is turning at a tip-speed ratio far below its best value. What is happening?
   - ( ) The blades are meeting each other's wakes
   - (x) The blades meet the air at too steep an angle and much air passes between them unused
   - ( ) The generator is overloaded
   - ( ) The rotor has exceeded the Betz limit
   > Turning too slowly gives a large angle of attack (stall) and lets air slip between the blades. Turning too fast is the case where blades meet disturbed air.
6. [mcq] A hydro turbine can exceed 90% efficiency while a wind turbine cannot exceed 59.3% because
   - ( ) water is denser than air
   - ( ) water turbines spin faster
   - (x) the water is confined in a pipe and gives up pressure energy, so it need not carry kinetic energy away
   - ( ) the Betz limit applies only to gases
   > Betz applies to any fluid in an open stream, including tidal currents. A penstock forces all the water through the turbine, and the energy comes from the head.
7. [mcq] Which turbine suits a site with a head of 600 m and a small flow?
   - ( ) Kaplan
   - ( ) overshot water wheel
   - ( ) Francis
   - (x) Pelton
   > High head and low flow suit an impulse turbine, where a fast, narrow jet strikes buckets on a wheel.
8. [mcq] A many-bladed windpump and a three-bladed turbine have the same diameter and produce the same power in the same wind. The windpump
   - ( ) turns faster and has less torque
   - (x) turns more slowly and has more torque
   - ( ) has the same speed and torque
   - ( ) has a higher power coefficient
   > $P = Q\omega$. The windpump works at a tip-speed ratio near 1, so it turns slowly and must supply a large torque, which is what a pump needs.
9. [num] Find the power density of a 9 m/s wind, in W/m². Take $\rho = 1.225\ \text{kg/m}^3$.
   = 446.5 ± 4 W/m² | calc: 0.5*1.225*9^3
   > $\tfrac12\rho v^{3} = 0.5 \times 1.225 \times 729 = 446.5\ \text{W/m}^2$.
10. [num] A turbine with a rotor diameter of 3.0 m has $C_p = 0.30$ in a 7 m/s wind. Find its output in watts. Take $\rho = 1.225\ \text{kg/m}^3$.
   = 445.5 ± 5 W | calc: 0.3*0.5*1.225*pi*1.5^2*7^3
   > $A = \pi \times 1.5^{2} = 7.07\ \text{m}^2$. $P = 0.30 \times 0.5 \times 1.225 \times 7.07 \times 343 = 445.5\ \text{W}$.
11. [num] An ideal rotor slows the air so that its axial induction factor is $a = 0.2$. Find its power coefficient.
   = 0.512 ± 0.005 | calc: 4*0.2*(1-0.2)^2
   > $C_p = 4a(1-a)^{2} = 4 \times 0.2 \times 0.64 = 0.512$.
12. [num] What is the greatest power, in MW, that any rotor of diameter 50 m could extract from a 12 m/s wind? Take $\rho = 1.225\ \text{kg/m}^3$.
   = 1.23 ± 0.015 MW | calc: 16/27*0.5*1.225*pi*25^2*12^3/1e6
   > $P = \tfrac{16}{27} \times \tfrac12 \times 1.225 \times \pi \times 25^{2} \times 12^{3} = 1.23\ \text{MW}$.
13. [num] A rotor of radius 2.0 m turns at 180 rev/min in a 6 m/s wind. Find its tip-speed ratio.
   = 6.28 ± 0.07 | calc: 180*2*pi/60*2/6
   > $\omega = 180 \times 2\pi/60 = 18.85\ \text{rad/s}$. Tip speed $= 18.85 \times 2.0 = 37.7\ \text{m/s}$. $\lambda = 37.7/6 = 6.28$.
14. [num] A model turbine has a rotor diameter of 1.2 m and works best at a tip-speed ratio of 5. At what speed, in rev/min, should it turn in a 9 m/s wind?
   = 716 ± 8 rev/min | calc: 5*9/0.6*60/(2*pi)
   > $\omega = \lambda v/R = 5 \times 9/0.6 = 75\ \text{rad/s}$, which is $75 \times 60/2\pi = 716\ \text{rev/min}$.
15. [num] A river scheme passes 0.5 m³/s through a net head of 12 m with an overall efficiency of 0.80. Find the electrical power in kW.
   = 47.1 ± 0.5 kW | calc: 0.8*1000*9.81*0.5*12/1000
   > $P = \eta\rho g Q H = 0.80 \times 1000 \times 9.81 \times 0.5 \times 12 = 47\,100\ \text{W}$.
16. [num] Find the speed of the jet from a Pelton nozzle under a net head of 400 m, with $C_v = 0.98$. Answer in m/s.
   = 86.8 ± 0.9 m/s | calc: 0.98*sqrt(2*9.81*400)
   > $v_j = 0.98\sqrt{2 \times 9.81 \times 400} = 0.98 \times 88.6 = 86.8\ \text{m/s}$.
17. [num] A large turbine delivers 2.0 MW at the rotor shaft while turning at 15 rev/min. Find the shaft torque in MN m.
   = 1.27 ± 0.015 MN m | calc: 2e6/(15*2*pi/60)/1e6
   > $\omega = 15 \times 2\pi/60 = 1.571\ \text{rad/s}$. $Q = P/\omega = 2.0\times10^{6}/1.571 = 1.27\ \text{MN m}$.
18. [num] An overshot water wheel of diameter 3.0 m (take the head as 3.0 m) receives 80 L/s and is 65% efficient. Find its shaft power in watts.
   = 1530 ± 16 W | calc: 0.65*1000*9.81*0.08*3
   > $P = \eta\rho g Q H = 0.65 \times 1000 \times 9.81 \times 0.080 \times 3.0 = 1530\ \text{W}$.
19. [num] The wind speed measured at 10 m is to be scaled to a hub height of 50 m over rough farmland with shear exponent 0.2. By what factor is the power density at 50 m greater than at 10 m?
   = 2.63 ± 0.03 | calc: 5^(3*0.2)
   > Speed ratio $= 5^{0.2} = 1.38$. Power goes as the cube: $5^{0.6} = 2.63$.
20. [num] A site has a Rayleigh wind distribution with a mean speed of 6 m/s. Find the mean power density in W/m². Take $\rho = 1.225\ \text{kg/m}^3$.
   = 252.7 ± 3 W/m² | calc: 0.5*1.225*(6/pi)*6^3
   > $\overline{v^{3}} = (6/\pi) \times 216 = 412.5\ \text{m}^3/\text{s}^3$. Mean power density $= 0.5 \times 1.225 \times 412.5 = 252.7\ \text{W/m}^2$. Cubing the mean speed would give only 132 W/m².
21. [num] A tidal turbine has a rotor diameter of 18 m and $C_p = 0.40$. Find its output in kW in a current of 2.5 m/s. Take the density of sea water as 1025 kg/m³.
   = 815 ± 9 kW | calc: 0.4*0.5*1025*pi*9^2*2.5^3/1e3
   > $P = 0.40 \times 0.5 \times 1025 \times \pi \times 81 \times 15.63 = 815\ \text{kW}$. A current slower than a brisk walk gives nearly a megawatt because water is over 800 times denser than air.
22. [num] A 2 MW turbine spends 2000 hours a year at an average of 0.4 MW, 3000 hours at 1.1 MW and 1500 hours at its rated 2.0 MW, and is idle for the rest. Find its capacity factor.
   = 0.405 ± 0.004 | calc: (2000*0.4+3000*1.1+1500*2.0)/(2*8760)
   > Energy $= 800 + 3300 + 3000 = 7100\ \text{MWh}$. Capacity factor $= 7100/(2 \times 8760) = 0.405$.
23. [num] A flat plate of area 0.5 m² and drag coefficient 1.2 is pushed directly downwind by a 9 m/s wind, moving at the speed that gives maximum power. Find that power in watts. Take $\rho = 1.225\ \text{kg/m}^3$.
   = 39.7 ± 0.4 W | calc: 0.5*1.225*0.5*1.2*(9-3)^2*3
   > Best speed $u = v/3 = 3\ \text{m/s}$. $P = \tfrac12\rho A C_D (v-u)^{2}u = 0.5 \times 1.225 \times 0.5 \times 1.2 \times 36 \times 3 = 39.7\ \text{W}$. The wind through 0.5 m² carries 223 W, so $C_p = 0.178 = \tfrac{4}{27} \times 1.2$.
24. [num] The wind far upstream of an ideal rotor of diameter 40 m is 11 m/s, and the speed measured far downstream in the wake is 6.6 m/s. Using actuator-disc theory, find the thrust on the rotor in kN. Take $\rho = 1.225\ \text{kg/m}^3$.
   = 59.6 ± 0.6 kN | calc: 4*0.2*(1-0.2)*0.5*1.225*pi*20^2*11^2/1e3
   > $v_2 = v_1(1-2a)$ gives $1 - 2a = 0.6$, so $a = 0.2$. $C_T = 4a(1-a) = 0.64$. $T = 0.64 \times \tfrac12 \times 1.225 \times \pi \times 20^{2} \times 11^{2} = 59.6\ \text{kN}$. (The power is $C_p = 0.512$ times the wind power, 525 kW.)
25. [num] A Pelton wheel works under a net head of 300 m with $C_v = 0.97$. Its buckets move at 0.46 times the jet speed and it turns at 600 rev/min. Find the wheel diameter in metres.
   = 1.09 ± 0.012 m | calc: 2*0.46*0.97*sqrt(2*9.81*300)/(600*2*pi/60)
   > $v_j = 0.97\sqrt{2 \times 9.81 \times 300} = 74.4\ \text{m/s}$. $u = 0.46 \times 74.4 = 34.2\ \text{m/s}$. $\omega = 600 \times 2\pi/60 = 62.8\ \text{rad/s}$. $D = 2u/\omega = 1.09\ \text{m}$.
26. [num] A penstock has friction loss $h_f = kQ^{2}$ with $k = 2.0\times10^{4}\ \text{s}^2/\text{m}^5$, and the gross head is 60 m. The turbine and generator are 70% efficient. Find the greatest electrical power this pipe can deliver, in watts.
   = 8686 ± 90 W | calc: 0.7*1000*9.81*sqrt(60/(3*2e4))*(60*2/3)
   > Maximum power needs $kQ^{2} = H_g/3 = 20\ \text{m}$, so $Q = \sqrt{20/2.0\times10^{4}} = 0.0316\ \text{m}^3/\text{s}$. Net head $= 40\ \text{m}$. $P = 0.70 \times 1000 \times 9.81 \times 0.0316 \times 40 = 8686\ \text{W}$.
27. [num] A stream supplies a steady 3.0 kW of electricity from a micro-hydro set. A wind turbine is to give the same average power at a site with a Rayleigh wind distribution and a mean speed of 5.5 m/s. Assume the turbine averages $C_p = 0.30$ over all winds. Find the rotor diameter needed, in metres. Take $\rho = 1.225\ \text{kg/m}^3$.
   = 8.09 ± 0.1 m | calc: 2*sqrt(3000/(0.30*0.5*1.225*(6/pi)*5.5^3)/pi)
   > Mean power density $= 0.5 \times 1.225 \times (6/\pi) \times 5.5^{3} = 194.6\ \text{W/m}^2$. The turbine captures $0.30 \times 194.6 = 58.4\ \text{W/m}^2$ on average. $A = 3000/58.4 = 51.4\ \text{m}^2$, so $D = 2\sqrt{51.4/\pi} = 8.09\ \text{m}$.
28. [open] Derive the Betz limit. State your assumptions, and show each conservation law you use.
   > Assumptions: steady, incompressible, frictionless flow outside the disc; uniform speed across each section; no wake rotation; atmospheric pressure far upstream and downstream. Continuity: $\dot m = \rho A v_d$ is constant along the stream tube. Momentum: thrust $T = \dot m(v_1 - v_2)$. Bernoulli upstream and downstream of the disc separately gives $p^{+} - p^{-} = \tfrac12\rho(v_1^{2} - v_2^{2})$, so $T = \tfrac12\rho A(v_1^{2} - v_2^{2})$. Equating the two thrusts gives $v_d = (v_1 + v_2)/2$. With $v_d = v_1(1-a)$, $v_2 = v_1(1-2a)$. Power $P = Tv_d = \tfrac12\rho A v_1^{3} \times 4a(1-a)^{2}$. Setting $dC_p/da = 4(1-a)(1-3a) = 0$ gives $a = \tfrac13$ and $C_p = 16/27$. A full answer checks it is a maximum and notes that the wake speed is $v_1/3$.
29. [open] A neighbour plans to fix a 1 kW turbine with a 1.8 m rotor to the chimney of a house in a town. The mean wind speed at roof height is 3.5 m/s. Explain, with rough numbers, what output they should expect and what you would advise.
   > Swept area is 2.54 m². The rating implies about 11 to 12 m/s (0.35 × ½ × 1.225 × 2.54 × v³ = 1000 gives v about 12 m/s). At a mean of 3.5 m/s with a Rayleigh distribution the mean power density is about ½ × 1.225 × 1.91 × 42.9 = 50 W/m²; with an average $C_p$ of 0.25 to 0.3 the turbine averages about 30 to 40 W, a capacity factor of 3 to 4%, around 300 kWh a year, and much of the time the wind is below cut-in. Rooftop air is also turbulent, which lowers output further and adds vibration and noise to the building. Advice: measure the wind first; put a turbine on a tall mast in open ground well above obstacles (power rises steeply with height); or use the money for solar panels, which suit a town roof better.
30. [open] Explain why the best bucket speed for a Pelton wheel is half the jet speed, and why cupped buckets do better than flat paddles.
   > Relative to a bucket moving at $u$ the water arrives at $v_j - u$ and is turned through angle $\theta$, leaving at the same relative speed. The force is $\rho Q(v_j - u)(1 - \cos\theta)$ (all the jet is intercepted because buckets follow each other) and the power is force times $u$, proportional to $u(v_j - u)$, which is greatest at $u = v_j/2$. If $u$ is small the force is large but the bucket moves slowly; if $u$ approaches $v_j$ the water barely pushes. The efficiency is $(1 - \cos\theta)/2$: a flat paddle ($\theta = 90°$) gives at most 50% because the water leaves sideways still moving forward at the paddle's speed, carrying kinetic energy away. A cup turning the water through nearly 180° sends it backwards relative to the bucket at $v_j/2$, which is zero speed relative to the ground, so nearly all its kinetic energy has been given to the wheel.

## Key terms

- **Power density**: the kinetic power of a fluid stream per unit area, $\tfrac12\rho v^{3}$.
- **Swept area**: the area of the circle traced by a rotor's blades.
- **Power coefficient**: the fraction of the power in the wind through the swept area that a turbine captures, written $C_p$.
- **Actuator disc**: an idealised rotor, a thin permeable disc that extracts energy uniformly from the flow.
- **Stream tube**: the tube of fluid that passes through the rotor, across whose walls no fluid flows.
- **Axial induction factor**: the fraction by which the wind has slowed when it reaches the rotor, written $a$.
- **Betz limit**: the maximum possible power coefficient of a rotor in an open stream, $16/27$.
- **Tip-speed ratio**: the speed of the blade tip divided by the wind speed, written $\lambda$.
- **Power curve**: a graph of a turbine's output against wind speed.
- **Cut-in speed**: the lowest wind speed at which a turbine produces power.
- **Rated speed**: the wind speed at which a turbine first reaches its rated power.
- **Rayleigh distribution**: a simple model of how wind speeds are distributed over time, set by the mean speed alone.
- **Head**: the vertical height through which water falls in a hydro scheme.
- **Penstock**: the pipe that carries water under pressure from the intake to the turbine.
- **Impulse turbine**: a turbine, such as a Pelton wheel, driven by the momentum of a free jet at atmospheric pressure.
- **Reaction turbine**: a turbine, such as a Francis or Kaplan, that runs full of water and extracts energy as the pressure falls through the runner.
