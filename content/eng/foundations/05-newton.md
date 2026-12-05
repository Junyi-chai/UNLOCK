---
id: newton
title: Newton's laws and free-body diagrams
stage: Mechanics
minutes: 95
summary: Turn any moving machine into a free-body diagram, write Newton's second law for it, and solve for the motion, including friction, drag, circular motion and impacts.
real: Why you feel heavier when a lift starts, and what its cable has to hold
keywords: newton's laws, free-body diagram, fbd, f = ma, force, acceleration, kinematics, suvat, velocity, friction, coefficient of friction, grip, drag, air resistance, terminal velocity, circular motion, centripetal force, banked turn, momentum, impulse, collision, crumple zone, tension, normal force, apparent weight, thrust, how fast will it fall, why does my robot slip, how much thrust do i need, what size parachute, will my car skid on the corner
builds: lift model, go-kart, model rocket, drone, robot car, parachute, roller coaster model, conveyor, catapult, crash test sled, rc car, water rocket, zip line
prereq: vectors, derivatives
---

## First look

Stand on bathroom scales in a lift and watch the reading. As the lift starts upwards the scales read more than your weight. At steady speed they read exactly your weight. As the lift slows near the top floor they read less. Your mass has not changed and neither has gravity. What changed is your acceleration, and the floor had to push harder or softer to produce it. The lift's cable feels the same thing on a larger scale, and the engineer who chose that cable had to know the largest force it would ever carry.

This lesson gives you the method behind that calculation, and behind almost every other calculation in mechanics. You will describe motion with derivatives and integrals, draw a free-body diagram of any object, write Newton's second law for it and solve for what you need. Then you will add the forces that school problems usually leave out, friction and drag, handle motion in a circle, and use momentum to deal with impacts that are over in milliseconds.

## Describing motion with calculus

Before asking what causes motion we need a precise way to describe it. Take a lift car moving along a vertical line and let $x(t)$ be its position, in metres, at time $t$, in seconds. Its **velocity** $v$ is the rate of change of position, and its **acceleration** $a$ is the rate of change of velocity:

$$v = \frac{dx}{dt}, \qquad a = \frac{dv}{dt} = \frac{d^{2}x}{dt^{2}}$$

These are the derivatives you met in [[foundations/derivatives]]. On a graph of position against time, velocity is the gradient. On a graph of velocity against time, acceleration is the gradient.

Engineers usually know the acceleration (because they know the forces) and want the velocity and position. That means going backwards, by integration:

$$v(t) = v_0 + \int_0^{t} a\,dt', \qquad x(t) = x_0 + \int_0^{t} v\,dt'$$

Here $v_0$ and $x_0$ are the velocity and position at $t = 0$. The area under an acceleration-time graph is the change in velocity. The area under a velocity-time graph is the change in position, which is called the displacement.

### The constant-acceleration equations

If $a$ is constant the integrals are easy. The first gives

$$v = v_0 + at$$

Integrate again:

