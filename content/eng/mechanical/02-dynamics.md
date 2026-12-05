---
id: dynamics
title: Dynamics: particles, rigid bodies, energy and momentum
stage: Mechanics of machines
minutes: 130
summary: Predict how machines move by choosing the right tool: force and acceleration, work and energy, or impulse and momentum, for particles and for rotating rigid bodies.
real: How a falling 50 kg weight throws a ball at 40 km/h
keywords: dynamics, acceleration, polar coordinates, coriolis acceleration, centripetal, cornering, how fast can i take a corner, moment of inertia, parallel axis theorem, angular acceleration, torque needed to spin, motor torque for arm, flywheel, rolling, work energy, kinetic energy of rotation, impulse, momentum, collision, impact force, coefficient of restitution, angular momentum, gyroscope, precession, how fast will my trebuchet throw, how much torque does my motor need
builds: trebuchet, go-kart, robot arm, catapult, flywheel, bike, drone, combat robot, pinball machine, pendulum clock, spinning top, marble run, engine, pile driver, yo-yo
prereq: statics
---

## First look

In statics nothing accelerated, so the forces had to balance. Now let them not balance. A go-kart leans on its tyres through a corner, a robot arm snaps from one pose to another, a trebuchet beam swings and lets go. In each case an engineer has to answer one of three questions. What force is needed for this motion? How fast will it be going after it has moved this far? What happens in the instant of an impact?

Dynamics gives a separate tool for each question, all of them forms of Newton's second law. In this lesson you will describe motion in the coordinates that suit the machine, including polar coordinates and their surprising extra terms. You will apply force and acceleration, work and energy, and impulse and momentum to particles, then extend all three to rigid bodies that rotate, using the moment of inertia. You will finish with the strange but entirely Newtonian behaviour of a gyroscope.

## Describing motion along a path

**Kinematics** describes motion without asking what causes it. For a particle with position vector $\mathbf{r}(t)$, velocity is $\mathbf{v} = d\mathbf{r}/dt$ and acceleration is $\mathbf{a} = d\mathbf{v}/dt$. In fixed Cartesian axes the components are simply $a_x = \ddot{x}$ and $a_y = \ddot{y}$, where a dot means a derivative with respect to time. That suits projectiles and anything that moves in straight lines.

For motion along a straight line there is one more relation worth carrying. By the chain rule, $a = \dfrac{dv}{dt} = \dfrac{dv}{ds}\dfrac{ds}{dt}$, where $s$ is distance along the line, so

$$a = v\,\frac{dv}{ds}$$

This links acceleration to position without time. For constant $a$ it integrates to $v^2 = v_0^2 + 2a(s - s_0)$.

When the path is known, as it is for a car on a road or a carriage on a track, it is more natural to use directions that move with the particle. Let $\mathbf{e}_t$ be the unit vector along the path in the direction of travel, and $\mathbf{e}_n$ the unit vector perpendicular to it, pointing towards the centre of curvature. The velocity is always along the path:

$$\mathbf{v} = v\,\mathbf{e}_t$$

Differentiate with the product rule. The speed $v$ can change, and so can the direction $\mathbf{e}_t$. In a short time $dt$ the particle moves $ds = v\,dt$ along an arc of radius $\rho$ (the **radius of curvature**), so the tangent turns through an angle $d\phi = ds/\rho$. A unit vector that turns through $d\phi$ changes by $d\phi$ in the perpendicular direction, so $\dot{\mathbf{e}}_t = (v/\rho)\,\mathbf{e}_n$. Therefore

$$\mathbf{a} = \dot{v}\,\mathbf{e}_t + \frac{v^2}{\rho}\,\mathbf{e}_n$$

The **tangential** component $\dot{v}$ changes the speed. The **normal** component $v^2/\rho$ changes the direction and always points to the inside of the curve. A car at constant speed on a bend is still accelerating, at $v^2/\rho$ towards the centre, and something must supply that force.

## Polar coordinates

Many machines have a part that slides along an arm while the arm rotates: the trolley on a tower crane, the carriage of a robot with a telescoping link, a bead in a centrifuge. For these, describe the particle by its distance $r$ from a fixed origin and the angle $\theta$ of the arm from a fixed line.

Define unit vectors that travel with the particle: $\mathbf{e}_r$ along the arm, pointing outwards, and $\mathbf{e}_\theta$ perpendicular to it, in the direction of increasing $\theta$. In fixed Cartesian components,

$$\mathbf{e}_r = (\cos\theta,\ \sin\theta) \qquad \mathbf{e}_\theta = (-\sin\theta,\ \cos\theta)$$

These rotate with the arm, so they have time derivatives. Differentiate each with the chain rule:

$$\dot{\mathbf{e}}_r = (-\sin\theta,\ \cos\theta)\,\dot\theta = \dot\theta\,\mathbf{e}_\theta \qquad \dot{\mathbf{e}}_\theta = (-\cos\theta,\ -\sin\theta)\,\dot\theta = -\dot\theta\,\mathbf{e}_r$$

```figure
caption: Left: the velocity has a radial part along the arm and a transverse part across it. Right: when the arm turns by dθ, the unit vector along it changes by dθ in the transverse direction.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <line x1="60" y1="300" x2="440" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="60" y1="300" x2="305.7" y2="127.9" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <path d="M130 300 A70 70 0 0 0 117.3 259.9" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="140" y="280" fill="#a9bfb2" font-size="16">θ</text>
  <text x="168" y="208" fill="#eef3e2" font-size="16" font-weight="600">r</text>
  <text x="44" y="318" fill="#eef3e2" font-size="16" font-weight="600">O</text>
  <path d="M332 292 C324 220 312 170 305.7 127.9" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="344" y="262" fill="#a9bfb2" font-size="14">path</text>
  <line x1="305.7" y1="127.9" x2="338.6" y2="104.8" stroke="#eef3e2" stroke-width="3" marker-end="url(#w)"/>
  <line x1="305.7" y1="127.9" x2="259.5" y2="62" stroke="#eef3e2" stroke-width="3" marker-end="url(#w)"/>
  <line x1="338.6" y1="104.8" x2="292.4" y2="38.9" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <line x1="259.5" y1="62" x2="292.4" y2="38.9" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <line x1="305.7" y1="127.9" x2="292.4" y2="38.9" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <circle cx="305.7" cy="127.9" r="6" fill="#e4eeb2"/>
  <text x="300" y="24" fill="#e4eeb2" font-size="16" font-weight="600">v</text>
  <text x="350" y="112" fill="#eef3e2" font-size="14">radial part</text>
  <text x="246" y="66" fill="#eef3e2" font-size="14" text-anchor="end">transverse part</text>
  <text x="322" y="150" fill="#eef3e2" font-size="16" font-weight="600">P</text>
  <line x1="530" y1="270" x2="700" y2="270" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="530" y1="270" x2="652.9" y2="184" stroke="#eef3e2" stroke-width="3" marker-end="url(#w)"/>
  <line x1="530" y1="270" x2="616" y2="147.1" stroke="#eef3e2" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#w)"/>
  <line x1="655" y1="181" x2="621" y2="147" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <path d="M579.1 235.6 A60 60 0 0 0 564.4 220.9" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="600" y="254" fill="#a9bfb2" font-size="15">dθ</text>
  <text x="660" y="208" fill="#eef3e2" font-size="15" font-weight="600">before</text>
  <text x="560" y="140" fill="#eef3e2" font-size="15" font-weight="600">after</text>
  <text x="652" y="150" fill="#e4eeb2" font-size="15" font-weight="600">change</text>
  <text x="615" y="306" fill="#a9bfb2" font-size="14" text-anchor="middle">unit vector along the arm</text>
</svg>
```

Now the position is $\mathbf{r} = r\,\mathbf{e}_r$. Differentiate once:

$$\mathbf{v} = \dot{r}\,\mathbf{e}_r + r\,\dot{\mathbf{e}}_r = \dot{r}\,\mathbf{e}_r + r\dot\theta\,\mathbf{e}_\theta$$

The radial part $\dot{r}$ is the speed of sliding along the arm. The transverse part $r\dot\theta$ is the speed from the arm's rotation. Differentiate again, term by term:

$$\mathbf{a} = \ddot{r}\,\mathbf{e}_r + \dot{r}\,\dot{\mathbf{e}}_r + \dot{r}\dot\theta\,\mathbf{e}_\theta + r\ddot\theta\,\mathbf{e}_\theta + r\dot\theta\,\dot{\mathbf{e}}_\theta$$

Substitute the derivatives of the unit vectors and collect:

$$\mathbf{a} = (\ddot{r} - r\dot\theta^2)\,\mathbf{e}_r + (r\ddot\theta + 2\dot{r}\dot\theta)\,\mathbf{e}_\theta$$

Each of the four terms has a meaning.

- $\ddot{r}$: the sliding speeds up or slows down.
- $-r\dot\theta^2$: the **centripetal** term, directed inwards. It is the $v^2/\rho$ of circular motion.
- $r\ddot\theta$: the arm's rotation speeds up or slows down.
- $2\dot{r}\dot\theta$: the **Coriolis** term. It appears only when the particle slides along an arm that is rotating. Half of it comes from the radial velocity changing direction as the arm turns. The other half comes from the transverse speed $r\dot\theta$ growing as the particle moves outwards to a larger radius.

> [!watch] The radial acceleration is not just $\ddot{r}$
> A bead at a fixed radius on a spinning arm has $\ddot{r} = 0$ but still accelerates inwards at $r\dot\theta^2$. Likewise a trolley running outwards at constant speed on a crane that slews at constant rate has a sideways acceleration $2\dot{r}\dot\theta$, and the jib must push on it sideways.

## Force and acceleration for a particle

Newton's second law, $\sum\mathbf{F} = m\mathbf{a}$, holds component by component in whichever directions you choose. The method is the one from [[mechanical/statics]] with one change: draw the free-body diagram, then set the sum of the forces in each direction equal to mass times the acceleration component in that direction, not to zero.

$$\sum F_t = m\dot{v} \qquad \sum F_n = \frac{mv^2}{\rho} \qquad\text{or}\qquad \sum F_r = m(\ddot{r} - r\dot\theta^2) \qquad \sum F_\theta = m(r\ddot\theta + 2\dot{r}\dot\theta)$$

Use this method when you need a force or an acceleration at one instant.

### Worked example: a collar on a rotating arm

A 0.40 kg collar slides along a smooth arm that rotates in a horizontal plane. At one instant the collar is 0.80 m from the pivot and moving outwards along the arm at a steady 0.50 m/s. The arm is turning at 2.0 rad/s and speeding up at 3.0 rad/s². Find the collar's speed, its acceleration and the horizontal force acting on it.

**Given.** $r = 0.80$, $\dot{r} = 0.50$, $\ddot{r} = 0$, $\dot\theta = 2.0$, $\ddot\theta = 3.0$, in SI units.

**Velocity.** $v_r = \dot{r} = 0.50\ \text{m/s}$ and $v_\theta = r\dot\theta = 0.80 \times 2.0 = 1.60\ \text{m/s}$, so $v = \sqrt{0.50^2 + 1.60^2} = 1.68\ \text{m/s}$.

**Acceleration.**

$$a_r = \ddot{r} - r\dot\theta^2 = 0 - 0.80(2.0)^2 = -3.20\ \text{m/s}^2$$

$$a_\theta = r\ddot\theta + 2\dot{r}\dot\theta = 0.80(3.0) + 2(0.50)(2.0) = 2.40 + 2.00 = 4.40\ \text{m/s}^2$$

$$a = \sqrt{3.20^2 + 4.40^2} = 5.44\ \text{m/s}^2$$

**Force.** $F_r = 0.40(-3.20) = -1.28\ \text{N}$ and $F_\theta = 0.40(4.40) = 1.76\ \text{N}$, total 2.18 N.

**Interpretation.** A smooth arm can only push sideways, so it supplies the 1.76 N. Nearly half of that is the Coriolis term. The 1.28 N inward force cannot come from a smooth arm, so something else, such as a cable or a drive screw, must be holding the collar to its steady sliding speed. Without it the collar would accelerate outwards along the arm.

### Worked example: a go-kart at the limit in a corner

A go-kart enters a flat corner of radius 12 m at 8.0 m/s. The tyres give a coefficient of friction of 0.90. (a) What is the fastest steady speed for this corner? (b) At 8.0 m/s, what is the hardest the driver can brake without sliding?

**The friction circle.** The only horizontal force is friction, and its magnitude cannot exceed $\mu N = \mu mg$. So the magnitude of the total acceleration cannot exceed

$$a_{max} = \mu g = 0.90 \times 9.81 = 8.83\ \text{m/s}^2$$

in whatever direction it points.

**(a)** At steady speed all of it is normal acceleration: $v^2/\rho = \mu g$, so

$$v_{max} = \sqrt{\mu g\rho} = \sqrt{8.83 \times 12} = 10.3\ \text{m/s}$$

about 37 km/h. The mass has cancelled.

**(b)** At 8.0 m/s the corner needs $a_n = 8.0^2/12 = 5.33\ \text{m/s}^2$. Tangential and normal components are perpendicular, so the grip left over for braking is

$$\lvert a_t\rvert = \sqrt{a_{max}^2 - a_n^2} = \sqrt{8.83^2 - 5.33^2} = 7.04\ \text{m/s}^2$$

On a straight the driver could brake at 8.83 m/s². In the corner only 7.04 m/s² is available, and at 10.3 m/s none is. This is why racing drivers brake in a straight line before turning in.

## Work and energy

Take the tangential equation $\sum F_t = m\dot{v}$ and use $\dot{v} = v\,dv/ds$. Then $\sum F_t\,ds = mv\,dv$. Integrate along the path from position 1 to position 2:

$$\int_1^2 \sum F_t\,ds = \tfrac{1}{2}mv_2^2 - \tfrac{1}{2}mv_1^2$$

The left side is the total work $U_{1\to2}$ done by all the forces. The right side is the change in **kinetic energy** $T = \tfrac12 mv^2$. This is the **work-energy principle**:

$$T_1 + U_{1\to2} = T_2$$

Forces perpendicular to the path, such as a normal reaction, do no work and vanish from the equation. That is the great advantage of the method.

Some forces do work that depends only on the end points, not on the path taken. These are **conservative** forces, and their work can be stored as **potential energy** $V$. For weight, $V_g = mgh$ with $h$ measured upwards from any fixed level. For a linear spring of stiffness $k$ stretched or compressed by $x$, $V_e = \tfrac12 kx^2$. Moving these terms to the other side gives the form you will use most:

$$T_1 + V_1 + U_{nc} = T_2 + V_2$$

where $U_{nc}$ is the work of the non-conservative forces: friction and drag (negative), and motors or muscles (positive). **Power** is the rate of doing work, $P = \mathbf{F}\cdot\mathbf{v}$.

Use energy when the question links speed to position and you do not care about time.

### Worked example: a spring launcher on a ramp

A 0.50 kg puck rests against a spring of stiffness 800 N/m, compressed by 0.15 m, on a ramp inclined at $30^\circ$. When released, the puck travels 0.40 m up the ramp to its top edge, leaving the spring on the way. The coefficient of kinetic friction is 0.20. Find the puck's speed at the top.

**State 1:** at rest, spring compressed. **State 2:** at the top edge, spring relaxed. Take the starting height as zero.

**Spring energy released.** $V_e = \tfrac12(800)(0.15)^2 = 9.00\ \text{J}$.

**Gravitational energy gained.** $mgh = 0.50 \times 9.81 \times 0.40\sin 30^\circ = 0.981\ \text{J}$.

**Friction work.** The normal force is $N = mg\cos 30^\circ = 4.25\ \text{N}$, so friction is $0.20 \times 4.25 = 0.850\ \text{N}$ and it does $-0.850 \times 0.40 = -0.340\ \text{J}$.

**Energy equation.**

$$0 + 9.00 - 0.340 = \tfrac12(0.50)v^2 + 0.981 \quad\Rightarrow\quad \tfrac12(0.50)v^2 = 7.68\ \text{J} \quad\Rightarrow\quad v = 5.54\ \text{m/s}$$

Without friction the speed would be 5.66 m/s. Friction costs only 2 percent of the speed here because the spring energy dominates. Solving this with $F = ma$ would mean integrating a force that changes as the spring extends. Energy does it in one line.

