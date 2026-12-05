---
id: energy
title: Work, energy and power
stage: Mechanics
minutes: 90
summary: Calculate work as an integral, use conservation of energy to find speeds and distances without tracking forces in time, and size motors and batteries using power and efficiency.
real: How a crane motor, a roller coaster and an e-bike battery are all sized with one idea
keywords: work, energy, power, kinetic energy, potential energy, conservation of energy, work-energy theorem, joule, watt, kilowatt hour, efficiency, spring energy, hooke's law, braking distance, stopping distance, horsepower, battery life, flight time, how big a motor do i need, how long will my battery last, how fast will it go at the bottom, how high will it go, regenerative braking, energy losses, friction heat, power to climb a hill
builds: roller coaster model, e-bike, crane, winch, catapult, trebuchet, go-kart, drone, solar car, water rocket, marble run, pumped storage model, lift model, robot arm, wind-up car
prereq: newton, integrals
---

## First look

A tower crane lifts a 2000 kg pallet of bricks to the tenth floor. To choose its motor you could draw a free-body diagram, find the cable tension at each instant, and integrate the motion. Or you could ask a much simpler question: how much energy does the pallet have at the top that it did not have at the bottom, and how quickly must the motor supply it? The second route takes two lines and gives the motor's power directly.

This lesson builds that second route. You will define work as an integral of force along a path, show that it changes a body's kinetic energy, and see why some forces let you store work as potential energy and get it back. From there come conservation of energy, power and efficiency: the tools engineers use to size motors, brakes, batteries and springs. You will also learn to tell when an energy method is the quick way to an answer and when you still need Newton's second law from [[foundations/newton]].

## Work: force along a path

When a force moves the point it acts on, it does **work**. For a constant force $\mathbf{F}$ acting on a body that moves through a straight displacement $\mathbf{s}$, the work is the dot product you met in [[foundations/vectors]]:

$$W = \mathbf{F}\cdot\mathbf{s} = Fs\cos\theta$$

Here $\theta$ is the angle between the force and the displacement. The unit of work is the joule: $1\ \text{J} = 1\ \text{N m}$. Work is a scalar. It can be positive (the force has a component along the motion, and feeds energy into the body), negative (the force opposes the motion, and takes energy out) or zero (the force is at right angles to the motion). The normal force on a parcel riding a level conveyor does no work. Nor does the tension in a string whirling a mass in a circle, nor the force of a crane holding a load still. Holding is not working, however much effort it feels like to a person.

Real forces are rarely constant and real paths are rarely straight. Cut the path into small steps $d\mathbf{r}$, short enough that the force hardly changes over each one. Each step contributes $dW = \mathbf{F}\cdot d\mathbf{r}$, and the total is an integral, just as in [[foundations/integrals]]:

$$W = \int_{A}^{B} \mathbf{F}\cdot d\mathbf{r}$$

For motion along a straight line this is $W = \int F_x\,dx$: the area under a graph of force against position.

### The work done on a spring

The most important variable force in engineering is that of a spring. For most springs, and for most solid parts that are only slightly deformed, the force needed is proportional to the stretch or compression $x$. This is **Hooke's law**:

$$F = kx$$

The constant $k$ is the **stiffness** of the spring, in N/m. To compress a spring from 0 to $x$ you must do work

$$W = \int_0^{x} kx'\,dx' = \tfrac{1}{2}kx^{2}$$

```figure
caption: Force against compression for a lift buffer spring of stiffness 80 kN/m. The work done is the area under the line, built from thin strips of area F dx.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Compression x (m)</text>
  <text x="32" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 32 180)">Force F (kN)</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="230" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.05</text>
  <text x="370" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.10</text>
  <text x="510" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.15</text>
  <text x="650" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.20</text>
  <line x1="230" y1="320" x2="230" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="370" y1="320" x2="370" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="510" y1="320" x2="510" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="650" y1="320" x2="650" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="257" fill="#a9bfb2" font-size="13" text-anchor="end">4</text>
  <text x="78" y="189" fill="#a9bfb2" font-size="13" text-anchor="end">8</text>
  <text x="78" y="121" fill="#a9bfb2" font-size="13" text-anchor="end">12</text>
  <text x="78" y="53" fill="#a9bfb2" font-size="13" text-anchor="end">16</text>
  <line x1="84" y1="252" x2="90" y2="252" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="184" x2="90" y2="184" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="116" x2="90" y2="116" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="48" x2="90" y2="48" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M90 320 L510 320 L510 116 Z" fill="#2f6b54"/>
  <path d="M342 320 L342 197.6 L370 184 L370 320 Z" fill="#4f9a6e"/>
  <line x1="90" y1="320" x2="510" y2="116" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="510" y1="116" x2="650" y2="48" stroke="#e4eeb2" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="510" y1="116" x2="510" y2="320" stroke="#eef3e2" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="90" y1="116" x2="510" y2="116" stroke="#eef3e2" stroke-width="2" stroke-dasharray="5 5"/>
  <text x="200" y="100" fill="#e4eeb2" font-size="15" font-weight="600">F = kx, gradient 80 kN/m</text>
  <text x="356" y="170" fill="#eef3e2" font-size="14" text-anchor="middle">strip: F dx</text>
  <text x="530" y="230" fill="#eef3e2" font-size="15" font-weight="600">Area = work</text>
  <text x="530" y="254" fill="#eef3e2" font-size="14">½ × 0.15 m × 12 kN</text>
  <text x="530" y="278" fill="#eef3e2" font-size="14">= 900 J</text>
</svg>
```

### Worked example: dragging and lifting a pallet

(a) A winch drags a pallet 40 m across a level yard with a rope that pulls at 300 N, angled 25° above the horizontal. Find the work done by the rope. (b) A crane lifts a 2000 kg pallet straight up through 15 m at steady speed. Find the work done by the cable. (c) The same pallet is instead hauled at steady speed up a frictionless ramp 30 m long at 30° to reach the same height. Find the work done by the hauling rope.

**(a)** Only the component of force along the motion does work:

$$W = Fs\cos\theta = 300 \times 40 \times \cos 25° = 10\,876\ \text{J} \approx 10.9\ \text{kJ}$$

**(b)** At steady speed the tension equals the weight, $T = mg = 2000 \times 9.81 = 19\,620\ \text{N}$, and it acts along the motion:

$$W = 19\,620 \times 15 = 294\,300\ \text{J} = 294\ \text{kJ}$$

**(c)** Along the ramp the rope need only balance the component of weight down the slope, $mg\sin 30° = 9810\ \text{N}$, but it acts over 30 m:

$$W = 9810 \times 30 = 294\,300\ \text{J}$$

The ramp halves the force and doubles the distance. The work is identical. This is the principle behind every ramp, lever, pulley block and gearbox: a machine can trade force for distance, but it cannot reduce the work.

### Worked example: a lift buffer spring

At the bottom of a lift shaft sits a buffer spring of stiffness $k = 80\ \text{kN/m}$. Find the work needed to compress it by 0.15 m, and the further work to compress it from 0.15 m to 0.20 m.