$$x = x_0 + \int_0^t (v_0 + at')\,dt' = x_0 + v_0 t + \tfrac{1}{2}at^{2}$$

To remove time, use the chain rule: $a = \dfrac{dv}{dt} = \dfrac{dv}{dx}\dfrac{dx}{dt} = v\dfrac{dv}{dx}$. Then $a\,dx = v\,dv$, and integrating both sides from the start to the present gives $a(x - x_0) = \tfrac12 v^2 - \tfrac12 v_0^2$, or

$$v^{2} = v_0^{2} + 2a(x - x_0)$$

You may know these three as the "suvat" equations. They are not laws of nature. They are what the definitions give when $a$ happens to be constant, and they are wrong whenever it is not. Real machines rarely have constant acceleration for long, so the integral forms are the ones to trust.

In two or three dimensions position is a vector $\mathbf{r}$, and $\mathbf{v} = d\mathbf{r}/dt$ and $\mathbf{a} = d\mathbf{v}/dt$ apply to each component separately. A projectile is simply constant acceleration $-g$ in the vertical direction and zero acceleration horizontally, where $g = 9.81\ \text{m/s}^2$ is the acceleration of free fall near the Earth's surface.

### Worked example: a lift that starts smoothly

Passengers dislike sudden changes of acceleration, so lift controllers limit the **jerk**, the rate of change of acceleration. A lift starts from rest. For the first 2.0 s its acceleration grows steadily as $a = 0.6t$ (in m/s², with $t$ in seconds). After that the acceleration is held at 1.2 m/s² until the speed reaches 3.0 m/s. Find the speed and height gained at $t = 2.0\ \text{s}$, and the time and height at which the lift reaches 3.0 m/s.

**Phase 1.** The acceleration is not constant, so integrate.

$$v = \int_0^t 0.6t'\,dt' = 0.3t^{2}, \qquad x = \int_0^t 0.3t'^{2}\,dt' = 0.1t^{3}$$

At $t = 2.0\ \text{s}$: $v = 0.3 \times 4 = 1.2\ \text{m/s}$ and $x = 0.1 \times 8 = 0.80\ \text{m}$.

**Phase 2.** Now $a$ is constant at 1.2 m/s², so the constant-acceleration equations apply, with $v_0 = 1.2\ \text{m/s}$. The time to gain the remaining 1.8 m/s is $1.8 \div 1.2 = 1.5\ \text{s}$. The distance covered in that time is

$$v_0 t + \tfrac12 at^2 = 1.2 \times 1.5 + \tfrac12 \times 1.2 \times 1.5^{2} = 1.80 + 1.35 = 3.15\ \text{m}$$

**Answer.** The lift reaches 3.0 m/s at $t = 3.5\ \text{s}$, having risen $0.80 + 3.15 = 3.95\ \text{m}$. Using $v = at$ from the start would have given 2.5 s and 3.75 m, both wrong, because the acceleration was not constant in phase 1.

## Newton's three laws

Isaac Newton published three laws of motion in 1687. They connect the description of motion above to its cause, which is force.

**First law.** A body stays at rest, or keeps moving in a straight line at constant speed, unless a net force acts on it. This is really a statement about where the laws work. A frame of reference in which the first law holds is called an **inertial frame**. The ground is a good enough inertial frame for almost all engineering. An accelerating lift or a cornering car is not.

**Second law.** The net force on a body equals its mass times its acceleration:

$$\sum \mathbf{F} = m\mathbf{a}$$

The symbol $\sum \mathbf{F}$ means the vector sum of every force on the body, and $m$ is its mass in kilograms. The unit of force follows from the law: one newton is the force that gives 1 kg an acceleration of 1 m/s², so $1\ \text{N} = 1\ \text{kg m/s}^2$. Because this is a vector equation it is really one equation for each direction: $\sum F_x = ma_x$ and $\sum F_y = ma_y$. You are free to choose the directions of the axes, and a good choice makes the algebra short.

**Third law.** If body A pushes on body B with a force, B pushes on A with a force of equal size in the opposite direction. The two forces are the same kind of force and they act on *different* bodies, so they never cancel in a free-body diagram of one body.

> [!key] Force does not cause velocity
> The second law links force to acceleration, not to velocity. A lift moving upwards at steady speed has zero net force on it. A ball at the top of its flight has zero velocity but the full force of gravity on it. Whenever you catch yourself thinking "it is moving that way, so there must be a force that way", stop and ask about the acceleration instead.

**Weight** is the force of gravity on a body. Near the Earth's surface it has size $W = mg$ and points down. Mass is a property of the body and is the same everywhere. Weight depends on where the body is.

> [!watch] The third-law partner of your weight
> The partner of the Earth's pull on you is your pull on the Earth, not the push of the floor. The floor's push (the normal force) happens to equal your weight only when you are not accelerating vertically. The lift shows this: the floor's push changes while your weight does not.

## Free-body diagrams

A **free-body diagram** (FBD) is a sketch of one body, cut free from everything around it, showing every force that acts *on* it. It is the most useful habit in mechanics, and professional engineers still draw one before trusting any calculation. The method never changes:

1. Choose the body. Draw it alone, as a box or a dot.
2. Draw gravity: an arrow of size $mg$ pointing down from the centre.
3. Go around the boundary. Everything that touches the body can push or pull on it: add one arrow for each contact (floor, cable, air, another part).
4. Do not draw forces that the body exerts on other things, and do not draw "$ma$" as a force.
5. Choose axes, with one axis along the acceleration if you know its direction.
6. Write $\sum F = ma$ along each axis and solve.

The forces you will meet again and again are listed below.

| Force | Symbol | Direction | Size |
|---|---|---|---|
| Weight | $mg$ | down | $mg$ |
| Normal force | $N$ | at right angles to the surface, pushing on the body | whatever is needed to stop the body sinking into the surface |
| Tension | $T$ | along the rope or cable, pulling | the same all along a light rope over a frictionless pulley |
| Friction | $f$ | along the surface, opposing sliding | see the friction section |
| Drag | $F_D$ | opposite to the velocity through the fluid | see the drag section |
| Thrust | $F_T$ | opposite to the exhaust or propeller wash | set by the engine |

```figure
caption: Free-body diagrams for a lift accelerating upwards. Each body gets its own diagram, and the upward arrow is longer than the weight because the net force must point along the acceleration.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="180" y="28" fill="#a9bfb2" font-size="15" text-anchor="middle">Lift car, mass M</text>
  <rect x="120" y="150" width="120" height="110" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="180" y1="150" x2="180" y2="52" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="194" y="70" fill="#f0a173" font-size="16" font-weight="600">T (cable)</text>
  <line x1="180" y1="205" x2="180" y2="338" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="194" y="336" fill="#f0a173" font-size="16" font-weight="600">Mg</text>
  <line x1="70" y1="250" x2="70" y2="170" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="70" y="274" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">a</text>
  <text x="430" y="28" fill="#a9bfb2" font-size="15" text-anchor="middle">Passenger, mass m</text>
  <circle cx="430" cy="205" r="16" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="430" y1="189" x2="430" y2="86" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="444" y="100" fill="#f0a173" font-size="16" font-weight="600">N (floor)</text>
  <line x1="430" y1="221" x2="430" y2="306" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="444" y="304" fill="#f0a173" font-size="16" font-weight="600">mg</text>
  <line x1="350" y1="250" x2="350" y2="170" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="350" y="274" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">a</text>
  <text x="550" y="180" fill="#eef3e2" font-size="15">Car: T − Mg = Ma</text>
  <text x="550" y="212" fill="#eef3e2" font-size="15">Passenger:</text>
  <text x="550" y="236" fill="#eef3e2" font-size="15">N − mg = ma</text>
</svg>
```

### Worked example: cable tension and the reading on the scales

A lift car and its passengers have a total mass of 1200 kg. One passenger, of mass 70 kg, stands on scales. The lift accelerates upwards at 1.2 m/s². Find the tension in the cable and the reading on the scales. Repeat for the lift slowing down at 1.2 m/s² while still moving upwards.

**The car.** Take the car and everything in it as the body. Two forces act: tension $T$ up and weight $Mg$ down. Take up as positive.

$$T - Mg = Ma \quad\Rightarrow\quad T = M(g + a) = 1200 \times (9.81 + 1.2) = 13\,212\ \text{N}$$

At rest the tension would be $1200 \times 9.81 = 11\,772\ \text{N}$, so starting adds 12 percent.

**The passenger.** Now the body is the passenger alone. Two forces act: the normal force $N$ from the scales, up, and weight $mg$, down. The passenger has the same acceleration as the car.

$$N - mg = ma \quad\Rightarrow\quad N = m(g + a) = 70 \times 11.01 = 770.7\ \text{N}$$

Scales measure $N$ and divide by 9.81 to show kilograms, so they read $770.7 \div 9.81 = 78.6\ \text{kg}$.

**Slowing down.** The velocity is still upwards but the acceleration is now downwards, $a = -1.2\ \text{m/s}^2$. Then $T = 1200 \times 8.61 = 10\,332\ \text{N}$ and $N = 70 \times 8.61 = 602.7\ \text{N}$, a reading of 61.4 kg. The direction of the velocity never entered the equations. Only the acceleration did.

### Worked example: why lifts have counterweights

In a real traction lift the cable passes over a driven wheel (the sheave) at the top of the shaft and down to a counterweight. Take the loaded car as 1200 kg and the counterweight as 1000 kg. What net force must the sheave apply to the cable to accelerate the car upwards at 1.0 m/s²? Compare it with a lift that has no counterweight. Treat the cable as light, and ignore friction and the inertia of the sheave.

Draw two free-body diagrams. The car has tension $T_1$ up and weight down, and accelerates upwards at $a$. The counterweight has tension $T_2$ up and weight down, and accelerates *downwards* at the same $a$, because the cable has a fixed length.

$$T_1 - m_1 g = m_1 a \quad\Rightarrow\quad T_1 = 1200 \times 10.81 = 12\,972\ \text{N}$$

$$m_2 g - T_2 = m_2 a \quad\Rightarrow\quad T_2 = 1000 \times 8.81 = 8810\ \text{N}$$

The two tensions differ because the sheave grips the cable. The sheave must supply the difference:

$$T_1 - T_2 = 12\,972 - 8810 = 4162\ \text{N}$$

Without a counterweight the motor would have to supply all of $T_1$, 12 972 N, more than three times as much. At steady speed the comparison is even better: $(1200 - 1000) \times 9.81 = 1962\ \text{N}$ against 11 772 N.

> [!real] The counterweight in every tall building
> Traction lifts are designed with a counterweight equal to the mass of the empty car plus about 40 to 50 percent of the rated passenger load. With an average load the two sides nearly balance, so the motor mainly has to overcome friction and provide acceleration. This is why a lift motor can be far smaller than the weight of the car suggests, and why a nearly empty car travelling *up* can actually feed energy back into the building's supply.

## Friction

Friction is the force along a surface that opposes sliding. It comes from the tiny contact patches where two rough surfaces actually touch. A simple model, due to Amontons and Coulomb, works well for dry solid surfaces. It has two cases.

**Static friction** acts when the surfaces are not sliding. It takes whatever value is needed to prevent sliding, up to a limit:

$$f_s \le \mu_s N$$

**Kinetic friction** acts when the surfaces are sliding. Its size is roughly constant:

$$f_k = \mu_k N$$

Here $N$ is the normal force and $\mu_s$ and $\mu_k$ are the coefficients of static and kinetic friction. They have no units, they depend on both materials, and usually $\mu_k < \mu_s$. In this model friction does not depend on the area of contact or on the sliding speed.

| Surfaces | Typical $\mu_s$ |
|---|---|
| Rubber tyre on dry asphalt | 0.7 to 0.9 |
| Rubber tyre on wet asphalt | 0.4 to 0.6 |
| Rubber tyre on ice | about 0.1 |
| Wood on wood | 0.3 to 0.5 |
| Steel wheel on steel rail | 0.1 to 0.3 |
| PTFE on steel | about 0.05 |

Notice that the static law is an inequality. A crate resting on a level floor with nobody pushing it has zero friction on it, not $\mu_s N$. You find the static friction force from Newton's second law, and then check that it does not exceed the limit.

### A body on a slope

Slopes appear everywhere: ramps, conveyors, chutes, roads. Put a block of mass $m$ on a slope at angle $\theta$ to the horizontal. Choose axes along the slope and at right angles to it, because any acceleration will be along the slope. The weight then has two components: $mg\sin\theta$ down the slope and $mg\cos\theta$ into the slope.

```figure
caption: A block on a 30° slope. The weight is split into a part along the slope, which tries to make the block slide, and a part into the slope, which sets the normal force.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path d="M140 320 L600 320 L600 54.4 Z" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M331 209.7 L409 164.7 L384 121.4 L306 166.4 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="357.5" y1="165.5" x2="309.9" y2="193" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="357.5" y1="165.5" x2="405.1" y2="248" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="309.9" y1="193" x2="357.5" y2="275.5" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="405.1" y1="248" x2="357.5" y2="275.5" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="357.5" y1="165.5" x2="357.5" y2="273" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="357.5" y1="165.5" x2="311.2" y2="85.4" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="357.5" y1="165.5" x2="424.6" y2="126.8" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="322" y="74" fill="#f0a173" font-size="16" font-weight="600">N</text>
  <text x="436" y="120" fill="#f0a173" font-size="16" font-weight="600">f</text>
  <text x="366" y="298" fill="#f0a173" font-size="16" font-weight="600">mg</text>
  <text x="298" y="204" fill="#a9bfb2" font-size="14" text-anchor="end">mg sin θ</text>
  <text x="416" y="262" fill="#a9bfb2" font-size="14">mg cos θ</text>
  <path d="M190 320 A50 50 0 0 0 183.3 295" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <text x="200" y="312" fill="#eef3e2" font-size="14">θ = 30°</text>
  <text x="30" y="44" fill="#eef3e2" font-size="15">Across the slope: N = mg cos θ</text>
  <text x="30" y="70" fill="#eef3e2" font-size="15">Along the slope: mg sin θ − f = ma</text>
</svg>
```

At right angles to the slope there is no acceleration, so $N = mg\cos\theta$. Along the slope, taking down the slope as positive, $mg\sin\theta - f = ma$.

If the block is at rest, $f = mg\sin\theta$, and this must not exceed $\mu_s N = \mu_s mg\cos\theta$. Dividing, the block stays put as long as

$$\tan\theta \le \mu_s$$

The steepest angle at which it stays is called the **angle of repose**. If the block does slide, $f = \mu_k mg\cos\theta$ and

$$a = g(\sin\theta - \mu_k\cos\theta)$$

The mass has cancelled. A heavy parcel and a light one made of the same material slide in the same way.

### Worked example: a parcel chute

A sorting centre sends 8.0 kg cardboard parcels down a steel chute 3.0 m long. For cardboard on this steel $\mu_s = 0.50$ and $\mu_k = 0.40$. Will a parcel placed at rest slide if the chute is at 25°? At 30°? If it slides, find its acceleration, the time to reach the bottom and its speed there.

**At 25°.** $\tan 25° = 0.466$, which is less than $\mu_s = 0.50$. The parcel stays where it is. Check with forces: the pull down the slope is $mg\sin\theta = 8.0 \times 9.81 \times 0.4226 = 33.2\ \text{N}$, and the most friction can supply is $\mu_s mg\cos\theta = 0.50 \times 8.0 \times 9.81 \times 0.9063 = 35.6\ \text{N}$. Friction supplies 33.2 N and the parcel jams. The limiting angle is $\arctan 0.50 = 26.6°$.

**At 30°.** $\tan 30° = 0.577 > 0.50$, so it slides, and kinetic friction applies:

$$a = 9.81 \times (\sin 30° - 0.40\cos 30°) = 9.81 \times (0.5000 - 0.3464) = 1.51\ \text{m/s}^2$$

From rest, $x = \tfrac12 at^2$ gives $t = \sqrt{2 \times 3.0 \div 1.507} = 2.00\ \text{s}$, and $v = \sqrt{2ax} = \sqrt{2 \times 1.507 \times 3.0} = 3.01\ \text{m/s}$.

A chute at 25° is a bad design: parcels jam. One at 30° works, and the designer now knows the speed that the conveyor at the bottom has to cope with.

> [!real] Why anti-lock brakes stop a car sooner
> A tyre that is rolling without slipping is held by *static* friction, because the patch of rubber touching the road is momentarily at rest on it. A locked, skidding tyre is held by the smaller kinetic friction, and it cannot steer. Anti-lock braking systems (ABS) sense when a wheel is about to lock and release the brake pressure many times a second, keeping the tyre close to the peak of its grip. The driver stops in a shorter distance on most surfaces and can still steer around the hazard.

## Drag and terminal speed

Anything that moves through air or water feels **drag**, a force opposite to its velocity relative to the fluid. Unlike dry friction, drag depends strongly on speed. Two models cover most cases.

For small, slow objects in thick fluids (a bead sinking in oil, mist droplets in air) the drag is proportional to speed: $F_D = bv$, where $b$ is a constant with units of kg/s.

For almost everything people build (cars, drones, rockets, parachutes, cyclists) the drag is proportional to the square of speed:

$$F_D = \tfrac{1}{2}\rho C_D A v^{2}$$

Here $\rho$ is the density of the fluid (about 1.225 kg/m³ for air at sea level), $A$ is the frontal area of the body in m², and $C_D$ is the **drag coefficient**, a number with no units that describes how streamlined the shape is. It is about 1.2 for a flat plate facing the flow, about 0.5 for a sphere, about 0.3 for a modern car and below 0.05 for a well streamlined body. You will see where this formula comes from in [[aerospace/atmosphere]].

### Terminal speed

Drop an object and at first only its weight acts, so it accelerates at $g$. As it speeds up the drag grows, the net force shrinks and the acceleration falls. When drag equals weight the net force is zero and the speed stops changing. This is the **terminal speed** $v_t$. For quadratic drag:

$$mg = \tfrac12 \rho C_D A v_t^{2} \quad\Rightarrow\quad v_t = \sqrt{\frac{2mg}{\rho C_D A}}$$

### How the speed approaches its limit

With linear drag we can solve for the whole motion. Take down as positive. Newton's second law for the falling body is

$$m\frac{dv}{dt} = mg - bv$$

This is a first-order differential equation of exactly the kind you solved in [[foundations/integrals]]. The terminal speed is where the right-hand side is zero, $v_t = mg/b$. Write $u = v_t - v$ for the gap still to close. Then $du/dt = -dv/dt$ and the equation becomes $du/dt = -(b/m)u$, exponential decay. Starting from rest, $u(0) = v_t$, so $u = v_t e^{-t/\tau}$ and

$$v(t) = v_t\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{m}{b}$$

The **time constant** $\tau$ sets the pace. After one time constant the body has reached 63 percent of its terminal speed, after three it has reached 95 percent. A 20 g sensor bead sinking in oil with $b = 0.10\ \text{kg/s}$ has $\tau = 0.020 \div 0.10 = 0.20\ \text{s}$ and (ignoring buoyancy) $v_t = 0.020 \times 9.81 \div 0.10 = 1.96\ \text{m/s}$. The same exponential approach appears when a motor spins up and when a capacitor charges. The quadratic case has a different curve with the same character, and it is solved in the last section.

```figure
caption: Speed against time for a 1.2 kg drone falling with its motors off. Without drag the speed would rise along the dashed line for ever. With drag it levels off at the terminal speed of 21.9 m/s.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Time since release (s)</text>
  <text x="32" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 32 180)">Speed (m/s)</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="230" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="370" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="510" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="650" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">8</text>
  <line x1="230" y1="320" x2="230" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="370" y1="320" x2="370" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="510" y1="320" x2="510" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="650" y1="320" x2="650" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="78" y="145" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="78" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">30</text>
  <line x1="84" y1="230" x2="90" y2="230" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="140" x2="90" y2="140" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="50" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="122.7" x2="670" y2="122.7" stroke="#f0a173" stroke-width="2" stroke-dasharray="7 6"/>
  <text x="668" y="110" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Terminal speed 21.9 m/s</text>
  <line x1="90" y1="320" x2="304" y2="50" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="7 6"/>
  <text x="300" y="72" fill="#a9bfb2" font-size="14" text-anchor="end">No drag: v = gt</text>
  <path d="M90.0 320.0 L107.5 298.0 L125.0 276.6 L142.5 256.2 L160.0 237.2 L177.5 219.9 L195.0 204.4 L212.5 190.9 L230.0 179.2 L247.5 169.2 L265.0 160.8 L282.5 153.7 L300.0 147.9 L317.5 143.1 L335.0 139.2 L352.5 136.0 L370.0 133.4 L387.5 131.3 L405.0 129.6 L422.5 128.3 L440.0 127.2 L457.5 126.3 L475.0 125.6 L492.5 125.0 L510.0 124.5 L527.5 124.2 L545.0 123.9 L562.5 123.7 L580.0 123.5 L597.5 123.3 L615.0 123.2 L632.5 123.1 L650.0 123.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="320.3" cy="142.4" r="6" fill="#e4eeb2"/>
  <text x="334" y="170" fill="#e4eeb2" font-size="14" font-weight="600">90% of terminal speed at 3.3 s</text>
  <text x="430" y="250" fill="#eef3e2" font-size="14">Gradient = acceleration:</text>
  <text x="430" y="272" fill="#eef3e2" font-size="14">g at the start, zero at the end</text>
</svg>
```

### Worked example: a falling drone and its rescue parachute

A 1.2 kg quadcopter loses power at height and falls flat, presenting a frontal area of 0.040 m² with $C_D = 1.0$. (a) Find its terminal speed. (b) A rescue parachute must bring it down at no more than 4.0 m/s. Taking $C_D = 0.80$ for the canopy, find the diameter needed. Use $\rho = 1.225\ \text{kg/m}^3$ and ignore the drag of the drone itself once the parachute is open.

**(a)** Set drag equal to weight:

$$v_t = \sqrt{\frac{2mg}{\rho C_D A}} = \sqrt{\frac{2 \times 1.2 \times 9.81}{1.225 \times 1.0 \times 0.040}} = \sqrt{480.5} = 21.9\ \text{m/s}$$

That is 79 km/h, enough to destroy the drone and injure a person.

**(b)** Rearrange the same balance for the area:

$$A = \frac{2mg}{\rho C_D v_t^{2}} = \frac{2 \times 1.2 \times 9.81}{1.225 \times 0.80 \times 4.0^{2}} = 1.50\ \text{m}^2$$

For a circular canopy $A = \pi d^2/4$, so $d = \sqrt{4 \times 1.50 \div \pi} = 1.38\ \text{m}$.

Because $v_t \propto 1/\sqrt{A}$, halving the landing speed needs four times the canopy area. A 0.9 m canopy, which looks generous, would give 6.1 m/s.

> [!real] Two terminal speeds in one jump
> A skydiver falling belly-down reaches a terminal speed of about 55 m/s (roughly 200 km/h). Nothing about gravity changes when the parachute opens. The frontal area and drag coefficient jump, the drag briefly exceeds the weight several times over, and the skydiver decelerates to a new terminal speed of about 5 m/s. The same equation describes both, with a different value of $C_D A$.

## Circular motion

A go-kart taking a bend at constant speed is accelerating, because the direction of its velocity is changing. To find that acceleration, describe the motion with vectors. A body moving around a circle of radius $r$ at constant angular speed $\omega$ (in radians per second) has position

$$\mathbf{r}(t) = r(\cos\omega t,\ \sin\omega t)$$

Differentiate each component once for velocity and again for acceleration:

$$\mathbf{v}(t) = r\omega(-\sin\omega t,\ \cos\omega t), \qquad \mathbf{a}(t) = -r\omega^{2}(\cos\omega t,\ \sin\omega t) = -\omega^{2}\mathbf{r}$$

The speed is the size of $\mathbf{v}$, which is $v = r\omega$. The acceleration has size $r\omega^2$ and points opposite to $\mathbf{r}$, that is, towards the centre. Replacing $\omega$ by $v/r$:

$$a_c = \frac{v^{2}}{r} = \omega^{2} r \quad\text{towards the centre}$$

This is **centripetal acceleration**. By the second law the net force on the body must be $mv^2/r$ towards the centre. That net force is not a new kind of force and you never draw it on a free-body diagram. It is the sum of the real forces that are already there: friction on a tyre, tension in a string, gravity on a satellite, the normal force on a roller-coaster car.

### A flat bend

On a level road the only horizontal force on a car is friction from the road, and it must supply all of $mv^2/r$. Vertically, $N = mg$. The tyres grip as long as $mv^2/r \le \mu_s mg$, so the greatest speed is

$$v_{max} = \sqrt{\mu_s g r}$$

Mass cancels again. The limit depends only on the grip and the radius.

### A banked bend

Tilting the road at angle $\theta$ lets the normal force help, because $N$ now has a horizontal component pointing towards the centre of the bend.

```figure
caption: A kart seen from behind on a banked bend, at its greatest speed. The normal force leans towards the centre of the bend, and friction acts down the slope to stop the kart sliding outwards.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <path d="M120 300 L560 300 L560 182.1 Z" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M282 256.6 L398 225.5 L386.6 183 L270.7 214.1 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="334.3" y1="219.8" x2="334.3" y2="113.6" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="334.3" y1="113.6" x2="305.8" y2="113.6" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="334.3" y1="219.8" x2="306.6" y2="116.5" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="334.3" y1="219.8" x2="334.3" y2="292" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="282" y1="256.6" x2="216.3" y2="274.2" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="294" y="124" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">N</text>
  <text x="320" y="98" fill="#a9bfb2" font-size="14" text-anchor="middle">N sin θ</text>
  <text x="344" y="160" fill="#a9bfb2" font-size="14">N cos θ</text>
  <text x="346" y="290" fill="#f0a173" font-size="16" font-weight="600">mg</text>
  <text x="240" y="254" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">friction f</text>
  <path d="M190 300 A70 70 0 0 0 187.6 281.9" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <text x="150" y="328" fill="#eef3e2" font-size="14">θ = 15°</text>
  <line x1="200" y1="60" x2="90" y2="60" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="90" y="40" fill="#e4eeb2" font-size="15" font-weight="600">a = v²/r, towards the centre</text>
  <text x="420" y="60" fill="#eef3e2" font-size="14">Up: N cos θ − f sin θ = mg</text>
  <text x="420" y="86" fill="#eef3e2" font-size="14">To centre: N sin θ + f cos θ = mv²/r</text>
</svg>
```

Here the best axes are horizontal and vertical, not along the slope, because the acceleration is horizontal. With no friction at all the two equations are $N\cos\theta = mg$ and $N\sin\theta = mv^2/r$. Dividing one by the other gives the **design speed**, at which the bend can be taken with no sideways grip:

$$v_{design} = \sqrt{g r \tan\theta}$$

### Worked example: a go-kart on flat and banked bends

A kart takes a bend of radius 12 m. Its tyres have $\mu_s = 0.90$ on the track. Find the greatest cornering speed (a) on a flat track, and (b) if the bend is banked at 15°.

**(a) Flat.** $v_{max} = \sqrt{\mu_s g r} = \sqrt{0.90 \times 9.81 \times 12} = 10.3\ \text{m/s}$, which is 37 km/h.

**(b) Banked.** At the greatest speed the kart is about to slide *up* the bank, so friction acts down the slope with its limiting value $f = \mu_s N$. Resolve vertically and horizontally, as in the figure.

Vertically there is no acceleration:

$$N\cos\theta - \mu_s N\sin\theta = mg$$

Horizontally the acceleration is $v^2/r$ towards the centre:

$$N\sin\theta + \mu_s N\cos\theta = \frac{mv^{2}}{r}$$

Divide the second equation by the first. Both $N$ and $m$ cancel:

$$\frac{v^{2}}{gr} = \frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta} = \frac{0.2588 + 0.90 \times 0.9659}{0.9659 - 0.90 \times 0.2588} = \frac{1.1281}{0.7330} = 1.539$$

