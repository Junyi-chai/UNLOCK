---
id: ac-circuits
title: AC circuits: phasors, impedance, power factor, resonance and filters
stage: Circuit theory
minutes: 120
summary: Analyse circuits driven by sinusoidal sources using complex numbers, work out real and reactive power, tune a resonant circuit, and design and read the Bode plot of a simple filter.
real: Why power lines come in threes and factories are billed for current they do not use
keywords: ac, alternating current, sinusoid, sine wave, rms, peak voltage, frequency, phase angle, phasor, complex number, j operator, impedance, reactance, admittance, power factor, real power, reactive power, apparent power, var, power factor correction, resonance, resonant frequency, q factor, bandwidth, filter, low-pass, high-pass, band-pass, cutoff frequency, corner frequency, decibel, bode plot, transfer function, three-phase, mains, 50 hz, how do i filter noise, how do i smooth pwm, what capacitor for my crossover, why is my signal quieter at high frequency, mains hum, tuning a radio
builds: speaker amplifier, speaker crossover, radio receiver, phone charger, wireless charger, led lamp, weather station, robot, drone, e-bike, guitar pedal, synthesiser, metal detector, power supply, inverter, tesla coil, ecg monitor, arduino project
prereq: transients
---

## First look

Look up at a line of electricity pylons and count the wires. They come in threes, or in two sets of three. Look at a factory's electricity bill and you may find a charge for "reactive power", energy the factory never used. Tune an old radio and one station out of hundreds comes through while the rest are rejected, with nothing but a coil and a capacitor doing the choosing. All three are consequences of one fact: the world's electricity supply, and almost every signal in electronics, is sinusoidal.

In [[electrical/transients]] a circuit with capacitors and inductors needed a differential equation. For sinusoidal sources there is a far quicker way. A sinusoid can be represented by a single complex number, and then inductors and capacitors behave like resistors with complex values. All the methods of [[electrical/dc-analysis]] apply again. By the end of this lesson you will be able to find the current and power in any AC circuit, correct a poor power factor, design a resonant circuit, and design a filter and predict what it does at every frequency.

## Sinusoids and RMS values

A sinusoidal voltage is written

$$v(t) = V_p\cos(\omega t + \phi)$$

- $V_p$ is the **peak value** (amplitude).
- $\omega$ is the **angular frequency** in radians per second. The frequency in hertz is $f = \omega/2\pi$ and the period is $T = 1/f$.
- $\phi$ is the **phase angle**. It says where in its cycle the wave is at $t = 0$.

Two sinusoids of the same frequency can differ in phase. If the current reaches its peak later than the voltage, the current **lags** the voltage. If earlier, it **leads**. A phase difference of $90^\circ$ is a quarter of a cycle.

Mains voltage is said to be 230 V, yet it swings between $+325$ V and $-325$ V. The 230 V is the **root-mean-square (RMS)** value, defined as the steady voltage that would deliver the same average power to a resistor. The average power in a resistor $R$ over one period is

$$P = \frac{1}{T}\int_0^T \frac{v^2}{R}\,dt = \frac{V_{rms}^2}{R} \qquad\text{which defines}\qquad V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt}$$

For a sinusoid, use $\cos^2 x = \tfrac12(1 + \cos 2x)$. Over a whole period the $\cos 2x$ term averages to zero, so the mean of $v^2$ is $\tfrac12 V_p^2$ and

$$V_{rms} = \frac{V_p}{\sqrt{2}} \approx 0.707\,V_p$$

The factor $\sqrt2$ is correct only for sinusoids. A square wave of amplitude $V_p$ has an RMS value of $V_p$. Unless stated otherwise, every AC voltage and current quoted by engineers, and read by a multimeter, is an RMS value.

### Worked example: mains voltage and a kettle

A 3.0 kW kettle is plugged into the 230 V, 50 Hz UK mains. Find the peak voltage, the RMS and peak current, and the resistance of the element.

**Peak voltage.** $V_p = 230\sqrt2 = 325\ \text{V}$.

**Current.** A heating element is a resistor, so $P = V_{rms}I_{rms}$: $I_{rms} = 3000/230 = 13.0\ \text{A}$, which is exactly why UK plugs carry 13 A fuses. The peak current is $13.0\sqrt2 = 18.4\ \text{A}$.

**Resistance.** $R = V_{rms}^2/P = 230^2/3000 = 17.6\ \Omega$.

All the DC power formulas work for a resistor on AC, provided RMS values are used.

## Complex numbers: the tool you need

The equation $x^2 = -1$ has no real solution. Define a new number $j$ with $j^2 = -1$. (Mathematicians write $i$. Engineers write $j$ because $i$ is current.) A **complex number** is

$$z = a + jb$$

where $a$ is the **real part** and $b$ the **imaginary part**. Plot $a$ horizontally and $b$ vertically and every complex number is a point, or an arrow from the origin, in the **complex plane**. That arrow can equally be described by its length $r$ and its angle $\theta$ from the real axis:

$$r = \sqrt{a^2 + b^2} \qquad \theta = \arctan\frac{b}{a} \qquad a = r\cos\theta \qquad b = r\sin\theta$$

(Take care with the quadrant when $a$ is negative.) The first description is the **rectangular form**, the second the **polar form**, written $r\angle\theta$. The link between them is **Euler's formula**:

$$e^{j\theta} = \cos\theta + j\sin\theta \qquad\text{so}\qquad z = r\,e^{j\theta}$$

You can check Euler's formula with calculus. Differentiate the right-hand side with respect to $\theta$: you get $-\sin\theta + j\cos\theta = j(\cos\theta + j\sin\theta)$. So it is a function equal to 1 at $\theta = 0$ whose derivative is $j$ times itself, and that is exactly the defining property of $e^{j\theta}$.

The rules of arithmetic you need are few:

- **Add and subtract in rectangular form.** Real parts add, imaginary parts add.
- **Multiply and divide in polar form.** $r_1\angle\theta_1 \times r_2\angle\theta_2 = r_1 r_2\angle(\theta_1 + \theta_2)$ and $\dfrac{r_1\angle\theta_1}{r_2\angle\theta_2} = \dfrac{r_1}{r_2}\angle(\theta_1 - \theta_2)$. Magnitudes multiply, angles add. This follows from $e^{j\theta_1}e^{j\theta_2} = e^{j(\theta_1 + \theta_2)}$.
- **Multiplying by $j$ rotates by $+90^\circ$**, because $j = 1\angle 90^\circ$. Dividing by $j$ rotates by $-90^\circ$, and $1/j = -j$.
- **The conjugate** of $z = a + jb$ is $z^* = a - jb$: the same magnitude, the opposite angle. Note that $z z^* = a^2 + b^2 = r^2$.

```figure
caption: Left: a phasor is an arrow turning anticlockwise at angular frequency ω, and the sinusoid is its shadow on the real axis, drawn here running down the page in time. Right: one complex number in rectangular form (a, b) and polar form (r, θ).
<svg viewBox="0 0 720 390">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="55" y1="112" x2="255" y2="112" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="150" y1="204" x2="150" y2="14" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="262" y="117" fill="#a9bfb2" font-size="14">Re</text>
  <text x="158" y="20" fill="#a9bfb2" font-size="14">Im</text>
  <g transform="translate(150 112) scale(1 -1)"><g class="spin"><circle cx="0" cy="0" r="70" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/><line x1="0" y1="0" x2="46.1" y2="38.7" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/><path d="M53.6 45L37.9 41.9L47.8 30.1Z" fill="#e4eeb2"/></g></g>
  <path d="M176 112A26 26 0 0 0 169.9 95.3" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="184" y="103" fill="#eef3e2" font-size="15">φ</text>
  <path d="M102 30A95 95 0 0 0 68 64" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#al)"/>
  <text x="66" y="34" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">ω</text>
  <line x1="203.6" y1="67" x2="203.6" y2="222" stroke="#e4eeb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 6"/>
  <line x1="150" y1="222" x2="150" y2="368" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <path d="M203.6 222 L197.3 224 L190.2 226 L182.3 228 L173.9 230 L165.2 232 L156.1 234 L146.9 236 L137.8 238 L129 240 L120.4 242 L112.4 244 L105 246 L98.4 248 L92.7 250 L87.9 252 L84.2 254 L81.7 256 L80.3 258 L80.1 260 L81.1 262 L83.2 264 L86.6 266 L91 268 L96.4 270 L102.7 272 L109.8 274 L117.7 276 L126.1 278 L134.8 280 L143.9 282 L153.1 284 L162.2 286 L171 288 L179.6 290 L187.6 292 L195 294 L201.6 296 L207.3 298 L212.1 300 L215.8 302 L218.3 304 L219.7 306 L219.9 308 L218.9 310 L216.8 312 L213.4 314 L209 316 L203.6 318 L197.3 320 L190.2 322 L182.3 324 L173.9 326 L165.2 328 L156.1 330 L146.9 332 L137.8 334 L129 336 L120.4 338 L112.4 340 L105 342 L98.4 344 L92.7 346 L87.9 348 L84.2 350 L81.7 352 L80.3 354 L80.1 356 L81.1 358 L83.2 360 L86.6 362 L91 364 L96.4 366 L102.7 368" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="203.6" cy="222" r="5" fill="#e4eeb2"/>
  <line x1="36" y1="230" x2="36" y2="360" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <text x="22" y="295" fill="#a9bfb2" font-size="14" text-anchor="middle" transform="rotate(-90 22 295)">time</text>
  <text x="236" y="292" fill="#eef3e2" font-size="14">v(t) is the shadow</text>
  <text x="236" y="312" fill="#eef3e2" font-size="14">on the real axis</text>
  <line x1="420" y1="330" x2="690" y2="330" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line x1="440" y1="350" x2="440" y2="80" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <text x="686" y="354" fill="#a9bfb2" font-size="14" text-anchor="end">Re</text>
  <text x="428" y="92" fill="#a9bfb2" font-size="14" text-anchor="end">Im</text>
  <line x1="566" y1="330" x2="566" y2="162" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"/>
  <line x1="440" y1="162" x2="566" y2="162" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"/>
  <line x1="440" y1="330" x2="562" y2="167" stroke="#e4eeb2" stroke-width="4" marker-end="url(#al)"/>
  <circle cx="566" cy="162" r="6" fill="#e4eeb2"/>
  <path d="M480 330A40 40 0 0 0 464 298" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="490" y="308" fill="#f0a173" font-size="15">θ = 53.1°</text>
  <text x="503" y="354" fill="#eef3e2" font-size="15" text-anchor="middle">a = 3</text>
  <text x="578" y="251" fill="#eef3e2" font-size="15">b = 4</text>
  <text x="478" y="220" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">r = 5</text>
  <text x="576" y="148" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">z = 3 + j4 = 5∠53.1°</text>
</svg>
```

### Worked example: complex arithmetic

An impedance is $Z = 30 + j40\ \Omega$ and the voltage across it is $230\angle 0^\circ$ V. Find $V/Z$ in polar and rectangular form.

**Convert $Z$ to polar form.** $r = \sqrt{30^2 + 40^2} = 50$ and $\theta = \arctan(40/30) = 53.13^\circ$. So $Z = 50\angle 53.13^\circ\ \Omega$.

**Divide.** $\dfrac{230\angle 0^\circ}{50\angle 53.13^\circ} = 4.6\angle{-53.13^\circ}\ \text{A}$.

**Back to rectangular form.** $4.6\cos(-53.13^\circ) + j\,4.6\sin(-53.13^\circ) = 2.76 - j3.68\ \text{A}$.

The same answer comes from multiplying top and bottom by the conjugate: $\dfrac{230(30 - j40)}{30^2 + 40^2} = \dfrac{6900 - j9200}{2500} = 2.76 - j3.68$. Use whichever is quicker. Most scientific calculators convert between the two forms directly.

## Phasors: turning calculus into algebra

By Euler's formula, $\cos(\omega t + \phi)$ is the real part of $e^{j(\omega t + \phi)}$. So

$$v(t) = V_p\cos(\omega t + \phi) = \text{Re}\left\{V_p e^{j\phi}\,e^{j\omega t}\right\}$$

