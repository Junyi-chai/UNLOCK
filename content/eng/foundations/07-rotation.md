---
id: rotation
title: Torque, rotation and equilibrium
stage: Mechanics
minutes: 95
summary: Find the torques on a body, locate its centre of mass, solve for the forces that hold it in equilibrium, and predict how fast a motor can spin it up using moment of inertia and angular momentum.
real: Why a tower crane does not fall over, and how long a motor takes to reach full speed
keywords: torque, moment, moment arm, lever, pivot, centre of mass, centre of gravity, balance, equilibrium, statics, tipping, toppling, reaction force, moment of inertia, angular velocity, angular acceleration, rpm, rad/s, flywheel, gear ratio, angular momentum, reaction wheel, gyroscope, rolling, servo torque, kg cm, how much torque does my servo need, why does my robot tip over, where should the battery go, will my crane fall over, how long does my motor take to spin up, why does my drone yaw
builds: crane, robot arm, drone, bridge, see-saw, trebuchet, flywheel, gearbox, wind turbine, go-kart, balancing robot, mobile, catapult, winch, cubesat, rc car, potter's wheel
prereq: newton, integrals
---

## First look

A tower crane holds four tonnes of concrete thirty metres out from its mast, on a base only six metres wide. A force analysis says the ground must push up with a force equal to the total weight, and that is true, but it does not explain why the crane does not simply fall over. Forces alone cannot answer that. What matters is where each force acts, and how hard it tries to turn the crane about its base. That turning effect is called torque, or moment.

This lesson adds rotation to the mechanics you already know. First you will learn to calculate torques and centres of mass, and use them to find the forces in anything that is standing still: beams, cranes, ladders, robot arms. Then you will let things turn. Every idea from [[foundations/newton]] and [[foundations/energy]] has a rotational twin: torque for force, moment of inertia for mass, angular momentum for momentum. With them you can predict how quickly a motor spins up a wheel, why a satellite can turn itself with no thrusters, and why a hoop rolls down a slope more slowly than a solid disc.

## Torque: the turning effect of a force

Push a door near its hinge and it barely moves. Push with the same force at the handle and it swings easily. The turning effect depends on the force *and* on where and in what direction it is applied.

Let a force $\mathbf{F}$ act at a point whose position, measured from a chosen pivot O, is $\mathbf{r}$. The **torque** (or **moment**) of the force about O is the cross product you met in [[foundations/vectors]]:

$$\boldsymbol{\tau} = \mathbf{r}\times\mathbf{F}$$

Its size is

$$\tau = rF\sin\theta$$

where $\theta$ is the angle between $\mathbf{r}$ and $\mathbf{F}$. The unit is the newton metre, N m. (It has the same dimensions as the joule, but torque is not energy, and it is never written in joules.) Structural engineers usually call this quantity the moment and write it $M$; mechanical engineers call it torque. They are the same thing.

There are two useful ways to read $rF\sin\theta$:

- $(F\sin\theta) \times r$: only the component of the force at right angles to $\mathbf{r}$ turns the body. The component along $\mathbf{r}$ pulls or pushes on the pivot and turns nothing.
- $F \times (r\sin\theta) = Fd$: the force times its **moment arm** $d$, the perpendicular distance from the pivot to the line of action of the force.

```figure
caption: A force F applied at the end of an arm, at angle θ to it. The torque about the pivot O is the force times the moment arm d, the perpendicular distance from O to the force's line of action.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="138" y="248" width="374" height="24" rx="12" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="500" y1="260" x2="380" y2="52" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="7 6"/>
  <line x1="150" y1="260" x2="412.5" y2="108.4" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <path d="M400.4 115.4 L407.4 127.5 L419.5 120.5" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <line x1="500" y1="260" x2="551" y2="348.3" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="500" y1="260" x2="500" y2="346" stroke="#f0a173" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="150" cy="260" r="9" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="500" cy="260" r="5" fill="#eef3e2"/>
  <text x="150" y="304" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">O (pivot)</text>
  <text x="320" y="296" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">r</text>
  <text x="568" y="356" fill="#f0a173" font-size="16" font-weight="600">F</text>
  <text x="488" y="336" fill="#f0a173" font-size="14" text-anchor="end">F sin θ</text>
  <line x1="512" y1="260" x2="566" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M530 260 A30 30 0 0 1 515 286" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <text x="536" y="284" fill="#eef3e2" font-size="15">θ</text>
  <text x="120" y="130" fill="#e4eeb2" font-size="15" font-weight="600">moment arm d = r sin θ</text>
  <text x="396" y="40" fill="#a9bfb2" font-size="14">line of action</text>
  <text x="560" y="150" fill="#eef3e2" font-size="16" font-weight="600">τ = F d</text>
  <text x="560" y="176" fill="#eef3e2" font-size="16" font-weight="600">= r F sin θ</text>
</svg>
```

For problems in a plane the torque vector points along the axis of rotation, so only its sign matters. The usual convention is that anticlockwise torques are positive and clockwise ones negative. Any consistent choice works.

Two equal and opposite forces whose lines of action are a distance $d$ apart form a **couple**. They produce no net force, but a torque $Fd$ that is the same about every point. A motor shaft delivers a couple, which is why a motor's output is quoted simply as a torque.

### Worked example: the holding torque of a robot arm

A robot's upper arm is a uniform link 0.40 m long with a mass of 0.60 kg. It carries a 0.50 kg payload at its far end. Find the torque the shoulder servo must supply to hold the arm (a) horizontal, and (b) raised 50° above the horizontal. Servos are often rated in kg cm; convert your answer to (a).

**(a)** Two weights try to turn the arm clockwise about the shoulder. The link's weight acts at its centre, 0.20 m out (the next section justifies this). The payload acts 0.40 m out. With the arm horizontal both weights are perpendicular to the arm, so the moment arms are the full distances:

$$\tau = 0.60 \times 9.81 \times 0.20 + 0.50 \times 9.81 \times 0.40 = 1.18 + 1.96 = 3.14\ \text{N m}$$

**(b)** Raise the arm by 50° and each weight is still vertical, but its moment arm, the *horizontal* distance from the shoulder, shrinks by $\cos 50°$:

$$\tau = 3.14 \times \cos 50° = 2.02\ \text{N m}$$

The holding torque is greatest when the arm is horizontal and zero when it points straight up.

**Units.** A rating of "1 kg cm" means the torque from the weight of 1 kg acting 1 cm out: $9.81 \times 0.01 = 0.0981\ \text{N m}$. So 3.14 N m is $3.14 \div 0.0981 = 32\ \text{kg cm}$. A common 10 kg cm hobby servo would be badly overloaded. The designer must shorten the arm, lighten it, add a gear stage or use a counter-spring.

> [!real] Tightening to a number
> A torque wrench lets a mechanic apply a set torque to a bolt, because the torque fixes how hard the threads clamp the joint. Car wheel nuts are typically tightened to around 100 N m (the handbook gives the exact figure). With a wrench 0.4 m long that is a push of about 250 N at the handle. Too little and the wheel can work loose. Too much and the studs stretch or the brake disc distorts.

## Centre of mass

Gravity pulls on every particle of a body. For calculating forces and torques, all those small pulls can be replaced by a single force, the total weight, acting at one point: the **centre of mass**.

For a set of particles of masses $m_i$ at positions $x_i$, the centre of mass is the mass-weighted average position:

$$x_{cm} = \frac{\sum m_i x_i}{\sum m_i} = \frac{1}{M}\sum m_i x_i$$

with the same formula for $y$ and $z$. Here $M$ is the total mass. To see why gravity acts there, add up the torques of the individual weights about the origin: $\sum (m_i g)x_i = g\sum m_i x_i = Mg\,x_{cm}$. That is exactly the torque of one force $Mg$ placed at $x_{cm}$.

For a continuous body the sum becomes an integral over small elements of mass $dm$, as in [[foundations/integrals]]:

$$x_{cm} = \frac{1}{M}\int x\,dm$$

