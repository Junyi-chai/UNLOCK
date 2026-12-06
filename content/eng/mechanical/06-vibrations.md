---
id: vibrations
title: Mechanical vibrations: resonance, isolation and absorbers
stage: Machines in motion
minutes: 120
summary: Model a vibrating machine as a mass, spring and damper, predict its natural frequency and its response to a shaking force, and design mounts or an absorber to keep vibration under control.
real: Why a footbridge in London swayed on its opening day, and how a 660-tonne ball steadies a skyscraper
keywords: vibration, oscillation, natural frequency, resonance, spring, stiffness, damper, damping ratio, shock absorber, mass spring damper, free vibration, forced vibration, logarithmic decrement, unbalance, out of balance, shaking, wobble, my drone frame vibrates, my 3d printer rings, ghosting, engine mount, anti vibration mount, isolation, transmissibility, tuned mass damper, vibration absorber, suspension, critical damping, why does it shake at one speed
builds: drone frame, 3d printer, go-kart, bike, washing machine, robot arm, engine, cnc machine, car suspension, camera gimbal, speaker, earthquake shake table, pendulum clock, telescope mount, electric skateboard
prereq: dynamics
---

## First look

A washing machine sits quietly while it fills, shudders across the floor for a few seconds as the drum speeds up, then settles to a smooth hum at full spin. A drone films perfectly at one throttle setting and returns jelly-like video at another. On 10 June 2000 a new footbridge across the Thames began to sway sideways as the opening-day crowd walked over it, and was closed two days later. In each case a structure with its own preferred frequency of motion was being pushed at, or near, that frequency.

Vibration wears out bearings, loosens bolts, cracks parts by fatigue and ruins measurements, so engineers need to predict it. Remarkably, one simple model covers most cases: a mass on a spring with a damper. In this lesson you will find the natural frequency of a machine, describe how its motion dies away with damping, and work out how large the motion becomes when a force shakes it. Then you will use the same equation in three design jobs: avoiding resonance, isolating a machine from its foundation, and cancelling a vibration with a tuned absorber.

## The mass-spring-damper model

Any vibration needs two things: something that stores kinetic energy, and something that stores potential energy and pushes the system back towards equilibrium. Energy passes back and forth between them. Real systems also lose a little energy on every cycle. The simplest model has one of each.

- A **mass** $m$, which resists acceleration.
- A **spring** of **stiffness** $k$, which exerts a restoring force $kx$ proportional to the displacement $x$ from equilibrium. The unit of $k$ is N/m.
- A **viscous damper** with **damping coefficient** $c$, which exerts a force $c\dot{x}$ proportional to velocity and opposing it. The unit of $c$ is N s/m. A piston moving in oil behaves this way, and it is a convenient stand-in for all the ways a real structure dissipates energy.

The system has one **degree of freedom**: a single coordinate $x(t)$ describes its whole state.

```figure
caption: The single-degree-of-freedom model and its free-body diagram. Applying Newton's second law to the mass gives the equation that governs every topic in this lesson.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="200" y="36" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Model</text>
  <line x1="50" y1="70" x2="50" y2="262" stroke="#a9bfb2" stroke-width="5" stroke-linecap="round"/>
  <path d="M50 130 L90 130 L100 115 L120 145 L140 115 L160 145 L180 115 L200 145 L220 115 L230 130 L270 130" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M50 210 L140 210 M200 195 L140 195 L140 225 L200 225 M175 200 L175 220 M175 210 L270 210" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <rect x="270" y="100" width="110" height="140" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <circle cx="295" cy="249" r="8" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="355" cy="249" r="8" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <line x1="50" y1="259" x2="420" y2="259" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <text x="325" y="176" fill="#eef3e2" font-size="18" font-weight="600" text-anchor="middle">m</text>
  <text x="160" y="98" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">k</text>
  <text x="170" y="184" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">c</text>
  <line x1="384" y1="170" x2="434" y2="170" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="412" y="156" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">F(t)</text>
  <line x1="300" y1="80" x2="350" y2="80" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <text x="325" y="68" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">x</text>
  <text x="585" y="36" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Free-body diagram</text>
  <rect x="540" y="120" width="90" height="100" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <text x="585" y="176" fill="#eef3e2" font-size="18" font-weight="600" text-anchor="middle">m</text>
  <line x1="536" y1="145" x2="482" y2="145" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="536" y1="195" x2="482" y2="195" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="634" y1="170" x2="690" y2="170" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="472" y="150" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">kx</text>
  <text x="472" y="200" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">cẋ</text>
  <text x="664" y="156" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">F(t)</text>
  <text x="585" y="262" fill="#a9bfb2" font-size="14" text-anchor="middle">spring and damper oppose the motion</text>
</svg>
```

Newton's second law for the mass, with an applied force $F(t)$, gives the **equation of motion**:

$$m\ddot{x} + c\dot{x} + kx = F(t)$$

Everything that follows is a study of this one equation: first with $F = 0$ and $c = 0$, then with damping, then with a harmonic force.

### Finding the stiffness

The mass is usually obvious. The stiffness often has to be worked out, because the "spring" may be a beam, a shaft, a rubber mount or a column of air. Stiffness is force per unit deflection, so any formula for elastic deflection gives one.

| Elastic element | Stiffness |
|---|---|
| Rod in tension or compression, length $L$, area $A$ | $k = AE/L$ |
| Cantilever loaded at its tip, length $L$ | $k = 3EI/L^3$ |
| Simply supported beam loaded at mid-span | $k = 48EI/L^3$ |
| Shaft in torsion, length $L$ (torque per radian) | $k_t = GJ/L$ |

Here $E$ is Young's modulus, $G$ the shear modulus, $I$ the second moment of area and $J$ the polar second moment, as in [[mechanical/solid-mechanics]] and [[civil/bending]].

Springs combine like this. **In parallel**, they share the same deflection and their forces add: $k_{eq} = k_1 + k_2$. **In series**, they carry the same force and their deflections add: $1/k_{eq} = 1/k_1 + 1/k_2$. A series combination is always softer than its softest member.

## Free vibration without damping

Displace the mass and let go, with no damping and no applied force. The equation of motion is $m\ddot{x} + kx = 0$, or

$$\ddot{x} + \omega_n^2x = 0 \qquad\text{with}\qquad \omega_n = \sqrt{\frac{k}{m}}$$

We need a function whose second derivative is minus itself times a constant. Sines and cosines do that. The general solution is

$$x(t) = A\cos\omega_nt + B\sin\omega_nt$$

which you can check by differentiating twice. The constants come from the initial displacement $x_0$ and initial velocity $v_0$. Setting $t = 0$ gives $A = x_0$. Differentiating and setting $t = 0$ gives $B\omega_n = v_0$. So

$$x(t) = x_0\cos\omega_nt + \frac{v_0}{\omega_n}\sin\omega_nt$$

This is **simple harmonic motion** with amplitude $X = \sqrt{x_0^2 + (v_0/\omega_n)^2}$. The quantity $\omega_n$ is the **natural frequency** in rad/s. The frequency in cycles per second (hertz) and the period are

$$f_n = \frac{\omega_n}{2\pi} = \frac{1}{2\pi}\sqrt{\frac{k}{m}} \qquad T_n = \frac{1}{f_n}$$

The natural frequency depends only on the stiffness and the mass, not on how hard the system is struck. A stiffer spring raises it. A larger mass lowers it. Both act through a square root, so quadrupling the stiffness only doubles the frequency.

**What about gravity?** Hang the mass from a vertical spring and its weight stretches the spring by the **static deflection** $\delta_{st} = mg/k$. If $x$ is measured from that equilibrium position, the spring force is $k(x + \delta_{st})$ and the weight is $mg = k\delta_{st}$, and the two constant terms cancel. Gravity shifts the equilibrium position and has no effect on the vibration. It also provides a shortcut. Since $k/m = g/\delta_{st}$,

$$\omega_n = \sqrt{\frac{g}{\delta_{st}}}$$

If you know how far a machine sinks on its mounts under its own weight, you know its natural frequency without knowing either the mass or the stiffness.

**The energy route.** With no damping, the total energy $\tfrac12m\dot{x}^2 + \tfrac12kx^2$ is constant. In harmonic motion of amplitude $X$ the maximum speed is $\omega_nX$. All the energy is kinetic as the mass passes through equilibrium and all of it is potential at the extremes, so $\tfrac12m(\omega_nX)^2 = \tfrac12kX^2$, which again gives $\omega_n^2 = k/m$. This method extends to complicated systems where forces are awkward to find.

Rotation follows the same pattern. A disc of moment of inertia $I$ on a shaft of torsional stiffness $k_t$ obeys $I\ddot\theta + k_t\theta = 0$ and has $\omega_n = \sqrt{k_t/I}$. A simple pendulum of length $L$ swinging through small angles obeys $\ddot\theta + (g/L)\theta = 0$ and has $\omega_n = \sqrt{g/L}$.

### Worked example: a compressor on spring mounts

A 120 kg air compressor stands on four identical spring mounts, each of stiffness 25 kN/m. Find its natural frequency of vertical vibration and its static deflection.

**Stiffness.** The four mounts act in parallel: $k = 4 \times 25 = 100\ \text{kN/m}$.

**Natural frequency.**

$$\omega_n = \sqrt{\frac{100\,000}{120}} = 28.9\ \text{rad/s} \qquad f_n = \frac{28.9}{2\pi} = 4.59\ \text{Hz}$$

**Static deflection.** $\delta_{st} = mg/k = 120 \times 9.81/100\,000 = 0.01177\ \text{m} = 11.8\ \text{mm}$.

**Check with the shortcut.** $\sqrt{g/\delta_{st}} = \sqrt{9.81/0.01177} = 28.9\ \text{rad/s}$, as before.

