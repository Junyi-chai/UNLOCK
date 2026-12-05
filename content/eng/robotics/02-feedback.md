---
id: feedback
title: Feedback and stability: closing the loop without making it shake
stage: Dynamics and control
minutes: 85
summary: Analyse a feedback loop: predict how fast it responds, how much error it leaves, how well it rejects disturbances, and how much gain it can take before it oscillates.
real: Why turning the gain up makes a robot shake itself apart
keywords: feedback, closed loop, open loop, negative feedback, loop gain, error, setpoint, disturbance, sensitivity, steady-state error, offset, droop, stability, unstable, poles, oscillation, hunting, gain margin, phase margin, phase lag, time delay, latency, my robot oscillates, my drone wobbles, my line follower weaves, it never reaches the setpoint, why does more gain make it shake, robot hunts back and forth, my arm sags under load, cruise control, thermostat
builds: line follower, self-balancing robot, robot arm, drone, cnc plotter, camera gimbal, automatic greenhouse, cruise control, temperature controller, wall-following rover, motor speed controller, sun tracker
prereq: modelling
---

## First look

You can set a motor's speed by choosing a voltage from a table. It works until the battery sags, the robot meets a slope or the bearings warm up, and then the speed is wrong and nothing notices. The alternative is to measure the speed, compare it with what you wanted, and let the difference drive the motor. That is feedback, and almost every machine that behaves reliably in an unreliable world uses it.

Feedback has a price. A loop that corrects too eagerly, or too late, overshoots, then over-corrects the overshoot, and can end up oscillating harder and harder. This lesson shows you how to calculate both sides. By the end you will be able to find the closed-loop response of a system, predict its steady-state error and its sensitivity to disturbances, locate its poles, and work out the gain at which it goes unstable and the frequency at which it will shake.

## Open loop and closed loop

An **open-loop** controller sets its output from the command alone. A toaster timer is open loop: it applies heat for a set time and never looks at the bread. Open loop is cheap and cannot go unstable, but it is only as good as your model of the system and it does nothing about disturbances.

A **closed-loop** or **feedback** controller measures the output and uses the measurement to decide what to do. The standard arrangement has these signals:

- the **setpoint** or reference $r$: what you want the output to be
- the **output** $y$: what the system is actually doing
- the **error** $e = r - y$
- the **control signal** $u$: what the controller sends to the system
- a **disturbance** $d$: anything else that pushes on the system (a hill, a gust, a load)

The system being controlled is called the **plant**, with transfer function $G(s)$ in the notation of [[robotics/modelling]]. The controller has transfer function $C(s)$. The simplest controller is **proportional**: $u = K_p\,e$, where $K_p$ is the proportional gain. The output is subtracted from the setpoint, so the feedback is **negative**: an output that is too high produces an action that lowers it.

```figure
caption: The standard feedback loop. The measured output is subtracted from the setpoint, and the error drives the controller. Follow a signal all the way round: that round trip is what makes feedback both powerful and dangerous.
<svg viewBox="0 0 720 320">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="af" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <path class="flow" d="M24 140 L98 140" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="116" cy="140" r="16" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M132 140 L188 140" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="190" y="110" width="120" height="60" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M310 140 L360 140" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="378" cy="140" r="16" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M378 52 L378 122" fill="none" stroke="#f0a173" stroke-width="2.5" marker-end="url(#af)"/>
  <path class="flow" d="M394 140 L438 140" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="440" y="110" width="110" height="60" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M550 140 L696 140" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#al)"/>
  <circle cx="620" cy="140" r="4.5" fill="#e4eeb2"/>
  <path class="flow" d="M620 140 L620 256 L432 256" fill="none" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <rect x="320" y="228" width="110" height="56" rx="6" fill="#2f6b54" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M320 256 L116 256 L116 159" fill="none" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <text x="250" y="137" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Controller</text>
  <text x="250" y="158" fill="#eef3e2" font-size="15" text-anchor="middle">C(s)</text>
  <text x="495" y="137" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Plant</text>
  <text x="495" y="158" fill="#eef3e2" font-size="15" text-anchor="middle">G(s)</text>
  <text x="375" y="262" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Sensor</text>
  <text x="58" y="124" fill="#eef3e2" font-size="15" text-anchor="middle">Setpoint r</text>
  <text x="160" y="124" fill="#a9bfb2" font-size="15" text-anchor="middle">error e</text>
  <text x="335" y="124" fill="#a9bfb2" font-size="15" text-anchor="middle">u</text>
  <text x="378" y="40" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Disturbance d</text>
  <text x="656" y="124" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Output y</text>
  <text x="218" y="244" fill="#e4eeb2" font-size="14" text-anchor="middle">measured output</text>
  <text x="90" y="164" fill="#eef3e2" font-size="16">+</text>
  <text x="130" y="182" fill="#e4eeb2" font-size="18">−</text>
  <text x="350" y="166" fill="#eef3e2" font-size="16">+</text>
  <text x="390" y="112" fill="#f0a173" font-size="16">+</text>
</svg>
```

> [!real] Watt's governor, 1788
> James Watt fitted a centrifugal governor to his steam engines in 1788. Two iron balls spun with the engine shaft. If the engine sped up, the balls flew outwards and a linkage partly closed the steam valve. Sensor, comparison and actuator were all one mechanism. As engines and governors were refined during the nineteenth century, many of them began to "hunt", surging and slowing without end. Explaining that hunting was the start of control theory: James Clerk Maxwell's 1868 paper "On Governors" analysed it with exactly the stability conditions in this lesson.

## The closed-loop equation

Read the block diagram as algebra. The plant is driven by the control signal plus the disturbance, and the controller is driven by the error. Take the sensor as perfect for now:

$$y = G\,(u + d), \qquad u = C\,(r - y)$$

Substitute the second into the first and collect the terms in $y$:

$$y = GC\,r - GC\,y + G\,d \quad\Rightarrow\quad (1 + GC)\,y = GC\,r + G\,d$$

$$y = \frac{GC}{1 + GC}\,r + \frac{G}{1 + GC}\,d$$

The product $L = GC$ appears everywhere. It is called the **loop gain**: the factor by which a signal is multiplied in one trip round the loop. The closed-loop transfer function from setpoint to output is

$$T = \frac{L}{1 + L}$$

If $L$ is large, $T$ is close to 1: the output follows the setpoint whatever the plant happens to be. The disturbance term is divided by $1 + L$, so a large loop gain also suppresses disturbances. Everything good about feedback comes from making $L$ large. Everything bad comes from what $1 + L$ in the denominator can do, as you will see.

### Proportional control of a first-order plant

Let the plant be the first-order system $\tau\dot y + y = K u$ and the controller $u = K_p(r - y)$, with no disturbance. In the time domain:

$$\tau\dot y + y = K K_p\,(r - y) \quad\Rightarrow\quad \tau\dot y + (1 + K K_p)\,y = K K_p\,r$$

Divide by $1 + K K_p$ to put this back in standard form. The closed loop is still first order, with

$$\tau_{cl} = \frac{\tau}{1 + K K_p}, \qquad K_{cl} = \frac{K K_p}{1 + K K_p}$$

Here the loop gain at steady state is $L_0 = K K_p$. Feedback has made the system $1 + L_0$ times faster. The same result follows from $T = L/(1 + L)$ with $L = K K_p/(\tau s + 1)$: multiply top and bottom by $\tau s + 1$ to get $T = K K_p/(\tau s + 1 + K K_p)$.

### Worked example: proportional speed control of a motor

A motor has gain $K = 30\ \text{rad/s per volt}$ and time constant $\tau = 0.08\ \text{s}$. A proportional controller with $K_p = 0.1\ \text{V per rad/s}$ is asked for 100 rad/s. Find the closed-loop time constant, the final speed and the voltage the controller applies. Then repeat for $K_p = 0.5$ with a 12 V supply.

Loop gain: $L_0 = 30 \times 0.1 = 3$.

Closed-loop time constant: $\tau_{cl} = 0.08/(1 + 3) = 0.020\ \text{s}$, four times faster than the bare motor.

Final speed: $K_{cl}\,r = (3/4) \times 100 = 75\ \text{rad/s}$. The error is 25 rad/s.