The factor $e^{j\omega t}$ is an arrow of length 1 spinning anticlockwise at $\omega$. It is the same for every voltage and current in a circuit driven at one frequency, so it carries no information. Everything that distinguishes one sinusoid from another is in the fixed complex number in front:

$$\mathbf{V} = V_p\,e^{j\phi} = V_p\angle\phi$$

This is the **phasor** of $v(t)$. It records the amplitude and the phase and takes the frequency as understood. In power work the magnitude of a phasor is taken as the RMS value rather than the peak. That scales every phasor by the same $1/\sqrt2$ and changes nothing else. From here on, phasor magnitudes are RMS.

Now the reason for all this. Differentiate the spinning exponential:

$$\frac{d}{dt}\left(\mathbf{V}e^{j\omega t}\right) = j\omega\,\mathbf{V}e^{j\omega t}$$

**Differentiating a sinusoid is the same as multiplying its phasor by $j\omega$.** Integrating divides by $j\omega$. The calculus in the capacitor and inductor laws becomes multiplication, and a differential equation becomes an algebraic one.

> [!key] When phasors are valid
> Phasor analysis gives the **sinusoidal steady state**: the response after the switch-on transient of [[electrical/transients]] has died away. It requires a linear circuit and sources at a single frequency. If there are sources at different frequencies, analyse each frequency separately and add the results in the time domain by superposition.

## Impedance

Apply the rule to each element, writing $\mathbf{V}$ and $\mathbf{I}$ for the phasors of its voltage and current.

- Resistor: $v = Ri$ gives $\mathbf{V} = R\,\mathbf{I}$.
- Inductor: $v = L\,\dfrac{di}{dt}$ gives $\mathbf{V} = j\omega L\,\mathbf{I}$.
- Capacitor: $i = C\,\dfrac{dv}{dt}$ gives $\mathbf{I} = j\omega C\,\mathbf{V}$, so $\mathbf{V} = \dfrac{1}{j\omega C}\,\mathbf{I}$.

In every case the voltage phasor is the current phasor multiplied by a complex constant. That constant is the **impedance** $Z$, measured in ohms:

$$\mathbf{V} = Z\,\mathbf{I}$$

| Element | Impedance $Z$ | Magnitude | Phase of voltage relative to current |
|---|---|---|---|
| Resistor | $R$ | $R$ | in phase |
| Inductor | $j\omega L$ | $\omega L$, rises with frequency | voltage leads by $90^\circ$ |
| Capacitor | $\dfrac{1}{j\omega C} = -\dfrac{j}{\omega C}$ | $\dfrac{1}{\omega C}$, falls with frequency | voltage lags by $90^\circ$ |

A general impedance is written $Z = R + jX$. The real part is resistance. The imaginary part $X$ is **reactance**: $X_L = \omega L$ for an inductor and $X_C = -1/(\omega C)$ for a capacitor. The reciprocal of impedance is **admittance**, $Y = 1/Z$, in siemens.

The limits agree with what you already know. As $\omega \to 0$ (DC), an inductor's impedance goes to zero (a wire) and a capacitor's goes to infinity (a gap). At very high frequency the roles reverse.

Because $\mathbf{V} = Z\mathbf{I}$ has the same form as Ohm's law, and Kirchhoff's laws hold for phasors, **every method from DC analysis carries over unchanged**: impedances in series add, impedances in parallel combine by reciprocals, and voltage dividers, nodal analysis, superposition and Thévenin's theorem all work, with complex arithmetic in place of real.

> [!real] Why aircraft use 400 Hz
> The impedance of an inductor is $\omega L$, so at a higher frequency a smaller inductance does the same job, and transformers and motors need less iron and copper. Large aircraft generate their AC at 400 Hz instead of the 50 or 60 Hz used on the ground, which makes their electrical machines several times lighter for the same power. The price is that cable reactance is also eight times higher, which does not matter over the length of an aircraft but would cripple a national grid.

### Worked example: a coil on the mains

A solenoid valve coil has resistance 20 Ω and inductance 50 mH. It is connected to 230 V, 50 Hz. Find the current, its phase, and the voltages across the resistive and inductive parts of the coil.

**Step 1: reactance.** $\omega = 2\pi \times 50 = 314.2\ \text{rad/s}$ and $X_L = \omega L = 314.2 \times 0.050 = 15.71\ \Omega$.

**Step 2: impedance.** $Z = 20 + j15.71\ \Omega$. Magnitude $\sqrt{20^2 + 15.71^2} = 25.43\ \Omega$, angle $\arctan(15.71/20) = 38.1^\circ$.

**Step 3: current.** Take the supply as the reference, $\mathbf{V} = 230\angle 0^\circ$:

$$\mathbf{I} = \frac{230\angle 0^\circ}{25.43\angle 38.1^\circ} = 9.04\angle{-38.1^\circ}\ \text{A}$$

The current is 9.04 A and lags the voltage by $38.1^\circ$. On DC the same coil would draw $230/20 = 11.5\ \text{A}$.

**Step 4: component voltages.** $V_R = 9.04 \times 20 = 181\ \text{V}$ and $V_L = 9.04 \times 15.71 = 142\ \text{V}$.

**Step 5: check.** $181 + 142 = 323\ \text{V}$, which is not 230 V. But these two voltages are $90^\circ$ apart, so they add as the sides of a right-angled triangle: $\sqrt{181^2 + 142^2} = 230\ \text{V}$. KVL holds for phasors, not for magnitudes.

```figure
caption: Left: the coil's voltage phasors form a right-angled triangle, with the current as reference. Right: the power triangle of the motor in the next worked example, where a capacitor cancels most of the reactive power and shortens the apparent power.
<svg viewBox="0 0 720 350">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="40" y1="250" x2="310" y2="250" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="50" y1="260" x2="50" y2="60" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="50" y1="250" x2="227.9" y2="250" stroke="#eef3e2" stroke-width="3.5" marker-end="url(#am)"/>
  <line x1="230.9" y1="250" x2="230.9" y2="111.9" stroke="#eef3e2" stroke-width="3.5" marker-end="url(#am)"/>
  <line x1="50" y1="250" x2="226.9" y2="110.9" stroke="#e4eeb2" stroke-width="4" marker-end="url(#al)"/>
  <line class="flow" x1="50" y1="298" x2="160" y2="298" stroke="#f0a173" stroke-width="3" marker-end="url(#aa)"/>
  <text x="170" y="303" fill="#f0a173" font-size="14">I = 9.04 A (reference)</text>
  <text x="140.4" y="272" fill="#eef3e2" font-size="14" text-anchor="middle">VR = 181 V</text>
  <text x="240.9" y="178.9" fill="#eef3e2" font-size="14">VL = 142 V</text>
  <text x="240.9" y="198.9" fill="#a9bfb2" font-size="13">leads I by 90°</text>
  <text x="102" y="152" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">V = 230 V</text>
  <path d="M94 250A44 44 0 0 0 84.6 222.9" fill="none" stroke="#e4eeb2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="104" y="240" fill="#e4eeb2" font-size="13">38.1°</text>
  <text x="180" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">Voltage phasors, series RL</text>
  <line x1="420" y1="250" x2="597" y2="250" stroke="#eef3e2" stroke-width="3.5" marker-end="url(#am)"/>
  <line x1="600" y1="250" x2="600" y2="66.4" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"/>
  <line x1="420" y1="250" x2="597" y2="70.4" stroke="#eef3e2" stroke-width="3" marker-end="url(#am)"/>
  <line x1="420" y1="250" x2="596" y2="192.9" stroke="#e4eeb2" stroke-width="4" marker-end="url(#al)"/>
  <line x1="614" y1="66.4" x2="614" y2="187.9" stroke="#f0a173" stroke-width="3" marker-end="url(#aa)"/>
  <text x="510" y="272" fill="#eef3e2" font-size="14" text-anchor="middle">P = 2000 W</text>
  <text x="470" y="146" fill="#eef3e2" font-size="14" text-anchor="middle">S = 2857 VA</text>
  <text x="470" y="164" fill="#a9bfb2" font-size="13" text-anchor="middle">before</text>
  <text x="624" y="78.4" fill="#eef3e2" font-size="14">Q = 2040 var</text>
  <text x="624" y="133.6" fill="#f0a173" font-size="13">capacitor</text>
  <text x="624" y="151.6" fill="#f0a173" font-size="14" font-weight="600">−1383 var</text>
  <text x="624" y="208.9" fill="#e4eeb2" font-size="14">657 var</text>
  <text x="510" y="294" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">S = 2105 VA after</text>
  <text x="530" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">Power triangle, before and after correction</text>
</svg>
```

## Power in AC circuits

Let the voltage across a load be $v = \sqrt2\,V\cos\omega t$ and the current be $i = \sqrt2\,I\cos(\omega t - \phi)$, where $V$ and $I$ are RMS values and $\phi$ is the angle by which the current lags. The instantaneous power is $p = vi$. Using $2\cos A\cos B = \cos(A - B) + \cos(A + B)$:

$$p(t) = VI\cos\phi + VI\cos(2\omega t - \phi)$$

The second term oscillates at twice the supply frequency and averages to zero. The first is constant. So the average power, called the **real power**, is

$$P = VI\cos\phi \qquad\text{in watts}$$

The factor $\cos\phi$ is the **power factor**. For a resistor $\phi = 0$ and $P = VI$. For a pure inductor or capacitor $\phi = \pm 90^\circ$ and $P = 0$: energy flows in for a quarter of a cycle and flows back out during the next, and none is consumed.

That to-and-fro flow is measured by the **reactive power** $Q = VI\sin\phi$, in volt-amperes reactive (var). The product of the RMS voltage and current with no angle is the **apparent power** $S = VI$, in volt-amperes (VA). The three form a right-angled triangle:

$$S^2 = P^2 + Q^2$$

All of this is packed into one complex number, the **complex power**:

$$\mathbf{S} = \mathbf{V}\,\mathbf{I}^* = P + jQ$$

The conjugate is needed so that the angle of $\mathbf{S}$ is the *difference* between the angles of voltage and current. An inductive load, where current lags, has positive $Q$ and is said to absorb reactive power. A capacitor has negative $Q$ and is said to supply it. A power factor is described as **lagging** (inductive) or **leading** (capacitive).

**Why power factor matters.** A load that needs real power $P$ at voltage $V$ draws a current

$$I = \frac{P}{V\cos\phi}$$

A low power factor means more current for the same useful power. The cables, transformers and generators must be sized for that current, and the loss in the supply cables, $I^2R$, rises as $1/\cos^2\phi$. The cure is **power factor correction**: connect a capacitor in parallel with the inductive load. The capacitor supplies reactive power $Q_C = V^2/X_C = \omega C V^2$ locally, so it no longer has to travel down the supply line.

> [!real] Paying for power you did not use
> Electric motors, which dominate industrial electricity use, are inductive and typically run at power factors of 0.7 to 0.9. Electricity suppliers bill large customers not only for energy but also for poor power factor, commonly applying a charge when it falls below about 0.9 or 0.95, because the extra current loads their network and wastes energy in it. Factories respond by fitting banks of capacitors that switch in and out automatically as motors start and stop. The payback time is often less than two years.

### Worked example: correcting a motor's power factor

A workshop motor draws 2.0 kW from the 230 V, 50 Hz supply at a power factor of 0.70 lagging. (a) Find the current and the reactive power. (b) Find the capacitance that corrects the power factor to 0.95 lagging. (c) Find the new current and the reduction in cable loss.

**(a)** $S = P/\cos\phi = 2000/0.70 = 2857\ \text{VA}$, so $I = 2857/230 = 12.4\ \text{A}$. The angle is $\phi = \arccos 0.70 = 45.6^\circ$ and $Q = P\tan\phi = 2000 \times 1.020 = 2040\ \text{var}$.

**(b)** The capacitor does not change $P$. At a power factor of 0.95 the angle is $\arccos 0.95 = 18.2^\circ$, and the reactive power drawn from the supply must be $Q' = 2000\tan 18.2^\circ = 657\ \text{var}$. The capacitor must supply the difference:

$$Q_C = 2040 - 657 = 1383\ \text{var} \qquad C = \frac{Q_C}{\omega V^2} = \frac{1383}{314.2 \times 230^2} = 83\ \mu\text{F}$$

**(c)** New current: $I' = \dfrac{P}{V\cos\phi'} = \dfrac{2000}{230 \times 0.95} = 9.15\ \text{A}$. The ratio of cable losses is $(9.15/12.4)^2 = 0.54$, a reduction of 46%, with the motor doing exactly the same work.

Correcting all the way to a power factor of 1 would need $2040\ \text{var}$ of capacitance, about 50% more, for a further fall in current of only 5%. That is why 0.95 is a common target.

## Resonance

Put $R$, $L$ and $C$ in series across an AC source of RMS voltage $V$. The impedance is

$$Z = R + j\left(\omega L - \frac{1}{\omega C}\right)$$

The inductive reactance rises with frequency and the capacitive reactance falls. At one frequency they are equal and cancel:

$$\omega_0 L = \frac{1}{\omega_0 C} \qquad\Rightarrow\qquad \omega_0 = \frac{1}{\sqrt{LC}} \qquad f_0 = \frac{1}{2\pi\sqrt{LC}}$$

This is the **resonant frequency**. It is the same $\omega_0$ as the natural frequency of the transient response, which is no coincidence: resonance is what happens when you drive a circuit at the frequency it likes to ring at. At resonance:

- the impedance is purely resistive and at its minimum, $Z = R$;
- the current is at its maximum, $I = V/R$, and in phase with the source;
- the voltages across $L$ and $C$ are equal and opposite, and each can be much larger than the source voltage.

The voltage across the inductor at resonance is $I\omega_0 L = V\,\dfrac{\omega_0 L}{R}$. The ratio is the **quality factor**:

$$Q = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 CR} = \frac{1}{R}\sqrt{\frac{L}{C}}$$

It is the same $Q$ that described ringing in [[electrical/transients]], where $Q = 1/(2\zeta)$.

**Bandwidth.** How selective is the circuit? The power in $R$ is $I^2R$, and it falls to half its peak when $I$ falls to $1/\sqrt2$ of its peak, that is when $|Z| = \sqrt2 R$, which requires the net reactance to equal $\pm R$:

$$\omega L - \frac{1}{\omega C} = \pm R \qquad\Rightarrow\qquad \omega^2 \mp \frac{R}{L}\omega - \omega_0^2 = 0$$

The positive roots of these two quadratics are $\omega_{1,2} = \mp\dfrac{R}{2L} + \sqrt{\left(\dfrac{R}{2L}\right)^2 + \omega_0^2}$. Their difference is the **bandwidth**:

$$\Delta\omega = \omega_2 - \omega_1 = \frac{R}{L} = \frac{\omega_0}{Q} \qquad\text{or}\qquad \Delta f = \frac{f_0}{Q}$$

A high-$Q$ circuit has a tall, narrow peak. This is how a resonant circuit selects one frequency and rejects its neighbours.

```figure
caption: Current in a series RLC circuit against frequency. Both curves peak at the resonant frequency, but the high-Q circuit responds only to a narrow band around it.
<svg viewBox="0 0 720 350">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="90" y1="290" x2="680" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="90" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <line x1="237.5" y1="290" x2="237.5" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="237.5" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">0.75</text>
  <line x1="385" y1="290" x2="385" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="385" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <line x1="532.5" y1="290" x2="532.5" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="532.5" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1.25</text>
  <line x1="680" y1="290" x2="680" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="680" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1.5</text>
  <line x1="84" y1="290" x2="90" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="295" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="84" y1="180.9" x2="90" y2="180.9" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="185.9" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <line x1="84" y1="71.8" x2="90" y2="71.8" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="76.8" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="385" y="338" fill="#a9bfb2" font-size="15" text-anchor="middle">Frequency as a multiple of f0</text>
  <text x="38" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 38 170)">Current ÷ maximum</text>
  <line x1="90" y1="135.7" x2="680" y2="135.7" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 6"/>
  <text x="680" y="127.7" fill="#a9bfb2" font-size="13" text-anchor="end">0.707 (half power)</text>
  <path d="M90 261.2 L93 260.7 L95.9 260.2 L98.9 259.7 L101.8 259.2 L104.8 258.7 L107.7 258.2 L110.7 257.7 L113.6 257.1 L116.6 256.6 L119.5 256 L122.5 255.4 L125.4 254.9 L128.3 254.3 L131.3 253.7 L134.2 253.1 L137.2 252.4 L140.1 251.8 L143.1 251.1 L146 250.5 L149 249.8 L151.9 249.1 L154.9 248.4 L157.8 247.7 L160.8 246.9 L163.8 246.2 L166.7 245.4 L169.7 244.6 L172.6 243.8 L175.6 242.9 L178.5 242.1 L181.5 241.2 L184.4 240.3 L187.4 239.4 L190.3 238.5 L193.3 237.5 L196.2 236.5 L199.2 235.5 L202.1 234.4 L205.1 233.3 L208 232.2 L210.9 231.1 L213.9 229.9 L216.8 228.7 L219.8 227.5 L222.8 226.2 L225.7 224.9 L228.7 223.6 L231.6 222.2 L234.6 220.7 L237.5 219.2 L240.4 217.7 L243.4 216.1 L246.3 214.5 L249.3 212.8 L252.3 211.1 L255.2 209.3 L258.1 207.4 L261.1 205.5 L264 203.5 L267 201.4 L269.9 199.2 L272.9 197 L275.8 194.7 L278.8 192.3 L281.8 189.9 L284.7 187.3 L287.6 184.6 L290.6 181.9 L293.5 179 L296.5 176 L299.4 172.9 L302.4 169.8 L305.4 166.4 L308.3 163 L311.3 159.5 L314.2 155.8 L317.1 152 L320.1 148.1 L323.1 144.1 L326 139.9 L329 135.7 L331.9 131.4 L334.9 127 L337.8 122.5 L340.8 118 L343.7 113.5 L346.7 109 L349.6 104.5 L352.6 100.1 L355.5 95.9 L358.5 91.8 L361.4 88 L364.4 84.5 L367.3 81.3 L370.3 78.5 L373.2 76.1 L376.1 74.3 L379.1 72.9 L382.1 72.1 L385 71.8 L387.9 72.1 L390.9 72.9 L393.9 74.2 L396.8 76 L399.7 78.2 L402.7 80.8 L405.7 83.7 L408.6 86.9 L411.5 90.3 L414.5 93.9 L417.5 97.7 L420.4 101.5 L423.3 105.4 L426.3 109.3 L429.3 113.3 L432.2 117.2 L435.1 121 L438.1 124.8 L441.1 128.5 L444 132.2 L446.9 135.7 L449.9 139.2 L452.9 142.6 L455.8 145.8 L458.8 149 L461.7 152 L464.6 155 L467.6 157.9 L470.6 160.6 L473.5 163.3 L476.4 165.9 L479.4 168.4 L482.4 170.8 L485.3 173.1 L488.3 175.4 L491.2 177.6 L494.2 179.6 L497.1 181.7 L500 183.6 L503 185.5 L506 187.4 L508.9 189.1 L511.8 190.8 L514.8 192.5 L517.8 194.1 L520.7 195.6 L523.6 197.1 L526.6 198.6 L529.6 200 L532.5 201.4 L535.4 202.7 L538.4 204 L541.4 205.3 L544.3 206.5 L547.3 207.6 L550.2 208.8 L553.2 209.9 L556.1 211 L559 212 L562 213.1 L565 214.1 L567.9 215 L570.8 216 L573.8 216.9 L576.8 217.8 L579.7 218.7 L582.6 219.5 L585.6 220.4 L588.5 221.2 L591.5 222 L594.5 222.7 L597.4 223.5 L600.4 224.2 L603.3 224.9 L606.3 225.6 L609.2 226.3 L612.1 227 L615.1 227.6 L618 228.3 L621 228.9 L624 229.5 L626.9 230.1 L629.9 230.7 L632.8 231.3 L635.8 231.8 L638.7 232.4 L641.6 232.9 L644.6 233.5 L647.5 234 L650.5 234.5 L653.5 235 L656.4 235.5 L659.3 236 L662.3 236.4 L665.3 236.9 L668.2 237.4 L671.1 237.8 L674.1 238.2 L677.1 238.7 L680 239.1" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 282.7 L92 282.7 L93.9 282.6 L95.9 282.5 L97.9 282.4 L99.8 282.3 L101.8 282.2 L103.8 282.1 L105.7 282.1 L107.7 282 L109.7 281.9 L111.6 281.8 L113.6 281.7 L115.6 281.6 L117.5 281.5 L119.5 281.4 L121.5 281.3 L123.4 281.2 L125.4 281.1 L127.4 281 L129.3 280.9 L131.3 280.8 L133.3 280.7 L135.2 280.6 L137.2 280.5 L139.2 280.4 L141.1 280.3 L143.1 280.1 L145.1 280 L147 279.9 L149 279.8 L151 279.7 L152.9 279.5 L154.9 279.4 L156.9 279.3 L158.8 279.2 L160.8 279 L162.8 278.9 L164.7 278.8 L166.7 278.6 L168.7 278.5 L170.6 278.3 L172.6 278.2 L174.6 278 L176.5 277.9 L178.5 277.7 L180.5 277.6 L182.4 277.4 L184.4 277.3 L186.4 277.1 L188.3 276.9 L190.3 276.8 L192.3 276.6 L194.2 276.4 L196.2 276.2 L198.2 276 L200.1 275.9 L202.1 275.7 L204.1 275.5 L206 275.3 L208 275.1 L210 274.9 L211.9 274.6 L213.9 274.4 L215.9 274.2 L217.8 274 L219.8 273.7 L221.8 273.5 L223.7 273.3 L225.7 273 L227.7 272.7 L229.6 272.5 L231.6 272.2 L233.6 271.9 L235.5 271.7 L237.5 271.4 L239.5 271.1 L241.4 270.8 L243.4 270.5 L245.4 270.1 L247.3 269.8 L249.3 269.5 L251.3 269.1 L253.2 268.7 L255.2 268.4 L257.2 268 L259.1 267.6 L261.1 267.2 L263.1 266.8 L265 266.4 L267 265.9 L269 265.4 L270.9 265 L272.9 264.5 L274.9 264 L276.8 263.4 L278.8 262.9 L280.8 262.3 L282.7 261.8 L284.7 261.2 L286.7 260.5 L288.6 259.9 L290.6 259.2 L292.6 258.5 L294.5 257.7 L296.5 257 L298.5 256.2 L300.4 255.3 L302.4 254.5 L304.4 253.5 L306.3 252.6 L308.3 251.6 L310.3 250.5 L312.2 249.4 L314.2 248.2 L316.2 247 L318.1 245.7 L320.1 244.3 L322.1 242.9 L324 241.3 L326 239.7 L328 238 L329.9 236.1 L331.9 234.2 L333.9 232.1 L335.8 229.8 L337.8 227.4 L339.8 224.8 L341.7 222 L343.7 219 L345.7 215.7 L347.6 212.2 L349.6 208.3 L351.6 204.1 L353.5 199.5 L355.5 194.4 L357.5 188.9 L359.4 182.8 L361.4 176.1 L363.4 168.7 L365.3 160.5 L367.3 151.6 L369.3 141.9 L371.2 131.4 L373.2 120.3 L375.2 108.9 L377.1 97.8 L379.1 87.6 L381.1 79.2 L383 73.7 L385 71.8 L387 73.7 L388.9 79.1 L390.9 87.3 L392.9 97.2 L394.8 108 L396.8 119 L398.8 129.6 L400.7 139.7 L402.7 149.1 L404.7 157.7 L406.6 165.6 L408.6 172.7 L410.6 179.2 L412.5 185.2 L414.5 190.5 L416.5 195.4 L418.4 199.9 L420.4 204 L422.4 207.8 L424.3 211.2 L426.3 214.4 L428.3 217.4 L430.2 220.1 L432.2 222.7 L434.2 225 L436.1 227.2 L438.1 229.3 L440.1 231.2 L442 233 L444 234.7 L446 236.3 L447.9 237.8 L449.9 239.3 L451.9 240.6 L453.8 241.9 L455.8 243.1 L457.8 244.2 L459.7 245.3 L461.7 246.4 L463.7 247.4 L465.6 248.3 L467.6 249.2 L469.6 250.1 L471.5 250.9 L473.5 251.7 L475.5 252.5 L477.4 253.2 L479.4 253.9 L481.4 254.6 L483.3 255.2 L485.3 255.8 L487.3 256.4 L489.2 257 L491.2 257.6 L493.2 258.1 L495.1 258.6 L497.1 259.1 L499.1 259.6 L501 260.1 L503 260.5 L505 261 L506.9 261.4 L508.9 261.8 L510.9 262.2 L512.8 262.6 L514.8 263 L516.8 263.3 L518.7 263.7 L520.7 264 L522.7 264.4 L524.6 264.7 L526.6 265 L528.6 265.3 L530.5 265.6 L532.5 265.9 L534.5 266.2 L536.4 266.5 L538.4 266.7 L540.4 267 L542.3 267.3 L544.3 267.5 L546.3 267.8 L548.2 268 L550.2 268.2 L552.2 268.5 L554.1 268.7 L556.1 268.9 L558.1 269.1 L560 269.3 L562 269.5 L564 269.7 L565.9 269.9 L567.9 270.1 L569.9 270.3 L571.8 270.5 L573.8 270.7 L575.8 270.9 L577.7 271 L579.7 271.2 L581.7 271.4 L583.6 271.5 L585.6 271.7 L587.6 271.8 L589.5 272 L591.5 272.2 L593.5 272.3 L595.4 272.4 L597.4 272.6 L599.4 272.7 L601.3 272.9 L603.3 273 L605.3 273.1 L607.2 273.3 L609.2 273.4 L611.2 273.5 L613.1 273.7 L615.1 273.8 L617.1 273.9 L619 274 L621 274.1 L623 274.2 L624.9 274.4 L626.9 274.5 L628.9 274.6 L630.8 274.7 L632.8 274.8 L634.8 274.9 L636.7 275 L638.7 275.1 L640.7 275.2 L642.6 275.3 L644.6 275.4 L646.6 275.5 L648.5 275.6 L650.5 275.7 L652.5 275.8 L654.4 275.9 L656.4 276 L658.4 276 L660.3 276.1 L662.3 276.2 L664.3 276.3 L666.2 276.4 L668.2 276.5 L670.2 276.5 L672.1 276.6 L674.1 276.7 L676.1 276.8 L678 276.9 L680 276.9" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="385" y1="224.5" x2="330.9" y2="224.5" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <line x1="385" y1="224.5" x2="444.9" y2="224.5" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <line x1="328.9" y1="135.7" x2="328.9" y2="237.6" stroke="#f0a173" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/>
  <line x1="446.9" y1="135.7" x2="446.9" y2="237.6" stroke="#f0a173" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/>
  <text x="272.9" y="154.7" fill="#f0a173" font-size="14" font-weight="600" text-anchor="end">bandwidth = f0 / Q</text>
  <text x="272.9" y="172.7" fill="#f0a173" font-size="13" text-anchor="end">(shown for Q = 5)</text>
  <text x="402.7" y="67.8" fill="#e4eeb2" font-size="15" font-weight="600">Q = 20</text>
  <text x="497.1" y="176.5" fill="#eef3e2" font-size="15" font-weight="600">Q = 5</text>
  <text x="107.7" y="87.1" fill="#a9bfb2" font-size="14">capacitive</text>
  <text x="107.7" y="105.1" fill="#a9bfb2" font-size="14">below f0</text>
  <text x="662.3" y="87.1" fill="#a9bfb2" font-size="14" text-anchor="end">inductive</text>
  <text x="662.3" y="105.1" fill="#a9bfb2" font-size="14" text-anchor="end">above f0</text>
</svg>
```