## Impulse, momentum and impact

Integrate Newton's second law with respect to time instead of distance:

$$\int_{t_1}^{t_2}\sum\mathbf{F}\,dt = m\mathbf{v}_2 - m\mathbf{v}_1$$

The left side is the **impulse** of the forces. The right side is the change in **linear momentum** $m\mathbf{v}$. This is a vector equation, so it holds for each component.

For a system of particles the internal forces come in equal and opposite pairs with equal durations, so their impulses cancel. If the external impulse is zero or negligible, the total momentum is conserved:

$$\sum m_i\mathbf{v}_i = \text{constant}$$

This is what makes impacts solvable. During a collision the contact forces are enormous and unknown, but they are internal, and the collision is so short that ordinary forces such as weight deliver almost no impulse.

Momentum alone is one equation for two unknown final velocities. The second comes from the **coefficient of restitution** $e$, the ratio of the speed of separation to the speed of approach along the line of impact:

$$e = \frac{v_{B2} - v_{A2}}{v_{A1} - v_{B1}}$$

A perfectly elastic impact has $e = 1$ and conserves kinetic energy. A perfectly plastic impact has $e = 0$: the bodies move off together and the loss of kinetic energy is the greatest that momentum conservation allows. Real impacts lie between. A ball dropped from height $h$ on a rigid floor rebounds to $e^2h$, which gives an easy way to measure $e$.

> [!real] Crumple zones buy time
> A 70 kg occupant in a car that hits a wall at 15 m/s (54 km/h) must lose $70 \times 15 = 1050\ \text{N s}$ of momentum, whatever the car is made of. The impulse is fixed. What the designer controls is the time. If the front of the car crushes progressively and the belt and airbag stretch the stop to about 0.1 s, the average force on the occupant is about 10 kN. If the stop takes 0.01 s, it is about 105 kN. Crumple zones, seat belts, airbags, helmets and climbing ropes all work the same way: a longer stop for the same change in momentum.

### Worked example: driving a stake

A 4.0 kg sledgehammer head moving downwards at 6.0 m/s strikes the top of a 1.5 kg stake and does not rebound. The blow drives the stake 30 mm into the ground. Find (a) the speed just after impact, (b) the fraction of the hammer's kinetic energy lost in the impact, and (c) the average resistance of the ground.

This problem has two stages and needs a different tool for each.

**(a) Impact: momentum.** The impact is plastic and very short, so momentum is conserved:

$$4.0(6.0) = (4.0 + 1.5)v \quad\Rightarrow\quad v = 4.36\ \text{m/s}$$

**(b) Energy lost.** Before: $\tfrac12(4.0)(6.0)^2 = 72.0\ \text{J}$. After: $\tfrac12(5.5)(4.36)^2 = 52.4\ \text{J}$. The loss is 19.6 J, which is 27 percent. In symbols the fraction lost is $m_{stake}/(m_{hammer} + m_{stake}) = 1.5/5.5$. It goes into heat, sound and damage to the top of the stake.

**(c) Penetration: work and energy.** Now the hammer and stake move 0.030 m together against a resistance $R$, helped by their weight $5.5 \times 9.81 = 54.0\ \text{N}$:

$$52.4 + (54.0 - R)(0.030) = 0 \quad\Rightarrow\quad R = \frac{52.4}{0.030} + 54.0 = 1800\ \text{N}$$

The ground resists with about 1.8 kN, more than 30 times the combined weight.

**Design lesson.** The fraction of energy kept is $m_{hammer}/(m_{hammer} + m_{stake})$. A heavy hammer on a light stake wastes little. A light hammer on a heavy post wastes most of its energy in the impact, however fast it is swung. Pile drivers use a ram that is heavy compared with the pile for this reason.

> [!watch] Never use energy conservation across an impact
> Kinetic energy is lost in every real collision, and you do not know how much until you have used momentum. Split the problem at the impact: energy before, momentum across, energy after.

## Moment of inertia

A rigid body rotating about a fixed axis with angular velocity $\omega$ is made of small elements $dm$, each at a distance $r$ from the axis and moving at speed $r\omega$. Its kinetic energy is

$$T = \int\tfrac12(r\omega)^2\,dm = \tfrac12\left(\int r^2\,dm\right)\omega^2 = \tfrac12 I\omega^2$$

The quantity in brackets is the **mass moment of inertia** about that axis:

$$I = \int r^2\,dm$$

It plays the part for rotation that mass plays for translation, but it depends on where the mass is, not just how much there is. Mass far from the axis counts for much more, because of the $r^2$. Its unit is kg m².

**A slender rod about its centre.** A uniform rod of mass $m$ and length $L$ has mass per unit length $m/L$. With $x$ measured from the centre, $dm = (m/L)\,dx$ and

$$I_G = \int_{-L/2}^{L/2}x^2\,\frac{m}{L}\,dx = \frac{m}{L}\left[\frac{x^3}{3}\right]_{-L/2}^{L/2} = \frac{mL^2}{12}$$

**A solid disc about its axis.** A uniform disc of mass $m$ and radius $R$ has mass per unit area $m/(\pi R^2)$. A thin ring of radius $r$ and width $dr$ has $dm = \dfrac{m}{\pi R^2}\,2\pi r\,dr$, all at distance $r$ from the axis:

$$I_G = \int_0^R r^2\,\frac{2mr}{R^2}\,dr = \frac{2m}{R^2}\cdot\frac{R^4}{4} = \tfrac12 mR^2$$

**The parallel-axis theorem.** If $I_G$ is the moment of inertia about an axis through the centre of mass $G$, then about any parallel axis a distance $d$ away,

$$I = I_G + md^2$$

To see why, put the origin at $G$ and let the new axis pass through a point at distance $d$ along $x$. Then $I = \int[(x - d)^2 + y^2]\,dm = \int(x^2 + y^2)\,dm - 2d\int x\,dm + d^2\int dm$. The middle integral is zero because $x$ is measured from the centre of mass. So the smallest moment of inertia for any given direction is always the one through $G$.

| Body | Axis | $I$ |
|---|---|---|
| Slender rod, length $L$ | through centre, perpendicular to rod | $\tfrac{1}{12}mL^2$ |
| Slender rod, length $L$ | through one end, perpendicular to rod | $\tfrac{1}{3}mL^2$ |
| Solid disc or cylinder, radius $R$ | its own axis | $\tfrac{1}{2}mR^2$ |
| Thin hoop or tube, radius $R$ | its own axis | $mR^2$ |
| Solid sphere, radius $R$ | any diameter | $\tfrac{2}{5}mR^2$ |
| Rectangular plate, sides $a$ and $b$ | through centre, perpendicular to plate | $\tfrac{1}{12}m(a^2 + b^2)$ |
| Point mass at distance $d$ | | $md^2$ |

Moments of inertia about the same axis add, so a built-up part is the sum of its pieces. The **radius of gyration** $k$ is defined by $I = mk^2$: the distance at which all the mass could be concentrated to give the same $I$.

### Worked example: torque to swing a robot arm

A robot arm link is a uniform bar of mass 0.60 kg and length 0.40 m, pivoted at one end by a servo. A gripper and payload of total mass 0.30 kg sit at the tip and can be treated as a point mass. The arm is horizontal and must start to swing upwards at 20 rad/s². What torque must the servo supply?

**Moment of inertia about the pivot.**

$$I_O = \tfrac13(0.60)(0.40)^2 + 0.30(0.40)^2 = 0.032 + 0.048 = 0.080\ \text{kg m}^2$$

The payload has half the mass of the link but contributes more inertia, because all of it is at the tip.

**Moment of the weights about the pivot,** with the arm horizontal:

$$M_g = (0.60 \times 0.20 + 0.30 \times 0.40)(9.81) = 0.24 \times 9.81 = 2.35\ \text{N m}$$

**Equation of motion about the fixed pivot** (derived in the next section), taking the upward swing as positive:

$$\tau - M_g = I_O\alpha \quad\Rightarrow\quad \tau = 0.080(20) + 2.35 = 1.60 + 2.35 = 3.95\ \text{N m}$$

Holding the arm still already takes 2.35 N m. The acceleration adds 1.60 N m. A servo chosen on holding torque alone would be 40 percent too weak. For how a gearbox changes these numbers, see [[robotics/actuators]].