For the first 0.15 m:

$$W = \tfrac12 kx^2 = \tfrac12 \times 80\,000 \times 0.15^{2} = 900\ \text{J}$$

This is the shaded triangle in the figure: half of 0.15 m times 12 kN. For the next 0.05 m, integrate between the limits:

$$W = \int_{0.15}^{0.20} kx\,dx = \tfrac12 \times 80\,000 \times (0.20^{2} - 0.15^{2}) = 40\,000 \times 0.0175 = 700\ \text{J}$$

The last 5 cm costs nearly as much as the first 15 cm, because the force is larger there. Work on a spring grows with the square of the compression.

## Kinetic energy and the work-energy theorem

What does work do to a body? Take a body of mass $m$ moving along a line under a net force $F$. Newton's second law says $F = m\,dv/dt$. The chain rule turns the time derivative into a position derivative, exactly as it did for the constant-acceleration equations:

$$F = m\frac{dv}{dt} = m\frac{dv}{dx}\frac{dx}{dt} = mv\frac{dv}{dx}$$

Multiply by $dx$ and integrate from the starting point, where the speed is $v_1$, to the end point, where it is $v_2$:

$$\int_{x_1}^{x_2} F\,dx = \int_{v_1}^{v_2} mv\,dv = \tfrac{1}{2}mv_2^{2} - \tfrac{1}{2}mv_1^{2}$$

The left side is the work done by the net force. The quantity $\tfrac12 mv^2$ on the right is the **kinetic energy** of the body, written $E_k$. So

$$W_{net} = \Delta E_k$$

This is the **work-energy theorem**. It is not a new law. It is Newton's second law integrated once with respect to position. In three dimensions the same steps, with a dot product, give the same result. Its power is that it links speeds at two places without any mention of time or of what happened in between.

Notice the square. A car at 30 m/s has $(30/20)^2 = 2.25$ times the kinetic energy it has at 20 m/s. Everything that follows from kinetic energy, such as braking distance, crash damage and brake heating, scales the same way.

### Worked example: braking distance

A 1400 kg car travelling at 25 m/s (90 km/h) brakes hard on a level, dry road where the coefficient of friction between tyres and road is 0.80. Find the stopping distance. What does it become at 30 m/s?

The only force that does work is friction, of size $\mu mg$, acting against the motion over the stopping distance $d$. The normal force and weight are perpendicular to the motion. The work-energy theorem gives

$$-\mu mg\,d = 0 - \tfrac12 mv^{2} \quad\Rightarrow\quad d = \frac{v^{2}}{2\mu g}$$

The mass cancels. At 25 m/s:

$$d = \frac{25^{2}}{2 \times 0.80 \times 9.81} = \frac{625}{15.70} = 39.8\ \text{m}$$

The brakes turn $\tfrac12 \times 1400 \times 25^2 = 437\,500\ \text{J}$ of kinetic energy into heat in the discs and tyres.

At 30 m/s, $d = 900 \div 15.70 = 57.3\ \text{m}$. A 20 percent increase in speed has added 44 percent to the stopping distance. No time or acceleration was needed, although you could have found the same answer with $v^2 = v_0^2 + 2ax$.

> [!real] Brakes that give the energy back
> Friction brakes throw kinetic energy away as heat. An electric or hybrid vehicle can instead run its motor as a generator while slowing, sending energy back to the battery. This is regenerative braking. An 1800 kg electric car slowing from 20 m/s has $\tfrac12 \times 1800 \times 20^2 = 360\ \text{kJ}$ to dispose of. Not all of it can be recovered, because of losses in the motor, electronics and battery, but in stop-start city driving the saving is large. Electric trains have used the same idea for many decades, feeding power back into the overhead line.

## Potential energy

Lift a pallet and you do work against gravity. Let it down again and gravity does the same amount of work back. Compress a spring and it will return the work when released. Drag a crate across a floor against friction and nothing comes back: the work has gone into heating the surfaces. The difference between these cases is the most useful distinction in the subject.

A force is **conservative** if the work it does on a body moving from A to B depends only on the positions of A and B, not on the path taken. Gravity and ideal springs are conservative. Friction and drag are not, because they always oppose the motion, so a longer path means more work lost.

For a conservative force we can define a **potential energy** $U$, a function of position only, such that the work done by the force equals the *decrease* in $U$:

$$W_{A\to B} = U_A - U_B$$

**Gravity near the Earth's surface.** The force is $mg$ downwards. If a body rises through a height $h$ by any path, the work done by gravity is $-mgh$, because only the vertical part of each step counts (the pallet on the ramp showed this). So

$$U_g = mgh$$

where $h$ is the height above any level you choose as zero. Only differences in $U$ matter, so the choice of zero is yours.

**A spring.** The spring pushes back with force $-kx$ when deformed by $x$. The work it does as $x$ goes from 0 to $x$ is $-\tfrac12 kx^2$, so

$$U_s = \tfrac{1}{2}kx^{2}$$

In one dimension the definition can be turned around. A small step $dx$ changes the potential energy by $dU = -F\,dx$, so

$$F = -\frac{dU}{dx}$$

A conservative force is the negative gradient of its potential energy. The force pushes "downhill" on a graph of $U$ against position. Check: $-d(mgh)/dh = -mg$, the weight, pointing down. And $-d(\tfrac12 kx^2)/dx = -kx$, the spring's restoring force.

## Conservation of mechanical energy

Split the net work on a body into the work of conservative forces, $W_c$, and of all the others, $W_{nc}$. The work-energy theorem says $W_c + W_{nc} = \Delta E_k$, and by definition $W_c = -\Delta U$. Therefore

$$W_{nc} = \Delta E_k + \Delta U = \Delta(E_k + U)$$

The sum $E = E_k + U$ is the **mechanical energy**. If the non-conservative forces do no work, mechanical energy is conserved:

$$E_k + U = \text{constant}$$

If friction or drag acts, $W_{nc}$ is negative and the mechanical energy falls by exactly that amount. The energy has not vanished. It has become thermal energy, the random motion of molecules. The total energy of an isolated system never changes, which is the first law of thermodynamics that you will meet properly in [[mechanical/thermodynamics]]. A motor or an engine does positive non-conservative work and raises the mechanical energy.

To solve a problem by energy:

1. Choose the two states to compare, and a zero level for height.
2. Write the kinetic and potential energy in each state.
3. Find the work done by non-conservative forces between them (often zero, or a friction force times a distance).
4. Set $E_{k1} + U_1 + W_{nc} = E_{k2} + U_2$ and solve.

