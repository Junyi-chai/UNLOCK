---
id: modelling
title: Modelling dynamic systems: first- and second-order responses
stage: Dynamics and control
minutes: 80
summary: Turn a motor, a heater or a wobbling arm into a differential equation, then predict how fast it responds, how far it overshoots and how long it takes to settle.
real: Why a 3D printer leaves ripples after every sharp corner
keywords: model, modelling, dynamic system, differential equation, first order, second order, time constant, tau, step response, damping ratio, natural frequency, overshoot, settling time, rise time, ringing, transfer function, block diagram, linearisation, linearise, pole, how fast does my motor respond, my robot is slow to react, my arm wobbles after it stops, my printer leaves ripples, why does it keep bouncing, how long to heat up, simulate my robot
builds: line follower, self-balancing robot, robot arm, drone, cnc plotter, 3d printer, camera gimbal, automatic greenhouse, cruise control, temperature controller, rover, motor test rig
prereq: none
---

## First look

Switch on a soldering iron and it does not jump to 350 °C. Tell a motor to spin and it takes a moment to get up to speed. Stop a robot arm suddenly and its tip keeps shaking for a while. Real machines have memory: what they do now depends on what was done to them a moment ago. A system like that is called *dynamic*, and before you can control one you have to be able to predict it.

This lesson gives you the two models that cover most of what you will build: the first-order system, which creeps towards its final value, and the second-order system, which can overshoot and ring. By the end you will be able to write the differential equation for a real device, read its time constant, damping ratio and natural frequency from a test, draw it as a block diagram, and replace a curved law with a straight-line one that is good enough near the point where you operate.

## What a model is, and what it leaves out

A **model** is a set of equations that predicts the output of a system from its input. The **input** $u(t)$ is what you command: a voltage, a heater power, a force. The **output** $y(t)$ is what you care about: a speed, a temperature, a position. A **dynamic** model is one where the output depends on the history of the input, not only on its present value. Mathematically that means the model is a differential equation: it relates $y$, its rates of change and $u$.

Every model in this lesson is built by the same three steps.

1. Choose what stores something. A spinning rotor stores kinetic energy. A hot block stores thermal energy. A spring stores elastic energy. Each independent store gives one first derivative in the model.
2. Write a balance for each store: rate of change of what is stored = what flows in − what flows out. This is Newton's second law for a mass, the energy balance for a hot block, and so on.
3. Write down how the flows depend on the variables: friction on speed, heat loss on temperature difference, spring force on stretch.

The number of independent energy stores is the **order** of the system. One store gives a first-order model. Two stores that can pass energy back and forth, such as a mass and a spring, give a second-order model.

All the models here make the same simplifications, and you should say so whenever you use one:

- **Lumped parameters.** A block has one temperature, a shaft has one speed. We ignore variation inside the part.
- **Linearity.** Flows are proportional to the variables. Twice the input gives twice the output.
- **Constant parameters.** Mass, resistance and friction do not change with time.

None of these is exactly true. The test of a model is whether it predicts well enough to design with, and you find that out by comparing it with a measurement.

> [!key] Linear means you can add
> For a linear model, the response to two inputs added together is the sum of the responses to each alone. This is called superposition. It is the reason one test, the step response, tells you almost everything.

## First-order systems: one store, one time constant

Take a small aluminium heater block, like the hot end of a 3D printer. Let its temperature be $T$, the room temperature $T_a$, the heater power $P$, the thermal capacity of the block $C$ (in J/K, the mass times the specific heat capacity) and the heat loss to the room $G\,(T - T_a)$, where $G$ is a thermal conductance in W/K. The energy balance for the block is

$$C\,\frac{dT}{dt} = P - G\,(T - T_a)$$

Write $y = T - T_a$ for the temperature rise and divide by $G$:

$$\frac{C}{G}\,\frac{dy}{dt} + y = \frac{1}{G}\,P$$

Every first-order linear system can be put into this same **standard form**:

$$\tau\,\frac{dy}{dt} + y = K\,u$$

Here $\tau$ (tau) is the **time constant**, in seconds, and $K$ is the **steady-state gain** (also called DC gain), the ratio of output to input once everything has stopped changing. For the heater block $\tau = C/G$ and $K = 1/G$. You can check that $K$ really is the final ratio: when nothing changes, $dy/dt = 0$ and the equation reads $y = K u$.

### The step response

A **step** is an input that jumps from zero to a constant value $u_0$ at $t = 0$ and stays there. It is the standard test because it is easy to apply: switch something on. Let the system start at rest, $y(0) = 0$. For $t > 0$ the equation is

$$\tau\,\frac{dy}{dt} = K u_0 - y$$

This is separable, as in [[foundations/integrals]]. Put everything containing $y$ on one side and integrate from the start to time $t$:

$$\int_0^{y}\frac{dy'}{K u_0 - y'} = \int_0^{t}\frac{dt'}{\tau} \quad\Rightarrow\quad -\ln\!\left(\frac{K u_0 - y}{K u_0}\right) = \frac{t}{\tau}$$

Take the exponential of both sides and rearrange:

$$y(t) = K u_0\left(1 - e^{-t/\tau}\right)$$

The output rises quickly at first, then more and more slowly, and approaches $K u_0$ without ever overshooting it. Three facts about this curve are worth knowing by heart.

- After one time constant, $y = K u_0 (1 - e^{-1}) = 0.632\,K u_0$. The output has covered 63% of the distance to its final value.
- After $3\tau$ it has covered 95%, after $4\tau$ 98% and after $5\tau$ 99%. Engineers usually say a first-order system has **settled** after $4\tau$.
- The initial slope is $\dot y(0) = K u_0/\tau$. If the output kept rising at that rate it would reach the final value in exactly one time constant.

The dot in $\dot y$ means "rate of change with time", $dy/dt$. Two dots mean the second derivative.

```figure
caption: The step response of any first-order system. After one time constant it has covered 63% of the way; the tangent at the start reaches the final value at $t = \tau$.
<svg viewBox="0 0 720 360">
  <line x1="80" y1="300" x2="694" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="300" x2="80" y2="44" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="80" x2="694" y2="80" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="80" y1="300" x2="200" y2="80" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="7 6" stroke-linecap="round"/>
  <line x1="200" y1="300" x2="200" y2="80" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 6"/>
  <path d="M80.0 300.0 L95.0 274.1 L110.0 251.3 L125.0 231.2 L140.0 213.4 L155.0 197.8 L170.0 183.9 L185.0 171.7 L200.0 160.9 L215.0 151.4 L230.0 143.0 L245.0 135.6 L260.0 129.1 L275.0 123.3 L290.0 118.2 L305.0 113.7 L320.0 109.8 L335.0 106.3 L350.0 103.2 L365.0 100.5 L380.0 98.1 L395.0 95.9 L410.0 94.1 L425.0 92.4 L440.0 91.0 L455.0 89.7 L470.0 88.5 L485.0 87.5 L500.0 86.6 L515.0 85.9 L530.0 85.2 L545.0 84.6 L560.0 84.0 L575.0 83.6 L590.0 83.1 L605.0 82.8 L620.0 82.4 L635.0 82.2 L650.0 81.9 L665.0 81.7 L680.0 81.5" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="200" cy="160.9" r="6" fill="#e4eeb2"/>
  <circle cx="320" cy="109.8" r="5" fill="#e4eeb2"/>
  <circle cx="440" cy="91" r="5" fill="#e4eeb2"/>
  <circle cx="560" cy="84" r="5" fill="#e4eeb2"/>
  <text x="212" y="184" fill="#e4eeb2" font-size="16" font-weight="600">63%</text>
  <text x="328" y="134" fill="#eef3e2" font-size="15">86%</text>
  <text x="448" y="116" fill="#eef3e2" font-size="15">95%</text>
  <text x="568" y="109" fill="#eef3e2" font-size="15">98%</text>
  <text x="690" y="66" fill="#a9bfb2" font-size="14" text-anchor="end">Final value K u₀</text>
  <text x="214" y="62" fill="#f0a173" font-size="14" font-weight="600">Tangent at t = 0</text>
  <text x="80" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="200" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">τ</text>
  <text x="320" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">2τ</text>
  <text x="440" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">3τ</text>
  <text x="560" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">4τ</text>
  <text x="680" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">5τ</text>
  <text x="380" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Time</text>
  <text x="40" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 180)">Output y</text>
</svg>
```

If the system does not start from zero, the same shape applies to the gap that remains. With initial value $y_0$ and final value $y_\infty$,

$$y(t) = y_\infty + (y_0 - y_\infty)\,e^{-t/\tau}$$

The gap to the final value shrinks by the factor $e^{-t/\tau}$, whatever the starting point.

### Worked example: heating a printer hot end

A hot-end heater block is 12 g of aluminium (specific heat capacity 900 J/(kg K)). Its heater delivers 40 W. Heat leaks to the 20 °C room with conductance $G = 0.16\ \text{W/K}$. Find the time constant, the temperature it would finally reach at full power, and the time to reach 200 °C.

Thermal capacity: $C = 0.012 \times 900 = 10.8\ \text{J/K}$.

Time constant: $\tau = C/G = 10.8/0.16 = 67.5\ \text{s}$.

Final temperature rise: $K u_0 = P/G = 40/0.16 = 250\ \text{K}$, so the block would settle at 270 °C.

To reach 200 °C the rise must be 180 K. Solve $180 = 250\,(1 - e^{-t/\tau})$:

$$t = -\tau \ln\!\left(1 - \frac{180}{250}\right) = -67.5 \times \ln(0.28) = 85.9\ \text{s}$$

Check with the initial slope: $P/C = 40/10.8 = 3.7\ \text{K/s}$. At that rate 180 K would take 49 s, so 86 s on a curve that flattens is believable. Notice that left on full power the block would not stop at 200 °C. Holding it there needs a controller, which is where [[robotics/pid]] comes in.

### Worked example: finding a motor's model from one test

A geared DC motor is at rest. At $t = 0$ a 6 V step is applied. An encoder shows the speed is 81 rad/s at $t = 0.05\ \text{s}$ and it finally settles at 180 rad/s. Find $K$ and $\tau$, then predict the speed 0.1 s after a 9 V step.

Gain: $K = 180/6 = 30\ \text{rad/s per volt}$.

At 0.05 s the motor has covered $81/180 = 0.45$ of the way, so $1 - e^{-0.05/\tau} = 0.45$:

$$\tau = \frac{-0.05}{\ln(1 - 0.45)} = \frac{-0.05}{-0.598} = 0.0836\ \text{s}$$

For a 9 V step the final speed is $30 \times 9 = 270\ \text{rad/s}$. At $t = 0.1\ \text{s}$:

$$\omega = 270\left(1 - e^{-0.1/0.0836}\right) = 270 \times 0.698 = 188\ \text{rad/s}$$

One test at one voltage has given a model that predicts the response to any voltage. That is the pay-off from linearity. The motor will be within 5% of any new speed after $3\tau = 0.25\ \text{s}$.

> [!real] Why a kettle and a power station have the same curve
> The cooling of a cup of tea, the charging of a camera flash capacitor, the speed of a ship after the engines are set to a new power and the concentration of a drug in the blood after a dose all follow $1 - e^{-t/\tau}$ or $e^{-t/\tau}$. The time constants range from microseconds in a circuit to many minutes for a large ship. Pharmacists quote the same idea as a half-life, which is $\tau \ln 2 = 0.693\,\tau$.

## A model you will use: the DC motor

The motor is the most common thing a robot builder has to model, and it shows how an electrical and a mechanical equation combine. Let $V$ be the applied voltage, $i$ the current, $R$ the winding resistance, $\omega$ the shaft speed, $J$ the moment of inertia of everything that turns, and $b$ a viscous friction coefficient (friction torque $= b\,\omega$). A DC motor has one constant $K$ that appears twice: the torque is $K i$ and the back-EMF (the voltage the spinning motor generates against the supply) is $K\omega$. See [[electrical/electric-machines]] for where that comes from.

Electrical side, ignoring the small inductance of the winding (Kirchhoff's voltage law from [[foundations/circuits]]):

$$V = iR + K\omega \quad\Rightarrow\quad i = \frac{V - K\omega}{R}$$

Mechanical side (Newton's second law for rotation, from [[foundations/rotation]]):

$$J\,\frac{d\omega}{dt} = K i - b\,\omega$$

Substitute the current into the torque balance and collect the $\omega$ terms:

$$J\,\frac{d\omega}{dt} + \left(\frac{K^2}{R} + b\right)\omega = \frac{K}{R}\,V$$

Divide through by the bracket to reach standard form. The motor is a first-order system with

$$\tau_m = \frac{JR}{K^2 + bR}, \qquad K_m = \frac{K}{K^2 + bR}$$

The term $K^2/R$ acts exactly like extra friction. It is electrical damping: as the motor speeds up, back-EMF cuts the current and so cuts the torque.

### Worked example: time constant of a small gearmotor

A motor has $R = 2.5\ \Omega$, $K = 0.02\ \text{N m/A}$, total inertia $J = 6 \times 10^{-6}\ \text{kg m}^2$ and friction $b = 2 \times 10^{-5}\ \text{N m s/rad}$. Find its time constant, its speed on 6 V and the steady current.

$$K^2 + bR = 4.0 \times 10^{-4} + 0.5 \times 10^{-4} = 4.5 \times 10^{-4}$$

$$\tau_m = \frac{6 \times 10^{-6} \times 2.5}{4.5 \times 10^{-4}} = 0.0333\ \text{s}, \qquad K_m = \frac{0.02}{4.5 \times 10^{-4}} = 44.4\ \text{rad/s per volt}$$

On 6 V the speed settles at $44.4 \times 6 = 267\ \text{rad/s}$, which is 2550 rev/min. The steady current is $i = (6 - 0.02 \times 267)/2.5 = 0.27\ \text{A}$. Check: motor torque $K i = 0.0053\ \text{N m}$ equals friction torque $b\,\omega = 2 \times 10^{-5} \times 267 = 0.0053\ \text{N m}$. At the instant of switch-on the speed is zero, so the current is $6/2.5 = 2.4\ \text{A}$, nine times the running current. Your driver and battery must survive that.

Without friction the answers would be $\tau_m = JR/K^2 = 37.5\ \text{ms}$ and 300 rad/s, so electrical damping is doing most of the work here.

```figure
caption: The DC motor as a block diagram. Back-EMF is a feedback path inside the motor itself: speed reduces the voltage that drives the current.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="af" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path class="flow" d="M28 125 L92 125" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="110" cy="125" r="16" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M126 125 L168 125" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="170" y="98" width="84" height="54" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M254 125 L308 125" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="310" y="98" width="64" height="54" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M374 125 L448 125" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="450" y="98" width="120" height="54" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M570 125 L694 125" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#ar)"/>
  <circle cx="620" cy="125" r="4.5" fill="#eef3e2"/>
  <path class="flow" d="M620 125 L620 232 L406 232" fill="none" stroke="#f0a173" stroke-width="2.5" marker-end="url(#af)"/>
  <rect x="340" y="205" width="64" height="54" rx="6" fill="#2f6b54" stroke="#f0a173" stroke-width="2.5"/>
  <path class="flow" d="M340 232 L110 232 L110 144" fill="none" stroke="#f0a173" stroke-width="2.5" marker-end="url(#af)"/>
  <text x="212" y="131" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">1/R</text>
  <text x="342" y="131" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">K</text>
  <text x="510" y="131" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">1/(Js + b)</text>
  <text x="372" y="238" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">K</text>
  <text x="56" y="100" fill="#eef3e2" font-size="15" text-anchor="middle">Voltage V</text>
  <text x="281" y="84" fill="#a9bfb2" font-size="14" text-anchor="middle">current i</text>
  <text x="411" y="84" fill="#a9bfb2" font-size="14" text-anchor="middle">torque</text>
  <text x="650" y="108" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Speed ω</text>
  <text x="222" y="218" fill="#f0a173" font-size="14" text-anchor="middle">back-EMF Kω</text>
  <text x="84" y="148" fill="#eef3e2" font-size="16">+</text>
  <text x="124" y="166" fill="#f0a173" font-size="18">−</text>
</svg>
```

## Second-order systems: two stores that trade energy

Now take a mass $m$ on a spring of stiffness $k$ with a damper of coefficient $c$, pushed by a force $F$. Let $x$ be the displacement from rest. The spring pulls back with $kx$ and the damper resists with $c\dot x$. Newton's second law gives

$$m\ddot x + c\dot x + kx = F$$

The mass stores kinetic energy and the spring stores elastic energy. They can pass energy to each other, which is what makes oscillation possible. The damper only removes energy. This one equation describes a car on its suspension, a print head on a stretchy belt, a camera on a flexible mount, a robot link with a springy gearbox, and (with different letters) an inductor, capacitor and resistor in a loop, as in [[electrical/transients]].

Divide by $m$ and define two new parameters:

$$\omega_n = \sqrt{\frac{k}{m}}, \qquad \zeta = \frac{c}{2\sqrt{km}}$$

Then the equation takes the **standard second-order form**:

$$\ddot y + 2\zeta\omega_n\,\dot y + \omega_n^2\,y = K\omega_n^2\,u$$

where $y = x$, $u = F$ and $K = 1/k$. The **natural frequency** $\omega_n$ (rad/s) is the rate at which the system would oscillate with no damping at all. The **damping ratio** $\zeta$ (zeta, no unit) says how strongly the oscillation is damped. Together with the gain $K$ they describe the system completely.

### Solving it

First find how the system behaves when left alone ($u = 0$). Try a solution of the form $y = e^{st}$, where $s$ is a constant to be found. Each differentiation multiplies by $s$, so the equation becomes

$$\left(s^2 + 2\zeta\omega_n s + \omega_n^2\right)e^{st} = 0$$

The exponential is never zero, so the bracket must be. This is the **characteristic equation**, and the quadratic formula gives its two roots:

$$s = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$$

What happens depends on the sign under the square root.

| Damping ratio | Roots | Name | Behaviour when disturbed |
|---|---|---|---|
| $\zeta > 1$ | two negative real numbers | overdamped | two decaying exponentials, no oscillation |
| $\zeta = 1$ | one repeated negative real number | critically damped | fastest return with no overshoot |
| $0 < \zeta < 1$ | a complex pair | underdamped | a decaying oscillation |
| $\zeta = 0$ | purely imaginary pair | undamped | oscillates for ever at $\omega_n$ |

In the underdamped case the square root is of a negative number. Write $j = \sqrt{-1}$ (engineers use $j$ because $i$ means current). The roots are

$$s = -\sigma \pm j\omega_d, \qquad \sigma = \zeta\omega_n, \qquad \omega_d = \omega_n\sqrt{1 - \zeta^2}$$

Euler's formula, $e^{j\theta} = \cos\theta + j\sin\theta$, turns the pair $e^{(-\sigma \pm j\omega_d)t}$ into real functions: $e^{-\sigma t}\cos\omega_d t$ and $e^{-\sigma t}\sin\omega_d t$. You can check by substitution that both satisfy the equation. So the real part of the root, $-\sigma$, sets how fast the motion dies away, and the imaginary part, $\omega_d$, the **damped natural frequency**, sets how fast it oscillates.

For a unit step ($u = 1$ for $t > 0$) the output must end at $K$, so the solution is $K$ plus a combination of the two decaying terms. Starting from rest, $y(0) = 0$ and $\dot y(0) = 0$ fix the two constants, and the result is

$$y(t) = K\left[1 - e^{-\zeta\omega_n t}\left(\cos\omega_d t + \frac{\zeta}{\sqrt{1 - \zeta^2}}\,\sin\omega_d t\right)\right]$$

```figure
caption: Unit step responses of second-order systems with the same natural frequency. Less damping gives a faster first rise but more overshoot and a longer ring.
<svg viewBox="0 0 720 380">
  <line x1="80" y1="320" x2="694" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="320" x2="80" y2="44" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="170" x2="694" y2="170" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M80.0 320.0 L92.0 315.3 L104.0 306.4 L116.0 296.6 L128.0 287.0 L140.0 278.1 L152.0 269.8 L164.0 262.1 L176.0 254.9 L188.0 248.4 L200.0 242.3 L212.0 236.7 L224.0 231.6 L236.0 226.8 L248.0 222.4 L260.0 218.4 L272.0 214.7 L284.0 211.2 L296.0 208.0 L308.0 205.1 L320.0 202.4 L332.0 199.9 L344.0 197.6 L356.0 195.4 L368.0 193.5 L380.0 191.7 L392.0 190.0 L404.0 188.4 L416.0 187.0 L428.0 185.7 L440.0 184.5 L452.0 183.4 L464.0 182.3 L476.0 181.4 L488.0 180.5 L500.0 179.7 L512.0 178.9 L524.0 178.3 L536.0 177.6 L548.0 177.0 L560.0 176.5 L572.0 176.0 L584.0 175.5 L596.0 175.1 L608.0 174.7 L620.0 174.3 L632.0 174.0 L644.0 173.7 L656.0 173.4 L668.0 173.1 L680.0 172.9" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 320.0 L92.0 314.5 L104.0 301.7 L116.0 285.9 L128.0 269.4 L140.0 253.7 L152.0 239.4 L164.0 226.9 L176.0 216.3 L188.0 207.3 L200.0 199.9 L212.0 193.8 L224.0 188.9 L236.0 184.9 L248.0 181.7 L260.0 179.2 L272.0 177.2 L284.0 175.6 L296.0 174.3 L308.0 173.4 L320.0 172.6 L332.0 172.0 L344.0 171.6 L356.0 171.2 L368.0 170.9 L380.0 170.7 L392.0 170.5 L404.0 170.4 L416.0 170.3 L428.0 170.2 L440.0 170.2 L452.0 170.1 L464.0 170.1 L476.0 170.1 L488.0 170.1 L500.0 170.0 L512.0 170.0 L524.0 170.0 L536.0 170.0 L548.0 170.0 L560.0 170.0 L572.0 170.0 L584.0 170.0 L596.0 170.0 L608.0 170.0 L620.0 170.0 L632.0 170.0 L644.0 170.0 L656.0 170.0 L668.0 170.0 L680.0 170.0" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 320.0 L90.0 315.7 L100.0 304.3 L110.0 288.1 L120.0 269.0 L130.0 248.6 L140.0 228.4 L150.0 209.5 L160.0 192.6 L170.0 178.2 L180.0 166.5 L190.0 157.6 L200.0 151.3 L210.0 147.5 L220.0 145.8 L230.0 145.7 L240.0 147.0 L250.0 149.3 L260.0 152.2 L270.0 155.5 L280.0 158.8 L290.0 162.0 L300.0 165.0 L310.0 167.5 L320.0 169.7 L330.0 171.3 L340.0 172.6 L350.0 173.4 L360.0 173.8 L370.0 174.0 L380.0 173.9 L390.0 173.6 L400.0 173.1 L410.0 172.6 L420.0 172.1 L430.0 171.6 L440.0 171.1 L450.0 170.6 L460.0 170.2 L470.0 169.9 L480.0 169.7 L490.0 169.5 L500.0 169.4 L510.0 169.4 L520.0 169.4 L530.0 169.4 L540.0 169.4 L550.0 169.5 L560.0 169.6 L570.0 169.7 L580.0 169.8 L590.0 169.9 L600.0 169.9 L610.0 170.0 L620.0 170.0 L630.0 170.1 L640.0 170.1 L650.0 170.1 L660.0 170.1 L670.0 170.1 L680.0 170.1" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 320.0 L88.0 317.1 L96.0 308.8 L104.0 295.8 L112.0 278.9 L120.0 259.2 L128.0 237.6 L136.0 215.1 L144.0 192.6 L152.0 170.9 L160.0 150.9 L168.0 133.1 L176.0 118.1 L184.0 106.3 L192.0 97.8 L200.0 92.7 L208.0 91.0 L216.0 92.4 L224.0 96.7 L232.0 103.5 L240.0 112.3 L248.0 122.7 L256.0 134.0 L264.0 145.9 L272.0 157.7 L280.0 169.2 L288.0 179.8 L296.0 189.1 L304.0 197.1 L312.0 203.4 L320.0 207.9 L328.0 210.6 L336.0 211.6 L344.0 210.9 L352.0 208.7 L360.0 205.1 L368.0 200.5 L376.0 195.1 L384.0 189.2 L392.0 182.9 L400.0 176.7 L408.0 170.6 L416.0 165.0 L424.0 160.1 L432.0 155.9 L440.0 152.5 L448.0 150.1 L456.0 148.6 L464.0 148.1 L472.0 148.4 L480.0 149.6 L488.0 151.4 L496.0 153.8 L504.0 156.7 L512.0 159.8 L520.0 163.1 L528.0 166.4 L536.0 169.6 L544.0 172.5 L552.0 175.2 L560.0 177.4 L568.0 179.2 L576.0 180.4 L584.0 181.2 L592.0 181.5 L600.0 181.4 L608.0 180.8 L616.0 179.8 L624.0 178.6 L632.0 177.1 L640.0 175.4 L648.0 173.7 L656.0 172.0 L664.0 170.3 L672.0 168.7 L680.0 167.3" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="208" cy="91" r="5" fill="#e4eeb2"/>
  <text x="222" y="80" fill="#e4eeb2" font-size="15" font-weight="600">53% overshoot</text>
  <line x1="436" y1="228" x2="470" y2="228" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <text x="482" y="233" fill="#e4eeb2" font-size="15" font-weight="600">ζ = 0.2 underdamped</text>
  <line x1="436" y1="252" x2="470" y2="252" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <text x="482" y="257" fill="#eef3e2" font-size="15">ζ = 0.5 underdamped</text>
  <line x1="436" y1="276" x2="470" y2="276" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <text x="482" y="281" fill="#a9bfb2" font-size="15">ζ = 1 critically damped</text>
  <line x1="436" y1="300" x2="470" y2="300" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <text x="482" y="305" fill="#f0a173" font-size="15">ζ = 2 overdamped</text>
  <text x="68" y="325" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="68" y="250" fill="#a9bfb2" font-size="14" text-anchor="end">0.5</text>
  <text x="68" y="175" fill="#a9bfb2" font-size="14" text-anchor="end">1.0</text>
  <text x="68" y="100" fill="#a9bfb2" font-size="14" text-anchor="end">1.5</text>
  <text x="80" y="342" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="280" y="342" fill="#a9bfb2" font-size="14" text-anchor="middle">5</text>
  <text x="480" y="342" fill="#a9bfb2" font-size="14" text-anchor="middle">10</text>
  <text x="680" y="342" fill="#a9bfb2" font-size="14" text-anchor="middle">15</text>
  <text x="380" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Scaled time ωₙt</text>
  <text x="30" y="182" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 182)">Output y / K</text>
</svg>
```

## Reading a step response: overshoot, peak time, settling time

Four numbers describe an underdamped step response, and each can be derived from the formula above.

**Peak time.** Differentiate $y(t)$. After the product rule and some cancelling, only one term survives:

$$\dot y(t) = \frac{K\omega_n}{\sqrt{1 - \zeta^2}}\,e^{-\zeta\omega_n t}\,\sin\omega_d t$$

The output is at a peak or a trough whenever $\dot y = 0$, that is when $\sin\omega_d t = 0$. The first time after the start is $\omega_d t = \pi$:

$$t_p = \frac{\pi}{\omega_d} = \frac{\pi}{\omega_n\sqrt{1 - \zeta^2}}$$

**Overshoot.** Put $t_p$ into $y(t)$. At that instant $\cos\omega_d t = -1$ and $\sin\omega_d t = 0$, so $y(t_p) = K\,(1 + e^{-\zeta\omega_n t_p})$. The fraction by which the output passes its final value is the **overshoot**:

$$M_p = e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$$

Overshoot depends only on the damping ratio. That makes it the easiest way to measure $\zeta$ from a recording.

| $\zeta$ | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.6 | 0.7 | 0.8 |
|---|---|---|---|---|---|---|---|---|
| Overshoot | 73% | 53% | 37% | 25% | 16% | 9.5% | 4.6% | 1.5% |

**Settling time.** The oscillation is trapped inside the envelope $1 \pm e^{-\zeta\omega_n t}$. The envelope falls to 2% when $\zeta\omega_n t = \ln 50 = 3.9$, so the time to stay within 2% of the final value is close to

$$t_s \approx \frac{4}{\zeta\omega_n}$$

This is four time constants of the envelope, the same rule as for a first-order system with $\tau = 1/(\zeta\omega_n)$.

**Rise time.** The time to go from 10% to 90% of the final value is roughly $t_r \approx 1.8/\omega_n$ for $\zeta$ near 0.5. It is set mainly by $\omega_n$.

So $\omega_n$ sets the speed, $\zeta$ sets the shape. A value of $\zeta$ near 0.7 is a common design target: about 5% overshoot and close to the shortest settling time.

### Worked example: ringing in a 3D printer

A print head of mass 0.4 kg is driven through a toothed belt that acts as a spring of stiffness 60 000 N/m. Friction in the bearings gives damping $c = 40\ \text{N s/m}$. The head is printing at 100 mm/s when it turns a sharp corner, which acts like a step. Describe the ripples left on the print.

$$\omega_n = \sqrt{\frac{60\,000}{0.4}} = 387\ \text{rad/s}, \qquad \zeta = \frac{40}{2\sqrt{60\,000 \times 0.4}} = 0.129$$

The system is lightly damped. Damped frequency: $\omega_d = 387\sqrt{1 - 0.129^2} = 384\ \text{rad/s}$, which is $384/2\pi = 61.1\ \text{Hz}$.

Overshoot: $M_p = e^{-\pi \times 0.129/\sqrt{1 - 0.129^2}} = 0.66$. The first swing overshoots by 66% of the step.

Settling time: $t_s = 4/(0.129 \times 387) = 0.080\ \text{s}$, which is $0.080 \times 61.1 = 4.9$ cycles.

While this is happening the head is moving along the new edge at 100 mm/s, so the ripples are spaced $100/61.1 = 1.6\ \text{mm}$ apart and fade out about $100 \times 0.080 = 8\ \text{mm}$ after the corner. Printer builders call this ghosting. To reach $\zeta = 0.7$ by adding damping alone would need $c = 0.7 \times 2\sqrt{60\,000 \times 0.4} = 217\ \text{N s/m}$, more than five times what is there, which is why real printers shape the motion command instead.

### Worked example: measuring damping ratio and natural frequency

A camera gimbal's pitch axis is commanded to step by 10°. The recorded angle peaks at 13.0° after 0.25 s and finally settles at 10°. Find $\zeta$, $\omega_n$ and the settling time.

Overshoot: $M_p = (13.0 - 10)/10 = 0.30$. Invert the overshoot formula. Taking logs, $\ln M_p = -\pi\zeta/\sqrt{1 - \zeta^2}$, and solving for $\zeta$ gives

$$\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + (\ln M_p)^2}} = \frac{1.204}{\sqrt{9.870 + 1.450}} = 0.358$$

Peak time gives the damped frequency: $\omega_d = \pi/t_p = \pi/0.25 = 12.57\ \text{rad/s}$. Then

$$\omega_n = \frac{\omega_d}{\sqrt{1 - \zeta^2}} = \frac{12.57}{\sqrt{1 - 0.128}} = 13.5\ \text{rad/s}$$

Settling time: $t_s \approx 4/(0.358 \times 13.5) = 0.83\ \text{s}$. The gimbal will wobble with a period of $2\pi/\omega_d = 0.5\ \text{s}$ for most of a second after each move, which is visible in video. The controller needs more damping.

> [!real] The Millennium Bridge and the damping ratio
> London's Millennium Bridge opened on 10 June 2000 and was closed two days later because it swayed sideways under crowds. Its lateral modes had very little damping, and walkers unconsciously fell into step with the sway and fed it. The fix, completed in 2002, did not stiffen the bridge. Engineers added viscous dampers and tuned mass dampers to raise $\zeta$, exactly the parameter in the equation above.

## Block diagrams and the operator s

Writing differential equations for every part of a robot soon becomes unmanageable. Engineers use a shorthand. Write $s$ for the operation "differentiate with respect to time". Then $\dot y$ becomes $s\,y$, $\ddot y$ becomes $s^2 y$, and an integral becomes $y/s$. The first-order equation $\tau\dot y + y = Ku$ turns into algebra:

$$(\tau s + 1)\,y = K u \quad\Rightarrow\quad \frac{y}{u} = G(s) = \frac{K}{\tau s + 1}$$

The ratio $G(s)$ is called the **transfer function** of the system. It is the differential equation written as a fraction, assuming the system starts at rest. For the standard second-order system,

$$G(s) = \frac{K\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$$

This works because differentiation is linear and the coefficients are constant, so polynomials in $s$ multiply and factorise like ordinary algebra. Formally $s$ is the variable of the Laplace transform, which you will meet in a later mathematics course. For now, treat it as careful bookkeeping. Three things can be read straight from a transfer function.

- **Steady-state gain.** When nothing is changing all derivatives are zero, so set $s = 0$. For the motor, $G(0) = K_m$.
- **Poles.** The values of $s$ that make the denominator zero are the **poles**. They are the roots of the characteristic equation, and each pole $p$ contributes a term $e^{pt}$ to the response. A first-order system has one pole at $s = -1/\tau$.
- **Order.** The highest power of $s$ in the denominator.

A **block diagram** draws each transfer function as a box with an input arrow and an output arrow. Signals are added or subtracted at **summing junctions**, drawn as circles. Two rules do most of the work:

- Blocks in series multiply: $y = G_2 G_1 u$.
- Blocks in parallel, feeding a summing junction, add: $y = (G_1 + G_2)u$.

The motor figure above is a block diagram of the two motor equations. Reading round it: the voltage minus the back-EMF, divided by $R$, is the current; times $K$ is the torque; and $1/(Js + b)$ turns torque into speed, because $J\dot\omega + b\omega = \text{torque}$ means $(Js + b)\,\omega = \text{torque}$. The loop inside the motor is a feedback loop, the subject of [[robotics/feedback]].

> [!watch] A transfer function hides the starting state
> $G(s)$ assumes the system starts at rest with the input at zero. If your motor is already spinning, use the "gap shrinks by $e^{-t/\tau}$" form, or measure everything as a change from the starting condition.

## Linearisation: making a curved law straight

Real laws are often not proportional. Air drag goes with speed squared. The torque of gravity on a pendulum goes with the sine of the angle. Flow out of a tank goes with the square root of depth. The models above cannot handle these directly, but a controller usually holds a system near one **operating point**, and close to any point a smooth curve looks like its tangent.

Let a quantity depend on a variable as $f(x)$, and let the operating point be $x_0$. Write $x = x_0 + \delta x$, where $\delta x$ is a small deviation. The linear approximation from [[foundations/derivatives]] is

$$f(x_0 + \delta x) \approx f(x_0) + \left.\frac{df}{dx}\right|_{x_0}\delta x$$

The recipe for linearising a model is:

1. Find the operating point by setting all derivatives to zero.
2. Replace every variable by its operating value plus a small deviation.
3. Replace each nonlinear term by its tangent-line approximation.
4. Subtract the operating-point equation. What remains is a linear equation in the deviations.

```figure
caption: Linearising quadratic drag about 2 m/s. Near the operating point the tangent and the true curve agree; far from it the linear model is wrong.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="310" x2="670" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="44" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M90.0 310.0 L104.0 309.8 L118.0 309.4 L132.0 308.6 L146.0 307.4 L160.0 306.0 L174.0 304.2 L188.0 302.2 L202.0 299.8 L216.0 297.0 L230.0 294.0 L244.0 290.6 L258.0 287.0 L272.0 283.0 L286.0 278.6 L300.0 274.0 L314.0 269.0 L328.0 263.8 L342.0 258.2 L356.0 252.2 L370.0 246.0 L384.0 239.4 L398.0 232.6 L412.0 225.4 L426.0 217.8 L440.0 210.0 L454.0 201.8 L468.0 193.4 L482.0 184.6 L496.0 175.4 L510.0 166.0 L524.0 156.2 L538.0 146.2 L552.0 135.8 L566.0 125.0 L580.0 114.0 L594.0 102.6 L608.0 91.0 L622.0 79.0 L636.0 66.6" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="230" y1="310" x2="580" y2="150" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round"/>
  <line x1="580" y1="118" x2="580" y2="146" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <circle cx="370" cy="246" r="7" fill="#e4eeb2"/>
  <text x="340" y="196" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Operating point</text>
  <text x="340" y="216" fill="#e4eeb2" font-size="14" text-anchor="end">2 m/s, 80 N</text>
  <text x="530" y="60" fill="#eef3e2" font-size="15" text-anchor="end">True drag F = 20v²</text>
  <text x="446" y="270" fill="#e4eeb2" font-size="15">Tangent: 80 N per m/s</text>
  <text x="592" y="140" fill="#f0a173" font-size="14" font-weight="600">error</text>
  <text x="90" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="230" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">1</text>
  <text x="370" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">2</text>
  <text x="510" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">3</text>
  <text x="650" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">4</text>
  <text x="78" y="235" fill="#a9bfb2" font-size="14" text-anchor="end">100</text>
  <text x="78" y="155" fill="#a9bfb2" font-size="14" text-anchor="end">200</text>
  <text x="78" y="75" fill="#a9bfb2" font-size="14" text-anchor="end">300</text>
  <text x="380" y="354" fill="#a9bfb2" font-size="15" text-anchor="middle">Speed v (m/s)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Drag force F (N)</text>
</svg>
```

### Worked example: an underwater robot with quadratic drag

An underwater robot of effective mass 12 kg is pushed by thrust $F$ against drag $c v^2$ with $c = 20\ \text{N s}^2/\text{m}^2$. It cruises at 2 m/s. Find a linear model for small changes of thrust, and test it.

The model is $m\dot v = F - c v^2$.

Step 1, operating point: $\dot v = 0$ gives $F_0 = c v_0^2 = 20 \times 2^2 = 80\ \text{N}$.

Steps 2 and 3: write $v = v_0 + \delta v$ and $F = F_0 + \delta F$. The drag term has slope $d(cv^2)/dv = 2cv_0 = 80\ \text{N per m/s}$, so $c v^2 \approx c v_0^2 + 2 c v_0\,\delta v$.

Step 4: substitute and subtract $0 = F_0 - c v_0^2$:

$$m\,\frac{d(\delta v)}{dt} = \delta F - 2 c v_0\,\delta v$$

This is first order, with

$$\tau = \frac{m}{2cv_0} = \frac{12}{80} = 0.15\ \text{s}, \qquad K = \frac{1}{2cv_0} = 0.0125\ \text{m/s per N}$$

Test with a small change, $\delta F = 8\ \text{N}$. The linear model predicts $\delta v = 0.0125 \times 8 = 0.100\ \text{m/s}$. The exact new speed is $\sqrt{88/20} = 2.0976\ \text{m/s}$, a change of 0.0976 m/s. The linear model is 2.4% out.

Test with a large change, $\delta F = 80\ \text{N}$ (doubling the thrust). Linear model: $\delta v = 1.00\ \text{m/s}$. Exact: $\sqrt{160/20} - 2 = 0.83\ \text{m/s}$. Now the error is 21%. Notice also that $\tau$ depends on $v_0$: the robot responds faster at high speed than at low speed. A linear model belongs to its operating point.

### Worked example: how fast does a balancing robot fall?

A two-wheeled balancing robot is modelled as a point mass on a light rod of length $l = 0.25\ \text{m}$ pivoting about the axle. The motors are off. It starts at rest leaning 1° from vertical. How long until it leans 10°, and what does that say about the controller?

Let $\theta$ be the angle from upright. The weight $mg$ acts at horizontal distance $l\sin\theta$ from the pivot and tips the robot further over. With moment of inertia $ml^2$ about the pivot,

$$ml^2\,\ddot\theta = mgl\sin\theta \quad\Rightarrow\quad \ddot\theta = \frac{g}{l}\sin\theta$$

Linearise about the operating point $\theta_0 = 0$, where $\sin\theta \approx \theta$:

$$\ddot\theta - \frac{g}{l}\,\theta = 0$$

Try $\theta = e^{st}$: the characteristic equation is $s^2 - g/l = 0$, so $s = \pm\sqrt{g/l}$. One pole is positive. Its term $e^{+t/\tau}$ grows without limit, with

$$\tau = \sqrt{\frac{l}{g}} = \sqrt{\frac{0.25}{9.81}} = 0.160\ \text{s}$$

The general solution is $\theta = A e^{t/\tau} + B e^{-t/\tau}$. The starting conditions $\theta(0) = \theta_0$ and $\dot\theta(0) = 0$ give $A = B = \theta_0/2$, which is

$$\theta(t) = \theta_0\cosh\!\left(\frac{t}{\tau}\right)$$

Reaching 10° from 1° needs $\cosh(t/\tau) = 10$, so $t = \tau\cosh^{-1}(10) = 0.160 \times 2.993 = 0.48\ \text{s}$.

Is the linear model still valid at 10°? In radians, $10° = 0.1745$ and $\sin 10° = 0.1736$, a difference of 0.5%. Yes.

The robot is lost in under half a second, so the controller has to sense and correct many times within $\tau = 0.16\ \text{s}$. A loop running every 5 ms gives about 30 corrections per time constant, which is comfortable. A loop running every 100 ms lets a 1° lean grow by the factor $\cosh(0.1/0.160) = 1.20$ between corrections, and any delay in the motors makes this worse. Because $\tau \propto \sqrt{l}$, a taller robot falls more slowly and is easier to balance, which is why a broom is easier to balance on your hand than a pencil.

> [!real] Rockets are inverted pendulums
> A rocket at lift-off is pushed from below with its centre of mass far above the engines, and many launch vehicles are aerodynamically unstable as well. Left alone, a small tilt grows exponentially, just like the balancing robot. The Saturn V and today's Falcon 9 stay upright only because gimballed engines are steered continuously by a control loop that acts much faster than the tilt can grow.

> [!try] Measure a time constant at home
> Put a kitchen thermometer probe into hot water and record the reading every two seconds with your phone's camera. Plot the readings. The time to cover 63% of the jump is the probe's time constant. Then repeat in still air: the time constant will be many times longer, because the conductance $G$ to air is much smaller than to water.

## Going deeper

**State-space form.** A second-order equation can be written as two first-order ones. For the mass, spring and damper, choose the position $x_1 = x$ and the velocity $x_2 = \dot x$ as the **state variables**. Then

$$\dot x_1 = x_2, \qquad \dot x_2 = \frac{1}{m}\left(F - c\,x_2 - k\,x_1\right)$$

The state is the smallest set of numbers that, together with the future input, fixes the future of the system. It is the system's memory. An $n$th-order system has $n$ state variables, one for each energy store. This form is how simulators and modern controllers handle models, and it works just as well when the equations are nonlinear.

**Simulating a model step by step.** If the state is known now, the equations give its rate of change now, so it can be stepped forward by a small time $h$:

$$x_{k+1} = x_k + h\,\dot x_k$$

This is Euler's method from [[foundations/integrals]]. Applied to the first-order system it gives $y_{k+1} = (1 - h/\tau)\,y_k + (h/\tau)\,K u$. The factor $(1 - h/\tau)$ multiplies the old value at every step. If $h > 2\tau$ its size is greater than 1 and the simulation blows up even though the real system is perfectly stable. For decent accuracy use $h \le \tau/10$. The same warning applies to any digital controller: its time step must be short compared with the fastest time constant it deals with.

**Overdamped systems are two first-order systems in series.** When $\zeta > 1$ the two real poles are at $s = -1/\tau_1$ and $s = -1/\tau_2$, with

$$\tau_{1,2} = \frac{1}{\omega_n\left(\zeta \mp \sqrt{\zeta^2 - 1}\right)}$$

For $\zeta = 2$ and $\omega_n = 1\ \text{rad/s}$ these are 3.73 s and 0.27 s. The fast term dies away almost at once and the response looks first order with the slow time constant. This is the **dominant pole** idea: the poles nearest zero, which decay most slowly, decide what you see. It is why a motor with a tiny electrical time constant $L/R$ can be treated as first order, as we did above.

**Higher order and time delay.** A real robot joint has a motor, a springy gearbox, a link and a sensor, so its true model may be fourth order or more. Usually one or two dominant poles describe it well enough. A pure **time delay** $T$ (a slow sensor, a communication lag, the transport of hot water along a pipe) is different: the output is simply $u(t - T)$, and no finite number of poles reproduces it. Delay does not change the shape of an open-loop response, it only shifts it. Inside a feedback loop it is much more troublesome, as the next lesson shows.

## Explore it

```lab
title: Shape a step response
intro: Set the damping ratio and natural frequency of a second-order system, then drag the time slider along its unit step response.
var z = 0.3 | 0.05..0.95 step 0.05 | Damping ratio |
var wn = 10 | 1..40 step 0.5 | Natural frequency | rad/s
var t = 0.5 | 0..3 step 0.01 | Time | s
out wd = wn*sqrt(1-z^2) | Damped frequency | rad/s
out y = 1-exp(-z*wn*t)*(cos(wd*t)+z/sqrt(1-z^2)*sin(wd*t)) | Output at this time |
out Mp = 100*exp(-pi*z/sqrt(1-z^2)) | Overshoot | %
out tp = pi/wd | Peak time | s
out ts = 4/(z*wn) | Settling time to 2% | s
plot y vs t | Unit step response
line target = 1 | Final value
try: Predict first: if you double the natural frequency and leave the damping ratio alone, what happens to the overshoot, the peak time and the settling time? Check. Then find the damping ratio that gives 5% overshoot, and explain from the formulas why changing the natural frequency cannot change the overshoot.
```

## Formulas to know

- $\tau\,\dot y + y = K u$ :: standard form of a first-order system with time constant $\tau$ and steady-state gain $K$
- $y(t) = y_\infty + (y_0 - y_\infty)\,e^{-t/\tau}$ :: first-order response from any starting value $y_0$ to the final value $y_\infty$; 63% of the way after $\tau$, 98% after $4\tau$
- $\tau_m = \dfrac{JR}{K^2 + bR}$ :: mechanical time constant of a DC motor with inertia $J$, resistance $R$, motor constant $K$ and friction $b$
- $\ddot y + 2\zeta\omega_n\dot y + \omega_n^2 y = K\omega_n^2 u$ :: standard form of a second-order system
- $\omega_n = \sqrt{k/m},\quad \zeta = \dfrac{c}{2\sqrt{km}}$ :: natural frequency and damping ratio of a mass, spring and damper
- $\omega_d = \omega_n\sqrt{1 - \zeta^2}$ :: the frequency at which an underdamped system actually rings
- $M_p = e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$ :: fractional overshoot of the step response; depends only on $\zeta$
- $t_p = \dfrac{\pi}{\omega_d},\quad t_s \approx \dfrac{4}{\zeta\omega_n}$ :: time of the first peak, and time to settle within 2%
- $f(x_0 + \delta x) \approx f(x_0) + f'(x_0)\,\delta x$ :: the tangent-line approximation used to linearise a model about an operating point

## Watch out

- The time constant is not the time to finish. After one $\tau$ the output is only 63% of the way; allow $4\tau$ to $5\tau$ for it to settle.
- $\omega_n$ is in rad/s. Divide by $2\pi$ to get hertz, and do not mix the two in one formula.
- An underdamped system rings at $\omega_d$, not at $\omega_n$. They are close only when $\zeta$ is small.
- Overshoot depends only on $\zeta$. Making a system faster (raising $\omega_n$) does not by itself change how far it overshoots.
- A linearised model is only valid near its operating point, and its parameters change if the operating point changes. Always state the point.
- Linearised equations are written in deviations from the operating point. Add the operating value back before quoting a real speed, angle or temperature.
- The small-angle rule $\sin\theta \approx \theta$ needs $\theta$ in radians.

## Check yourself

1. [mcq] A first-order system has time constant 2 s. One time constant after a step input, its output has
   - ( ) reached its final value
   - ( ) reached half of its final value
   - (x) covered about 63% of the change to its final value
   - ( ) covered about 37% of the change to its final value
   > $1 - e^{-1} = 0.632$. The 37% figure is what remains, not what has been covered.
2. [mcq] The transfer function of a sensor is $G(s) = \dfrac{12}{3s + 4}$. Its steady-state gain and time constant are
   - ( ) 12 and 3 s
   - (x) 3 and 0.75 s
   - ( ) 4 and 3 s
   - ( ) 3 and 1.33 s
   > Divide top and bottom by 4 to reach standard form: $\dfrac{3}{0.75s + 1}$. The gain is $G(0) = 3$ and $\tau = 0.75\ \text{s}$.
3. [mcq] The mass on a spring and damper is doubled, with $k$ and $c$ unchanged. Then
   - ( ) $\omega_n$ halves and $\zeta$ is unchanged
   - ( ) $\omega_n$ falls by a factor $\sqrt 2$ and $\zeta$ rises by $\sqrt 2$
   - (x) $\omega_n$ and $\zeta$ both fall by a factor $\sqrt 2$
   - ( ) $\omega_n$ is unchanged and $\zeta$ halves
   > $\omega_n = \sqrt{k/m}$ and $\zeta = c/(2\sqrt{km})$ both contain $1/\sqrt m$. A heavier payload makes a robot arm slower and more oscillatory.
4. [mcq] The poles of an underdamped second-order system are
   - ( ) two different negative real numbers
   - ( ) one positive and one negative real number
   - (x) a complex pair with a negative real part
   - ( ) purely imaginary
   > $s = -\zeta\omega_n \pm j\omega_d$. The negative real part gives the decay and the imaginary part gives the oscillation.
5. [mcq] Two blocks with transfer functions $G_1$ and $G_2$ are connected in series. The overall transfer function is
   - ( ) $G_1 + G_2$
   - (x) $G_1 G_2$
   - ( ) $G_1 / G_2$
   - ( ) $G_1/(1 + G_2)$
   > The output of the first block is the input of the second, so the transfer functions multiply.
6. [mcq] A linearised model of a drone's vertical motion was found at hover. It is most trustworthy for
   - ( ) any manoeuvre, because the model is linear
   - (x) small changes in thrust and speed around hover
   - ( ) fast forward flight
   - ( ) large step changes in throttle
   > Linearisation replaces a curve by its tangent at the operating point. It is accurate only for small deviations from that point.
7. [mcq] Two step responses have the same overshoot, but the second reaches its peak in half the time. Compared with the first, the second system has
   - ( ) twice the damping ratio and the same natural frequency
   - ( ) the same damping ratio and half the natural frequency
   - (x) the same damping ratio and twice the natural frequency
   - ( ) half the damping ratio and the same natural frequency
   > Equal overshoot means equal $\zeta$. Then $t_p = \pi/(\omega_n\sqrt{1 - \zeta^2})$ halves only if $\omega_n$ doubles.
8. [num] A first-order system has $\tau = 2\ \text{s}$ and $K = 5$. It starts at rest and a step input of size 3 is applied. Find the output at $t = 3\ \text{s}$.
   = 11.65 ± 0.1 | calc: 5*3*(1-exp(-3/2))
   > Final value $= 15$. $y = 15\,(1 - e^{-1.5}) = 15 \times 0.777 = 11.65$.
9. [num] A motor has time constant 0.4 s. How long after a step does it take to reach 90% of its final speed? Answer in seconds.
   = 0.921 ± 0.01 s | calc: 0.4*ln(10)
   > $1 - e^{-t/\tau} = 0.9$ gives $t = \tau\ln 10 = 0.4 \times 2.303 = 0.921\ \text{s}$.
10. [num] A temperature sensor has thermal capacity 0.5 J/K and loses heat to the air with conductance 0.02 W/K. Find its time constant in seconds.
   = 25 ± 0.3 s | calc: 0.5/0.02
   > $\tau = C/G = 0.5/0.02 = 25\ \text{s}$. A greenhouse controller using this sensor cannot see changes faster than this.
11. [num] A mass of 2 kg sits on a spring of stiffness 800 N/m with a damper of 16 N s/m. Find the damping ratio.
   = 0.2 ± 0.004 | calc: 16/(2*sqrt(800*2))
   > $\zeta = c/(2\sqrt{km}) = 16/(2 \times 40) = 0.2$.
12. [num] Find the percentage overshoot of a second-order system with $\zeta = 0.4$.
   = 25.4 ± 0.4 % | calc: 100*exp(-pi*0.4/sqrt(1-0.4^2))
   > $M_p = e^{-\pi \times 0.4/\sqrt{0.84}} = e^{-1.371} = 0.254$, which is 25.4%.
13. [num] A system has $\omega_n = 20\ \text{rad/s}$ and $\zeta = 0.2$. Find the time of the first peak of its step response in seconds.
   = 0.160 ± 0.002 s | calc: pi/(20*sqrt(1-0.2^2))
   > $\omega_d = 20\sqrt{0.96} = 19.6\ \text{rad/s}$, so $t_p = \pi/19.6 = 0.160\ \text{s}$.
14. [num] A robot joint behaves as a second-order system with $\zeta = 0.5$ and $\omega_n = 8\ \text{rad/s}$. Estimate its 2% settling time in seconds.
   = 1.0 ± 0.02 s | calc: 4/(0.5*8)
   > $t_s \approx 4/(\zeta\omega_n) = 4/4 = 1.0\ \text{s}$.
15. [num] A 0.5 kg sensor head is mounted on a spring of stiffness 200 N/m. What damper coefficient, in N s/m, makes it critically damped?
   = 20 ± 0.2 N s/m | calc: 2*sqrt(200*0.5)
   > Critical damping is $\zeta = 1$, so $c = 2\sqrt{km} = 2\sqrt{100} = 20\ \text{N s/m}$.
16. [num] A DC motor has $J = 2 \times 10^{-5}\ \text{kg m}^2$, $R = 4\ \Omega$ and $K = 0.05\ \text{N m/A}$. Friction is negligible. Find its time constant in milliseconds.
   = 32 ± 0.5 ms | calc: 1000*2e-5*4/0.05^2
   > $\tau_m = JR/K^2 = (2 \times 10^{-5} \times 4)/0.0025 = 0.032\ \text{s} = 32\ \text{ms}$.
17. [num] A motor running steadily at 50 rad/s is given a new voltage for which its final speed is 200 rad/s. Its time constant is 0.08 s. How long does it take to reach 150 rad/s? Answer in milliseconds.
   = 87.9 ± 1 ms | calc: 1000*0.08*ln((200-50)/(200-150))
   > The gap to the final value starts at 150 rad/s and must shrink to 50 rad/s, a factor of 3. $e^{-t/\tau} = 1/3$ gives $t = \tau\ln 3 = 0.08 \times 1.0986 = 0.0879\ \text{s}$.
18. [num] The step response of a drone's roll axis overshoots by 20% and peaks 0.40 s after the step. Find the natural frequency $\omega_n$ in rad/s.
   = 8.82 ± 0.1 rad/s | calc: pi/(0.4*sqrt(1-(ln(0.2))^2/(pi^2+(ln(0.2))^2)))
   > $\zeta = -\ln 0.2/\sqrt{\pi^2 + (\ln 0.2)^2} = 1.609/3.530 = 0.456$. $\omega_d = \pi/0.40 = 7.854\ \text{rad/s}$. $\omega_n = \omega_d/\sqrt{1 - \zeta^2} = 7.854/0.890 = 8.82\ \text{rad/s}$.
19. [num] A water tank of cross-section $A = 0.5\ \text{m}^2$ drains through a valve with outflow $q = k\sqrt h$, where $h$ is the depth and $k = 0.004\ \text{m}^{2.5}/\text{s}$. The level balance is $A\dot h = q_{in} - k\sqrt h$. Linearise about a depth of 1 m and find the time constant in seconds.
   = 250 ± 3 s | calc: 2*0.5*sqrt(1)/0.004
   > The slope of the outflow is $d(k\sqrt h)/dh = k/(2\sqrt{h_0})$. The linearised equation is $A\,\dot{\delta h} = \delta q_{in} - \dfrac{k}{2\sqrt{h_0}}\,\delta h$, so $\tau = \dfrac{2A\sqrt{h_0}}{k} = \dfrac{2 \times 0.5 \times 1}{0.004} = 250\ \text{s}$.
20. [num] A balancing robot is modelled as a point mass 0.5 m above its axle. With the motors off it starts at rest leaning 2° from vertical. Using the linearised model, how long does it take to reach 20°? Take $g = 9.81\ \text{m/s}^2$ and answer in seconds.
   = 0.676 ± 0.01 s | calc: sqrt(0.5/9.81)*ln(10+sqrt(10^2-1))
   > $\tau = \sqrt{l/g} = \sqrt{0.5/9.81} = 0.2258\ \text{s}$. $\theta = \theta_0\cosh(t/\tau)$, so $\cosh(t/\tau) = 10$ and $t = \tau\cosh^{-1}10 = 0.2258 \times 2.993 = 0.676\ \text{s}$. (Use $\cosh^{-1}x = \ln(x + \sqrt{x^2 - 1})$.)
21. [num] The model $\tau\dot y + y = Ku$ with $\tau = 0.5\ \text{s}$, $K = 2$ and $u = 1$ is simulated by Euler's method with step $h = 0.1\ \text{s}$ from $y_0 = 0$. Find the simulated output after three steps.
   = 0.976 ± 0.005 | calc: 2*(1-(1-0.1/0.5)^3)
   > Each step: $y_{k+1} = 0.8\,y_k + 0.2 \times 2$. This gives 0.4, 0.72, 0.976. In closed form $y_k = 2\,(1 - 0.8^k)$. The exact answer at 0.3 s is $2\,(1 - e^{-0.6}) = 0.902$, so Euler with $h = \tau/5$ is about 8% high here.
22. [open] Starting from $\tau\dot y + y = K u_0$ with $y(0) = 0$, derive the step response by separating variables. Then show that the tangent to the curve at $t = 0$ reaches the final value at $t = \tau$.
   > Rearrange to $\dfrac{dy}{K u_0 - y} = \dfrac{dt}{\tau}$. Integrate from 0 to $y$ and 0 to $t$: $-\ln\dfrac{K u_0 - y}{K u_0} = \dfrac{t}{\tau}$. Exponentiate: $y = K u_0(1 - e^{-t/\tau})$. Differentiate: $\dot y = (K u_0/\tau)e^{-t/\tau}$, so the initial slope is $K u_0/\tau$. A straight line with this slope from the origin is $y = K u_0 t/\tau$, which equals $K u_0$ when $t = \tau$.
23. [open] A designer can choose the damping ratio of a robot arm joint. Explain what goes wrong if $\zeta$ is very small, what goes wrong if it is much greater than 1, and why a value near 0.7 is often chosen.
   > Small $\zeta$: large overshoot (53% at 0.2) and a long ring, since $t_s \approx 4/(\zeta\omega_n)$ grows as $\zeta$ falls; the tip may hit things and must wait before working. Large $\zeta$: no overshoot, but the response is dominated by a slow real pole and creeps to its target. Near 0.7: overshoot under 5%, settling time close to its minimum for a given $\omega_n$. A full answer notes that overshoot depends only on $\zeta$, and may mention that zero overshoot is required in some tasks (machining, approaching a surface), where $\zeta \ge 1$ is chosen in spite of the slower response.
24. [open] Derive the transfer function from voltage to speed of a DC motor with resistance $R$, motor constant $K$, inertia $J$ and friction $b$. State the assumption made about the winding, and say when it would fail.
   > $V = iR + K\omega$ and $J\dot\omega = Ki - b\omega$. Eliminate $i$: $J\dot\omega + (K^2/R + b)\omega = (K/R)V$. With $s$ for $d/dt$: $\dfrac{\omega}{V} = \dfrac{K/R}{Js + b + K^2/R} = \dfrac{K_m}{\tau_m s + 1}$ with $K_m = K/(K^2 + bR)$, $\tau_m = JR/(K^2 + bR)$. Assumption: winding inductance $L$ is neglected, so the current follows the voltage instantly. This is fair when the electrical time constant $L/R$ is much shorter than $\tau_m$ (dominant pole). It fails for very low-inertia motors or when the current loop itself is being designed, where the model becomes second order. Other assumptions: constant $K$, viscous friction only, rigid shaft.

## Key terms

- **Dynamic system**: a system whose output depends on the history of its input, described by a differential equation.
- **Order**: the number of independent energy stores, equal to the highest derivative in the model.
- **Step response**: the output that follows a sudden, sustained change of the input.
- **Time constant**: the time $\tau$ in which a first-order system covers 63% of the remaining distance to its final value.
- **Steady-state gain**: the ratio of output to input once all change has stopped; found by setting $s = 0$.
- **Natural frequency**: the frequency $\omega_n$ at which a second-order system would oscillate with no damping.
- **Damping ratio**: the number $\zeta$ that fixes the shape of a second-order response; below 1 it overshoots, at or above 1 it does not.
- **Overshoot**: the fraction by which a step response passes its final value at its first peak.
- **Settling time**: the time after which the response stays within a stated band, usually 2%, of its final value.
- **Transfer function**: the ratio of output to input written with $s$ for differentiation, assuming the system starts at rest.
- **Pole**: a root of the denominator of a transfer function; each pole $p$ gives a term $e^{pt}$ in the response.
- **Block diagram**: a drawing of a system as boxes (transfer functions), arrows (signals) and summing junctions.
- **Linearisation**: replacing a nonlinear law by its tangent at an operating point so that linear methods apply to small deviations.
- **Operating point**: the steady condition about which a model is linearised.