Voltage: at the instant of the step the error is 100 rad/s, so $u = 0.1 \times 100 = 10\ \text{V}$. At steady state $u = 0.1 \times 25 = 2.5\ \text{V}$. Check: the motor needs $75/30 = 2.5\ \text{V}$ to run at 75 rad/s. The loop is consistent.

With $K_p = 0.5$: $L_0 = 15$, $\tau_{cl} = 0.08/16 = 5\ \text{ms}$ and the final speed is $100 \times 15/16 = 93.75\ \text{rad/s}$. But the first demand is $0.5 \times 100 = 50\ \text{V}$, and the supply can only give 12 V. The driver **saturates**, the loop is no longer linear, and the motor accelerates no faster than a bare motor on 12 V until the error has fallen below $12/0.5 = 24\ \text{rad/s}$. Feedback cannot give more than the actuator has. Always check the control signal, not only the output.

## What feedback buys: disturbance rejection and insensitivity

**Disturbance rejection.** For the first-order plant with a constant disturbance $d$ at its input, the open-loop output shifts by $K d$. In closed loop, the equation above gives a shift of

$$\Delta y = \frac{K}{1 + L_0}\,d$$

The effect of the disturbance is divided by $1 + L_0$.

**Insensitivity to the plant.** Suppose the plant gain changes by a small fraction $\Delta G/G$, because a battery is sagging or a part has worn. How much does the closed-loop gain $T = CG/(1 + CG)$ change? Differentiate with respect to $G$:

$$\frac{dT}{dG} = \frac{C\,(1 + CG) - CG\cdot C}{(1 + CG)^2} = \frac{C}{(1 + CG)^2}$$

Divide by $T/G = C/(1 + CG)$ to compare fractional changes:

$$\frac{\Delta T}{T} \approx \frac{1}{1 + L}\,\frac{\Delta G}{G}$$

The factor $S = 1/(1 + L)$ is called the **sensitivity**. With a loop gain of 9, a 20% change in the plant becomes a change of about 2% in the closed loop. This is the reason feedback amplifiers, servos and regulators can be built from imprecise parts.

> [!real] The amplifier that made long-distance telephony work
> In 1927 Harold Black, an engineer at Bell Laboratories, was trying to stop valve amplifiers distorting telephone signals carried across the United States through many amplifiers in a row. His idea was to build an amplifier with far more gain than needed, then feed part of the output back to the input in opposition. The overall gain then depended almost only on a few stable resistors in the feedback path, not on the valves. The negative-feedback amplifier is the ancestor of every op-amp circuit in [[electrical/op-amps]].

> [!key] Feedback trusts the sensor completely
> A loop drives the *measured* output to the setpoint. If the sensor reads 2% high, the true output settles about 2% low, and no amount of loop gain can fix it. Disturbances and plant changes inside the loop are corrected; sensor errors are not. That is why [[robotics/estimation]] matters.

### Worked example: a cruise control meets a hill

A car of mass 1200 kg is cruising at 25 m/s. Near that speed its drag is well approximated by a linearised coefficient $b = 40\ \text{N s/m}$, so changes of speed $v$ and drive force $F$ obey $m\dot v + b v = F + d$. The car meets a 3% gradient. Compare the loss of speed with a fixed throttle and with a proportional controller of gain $K_p = 400\ \text{N per m/s}$.

Disturbance: the slope pulls back with $d = -mg \times 0.03 = -1200 \times 9.81 \times 0.03 = -353\ \text{N}$.

Open loop: at steady state $b\,\Delta v = d$, so $\Delta v = -353/40 = -8.8\ \text{m/s}$. By this linear model the car slows from 25 to about 16 m/s, and takes several time constants $m/b = 30\ \text{s}$ to do it.

Closed loop: the drive force is $F = K_p(r - v)$, so $m\dot v + (b + K_p)\,v = K_p r + d$. The steady shift is

$$\Delta v = \frac{d}{b + K_p} = \frac{-353}{440} = -0.80\ \text{m/s}$$

The loss is 11 times smaller, and $11 = 1 + L_0$ with $L_0 = K_p/b = 10$. The closed-loop time constant is $m/(b + K_p) = 1200/440 = 2.7\ \text{s}$. The car loses 0.8 m/s and holds it there. To remove that last error needs something more than proportional action, which the next section explains.

### Worked example: a sagging battery

A speed loop is designed with $L_0 = 9$ on a fresh battery. As the battery discharges, the effective motor gain falls by 20%. By how much does the speed change for a fixed setpoint, with and without feedback?

Open loop: the speed is proportional to the plant gain, so it falls by 20%.

Closed loop, before: $T = 9/10 = 0.900$. After: $L_0 = 7.2$, so $T = 7.2/8.2 = 0.878$. The change is $(0.878 - 0.900)/0.900 = -2.4\%$.

The sensitivity formula predicts $20\%/(1 + 9) = 2.0\%$. It is a small-change approximation, and a 20% change is not very small, which accounts for the difference. Either way feedback has cut the effect by a factor of about 8 to 10.

## Steady-state error

The **steady-state error** $e_{ss}$ is the error that remains after all transients have died away. For a constant setpoint $r_0$ and a stable loop, set $s = 0$ (nothing is changing):

$$e_{ss} = r_0 - y = r_0\left(1 - \frac{L(0)}{1 + L(0)}\right) = \frac{r_0}{1 + L(0)}$$

With proportional control of a plant that has a finite steady-state gain, $L(0) = K K_p$ is finite and the error is never zero. The physical reason is simple. To hold the output away from zero the plant needs a non-zero input. A proportional controller only produces an input when there is an error. So there must be an error. Raising $K_p$ shrinks it but cannot remove it.

There is one way out: make $L(0)$ infinite. The transfer function of an integrator is $1/s$, which is infinite at $s = 0$. An integrator can hold a non-zero output with zero input, so a loop containing one can sit at the setpoint with zero error. The integrator may be in the plant or in the controller.

- **In the plant.** A motor's angle is the integral of its speed. A position loop round a motor therefore has zero steady-state error to a constant setpoint, with proportional control alone.
- **In the controller.** For plants with no integrator (speed, temperature, level with outflow), add integral action. That is the "I" of [[robotics/pid]].

The number of integrators in the loop is called the **system type**.

| Loop | Error to a constant setpoint | Error following a ramp of slope $R$ |
|---|---|---|
| Type 0 (no integrator) | $r_0/(1 + L(0))$ | grows without limit |
| Type 1 (one integrator) | zero | $R/K_v$ |
| Type 2 (two integrators) | zero | zero |

A **ramp** is a setpoint that changes at a steady rate, such as a camera tracking a car or a conveyor to be followed. For a type 1 loop write $L(s) = K_v/s$ at low frequency, where $K_v$ is the **velocity constant** in $\text{s}^{-1}$. For a motor position loop the argument is direct. To follow a setpoint moving at rate $R$, the motor must turn at speed $R$, which needs a voltage $R/K$, and a proportional controller only supplies that if the error is

$$e_{ss} = \frac{R}{K K_p} = \frac{R}{K_v}$$

The output follows at the right speed but a fixed distance behind.

> [!watch] An integrator in the plant does not cancel a disturbance ahead of it
> A robot arm joint under proportional position control has zero error to a constant setpoint when unloaded. Hang a weight on it and it sags. To hold a gravity torque $\tau_g$ the controller must produce $K_p e = \tau_g$, so $e_{ss} = \tau_g/K_p$. Only an integrator *before* the point where the disturbance enters, in the controller, removes this droop.

### Worked example: tracking error of a camera gimbal

A gimbal motor has $K = 30\ \text{rad/s per volt}$ and is under proportional position control with $K_p = 0.5\ \text{V/rad}$. (a) What is the error when it holds a fixed angle? (b) What is the error when it pans steadily at 0.5 rad/s? (c) What gain is needed to keep the panning error below 0.5°?

(a) The loop contains the integrator from speed to angle, so it is type 1. The error at a fixed angle is zero.

(b) $K_v = K K_p = 30 \times 0.5 = 15\ \text{s}^{-1}$. $e_{ss} = R/K_v = 0.5/15 = 0.033\ \text{rad} = 1.9°$. The camera lags the target by nearly two degrees for as long as the pan continues.