```figure
caption: A roller-coaster car on a frictionless track. The bars show where its energy is at three points: the total height of each bar is the same, and only the split between potential and kinetic changes.
<svg viewBox="0 0 720 380">
  <line x1="40" y1="330" x2="520" y2="330" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M50 90 L80 90 C170 90 190 330 300 330 L500 330" fill="none" stroke="#eef3e2" stroke-width="4" stroke-linecap="round"/>
  <circle cx="400" cy="258" r="72" fill="none" stroke="#eef3e2" stroke-width="4"/>
  <path class="flow" d="M60 80 L84 80 C178 80 198 320 300 320 L330 320" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <circle cx="70" cy="90" r="8" fill="#e4eeb2"/>
  <circle cx="400" cy="330" r="8" fill="#e4eeb2"/>
  <circle cx="400" cy="186" r="8" fill="#e4eeb2"/>
  <text x="70" y="58" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">A</text>
  <text x="112" y="120" fill="#a9bfb2" font-size="14">30 m, 2 m/s</text>
  <text x="400" y="358" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">B: 0 m, 24.3 m/s</text>
  <text x="400" y="168" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">C: 18 m, 15.5 m/s</text>
  <line x1="400" y1="258" x2="472" y2="258" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 5"/>
  <text x="436" y="250" fill="#a9bfb2" font-size="14" text-anchor="middle">9 m</text>
  <rect x="548" y="122" width="36" height="178" fill="#4f9a6e"/>
  <rect x="548" y="118" width="36" height="4" fill="#e4eeb2"/>
  <rect x="608" y="118" width="36" height="182" fill="#e4eeb2"/>
  <rect x="668" y="191.5" width="36" height="108.5" fill="#4f9a6e"/>
  <rect x="668" y="118" width="36" height="73.5" fill="#e4eeb2"/>
  <line x1="538" y1="300" x2="712" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <text x="566" y="322" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">A</text>
  <text x="626" y="322" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">B</text>
  <text x="686" y="322" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">C</text>
  <rect x="548" y="40" width="14" height="14" fill="#e4eeb2"/>
  <text x="570" y="53" fill="#eef3e2" font-size="14">kinetic</text>
  <rect x="548" y="66" width="14" height="14" fill="#4f9a6e"/>
  <text x="570" y="79" fill="#eef3e2" font-size="14">potential</text>
</svg>
```

### Worked example: a roller coaster with a loop

A coaster car crests the top of a hill 30 m above the lowest point of the track, moving at 2.0 m/s. It runs down and enters a circular vertical loop of radius 9.0 m whose lowest point is at the bottom of the track. Ignore friction and drag. Find (a) the speed at the bottom, (b) the speed at the top of the loop, and (c) the force the track exerts on a 500 kg car at the top and at the bottom of the loop.

**(a)** Take the bottom as the zero of height. The normal force from the track is always perpendicular to the motion, so it does no work, and mechanical energy is conserved. The mass cancels from every term:

$$\tfrac12 v_A^2 + g h_A = \tfrac12 v_B^2 \quad\Rightarrow\quad v_B = \sqrt{2.0^{2} + 2 \times 9.81 \times 30} = \sqrt{592.6} = 24.3\ \text{m/s}$$

**(b)** The top of the loop is $2 \times 9.0 = 18\ \text{m}$ above the bottom:

$$v_C = \sqrt{v_B^{2} - 2g(18)} = \sqrt{592.6 - 353.2} = \sqrt{239.4} = 15.5\ \text{m/s}$$

**(c)** Energy has given the speeds. Forces need Newton's second law. At the top of the loop both the weight and the normal force $N$ point down, towards the centre, and the acceleration is $v_C^2/r$ towards the centre:

$$N + mg = \frac{mv_C^{2}}{r} \quad\Rightarrow\quad N = 500 \times \left(\frac{239.4}{9.0} - 9.81\right) = 500 \times 16.79 = 8400\ \text{N}$$

$N$ is positive, so the car presses on the track and stays on. The least speed that keeps contact is where $N = 0$: $v = \sqrt{gr} = 9.4\ \text{m/s}$.

At the bottom the normal force points up, towards the centre, and weight points down:

$$N - mg = \frac{mv_B^{2}}{r} \quad\Rightarrow\quad N = 500 \times \left(\frac{592.6}{9.0} + 9.81\right) = 37\,800\ \text{N}$$

That is 7.7 times the car's weight. Riders would feel 7.7$g$, far too much for comfort or safety.

> [!real] Why coaster loops are not circles
> The calculation above shows the problem with a circular loop: a car fast enough to stay on at the top is pulling a very large acceleration at the bottom. Modern roller coasters use teardrop-shaped loops based on a curve called a clothoid, whose radius is large at the bottom, where the car is fast, and small at the top, where it is slow. Because centripetal acceleration is $v^2/r$, matching a large $r$ to a large $v$ keeps the forces on riders within tolerable limits all the way round.

## Power

Energy tells you how much. **Power** tells you how fast. It is the rate of doing work:

$$P = \frac{dW}{dt}$$

The unit is the watt: $1\ \text{W} = 1\ \text{J/s}$. If a force $\mathbf{F}$ acts on a body moving with velocity $\mathbf{v}$, then in a short time $dt$ the work is $\mathbf{F}\cdot d\mathbf{r} = \mathbf{F}\cdot\mathbf{v}\,dt$, so

$$P = \mathbf{F}\cdot\mathbf{v}$$

For a force along the motion, $P = Fv$. This one formula sizes most drives. A motor of fixed power can provide a large force at low speed or a small force at high speed, which is exactly what a gearbox selects. Going the other way, energy is the integral of power over time: $E = \int P\,dt$.

Two other units of energy and power are common. Electricity is sold by the **kilowatt hour**, the energy delivered by 1 kW for one hour: $1\ \text{kWh} = 1000 \times 3600 = 3.6\ \text{MJ}$. It is a unit of energy, not power. Engine power is still often quoted in horsepower: one metric horsepower is about 735 W.

| Device | Typical power |
|---|---|
| Phone charger | 5 to 20 W |
| Fit cyclist, sustained for an hour | 200 to 300 W |
| Small quadcopter hovering | 100 to 200 W |
| Electric kettle | 2 to 3 kW |
| Family car engine, peak | about 100 kW |
| Large offshore wind turbine, rated | 10 to 15 MW |

### What a vehicle's power is spent on

A vehicle moving at steady speed $v$ up a slope of angle $\theta$ must supply power against three forces: the component of weight down the slope, rolling resistance and aerodynamic drag.

$$P = \left(mg\sin\theta + C_{rr}\,mg\cos\theta + \tfrac12\rho C_D A v^{2}\right)v$$

The **rolling resistance coefficient** $C_{rr}$ is a small number with no units (about 0.005 to 0.015 for tyres on a road) that accounts for energy lost as the tyres flex. The first two terms give power proportional to $v$. The drag term gives power proportional to $v^3$, so it dominates at high speed: going 10 percent faster on the flat costs about 33 percent more power against drag.

