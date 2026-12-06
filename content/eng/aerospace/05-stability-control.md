---
id: stability-control
title: Stability and control: trim, static margin and quadcopter mixing
stage: Flight dynamics
minutes: 80
summary: Find the neutral point and static margin of an aircraft, trim it with a tail and elevator, and turn roll, pitch, yaw and thrust commands into the four motor thrusts of a quadcopter.
real: Why moving a battery 2 cm can make a model aircraft unflyable
keywords: stability, control, trim, centre of gravity, cg, balance point, neutral point, static margin, tail volume, tailplane, elevator, aileron, rudder, dihedral, pitching moment, nose heavy, tail heavy, phugoid, quadcopter, motor mixing, mixer, roll pitch yaw, flight controller, attitude control, where should the cg be, my plane keeps pitching up, my glider porpoises, my drone flips on take-off, my drone drifts
builds: rc plane, glider, drone, quadcopter, flying wing, model rocket, paper aeroplane, kite, flight controller, hovercraft
prereq: lift, propulsion
---

## First look

Add a paperclip to the nose of a paper glider and it flies straight. Move the clip to the tail and the same glider tumbles. Nothing about its wing has changed. What changed is where its centre of gravity sits relative to a point fixed by its shape, the neutral point. The distance between the two, a few percent of the wing chord, decides whether an aircraft returns to steady flight after a gust or runs away from it.

A quadcopter is the opposite case. It has no tail and no natural tendency to stay level. It flies only because a computer measures its attitude hundreds of times a second and adjusts four motor speeds. In this lesson you will learn both kinds of flight. You will derive the conditions for trim and static stability, locate the neutral point of a wing-and-tail aircraft, and see what the elevator, ailerons and rudder do. Then you will write the equations that turn four thrusts into three torques and a total force, and invert them: the motor mixer at the heart of every multirotor flight controller.

## Equilibrium, stability and control

Three ideas need to be kept apart.

An aircraft is in **trim**, or equilibrium, when the net force and the net moment on it are zero. It then flies steadily with no control input.

It is **statically stable** if, when disturbed from trim, the forces and moments that arise push it back towards trim. It is **dynamically stable** if the motion that follows actually dies away, rather than oscillating with growing amplitude. Static stability is necessary for dynamic stability, but not sufficient.

**Control** is the ability to change the trim condition on purpose, and to manoeuvre. Stability and control pull in opposite directions. A very stable aircraft resists every disturbance, including the pilot's.

Rotation is described about three axes through the **centre of gravity** (CG), fixed in the aircraft:

| Axis | Direction | Rotation | Moment symbol | Main control |
|---|---|---|---|---|
| $x$ | forward, along the fuselage | roll | $L$ | ailerons |
| $y$ | out along the right wing | pitch | $M$ | elevator |
| $z$ | downward | yaw | $N$ | rudder |

A positive pitching moment raises the nose. Because an aircraft is symmetric left to right, pitch can be studied on its own. That is **longitudinal** stability, and it comes first because it decides where the CG must be.

## Pitching moment and the two conditions for trim

Work with the pitching moment about the CG as a coefficient, $C_m = M/(qSc)$, where $q$ is the dynamic pressure, $S$ the wing area and $c$ the mean chord. For small angles it varies linearly with the angle of attack $\alpha$, which we measure here from the zero-lift direction of the wing:

$$C_m = C_{m0} + \frac{\mathrm{d}C_m}{\mathrm{d}\alpha}\,\alpha$$

Trim needs $C_m = 0$. Suppose the aircraft is trimmed and a gust raises $\alpha$. For the aircraft to recover, the extra angle must produce a nose-down moment, a negative change in $C_m$. So static stability requires

$$\frac{\mathrm{d}C_m}{\mathrm{d}\alpha} < 0$$

A line with negative slope crosses zero at a positive angle of attack only if it starts above zero. The aircraft must fly at a positive, lifting angle of attack, so the second condition is

$$C_{m0} > 0$$

```figure
caption: Pitching moment about the centre of gravity against angle of attack. Both aircraft are in trim at 5 degrees. On the stable one, a nose-up disturbance produces a nose-down moment that restores it. On the unstable one the moment pushes it further away.
<svg viewBox="0 0 720 400">
  <line x1="100" y1="344" x2="672" y2="344" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="344" x2="100" y2="44" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="200" x2="672" y2="200" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="386" y="390" fill="#a9bfb2" font-size="15" text-anchor="middle">Angle of attack (degrees)</text>
  <text x="34" y="194" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 194)">Pitching moment coefficient</text>
  <text x="180" y="366" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="340" y="366" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="500" y="366" fill="#a9bfb2" font-size="13" text-anchor="middle">8</text>
  <text x="660" y="366" fill="#a9bfb2" font-size="13" text-anchor="middle">12</text>
  <text x="88" y="135" fill="#a9bfb2" font-size="13" text-anchor="end">0.05</text>
  <text x="88" y="205" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="88" y="275" fill="#a9bfb2" font-size="13" text-anchor="end">−0.05</text>
  <line x1="94" y1="130" x2="100" y2="130" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="270" x2="100" y2="270" stroke="#a9bfb2" stroke-width="2"/>
  <text x="112" y="58" fill="#a9bfb2" font-size="14">nose-up moment</text>
  <text x="112" y="334" fill="#a9bfb2" font-size="14">nose-down moment</text>
  <line x1="100" y1="278.4" x2="660" y2="121.6" stroke="#f0a173" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="round"/>
  <line x1="100" y1="82.4" x2="660" y2="317.6" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <circle cx="380" cy="200" r="7" fill="#eef3e2"/>
  <text x="380" y="254" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Trim point</text>
  <text x="196" y="96" fill="#e4eeb2" font-size="15" font-weight="600">Stable: Cm0 positive, slope negative</text>
  <text x="664" y="104" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Unstable: slope positive</text>
</svg>
```

> [!key] Two conditions for stable, trimmed flight
> The pitching moment about the CG must fall as angle of attack rises, and it must be positive at zero lift. The first condition fixes where the CG can be. The second is the reason for a tailplane.

## Why a wing alone will not do

From [[aerospace/lift]], the aerodynamics of a wing can be reduced to a lift $L$ acting at its **aerodynamic centre** (AC), at the quarter chord, plus a moment coefficient $C_{m,ac}$ that does not change with angle of attack. For a wing with positive camber $C_{m,ac}$ is negative: nose-down.

Let the CG be a distance $hc$ behind the leading edge and the AC a distance $h_{ac}c$ behind it, with $h_{ac} = 0.25$. Lift acting at the AC has a lever arm $(h - h_{ac})c$ about the CG, and it gives a nose-up moment if the CG is behind the AC. Dividing by $qSc$:

$$C_m = C_{m,ac} + C_L\,(h - h_{ac})$$

Check the two conditions. The slope is $\mathrm{d}C_m/\mathrm{d}C_L = h - h_{ac}$, so stability needs $h < h_{ac}$: the CG ahead of the quarter chord. The value at zero lift is $C_{m0} = C_{m,ac}$, which must be positive. An ordinary cambered wing has $C_{m,ac} < 0$. It can be stable, or it can be trimmed at positive lift, but not both.