4.59 Hz corresponds to 276 cycles per minute. A machine on these mounts that ran anywhere near 276 rev/min would be in trouble, as we shall see.

### Worked example: a flexible arm with a tip mass

A sensor of mass 0.50 kg is carried on the end of a steel strip 300 mm long, 25 mm wide and 3.0 mm thick, clamped at its other end and bending the easy way. Take $E = 200\ \text{GPa}$ and ignore the mass of the strip. Find the natural frequency.

**Second moment of area.** $I = bh^3/12 = 25 \times 3.0^3/12 = 56.25\ \text{mm}^4 = 5.625\times10^{-11}\ \text{m}^4$.

**Stiffness of the cantilever at its tip.**

$$k = \frac{3EI}{L^3} = \frac{3 \times 200\times10^{9} \times 5.625\times10^{-11}}{0.300^3} = 1250\ \text{N/m}$$

**Natural frequency.**

$$f_n = \frac{1}{2\pi}\sqrt{\frac{1250}{0.50}} = \frac{50}{2\pi} = 7.96\ \text{Hz}$$

Because $k$ goes as $h^3/L^3$, the frequency is very sensitive to geometry. Doubling the thickness multiplies the stiffness by 8 and the frequency by 2.8. Halving the length does the same. This is the first thing to try when a drone arm, a printer gantry or a robot link vibrates at an inconvenient frequency: make it shorter or deeper. Adding mass at the tip, on the other hand, lowers the frequency. A 2.0 kg payload on this strip would bring it down to 3.98 Hz.

> [!real] The tuning fork inside a quartz watch
> A quartz watch keeps time with a tiny tuning fork cut from quartz crystal, a few millimetres long. Its stiffness and mass are chosen so that it vibrates at exactly 32 768 Hz. That number is $2^{15}$, so a chain of fifteen divide-by-two circuits turns it into one pulse per second. Quartz is used because its elastic properties barely change with temperature and its internal damping is extremely low, so the natural frequency is sharply defined and stable. Every mechanical or electronic clock is built round an oscillator whose natural frequency is fixed by a stiffness and an inertia.

## Free vibration with damping

Put the damper back. With no applied force,

$$m\ddot{x} + c\dot{x} + kx = 0$$

Divide by $m$ and define the **damping ratio**

$$\zeta = \frac{c}{2\sqrt{km}} = \frac{c}{c_c}$$

where $c_c = 2\sqrt{km} = 2m\omega_n$ is the **critical damping coefficient**. The equation becomes

$$\ddot{x} + 2\zeta\omega_n\dot{x} + \omega_n^2x = 0$$

Two numbers, $\omega_n$ and $\zeta$, now describe the system completely. Try a solution $x = e^{st}$. Substituting gives $s^2 + 2\zeta\omega_ns + \omega_n^2 = 0$, with roots

$$s = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$$

The character of the motion depends on the sign of $\zeta^2 - 1$.

- **Overdamped** ($\zeta > 1$): two real negative roots. The mass creeps back to equilibrium without oscillating.
- **Critically damped** ($\zeta = 1$): the boundary case. The mass returns to equilibrium in the shortest time possible without overshooting. Door closers and the pointers of measuring instruments aim for this.
- **Underdamped** ($\zeta < 1$): the roots are complex, $s = -\zeta\omega_n \pm i\omega_d$, and the motion is an oscillation inside a decaying exponential envelope:

$$x(t) = Xe^{-\zeta\omega_nt}\cos(\omega_dt - \phi) \qquad \omega_d = \omega_n\sqrt{1 - \zeta^2}$$

The **damped natural frequency** $\omega_d$ is slightly lower than $\omega_n$. For the light damping of most structures, where $\zeta$ is a few percent, the difference is negligible. $X$ and $\phi$ come from the initial conditions.

```figure
caption: Free vibration with a damping ratio of 0.1. The oscillation stays inside an exponential envelope, and each peak is 0.53 times the one before.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="190" x2="672" y2="190" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="340" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Time, in undamped periods</text>
  <text x="38" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 38 190)">Displacement</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">x₀</text>
  <text x="78" y="195" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="185" y="340" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="280" y="340" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="375" y="340" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <text x="470" y="340" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="565" y="340" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="660" y="340" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <path d="M90 60 L118.5 82.3 L147 100.8 L175.5 116.1 L204 128.8 L232.5 139.3 L261 148 L289.5 155.3 L318 161.2 L346.5 166.2 L375 170.3 L403.5 173.7 L432 176.5 L460.5 178.8 L489 180.7 L517.5 182.3 L546 183.6 L574.5 184.7 L603 185.6 L631.5 186.4 L660 187" fill="none" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M90 320 L118.5 297.7 L147 279.2 L175.5 263.9 L204 251.2 L232.5 240.7 L261 232 L289.5 224.7 L318 218.8 L346.5 213.8 L375 209.7 L403.5 206.3 L432 203.5 L460.5 201.2 L489 199.3 L517.5 197.7 L546 196.4 L574.5 195.3 L603 194.4 L631.5 193.6 L660 193" fill="none" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M90 60 L93.2 62.8 L96.3 70.9 L99.5 83.8 L102.7 100.7 L105.8 120.8 L109 142.9 L112.2 166.2 L115.3 189.6 L118.5 212 L121.7 232.5 L124.8 250.4 L128 265 L131.2 275.7 L134.3 282.4 L137.5 284.8 L140.7 283.1 L143.8 277.4 L147 268.2 L150.2 256.1 L153.3 241.7 L156.5 225.6 L159.7 208.6 L162.8 191.6 L166 175.2 L169.2 160.1 L172.3 146.9 L175.5 136 L178.7 128 L181.8 122.9 L185 120.9 L188.2 121.9 L191.3 125.9 L194.5 132.4 L197.7 141.1 L200.8 151.5 L204 163.1 L207.2 175.5 L210.3 187.9 L213.5 199.9 L216.7 211 L219.8 220.8 L223 228.8 L226.2 234.9 L229.3 238.7 L232.5 240.4 L235.7 239.8 L238.8 237.1 L242 232.5 L245.2 226.2 L248.3 218.7 L251.5 210.2 L254.7 201.3 L257.8 192.2 L261 183.4 L264.2 175.2 L267.3 168 L270.5 162.1 L273.7 157.6 L276.8 154.6 L280 153.3 L283.2 153.6 L286.3 155.5 L289.5 158.7 L292.7 163.2 L295.8 168.6 L299 174.8 L302.2 181.3 L305.3 187.9 L308.5 194.3 L311.7 200.3 L314.8 205.6 L318 210.1 L321.2 213.4 L324.3 215.7 L327.5 216.7 L330.7 216.6 L333.8 215.3 L337 213 L340.2 209.8 L343.3 205.9 L346.5 201.5 L349.7 196.7 L352.8 191.9 L356 187.2 L359.2 182.8 L362.3 178.9 L365.5 175.6 L368.7 173.1 L371.8 171.4 L375 170.5 L378.2 170.6 L381.3 171.4 L384.5 173.1 L387.7 175.4 L390.8 178.2 L394 181.4 L397.2 184.8 L400.3 188.4 L403.5 191.8 L406.7 195 L409.8 197.9 L413 200.3 L416.2 202.2 L419.3 203.5 L422.5 204.2 L425.7 204.2 L428.8 203.6 L432 202.5 L435.2 200.8 L438.3 198.8 L441.5 196.5 L444.7 194 L447.8 191.4 L451 188.9 L454.2 186.5 L457.3 184.4 L460.5 182.6 L463.7 181.2 L466.8 180.2 L470 179.7 L473.2 179.6 L476.3 180 L479.5 180.8 L482.7 182 L485.8 183.5 L489 185.1 L492.2 187 L495.3 188.8 L498.5 190.7 L501.7 192.4 L504.8 194 L508 195.3 L511.2 196.4 L514.3 197.1 L517.5 197.5 L520.7 197.6 L523.8 197.3 L527 196.7 L530.2 195.9 L533.3 194.8 L536.5 193.6 L539.7 192.3 L542.8 190.9 L546 189.6 L549.2 188.3 L552.3 187.2 L555.5 186.2 L558.7 185.4 L561.8 184.8 L565 184.5 L568.2 184.5 L571.3 184.7 L574.5 185.1 L577.7 185.6 L580.8 186.4 L584 187.3 L587.2 188.2 L590.3 189.2 L593.5 190.2 L596.7 191.2 L599.8 192 L603 192.7 L606.2 193.3 L609.3 193.7 L612.5 194 L615.7 194 L618.8 193.9 L622 193.6 L625.2 193.2 L628.3 192.7 L631.5 192 L634.7 191.3 L637.8 190.6 L641 189.9 L644.2 189.2 L647.3 188.6 L650.5 188 L653.7 187.6 L656.8 187.3 L660 187.1" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="185.5" cy="120.9" r="5" fill="#eef3e2"/>
  <circle cx="281" cy="153.2" r="5" fill="#eef3e2"/>
  <line x1="185.5" y1="96" x2="281" y2="96" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="185.5" y1="88" x2="185.5" y2="110" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="281" y1="88" x2="281" y2="142" stroke="#a9bfb2" stroke-width="2"/>
  <text x="233" y="82" fill="#eef3e2" font-size="14" text-anchor="middle">one damped period</text>
  <text x="400" y="140" fill="#f0a173" font-size="15" font-weight="600">envelope: exponential decay</text>
  <text x="400" y="270" fill="#eef3e2" font-size="14">ln(peak ÷ next peak) = δ = 0.63</text>
</svg>
```

### Measuring damping: the logarithmic decrement