## Rigid bodies in plane motion

A rigid body moving in a plane has three degrees of freedom: two for the position of its centre of mass $G$ and one for its angle. Its motion is the sum of a translation and a rotation. For two points $A$ and $B$ on the same body with angular velocity $\omega$,

$$\mathbf{v}_B = \mathbf{v}_A + \boldsymbol{\omega}\times\mathbf{r}_{B/A}$$

where $\mathbf{r}_{B/A}$ is the position of $B$ relative to $A$. A wheel of radius $r$ that **rolls without slipping** has zero velocity at the contact point, so its centre moves at $v_G = r\omega$ and accelerates at $a_G = r\alpha$.

Three degrees of freedom need three equations of motion. Summing Newton's second law over every element of the body gives

$$\sum F_x = m\,a_{Gx} \qquad \sum F_y = m\,a_{Gy} \qquad \sum M_G = I_G\,\alpha$$

The first two say the centre of mass moves as if it were a particle carrying all the mass and all the forces. The third says the moment about the centre of mass sets the angular acceleration $\alpha = \dot\omega$. Compare these with the equilibrium equations: statics is the special case in which the right-hand sides are zero.

If the body rotates about a **fixed axis** through a point $O$, taking moments about $O$ is quicker, because the unknown pin reaction drops out:

$$\sum M_O = I_O\,\alpha \qquad\text{with}\qquad I_O = I_G + md^2$$

> [!watch] Moments about any other point need an extra term
> $\sum M = I\alpha$ is true about the centre of mass, and about a fixed axis of rotation. About an arbitrary accelerating point it is not, and using it there is a common error.

### Worked example: a rod released from horizontal

A uniform rod of mass 3.0 kg and length 1.2 m is pinned at one end and released from rest in the horizontal position. Find (a) the angular acceleration and the pin reaction just after release, and (b) the angular velocity and the pin reaction when the rod passes through the vertical.

**(a) Just after release.** Moments about the pin $O$, with $I_O = \tfrac13 mL^2$:

$$mg\frac{L}{2} = \frac{mL^2}{3}\alpha \quad\Rightarrow\quad \alpha = \frac{3g}{2L} = \frac{3(9.81)}{2(1.2)} = 12.3\ \text{rad/s}^2$$

The centre of mass moves on a circle of radius $L/2$. At release $\omega = 0$, so it has only tangential acceleration, downwards:

$$a_G = \alpha\frac{L}{2} = \frac{3g}{4} = 7.36\ \text{m/s}^2$$

Vertical forces, with $R$ the upward pin force:

$$mg - R = m\,\frac{3g}{4} \quad\Rightarrow\quad R = \frac{mg}{4} = \frac{29.43}{4} = 7.36\ \text{N}$$

Just before release, someone holding the free end shared the weight equally with the pin, 14.7 N each. The instant they let go, the pin force halves. The free end starts to fall at $\alpha L = 1.5g$, faster than a dropped object.

**(b) Through the vertical.** Use energy between the two positions. The centre of mass falls $L/2$:

$$mg\frac{L}{2} = \tfrac12\cdot\frac{mL^2}{3}\,\omega^2 \quad\Rightarrow\quad \omega = \sqrt{\frac{3g}{L}} = \sqrt{\frac{3(9.81)}{1.2}} = 4.95\ \text{rad/s}$$

At the bottom the moment about $O$ is zero, so $\alpha = 0$. The centre of mass has normal acceleration $\omega^2 L/2 = 3g/2$ towards the pin, which is upwards:

$$R - mg = m\,\frac{3g}{2} \quad\Rightarrow\quad R = \frac{5mg}{2} = 73.6\ \text{N}$$

The pin must carry two and a half times the rod's weight. A hinge designed for the static load alone would be badly undersized. Notice the choice of tools: force and moment equations for an instant, energy to connect two positions.

### Rolling down a slope

A wheel of mass $m$, radius $r$ and moment of inertia $I_G$ rolls without slipping down a slope of angle $\theta$. Friction $F$ acts up the slope at the contact point. Along the slope, $mg\sin\theta - F = ma_G$. About the centre, $Fr = I_G\alpha$. With $a_G = r\alpha$, eliminate $F$:

$$a_G = \frac{g\sin\theta}{1 + I_G/(mr^2)}$$

A solid sphere ($I_G/mr^2 = 0.4$) beats a solid cylinder (0.5), which beats a hoop (1.0), whatever their masses and sizes. The more of the mass that sits at the rim, the more of the energy goes into spin and the less into travel.

## Energy and momentum for rigid bodies

All three methods carry over to rigid bodies once rotation is included.

**Kinetic energy** of a body in plane motion is the energy of its centre of mass plus the energy of rotation about it:

$$T = \tfrac12 mv_G^2 + \tfrac12 I_G\omega^2$$

For rotation about a fixed axis through $O$, this is the same as $T = \tfrac12 I_O\omega^2$. A couple $M$ turning through an angle $\theta$ does work $\int M\,d\theta$, and its power is $M\omega$.

**Angular momentum** about a fixed axis or about the centre of mass is $H = I\omega$. The rotational form of the impulse-momentum law is

$$\int_{t_1}^{t_2}\sum M\,dt = I\omega_2 - I\omega_1$$

If no external moment acts about the axis, angular momentum is conserved. If the body can change shape, $I$ changes and $\omega$ must change to match: $I_1\omega_1 = I_2\omega_2$.

> [!real] The spinning skater and the tumbling diver
> A figure skater starts a spin with arms and one leg stretched out, then pulls them in close to the body's axis. The ice exerts almost no torque about the vertical axis, so angular momentum $I\omega$ stays the same. Pulling the limbs in can cut the moment of inertia to a fraction of its starting value, and the spin rate rises by the same factor. Divers and gymnasts use the same law in the air, where there is no external torque at all: they tuck to somersault quickly and open out to slow the rotation before landing.

### Worked example: how fast does a trebuchet throw?

A small trebuchet has a uniform beam of mass 4.0 kg and length 2.5 m, pivoted 0.50 m from one end. A 50 kg counterweight is fixed to the short end, and a 0.50 kg ball sits in a cup at the long end, 2.0 m from the pivot. The beam is released from rest with the long arm $30^\circ$ below the horizontal, and the ball leaves when the long arm is vertical. Ignore friction and treat the counterweight and ball as point masses. Find the launch speed, and the fraction of the counterweight's lost potential energy that reaches the ball.

```figure
caption: The trebuchet at release (solid) and at launch (dashed). The bars show where the 368 J given up by the counterweight goes: only 33 J reaches the ball.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <line x1="30" y1="340" x2="440" y2="340" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <path d="M160 340 L220 210 L280 340" fill="none" stroke="#a9bfb2" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M358.6 290 A160 160 0 0 0 220 50" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 7" class="flow"/>
  <line x1="220" y1="250" x2="220" y2="50" stroke="#e4eeb2" stroke-width="3" stroke-dasharray="8 6"/>
  <rect x="204" y="234" width="32" height="32" fill="none" stroke="#e4eeb2" stroke-width="2" stroke-dasharray="6 5"/>
  <circle cx="220" cy="50" r="8" fill="#e4eeb2"/>
  <line x1="208" y1="50" x2="130" y2="50" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <text x="118" y="55" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">11.5 m/s</text>
  <line x1="185.4" y1="190" x2="358.6" y2="290" stroke="#eef3e2" stroke-width="6" stroke-linecap="round"/>
  <rect x="167" y="168" width="36" height="36" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="358.6" cy="290" r="8" fill="#eef3e2"/>
  <circle cx="220" cy="210" r="6" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <text x="156" y="192" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">50 kg</text>
  <text x="376" y="316" fill="#eef3e2" font-size="15" font-weight="600">0.5 kg</text>
  <text x="288" y="294" fill="#a9bfb2" font-size="14">2.0 m</text>
  <text x="150" y="156" fill="#a9bfb2" font-size="14" text-anchor="middle">0.5 m from pivot</text>
  <path d="M290 210 A70 70 0 0 1 280.6 245" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="226" y1="210" x2="300" y2="210" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <text x="304" y="226" fill="#a9bfb2" font-size="14">30°</text>
  <text x="590" y="40" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Where 368 J goes</text>
  <line x1="480" y1="300" x2="700" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="492" y="120" width="38" height="180" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <rect x="546" y="238" width="38" height="62" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <rect x="600" y="248" width="38" height="52" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="654" y="271" width="38" height="29" fill="#e4eeb2" stroke="#eef3e2" stroke-width="2"/>
  <text x="511" y="110" fill="#eef3e2" font-size="14" text-anchor="middle">205</text>
  <text x="565" y="228" fill="#eef3e2" font-size="14" text-anchor="middle">71</text>
  <text x="619" y="238" fill="#eef3e2" font-size="14" text-anchor="middle">59</text>
  <text x="673" y="261" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">33</text>
  <text x="511" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">weight</text>
  <text x="565" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">beam</text>
  <text x="619" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">lifting</text>
  <text x="673" y="320" fill="#e4eeb2" font-size="13" text-anchor="middle">ball</text>
  <text x="590" y="346" fill="#a9bfb2" font-size="13" text-anchor="middle">energy in joules</text>
</svg>
```