(c) $0.5° = 0.00873\ \text{rad}$, so $K_v = 0.5/0.00873 = 57.3\ \text{s}^{-1}$ and $K_p = 57.3/30 = 1.9\ \text{V/rad}$. Whether the loop can take that much gain is a question of stability.

## Poles and stability

A loop is **stable** if, after any disturbance, it returns to rest. In [[robotics/modelling]] each pole $p$ of a transfer function contributes a term $e^{pt}$ to the response. The poles of the closed loop are the values of $s$ that make the denominator of $T = L/(1 + L)$ zero:

$$1 + L(s) = 0$$

This is the closed-loop **characteristic equation**. A pole may be real, or one of a complex pair $-\sigma \pm j\omega$ giving $e^{-\sigma t}\cos\omega t$ and $e^{-\sigma t}\sin\omega t$. In every case the term dies away only if the real part of the pole is negative.

> [!key] The stability rule
> A linear system is stable if and only if every one of its poles has a negative real part. One pole with a positive real part is enough to make the output grow without limit.

```figure
caption: Where a pole lies decides what it does. Poles left of the imaginary axis decay, poles on the axis oscillate for ever, and poles to the right grow. Distance from the real axis sets the oscillation frequency.
<svg viewBox="0 0 720 400">
  <rect x="40" y="30" width="320" height="340" fill="#2f6b54" opacity="0.3"/>
  <line x1="40" y1="200" x2="684" y2="200" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="360" y1="30" x2="360" y2="370" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M123 193 L137 207 M137 193 L123 207" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M233 123 L247 137 M247 123 L233 137 M233 263 L247 277 M247 263 L233 277" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M353 123 L367 137 M367 123 L353 137 M353 263 L367 277 M367 263 L353 277" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M493 193 L507 207 M507 193 L493 207" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M563 123 L577 137 M577 123 L563 137 M563 263 L577 277 M577 263 L563 277" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M84.0 236.0 L86.3 242.1 L88.5 247.4 L90.8 251.9 L93.0 255.9 L95.3 259.2 L97.5 262.1 L99.8 264.6 L102.0 266.7 L104.3 268.6 L106.5 270.2 L108.8 271.5 L111.0 272.7 L113.3 273.7 L115.5 274.6 L117.8 275.4 L120.0 276.0 L122.3 276.6 L124.5 277.0 L126.8 277.5 L129.0 277.8 L131.3 278.1 L133.5 278.4 L135.8 278.6 L138.0 278.8 L140.3 279.0 L142.5 279.1 L144.8 279.2 L147.0 279.3 L149.3 279.4 L151.5 279.5 L153.8 279.6 L156.0 279.6 L158.3 279.7 L160.5 279.7 L162.8 279.8 L165.0 279.8 L167.3 279.8 L169.5 279.9 L171.8 279.9 L174.0 279.9" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M110.0 48.0 L112.3 52.6 L114.5 61.4 L116.8 71.4 L119.0 79.6 L121.3 84.0 L123.5 83.9 L125.8 79.9 L128.0 73.7 L130.3 67.4 L132.5 62.6 L134.8 60.6 L137.0 61.5 L139.3 64.6 L141.5 68.8 L143.8 72.8 L146.0 75.4 L148.3 76.1 L150.5 75.1 L152.8 72.7 L155.0 70.0 L157.3 67.6 L159.5 66.2 L161.8 66.1 L164.0 67.1 L166.3 68.7 L168.5 70.5 L170.8 71.9 L173.0 72.6 L175.3 72.4 L177.5 71.6 L179.8 70.5 L182.0 69.4 L184.3 68.6 L186.5 68.3 L188.8 68.5 L191.0 69.1 L193.3 69.9 L195.5 70.6 L197.8 71.0 L200.0 71.1" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M386.0 52.4 L388.3 55.0 L390.5 62.0 L392.8 71.4 L395.0 80.4 L397.3 86.3 L399.5 87.4 L401.8 83.4 L404.0 75.4 L406.3 65.9 L408.5 57.5 L410.8 52.9 L413.0 53.3 L415.3 58.6 L417.5 67.3 L419.8 76.8 L422.0 84.3 L424.3 87.6 L426.5 85.6 L428.8 79.1 L431.0 69.9 L433.3 60.7 L435.5 54.3 L437.8 52.5 L440.0 55.8 L442.3 63.4 L444.5 72.9 L446.8 81.5 L449.0 86.8 L451.3 87.1 L453.5 82.4 L455.8 74.0 L458.0 64.4 L460.3 56.5 L462.5 52.6 L464.8 53.8 L467.0 59.8 L469.3 68.8 L471.5 78.1 L473.8 85.1 L476.0 87.6" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M446.0 279.2 L448.3 279.1 L450.5 279.0 L452.8 278.9 L455.0 278.8 L457.3 278.7 L459.5 278.5 L461.8 278.4 L464.0 278.2 L466.3 278.0 L468.5 277.8 L470.8 277.6 L473.0 277.3 L475.3 277.0 L477.5 276.7 L479.8 276.4 L482.0 276.0 L484.3 275.6 L486.5 275.1 L488.8 274.6 L491.0 274.0 L493.3 273.4 L495.5 272.7 L497.8 272.0 L500.0 271.1 L502.3 270.2 L504.5 269.1 L506.8 268.0 L509.0 266.7 L511.3 265.4 L513.5 263.8 L515.8 262.1 L518.0 260.2 L520.3 258.2 L522.5 255.9 L524.8 253.3 L527.0 250.5 L529.3 247.4 L531.5 244.0 L533.8 240.2 L536.0 236.0" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M586.0 68.9 L588.3 69.0 L590.5 69.4 L592.8 70.1 L595.0 70.9 L597.3 71.5 L599.5 71.7 L601.8 71.4 L604.0 70.6 L606.3 69.5 L608.5 68.4 L610.8 67.6 L613.0 67.4 L615.3 68.1 L617.5 69.5 L619.8 71.3 L622.0 72.9 L624.3 73.9 L626.5 73.8 L628.8 72.4 L631.0 70.0 L633.3 67.2 L635.5 64.9 L637.8 63.9 L640.0 64.7 L642.3 67.3 L644.5 71.2 L646.8 75.4 L649.0 78.5 L651.3 79.4 L653.5 77.3 L655.8 72.5 L658.0 66.2 L660.3 60.0 L662.5 56.1 L664.8 56.1 L667.0 60.5 L669.3 68.8 L671.5 78.7 L673.8 87.5 L676.0 92.0" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="84" y="302" fill="#e4eeb2" font-size="14">smooth decay</text>
  <text x="96" y="112" fill="#e4eeb2" font-size="14">decaying ring</text>
  <text x="386" y="112" fill="#eef3e2" font-size="14">steady ring</text>
  <text x="446" y="302" fill="#f0a173" font-size="14">runaway</text>
  <text x="590" y="112" fill="#f0a173" font-size="14">growing ring</text>
  <text x="52" y="356" fill="#e4eeb2" font-size="16" font-weight="600">Stable half</text>
  <text x="676" y="356" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">Unstable half</text>
  <text x="680" y="190" fill="#a9bfb2" font-size="14" text-anchor="end">Real part</text>
  <text x="350" y="46" fill="#a9bfb2" font-size="14" text-anchor="end">Imaginary part</text>
</svg>
```

You do not always need to solve for the poles. The coefficients of the characteristic equation tell you enough.

**Second order.** For $a_2 s^2 + a_1 s + a_0 = 0$ the two roots have sum $-a_1/a_2$ and product $a_0/a_2$. Both roots have negative real parts exactly when the sum is negative and the product positive, that is when $a_2$, $a_1$ and $a_0$ all have the same sign.

**Third order.** For $a_3 s^3 + a_2 s^2 + a_1 s + a_0 = 0$ with all coefficients positive, that is necessary but no longer enough. Find the boundary of stability by asking when a pair of poles sits exactly on the imaginary axis, $s = j\omega$. Substitute, using $j^2 = -1$ and $j^3 = -j$:

$$-j a_3\omega^3 - a_2\omega^2 + j a_1\omega + a_0 = 0$$

Real and imaginary parts must each be zero:

$$\omega^2 = \frac{a_1}{a_3} \quad\text{and}\quad a_0 = a_2\,\omega^2 = \frac{a_1 a_2}{a_3}$$