$$v_{max} = \sqrt{1.539 \times 9.81 \times 12} = 13.5\ \text{m/s}$$

Banking the bend by only 15° raises the limit by 31 percent, to 48 km/h. The sideways acceleration is then $13.46^2 \div 12 = 15.1\ \text{m/s}^2$, about 1.5 times $g$, which the driver's neck has to supply to their helmet.

**Check.** Put $\theta = 0$ and the formula returns $v^2 = \mu_s g r$, the flat result. Put $\mu_s = 0$ and it returns $v^2 = gr\tan\theta$, the design speed, here 5.6 m/s. A formula that reduces to known special cases is probably right.

> [!real] Gravity is the centripetal force in orbit
> The International Space Station circles the Earth about 400 km up at roughly 7.66 km/s. Its centripetal acceleration is $v^2/r = 7660^2 \div 6.771\times10^{6} \approx 8.7\ \text{m/s}^2$, and gravity at that height supplies exactly that. Astronauts float not because gravity has gone, since it is still about 90 percent of its surface value, but because they and the station are in free fall together, so the floor has no need to push on them.

## Momentum and impulse

Some forces act for so short a time, and vary so wildly, that tracking the acceleration is hopeless: a hammer blow, a car hitting a barrier, a rocket's exhaust. For these, Newton's own form of the second law is more useful. Define the **momentum** of a body as

