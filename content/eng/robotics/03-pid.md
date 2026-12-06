---
id: pid
title: PID control: three terms, and how to tune them
stage: Dynamics and control
minutes: 90
summary: Design, tune and code a PID controller: choose the gains from a model or a test, stop the integrator winding up, tame derivative noise, and apply it to a drone axis and a line follower.
real: How a quadcopter corrects its tilt a thousand times a second
keywords: pid, pid controller, proportional, integral, derivative, kp, ki, kd, tuning, tune, gains, ziegler nichols, autotune, integral windup, wind-up, anti-windup, derivative kick, derivative noise, loop rate, sample time, dt, cascade control, rate loop, angle loop, setpoint, overshoot, my drone wobbles, my drone drifts, robot overshoots the line, line follower zigzags, my robot oscillates, how do i tune pid, my heater overshoots, motor speed not steady, jittery motors, hot motors
builds: line follower, self-balancing robot, robot arm, drone, cnc plotter, 3d printer, camera gimbal, automatic greenhouse, cruise control, temperature controller, sous vide cooker, motor speed controller, ball balancing table
prereq: feedback
---

## First look

A quadcopter has no natural tendency to stay level. Left alone, the smallest imbalance tips it over within a second. What keeps it flat is a few lines of code, run hundreds or thousands of times a second, that compare the measured tilt with the wanted tilt and adjust the motors. The same few lines hold the temperature of a 3D printer's nozzle, steer a line-following robot and keep a car at its cruising speed. The algorithm is called PID, and it runs the great majority of the control loops in the world.

PID is simple to write and easy to get wrong. This lesson derives what each of its three terms does to a loop, shows three ways to choose the gains, and deals with the practical problems that decide whether a real controller works: saturation, noise and the fact that a microcontroller works in steps. By the end you will be able to design a PID loop from a model, tune one from a test, and write one that behaves.

## The PID law

A PID controller forms its output $u$ from the error $e = r - y$ (setpoint minus measurement) in three ways and adds them:

$$u(t) = K_p\,e(t) + K_i\int_0^t e(t')\,dt' + K_d\,\frac{de}{dt}$$

- The **proportional** term reacts to the error *now*. The bigger the error, the bigger the push.
- The **integral** term reacts to the *accumulated past* error. It keeps growing for as long as any error remains.
- The **derivative** term reacts to the *trend*. It pushes against a rapid change before the error has built up.

The three gains have different units. If the error is in radians and the output in volts, $K_p$ is in V/rad, $K_i$ in V/(rad s) and $K_d$ in V s/rad. Industrial controllers often use the equivalent **standard form**

$$u = K_c\left(e + \frac{1}{T_i}\int e\,dt + T_d\,\frac{de}{dt}\right), \qquad K_i = \frac{K_c}{T_i},\quad K_d = K_c T_d$$

where $T_i$ is the **integral time** and $T_d$ the **derivative time**, both in seconds. In the $s$ notation of [[robotics/modelling]], where $1/s$ integrates and $s$ differentiates, the controller is

$$C(s) = K_p + \frac{K_i}{s} + K_d\,s$$

Not every loop needs all three terms. P, PI, PD and PID controllers are all in common use, and choosing which terms to include is the first design decision.

```figure
caption: A PID controller sends the error along three paths. One scales it, one accumulates it and one measures how fast it is changing. Their sum drives the plant.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <path class="flow" d="M16 170 L70 170" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="88" cy="170" r="16" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M104 170 L208 170" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="160" cy="170" r="4.5" fill="#eef3e2"/>
  <path class="flow" d="M160 170 L160 80 L208 80" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <path class="flow" d="M160 170 L160 260 L208 260" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="210" y="50" width="200" height="60" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="210" y="140" width="200" height="60" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="210" y="230" width="200" height="60" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M410 80 L470 80 L470 152" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <path class="flow" d="M410 170 L452 170" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <path class="flow" d="M410 260 L470 260 L470 188" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="470" cy="170" r="16" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M486 170 L538 170" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="540" y="140" width="90" height="60" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M630 170 L704 170" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#al)"/>
  <circle cx="664" cy="170" r="4.5" fill="#e4eeb2"/>
  <path class="flow" d="M664 170 L664 318 L88 318 L88 189" fill="none" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <text x="310" y="76" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">P: Kp × error</text>
  <text x="310" y="98" fill="#a9bfb2" font-size="14" text-anchor="middle">the present</text>
  <text x="310" y="166" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">I: Ki × sum of error</text>
  <text x="310" y="188" fill="#a9bfb2" font-size="14" text-anchor="middle">the past</text>
  <text x="310" y="256" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">D: Kd × rate of error</text>
  <text x="310" y="278" fill="#a9bfb2" font-size="14" text-anchor="middle">the trend</text>
  <text x="585" y="176" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Plant</text>
  <text x="42" y="154" fill="#eef3e2" font-size="15" text-anchor="middle">r</text>
  <text x="132" y="154" fill="#a9bfb2" font-size="15" text-anchor="middle">e</text>
  <text x="512" y="154" fill="#a9bfb2" font-size="15" text-anchor="middle">u</text>
  <text x="690" y="154" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">y</text>
  <text x="376" y="308" fill="#e4eeb2" font-size="14" text-anchor="middle">measured output</text>
  <text x="62" y="194" fill="#eef3e2" font-size="16">+</text>
  <text x="100" y="212" fill="#e4eeb2" font-size="18">−</text>
</svg>
```

> [!real] Three terms, learned from helmsmen
> In the early 1920s Nicolas Minorsky, working for the United States Navy on automatic steering, studied how a good helmsman holds a ship on course. He saw that the helmsman did not respond only to the heading error. He also allowed for a persistent error, such as a steady crosswind, and for how fast the bow was swinging. Minorsky wrote this down as a control law with three terms and published the analysis in 1922. Trials were run on the battleship USS New Mexico. It is the first clear statement of what we now call PID.

## Proportional and integral: removing the offset

[[robotics/feedback]] showed that proportional control of a plant with no integrator always leaves a steady-state error. The integral term is the cure. While any error remains, the integral keeps growing and keeps pushing harder. The only state in which the controller output can be steady is the one where the error is exactly zero. The integral then holds whatever value the plant needs.

To see what integral action does to the dynamics, take the first-order plant $\tau\dot y + y = K u$ with a PI controller, $u = K_p e + K_i\int e\,dt$. Differentiate the plant equation once so that the integral disappears:

$$\tau\ddot y + \dot y = K\left(K_p\,\dot e + K_i\,e\right)$$

For a constant setpoint, $e = r - y$ and $\dot e = -\dot y$:

$$\tau\ddot y + (1 + K K_p)\,\dot y + K K_i\,y = K K_i\,r$$

Two things follow. First, at steady state the derivatives vanish and $y = r$: the offset is gone, whatever the plant gain. Second, the closed loop is now *second order*. Compare with $\ddot y + 2\zeta\omega_n\dot y + \omega_n^2 y$:

$$\omega_n = \sqrt{\frac{K K_i}{\tau}}, \qquad \zeta = \frac{1 + K K_p}{2\sqrt{K K_i\,\tau}}$$

The integral gain sets the natural frequency, and the proportional gain supplies the damping. Too much $K_i$ for a given $K_p$ makes $\zeta$ small, and the loop overshoots and rings. The integrator has added a pole at the origin, which contributes 90° of phase lag, so integral action always costs some stability margin.

### Worked example: designing a PI speed controller

A motor has $K = 30\ \text{rad/s per volt}$ and $\tau = 0.08\ \text{s}$. Design a PI speed controller with $\omega_n = 25\ \text{rad/s}$ and $\zeta = 0.7$. State the settling time.

From $\omega_n^2 = K K_i/\tau$:

$$K_i = \frac{\omega_n^2\,\tau}{K} = \frac{625 \times 0.08}{30} = 1.67\ \text{V/(rad/s) per second}$$

From $2\zeta\omega_n = (1 + K K_p)/\tau$:

$$K K_p = 2 \times 0.7 \times 25 \times 0.08 - 1 = 1.8 \quad\Rightarrow\quad K_p = 0.060\ \text{V per rad/s}$$

Settling time: $t_s \approx 4/(\zeta\omega_n) = 4/17.5 = 0.23\ \text{s}$, with about 5% overshoot and no steady-state error. Compare the proportional controller of the last lesson with $K_p = 0.1$, which settled in 0.08 s but 25% short of the setpoint. Check the first demand: a 100 rad/s step asks for $0.06 \times 100 = 6\ \text{V}$, which a small battery can supply.

A model-based design like this is called **pole placement**: you choose where the closed-loop poles should be, and solve for the gains that put them there.

## Derivative: adding damping

Some plants have too little damping of their own, and for them the derivative term is the essential one. The clearest case is a pure inertia, such as one axis of a drone. If $J$ is the moment of inertia about the roll axis, $\theta$ the roll angle and $u$ the torque from the motors, then with no friction

$$J\,\ddot\theta = u$$

This is a **double integrator**: torque integrates to angular velocity, which integrates to angle. Try proportional control alone, $u = K_p(\theta_r - \theta)$:

$$J\ddot\theta + K_p\,\theta = K_p\,\theta_r$$

There is no $\dot\theta$ term, so $\zeta = 0$. The drone oscillates about the setpoint for ever at $\omega_n = \sqrt{K_p/J}$, like a mass on a spring with no damper. No value of $K_p$ fixes this. Now add derivative action, $u = K_p(\theta_r - \theta) - K_d\,\dot\theta$:

$$J\ddot\theta + K_d\,\dot\theta + K_p\,\theta = K_p\,\theta_r$$

$$\omega_n = \sqrt{\frac{K_p}{J}}, \qquad \zeta = \frac{K_d}{2\sqrt{K_p J}}$$

The derivative term appears exactly where a damper's coefficient would. It is electronic friction: it opposes motion in proportion to speed. $K_p$ acts as a spring stiffness, and $K_d$ as a damper.

The same happens in a motor position loop. With the plant $K/(s(\tau s + 1))$ and a PD controller, the characteristic equation becomes $\tau s^2 + (1 + K K_d)s + K K_p = 0$, so

$$\zeta = \frac{1 + K K_d}{2\sqrt{K K_p\,\tau}}$$

In the last lesson raising $K_p$ could only reduce the damping. With $K_d$ you can raise both: a stiff loop that does not ring. In frequency terms the derivative contributes phase *lead*, up to 90°, which cancels some of the loop's lag and restores phase margin.

### Worked example: PD control of a quadcopter roll axis

A small quadcopter has roll inertia $J = 0.010\ \text{kg m}^2$. (a) Choose $K_p$ and $K_d$ for $\omega_n = 20\ \text{rad/s}$ and $\zeta = 0.7$. (b) The battery is mounted 20 mm off centre; its mass is 0.20 kg. Find the steady tilt, and the sideways drift after 5 s.

(a) $K_p = J\omega_n^2 = 0.010 \times 400 = 4.0\ \text{N m/rad}$. $K_d = 2\zeta\omega_n J = 2 \times 0.7 \times 20 \times 0.010 = 0.28\ \text{N m s/rad}$. Settling time $4/(0.7 \times 20) = 0.29\ \text{s}$. With $K_p$ alone the drone would rock with period $2\pi/20 = 0.31\ \text{s}$ and never settle.

(b) The offset battery applies a constant torque $0.20 \times 9.81 \times 0.020 = 0.039\ \text{N m}$. At steady state $\dot\theta = 0$, so only the proportional term can balance it:

$$K_p\,e = 0.039 \quad\Rightarrow\quad e = \frac{0.039}{4.0} = 0.0098\ \text{rad} = 0.56°$$

Half a degree sounds harmless. But a drone tilted by $\theta$ accelerates sideways at $g\tan\theta = 9.81 \times \tan(0.0098) = 0.096\ \text{m/s}^2$. After 5 s it has drifted $\tfrac12 \times 0.096 \times 5^2 = 1.2\ \text{m}$. This is why flight controllers add integral action: the integrator learns the steady torque that the imbalance needs, and the tilt error returns to zero.

## What each term does

The table summarises the usual effect of *raising* each gain on its own. These are tendencies, not laws: the terms interact, and the plant matters.

| Raise | Speed of response | Overshoot and ringing | Steady-state error | Effect of sensor noise |
|---|---|---|---|---|
| $K_p$ | faster | more | smaller | a little more |
| $K_i$ | a little faster | more | removed | little change |
| $K_d$ | little change | less | no effect | much more |

```figure
caption: The same plant under three controllers. P alone settles short of the setpoint. Adding I removes the offset but adds overshoot and a slow tail. Adding D allows more gain, so the loop is faster and better damped.
<svg viewBox="0 0 720 370">
  <line x1="80" y1="310" x2="694" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="310" x2="80" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="130" x2="694" y2="130" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M80.0 310.0 L83.8 309.9 L87.5 309.2 L91.3 307.7 L95.0 305.1 L98.8 301.3 L102.5 296.3 L106.3 290.1 L110.0 283.0 L113.8 274.9 L117.5 266.1 L121.3 256.8 L125.0 247.0 L128.8 236.9 L132.5 226.8 L136.3 216.7 L140.0 206.8 L143.8 197.2 L147.5 188.1 L151.3 179.6 L155.0 171.7 L158.8 164.4 L162.5 157.9 L166.3 152.2 L170.0 147.3 L173.8 143.3 L177.5 140.0 L181.3 137.6 L185.0 135.9 L188.8 134.9 L192.5 134.6 L196.3 135.0 L200.0 135.9 L203.8 137.4 L207.5 139.3 L211.3 141.6 L215.0 144.2 L218.8 147.1 L222.5 150.1 L226.3 153.3 L230.0 156.6 L233.8 159.9 L237.5 163.1 L241.3 166.3 L245.0 169.3 L248.8 172.2 L252.5 174.9 L256.3 177.4 L260.0 179.6 L263.8 181.6 L267.5 183.3 L271.3 184.8 L275.0 186.0 L278.8 186.9 L282.5 187.6 L286.3 188.0 L290.0 188.2 L293.8 188.2 L297.5 187.9 L301.3 187.5 L305.0 187.0 L308.8 186.3 L312.5 185.5 L316.3 184.6 L320.0 183.6 L323.8 182.6 L327.5 181.5 L331.3 180.5 L335.0 179.4 L338.8 178.3 L342.5 177.3 L346.3 176.4 L350.0 175.4 L353.8 174.6 L357.5 173.8 L361.3 173.1 L365.0 172.5 L368.8 172.0 L372.5 171.6 L376.3 171.3 L380.0 171.0 L383.8 170.8 L387.5 170.7 L391.3 170.7 L395.0 170.7 L398.8 170.8 L402.5 171.0 L406.3 171.2 L410.0 171.4 L413.8 171.7 L417.5 172.0 L421.3 172.4 L425.0 172.7 L428.8 173.1 L432.5 173.4 L436.3 173.7 L440.0 174.1 L443.8 174.4 L447.5 174.7 L451.3 175.0 L455.0 175.3 L458.8 175.5 L462.5 175.7 L466.3 175.9 L470.0 176.0 L473.8 176.2 L477.5 176.3 L481.3 176.3 L485.0 176.4 L488.8 176.4 L492.5 176.4 L496.3 176.4 L500.0 176.3 L503.8 176.3 L507.5 176.2 L511.3 176.1 L515.0 176.0 L518.8 175.9 L522.5 175.8 L526.3 175.7 L530.0 175.6 L533.8 175.5 L537.5 175.4 L541.3 175.2 L545.0 175.1 L548.8 175.0 L552.5 175.0 L556.3 174.9 L560.0 174.8 L563.8 174.7 L567.5 174.7 L571.3 174.6 L575.0 174.6 L578.8 174.6 L582.5 174.6 L586.3 174.5 L590.0 174.5 L593.8 174.5 L597.5 174.6 L601.3 174.6 L605.0 174.6 L608.8 174.6 L612.5 174.7 L616.3 174.7 L620.0 174.7 L623.8 174.8 L627.5 174.8 L631.3 174.8 L635.0 174.9 L638.8 174.9 L642.5 174.9 L646.3 175.0 L650.0 175.0 L653.8 175.0 L657.5 175.1 L661.3 175.1 L665.0 175.1 L668.8 175.1 L672.5 175.1 L676.3 175.1 L680.0 175.1" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 310.0 L83.8 309.9 L87.5 309.2 L91.3 307.7 L95.0 304.9 L98.8 301.0 L102.5 295.7 L106.3 289.1 L110.0 281.4 L113.8 272.6 L117.5 262.8 L121.3 252.3 L125.0 241.1 L128.8 229.4 L132.5 217.5 L136.3 205.4 L140.0 193.3 L143.8 181.3 L147.5 169.7 L151.3 158.5 L155.0 147.8 L158.8 137.8 L162.5 128.5 L166.3 120.0 L170.0 112.3 L173.8 105.6 L177.5 99.8 L181.3 94.9 L185.0 90.9 L188.8 87.9 L192.5 85.8 L196.3 84.5 L200.0 84.1 L203.8 84.5 L207.5 85.5 L211.3 87.3 L215.0 89.6 L218.8 92.4 L222.5 95.7 L226.3 99.4 L230.0 103.3 L233.8 107.5 L237.5 111.8 L241.3 116.2 L245.0 120.7 L248.8 125.0 L252.5 129.3 L256.3 133.4 L260.0 137.3 L263.8 141.0 L267.5 144.4 L271.3 147.5 L275.0 150.3 L278.8 152.7 L282.5 154.7 L286.3 156.4 L290.0 157.7 L293.8 158.7 L297.5 159.3 L301.3 159.5 L305.0 159.5 L308.8 159.1 L312.5 158.4 L316.3 157.5 L320.0 156.4 L323.8 155.1 L327.5 153.5 L331.3 151.9 L335.0 150.1 L338.8 148.3 L342.5 146.3 L346.3 144.4 L350.0 142.4 L353.8 140.5 L357.5 138.6 L361.3 136.8 L365.0 135.1 L368.8 133.4 L372.5 131.9 L376.3 130.5 L380.0 129.3 L383.8 128.1 L387.5 127.2 L391.3 126.3 L395.0 125.7 L398.8 125.1 L402.5 124.7 L406.3 124.5 L410.0 124.4 L413.8 124.4 L417.5 124.5 L421.3 124.7 L425.0 125.0 L428.8 125.4 L432.5 125.9 L436.3 126.5 L440.0 127.1 L443.8 127.7 L447.5 128.3 L451.3 129.0 L455.0 129.7 L458.8 130.3 L462.5 131.0 L466.3 131.6 L470.0 132.2 L473.8 132.8 L477.5 133.3 L481.3 133.7 L485.0 134.2 L488.8 134.5 L492.5 134.8 L496.3 135.1 L500.0 135.3 L503.8 135.4 L507.5 135.5 L511.3 135.5 L515.0 135.5 L518.8 135.4 L522.5 135.3 L526.3 135.2 L530.0 135.0 L533.8 134.7 L537.5 134.5 L541.3 134.2 L545.0 133.9 L548.8 133.6 L552.5 133.3 L556.3 133.0 L560.0 132.7 L563.8 132.3 L567.5 132.0 L571.3 131.7 L575.0 131.4 L578.8 131.2 L582.5 130.9 L586.3 130.7 L590.0 130.5 L593.8 130.3 L597.5 130.1 L601.3 130.0 L605.0 129.8 L608.8 129.7 L612.5 129.7 L616.3 129.6 L620.0 129.6 L623.8 129.6 L627.5 129.6 L631.3 129.6 L635.0 129.6 L638.8 129.7 L642.5 129.8 L646.3 129.8 L650.0 129.9 L653.8 130.0 L657.5 130.1 L661.3 130.2 L665.0 130.3 L668.8 130.4 L672.5 130.5 L676.3 130.6 L680.0 130.7" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 310.0 L83.8 309.8 L87.5 308.5 L91.3 305.4 L95.0 300.2 L98.8 292.7 L102.5 283.1 L106.3 271.5 L110.0 258.4 L113.8 244.2 L117.5 229.2 L121.3 213.9 L125.0 198.6 L128.8 183.8 L132.5 169.8 L136.3 156.7 L140.0 144.8 L143.8 134.3 L147.5 125.1 L151.3 117.4 L155.0 111.2 L158.8 106.3 L162.5 102.7 L166.3 100.3 L170.0 99.0 L173.8 98.6 L177.5 99.0 L181.3 100.0 L185.0 101.6 L188.8 103.6 L192.5 105.8 L196.3 108.1 L200.0 110.5 L203.8 112.9 L207.5 115.2 L211.3 117.3 L215.0 119.3 L218.8 121.0 L222.5 122.6 L226.3 123.8 L230.0 124.9 L233.8 125.7 L237.5 126.3 L241.3 126.8 L245.0 127.0 L248.8 127.2 L252.5 127.2 L256.3 127.1 L260.0 126.9 L263.8 126.7 L267.5 126.5 L271.3 126.2 L275.0 126.0 L278.8 125.7 L282.5 125.5 L286.3 125.3 L290.0 125.2 L293.8 125.1 L297.5 125.0 L301.3 125.0 L305.0 125.0 L308.8 125.0 L312.5 125.1 L316.3 125.2 L320.0 125.3 L323.8 125.5 L327.5 125.6 L331.3 125.8 L335.0 125.9 L338.8 126.1 L342.5 126.3 L346.3 126.4 L350.0 126.6 L353.8 126.7 L357.5 126.9 L361.3 127.0 L365.0 127.2 L368.8 127.3 L372.5 127.4 L376.3 127.5 L380.0 127.6 L383.8 127.6 L387.5 127.7 L391.3 127.8 L395.0 127.8 L398.8 127.9 L402.5 127.9 L406.3 128.0 L410.0 128.0 L413.8 128.1 L417.5 128.1 L421.3 128.1 L425.0 128.2 L428.8 128.2 L432.5 128.3 L436.3 128.3 L440.0 128.3 L443.8 128.4 L447.5 128.4 L451.3 128.5 L455.0 128.5 L458.8 128.5 L462.5 128.6 L466.3 128.6 L470.0 128.6 L473.8 128.7 L477.5 128.7 L481.3 128.8 L485.0 128.8 L488.8 128.8 L492.5 128.9 L496.3 128.9 L500.0 128.9 L503.8 129.0 L507.5 129.0 L511.3 129.0 L515.0 129.0 L518.8 129.1 L522.5 129.1 L526.3 129.1 L530.0 129.1 L533.8 129.2 L537.5 129.2 L541.3 129.2 L545.0 129.2 L548.8 129.3 L552.5 129.3 L556.3 129.3 L560.0 129.3 L563.8 129.3 L567.5 129.3 L571.3 129.4 L575.0 129.4 L578.8 129.4 L582.5 129.4 L586.3 129.4 L590.0 129.4 L593.8 129.5 L597.5 129.5 L601.3 129.5 L605.0 129.5 L608.8 129.5 L612.5 129.5 L616.3 129.5 L620.0 129.6 L623.8 129.6 L627.5 129.6 L631.3 129.6 L635.0 129.6 L638.8 129.6 L642.5 129.6 L646.3 129.6 L650.0 129.6 L653.8 129.7 L657.5 129.7 L661.3 129.7 L665.0 129.7 L668.8 129.7 L672.5 129.7 L676.3 129.7 L680.0 129.7" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="420" y1="216" x2="452" y2="216" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <text x="464" y="221" fill="#a9bfb2" font-size="15">P only: offset remains</text>
  <line x1="420" y1="244" x2="452" y2="244" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <text x="464" y="249" fill="#f0a173" font-size="15">PI: no offset, slow to settle</text>
  <line x1="420" y1="272" x2="452" y2="272" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <text x="464" y="277" fill="#e4eeb2" font-size="15" font-weight="600">PID: fast and damped</text>
  <text x="690" y="118" fill="#a9bfb2" font-size="14" text-anchor="end">Setpoint</text>
  <text x="68" y="315" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="68" y="225" fill="#a9bfb2" font-size="14" text-anchor="end">0.5</text>
  <text x="68" y="135" fill="#a9bfb2" font-size="14" text-anchor="end">1.0</text>
  <text x="80" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="230" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">2</text>
  <text x="380" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">4</text>
  <text x="530" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">6</text>
  <text x="680" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">8</text>
  <text x="380" y="358" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Output</text>
</svg>
```

The curves in the figure were computed for a plant with three lags (time constants 1 s, 0.5 s and 0.2 s, unit gain). The P controller has $K_p = 3$ and settles at $3/4$ of the setpoint, as $L_0/(1 + L_0)$ predicts. The PI controller adds $K_i = 1.5\ \text{s}^{-1}$: the offset goes, but the overshoot is 25% and the response takes over 6 s to settle within 2%. The PID controller uses $K_p = 6$, $K_i = 3\ \text{s}^{-1}$ and $K_d = 1.5\ \text{s}$. Derivative action has made it possible to double the other two gains, and the response settles in about 3.5 s.

> [!key] Which terms does my loop need?
> Use **I** when the plant needs a steady input to hold the output (speed, temperature, any load or bias to be cancelled). Use **D** when the plant is short of damping (inertias, position loops, anything that balances). Leave out a term that the plant does not need: every term adds a gain to tune and a way to go wrong.

## Tuning methods

There are three approaches, and good engineers use all of them.

**From a model.** If you have a model, place the poles as in the worked examples above. This gives a rational starting point and tells you which gains matter. It is only as good as the model, so expect to trim the gains on the real machine.

**By hand.** With the system running and safe to oscillate:

1. Set $K_i = K_d = 0$. Raise $K_p$ until the response is quick but oscillates noticeably after a step or a tap.
2. Raise $K_d$ until the oscillation is damped. You can then usually raise $K_p$ further. Stop when the actuator starts to sound rough or run hot: that is derivative noise.
3. Raise $K_i$ until steady errors are removed in an acceptable time without bringing the overshoot back.
4. Test with the largest steps and disturbances the system will see, not only small ones.

**From a test, by rule.** In 1942 John Ziegler and Nathaniel Nichols, of the Taylor Instrument Companies, published two recipes based on simple experiments. Both are still in use.

The **ultimate-gain method** uses the closed loop. With P control only, raise the gain until the loop oscillates steadily. Record that gain, the **ultimate gain** $K_u$, and the period of the oscillation, $T_u$. Then set:

| Controller | $K_c$ | $T_i$ | $T_d$ |
|---|---|---|---|
| P | $0.5\,K_u$ | | |
| PI | $0.45\,K_u$ | $T_u/1.2$ | |
| PID | $0.6\,K_u$ | $T_u/2$ | $T_u/8$ |

The **reaction-curve method** uses the open loop. Apply a step to the plant input and record the output. Fit it with three numbers: the gain $K$, a dead time $L$ before the output starts to move, and a time constant $T$ for the rise that follows. Then for a PID controller:

$$K_c = \frac{1.2\,T}{K L}, \qquad T_i = 2L, \qquad T_d = 0.5\,L$$

Notice that both rules scale the integral and derivative times with the plant's own time scale ($T_u$ or $L$), and that the usable gain is inversely proportional to the dead time, in line with the delay results of [[robotics/feedback]]. The Ziegler-Nichols settings aim for each overshoot to be a quarter of the one before. That is a damping ratio of only about 0.2, which is lively. Many engineers use them as a starting point and then reduce $K_c$.

### Worked example: Ziegler-Nichols tuning of a position servo

In [[robotics/feedback]] a position servo with a filtered sensor went unstable at $K_p = 2.08\ \text{V/rad}$, oscillating at 25 rad/s. Find the Ziegler-Nichols PID settings and convert them to $K_p$, $K_i$ and $K_d$.

$K_u = 2.08\ \text{V/rad}$ and $T_u = 2\pi/25 = 0.251\ \text{s}$.

$$K_c = 0.6 \times 2.08 = 1.25\ \text{V/rad}, \qquad T_i = \frac{0.251}{2} = 0.126\ \text{s}, \qquad T_d = \frac{0.251}{8} = 0.031\ \text{s}$$

In parallel form: $K_p = 1.25\ \text{V/rad}$, $K_i = K_c/T_i = 9.9\ \text{V/(rad s)}$ and $K_d = K_c T_d = 0.039\ \text{V s/rad}$.

With P control alone a gain margin of 2 would have limited this servo to about 1.0 V/rad. The derivative term's phase lead lets the PID controller use more gain than that and still have a margin.

### Worked example: tuning a hot end from a step test

A 3D printer hot end is tested by stepping the heater from 0% to 20% power. Nothing happens for 6 s, then the temperature rises by 50 K along a curve with a time constant of 68 s. Find PID settings by the reaction-curve method, and the output the P term alone would demand for a 10 K error.

Plant gain: $K = 50/20 = 2.5\ \text{K per \%}$. Dead time $L = 6\ \text{s}$, time constant $T = 68\ \text{s}$.

$$K_c = \frac{1.2 \times 68}{2.5 \times 6} = 5.4\ \%/\text{K}, \qquad T_i = 12\ \text{s}, \qquad T_d = 3\ \text{s}$$

So $K_i = 5.4/12 = 0.45\ \%/(\text{K s})$ and $K_d = 5.4 \times 3 = 16\ \%\,\text{s/K}$. For a 10 K error the proportional term asks for $5.4 \times 10 = 54\%$ power, and any error above 18 K saturates the heater at 100%. During the long climb from room temperature the heater is saturated the whole time. That is exactly the situation in which integral action causes trouble, as the next section shows.

> [!real] Autotune on a 3D printer
> The Marlin firmware used on many desktop 3D printers has a command, M303, that tunes the hot end automatically. It switches the heater fully on when the temperature is below the target and fully off when above, which forces a steady oscillation. From the size and period of that oscillation it estimates the ultimate gain and period, then applies Ziegler-Nichols style rules to print out $K_p$, $K_i$ and $K_d$. It is the ultimate-gain method, run safely by a relay instead of by turning up a gain.

## Integral wind-up

Every actuator has limits: a motor driver cannot exceed the battery voltage, a heater cannot go above 100% or below 0%, a servo has end stops. While the actuator is saturated the loop is effectively open: the output no longer responds to the controller. The error stays large, and the integral term keeps accumulating it, far beyond any value the actuator could ever act on. This is **integral wind-up**.

The harm comes afterwards. When the output finally reaches the setpoint, the proportional term falls to zero, but the swollen integral still demands full output. The output sails past the setpoint and stays there until enough *negative* error has accumulated to unwind the integral. The result is a large, long overshoot that has nothing to do with the tuning.

### Worked example: a stalled wheel

The PI speed controller designed earlier ($K_p = 0.060$, $K_i = 1.67$, motor $K = 30\ \text{rad/s per volt}$) runs from a 6 V supply, so the motor's top speed is 180 rad/s. The setpoint is 100 rad/s. The wheel is jammed against an obstacle for 1.0 s and then released. Estimate how long the motor runs at full speed after release.

During the stall the error is a constant 100 rad/s. The integral term grows to

$$K_i\int e\,dt = 1.67 \times 100 \times 1.0 = 167\ \text{V}$$

The supply can deliver 6 V. The controller is asking for 28 times more than exists.

After release the motor accelerates on the full 6 V and within a few time constants is at 180 rad/s. The error is now $100 - 180 = -80\ \text{rad/s}$, so the integral term falls at $1.67 \times 80 = 133\ \text{V/s}$. The controller output is $u = K_p e + I$, where $I$ is the integral term. It comes out of saturation when $u < 6\ \text{V}$:

$$-0.06 \times 80 + I < 6 \quad\Rightarrow\quad I < 10.8\ \text{V}$$

The time to unwind is about $(167 - 10.8)/133 = 1.2\ \text{s}$. For more than a second after it is freed the robot charges ahead at 180% of the speed it was asked for. A simulation that includes the acceleration phase gives 1.35 s.

```figure
caption: The stalled wheel of the worked example. Without protection the wound-up integrator holds the motor at full speed for over a second after release. With the integrator clamped, the speed recovers at once.
<svg viewBox="0 0 720 360">
  <rect x="80" y="60" width="170" height="240" fill="#1b3a2d" opacity="0.8"/>
  <line x1="80" y1="300" x2="694" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="300" x2="80" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="180" x2="694" y2="180" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="80" y1="84" x2="694" y2="84" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="2 7"/>
  <path d="M80.0 300.0 L81.7 300.0 L83.4 300.0 L85.1 300.0 L86.8 300.0 L88.5 300.0 L90.2 300.0 L91.9 300.0 L93.6 300.0 L95.3 300.0 L97.0 300.0 L98.7 300.0 L100.4 300.0 L102.1 300.0 L103.8 300.0 L105.5 300.0 L107.2 300.0 L108.9 300.0 L110.6 300.0 L112.3 300.0 L114.0 300.0 L115.7 300.0 L117.4 300.0 L119.1 300.0 L120.8 300.0 L122.5 300.0 L124.2 300.0 L125.9 300.0 L127.6 300.0 L129.3 300.0 L131.0 300.0 L132.7 300.0 L134.4 300.0 L136.1 300.0 L137.8 300.0 L139.5 300.0 L141.2 300.0 L142.9 300.0 L144.6 300.0 L146.3 300.0 L148.0 300.0 L149.7 300.0 L151.4 300.0 L153.1 300.0 L154.8 300.0 L156.5 300.0 L158.2 300.0 L159.9 300.0 L161.6 300.0 L163.3 300.0 L165.0 300.0 L166.7 300.0 L168.4 300.0 L170.1 300.0 L171.8 300.0 L173.5 300.0 L175.2 300.0 L176.9 300.0 L178.6 300.0 L180.3 300.0 L182.0 300.0 L183.7 300.0 L185.4 300.0 L187.1 300.0 L188.8 300.0 L190.5 300.0 L192.2 300.0 L193.9 300.0 L195.6 300.0 L197.3 300.0 L199.0 300.0 L200.7 300.0 L202.4 300.0 L204.1 300.0 L205.8 300.0 L207.5 300.0 L209.2 300.0 L210.9 300.0 L212.6 300.0 L214.3 300.0 L216.0 300.0 L217.7 300.0 L219.4 300.0 L221.1 300.0 L222.8 300.0 L224.5 300.0 L226.2 300.0 L227.9 300.0 L229.6 300.0 L231.3 300.0 L233.0 300.0 L234.7 300.0 L236.4 300.0 L238.1 300.0 L239.8 300.0 L241.5 300.0 L243.2 300.0 L244.9 300.0 L246.6 300.0 L248.3 300.0 L250.0 299.5 L251.7 274.1 L253.4 251.7 L255.1 232.0 L256.8 214.6 L258.5 199.2 L260.2 185.7 L261.9 173.7 L263.6 163.2 L265.3 153.9 L267.0 145.6 L268.7 138.4 L270.4 132.0 L272.1 126.3 L273.8 121.4 L275.5 117.0 L277.2 113.1 L278.9 109.7 L280.6 106.6 L282.3 104.0 L284.0 101.6 L285.7 99.6 L287.4 97.7 L289.1 96.1 L290.8 94.7 L292.5 93.4 L294.2 92.3 L295.9 91.3 L297.6 90.5 L299.3 89.7 L301.0 89.0 L302.7 88.5 L304.4 87.9 L306.1 87.5 L307.8 87.1 L309.5 86.7 L311.2 86.4 L312.9 86.1 L314.6 85.9 L316.3 85.6 L318.0 85.4 L319.7 85.3 L321.4 85.1 L323.1 85.0 L324.8 84.9 L326.5 84.8 L328.2 84.7 L329.9 84.6 L331.6 84.5 L333.3 84.5 L335.0 84.4 L336.7 84.4 L338.4 84.3 L340.1 84.3 L341.8 84.3 L343.5 84.2 L345.2 84.2 L346.9 84.2 L348.6 84.2 L350.3 84.1 L352.0 84.1 L353.7 84.1 L355.4 84.1 L357.1 84.1 L358.8 84.1 L360.5 84.1 L362.2 84.1 L363.9 84.0 L365.6 84.0 L367.3 84.0 L369.0 84.0 L370.7 84.0 L372.4 84.0 L374.1 84.0 L375.8 84.0 L377.5 84.0 L379.2 84.0 L380.9 84.0 L382.6 84.0 L384.3 84.0 L386.0 84.0 L387.7 84.0 L389.4 84.0 L391.1 84.0 L392.8 84.0 L394.5 84.0 L396.2 84.0 L397.9 84.0 L399.6 84.0 L401.3 84.0 L403.0 84.0 L404.7 84.0 L406.4 84.0 L408.1 84.0 L409.8 84.0 L411.5 84.0 L413.2 84.0 L414.9 84.0 L416.6 84.0 L418.3 84.0 L420.0 84.0 L421.7 84.0 L423.4 84.0 L425.1 84.0 L426.8 84.0 L428.5 84.0 L430.2 84.0 L431.9 84.0 L433.6 84.0 L435.3 84.0 L437.0 84.0 L438.7 84.0 L440.4 84.0 L442.1 84.0 L443.8 84.0 L445.5 84.0 L447.2 84.0 L448.9 84.0 L450.6 84.0 L452.3 84.0 L454.0 84.0 L455.7 84.0 L457.4 84.0 L459.1 84.0 L460.8 84.0 L462.5 84.0 L464.2 84.0 L465.9 84.0 L467.6 84.0 L469.3 84.0 L471.0 84.0 L472.7 84.0 L474.4 84.0 L476.1 84.0 L477.8 84.0 L479.5 84.0 L481.2 87.3 L482.9 94.4 L484.6 103.9 L486.3 114.7 L488.0 125.7 L489.7 136.3 L491.4 146.1 L493.1 154.7 L494.8 162.2 L496.5 168.4 L498.2 173.3 L499.9 177.2 L501.6 180.1 L503.3 182.1 L505.0 183.4 L506.7 184.1 L508.4 184.4 L510.1 184.4 L511.8 184.2 L513.5 183.8 L515.2 183.3 L516.9 182.8 L518.6 182.3 L520.3 181.8 L522.0 181.4 L523.7 181.0 L525.4 180.7 L527.1 180.4 L528.8 180.2 L530.5 180.1 L532.2 179.9 L533.9 179.9 L535.6 179.8 L537.3 179.8 L539.0 179.8 L540.7 179.8 L542.4 179.8 L544.1 179.8 L545.8 179.9 L547.5 179.9 L549.2 179.9 L550.9 179.9 L552.6 179.9 L554.3 180.0 L556.0 180.0 L557.7 180.0 L559.4 180.0 L561.1 180.0 L562.8 180.0 L564.5 180.0 L566.2 180.0 L567.9 180.0 L569.6 180.0 L571.3 180.0 L573.0 180.0 L574.7 180.0 L576.4 180.0 L578.1 180.0 L579.8 180.0 L581.5 180.0 L583.2 180.0 L584.9 180.0 L586.6 180.0 L588.3 180.0 L590.0 180.0 L591.7 180.0 L593.4 180.0 L595.1 180.0 L596.8 180.0 L598.5 180.0 L600.2 180.0 L601.9 180.0 L603.6 180.0 L605.3 180.0 L607.0 180.0 L608.7 180.0 L610.4 180.0 L612.1 180.0 L613.8 180.0 L615.5 180.0 L617.2 180.0 L618.9 180.0 L620.6 180.0 L622.3 180.0 L624.0 180.0 L625.7 180.0 L627.4 180.0 L629.1 180.0 L630.8 180.0 L632.5 180.0 L634.2 180.0 L635.9 180.0 L637.6 180.0 L639.3 180.0 L641.0 180.0 L642.7 180.0 L644.4 180.0 L646.1 180.0 L647.8 180.0 L649.5 180.0 L651.2 180.0 L652.9 180.0 L654.6 180.0 L656.3 180.0 L658.0 180.0 L659.7 180.0 L661.4 180.0 L663.1 180.0 L664.8 180.0 L666.5 180.0 L668.2 180.0 L669.9 180.0 L671.6 180.0 L673.3 180.0 L675.0 180.0" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 300.0 L81.7 300.0 L83.4 300.0 L85.1 300.0 L86.8 300.0 L88.5 300.0 L90.2 300.0 L91.9 300.0 L93.6 300.0 L95.3 300.0 L97.0 300.0 L98.7 300.0 L100.4 300.0 L102.1 300.0 L103.8 300.0 L105.5 300.0 L107.2 300.0 L108.9 300.0 L110.6 300.0 L112.3 300.0 L114.0 300.0 L115.7 300.0 L117.4 300.0 L119.1 300.0 L120.8 300.0 L122.5 300.0 L124.2 300.0 L125.9 300.0 L127.6 300.0 L129.3 300.0 L131.0 300.0 L132.7 300.0 L134.4 300.0 L136.1 300.0 L137.8 300.0 L139.5 300.0 L141.2 300.0 L142.9 300.0 L144.6 300.0 L146.3 300.0 L148.0 300.0 L149.7 300.0 L151.4 300.0 L153.1 300.0 L154.8 300.0 L156.5 300.0 L158.2 300.0 L159.9 300.0 L161.6 300.0 L163.3 300.0 L165.0 300.0 L166.7 300.0 L168.4 300.0 L170.1 300.0 L171.8 300.0 L173.5 300.0 L175.2 300.0 L176.9 300.0 L178.6 300.0 L180.3 300.0 L182.0 300.0 L183.7 300.0 L185.4 300.0 L187.1 300.0 L188.8 300.0 L190.5 300.0 L192.2 300.0 L193.9 300.0 L195.6 300.0 L197.3 300.0 L199.0 300.0 L200.7 300.0 L202.4 300.0 L204.1 300.0 L205.8 300.0 L207.5 300.0 L209.2 300.0 L210.9 300.0 L212.6 300.0 L214.3 300.0 L216.0 300.0 L217.7 300.0 L219.4 300.0 L221.1 300.0 L222.8 300.0 L224.5 300.0 L226.2 300.0 L227.9 300.0 L229.6 300.0 L231.3 300.0 L233.0 300.0 L234.7 300.0 L236.4 300.0 L238.1 300.0 L239.8 300.0 L241.5 300.0 L243.2 300.0 L244.9 300.0 L246.6 300.0 L248.3 300.0 L250.0 299.5 L251.7 274.2 L253.4 251.8 L255.1 232.4 L256.8 215.9 L258.5 202.5 L260.2 191.8 L261.9 183.6 L263.6 177.7 L265.3 173.6 L267.0 171.1 L268.7 169.8 L270.4 169.4 L272.1 169.7 L273.8 170.4 L275.5 171.5 L277.2 172.6 L278.9 173.8 L280.6 175.0 L282.3 176.1 L284.0 177.1 L285.7 177.9 L287.4 178.6 L289.1 179.2 L290.8 179.6 L292.5 180.0 L294.2 180.2 L295.9 180.4 L297.6 180.4 L299.3 180.5 L301.0 180.5 L302.7 180.5 L304.4 180.4 L306.1 180.4 L307.8 180.3 L309.5 180.3 L311.2 180.2 L312.9 180.2 L314.6 180.1 L316.3 180.1 L318.0 180.1 L319.7 180.0 L321.4 180.0 L323.1 180.0 L324.8 180.0 L326.5 180.0 L328.2 180.0 L329.9 180.0 L331.6 180.0 L333.3 180.0 L335.0 180.0 L336.7 180.0 L338.4 180.0 L340.1 180.0 L341.8 180.0 L343.5 180.0 L345.2 180.0 L346.9 180.0 L348.6 180.0 L350.3 180.0 L352.0 180.0 L353.7 180.0 L355.4 180.0 L357.1 180.0 L358.8 180.0 L360.5 180.0 L362.2 180.0 L363.9 180.0 L365.6 180.0 L367.3 180.0 L369.0 180.0 L370.7 180.0 L372.4 180.0 L374.1 180.0 L375.8 180.0 L377.5 180.0 L379.2 180.0 L380.9 180.0 L382.6 180.0 L384.3 180.0 L386.0 180.0 L387.7 180.0 L389.4 180.0 L391.1 180.0 L392.8 180.0 L394.5 180.0 L396.2 180.0 L397.9 180.0 L399.6 180.0 L401.3 180.0 L403.0 180.0 L404.7 180.0 L406.4 180.0 L408.1 180.0 L409.8 180.0 L411.5 180.0 L413.2 180.0 L414.9 180.0 L416.6 180.0 L418.3 180.0 L420.0 180.0 L421.7 180.0 L423.4 180.0 L425.1 180.0 L426.8 180.0 L428.5 180.0 L430.2 180.0 L431.9 180.0 L433.6 180.0 L435.3 180.0 L437.0 180.0 L438.7 180.0 L440.4 180.0 L442.1 180.0 L443.8 180.0 L445.5 180.0 L447.2 180.0 L448.9 180.0 L450.6 180.0 L452.3 180.0 L454.0 180.0 L455.7 180.0 L457.4 180.0 L459.1 180.0 L460.8 180.0 L462.5 180.0 L464.2 180.0 L465.9 180.0 L467.6 180.0 L469.3 180.0 L471.0 180.0 L472.7 180.0 L474.4 180.0 L476.1 180.0 L477.8 180.0 L479.5 180.0 L481.2 180.0 L482.9 180.0 L484.6 180.0 L486.3 180.0 L488.0 180.0 L489.7 180.0 L491.4 180.0 L493.1 180.0 L494.8 180.0 L496.5 180.0 L498.2 180.0 L499.9 180.0 L501.6 180.0 L503.3 180.0 L505.0 180.0 L506.7 180.0 L508.4 180.0 L510.1 180.0 L511.8 180.0 L513.5 180.0 L515.2 180.0 L516.9 180.0 L518.6 180.0 L520.3 180.0 L522.0 180.0 L523.7 180.0 L525.4 180.0 L527.1 180.0 L528.8 180.0 L530.5 180.0 L532.2 180.0 L533.9 180.0 L535.6 180.0 L537.3 180.0 L539.0 180.0 L540.7 180.0 L542.4 180.0 L544.1 180.0 L545.8 180.0 L547.5 180.0 L549.2 180.0 L550.9 180.0 L552.6 180.0 L554.3 180.0 L556.0 180.0 L557.7 180.0 L559.4 180.0 L561.1 180.0 L562.8 180.0 L564.5 180.0 L566.2 180.0 L567.9 180.0 L569.6 180.0 L571.3 180.0 L573.0 180.0 L574.7 180.0 L576.4 180.0 L578.1 180.0 L579.8 180.0 L581.5 180.0 L583.2 180.0 L584.9 180.0 L586.6 180.0 L588.3 180.0 L590.0 180.0 L591.7 180.0 L593.4 180.0 L595.1 180.0 L596.8 180.0 L598.5 180.0 L600.2 180.0 L601.9 180.0 L603.6 180.0 L605.3 180.0 L607.0 180.0 L608.7 180.0 L610.4 180.0 L612.1 180.0 L613.8 180.0 L615.5 180.0 L617.2 180.0 L618.9 180.0 L620.6 180.0 L622.3 180.0 L624.0 180.0 L625.7 180.0 L627.4 180.0 L629.1 180.0 L630.8 180.0 L632.5 180.0 L634.2 180.0 L635.9 180.0 L637.6 180.0 L639.3 180.0 L641.0 180.0 L642.7 180.0 L644.4 180.0 L646.1 180.0 L647.8 180.0 L649.5 180.0 L651.2 180.0 L652.9 180.0 L654.6 180.0 L656.3 180.0 L658.0 180.0 L659.7 180.0 L661.4 180.0 L663.1 180.0 L664.8 180.0 L666.5 180.0 L668.2 180.0 L669.9 180.0 L671.6 180.0 L673.3 180.0 L675.0 180.0" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="165" y="150" fill="#a9bfb2" font-size="15" text-anchor="middle">Wheel jammed</text>
  <text x="300" y="112" fill="#f0a173" font-size="15" font-weight="600">No protection: full speed</text>
  <text x="300" y="212" fill="#e4eeb2" font-size="15" font-weight="600">Integrator clamped</text>
  <text x="690" y="72" fill="#a9bfb2" font-size="14" text-anchor="end">Supply limit</text>
  <text x="690" y="168" fill="#a9bfb2" font-size="14" text-anchor="end">Setpoint</text>
  <text x="68" y="305" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="68" y="185" fill="#a9bfb2" font-size="14" text-anchor="end">100</text>
  <text x="68" y="89" fill="#a9bfb2" font-size="14" text-anchor="end">180</text>
  <text x="80" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="250" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">1</text>
  <text x="420" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">2</text>
  <text x="590" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">3</text>
  <text x="380" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Speed (rad/s)</text>
</svg>
```

There are several cures, called **anti-wind-up**. All of them stop the integral from holding more than the actuator can use.

- **Clamp the integral term** to the actuator's range. In the example, limiting $I$ to ±6 V would cut the unwinding from 167 V to 6 V.
- **Conditional integration.** Stop integrating whenever the output is saturated and the error would push it further into saturation.
- **Back-calculation.** Feed the difference between the saturated and unsaturated outputs back into the integrator, so that it is driven towards the value that just saturates.
- **Reset or hold the integral** when the loop is not really in control: motors disarmed, a drone still on the ground, a robot lifted off its wheels.

> [!watch] Wind-up on the ground
> A drone armed and sitting on the ground cannot change its attitude, however hard the motors try. If its integrators run, a slightly sloping floor gives them a small constant error to accumulate, and at take-off the stored value throws the drone sideways. Flight controllers keep the integral terms at zero until the throttle is raised.

## Derivative noise and derivative kick

Differentiation amplifies whatever changes fastest in a signal, and that is the noise. Suppose a measurement contains a small ripple $a\sin(2\pi f t)$. Its derivative is $2\pi f a\cos(2\pi f t)$: the amplitude is multiplied by $2\pi f$. A ripple of 0.1° at 200 Hz, far too small to matter in the angle, becomes $2\pi \times 200 \times 0.1 = 126°/\text{s}$ in the rate.

In a digital controller the derivative is a difference of two samples a time $h$ apart, $(y_k - y_{k-1})/h$. If each sample carries independent noise of standard deviation $\sigma$, the variances add, so the difference has standard deviation $\sqrt2\,\sigma$ and the derivative estimate has

$$\sigma_D = \frac{\sqrt2\,\sigma}{h}$$

The faster you sample, the worse this gets. The noise passes through $K_d$ straight to the actuator, where it shows up as a buzzing, hot motor or a chattering valve. There are three standard defences.

- **Filter the derivative.** Pass the D term through a first-order low-pass filter, or compute the slope over several samples. This limits the gain at high frequency, at the price of some delay.
- **Measure the rate directly.** A gyroscope measures angular velocity, and a tachometer measures speed. Using them for the D term avoids differentiating at all.
- **Use no more $K_d$ than the damping needs.**

A separate problem is **derivative kick**. When the setpoint steps, the error jumps, and its derivative is momentarily enormous. The actuator gets a violent spike. The cure is to differentiate the measurement instead of the error:

$$u = K_p\,e + K_i\int e\,dt - K_d\,\frac{dy}{dt}$$

When the setpoint is constant, $\dot e = -\dot y$ and nothing has changed. When the setpoint steps, the measurement does not jump, so there is no spike. This is the form used in the drone example above.

### Worked example: derivative noise on a line sensor

A line follower measures the line's position with noise of standard deviation 0.5 mm, 200 times a second. Its derivative gain is $K_d = 0.004$ (fraction of full motor command per mm/s). (a) Find the noise the D term sends to the motors. (b) Find it again if the slope is taken across four sample intervals. (c) What does that cost?

(a) $h = 1/200 = 5\ \text{ms}$. $\sigma_D = \sqrt2 \times 0.5/0.005 = 141\ \text{mm/s}$. At the motors: $0.004 \times 141 = 0.57$, more than half of full scale, as random jitter. For comparison, a genuine drift of the line at 20 mm/s produces a D term of only 0.08. The signal is buried.

(b) Across four intervals the two samples are 20 ms apart: $\sigma_D = \sqrt2 \times 0.5/0.020 = 35\ \text{mm/s}$, giving $0.14$ at the motors. Four times better.

(c) A slope taken across 20 ms describes the motion at the middle of that interval, 10 ms ago. That is 10 ms of extra delay in the D path, which reduces the phase lead that the D term was added to provide. Filtering trades noise against delay, and the right amount is found by test.

## A PID controller in code

A microcontroller cannot integrate or differentiate continuously. It samples the measurement every $h$ seconds, the **sample period**, and computes the output from the samples. The integral becomes a running sum and the derivative becomes a difference:

$$I_k = I_{k-1} + K_i\,e_k\,h, \qquad D_k = -K_d\,\frac{y_k - y_{k-1}}{h}, \qquad u_k = K_p\,e_k + I_k + D_k$$

A complete, well-behaved loop is short:

```
every h seconds:
    y = read_sensor()
    e = r - y
    d = (y - y_prev) / h                 # derivative of the measurement
    d_filt = d_filt + a * (d - d_filt)   # low-pass filter, 0 < a <= 1
    u = Kp*e + I - Kd*d_filt
    u_sat = clamp(u, u_min, u_max)
    if u == u_sat or e pushes u back towards the range:
        I = I + Ki*e*h                   # integrate only when it can help
    write_actuator(u_sat)
    y_prev = y
```

Four details in that code matter.

- **The time step appears explicitly.** If the code leaves out $h$ (as many first attempts do), the effective $K_i$ and $K_d$ change whenever the loop rate changes. Halve the loop rate and the integral builds half as fast while the derivative doubles.
- **The loop must run at a steady rate.** Use a timer, not "as fast as the code happens to run". Jitter in $h$ is noise in the D term.
- **The loop must be fast enough.** Holding each output for one period acts like a delay of about $h/2$, and the computation adds more. Aim to sample at least 10 to 20 times faster than the closed-loop natural frequency, and more if the D term matters.
- **Anti-wind-up and the derivative filter are part of the controller,** not optional extras.

> [!try] Tune a loop on your desk
> Build a speed loop for a small DC motor with an encoder and a microcontroller. Start with P only and plot the speed after a step: note the offset. Add I and watch the offset close. Then hold the shaft for two seconds and let go, first with and then without clamping the integral. Seeing wind-up once is worth more than reading about it.

## Two loops you will build

### A drone: cascaded loops

A flight controller does not use one PID loop per axis. It uses two, one inside the other, an arrangement called **cascade control**. The inner **rate loop** controls angular velocity, measured directly by the gyroscope. The outer **angle loop** compares the wanted angle with the estimated angle (from [[robotics/estimation]]) and its output is the *setpoint* of the rate loop.

```figure
caption: Cascade control of one drone axis. The outer loop turns an angle error into a rate target; the fast inner loop makes the airframe turn at that rate. The inner loop must be several times faster than the outer one.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <path class="flow" d="M14 120 L80 120" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="98" cy="120" r="15" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M113 120 L136 120" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="138" y="92" width="92" height="56" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M230 120 L262 120" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="280" cy="120" r="15" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M295 120 L318 120" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="320" y="92" width="92" height="56" rx="6" fill="#2f6b54" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M412 120 L450 120" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="452" y="92" width="104" height="56" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M556 120 L606 120" fill="none" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <circle cx="580" cy="120" r="4.5" fill="#e4eeb2"/>
  <rect x="608" y="92" width="44" height="56" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M652 120 L706 120" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="676" cy="120" r="4.5" fill="#eef3e2"/>
  <path class="flow" d="M580 120 L580 196 L280 196 L280 138" fill="none" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <path class="flow" d="M676 120 L676 262 L98 262 L98 138" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="184" y="117" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Angle</text>
  <text x="184" y="136" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">P</text>
  <text x="366" y="117" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Rate</text>
  <text x="366" y="136" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">PID</text>
  <text x="504" y="117" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Motors and</text>
  <text x="504" y="136" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">airframe</text>
  <text x="630" y="126" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">1/s</text>
  <text x="50" y="76" fill="#eef3e2" font-size="14" text-anchor="middle">angle</text>
  <text x="50" y="94" fill="#eef3e2" font-size="14" text-anchor="middle">target</text>
  <text x="254" y="76" fill="#a9bfb2" font-size="14" text-anchor="middle">rate target</text>
  <text x="432" y="76" fill="#a9bfb2" font-size="14" text-anchor="middle">torque</text>
  <text x="580" y="76" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">rate</text>
  <text x="682" y="76" fill="#eef3e2" font-size="14" text-anchor="middle">angle</text>
  <text x="430" y="188" fill="#e4eeb2" font-size="14" text-anchor="middle">inner loop: gyro rate, fast</text>
  <text x="386" y="254" fill="#eef3e2" font-size="14" text-anchor="middle">outer loop: estimated angle</text>
  <text x="74" y="144" fill="#eef3e2" font-size="15">+</text>
  <text x="110" y="158" fill="#eef3e2" font-size="17">−</text>
  <text x="256" y="144" fill="#eef3e2" font-size="15">+</text>
  <text x="292" y="158" fill="#e4eeb2" font-size="17">−</text>
</svg>
```

To see how the two loops interact, take the simplest version: P control in both. The inner loop applies torque $u = K_r(\omega_r - \omega)$ to the inertia $J$, so $J\dot\omega + K_r\omega = K_r\omega_r$. It is first order with time constant $\tau_{in} = J/K_r$. The outer loop sets $\omega_r = K_a(\theta_r - \theta)$. With $\omega = \dot\theta$:

$$J\ddot\theta + K_r\,\dot\theta + K_r K_a\,\theta = K_r K_a\,\theta_r$$

$$\omega_n = \sqrt{\frac{K_r K_a}{J}}, \qquad \zeta = \frac12\sqrt{\frac{K_r}{J K_a}} = \frac12\sqrt{\frac{1}{\tau_{in} K_a}}$$

Compare with the PD loop above: this is the same equation with $K_p = K_r K_a$ and $K_d = K_r$. The cascade is PD control in disguise, with the gyro supplying a clean rate signal in place of a noisy derivative. The outer loop alone, if the inner loop were instant, would have time constant $1/K_a$. The damping formula says that for $\zeta \ge 0.7$ the outer time constant $1/K_a$ must be at least twice $\tau_{in}$, and for $\zeta = 1$ four times. This is the origin of the rule that an inner loop should be several times faster than the loop around it. It also gives the tuning order: tune the rate loop first, with the angle loop switched off, then the angle loop.

In a real flight controller the rate loop is a full PID, with I to cancel imbalances and a filtered D to damp the response of motors and propellers, and it runs at one to several kilohertz. For the dynamics of the airframe and how axis commands are mixed to four motors, see [[aerospace/stability-control]].

> [!real] Why racing drones run their loops so fast
> Open-source flight controller firmware such as Betaflight samples the gyroscope and runs the rate PID loop several thousand times a second. The airframe itself responds over tens of milliseconds, so this looks excessive. The reason is delay. Gyro noise from the motors and propellers must be filtered before the D term can use it, and every filter adds lag. A very fast loop keeps the sampling and computation delay small, which leaves room in the phase budget for the filtering.

### A line follower: PD steering

A differential-drive robot (see [[robotics/kinematics]]) steers by driving its wheels at different speeds. Let the wheels be a distance $W$ apart, the forward speed $v$, and the speed difference between the wheels $\Delta v$. The robot's heading $\psi$ relative to the line changes at rate $\dot\psi = \Delta v/W$. Its sideways offset $y$ from the line changes at rate $\dot y = v\sin\psi \approx v\psi$ for small angles. Differentiate once more:

$$\ddot y = v\,\dot\psi = \frac{v}{W}\,\Delta v$$

The plant from $\Delta v$ to offset is a double integrator with gain $v/W$, like the drone axis. P control alone will weave for ever. With PD steering, $\Delta v = -(K_p y + K_d\dot y)$:

$$\ddot y + \frac{v K_d}{W}\,\dot y + \frac{v K_p}{W}\,y = 0$$

$$\omega_n = \sqrt{\frac{v K_p}{W}}, \qquad \zeta = \frac{K_d}{2}\sqrt{\frac{v}{W K_p}}$$

The forward speed is inside both formulas. Gains that work at one speed are wrong at another.

### Worked example: a line follower that works at one speed only

A line follower has wheel separation $W = 0.12\ \text{m}$ and runs at $v = 0.8\ \text{m/s}$. (a) Choose $K_p$ and $K_d$ for $\omega_n = 15\ \text{rad/s}$ and $\zeta = 0.8$. (b) Find $\omega_n$ and $\zeta$ if the same gains are used at 0.4 m/s and at 1.6 m/s. (c) The motors respond to a speed command with a time constant of 30 ms. Comment.

(a) $K_p = \omega_n^2 W/v = 225 \times 0.12/0.8 = 33.75\ \text{s}^{-1}$. That is a wheel-speed difference of 0.34 m/s for each 10 mm of offset. $K_d = 2\zeta\omega_n W/v = 2 \times 0.8 \times 15 \times 0.12/0.8 = 3.6$ (no unit: m/s of wheel-speed difference per m/s of sideways speed). Settling time $4/(0.8 \times 15) = 0.33\ \text{s}$.

(b) Both $\omega_n$ and $\zeta$ scale with $\sqrt v$.

At 0.4 m/s: $\omega_n = 15/\sqrt2 = 10.6\ \text{rad/s}$ and $\zeta = 0.8/\sqrt2 = 0.57$. Slower and less damped: the robot wanders.

At 1.6 m/s: $\omega_n = 15\sqrt2 = 21.2\ \text{rad/s}$ and $\zeta = 0.8\sqrt2 = 1.13$. On paper this looks fine.

(c) The model treated the motors as instant. A 30 ms lag has 45° of phase lag at $1/0.030 = 33\ \text{rad/s}$ and about 32° at 21 rad/s. At 0.8 m/s the loop's natural frequency was less than half the motor's corner frequency. At 1.6 m/s it is two-thirds of it, and the unmodelled lag, together with sensor and loop delay, eats most of the phase margin. The real robot weaves at high speed even though the simple model says it is overdamped. The cure is to reduce $K_p$ in proportion to $1/v$ as speed rises, which holds $\omega_n$ constant, and to raise $K_d$ to keep the damping. Changing gains with operating condition in this way is called **gain scheduling**.

## Going deeper

**Why D adds phase margin and I takes it away.** Substitute $s = j\omega$ into the controller. The derivative term $K_d\,j\omega$ points along the positive imaginary axis: its output *leads* its input by 90°. The integral term $K_i/(j\omega) = -jK_i/\omega$ lags by 90°. A PID controller therefore lags at low frequencies, where the integral dominates, and leads at high frequencies, where the derivative dominates. Good tuning puts the lead where the loop needs it, near the frequency where the loop gain is 1, and keeps the integral's lag well below that frequency. That is why the Ziegler-Nichols rules set $T_i = 4T_d$ and tie both to the loop's own oscillation period.

**The relay test.** Marlin's autotune and many industrial controllers find $K_u$ and $T_u$ with a relay instead of a rising gain. If the relay switches the plant input by $\pm d$ and the output then oscillates with amplitude $a$, the ultimate gain is approximately

$$K_u \approx \frac{4d}{\pi a}$$

The factor $4/\pi$ is the size of the fundamental sine component of a square wave. The test is safe because the oscillation's amplitude is limited by $d$, which you choose.

**Feedforward.** Feedback waits for an error before it acts. If you already know what input a manoeuvre needs, apply it directly and leave feedback to correct what is left. A robot arm can add the gravity torque it knows it must hold. A drone can add throttle when it tilts, because the vertical part of the thrust falls as $\cos\theta$. Feedforward does not change the stability of the loop, so it improves tracking at no cost in margin.

**What PID cannot do.** PID has at most 90° of phase lead, so it cannot rescue a loop dominated by dead time: the reaction-curve rule's $K_c \propto 1/L$ is a statement of that limit. For such plants a controller that contains a model of the delay, such as the Smith predictor, does better. PID also treats one input and one output. A machine with strongly coupled axes, or one that must respect constraints while optimising a path, is handled by state-feedback and model-predictive control. Those methods use the state-space models introduced at the end of [[robotics/modelling]] and the state estimates of [[robotics/estimation]]. Even so, at the bottom of most such systems you will find PID loops on the individual motors.

## Explore it

```lab
title: Tune a quadcopter's roll axis
intro: Set the P and D gains for a drone axis with roll inertia 0.01 kg m², then drag the time slider along the response to a step in the angle target.
var Kp = 4 | 0.5..12 step 0.1 | Proportional gain | N m/rad
var Kd = 0.1 | 0.02..0.8 step 0.01 | Derivative gain | N m s/rad
var Td = 0.04 | 0..0.1 step 0.005 | Steady disturbance torque | N m
var t = 0.3 | 0..1.5 step 0.005 | Time | s
const J = 0.01
out wn = sqrt(Kp/J) | Natural frequency | rad/s
out z = Kd/(2*sqrt(Kp*J)) | Damping ratio |
out a = sqrt(max(1-z^2, 1e-8)) | Oscillating part |
out b = sqrt(max(z^2-1, 1e-8)) | Overdamped part |
out y = 1-exp(-z*wn*t)*(cos(a*wn*t)*(exp(b*wn*t)+exp(-b*wn*t))/2 + z*sin(a*wn*t)/a*(exp(b*wn*t)-exp(-b*wn*t))/(2*b*wn*(t+1e-6))) | Angle at this time (target 1) |
out Mp = 100*exp(-pi*z/a) | Overshoot | %
out droop = deg(Td/Kp) | Steady tilt error with no I term | degrees
plot y vs t | Response to a step in the angle target
line target = 1 | Target
try: Start with Kd at its smallest value: this is nearly P-only control. Describe the response. Now raise Kd until the overshoot is under 5%, and read off the damping ratio. Double Kp: what must you do to Kd to keep the same damping ratio, and why (use the formula)? Finally, look at the steady tilt error. Which gain reduces it, and what would remove it altogether?
```

## Formulas to know

- $u = K_p e + K_i\displaystyle\int e\,dt + K_d\,\dfrac{de}{dt}$ :: the PID law: the present error, its accumulated past and its trend
- $K_i = \dfrac{K_c}{T_i},\quad K_d = K_c T_d$ :: conversion between the standard form (gain, integral time, derivative time) and the parallel form
- $\omega_n = \sqrt{\dfrac{K K_i}{\tau}},\quad \zeta = \dfrac{1 + K K_p}{2\sqrt{K K_i \tau}}$ :: PI control of a first-order plant: $K_i$ sets the speed, $K_p$ supplies the damping
- $\omega_n = \sqrt{\dfrac{K_p}{J}},\quad \zeta = \dfrac{K_d}{2\sqrt{K_p J}}$ :: PD control of a pure inertia: $K_p$ is a spring, $K_d$ is a damper
- $K_c = 0.6K_u,\quad T_i = \dfrac{T_u}{2},\quad T_d = \dfrac{T_u}{8}$ :: Ziegler-Nichols PID settings from the ultimate gain and period
- $K_c = \dfrac{1.2\,T}{K L},\quad T_i = 2L,\quad T_d = 0.5L$ :: Ziegler-Nichols PID settings from an open-loop step test with gain $K$, dead time $L$ and time constant $T$
- $\sigma_D = \dfrac{\sqrt2\,\sigma}{h}$ :: noise in a derivative computed from two samples a time $h$ apart, each with noise $\sigma$
- $I_k = I_{k-1} + K_i e_k h,\quad D_k = -K_d\,\dfrac{y_k - y_{k-1}}{h}$ :: the integral and derivative terms in a sampled controller
- $\omega_n = \sqrt{\dfrac{v K_p}{W}},\quad \zeta = \dfrac{K_d}{2}\sqrt{\dfrac{v}{W K_p}}$ :: PD steering of a line follower with speed $v$ and wheel separation $W$

## Watch out

- Integral action removes steady-state error but adds phase lag. Too much $K_i$ causes slow, large overshoots.
- Derivative action adds damping but amplifies noise. A buzzing, hot motor usually means too much $K_d$ or too little filtering.
- A PID that ignores actuator limits will wind up. Always clamp the integral, and hold it at zero when the loop is not in control.
- Put the sample period $h$ in the code. Gains tuned at one loop rate are wrong at another if you leave it out.
- Differentiate the measurement, not the error, or every setpoint step will kick the actuator.
- P control alone cannot stabilise a pure inertia (a drone axis, a line follower's offset). It needs D, or a rate loop.
- Ziegler-Nichols settings are a starting point with lively response. Expect to reduce the gain.
- Tune inner loops before outer loops, and keep the inner loop several times faster.

## Check yourself

1. [mcq] Which term of a PID controller removes a steady-state error caused by a constant disturbance?
   - ( ) Proportional
   - (x) Integral
   - ( ) Derivative
   - ( ) None of them can
   > The integral keeps growing while any error remains, so the only steady state is zero error.
2. [mcq] A drone's roll axis (a pure inertia) is controlled with a proportional term only. The response to a disturbance is
   - ( ) a smooth return with no overshoot
   - ( ) a slow drift away
   - (x) an oscillation that does not die away
   - ( ) a steady offset
   > $J\ddot\theta + K_p\theta = 0$ has no damping term, so $\zeta = 0$. Derivative action, or a rate loop, supplies the damping.
3. [mcq] Integral wind-up happens when
   - ( ) the derivative gain is too high
   - ( ) the sample rate is too low
   - (x) the actuator is saturated while the error persists
   - ( ) the setpoint is constant for a long time
   > With the actuator at its limit the error cannot be reduced, so the integral grows far beyond what the actuator can deliver, and must be unwound later.
4. [mcq] Why is the derivative term usually computed from the measurement and not from the error?
   - ( ) It makes the loop more stable
   - ( ) It removes sensor noise
   - (x) It avoids a large spike in the output when the setpoint is stepped
   - ( ) It removes the need for an integral term
   > A step in the setpoint makes the error jump, and the derivative of a jump is a spike. The measurement does not jump. For a constant setpoint the two forms are identical.
5. [mcq] In the Ziegler-Nichols ultimate-gain method you measure
   - ( ) the open-loop gain and time constant
   - (x) the proportional gain at which the loop oscillates steadily, and the period of that oscillation
   - ( ) the overshoot and settling time of a step response
   - ( ) the dead time and the noise level
   > $K_u$ and $T_u$ locate the point where the loop's phase lag is 180°. The rules then set the gains as fractions of them.
6. [mcq] A PID loop was tuned at 1 kHz using code that adds `Ki*e` to the integral and uses `Kd*(y - y_prev)` for the derivative, with no time step. The loop rate is changed to 500 Hz. The effective gains are now
   - ( ) unchanged
   - ( ) $K_i$ doubled and $K_d$ halved
   - (x) $K_i$ halved and $K_d$ doubled
   - ( ) both halved
   > The sum now accumulates half as many times per second, so the integral grows half as fast. The difference is taken over twice the time, so it is twice as large for the same rate of change.
7. [mcq] In cascade control of a drone axis, the inner rate loop should be
   - ( ) slower than the outer angle loop, to avoid noise
   - ( ) the same speed as the outer loop
   - (x) several times faster than the outer angle loop
   - ( ) tuned last
   > The outer loop treats the inner loop as an actuator that delivers the rate it asks for. With P in both loops, $\zeta = \tfrac12\sqrt{1/(\tau_{in}K_a)}$, so good damping needs the outer time constant to be at least 2 to 4 times the inner one.
8. [num] A PID controller has $K_p = 2$, $K_i = 0.5\ \text{s}^{-1}$ and $K_d = 0.1\ \text{s}$. At some instant the error is 3, the integral of the error so far is 4 (in error-seconds), and the error is falling at 5 per second. Find the output.
   = 7.5 ± 0.05 | calc: 2*3+0.5*4+0.1*(-5)
   > $u = 2 \times 3 + 0.5 \times 4 + 0.1 \times (-5) = 6 + 2 - 0.5 = 7.5$. The derivative term is already pulling back.
9. [num] A motor has $K = 20\ \text{rad/s per volt}$ and $\tau = 0.1\ \text{s}$. A PI speed controller is to give $\omega_n = 20\ \text{rad/s}$. Find $K_i$ in V/(rad/s) per second.
   = 2 ± 0.03 | calc: 20^2*0.1/20
   > $K_i = \omega_n^2\tau/K = 400 \times 0.1/20 = 2$.
10. [num] For the loop in the previous question, find the $K_p$ (in V per rad/s) that gives $\zeta = 0.8$.
   = 0.11 ± 0.002 | calc: (2*0.8*20*0.1-1)/20
   > $1 + K K_p = 2\zeta\omega_n\tau = 3.2$, so $K K_p = 2.2$ and $K_p = 0.11$.
11. [num] A drone's pitch axis has inertia $J = 0.020\ \text{kg m}^2$ and proportional gain $K_p = 8\ \text{N m/rad}$. Find the derivative gain, in N m s/rad, that gives $\zeta = 0.7$.
   = 0.56 ± 0.006 N m s/rad | calc: 2*0.7*sqrt(8*0.02)
   > $K_d = 2\zeta\sqrt{K_p J} = 1.4 \times \sqrt{0.16} = 0.56$.
12. [num] With P control only, a loop oscillates steadily at a gain of 10 with a period of 0.8 s. Using the Ziegler-Nichols PID rule, find the integral gain $K_i$ in parallel form (in $\text{s}^{-1}$ times the units of the gain).
   = 15 ± 0.2 | calc: 0.6*10/(0.8/2)
   > $K_c = 0.6 \times 10 = 6$ and $T_i = 0.8/2 = 0.4\ \text{s}$, so $K_i = K_c/T_i = 15$.
13. [num] An oven's step test gives a gain of 2 °C per % power, a dead time of 4 s and a time constant of 60 s. Find the Ziegler-Nichols PID gain $K_c$ in % per °C.
   = 9 ± 0.1 % per °C | calc: 1.2*60/(2*4)
   > $K_c = 1.2T/(KL) = 72/8 = 9\ \%/°\text{C}$. Also $T_i = 8\ \text{s}$ and $T_d = 2\ \text{s}$.
14. [num] A PI controller has $K_i = 0.5\ \text{V/(rad/s)}$ per second. Its motor is stalled for 3 s with a constant error of 40 rad/s and no anti-wind-up. Find the value of the integral term at the end of the stall, in volts.
   = 60 ± 0.5 V | calc: 0.5*40*3
   > $I = K_i \times e \times t = 0.5 \times 40 \times 3 = 60\ \text{V}$.
15. [num] Following on: the supply is 12 V and $K_p = 0.1\ \text{V per rad/s}$. After release the motor runs at full speed with an error of −30 rad/s. Estimate how long the output stays saturated, in seconds.
   = 3 ± 0.05 s | calc: (60-(12+0.1*30))/(0.5*30)
   > The output $u = K_p e + I = -3 + I$ leaves saturation when $u < 12$, that is $I < 15\ \text{V}$. The integral falls at $0.5 \times 30 = 15\ \text{V/s}$, so the time is $(60 - 15)/15 = 3\ \text{s}$.
16. [num] An angle is measured with noise of standard deviation 0.2° and sampled every 2 ms. Find the standard deviation of the rate computed from two successive samples, in degrees per second.
   = 141 ± 2 degrees/s | calc: sqrt(2)*0.2/0.002
   > $\sigma_D = \sqrt2\,\sigma/h = 1.414 \times 0.2/0.002 = 141°/\text{s}$.
17. [num] A discrete PI controller has $K_p = 2$, $K_i = 5\ \text{s}^{-1}$ and $h = 0.1\ \text{s}$. The integral starts at zero and is updated with the current error before the output is computed. The first three errors are 1.0, 0.6 and 0.3. Find the third output.
   = 1.55 ± 0.01 | calc: 2*0.3+5*0.1*(1.0+0.6+0.3)
   > Integral after three updates: $5 \times 0.1 \times (1.0 + 0.6 + 0.3) = 0.95$. Output: $2 \times 0.3 + 0.95 = 1.55$. The proportional part has fallen to 0.6 but the integral has grown to carry most of the output.
18. [num] A line follower has wheel separation 0.15 m and runs at 1.2 m/s. Find the derivative gain $K_d$ (no unit) for $\omega_n = 12\ \text{rad/s}$ and $\zeta = 0.7$.
   = 2.1 ± 0.03 | calc: 2*0.7*12*0.15/1.2
   > From $\ddot y + (vK_d/W)\dot y + (vK_p/W)y = 0$: $vK_d/W = 2\zeta\omega_n$, so $K_d = 2 \times 0.7 \times 12 \times 0.15/1.2 = 2.1$. Also $K_p = \omega_n^2W/v = 18\ \text{s}^{-1}$.
19. [num] The line follower of the previous question keeps the same gains ($K_p = 18\ \text{s}^{-1}$, $K_d = 2.1$) but slows to 0.3 m/s. Find its new damping ratio.
   = 0.35 ± 0.005 | calc: 2.1/2*sqrt(0.3/(0.15*18))
   > $\zeta = (K_d/2)\sqrt{v/(WK_p)} = 1.05 \times \sqrt{0.3/2.7} = 0.35$. A quarter of the speed halves the damping ratio (and the natural frequency), so the slow robot wanders.
20. [num] A drone axis has $J = 0.015\ \text{kg m}^2$ and an inner rate loop with P gain $K_r = 0.30\ \text{N m per rad/s}$. With P control in the outer angle loop, find the angle gain $K_a$, in $\text{s}^{-1}$, that gives $\zeta = 1$.
   = 5 ± 0.05 1/s | calc: 0.30/(4*0.015)
   > $\zeta = \tfrac12\sqrt{K_r/(JK_a)} = 1$ gives $K_a = K_r/(4J) = 0.30/0.06 = 5\ \text{s}^{-1}$. The inner time constant is $J/K_r = 0.05\ \text{s}$ and the outer one $1/K_a = 0.2\ \text{s}$, four times longer.
21. [num] A quadcopter with PD attitude control ($K_p = 4.0\ \text{N m/rad}$, no integral term) carries a camera that applies a constant roll torque of 0.050 N m. Starting from a hover, how far does it drift sideways in 4.0 s? Take $g = 9.81\ \text{m/s}^2$ and answer in metres.
   = 0.98 ± 0.02 m | calc: 0.5*9.81*tan(0.05/4)*4^2
   > Steady tilt: $e = 0.050/4.0 = 0.0125\ \text{rad}$. Sideways acceleration: $g\tan\theta = 9.81 \times 0.0125 = 0.123\ \text{m/s}^2$. Drift: $\tfrac12 \times 0.123 \times 16 = 0.98\ \text{m}$. Integral action would remove the tilt.
22. [open] Explain, with reference to the closed-loop equations, why (a) adding integral action to a first-order plant can make it overshoot, and (b) adding derivative action to a pure inertia stops it oscillating.
   > (a) P control of $\tau\dot y + y = Ku$ is first order and cannot overshoot. With PI, differentiating gives $\tau\ddot y + (1 + KK_p)\dot y + KK_i y = KK_i r$: second order, with $\omega_n = \sqrt{KK_i/\tau}$ and $\zeta = (1 + KK_p)/(2\sqrt{KK_i\tau})$. If $K_i$ is large relative to $K_p$, $\zeta < 1$ and the response overshoots. Physically, the integral is still pushing when the output reaches the setpoint and can only fall while the error is negative. (b) $J\ddot\theta = u$ with $u = -K_p\theta$ gives $J\ddot\theta + K_p\theta = 0$, an undamped oscillator. Adding $-K_d\dot\theta$ gives $J\ddot\theta + K_d\dot\theta + K_p\theta = 0$ with $\zeta = K_d/(2\sqrt{K_pJ})$: the D term is a damper, removing energy in proportion to speed.
23. [open] Describe integral wind-up: what causes it, what the response looks like, and two ways to prevent it. Give one situation in a robot or drone where the integral should be held at zero.
   > Cause: the actuator saturates (or the plant cannot respond) while error persists; the integral accumulates a value far beyond the actuator's range. Response: when the output reaches the setpoint the integral still demands full output, so there is a large overshoot that lasts until enough opposite error has accumulated to unwind it. Prevention (any two): clamp the integral term to the actuator range; stop integrating while saturated in the direction of the error (conditional integration); back-calculation, feeding the saturation excess back to the integrator. Hold at zero: a drone armed on the ground, a robot lifted off its wheels or with motors disabled, a heater during the initial full-power warm-up far from the setpoint.
24. [open] You have built a self-balancing robot and need to tune its PID loop without a model. Write a step-by-step tuning procedure, say what you would observe at each stage, and list three features the code must have for the tuning to be meaningful.
   > Procedure: (1) $K_i = K_d = 0$; raise $K_p$ until the robot holds itself up briefly and oscillates about upright with roughly constant amplitude (the plant is unstable, so some gain is needed even to see this). Note the gain and period. (2) Add $K_d$ (preferably using the gyro rate, not a differenced angle) until the oscillation is damped; raise $K_p$ further if possible; stop when the motors buzz or get hot (derivative noise). (3) Add a little $K_i$ so the robot stops creeping in one direction (it cancels an off-centre mass or a sensor offset); too much brings back slow oscillation. (4) Test with pushes of realistic size, and check the motor command is not saturating. Alternatively apply Ziegler-Nichols settings from step 1 and back off the gain. Code features (any three): fixed, timed loop period with $h$ in the I and D calculations; loop fast compared with the fall time constant $\sqrt{l/g}$; integral clamped and held at zero when the robot is lying down or disarmed; derivative taken from the measurement or gyro and low-pass filtered; output clamped to the driver's range.

## Key terms

- **PID controller**: a controller whose output is the sum of terms proportional to the error, its integral and its derivative.
- **Proportional gain**: the factor $K_p$ between the error and the proportional part of the output.
- **Integral time**: the time $T_i$ in the standard form; the integral gain is $K_c/T_i$.
- **Derivative time**: the time $T_d$ in the standard form; the derivative gain is $K_c T_d$.
- **Pole placement**: choosing gains from a model so that the closed-loop poles lie where you want them.
- **Ultimate gain**: the proportional gain $K_u$ at which a loop oscillates steadily; the period is $T_u$.
- **Integral wind-up**: the build-up of the integral term to a useless size while the actuator is saturated.
- **Anti-wind-up**: any method that stops the integral exceeding what the actuator can use.
- **Derivative kick**: a spike in the output caused by differentiating a step in the setpoint.
- **Sample period**: the time $h$ between successive runs of a digital control loop.
- **Cascade control**: one loop inside another, where the outer loop's output is the inner loop's setpoint.
- **Gain scheduling**: changing controller gains as the operating condition, such as speed, changes.
- **Feedforward**: applying the input a manoeuvre is known to need directly, without waiting for an error.
- **Double integrator**: a plant, such as a pure inertia, whose output is the input integrated twice.