There are two ways out. A flying wing uses a **reflexed** section, whose trailing edge curves upwards to make $C_{m,ac}$ positive, or it combines sweep with washout so that the tips act as a tail. Everything else adds a second, smaller surface some distance behind the wing: a **tailplane**.

## The wing and tail together

```figure
caption: The forces that decide pitch stability. Wing lift acts at the wing's aerodynamic centre and tail lift acts a long way aft. The neutral point lies between them, close behind the wing's aerodynamic centre. The centre of gravity must be ahead of it.
<svg viewBox="0 0 720 350">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <path d="M110 182 C120 160 170 156 240 158 L600 172 L650 176 L600 186 L240 200 C170 202 120 198 110 182 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M590 172 L636 108 L660 108 L648 175 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M200 176 C215 158 290 156 360 178 C310 182 240 186 212 184 C204 183 198 180 200 176 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M560 176 C566 168 600 168 630 177 C605 180 575 181 564 180 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <line x1="240" y1="170" x2="240" y2="58" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#l)"/>
  <text x="228" y="62" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">Wing lift at AC</text>
  <line x1="256" y1="178" x2="256" y2="282" stroke="#eef3e2" stroke-width="4.5" marker-end="url(#w)"/>
  <circle cx="256" cy="178" r="6" fill="#eef3e2"/>
  <text x="238" y="270" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="end">Weight at CG</text>
  <circle cx="279" cy="176" r="6" fill="#f0a173"/>
  <line x1="279" y1="170" x2="318" y2="112" stroke="#f0a173" stroke-width="2"/>
  <text x="324" y="108" fill="#f0a173" font-size="16" font-weight="600">Neutral point</text>
  <line x1="592" y1="180" x2="592" y2="232" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <text x="592" y="254" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Tail lift (often down)</text>
  <line x1="256" y1="312" x2="592" y2="312" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="256" y1="302" x2="256" y2="322" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="592" y1="302" x2="592" y2="322" stroke="#a9bfb2" stroke-width="2"/>
  <text x="424" y="336" fill="#a9bfb2" font-size="15" text-anchor="middle">tail arm lt</text>
  <text x="40" y="186" fill="#a9bfb2" font-size="14">nose</text>
</svg>
```

Let the tailplane have area $S_t$ and its aerodynamic centre a distance $l_t$ behind the CG, the **tail arm**. Its lift is $L_t = qS_tC_{L,t}$, taking the dynamic pressure at the tail as equal to the free-stream value. Tail lift acts behind the CG, so positive tail lift gives a nose-down moment $-L_t l_t$. Dividing by $qSc$:

$$C_m = C_{m,ac} + C_L\,(h - h_{ac}) - V_H\,C_{L,t} \qquad\text{with}\qquad V_H = \frac{l_t S_t}{c\,S}$$

$V_H$ is the **tail volume coefficient**. It measures the power of the tail: its area times its arm, compared with the wing's area times its chord. Typical values are 0.35 to 0.5 for gliders and light aircraft and up to about 1.0 for airliners.

### The tail's angle of attack

The tail does not see the same flow as the wing. The wing's downwash tilts the air arriving at the tail downwards by an angle $\varepsilon$. From [[aerospace/lift]], the downwash far behind a wing is twice the induced angle, so $\varepsilon \approx 2C_L/(\pi A\!R)$ and

$$\frac{\mathrm{d}\varepsilon}{\mathrm{d}\alpha} \approx \frac{2a}{\pi A\!R}$$

where $a$ is the lift slope of the wing and $A\!R$ its aspect ratio. Typical values are 0.3 to 0.5. If the tail is set at an angle $i_t$ nose-down relative to the wing's zero-lift line, its angle of attack is

$$\alpha_t = \alpha - i_t - \varepsilon = \alpha\left(1 - \frac{\mathrm{d}\varepsilon}{\mathrm{d}\alpha}\right) - i_t$$

and its lift coefficient is $C_{L,t} = a_t\alpha_t$, where $a_t$ is the tail's own lift slope.

### The neutral point

Substitute $C_L = a\alpha$ and $C_{L,t} = a_t\alpha_t$ into the moment equation and collect the terms in $\alpha$:

$$C_m = \underbrace{C_{m,ac} + V_H a_t i_t}_{C_{m0}} + a\,\alpha\left[(h - h_{ac}) - V_H\frac{a_t}{a}\left(1 - \frac{\mathrm{d}\varepsilon}{\mathrm{d}\alpha}\right)\right]$$

Both conditions can now be met. Setting the tail at a nose-down angle $i_t$ makes $C_{m0}$ positive. And the slope is negative as long as the square bracket is negative, that is as long as $h$ is less than

$$h_n = h_{ac} + V_H\,\frac{a_t}{a}\left(1 - \frac{\mathrm{d}\varepsilon}{\mathrm{d}\alpha}\right)$$

This position is the **neutral point**. It is the aerodynamic centre of the whole aircraft: the CG position at which the pitching moment would not change with angle of attack at all. The tail moves it behind the wing's quarter chord by an amount proportional to the tail volume.

With this definition the slope takes a simple form:

$$\frac{\mathrm{d}C_m}{\mathrm{d}\alpha} = -a\,(h_n - h) = -a\,K_n \qquad\qquad K_n = h_n - h$$

$K_n$ is the **static margin**: the distance of the CG ahead of the neutral point, as a fraction of the chord. The aircraft is statically stable when $K_n > 0$.

| Static margin | Behaviour |
|---|---|
| above about 20% | very stable, heavy on the elevator; may run out of up-elevator at low speed |
| 5 to 15% | normal range for gliders, light aircraft and RC models |
| 0 to 5% | twitchy; small elevator movements give large responses |
| negative | unstable; diverges unless a pilot or computer corrects continuously |

> [!real] The Wright Flyer was unstable
> The 1903 Wright Flyer carried its horizontal surface at the front, and its centre of gravity lay behind its neutral point. It was unstable in pitch, and the pilot had to correct it continuously. The Wright brothers had built and ridden bicycles, which are also unstable without a rider, and they deliberately chose control over inherent stability. Most of their rivals were trying to build aircraft that would fly themselves.

### Worked example: the neutral point and static margin of a model

A model aircraft has wing area $0.44\ \text{m}^2$, chord 0.22 m, aspect ratio 9.09 and wing lift slope $a = 4.99$ per radian. Its tailplane has area $0.060\ \text{m}^2$ and lift slope $a_t = 3.96$ per radian, on a tail arm of 0.75 m. The CG is 77 mm behind the wing leading edge. Find the tail volume coefficient, the neutral point and the static margin.

Tail volume: $V_H = (0.75 \times 0.060)/(0.22 \times 0.44) = 0.465$.

Downwash gradient: $\mathrm{d}\varepsilon/\mathrm{d}\alpha = 2 \times 4.99/(\pi \times 9.09) = 0.350$.