Damping is hard to calculate and easy to measure. Pluck the structure, record the decay and compare successive peaks. Peaks are one damped period $T_d = 2\pi/\omega_d$ apart, and over that time the envelope shrinks by the factor $e^{-\zeta\omega_nT_d}$. The natural logarithm of the ratio of successive peaks is the **logarithmic decrement**:

$$\delta = \ln\frac{x_1}{x_2} = \zeta\omega_nT_d = \frac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$$

For light damping $\delta \approx 2\pi\zeta$. To improve accuracy, measure across $n$ cycles: $\delta = \dfrac{1}{n}\ln\dfrac{x_1}{x_{n+1}}$. Solving for the damping ratio gives $\zeta = \delta/\sqrt{4\pi^2 + \delta^2}$.

Typical damping ratios: welded steel structures 0.005 to 0.02, bolted structures and concrete 0.02 to 0.07, rubber mounts 0.05 to 0.15, car suspensions 0.2 to 0.4.

### Worked example: a car suspension, new and worn

One corner of a car is modelled as a mass of 300 kg on a spring of stiffness 20 kN/m with a damper of coefficient 1500 N s/m. (a) Find the natural frequency, damping ratio and the fraction of amplitude remaining after one cycle. (b) Repeat for a worn damper with $c = 400\ \text{N s/m}$, and find how many cycles it takes for a bounce to fall to 5 percent.

**(a)** $\omega_n = \sqrt{20\,000/300} = 8.16\ \text{rad/s}$, so $f_n = 1.30\ \text{Hz}$.

$$c_c = 2\sqrt{km} = 2\sqrt{20\,000 \times 300} = 4899\ \text{N s/m} \qquad \zeta = \frac{1500}{4899} = 0.306$$

The damped frequency is $\omega_d = 8.16\sqrt{1 - 0.306^2} = 7.77\ \text{rad/s}$, only 5 percent below $\omega_n$.

$$\delta = \frac{2\pi \times 0.306}{\sqrt{1 - 0.306^2}} = 2.02 \qquad \frac{x_2}{x_1} = e^{-2.02} = 0.133$$

After one cycle only 13 percent of the bounce is left. After hitting a bump the car settles almost at once.

**(b)** With $c = 400$: $\zeta = 400/4899 = 0.0816$, $\delta = 0.515$ and $x_2/x_1 = e^{-0.515} = 0.60$.

To fall to 5 percent needs $e^{-n\delta} = 0.05$, so $n = \ln 20/0.515 = 5.8$ cycles, about 4.5 seconds of bouncing. With the good damper it took $\ln 20/2.02 = 1.5$ cycles. This is the "bounce test": push down on a wing of the car, let go, and count. More than about one and a half oscillations means the dampers are worn.

### Worked example: damping of a drone arm from a tap test

A drone arm is flicked and its tip motion recorded. The first peak is 4.0 mm, and five complete cycles later the peak is 1.0 mm. Find the damping ratio.

**Logarithmic decrement** over five cycles:

$$\delta = \frac{1}{5}\ln\frac{4.0}{1.0} = 0.277$$

**Damping ratio.**

$$\zeta = \frac{0.277}{\sqrt{4\pi^2 + 0.277^2}} = 0.0441$$

The approximation $\zeta \approx \delta/2\pi$ gives the same value to three figures. A damping ratio of 4.4 percent is typical of a bolted carbon-fibre or aluminium frame. As the next section shows, it means that a force at the arm's natural frequency is magnified about eleven times.

## Forced vibration and resonance

Now apply a harmonic force $F(t) = F_0\cos\omega t$, as an unbalanced rotor or a reciprocating piston does. Here $\omega$ is the **forcing frequency**, which has nothing to do with the system's own $\omega_n$.

$$m\ddot{x} + c\dot{x} + kx = F_0\cos\omega t$$

The full solution has two parts. One is the free vibration found above, which dies away because of damping: the **transient**. The other persists for as long as the force acts: the **steady state**. In the steady state the mass moves at the forcing frequency, but with some amplitude $X$ and lagging the force by some phase angle $\phi$:

$$x(t) = X\cos(\omega t - \phi)$$

To find $X$ and $\phi$, substitute. The derivatives are $\dot{x} = -\omega X\sin(\omega t - \phi)$ and $\ddot{x} = -\omega^2X\cos(\omega t - \phi)$, so the left side is

$$(k - m\omega^2)X\cos(\omega t - \phi) - c\omega X\sin(\omega t - \phi)$$

Write the force in terms of the same angle, using $\omega t = (\omega t - \phi) + \phi$:

$$F_0\cos\omega t = F_0\cos\phi\cos(\omega t - \phi) - F_0\sin\phi\sin(\omega t - \phi)$$

The two sides must agree at every instant, so the coefficients of the cosine and of the sine must match:

$$(k - m\omega^2)X = F_0\cos\phi \qquad c\omega X = F_0\sin\phi$$

Square and add to eliminate $\phi$, or divide to eliminate $X$:

$$X = \frac{F_0}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}} \qquad \tan\phi = \frac{c\omega}{k - m\omega^2}$$

Now make it dimensionless. Divide top and bottom by $k$, and define the **frequency ratio** $r = \omega/\omega_n$. Then $m\omega^2/k = r^2$ and $c\omega/k = 2\zeta r$. The steady-state amplitude, compared with the deflection $F_0/k$ that the same force would cause if applied slowly, is the **magnification factor**:

$$M = \frac{X}{F_0/k} = \frac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}} \qquad \tan\phi = \frac{2\zeta r}{1 - r^2}$$

```figure
caption: Magnification factor against frequency ratio. Near r = 1 the response is limited only by damping, and the peak height is close to 1/(2ζ).
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="672" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Frequency ratio r = forcing frequency ÷ natural frequency</text>
  <text x="38" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 38 180)">Magnification factor</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="280" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="470" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="660" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <line x1="470" y1="320" x2="470" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="320" x2="660" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="280" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="78" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="78" y="190" fill="#a9bfb2" font-size="13" text-anchor="end">3</text>
  <text x="78" y="145" fill="#a9bfb2" font-size="13" text-anchor="end">4</text>
  <text x="78" y="100" fill="#a9bfb2" font-size="13" text-anchor="end">5</text>
  <line x1="84" y1="275" x2="90" y2="275" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="230" x2="90" y2="230" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="185" x2="90" y2="185" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="140" x2="90" y2="140" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="95" x2="90" y2="95" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="280" y1="320" x2="280" y2="56" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M90 275 L99.5 274.9 L109 274.8 L118.5 274.5 L128 274.1 L137.5 273.6 L147 273 L156.5 272.4 L166 271.6 L175.5 270.9 L185 270.1 L194.5 269.3 L204 268.7 L213.5 268.2 L223 268 L232.5 268.2 L242 268.7 L244.4 268.9 L246.8 269.1 L249.1 269.4 L251.5 269.7 L253.9 270 L256.3 270.3 L258.6 270.7 L261 271.1 L263.4 271.5 L265.8 271.9 L268.1 272.4 L270.5 272.9 L272.9 273.4 L275.3 273.9 L277.6 274.4 L280 275 L282.4 275.6 L284.8 276.2 L287.1 276.7 L289.5 277.3 L291.9 278 L294.3 278.6 L296.6 279.2 L299 279.8 L301.4 280.4 L303.8 281.1 L306.1 281.7 L308.5 282.3 L310.9 282.9 L313.3 283.6 L315.6 284.2 L318 284.8 L327.5 287.2 L337 289.4 L346.5 291.5 L356 293.5 L365.5 295.3 L375 297 L384.5 298.5 L394 299.9 L403.5 301.1 L413 302.3 L422.5 303.4 L432 304.3 L441.5 305.2 L451 306.1 L460.5 306.8 L470 307.5 L479.5 308.2 L489 308.8 L498.5 309.3 L508 309.8 L517.5 310.3 L527 310.8 L536.5 311.2 L546 311.6 L555.5 311.9 L565 312.3 L574.5 312.6 L584 312.9 L593.5 313.2 L603 313.4 L612.5 313.7 L622 313.9 L631.5 314.1 L641 314.3 L650.5 314.5 L660 314.7" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M90 275 L99.5 274.9 L109 274.6 L118.5 274.1 L128 273.3 L137.5 272.3 L147 271 L156.5 269.4 L166 267.4 L175.5 265 L185 262 L194.5 258.5 L204 254.2 L213.5 248.9 L223 242.7 L232.5 235.2 L242 226.6 L244.4 224.3 L246.8 222 L249.1 219.7 L251.5 217.5 L253.9 215.3 L256.3 213.2 L258.6 211.2 L261 209.5 L263.4 207.9 L265.8 206.7 L268.1 205.8 L270.5 205.3 L272.9 205.2 L275.3 205.5 L277.6 206.3 L280 207.5 L282.4 209.1 L284.8 211.1 L287.1 213.4 L289.5 215.9 L291.9 218.7 L294.3 221.6 L296.6 224.6 L299 227.7 L301.4 230.8 L303.8 233.9 L306.1 236.9 L308.5 239.9 L310.9 242.8 L313.3 245.6 L315.6 248.3 L318 250.9 L327.5 260.2 L337 267.9 L346.5 274.3 L356 279.5 L365.5 283.9 L375 287.5 L384.5 290.7 L394 293.3 L403.5 295.6 L413 297.6 L422.5 299.3 L432 300.9 L441.5 302.2 L451 303.4 L460.5 304.5 L470 305.5 L479.5 306.4 L489 307.2 L498.5 307.9 L508 308.6 L517.5 309.2 L527 309.7 L536.5 310.3 L546 310.7 L555.5 311.2 L565 311.6 L574.5 312 L584 312.3 L593.5 312.6 L603 312.9 L612.5 313.2 L622 313.5 L631.5 313.8 L641 314 L650.5 314.2 L660 314.4" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M90 275 L99.5 274.9 L109 274.6 L118.5 274 L128 273.2 L137.5 272.1 L147 270.7 L156.5 268.9 L166 266.7 L175.5 263.9 L185 260.5 L194.5 256.3 L204 250.9 L213.5 244 L223 234.9 L232.5 222.7 L242 205.8 L244.4 200.5 L246.8 194.8 L249.1 188.6 L251.5 181.7 L253.9 174.3 L256.3 166.2 L258.6 157.4 L261 148.1 L263.4 138.3 L265.8 128.2 L268.1 118.4 L270.5 109.3 L272.9 101.6 L275.3 96.3 L277.6 93.9 L280 95 L282.4 99.5 L284.8 106.9 L287.1 116.5 L289.5 127.4 L291.9 138.9 L294.3 150.5 L296.6 161.6 L299 172 L301.4 181.8 L303.8 190.7 L306.1 198.9 L308.5 206.4 L310.9 213.2 L313.3 219.4 L315.6 225.1 L318 230.2 L327.5 246.9 L337 259 L346.5 268 L356 275 L365.5 280.5 L375 285 L384.5 288.7 L394 291.7 L403.5 294.3 L413 296.6 L422.5 298.5 L432 300.2 L441.5 301.6 L451 302.9 L460.5 304.1 L470 305.1 L479.5 306.1 L489 306.9 L498.5 307.7 L508 308.4 L517.5 309 L527 309.6 L536.5 310.1 L546 310.6 L555.5 311 L565 311.5 L574.5 311.9 L584 312.2 L593.5 312.6 L603 312.9 L612.5 313.2 L622 313.4 L631.5 313.7 L641 313.9 L650.5 314.2 L660 314.4" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linejoin="round"/>
  <text x="280" y="46" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">resonance</text>
  <line x1="470" y1="80" x2="510" y2="80" stroke="#e4eeb2" stroke-width="4"/>
  <text x="522" y="85" fill="#e4eeb2" font-size="15" font-weight="600">ζ = 0.1</text>
  <line x1="470" y1="106" x2="510" y2="106" stroke="#eef3e2" stroke-width="3"/>
  <text x="522" y="111" fill="#eef3e2" font-size="15" font-weight="600">ζ = 0.2</text>
  <line x1="470" y1="132" x2="510" y2="132" stroke="#a9bfb2" stroke-width="3"/>
  <text x="522" y="137" fill="#a9bfb2" font-size="15" font-weight="600">ζ = 0.5</text>
  <text x="160" y="304" fill="#eef3e2" font-size="14" text-anchor="middle">stiffness controls</text>
  <text x="560" y="294" fill="#eef3e2" font-size="14" text-anchor="middle">mass controls</text>
</svg>
```