So the boundary is $a_1 a_2 = a_0 a_3$. For a very small $a_0$ the system is stable, so the stable side is

$$a_1 a_2 > a_0 a_3$$

and at the boundary the loop oscillates steadily at $\omega = \sqrt{a_1/a_3}$. This is the third-order case of the Routh-Hurwitz criterion.

### Worked example: a position servo and its gain

The motor of the last examples ($K = 30\ \text{rad/s per volt}$, $\tau = 0.08\ \text{s}$) is used for position control with $u = K_p(r - \theta)$. Find the gain for a damping ratio of 0.707. Then find what happens when the gain is made four times larger.

From voltage to angle the plant is $G = \dfrac{K}{s(\tau s + 1)}$: the motor's first-order lag followed by an integrator. The characteristic equation $1 + K_p G = 0$ is

$$\tau s^2 + s + K_p K = 0 \quad\Rightarrow\quad s^2 + \frac{1}{\tau}\,s + \frac{K_p K}{\tau} = 0$$

Compare with $s^2 + 2\zeta\omega_n s + \omega_n^2$:

$$\omega_n = \sqrt{\frac{K_p K}{\tau}}, \qquad \zeta = \frac{1}{2\sqrt{K_p K \tau}}$$

For $\zeta = 0.707$: $K_p K\tau = 0.5$, so $K_p K = 6.25\ \text{s}^{-1}$ and $K_p = 6.25/30 = 0.208\ \text{V/rad}$. Then $\omega_n = \sqrt{6.25/0.08} = 8.84\ \text{rad/s}$ and the overshoot is 4.3%.

With four times the gain, $K_p K = 25$: $\omega_n = 17.7\ \text{rad/s}$ and $\zeta = 0.354$, so the overshoot is 30%.

Look at the settling time. The decay rate is $\zeta\omega_n = 1/(2\tau) = 6.25\ \text{s}^{-1}$ whatever the gain, so $t_s \approx 4/6.25 = 0.64\ \text{s}$ in both cases. More gain made the first rise faster and the tracking error smaller, but it bought no faster settling, only more ringing. All coefficients stay positive for any positive gain, so this model never goes unstable. Real servos do, and the next example shows why.

### Worked example: one more lag, and a gain limit

The angle sensor of the same servo is smoothed by a filter with time constant $\tau_2 = 0.02\ \text{s}$. Find the gain at which the loop becomes unstable and the frequency of the oscillation.

The loop gain is now $L = \dfrac{K_p K}{s(\tau s + 1)(\tau_2 s + 1)}$, and $1 + L = 0$ gives

$$\tau\tau_2\,s^3 + (\tau + \tau_2)\,s^2 + s + K_p K = 0$$

$$0.0016\,s^3 + 0.10\,s^2 + s + K_p K = 0$$

Stability needs $a_1 a_2 > a_0 a_3$: $1 \times 0.10 > K_p K \times 0.0016$, so

$$K_p K < 62.5\ \text{s}^{-1}, \qquad K_p < 2.08\ \text{V/rad}$$

At the limit the loop oscillates at $\omega = \sqrt{a_1/a_3} = \sqrt{1/0.0016} = 25\ \text{rad/s}$, which is 4.0 Hz, a period of 0.25 s.

The gimbal in the earlier example wanted $K_p = 1.9\ \text{V/rad}$ for its tracking accuracy. That is 92% of the way to instability, and the loop would ring badly. The design with $K_p K = 6.25$ has a tenfold margin. In general the limit is $K_p K < 1/\tau + 1/\tau_2$: every extra lag in the loop lowers the gain you can use, and the slower the lag the more it costs.

## Why feedback can oscillate

Poles tell you *whether* a loop is unstable. To see *why*, follow a sine wave round the loop.

Feed a sine wave of angular frequency $\omega$ into a stable linear system and wait. The output is a sine wave of the same frequency, but its size is multiplied by a **gain** and it is shifted later in time by a **phase lag**. Both depend on $\omega$, and both come from the transfer function with $s$ replaced by $j\omega$. For a complex number $a + jb$, the size is $\sqrt{a^2 + b^2}$ and the angle is $\tan^{-1}(b/a)$. Three results cover most loops:

| Element | Transfer function | Gain at frequency $\omega$ | Phase lag |
|---|---|---|---|
| First-order lag | $\dfrac{K}{\tau s + 1}$ | $\dfrac{K}{\sqrt{1 + \omega^2\tau^2}}$ | $\tan^{-1}(\omega\tau)$, from 0° up to 90° |
| Integrator | $\dfrac{1}{s}$ | $\dfrac{1}{\omega}$ | 90° at every frequency |
| Pure delay of $T$ seconds | | 1 | $\omega T$ radians, without limit |

For elements in series the gains multiply and the phase lags add.

Now the argument. Negative feedback subtracts the output, which is the same as shifting a sine wave by half a cycle, 180°. Suppose that at some frequency the elements round the loop add a further 180° of lag. The total shift is then a whole cycle. A ripple of error at that frequency goes round the loop and arrives back *in step with itself*: the correction for a past error lands just when the error has reversed, and adds to it. What happens next depends on the loop gain at that frequency.

- If the gain is less than 1, each trip round the loop makes the ripple smaller. It dies away.
- If the gain is exactly 1, the ripple sustains itself. The loop oscillates steadily.
- If the gain is more than 1, the ripple grows on every trip. The loop is unstable.

So find the frequency $\omega_{180}$ at which the loop's phase lag reaches 180°, and evaluate the loop gain there. The **gain margin** is the factor by which the gain could be raised before the loop gain at $\omega_{180}$ reaches 1. A gain margin of 2 or more is a common requirement. The **phase margin** asks the question the other way round: at the frequency where the loop gain is exactly 1, how many degrees short of 180° is the lag? Values of 45° to 60° give a well-damped response.

This explains the three cases met so far.

- A first-order plant under proportional control has at most 90° of lag. It can never reach 180°, so it is stable for any gain.
- The position servo has an integrator (90°) and one lag (up to 90°). It approaches 180° only as $\omega \to \infty$, where the gain is zero. It never goes unstable, but high gain pushes it towards the edge, which is why its damping fell.
- With a second lag the phase passes 180° at a finite frequency. Check: $90° + \tan^{-1}(0.08\omega) + \tan^{-1}(0.02\omega) = 180°$ requires $0.08\omega \times 0.02\omega = 1$, so $\omega_{180} = 25\ \text{rad/s}$. The loop gain there is $K_p K/(25 \times \sqrt{1 + 2^2} \times \sqrt{1 + 0.5^2}) = K_p K/62.5$. It reaches 1 when $K_p K = 62.5$, in agreement with the pole calculation.

> [!real] The howl of a public-address system
> A microphone picks up a loudspeaker, the amplifier makes the sound louder, and the loudspeaker plays it back into the microphone. At any frequency where the trip round the room returns the sound in step and the loop gain exceeds 1, a tone builds up from nothing in a fraction of a second. That is the howl. Moving the microphone changes the delay and so changes the pitch; turning the volume down reduces the loop gain below 1 and the howl stops at once. Sound engineers leave a margin below the howl point, a gain margin in all but name.

## Delay: the enemy of every loop

A **time delay** (also called dead time or latency) is especially harmful because its phase lag $\omega T$ grows without limit while its gain stays at 1. Every loop with delay has an $\omega_{180}$, and so a gain limit.

Take the simplest case: a plant that is a pure integrator, $\dot y = u$, under proportional control using a measurement that is $T$ seconds old:

$$\dot y(t) = K_p\,\bigl(r - y(t - T)\bigr)$$

The integrator contributes 90° of lag and the delay contributes $\omega T$. They reach 180° ($\pi$ radians) when

$$\frac{\pi}{2} + \omega T = \pi \quad\Rightarrow\quad \omega_{180} = \frac{\pi}{2T}$$

The loop gain at that frequency is $K_p/\omega_{180}$. Setting it to 1 gives the stability limit:

$$K_{p,\max} = \frac{\pi}{2T}$$

and at the limit the loop oscillates with period $2\pi/\omega_{180} = 4T$. This is a useful diagnostic: a loop that oscillates because of delay does so with a period of about four times the total delay.