For a uniform body the centre of mass is at the geometric centre (the centroid): the middle of a uniform rod, the centre of a disc, one third of the way up a triangular plate from its base. A composite body can be treated as a set of particles, one at the centre of mass of each part. The centre of mass need not lie inside the material: for a ring or a boomerang it is in empty space.

In uniform gravity the centre of mass and the "centre of gravity" are the same point, and the two terms are used interchangeably.

### Worked example: balancing a robot and a crane jib

(a) A robot car is built from four parts. Measured forwards from the rear axle, the chassis (1.2 kg) is centred at 0.15 m, the battery (0.40 kg) at 0.05 m, the electronics (0.30 kg) at 0.22 m, and a gripper with its payload (0.50 kg) at 0.30 m. Find the centre of mass, with and without the gripper. (b) A crane's jib is 40 m long. It is built heavier near the mast: its mass per metre falls steadily from 300 kg/m at the mast to 100 kg/m at the tip. Find its mass and the position of its centre of mass.

**(a)** Total mass: $1.2 + 0.40 + 0.30 + 0.50 = 2.4\ \text{kg}$.

$$\sum m_i x_i = 1.2 \times 0.15 + 0.40 \times 0.05 + 0.30 \times 0.22 + 0.50 \times 0.30 = 0.180 + 0.020 + 0.066 + 0.150 = 0.416\ \text{kg m}$$

$$x_{cm} = \frac{0.416}{2.4} = 0.173\ \text{m}$$

Without the gripper: $(0.416 - 0.150) \div (2.4 - 0.50) = 0.266 \div 1.9 = 0.140\ \text{m}$. Adding the gripper moves the centre of mass 33 mm forwards. If the front axle is 0.20 m from the rear, more than 85 percent of the weight now sits on the front wheels, which matters for grip and steering.

**(b)** Let $x$ be the distance from the mast. The mass per metre is $\lambda(x) = 300 - 5x$ (in kg/m), so a slice of length $dx$ has mass $dm = \lambda\,dx$.

$$M = \int_0^{40}(300 - 5x)\,dx = \left[300x - 2.5x^{2}\right]_0^{40} = 12\,000 - 4000 = 8000\ \text{kg}$$

$$\int_0^{40} x(300 - 5x)\,dx = \left[150x^{2} - \tfrac{5}{3}x^{3}\right]_0^{40} = 240\,000 - 106\,667 = 133\,333\ \text{kg m}$$

$$x_{cm} = \frac{133\,333}{8000} = 16.7\ \text{m}$$

A uniform jib would balance at 20 m. Putting more of the steel near the mast pulls the centre of mass inwards and reduces the moment the jib's own weight puts on the tower.

## Static equilibrium

A body is in **static equilibrium** if it is at rest and stays at rest. Two conditions must both hold:

$$\sum\mathbf{F} = 0 \qquad\text{and}\qquad \sum\boldsymbol{\tau} = 0$$

The first stops the centre of mass accelerating. The second stops the body starting to spin. For a problem in a plane these give three scalar equations: $\sum F_x = 0$, $\sum F_y = 0$ and $\sum\tau = 0$ about one axis. Three equations can find three unknowns.

About which point should you take torques? Any point. If the net force is zero, moving the pivot by a displacement $\mathbf{d}$ changes the total torque by $\mathbf{d}\times\sum\mathbf{F} = 0$. So if the torques balance about one point they balance about every point, and you are free to choose the most convenient one.

> [!key] Put the pivot on a force you do not know
> A force that passes through the pivot has no moment arm and drops out of the torque equation. Choose the pivot at a point where an unknown force acts, and you get an equation with one fewer unknown. This single habit turns most statics problems into one line of arithmetic.

The method, which builds on the free-body diagrams of [[foundations/newton]]:

1. Draw a free-body diagram of the body. Put each force where it actually acts: weight at the centre of mass, reactions at the supports.
2. Choose a pivot, usually at an unknown force. Choose a positive sense of rotation.
3. Write $\sum\tau = 0$ and solve it.
4. Use $\sum F_x = 0$ and $\sum F_y = 0$ for the remaining unknowns.
5. Check by taking torques about a different point.

### Worked example: reactions on a footbridge

A footbridge beam is 12 m long and has a uniform mass of 6000 kg. It rests on a support at each end, A on the left and B on the right. A 2000 kg maintenance vehicle stands 4.0 m from A. Find the upward force from each support.

The forces on the beam are its weight, $6000 \times 9.81 = 58\,860\ \text{N}$ acting at its centre (6.0 m from A), the vehicle's weight, $2000 \times 9.81 = 19\,620\ \text{N}$ at 4.0 m from A, and the two reactions $R_A$ and $R_B$, both upwards.

Take torques about A, so that $R_A$ drops out. Anticlockwise positive:

$$R_B \times 12 - 58\,860 \times 6.0 - 19\,620 \times 4.0 = 0$$

$$R_B = \frac{353\,160 + 78\,480}{12} = 35\,970\ \text{N}$$

Vertical forces: $R_A + R_B = 58\,860 + 19\,620 = 78\,480\ \text{N}$, so $R_A = 42\,510\ \text{N}$.

**Check** by torques about B: $R_A \times 12 = 58\,860 \times 6.0 + 19\,620 \times 8.0 = 510\,120$, giving $R_A = 42\,510\ \text{N}$. The support nearer the vehicle carries more, as you would expect. Finding reactions like this is the first step of every structural calculation in [[civil/loads]] and [[mechanical/statics]].

### Tipping

A free-standing body rests on a base. The ground can only push up on it, and only within the base. As a load swings out or a slope steepens, the push from the ground shifts towards one edge. When the whole reaction has moved to that edge it can go no further. Any more and the body rotates about the edge: it tips.

The test is simple. Take torques about the edge that the body would rotate around. If the torques trying to tip it exceed the torques holding it down, it goes over. Equivalently, a body tips when the vertical line through its centre of mass falls outside its base.

```figure
caption: A tower crane with masses in tonnes. The load and jib try to tip it forwards about the front edge of its base; the counterweight and the weight of the tower and base hold it down. Arrow lengths are not to scale.
<svg viewBox="0 0 720 420">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <line x1="40" y1="340" x2="690" y2="340" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="290" y="110" width="20" height="210" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="262" y="320" width="76" height="20" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <line x1="183" y1="110" x2="660" y2="110" stroke="#eef3e2" stroke-width="5" stroke-linecap="round"/>
  <rect x="176" y="112" width="32" height="30" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <line x1="570" y1="110" x2="570" y2="172" stroke="#eef3e2" stroke-width="2"/>
  <rect x="556" y="172" width="28" height="24" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <line x1="570" y1="198" x2="570" y2="250" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="582" y="246" fill="#f0a173" font-size="15" font-weight="600">load 4 t</text>
  <line x1="450" y1="112" x2="450" y2="172" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="462" y="168" fill="#f0a173" font-size="15" font-weight="600">jib 8 t</text>
  <line x1="192" y1="144" x2="192" y2="204" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="192" y="228" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">counterweight 15 t</text>
  <line x1="246" y1="112" x2="246" y2="160" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="240" y="186" fill="#f0a173" font-size="14" text-anchor="middle">3 t</text>
  <line x1="300" y1="236" x2="300" y2="306" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="322" y="280" fill="#f0a173" font-size="15" font-weight="600">tower and base 60 t</text>
  <line x1="273" y1="400" x2="273" y2="346" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <line x1="327" y1="400" x2="327" y2="346" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="261" y="396" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">R rear</text>
  <text x="339" y="396" fill="#e4eeb2" font-size="15" font-weight="600">R front (tipping edge)</text>
  <line x1="192" y1="70" x2="300" y2="70" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="300" y1="70" x2="570" y2="70" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="192" y1="62" x2="192" y2="78" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="300" y1="62" x2="300" y2="78" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="570" y1="62" x2="570" y2="78" stroke="#a9bfb2" stroke-width="2"/>
  <text x="246" y="54" fill="#a9bfb2" font-size="14" text-anchor="middle">12 m</text>
  <text x="435" y="54" fill="#a9bfb2" font-size="14" text-anchor="middle">30 m</text>
  <text x="560" y="330" fill="#a9bfb2" font-size="14">base 6 m wide</text>
</svg>
```