$$h_n = 0.25 + 0.465 \times \frac{3.96}{4.99} \times (1 - 0.350) = 0.25 + 0.240 = 0.490$$

The neutral point is $0.490 \times 220 = 108\ \text{mm}$ behind the leading edge. The CG is at $h = 77/220 = 0.350$, so $K_n = 0.490 - 0.350 = 0.140$: a static margin of 14%, or 31 mm. That is a comfortable value.

The slope is $\mathrm{d}C_m/\mathrm{d}\alpha = -4.99 \times 0.140 = -0.70$ per radian. If the builder moves a heavy battery back so that the CG shifts 31 mm aft, the margin is gone. The whole range between "sluggish" and "unflyable" is about 40 mm on this model.

### Worked example: what the tail must carry in cruise and near the stall

The same model has $C_{m,ac} = -0.05$. It cruises at 14 m/s ($q = 120.05\ \text{Pa}$) at $C_L = 0.409$. Find the tail lift needed for trim. Repeat for slow flight at $C_L = 1.0$.

Trim means $C_m = 0$:

$$C_{L,t} = \frac{C_{m,ac} + C_L\,(h - h_{ac})}{V_H}$$

Cruise: $C_{L,t} = (-0.05 + 0.409 \times 0.10)/0.465 = -0.0196$. Tail lift $= 120.05 \times 0.060 \times (-0.0196) = -0.14\ \text{N}$: a small download.

Slow flight: the same weight at $C_L = 1.0$ needs $q = 120.05 \times 0.409/1.0 = 49.1\ \text{Pa}$, a speed of 8.95 m/s. $C_{L,t} = (-0.05 + 1.0 \times 0.10)/0.465 = +0.108$, so the tail lift is $49.1 \times 0.060 \times 0.108 = +0.32\ \text{N}$, now upwards.

The tail load changes sign across the speed range because the nose-up moment of the wing lift about the CG grows with $C_L$, while the camber moment is fixed. With the CG further forward the tail would carry a download at all speeds. That download must be made up by extra wing lift, which costs induced drag, called **trim drag**. Stability is not free.

> [!real] Concorde moved its fuel to stay in trim
> When a wing passes from subsonic to supersonic flight, its aerodynamic centre moves aft, from near the quarter chord towards mid-chord. Concorde would have needed a large, draggy control deflection to hold its nose up. Instead it pumped fuel rearwards into a trim tank in the tail as it accelerated, moving the centre of gravity aft in step with the neutral point, and pumped it forward again before slowing down. Several long-range airliners use a tailplane fuel tank in a similar way to reduce trim drag in cruise.

## Control surfaces

A **control surface** is a hinged flap at the trailing edge of a wing, tailplane or fin. Deflecting it changes the camber of the surface it is attached to, and so its lift, without changing the angle of attack.

**Elevator.** The elevator is the flap on the tailplane. Deflecting it trailing-edge-down by an angle $\delta_e$ adds tail lift $\Delta C_{L,t} = a_t\tau\,\delta_e$, where $\tau$ is the flap effectiveness, about 0.4 to 0.6 for an elevator that makes up 25 to 40% of the tail chord. The moment coefficient changes by

$$\Delta C_m = C_{m\delta}\,\delta_e \qquad\text{with}\qquad C_{m\delta} = -V_H a_t \tau$$

The elevator does not change the slope of the $C_m$ line. It shifts the whole line up or down, and so moves the trim point. To trim at a lift coefficient higher by $\Delta C_L$, the moment balance $-K_n\,\Delta C_L + C_{m\delta}\,\Delta\delta_e = 0$ gives

$$\Delta\delta_e = \frac{K_n\,\Delta C_L}{C_{m\delta}}$$

which is negative: trailing edge up, to fly slower. The elevator movement needed is proportional to the static margin. This sets the **forward CG limit**: with the CG too far forward, the elevator reaches its stop before the wing reaches maximum lift, and the aircraft cannot be flared for landing. The **aft CG limit** is set by stability. Every aircraft's handbook gives both.

**Ailerons.** These are flaps near the wing tips that move in opposite directions. One wing gains lift and the other loses it, giving a rolling moment. As the aircraft rolls, the descending wing meets the air at a higher angle of attack and the rising wing at a lower one, which opposes the roll. This **roll damping** grows with roll rate, so a fixed aileron deflection gives a steady roll *rate*, not a steady roll angle.

**Rudder.** The flap on the vertical fin gives a yawing moment. It is used to balance asymmetric thrust and crosswinds, and to cancel **adverse yaw**: the down-going aileron raises the induced drag of its wing, which swings the nose away from the turn.

Two features of the shape give stability about the other axes. The **fin** behind the CG acts like the feathers of an arrow. In a sideslip it produces a side force that turns the nose into the relative wind, which is directional or "weathercock" stability. **Dihedral**, the upward tilt of the wings, gives roll stability. In a sideslip the wing on the windward side meets the air at a higher angle of attack, and the aircraft rolls away from the slip.

> [!real] Arrows, darts, shuttlecocks and rockets
> An arrow has a heavy point and light feathers, so its centre of gravity is well forward and its aerodynamic forces act far aft. Any yaw produces a restoring moment. A badminton shuttlecock is so strongly stable that it flips nose-first within a few centimetres of leaving the racket. Model rockets follow the same rule: the fins must put the centre of pressure behind the centre of gravity, and hobby practice is to keep at least one body diameter between them.

### Worked example: elevator travel and the forward CG limit

For the model above, take $\tau = 0.5$. Find the change in elevator angle needed to slow from cruise ($C_L = 0.409$) to $C_L = 1.0$. Repeat with the CG moved forward to the quarter chord.

$C_{m\delta} = -0.465 \times 3.96 \times 0.5 = -0.920$ per radian.

With $K_n = 0.140$ and $\Delta C_L = 0.591$:

$$\Delta\delta_e = \frac{0.140 \times 0.591}{-0.920} = -0.0899\ \text{rad} = -5.2^\circ$$

With the CG at $h = 0.25$ the static margin is $0.490 - 0.25 = 0.240$, and

$$\Delta\delta_e = \frac{0.240 \times 0.591}{-0.920} = -0.154\ \text{rad} = -8.8^\circ$$

Moving the CG forward by 22 mm has raised the elevator travel needed by 70%. A nose-heavy model is stable but needs a lot of up-elevator to fly slowly, and may be unable to raise its nose for landing at all.

## How the motion unfolds

Static stability says which way the moments push. The motion that results is a matter of dynamics. A conventional aircraft disturbed in pitch shows two distinct oscillations.

The **short-period mode** is a rapid pitching about the CG at nearly constant speed, with a period of around a second for a model and a few seconds for an airliner. It is the rotational mass-spring-damper of [[robotics/modelling]]: the static margin provides the spring and the tailplane, swinging through the air, provides the damping. It is normally heavily damped.