```figure
caption: Power needed at the wheel for a 95 kg rider and e-bike on a level road. Rolling resistance grows in proportion to speed, but drag grows with its cube, so 200 W gives 7.7 m/s and each extra metre per second costs more than the last.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Speed (m/s)</text>
  <text x="32" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 32 180)">Power (W)</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="183.3" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="276.7" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="370" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="463.3" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">8</text>
  <text x="556.7" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="650" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">12</text>
  <line x1="183.3" y1="320" x2="183.3" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="276.7" y1="320" x2="276.7" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="370" y1="320" x2="370" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="463.3" y1="320" x2="463.3" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="556.7" y1="320" x2="556.7" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="650" y1="320" x2="650" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">200</text>
  <text x="78" y="145" fill="#a9bfb2" font-size="13" text-anchor="end">400</text>
  <text x="78" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">600</text>
  <line x1="84" y1="230" x2="90" y2="230" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="140" x2="90" y2="140" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="50" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="230" x2="451.4" y2="230" stroke="#f0a173" stroke-width="2" stroke-dasharray="7 6"/>
  <line x1="451.4" y1="230" x2="451.4" y2="320" stroke="#f0a173" stroke-width="2" stroke-dasharray="7 6"/>
  <circle cx="451.4" cy="230" r="6" fill="#f0a173"/>
  <text x="110" y="218" fill="#f0a173" font-size="15" font-weight="600">200 W from rider and motor</text>
  <line x1="90" y1="320" x2="650" y2="279.7" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="7 6"/>
  <text x="664" y="296" fill="#a9bfb2" font-size="14" text-anchor="end">rolling resistance only</text>
  <path d="M90.0 320.0 L113.3 318.3 L136.7 316.5 L160.0 314.5 L183.3 312.2 L206.7 309.5 L230.0 306.2 L253.3 302.3 L276.7 297.8 L300.0 292.3 L323.3 286.0 L346.7 278.6 L370.0 270.1 L393.3 260.3 L416.7 249.2 L440.0 236.7 L463.3 222.6 L486.7 206.8 L510.0 189.3 L533.3 170.0 L556.7 148.6 L580.0 125.2 L603.3 99.7 L626.7 71.8 L650.0 41.6" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="560" y="96" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Total: rolling + drag</text>
  <text x="250" y="110" fill="#eef3e2" font-size="14">Drag power grows as v³</text>
</svg>
```

### Worked example: an e-bike on a hill

A rider and e-bike have a total mass of 95 kg. They climb a steady 6 percent gradient (so $\sin\theta = 0.06$) at 6.0 m/s. Take $C_{rr} = 0.008$, drag area $C_D A = 0.50\ \text{m}^2$ and $\rho = 1.225\ \text{kg/m}^3$. (a) Find the power needed at the rear wheel. (b) The drive (motor, controller and chain) is 80 percent efficient. Find the input power needed. (c) On the flat, what speed does 200 W at the wheel give?

**(a)** For so gentle a slope $\cos\theta \approx 1$. Take the three terms in turn.

- Gravity: $mg\sin\theta \times v = 95 \times 9.81 \times 0.06 \times 6.0 = 335.5\ \text{W}$
- Rolling: $C_{rr}mg \times v = 0.008 \times 95 \times 9.81 \times 6.0 = 44.7\ \text{W}$
- Drag: $\tfrac12\rho C_D A v^3 = 0.5 \times 1.225 \times 0.50 \times 6.0^3 = 66.2\ \text{W}$

Total: $446\ \text{W}$ at the wheel. Three quarters of it goes into lifting the rider.

**(b)** Input power $= 446 \div 0.80 = 558\ \text{W}$.

**(c)** On the flat the gravity term vanishes and the power balance is

$$7.456\,v + 0.3063\,v^{3} = 200$$

This cubic has no tidy solution, so solve it by trial, as engineers do. At $v = 7\ \text{m/s}$ the left side is $52.2 + 105.0 = 157\ \text{W}$, too small. At $8\ \text{m/s}$ it is $59.6 + 156.8 = 216\ \text{W}$, too large. At $7.7\ \text{m/s}$ it is $57.4 + 139.8 = 197\ \text{W}$. Refining gives $v = 7.74\ \text{m/s}$, about 28 km/h, the point marked on the figure.

> [!try] Measure your own power
> Time yourself running up a flight of stairs and measure the total height climbed. Your power output against gravity is $mgh/t$. A 60 kg student who climbs 3.0 m in 2.5 s produces $60 \times 9.81 \times 3.0 \div 2.5 \approx 706\ \text{W}$, nearly one horsepower, but only for a few seconds. Compare it with what you could keep up for an hour.

## Efficiency

No machine delivers all the energy it takes in. The **efficiency** $\eta$ is the fraction that arrives as useful output:

$$\eta = \frac{\text{useful energy out}}{\text{energy in}} = \frac{P_{out}}{P_{in}}$$

It is a number between 0 and 1, often quoted as a percentage. The rest is not destroyed. It leaves as heat, sound and vibration, and that waste heat usually has to be removed by fins, fans or coolant.

When machines are connected in a chain, each takes the previous one's output as its input, so the efficiencies multiply:

$$\eta_{total} = \eta_1 \times \eta_2 \times \eta_3 \times \dots$$

A chain is always less efficient than its worst link, and several good links can add up to a poor chain.

| Machine | Typical efficiency |
|---|---|
| Large electric motor | 90 to 97% |
| Small hobby brushless motor | 75 to 90% |
| Gear stage (spur gears) | 95 to 98% |
| Lithium-ion battery, charge and discharge | about 90 to 95% |
| Petrol car engine | 20 to 35% |
| Solar panel (sunlight to electricity) | about 20% |

### Worked example: sizing a crane's drive and a drone's battery

(a) A crane must lift a 2000 kg load at a steady 0.50 m/s. Its motor is 90 percent efficient, the gearbox 85 percent and the pulley system 95 percent. Find the electrical power the motor draws. (b) A 1.2 kg drone carries an 11.1 V, 2200 mAh battery and needs 120 W of electrical power to hover. Find the hover time, and compare the stored energy with the energy needed just to lift the drone.

**(a)** The useful output is the rate of gain of potential energy, which is also force times speed:

$$P_{out} = mgv = 2000 \times 9.81 \times 0.50 = 9810\ \text{W}$$

The chain efficiency is $0.90 \times 0.85 \times 0.95 = 0.727$. So

$$P_{in} = \frac{9810}{0.727} = 13\,500\ \text{W} = 13.5\ \text{kW}$$

The difference, 3.7 kW, appears as heat in the motor, gearbox and pulleys. The designer would choose the next standard motor size above 13.5 kW and check that the gearbox can shed its share of the heat.

**(b)** Battery energy is voltage times charge: $11.1\ \text{V} \times 2.2\ \text{A h} = 24.4\ \text{W h} = 87\,900\ \text{J}$. (You will see why in [[foundations/circuits]].) At 120 W this lasts

$$t = \frac{87\,900}{120} = 733\ \text{s} \approx 12\ \text{minutes}$$

In practice you would land with about 20 percent left, giving under 10 minutes. For comparison, 87.9 kJ is enough to raise 1.2 kg through $87\,900 \div (1.2 \times 9.81) = 7470\ \text{m}$. Hovering does no work on the drone at all: every joule goes into pushing air downwards. A drone is a machine for spending energy to stay in the same place, which is why flight time is the hardest number to improve.