**Geometry.** The long arm swings from $30^\circ$ below horizontal to vertical, so every point on it at distance $x$ from the pivot rises by $x(\sin 90^\circ + \sin 30^\circ) = 1.5x$, and every point on the short arm falls by 1.5 times its distance. The beam's centre is 1.25 m from either end, which is $1.25 - 0.50 = 0.75\ \text{m}$ from the pivot on the long side.

**Potential energy changes.**

- Counterweight falls $1.5 \times 0.50 = 0.75\ \text{m}$: gives up $50 \times 9.81 \times 0.75 = 367.9\ \text{J}$.
- Ball rises $1.5 \times 2.0 = 3.0\ \text{m}$: gains $0.50 \times 9.81 \times 3.0 = 14.7\ \text{J}$.
- Beam centre rises $1.5 \times 0.75 = 1.125\ \text{m}$: gains $4.0 \times 9.81 \times 1.125 = 44.1\ \text{J}$.

Net energy available as kinetic energy: $367.9 - 14.7 - 44.1 = 309.0\ \text{J}$.

**Moment of inertia about the pivot.** The beam needs the parallel-axis theorem:

$$I_{beam} = \tfrac{1}{12}(4.0)(2.5)^2 + 4.0(0.75)^2 = 2.083 + 2.250 = 4.333\ \text{kg m}^2$$

$$I_O = 50(0.50)^2 + 0.50(2.0)^2 + 4.333 = 12.5 + 2.0 + 4.333 = 18.83\ \text{kg m}^2$$

**Energy equation.** Everything rotates about the fixed pivot with the same $\omega$:

$$\tfrac12 I_O\omega^2 = 309.0 \quad\Rightarrow\quad \omega = \sqrt{\frac{2(309.0)}{18.83}} = 5.73\ \text{rad/s}$$

**Launch speed.** $v = 2.0 \times 5.73 = 11.5\ \text{m/s}$, about 41 km/h, directed horizontally.

**Efficiency.** The ball's kinetic energy is $\tfrac12(0.50)(11.46)^2 = 32.8\ \text{J}$, which is $32.8/367.9 = 8.9$ percent of what the counterweight gave up. The counterweight itself keeps 205 J as kinetic energy, and the beam 71 J.

**Design lesson.** Most of the energy stays in the counterweight because it is still moving at 2.9 m/s at launch. Real trebuchets fix this in two ways. A sling lengthens the throwing arm without adding much inertia. A hinged counterweight falls almost straight down and is nearly at rest at the moment of release, so it hands over far more of its energy. The lab below lets you find the best arm length for this simple fixed design.

> [!real] Warwolf at Stirling, 1304
> During the siege of Stirling Castle in 1304, Edward I of England had a huge counterweight trebuchet built, known as Warwolf. Counterweight trebuchets of that period stored energy by raising a box of earth, stone or lead weighing many tonnes, and threw stone balls heavy enough to break masonry walls. They used long slings and often hinged counterweight boxes: the same two improvements that the energy analysis above points to, found by generations of trial and error long before anyone wrote down $\tfrac12 I\omega^2$.

## Going deeper

### Angular momentum as a vector, and the gyroscope

In plane motion angular momentum was a signed number. In three dimensions it is a vector $\mathbf{H}$, and the law that governs it is

$$\sum\mathbf{M} = \frac{d\mathbf{H}}{dt}$$

taken about the centre of mass or a fixed point. This is Newton's second law for rotation in full. A moment does not directly produce angular velocity. It produces a *change* in angular momentum, in the direction of the moment.

For a symmetric wheel spinning fast about its axle with spin rate $\omega_s$, the angular momentum is very nearly $\mathbf{H} = I\omega_s$ directed along the axle. Now support the axle at one end only, a distance $d$ from the wheel's centre, with the axle horizontal. The weight $mg$ exerts a moment $M = mgd$ about the support. This moment vector is horizontal and perpendicular to the axle.

```figure
caption: A spinning wheel held at one end of its axle. The weight's moment is perpendicular to the angular momentum, so it turns the angular momentum sideways and the wheel circles the support without falling.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <text x="180" y="22" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Side view</text>
  <line x1="70" y1="300" x2="130" y2="300" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <line x1="100" y1="300" x2="100" y2="150" stroke="#a9bfb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="100" y1="150" x2="250" y2="150" stroke="#eef3e2" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="250" cy="150" rx="16" ry="80" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <line x1="268" y1="150" x2="350" y2="150" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <text x="330" y="134" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">H</text>
  <line x1="250" y1="236" x2="250" y2="300" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="264" y="296" fill="#f0a173" font-size="16" font-weight="600">mg</text>
  <line x1="100" y1="58" x2="250" y2="58" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="50" x2="100" y2="66" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="250" y1="50" x2="250" y2="66" stroke="#a9bfb2" stroke-width="2"/>
  <text x="175" y="50" fill="#a9bfb2" font-size="15" text-anchor="middle">d</text>
  <text x="84" y="154" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">O</text>
  <text x="560" y="30" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Top view</text>
  <circle cx="500" cy="190" r="6" fill="#eef3e2"/>
  <text x="484" y="210" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">O</text>
  <path d="M640 190 A140 140 0 0 0 598.9 91" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 7" class="flow"/>
  <line x1="500" y1="190" x2="632" y2="190" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <line x1="500" y1="190" x2="614" y2="124" stroke="#e4eeb2" stroke-width="3" stroke-dasharray="8 6" marker-end="url(#l)"/>
  <line x1="644" y1="184" x2="630" y2="128" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="656" y="160" fill="#f0a173" font-size="15" font-weight="600">M dt</text>
  <text x="566" y="214" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">H now</text>
  <text x="540" y="132" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">H later</text>
  <path d="M560 190 A60 60 0 0 0 552 160" fill="none" stroke="#a9bfb2" stroke-width="2" marker-end="url(#w)"/>
  <text x="590" y="178" fill="#a9bfb2" font-size="14" text-anchor="middle">Ω dt</text>
  <text x="560" y="300" fill="#a9bfb2" font-size="14" text-anchor="middle">The axle swings round O at rate Ω</text>
</svg>
```

In a short time $dt$ the angular momentum changes by $d\mathbf{H} = \mathbf{M}\,dt$, which is perpendicular to $\mathbf{H}$. A vector that keeps receiving small additions at right angles to itself does not grow. It turns. The tip of $\mathbf{H}$ moves sideways by $M\,dt$, so the axle swings through an angle $d\psi = M\,dt/H$. The axle therefore rotates steadily about the vertical at the **precession** rate

$$\Omega = \frac{d\psi}{dt} = \frac{M}{I\omega_s} = \frac{mgd}{I\omega_s}$$

The wheel does not fall. It circles the support. The faster it spins, the slower it precesses. The result holds when the spin is much faster than the precession, which is the usual case.

Turned round, the same equation gives the **gyroscopic couple**: to force a rotor with angular momentum $I\omega_s$ to change the direction of its axle at rate $\Omega$, the bearings must supply a couple

$$M = I\omega_s\Omega$$

about the axis perpendicular to both the spin and the turn.

### Worked example: a precessing wheel