The **phugoid** is a slow exchange of kinetic and potential energy at nearly constant angle of attack. The aircraft dives and gains speed; the extra lift curves its path upwards; it climbs and loses speed; the lift falls and it sinks again. An energy argument due to Frederick Lanchester gives its period as

$$T_{ph} \approx \pi\sqrt2\,\frac{V}{g}$$

which is $0.45V$ seconds with $V$ in m/s. It depends only on the flight speed. The phugoid is lightly damped, more so the higher the lift-to-drag ratio, but it is slow enough for a pilot or autopilot to control with ease. A free-flight glider launched too fast shows it as a series of swoops.

### Worked example: timing the swoops

Find the phugoid period of the model at 14 m/s and of an airliner at 230 m/s.

Model: $T_{ph} = \pi\sqrt2 \times 14/9.81 = 6.3\ \text{s}$. In one cycle it travels about 89 m.

Airliner: $T_{ph} = \pi\sqrt2 \times 230/9.81 = 104\ \text{s}$. A cycle lasting nearly two minutes is easy for an autopilot to suppress.

## The quadcopter: four thrusts, four commands

A quadcopter has no wing, no tail and no control surfaces. Its only controls are the thrusts of four fixed propellers, $T_1$ to $T_4$. It is useful to compare it with the fixed-wing case point by point.

- It has **no static stability in attitude**. Tilt it and nothing in the aerodynamics pushes it back. A tilted quadcopter simply accelerates sideways.
- It is **underactuated**. It has six degrees of freedom (three positions, three angles) and four controls. It cannot push sideways directly. To move forwards it must first pitch nose-down.
- Its stability comes entirely from **feedback**, the subject of [[robotics/feedback]]. Gyroscopes and accelerometers measure the motion, and a controller commands the motors.

```figure
caption: A quadcopter in the X layout, seen from above. Motors 1 and 2 turn anticlockwise and motors 3 and 4 turn clockwise, so their reaction torques cancel in hover. Speeding up one diagonal pair and slowing the other yaws the aircraft without changing total thrust.
<svg viewBox="0 0 720 400">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <line x1="240" y1="80" x2="480" y2="320" stroke="#a9bfb2" stroke-width="5" stroke-linecap="round"/>
  <line x1="480" y1="80" x2="240" y2="320" stroke="#a9bfb2" stroke-width="5" stroke-linecap="round"/>
  <rect x="328" y="168" width="64" height="64" rx="12" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="480" cy="80" r="62" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="240" cy="320" r="62" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="240" cy="80" r="62" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="480" cy="320" r="62" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M520 80 A40 40 0 1 0 480 120" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <path d="M280 320 A40 40 0 1 0 240 360" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <path d="M200 80 A40 40 0 1 1 240 120" fill="none" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <path d="M440 320 A40 40 0 1 1 480 360" fill="none" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <text x="480" y="87" fill="#e4eeb2" font-size="18" font-weight="600" text-anchor="middle">1</text>
  <text x="240" y="327" fill="#e4eeb2" font-size="18" font-weight="600" text-anchor="middle">2</text>
  <text x="240" y="87" fill="#f0a173" font-size="18" font-weight="600" text-anchor="middle">3</text>
  <text x="480" y="327" fill="#f0a173" font-size="18" font-weight="600" text-anchor="middle">4</text>
  <line x1="360" y1="160" x2="360" y2="34" stroke="#eef3e2" stroke-width="3.5" marker-end="url(#w)"/>
  <text x="348" y="42" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">front (x)</text>
  <line x1="400" y1="200" x2="590" y2="200" stroke="#eef3e2" stroke-width="3.5" marker-end="url(#w)"/>
  <text x="600" y="205" fill="#eef3e2" font-size="15" font-weight="600">right (y)</text>
  <text x="20" y="190" fill="#e4eeb2" font-size="14" font-weight="600">1, 2: anticlockwise</text>
  <text x="20" y="214" fill="#f0a173" font-size="14" font-weight="600">3, 4: clockwise</text>
  <line x1="566" y1="208" x2="566" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="556" y1="208" x2="576" y2="208" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="556" y1="320" x2="576" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <text x="580" y="270" fill="#a9bfb2" font-size="15" font-weight="600">d</text>
</svg>
```

Use the layout of the figure: motor 1 front-right, 2 rear-left, 3 front-left, 4 rear-right. Each motor is offset a distance $d$ from the centre line both sideways and fore-and-aft. Take roll as positive right-side-down, pitch as positive nose-up and yaw as positive nose-right.

**Total thrust** is the sum: $F = T_1 + T_2 + T_3 + T_4$.

**Roll torque** comes from the difference between the left pair (2, 3) and the right pair (1, 4): $\tau_x = d\,(T_2 + T_3 - T_1 - T_4)$.

**Pitch torque** comes from the difference between the front pair (1, 3) and the rear pair (2, 4): $\tau_y = d\,(T_1 + T_3 - T_2 - T_4)$.

**Yaw torque** is more subtle. Each motor must apply a torque to its propeller to overcome the propeller's aerodynamic torque $Q$, and by Newton's third law the frame feels the opposite torque. From [[aerospace/propulsion]], both thrust and torque of a propeller scale with speed squared, so $Q = kT$ with $k = C_P D/(2\pi C_T)$, a length of a few centimetres. Propellers 1 and 2 turn anticlockwise seen from above, so they twist the frame clockwise, nose-right. Propellers 3 and 4 do the opposite: $\tau_z = k\,(T_1 + T_2 - T_3 - T_4)$.

In matrix form:

$$\begin{pmatrix} F \\ \tau_x \\ \tau_y \\ \tau_z \end{pmatrix} = \begin{pmatrix} 1 & 1 & 1 & 1 \\ -d & d & d & -d \\ d & -d & d & -d \\ k & k & -k & -k \end{pmatrix}\begin{pmatrix} T_1 \\ T_2 \\ T_3 \\ T_4 \end{pmatrix}$$

The rows of this matrix are mutually perpendicular, so it is easy to invert. Each thrust is one quarter of each command, with the matching sign:

$$\begin{aligned} T_1 &= \tfrac14\left(F - \tau_x/d + \tau_y/d + \tau_z/k\right) \\ T_2 &= \tfrac14\left(F + \tau_x/d - \tau_y/d + \tau_z/k\right) \\ T_3 &= \tfrac14\left(F + \tau_x/d + \tau_y/d - \tau_z/k\right) \\ T_4 &= \tfrac14\left(F - \tau_x/d - \tau_y/d - \tau_z/k\right) \end{aligned}$$

This is the **motor mixer**. The flight controller's attitude loops produce the four commands, and the mixer converts them to motor thrusts. Because thrust goes with speed squared, the motor speed command is then proportional to the square root of the thrust.

### From torque to motion

Each torque produces an angular acceleration about its axis. For roll, with moment of inertia $I_x$ (see [[foundations/rotation]]) and roll angle $\phi$,

$$I_x\,\ddot\phi = \tau_x$$

and similarly for pitch and yaw. Translation follows from tilt. If the quadcopter holds its height while tilted by an angle $\theta$, the vertical component of thrust balances the weight, $F\cos\theta = mg$, and the horizontal component accelerates it:

$$a = \frac{F\sin\theta}{m} = g\tan\theta$$

So position is controlled through attitude, and attitude through torque: a chain of integrations. A torque command changes angular acceleration at once, angle after two integrations, and position after four. This is why a quadcopter needs fast, well-tuned inner loops, the subject of [[robotics/pid]].

### Worked example: mixing a roll and yaw command

A 1.5 kg quadcopter has its motors 0.225 m from the centre along the arms, so $d = 0.225/\sqrt2 = 0.159\ \text{m}$. Its propellers have diameter 0.254 m, $C_T = 0.11$ and $C_P = 0.045$. In hover the controller asks for a roll torque of $+0.10\ \text{N m}$ and a yaw torque of $+0.02\ \text{N m}$, with no pitch torque. Find the four thrusts.

Torque-to-thrust ratio: $k = C_P D/(2\pi C_T) = 0.045 \times 0.254/(2\pi \times 0.11) = 0.0165\ \text{m}$.

Hover thrust: $F = 1.5 \times 9.81 = 14.715\ \text{N}$, so $F/4 = 3.679\ \text{N}$.

Roll term: $\tau_x/(4d) = 0.10/(4 \times 0.159) = 0.157\ \text{N}$. Yaw term: $\tau_z/(4k) = 0.02/(4 \times 0.0165) = 0.302\ \text{N}$.

$$\begin{aligned} T_1 &= 3.679 - 0.157 + 0.302 = 3.824\ \text{N} \\ T_2 &= 3.679 + 0.157 + 0.302 = 4.138\ \text{N} \\ T_3 &= 3.679 + 0.157 - 0.302 = 3.534\ \text{N} \\ T_4 &= 3.679 - 0.157 - 0.302 = 3.219\ \text{N} \end{aligned}$$

Check: the sum is 14.715 N, so the height is held. The left pair exceeds the right pair by $0.629\ \text{N}$, and $0.159 \times 0.629 = 0.10\ \text{N m}$.

The yaw command was five times smaller than the roll command, yet it needed twice the change in thrust. The lever arm for yaw is $k = 17\ \text{mm}$ against $d = 159\ \text{mm}$ for roll. Yaw is always the weakest axis of a multirotor, and it is the first to saturate.

### Worked example: tilt, acceleration and forward flight

The same quadcopter has roll inertia $I_x = 0.015\ \text{kg m}^2$. (a) Find the roll acceleration produced by $0.10\ \text{N m}$. (b) Find its horizontal acceleration when tilted $10^\circ$ at constant height. (c) Its drag area is $C_DA = 0.03\ \text{m}^2$. Find the tilt angle and total thrust for steady flight at 15 m/s at sea level.

**(a)** $\ddot\phi = \tau_x/I_x = 0.10/0.015 = 6.7\ \text{rad/s}^2$.

**(b)** $a = g\tan 10^\circ = 9.81 \times 0.1763 = 1.73\ \text{m/s}^2$.

**(c)** Drag: $D = \tfrac12 \times 1.225 \times 15^2 \times 0.03 = 4.13\ \text{N}$. In steady flight the horizontal component of thrust equals the drag and the vertical component equals the weight:

$$\tan\theta = \frac{D}{mg} = \frac{4.13}{14.715} = 0.281 \qquad \theta = 15.7^\circ$$

$F = mg/\cos\theta = 14.715/0.963 = 15.28\ \text{N}$, 3.9% more than in hover. The top speed of a multirotor is reached when the tilt needed leaves no spare thrust to hold height.

## Going deeper

### The short-period mode as a spring and mass

Hold the speed constant and let the aircraft pitch about its CG. A change $\Delta\alpha$ in angle of attack gives a moment $M = qSc\,(\mathrm{d}C_m/\mathrm{d}\alpha)\,\Delta\alpha = -qSc\,a\,K_n\,\Delta\alpha$. With pitch inertia $I_y$ and no damping,

$$I_y\,\Delta\ddot\alpha = -\left(qSc\,a\,K_n\right)\Delta\alpha$$

This is simple harmonic motion with natural frequency

$$\omega_{sp} \approx \sqrt{\frac{qSc\,a\,K_n}{I_y}}$$

The static margin is the stiffness of the spring. With $K_n > 0$ the aircraft oscillates about trim; with $K_n < 0$ the solution is an exponential divergence. For the model, with $I_y = 0.10\ \text{kg m}^2$: $qSc\,a\,K_n = 120.05 \times 0.44 \times 0.22 \times 4.99 \times 0.140 = 8.10\ \text{N m/rad}$, so $\omega_{sp} = \sqrt{81.0} = 9.0\ \text{rad/s}$ and the period is 0.70 s. The frequency rises with speed, since $q \propto V^2$. In the full equations the tail adds a damping term proportional to pitch rate.

### Relaxed stability and fly-by-wire

A large static margin costs trim drag and makes an aircraft slow to manoeuvre. If a computer can provide stability instead, the designer can move the CG aft. The General Dynamics F-16, which entered service in the late 1970s, was among the first production aircraft designed to be statically unstable in pitch at subsonic speeds and flown through a fly-by-wire computer. Its tail lifts upwards in trim, and it responds very quickly. The price is total dependence on the sensors, computers and actuators. The divergence of an unstable aircraft doubles in a fraction of a second, which is faster than a human can correct.

A multirotor is the extreme case of the same idea: it has no natural stability at all, and its handling is whatever the control law makes it.

### Worked example: tuning a quadcopter's roll loop

The quadcopter above ($I_x = 0.015\ \text{kg m}^2$, $d = 0.159\ \text{m}$, hover thrust 3.679 N per motor, maximum thrust 7.36 N per motor) uses the control law $\tau_x = -K_p\,\phi - K_d\,\dot\phi$, where $\phi$ is the roll error. (a) Choose $K_p$ and $K_d$ for a natural frequency of 12 rad/s and a damping ratio of 0.7. (b) Find the motor thrusts at the instant a $20^\circ$ error appears, with the aircraft not yet rotating. (c) Find the largest error the loop can handle without a motor saturating, while holding total thrust at the hover value. (d) Estimate the settling time.

**(a)** Substituting the control law into $I_x\ddot\phi = \tau_x$:

$$I_x\ddot\phi + K_d\dot\phi + K_p\phi = 0$$

Compare with the standard second-order form $\ddot\phi + 2\zeta\omega_n\dot\phi + \omega_n^2\phi = 0$ from [[robotics/modelling]]:

$$K_p = I_x\omega_n^2 = 0.015 \times 12^2 = 2.16\ \text{N m/rad} \qquad K_d = 2\zeta\omega_n I_x = 2 \times 0.7 \times 12 \times 0.015 = 0.252\ \text{N m s/rad}$$