```figure
caption: Step responses of the delayed loop for three gains. With a small gain the delay hardly matters. At the limit $K_pT = 1.57$ the oscillation would never die; just beyond it, the oscillation grows. The period is about four delays.
<svg viewBox="0 0 720 360">
  <line x1="80" y1="300" x2="524" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="300" x2="80" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="176" x2="524" y2="176" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M80.0 232.0 L83.1 222.5 L86.2 213.0 L89.3 203.4 L92.4 193.9 L95.5 184.4 L98.6 174.9 L101.7 165.4 L104.8 155.8 L107.9 146.3 L111.0 136.8 L114.1 128.1 L117.2 121.0 L120.3 115.5 L123.4 111.6 L126.5 109.3 L129.6 108.7 L132.7 109.7 L135.8 112.3 L138.9 116.5 L142.0 122.4 L145.1 129.8 L148.2 138.5 L151.3 148.4 L154.4 159.0 L157.5 170.2 L160.6 181.6 L163.7 193.0 L166.8 204.0 L169.9 214.5 L173.0 224.2 L176.1 232.7 L179.2 239.8 L182.3 245.4 L185.4 249.2 L188.5 251.2 L191.6 251.2 L194.7 249.3 L197.8 245.5 L200.9 239.9 L204.0 232.5 L207.1 223.6 L210.2 213.3 L213.3 202.0 L216.4 189.9 L219.5 177.2 L222.6 164.4 L225.7 151.7 L228.8 139.6 L231.9 128.2 L235.0 117.9 L238.1 109.0 L241.2 101.8 L244.3 96.4 L247.4 92.9 L250.5 91.6 L253.6 92.5 L256.7 95.5 L259.8 100.7 L262.9 107.8 L266.0 116.8 L269.1 127.5 L272.2 139.5 L275.3 152.6 L278.4 166.4 L281.5 180.7 L284.6 195.0 L287.7 209.0 L290.8 222.2 L293.9 234.5 L297.0 245.3 L300.1 254.5 L303.2 261.8 L306.3 266.9 L309.4 269.8 L312.5 270.2 L315.6 268.2 L318.7 263.8 L321.8 257.1 L324.9 248.2 L328.0 237.3 L331.1 224.8 L334.2 210.8 L337.3 195.7 L340.4 180.0 L343.5 164.0 L346.6 148.1 L349.7 132.8 L352.8 118.4 L355.9 105.3 L359.0 93.9 L362.1 84.5 L365.2 77.3 L368.3 72.7 L371.4 70.6 L374.5 71.3 L377.6 74.6 L380.7 80.7 L383.8 89.2 L386.9 100.2 L390.0 113.2 L393.1 127.9 L396.2 144.1 L399.3 161.3 L402.4 179.1 L405.5 197.0 L408.6 214.5 L411.7 231.3 L414.8 246.8 L417.9 260.7 L421.0 272.5 L424.1 282.0 L427.2 288.9 L430.3 292.9 L433.4 293.9 L436.5 291.9 L439.6 286.8 L442.7 278.9 L445.8 268.1 L448.9 254.9 L452.0 239.5 L455.1 222.3 L458.2 203.6 L461.3 184.1 L464.4 164.1 L467.5 144.2 L470.6 124.8 L473.7 106.6 L476.8 90.0 L479.9 75.4 L483.0 63.2 L486.1 53.9 L489.2 47.5 L492.3 44.4 L495.4 44.7 L498.5 48.4 L501.6 55.5 L504.7 65.7 L507.8 78.9 L510.9 94.8 L514.0 112.9" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 232.0 L83.1 226.4 L86.2 220.8 L89.3 215.2 L92.4 209.6 L95.5 204.0 L98.6 198.4 L101.7 192.8 L104.8 187.2 L107.9 181.6 L111.0 176.0 L114.1 170.7 L117.2 165.9 L120.3 161.7 L123.4 158.1 L126.5 155.0 L129.6 152.4 L132.7 150.5 L135.8 149.1 L138.9 148.2 L142.0 147.9 L145.1 148.2 L148.2 149.0 L151.3 150.2 L154.4 151.8 L157.5 153.8 L160.6 156.0 L163.7 158.5 L166.8 161.1 L169.9 163.8 L173.0 166.6 L176.1 169.4 L179.2 172.2 L182.3 174.8 L185.4 177.3 L188.5 179.6 L191.6 181.7 L194.7 183.6 L197.8 185.3 L200.9 186.6 L204.0 187.7 L207.1 188.5 L210.2 189.0 L213.3 189.3 L216.4 189.3 L219.5 189.0 L222.6 188.6 L225.7 187.9 L228.8 187.0 L231.9 186.0 L235.0 184.9 L238.1 183.7 L241.2 182.4 L244.3 181.1 L247.4 179.8 L250.5 178.5 L253.6 177.2 L256.7 176.0 L259.8 174.8 L262.9 173.8 L266.0 172.8 L269.1 172.0 L272.2 171.3 L275.3 170.7 L278.4 170.2 L281.5 169.9 L284.6 169.7 L287.7 169.7 L290.8 169.7 L293.9 169.9 L297.0 170.2 L300.1 170.5 L303.2 171.0 L306.3 171.5 L309.4 172.0 L312.5 172.6 L315.6 173.2 L318.7 173.9 L321.8 174.5 L324.9 175.1 L328.0 175.7 L331.1 176.3 L334.2 176.8 L337.3 177.3 L340.4 177.7 L343.5 178.1 L346.6 178.4 L349.7 178.6 L352.8 178.8 L355.9 178.9 L359.0 179.0 L362.1 179.0 L365.2 178.9 L368.3 178.8 L371.4 178.7 L374.5 178.5 L377.6 178.3 L380.7 178.0 L383.8 177.7 L386.9 177.5 L390.0 177.2 L393.1 176.9 L396.2 176.6 L399.3 176.3 L402.4 176.0 L405.5 175.7 L408.6 175.5 L411.7 175.3 L414.8 175.1 L417.9 174.9 L421.0 174.8 L424.1 174.7 L427.2 174.6 L430.3 174.6 L433.4 174.6 L436.5 174.6 L439.6 174.6 L442.7 174.7 L445.8 174.8 L448.9 174.9 L452.0 175.0 L455.1 175.1 L458.2 175.2 L461.3 175.4 L464.4 175.5 L467.5 175.7 L470.6 175.8 L473.7 175.9 L476.8 176.1 L479.9 176.2 L483.0 176.3 L486.1 176.4 L489.2 176.5 L492.3 176.5 L495.4 176.6 L498.5 176.6 L501.6 176.7 L504.7 176.7 L507.8 176.7 L510.9 176.7 L514.0 176.6" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 232.0 L83.1 230.3 L86.2 228.6 L89.3 227.0 L92.4 225.3 L95.5 223.6 L98.6 221.9 L101.7 220.2 L104.8 218.6 L107.9 216.9 L111.0 215.2 L114.1 213.5 L117.2 211.9 L120.3 210.4 L123.4 208.9 L126.5 207.4 L129.6 206.0 L132.7 204.7 L135.8 203.4 L138.9 202.1 L142.0 200.9 L145.1 199.8 L148.2 198.7 L151.3 197.6 L154.4 196.6 L157.5 195.6 L160.6 194.7 L163.7 193.8 L166.8 193.0 L169.9 192.2 L173.0 191.4 L176.1 190.7 L179.2 190.0 L182.3 189.3 L185.4 188.7 L188.5 188.1 L191.6 187.5 L194.7 187.0 L197.8 186.4 L200.9 185.9 L204.0 185.5 L207.1 185.0 L210.2 184.6 L213.3 184.2 L216.4 183.8 L219.5 183.4 L222.6 183.1 L225.7 182.7 L228.8 182.4 L231.9 182.1 L235.0 181.8 L238.1 181.5 L241.2 181.3 L244.3 181.0 L247.4 180.8 L250.5 180.5 L253.6 180.3 L256.7 180.1 L259.8 179.9 L262.9 179.7 L266.0 179.6 L269.1 179.4 L272.2 179.2 L275.3 179.1 L278.4 178.9 L281.5 178.8 L284.6 178.7 L287.7 178.5 L290.8 178.4 L293.9 178.3 L297.0 178.2 L300.1 178.1 L303.2 178.0 L306.3 177.9 L309.4 177.8 L312.5 177.7 L315.6 177.6 L318.7 177.5 L321.8 177.5 L324.9 177.4 L328.0 177.3 L331.1 177.3 L334.2 177.2 L337.3 177.2 L340.4 177.1 L343.5 177.0 L346.6 177.0 L349.7 176.9 L352.8 176.9 L355.9 176.9 L359.0 176.8 L362.1 176.8 L365.2 176.7 L368.3 176.7 L371.4 176.7 L374.5 176.6 L377.6 176.6 L380.7 176.6 L383.8 176.6 L386.9 176.5 L390.0 176.5 L393.1 176.5 L396.2 176.5 L399.3 176.4 L402.4 176.4 L405.5 176.4 L408.6 176.4 L411.7 176.4 L414.8 176.3 L417.9 176.3 L421.0 176.3 L424.1 176.3 L427.2 176.3 L430.3 176.3 L433.4 176.3 L436.5 176.2 L439.6 176.2 L442.7 176.2 L445.8 176.2 L448.9 176.2 L452.0 176.2 L455.1 176.2 L458.2 176.2 L461.3 176.2 L464.4 176.2 L467.5 176.1 L470.6 176.1 L473.7 176.1 L476.8 176.1 L479.9 176.1 L483.0 176.1 L486.1 176.1 L489.2 176.1 L492.3 176.1 L495.4 176.1 L498.5 176.1 L501.6 176.1 L504.7 176.1 L507.8 176.1 L510.9 176.1 L514.0 176.1" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="548" y="112" fill="#a9bfb2" font-size="15" font-weight="600">Gain × delay</text>
  <line x1="548" y1="136" x2="576" y2="136" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <text x="586" y="141" fill="#f0a173" font-size="15" font-weight="600">1.7 unstable</text>
  <line x1="548" y1="164" x2="576" y2="164" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <text x="586" y="169" fill="#eef3e2" font-size="15">1.0 rings</text>
  <line x1="548" y1="192" x2="576" y2="192" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <text x="586" y="197" fill="#e4eeb2" font-size="15">0.3 smooth</text>
  <text x="68" y="237" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="68" y="181" fill="#a9bfb2" font-size="14" text-anchor="end">1</text>
  <text x="68" y="125" fill="#a9bfb2" font-size="14" text-anchor="end">2</text>
  <text x="68" y="69" fill="#a9bfb2" font-size="14" text-anchor="end">3</text>
  <text x="80" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="204" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">4</text>
  <text x="328" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">8</text>
  <text x="452" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">12</text>
  <text x="302" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Time, in units of the delay T</text>
  <text x="30" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 170)">Output (setpoint = 1)</text>
</svg>
```