### Worked example: will the crane tip?

The crane in the figure stands on a base 6.0 m wide, with its mast at the centre. On the jib side it carries a 4000 kg load at a radius of 30 m, and the 8000 kg jib whose centre of mass is 16.7 m out (from the previous example). On the other side are a 15 000 kg counterweight at 12 m and a 3000 kg counter-jib centred at 6.0 m. The tower and its base ballast total 60 000 kg, centred on the mast. Treat the base as resting on two lines of support, 3.0 m in front of and behind the mast. Find (a) the net moment about the mast axis that the tower must carry, (b) the force on each line of support, and (c) the greatest load the crane could hold at 30 m before tipping.

It is easiest to work with mass times distance, in kg m, and multiply by $g$ at the end.

**(a)** Forward (jib side): $4000 \times 30 + 8000 \times 16.67 = 120\,000 + 133\,333 = 253\,333\ \text{kg m}$.
Backward: $15\,000 \times 12 + 3000 \times 6.0 = 198\,000\ \text{kg m}$.
Net forward: $55\,333\ \text{kg m}$, a moment of $55\,333 \times 9.81 = 543\ \text{kN m}$. The mast has to resist this in bending. With no load on the hook the balance is $133\,333 - 198\,000 = -64\,667\ \text{kg m}$: the crane leans backwards by about as much as it leans forwards when loaded. That is deliberate. The counterweight is chosen to roughly halve the worst moment on the mast.

**(b)** Total mass: $4000 + 8000 + 15\,000 + 3000 + 60\,000 = 90\,000\ \text{kg}$, a weight of 882.9 kN. Take torques about the rear support, so that $R_{rear}$ drops out. The mast axis is 3.0 m in front of it, and the front support 6.0 m:

$$R_{front} \times 6.0 = 9.81 \times (90\,000 \times 3.0 + 55\,333) \quad\Rightarrow\quad R_{front} = 531.9\ \text{kN}$$

Then $R_{rear} = 882.9 - 531.9 = 351.0\ \text{kN}$. Both are positive, so the crane is stable.

**(c)** At the point of tipping forwards, $R_{rear} = 0$ and the crane pivots about the front support, 3.0 m in front of the mast. Measure every distance from there. Tipping torques come from the load, at $30 - 3 = 27\ \text{m}$, and the jib, at $16.67 - 3 = 13.67\ \text{m}$. Restoring torques come from the counterweight at 15 m, the counter-jib at 9 m and the tower at 3 m:

$$m_L \times 27 + 8000 \times 13.67 = 15\,000 \times 15 + 3000 \times 9.0 + 60\,000 \times 3.0$$

$$m_L = \frac{432\,000 - 109\,333}{27} = 11\,950\ \text{kg}$$

Repeat with the load at the tip of the jib, 40 m out (37 m from the pivot), and the limit falls to $322\,667 \div 37 = 8720\ \text{kg}$.

> [!real] Why a crane's safe load depends on radius
> Every tower crane carries a load chart giving the greatest load allowed at each radius, and a moment limiter that cuts out the hoist if the product of load and radius gets too large. The limits are set well below the tipping values calculated above, because the mast and jib would fail in bending first, and because wind and a swinging load add to the moment. The pattern is the one you have just found: the further out the hook, the less it may carry.

> [!real] The bus that leans without falling
> In Britain a double-decker bus must be shown to lean to 28° from the vertical on a tilting platform without toppling, loaded as if the upper deck were full. It passes because the engine, gearbox, chassis and fuel sit very low, keeping the centre of mass close to the road. At 28° the vertical line through the centre of mass must still fall inside the wheels, which requires the centre of mass to be lower than about $1 \div \tan 28° = 1.9$ times half the track width.

## Describing rotation

Now let the body turn. For a rigid body rotating about a fixed axis, one angle $\theta$ (in radians) fixes the position of every particle. Its rates of change are the **angular velocity** $\omega$ and **angular acceleration** $\alpha$:

$$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt}$$

measured in rad/s and rad/s². Rotational speeds are often quoted in revolutions per minute (rpm). One revolution is $2\pi$ radians, so

$$\omega = \frac{2\pi}{60} \times (\text{rpm})$$

and 3000 rpm is 314 rad/s. Always convert to rad/s before using any formula in this lesson.

A point at distance $r$ from the axis moves in a circle. In radians, arc length is $s = r\theta$, and differentiating gives its speed and its acceleration along the path:

$$v = r\omega, \qquad a_t = r\alpha$$

It also has the centripetal acceleration $\omega^2 r$ towards the axis that you met in [[foundations/newton]]. Every point of the body shares the same $\omega$, but the outer points move faster.

Because the definitions have the same form as those for straight-line motion, so do the results. For constant angular acceleration:

| Straight line | Rotation |
|---|---|
| $v = v_0 + at$ | $\omega = \omega_0 + \alpha t$ |
| $x = v_0 t + \tfrac12 at^2$ | $\theta = \omega_0 t + \tfrac12\alpha t^2$ |
| $v^2 = v_0^2 + 2ax$ | $\omega^2 = \omega_0^2 + 2\alpha\theta$ |

## Moment of inertia

How hard is it to spin something up? For straight-line motion the answer is its mass. For rotation it depends on the mass and on how far that mass is from the axis.

Consider the kinetic energy of a rotating rigid body. A particle of mass $m_i$ at distance $r_i$ from the axis has speed $v_i = r_i\omega$. Adding up over all the particles:

$$E_k = \sum\tfrac12 m_i v_i^{2} = \sum\tfrac12 m_i r_i^{2}\omega^{2} = \tfrac12\left(\sum m_i r_i^{2}\right)\omega^{2}$$

The bracket depends only on the body and the axis. It is the **moment of inertia**:

$$I = \sum m_i r_i^{2} = \int r^{2}\,dm$$

so that

$$E_k = \tfrac{1}{2}I\omega^{2}$$

The unit of $I$ is kg m². Compare with $\tfrac12 mv^2$: moment of inertia plays the part of mass. Because of the $r^2$, mass far from the axis counts for much more than mass near it.

### Calculating moments of inertia

**A thin hoop** of mass $M$ and radius $R$, about its own axis. All the mass is at distance $R$, so $I = MR^2$.

**A uniform rod** of mass $M$ and length $L$, about an axis through its centre at right angles to it. A slice of length $dx$ at position $x$ has mass $dm = (M/L)\,dx$:

$$I = \int_{-L/2}^{L/2} x^{2}\,\frac{M}{L}\,dx = \frac{M}{L}\left[\frac{x^{3}}{3}\right]_{-L/2}^{L/2} = \frac{M}{L}\cdot\frac{2}{3}\cdot\frac{L^{3}}{8} = \frac{1}{12}ML^{2}$$

About an axis through one *end*, the limits become 0 to $L$ and the result is $\tfrac13 ML^2$, four times larger.

**A uniform disc** of mass $M$ and radius $R$, about its own axis. Cut it into thin rings. A ring of radius $r$ and width $dr$ has area $2\pi r\,dr$. The disc has mass per unit area $M/\pi R^2$, so the ring has mass $dm = (2M/R^2)\,r\,dr$, all of it at distance $r$:

$$I = \int_0^{R} r^{2}\,\frac{2M}{R^{2}}\,r\,dr = \frac{2M}{R^{2}}\cdot\frac{R^{4}}{4} = \tfrac{1}{2}MR^{2}$$

