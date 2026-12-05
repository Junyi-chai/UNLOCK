---
id: transients
title: Capacitors, inductors and transients: RC, RL and RLC circuits
stage: Circuit theory
minutes: 110
summary: Predict how voltages and currents change in time when a circuit containing capacitors or inductors is switched, and size components for a delay, a smooth supply or a safe switch-off.
real: How a camera flash dumps kilowatts from two AA cells
keywords: capacitor, inductor, time constant, rc circuit, rl circuit, rlc circuit, step response, transient, charging, discharging, exponential decay, tau, stored energy, flyback diode, back emf spike, inductive kick, ringing, overshoot, damping ratio, natural frequency, debounce, reset delay, smoothing capacitor, decoupling capacitor, supercapacitor, how long does a capacitor take to charge, why did my transistor die when the relay switched off, my circuit rings, my arduino resets when the motor starts, soft start, inrush current
builds: camera flash, timer circuit, relay driver, solenoid lock, robot, drone, e-bike, power supply, phone charger, led lamp, weather station, coil gun, touch sensor, speaker crossover, arduino project, supercapacitor backup, metal detector
prereq: dc-analysis
---

## First look

A disposable camera runs on one or two AA cells, which can deliver a watt or two. Its flash tube needs several kilowatts, for about a thousandth of a second. The trick is to fill a capacitor slowly, over a few seconds, and then empty it all at once. Components that store energy let a circuit give out power at a different rate from the rate at which it takes power in.

In [[electrical/dc-analysis]] nothing changed with time. Resistors have no memory: their current follows their voltage instantly. Capacitors and inductors do have memory, and circuits containing them take time to settle after anything is switched. That settling is called a **transient**. By the end of this lesson you will be able to write and solve the differential equation for a circuit with one storage element, read a time constant straight off a circuit diagram, and predict whether a circuit with both an inductor and a capacitor will settle smoothly or ring.

## Capacitors: storing energy in an electric field

A capacitor is two conductors separated by an insulator. Push charge $+q$ onto one plate and $-q$ is drawn onto the other. The charge separation sets up an electric field in the insulator and a voltage $v$ between the plates. For an ideal capacitor the two are proportional:

$$q = C\,v$$

The constant $C$ is the **capacitance**, measured in farads (F), where $1\ \text{F} = 1\ \text{C/V}$. For two parallel plates of area $A$ a distance $d$ apart, $C = \varepsilon A/d$, where $\varepsilon$ is the permittivity of the insulator. A farad is very large. Practical values run from picofarads ($10^{-12}$ F) to millifarads, with supercapacitors reaching farads.

Current is the rate of flow of charge, $i = dq/dt$ ([[foundations/circuits]]). Differentiating $q = Cv$ gives the element law for a capacitor:

$$i = C\,\frac{dv}{dt}$$

Read this equation carefully. It contains three facts.

- A steady voltage means $dv/dt = 0$, so no current flows. For DC in the steady state, a capacitor is an open circuit.
- Current flows only while the voltage is changing. The faster the change, the larger the current.
- The voltage across a capacitor **cannot jump**. A jump would mean $dv/dt = \infty$ and so an infinite current. Capacitor voltage is always continuous in time.

**Stored energy.** The power absorbed by a capacitor is $p = vi = Cv\,\dfrac{dv}{dt}$. Integrate from the uncharged state up to voltage $V$:

$$W = \int p\,dt = \int_0^V C\,v\,dv = \tfrac{1}{2}CV^2$$

This energy is held in the electric field and is returned when the capacitor discharges. An ideal capacitor dissipates nothing.