Delay enters a real loop from many places: the time a sensor takes to measure and filter, the time a camera frame takes to be processed, a radio link, the loop period of the microcontroller (holding each output for one period acts like a delay of about half a period), and the lag of the actuator. Add them all. The loop cannot respond faster than roughly $1/T$ however clever the controller.

### Worked example: a rover following a leader

A rover keeps a set distance behind a leader by commanding its own speed in proportion to the distance error: $v = K_p\,(x - x_{ref})$, where $x$ is the measured gap. The gap changes at rate $\dot x = -v$ when the leader is still, so the plant is an integrator. The ultrasonic sensor, its filter and the radio link add up to a delay of $T = 0.15\ \text{s}$. (a) Find the gain at which the rover surges back and forth for ever, and the period of the surge. (b) Choose a gain with a gain margin of 2 and find the closed-loop time constant the rover would have without delay. (c) What is gained by cutting the delay to 0.05 s?

(a) $K_{p,\max} = \pi/(2T) = \pi/0.30 = 10.5\ \text{s}^{-1}$. The period of the surge is $4T = 0.60\ \text{s}$.

(b) Gain margin 2 means half the limiting gain: $K_p = 5.2\ \text{s}^{-1}$. Without delay the loop would be $\dot x = -K_p(x - x_{ref})$, a first-order system with $\tau_{cl} = 1/K_p = 0.19\ \text{s}$. That is the fastest this rover can reasonably be made to respond, and it is close to the delay itself.

(c) With $T = 0.05\ \text{s}$ the limit rises to $\pi/0.10 = 31.4\ \text{s}^{-1}$, three times higher. For the same margin the rover can be three times stiffer and three times quicker. Reducing delay is usually worth more than any amount of tuning.

> [!real] The shower that is too hot, then too cold
> A shower with a long pipe between the mixer valve and the head is a feedback loop with delay, and you are the controller. The water feels cold, so you turn the valve towards hot. Nothing changes for a few seconds, so you turn it further. Then the first correction arrives, far too hot, and you swing back. The cure is the one in the worked example: make smaller corrections and wait at least one delay time before the next. You have lowered your gain.

> [!try] Find your own stability limit
> Balance a metre rule upright on your palm, watching the top. Now try with a 30 cm ruler, then a pencil. Your reaction delay is about 0.2 s. From [[robotics/modelling]] the fall time constant is $\sqrt{l/g}$: about 0.26 s for the metre rule (taking $l$ as two-thirds of its length) and far less for the pencil. When the time constant of the fall gets close to your delay, no amount of concentration will keep it up.

## Going deeper

**The general stability test.** For a characteristic polynomial of any order, the Routh-Hurwitz criterion gives conditions on the coefficients that guarantee every root has a negative real part, without solving for the roots. The second- and third-order conditions above are its first two cases. In practice engineers also plot the loop's gain and phase against frequency on logarithmic axes, a **Bode plot** (see [[electrical/ac-circuits]]), and read the gain and phase margins directly from it. Gains on such plots are quoted in decibels, $20\log_{10}(\text{gain})$, so a gain margin of 2 is 6 dB. The frequency-response argument in this lesson is a simplified form of the Nyquist stability criterion, which handles the awkward cases, such as plants that are unstable before the loop is closed, where "gain less than 1 at $\omega_{180}$" is not the whole story.

**How much gain before a delayed loop overshoots at all?** For $\dot y = -K_p\,y(t - T)$ try $y = e^{-at}$ with $a$ real and positive, a pure decay. Substituting gives $-a = -K_p e^{aT}$, or

$$(aT)\,e^{-aT} = K_p T$$

The function $x e^{-x}$ has its maximum, $1/e$, at $x = 1$. So a real, non-oscillating solution exists only if $K_p T \le 1/e = 0.368$. Between 0.368 and 1.571 the loop is stable but rings, and beyond 1.571 it is unstable. The usable range of gain is set almost entirely by the delay.

**Unstable plants need a minimum speed.** A balancing robot's plant has a pole at $+1/\tau$ with $\tau = \sqrt{l/g}$. The loop must act faster than the fall, so the loop gain must be large up to frequencies well above $1/\tau$. But delay limits the frequency at which the loop can have gain. The two requirements can only both be met if the delay is a small fraction of $\tau$. If it is not, the robot cannot be balanced by any controller. This kind of result, a hard limit that no tuning can beat, is one of the most useful things control theory gives a designer: it tells you when to stop tuning and change the hardware.

**Positive feedback on purpose.** If the fed-back signal is added instead of subtracted, a small deviation reinforces itself. That is disastrous in a regulator, but it is exactly what is wanted in an oscillator, where a loop is designed to have a gain of 1 and a phase shift of a whole cycle at one chosen frequency, and in a comparator with hysteresis, where positive feedback makes the output snap cleanly between two states instead of chattering.

## Explore it