```figure
caption: A disc is built from thin rings, each contributing r² dm. A hoop has all its mass at the rim, so for the same mass and radius it has twice the moment of inertia of a solid disc and is twice as hard to spin up.
<svg viewBox="0 0 720 380">
  <circle cx="200" cy="195" r="130" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="200" cy="195" r="85" fill="none" stroke="#e4eeb2" stroke-width="5"/>
  <line x1="200" y1="195" x2="273.6" y2="152.5" stroke="#eef3e2" stroke-width="2"/>
  <line x1="200" y1="195" x2="200" y2="325" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="200" cy="195" r="4" fill="#eef3e2"/>
  <text x="228" y="166" fill="#eef3e2" font-size="16" font-weight="600">r</text>
  <text x="210" y="310" fill="#a9bfb2" font-size="15">R</text>
  <text x="200" y="358" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">ring: dm = (2M/R²) r dr</text>
  <g class="spin">
    <circle cx="450" cy="110" r="46" fill="none" stroke="#eef3e2" stroke-width="5"/>
    <line x1="450" y1="110" x2="450" y2="64" stroke="#a9bfb2" stroke-width="2"/>
  </g>
  <text x="520" y="104" fill="#eef3e2" font-size="16" font-weight="600">Hoop</text>
  <text x="520" y="128" fill="#eef3e2" font-size="15">I = MR²</text>
  <g class="spin">
    <circle cx="450" cy="262" r="46" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5"/>
    <line x1="450" y1="262" x2="450" y2="216" stroke="#eef3e2" stroke-width="2"/>
  </g>
  <text x="520" y="256" fill="#eef3e2" font-size="16" font-weight="600">Solid disc</text>
  <text x="520" y="280" fill="#eef3e2" font-size="15">I = ½MR²</text>
</svg>
```

| Body and axis | Moment of inertia |
|---|---|
| Point mass at distance $r$ | $mr^2$ |
| Thin hoop or thin-walled tube, about its axis | $MR^2$ |
| Solid disc or cylinder, about its axis | $\tfrac12 MR^2$ |
| Thin rod, about its centre | $\tfrac{1}{12}ML^2$ |
| Thin rod, about one end | $\tfrac13 ML^2$ |
| Solid sphere, about a diameter | $\tfrac25 MR^2$ |
| Rectangular plate $a \times b$, about its centre, axis at right angles to the plate | $\tfrac{1}{12}M(a^2 + b^2)$ |

Two rules extend the table. Moments of inertia about the same axis simply add, so a composite body is the sum of its parts. And the **parallel-axis theorem** moves the axis: if $I_{cm}$ is the moment of inertia about an axis through the centre of mass, then about a parallel axis a distance $d$ away

$$I = I_{cm} + Md^{2}$$

Check it on the rod: $\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2$. The theorem is proved in the last section.

### Worked example: a steel flywheel

A flywheel is a solid steel disc of radius 0.15 m and thickness 0.030 m. Steel has a density of 7850 kg/m³. Find (a) its mass and moment of inertia, (b) the kinetic energy it stores at 3000 rpm, and (c) the moment of inertia if the same mass were instead concentrated in a thin rim of the same radius.

**(a)** Volume $= \pi R^2 t = \pi \times 0.15^2 \times 0.030 = 2.121\times10^{-3}\ \text{m}^3$, so $M = 7850 \times 2.121\times10^{-3} = 16.65\ \text{kg}$.

$$I = \tfrac12 MR^{2} = \tfrac12 \times 16.65 \times 0.15^{2} = 0.187\ \text{kg m}^2$$

**(b)** $\omega = 3000 \times 2\pi/60 = 314.2\ \text{rad/s}$.

$$E_k = \tfrac12 I\omega^{2} = \tfrac12 \times 0.1873 \times 314.2^{2} = 9240\ \text{J}$$

That is 9.2 kJ, or about 2.6 W h: enough to lift the flywheel itself 57 m, though small beside a battery of the same mass.

**(c)** As a hoop, $I = MR^2 = 0.375\ \text{kg m}^2$, exactly twice as much. Flywheels built to store energy put as much of their mass as possible in the rim. Parts that must speed up and slow down quickly, such as robot arms and racing wheels, do the opposite and keep mass near the axis.

## Rotational dynamics

What does a torque do to a body that is free to turn about a fixed axis? Look at one particle of the body, of mass $m_i$ at distance $r_i$. Its acceleration along its circular path is $a_t = r_i\alpha$, so the component of the net force on it along the path is $F_{t} = m_i r_i\alpha$. The torque of that force about the axis is $r_i F_t = m_i r_i^2\alpha$. Add up over every particle. The forces that particles exert on each other come in equal and opposite pairs along the line joining them, so their torques cancel, and only the external torques survive:

$$\sum\tau = \left(\sum m_i r_i^{2}\right)\alpha = I\alpha$$

This is Newton's second law for rotation. Net torque plays the part of net force, moment of inertia the part of mass, and angular acceleration the part of acceleration.

Work and power carry over in the same way. A force $F$ acting along the path of a point at radius $r$ does work $F\,ds = Fr\,d\theta = \tau\,d\theta$, so

$$W = \int\tau\,d\theta, \qquad P = \tau\omega$$

The second formula is the one printed, in effect, on every motor's data sheet. It also explains gearing. An ideal gearbox with ratio $n$ (the input turns $n$ times for each turn of the output) passes on all the power, so

$$\omega_{out} = \frac{\omega_{in}}{n}, \qquad \tau_{out} = n\,\tau_{in}$$

A reduction gearbox trades speed for torque, as a ramp trades distance for force. Choosing that ratio well is the subject of [[robotics/actuators]].

| Straight line | Rotation |
|---|---|
| mass $m$ | moment of inertia $I$ |
| force $F$ | torque $\tau$ |
| $\sum F = ma$ | $\sum\tau = I\alpha$ |
| $E_k = \tfrac12 mv^2$ | $E_k = \tfrac12 I\omega^2$ |
| $P = Fv$ | $P = \tau\omega$ |
| momentum $p = mv$ | angular momentum $L = I\omega$ |

### Worked example: spinning up the flywheel

A motor applies a constant torque of 2.0 N m to the flywheel of the previous example ($I = 0.1873\ \text{kg m}^2$). Bearing friction applies a constant opposing torque of 0.20 N m. Starting from rest, find the angular acceleration, the time to reach 3000 rpm, the number of revolutions turned in that time, and the motor's power output at the end.

Net torque: $2.0 - 0.20 = 1.8\ \text{N m}$.

$$\alpha = \frac{\sum\tau}{I} = \frac{1.8}{0.1873} = 9.61\ \text{rad/s}^2$$

Time: $t = \omega/\alpha = 314.2 \div 9.61 = 32.7\ \text{s}$.

Angle: $\theta = \omega^2/2\alpha = 314.2^2 \div (2 \times 9.61) = 5134\ \text{rad}$, which is $5134 \div 2\pi = 817$ revolutions.

Power at full speed: $P = \tau\omega = 2.0 \times 314.2 = 628\ \text{W}$.

**Check with energy.** The work done by the net torque is $\tau\theta = 1.8 \times 5134 = 9240\ \text{J}$, equal to the kinetic energy found before. The motor itself did $2.0 \times 5134 = 10\,270\ \text{J}$ of work, and the missing 1030 J warmed the bearings.

### Worked example: a winch lifting a load

A winch has a drum of radius 0.10 m. The drum and its gearing have a moment of inertia of 0.40 kg m² about the drum axis. A light rope wound on the drum carries a 50 kg load. The motor applies a torque of 80 N m to the drum. Find (a) the acceleration of the load and the tension in the rope. (b) If the drive fails and the drum spins freely, find the downward acceleration of the load.

Two bodies move, one in a straight line and one in rotation, so draw two free-body diagrams and link them with the rope.

**(a)** *Load* (up positive): $T - mg = ma$.

*Drum*: the motor torque turns it one way and the rope tension, acting at radius $r$, opposes it: $\tau_m - Tr = I\alpha$.

*Link*: the rope does not slip or stretch, so $a = r\alpha$.

Substitute $\alpha = a/r$ and $T = m(g + a)$ into the drum equation:

$$\tau_m - m(g + a)r = \frac{Ia}{r} \quad\Rightarrow\quad a = \frac{\tau_m/r - mg}{m + I/r^{2}}$$

$$a = \frac{80 \div 0.10 - 50 \times 9.81}{50 + 0.40 \div 0.10^{2}} = \frac{800 - 490.5}{50 + 40} = 3.44\ \text{m/s}^2$$

Then $T = 50 \times (9.81 + 3.44) = 662\ \text{N}$.

Read the formula. The top line is a net force: the motor's pull at the rope, $\tau_m/r$, minus the weight. The bottom line is an effective mass: the load plus $I/r^2 = 40\ \text{kg}$. The drum behaves like an extra 40 kg that has to be accelerated with the load. Just to hold the load still, the motor needs $mgr = 49\ \text{N m}$.

**(b)** With no motor torque, and taking down as positive, the same steps give

$$a = \frac{mg}{m + I/r^{2}} = \frac{490.5}{90} = 5.45\ \text{m/s}^2$$

The load does not fall at $g$, because it has to spin the drum up as it goes. The tension is $m(g - a) = 50 \times 4.36 = 218\ \text{N}$.

## Angular momentum

The rotational twin of momentum is **angular momentum**. For a rigid body turning about a fixed axis,

$$L = I\omega$$

in units of kg m²/s. For a single particle it is the moment of its momentum, $\mathbf{L} = \mathbf{r}\times\mathbf{p}$, with size $mvr_\perp$, where $r_\perp$ is the perpendicular distance from the axis to the line along which the particle is moving.

Since $\sum\tau = I\alpha = I\,d\omega/dt$, Newton's second law for rotation can be written

$$\sum\tau = \frac{dL}{dt}$$

exactly like $\sum F = dp/dt$. Integrating over time, the angular impulse $\int\tau\,dt$ equals the change in angular momentum. This form is more general than $I\alpha$, because it still holds when the moment of inertia changes.

If no external torque acts on a system, its total angular momentum is constant:

$$I_1\omega_1 = I_2\omega_2$$

A spinning skater who pulls in their arms reduces $I$, so $\omega$ rises. A diver tucks to spin faster and opens out to slow down before entering the water. A tightrope walker's long pole does the reverse: it gives a large moment of inertia, so that a small unbalanced torque produces only a slow rotation, leaving time to correct it.

Angular momentum is a vector along the axis of rotation, and a rapidly spinning body resists having that axis turned. This is why a moving bicycle or a spinning top stays up, and it is the basis of the gyroscope. The full vector treatment comes in [[mechanical/dynamics]].

### Worked example: turning a satellite with a reaction wheel

A small satellite has a moment of inertia of 12 kg m² about its pointing axis. Inside it, mounted on the same axis, is a reaction wheel with a moment of inertia of 0.0020 kg m². Everything starts at rest. The satellite must rotate at 0.50° per second to turn towards a new target. Find the wheel speed needed, and the time to turn through 90°. Compare the kinetic energies of wheel and satellite.

No external torque acts, so the total angular momentum stays at zero. If the motor spins the wheel one way, the satellite must turn the other way:

$$I_s\omega_s + I_w\omega_w = 0 \quad\Rightarrow\quad \omega_w = -\frac{I_s}{I_w}\,\omega_s$$

In radians, $\omega_s = 0.50 \times \pi/180 = 8.73\times10^{-3}\ \text{rad/s}$. So the wheel must spin at

$$\omega_w = \frac{12}{0.0020} \times 8.73\times10^{-3} = 52.4\ \text{rad/s} = 500\ \text{rpm}$$

in the opposite sense. The turn takes $90 \div 0.50 = 180\ \text{s}$. To stop, the motor brings the wheel back to rest and the satellite stops with it.

Kinetic energies: the wheel has $\tfrac12 \times 0.0020 \times 52.4^2 = 2.7\ \text{J}$, the satellite $\tfrac12 \times 12 \times (8.73\times10^{-3})^2 = 0.00046\ \text{J}$. The angular momenta are equal and opposite, but almost all the energy is in the light, fast wheel.

> [!real] Pointing a telescope with no thrusters
> The Hubble Space Telescope turns and holds its aim using reaction wheels, exactly as in the example. It has no thrusters for pointing, since exhaust would contaminate its optics. The International Space Station uses a related device, four large control moment gyroscopes, whose spinning rotors are tilted to exchange angular momentum with the station.

> [!real] Why helicopters have tail rotors and quadcopters do not
> When a helicopter's engine applies a torque to the main rotor, the rotor applies an equal and opposite torque to the fuselage. Without something to oppose it the body would spin the other way. The tail rotor provides a sideways force on a long moment arm to cancel that torque. A quadcopter solves the same problem differently: two of its propellers turn clockwise and two anticlockwise, so the reaction torques cancel. To yaw, the flight controller speeds up one pair and slows the other, leaving the total thrust unchanged. See [[aerospace/stability-control]].

> [!try] Feel moment of inertia
> Hold a metre rule or a broom handle at its centre and twist it back and forth quickly. Now hold it at one end and try the same thing. The mass has not changed, but about the end the moment of inertia is four times larger, and you will feel it. Then tape two equal weights near the middle of the rule, and compare with the same weights taped at the ends.

## Going deeper

### Proof of the parallel-axis theorem

Take an axis through the centre of mass, and measure each particle's position from it as $(x_i, y_i)$ in the plane at right angles to the axis. Then $I_{cm} = \sum m_i(x_i^2 + y_i^2)$. Now choose a parallel axis displaced by a distance $d$ along $x$. Each particle's distance from the new axis satisfies $r_i^2 = (x_i - d)^2 + y_i^2$, so

$$I = \sum m_i\left[(x_i - d)^{2} + y_i^{2}\right] = \sum m_i(x_i^{2} + y_i^{2}) - 2d\sum m_i x_i + d^{2}\sum m_i$$

The first sum is $I_{cm}$. The middle sum is $Mx_{cm}$, which is zero because the origin is at the centre of mass. The last sum is $M$. So $I = I_{cm} + Md^2$. One consequence is that, among all parallel axes, the one through the centre of mass gives the smallest moment of inertia. The same theorem, applied to areas instead of masses, is what makes I-beams efficient in [[civil/bending]].

### A real motor spinning up

The flywheel example assumed constant torque. A real DC motor does not behave like that. At a fixed supply voltage its torque is greatest when stalled and falls roughly in a straight line to zero at its no-load speed $\omega_0$ (you will see why in [[electrical/electric-machines]]):

$$\tau = \tau_s\left(1 - \frac{\omega}{\omega_0}\right)$$

where $\tau_s$ is the stall torque. Put this into $\sum\tau = I\alpha$ for a motor driving a load of moment of inertia $I$ with no other torques:

$$I\frac{d\omega}{dt} = \tau_s\left(1 - \frac{\omega}{\omega_0}\right)$$

This is the same first-order differential equation as a body falling with linear drag in [[foundations/newton]]. Write $u = \omega_0 - \omega$; then $du/dt = -(\tau_s/I\omega_0)\,u$, and with $\omega(0) = 0$

$$\omega(t) = \omega_0\left(1 - e^{-t/T}\right), \qquad T = \frac{I\omega_0}{\tau_s}$$

The time constant $T$ is the time the motor would take to reach $\omega_0$ if it kept its initial acceleration $\tau_s/I$. A robot's drive motor with $\tau_s = 0.40\ \text{N m}$ and $\omega_0 = 300\ \text{rad/s}$, turning a wheel and gear train of $I = 2.0\times10^{-3}\ \text{kg m}^2$, has $T = 2.0\times10^{-3} \times 300 \div 0.40 = 1.5\ \text{s}$. It reaches 63 percent of full speed (190 rad/s) after 1.5 s and 95 percent after 4.5 s. Halving the moment of inertia halves the response time, which is why control engineers care so much about it. This first-order model returns in [[robotics/modelling]].