The curve has three regions, and each is controlled by a different element.

- **Well below the natural frequency** ($r \ll 1$): $M \approx 1$ and $\phi \approx 0$. The mass follows the force as if it were applied statically. Only the stiffness matters. To reduce the motion, stiffen the spring.
- **Well above it** ($r \gg 1$): $M \approx 1/r^2$, which is small, and $\phi \approx 180^\circ$. The mass cannot keep up and barely moves. $X \approx F_0/(m\omega^2)$: only the mass matters.
- **Near $r = 1$**: the stiffness and inertia terms cancel, and only damping limits the motion. This is **resonance**. At $r = 1$ exactly,

$$M = \frac{1}{2\zeta} \qquad \phi = 90^\circ$$

With $\zeta = 0.02$ the motion is 25 times the static deflection. The value $1/(2\zeta)$ is called the **quality factor** $Q$. The true peak occurs at $r = \sqrt{1 - 2\zeta^2}$, slightly below 1, and for light damping the difference is unimportant.

At resonance the force is in phase with the velocity, so it does positive work throughout every cycle. The amplitude grows until the energy the damper removes per cycle equals the energy the force supplies. With no damping at all, the amplitude would grow without limit.

> [!real] The Millennium Bridge and the walkers who fell into step
> When London's Millennium footbridge opened on 10 June 2000, it swayed sideways by several centimetres under the crowd and was closed two days later. Walking puts a small sideways force on the ground with each step, alternating left and right at about one cycle per second. The bridge had sideways natural frequencies in that range and very little damping. The forces from a random crowd would largely cancel, but once the deck began to move slightly, people widened their gait and timed their steps to keep their balance, which locked their sideways forces to the bridge's motion and fed it. The engineers did not stiffen the bridge. They added damping: viscous dampers and tuned mass dampers fitted beneath the deck, which raised the damping ratio many times over. The bridge reopened in 2002 and has not swayed since.

> [!watch] Not every dramatic failure is resonance
> The Tacoma Narrows bridge, which tore itself apart in a steady wind on 7 November 1940, is often given as an example of resonance. It was not forced at its natural frequency by a periodic gust. The motion of the deck changed the aerodynamic forces on it in a way that fed energy into the twisting motion: a self-excited instability called flutter, closer to negative damping than to resonance. The cure is different too: change the aerodynamic shape and the torsional stiffness.

### Worked example: a compressor running near resonance

The 120 kg compressor of the earlier example, on mounts with $k = 100\ \text{kN/m}$ and $\zeta = 0.05$, runs at 300 rev/min and produces a vertical harmonic force of amplitude 200 N at that frequency. Find the amplitude of its vibration, and compare it with the amplitude exactly at resonance.

**Frequency ratio.** $\omega = 300 \times 2\pi/60 = 31.4\ \text{rad/s}$ and $\omega_n = 28.9\ \text{rad/s}$, so $r = 1.088$ and $r^2 = 1.184$.

**Static deflection under the force.** $F_0/k = 200/100\,000 = 2.0\ \text{mm}$.

**Magnification.**

$$M = \frac{1}{\sqrt{(1 - 1.184)^2 + (2 \times 0.05 \times 1.088)^2}} = \frac{1}{\sqrt{0.0340 + 0.0118}} = 4.67$$

**Amplitude.** $X = 4.67 \times 2.0 = 9.3\ \text{mm}$. The phase lag is $\tan^{-1}[0.109/(-0.184)] = 149^\circ$: the machine is moving nearly opposite to the force.

**At resonance,** 276 rev/min, $M = 1/(2 \times 0.05) = 10$ and $X = 20\ \text{mm}$.

A 200 N force, which would move the machine 2 mm if applied slowly, shakes it through nearly 10 mm each way. The running speed is only 9 percent away from resonance. The remedies are to move the natural frequency well away from the running speed, add damping, reduce the force at source by balancing, or fit an absorber. The following sections take them in turn.

### Rotating unbalance

The commonest source of a harmonic force is a rotor whose centre of mass is not on its axis. An unbalanced mass $m_u$ at radius $e$ rotating at $\omega$ needs a centripetal force $m_ue\omega^2$, and the reaction on the machine has a component in any fixed direction that varies harmonically:

$$F_0 = m_ue\omega^2$$

The force grows with the square of the speed. Putting this into the amplitude formula for a machine of total mass $m$ gives

$$X = \frac{m_ue}{m}\cdot\frac{r^2}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

At low speed there is almost no force and no motion. At resonance $X = (m_ue/m)/(2\zeta)$. At high speed the factor tends to one, and the amplitude settles at $m_ue/m$ whatever the speed: the machine and the unbalance simply rotate about their common centre of mass.

## Vibration isolation

A machine that shakes itself is a nuisance. A machine that shakes the building is worse. The purpose of **isolation** is to stop the oscillating force reaching the foundation, by standing the machine on springs. It looks as though the springs must make things worse, since they introduce a resonance. Whether they help depends entirely on the frequency ratio.

The force reaching the foundation passes through the spring and the damper: $F_T = kx + c\dot{x}$. In the steady state these two parts are $90^\circ$ out of phase, with amplitudes $kX$ and $c\omega X$, so the amplitude of their sum is $X\sqrt{k^2 + (c\omega)^2}$. Dividing by $F_0$ and using the result for $X$ gives the **transmissibility**:

$$TR = \frac{F_T}{F_0} = \frac{\sqrt{1 + (2\zeta r)^2}}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