```lab
title: How much gain can the loop take?
intro: A motor position loop with proportional gain. The plot shows the step response predicted by the simple second-order model; the gain margin shows how close the real loop, with its extra sensor lag, is to oscillating.
var Kp = 0.5 | 0.3..3 step 0.05 | Proportional gain | V/rad
var tau = 0.08 | 0.03..0.2 step 0.01 | Motor time constant | s
var tau2 = 0.02 | 0.005..0.05 step 0.005 | Sensor filter time constant | s
var t = 0.3 | 0..1.5 step 0.005 | Time | s
const K = 30
out Kv = Kp*K | Velocity constant | 1/s
out z = 1/(2*sqrt(Kv*tau)) | Damping ratio (simple model) |
out wn = sqrt(Kv/tau) | Natural frequency | rad/s
out wd = wn*sqrt(max(1-z^2, 0.0001)) | Ringing frequency | rad/s
out y = 1-exp(-z*wn*t)*(cos(wd*t)+z/sqrt(max(1-z^2, 0.0001))*sin(wd*t)) | Angle at this time (setpoint 1) |
out eramp = 1/Kv | Lag behind a 1 rad/s ramp | rad
out Kult = 1/tau+1/tau2 | Largest stable velocity constant | 1/s
out GM = Kult/Kv | Gain margin |
plot y vs t | Step response of the simple model
line target = 1 | Setpoint
try: Raise the gain until the gain margin falls to 2. What damping ratio does the simple model predict there, and what is the ramp lag? Now double the sensor filter time constant. Explain, using the phase-lag argument, why a slower filter forces you to use less gain. Finally, find a gain where the simple model shows a stable response but the gain margin is below 1. Which do you believe?
```

## Formulas to know

- $T = \dfrac{L}{1 + L},\quad L = CG$ :: closed-loop transfer function from setpoint to output in terms of the loop gain $L$
- $\tau_{cl} = \dfrac{\tau}{1 + K K_p}$ :: proportional feedback round a first-order plant makes it faster by the factor $1 + L_0$
- $\dfrac{\Delta T}{T} \approx \dfrac{1}{1 + L}\,\dfrac{\Delta G}{G}$ :: sensitivity: a fractional change in the plant is reduced by $1 + L$ in the closed loop
- $e_{ss} = \dfrac{r_0}{1 + L(0)}$ :: steady-state error to a constant setpoint; zero only if the loop contains an integrator
- $e_{ss} = \dfrac{R}{K_v}$ :: steady lag of a type 1 loop following a ramp of slope $R$
- $1 + L(s) = 0$ :: the characteristic equation; its roots are the closed-loop poles, and all must have negative real parts
- $a_1 a_2 > a_0 a_3$ :: extra condition for a third-order polynomial with positive coefficients to be stable; at equality it oscillates at $\omega = \sqrt{a_1/a_3}$
- $\zeta = \dfrac{1}{2\sqrt{K_p K \tau}}$ :: damping ratio of a motor position loop with proportional gain; more gain means less damping
- $K_{p,\max} = \dfrac{\pi}{2T}$ :: largest stable gain for an integrating plant with delay $T$; at the limit the period is $4T$

## Watch out

- Proportional control of a plant with no integrator always leaves a steady-state error. More gain shrinks it but never removes it.
- More gain is not more damping. In most loops raising the gain makes the response faster and less damped, and then unstable.
- "Negative feedback" describes the sign at low frequency. With enough phase lag the same loop feeds back in step with the error at some higher frequency.
- A model that is stable for every gain (first or second order) is telling you about the model, not the machine. Real loops always have extra lags and delay.
- Feedback cannot correct sensor errors, and it cannot deliver more than the actuator can supply. Check for saturation.
- Add up all the delays in the loop: sensor, filter, computation, communication and actuator. The total sets the limit.
- Phase lags add; gains multiply. Do not add gains or multiply phases.

## Check yourself

1. [mcq] Which of these is an open-loop system?
   - ( ) A room thermostat switching a heater
   - (x) A toaster that heats for a time set by a dial
   - ( ) A drone holding its altitude with a barometer
   - ( ) A cruise control holding 100 km/h
   > The toaster never measures the bread. The other three measure the output and act on the error.
2. [mcq] The proportional gain of a speed loop round a first-order motor is doubled. The steady-state error to a constant setpoint
   - ( ) is unchanged
   - ( ) falls to zero
   - (x) falls, but not to zero
   - ( ) doubles
   > $e_{ss} = r_0/(1 + K K_p)$. A larger $K_p$ makes it smaller, but it reaches zero only for infinite gain.
3. [mcq] A closed-loop system is stable if and only if
   - ( ) its loop gain is less than 1 at every frequency
   - ( ) all its poles are real
   - (x) all its poles have negative real parts
   - ( ) its characteristic equation has no complex roots
   > Each pole $p$ gives a term $e^{pt}$, which decays only if the real part of $p$ is negative. Complex poles are fine if they lie in the left half.
4. [mcq] Which loop has zero steady-state error to a constant setpoint with proportional control alone, and no disturbance?
   - ( ) Speed control of a DC motor
   - ( ) Temperature control of an oven
   - (x) Angle control of a DC motor
   - ( ) Speed control of a car
   > Angle is the integral of speed, so the plant contains an integrator and $L(0)$ is infinite. The others are type 0.
5. [mcq] A loop has a very high loop gain. Its speed sensor reads 2% higher than the true speed. The true speed settles
   - ( ) exactly at the setpoint, because the loop gain is high
   - ( ) about 2% above the setpoint
   - (x) about 2% below the setpoint
   - ( ) at a value that depends on the plant gain
   > The loop drives the measured value to the setpoint. If the measurement is 2% high, the true value is about 2% low. Feedback does not correct sensor errors.
6. [mcq] The total delay round a control loop is increased. The largest gain that keeps the loop stable
   - ( ) rises
   - ( ) is unchanged
   - (x) falls
   - ( ) becomes infinite
   > Delay adds phase lag $\omega T$, so the lag reaches 180° at a lower frequency, where the loop gain is higher. For an integrating plant $K_{p,\max} = \pi/(2T)$.
7. [mcq] A position loop is oscillating steadily with a period of 0.4 s. The cause is thought to be pure delay round an integrating loop. The total delay is about
   - ( ) 0.4 s
   - ( ) 0.2 s
   - (x) 0.1 s
   - ( ) 1.6 s
   > At the stability limit of a delayed integrating loop the period is $4T$, so $T \approx 0.4/4 = 0.1\ \text{s}$.
8. [num] A plant has steady-state gain 4 and time constant 2 s. It is controlled by a proportional controller of gain 6. Find the closed-loop time constant in seconds.
   = 0.08 ± 0.002 s | calc: 2/(1+4*6)
   > $L_0 = 24$, so $\tau_{cl} = 2/25 = 0.08\ \text{s}$.
9. [num] For the loop in the previous question the setpoint is 50. Find the steady-state output.
   = 48 ± 0.3 | calc: 50*24/25
   > $y = r\,L_0/(1 + L_0) = 50 \times 24/25 = 48$. The error is 2.
10. [num] A greenhouse heater raises the inside temperature by 8 K for each kilowatt. A proportional controller supplies 0.5 kW for each kelvin of error. The setpoint is 10 K above the outside temperature. Find the steady-state error in kelvin.
   = 2 ± 0.05 K | calc: 10/(1+8*0.5)
   > $L_0 = 8 \times 0.5 = 4$. $e_{ss} = 10/(1 + 4) = 2\ \text{K}$. The greenhouse sits 2 K below its setpoint.
11. [num] On a conveyor, a load torque slows the open-loop motor by 30 rad/s. The same motor is put in a speed loop with a steady-state loop gain of 14. By how many rad/s does the same load slow it now?
   = 2 ± 0.05 rad/s | calc: 30/(1+14)
   > Disturbances are divided by $1 + L_0 = 15$: $30/15 = 2\ \text{rad/s}$.
12. [num] A loop has loop gain 19. The plant gain rises by 10%. Use the sensitivity formula to estimate the percentage change in the closed-loop gain.
   = 0.5 ± 0.05 % | calc: 10/(1+19)
   > $\Delta T/T \approx (1/(1 + L))\,\Delta G/G = 10\%/20 = 0.5\%$. The exact figure is 0.46%.
13. [num] A motor with $K = 20\ \text{rad/s per volt}$ and $\tau = 0.05\ \text{s}$ is under proportional position control with $K_p = 0.8\ \text{V/rad}$. Find the damping ratio of the closed loop.
   = 0.559 ± 0.006 | calc: 1/(2*sqrt(0.8*20*0.05))
   > $\zeta = 1/(2\sqrt{K_p K\tau}) = 1/(2\sqrt{0.8}) = 0.559$.