### Worked example: tuning a medium-wave radio

The tuned circuit of an AM receiver uses a 240 µH coil with a series resistance of 10 Ω. (a) What capacitance tunes it to a station on 1000 kHz? (b) Find $Q$ and the bandwidth. (c) The station induces 1.0 mV in the coil. What voltage appears across the capacitor?

**(a)** From $\omega_0^2 = 1/(LC)$:

$$C = \frac{1}{(2\pi f_0)^2 L} = \frac{1}{(2\pi \times 10^6)^2 \times 240 \times 10^{-6}} = 1.055 \times 10^{-10}\ \text{F} = 106\ \text{pF}$$

**(b)** $\omega_0 L = 2\pi \times 10^6 \times 240 \times 10^{-6} = 1508\ \Omega$, so $Q = 1508/10 = 151$ and $\Delta f = f_0/Q = 10^6/151 = 6.6\ \text{kHz}$.

**(c)** $V_C = QV = 151 \times 1.0\ \text{mV} = 151\ \text{mV}$. The resonant circuit has amplified the wanted signal 151 times without any transistor, and signals on other frequencies are not magnified.

Medium-wave stations in Europe are spaced 9 kHz apart, so a bandwidth of 6.6 kHz passes one station and largely rejects the next. Turning the tuning knob changes $C$ and slides the peak along the band.

> [!real] Wireless charging runs on resonance
> A wireless phone charger is a pair of coils, one in the pad and one in the phone, each tuned with a capacitor to resonate. The widely used Qi standard operates at roughly 100 to 200 kHz. Driving the coils near resonance cancels their large inductive reactance, so a useful current flows from a low-voltage supply, and adjusting the frequency slightly up or down the side of the resonance curve is one way the charger controls how much power it delivers.

## Filters and Bode plots

A **filter** is a circuit whose output depends on frequency. Its behaviour is described by its **transfer function**, the ratio of output phasor to input phasor:

$$H(j\omega) = \frac{\mathbf{V}_{out}}{\mathbf{V}_{in}}$$

The magnitude $|H|$ is the **gain** at that frequency and the angle of $H$ is the phase shift.

**The RC low-pass filter.** Take a resistor $R$ in series with a capacitor $C$, with the output across the capacitor. It is a voltage divider made of impedances:

$$H = \frac{1/(j\omega C)}{R + 1/(j\omega C)} = \frac{1}{1 + j\omega RC}$$

Define the **corner frequency** (or cutoff frequency) $\omega_c = 1/(RC)$, so $f_c = \dfrac{1}{2\pi RC}$. Then

$$|H| = \frac{1}{\sqrt{1 + (\omega/\omega_c)^2}} \qquad \angle H = -\arctan\frac{\omega}{\omega_c}$$

- Well below the corner, $|H| \approx 1$: low frequencies pass unchanged.
- At the corner, $|H| = 1/\sqrt2 = 0.707$ and the phase is $-45^\circ$. The output power is half the input power.
- Well above the corner, $|H| \approx \omega_c/\omega$: the gain is inversely proportional to frequency.

Notice that $\omega_c = 1/\tau$. The corner frequency of a filter and the time constant of its step response are the same fact seen in two ways. A circuit that is slow to respond in time is a circuit that cannot follow high frequencies.

Swap the two components and take the output across the resistor and you get the **high-pass filter**, $H = \dfrac{j\omega RC}{1 + j\omega RC}$, with the same corner frequency but passing frequencies above it. Take the output across the resistor of a series RLC circuit and you get a **band-pass filter**, $H = R/Z$, whose shape is the resonance curve above.

**Decibels.** Gains cover enormous ranges, so they are quoted on a logarithmic scale:

$$G_{dB} = 20\log_{10}|H|$$

| Gain | 100 | 10 | 2 | 1 | 0.707 | 0.5 | 0.1 | 0.01 |
|---|---|---|---|---|---|---|---|---|
| dB | $+40$ | $+20$ | $+6$ | 0 | $-3$ | $-6$ | $-20$ | $-40$ |

Multiplying gains becomes adding decibels, so the response of filters connected one after another (with buffering between them) is found by adding their curves.

**Bode plots.** A Bode plot shows gain in dB and phase in degrees against frequency on a logarithmic axis. Its great convenience is that the curves are nearly straight lines. For the low-pass filter, the gain is flat at 0 dB up to the corner and then falls at 20 dB for every tenfold increase in frequency (a **decade**), which is about 6 dB for every doubling (an **octave**). The true curve rounds the corner, passing 3 dB below it.