```figure
caption: Spin-up of a motor whose torque falls linearly with speed. The speed approaches the no-load value exponentially; the dashed tangent shows that the initial acceleration would reach full speed in one time constant, T = 1.5 s.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="32" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 32 180)">Angular velocity (rad/s)</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="230" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="370" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="510" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="650" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">8</text>
  <line x1="230" y1="320" x2="230" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="370" y1="320" x2="370" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="510" y1="320" x2="510" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="650" y1="320" x2="650" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="245" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <text x="78" y="165" fill="#a9bfb2" font-size="13" text-anchor="end">200</text>
  <text x="78" y="85" fill="#a9bfb2" font-size="13" text-anchor="end">300</text>
  <line x1="84" y1="240" x2="90" y2="240" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="160" x2="90" y2="160" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="80" x2="90" y2="80" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="80" x2="670" y2="80" stroke="#f0a173" stroke-width="2" stroke-dasharray="7 6"/>
  <text x="668" y="66" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">No-load speed 300 rad/s</text>
  <line x1="90" y1="320" x2="195" y2="80" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="7 6"/>
  <line x1="195" y1="80" x2="195" y2="320" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 6"/>
  <text x="195" y="358" fill="#eef3e2" font-size="14" text-anchor="middle">T</text>
  <path d="M90.0 320.0 L107.5 283.2 L125.0 252.0 L142.5 225.6 L160.0 203.2 L177.5 184.3 L195.0 168.3 L212.5 154.7 L230.0 143.3 L247.5 133.6 L265.0 125.3 L282.5 118.4 L300.0 112.5 L317.5 107.5 L335.0 103.3 L352.5 99.7 L370.0 96.7 L387.5 94.1 L405.0 91.9 L422.5 90.1 L440.0 88.6 L457.5 87.2 L475.0 86.1 L492.5 85.2 L510.0 84.4 L527.5 83.7 L545.0 83.1 L562.5 82.7 L580.0 82.3 L597.5 81.9 L615.0 81.6 L632.5 81.4 L650.0 81.2" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="195" cy="168.3" r="6" fill="#e4eeb2"/>
  <text x="212" y="190" fill="#e4eeb2" font-size="14" font-weight="600">63% of full speed at t = T</text>
  <text x="330" y="250" fill="#eef3e2" font-size="14">Torque falls as speed rises,</text>
  <text x="330" y="272" fill="#eef3e2" font-size="14">so the curve flattens</text>
</svg>
```

### Rolling

A wheel that rolls without slipping both translates and rotates. The contact point is momentarily at rest on the ground, which forces the link $v = r\omega$ between the speed of the centre and the spin. Its kinetic energy has two parts:

$$E_k = \tfrac12 mv^{2} + \tfrac12 I\omega^{2} = \tfrac12\left(m + \frac{I}{r^{2}}\right)v^{2}$$

Let a body roll from rest down a slope through a vertical height $h$. Static friction at the contact does no work, because the contact point does not slide, so mechanical energy is conserved:

$$mgh = \tfrac12\left(m + \frac{I}{r^{2}}\right)v^{2} \quad\Rightarrow\quad v = \sqrt{\frac{2gh}{1 + I/mr^{2}}}$$

The factor $I/mr^2$ depends only on the shape: 1 for a hoop, $\tfrac12$ for a solid disc, $\tfrac25$ for a solid sphere. So a sphere beats a disc, which beats a hoop, whatever their masses and radii. A frictionless sliding block ($I = 0$) beats them all.

The force method gives the acceleration. Along a slope of angle $\theta$: $mg\sin\theta - f = ma$. About the centre, friction is the only force with a torque: $fr = I\alpha = Ia/r$. Eliminating $f$:

$$a = \frac{g\sin\theta}{1 + I/mr^{2}}, \qquad f = \frac{I}{r^{2}}\,a$$

For a solid disc, $a = \tfrac23 g\sin\theta$ and $f = \tfrac13 mg\sin\theta$. Rolling without slipping is only possible while this $f$ stays below $\mu_s N = \mu_s mg\cos\theta$, that is, while $\tan\theta \le 3\mu_s$. On a steeper slope the disc skids as it rolls. Notice the structure once more: $I/r^2$ acts as extra mass, just as the drum did for the winch.

## Explore it

```lab
title: Spin up a wheel
intro: A motor with a falling torque-speed line drives a solid disc. Change the motor and the wheel to see what sets the final speed and what sets how quickly it gets there.
var tauS = 0.4 | 0.05..2 step 0.05 | Stall torque | N m
var n0 = 3000 | 500..10000 step 100 | No-load speed | rpm
var M = 0.5 | 0.05..5 step 0.05 | Wheel mass | kg
var R = 0.09 | 0.02..0.3 step 0.01 | Wheel radius | m
var t = 1 | 0..10 step 0.1 | Time since switch-on | s
out I = 0.5*M*R^2 | Moment of inertia | kg m²
out w0 = n0*2*pi/60 | No-load speed | rad/s
out T = I*w0/tauS | Time constant | s
out n = n0*(1-exp(-t/T)) | Speed now | rpm
out Ek = 0.5*I*(n*2*pi/60)^2 | Kinetic energy stored | J
out P = tauS*(1-n/n0)*n*2*pi/60 | Motor output power now | W
plot n vs t | Wheel speed against time
line nmax = n0 | No-load speed
try: Predict what doubling the wheel radius (at the same mass) does to the time constant, then check. Now find two different wheels, one heavy and small, one light and large, that spin up equally fast. Finally, watch the motor power as time passes: at what fraction of the no-load speed is it greatest, and why?
```

## Formulas to know

- $\tau = rF\sin\theta = Fd$ :: torque of a force about a pivot: force times its perpendicular distance (moment arm) from the pivot
- $x_{cm} = \dfrac{1}{M}\sum m_i x_i = \dfrac{1}{M}\displaystyle\int x\,dm$ :: position of the centre of mass, where the whole weight can be taken to act
- $\sum\mathbf{F} = 0,\quad \sum\tau = 0$ :: the two conditions for static equilibrium; torques may be taken about any point
- $\omega = \dfrac{2\pi}{60}\times\text{rpm},\quad v = r\omega,\quad a_t = r\alpha$ :: converting rpm to rad/s, and linking rotation to the motion of a point at radius $r$
- $I = \sum m_i r_i^{2} = \displaystyle\int r^{2}\,dm$ :: moment of inertia: resistance to angular acceleration about a given axis
- $I = I_{cm} + Md^{2}$ :: parallel-axis theorem, for an axis a distance $d$ from the centre of mass
- $\sum\tau = I\alpha$ :: Newton's second law for rotation about a fixed axis
- $E_k = \tfrac12 I\omega^{2}$ :: kinetic energy of rotation
- $P = \tau\omega$ :: power delivered by a torque $\tau$ at angular velocity $\omega$
- $\tau_{out} = n\,\tau_{in},\quad \omega_{out} = \omega_{in}/n$ :: an ideal gearbox of ratio $n$ multiplies torque and divides speed
- $L = I\omega,\quad \sum\tau = \dfrac{dL}{dt}$ :: angular momentum, which is conserved when no external torque acts
- $a = \dfrac{g\sin\theta}{1 + I/mr^{2}}$ :: acceleration of a body rolling without slipping down a slope

## Watch out

- The moment arm is the perpendicular distance from the pivot to the *line of action* of the force, not the distance to the point where the force is applied.
- Equilibrium needs both conditions. Balanced forces with unbalanced torques still make a body spin.
- Convert rpm to rad/s before using $v = r\omega$, $E_k = \tfrac12 I\omega^2$ or $P = \tau\omega$. Forgetting the factor of $2\pi/60$ is the commonest error in rotational problems.
- Moment of inertia is not a fixed property of a body. It depends on the axis: a rod has four times the moment of inertia about its end as about its centre.
- In a problem with a rope over a drum or pulley that has mass, the tension is not the same on both sides, and it does not equal the weight of the hanging load unless the acceleration is zero.
- Conserving angular momentum does not conserve kinetic energy. A skater pulling in their arms does work and gains kinetic energy; two discs clutched together lose it.
- A rolling body's kinetic energy has two parts. Leaving out $\tfrac12 I\omega^2$ makes it arrive at the bottom of a slope too fast.