14. [num] The loop in the previous question follows a setpoint that ramps at 2 rad/s. Find the steady-state lag in radians.
   = 0.125 ± 0.002 rad | calc: 2/(0.8*20)
   > $K_v = K_p K = 16\ \text{s}^{-1}$, so $e_{ss} = R/K_v = 2/16 = 0.125\ \text{rad}$.
15. [num] A robot arm joint is held by a proportional controller with gain 40 N m/rad. A 2 kg payload is held with the arm horizontal, 0.3 m from the joint. Take $g = 9.81\ \text{m/s}^2$ and ignore the arm's own weight. Find the steady-state droop in degrees.
   = 8.43 ± 0.1 degrees | calc: deg(2*9.81*0.3/40)
   > Gravity torque $= 2 \times 9.81 \times 0.3 = 5.89\ \text{N m}$. The controller must supply it: $K_p e = 5.89$, so $e = 0.147\ \text{rad} = 8.43°$.
16. [num] A loop has loop gain $L(s) = \dfrac{K}{s(0.5s + 1)(0.1s + 1)}$. Find the value of $K$ at which it becomes unstable.
   = 12 ± 0.1 | calc: 1/0.5+1/0.1
   > Characteristic equation: $0.05s^3 + 0.6s^2 + s + K = 0$. Stable while $a_1 a_2 > a_0 a_3$: $0.6 > 0.05K$, so $K < 12$.
17. [num] At the stability limit, find the period of oscillation of the loop in the previous question in seconds.
   = 1.405 ± 0.015 s | calc: 2*pi/sqrt(1/0.05)
   > $\omega = \sqrt{a_1/a_3} = \sqrt{1/0.05} = 4.47\ \text{rad/s}$. Period $= 2\pi/4.47 = 1.405\ \text{s}$.
18. [num] A drone holds its height by commanding a climb rate proportional to the height error, using a height measurement that is 0.08 s old. Treat the plant as a pure integrator. Find the largest stable gain in $\text{s}^{-1}$.
   = 19.6 ± 0.2 1/s | calc: pi/(2*0.08)
   > $K_{p,\max} = \pi/(2T) = \pi/0.16 = 19.6\ \text{s}^{-1}$. A practical design would use half of this or less.
19. [num] A loop consists of an integrator, a first-order lag with $\tau = 0.05\ \text{s}$ and a delay of 0.02 s. Find the total phase lag round these elements at $\omega = 20\ \text{rad/s}$, in degrees.
   = 157.9 ± 1 degrees | calc: 90+deg(atan(20*0.05))+deg(20*0.02)
   > Integrator: 90°. Lag: $\tan^{-1}(1) = 45°$. Delay: $\omega T = 0.4\ \text{rad} = 22.9°$. Total 157.9°, only 22° short of 180°.
20. [num] A car of mass 1500 kg has linearised drag coefficient 50 N s/m at its cruising speed. Find the smallest proportional gain, in N per m/s, for which a 5% gradient slows the car by no more than 1.0 m/s. Take $g = 9.81\ \text{m/s}^2$.
   = 686 ± 5 N s/m | calc: 1500*9.81*0.05/1.0-50
   > Disturbance force $= 1500 \times 9.81 \times 0.05 = 735.75\ \text{N}$. $\Delta v = d/(b + K_p) \le 1.0$ needs $b + K_p \ge 735.75$, so $K_p \ge 686\ \text{N s/m}$. The closed-loop time constant is then $1500/735.75 = 2.0\ \text{s}$.
21. [num] A motor with $K = 30\ \text{rad/s per volt}$ and $\tau = 0.08\ \text{s}$ is used in a position loop whose sensor filter has time constant 0.02 s. The gain is set to give a gain margin of exactly 4. What damping ratio does the simple second-order model (which ignores the filter) predict at this gain?
   = 0.447 ± 0.005 | calc: 1/(2*sqrt((1/0.08+1/0.02)/4*0.08))
   > Limit: $K_p K = 1/\tau + 1/\tau_2 = 12.5 + 50 = 62.5\ \text{s}^{-1}$. Gain margin 4 gives $K_p K = 15.625$. Then $\zeta = 1/(2\sqrt{15.625 \times 0.08}) = 1/(2\sqrt{1.25}) = 0.447$. The real loop, with the filter, will be a little less damped than this.
22. [open] Starting from the block diagram, derive the closed-loop relation $y = \dfrac{GC}{1 + GC}\,r + \dfrac{G}{1 + GC}\,d$ for a disturbance entering at the plant input. Use it to explain two benefits of a large loop gain and one thing a large loop gain cannot do.
   > $y = G(u + d)$ and $u = C(r - y)$. Substituting: $y = GCr - GCy + Gd$, so $(1 + GC)y = GCr + Gd$ and the result follows. Benefits: (1) as $L = GC$ becomes large, $y/r \to 1$, so the output follows the setpoint regardless of the exact plant (low sensitivity, $S = 1/(1 + L)$); (2) the disturbance term is divided by $1 + L$, so disturbances are rejected. Limits (any one): it cannot correct sensor errors, since the loop tracks the measurement; it cannot exceed actuator limits (saturation); and it cannot be raised without limit because of stability.
23. [open] A student's robot arm holds its position perfectly when empty but sags when it picks up a load, and sags less when the proportional gain is raised. Explain both observations, and explain why raising the gain further and further is not a good cure.
   > Unloaded: the plant from voltage (or torque) to angle contains an integrator, so the loop is type 1 and holds any constant angle with zero error and zero controller output. Loaded: gravity is a disturbance torque that enters before the plant's integrator. To hold it the controller must supply an equal torque, and a proportional controller supplies $K_p e$, so $e_{ss} = \tau_g/K_p$: non-zero, and inversely proportional to gain. Raising $K_p$ reduces damping ($\zeta = 1/(2\sqrt{K_pK\tau})$), and with any extra lag or delay the loop reaches its stability limit, so the arm rings or oscillates. The proper cure is an integrator in the controller (integral action), or feeding forward the known gravity torque.
24. [open] A line-following robot uses a camera whose image processing takes 80 ms. It follows the line well at low gain, but when the gain is raised it weaves from side to side, faster and wider, until it loses the line. Explain why in terms of phase lag and loop gain, estimate the period of the weave near the limit, and suggest three changes ranked by how much they would help.
   > The loop from steering to lateral error contains integration (heading and position accumulate) plus the 80 ms delay. Delay adds phase lag $\omega T$ that grows with frequency, so at some frequency the total lag reaches 180° and the correction arrives in step with the error. Raising the gain raises the loop gain at that frequency above 1, so the oscillation grows. For an integrator with delay, the period at the limit is about $4T \approx 0.3\ \text{s}$ (longer in practice because of other lags). Changes: (1) cut the delay: faster sensor (reflectance array instead of camera), smaller image, faster loop; this raises the limit in proportion. (2) Lower the gain to restore a margin of 2 or more, accepting slower correction, or drive slower so less gain is needed. (3) Add phase lead (derivative action, see the PID lesson) to cancel some of the lag. A full answer notes that tuning cannot beat the delay limit.

## Key terms

- **Open loop**: control that sets its output from the command alone, without measuring the result.
- **Closed loop**: control that measures the output and acts on the difference from the setpoint.
- **Setpoint**: the value the output is meant to have; also called the reference.
- **Error**: setpoint minus measured output.
- **Loop gain**: the product $L$ of all the transfer functions round the loop.
- **Sensitivity**: the factor $1/(1 + L)$ by which feedback reduces the effect of plant changes and disturbances.
- **Steady-state error**: the error that remains when all transients have died away.
- **System type**: the number of integrators in the loop; type 1 or higher gives zero error to a constant setpoint.
- **Characteristic equation**: $1 + L(s) = 0$, whose roots are the closed-loop poles.
- **Stable**: returning to rest after a disturbance; all poles have negative real parts.
- **Phase lag**: the amount by which a sine wave is delayed in passing through a system, as a fraction of a cycle in degrees or radians.
- **Gain margin**: the factor by which the loop gain can be raised before the loop becomes unstable.
- **Phase margin**: how far the loop's phase lag is short of 180° at the frequency where the loop gain is 1.
- **Time delay**: a lag in which the output is an exact copy of the input, $T$ seconds late; also called dead time or latency.
- **Saturation**: the actuator reaching its limit, so that it no longer responds to the control signal.