```figure
caption: Transmissibility against frequency ratio. Every curve passes through 1 at r = √2. Mounts only help to the right of that point, and there extra damping makes them worse.
<svg viewBox="0 0 720 380">
  <rect x="358.7" y="50" width="313.3" height="270" fill="#2f6b54" opacity="0.4"/>
  <line x1="90" y1="320" x2="672" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Frequency ratio r</text>
  <text x="38" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 38 180)">Transmissibility</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="280" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="359" y="342" fill="#f0a173" font-size="13" text-anchor="middle">√2</text>
  <text x="470" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="660" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <line x1="280" y1="320" x2="280" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="470" y1="320" x2="470" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="320" x2="660" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="280" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="78" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="78" y="190" fill="#a9bfb2" font-size="13" text-anchor="end">3</text>
  <text x="78" y="145" fill="#a9bfb2" font-size="13" text-anchor="end">4</text>
  <text x="78" y="100" fill="#a9bfb2" font-size="13" text-anchor="end">5</text>
  <line x1="84" y1="230" x2="90" y2="230" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="185" x2="90" y2="185" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="140" x2="90" y2="140" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="95" x2="90" y2="95" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="275" x2="672" y2="275" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M90 275 L99.5 274.9 L109 274.6 L118.5 274 L128 273.2 L137.5 272.2 L147 271 L156.5 269.5 L166 267.9 L175.5 266.1 L185 264.2 L194.5 262.2 L204 260.2 L213.5 258.3 L223 256.6 L232.5 255.2 L242 254.3 L244.4 254.2 L246.8 254.1 L249.1 254 L251.5 253.9 L253.9 254 L256.3 254 L258.6 254.1 L261 254.2 L263.4 254.3 L265.8 254.5 L268.1 254.7 L270.5 255 L272.9 255.3 L275.3 255.6 L277.6 256 L280 256.4 L282.4 256.8 L284.8 257.2 L287.1 257.7 L289.5 258.2 L291.9 258.7 L294.3 259.2 L296.6 259.7 L299 260.3 L301.4 260.8 L303.8 261.4 L306.1 262 L308.5 262.6 L310.9 263.2 L313.3 263.8 L315.6 264.4 L318 265 L327.5 267.4 L337 269.9 L346.5 272.2 L356 274.4 L365.5 276.5 L375 278.5 L384.5 280.3 L394 282 L403.5 283.6 L413 285.1 L422.5 286.5 L432 287.8 L441.5 289 L451 290.1 L460.5 291.1 L470 292.1 L479.5 293 L489 293.9 L498.5 294.7 L508 295.4 L517.5 296.1 L527 296.8 L536.5 297.5 L546 298.1 L555.5 298.6 L565 299.2 L574.5 299.7 L584 300.2 L593.5 300.6 L603 301.1 L612.5 301.5 L622 301.9 L631.5 302.3 L641 302.7 L650.5 303 L660 303.3" fill="none" stroke="#f0a173" stroke-width="3" stroke-linejoin="round"/>
  <path d="M90 275 L99.5 274.9 L109 274.5 L118.5 274 L128 273.1 L137.5 272 L147 270.6 L156.5 268.8 L166 266.5 L175.5 263.7 L185 260.2 L194.5 255.9 L204 250.4 L213.5 243.3 L223 234.1 L232.5 221.6 L242 204.3 L244.4 199 L246.8 193.1 L249.1 186.7 L251.5 179.7 L253.9 172.1 L256.3 163.8 L258.6 154.9 L261 145.3 L263.4 135.3 L265.8 125 L268.1 114.9 L270.5 105.5 L272.9 97.6 L275.3 92.1 L277.6 89.6 L280 90.5 L282.4 95 L284.8 102.5 L287.1 112.2 L289.5 123.2 L291.9 134.9 L294.3 146.6 L296.6 157.9 L299 168.5 L301.4 178.4 L303.8 187.5 L306.1 195.8 L308.5 203.4 L310.9 210.4 L313.3 216.7 L315.6 222.4 L318 227.7 L327.5 244.6 L337 256.9 L346.5 266.2 L356 273.3 L365.5 278.9 L375 283.5 L384.5 287.2 L394 290.3 L403.5 293 L413 295.2 L422.5 297.2 L432 298.9 L441.5 300.4 L451 301.7 L460.5 302.9 L470 304 L479.5 304.9 L489 305.8 L498.5 306.6 L508 307.3 L517.5 307.9 L527 308.5 L536.5 309.1 L546 309.6 L555.5 310 L565 310.5 L574.5 310.9 L584 311.2 L593.5 311.6 L603 311.9 L612.5 312.2 L622 312.5 L631.5 312.8 L641 313 L650.5 313.2 L660 313.5" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="358.7" cy="275" r="6" fill="#eef3e2"/>
  <text x="200" y="70" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">force is amplified</text>
  <text x="515" y="70" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">isolation: less than 1</text>
  <line x1="450" y1="120" x2="490" y2="120" stroke="#e4eeb2" stroke-width="4"/>
  <text x="502" y="125" fill="#e4eeb2" font-size="15" font-weight="600">ζ = 0.1</text>
  <line x1="450" y1="146" x2="490" y2="146" stroke="#f0a173" stroke-width="3"/>
  <text x="502" y="151" fill="#f0a173" font-size="15" font-weight="600">ζ = 0.5</text>
  <text x="515" y="240" fill="#eef3e2" font-size="14" text-anchor="middle">more damping, more force passed on</text>
</svg>
```

Setting $TR = 1$ and squaring gives $(1 - r^2)^2 = 1$, whose only non-zero solution is $r = \sqrt{2}$, whatever the damping. So:

- For $r < \sqrt{2}$ the mounts amplify the force. A machine on mounts that are too stiff is worse off than one bolted straight down.
- For $r > \sqrt{2}$ the transmitted force is less than the applied force, and falls as $r$ increases. Isolation needs a natural frequency well *below* the forcing frequency, which means **soft** mounts. A common target is $r$ between 3 and 5.
- In the isolation region, damping *increases* the transmitted force, because the damper is a second path into the foundation. But some damping is essential to limit the motion as the machine runs up through resonance on starting and stopping.

With negligible damping and $r > 1$ the formula reduces to

$$TR = \frac{1}{r^2 - 1}$$

The same expression governs the reverse problem. If the *foundation* moves with amplitude $Y$, as a road does under a car or a floor does under a microscope, the ratio of the mass's motion to the base's motion, $X/Y$, is given by the identical formula. Isolating a delicate instrument from a shaking floor and isolating a floor from a shaking machine are the same design.

### Worked example: choosing mounts for a machine

The 120 kg compressor is to be replaced by a model running at 1500 rev/min. Choose mounts so that only 10 percent of the unbalance force reaches the floor. Then check the effect of a mount damping ratio of 0.1.

**Required frequency ratio,** neglecting damping:

$$TR = \frac{1}{r^2 - 1} = 0.10 \quad\Rightarrow\quad r^2 = 11 \quad\Rightarrow\quad r = 3.32$$

**Required natural frequency.** $\omega = 1500 \times 2\pi/60 = 157.1\ \text{rad/s}$, so $\omega_n = 157.1/3.32 = 47.4\ \text{rad/s}$, which is 7.5 Hz.

**Mount stiffness.**

$$k = m\omega_n^2 = 120 \times 47.4^2 = 269\ \text{kN/m in total, or 67 kN/m for each of four mounts}$$

**Static deflection.** $\delta_{st} = g/\omega_n^2 = 9.81/47.4^2 = 4.4\ \text{mm}$. Mount catalogues are organised by static deflection, so this is the number to shop with.

**With damping** $\zeta = 0.1$:

$$TR = \frac{\sqrt{1 + (2 \times 0.1 \times 3.32)^2}}{\sqrt{(1 - 11)^2 + (2 \times 0.1 \times 3.32)^2}} = \frac{1.200}{10.02} = 0.120$$

Damping has raised the transmitted fraction from 10 to 12 percent. In return, as the machine passes through resonance during run-up, the transmissibility peaks at about $\sqrt{1 + 0.2^2}/0.2 = 5.1$ and not at infinity. That is the trade.

### Worked example: a washing machine at full spin

A washing machine's drum assembly has a total mass of 60 kg and hangs on springs and dampers that give it a natural frequency of 2.0 Hz and a damping ratio of 0.15. In the spin cycle the wet clothes act as an unbalanced mass of 0.50 kg at a radius of 0.20 m. Find the amplitude of the drum's motion at 1000 rev/min, the amplitude as it passes through resonance, and the force transmitted to the cabinet at full speed.

**Frequency ratio at full speed.** 1000 rev/min is 16.67 Hz, so $r = 16.67/2.0 = 8.33$ and $r^2 = 69.4$.

**Amplitude at full speed.** $m_ue/m = 0.50 \times 0.20/60 = 1.67\ \text{mm}$.

$$X = 1.67 \times \frac{69.4}{\sqrt{(1 - 69.4)^2 + (2 \times 0.15 \times 8.33)^2}} = 1.67 \times \frac{69.4}{68.5} = 1.69\ \text{mm}$$

**Amplitude at resonance,** as the drum passes through 120 rev/min: $X = 1.67/(2 \times 0.15) = 5.6\ \text{mm}$.

**Transmitted force.** The unbalance force at full speed is $m_ue\omega^2 = 0.10 \times 104.7^2 = 1097\ \text{N}$, more than the weight of the whole drum assembly.

$$TR = \frac{\sqrt{1 + 2.5^2}}{\sqrt{68.4^2 + 2.5^2}} = \frac{2.69}{68.5} = 0.039 \qquad F_T = 0.039 \times 1097 = 43\ \text{N}$$

The soft suspension passes on only 4 percent of an 1100 N rotating force. The drum moves 1.7 mm each way and the cabinet feels 43 N. The price is the brief large motion at resonance on the way up, which is why the machine shudders for a moment as it starts to spin, and why its controller spreads the load before accelerating.

> [!try] Find the resonance of a ruler
> Clamp a 30 cm steel or plastic ruler to the edge of a desk with 20 cm overhanging and tape a coin to the free end. Flick it and count the oscillations in a few seconds to estimate the natural frequency. Now hold the clamped end in your hand and shake it gently from side to side, slowly at first, then faster. At one shaking rate the tip moves far more than your hand. Go faster still and the tip almost stands still while your hand moves: you are now in the isolation region, with the tip and your hand moving in opposite directions.

## Vibration absorbers

Sometimes a machine must run close to a resonance and the mounting cannot be changed. There is another remedy, which at first sight looks like a trick: attach a second, small mass on its own spring and let *it* vibrate instead.

Take a main system of mass $m_1$ and stiffness $k_1$, driven by $F_0\cos\omega t$, and attach to it an **absorber** of mass $m_2$ on a spring $k_2$. Ignore damping. Let $x_1$ and $x_2$ be the displacements of the two masses. The absorber spring is stretched by $x_2 - x_1$, so Newton's law for each mass gives

$$m_1\ddot{x}_1 + k_1x_1 - k_2(x_2 - x_1) = F_0\cos\omega t$$

$$m_2\ddot{x}_2 + k_2(x_2 - x_1) = 0$$

In the steady state both masses move at the forcing frequency: $x_1 = X_1\cos\omega t$ and $x_2 = X_2\cos\omega t$. Substituting and cancelling $\cos\omega t$:

$$(k_1 + k_2 - m_1\omega^2)X_1 - k_2X_2 = F_0$$