## Check yourself

1. [mcq] You push with a fixed force on a spanner. The torque on the nut is greatest when you push
   - ( ) near the nut, at right angles to the spanner
   - ( ) at the far end, along the length of the spanner
   - (x) at the far end, at right angles to the spanner
   - ( ) anywhere, since the force is the same
   > $\tau = rF\sin\theta$ is largest when $r$ is as large as possible and $\theta = 90°$. A push along the spanner has no moment arm.
2. [mcq] The SI unit of moment of inertia is
   - ( ) kg m
   - (x) kg m²
   - ( ) N m
   - ( ) kg m²/s
   > $I = \sum mr^2$, a mass times a distance squared. N m is torque and kg m²/s is angular momentum.
3. [mcq] A beam is in static equilibrium. Which statement must be true?
   - ( ) The net force is zero, but the net torque depends on the pivot chosen
   - ( ) The net torque is zero about the centre of mass only
   - (x) The net force is zero and the net torque is zero about every point
   - ( ) There are no forces acting on it
   > Both conditions are needed. Once the net force is zero, a net torque that vanishes about one point vanishes about all points.
4. [mcq] A hoop and a solid disc have the same mass and radius. The same torque is applied to each about its axis. Which has the greater angular acceleration?
   - ( ) the hoop
   - (x) the disc
   - ( ) they are equal, because the masses are equal
   - ( ) it depends on the direction of the torque
   > $\alpha = \tau/I$. The disc has $I = \tfrac12 MR^2$, half that of the hoop, so it accelerates twice as fast.
5. [mcq] A spinning ice skater pulls their arms in. Ignoring friction, which is correct?
   - ( ) Angular momentum increases and angular velocity stays the same
   - ( ) Angular velocity and kinetic energy both stay the same
   - (x) Angular momentum stays the same, and angular velocity and kinetic energy both increase
   - ( ) Angular momentum and kinetic energy both stay the same
   > No external torque acts, so $L = I\omega$ is constant. $I$ falls, so $\omega$ rises. $E_k = L^2/2I$ rises too: the skater does work pulling their arms inwards.
6. [mcq] A free-standing cabinet on a slope will tip over when
   - ( ) its weight exceeds the normal force
   - ( ) its centre of mass is above half its height
   - (x) the vertical line through its centre of mass passes outside its base
   - ( ) the friction force reaches its limit
   > Once the weight's line of action falls outside the base, no position of the normal force within the base can balance its torque about the lower edge. Friction reaching its limit means sliding, not tipping.
7. [mcq] A motor drives a wheel through an ideal 5:1 reduction gearbox. Compared with the motor shaft, the wheel has
   - ( ) five times the speed and five times the torque
   - ( ) one fifth of the speed and one fifth of the torque
   - (x) one fifth of the speed and five times the torque
   - ( ) the same speed and five times the torque
   > An ideal gearbox conserves power, $P = \tau\omega$. Dividing the speed by five multiplies the torque by five.
8. [num] A force of 40 N is applied at the end of a spanner 0.25 m long, at 60° to the spanner. Find the torque on the nut, in N m.
   = 8.66 ± 0.09 N m | calc: 40*0.25*sin(rad(60))
   > $\tau = rF\sin\theta = 0.25 \times 40 \times \sin 60° = 8.66\ \text{N m}$.
9. [num] A drone propeller of radius 0.127 m turns at 6000 rpm. Find the speed of its tips, in m/s.
   = 79.8 ± 0.8 m/s | calc: 6000*2*pi/60*0.127
   > $\omega = 6000 \times 2\pi/60 = 628.3\ \text{rad/s}$. Tip speed $v = r\omega = 0.127 \times 628.3 = 79.8\ \text{m/s}$.
10. [num] A drone's frame and motors (0.80 kg) are centred at $x = 0$. Its battery (0.40 kg) is at $x = -0.030\ \text{m}$ and its camera (0.20 kg) at $x = +0.090\ \text{m}$. Find the $x$ position of the centre of mass, in millimetres.
   = 4.29 ± 0.05 mm | calc: (0.4*(-0.03)+0.2*0.09)/1.4*1000
   > $x_{cm} = (0.80 \times 0 + 0.40 \times (-0.030) + 0.20 \times 0.090) \div 1.40 = 0.0060 \div 1.40 = 0.00429\ \text{m} = 4.29\ \text{mm}$, slightly towards the camera.
11. [num] A uniform plank 6.0 m long with a mass of 100 kg rests on a support at each end. A 60 kg painter stands 1.5 m from the left end. Find the upward force from the *right* support, in newtons. Take $g = 9.81\ \text{m/s}^2$.
   = 638 ± 7 N | calc: (100*3+60*1.5)*9.81/6
   > Torques about the left support: $R_R \times 6.0 = 100 \times 9.81 \times 3.0 + 60 \times 9.81 \times 1.5 = 2943 + 883 = 3826$, so $R_R = 638\ \text{N}$.
12. [num] A flywheel is a solid disc of mass 20 kg and radius 0.25 m. Find the kinetic energy it stores at 1200 rpm, in joules.
   = 4935 ± 50 J | calc: 0.5*(0.5*20*0.25^2)*(1200*2*pi/60)^2
   > $I = \tfrac12 MR^2 = 0.625\ \text{kg m}^2$. $\omega = 1200 \times 2\pi/60 = 125.7\ \text{rad/s}$. $E_k = \tfrac12 I\omega^2 = 0.5 \times 0.625 \times 15\,791 = 4935\ \text{J}$.
13. [num] A net torque of 3.0 N m acts on a rotor with a moment of inertia of 0.60 kg m². Starting from rest, how long does it take to reach 1500 rpm? Answer in seconds.
   = 31.4 ± 0.3 s | calc: (1500*2*pi/60)/(3/0.6)
   > $\alpha = \tau/I = 5.0\ \text{rad/s}^2$. $\omega = 1500 \times 2\pi/60 = 157.1\ \text{rad/s}$. $t = \omega/\alpha = 31.4\ \text{s}$.
14. [num] An electric motor delivers a torque of 2.5 N m at 3000 rpm. Find its mechanical output power, in watts.
   = 785 ± 8 W | calc: 2.5*3000*2*pi/60
   > $P = \tau\omega = 2.5 \times 314.2 = 785\ \text{W}$.
15. [num] A crane lifts a 2000 kg load at a radius of 20 m. Its jib has a mass of 3000 kg with its centre of mass 9.0 m from the mast. What counterweight mass, placed 8.0 m behind the mast, would make the net moment about the mast zero? Answer in kilograms.
   = 8375 ± 85 kg | calc: (2000*20+3000*9)/8
   > Balance moments about the mast (the factor $g$ cancels): $m_c \times 8.0 = 2000 \times 20 + 3000 \times 9.0 = 67\,000$, so $m_c = 8375\ \text{kg}$.
16. [num] A flywheel with $I = 0.20\ \text{kg m}^2$ spinning at 300 rad/s is connected by a clutch to a stationary shaft with $I = 0.30\ \text{kg m}^2$. They reach a common speed. Find the kinetic energy lost in the clutch, in joules.
   = 5400 ± 55 J | calc: 0.5*0.2*300^2-0.5*0.5*(0.2*300/0.5)^2
   > Angular momentum is conserved: $0.20 \times 300 = 0.50\,\omega$, so $\omega = 120\ \text{rad/s}$. Before: $\tfrac12 \times 0.20 \times 300^2 = 9000\ \text{J}$. After: $\tfrac12 \times 0.50 \times 120^2 = 3600\ \text{J}$. Lost as heat in the clutch: 5400 J, 60 percent of the original.