$$\mathbf{p} = m\mathbf{v}$$

Then the second law reads

$$\sum\mathbf{F} = \frac{d\mathbf{p}}{dt}$$

When the mass is constant this is $m\,d\mathbf{v}/dt = m\mathbf{a}$, as before. Integrate both sides over the time the force acts:

$$\int_{t_1}^{t_2}\mathbf{F}\,dt = \mathbf{p}_2 - \mathbf{p}_1$$

The integral on the left is called the **impulse**, $\mathbf{J}$. It is the area under the force-time graph and its unit is the newton second. The equation is the **impulse-momentum theorem**: the impulse on a body equals its change of momentum. The average force is $F_{av} = \Delta p/\Delta t$. For a given change of momentum, a longer stopping time means a smaller force. That single idea is behind crumple zones, airbags, climbing ropes, packaging foam and bending your knees when you land.

### Conservation of momentum

Let two bodies collide. By the third law the force of A on B is equal and opposite to the force of B on A at every instant, so the impulses are equal and opposite, and the momentum gained by one is lost by the other. If no net external force acts on a system, its total momentum stays constant:

$$m_A\mathbf{v}_A + m_B\mathbf{v}_B = \text{constant}$$

For example, a 30-tonne railway wagon rolling at 2.0 m/s couples to a 20-tonne wagon at rest. Momentum before is $30\,000 \times 2.0 = 60\,000\ \text{kg m/s}$. Afterwards 50 tonnes move together, at $60\,000 \div 50\,000 = 1.2\ \text{m/s}$. The impulse on the second wagon is $20\,000 \times 1.2 = 24\,000\ \text{N s}$. If the coupling takes 0.40 s the average force in the coupler is 60 kN. Momentum is conserved in every collision, but kinetic energy usually is not, as you will see in [[foundations/energy]].