**(b)** $\phi = 20^\circ = 0.349\ \text{rad}$ and $\dot\phi = 0$, so $|\tau_x| = 2.16 \times 0.349 = 0.754\ \text{N m}$. The mixer changes each motor by $\tau_x/(4d) = 0.754/(4 \times 0.159) = 1.185\ \text{N}$. Two motors go to $3.679 + 1.185 = 4.86\ \text{N}$ and two to $3.679 - 1.185 = 2.49\ \text{N}$. All are within range.

**(c)** A motor cannot go below zero or above 7.36 N. Holding the total at hover, the largest change per motor is 3.679 N, so the largest torque is $4d \times 3.679 = 2.34\ \text{N m}$. That corresponds to an error of $2.34/2.16 = 1.08\ \text{rad} = 62^\circ$. Beyond this the response is no longer linear.

**(d)** For a damping ratio of 0.7 the response settles to within 2% in about $4/(\zeta\omega_n) = 4/(0.7 \times 12) = 0.48\ \text{s}$.

In a real controller the motors take tens of milliseconds to change speed, the sensors are noisy and the loop runs in discrete steps. All three limit how high $\omega_n$ can be pushed before the loop oscillates. Larger propellers have more inertia and respond more slowly, which is why big multirotors feel less agile than small ones. The complete treatment, with an integral term to remove steady errors, is in [[robotics/pid]], and the attitude estimate itself comes from [[robotics/estimation]].

## Explore it

```lab
title: Balance point and trim
intro: Move the centre of gravity, resize the tail and set the tail angle, then see whether the aircraft is stable and where it trims.
var h = 35 | 10..70 step 1 | CG position | % of chord
var VH = 0.46 | 0.2..1.0 step 0.01 | Tail volume coefficient |
var alpha = 4 | -2..12 step 0.5 | Angle of attack from zero lift | degrees
var Cmac = -0.05 | -0.15..0.05 step 0.005 | Wing moment coefficient |
var it = 2 | -2..6 step 0.25 | Tail setting angle, nose down | degrees
const a = 4.99
const at = 3.96
const de = 0.35
out hn = 25 + 100*VH*(at/a)*(1 - de) | Neutral point | % of chord
out Kn = hn - h | Static margin | % of chord
out Cm0 = Cmac + VH*at*rad(it) | Moment coefficient at zero lift |
out slope = -a*Kn/100*pi/180 | Slope of the moment line | per degree
out Cm = Cm0 + slope*alpha | Pitching moment coefficient |
out CL = a*rad(alpha) | Wing lift coefficient |
plot Cm vs alpha | Pitching moment coefficient against angle of attack
line trim = 0 | Trim: zero moment
try: Find the angle of attack where the line crosses zero: that is the trim point. Move the CG back until the static margin is zero and describe the line. Then move the CG forward to 20% and find the tail setting needed to trim at a lift coefficient of 1.0. What does that tell you about the forward CG limit?
```

## Formulas to know

- $\dfrac{\mathrm{d}C_m}{\mathrm{d}\alpha} < 0 \quad\text{and}\quad C_{m0} > 0$ :: the two conditions for stable, trimmed flight at positive lift
- $C_m = C_{m,ac} + C_L\,(h - h_{ac}) - V_H\,C_{L,t}$ :: pitching moment about the CG for a wing and tail
- $V_H = \dfrac{l_t S_t}{c\,S}$ :: tail volume coefficient
- $h_n = h_{ac} + V_H\,\dfrac{a_t}{a}\left(1 - \dfrac{\mathrm{d}\varepsilon}{\mathrm{d}\alpha}\right)$ :: neutral point as a fraction of chord behind the leading edge
- $K_n = h_n - h,\quad \dfrac{\mathrm{d}C_m}{\mathrm{d}\alpha} = -a\,K_n$ :: static margin, and its link to the slope of the moment line
- $\Delta\delta_e = \dfrac{K_n\,\Delta C_L}{C_{m\delta}},\quad C_{m\delta} = -V_H a_t\tau$ :: elevator change needed to change the trimmed lift coefficient
- $T_{ph} \approx \pi\sqrt2\,\dfrac{V}{g}$ :: period of the phugoid oscillation
- $\tau_x = d\,(T_2 + T_3 - T_1 - T_4),\quad \tau_z = k\,(T_1 + T_2 - T_3 - T_4)$ :: roll and yaw torques of an X quadcopter with the motor numbering of this lesson
- $I_x\ddot\phi = \tau_x,\quad a = g\tan\theta$ :: attitude dynamics about one axis, and horizontal acceleration at tilt $\theta$ with height held
- $K_p = I\omega_n^2,\quad K_d = 2\zeta\omega_n I$ :: proportional and derivative gains for a chosen natural frequency and damping ratio

## Watch out

- The neutral point is fixed by the shape of the aircraft. The centre of gravity is fixed by how it is loaded. Stability depends on the distance between them, not on either alone.
- "Nose-heavy" is not the same as "safe". A CG too far forward is stable but may leave too little elevator to flare or to fly slowly.
- The centre of pressure is not the neutral point. The centre of pressure moves with angle of attack and is the wrong reference for stability.
- A tailplane often carries a download. Do not assume all surfaces lift upwards.
- Static stability does not guarantee a pleasant aircraft. The motion can still oscillate; that is a matter of dynamic stability and damping.
- Ailerons command roll rate, not roll angle. Returning the stick to centre stops the roll but does not level the wings.
- A quadcopter's mixer signs depend on the motor numbering and the propeller directions. One swapped motor or one wrong propeller turns negative feedback into positive feedback, and the aircraft flips on take-off.
- Yaw authority on a multirotor is weak, because the reaction-torque lever arm $k$ is about a tenth of the arm $d$.

## Check yourself

1. [mcq] For an aircraft to be statically stable in pitch, the slope of its pitching-moment coefficient about the CG against angle of attack must be
   - ( ) positive
   - ( ) zero
   - (x) negative
   - ( ) equal to the lift slope
   > A nose-up disturbance must produce a nose-down (negative) change in moment.
2. [mcq] The neutral point of an aircraft is
   - ( ) the point where the weight acts
   - ( ) the centre of pressure of the wing
   - (x) the CG position at which the pitching moment would not change with angle of attack
   - ( ) the quarter-chord point of the tailplane
   > It is the aerodynamic centre of the whole aircraft. Stability requires the CG ahead of it.
3. [mcq] Why can an ordinary cambered wing, on its own, not be both stable and trimmed at positive lift?
   - ( ) It has no aerodynamic centre
   - (x) Stability needs the CG ahead of the aerodynamic centre, but then the moment at zero lift, $C_{m,ac}$, is negative
   - ( ) Its lift slope is too small
   - ( ) It always stalls first
   > With $C_m = C_{m,ac} + C_L(h - h_{ac})$, a negative slope and a negative intercept give a line that never crosses zero at positive $C_L$.
4. [mcq] A model's battery is moved rearwards so that the CG ends up behind the neutral point. In flight the model will
   - ( ) fly more slowly but stably
   - ( ) need more up-elevator
   - (x) diverge in pitch after any disturbance unless corrected continuously
   - ( ) be unaffected, because the wing has not changed
   > The static margin is negative, so the moment line has positive slope.