> [!real] A lake as a battery
> Dinorwig power station in North Wales stores energy by pumping water from a lower lake up to a reservoir roughly 500 m higher, using surplus electricity at night. When demand jumps, the water runs back down through turbines built inside the mountain, and the station can reach its full output of about 1.7 GW in well under a minute. Each cubic metre of water raised 500 m stores $1000 \times 9.81 \times 500 = 4.9\ \text{MJ}$, about 1.4 kWh. Pumped storage returns roughly three quarters of the energy put in, which makes it one of the more efficient ways to store energy on a grid scale. You will meet it again in [[energy/storage-grids]].

> [!real] Why petrol is hard to replace
> Petrol stores about 46 MJ in each kilogram. A lithium-ion cell stores roughly 0.5 to 0.9 MJ per kilogram, some fifty times less. Electric drives claw part of this back because they are about three times as efficient as an engine at turning stored energy into motion, but the gap explains why battery mass dominates the design of electric cars and aircraft.

## Energy methods versus force methods

You now have two ways to attack a mechanics problem. They come from the same law, so they never disagree, but each is good at different things.

| | Force method ($\sum\mathbf{F} = m\mathbf{a}$) | Energy method |
|---|---|---|
| Works with | vectors, at one instant | scalars, between two states |
| Gives directly | acceleration, forces, time | speed, height, distance, power |
| Handles a curved path | awkwardly | easily, if no friction |
| Handles friction | easily | only if the friction force and path length are known |
| Finds forces that do no work | yes | no |
| Finds how long it takes | yes | no |

Use energy when the question links speed to position and does not ask for time: the speed at the bottom of a track, the height reached, the compression of a spring, the stopping distance. Use forces when you need a time, an acceleration, or a force that does no work, such as a normal force or a cable tension. Many real problems need both, in that order: energy for the speed, then Newton's second law for the force. The roller-coaster loop was one of these.

### Worked example: the parcel chute again

In [[foundations/newton]] an 8.0 kg parcel slid 3.0 m down a chute at 30° with $\mu_k = 0.40$, and the force method gave a speed of 3.01 m/s at the bottom. Confirm it by energy, and find the thermal energy produced.

Take the bottom as zero height. The parcel starts at rest at height $h = 3.0\sin 30° = 1.5\ \text{m}$. Friction is $\mu_k N = \mu_k mg\cos 30°$ and acts over 3.0 m:

$$W_{nc} = -0.40 \times 8.0 \times 9.81 \times 0.8660 \times 3.0 = -81.6\ \text{J}$$

Energy balance: $mgh + W_{nc} = \tfrac12 mv^2$.

$$8.0 \times 9.81 \times 1.5 - 81.6 = 117.7 - 81.6 = 36.2\ \text{J} = \tfrac12 \times 8.0 \times v^{2} \quad\Rightarrow\quad v = 3.01\ \text{m/s}$$

The same answer. Of the 117.7 J of potential energy, 81.6 J (69 percent) became heat. Note that the energy method still needed the normal force, from a free-body diagram, to find the friction.

### Worked example: a lift car landing on its buffer

A lift car of mass 1200 kg overruns the bottom floor and meets its buffer spring at 2.0 m/s. The buffer has stiffness $k = 400\ \text{kN/m}$. Ignore friction and assume the spring obeys Hooke's law throughout. Find (a) the greatest compression of the spring, (b) the peak force on the car and the peak deceleration, and (c) the compression at which the car would finally rest.

**(a)** Compare the instant of first contact with the instant of greatest compression $x$, when the car is momentarily at rest. Between them the car moves *down* a further distance $x$, so gravity does work as well as the spring. Take the zero of height at the lowest point:

$$\tfrac12 mv^{2} + mgx = \tfrac12 kx^{2}$$

Forgetting the $mgx$ term is the classic mistake here. Rearranged, this is a quadratic in $x$:

$$\tfrac12 kx^{2} - mgx - \tfrac12 mv^{2} = 0 \quad\Rightarrow\quad x = \frac{mg + \sqrt{(mg)^{2} + kmv^{2}}}{k}$$

With $mg = 11\,772\ \text{N}$ and $kmv^2 = 400\,000 \times 1200 \times 4.0 = 1.92\times10^{9}\ \text{N}^2$:

$$x = \frac{11\,772 + \sqrt{1.386\times10^{8} + 1.92\times10^{9}}}{400\,000} = \frac{11\,772 + 45\,372}{400\,000} = 0.143\ \text{m}$$

The other root is negative and has no physical meaning. Check the energies: $\tfrac12 mv^2 = 2400\ \text{J}$ and $mgx = 1682\ \text{J}$, total 4082 J, and $\tfrac12 kx^2 = 4082\ \text{J}$. Gravity contributed over 40 percent of the energy the spring had to absorb.

**(b)** Now use forces. At greatest compression the spring pushes up with $kx = 400\,000 \times 0.1429 = 57\,100\ \text{N}$. The net upward force is $57\,100 - 11\,772 = 45\,400\ \text{N}$, so

$$a = \frac{45\,400}{1200} = 37.8\ \text{m/s}^2 \approx 3.9g$$

**(c)** At rest the spring force balances the weight: $x_0 = mg/k = 11\,772 \div 400\,000 = 0.029\ \text{m}$. The dynamic compression is nearly five times the static one. An undamped spring would then throw the car back up, which is why real buffers for faster lifts are oil-filled dampers that turn the energy into heat instead of storing it.

## Going deeper

### Reading a potential-energy curve

The relation $F = -dU/dx$ makes a graph of $U$ against position a complete picture of a system. Where the curve slopes down to the right, the force is to the right. Where the curve is flat, $dU/dx = 0$, the force is zero and the body can sit in **equilibrium**.

Not all equilibria are equal. At the bottom of a valley in $U$, a small push to either side produces a force back towards the bottom: the equilibrium is **stable**, and the condition is $d^2U/dx^2 > 0$. At the top of a hill, a small push produces a force that drives the body further away: the equilibrium is **unstable**, with $d^2U/dx^2 < 0$. A ball in a bowl and a pencil balanced on its point are the standard pictures, but the idea decides whether a ship rights itself, whether a structure buckles (see [[civil/buckling]]) and whether a robot's posture holds.

Take the lift car resting on its buffer. Measuring $x$ downwards from the free end of the spring, the potential energy is

$$U(x) = \tfrac12 kx^{2} - mgx$$

Then $dU/dx = kx - mg$, which is zero at $x_0 = mg/k$, the static compression found above. And $d^2U/dx^2 = k > 0$, so it is stable. Near any stable equilibrium the curve looks like a parabola, $U \approx U_0 + \tfrac12 k_{eff}(x - x_0)^2$ with $k_{eff} = d^2U/dx^2$, so the body behaves like a mass on a spring and oscillates. This is why so many different systems vibrate in the same way, the subject of [[mechanical/vibrations]].