### Thrust

A rocket or a propeller makes force by throwing mass backwards. If an engine expels mass at a rate $\dot m$ (in kg/s) at a speed $v_e$ relative to itself, then each second it gives the exhaust a momentum $\dot m v_e$ backwards. By the third law the exhaust pushes the engine forwards with a force

$$F_T = \dot m\, v_e$$

This is the starting point for [[aerospace/propulsion]] and [[aerospace/rockets-orbits]].

### Worked example: a crash test

A 1400 kg car hits a rigid barrier at 15 m/s (54 km/h) and comes to rest. Force sensors in the barrier show a pulse that rises in a straight line from zero to a peak $F_p$ at 0.040 s, then falls in a straight line to zero at 0.100 s. Find (a) the peak force, (b) the peak deceleration as a multiple of $g$, and (c) how far the front of the car crushes. (d) Compare with a rigid car that stops in 0.10 m.

**(a)** The impulse must equal the change of momentum: $J = 1400 \times 15 = 21\,000\ \text{N s}$. The pulse is a triangle, with area $\tfrac12 \times \text{base} \times \text{height}$:

$$\tfrac12 \times 0.100 \times F_p = 21\,000 \quad\Rightarrow\quad F_p = 420\,000\ \text{N}$$

The average force is $21\,000 \div 0.100 = 210\ \text{kN}$. The peak of a triangular pulse is twice the average.

**(b)** $a_p = F_p/m = 420\,000 \div 1400 = 300\ \text{m/s}^2$, which is $300 \div 9.81 = 30.6g$.

**(c)** The crush distance is how far the car's body travels while stopping, so integrate twice, one phase at a time.

*Rising phase*, $0 \le t \le 0.040\ \text{s}$. The deceleration grows linearly: $a = -kt$ with $k = 300 \div 0.040 = 7500\ \text{m/s}^3$. Then

$$v = 15 - \tfrac12 kt^{2}, \qquad x = 15t - \tfrac16 kt^{3}$$

At $t = 0.040\ \text{s}$: $v = 15 - 3750 \times 0.0016 = 9.0\ \text{m/s}$ and $x = 0.600 - 1250 \times 6.4\times10^{-5} = 0.520\ \text{m}$.

*Falling phase.* Restart the clock with $s = t - 0.040$, running from 0 to 0.060 s. The deceleration falls linearly from 300 m/s² to zero: $a = -300(1 - s/0.060)$. Then

$$v = 9.0 - 300\left(s - \frac{s^{2}}{0.120}\right), \qquad x = 9.0s - 300\left(\frac{s^{2}}{2} - \frac{s^{3}}{0.360}\right)$$

At $s = 0.060\ \text{s}$: $v = 9.0 - 300 \times (0.060 - 0.030) = 0$, as it must be, and $x = 0.540 - 300 \times (0.0018 - 0.0006) = 0.180\ \text{m}$.

The total crush is $0.520 + 0.180 = 0.70\ \text{m}$.

**(d)** A rigid car stopping in 0.10 m at constant deceleration has $a = v^2/2x = 15^2 \div 0.20 = 1125\ \text{m/s}^2$, about $115g$. The 0.70 m of crumpling metal cuts the peak deceleration by a factor of nearly four.

> [!real] The car that is designed to be destroyed
> The crumple zone was patented in the early 1950s by Béla Barényi, an engineer at Daimler-Benz. His idea ran against the instinct of the time, which was that a safe car is a rigid one. He made the passenger cell stiff and the front and rear deliberately weak, so that they fold in a crash and stretch the stopping time. Airbags and seat belts that pay out under load do the same job for the occupant inside the cell.

> [!try] Measure a lift with your phone
> Most phones have an accelerometer, and free apps will plot its reading. Put the phone flat on the floor of a lift and record a journey. You will see a positive bump as it starts, zero during the ride and a negative bump as it stops. The area under each bump is the change in speed. Estimate the lift's cruising speed from it.

## Going deeper

The linear-drag equation was solved earlier. Most real builds have quadratic drag, and that case shows how far calculus can take you and where it stops.