```figure
caption: Bode plot of a first-order RC low-pass filter. The dashed straight lines are the asymptotes that engineers sketch; the true curve passes 3 dB below their corner, where the phase is −45°.
<svg viewBox="0 0 720 450">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="90" y1="210" x2="680" y2="210" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="210" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="84" y1="57" x2="90" y2="57" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="62" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="84" y1="125" x2="90" y2="125" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="130" fill="#a9bfb2" font-size="13" text-anchor="end">-20</text>
  <line x1="84" y1="193" x2="90" y2="193" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="198" fill="#a9bfb2" font-size="13" text-anchor="end">-40</text>
  <text x="34" y="125" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 125)">Gain (dB)</text>
  <line x1="90" y1="210" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="237.5" y1="210" x2="237.5" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="385" y1="210" x2="385" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="532.5" y1="210" x2="532.5" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="680" y1="210" x2="680" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="90" y1="57" x2="385" y2="57" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
  <line x1="385" y1="57" x2="680" y2="193" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
  <path d="M90 57 L94.9 57 L99.8 57 L104.8 57 L109.7 57 L114.6 57 L119.5 57 L124.4 57 L129.3 57 L134.3 57 L139.2 57 L144.1 57 L149 57 L153.9 57 L158.8 57 L163.8 57 L168.7 57 L173.6 57 L178.5 57 L183.4 57 L188.3 57 L193.3 57 L198.2 57 L203.1 57.1 L208 57.1 L212.9 57.1 L217.8 57.1 L222.8 57.1 L227.7 57.1 L232.6 57.1 L237.5 57.1 L242.4 57.2 L247.3 57.2 L252.3 57.2 L257.2 57.3 L262.1 57.3 L267 57.4 L271.9 57.4 L276.8 57.5 L281.8 57.6 L286.7 57.7 L291.6 57.8 L296.5 57.9 L301.4 58 L306.3 58.2 L311.3 58.4 L316.2 58.6 L321.1 58.9 L326 59.2 L330.9 59.5 L335.8 59.9 L340.8 60.3 L345.7 60.8 L350.6 61.3 L355.5 61.9 L360.4 62.6 L365.3 63.4 L370.3 64.2 L375.2 65.1 L380.1 66.1 L385 67.2 L389.9 68.4 L394.8 69.7 L399.8 71 L404.7 72.5 L409.6 74 L414.5 75.5 L419.4 77.2 L424.3 78.9 L429.3 80.7 L434.2 82.5 L439.1 84.4 L444 86.4 L448.9 88.3 L453.8 90.4 L458.8 92.4 L463.7 94.5 L468.6 96.6 L473.5 98.7 L478.4 100.8 L483.3 103 L488.3 105.2 L493.2 107.4 L498.1 109.6 L503 111.8 L507.9 114 L512.8 116.2 L517.8 118.4 L522.7 120.7 L527.6 122.9 L532.5 125.1 L537.4 127.4 L542.3 129.6 L547.3 131.9 L552.2 134.1 L557.1 136.4 L562 138.7 L566.9 140.9 L571.8 143.2 L576.8 145.4 L581.7 147.7 L586.6 150 L591.5 152.2 L596.4 154.5 L601.3 156.8 L606.3 159 L611.2 161.3 L616.1 163.5 L621 165.8 L625.9 168.1 L630.8 170.3 L635.8 172.6 L640.7 174.9 L645.6 177.1 L650.5 179.4 L655.4 181.7 L660.3 183.9 L665.3 186.2 L670.2 188.5 L675.1 190.7 L680 193" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="385" cy="67.2" r="6" fill="#f0a173"/>
  <text x="371" y="93.2" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">−3 dB at fc</text>
  <text x="539.9" y="104.6" fill="#eef3e2" font-size="14">slope −20 dB per decade</text>
  <text x="104.8" y="45" fill="#eef3e2" font-size="14">passband: gain 1</text>
  <line x1="90" y1="390" x2="680" y2="390" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="390" x2="90" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="390" x2="90" y2="396" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="90" y="413" fill="#a9bfb2" font-size="13" text-anchor="middle">0.01</text>
  <line x1="237.5" y1="390" x2="237.5" y2="396" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="237.5" y="413" fill="#a9bfb2" font-size="13" text-anchor="middle">0.1</text>
  <line x1="385" y1="390" x2="385" y2="396" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="385" y="413" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <line x1="532.5" y1="390" x2="532.5" y2="396" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="532.5" y="413" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <line x1="680" y1="390" x2="680" y2="396" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="680" y="413" fill="#a9bfb2" font-size="13" text-anchor="middle">100</text>
  <line x1="84" y1="266.5" x2="90" y2="266.5" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="271.5" fill="#a9bfb2" font-size="13" text-anchor="end">0°</text>
  <line x1="84" y1="325" x2="90" y2="325" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="330" fill="#a9bfb2" font-size="13" text-anchor="end">-45°</text>
  <line x1="84" y1="383.5" x2="90" y2="383.5" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="388.5" fill="#a9bfb2" font-size="13" text-anchor="end">-90°</text>
  <text x="385" y="438" fill="#a9bfb2" font-size="15" text-anchor="middle">Frequency as a multiple of fc (log scale)</text>
  <text x="30" y="325" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 325)">Phase</text>
  <line x1="90" y1="390" x2="90" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="237.5" y1="390" x2="237.5" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="385" y1="390" x2="385" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="532.5" y1="390" x2="532.5" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <line x1="680" y1="390" x2="680" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.6"/>
  <path d="M90 267.2 L94.9 267.3 L99.8 267.4 L104.8 267.4 L109.7 267.5 L114.6 267.6 L119.5 267.7 L124.4 267.8 L129.3 267.9 L134.3 268 L139.2 268.1 L144.1 268.2 L149 268.4 L153.9 268.5 L158.8 268.7 L163.8 268.9 L168.7 269 L173.6 269.2 L178.5 269.5 L183.4 269.7 L188.3 270 L193.3 270.2 L198.2 270.5 L203.1 270.8 L208 271.2 L212.9 271.6 L217.8 272 L222.8 272.4 L227.7 272.9 L232.6 273.4 L237.5 273.9 L242.4 274.5 L247.3 275.1 L252.3 275.8 L257.2 276.6 L262.1 277.4 L267 278.2 L271.9 279.1 L276.8 280.1 L281.8 281.2 L286.7 282.3 L291.6 283.5 L296.5 284.8 L301.4 286.2 L306.3 287.7 L311.3 289.3 L316.2 291 L321.1 292.8 L326 294.7 L330.9 296.7 L335.8 298.9 L340.8 301.1 L345.7 303.4 L350.6 305.9 L355.5 308.4 L360.4 311 L365.3 313.7 L370.3 316.5 L375.2 319.3 L380.1 322.1 L385 325 L389.9 327.9 L394.8 330.7 L399.8 333.5 L404.7 336.3 L409.6 339 L414.5 341.6 L419.4 344.1 L424.3 346.6 L429.3 348.9 L434.2 351.1 L439.1 353.3 L444 355.3 L448.9 357.2 L453.8 359 L458.8 360.7 L463.7 362.3 L468.6 363.8 L473.5 365.2 L478.4 366.5 L483.3 367.7 L488.3 368.8 L493.2 369.9 L498.1 370.9 L503 371.8 L507.9 372.6 L512.8 373.4 L517.8 374.2 L522.7 374.9 L527.6 375.5 L532.5 376.1 L537.4 376.6 L542.3 377.1 L547.3 377.6 L552.2 378 L557.1 378.4 L562 378.8 L566.9 379.2 L571.8 379.5 L576.8 379.8 L581.7 380 L586.6 380.3 L591.5 380.5 L596.4 380.8 L601.3 381 L606.3 381.1 L611.2 381.3 L616.1 381.5 L621 381.6 L625.9 381.8 L630.8 381.9 L635.8 382 L640.7 382.1 L645.6 382.2 L650.5 382.3 L655.4 382.4 L660.3 382.5 L665.3 382.6 L670.2 382.6 L675.1 382.7 L680 382.8" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="385" cy="325" r="6" fill="#f0a173"/>
  <text x="399" y="317" fill="#f0a173" font-size="15" font-weight="600">−45° at fc</text>
</svg>
```

### Worked example: turning PWM into a smooth voltage

A microcontroller pin produces a 0 to 5 V square wave at 1.0 kHz with 50% duty cycle. An RC low-pass filter is to turn it into a steady 2.5 V. (a) Choose $R$ for a 10 Hz corner with $C = 1.0\ \mu\text{F}$. (b) How much 1 kHz ripple remains? (c) What does the filter do to a wanted 5 Hz variation in the duty cycle, and how long does the output take to settle after a change?

**(a)** $R = \dfrac{1}{2\pi f_c C} = \dfrac{1}{2\pi \times 10 \times 1.0 \times 10^{-6}} = 15.9\ \text{k}\Omega$. Use the standard value 16 kΩ.

**(b)** At 1 kHz, $\omega/\omega_c = 100$, so $|H| = 1/\sqrt{1 + 100^2} = 0.0100$, which is $-40\ \text{dB}$: two decades above the corner at 20 dB per decade. A square wave of amplitude 2.5 V about its mean has a 1 kHz sinusoidal component of amplitude $(4/\pi) \times 2.5 = 3.18\ \text{V}$. After the filter this is $3.18 \times 0.0100 = 32\ \text{mV}$ peak. The higher harmonics are attenuated even more.

**(c)** At 5 Hz, $\omega/\omega_c = 0.5$: $|H| = 1/\sqrt{1.25} = 0.894$ ($-1.0\ \text{dB}$) and the phase is $-\arctan 0.5 = -26.6^\circ$. The wanted signal is reduced by 11% and delayed. The time constant is $\tau = RC = 15.9\ \text{ms}$, so the output settles in about $5\tau = 80\ \text{ms}$.

This is the basic trade-off in every filter: a lower corner removes more ripple but slows the response. To do better you need a steeper filter, which is the subject of Going deeper and of [[electrical/op-amps]].

> [!real] Removing mains hum from a heartbeat
> The electrical signal of the heart measured on the skin is about a millivolt. The body also picks up interference from nearby mains wiring at 50 Hz (60 Hz in the Americas) that can be larger than the signal itself. Electrocardiograph machines therefore include a narrow band-stop, or notch, filter centred on the mains frequency, along with a low-pass filter to remove muscle noise and a high-pass filter to remove slow drift. The useful content of the ECG lies mostly between about 0.5 Hz and 40 Hz for monitoring, so these filters can remove the interference while keeping the shape of the heartbeat. See [[biomedical/bioinstrumentation]].

## Three-phase power

Large amounts of electrical power are generated and transmitted as **three-phase** AC: three sinusoidal voltages of equal magnitude and frequency, $120^\circ$ apart in phase. A generator produces them with three windings spaced $120^\circ$ apart around its frame. As phasors, with $V_{ph}$ the RMS voltage of each phase measured to the common neutral point:

$$\mathbf{V}_a = V_{ph}\angle 0^\circ \qquad \mathbf{V}_b = V_{ph}\angle{-120^\circ} \qquad \mathbf{V}_c = V_{ph}\angle{-240^\circ}$$

Three arrows of equal length at $120^\circ$ to each other add to zero. That single fact gives three-phase its advantages.

**Fewer wires.** If the three phases supply equal loads, the three currents also sum to zero, so the return wire (the neutral) carries no current and can be thin or absent. Three wires do the work that would need six with three separate single-phase circuits.

**Two voltages.** The voltage between two line wires is the difference of two phase voltages. From the phasor triangle its magnitude is $2V_{ph}\cos 30^\circ$:

$$V_L = \sqrt3\,V_{ph}$$

In Europe $V_{ph} = 230\ \text{V}$ and $V_L = 400\ \text{V}$. A house is connected between one line and neutral. A factory takes all three lines.

**Constant power.** In each phase the instantaneous power is $V_{ph}I[\cos\phi + \cos(2\omega t - \phi - \theta_k)]$, where the double-frequency terms of the three phases have angles $240^\circ$ apart. Those three terms also sum to zero, leaving

$$P = 3V_{ph}I_{ph}\cos\phi = \sqrt3\,V_L I_L\cos\phi$$

with no pulsation at all. A single-phase motor receives power in pulses 100 times a second. A three-phase motor receives perfectly steady power and produces steady torque. The three currents also create a magnetic field that rotates smoothly, which is the basis of the motors in [[electrical/electric-machines]].