A bicycle wheel of mass 2.0 kg and moment of inertia 0.12 kg m² is spun at 300 rev/min. One end of its axle rests on a pivot, 0.15 m from the centre of the wheel, with the axle horizontal. Find the precession rate and the time for one full circle.

**Spin rate.** $\omega_s = 300 \times 2\pi/60 = 31.4\ \text{rad/s}$.

**Angular momentum.** $H = I\omega_s = 0.12 \times 31.4 = 3.77\ \text{kg m}^2\text{/s}$.

**Moment of the weight.** $M = mgd = 2.0 \times 9.81 \times 0.15 = 2.94\ \text{N m}$.

**Precession.**

$$\Omega = \frac{M}{H} = \frac{2.94}{3.77} = 0.781\ \text{rad/s}$$

One circle takes $2\pi/0.781 = 8.0\ \text{s}$. The spin is 40 times faster than the precession, so the fast-spin approximation is good. As friction slows the spin, the precession speeds up, and eventually the approximation fails and the wheel drops.

> [!real] Steering a space station without fuel
> The International Space Station holds and changes its orientation with control moment gyroscopes: heavy rotors spinning at several thousand revolutions per minute, each mounted in motor-driven gimbals. Tilting a spinning rotor's axis takes a gyroscopic couple $I\omega_s\Omega$ from the mounting, and by Newton's third law the equal and opposite couple turns the station. No propellant is used, only electrical power. The same effect is a nuisance elsewhere. The First World War Sopwith Camel had a rotary engine in which the whole engine spun with the propeller. Its gyroscopic couple made the aircraft pitch when the pilot yawed it, and pilots had to learn to correct for it in every turn.

### Choosing the method

Most real problems, like the stake and the trebuchet, need more than one tool. A reliable guide:

| You want | Use | Because |
|---|---|---|
| a force or acceleration at one instant | $\sum\mathbf{F} = m\mathbf{a}_G$, $\sum M = I\alpha$ | it is an instantaneous law |
| a speed after a known distance or angle | work and energy | forces that do no work drop out |
| a speed after a known time | impulse and momentum | it is integrated over time already |
| what happens across an impact | conservation of momentum, with $e$ | the impact forces are internal and unknown |
| the effect of a changing shape | conservation of angular momentum | no external moment acts |

Everything in this lesson assumed rigid bodies and known forces. When bodies flex and spring back, the motion repeats: that is the subject of [[mechanical/vibrations]]. When the working substance is a gas and energy moves as heat as well as work, the energy equation grows into the first law of [[mechanical/thermodynamics]].

## Explore it

```lab
title: Tune a trebuchet
intro: A fixed-counterweight trebuchet swings from 30° below horizontal to vertical. Change the arm lengths and masses and watch the launch speed.
var b = 2 | 0.5..4 step 0.1 | Long arm, pivot to ball | m
var a = 0.5 | 0.2..1 step 0.05 | Short arm, pivot to counterweight | m
var M = 50 | 10..200 step 5 | Counterweight mass | kg
var m = 0.5 | 0.1..5 step 0.1 | Ball mass | kg
const g = 9.81
const lam = 1.6
out mb = lam*(a + b) | Beam mass (1.6 kg per metre) | kg
out E = max(1.5*g*(M*a - m*b - mb*(b - a)/2), 0) | Energy available as motion | J
out I = M*a^2 + m*b^2 + mb*(a + b)^2/12 + mb*((b - a)/2)^2 | Moment of inertia about the pivot | kg m²
out w = sqrt(2*E/I) | Angular velocity at launch | rad/s
out v = b*w | Launch speed | m/s
out eff = 100*0.5*m*v^2/(1.5*M*g*a) | Share of the counterweight's energy that reaches the ball | %
plot v vs b | Launch speed against long-arm length
try: Predict first: does a longer throwing arm always throw faster? Sweep the long arm and find the length that gives the highest launch speed, then explain the peak using the two terms that grow with arm length in the moment of inertia and in the energy needed to lift the beam. Now make the ball ten times heavier. What happens to the best arm length and to the efficiency, and why?
```

## Formulas to know

- $\mathbf{a} = \dot{v}\,\mathbf{e}_t + \dfrac{v^2}{\rho}\,\mathbf{e}_n$ :: acceleration along a known path: the tangential part changes speed, the normal part changes direction
- $\mathbf{a} = (\ddot{r} - r\dot\theta^2)\,\mathbf{e}_r + (r\ddot\theta + 2\dot{r}\dot\theta)\,\mathbf{e}_\theta$ :: acceleration in polar coordinates, including the centripetal and Coriolis terms
- $T_1 + V_1 + U_{nc} = T_2 + V_2$ :: work and energy: kinetic plus potential energy changes by the work of non-conservative forces
- $\int\sum\mathbf{F}\,dt = m\mathbf{v}_2 - m\mathbf{v}_1$ :: impulse equals change in linear momentum
- $e = \dfrac{v_{B2} - v_{A2}}{v_{A1} - v_{B1}}$ :: coefficient of restitution: speed of separation over speed of approach
- $I = \int r^2\,dm,\quad I = I_G + md^2$ :: moment of inertia, and the parallel-axis theorem
- $\sum\mathbf{F} = m\mathbf{a}_G,\quad \sum M_G = I_G\alpha$ :: equations of motion of a rigid body in a plane
- $T = \tfrac12 mv_G^2 + \tfrac12 I_G\omega^2$ :: kinetic energy of a rigid body; equals $\tfrac12 I_O\omega^2$ for a fixed axis at $O$
- $a_G = \dfrac{g\sin\theta}{1 + I_G/(mr^2)}$ :: acceleration of a body rolling without slipping down a slope
- $\Omega = \dfrac{M}{I\omega_s}$ :: precession rate of a fast-spinning rotor under a moment $M$ perpendicular to its axle

## Watch out

- In polar coordinates the radial acceleration is $\ddot{r} - r\dot\theta^2$, not $\ddot{r}$, and the transverse acceleration includes the Coriolis term $2\dot{r}\dot\theta$.
- Constant speed does not mean zero acceleration. On a curve there is always $v^2/\rho$ towards the centre.
- Kinetic energy is not conserved in an impact unless $e = 1$. Use momentum across the impact and energy on either side of it.
- $\sum M = I\alpha$ is valid about the centre of mass or a fixed axis only, and the $I$ must be the one about that same axis. Use the parallel-axis theorem to move it.
- The parallel-axis theorem starts from the axis through the centre of mass. You cannot use it to go directly from one off-centre axis to another.
- A rotating body's pin reaction is not its weight. It includes $m$ times the acceleration of the centre of mass, which can make it much smaller or much larger.
- Convert rev/min to rad/s before using $\tfrac12 I\omega^2$, $M\omega$ or the precession formula: multiply by $2\pi/60$.

## Check yourself

1. [mcq] A car travels round a circular bend at constant speed. Its acceleration is
   - ( ) zero, because the speed is constant
   - ( ) along the direction of travel
   - (x) towards the centre of the bend
   - ( ) away from the centre of the bend
   > The speed is constant so $\dot{v} = 0$, but the direction is changing, which gives a normal acceleration $v^2/\rho$ pointing to the centre of curvature.
2. [mcq] In the polar expression for acceleration, the term $2\dot{r}\dot\theta$ is present only when
   - ( ) the arm has angular acceleration
   - (x) the particle is moving along an arm that is rotating
   - ( ) the particle is at a fixed radius
   - ( ) the particle's radial speed is changing
   > The Coriolis term needs both a radial velocity $\dot{r}$ and an angular velocity $\dot\theta$. It does not need either of them to be changing.
3. [mcq] You want the speed of a sledge at the bottom of a curved, frictionless slope of known height. The most direct method is
   - ( ) force and acceleration
   - (x) work and energy
   - ( ) impulse and momentum
   - ( ) the coefficient of restitution
   > The question links speed to position. The normal force does no work, so energy gives $v = \sqrt{2gh}$ at once, whatever the shape of the slope.
4. [mcq] Two trolleys collide and stick together on a frictionless track. Which is true?
   - ( ) Both momentum and kinetic energy are conserved
   - ( ) Kinetic energy is conserved but momentum is not
   - (x) Momentum is conserved but kinetic energy is not
   - ( ) Neither is conserved
   > No external horizontal impulse acts, so momentum is conserved. A plastic impact ($e = 0$) loses the greatest possible kinetic energy.