### Falling with quadratic drag

Write the drag as $F_D = kv^2$ with $k = \tfrac12\rho C_D A$. Taking down as positive, the second law is

$$m\frac{dv}{dt} = mg - kv^{2}$$

The terminal speed satisfies $mg = kv_t^2$, so $k = mg/v_t^2$. Substituting and dividing by $m$:

$$\frac{dv}{dt} = g\left(1 - \frac{v^{2}}{v_t^{2}}\right)$$

This equation is not linear in $v$, so the exponential trick fails. It is still *separable*: put everything with $v$ on one side and everything with $t$ on the other.

$$\frac{dv}{1 - v^{2}/v_t^{2}} = g\,dt$$

Let $u = v/v_t$, so $dv = v_t\,du$. Split the left side into partial fractions:

$$\frac{1}{1-u^{2}} = \frac12\left(\frac{1}{1+u} + \frac{1}{1-u}\right) \quad\Rightarrow\quad \int_0^{u}\frac{du'}{1-u'^{2}} = \frac12\ln\frac{1+u}{1-u}$$

That logarithm is the inverse hyperbolic tangent, $\operatorname{artanh} u$. So integrating both sides from release gives $v_t \operatorname{artanh}(v/v_t) = gt$, and

$$v(t) = v_t\tanh\left(\frac{gt}{v_t}\right)$$

where $\tanh z = \dfrac{e^{z} - e^{-z}}{e^{z} + e^{-z}}$. For small $t$, $\tanh z \approx z$ and $v \approx gt$: free fall, as expected before drag has built up. For large $t$, $\tanh z \to 1$ and $v \to v_t$. The natural time scale is $\tau = v_t/g$, the time free fall would take to reach the terminal speed.

Integrating once more, using $\int \tanh z\,dz = \ln\cosh z$ with $\cosh z = \tfrac12(e^{z} + e^{-z})$, gives the distance fallen:

$$x(t) = \frac{v_t^{2}}{g}\ln\cosh\left(\frac{gt}{v_t}\right)$$

For the 1.2 kg drone, $v_t = 21.9\ \text{m/s}$ and $\tau = 21.9 \div 9.81 = 2.23\ \text{s}$. It reaches 90 percent of terminal speed when $gt/v_t = \operatorname{artanh} 0.9 = 1.472$, at $t = 3.29\ \text{s}$, having fallen $(21.92^2 \div 9.81) \times \ln\cosh 1.472 = 48.98 \times 0.830 = 40.7\ \text{m}$. That is the curve in the figure above. A drone that fails at 40 m or more hits the ground at very nearly terminal speed, so a rescue parachute has to open within the first second or two to be of any use.

### When there is no formula

Add a crosswind, a thrust that varies with time, or a drag coefficient that changes with speed, and no closed-form solution exists. Engineers then solve Newton's second law numerically. The simplest scheme, Euler's method, steps forward in small time steps $\Delta t$:

$$v_{n+1} = v_n + a(t_n, x_n, v_n)\,\Delta t, \qquad x_{n+1} = x_n + v_n\,\Delta t$$

At each step you evaluate the forces from the current state, divide by mass to get the acceleration and move on. It is the numerical integration of [[foundations/integrals]] applied to motion. Every flight simulator, game physics engine and crash simulation is a refined version of this loop, and [[robotics/modelling]] builds on it.

### Accelerating frames

Newton's laws hold in inertial frames. Inside an accelerating lift or a cornering car they appear to fail: objects seem to be pushed backwards or outwards with no agent doing the pushing. You can rescue the laws inside such a frame by adding a fictitious force $-m\mathbf{a}_{frame}$ to every body. The "centrifugal force" that seems to fling you outwards in a bend is one of these. It is a legitimate bookkeeping device, used in [[mechanical/dynamics]], but in this lesson every force has been a real push or pull from an identifiable object, analysed from the ground. Mixing the two viewpoints in one problem is a reliable way to get a wrong sign.

## Explore it

```lab
title: Falling with drag
intro: Drop an object and watch its speed approach the terminal speed. Change the mass and the drag area to see what sets the limit and how quickly it is reached.
var m = 1.2 | 0.1..5 step 0.1 | Mass | kg
var CdA = 0.04 | 0.005..1.5 step 0.005 | Drag area (Cd × A) | m²
var t = 3 | 0..15 step 0.1 | Time since release | s
const rho = 1.225
const g = 9.81
out vt = sqrt(2*m*g/(rho*CdA)) | Terminal speed | m/s
out tau = vt/g | Time scale (terminal speed ÷ g) | s
out v = vt*(1-exp(-2*g*t/vt))/(1+exp(-2*g*t/vt)) | Speed now | m/s
out x = vt^2/g*(g*t/vt+ln((1+exp(-2*g*t/vt))/2)) | Distance fallen | m
out frac = (v/vt)^2 | Drag as a fraction of weight |
plot v vs t | Speed against time
line vterm = vt | Terminal speed
try: Predict what happens to the terminal speed if you make the drag area four times larger, then check. Now find the drag area that lands a 1.2 kg drone at 4 m/s. How long does it take to get within 10 percent of that speed, and how does this compare with the time scale shown?
```

## Formulas to know

- $v = \dfrac{dx}{dt},\quad a = \dfrac{dv}{dt}$ :: velocity and acceleration as rates of change; integrate to go the other way
- $v = v_0 + at,\quad x = x_0 + v_0 t + \tfrac12 at^{2},\quad v^{2} = v_0^{2} + 2a(x - x_0)$ :: motion with constant acceleration only
- $\sum \mathbf{F} = m\mathbf{a} = \dfrac{d\mathbf{p}}{dt}$ :: Newton's second law: net force sets the acceleration, or the rate of change of momentum
- $f_s \le \mu_s N,\quad f_k = \mu_k N$ :: static friction takes any value up to its limit; kinetic friction is roughly constant
- $a = g(\sin\theta - \mu_k\cos\theta)$ :: acceleration of a body sliding down a slope at angle $\theta$
- $F_D = \tfrac12\rho C_D A v^{2}$ :: drag on a body moving at speed $v$ through a fluid of density $\rho$
- $v_t = \sqrt{\dfrac{2mg}{\rho C_D A}}$ :: terminal speed, where drag equals weight
- $v(t) = v_t\left(1 - e^{-t/\tau}\right),\ \tau = m/b$ :: approach to terminal speed with linear drag $bv$
- $a_c = \dfrac{v^{2}}{r} = \omega^{2} r$ :: centripetal acceleration, directed towards the centre of the circle
- $v_{max} = \sqrt{\mu_s g r}$ :: greatest speed around a flat bend of radius $r$
- $\mathbf{J} = \displaystyle\int \mathbf{F}\,dt = \Delta\mathbf{p}$ :: impulse equals change of momentum
- $F_T = \dot m\,v_e$ :: thrust from expelling mass at rate $\dot m$ and relative speed $v_e$

## Watch out

- The constant-acceleration equations only work when acceleration is constant. If the force changes with time, position or speed, integrate.
- Static friction is not always $\mu_s N$. That is its maximum. Find the actual value from Newton's second law and then check it against the limit.
- The normal force is not always $mg$. On a slope it is $mg\cos\theta$, in an accelerating lift it is $m(g + a)$, and on a banked bend it can exceed $mg$.
- Centripetal force is not an extra force. It is the name for the net inward force that the real forces (friction, tension, gravity, normal force) add up to. Never draw it on a free-body diagram.
- Third-law pairs act on different bodies. Weight and the normal force on the same body are not a third-law pair, even when they are equal.
- A body moving at constant velocity has zero net force on it. Do not add a force "to keep it moving".
- Momentum is a vector. In a collision, give velocities a sign (or components) before adding.