$$-k_2X_1 + (k_2 - m_2\omega^2)X_2 = 0$$

Solve the pair of linear equations:

$$X_1 = \frac{(k_2 - m_2\omega^2)F_0}{\Delta} \qquad X_2 = \frac{k_2F_0}{\Delta} \qquad \Delta = (k_1 + k_2 - m_1\omega^2)(k_2 - m_2\omega^2) - k_2^2$$

Look at the numerator of $X_1$. It is zero when

$$\omega = \sqrt{\frac{k_2}{m_2}}$$

If the absorber's own natural frequency is tuned to equal the forcing frequency, the main mass does not move at all. At that frequency $\Delta = -k_2^2$, so

$$X_2 = -\frac{F_0}{k_2}$$

The absorber vibrates with just the amplitude needed for its spring to push on the main mass with a force $k_2X_2 = -F_0$, equal and opposite to the applied force at every instant. The main mass feels no net force. This is a **tuned vibration absorber**.

It comes with two warnings. First, it works at one frequency only. Second, the combined system has two degrees of freedom and therefore *two* natural frequencies, the roots of $\Delta = 0$, one below and one above the tuned frequency. The single resonance has been replaced by a pair with a quiet notch between them. If the forcing frequency drifts, the machine can meet one of the new resonances. The absorber suits machines that run at a constant speed.

Adding damping to the absorber gives a **tuned mass damper**. It no longer brings the main mass completely to rest, but it lowers the response over a broad band of frequencies and tames the two new peaks. That is the right choice when the excitation is not at one steady frequency: wind on a tower, footsteps on a bridge.

### Worked example: an absorber for the compressor

The compressor of the earlier examples (120 kg on 100 kN/m) must keep running at 300 rev/min, where its 200 N harmonic force produces 9.3 mm of vibration. Design an undamped absorber whose own amplitude does not exceed 10 mm, and find the new natural frequencies.

**Absorber stiffness.** The absorber amplitude is $F_0/k_2$, so

$$k_2 = \frac{F_0}{X_2} = \frac{200}{0.010} = 20\,000\ \text{N/m}$$

**Absorber mass.** Tune it to the forcing frequency, $\omega = 31.4\ \text{rad/s}$:

$$m_2 = \frac{k_2}{\omega^2} = \frac{20\,000}{31.4^2} = 20.3\ \text{kg}$$

That is 17 percent of the machine's mass.

**New natural frequencies.** Set $\Delta = 0$ with $s = \omega^2$:

$$(120\,000 - 120s)(20\,000 - 20.3s) - (20\,000)^2 = 0$$

Expanding gives $2432s^2 - 4.832\times10^{6}s + 2.0\times10^{9} = 0$, with roots $s = 587.8$ and $s = 1399$. So

$$\omega = 24.2\ \text{rad/s (232 rev/min)} \qquad\text{and}\qquad \omega = 37.4\ \text{rad/s (357 rev/min)}$$

**Result.** At 300 rev/min the compressor is now ideally at rest and the 20 kg absorber oscillates through 10 mm each way. But resonances now sit at 232 and 357 rev/min. The compressor has to pass through 232 rev/min every time it starts and stops, and must hold its speed well inside the gap. A smaller absorber would narrow the gap and need a larger stroke. Absorber design is a bargain between mass, stroke and bandwidth.

> [!real] A 660-tonne pendulum and a dumb-bell on a wire
> Near the top of the Taipei 101 tower in Taiwan, a steel sphere weighing 660 tonnes hangs on cables between the 87th and 92nd floors. It is a pendulum whose period is tuned to the sway period of the building, with large hydraulic dampers connecting it to the structure. When typhoon winds push the tower, the ball swings out of phase with the building and the dampers turn the motion into heat, cutting the sway that occupants feel. At the other end of the size scale, the small dumb-bell shapes clamped to overhead power lines near each pylon are Stockbridge dampers, invented in the 1920s. Steady wind sheds vortices from the cable and makes it hum at tens of hertz, which would eventually crack the strands by fatigue at the clamps. The two weights on their short flexible cable form a tuned absorber with internal friction, and they take the vibration instead.

## Going deeper

### Natural frequencies and modes of a two-mass system

The absorber is the simplest example of a system with more than one degree of freedom. Such a system does not have "a" natural frequency. It has as many as it has degrees of freedom, and each one comes with a **mode shape**: a pattern in which every part moves in step at that frequency.

For the absorber system with no force, the two equations found above become

$$(k_1 + k_2 - m_1\omega^2)X_1 - k_2X_2 = 0 \qquad -k_2X_1 + (k_2 - m_2\omega^2)X_2 = 0$$

These have a solution other than $X_1 = X_2 = 0$ only if the determinant $\Delta$ is zero. That condition is a quadratic in $\omega^2$, the **characteristic equation**, and its two roots are the squares of the natural frequencies. Take the special case in which the absorber is tuned to the main system's own natural frequency, $k_2/m_2 = k_1/m_1 = \omega_n^2$, and let $\mu = m_2/m_1$ be the **mass ratio**. Dividing $\Delta = 0$ through by $k_1k_2$ and writing $r = \omega/\omega_n$:

$$(1 + \mu - r^2)(1 - r^2) - \mu = 0 \quad\Rightarrow\quad r^4 - (2 + \mu)r^2 + 1 = 0$$

$$r^2 = 1 + \frac{\mu}{2} \pm \sqrt{\mu + \frac{\mu^2}{4}}$$

For $\mu = 0.05$ the roots are $r = 0.894$ and $r = 1.118$. For $\mu = 0.2$ they are $r = 0.801$ and $r = 1.248$. The product of the two roots is always one, and their separation grows roughly as $\sqrt{\mu}$. A heavier absorber gives a wider safe band, which is the algebra behind the bargain noted in the worked example.

The mode shape for each root follows from the second equation: $X_2/X_1 = 1/(1 - r^2)$. In the lower mode, $r < 1$, the ratio is positive and the two masses move in the same direction. In the upper mode it is negative and they move in opposition. Any free motion of the system is a combination of these two modes.

Real structures are continuous and have infinitely many modes. A beam, a drone frame or a guitar string each has a lowest, or **fundamental**, mode and a ladder of higher ones. The single-degree-of-freedom model works because, near any one resonance, a structure behaves like a single mass-spring-damper with an effective mass and stiffness for that mode. Finite-element software finds the modes of complicated structures by solving the same determinant condition for thousands of degrees of freedom at once.

### Solving the forced equation with complex numbers

The trigonometry used to find the forced response becomes laborious for larger systems. A neater method uses the fact that $\cos\omega t$ is the real part of $e^{i\omega t}$. Replace the force by $F_0e^{i\omega t}$ and look for a solution $x = \tilde{X}e^{i\omega t}$, where $\tilde{X}$ is a complex number holding both amplitude and phase. Each time derivative simply multiplies by $i\omega$, so the differential equation turns into algebra:

$$(-m\omega^2 + ic\omega + k)\tilde{X} = F_0 \quad\Rightarrow\quad \tilde{X} = \frac{F_0}{(k - m\omega^2) + ic\omega}$$

The magnitude of $\tilde{X}$ is $F_0/\sqrt{(k - m\omega^2)^2 + (c\omega)^2}$ and its angle is $-\phi$ with $\tan\phi = c\omega/(k - m\omega^2)$: the same results as before, in two lines. The quantity $(k - m\omega^2) + ic\omega$ is called the **dynamic stiffness**. This is exactly the phasor method used for alternating-current circuits in [[electrical/ac-circuits]], and the analogy is exact: mass corresponds to inductance, damping to resistance, and stiffness to the reciprocal of capacitance. A series circuit of inductor, resistor and capacitor resonates at $1/\sqrt{LC}$ for the same mathematical reason that a mass on a spring resonates at $\sqrt{k/m}$. The same second-order equation also describes the step response of control systems in [[robotics/modelling]], where $\zeta$ decides how much a servo overshoots.

### Limits of the linear model

Three assumptions were built in. The spring was linear: real mounts stiffen as they compress, and rubber is stiffer for fast motion than for slow. The damping was viscous: friction in joints is closer to a constant force, and the damping of materials depends on amplitude. And the force was a single sine wave: real forces contain several frequencies. For linear systems the last is no obstacle, because the responses to each frequency component simply add, and that principle of superposition is what makes frequency analysis so powerful. The first two mean that measured resonance curves are rarely as tidy as the formula, and that a vibration test of the real structure is always worth more than a calculation.

## Explore it

```lab
title: Shake a machine on its mounts
intro: A harmonic force of 200 N shakes a machine on spring mounts. Change the forcing frequency, the mass, the stiffness and the damping, and watch the motion and the force passed to the floor.
var f = 5 | 0.5..50 step 0.1 | Forcing frequency | Hz
var m = 120 | 10..500 step 5 | Mass of the machine | kg
var k = 100 | 10..1000 step 5 | Total mount stiffness | kN/m
var zeta = 0.05 | 0.01..1 step 0.01 | Damping ratio ζ |
const F0 = 200
out fn = sqrt(k*1000/m)/(2*pi) | Natural frequency | Hz
out r = f/fn | Frequency ratio |
out M = 1/sqrt((1 - r^2)^2 + (2*zeta*r)^2) | Magnification factor |
out X = F0/k*M | Amplitude of the machine | mm
out TR = sqrt(1 + (2*zeta*r)^2)*M | Transmissibility |
out FT = F0*TR | Force passed to the floor | N
out dst = m*9.81/k | Static deflection of the mounts | mm
plot M, TR vs f | Magnification and transmissibility against forcing frequency
line one = 1 | No amplification
try: Find the forcing frequency that gives the largest amplitude and compare it with the natural frequency. Now set the forcing frequency to 25 Hz and note the force passed to the floor. Predict whether stiffer mounts will raise or lower it, then test it. Find the stiffest mounts that still keep the floor force below 20 N. Finally raise the damping ratio from 0.05 to 0.5 at 25 Hz: explain, using the transmissibility formula, why the floor force goes up while the resonance peak comes down.
```