5. [mcq] For a given body and a given direction of axis, the moment of inertia is smallest about the axis that passes through
   - ( ) the point furthest from the centre of mass
   - ( ) any point on the surface
   - (x) the centre of mass
   - ( ) the pivot it happens to be mounted on
   > $I = I_G + md^2$, and $md^2$ is never negative, so the axis through $G$ gives the minimum.
6. [mcq] A thin hoop and a solid disc of the same mass and radius roll without slipping down the same slope from rest. Which reaches the bottom first?
   - ( ) The hoop
   - (x) The disc
   - ( ) They arrive together
   - ( ) It depends on the mass
   > $a = g\sin\theta/(1 + I_G/mr^2)$. The disc has $I_G/mr^2 = 0.5$ and the hoop 1.0, so the disc accelerates faster. Mass and radius cancel.
7. [mcq] A fast-spinning wheel is supported at one end of its horizontal axle. Its weight exerts a moment about the support. The wheel
   - ( ) falls as if it were not spinning
   - ( ) rises
   - (x) keeps its axle roughly horizontal and circles slowly about the vertical
   - ( ) spins faster
   > The moment is perpendicular to the angular momentum, so it changes the direction of $\mathbf{H}$, not its size. The axle precesses at $\Omega = mgd/(I\omega_s)$.
8. [num] A car brakes at a constant rate from 25 m/s to rest in 200 m. Find the magnitude of its deceleration in m/s².
   = 1.56 ± 0.02 m/s² | calc: 25^2/(2*200)
   > $v^2 = v_0^2 + 2as$ with $v = 0$ gives $\lvert a\rvert = v_0^2/(2s) = 625/400 = 1.56\ \text{m/s}^2$.
9. [num] At one instant a particle has $r = 0.50\ \text{m}$, $\dot{r} = 1.2\ \text{m/s}$ and $\dot\theta = 4.0\ \text{rad/s}$. Find its speed in m/s.
   = 2.33 ± 0.02 m/s | calc: sqrt(1.2^2 + (0.5*4)^2)
   > $v_r = 1.2\ \text{m/s}$ and $v_\theta = r\dot\theta = 2.0\ \text{m/s}$, so $v = \sqrt{1.2^2 + 2.0^2} = 2.33\ \text{m/s}$.
10. [num] A car travelling at 20 m/s on a level road locks its wheels. The coefficient of kinetic friction is 0.70. Find the stopping distance in metres.
   = 29.1 ± 0.3 m | calc: 20^2/(2*0.7*9.81)
   > Work and energy: $\tfrac12 mv^2 = \mu mg\,s$, so $s = v^2/(2\mu g) = 400/13.73 = 29.1\ \text{m}$.
11. [num] A 0.058 kg tennis ball has its velocity changed by 70 m/s during a contact with the racket lasting 5.0 ms. Find the average force on the ball in newtons.
   = 812 ± 8 N | calc: 0.058*70/0.005
   > Impulse equals change in momentum: $F\,\Delta t = m\,\Delta v$, so $F = 0.058 \times 70/0.005 = 812\ \text{N}$.
12. [num] A ball is dropped from 2.0 m on to a hard floor. The coefficient of restitution is 0.80. Find the height of the first rebound in metres.
   = 1.28 ± 0.02 m | calc: 0.8^2*2
   > The impact speed is $\sqrt{2gh}$ and the rebound speed is $e$ times that. Height goes with speed squared, so $h' = e^2h = 0.64 \times 2.0 = 1.28\ \text{m}$.
13. [num] A uniform disc of mass 4.0 kg and radius 0.40 m swings about an axis through a point on its rim, perpendicular to the disc. Find its moment of inertia about that axis in kg m².
   = 0.96 ± 0.01 kg m² | calc: 0.5*4*0.4^2 + 4*0.4^2
   > $I = I_G + md^2 = \tfrac12 mR^2 + mR^2 = \tfrac32(4.0)(0.16) = 0.96\ \text{kg m}^2$.
14. [num] A flywheel is a solid disc of mass 20 kg and radius 0.25 m. Find the kinetic energy it stores at 3000 rev/min, in kilojoules.
   = 30.8 ± 0.3 kJ | calc: 0.5*(0.5*20*0.25^2)*(3000*2*pi/60)^2/1000
   > $I = \tfrac12(20)(0.25)^2 = 0.625\ \text{kg m}^2$ and $\omega = 3000 \times 2\pi/60 = 314.2\ \text{rad/s}$. $T = \tfrac12 I\omega^2 = 0.5 \times 0.625 \times 98\,700 = 30\,800\ \text{J} = 30.8\ \text{kJ}$.
15. [num] A solid sphere rolls without slipping down a slope inclined at $20^\circ$. Find the acceleration of its centre in m/s².
   = 2.40 ± 0.03 m/s² | calc: 9.81*sin(rad(20))/1.4
   > $a = g\sin\theta/(1 + I_G/mr^2)$ with $I_G/mr^2 = 0.4$: $a = 9.81 \times 0.342/1.4 = 2.40\ \text{m/s}^2$.
16. [num] A road passes over a hump that is an arc of a vertical circle of radius 40 m. Find the speed, in m/s, at which a car just loses contact with the road at the top.
   = 19.8 ± 0.2 m/s | calc: sqrt(9.81*40)
   > At the top the normal acceleration $v^2/\rho$ points down. $mg - N = mv^2/\rho$, and contact is lost when $N = 0$: $v = \sqrt{g\rho} = \sqrt{392.4} = 19.8\ \text{m/s}$.
17. [num] A 0.20 kg collar slides outwards at a constant 0.80 m/s along a smooth horizontal arm that rotates at a constant 5.0 rad/s. When the collar is 0.60 m from the pivot, find the magnitude of the total horizontal force on it in newtons.
   = 3.4 ± 0.04 N | calc: 0.2*sqrt((0.6*5^2)^2 + (2*0.8*5)^2)
   > $a_r = \ddot{r} - r\dot\theta^2 = -0.60 \times 25 = -15\ \text{m/s}^2$. $a_\theta = r\ddot\theta + 2\dot{r}\dot\theta = 0 + 2(0.80)(5.0) = 8.0\ \text{m/s}^2$. $a = \sqrt{15^2 + 8^2} = 17\ \text{m/s}^2$ and $F = 0.20 \times 17 = 3.4\ \text{N}$.
18. [num] A flywheel with $I = 0.80\ \text{kg m}^2$ spinning at 1500 rev/min is suddenly coupled by a clutch to a stationary rotor with $I = 1.2\ \text{kg m}^2$. Find the kinetic energy lost in the clutch, in joules.
   = 5920 ± 60 J | calc: 0.5*0.8*(1500*2*pi/60)^2 - 0.5*2*(0.8*1500*2*pi/60/2)^2
   > Angular momentum is conserved: $0.80\omega_1 = 2.0\omega_2$ with $\omega_1 = 157.1\ \text{rad/s}$, so $\omega_2 = 62.8\ \text{rad/s}$ (600 rev/min). Energy before is $\tfrac12(0.80)(157.1)^2 = 9870\ \text{J}$, after is $\tfrac12(2.0)(62.8)^2 = 3948\ \text{J}$. The loss is 5920 J, 60 percent, which is the fraction $I_2/(I_1 + I_2)$.
19. [num] A uniform rod of mass 5.0 kg and length 2.0 m is pinned at one end and released from rest when horizontal. Find the force on the pin, in newtons, as the rod passes through the vertical.
   = 122.6 ± 1.2 N | calc: 2.5*5*9.81
   > Energy: $mg(L/2) = \tfrac12(\tfrac13 mL^2)\omega^2$ gives $\omega^2 = 3g/L$. The centre of mass has normal acceleration $\omega^2 L/2 = 3g/2$ upwards. $R - mg = m(3g/2)$, so $R = 2.5mg = 122.6\ \text{N}$.