5. [mcq] Increasing the tail volume coefficient of an aircraft
   - ( ) moves the neutral point forward
   - (x) moves the neutral point aft, allowing a more rearward CG
   - ( ) has no effect on stability
   - ( ) reduces the wing's lift slope
   > $h_n = h_{ac} + V_H(a_t/a)(1 - \mathrm{d}\varepsilon/\mathrm{d}\alpha)$ increases with $V_H$.
6. [mcq] Deflecting the elevator of a stable aircraft and holding it there
   - ( ) changes the slope of the moment line
   - ( ) changes the neutral point
   - (x) shifts the moment line, so the aircraft trims at a new angle of attack and speed
   - ( ) makes the aircraft unstable
   > $\Delta C_m = C_{m\delta}\delta_e$ is independent of $\alpha$: the line moves up or down without rotating.
7. [mcq] To yaw nose-right without changing height or tilting, the quadcopter of this lesson should
   - ( ) speed up the two right-hand motors
   - ( ) speed up all four motors
   - (x) speed up the two anticlockwise propellers and slow the two clockwise ones by the same amount
   - ( ) speed up the two front motors
   > Anticlockwise propellers react on the frame clockwise (nose-right). The diagonal pairs keep roll and pitch torques at zero, and equal and opposite changes keep total thrust constant.
8. [mcq] A quadcopter is described as underactuated because
   - ( ) its motors are too weak
   - ( ) it has no gyroscopes
   - (x) it has four independent controls but six degrees of freedom
   - ( ) it cannot yaw
   > It cannot generate a sideways force directly. It must tilt to translate.
9. [num] A tailplane of area $0.05\ \text{m}^2$ sits on a tail arm of 0.80 m behind a wing of area $0.40\ \text{m}^2$ and chord 0.20 m. Find the tail volume coefficient.
   = 0.50 ± 0.005 | calc: 0.8*0.05/(0.2*0.4)
   > $V_H = l_tS_t/(cS) = 0.04/0.08 = 0.50$.
10. [num] An aircraft has $h_{ac} = 0.25$, $V_H = 0.5$, $a_t/a = 0.8$ and $\mathrm{d}\varepsilon/\mathrm{d}\alpha = 0.35$. Find its neutral point as a fraction of chord.
   = 0.51 ± 0.005 | calc: 0.25+0.5*0.8*0.65
   > $h_n = 0.25 + 0.5 \times 0.8 \times 0.65 = 0.51$.
11. [num] A model has its neutral point at 46% of the chord and its CG at 32%. The chord is 250 mm. Find the static margin in millimetres.
   = 35 ± 0.5 mm | calc: (0.46-0.32)*250
   > $K_n = 0.14$, and $0.14 \times 250 = 35\ \text{mm}$.
12. [num] An aircraft has a wing lift slope of 5.0 per radian and a static margin of 0.12. Find $\mathrm{d}C_m/\mathrm{d}\alpha$ per radian, with its sign.
   = -0.60 ± 0.01 per radian | calc: -5.0*0.12
   > $\mathrm{d}C_m/\mathrm{d}\alpha = -aK_n = -0.60$ per radian.
13. [num] Estimate the phugoid period, in seconds, of a light aircraft flying at 60 m/s ($g = 9.81\ \text{m/s}^2$).
   = 27.2 ± 0.3 s | calc: pi*sqrt(2)*60/9.81
   > $T_{ph} = \pi\sqrt2\,V/g = 4.443 \times 60/9.81 = 27.2\ \text{s}$.
14. [num] A quadcopter holds its height while tilted at $20^\circ$. Find its horizontal acceleration in m/s² ($g = 9.81\ \text{m/s}^2$), neglecting drag.
   = 3.57 ± 0.04 m/s² | calc: 9.81*tan(rad(20))
   > $a = g\tan\theta = 9.81 \times 0.364 = 3.57\ \text{m/s}^2$.
15. [num] The two left motors of a quadcopter each produce 4.5 N and the two right motors 3.5 N. The sideways offset of each motor is $d = 0.15\ \text{m}$ and the roll inertia is $0.012\ \text{kg m}^2$. Find the roll acceleration in rad/s².
   = 25 ± 0.3 rad/s² | calc: 0.15*(9-7)/0.012
   > $\tau_x = d(T_\text{left} - T_\text{right}) = 0.15 \times (9.0 - 7.0) = 0.30\ \text{N m}$. $\ddot\phi = 0.30/0.012 = 25\ \text{rad/s}^2$.
16. [num] On a quadcopter with torque-to-thrust ratio $k = 0.016\ \text{m}$, the two anticlockwise propellers each produce 4.2 N and the two clockwise propellers 3.8 N. Find the yaw torque in N m.
   = 0.0128 ± 0.0002 N m | calc: 0.016*(8.4-7.6)
   > $\tau_z = k(T_\text{ccw} - T_\text{cw}) = 0.016 \times 0.8 = 0.0128\ \text{N m}$.
17. [num] An aircraft has $C_{m,ac} = -0.08$, $V_H = 0.5$ and its CG 8% of the chord behind the wing's aerodynamic centre. Find the tail lift coefficient needed for trim at $C_L = 0.5$, with its sign.
   = -0.08 ± 0.002 | calc: (-0.08+0.5*0.08)/0.5
   > $C_{L,t} = [C_{m,ac} + C_L(h - h_{ac})]/V_H = (-0.08 + 0.04)/0.5 = -0.08$: a download.
18. [num] An aircraft has static margin 0.10, $V_H = 0.5$, tail lift slope 4.0 per radian and elevator effectiveness $\tau = 0.5$. Find the magnitude of the elevator deflection change, in degrees, needed to raise the trimmed lift coefficient by 0.6.
   = 3.44 ± 0.04 degrees | calc: deg(0.10*0.6/(0.5*4.0*0.5))
   > $|C_{m\delta}| = V_Ha_t\tau = 1.0$ per rad. $|\Delta\delta_e| = K_n\Delta C_L/|C_{m\delta}| = 0.06\ \text{rad} = 3.44^\circ$, trailing edge up.
19. [num] A wing of chord 240 mm belongs to an aircraft whose neutral point is at 48% chord. What is the furthest aft the CG may be, in millimetres behind the leading edge, if the static margin must be at least 5%?
   = 103.2 ± 1 mm | calc: (0.48-0.05)*240
   > $h_\text{max} = 0.48 - 0.05 = 0.43$, and $0.43 \times 240 = 103.2\ \text{mm}$.
20. [num] A roll loop for a quadcopter with roll inertia $0.020\ \text{kg m}^2$ is to have a natural frequency of 10 rad/s and a damping ratio of 0.7. Find the derivative gain $K_d$ in N m s/rad.
   = 0.28 ± 0.003 N m s/rad | calc: 2*0.7*10*0.02
   > $K_d = 2\zeta\omega_nI = 2 \times 0.7 \times 10 \times 0.020 = 0.28$. The proportional gain is $I\omega_n^2 = 2.0\ \text{N m/rad}$.