## Formulas to know

- $m\ddot{x} + c\dot{x} + kx = F(t)$ :: equation of motion of the mass-spring-damper system
- $\omega_n = \sqrt{\dfrac{k}{m}} = \sqrt{\dfrac{g}{\delta_{st}}},\quad f_n = \dfrac{\omega_n}{2\pi}$ :: natural frequency, from stiffness and mass or from the static deflection
- $\zeta = \dfrac{c}{2\sqrt{km}},\quad \omega_d = \omega_n\sqrt{1 - \zeta^2}$ :: damping ratio and damped natural frequency
- $x(t) = Xe^{-\zeta\omega_nt}\cos(\omega_dt - \phi)$ :: free vibration of an underdamped system
- $\delta = \ln\dfrac{x_1}{x_2} = \dfrac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$ :: logarithmic decrement, linking measured decay to the damping ratio
- $M = \dfrac{X}{F_0/k} = \dfrac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$ :: magnification factor for a harmonic force, with $r = \omega/\omega_n$; equal to $1/(2\zeta)$ at resonance
- $X = \dfrac{m_ue}{m}\cdot\dfrac{r^2}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$ :: amplitude caused by a rotating unbalance $m_ue$
- $TR = \dfrac{\sqrt{1 + (2\zeta r)^2}}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$ :: transmissibility of force to the foundation, or of base motion to the mass; less than 1 only when $r > \sqrt{2}$
- $\omega = \sqrt{\dfrac{k_2}{m_2}},\quad X_2 = -\dfrac{F_0}{k_2}$ :: tuning condition and amplitude of an undamped vibration absorber
- $k_{eq} = k_1 + k_2 \ \text{(parallel)},\quad \dfrac{1}{k_{eq}} = \dfrac{1}{k_1} + \dfrac{1}{k_2} \ \text{(series)}$ :: combining springs

## Watch out

- Use rad/s in $\omega_n = \sqrt{k/m}$ and in every formula containing $\omega$. Convert to hertz by dividing by $2\pi$, and from rev/min by multiplying by $2\pi/60$.
- The natural frequency does not depend on gravity or on how hard the system is hit. Weight only shifts the equilibrium position.
- Stiffer is not always better. Stiffening raises the natural frequency, which helps if the forcing is below it and hurts if the forcing is above it.
- Isolation needs soft mounts, with the natural frequency well below the forcing frequency. Mounts with $r < \sqrt{2}$ make the transmitted force larger than having no mounts at all.
- Damping reduces the peak at resonance but increases the transmitted force in the isolation region. Do not add damping without knowing which side of $\sqrt{2}$ you are on.
- A tuned absorber removes vibration at one frequency and creates two new resonances either side of it. It is for constant-speed machines.
- The force from an unbalanced rotor grows with the square of the speed. Halving the unbalance is worth more than any mount.
- Springs in series are softer than either spring alone. Adding a rubber pad under a steel spring lowers the stiffness, it does not add to it.

## Check yourself

1. [mcq] The mass on a spring is doubled. Its natural frequency
   - ( ) doubles
   - ( ) halves
   - (x) falls by a factor of $\sqrt{2}$
   - ( ) is unchanged
   > $\omega_n = \sqrt{k/m}$, so doubling $m$ divides the frequency by $\sqrt{2}$.
2. [mcq] Two identical springs of stiffness $k$ are joined end to end and a mass is hung from the pair. The combined stiffness is
   - ( ) $2k$
   - ( ) $k$
   - (x) $k/2$
   - ( ) $k/4$
   > In series the deflections add: $1/k_{eq} = 1/k + 1/k$, so $k_{eq} = k/2$.
3. [mcq] A system with a damping ratio of exactly 1, released from a displaced position,
   - ( ) oscillates for ever
   - ( ) oscillates with a slowly decaying amplitude
   - (x) returns to equilibrium as fast as possible without oscillating
   - ( ) never returns to equilibrium
   > $\zeta = 1$ is critical damping, the boundary between oscillatory and non-oscillatory return.
4. [mcq] A lightly damped system is forced exactly at its natural frequency. In the steady state its amplitude is limited by
   - ( ) the stiffness
   - ( ) the mass
   - (x) the damping
   - ( ) nothing: it grows without limit
   > At $r = 1$ the stiffness and inertia terms cancel, leaving $X = (F_0/k)/(2\zeta)$. Only with zero damping would it grow without limit.
5. [mcq] At resonance, the displacement of a damped system lags the applied force by
   - ( ) $0^\circ$
   - (x) $90^\circ$
   - ( ) $180^\circ$
   - ( ) $45^\circ$
   > $\tan\phi = 2\zeta r/(1 - r^2)$ becomes infinite at $r = 1$, so $\phi = 90^\circ$. The force is then in phase with the velocity and does the most work.
6. [mcq] A fan running at 20 Hz shakes the floor. It stands on mounts that give a natural frequency of 18 Hz. The best change is to
   - ( ) fit much stiffer mounts so the natural frequency is 25 Hz
   - (x) fit much softer mounts so the natural frequency is about 5 Hz
   - ( ) add a great deal of damping and keep the same mounts
   - ( ) remove some mass from the fan
   > Isolation requires $r > \sqrt{2}$, ideally 3 or more, so the natural frequency should be well below 20 Hz. At 25 Hz, $r = 0.8$ and the force is still amplified.
7. [mcq] A machine is mounted with $r = 4$. Increasing the damping in its mounts will
   - ( ) reduce the force transmitted at running speed
   - (x) increase the force transmitted at running speed, but reduce the motion during run-up
   - ( ) have no effect at any speed
   - ( ) change the natural frequency greatly
   > For $r > \sqrt{2}$ the term $(2\zeta r)^2$ in the numerator of $TR$ raises the transmitted force. Damping helps only near resonance.
8. [mcq] An undamped vibration absorber is tuned correctly to the forcing frequency. In the steady state
   - ( ) both masses are at rest
   - (x) the main mass is at rest and the absorber vibrates
   - ( ) the absorber is at rest and the main mass vibrates
   - ( ) both vibrate with equal amplitude
   > The absorber moves with amplitude $F_0/k_2$ so that its spring force exactly cancels the applied force on the main mass.
9. [num] A mass of 2.0 kg hangs on a spring of stiffness 800 N/m. Find its natural frequency in hertz.
   = 3.18 ± 0.03 Hz | calc: sqrt(800/2)/(2*pi)
   > $\omega_n = \sqrt{800/2.0} = 20\ \text{rad/s}$ and $f_n = 20/2\pi = 3.18\ \text{Hz}$.
10. [num] A machine compresses its mounts by 5.0 mm under its own weight. Find its natural frequency of vertical vibration in hertz.
   = 7.05 ± 0.07 Hz | calc: sqrt(9.81/0.005)/(2*pi)
   > $\omega_n = \sqrt{g/\delta_{st}} = \sqrt{9.81/0.005} = 44.3\ \text{rad/s}$, which is 7.05 Hz.
11. [num] Springs of stiffness 600 N/m and 300 N/m are connected in series. Find the equivalent stiffness in N/m.
   = 200 ± 2 N/m | calc: 1/(1/600 + 1/300)
   > $1/k_{eq} = 1/600 + 1/300 = 3/600$, so $k_{eq} = 200\ \text{N/m}$.
12. [num] A system has $m = 10\ \text{kg}$, $k = 4000\ \text{N/m}$ and $c = 60\ \text{N s/m}$. Find its damping ratio.
   = 0.15 ± 0.002 | calc: 60/(2*sqrt(4000*10))
   > $c_c = 2\sqrt{km} = 2\sqrt{40\,000} = 400\ \text{N s/m}$ and $\zeta = 60/400 = 0.15$.
13. [num] Find the critical damping coefficient, in N s/m, for a mass of 250 kg on a spring of stiffness 16 kN/m.
   = 4000 ± 40 N s/m | calc: 2*sqrt(16000*250)
   > $c_c = 2\sqrt{km} = 2\sqrt{4.0\times10^{6}} = 4000\ \text{N s/m}$.
14. [num] A system has an undamped natural frequency of 10 Hz and a damping ratio of 0.30. Find its damped natural frequency in hertz.
   = 9.54 ± 0.05 Hz | calc: 10*sqrt(1 - 0.3^2)
   > $f_d = f_n\sqrt{1 - \zeta^2} = 10\sqrt{0.91} = 9.54\ \text{Hz}$.
15. [num] In a free-vibration test, two successive peaks measure 8.0 mm and 6.0 mm. Find the damping ratio.
   = 0.0457 ± 0.0006 | calc: ln(8/6)/sqrt(4*pi^2 + ln(8/6)^2)
   > $\delta = \ln(8.0/6.0) = 0.288$ and $\zeta = \delta/\sqrt{4\pi^2 + \delta^2} = 0.0457$.
16. [num] A structure has a damping ratio of 0.04. Find its magnification factor when forced exactly at its natural frequency.
   = 12.5 ± 0.1 | calc: 1/(2*0.04)
   > At $r = 1$, $M = 1/(2\zeta) = 12.5$.
17. [num] A harmonic force of amplitude 50 N acts on a system with $k = 10\ \text{kN/m}$ and $\zeta = 0.10$ at half its natural frequency. Find the steady-state amplitude in millimetres.
   = 6.61 ± 0.07 mm | calc: 50/10000/sqrt((1 - 0.5^2)^2 + (2*0.1*0.5)^2)*1000
   > $F_0/k = 5.0\ \text{mm}$. $M = 1/\sqrt{0.75^2 + 0.1^2} = 1.322$. $X = 6.61\ \text{mm}$.