20. [num] A yo-yo has mass 0.060 kg and moment of inertia $3.0\times10^{-5}\ \text{kg m}^2$. Its string unwinds from an axle of radius 5.0 mm as it falls. Find the downward acceleration of its centre in m/s².
   = 0.467 ± 0.005 m/s² | calc: 9.81/(1 + 3e-5/(0.06*0.005^2))
   > Vertically, $mg - T = ma$. About the centre, $Tr = I\alpha$ with $a = r\alpha$. So $a = g/(1 + I/mr^2)$. Here $I/mr^2 = 3.0\times10^{-5}/(0.060 \times 2.5\times10^{-5}) = 20$, giving $a = 9.81/21 = 0.467\ \text{m/s}^2$. Almost all the energy goes into spin.
21. [num] A 10 g bullet travelling horizontally at 400 m/s embeds itself in a 2.0 kg block hanging at rest on a 1.5 m cord. Find the largest angle, in degrees, that the cord reaches from the vertical.
   = 30.1 ± 0.3 ° | calc: deg(acos(1 - (0.01*400/2.01)^2/(2*9.81)/1.5))
   > Impact (momentum): $0.010 \times 400 = 2.01v$, so $v = 1.990\ \text{m/s}$. Swing (energy): $h = v^2/2g = 0.2019\ \text{m}$. Geometry: $h = L(1 - \cos\theta)$, so $\cos\theta = 1 - 0.2019/1.5 = 0.8654$ and $\theta = 30.1^\circ$. Energy must not be used across the impact: 99.5 percent of it is lost there.
22. [num] A toy gyroscope rotor has mass 0.40 kg and moment of inertia $0.0020\ \text{kg m}^2$ and spins at 6000 rev/min. It is supported 50 mm from its centre of mass with its axle horizontal. Find the precession rate in rad/s.
   = 0.156 ± 0.002 rad/s | calc: 0.4*9.81*0.05/(0.002*6000*2*pi/60)
   > $M = mgd = 0.40 \times 9.81 \times 0.050 = 0.196\ \text{N m}$. $H = I\omega_s = 0.0020 \times 628.3 = 1.257\ \text{kg m}^2\text{/s}$. $\Omega = M/H = 0.156\ \text{rad/s}$, one circle in about 40 s.
23. [num] A robot arm link is a uniform bar of mass 0.80 kg and length 0.50 m, pivoted at one end, with a 0.25 kg payload at its tip. Find the motor torque, in N m, needed to give it an upward angular acceleration of 15 rad/s² when it is horizontal.
   = 5.13 ± 0.05 N m | calc: (0.8*0.5^2/3 + 0.25*0.5^2)*15 + (0.8*0.25 + 0.25*0.5)*9.81
   > $I_O = \tfrac13(0.80)(0.25) + 0.25(0.25) = 0.0667 + 0.0625 = 0.1292\ \text{kg m}^2$. Gravity moment: $(0.80 \times 0.25 + 0.25 \times 0.50)(9.81) = 3.19\ \text{N m}$. $\tau = I_O\alpha + M_g = 1.94 + 3.19 = 5.13\ \text{N m}$.
24. [num] A trebuchet has a light beam (neglect its mass) pivoted so that a 100 kg counterweight is 0.60 m from the pivot and a 2.0 kg ball is 3.0 m from it on the other side. It swings from rest with the long arm $30^\circ$ below horizontal until the long arm is vertical. Find the launch speed of the ball in m/s.
   = 16.3 ± 0.2 m/s | calc: 3*sqrt(2*1.5*9.81*(100*0.6 - 2*3)/(100*0.6^2 + 2*3^2))
   > Each point moves vertically by 1.5 times its distance from the pivot. Energy available: $1.5 \times 9.81 \times (100 \times 0.60 - 2.0 \times 3.0) = 794.6\ \text{J}$. $I_O = 100(0.36) + 2.0(9.0) = 54\ \text{kg m}^2$. $\omega = \sqrt{2 \times 794.6/54} = 5.42\ \text{rad/s}$ and $v = 3.0 \times 5.42 = 16.3\ \text{m/s}$.
25. [open] Starting from $\mathbf{r} = r\,\mathbf{e}_r$, derive the expressions for velocity and acceleration in polar coordinates. Explain in words where each half of the Coriolis term comes from.
   > Mark scheme: writes $\mathbf{e}_r = (\cos\theta, \sin\theta)$ and $\mathbf{e}_\theta = (-\sin\theta, \cos\theta)$ and differentiates to get $\dot{\mathbf{e}}_r = \dot\theta\mathbf{e}_\theta$ and $\dot{\mathbf{e}}_\theta = -\dot\theta\mathbf{e}_r$. Product rule gives $\mathbf{v} = \dot{r}\mathbf{e}_r + r\dot\theta\mathbf{e}_\theta$. Differentiating again gives five terms, which collect to $(\ddot{r} - r\dot\theta^2)\mathbf{e}_r + (r\ddot\theta + 2\dot{r}\dot\theta)\mathbf{e}_\theta$. One $\dot{r}\dot\theta$ comes from $\dot{r}\,\dot{\mathbf{e}}_r$: the radial velocity vector is being turned by the rotation of the arm. The other comes from differentiating $r$ in $r\dot\theta$: as the particle moves out, its transverse speed must grow.
26. [open] A pile driver drops a ram on to a pile. Explain which principle you would use for each stage of the motion (the fall, the impact, the penetration), why energy cannot be used across the impact, and why a ram that is heavy compared with the pile is more efficient.
   > Mark scheme: fall, use energy (or constant acceleration) to get the impact speed $\sqrt{2gh}$. Impact, use conservation of momentum because the contact forces are large, internal and unknown, and other forces give negligible impulse in the short time. Kinetic energy is lost to deformation, heat and sound in a plastic impact, by an amount unknown until momentum is applied. For $e = 0$ the fraction kept is $m_{ram}/(m_{ram} + m_{pile})$, so a heavy ram keeps most of it. Penetration, use work and energy: the kinetic energy after impact plus the work of the weight equals the work done against ground resistance.
27. [open] A designer wants a fixed-counterweight trebuchet to throw further and proposes simply doubling the length of the throwing arm. Use the energy equation to explain why this may not help, and describe two changes that real trebuchets use to transfer more of the counterweight's energy to the projectile.
   > Mark scheme: $\tfrac12 I_O\omega^2$ equals the net potential energy released, and $v = b\omega$. Lengthening the arm raises $v$ for a given $\omega$, but increases $I_O$ through $mb^2$ and the beam's own inertia (which grows roughly as length cubed), and increases the energy spent lifting the beam and the projectile, so $\omega$ falls. There is an optimum length, beyond which the speed drops. Most energy stays in the counterweight because it is still moving at release. Improvements: a sling, which adds effective arm length with little inertia and lets the release angle be tuned; a hinged or hanging counterweight, which falls nearly vertically and is almost at rest at release; a lighter, tapered beam; wheels on the frame, which let the counterweight fall straighter.

## Key terms

- **Kinematics**: the description of motion (position, velocity, acceleration) without reference to the forces that cause it.
- **Normal acceleration**: the component $v^2/\rho$ of acceleration directed towards the centre of curvature of the path.
- **Coriolis acceleration**: the term $2\dot{r}\dot\theta$ that arises when a particle moves along a rotating line.
- **Work-energy principle**: the change in kinetic energy of a body equals the total work done on it.
- **Impulse**: the time integral of a force, equal to the change in momentum it produces.
- **Coefficient of restitution**: the ratio of the speed of separation to the speed of approach in an impact, between 0 and 1.
- **Moment of inertia**: $I = \int r^2\,dm$, the resistance of a body to angular acceleration about a given axis.
- **Parallel-axis theorem**: $I = I_G + md^2$, which moves a moment of inertia from the centre of mass to a parallel axis.
- **Radius of gyration**: the distance $k$ from the axis at which all the mass could be placed to give the same moment of inertia, $I = mk^2$.
- **Angular momentum**: $H = I\omega$ for a rigid body about a fixed axis or its centre of mass; a vector in three dimensions.
- **Rolling without slipping**: motion of a wheel whose contact point has zero velocity, so that $v_G = r\omega$.
- **Precession**: the slow rotation of the axle of a spinning body caused by a moment perpendicular to its angular momentum.
- **Gyroscopic couple**: the couple $I\omega_s\Omega$ needed to turn the axle of a spinning rotor at rate $\Omega$.