17. [num] A robot has its wheels 0.30 m apart and its centre of mass midway between them, 0.25 m above the ground. It drives across a slope (so one wheel is higher than the other). Assuming it does not slide, find the steepest slope angle it can cross before tipping over sideways, in degrees.
   = 31 ± 0.4 degrees | calc: deg(atan(0.15/0.25))
   > It tips when the vertical through the centre of mass passes over the lower wheel. That happens when $\tan\theta = (\text{half track}) \div (\text{height}) = 0.15 \div 0.25 = 0.60$, so $\theta = 31.0°$.
18. [num] A uniform ladder 5.0 m long with a mass of 15 kg leans against a smooth (frictionless) wall, making an angle of 65° with the rough ground. A 75 kg person stands on it 4.0 m from its foot, measured along the ladder. Find the friction force the ground must provide, in newtons. Take $g = 9.81\ \text{m/s}^2$.
   = 309 ± 4 N | calc: 9.81*cos(rad(65))*(15*2.5+75*4)/(5*sin(rad(65)))
   > Forces: weights of ladder (at 2.5 m) and person (at 4.0 m), normal force and friction at the foot, and a horizontal normal force $N_w$ from the wall at the top. Take torques about the foot, so the two ground forces drop out. The wall force has moment arm $5.0\sin 65°$; each weight has moment arm (distance along ladder)$\,\times \cos 65°$. $N_w \times 5.0\sin 65° = 9.81\cos 65° \times (15 \times 2.5 + 75 \times 4.0)$, giving $N_w = 9.81 \times 0.4226 \times 337.5 \div 4.532 = 309\ \text{N}$. Horizontal equilibrium: friction $= N_w = 309\ \text{N}$. (The ground's normal force is $90 \times 9.81 = 883\ \text{N}$, so a coefficient of friction of at least 0.35 is needed.)
19. [num] A door of mass 25 kg and width 0.90 m is hinged along one edge. Treat it as a uniform thin plate, with $I = \tfrac13 Mw^2$ about the hinge. You push at right angles to it with 20 N, 0.80 m from the hinge. Find its angular acceleration, in rad/s².
   = 2.37 ± 0.03 rad/s² | calc: 20*0.8/(25*0.9^2/3)
   > $I = \tfrac13 \times 25 \times 0.81 = 6.75\ \text{kg m}^2$. $\tau = 20 \times 0.80 = 16\ \text{N m}$. $\alpha = \tau/I = 2.37\ \text{rad/s}^2$.
20. [num] A 10 kg bucket hangs from a light rope wound around a well's windlass, a solid cylinder of mass 30 kg and radius 0.15 m that turns freely. The bucket is released. Find its downward acceleration, in m/s². Take $g = 9.81\ \text{m/s}^2$.
   = 3.92 ± 0.04 m/s² | calc: 10*9.81/(10+0.5*30)
   > Bucket: $mg - T = ma$. Cylinder: $Tr = I\alpha = \tfrac12 Mr^2 (a/r)$, so $T = \tfrac12 Ma$. Adding: $a = mg/(m + \tfrac12 M) = 98.1 \div 25 = 3.92\ \text{m/s}^2$. The radius cancels. The cylinder acts as an extra 15 kg.
21. [num] A solid cylinder rolls without slipping from rest down a ramp, descending a vertical height of 2.0 m. Find the speed of its centre at the bottom, in m/s. Take $g = 9.81\ \text{m/s}^2$.
   = 5.11 ± 0.05 m/s | calc: sqrt(4*9.81*2/3)
   > Energy: $mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2$ with $I = \tfrac12 mr^2$ and $\omega = v/r$, so $mgh = \tfrac34 mv^2$ and $v = \sqrt{4gh/3} = \sqrt{26.16} = 5.11\ \text{m/s}$. A sliding block with no friction would reach 6.26 m/s.
22. [num] A motor has a stall torque of 0.60 N m and a no-load speed of 250 rad/s, with torque falling linearly between them. It drives a wheel assembly with a total moment of inertia of 0.0040 kg m². Starting from rest, how long does it take to reach 200 rad/s? Answer in seconds.
   = 2.68 ± 0.03 s | calc: -(0.004*250/0.6)*ln(1-200/250)
   > $\omega = \omega_0(1 - e^{-t/T})$ with $T = I\omega_0/\tau_s = 0.0040 \times 250 \div 0.60 = 1.667\ \text{s}$. Setting $\omega/\omega_0 = 0.80$: $e^{-t/T} = 0.20$, so $t = -T\ln 0.20 = 1.667 \times 1.609 = 2.68\ \text{s}$. Using constant torque would give $t = I\omega/\tau_s = 1.33\ \text{s}$, half the true value.
23. [open] By integration, find the moment of inertia of a uniform thin rod of mass $M$ and length $L$ about an axis through one end, at right angles to the rod. Then confirm your answer using the result for an axis through the centre and the parallel-axis theorem. Explain in one or two sentences why the value about the end is larger.
   > Slice the rod: an element $dx$ at distance $x$ from the end has mass $dm = (M/L)\,dx$. $I = \int_0^L x^2 (M/L)\,dx = (M/L)(L^3/3) = \tfrac13 ML^2$. Check: $I_{cm} = \tfrac{1}{12}ML^2$ and the end is $d = L/2$ from the centre, so $I = \tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac{1}{12}ML^2 + \tfrac{3}{12}ML^2 = \tfrac13 ML^2$. It is larger because the mass is, on average, further from the axis, and each element counts in proportion to the square of its distance; the parallel-axis theorem shows the axis through the centre of mass always gives the minimum.
24. [open] A student's two-wheeled delivery robot keeps tipping forwards when it brakes while carrying a tall parcel. Using a free-body diagram and torques, explain why braking can tip it, derive the greatest deceleration it can have without tipping in terms of the height $h$ of the centre of mass and the horizontal distance $b$ from the centre of mass to the front contact point, and suggest three design changes.
   > Forces: weight $mg$ at the centre of mass, normal forces at the wheels or supports, and a friction force $f = ma$ at ground level pointing backwards during braking. The friction acts a height $h$ below the centre of mass, so about the centre of mass it gives a torque $fh$ that pitches the robot forwards; the normal forces must supply the opposing torque. At the point of tipping all the normal force $N = mg$ acts at the front contact, a horizontal distance $b$ ahead of the centre of mass, giving a restoring torque $mgb$. No rotation requires $mah \le mgb$, so $a_{max} = gb/h$. (Equivalently, take torques about the front contact point.) Design changes: lower the centre of mass (battery and parcel low down), lengthen the wheelbase or move the front support forwards (increase $b$), limit the braking deceleration in software, move the load rearwards, or add a front skid or castor. A full answer notes that the result is independent of mass and that tipping happens before sliding only if $\mu > b/h$.

## Key terms

- **Torque**: the turning effect of a force about a point or axis, equal to the force times its moment arm; also called moment.
- **Moment arm**: the perpendicular distance from the pivot to the line of action of a force.
- **Couple**: a pair of equal and opposite forces with different lines of action, giving a pure torque and no net force.
- **Centre of mass**: the mass-weighted average position of a body, where its whole weight can be taken to act.
- **Static equilibrium**: the state of a body at rest with zero net force and zero net torque.
- **Reaction**: the force a support exerts on a structure.
- **Angular velocity**: the rate of change of angle, $\omega$, in radians per second.
- **Angular acceleration**: the rate of change of angular velocity, $\alpha$, in rad/s².
- **Moment of inertia**: the sum of mass times distance squared from the axis, $I$; the rotational equivalent of mass.
- **Parallel-axis theorem**: the rule $I = I_{cm} + Md^2$ for moving the axis of a moment of inertia.
- **Angular momentum**: the rotational equivalent of momentum, $L = I\omega$, conserved when no external torque acts.
- **Gear ratio**: the number of turns of a gearbox's input for one turn of its output.
- **Time constant**: the time $T$ over which an exponential approach covers 63 percent of the remaining gap.
- **Rolling without slipping**: motion in which the contact point is momentarily at rest, so that $v = r\omega$.