A body with total energy $E$ can only be where $U(x) \le E$, because kinetic energy cannot be negative. The points where $U = E$ are turning points. The car on the buffer turned around at $x = 0.143\ \text{m}$ for exactly this reason.

### Gravity far from the Earth

The formula $U = mgh$ assumes $g$ is constant, which fails for rockets and satellites. Newton's law of gravitation gives the force on a mass $m$ at distance $r$ from the centre of a planet of mass $M$ as $F = GMm/r^2$, directed inwards, where $G = 6.674\times10^{-11}\ \text{N m}^2/\text{kg}^2$. The work done by gravity as the mass moves outwards from $r$ to infinity is

$$W = \int_r^{\infty}\left(-\frac{GMm}{r'^{2}}\right)dr' = \left[\frac{GMm}{r'}\right]_r^{\infty} = -\frac{GMm}{r}$$

Choosing $U = 0$ at infinity, and using $W = U(r) - U(\infty)$:

$$U(r) = -\frac{GMm}{r}$$

The potential energy is negative everywhere: a body near a planet is in a well and must be given energy to get out. It just escapes if its total energy is zero, $\tfrac12 mv^2 - GMm/r = 0$, which gives the **escape speed**

$$v_{esc} = \sqrt{\frac{2GM}{r}}$$

For the Earth, with $M = 5.972\times10^{24}\ \text{kg}$ and $r = 6.371\times10^{6}\ \text{m}$, this is 11.2 km/s. The mass of the escaping body cancels. You will use this potential in [[aerospace/rockets-orbits]].

### Accelerating at constant power

A motor running flat out delivers roughly constant power, not constant force. With $P = Fv$ and no resistance, Newton's second law becomes $m\,dv/dt = P/v$. Separate the variables: $mv\,dv = P\,dt$. Integrating from rest,

$$\tfrac12 mv^{2} = Pt \quad\Rightarrow\quad v = \sqrt{\frac{2Pt}{m}}$$

The first form is just energy conservation: the work done, $Pt$, has become kinetic energy. The speed grows as $\sqrt{t}$, so acceleration is fierce at first and fades. A 1400 kg car with 80 kW at the wheels would reach 27.8 m/s (100 km/h) in $\tfrac12 \times 1400 \times 27.8^2 \div 80\,000 = 6.8\ \text{s}$. Real cars are slower off the line because at low speed the force $P/v$ exceeds what the tyres can grip.

### Where the energy goes in a collision

Momentum is conserved in every collision. Kinetic energy generally is not. In [[foundations/newton]] a 30-tonne wagon at 2.0 m/s coupled to a 20-tonne wagon at rest, and the pair moved off at 1.2 m/s. Before, the kinetic energy was $\tfrac12 \times 30\,000 \times 2.0^2 = 60\ \text{kJ}$. After, it is $\tfrac12 \times 50\,000 \times 1.2^2 = 36\ \text{kJ}$. Forty percent has gone into deforming the couplers, sound and heat. A collision that conserves kinetic energy is called **elastic**. One in which the bodies stick together is **perfectly inelastic** and loses the most kinetic energy that momentum conservation allows. Crumple zones are designed to make this loss happen in metal, not in people.

## Explore it

```lab
title: Power to move a vehicle
intro: Set the mass, slope, drag area and speed of a bike, kart or car, and see how the power needed at the wheels is shared between climbing, rolling and drag.
var v = 6 | 0.5..40 step 0.5 | Speed | m/s
var m = 95 | 20..2000 step 5 | Total mass | kg
var grade = 6 | 0..20 step 0.5 | Gradient | %
var CdA = 0.5 | 0.05..1.5 step 0.05 | Drag area (Cd × A) | m²
const rho = 1.225
const g = 9.81
const Crr = 0.008
out Pg = m*g*(grade/100)*v | Power to climb | W
out Pr = Crr*m*g*v | Power against rolling resistance | W
out Pd = 0.5*rho*CdA*v^3 | Power against drag | W
out P = Pg+Pr+Pd | Total power at the wheels | W
out Ek = 0.5*m*v^2 | Kinetic energy | J
out share = 100*Pd/P | Share of power going to drag | %
plot P, Pd vs v | Total power and drag power against speed
line Pmotor = 250 | 250 W
try: With the starting values, find the speed at which 250 W is enough. Predict what happens to that speed if you set the gradient to zero, then check. On the flat, how much more power does it take to go twice as fast? Explain the factor using the three terms in the power equation.
```

## Formulas to know

- $W = \displaystyle\int \mathbf{F}\cdot d\mathbf{r}$ :: work is the integral of force along the path; for a constant force it is $Fs\cos\theta$
- $E_k = \tfrac{1}{2}mv^{2}$ :: kinetic energy of a body of mass $m$ moving at speed $v$
- $W_{net} = \Delta E_k$ :: work-energy theorem: net work equals the change in kinetic energy
- $U_g = mgh$ :: gravitational potential energy near the Earth's surface, with $h$ measured from a chosen zero
- $U_s = \tfrac{1}{2}kx^{2}$ :: energy stored in a spring of stiffness $k$ deformed by $x$
- $F = -\dfrac{dU}{dx}$ :: a conservative force is the negative gradient of its potential energy
- $E_{k1} + U_1 + W_{nc} = E_{k2} + U_2$ :: energy balance between two states; $W_{nc}$ is the work of friction, drag and motors
- $P = \dfrac{dW}{dt} = \mathbf{F}\cdot\mathbf{v}$ :: power is the rate of doing work, or force times speed along the motion
- $\eta = \dfrac{P_{out}}{P_{in}},\quad \eta_{total} = \eta_1\eta_2\eta_3\dots$ :: efficiency, and how efficiencies multiply along a chain
- $d = \dfrac{v^{2}}{2\mu g}$ :: braking distance on a level road with friction coefficient $\mu$
- $U = -\dfrac{GMm}{r},\quad v_{esc} = \sqrt{\dfrac{2GM}{r}}$ :: gravitational potential energy far from a planet, and the escape speed

## Watch out

- Work uses only the component of force along the motion. A force at right angles to the velocity (a normal force, the tension in a whirling string) does no work, however large it is.
- Kinetic energy depends on $v^2$. Doubling the speed gives four times the energy and four times the braking distance, not twice.
- When a body lands on a vertical spring, gravity keeps doing work during the compression. Include $mgx$ in the energy balance.
- The kilowatt hour is a unit of energy (3.6 MJ), not of power. A "100 W h" battery does not deliver 100 W; it stores 360 kJ.
- Efficiencies in a chain multiply. They do not average, and they do not add.
- Energy methods cannot tell you how long something takes, or the size of a force that does no work. Go back to Newton's second law for those.
- Mechanical energy is conserved only if friction, drag and motors do no work. Total energy is always conserved, but some of it may have become heat.

## Check yourself

1. [mcq] A crane holds a 500 kg load stationary 10 m above the ground for one minute. The work done on the load by the cable in that minute is
   - ( ) 49 kJ
   - ( ) 2.9 MJ
   - (x) zero
   - ( ) 818 W
   > Work needs displacement. The load does not move, so $W = Fs = 0$. (The motor may still consume energy as heat, but none is transferred to the load.)
2. [mcq] A car's speed increases from 15 m/s to 30 m/s. On the same road, its minimum braking distance
   - ( ) doubles
   - ( ) increases by a factor of 1.4
   - (x) increases by a factor of four
   - ( ) stays the same
   > $d = v^2/(2\mu g)$. The kinetic energy to be removed is four times larger and the friction force is unchanged, so it needs four times the distance.
3. [mcq] Which of these is a unit of energy?
   - ( ) watt
   - ( ) newton
   - (x) kilowatt hour
   - ( ) newton per metre
   > A kilowatt hour is a power multiplied by a time: $1000\ \text{W} \times 3600\ \text{s} = 3.6\ \text{MJ}$.
4. [mcq] Which of these forces is *not* conservative?
   - ( ) gravity
   - ( ) the force from an ideal spring
   - (x) kinetic friction
   - ( ) all three are conservative
   > Friction always opposes the motion, so the work it does depends on the length of the path, and it cannot be recovered. No potential energy can be defined for it.
5. [mcq] A motor of efficiency 90% drives a gearbox of efficiency 80%. The overall efficiency is
   - ( ) 85%
   - ( ) 80%
   - (x) 72%
   - ( ) 170%
   > Efficiencies in a chain multiply: $0.90 \times 0.80 = 0.72$.
6. [mcq] A marble run has a frictionless curved track. You know the heights of the start and finish. Which quantity can you *not* find from energy conservation alone?
   - ( ) the speed at the finish
   - ( ) the kinetic energy at the finish
   - (x) the time taken to reach the finish
   - ( ) the change in potential energy
   > Energy links speed to position. Time does not appear in the energy equation. To find it you need the shape of the track and Newton's second law.
7. [mcq] On a graph of potential energy $U$ against position $x$, a body is in stable equilibrium at a point where
   - ( ) $U$ is zero
   - ( ) the curve has its steepest slope
   - ( ) the curve has a maximum
   - (x) the curve has a minimum
   > At a minimum $dU/dx = 0$, so the force is zero, and $d^2U/dx^2 > 0$, so a small displacement produces a force back towards the minimum.
8. [num] A winch drags a boat 20 m up a level slipway with a cable that pulls at 500 N, angled 30° above the direction of motion. Find the work done by the cable, in joules.
   = 8660 ± 90 J | calc: 500*cos(rad(30))*20
   > $W = Fs\cos\theta = 500 \times 20 \times \cos 30° = 8660\ \text{J}$.
9. [num] Find the kinetic energy of a 1200 kg car travelling at 30 m/s. Answer in kilojoules.
   = 540 ± 5 kJ | calc: 0.5*1200*30^2/1000
   > $E_k = \tfrac12 mv^2 = 0.5 \times 1200 \times 900 = 540\,000\ \text{J} = 540\ \text{kJ}$.
10. [num] A suspension spring of stiffness 2000 N/m is compressed by 0.050 m. Find the energy stored, in joules.
   = 2.5 ± 0.03 J | calc: 0.5*2000*0.05^2
   > $U_s = \tfrac12 kx^2 = 0.5 \times 2000 \times 0.0025 = 2.5\ \text{J}$.
11. [num] A pump lifts 300 kg of water through 12 m in 60 s. Take $g = 9.81\ \text{m/s}^2$. Find the useful power output, in watts.
   = 589 ± 6 W | calc: 300*9.81*12/60
   > $P = mgh/t = 300 \times 9.81 \times 12 \div 60 = 589\ \text{W}$.
12. [num] The elastic of a catapult pulls with a force $F = 120x - 40x^2$ (in newtons, with the stretch $x$ in metres). Find the work done in stretching it from $x = 0$ to $x = 0.50\ \text{m}$, in joules.
   = 13.3 ± 0.15 J | calc: 60*0.5^2-(40/3)*0.5^3
   > $W = \int_0^{0.5}(120x - 40x^2)\,dx = \left[60x^2 - \tfrac{40}{3}x^3\right]_0^{0.5} = 15.0 - 1.67 = 13.3\ \text{J}$.
13. [num] A skateboarder starts from rest at the top of a frictionless ramp 5.0 m high. Take $g = 9.81\ \text{m/s}^2$. Find the speed at the bottom, in m/s.
   = 9.9 ± 0.1 m/s | calc: sqrt(2*9.81*5)
   > $mgh = \tfrac12 mv^2$, so $v = \sqrt{2gh} = \sqrt{98.1} = 9.90\ \text{m/s}$. The mass and the shape of the ramp do not matter.
14. [num] A hoist motor draws 1500 W of electrical power while lifting a 100 kg load at a steady 1.2 m/s. Take $g = 9.81\ \text{m/s}^2$. Find the overall efficiency, as a percentage.
   = 78.5 ± 0.8 % | calc: 100*9.81*1.2/1500*100
   > Useful power $= mgv = 100 \times 9.81 \times 1.2 = 1177\ \text{W}$. Efficiency $= 1177 \div 1500 = 0.785 = 78.5\%$.
15. [num] A go-kart travelling at 20 m/s brakes on a level track where the coefficient of friction is 0.70. Take $g = 9.81\ \text{m/s}^2$. Find the shortest stopping distance, in metres.
   = 29.1 ± 0.3 m | calc: 20^2/(2*0.7*9.81)
   > Work-energy: $\mu mg d = \tfrac12 mv^2$, so $d = v^2/(2\mu g) = 400 \div 13.73 = 29.1\ \text{m}$.
16. [num] A drone battery is rated at 14.8 V and 5.0 A h. The drone draws 180 W in the hover and the pilot lands when 20 percent of the energy is left. Find the flight time, in minutes.
   = 19.7 ± 0.2 min | calc: 14.8*5*0.8*3600/180/60
   > Stored energy $= 14.8 \times 5.0 = 74\ \text{W h}$. Usable: $0.80 \times 74 = 59.2\ \text{W h}$. Time $= 59.2 \div 180 = 0.329\ \text{h} = 19.7\ \text{minutes}$.
17. [num] A catapult's spring has stiffness 200 N/m and is stretched by 0.30 m. It fires a 0.050 kg ball straight up. Ignoring air resistance and the small height gained while the spring relaxes, how high does the ball rise? Take $g = 9.81\ \text{m/s}^2$ and answer in metres.
   = 18.3 ± 0.2 m | calc: 0.5*200*0.3^2/(0.05*9.81)
   > All the spring energy becomes potential energy at the top: $\tfrac12 kx^2 = mgh$, so $h = (0.5 \times 200 \times 0.09) \div (0.050 \times 9.81) = 9.0 \div 0.4905 = 18.3\ \text{m}$.
18. [num] A car has mass 1300 kg, rolling resistance coefficient 0.012 and drag area $C_D A = 0.65\ \text{m}^2$. Find the power needed at the wheels to cruise at 40 m/s on a level road, in kilowatts. Take $\rho = 1.225\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$.
   = 31.6 ± 0.4 kW | calc: (0.012*1300*9.81+0.5*1.225*0.65*40^2)*40/1000
   > Rolling force $= 0.012 \times 1300 \times 9.81 = 153\ \text{N}$. Drag $= 0.5 \times 1.225 \times 0.65 \times 1600 = 637\ \text{N}$. Total 790 N. Power $= Fv = 790 \times 40 = 31\,600\ \text{W} = 31.6\ \text{kW}$. Drag is over 80 percent of it.
19. [num] A crate starts from rest and slides 4.0 m down a ramp at 35° to the horizontal, then continues along a level floor. The coefficient of kinetic friction is 0.25 on both surfaces. How far along the floor does it travel before stopping? Answer in metres. (Assume it keeps its speed at the join.)
   = 5.9 ± 0.07 m | calc: 4*(sin(rad(35))-0.25*cos(rad(35)))/0.25
   > Energy for the whole journey: potential energy lost equals friction work on the ramp plus friction work on the floor. $mg(4.0\sin 35°) = \mu mg\cos 35° \times 4.0 + \mu mg d$. The $mg$ cancels: $d = 4.0(\sin 35° - 0.25\cos 35°)/0.25 = 4.0 \times 0.3688 \div 0.25 = 5.90\ \text{m}$. (The speed at the bottom of the ramp is 5.38 m/s.)
20. [num] A roller-coaster car starts from rest 40 m above the ground. By the time it reaches the top of a 12 m high hill, friction and drag have removed 15 percent of its initial mechanical energy (measured with ground level as zero). Find its speed at the top of the hill, in m/s. Take $g = 9.81\ \text{m/s}^2$.
   = 20.8 ± 0.2 m/s | calc: sqrt(2*9.81*(0.85*40-12))
   > Initial energy per kilogram is $g \times 40$. What remains is $0.85 \times 40g$. At the hill top: $0.85 \times 40g = 12g + \tfrac12 v^2$, so $v = \sqrt{2 \times 9.81 \times 22} = 20.8\ \text{m/s}$.
21. [num] A 2.0 kg block is dropped from rest 0.50 m above the top of a vertical spring of stiffness 1500 N/m. Find the greatest compression of the spring, in metres. Take $g = 9.81\ \text{m/s}^2$.
   = 0.128 ± 0.002 m | calc: (2*9.81+sqrt((2*9.81)^2+2*1500*2*9.81*0.5))/1500
   > Compare the release point with the lowest point. The block falls a total of $h + x$: $mg(h + x) = \tfrac12 kx^2$. This gives $\tfrac12 kx^2 - mgx - mgh = 0$, so $x = \left(mg + \sqrt{(mg)^2 + 2kmgh}\right)/k = (19.62 + \sqrt{384.9 + 29\,430}) \div 1500 = (19.62 + 172.67) \div 1500 = 0.128\ \text{m}$. Leaving out the $mgx$ term gives 0.114 m, which is wrong.
22. [num] An electric car of mass 1000 kg accelerates with a constant 100 kW delivered to the wheels. Ignoring all resistance, how long does it take to go from 10 m/s to 30 m/s? Answer in seconds.
   = 4 ± 0.05 s | calc: 0.5*1000*(30^2-10^2)/100000
   > At constant power the work done is $Pt$, and it equals the gain in kinetic energy: $Pt = \tfrac12 m(v_2^2 - v_1^2) = 0.5 \times 1000 \times 800 = 400\,000\ \text{J}$. So $t = 400\,000 \div 100\,000 = 4.0\ \text{s}$. The constant-acceleration equations do not apply, because the force $P/v$ falls as the car speeds up.
23. [open] Starting from Newton's second law for motion along a line, derive the work-energy theorem. Then explain why the theorem gives the braking distance of a car without needing its mass, and state one thing about the braking that it cannot tell you.
   > Write $F = m\,dv/dt$ and use the chain rule: $dv/dt = (dv/dx)(dx/dt) = v\,dv/dx$, so $F = mv\,dv/dx$. Multiply by $dx$ and integrate from state 1 to state 2: $\int F\,dx = \int mv\,dv = \tfrac12 mv_2^2 - \tfrac12 mv_1^2$. The left side is the net work, the right side the change in kinetic energy. For braking, the friction force is $\mu mg$ and the kinetic energy is $\tfrac12 mv^2$; both are proportional to $m$, so it cancels and $d = v^2/(2\mu g)$. The theorem does not give the time taken to stop (that needs $a = \mu g$ and $t = v/a$), nor how the force varied during the stop.
24. [open] A student designs a marble run with a vertical circular loop of radius $r$ and wants the marble to stay on the track all the way round. Treating the marble as a sliding particle with no friction, find the least height above the bottom of the loop from which it must be released from rest. Explain which steps use energy and which use forces, and say whether a real, rolling marble would need to start higher or lower.
   > Forces at the top of the loop: weight and normal force both point towards the centre, $N + mg = mv^2/r$. Contact needs $N \ge 0$, so $v_{top}^2 \ge gr$. Energy from release (height $h$) to the top of the loop (height $2r$): $mgh = mg(2r) + \tfrac12 mv_{top}^2$. Substituting the least speed: $h = 2r + \tfrac12 r = 2.5r$. Energy gave the link between height and speed; Newton's second law gave the condition for contact, which involves a force that does no work. A real marble also loses energy to friction and drag, and some of its kinetic energy is rotational (see the rotation lesson), so less is available as speed along the track: it must start higher than $2.5r$.

## Key terms

- **Work**: the energy transferred by a force, equal to the integral of the force along the path of its point of application.
- **Joule**: the SI unit of work and energy, equal to one newton metre.
- **Kinetic energy**: the energy a body has because of its motion, $\tfrac12 mv^2$.
- **Work-energy theorem**: the net work done on a body equals the change in its kinetic energy.
- **Conservative force**: a force whose work depends only on the start and end points, not on the path.
- **Potential energy**: energy stored by position in the field of a conservative force, such as $mgh$ or $\tfrac12 kx^2$.
- **Mechanical energy**: the sum of kinetic and potential energy.
- **Hooke's law**: the force needed to deform a spring is proportional to the deformation, $F = kx$.
- **Stiffness**: the constant $k$ in Hooke's law, in newtons per metre.
- **Power**: the rate of doing work or transferring energy, in watts.
- **Kilowatt hour**: a unit of energy equal to 3.6 MJ.
- **Efficiency**: the fraction of the energy put into a machine that comes out in the useful form.
- **Rolling resistance coefficient**: the ratio of the force resisting a rolling tyre to the load it carries.
- **Stable equilibrium**: a position of zero net force to which a body returns after a small disturbance; a minimum of potential energy.
- **Escape speed**: the least speed at which a body must leave a planet's surface to never fall back.