## Check yourself

1. [mcq] The area under an acceleration-time graph between two times gives
   - ( ) the displacement in that time
   - (x) the change in velocity in that time
   - ( ) the average acceleration
   - ( ) the force
   > Acceleration is $dv/dt$, so integrating it over time gives the change in $v$. Displacement is the area under the velocity-time graph.
2. [mcq] A lift is moving upwards at a constant 3 m/s. The tension in its cable is
   - ( ) greater than the weight of the car, because it is moving up
   - (x) equal to the weight of the car
   - ( ) less than the weight of the car
   - ( ) zero
   > Constant velocity means zero acceleration, so the net force is zero and $T = Mg$. Force follows acceleration, not velocity.
3. [mcq] A toolbox rests on a workshop floor. The third-law partner of the Earth's gravitational pull on the toolbox is
   - ( ) the normal force of the floor on the toolbox
   - ( ) the push of the toolbox on the floor
   - (x) the gravitational pull of the toolbox on the Earth
   - ( ) the friction between the toolbox and the floor
   > Third-law pairs are the same kind of force, acting on the two different bodies involved. Earth pulls toolbox, toolbox pulls Earth.
4. [mcq] A 1000 kg car is parked on a 10° slope where $\mu_s = 0.8$. The friction force on it is
   - ( ) $\mu_s mg\cos 10°$
   - ( ) $\mu_s mg$
   - (x) $mg\sin 10°$
   - ( ) zero
   > The car is in equilibrium, so friction balances the component of weight down the slope, $mg\sin\theta$. The value $\mu_s N$ is only the largest friction available.
5. [mcq] A parachutist is falling at terminal speed. Which statement is correct?
   - ( ) There is no force on the parachutist
   - ( ) Drag is greater than weight
   - (x) Drag equals weight, so the acceleration is zero
   - ( ) Weight is greater than drag, so the parachutist keeps speeding up
   > At terminal speed the forces balance and the net force is zero, so the velocity is constant.
6. [mcq] A drone flies in a horizontal circle at constant speed. Its acceleration is
   - ( ) zero, because the speed is constant
   - ( ) directed along its velocity
   - ( ) directed away from the centre of the circle
   - (x) directed towards the centre of the circle
   > The direction of the velocity is changing. Differentiating the position vector twice gives $\mathbf{a} = -\omega^2\mathbf{r}$, towards the centre.
7. [mcq] An airbag reduces injury mainly because it
   - ( ) reduces the change of momentum of the passenger
   - ( ) reduces the impulse on the passenger
   - (x) increases the time over which the passenger's momentum changes
   - ( ) increases the mass of the passenger
   > The change of momentum, and so the impulse, is fixed by the speed before the crash. Spreading it over a longer time lowers the force, since $F_{av} = \Delta p/\Delta t$.
8. [num] The carriage of a 3D printer moves so that its position is $x = 0.5t^3 - 2t^2$ (in metres, with $t$ in seconds). Find its acceleration at $t = 3\ \text{s}$, in m/s².
   = 5 ± 0.05 m/s² | calc: 3*3-4
   > $v = dx/dt = 1.5t^2 - 4t$ and $a = dv/dt = 3t - 4$. At $t = 3$: $a = 9 - 4 = 5\ \text{m/s}^2$.
9. [num] A lift car of total mass 900 kg accelerates upwards at 1.5 m/s². Take $g = 9.81\ \text{m/s}^2$. Find the tension in the cable in newtons.
   = 10179 ± 100 N | calc: 900*(9.81+1.5)
   > $T - Mg = Ma$, so $T = M(g + a) = 900 \times 11.31 = 10\,179\ \text{N}$.
10. [num] A test rocket sled starts from rest with acceleration $a = 4 - 0.5t$ (in m/s², $t$ in seconds). Find its speed at $t = 6\ \text{s}$, in m/s.
   = 15 ± 0.2 m/s | calc: 4*6-0.25*6^2
   > Integrate: $v = 4t - 0.25t^2$. At $t = 6$: $24 - 9 = 15\ \text{m/s}$. Using $v = at$ with either the starting or final acceleration would be wrong.
11. [num] A toolbox sits loose on the flat floor of a van. The van can brake at up to 6.0 m/s². What is the smallest coefficient of static friction that stops the toolbox sliding? Take $g = 9.81\ \text{m/s}^2$.
   = 0.612 ± 0.007 | calc: 6/9.81
   > Friction is the only horizontal force on the toolbox and must give it the van's deceleration: $f = ma \le \mu_s mg$, so $\mu_s \ge a/g = 6.0 \div 9.81 = 0.612$.
12. [num] A crate slides down a loading ramp at 20° to the horizontal with $\mu_k = 0.20$. Find its acceleration in m/s². Take $g = 9.81\ \text{m/s}^2$.
   = 1.51 ± 0.02 m/s² | calc: 9.81*(sin(rad(20))-0.2*cos(rad(20)))
   > $a = g(\sin\theta - \mu_k\cos\theta) = 9.81 \times (0.3420 - 0.20 \times 0.9397) = 1.51\ \text{m/s}^2$.
13. [num] A model rocket of mass 0.15 kg descends under a circular parachute of diameter 0.45 m with $C_D = 0.80$. Take $\rho = 1.225\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$. Find its terminal speed in m/s.
   = 4.35 ± 0.05 m/s | calc: sqrt(2*0.15*9.81/(1.225*0.8*pi*0.225^2))
   > Area $A = \pi \times 0.225^2 = 0.159\ \text{m}^2$. Then $v_t = \sqrt{2mg/(\rho C_D A)} = \sqrt{2.943 \div 0.1559} = 4.35\ \text{m/s}$.
14. [num] A robot car has tyres with $\mu_s = 0.70$ on a flat floor. Find the greatest speed at which it can follow a circular path of radius 50 m, in m/s. Take $g = 9.81\ \text{m/s}^2$.
   = 18.5 ± 0.2 m/s | calc: sqrt(0.7*9.81*50)
   > Friction supplies the centripetal force: $\mu_s mg = mv^2/r$, so $v = \sqrt{\mu_s g r} = \sqrt{0.70 \times 9.81 \times 50} = 18.5\ \text{m/s}$.
15. [num] A 0.50 kg hammer head moving at 8.0 m/s strikes a nail and stops in 4.0 ms. Find the average force on the nail in newtons. Ignore the weight of the hammer.
   = 1000 ± 10 N | calc: 0.5*8/0.004
   > $F_{av} = \Delta p/\Delta t = (0.50 \times 8.0) \div 0.0040 = 1000\ \text{N}$, about 200 times the hammer's weight.
16. [num] A 1200 kg car travelling at 20 m/s runs into the back of a stationary 1800 kg van and the two lock together. Find their speed just after the collision, in m/s.
   = 8 ± 0.1 m/s | calc: 1200*20/(1200+1800)
   > Momentum is conserved: $1200 \times 20 = (1200 + 1800)v$, so $v = 8.0\ \text{m/s}$.
17. [open] A student says: "When I swing a bucket of water in a vertical circle, the water stays in at the top because the centrifugal force balances gravity." Explain what is wrong with this, and give the correct explanation using a free-body diagram of the water at the top of the circle. Find the condition on the speed for the water to stay in.
   > Viewed from the ground, the only forces on the water at the top are its weight $mg$ and the normal force $N$ from the bucket's base, both pointing down, towards the centre. Nothing balances: the water is accelerating downwards at $v^2/r$. The second law gives $mg + N = mv^2/r$. The water stays in contact with the bucket while $N \ge 0$, that is while $v^2/r \ge g$, or $v \ge \sqrt{gr}$. The water is falling, but the bucket is falling at least as fast along the same curved path. Centrifugal force is a fictitious force that appears only if you analyse from the rotating frame, and it must not be mixed with a ground-frame diagram.