18. [num] A machine on undamped mounts runs at three times its natural frequency. Find the transmissibility.
   = 0.125 ± 0.002 | calc: 1/(3^2 - 1)
   > $TR = 1/(r^2 - 1) = 1/8 = 0.125$.
19. [num] A rotor has an unbalance of 20 g at a radius of 150 mm and spins at 3000 rev/min. Find the amplitude of the rotating force in newtons.
   = 296 ± 3 N | calc: 0.02*0.15*(3000*2*pi/60)^2
   > $F_0 = m_ue\omega^2 = 0.020 \times 0.150 \times 314.2^2 = 296\ \text{N}$, from an unbalance of 20 grams.
20. [num] A disc of moment of inertia 0.050 kg m² is fixed to the end of a shaft of torsional stiffness 2000 N m/rad. Find the natural frequency of torsional vibration in hertz.
   = 31.8 ± 0.3 Hz | calc: sqrt(2000/0.05)/(2*pi)
   > $\omega_n = \sqrt{k_t/I} = \sqrt{40\,000} = 200\ \text{rad/s}$, which is 31.8 Hz.
21. [num] A 0.30 kg camera is mounted at the tip of an aluminium cantilever arm 0.25 m long with $E = 70\ \text{GPa}$ and $I = 2.0\times10^{-9}\ \text{m}^4$. Ignoring the mass of the arm, find the natural frequency in hertz.
   = 47.6 ± 0.5 Hz | calc: sqrt(3*70e9*2e-9/0.25^3/0.3)/(2*pi)
   > $k = 3EI/L^3 = 3 \times 70\times10^{9} \times 2.0\times10^{-9}/0.25^3 = 26\,880\ \text{N/m}$. $f_n = \sqrt{26\,880/0.30}/2\pi = 47.6\ \text{Hz}$.
22. [num] An 80 kg machine runs at 1200 rev/min. Undamped mounts are to transmit only 5 percent of the unbalance force. Find the static deflection the mounts must have, in millimetres.
   = 13.0 ± 0.15 mm | calc: 9.81/((1200*2*pi/60)^2/21)*1000
   > $TR = 1/(r^2 - 1) = 0.05$ gives $r^2 = 21$. $\omega = 125.7\ \text{rad/s}$, so $\omega_n^2 = 125.7^2/21 = 751.9\ \text{s}^{-2}$. $\delta_{st} = g/\omega_n^2 = 9.81/751.9 = 13.0\ \text{mm}$. The total stiffness is $80 \times 751.9 = 60.2\ \text{kN/m}$.
23. [num] A machine suffers from a harmonic force of amplitude 150 N at 25 Hz. An undamped absorber is to be fitted whose amplitude must not exceed 3.0 mm. Find the absorber mass in kilograms.
   = 2.03 ± 0.02 kg | calc: 150/0.003/(2*pi*25)^2
   > $k_2 = F_0/X_2 = 150/0.003 = 50\,000\ \text{N/m}$. Tuning: $m_2 = k_2/\omega^2 = 50\,000/157.1^2 = 2.03\ \text{kg}$.
24. [num] A structure has a natural frequency of 4.0 Hz and a damping ratio of 0.020. After being struck, how long does its vibration take to decay to 10 percent of its initial amplitude? Answer in seconds.
   = 4.58 ± 0.05 s | calc: ln(10)/(0.02*2*pi*4)
   > The envelope is $e^{-\zeta\omega_nt}$. Setting it to 0.10: $t = \ln 10/(\zeta\omega_n) = 2.303/(0.020 \times 25.13) = 4.58\ \text{s}$, about 18 cycles.
25. [num] A washing machine drum assembly of total mass 70 kg has a natural frequency of 2.5 Hz and a damping ratio of 0.20. The load gives an unbalance of 0.40 kg at 0.22 m radius. Find the amplitude of the drum's vibration at 800 rev/min, in millimetres.
   = 1.30 ± 0.02 mm | calc: 0.4*0.22/70*(800/60/2.5)^2/sqrt((1 - (800/60/2.5)^2)^2 + (2*0.2*800/60/2.5)^2)*1000
   > $r = (800/60)/2.5 = 5.33$ and $r^2 = 28.44$. $m_ue/m = 0.088/70 = 1.257\ \text{mm}$. The factor is $28.44/\sqrt{27.44^2 + 2.133^2} = 1.033$. $X = 1.30\ \text{mm}$.
26. [num] A 200 kg machine stands on mounts of total stiffness 500 kN/m with a damping ratio of 0.10. It generates a harmonic force of amplitude 400 N at 30 Hz. Find the amplitude of the force transmitted to the floor in newtons.
   = 37.9 ± 0.5 N | calc: 400*sqrt(1 + (2*0.1*2*pi*30/50)^2)/sqrt((1 - (2*pi*30/50)^2)^2 + (2*0.1*2*pi*30/50)^2)
   > $\omega_n = \sqrt{500\,000/200} = 50\ \text{rad/s}$ and $\omega = 188.5\ \text{rad/s}$, so $r = 3.77$ and $r^2 = 14.21$. $2\zeta r = 0.754$. $TR = \sqrt{1 + 0.754^2}/\sqrt{13.21^2 + 0.754^2} = 1.252/13.23 = 0.0946$. $F_T = 37.9\ \text{N}$.
27. [open] Derive the natural frequency of a mass on a spring in two ways: from Newton's second law and from conservation of energy. Explain why gravity does not appear in the result for a mass hanging on a vertical spring.
   > Mark scheme: Newton: restoring force $-kx$ gives $m\ddot{x} + kx = 0$; trying $x = A\cos\omega t + B\sin\omega t$ shows it is a solution when $\omega^2 = k/m$. Energy: with amplitude $X$ the maximum potential energy is $\tfrac12kX^2$ and, for harmonic motion, the maximum kinetic energy is $\tfrac12m(\omega_nX)^2$; equating them gives the same $\omega_n$. Gravity: at equilibrium the spring is already stretched by $\delta_{st} = mg/k$; measuring $x$ from there, the spring force is $k(x + \delta_{st})$ and the constant part cancels the weight, leaving the same equation. Gravity sets the equilibrium position only. A full answer notes $\omega_n = \sqrt{g/\delta_{st}}$ as a consequence.
28. [open] A pump runs at 1450 rev/min on a concrete floor and the vibration disturbs a laboratory below. Explain how you would choose anti-vibration mounts, what happens if the mounts chosen are too stiff, what role damping plays, and one practical problem that very soft mounts cause.
   > Mark scheme: forcing frequency is 24.2 Hz. Choose the natural frequency so that $r$ is well above $\sqrt{2}$, typically 3 to 5, so $f_n$ of about 5 to 8 Hz, which corresponds to a static deflection of roughly 4 to 10 mm via $\omega_n = \sqrt{g/\delta_{st}}$; quote $TR \approx 1/(r^2 - 1)$. If $r < \sqrt{2}$ the mounts amplify the force, worst at $r = 1$. Damping raises the transmitted force at running speed but limits the motion while passing through resonance at start-up and shut-down, so a moderate value is used. Problems of soft mounts: large static deflection and rocking, large motion at start-up, strain on connected pipes and cables (needing flexible connectors), and reduced stability. A full answer may suggest an inertia base to add mass and reduce the motion.
29. [open] Explain how a tuned vibration absorber brings the main mass to rest, why it creates two new resonances, and why the damper in a skyscraper or on a footbridge is given heavy damping where a simple absorber has none.
   > Mark scheme: the absorber is a second mass-spring tuned so that $\sqrt{k_2/m_2}$ equals the forcing frequency. In the steady state it oscillates with amplitude $F_0/k_2$, in antiphase with the force, so its spring applies a force equal and opposite to the excitation and the main mass has no net force. The combined system has two degrees of freedom, hence two natural frequencies from $\Delta = 0$, lying either side of the tuned frequency and spreading apart as the mass ratio increases. An undamped absorber is useful only for a single steady frequency. Wind and footfall are broadband or variable, and a building's frequency is not known exactly, so damping is added: the main mass no longer stops completely, but the two peaks are flattened and the response is reduced over a band, with the damper dissipating the energy as heat.

## Key terms

- **Degree of freedom**: an independent coordinate needed to describe the position of a system.
- **Stiffness**: the force needed to produce unit deflection of a spring or elastic structure, in N/m.
- **Natural frequency**: the frequency at which a system vibrates freely after a disturbance, $\sqrt{k/m}$ in rad/s.
- **Static deflection**: the deflection of the spring under the weight of the mass, $mg/k$.
- **Damping ratio**: the damping coefficient divided by the critical damping coefficient, $\zeta = c/(2\sqrt{km})$.
- **Critical damping**: the least damping for which a displaced system returns to rest without oscillating.
- **Logarithmic decrement**: the natural logarithm of the ratio of successive peaks in a free decay.
- **Transient**: the part of a response that dies away with time; what remains is the steady state.
- **Frequency ratio**: the forcing frequency divided by the natural frequency, $r = \omega/\omega_n$.
- **Magnification factor**: the steady-state amplitude divided by the static deflection that the same force would cause.
- **Resonance**: the large response that occurs when the forcing frequency is close to a natural frequency.
- **Transmissibility**: the ratio of the force passed to the foundation to the force applied, or of the motion of the mass to the motion of its base.
- **Vibration absorber**: an auxiliary mass and spring tuned to the forcing frequency so that it vibrates in place of the main system.
- **Tuned mass damper**: a vibration absorber with added damping, effective over a band of frequencies.
- **Mode shape**: the pattern of relative motion of the parts of a system when it vibrates at one of its natural frequencies.