21. [num] A 2.0 kg quadcopter with drag area $C_DA = 0.04\ \text{m}^2$ flies steadily at 18 m/s at sea level ($\rho = 1.225\ \text{kg/m}^3$, $g = 9.81\ \text{m/s}^2$). Find its tilt angle in degrees.
   = 22.0 ± 0.3 degrees | calc: deg(atan(0.5*1.225*18^2*0.04/(2*9.81)))
   > $D = \tfrac12 \times 1.225 \times 324 \times 0.04 = 7.94\ \text{N}$. $\tan\theta = D/(mg) = 7.94/19.62 = 0.405$, so $\theta = 22.0^\circ$.
22. [num] Using the mixer of this lesson with $d = 0.16\ \text{m}$ and $k = 0.016\ \text{m}$, find the thrust of motor 2 (rear-left), in newtons, for the commands $F = 20\ \text{N}$, $\tau_x = +0.20\ \text{N m}$, $\tau_y = -0.10\ \text{N m}$ and $\tau_z = +0.010\ \text{N m}$.
   = 5.625 ± 0.03 N | calc: 5+0.2/(4*0.16)+0.1/(4*0.16)+0.01/(4*0.016)
   > $T_2 = \tfrac14(F + \tau_x/d - \tau_y/d + \tau_z/k) = 5 + 0.3125 + 0.1563 + 0.1563 = 5.625\ \text{N}$.
23. [num] An aircraft flies at a dynamic pressure of 150 Pa. It has wing area $0.50\ \text{m}^2$, chord 0.25 m, lift slope 4.8 per radian, static margin 0.10 and pitch inertia $0.12\ \text{kg m}^2$. Neglecting damping, estimate the natural frequency of its short-period mode in rad/s.
   = 8.66 ± 0.09 rad/s | calc: sqrt(150*0.5*0.25*4.8*0.1/0.12)
   > Stiffness $= qSc\,aK_n = 150 \times 0.5 \times 0.25 \times 4.8 \times 0.1 = 9.0\ \text{N m/rad}$. $\omega = \sqrt{9.0/0.12} = 8.66\ \text{rad/s}$, a period of 0.73 s.
24. [open] Starting from the moments about the centre of gravity of a wing and a tailplane, derive the expression for the neutral point. State your assumptions.
   > Mark scheme: wing lift at the wing AC plus constant $C_{m,ac}$; tail lift at arm $l_t$ behind the CG; divide by $qSc$ to get $C_m = C_{m,ac} + C_L(h - h_{ac}) - V_HC_{L,t}$ with $V_H = l_tS_t/(cS)$. Tail angle of attack $\alpha_t = \alpha(1 - \mathrm{d}\varepsilon/\mathrm{d}\alpha) - i_t$ because of downwash; $C_{L,t} = a_t\alpha_t$; $C_L = a\alpha$. Differentiate: $\mathrm{d}C_m/\mathrm{d}\alpha = a[(h - h_{ac}) - V_H(a_t/a)(1 - \mathrm{d}\varepsilon/\mathrm{d}\alpha)]$. Set to zero: $h_n = h_{ac} + V_H(a_t/a)(1 - \mathrm{d}\varepsilon/\mathrm{d}\alpha)$. Assumptions: small angles, linear lift curves, drag and thrust moments neglected, tail dynamic pressure equal to free stream, fuselage contribution neglected, $l_t$ treated as constant, total lift taken as wing lift.
25. [open] A friend's new RC glider climbs steeply after launch, stalls, dives, and repeats this until it reaches the ground. Give two possible causes in terms of the ideas of this lesson, and say how to tell them apart and fix each.
   > Mark scheme: the motion is a phugoid-like oscillation excited by being out of trim, or a pitch divergence. Cause 1: trimmed for too low a speed (too much up-elevator or too much tail incidence) so that at launch speed there is a large nose-up moment; a stable aircraft then swoops with a period of roughly $0.45V$ seconds. Fix: reduce up-trim, launch nearer the trim speed. Cause 2: CG too far aft, giving a small or negative static margin, so pitch is barely stable and any disturbance grows; fix by moving the CG forward (nose weight) to give a margin of 5 to 15%. Telling apart: check the CG against the calculated neutral point; a glide test from a gentle hand launch that settles into steady swoops of constant size suggests trim, while increasingly violent pitching or sensitivity to tiny elevator inputs suggests aft CG. Credit for noting that adding nose weight then needs re-trimming.
26. [open] Explain how a quadcopter moves forwards, starting from the four motor thrusts. Include the role of the mixer, the reason the propellers turn in opposite directions in pairs, and why a controller is essential.
   > Mark scheme: to move forwards it must pitch nose-down; the mixer reduces the thrust of the front pair and raises the rear pair equally, giving a pitch torque $d(T_\text{front} - T_\text{rear})$ with total thrust unchanged; torque gives angular acceleration $\tau/I$, so the pitch angle builds; the tilted thrust has a horizontal component giving $a = g\tan\theta$, and total thrust must rise by $1/\cos\theta$ to hold height; drag eventually balances the horizontal thrust component. Propellers turn in opposite pairs so that reaction torques cancel in hover and can be unbalanced deliberately for yaw without changing total thrust or roll and pitch torques. A controller is essential because the vehicle has no restoring moment in attitude (no static stability), angle is a double integral of torque so any imbalance grows quickly, and four inputs must be coordinated to control six degrees of freedom; gyros and accelerometers feed attitude loops that run at hundreds of hertz or more.

## Key terms

- **Trim**: a flight condition in which the net force and net moment on the aircraft are zero.
- **Static stability**: the tendency of an aircraft to generate moments that oppose a disturbance from trim.
- **Dynamic stability**: the property that the motion following a disturbance dies away over time.
- **Centre of gravity**: the point through which the weight acts and about which the aircraft rotates.
- **Tail volume coefficient**: $V_H = l_tS_t/(cS)$, the size and arm of the tailplane relative to the wing.
- **Neutral point**: the CG position at which the pitching moment does not change with angle of attack; the aerodynamic centre of the whole aircraft.
- **Static margin**: the distance of the CG ahead of the neutral point, as a fraction of the chord.
- **Downwash angle**: the angle through which the wing deflects the airflow that reaches the tail.
- **Elevator**: the hinged surface on the tailplane that controls pitch and sets the trim speed.
- **Aileron**: hinged surfaces near the wing tips that move in opposite directions to control roll.
- **Dihedral**: the upward angle of the wings from root to tip, which gives roll stability in a sideslip.
- **Phugoid**: a slow oscillation in which an aircraft exchanges speed and height at nearly constant angle of attack.
- **Short-period mode**: a fast, well-damped pitching oscillation about the centre of gravity.
- **Motor mixer**: the set of equations that converts thrust, roll, pitch and yaw commands into individual motor commands.
- **Underactuated**: having fewer independent controls than degrees of freedom.
- **Fly-by-wire**: a control system in which a computer sits between the pilot's commands and the control surfaces.