18. [num] A lift car of mass 1500 kg hangs from a light cable that passes over a free-running pulley to an 1100 kg counterweight. The brake is released with the motor disconnected. Find the tension in the cable while the car falls, in newtons. Take $g = 9.81\ \text{m/s}^2$ and ignore friction and the pulley's inertia.
   = 12450 ± 130 N | calc: 2*1500*1100*9.81/(1500+1100)
   > Car (down positive): $m_1 g - T = m_1 a$. Counterweight (up positive): $T - m_2 g = m_2 a$. Adding: $a = (m_1 - m_2)g/(m_1 + m_2) = 400 \times 9.81 \div 2600 = 1.509\ \text{m/s}^2$. Then $T = m_2(g + a) = 1100 \times 11.319 = 12\,450\ \text{N}$. The same result comes from $T = 2m_1 m_2 g/(m_1 + m_2)$.
19. [num] A velodrome bend has radius 25 m and is banked at 40°. The coefficient of static friction between tyre and track is 0.30. Find the *slowest* speed at which a rider can take the bend without sliding down the banking, in m/s. Take $g = 9.81\ \text{m/s}^2$.
   = 10.3 ± 0.15 m/s | calc: sqrt(9.81*25*(sin(rad(40))-0.3*cos(rad(40)))/(cos(rad(40))+0.3*sin(rad(40))))
   > At the lowest speed the rider is about to slide down, so friction acts *up* the slope with $f = \mu_s N$. Vertically: $N\cos\theta + \mu_s N\sin\theta = mg$. Horizontally: $N\sin\theta - \mu_s N\cos\theta = mv^2/r$. Dividing: $v^2 = gr(\sin\theta - \mu_s\cos\theta)/(\cos\theta + \mu_s\sin\theta) = 245.25 \times 0.4130 \div 0.9589 = 105.6$, so $v = 10.3\ \text{m/s}$. (With no friction the design speed would be 14.3 m/s.)
20. [num] A 0.20 kg sensor capsule is released from rest in a tank of thick oil, where the drag is linear, $F_D = bv$, with $b = 0.50\ \text{kg/s}$. Ignoring buoyancy, how long does it take to reach 95 percent of its terminal speed? Answer in seconds.
   = 1.2 ± 0.02 s | calc: -(0.2/0.5)*ln(0.05)
   > $v = v_t(1 - e^{-t/\tau})$ with $\tau = m/b = 0.40\ \text{s}$. Setting $v/v_t = 0.95$ gives $e^{-t/\tau} = 0.05$, so $t = -\tau\ln 0.05 = 0.40 \times 2.996 = 1.20\ \text{s}$, about three time constants. (The terminal speed itself is $mg/b = 3.92\ \text{m/s}$.)
21. [num] A model rocket motor expels gas at 0.025 kg/s with an exhaust speed of 800 m/s. The rocket's mass at lift-off is 0.60 kg. Find its acceleration as it leaves the pad, in m/s². Take $g = 9.81\ \text{m/s}^2$ and ignore drag.
   = 23.5 ± 0.3 m/s² | calc: (0.025*800-0.6*9.81)/0.6
   > Thrust $F_T = \dot m v_e = 0.025 \times 800 = 20\ \text{N}$. Weight $= 0.60 \times 9.81 = 5.89\ \text{N}$. Net force $= 14.11\ \text{N}$ upwards, so $a = 14.11 \div 0.60 = 23.5\ \text{m/s}^2$.
22. [num] In a crash test a 900 kg sled is slowed by a force $F(t) = F_0\sin(\pi t/T)$ for $0 \le t \le T$, with $F_0 = 80\ \text{kN}$ and $T = 0.12\ \text{s}$. Find the change in the sled's speed, in m/s.
   = 6.79 ± 0.08 m/s | calc: 2*80000*0.12/(pi*900)
   > Impulse $J = \int_0^T F_0\sin(\pi t/T)\,dt = F_0 \left[-\tfrac{T}{\pi}\cos(\pi t/T)\right]_0^T = 2F_0T/\pi = 2 \times 80\,000 \times 0.12 \div \pi = 6112\ \text{N s}$. Then $\Delta v = J/m = 6112 \div 900 = 6.79\ \text{m/s}$.
23. [open] Derive the expression $v(t) = v_t(1 - e^{-t/\tau})$ for a body released from rest in a fluid with linear drag $F_D = bv$. State $v_t$ and $\tau$ in terms of $m$, $g$ and $b$, and sketch how the acceleration varies with time.
   > Second law, down positive: $m\,dv/dt = mg - bv$. Terminal speed where $dv/dt = 0$: $v_t = mg/b$. Let $u = v_t - v$, then $du/dt = -(b/m)u$, whose solution is $u = u_0 e^{-bt/m}$. With $v(0) = 0$, $u_0 = v_t$, so $v = v_t(1 - e^{-t/\tau})$ with $\tau = m/b$. Differentiating, $a = (v_t/\tau)e^{-t/\tau} = g\,e^{-t/\tau}$: the acceleration starts at $g$ and decays exponentially to zero with the same time constant. A full answer checks the limits ($v \approx gt$ for small $t$, $v \to v_t$ for large $t$) and notes that buoyancy has been ignored.
24. [open] You are asked to design the recovery system for a 2.0 kg high-altitude balloon payload that must land at no more than 5 m/s. Describe how you would size the parachute, the assumptions you would make, what could make the real landing speed differ from your prediction, and one test you would do before flight.
   > Set drag equal to weight at the target speed: $A = 2mg/(\rho C_D v^2)$. With $\rho = 1.225\ \text{kg/m}^3$ and $C_D \approx 0.8$ this gives $A \approx 1.6\ \text{m}^2$, a diameter of about 1.4 m. Assumptions: sea-level density (a landing site at altitude has thinner air and a higher speed, so use the density there), a $C_D$ taken from similar canopies, steady vertical descent with the canopy fully open, payload drag ignored. Differences arise from swinging, a partly inflated canopy, wind (which adds horizontal speed but does not change the vertical terminal speed), and uncertainty in $C_D$. A margin of perhaps 20 percent on area is sensible. Test: drop the payload (or a dummy of equal mass) from a known height and time the last part of the fall, or film it against a scale, and compare with the prediction; also check the opening shock does not break the lines.

## Key terms

- **Free-body diagram**: a sketch of one body alone showing every force that acts on it.
- **Inertial frame**: a frame of reference that is not accelerating, in which Newton's first law holds.
- **Net force**: the vector sum of all the forces on a body, written $\sum\mathbf{F}$.
- **Weight**: the force of gravity on a body, of size $mg$ near the Earth's surface.
- **Normal force**: the push of a surface on a body, at right angles to the surface.
- **Tension**: the pulling force carried along a rope, cable or rod.
- **Static friction**: the friction between surfaces that are not sliding, which adjusts up to a maximum of $\mu_s N$.
- **Kinetic friction**: the friction between sliding surfaces, of size $\mu_k N$.
- **Drag coefficient**: a number with no units, $C_D$, that describes how much drag a shape produces for its frontal area.
- **Terminal speed**: the steady speed at which drag balances weight, so that acceleration is zero.
- **Time constant**: the time $\tau$ over which an exponential approach covers 63 percent of the remaining gap.
- **Centripetal acceleration**: the acceleration $v^2/r$ towards the centre that any body moving in a circle must have.
- **Momentum**: mass times velocity, $\mathbf{p} = m\mathbf{v}$, a vector.
- **Impulse**: the integral of force over time, equal to the change of momentum.
- **Jerk**: the rate of change of acceleration.