**Combining capacitors.** Capacitors in parallel share one voltage and their charges add, so $C_{par} = C_1 + C_2 + \dots$ Capacitors in series carry the same charge and their voltages add, so $\dfrac{1}{C_{ser}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots$ The rules are the opposite way round from resistors.

### Worked example: the energy in a camera flash

A flash unit charges a 120 µF capacitor to 330 V and then discharges it through the flash tube in about 1.0 ms. Find the stored energy and charge, the mean power and current during the flash, and the charging time if the converter delivers 1.5 W to the capacitor.

**Energy.** $W = \tfrac{1}{2}CV^2 = \tfrac{1}{2} \times 120 \times 10^{-6} \times 330^2 = 6.53\ \text{J}$.

**Charge.** $q = CV = 120 \times 10^{-6} \times 330 = 0.0396\ \text{C}$.

**During the flash.** Mean power $= 6.53\ \text{J} / 1.0\ \text{ms} = 6.5\ \text{kW}$. Mean current $= 0.0396 / 0.001 = 40\ \text{A}$.

**Charging.** $t = 6.53 / 1.5 = 4.4\ \text{s}$, which is the familiar wait while the flash whines and the ready light comes on.

The capacitor has turned 1.5 W for 4.4 s into 6.5 kW for 1 ms. The energy is the same. Only the rate has changed, by a factor of more than 4000.

> [!real] The defibrillator
> A defibrillator stops a chaotically twitching heart with one large pulse of current so that its natural pacemaker can restart a normal rhythm. No battery could supply the pulse directly, so the machine charges a capacitor for a few seconds and then discharges it through the chest. Modern biphasic machines typically deliver 120 to 200 J in roughly ten milliseconds. To hold 200 J at 2000 V takes $C = 2W/V^2 = 100\ \mu\text{F}$. The operator's shout of "charging" and then "clear" is this lesson in action.

## Inductors: storing energy in a magnetic field

An inductor is a coil of wire, often wound on a magnetic core. Current in the coil creates a magnetic field, and the field passes through the turns of the coil itself. The **flux linkage** $\lambda$ is the magnetic flux through one turn multiplied by the number of turns. For an ideal inductor it is proportional to the current:

$$\lambda = L\,i$$

The constant $L$ is the **inductance**, measured in henries (H). Faraday's law says that a changing flux linkage induces a voltage equal to its rate of change, so the element law for an inductor is

$$v = \frac{d\lambda}{dt} = L\,\frac{di}{dt}$$

This is the capacitor law with voltage and current exchanged, and it carries the mirror-image facts.

- A steady current means $di/dt = 0$, so the voltage is zero. For DC in the steady state, an inductor is a short circuit (a real one is just its small winding resistance).
- Voltage appears only while the current is changing. The sign is such that the inductor opposes the change (Lenz's law).
- The current through an inductor **cannot jump**. A jump would need an infinite voltage. Inductor current is always continuous in time.

**Stored energy.** The power absorbed is $p = vi = Li\,\dfrac{di}{dt}$, so building the current from zero up to $I$ stores

$$W = \int_0^I L\,i\,di = \tfrac{1}{2}LI^2$$

in the magnetic field. Inductors in series add, and inductors in parallel combine by reciprocals, like resistors (provided their fields do not link).

> [!key] Two quantities that cannot jump
> Capacitor voltage and inductor current are continuous. Each is tied to a stored energy, $\tfrac12 Cv^2$ or $\tfrac12 Li^2$, and energy cannot change instantly without infinite power. Everything else in a circuit (capacitor current, inductor voltage, any resistor voltage or current) is free to jump at the moment of switching.

## The two ends of every transient

Before solving any differential equation, you can find where a transient starts and where it ends using only DC analysis.

| | Just after switching ($t = 0^+$) | Long after switching ($t \to \infty$, DC sources) |
|---|---|---|
| Capacitor | holds the voltage it had just before: acts as a voltage source of that value (a wire if it was uncharged) | open circuit |
| Inductor | holds the current it had just before: acts as a current source of that value (an open circuit if it carried none) | short circuit |

The notation $0^-$ means the instant just before the switch moves and $0^+$ the instant just after. The rule is $v_C(0^+) = v_C(0^-)$ and $i_L(0^+) = i_L(0^-)$.

### Worked example: start and end values

A 12 V source is connected through a 2.0 Ω resistor and a 0.50 H inductor in series to a node. From that node a 4.0 Ω resistor and a 1000 µF capacitor each go to ground. The circuit has been on for a long time. Find the inductor current, the capacitor voltage and the total stored energy.

**Step 1.** In the DC steady state, replace the inductor by a wire and the capacitor by a gap. What remains is 12 V driving 2.0 Ω and 4.0 Ω in series.

**Step 2.** $i_L = 12/(2.0 + 4.0) = 2.0\ \text{A}$. The capacitor sits across the 4.0 Ω resistor, so $v_C = 2.0 \times 4.0 = 8.0\ \text{V}$.

**Step 3.** $W = \tfrac12 L i_L^2 + \tfrac12 C v_C^2 = \tfrac12(0.50)(2.0)^2 + \tfrac12(1000 \times 10^{-6})(8.0)^2 = 1.00 + 0.032 = 1.03\ \text{J}$.

If the source is now disconnected, these are the values the next transient starts from: 2.0 A still flowing in the inductor and 8.0 V still on the capacitor.

## The RC step response

Take the simplest case: a source $V_s$, a switch, a resistor $R$ and a capacitor $C$ in series. The capacitor starts at voltage $V_0$. The switch closes at $t = 0$. What is the capacitor voltage $v(t)$?

**Set up.** KVL round the loop gives $V_s = iR + v$. The same current flows in the capacitor, so $i = C\,dv/dt$:

$$RC\,\frac{dv}{dt} + v = V_s$$

This is a first-order linear differential equation of the kind solved in [[foundations/integrals]].

**Solve by separating variables.** Rearrange so that $v$ is on one side and $t$ on the other:

$$\frac{dv}{V_s - v} = \frac{dt}{RC}$$

Integrate both sides: $-\ln(V_s - v) = \dfrac{t}{RC} + K$. At $t = 0$, $v = V_0$, so $K = -\ln(V_s - V_0)$. Then

$$\ln\frac{V_s - v}{V_s - V_0} = -\frac{t}{RC} \qquad\Rightarrow\qquad v(t) = V_s + (V_0 - V_s)\,e^{-t/RC}$$

**The time constant.** The product $\tau = RC$ has units of $\Omega \times \text{F} = (\text{V/A}) \times (\text{C/V}) = \text{C/A} = \text{s}$. It is the **time constant** of the circuit. It sets the time scale of everything that happens.

For a capacitor that starts empty, $v = V_s(1 - e^{-t/\tau})$. The current is $i = C\,dv/dt = \dfrac{V_s}{R}e^{-t/\tau}$: it jumps to $V_s/R$ at the instant of switching (the uncharged capacitor looks like a wire) and then dies away.

| Time | $t = \tau$ | $2\tau$ | $3\tau$ | $4\tau$ | $5\tau$ |
|---|---|---|---|---|---|
| Fraction of the change completed | 63.2% | 86.5% | 95.0% | 98.2% | 99.3% |

In theory the exponential never arrives. In practice engineers treat a transient as finished after $5\tau$.

```figure
caption: The RC circuit and its response. The capacitor voltage (lime) covers 63% of the remaining distance in each time constant, while the current (apricot, shown as a fraction of its starting value) dies away.
<svg viewBox="0 0 720 330">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M60 166 L60 90 L96 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M144 90 L170 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M230 90 L280 90 L280 174" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M280 186 L280 270 L60 270 L60 214" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(60 190)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(120 90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(200 90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(280 180) rotate(90)"><line x1="-6" y1="-18" x2="-6" y2="18" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/><line x1="6" y1="-18" x2="6" y2="18" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/></g>
  <text x="96" y="196" fill="#eef3e2" font-size="15" font-weight="600">Vs</text>
  <text x="116" y="56" fill="#a9bfb2" font-size="14" text-anchor="middle">closes at t = 0</text>
  <text x="216" y="72" fill="#eef3e2" font-size="15" text-anchor="middle">R</text>
  <text x="312" y="174" fill="#e4eeb2" font-size="15" font-weight="600">C</text>
  <text x="312" y="196" fill="#e4eeb2" font-size="14">v(t)</text>
  <line class="flow" x1="180" y1="116" x2="222" y2="116" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <text x="200" y="140" fill="#f0a173" font-size="14" text-anchor="middle">i(t)</text>
  <line x1="420" y1="270" x2="690" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="420" y1="270" x2="420" y2="60" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="420" y1="270" x2="420" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="420" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <line x1="474" y1="270" x2="474" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="474" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <line x1="528" y1="270" x2="528" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="528" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <line x1="582" y1="270" x2="582" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="582" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <line x1="636" y1="270" x2="636" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="636" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <line x1="690" y1="270" x2="690" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="690" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <line x1="414" y1="270" x2="420" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="408" y="275" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="414" y1="170" x2="420" y2="170" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="408" y="175" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <line x1="414" y1="70" x2="420" y2="70" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="408" y="75" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="555" y="318" fill="#a9bfb2" font-size="15" text-anchor="middle">Time in time constants, t/τ</text>
  <text x="374" y="165" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 374 165)">v / Vs</text>
  <line x1="420" y1="70" x2="690" y2="70" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 6"/>
  <line x1="420" y1="270" x2="474" y2="70" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 6"/>
  <line x1="474" y1="270" x2="474" y2="70" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 6"/>
  <path d="M420 270 L423.4 257.9 L426.8 246.5 L430.1 235.8 L433.5 225.8 L436.9 216.3 L440.3 207.5 L443.6 199.1 L447 191.3 L450.4 184 L453.8 177.1 L457.1 170.6 L460.5 164.5 L463.9 158.7 L467.3 153.4 L470.6 148.3 L474 143.6 L477.4 139.1 L480.8 134.9 L484.1 131 L487.5 127.3 L490.9 123.8 L494.3 120.6 L497.6 117.5 L501 114.6 L504.4 111.9 L507.8 109.4 L511.1 107 L514.5 104.8 L517.9 102.6 L521.3 100.7 L524.6 98.8 L528 97.1 L531.4 95.4 L534.8 93.9 L538.1 92.4 L541.5 91.1 L544.9 89.8 L548.3 88.6 L551.6 87.5 L555 86.4 L558.4 85.4 L561.8 84.5 L565.1 83.6 L568.5 82.8 L571.9 82 L575.3 81.3 L578.6 80.6 L582 80 L585.4 79.4 L588.8 78.8 L592.1 78.3 L595.5 77.8 L598.9 77.3 L602.3 76.8 L605.6 76.4 L609 76 L612.4 75.7 L615.8 75.3 L619.1 75 L622.5 74.7 L625.9 74.4 L629.3 74.2 L632.6 73.9 L636 73.7 L639.4 73.4 L642.8 73.2 L646.1 73 L649.5 72.9 L652.9 72.7 L656.3 72.5 L659.6 72.4 L663 72.2 L666.4 72.1 L669.8 72 L673.1 71.8 L676.5 71.7 L679.9 71.6 L683.3 71.5 L686.6 71.4 L690 71.3" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M420 70 L423.4 82.1 L426.8 93.5 L430.1 104.2 L433.5 114.2 L436.9 123.7 L440.3 132.5 L443.6 140.9 L447 148.7 L450.4 156 L453.8 162.9 L457.1 169.4 L460.5 175.5 L463.9 181.3 L467.3 186.6 L470.6 191.7 L474 196.4 L477.4 200.9 L480.8 205.1 L484.1 209 L487.5 212.7 L490.9 216.2 L494.3 219.4 L497.6 222.5 L501 225.4 L504.4 228.1 L507.8 230.6 L511.1 233 L514.5 235.2 L517.9 237.4 L521.3 239.3 L524.6 241.2 L528 242.9 L531.4 244.6 L534.8 246.1 L538.1 247.6 L541.5 248.9 L544.9 250.2 L548.3 251.4 L551.6 252.5 L555 253.6 L558.4 254.6 L561.8 255.5 L565.1 256.4 L568.5 257.2 L571.9 258 L575.3 258.7 L578.6 259.4 L582 260 L585.4 260.6 L588.8 261.2 L592.1 261.7 L595.5 262.2 L598.9 262.7 L602.3 263.2 L605.6 263.6 L609 264 L612.4 264.3 L615.8 264.7 L619.1 265 L622.5 265.3 L625.9 265.6 L629.3 265.8 L632.6 266.1 L636 266.3 L639.4 266.6 L642.8 266.8 L646.1 267 L649.5 267.1 L652.9 267.3 L656.3 267.5 L659.6 267.6 L663 267.8 L666.4 267.9 L669.8 268 L673.1 268.2 L676.5 268.3 L679.9 268.4 L683.3 268.5 L686.6 268.6 L690 268.7" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="474" cy="143.6" r="6" fill="#e4eeb2"/>
  <text x="486" y="161.6" fill="#e4eeb2" font-size="14" font-weight="600">63% at t = τ</text>
  <text x="584.7" y="102" fill="#e4eeb2" font-size="14">95% at 3τ</text>
  <text x="538.8" y="224" fill="#f0a173" font-size="14">current i(t)</text>
  <text x="433.5" y="58" fill="#eef3e2" font-size="13">initial slope would reach Vs at t = τ</text>
</svg>
```

> [!key] One formula for every first-order circuit
> Any voltage or current $x$ in a circuit with a single capacitor or a single inductor, driven by DC sources, follows
> $$x(t) = x_\infty + (x_0 - x_\infty)\,e^{-t/\tau}$$
> where $x_0$ is its value just after switching and $x_\infty$ its final value. Find the start, the end and the time constant, and you have the whole answer without solving a differential equation again.

Rearranging the formula gives the time taken to reach a chosen value $x$:

$$t = \tau\,\ln\frac{x_\infty - x_0}{x_\infty - x}$$

### Worked example: a power-on reset delay

A microcontroller must be held in reset until its supply has settled. Its reset pin is connected to the 3.3 V rail through $R = 47\ \text{k}\Omega$ and to ground through $C = 10\ \mu\text{F}$. The pin releases reset when it reaches 70% of the supply. The supply switches on at $t = 0$ with the capacitor empty. How long is the reset held, and how much current flows at the first instant?

**Time constant.** $\tau = RC = 47 \times 10^3 \times 10 \times 10^{-6} = 0.47\ \text{s}$.

**Start and end.** $x_0 = 0$, $x_\infty = 3.3\ \text{V}$, target $x = 0.70 \times 3.3 = 2.31\ \text{V}$.

**Time.** $t = \tau \ln\dfrac{3.3 - 0}{3.3 - 2.31} = 0.47 \times \ln\dfrac{1}{0.30} = 0.47 \times 1.204 = 0.57\ \text{s}$.

**Initial current.** The empty capacitor is a wire at $t = 0^+$, so $i = 3.3/47\,000 = 70\ \mu\text{A}$.

Notice that the answer does not depend on the supply voltage, only on the fraction 70%. The same circuit, with the same mathematics, debounces a push-button and sets the delay in countless simple timers.

> [!real] How a touch button feels your finger
> Many microcontrollers sense touch with nothing more than a copper pad and this equation. The pad and its track have a capacitance to ground of perhaps 10 pF. A fingertip near the pad adds a few picofarads more. The chip charges the pad through a known resistance and counts how long it takes to reach a threshold. Since $t \propto RC$, a 30% rise in capacitance shows up as a 30% rise in the count. The same principle, with a grid of electrodes instead of one pad, lies behind the capacitive touchscreen of a phone.

## RL circuits and the danger of switching off

Now replace the capacitor by an inductor $L$. With the switch closed, KVL gives

$$L\,\frac{di}{dt} + Ri = V_s$$

Divide by $R$ and compare with the RC equation: it is the same equation with $i$ in place of $v$, $V_s/R$ in place of $V_s$, and

$$\tau = \frac{L}{R}$$

So the current rises as $i(t) = \dfrac{V_s}{R}\left(1 - e^{-t/\tau}\right)$. At the first instant the inductor carries no current and takes the whole supply voltage, so the current starts to rise at $di/dt = V_s/L$. In the end the inductor is a wire and $i = V_s/R$.

Switching *off* is where inductors bite. Open the switch and the current is told to fall to zero in the time the contacts take to part, perhaps microseconds. The inductor responds with $v = L\,di/dt$, which is as large as it needs to be to keep the current going. The voltage rises until something breaks down: the air between the contacts sparks, or the transistor doing the switching is destroyed.

The cure is to give the current somewhere to go. A **flyback diode** (also called a freewheel diode) connected across the coil does nothing while the coil is powered, because it is reverse-biased. When the switch opens, the coil current diverts through the diode and circulates round the coil, decaying with time constant $L/R$ as the coil's own resistance turns the stored energy into heat. The switch never sees more than the supply voltage plus one diode drop.

```figure
caption: When the switch opens, the inductor keeps its current flowing in the same direction through the coil. The flyback diode gives that current a path, so it dies away gently instead of forcing a spark across the switch.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M90 146 L90 60 L330 60" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 194 L90 290 L330 290" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(90 170)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <text x="40" y="176" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">12 V</text>
  <path d="M330 60 L330 70" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(330 100) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M330 130 L330 134" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(330 170) rotate(90)"><path d="M-36 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M330 206 L330 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(330 250) rotate(90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M330 274 L330 290" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="366" y="96" fill="#eef3e2" font-size="14">coil resistance R</text>
  <text x="366" y="166" fill="#eef3e2" font-size="14">coil inductance L</text>
  <text x="366" y="256" fill="#f0a173" font-size="15" font-weight="600">switch opens</text>
  <path d="M330 216 L210 216 L210 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M210 126 L210 60" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(210 138) rotate(-90)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round"/></g>
  <circle cx="330" cy="216" r="4.5" fill="#eef3e2"/>
  <circle cx="210" cy="60" r="4.5" fill="#eef3e2"/>
  <circle cx="330" cy="60" r="4.5" fill="#eef3e2"/>
  <text x="150" y="144" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">flyback</text>
  <text x="150" y="164" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">diode</text>
  <path class="flow" d="M312 80V198H228V78H306" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.95" marker-end="url(#al)"/>
  <line x1="520" y1="250" x2="690" y2="250" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="520" y1="250" x2="520" y2="70" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="520" y1="250" x2="520" y2="256" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="520" y="273" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <line x1="562.5" y1="250" x2="562.5" y2="256" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="562.5" y="273" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <line x1="605" y1="250" x2="605" y2="256" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="605" y="273" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <line x1="647.5" y1="250" x2="647.5" y2="256" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="647.5" y="273" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <line x1="690" y1="250" x2="690" y2="256" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="690" y="273" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <line x1="514" y1="250" x2="520" y2="250" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="508" y="255" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="514" y1="86.4" x2="520" y2="86.4" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="508" y="91.4" fill="#a9bfb2" font-size="13" text-anchor="end">I0</text>
  <text x="605" y="298" fill="#a9bfb2" font-size="15" text-anchor="middle">t / τ after opening</text>
  <text x="482" y="160" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 482 160)">coil current</text>
  <path d="M520 86.4 L522.8 96.9 L525.7 106.8 L528.5 116 L531.3 124.7 L534.2 132.7 L537 140.3 L539.8 147.4 L542.7 154 L545.5 160.2 L548.3 166 L551.2 171.4 L554 176.5 L556.8 181.2 L559.7 185.7 L562.5 189.8 L565.3 193.7 L568.2 197.3 L571 200.7 L573.8 203.9 L576.7 206.9 L579.5 209.6 L582.3 212.3 L585.2 214.7 L588 217 L590.8 219.1 L593.7 221.1 L596.5 223 L599.3 224.7 L602.2 226.3 L605 227.9 L607.8 229.3 L610.7 230.6 L613.5 231.9 L616.3 233 L619.2 234.1 L622 235.2 L624.8 236.1 L627.7 237 L630.5 237.8 L633.3 238.6 L636.2 239.4 L639 240 L641.8 240.7 L644.7 241.3 L647.5 241.9 L650.3 242.4 L653.2 242.9 L656 243.3 L658.8 243.8 L661.7 244.2 L664.5 244.5 L667.3 244.9 L670.2 245.2 L673 245.5 L675.8 245.8 L678.7 246.1 L681.5 246.3 L684.3 246.6 L687.2 246.8 L690 247" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="566.8" y="148.5" fill="#e4eeb2" font-size="14">decays with</text>
  <text x="566.8" y="166.5" fill="#e4eeb2" font-size="14" font-weight="600">τ = L/R</text>
  <text x="270" y="326" fill="#a9bfb2" font-size="14" text-anchor="middle">The coil current circulates through the diode until its energy is spent</text>
</svg>
```

### Worked example: a solenoid door lock

A 12 V solenoid has a coil resistance of 24 Ω and an inductance of 120 mH. It pulls in when its current reaches 0.35 A and drops out when the current falls below 0.10 A. Find (a) the delay before it pulls in, (b) the stored energy at full current, (c) the voltage generated if a switch interrupts the full current in 10 µs with no diode, and (d) the release delay with a flyback diode, ignoring the diode's own voltage drop.

**(a)** $\tau = L/R = 0.120/24 = 5.0\ \text{ms}$ and $i_\infty = 12/24 = 0.50\ \text{A}$.

$$t = \tau \ln\frac{0.50 - 0}{0.50 - 0.35} = 5.0\ \text{ms} \times \ln 3.33 = 6.0\ \text{ms}$$

**(b)** $W = \tfrac12 LI^2 = \tfrac12 \times 0.120 \times 0.50^2 = 15\ \text{mJ}$.

**(c)** $v = L\,\dfrac{\Delta i}{\Delta t} = 0.120 \times \dfrac{0.50}{10 \times 10^{-6}} = 6000\ \text{V}$. Fifteen millijoules is a tiny energy, but delivered at this voltage it will destroy a transistor rated at 30 or 60 V.

**(d)** With the diode the current decays from 0.50 A towards zero with $\tau = 5.0\ \text{ms}$:

$$t = \tau \ln\frac{0 - 0.50}{0 - 0.10} = 5.0\ \text{ms} \times \ln 5 = 8.0\ \text{ms}$$

The diode protects the switch but slows the release. Where a fast release matters (fuel injectors, printer hammers), a Zener diode is added in series with the flyback diode. It lets the coil voltage rise to a safe, chosen level, which forces the current down faster.

> [!real] The ignition coil
> A petrol engine needs about 20 000 V or more to jump the gap of a spark plug, from a 12 V battery. The ignition coil does it by breaking an inductor's current on purpose. Several amperes are built up in a primary winding, storing a few tens of millijoules. When the current is cut off, the collapsing field induces a few hundred volts in the primary and, through a secondary winding with about a hundred times as many turns, tens of thousands of volts at the plug. Charles Kettering's battery ignition system of around 1910 used mechanical contacts to break the current. Modern engines use a transistor, protected by a clamp, for each cylinder.

> [!try] Hear the kick
> Wire a small relay coil to a battery through a push-button, with an AM radio nearby tuned between stations. Each time you release the button you will hear a click from the radio: the spark at the contacts radiates a burst of radio noise. Add a diode across the coil (cathode to the positive side) and the click almost disappears.

## Time constants in real circuits

Real circuits have more than one resistor. The first-order formula still applies as long as there is only one storage element, and Thévenin's theorem from [[electrical/dc-analysis]] tells you which resistance to use.

Remove the capacitor (or inductor) and look back into the two terminals it was connected to. The rest of the circuit is a network of resistors and sources, so it has a Thévenin equivalent $V_{th}$, $R_{th}$. The capacitor therefore charges towards $V_{th}$ with

$$\tau = R_{th}\,C \qquad\text{or, for an inductor,}\qquad \tau = \frac{L}{R_{th}}$$

If the circuit changes at the switching instant, use the circuit as it is *after* switching.

### Worked example: a divider charging a capacitor

A 12 V supply feeds a node through $R_1 = 4.0\ \text{k}\Omega$. From the node, $R_2 = 12\ \text{k}\Omega$ and a 50 µF capacitor go to ground. The capacitor initially holds 2.0 V. (a) Find $v(t)$ after the supply is switched on and the time to reach 6.0 V. (b) Later, with the capacitor at 6.0 V, the supply is disconnected. How long does the capacitor take to fall to 1.0 V?

**(a) Thévenin equivalent seen by the capacitor.** $V_{th} = 12 \times \dfrac{12}{4.0 + 12} = 9.0\ \text{V}$ and $R_{th} = \dfrac{4.0 \times 12}{16} = 3.0\ \text{k}\Omega$.

$\tau = 3.0 \times 10^3 \times 50 \times 10^{-6} = 0.15\ \text{s}$. With $x_0 = 2.0\ \text{V}$ and $x_\infty = 9.0\ \text{V}$:

$$v(t) = 9.0 - 7.0\,e^{-t/0.15}\ \text{V}$$

$$t = 0.15 \ln\frac{9.0 - 2.0}{9.0 - 6.0} = 0.15 \ln 2.33 = 0.127\ \text{s}$$

Note that the capacitor never reaches 12 V. Its final value is the divider voltage, 9.0 V.

**(b)** With the supply disconnected, $R_1$ carries no current, and the capacitor discharges through $R_2$ alone. The circuit has changed, so the time constant has changed: $\tau = 12 \times 10^3 \times 50 \times 10^{-6} = 0.60\ \text{s}$. With $x_0 = 6.0\ \text{V}$ and $x_\infty = 0$:

$$t = 0.60 \ln\frac{6.0}{1.0} = 1.08\ \text{s}$$

A common mistake is to reuse 0.15 s here. Always redraw the circuit for the new switch position.

## Where the energy goes

Charge an empty capacitor to voltage $V$ from a source of voltage $V$ through a resistor $R$. The source delivers charge $q = CV$ in total, all of it at voltage $V$, so the energy it supplies is

$$W_{source} = qV = CV^2$$

The capacitor ends up with only $\tfrac12 CV^2$. The other half is dissipated in the resistor. Check by integrating the resistor's power, using $i = (V/R)e^{-t/RC}$:

$$W_R = \int_0^\infty i^2 R\,dt = \frac{V^2}{R}\int_0^\infty e^{-2t/RC}\,dt = \frac{V^2}{R} \times \frac{RC}{2} = \tfrac12 CV^2$$

The value of $R$ has cancelled. A small resistor gives a large current for a short time, a large resistor a small current for a long time, and the loss is the same. Charging a capacitor from a fixed voltage through a resistance wastes exactly as much energy as it stores.

### Worked example: charging a supercapacitor less wastefully

A 10 F supercapacitor is charged to 5.0 V. (a) Find the energy stored and the energy lost if it is charged from a 5.0 V source through a resistor. (b) Find the loss if it is charged in two stages, first from a 2.5 V source and then from a 5.0 V source. (c) What does this suggest?

**(a)** Stored: $\tfrac12 \times 10 \times 5.0^2 = 125\ \text{J}$. Lost: also 125 J. The efficiency is 50%.

**(b)** In each stage the capacitor voltage rises by $\Delta V = 2.5\ \text{V}$ while the resistor sees a voltage that starts at $\Delta V$ and decays. Repeating the integral above with $\Delta V$ in place of $V$, the loss in each stage is $\tfrac12 C\,\Delta V^2 = \tfrac12 \times 10 \times 2.5^2 = 31.25\ \text{J}$. The total loss is 62.5 J, half as much as before, and the efficiency rises to $125/187.5 = 67\%$.

**(c)** With $N$ equal stages the loss is $N \times \tfrac12 C (V/N)^2 = \tfrac12 CV^2 / N$. In the limit of a source whose voltage tracks just above the capacitor's, the loss tends to zero. That is what a constant-current switching charger does, using an inductor rather than a resistor to take up the voltage difference, and it is why capacitor and battery chargers are built that way.

## Two storage elements: the series RLC circuit

Put a resistor, an inductor and a capacitor in series with a source $V_s$. Energy can now move back and forth between the electric field of the capacitor and the magnetic field of the inductor, and new behaviour appears: oscillation.

**Set up.** KVL round the loop: $L\,\dfrac{di}{dt} + Ri + v = V_s$, where $v$ is the capacitor voltage. The loop current is the capacitor current, $i = C\,\dfrac{dv}{dt}$, so $\dfrac{di}{dt} = C\,\dfrac{d^2v}{dt^2}$:

$$LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = V_s$$

Divide by $LC$ and define two constants:

$$\frac{d^2v}{dt^2} + 2\alpha\,\frac{dv}{dt} + \omega_0^2\,v = \omega_0^2\,V_s \qquad \alpha = \frac{R}{2L} \qquad \omega_0 = \frac{1}{\sqrt{LC}}$$

Here $\omega_0$ is the **undamped natural frequency** in radians per second, and $\alpha$ is the **damping coefficient** in units of 1/s.

**Solve.** The final value is $v = V_s$. The transient part satisfies the same equation with zero on the right. Try $v = Ae^{st}$. Each derivative brings down a factor of $s$, giving the **characteristic equation**

$$s^2 + 2\alpha s + \omega_0^2 = 0 \qquad\Rightarrow\qquad s = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$$

The sign of the quantity under the square root decides the character of the response. It is convenient to describe it with the **damping ratio**

$$\zeta = \frac{\alpha}{\omega_0} = \frac{R}{2}\sqrt{\frac{C}{L}}$$

| Case | Condition | Roots | Behaviour |
|---|---|---|---|
| Overdamped | $\zeta > 1$ | two real, negative | sum of two decaying exponentials, no overshoot, slow |
| Critically damped | $\zeta = 1$ | one repeated root $-\alpha$ | fastest approach with no overshoot |
| Underdamped | $\zeta < 1$ | complex pair | decaying oscillation ("ringing") |

In the underdamped case the square root of a negative number appears. Write $\sqrt{\alpha^2 - \omega_0^2} = j\omega_d$ with $j^2 = -1$ and

$$\omega_d = \sqrt{\omega_0^2 - \alpha^2} = \omega_0\sqrt{1 - \zeta^2}$$

The solution is then a sine wave at the **damped natural frequency** $\omega_d$ inside an envelope $e^{-\alpha t}$ that shrinks with time constant $1/\alpha$. (Complex numbers are developed properly in [[electrical/ac-circuits]]. For now it is enough that a complex root means an oscillation.) Setting $\zeta = 1$ gives the resistance for critical damping:

$$R_{crit} = 2\sqrt{\frac{L}{C}}$$

```figure
caption: Step response of the series RLC circuit for three damping ratios. Low damping overshoots and rings. Heavy damping is sluggish. Critical damping is the fastest response that never overshoots.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M50 166 L50 90 L70 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M118 90 L130 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M190 90 L196 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M268 90 L290 90 L290 174" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M290 186 L290 270 L50 270 L50 214" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(50 190)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-6 -10h12M0 -16v12M-6 11h12" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(94 90)"><circle cx="-20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><circle cx="20" cy="0" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><line x1="-16" y1="-2" x2="14" y2="-18" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(160 90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(232 90)"><path d="M-36 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <g transform="translate(290 180) rotate(90)"><line x1="-6" y1="-18" x2="-6" y2="18" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/><line x1="6" y1="-18" x2="6" y2="18" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/></g>
  <text x="86" y="196" fill="#eef3e2" font-size="15" font-weight="600">Vs</text>
  <text x="160" y="64" fill="#eef3e2" font-size="15" text-anchor="middle">R</text>
  <text x="232" y="64" fill="#eef3e2" font-size="15" text-anchor="middle">L</text>
  <text x="250" y="174" fill="#e4eeb2" font-size="15" font-weight="600">C</text>
  <text x="244" y="196" fill="#e4eeb2" font-size="14">v(t)</text>
  <text x="170" y="310" fill="#a9bfb2" font-size="14" text-anchor="middle">Series RLC circuit</text>
  <line x1="400" y1="280" x2="690" y2="280" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="400" y1="280" x2="400" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="400" y1="280" x2="400" y2="286" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="400" y="303" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <line x1="496.7" y1="280" x2="496.7" y2="286" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="496.7" y="303" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <line x1="593.3" y1="280" x2="593.3" y2="286" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="593.3" y="303" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <line x1="690" y1="280" x2="690" y2="286" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="690" y="303" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <line x1="394" y1="280" x2="400" y2="280" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="388" y="285" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="394" y1="205" x2="400" y2="205" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="388" y="210" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <line x1="394" y1="130" x2="400" y2="130" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="388" y="135" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <line x1="394" y1="55" x2="400" y2="55" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="388" y="60" fill="#a9bfb2" font-size="13" text-anchor="end">1.5</text>
  <text x="545" y="328" fill="#a9bfb2" font-size="15" text-anchor="middle">ω0 t</text>
  <text x="354" y="160" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 354 160)">v / Vs</text>
  <line x1="400" y1="130" x2="690" y2="130" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 6"/>
  <path d="M400 280 L402.4 279 L404.8 276.8 L407.3 273.9 L409.7 270.7 L412.1 267.3 L414.5 263.9 L416.9 260.6 L419.3 257.2 L421.8 254 L424.2 250.8 L426.6 247.7 L429 244.7 L431.4 241.7 L433.8 238.8 L436.3 236 L438.7 233.3 L441.1 230.7 L443.5 228.1 L445.9 225.5 L448.3 223.1 L450.8 220.7 L453.2 218.3 L455.6 216.1 L458 213.9 L460.4 211.7 L462.8 209.6 L465.3 207.5 L467.7 205.5 L470.1 203.6 L472.5 201.7 L474.9 199.9 L477.3 198.1 L479.8 196.3 L482.2 194.6 L484.6 192.9 L487 191.3 L489.4 189.7 L491.8 188.2 L494.3 186.7 L496.7 185.2 L499.1 183.8 L501.5 182.4 L503.9 181.1 L506.3 179.8 L508.8 178.5 L511.2 177.2 L513.6 176 L516 174.8 L518.4 173.7 L520.8 172.6 L523.3 171.5 L525.7 170.4 L528.1 169.3 L530.5 168.3 L532.9 167.3 L535.3 166.4 L537.8 165.4 L540.2 164.5 L542.6 163.6 L545 162.8 L547.4 161.9 L549.8 161.1 L552.3 160.3 L554.7 159.5 L557.1 158.8 L559.5 158 L561.9 157.3 L564.3 156.6 L566.8 155.9 L569.2 155.3 L571.6 154.6 L574 154 L576.4 153.4 L578.8 152.8 L581.3 152.2 L583.7 151.6 L586.1 151 L588.5 150.5 L590.9 150 L593.3 149.5 L595.8 149 L598.2 148.5 L600.6 148 L603 147.5 L605.4 147.1 L607.8 146.6 L610.3 146.2 L612.7 145.8 L615.1 145.4 L617.5 145 L619.9 144.6 L622.3 144.2 L624.8 143.9 L627.2 143.5 L629.6 143.2 L632 142.8 L634.4 142.5 L636.8 142.2 L639.3 141.9 L641.7 141.5 L644.1 141.2 L646.5 141 L648.9 140.7 L651.3 140.4 L653.8 140.1 L656.2 139.9 L658.6 139.6 L661 139.4 L663.4 139.1 L665.8 138.9 L668.3 138.7 L670.7 138.4 L673.1 138.2 L675.5 138 L677.9 137.8 L680.3 137.6 L682.8 137.4 L685.2 137.2 L687.6 137 L690 136.9" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M400 280 L402.4 278.9 L404.8 276 L407.3 271.8 L409.7 266.5 L412.1 260.5 L414.5 254 L416.9 247.2 L419.3 240.4 L421.8 233.5 L424.2 226.7 L426.6 220.1 L429 213.7 L431.4 207.5 L433.8 201.7 L436.3 196.1 L438.7 190.9 L441.1 186 L443.5 181.4 L445.9 177.1 L448.3 173.1 L450.8 169.4 L453.2 166 L455.6 162.8 L458 159.9 L460.4 157.2 L462.8 154.7 L465.3 152.5 L467.7 150.4 L470.1 148.5 L472.5 146.8 L474.9 145.2 L477.3 143.7 L479.8 142.4 L482.2 141.2 L484.6 140.1 L487 139.2 L489.4 138.3 L491.8 137.5 L494.3 136.7 L496.7 136.1 L499.1 135.5 L501.5 134.9 L503.9 134.4 L506.3 134 L508.8 133.6 L511.2 133.2 L513.6 132.9 L516 132.6 L518.4 132.3 L520.8 132.1 L523.3 131.9 L525.7 131.7 L528.1 131.5 L530.5 131.4 L532.9 131.2 L535.3 131.1 L537.8 131 L540.2 130.9 L542.6 130.8 L545 130.7 L547.4 130.6 L549.8 130.6 L552.3 130.5 L554.7 130.5 L557.1 130.4 L559.5 130.4 L561.9 130.3 L564.3 130.3 L566.8 130.3 L569.2 130.2 L571.6 130.2 L574 130.2 L576.4 130.2 L578.8 130.1 L581.3 130.1 L583.7 130.1 L586.1 130.1 L588.5 130.1 L590.9 130.1 L593.3 130.1 L595.8 130.1 L598.2 130.1 L600.6 130.1 L603 130 L605.4 130 L607.8 130 L610.3 130 L612.7 130 L615.1 130 L617.5 130 L619.9 130 L622.3 130 L624.8 130 L627.2 130 L629.6 130 L632 130 L634.4 130 L636.8 130 L639.3 130 L641.7 130 L644.1 130 L646.5 130 L648.9 130 L651.3 130 L653.8 130 L656.2 130 L658.6 130 L661 130 L663.4 130 L665.8 130 L668.3 130 L670.7 130 L673.1 130 L675.5 130 L677.9 130 L680.3 130 L682.8 130 L685.2 130 L687.6 130 L690 130" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M400 280 L401.8 279.3 L403.6 277.4 L405.4 274.3 L407.3 270.1 L409.1 264.8 L410.9 258.5 L412.7 251.4 L414.5 243.5 L416.3 234.8 L418.1 225.7 L419.9 216 L421.8 205.9 L423.6 195.6 L425.4 185 L427.2 174.4 L429 163.8 L430.8 153.3 L432.6 142.9 L434.4 132.9 L436.3 123.2 L438.1 113.9 L439.9 105.1 L441.7 96.8 L443.5 89.1 L445.3 82 L447.1 75.7 L448.9 70 L450.8 65 L452.6 60.8 L454.4 57.4 L456.2 54.7 L458 52.7 L459.8 51.5 L461.6 51 L463.4 51.2 L465.3 52.1 L467.1 53.6 L468.9 55.7 L470.7 58.4 L472.5 61.6 L474.3 65.3 L476.1 69.4 L477.9 73.8 L479.8 78.6 L481.6 83.7 L483.4 88.9 L485.2 94.4 L487 99.9 L488.8 105.5 L490.6 111.1 L492.4 116.6 L494.3 122.1 L496.1 127.4 L497.9 132.6 L499.7 137.5 L501.5 142.2 L503.3 146.6 L505.1 150.8 L506.9 154.5 L508.8 158 L510.6 161 L512.4 163.7 L514.2 166 L516 167.9 L517.8 169.4 L519.6 170.5 L521.4 171.2 L523.3 171.6 L525.1 171.5 L526.9 171.1 L528.7 170.4 L530.5 169.4 L532.3 168 L534.1 166.4 L535.9 164.5 L537.8 162.4 L539.6 160.1 L541.4 157.6 L543.2 154.9 L545 152.2 L546.8 149.3 L548.6 146.4 L550.4 143.5 L552.3 140.6 L554.1 137.6 L555.9 134.7 L557.7 131.9 L559.5 129.2 L561.3 126.6 L563.1 124 L564.9 121.7 L566.8 119.5 L568.6 117.5 L570.4 115.6 L572.2 114 L574 112.5 L575.8 111.3 L577.6 110.2 L579.4 109.4 L581.3 108.8 L583.1 108.3 L584.9 108.1 L586.7 108.1 L588.5 108.3 L590.3 108.6 L592.1 109.1 L593.9 109.8 L595.8 110.7 L597.6 111.6 L599.4 112.7 L601.2 113.9 L603 115.2 L604.8 116.6 L606.6 118 L608.4 119.5 L610.3 121 L612.1 122.6 L613.9 124.1 L615.7 125.7 L617.5 127.2 L619.3 128.7 L621.1 130.1 L622.9 131.5 L624.8 132.9 L626.6 134.1 L628.4 135.3 L630.2 136.4 L632 137.4 L633.8 138.3 L635.6 139.1 L637.4 139.7 L639.3 140.3 L641.1 140.8 L642.9 141.1 L644.7 141.4 L646.5 141.5 L648.3 141.5 L650.1 141.5 L651.9 141.3 L653.8 141 L655.6 140.7 L657.4 140.3 L659.2 139.8 L661 139.2 L662.8 138.6 L664.6 137.9 L666.4 137.2 L668.3 136.5 L670.1 135.7 L671.9 134.9 L673.7 134.1 L675.5 133.3 L677.3 132.4 L679.1 131.6 L680.9 130.8 L682.8 130.1 L684.6 129.3 L686.4 128.6 L688.2 128 L690 127.3" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="483.1" y="55" fill="#f0a173" font-size="14" font-weight="600">underdamped, ζ = 0.2</text>
  <text x="516" y="217" fill="#eef3e2" font-size="14" font-weight="600">overdamped, ζ = 2.5</text>
  <text x="512.1" y="97" fill="#e4eeb2" font-size="14" font-weight="600">critical, ζ = 1</text>
</svg>
```

### Worked example: will it ring?

A series circuit has $L = 10\ \text{mH}$, $C = 100\ \text{nF}$ and $R = 50\ \Omega$. Classify its response, and find the ringing frequency, how long the ringing lasts, and the resistance that would stop it.

**Step 1.** $\omega_0 = \dfrac{1}{\sqrt{LC}} = \dfrac{1}{\sqrt{10 \times 10^{-3} \times 100 \times 10^{-9}}} = 31\,600\ \text{rad/s}$.

**Step 2.** $\alpha = \dfrac{R}{2L} = \dfrac{50}{0.020} = 2500\ \text{s}^{-1}$, so $\zeta = 2500/31\,600 = 0.079$. The circuit is strongly underdamped.

**Step 3.** $\omega_d = \sqrt{31\,623^2 - 2500^2} = 31\,520\ \text{rad/s}$, so $f_d = \omega_d/2\pi = 5.02\ \text{kHz}$. With so little damping, $\omega_d$ is within 0.3% of $\omega_0$.

**Step 4.** The envelope is $e^{-\alpha t}$, with time constant $1/\alpha = 0.40\ \text{ms}$. It falls to 5% after $\ln 20 / \alpha = 1.2\ \text{ms}$, which is $1.2\ \text{ms} \times 5.02\ \text{kHz} = 6$ cycles.

**Step 5.** $R_{crit} = 2\sqrt{L/C} = 2\sqrt{10^{-2}/10^{-7}} = 632\ \Omega$. Any series resistance of 632 Ω or more gives no ringing.

## Going deeper

### The underdamped step response in full

For $\zeta < 1$ the general solution of the RLC equation is the final value plus a decaying sinusoid with two unknown constants:

$$v(t) = V_s + e^{-\alpha t}\left(A\cos\omega_d t + B\sin\omega_d t\right)$$

Two constants need two initial conditions. Suppose the circuit starts at rest: $v(0) = 0$ and $i(0) = 0$. Both are continuous through the switching instant.

- $v(0) = 0$ gives $V_s + A = 0$, so $A = -V_s$.
- $i = C\,dv/dt$, so $i(0) = 0$ means $dv/dt = 0$ at $t = 0$. Differentiating, $\dfrac{dv}{dt}\Big|_0 = -\alpha A + \omega_d B = 0$, so $B = \alpha A/\omega_d = -\alpha V_s/\omega_d$.

$$v(t) = V_s\left[1 - e^{-\alpha t}\left(\cos\omega_d t + \frac{\alpha}{\omega_d}\sin\omega_d t\right)\right]$$

Differentiating and simplifying (the cosine terms cancel) gives the current:

$$i(t) = C\frac{dv}{dt} = \frac{V_s}{\omega_d L}\,e^{-\alpha t}\sin\omega_d t$$

The capacitor voltage is at a peak or trough whenever the current is zero, that is when $\omega_d t = \pi, 2\pi, \dots$ The first and largest peak is at $t_p = \pi/\omega_d$, where $\cos = -1$ and $\sin = 0$:

$$v_{peak} = V_s\left(1 + e^{-\alpha\pi/\omega_d}\right) = V_s\left(1 + e^{-\pi\zeta/\sqrt{1 - \zeta^2}}\right)$$

The fractional **overshoot** $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ depends only on the damping ratio. With no damping at all it equals 1: the capacitor voltage swings to *twice* the source voltage.

### Quality factor and energy

The sharpness of the ringing is often described by the **quality factor**

$$Q = \frac{1}{2\zeta} = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$$

For light damping, the stored energy falls as $e^{-2\alpha t}$, and over one cycle (a time $2\pi/\omega_0$) the fraction lost is about $2\pi/Q$. A circuit with $Q = 50$ rings for roughly 50 cycles before it has substantially died away. Critical damping is $Q = \tfrac12$.

The same differential equation describes a mass on a spring with a damper: inductance plays the part of mass, $1/C$ the spring stiffness, resistance the damping coefficient, charge the displacement and current the velocity. Everything in this section transfers directly to [[mechanical/vibrations]], and the standard form with $\zeta$ and $\omega_0$ is the starting point for control engineering in [[robotics/modelling]].

> [!real] Hot-plugging can double the voltage
> Plugging a live power lead into a board fitted with ceramic input capacitors forms a series RLC circuit: the inductance of the lead, its small resistance, and a capacitor with almost no internal resistance of its own. The damping is light, so the input voltage overshoots towards twice the supply. Linear Technology's Application Note 88 (2001) documented 24 V adaptors producing spikes well above the ratings of 30 V parts and destroying them. The standard cures are the ones this lesson predicts: add series resistance to raise $\zeta$, or fit a clamp across the input.

### Worked example: overshoot when a supply is plugged in

A 24 V bench supply is connected through 2 m of lead, with total inductance 2.0 µH and resistance 0.10 Ω, to a board whose input is a 22 µF ceramic capacitor, initially uncharged. Treat the supply as ideal. (a) Find the damping ratio. (b) Find the peak capacitor voltage and when it occurs. (c) Find the peak current. (d) What total series resistance would prevent any overshoot?

**(a)** $\omega_0 = \dfrac{1}{\sqrt{2.0 \times 10^{-6} \times 22 \times 10^{-6}}} = 1.508 \times 10^5\ \text{rad/s}$ and $\alpha = \dfrac{R}{2L} = \dfrac{0.10}{4.0 \times 10^{-6}} = 2.50 \times 10^4\ \text{s}^{-1}$.

$$\zeta = \frac{\alpha}{\omega_0} = 0.166$$

The circuit is well underdamped.

**(b)** $\omega_d = \sqrt{\omega_0^2 - \alpha^2} = 1.487 \times 10^5\ \text{rad/s}$ (a ringing frequency of 23.7 kHz).

$$t_p = \frac{\pi}{\omega_d} = 21\ \mu\text{s} \qquad \text{overshoot} = e^{-\alpha\pi/\omega_d} = e^{-0.528} = 0.590$$

$$v_{peak} = 24 \times (1 + 0.590) = 38.2\ \text{V}$$

A regulator rated for 30 V on this board would be exposed to 38 V, 21 microseconds after the plug goes in.

**(c)** The current is $i(t) = \dfrac{V_s}{\omega_d L}e^{-\alpha t}\sin\omega_d t$. Setting $di/dt = 0$ gives $\tan\omega_d t = \omega_d/\alpha$, so $\omega_d t = \arctan(5.95) = 1.404\ \text{rad}$ and $t = 9.4\ \mu\text{s}$. Then

$$i_{peak} = \frac{24}{1.487 \times 10^5 \times 2.0 \times 10^{-6}} \times e^{-0.236} \times \sin(1.404) = 80.7 \times 0.790 \times 0.986 = 62.9\ \text{A}$$

A brief current of more than 60 A flows from a "24 V, 2 A" supply's output capacitor. This inrush current is what makes connectors spark.

**(d)** $R_{crit} = 2\sqrt{\dfrac{L}{C}} = 2\sqrt{\dfrac{2.0 \times 10^{-6}}{22 \times 10^{-6}}} = 0.60\ \Omega$. A total of 0.60 Ω in the path, for example a 0.5 Ω resistor in series, removes the overshoot completely. In practice designers often put that resistance in series with a second, larger capacitor placed in parallel with the first, which damps the ringing without dropping voltage in the main current path.

## Explore it

```lab
title: Ring or settle?
intro: A series RLC circuit is switched on to a 10 V source. Set R, L and C, then slide the time to trace out the capacitor voltage.
var R = 50 | 5..500 step 5 | Resistance | Ω
var Lm = 10 | 1..100 step 1 | Inductance | mH
var Cu = 1 | 0.2..10 step 0.1 | Capacitance | µF
var t = 0.5 | 0..4 step 0.01 | Time | ms
const Vs = 10
out w0 = 1/sqrt(Lm*0.001*Cu*0.000001) | Natural frequency ω0 | rad/s
out a = R/(2*Lm*0.001) | Damping coefficient α | 1/s
out zeta = a/w0 | Damping ratio ζ |
out Rc = 2*sqrt(Lm*0.001/(Cu*0.000001)) | Resistance for critical damping | Ω
out d = w0^2 - a^2 | ω0² − α² (positive means it rings) | 1/s²
out s = sqrt(abs(d) + 1) | Ring or decay rate | rad/s
out u = max(d, 0)/max(abs(d), 0.000001) | Underdamped? (1 yes, 0 no) |
out v = Vs*(1 - u*exp(-a*t*0.001)*(cos(s*t*0.001) + a/s*sin(s*t*0.001)) - (1 - u)*((1 + a/s)/2*exp((s - a)*t*0.001) + (1 - a/s)/2*exp(-(s + a)*t*0.001))) | Capacitor voltage | V
plot v vs t | Capacitor voltage against time
line Vf = Vs | Final value
try: With the starting values, predict the peak voltage from the overshoot formula, then find it on the plot. Now raise R until the overshoot just disappears and compare with the critical resistance shown. Finally, quadruple C. What happens to the ringing frequency and to the damping ratio, and why do they change by the factors they do?
```

## Formulas to know

- $i = C\,\dfrac{dv}{dt}$ :: capacitor law: current flows only while the voltage changes, and the voltage cannot jump
- $v = L\,\dfrac{di}{dt}$ :: inductor law: voltage appears only while the current changes, and the current cannot jump
- $W = \tfrac{1}{2}CV^2$ :: energy stored in a capacitor's electric field
- $W = \tfrac{1}{2}LI^2$ :: energy stored in an inductor's magnetic field
- $\tau = R_{th}C \quad\text{or}\quad \tau = \dfrac{L}{R_{th}}$ :: time constant of a first-order circuit, using the Thévenin resistance seen by the storage element
- $x(t) = x_\infty + (x_0 - x_\infty)\,e^{-t/\tau}$ :: any voltage or current in a first-order circuit with DC sources
- $t = \tau\,\ln\dfrac{x_\infty - x_0}{x_\infty - x}$ :: time for a first-order response to reach the value $x$
- $\omega_0 = \dfrac{1}{\sqrt{LC}}$ :: undamped natural frequency of an LC pair, in rad/s
- $\zeta = \dfrac{R}{2}\sqrt{\dfrac{C}{L}}$ :: damping ratio of a series RLC circuit: below 1 it rings, above 1 it does not
- $\omega_d = \omega_0\sqrt{1 - \zeta^2}$ :: the frequency at which an underdamped circuit actually rings
- $v_{peak} = V_s\left(1 + e^{-\pi\zeta/\sqrt{1 - \zeta^2}}\right)$ :: peak capacitor voltage after a step into a series RLC circuit starting at rest

## Watch out

- A capacitor does not "block current". It blocks *steady* current. While its voltage is changing, current flows freely, and at the instant of switching an empty capacitor behaves like a wire.
- The time constant uses the resistance seen by the capacitor or inductor with the sources switched off, in the circuit as it is after the switch has moved. It is not simply the nearest resistor.
- For an inductor, more resistance means a *shorter* time constant ($\tau = L/R$), the opposite of an RC circuit.
- After one time constant a transient is 63% complete, not finished. Allow $5\tau$ for "settled".
- Never switch an inductive load (relay, solenoid, motor) with a transistor unless there is a path for the current when the transistor turns off.
- Natural frequency $\omega_0$ is in radians per second. Divide by $2\pi$ to get hertz.
- Charging a capacitor from a fixed voltage through a resistor loses $\tfrac12 CV^2$ whatever the resistance. A smaller resistor does not make it more efficient.

## Check yourself

1. [mcq] Which quantity cannot change instantaneously?
   - ( ) the current through a capacitor
   - (x) the voltage across a capacitor
   - ( ) the voltage across an inductor
   - ( ) the current through a resistor
   > $i = C\,dv/dt$: a jump in voltage would need infinite current. The stored energy $\tfrac12Cv^2$ cannot change in zero time. Capacitor current and inductor voltage can and do jump.
2. [mcq] In a circuit with DC sources that has been left for a long time, an ideal inductor behaves as
   - ( ) an open circuit
   - (x) a short circuit
   - ( ) a voltage source
   - ( ) a resistor of value $L$
   > In the steady state $di/dt = 0$, so $v = L\,di/dt = 0$: zero voltage whatever the current, which is a wire.
3. [mcq] An empty capacitor is charged through a resistor from a DC source. After one time constant its voltage is about
   - ( ) 37% of the source voltage
   - ( ) 50% of the source voltage
   - (x) 63% of the source voltage
   - ( ) 100% of the source voltage
   > $1 - e^{-1} = 0.632$. The 37% figure is what remains to be covered.
4. [mcq] In an RC circuit both the resistance and the capacitance are doubled. The time constant
   - ( ) is unchanged
   - ( ) doubles
   - (x) becomes four times as large
   - ( ) halves
   > $\tau = RC$, so doubling each multiplies $\tau$ by 4.
5. [mcq] What is the purpose of a flyback diode across a relay coil?
   - ( ) to make the relay pull in faster
   - ( ) to reduce the current the coil draws
   - (x) to give the coil current a path when the switch opens, so no large voltage is generated
   - ( ) to stop current flowing backwards through the battery
   > Inductor current cannot stop instantly. Without a path, $L\,di/dt$ produces a large voltage across the switch. The diode lets the current circulate and decay.
6. [mcq] A series RLC circuit has a damping ratio of 0.1. Its response to a step in voltage
   - ( ) rises slowly with no overshoot
   - ( ) reaches the final value fastest without overshoot
   - (x) overshoots and rings at close to its natural frequency
   - ( ) oscillates for ever
   > $\zeta < 1$ is underdamped: a decaying oscillation at $\omega_d = \omega_0\sqrt{1 - 0.01} \approx \omega_0$. Only $\zeta = 0$ would oscillate for ever.
7. [mcq] A capacitor is charged to voltage $V$ from a source of voltage $V$ through a resistor $R$. If $R$ is halved, the energy dissipated in the resistor during charging
   - ( ) halves
   - ( ) doubles
   - (x) stays the same
   - ( ) becomes a quarter
   > The loss is $\tfrac12CV^2$, independent of $R$. Halving $R$ doubles the current but halves the time.
8. [num] A 2200 µF capacitor is charged to 25 V. Find the stored energy in joules.
   = 0.688 ± 0.007 J | calc: 0.5*2200e-6*25^2
   > $W = \tfrac12 CV^2 = \tfrac12 \times 2200 \times 10^{-6} \times 625 = 0.688\ \text{J}$.
9. [num] The voltage across a 470 µF capacitor rises steadily at 200 V/s. Find the current in milliamperes.
   = 94 ± 1 mA | calc: 470e-6*200*1000
   > $i = C\,dv/dt = 470 \times 10^{-6} \times 200 = 0.094\ \text{A} = 94\ \text{mA}$.
10. [num] The current in a 50 mH inductor falls steadily from 2.0 A to zero in 0.40 ms. Find the magnitude of the voltage across it in volts.
   = 250 ± 2.5 V | calc: 0.05*2/0.0004
   > $v = L\,\Delta i/\Delta t = 0.050 \times 2.0 / (0.40 \times 10^{-3}) = 250\ \text{V}$.
11. [num] A 4.7 µF capacitor charged to 9.0 V is discharged through a 22 kΩ resistor. Find its voltage after 0.15 s, in volts.
   = 2.11 ± 0.03 V | calc: 9*exp(-0.15/(22e3*4.7e-6))
   > $\tau = 22 \times 10^3 \times 4.7 \times 10^{-6} = 0.1034\ \text{s}$. $v = 9.0\,e^{-0.15/0.1034} = 9.0 \times 0.234 = 2.11\ \text{V}$.
12. [num] An empty 100 µF capacitor is charged from 5.0 V through 10 kΩ. How long, in seconds, does it take to reach 3.5 V?
   = 1.2 ± 0.02 s | calc: 10e3*100e-6*ln(5/(5-3.5))
   > $\tau = 1.0\ \text{s}$. $t = \tau\ln\dfrac{5.0}{5.0 - 3.5} = \ln 3.33 = 1.20\ \text{s}$.
13. [num] A coil of resistance 8.0 Ω and inductance 40 mH is switched across 24 V. Find the current after 10 ms, in amperes.
   = 2.59 ± 0.03 A | calc: 24/8*(1-exp(-0.010/(0.04/8)))
   > $\tau = L/R = 5.0\ \text{ms}$ and $i_\infty = 3.0\ \text{A}$. $i = 3.0(1 - e^{-2}) = 2.59\ \text{A}$.
14. [num] A 1.0 F supercapacitor backs up a clock chip that draws a constant 20 mA. How long, in seconds, does the capacitor voltage take to fall from 5.0 V to 3.0 V?
   = 100 ± 1 s | calc: 1*(5-3)/0.02
   > With constant current, $i = C\,dv/dt$ gives a straight-line fall: $\Delta t = C\,\Delta v/i = 1.0 \times 2.0/0.020 = 100\ \text{s}$. No exponential is involved because the load is not a resistor.
15. [num] A 4700 µF capacitor bank is charged to 48 V from a 48 V supply through a current-limiting resistor. How much energy, in joules, is dissipated in the resistor?
   = 5.41 ± 0.06 J | calc: 0.5*4700e-6*48^2
   > The loss equals the energy stored: $\tfrac12 CV^2 = \tfrac12 \times 4700 \times 10^{-6} \times 48^2 = 5.41\ \text{J}$, whatever the resistance.
16. [num] A series circuit has $L = 2.2\ \text{mH}$ and $C = 47\ \text{nF}$. What series resistance, in ohms, gives critical damping?
   = 433 ± 5 Ω | calc: 2*sqrt(2.2e-3/47e-9)
   > $R_{crit} = 2\sqrt{L/C} = 2\sqrt{2.2 \times 10^{-3}/47 \times 10^{-9}} = 433\ \Omega$.
17. [num] A 9.0 V supply feeds a node through 6.0 kΩ. From the node, 3.0 kΩ and an initially empty 220 µF capacitor go to ground. Find the capacitor voltage 0.50 s after switch-on, in volts.
   = 2.04 ± 0.03 V | calc: 9*3/9*(1-exp(-0.5/(2e3*220e-6)))
   > Thévenin: $V_{th} = 9.0 \times 3/9 = 3.0\ \text{V}$, $R_{th} = 6 \parallel 3 = 2.0\ \text{k}\Omega$, $\tau = 0.44\ \text{s}$. $v = 3.0(1 - e^{-0.5/0.44}) = 2.04\ \text{V}$.
18. [num] In a timer chip, a 100 nF capacitor charges through 68 kΩ towards the supply voltage $V$. How long, in milliseconds, does it take to rise from $V/3$ to $2V/3$?
   = 4.71 ± 0.05 ms | calc: 68e3*100e-9*ln(2)*1000
   > $t = \tau\ln\dfrac{V - V/3}{V - 2V/3} = \tau\ln 2$. $\tau = 6.8\ \text{ms}$, so $t = 4.71\ \text{ms}$. The supply voltage cancels, which is why such timers are insensitive to battery voltage.
19. [num] A 12 V source is connected through a 3.0 Ω resistor and a 0.20 H inductor in series to a node. From the node a 5.0 Ω resistor and a 2000 µF capacitor each go to ground. After a long time, what is the total stored energy in joules?
   = 0.281 ± 0.003 J | calc: 0.5*0.2*(12/8)^2+0.5*2000e-6*(12*5/8)^2
   > Steady state: inductor is a wire, capacitor a gap. $i_L = 12/8.0 = 1.5\ \text{A}$, $v_C = 1.5 \times 5.0 = 7.5\ \text{V}$. $W = \tfrac12(0.20)(1.5)^2 + \tfrac12(2000 \times 10^{-6})(7.5)^2 = 0.225 + 0.056 = 0.281\ \text{J}$.
20. [num] A solenoid of inductance 120 mH carries 0.50 A when its switch opens with no diode fitted. If all the stored energy transfers to the 200 pF stray capacitance of the winding, what peak voltage results, in kilovolts?
   = 12.2 ± 0.2 kV | calc: 0.5*sqrt(0.12/200e-12)/1000
   > $\tfrac12 LI^2 = \tfrac12 CV^2$ gives $V = I\sqrt{L/C} = 0.50\sqrt{0.12/(200 \times 10^{-12})} = 12\,200\ \text{V}$. In reality the insulation or the switch breaks down first.
21. [num] A 100 µF capacitor charged to 12 V is connected through a resistor to an uncharged 300 µF capacitor. Find the energy dissipated in the resistor by the time the current stops, in millijoules.
   = 5.4 ± 0.06 mJ | calc: 1000*(0.5*100e-6*12^2-0.5*400e-6*(100*12/400)^2)
   > Charge is conserved: final voltage $= C_1V/(C_1 + C_2) = 100 \times 12/400 = 3.0\ \text{V}$. Initial energy $= \tfrac12(100\ \mu\text{F})(12)^2 = 7.2\ \text{mJ}$. Final energy $= \tfrac12(400\ \mu\text{F})(3.0)^2 = 1.8\ \text{mJ}$. The difference, 5.4 mJ, is dissipated, and it does not depend on the resistance.
22. [num] A series RLC circuit with $L = 1.0\ \text{mH}$, $C = 1.0\ \mu\text{F}$ and $R = 10\ \Omega$, initially at rest, is switched on to a 5.0 V source. Find the peak capacitor voltage in volts.
   = 8.02 ± 0.08 V | calc: 5*(1+exp(-pi*5000/sqrt(1/(1e-3*1e-6)-5000^2)))
   > $\alpha = R/2L = 5000\ \text{s}^{-1}$, $\omega_0 = 31\,623\ \text{rad/s}$, $\omega_d = \sqrt{\omega_0^2 - \alpha^2} = 31\,225\ \text{rad/s}$. Overshoot $= e^{-\pi\alpha/\omega_d} = e^{-0.503} = 0.605$. Peak $= 5.0 \times 1.605 = 8.02\ \text{V}$.
23. [open] A student's robot uses a microcontroller pin and a transistor to switch a small 5 V relay. The transistor fails after a few operations. Explain the likely cause using the inductor equation, and describe the fix and its one disadvantage.
   > Mark scheme: the relay coil is an inductor; its current cannot stop instantly; when the transistor turns off, $v = L\,di/dt$ generates a large voltage (hundreds of volts) across the transistor, exceeding its rating; the stored energy $\tfrac12LI^2$ is dumped into the transistor. Fix: a diode across the coil, reverse-biased in normal operation (cathode to the positive supply), which carries the coil current after turn-off so the transistor sees only the supply plus about 0.7 V. Disadvantage: the current decays slowly with $\tau = L/R$, so the relay releases later; a series Zener or resistor speeds it up at the cost of a higher, but controlled, voltage.
24. [open] Starting from KVL, derive the differential equation for the current in a series RL circuit switched on to a DC source, state its solution, and explain physically why the current cannot rise instantly.
   > Mark scheme: KVL: $V_s = L\,di/dt + Ri$. Comparing with the standard first-order form gives $\tau = L/R$, $i_\infty = V_s/R$, $i_0 = 0$ (current continuity), so $i = (V_s/R)(1 - e^{-Rt/L})$; a full answer separates variables and integrates. Physically: a rising current means a growing magnetic field, which stores energy $\tfrac12Li^2$; an instant rise would need infinite power. Equivalently the changing flux induces a voltage opposing the change (Lenz's law), which initially equals the whole supply voltage so that $di/dt = V_s/L$ is finite.
25. [open] An engineer finds that the input voltage of a board rings badly when it is plugged into a live supply. Explain why, using the idea of damping ratio, and compare two ways of curing it.
   > Mark scheme: lead inductance, low lead resistance and a low-loss input capacitor form a series RLC circuit with $\zeta = (R/2)\sqrt{C/L} \ll 1$, so the step of supply voltage causes an underdamped response with overshoot up to nearly twice the supply. Cures: (1) increase series resistance to about $2\sqrt{L/C}$ (or add a lossy capacitor or series RC damper in parallel), raising $\zeta$ towards 1, at the cost of power loss or extra parts; (2) clamp the voltage with a Zener or TVS diode, which limits the peak but must absorb the energy; (3) slow the application of voltage (soft start), so the step is no longer abrupt. A good answer notes that reducing lead length lowers $L$ and raises both the ringing frequency and $\zeta$.

## Key terms

- **Capacitance**: the charge stored per volt, $C = q/v$, in farads.
- **Inductance**: the flux linkage per ampere, $L = \lambda/i$, in henries.
- **Transient**: the temporary behaviour of a circuit as it moves from one steady state to another after a change.
- **Steady state**: the condition reached when all transients have died away.
- **Time constant**: $\tau$, the time for a first-order transient to complete 63% of its change; $RC$ or $L/R$.
- **Step response**: how a circuit responds to a source that switches suddenly from one constant value to another.
- **Flyback diode**: a diode across an inductive load that carries the load current when the switch opens.
- **Natural frequency**: $\omega_0 = 1/\sqrt{LC}$, the frequency at which energy would swap between an inductor and a capacitor with no damping.
- **Damping ratio**: $\zeta$, a number with no unit that says how quickly oscillations die out; 1 is critical damping.
- **Underdamped**: $\zeta < 1$; the response overshoots and rings.
- **Overdamped**: $\zeta > 1$; the response creeps to its final value without overshoot.
- **Critically damped**: $\zeta = 1$; the fastest response with no overshoot.
- **Overshoot**: the amount by which a response exceeds its final value at its first peak.
- **Quality factor**: $Q = 1/(2\zeta)$; roughly the number of cycles a lightly damped circuit rings for.