```figure
caption: The three phase voltages as phasors and as waveforms. Each lags the one before by 120°, and at every instant the three add to zero.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <circle cx="110" cy="160" r="78" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="110" y1="160" x2="110" y2="86.7" stroke="#e4eeb2" stroke-width="4" marker-end="url(#al)"/>
  <text x="110" y="69.8" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">a</text>
  <line x1="110" y1="160" x2="173.5" y2="196.7" stroke="#eef3e2" stroke-width="4" marker-end="url(#am)"/>
  <text x="192.4" y="212.6" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">b</text>
  <line x1="110" y1="160" x2="46.5" y2="196.7" stroke="#f0a173" stroke-width="4" marker-end="url(#aa)"/>
  <text x="27.6" y="212.6" fill="#f0a173" font-size="17" font-weight="600" text-anchor="middle">c</text>
  <text x="110" y="300" fill="#a9bfb2" font-size="14" text-anchor="middle">three phasors, 120° apart</text>
  <line x1="290" y1="160" x2="690" y2="160" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="290" y1="270" x2="290" y2="50" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="284" y1="260" x2="290" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="278" y="265" fill="#a9bfb2" font-size="13" text-anchor="end">−1</text>
  <line x1="284" y1="160" x2="290" y2="160" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="278" y="165" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="284" y1="60" x2="290" y2="60" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="278" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <line x1="290" y1="160" x2="290" y2="166" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="356.7" y1="160" x2="356.7" y2="166" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="423.3" y1="160" x2="423.3" y2="166" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="490" y1="160" x2="490" y2="166" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="556.7" y1="160" x2="556.7" y2="166" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="623.3" y1="160" x2="623.3" y2="166" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="690" y1="160" x2="690" y2="166" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="300" y="290" fill="#a9bfb2" font-size="13" text-anchor="middle">0°</text>
  <text x="423.3" y="290" fill="#a9bfb2" font-size="13" text-anchor="middle">180°</text>
  <text x="556.7" y="290" fill="#a9bfb2" font-size="13" text-anchor="middle">360°</text>
  <text x="690" y="290" fill="#a9bfb2" font-size="13" text-anchor="middle">540°</text>
  <path d="M290 160 L292.2 154.8 L294.4 149.5 L296.7 144.4 L298.9 139.2 L301.1 134.1 L303.3 129.1 L305.6 124.2 L307.8 119.3 L310 114.6 L312.2 110 L314.4 105.5 L316.7 101.2 L318.9 97.1 L321.1 93.1 L323.3 89.3 L325.6 85.7 L327.8 82.3 L330 79.1 L332.2 76.1 L334.4 73.4 L336.7 70.9 L338.9 68.6 L341.1 66.6 L343.3 64.9 L345.6 63.4 L347.8 62.2 L350 61.2 L352.2 60.5 L354.4 60.1 L356.7 60 L358.9 60.1 L361.1 60.5 L363.3 61.2 L365.6 62.2 L367.8 63.4 L370 64.9 L372.2 66.6 L374.4 68.6 L376.7 70.9 L378.9 73.4 L381.1 76.1 L383.3 79.1 L385.6 82.3 L387.8 85.7 L390 89.3 L392.2 93.1 L394.4 97.1 L396.7 101.2 L398.9 105.5 L401.1 110 L403.3 114.6 L405.6 119.3 L407.8 124.2 L410 129.1 L412.2 134.1 L414.4 139.2 L416.7 144.4 L418.9 149.5 L421.1 154.8 L423.3 160 L425.6 165.2 L427.8 170.5 L430 175.6 L432.2 180.8 L434.4 185.9 L436.7 190.9 L438.9 195.8 L441.1 200.7 L443.3 205.4 L445.6 210 L447.8 214.5 L450 218.8 L452.2 222.9 L454.4 226.9 L456.7 230.7 L458.9 234.3 L461.1 237.7 L463.3 240.9 L465.6 243.9 L467.8 246.6 L470 249.1 L472.2 251.4 L474.4 253.4 L476.7 255.1 L478.9 256.6 L481.1 257.8 L483.3 258.8 L485.6 259.5 L487.8 259.9 L490 260 L492.2 259.9 L494.4 259.5 L496.7 258.8 L498.9 257.8 L501.1 256.6 L503.3 255.1 L505.6 253.4 L507.8 251.4 L510 249.1 L512.2 246.6 L514.4 243.9 L516.7 240.9 L518.9 237.7 L521.1 234.3 L523.3 230.7 L525.6 226.9 L527.8 222.9 L530 218.8 L532.2 214.5 L534.4 210 L536.7 205.4 L538.9 200.7 L541.1 195.8 L543.3 190.9 L545.6 185.9 L547.8 180.8 L550 175.6 L552.2 170.5 L554.4 165.2 L556.7 160 L558.9 154.8 L561.1 149.5 L563.3 144.4 L565.6 139.2 L567.8 134.1 L570 129.1 L572.2 124.2 L574.4 119.3 L576.7 114.6 L578.9 110 L581.1 105.5 L583.3 101.2 L585.6 97.1 L587.8 93.1 L590 89.3 L592.2 85.7 L594.4 82.3 L596.7 79.1 L598.9 76.1 L601.1 73.4 L603.3 70.9 L605.6 68.6 L607.8 66.6 L610 64.9 L612.2 63.4 L614.4 62.2 L616.7 61.2 L618.9 60.5 L621.1 60.1 L623.3 60 L625.6 60.1 L627.8 60.5 L630 61.2 L632.2 62.2 L634.4 63.4 L636.7 64.9 L638.9 66.6 L641.1 68.6 L643.3 70.9 L645.6 73.4 L647.8 76.1 L650 79.1 L652.2 82.3 L654.4 85.7 L656.7 89.3 L658.9 93.1 L661.1 97.1 L663.3 101.2 L665.6 105.5 L667.8 110 L670 114.6 L672.2 119.3 L674.4 124.2 L676.7 129.1 L678.9 134.1 L681.1 139.2 L683.3 144.4 L685.6 149.5 L687.8 154.8 L690 160" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M290 246.6 L292.2 249.1 L294.4 251.4 L296.7 253.4 L298.9 255.1 L301.1 256.6 L303.3 257.8 L305.6 258.8 L307.8 259.5 L310 259.9 L312.2 260 L314.4 259.9 L316.7 259.5 L318.9 258.8 L321.1 257.8 L323.3 256.6 L325.6 255.1 L327.8 253.4 L330 251.4 L332.2 249.1 L334.4 246.6 L336.7 243.9 L338.9 240.9 L341.1 237.7 L343.3 234.3 L345.6 230.7 L347.8 226.9 L350 222.9 L352.2 218.8 L354.4 214.5 L356.7 210 L358.9 205.4 L361.1 200.7 L363.3 195.8 L365.6 190.9 L367.8 185.9 L370 180.8 L372.2 175.6 L374.4 170.5 L376.7 165.2 L378.9 160 L381.1 154.8 L383.3 149.5 L385.6 144.4 L387.8 139.2 L390 134.1 L392.2 129.1 L394.4 124.2 L396.7 119.3 L398.9 114.6 L401.1 110 L403.3 105.5 L405.6 101.2 L407.8 97.1 L410 93.1 L412.2 89.3 L414.4 85.7 L416.7 82.3 L418.9 79.1 L421.1 76.1 L423.3 73.4 L425.6 70.9 L427.8 68.6 L430 66.6 L432.2 64.9 L434.4 63.4 L436.7 62.2 L438.9 61.2 L441.1 60.5 L443.3 60.1 L445.6 60 L447.8 60.1 L450 60.5 L452.2 61.2 L454.4 62.2 L456.7 63.4 L458.9 64.9 L461.1 66.6 L463.3 68.6 L465.6 70.9 L467.8 73.4 L470 76.1 L472.2 79.1 L474.4 82.3 L476.7 85.7 L478.9 89.3 L481.1 93.1 L483.3 97.1 L485.6 101.2 L487.8 105.5 L490 110 L492.2 114.6 L494.4 119.3 L496.7 124.2 L498.9 129.1 L501.1 134.1 L503.3 139.2 L505.6 144.4 L507.8 149.5 L510 154.8 L512.2 160 L514.4 165.2 L516.7 170.5 L518.9 175.6 L521.1 180.8 L523.3 185.9 L525.6 190.9 L527.8 195.8 L530 200.7 L532.2 205.4 L534.4 210 L536.7 214.5 L538.9 218.8 L541.1 222.9 L543.3 226.9 L545.6 230.7 L547.8 234.3 L550 237.7 L552.2 240.9 L554.4 243.9 L556.7 246.6 L558.9 249.1 L561.1 251.4 L563.3 253.4 L565.6 255.1 L567.8 256.6 L570 257.8 L572.2 258.8 L574.4 259.5 L576.7 259.9 L578.9 260 L581.1 259.9 L583.3 259.5 L585.6 258.8 L587.8 257.8 L590 256.6 L592.2 255.1 L594.4 253.4 L596.7 251.4 L598.9 249.1 L601.1 246.6 L603.3 243.9 L605.6 240.9 L607.8 237.7 L610 234.3 L612.2 230.7 L614.4 226.9 L616.7 222.9 L618.9 218.8 L621.1 214.5 L623.3 210 L625.6 205.4 L627.8 200.7 L630 195.8 L632.2 190.9 L634.4 185.9 L636.7 180.8 L638.9 175.6 L641.1 170.5 L643.3 165.2 L645.6 160 L647.8 154.8 L650 149.5 L652.2 144.4 L654.4 139.2 L656.7 134.1 L658.9 129.1 L661.1 124.2 L663.3 119.3 L665.6 114.6 L667.8 110 L670 105.5 L672.2 101.2 L674.4 97.1 L676.7 93.1 L678.9 89.3 L681.1 85.7 L683.3 82.3 L685.6 79.1 L687.8 76.1 L690 73.4" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M290 73.4 L292.2 76.1 L294.4 79.1 L296.7 82.3 L298.9 85.7 L301.1 89.3 L303.3 93.1 L305.6 97.1 L307.8 101.2 L310 105.5 L312.2 110 L314.4 114.6 L316.7 119.3 L318.9 124.2 L321.1 129.1 L323.3 134.1 L325.6 139.2 L327.8 144.4 L330 149.5 L332.2 154.8 L334.4 160 L336.7 165.2 L338.9 170.5 L341.1 175.6 L343.3 180.8 L345.6 185.9 L347.8 190.9 L350 195.8 L352.2 200.7 L354.4 205.4 L356.7 210 L358.9 214.5 L361.1 218.8 L363.3 222.9 L365.6 226.9 L367.8 230.7 L370 234.3 L372.2 237.7 L374.4 240.9 L376.7 243.9 L378.9 246.6 L381.1 249.1 L383.3 251.4 L385.6 253.4 L387.8 255.1 L390 256.6 L392.2 257.8 L394.4 258.8 L396.7 259.5 L398.9 259.9 L401.1 260 L403.3 259.9 L405.6 259.5 L407.8 258.8 L410 257.8 L412.2 256.6 L414.4 255.1 L416.7 253.4 L418.9 251.4 L421.1 249.1 L423.3 246.6 L425.6 243.9 L427.8 240.9 L430 237.7 L432.2 234.3 L434.4 230.7 L436.7 226.9 L438.9 222.9 L441.1 218.8 L443.3 214.5 L445.6 210 L447.8 205.4 L450 200.7 L452.2 195.8 L454.4 190.9 L456.7 185.9 L458.9 180.8 L461.1 175.6 L463.3 170.5 L465.6 165.2 L467.8 160 L470 154.8 L472.2 149.5 L474.4 144.4 L476.7 139.2 L478.9 134.1 L481.1 129.1 L483.3 124.2 L485.6 119.3 L487.8 114.6 L490 110 L492.2 105.5 L494.4 101.2 L496.7 97.1 L498.9 93.1 L501.1 89.3 L503.3 85.7 L505.6 82.3 L507.8 79.1 L510 76.1 L512.2 73.4 L514.4 70.9 L516.7 68.6 L518.9 66.6 L521.1 64.9 L523.3 63.4 L525.6 62.2 L527.8 61.2 L530 60.5 L532.2 60.1 L534.4 60 L536.7 60.1 L538.9 60.5 L541.1 61.2 L543.3 62.2 L545.6 63.4 L547.8 64.9 L550 66.6 L552.2 68.6 L554.4 70.9 L556.7 73.4 L558.9 76.1 L561.1 79.1 L563.3 82.3 L565.6 85.7 L567.8 89.3 L570 93.1 L572.2 97.1 L574.4 101.2 L576.7 105.5 L578.9 110 L581.1 114.6 L583.3 119.3 L585.6 124.2 L587.8 129.1 L590 134.1 L592.2 139.2 L594.4 144.4 L596.7 149.5 L598.9 154.8 L601.1 160 L603.3 165.2 L605.6 170.5 L607.8 175.6 L610 180.8 L612.2 185.9 L614.4 190.9 L616.7 195.8 L618.9 200.7 L621.1 205.4 L623.3 210 L625.6 214.5 L627.8 218.8 L630 222.9 L632.2 226.9 L634.4 230.7 L636.7 234.3 L638.9 237.7 L641.1 240.9 L643.3 243.9 L645.6 246.6 L647.8 249.1 L650 251.4 L652.2 253.4 L654.4 255.1 L656.7 256.6 L658.9 257.8 L661.1 258.8 L663.3 259.5 L665.6 259.9 L667.8 260 L670 259.9 L672.2 259.5 L674.4 258.8 L676.7 257.8 L678.9 256.6 L681.1 255.1 L683.3 253.4 L685.6 251.4 L687.8 249.1 L690 246.6" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="356.7" y="50" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">a</text>
  <text x="445.6" y="50" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">b</text>
  <text x="534.4" y="50" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">c</text>
  <text x="490" y="318" fill="#a9bfb2" font-size="14" text-anchor="middle">Angle ωt: the three voltages always add to zero</text>
  <text x="238" y="165" fill="#a9bfb2" font-size="14" text-anchor="middle" transform="rotate(-90 238 165)">Voltage ÷ peak</text>
</svg>
```

> [!real] Niagara and the victory of AC
> In the late 1880s Thomas Edison's direct-current systems competed with the alternating-current systems of George Westinghouse, which used Nikola Tesla's polyphase patents. DC could not be transformed to a high voltage, so its losses limited it to a kilometre or two from the power station. AC could be stepped up by a transformer, sent a long way at low current, and stepped down again. The question was settled in practice when the Adams power station at Niagara Falls began generating polyphase AC in 1895 and, the following year, supplied the city of Buffalo about 40 km away. Britain's main transmission grid today runs at 275 kV and 400 kV for the same reason.

### Worked example: a three-phase motor

A three-phase motor takes 11 kW of electrical power from a 400 V (line), 50 Hz supply at a power factor of 0.85. (a) Find the line current. (b) Compare with a single-phase 230 V supply delivering the same power at the same power factor.

**(a)** $I_L = \dfrac{P}{\sqrt3\,V_L\cos\phi} = \dfrac{11\,000}{\sqrt3 \times 400 \times 0.85} = 18.7\ \text{A}$ in each of three wires.

**(b)** $I = \dfrac{11\,000}{230 \times 0.85} = 56.3\ \text{A}$ in each of two wires.

The single-phase supply needs conductors carrying three times the current. In wire of the same size each conductor would dissipate nine times the heat, since heating goes as $I^2R$. To bring the total cable loss down to that of the three-phase circuit, each of the two wires would need six times the cross-section, which is four times as much copper in all.

## Going deeper

### Why sinusoids, and where the transient went

Phasor analysis works because $e^{j\omega t}$ has a special property: differentiate it and you get the same function back, multiplied by a constant. A linear circuit can only scale and shift such an input, never change its shape. A sinusoid in gives a sinusoid out at the same frequency.

Any periodic waveform can be built from sinusoids at multiples of its fundamental frequency (a Fourier series). So if you know $H(j\omega)$ at every frequency, you know by superposition how the circuit responds to any waveform. That is why frequency response is the standard language for describing amplifiers, filters, sensors and control systems.

The link to the transient analysis of the last lesson is direct. There, trying $e^{st}$ turned each derivative into a factor $s$. Here, $e^{j\omega t}$ turns each derivative into $j\omega$. Replace $j\omega$ by $s$ in a transfer function and its denominator is the characteristic equation. For the RC filter, $H(s) = \dfrac{1}{1 + sRC}$ has its denominator zero at $s = -1/RC$, the decay rate of the transient. The values of $s$ that make the denominator zero are called the **poles**. They fix both how the circuit rings in time and where its Bode plot turns corners.

### A second-order low-pass filter

A first-order filter falls at only 20 dB per decade. Adding an inductor gives a steeper one. Put an inductor $L$ in series with the signal and a capacitor $C$ across the load resistance $R$. The capacitor and load in parallel have impedance

$$Z_p = \frac{R \cdot \dfrac{1}{j\omega C}}{R + \dfrac{1}{j\omega C}} = \frac{R}{1 + j\omega RC}$$

The output is taken across $Z_p$, so by the voltage divider

$$H = \frac{Z_p}{j\omega L + Z_p} = \frac{R}{j\omega L(1 + j\omega RC) + R} = \frac{1}{1 - \omega^2 LC + j\omega L/R}$$

Write this in terms of $\omega_0 = 1/\sqrt{LC}$ and a quality factor $Q = R\sqrt{C/L}$:

$$H = \frac{1}{1 - \left(\dfrac{\omega}{\omega_0}\right)^2 + \dfrac{j}{Q}\,\dfrac{\omega}{\omega_0}}$$

Three features can be read straight from this.

- For $\omega \ll \omega_0$, $H \approx 1$. For $\omega \gg \omega_0$, $|H| \approx (\omega_0/\omega)^2$, which falls at 40 dB per decade, twice as steeply as the RC filter.
- At $\omega = \omega_0$ the real part of the denominator vanishes and $|H| = Q$. If $Q > 1$ the filter has a resonant peak and *amplifies* signals near $\omega_0$.
- Choosing $Q = 1/\sqrt2$ gives $|H| = 1/\sqrt{1 + (\omega/\omega_0)^4}$, the flattest possible passband with no peak. This is called a **Butterworth** response, and its gain at $\omega_0$ is $-3\ \text{dB}$.

Note that here a *larger* load resistance gives a *higher* $Q$, because the resistor is in parallel with the capacitor, not in series with the loop. With no load at all, the filter peaks sharply.

### Worked example: a low-pass crossover for a woofer

A loudspeaker system sends frequencies below 2.0 kHz to a woofer of resistance 8.0 Ω through the second-order filter above. (a) Find $L$ and $C$ for a Butterworth response. (b) Find the gain in dB at 1, 4 and 8 kHz. (c) What happens if a 4.0 Ω woofer is fitted instead?

**(a)** Two conditions fix two unknowns: $\omega_0 = 1/\sqrt{LC} = 2\pi \times 2000 = 12\,566\ \text{rad/s}$ and $Q = R\sqrt{C/L} = 1/\sqrt2$.

Multiply them: $\omega_0 Q = \dfrac{R}{L}$, so $L = \dfrac{R}{\omega_0 Q} = \dfrac{8.0 \times \sqrt2}{12\,566} = 0.900\ \text{mH}$.

Divide them: $\dfrac{Q}{\omega_0} = RC$, so $C = \dfrac{Q}{\omega_0 R} = \dfrac{0.7071}{12\,566 \times 8.0} = 7.03\ \mu\text{F}$.

**(b)** With $x = f/f_0$, $|H| = \dfrac{1}{\sqrt{1 + x^4}}$:

| Frequency | $x$ | Gain | dB |
|---|---|---|---|
| 1 kHz | 0.5 | $1/\sqrt{1.0625} = 0.970$ | $-0.26$ |
| 2 kHz | 1 | $1/\sqrt2 = 0.707$ | $-3.0$ |
| 4 kHz | 2 | $1/\sqrt{17} = 0.243$ | $-12.3$ |
| 8 kHz | 4 | $1/\sqrt{257} = 0.0624$ | $-24.1$ |

Between 4 and 8 kHz, one octave, the gain falls by 11.8 dB, already close to the asymptotic 12 dB per octave (40 dB per decade).

**(c)** $\omega_0$ depends only on $L$ and $C$, so it is unchanged. But $Q = R\sqrt{C/L}$ is proportional to $R$ and halves to 0.354. The gain at 2 kHz is now $|H| = Q = 0.354$, or $-9.0\ \text{dB}$ instead of $-3\ \text{dB}$: the filter is overdamped and starts rolling off far too early, leaving a hole in the sound around the crossover frequency. A passive filter is designed for one load impedance, and a real loudspeaker's impedance varies with frequency, which is why crossover design is harder than this ideal calculation and why active filters built with op-amps are attractive.

## Explore it

```lab
title: Sweep through resonance
intro: A 1 V source drives a series RLC circuit. Slide the frequency through resonance and watch the reactances cancel.
var f = 5 | 0.5..20 step 0.05 | Frequency | kHz
var R = 20 | 5..200 step 5 | Resistance | Ω
var Lm = 10 | 1..50 step 1 | Inductance | mH
var Cn = 100 | 10..1000 step 10 | Capacitance | nF
out XL = 2*pi*f*1000*Lm*0.001 | Inductive reactance | Ω
out XC = 1/(2*pi*f*1000*Cn*0.000000001) | Capacitive reactance | Ω
out Z = sqrt(R^2 + (XL - XC)^2) | Impedance magnitude | Ω
out I = 1000/Z | Current | mA
out ph = deg(atan((XL - XC)/R)) | Phase of voltage relative to current | °
out f0 = 1/(2*pi*sqrt(Lm*0.001*Cn*0.000000001))/1000 | Resonant frequency | kHz
out Q = sqrt(Lm*0.001/(Cn*0.000000001))/R | Quality factor |
out bw = f0/Q*1000 | Bandwidth | Hz
out VC = I*XC/1000 | Voltage across the capacitor | V
plot I vs f | Current against frequency
line Im = 1000/R | Maximum current V/R
try: Find the resonant frequency by making the phase zero, and note the capacitor voltage there: it is far more than the 1 V supply. Now predict what happens to the peak height and to its width if you double R, then check. Finally change L and C so that the resonant frequency stays the same but Q doubles. What rule did you use?
```

## Formulas to know

- $V_{rms} = \dfrac{V_p}{\sqrt2}$ :: RMS value of a sinusoid: the steady voltage that would give the same heating
- $e^{j\theta} = \cos\theta + j\sin\theta$ :: Euler's formula, linking the polar and rectangular forms of a complex number
- $Z_R = R \qquad Z_L = j\omega L \qquad Z_C = \dfrac{1}{j\omega C}$ :: impedances of the three elements; with them every DC method works for AC
- $P = VI\cos\phi$ :: real (average) power, with RMS voltage and current and phase angle $\phi$ between them
- $\mathbf{S} = \mathbf{V}\mathbf{I}^* = P + jQ$ :: complex power: real part in watts, imaginary part in var, magnitude in VA
- $C = \dfrac{Q_C}{\omega V^2}$ :: capacitance that supplies reactive power $Q_C$ for power factor correction
- $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$ :: resonant frequency, where inductive and capacitive reactances cancel
- $Q = \dfrac{\omega_0 L}{R} = \dfrac{f_0}{\Delta f}$ :: quality factor of a series resonant circuit: voltage magnification and sharpness of tuning
- $f_c = \dfrac{1}{2\pi RC}$ :: corner frequency of a first-order RC filter, where the gain is $-3\ \text{dB}$
- $G_{dB} = 20\log_{10}\lvert H\rvert$ :: gain in decibels
- $P = \sqrt3\,V_L I_L\cos\phi$ :: total power in a balanced three-phase load, from line voltage and line current

## Watch out

- Voltages and currents that are out of phase do not add as plain numbers. Add them as phasors. In a series RL circuit $V_R + V_L$ is larger than the supply voltage.
- Use radians per second in $\omega L$ and $1/(\omega C)$. Forgetting the $2\pi$ when given a frequency in hertz is the most common numerical slip in AC work.
- The factor $\sqrt2$ between peak and RMS applies only to sinusoids.
- A capacitor's impedance is $-j/(\omega C)$, not $+j/(\omega C)$. The sign decides whether current leads or lags.
- Apparent power in VA is not power in watts. A load can draw a large current and consume little energy.
- A decibel figure for voltage gain uses $20\log_{10}$. Minus 3 dB means 0.707 of the voltage, which is half the power.
- Phasor analysis gives only the steady state at one frequency. It says nothing about what happens in the first moments after switching on.
- At resonance the voltage across the capacitor or inductor can be $Q$ times the supply. Components must be rated for it.

## Check yourself

1. [mcq] A sinusoidal voltage has a peak value of 325 V. Its RMS value is about
   - ( ) 163 V
   - (x) 230 V
   - ( ) 325 V
   - ( ) 460 V
   > $V_{rms} = V_p/\sqrt2 = 325/1.414 = 230\ \text{V}$.
2. [mcq] In an ideal inductor carrying a sinusoidal current,
   - ( ) the current leads the voltage by 90°
   - (x) the current lags the voltage by 90°
   - ( ) the current and voltage are in phase
   - ( ) the current lags the voltage by 180°
   > $\mathbf{V} = j\omega L\,\mathbf{I}$ and multiplying by $j$ advances the angle by 90°, so the voltage leads and the current lags.
3. [mcq] Multiplying a complex number by $j$
   - ( ) doubles its magnitude
   - ( ) reflects it in the real axis
   - (x) rotates it by 90° anticlockwise without changing its magnitude
   - ( ) rotates it by 180°
   > $j = 1\angle 90^\circ$. In polar form magnitudes multiply and angles add.
4. [mcq] At the resonant frequency of a series RLC circuit, the impedance is
   - ( ) infinite
   - ( ) zero
   - (x) equal to R, its minimum value
   - ( ) equal to $\omega_0 L$
   > The reactances $\omega L$ and $1/(\omega C)$ cancel, leaving $Z = R$. The current is then at its maximum.
5. [mcq] At the corner frequency of a first-order low-pass filter the output voltage is
   - ( ) half the input voltage
   - (x) 0.707 of the input voltage
   - ( ) equal to the input voltage
   - ( ) one tenth of the input voltage
   > $|H| = 1/\sqrt{1 + 1} = 0.707$, which is $-3\ \text{dB}$ and corresponds to half the power.
6. [mcq] Two loads take the same real power from the same supply voltage. Load A has power factor 1.0 and load B has power factor 0.5. Compared with A, the loss in the supply cable for B is
   - ( ) the same
   - ( ) twice as large
   - (x) four times as large
   - ( ) half as large
   > $I = P/(V\cos\phi)$, so B draws twice the current, and $I^2R$ is four times as large.
7. [mcq] A balanced three-phase load is connected in star with a neutral wire. The current in the neutral is
   - ( ) three times the line current
   - ( ) equal to the line current
   - ( ) $\sqrt3$ times the line current
   - (x) zero
   > The three line currents are equal in magnitude and 120° apart, so their phasor sum is zero.
8. [num] The mains supply in North America is 120 V RMS. Find its peak value in volts.
   = 170 ± 1 V | calc: 120*sqrt(2)
   > $V_p = 120\sqrt2 = 169.7\ \text{V}$.
9. [num] Find the magnitude of the reactance of a 100 nF capacitor at 1.0 kHz, in ohms.
   = 1592 ± 16 Ω | calc: 1/(2*pi*1000*100e-9)
   > $\dfrac{1}{\omega C} = \dfrac{1}{2\pi \times 1000 \times 100 \times 10^{-9}} = 1592\ \Omega$.
10. [num] Impedances $Z_1 = 3 + j4\ \Omega$ and $Z_2 = 8 - j6\ \Omega$ are connected in series. Find the magnitude of the total impedance in ohms.
   = 11.18 ± 0.1 Ω | calc: sqrt((3+8)^2+(4-6)^2)
   > Add in rectangular form: $Z = 11 - j2\ \Omega$. Magnitude $= \sqrt{121 + 4} = 11.18\ \Omega$. Adding the two magnitudes ($5 + 10 = 15$) is wrong.
11. [num] A load on a 230 V supply draws 5.0 A at a power factor of 0.80. Find the real power in watts.
   = 920 ± 5 W | calc: 230*5*0.8
   > $P = VI\cos\phi = 230 \times 5.0 \times 0.80 = 920\ \text{W}$. The apparent power is 1150 VA and the reactive power 690 var.
12. [num] A low-pass filter uses $R = 4.7\ \text{k}\Omega$ and $C = 33\ \text{nF}$. Find its corner frequency in hertz.
   = 1026 ± 12 Hz | calc: 1/(2*pi*4700*33e-9)
   > $f_c = \dfrac{1}{2\pi RC} = \dfrac{1}{2\pi \times 4700 \times 33 \times 10^{-9}} = 1026\ \text{Hz}$.
13. [num] A 100 µH inductor and a 253 pF capacitor form a resonant circuit. Find the resonant frequency in kilohertz.
   = 1001 ± 10 kHz | calc: 1/(2*pi*sqrt(100e-6*253e-12))/1000
   > $f_0 = \dfrac{1}{2\pi\sqrt{LC}} = \dfrac{1}{2\pi\sqrt{100 \times 10^{-6} \times 253 \times 10^{-12}}} = 1.00\ \text{MHz}$.
14. [num] A 100 Ω resistor and a 47 µF capacitor are connected in series across 230 V, 50 Hz. Find the RMS current in amperes.
   = 1.9 ± 0.02 A | calc: 230/sqrt(100^2+(1/(2*pi*50*47e-6))^2)
   > $X_C = 1/(2\pi \times 50 \times 47 \times 10^{-6}) = 67.7\ \Omega$. $|Z| = \sqrt{100^2 + 67.7^2} = 120.8\ \Omega$. $I = 230/120.8 = 1.90\ \text{A}$, leading the voltage by 34°.
15. [num] A balanced three-phase load draws a line current of 30 A from a 400 V (line) supply at a power factor of 0.90. Find the total power in kilowatts.
   = 18.7 ± 0.2 kW | calc: sqrt(3)*400*30*0.9/1000
   > $P = \sqrt3 V_L I_L\cos\phi = 1.732 \times 400 \times 30 \times 0.90 = 18.7\ \text{kW}$.
16. [num] A 50 Ω resistor and a 100 mH inductor are connected in parallel across 230 V, 50 Hz. Find the total RMS current drawn from the supply, in amperes.
   = 8.65 ± 0.09 A | calc: sqrt((230/50)^2+(230/(2*pi*50*0.1))^2)
   > $I_R = 230/50 = 4.60\ \text{A}$, in phase with the voltage. $I_L = 230/(314.2 \times 0.1) = 7.32\ \text{A}$, lagging by 90°. They add at right angles: $I = \sqrt{4.60^2 + 7.32^2} = 8.65\ \text{A}$. The power factor is $4.60/8.65 = 0.53$.
17. [num] A series resonant circuit has $L = 1.0\ \text{mH}$, $C = 10\ \text{nF}$ and $R = 5.0\ \Omega$. Find its bandwidth in hertz.
   = 796 ± 8 Hz | calc: 5/(2*pi*1e-3)
   > $\Delta\omega = R/L = 5000\ \text{rad/s}$, so $\Delta f = 5000/2\pi = 796\ \text{Hz}$. Equivalently $f_0 = 50.3\ \text{kHz}$ and $Q = \sqrt{L/C}/R = 63.2$, giving $f_0/Q = 796\ \text{Hz}$.
18. [num] A sine wave at 3.0 kHz passes through an RC low-pass filter with $R = 10\ \text{k}\Omega$ and $C = 10\ \text{nF}$. By how many degrees does the output lag the input?
   = 62.1 ± 0.6 ° | calc: deg(atan(2*pi*3000*10e3*10e-9))
   > $\omega RC = 2\pi \times 3000 \times 10^4 \times 10^{-8} = 1.885$. Phase lag $= \arctan 1.885 = 62.1^\circ$. The gain is $1/\sqrt{1 + 1.885^2} = 0.47$.
19. [num] An industrial load takes 5.0 kW at a power factor of 0.60 lagging from a 230 V, 50 Hz supply. What capacitance, in microfarads, connected in parallel corrects the power factor to 1.0?
   = 401 ± 4 µF | calc: 5000*tan(acos(0.6))/(2*pi*50*230^2)*1e6
   > $Q = P\tan\phi = 5000 \times (0.8/0.6) = 6667\ \text{var}$. The capacitor must supply all of it: $C = Q/(\omega V^2) = 6667/(314.2 \times 52\,900) = 401\ \mu\text{F}$.
20. [num] A tweeter of resistance 8.0 Ω is protected from bass by a 2.2 µF capacitor in series, forming a first-order high-pass filter. Find the gain in decibels at 1.0 kHz.
   = -19.2 ± 0.3 dB | calc: 20*log(1/sqrt(1+(1/(2*pi*8*2.2e-6)/1000)^2))
   > $f_c = 1/(2\pi \times 8.0 \times 2.2 \times 10^{-6}) = 9043\ \text{Hz}$. For a high-pass filter $|H| = \dfrac{1}{\sqrt{1 + (f_c/f)^2}} = \dfrac{1}{\sqrt{1 + 9.04^2}} = 0.110$, which is $20\log_{10}0.110 = -19.2\ \text{dB}$.
21. [num] A series circuit of $R = 10\ \Omega$, $L = 20\ \text{mH}$ and $C = 5.0\ \mu\text{F}$ is connected to a 24 V RMS source at 400 Hz. Find the real power dissipated in watts.
   = 6 ± 0.1 W | calc: (24/sqrt(10^2+(2*pi*400*0.02-1/(2*pi*400*5e-6))^2))^2*10
   > $X_L = 50.3\ \Omega$ and $1/(\omega C) = 79.6\ \Omega$, so the net reactance is $-29.3\ \Omega$ (capacitive, below resonance). $|Z| = \sqrt{10^2 + 29.3^2} = 31.0\ \Omega$, $I = 24/31.0 = 0.775\ \text{A}$, $P = I^2R = 6.0\ \text{W}$. Only the resistor dissipates power.
22. [num] The output filter of a class-D audio amplifier is the second-order low-pass of this lesson with $L = 22\ \mu\text{H}$, $C = 470\ \text{nF}$ and an 8.0 Ω loudspeaker as the load. Find its gain in decibels at the 400 kHz switching frequency.
   = -36.2 ± 0.4 dB | calc: 20*log(1/sqrt((1-(400e3*2*pi)^2*22e-6*470e-9)^2+(400e3*2*pi*22e-6/8)^2))
   > $f_0 = 1/(2\pi\sqrt{LC}) = 49.5\ \text{kHz}$ and $Q = R\sqrt{C/L} = 1.17$. At 400 kHz, $x = f/f_0 = 8.08$. $|H| = 1/\sqrt{(1 - x^2)^2 + (x/Q)^2} = 1/\sqrt{64.3^2 + 6.91^2} = 0.0155$, which is $-36.2\ \text{dB}$. The audio band, well below 49.5 kHz, passes almost unchanged.
23. [open] Explain why an electricity supplier cares about the power factor of a factory even though the factory's energy meter records only real power. Include what the supplier and the factory can each do about it.
   > Mark scheme: for a given real power $P$ and voltage, $I = P/(V\cos\phi)$, so a low power factor means a larger current; cables, transformers and generators are limited by current (VA), so capacity is used up delivering no extra energy; line loss $I^2R$ rises as $1/\cos^2\phi$ and is paid for by the supplier; voltage drop along the line is larger. The supplier can charge for reactive power or low power factor, or install its own compensation. The factory can fit capacitors in parallel with inductive loads (individually or as a switched bank) to supply reactive power locally; over-correction to a leading power factor should be avoided.
24. [open] Starting from the impedances of a resistor and a capacitor, derive the transfer function of an RC low-pass filter, find the frequency at which its gain is $1/\sqrt2$, and explain how this frequency is related to the time constant of the same circuit's step response.
   > Mark scheme: voltage divider of impedances, $H = \dfrac{1/j\omega C}{R + 1/j\omega C} = \dfrac{1}{1 + j\omega RC}$; magnitude $1/\sqrt{1 + (\omega RC)^2}$; equals $1/\sqrt2$ when $\omega RC = 1$, so $\omega_c = 1/RC$, $f_c = 1/(2\pi RC)$; phase $-45^\circ$ there. Since $\tau = RC$, $\omega_c = 1/\tau$: a long time constant (slow step response) means a low corner frequency. A good answer mentions that replacing $j\omega$ by $s$ gives a pole at $s = -1/\tau$.
25. [open] Give three reasons why bulk electrical power is generated and transmitted as three-phase AC and not single-phase AC or DC, using the properties of three phasors 120° apart.
   > Mark scheme: (1) balanced currents sum to zero so no return conductor is needed: three wires carry the power of three single-phase circuits (six wires), saving conductor material; (2) total instantaneous power is constant because the three double-frequency terms cancel, giving smooth torque in motors and generators and less vibration; (3) three-phase currents in windings 120° apart produce a rotating magnetic field, allowing simple, self-starting induction and synchronous motors; (4) AC of any kind can be transformed to high voltage for low-loss transmission ($I^2R$ falls as voltage rises); (5) two voltages are available, $V_L = \sqrt3 V_{ph}$. Any three, properly explained.

## Key terms

- **RMS value**: the steady value that gives the same average power in a resistor as the alternating quantity; $V_p/\sqrt2$ for a sinusoid.
- **Phasor**: a complex number whose magnitude and angle represent the amplitude and phase of a sinusoid of known frequency.
- **Impedance**: the ratio of voltage phasor to current phasor, $Z = R + jX$, in ohms.
- **Reactance**: the imaginary part of impedance; $\omega L$ for an inductor and $-1/(\omega C)$ for a capacitor.
- **Power factor**: $\cos\phi$, the ratio of real power to apparent power.
- **Real power**: the average power actually converted to heat or work, $P = VI\cos\phi$, in watts.
- **Reactive power**: the power that flows back and forth between source and reactive elements, $Q = VI\sin\phi$, in var.
- **Apparent power**: the product of RMS voltage and RMS current, in volt-amperes.
- **Resonance**: the condition in which inductive and capacitive reactances cancel, at $\omega_0 = 1/\sqrt{LC}$.
- **Quality factor**: $Q$, the ratio of resonant frequency to bandwidth; also the voltage magnification of a series resonant circuit.
- **Bandwidth**: the range of frequencies between the two half-power points.
- **Transfer function**: the ratio of output phasor to input phasor as a function of frequency, $H(j\omega)$.
- **Corner frequency**: the frequency at which a filter's gain has fallen by 3 dB; $1/(2\pi RC)$ for a first-order RC filter.
- **Decibel**: a logarithmic unit of gain, $20\log_{10}$ of a voltage ratio.
- **Bode plot**: a graph of gain in decibels and phase against frequency on a logarithmic axis.
- **Three-phase**: a supply of three sinusoidal voltages of equal magnitude, 120° apart in phase.
