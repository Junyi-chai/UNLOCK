---
id: vectors
title: Vectors: forces, moments and relative motion
stage: Mathematical tools
minutes: 75
summary: Break forces and velocities into components, add them, and use the dot and cross products to find work, angles, moments and the effect of wind or current on anything that moves.
real: Why an airliner lands pointing sideways in a crosswind
keywords: vector, scalar, components, resolve a force, resolving forces, resultant, magnitude and direction, unit vector, i j k, dot product, scalar product, cross product, vector product, angle between two vectors, projection, moment, torque, turning force, lever arm, right hand rule, equilibrium, tension in a cable, two ropes holding a weight, relative velocity, wind triangle, crosswind, my drone drifts in the wind, boat crossing a river, heading and track, servo torque, will my arm hold the weight
builds: drone, robot arm, bridge, crane, rc plane, rc boat, zip line, solar tracker, go-kart, kite, cable camera, truss
prereq: units
---

## First look

Watch an airliner land in a strong crosswind and you will see something that looks wrong. The aircraft approaches the runway with its nose pointing well to one side, flying half sideways like a crab. The pilot is not making a mistake. The aircraft moves through the air in the direction its nose points, the air itself is moving across the runway, and the two motions add up to a path straight down the centre line.

Speed alone could not explain that. Direction matters, and quantities with direction are **vectors**. Forces, velocities, accelerations and moments are all vectors, so nearly every calculation in engineering mechanics is vector arithmetic. In this lesson you will learn to split vectors into components, add them, and multiply them in two different ways. By the end you will be able to find the tension in the cables holding a load, the torque a robot arm's motor must supply, and the heading a drone must fly to go straight in a wind.

## Scalars and vectors

A **scalar** is a quantity described by one number and a unit: mass, temperature, energy, time. A **vector** has a size, called its **magnitude**, and a direction. A force of 50 N means little until you say which way it pushes.

In print a vector is written in bold, $\mathbf{F}$, and its magnitude in italics, $F$, or with bars, $|\mathbf{F}|$. By hand, write an arrow or a line under the letter. On a diagram a vector is an arrow: its length shows the magnitude and it points along the direction.

Two vectors are added by placing them **tip to tail**. Draw the first arrow, start the second where the first ends, and the sum runs from the start of the first to the end of the second. The sum of several forces is called their **resultant**: the single force that has the same effect. The order does not matter, $\mathbf{A} + \mathbf{B} = \mathbf{B} + \mathbf{A}$.

Multiplying a vector by a positive scalar changes its length and keeps its direction. Multiplying by $-1$ reverses it. So subtraction is just adding the reversed vector: $\mathbf{A} - \mathbf{B} = \mathbf{A} + (-\mathbf{B})$.

> [!key] Magnitudes do not simply add
> A 30 N force and a 40 N force can have a resultant anywhere from 10 N (opposite directions) to 70 N (same direction). At right angles they give 50 N. You must add vectors as vectors.

Scale drawings work, but they are slow and imprecise, and they are hopeless in three dimensions. Engineers use components instead.

## Components and unit vectors

Choose a set of axes at right angles: $x$ and $y$ in a plane, with $z$ added for three dimensions. Any vector can be written as the sum of vectors along the axes. These are its **components**.

For a force $\mathbf{F}$ in a plane, making an angle $\theta$ with the positive $x$ axis (measured anticlockwise):

$$F_x = F\cos\theta \qquad\qquad F_y = F\sin\theta$$

Going the other way, from components back to magnitude and direction, use Pythagoras and the tangent:

$$F = \sqrt{F_x^{2} + F_y^{2}} \qquad\qquad \tan\theta = \frac{F_y}{F_x}$$

A calculator's $\tan^{-1}$ only returns angles between $-90^\circ$ and $90^\circ$. Always sketch the vector and check which quadrant it lies in. If $F_x$ is negative, add $180^\circ$.

A **unit vector** has magnitude 1 and no unit. It only carries direction. The unit vectors along the $x$, $y$ and $z$ axes are written $\hat{\mathbf{i}}$, $\hat{\mathbf{j}}$ and $\hat{\mathbf{k}}$. Any vector is then

$$\mathbf{F} = F_x\,\hat{\mathbf{i}} + F_y\,\hat{\mathbf{j}} + F_z\,\hat{\mathbf{k}}$$

often shortened to $(F_x, F_y, F_z)$. In three dimensions the magnitude is

$$F = \sqrt{F_x^{2} + F_y^{2} + F_z^{2}}$$

The reason components are so useful is this: **to add vectors, add their components**. The $x$ components add like ordinary numbers, and so do the $y$ and $z$ components. A two- or three-dimensional problem becomes two or three one-dimensional problems.

You can make a unit vector in the direction of any vector by dividing it by its own magnitude: $\hat{\mathbf{u}} = \mathbf{A}/A$. This is how you describe a force along a cable. If the cable runs from point $P$ to point $Q$, the vector from $P$ to $Q$ gives the direction, and the tension $T$ gives the size:

$$\mathbf{T} = T\,\hat{\mathbf{u}}_{PQ} = T\,\frac{\mathbf{r}_{Q} - \mathbf{r}_{P}}{|\mathbf{r}_{Q} - \mathbf{r}_{P}|}$$

where $\mathbf{r}_P$ and $\mathbf{r}_Q$ are the **position vectors** of the two points, the vectors from the origin to each point.

### Worked example: a drone tilts to move

A quadcopter of mass 1.2 kg produces a total thrust $T$ along its body axis. It tilts $15^\circ$ from the vertical to fly forwards. Find the thrust needed to keep its height constant, and its forward acceleration. Ignore drag.

Take $x$ forwards and $y$ upwards. The thrust makes $15^\circ$ with the vertical, so its components are

$$T_y = T\cos 15^\circ \qquad\qquad T_x = T\sin 15^\circ$$

Here the angle is measured from the $y$ axis, so cosine goes with $y$. Always decide which component is *next to* the angle: that one takes the cosine.

The weight is $W = mg = 1.2 \times 9.81 = 11.77\ \text{N}$, straight down. For the height to stay constant the vertical forces must balance:

$$T\cos 15^\circ = 11.77 \quad\Rightarrow\quad T = \frac{11.77}{0.9659} = 12.19\ \text{N}$$

The horizontal component is unbalanced, so it accelerates the drone:

$$T_x = 12.19 \times \sin 15^\circ = 3.15\ \text{N} \qquad a = \frac{T_x}{m} = \frac{3.15}{1.2} = 2.63\ \text{m/s}^2$$

Tilting cost only 3.5% more thrust, and the flight controller must add it or the drone sinks as it leans. The result $a = g\tan\theta$ does not depend on the mass.

### Worked example: the load on a wall bracket

Two cables pull on a bracket bolted to a wall. Cable 1 pulls with 2.0 kN at $35^\circ$ above the horizontal. Cable 2 pulls with 1.5 kN at $20^\circ$ below the horizontal. Both pull away from the wall. Find the resultant force on the bracket.

Take $x$ horizontal, away from the wall, and $y$ upwards.

| | $x$ component (kN) | $y$ component (kN) |
|---|---|---|
| Cable 1 | $2.0\cos 35^\circ = 1.638$ | $2.0\sin 35^\circ = 1.147$ |
| Cable 2 | $1.5\cos 20^\circ = 1.410$ | $-1.5\sin 20^\circ = -0.513$ |
| Resultant | $3.048$ | $0.634$ |

$$R = \sqrt{3.048^{2} + 0.634^{2}} = 3.11\ \text{kN} \qquad \theta = \tan^{-1}\!\left(\frac{0.634}{3.048}\right) = 11.8^\circ$$

The bolts must resist 3.11 kN at $11.8^\circ$ above the horizontal. That is less than the 3.5 kN you would get by adding the magnitudes, because the cables do not pull in the same direction. A table of components like this one scales to any number of forces.

## Adding forces: resultants and equilibrium

An object that is at rest, or moving at constant velocity, is in **equilibrium**. Newton's first law says that the resultant force on it is then zero:

$$\sum \mathbf{F} = \mathbf{0}$$

A vector is zero only if every component is zero, so this one vector equation is two ordinary equations in a plane and three in space:

$$\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum F_z = 0$$

The method for any equilibrium problem is always the same.

1. Choose the object and draw it alone, with every force acting *on* it shown as an arrow. This is a **free-body diagram**.
2. Choose axes and resolve every force into components.
3. Write one equation per axis and solve.

```figure
caption: A 25 kg stage light hangs from two cables. On the right is the free-body diagram of the ring where they meet: the horizontal components of the two tensions cancel, and their vertical components together equal the weight.
<svg viewBox="0 0 720 400">
  <defs>
    <marker id="lime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="apr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="24" y1="50" x2="320" y2="50" stroke="#eef3e2" stroke-width="4" stroke-linecap="round"/>
  <path d="M40 50L52 36M80 50L92 36M120 50L132 36M160 50L172 36M200 50L212 36M240 50L252 36M280 50L292 36" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <line x1="44.1" y1="50" x2="200" y2="140" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <line x1="275.5" y1="50" x2="200" y2="140" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <line x1="200" y1="140" x2="200" y2="200" stroke="#eef3e2" stroke-width="3"/>
  <circle cx="200" cy="140" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="3"/>
  <path d="M176 200H224L238 250H162Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path class="pulse" d="M170 262L150 300M200 262V304M230 262L250 300" stroke="#e4eeb2" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <text x="200" y="232" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">25 kg</text>
  <path d="M84 50A40 40 0 0 1 78.7 70" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="96" y="76" fill="#a9bfb2" font-size="14">30°</text>
  <path d="M235.5 50A40 40 0 0 0 249.8 80.6" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="206" y="76" fill="#a9bfb2" font-size="14">50°</text>
  <text x="90" y="118" fill="#eef3e2" font-size="14">cable 1</text>
  <text x="252" y="118" fill="#eef3e2" font-size="14">cable 2</text>
  <line x1="352" y1="30" x2="352" y2="380" stroke="#2f6b54" stroke-width="2" stroke-dasharray="4 8"/>
  <line x1="420" y1="215" x2="680" y2="215" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 6"/>
  <line x1="540" y1="215" x2="460.5" y2="169.1" stroke="#e4eeb2" stroke-width="4" marker-end="url(#lime)"/>
  <line x1="540" y1="215" x2="619.5" y2="120.3" stroke="#e4eeb2" stroke-width="4" marker-end="url(#lime)"/>
  <line x1="540" y1="215" x2="540" y2="356" stroke="#f0a173" stroke-width="4" marker-end="url(#apr)"/>
  <line x1="456.8" y1="215" x2="456.8" y2="167" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="623.2" y1="215" x2="623.2" y2="115.9" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <circle cx="540" cy="215" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="3"/>
  <text x="392" y="160" fill="#e4eeb2" font-size="15" font-weight="600">T₁ = 160 N</text>
  <text x="592" y="100" fill="#e4eeb2" font-size="15" font-weight="600">T₂ = 216 N</text>
  <text x="554" y="350" fill="#f0a173" font-size="15" font-weight="600">W = 245 N</text>
  <text x="498" y="236" fill="#a9bfb2" font-size="13" text-anchor="middle">T₁ cos 30°</text>
  <text x="584" y="236" fill="#a9bfb2" font-size="13" text-anchor="middle">T₂ cos 50°</text>
  <text x="446" y="196" fill="#a9bfb2" font-size="13" text-anchor="end">T₁ sin 30°</text>
  <text x="634" y="176" fill="#a9bfb2" font-size="13">T₂ sin 50°</text>
  <text x="540" y="50" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Free-body diagram</text>
</svg>
```

### Worked example: two cables holding a stage light

A stage light of mass 25 kg hangs from a ring. Two cables run from the ring to the ceiling. Cable 1 makes $30^\circ$ with the horizontal and cable 2 makes $50^\circ$. Find the tension in each.

The object is the ring. Three forces act on it: the tensions $T_1$ and $T_2$ along the cables, and the weight of the light, $W = 25 \times 9.81 = 245.3\ \text{N}$, pulling down. Take $x$ to the right and $y$ up.

Horizontal: $-T_1\cos 30^\circ + T_2\cos 50^\circ = 0$

Vertical: $T_1\sin 30^\circ + T_2\sin 50^\circ - 245.3 = 0$

From the first equation, $T_2 = T_1\cos 30^\circ/\cos 50^\circ = 1.347\,T_1$. Substitute into the second:

$$T_1(0.5 + 1.347 \times 0.7660) = 245.3 \quad\Rightarrow\quad T_1 = \frac{245.3}{1.532} = 160.1\ \text{N}$$

$$T_2 = 1.347 \times 160.1 = 215.7\ \text{N}$$

Check: the vertical components are $160.1 \times 0.5 + 215.7 \times 0.7660 = 80.0 + 165.2 = 245.2\ \text{N}$, equal to the weight within rounding. The steeper cable carries more, because it is better placed to pull upwards. And the two tensions add to 376 N, far more than the weight. Much of each cable's effort goes into pulling sideways against the other.

That last point has a sharp consequence. If both cables make the same small angle $\theta$ with the horizontal, then $2T\sin\theta = W$, so

$$T = \frac{W}{2\sin\theta}$$

At $\theta = 5^\circ$ the tension is 5.7 times the weight. As the cables approach horizontal the tension grows without limit. A person of mass 80 kg standing at the middle of a slackline that sags by $5^\circ$ puts 4.5 kN into the line and its anchors, nearly six times their weight. No cable can be pulled perfectly straight under a sideways load.

> [!real] Cable-stayed bridges
> The deck of the Millau Viaduct in southern France, opened in 2004, hangs from fans of steel stays attached to seven masts. The top of the tallest mast is 343 m above the valley floor. Each stay is a tension vector. Its vertical component holds up a length of deck. Its horizontal component squeezes the deck towards the mast, and the stay on the other side of the mast balances it. Designers choose the stay angles as a trade: a steep stay lifts efficiently but needs a tall mast, and a shallow stay needs a much larger tension to give the same lift.

## The dot product

There are two useful ways to multiply vectors. The first gives a scalar.

> [!def] Dot product
> The dot product (or scalar product) of $\mathbf{A}$ and $\mathbf{B}$ is $\mathbf{A}\cdot\mathbf{B} = AB\cos\theta$, where $\theta$ is the angle between them when they are drawn from the same point.

Geometrically, $B\cos\theta$ is the length of the shadow of $\mathbf{B}$ on the line of $\mathbf{A}$. So the dot product is the magnitude of one vector times the **projection** of the other onto it. It measures how much the two vectors point the same way. It is largest when they are parallel, zero when they are perpendicular, and negative when they point more than $90^\circ$ apart.

### The component formula

There is a second way to compute it. Apply the definition to the unit vectors. Each is perpendicular to the other two and has length 1, so

$$\hat{\mathbf{i}}\cdot\hat{\mathbf{i}} = \hat{\mathbf{j}}\cdot\hat{\mathbf{j}} = \hat{\mathbf{k}}\cdot\hat{\mathbf{k}} = 1 \qquad\qquad \hat{\mathbf{i}}\cdot\hat{\mathbf{j}} = \hat{\mathbf{j}}\cdot\hat{\mathbf{k}} = \hat{\mathbf{k}}\cdot\hat{\mathbf{i}} = 0$$

Now multiply out $\mathbf{A}\cdot\mathbf{B} = (A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}})\cdot(B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}})$. There are nine terms. The six that mix different unit vectors vanish and three survive:

$$\mathbf{A}\cdot\mathbf{B} = A_xB_x + A_yB_y + A_zB_z$$

Multiplying out assumed that the dot product distributes over addition. You can confirm the formula independently with the cosine rule. The vectors $\mathbf{A}$, $\mathbf{B}$ and $\mathbf{A} - \mathbf{B}$ form a triangle, so

$$|\mathbf{A} - \mathbf{B}|^{2} = A^{2} + B^{2} - 2AB\cos\theta$$

In components the left side is $(A_x - B_x)^{2} + (A_y - B_y)^{2} + (A_z - B_z)^{2}$, which expands to $A^{2} + B^{2} - 2(A_xB_x + A_yB_y + A_zB_z)$. Comparing the two gives $AB\cos\theta = A_xB_x + A_yB_y + A_zB_z$.

Having two formulas for the same thing is what makes the dot product powerful. Compute it from components, then use the definition to extract geometry.

- **Angle between two vectors:** $\cos\theta = \dfrac{\mathbf{A}\cdot\mathbf{B}}{AB}$.
- **Perpendicular test:** two non-zero vectors are at right angles exactly when $\mathbf{A}\cdot\mathbf{B} = 0$.
- **Component in any direction:** the component of $\mathbf{F}$ along a unit vector $\hat{\mathbf{u}}$ is $\mathbf{F}\cdot\hat{\mathbf{u}}$.
- **Magnitude:** $\mathbf{A}\cdot\mathbf{A} = A^{2}$.

### Work

The most important dot product in engineering is **work**. When a constant force $\mathbf{F}$ acts on an object that moves through a displacement $\mathbf{d}$, the work done by the force is

$$W = \mathbf{F}\cdot\mathbf{d} = Fd\cos\theta$$

Only the part of the force along the motion does work. A winch cable pulling with $\mathbf{F} = (120, 40, 30)\ \text{N}$ on a robot that moves $\mathbf{d} = (4, 0, 1.5)\ \text{m}$ up a ramp does

$$W = 120 \times 4 + 40 \times 0 + 30 \times 1.5 = 525\ \text{J}$$

The 40 N sideways component does nothing, because the robot does not move sideways. Power is the same idea with velocity: $P = \mathbf{F}\cdot\mathbf{v}$. Work and energy are developed fully in [[foundations/energy]].

> [!real] How your phone knows which way up it is
> A phone contains a three-axis accelerometer, a chip a few millimetres across that measures the components of the force needed to support a tiny mass inside it. At rest it reports a vector of magnitude $9.81\ \text{m/s}^2$ along the upward vertical. The phone finds its tilt from the angle between that vector and its own screen axis. If the reading is $(0, 4.9, 8.5)\ \text{m/s}^2$ in the phone's axes, the angle to the screen's $z$ axis is $\cos^{-1}(8.5/9.81) = 30^\circ$. Flight controllers in drones use the same calculation hundreds of times a second; see [[robotics/estimation]].

### Worked example: how much sunlight does a tilted panel catch?

A solar panel of area $1.6\ \text{m}^2$ and efficiency 20% faces due south, tilted $30^\circ$ up from the horizontal. The Sun is $40^\circ$ above the horizon and $30^\circ$ west of south, and its direct beam carries $1000\ \text{W/m}^2$. Find the electrical power. Compare it with the same panel lying flat.

A panel collects the beam in proportion to the cosine of the angle between the beam and the panel's **normal** (the direction perpendicular to its surface). That cosine is a dot product of unit vectors.

Take $x$ east, $y$ north and $z$ up. The normal leans $30^\circ$ from the vertical towards the south:

$$\hat{\mathbf{n}} = (0,\ -\sin 30^\circ,\ \cos 30^\circ) = (0,\ -0.500,\ 0.866)$$

The unit vector pointing at the Sun has a vertical part $\sin 40^\circ = 0.643$ and a horizontal part $\cos 40^\circ = 0.766$, which splits into south and west:

$$\hat{\mathbf{s}} = (-0.766\sin 30^\circ,\ -0.766\cos 30^\circ,\ 0.643) = (-0.383,\ -0.663,\ 0.643)$$

$$\cos\theta = \hat{\mathbf{n}}\cdot\hat{\mathbf{s}} = 0 + (-0.500)(-0.663) + (0.866)(0.643) = 0.888$$

So $\theta = 27.3^\circ$, and the panel catches 88.8% of the beam:

$$P = 1000 \times 1.6 \times 0.20 \times 0.888 = 284\ \text{W}$$

Lying flat, the normal is $(0, 0, 1)$ and the dot product is just $0.643$, giving $206\ \text{W}$. Tilting the panel gains 38%. A tracker that keeps $\hat{\mathbf{n}}$ pointing at the Sun would reach the full 320 W. Array design continues in [[energy/solar-pv]].

## The cross product

The second way to multiply two vectors gives a vector.

> [!def] Cross product
> The cross product (or vector product) $\mathbf{A}\times\mathbf{B}$ is a vector of magnitude $AB\sin\theta$, perpendicular to both $\mathbf{A}$ and $\mathbf{B}$, with its direction given by the right-hand rule.

**The right-hand rule:** point the fingers of your right hand along $\mathbf{A}$ and curl them towards $\mathbf{B}$ through the smaller angle. Your thumb points along $\mathbf{A}\times\mathbf{B}$.

Three properties follow from the definition.

- The magnitude $AB\sin\theta$ is the area of the parallelogram with sides $\mathbf{A}$ and $\mathbf{B}$. Half of it is the area of the triangle.
- Parallel vectors have a zero cross product, because $\sin 0 = 0$. In particular $\mathbf{A}\times\mathbf{A} = \mathbf{0}$.
- Order matters. Swapping the vectors reverses the thumb: $\mathbf{B}\times\mathbf{A} = -\mathbf{A}\times\mathbf{B}$.

For the unit vectors of a right-handed set of axes the rule gives

$$\hat{\mathbf{i}}\times\hat{\mathbf{j}} = \hat{\mathbf{k}} \qquad \hat{\mathbf{j}}\times\hat{\mathbf{k}} = \hat{\mathbf{i}} \qquad \hat{\mathbf{k}}\times\hat{\mathbf{i}} = \hat{\mathbf{j}}$$

with a minus sign if the order is reversed, and zero for any unit vector crossed with itself. Multiply out $(A_x\hat{\mathbf{i}} + A_y\hat{\mathbf{j}} + A_z\hat{\mathbf{k}})\times(B_x\hat{\mathbf{i}} + B_y\hat{\mathbf{j}} + B_z\hat{\mathbf{k}})$ and collect the six terms that survive:

$$\mathbf{A}\times\mathbf{B} = (A_yB_z - A_zB_y)\,\hat{\mathbf{i}} + (A_zB_x - A_xB_z)\,\hat{\mathbf{j}} + (A_xB_y - A_yB_x)\,\hat{\mathbf{k}}$$

Notice the pattern: the $x$ component uses only $y$ and $z$, and the letters cycle $x \to y \to z \to x$. A quick check on any cross product you compute is that the answer must be perpendicular to both inputs, so its dot product with each must be zero.

| | Dot product $\mathbf{A}\cdot\mathbf{B}$ | Cross product $\mathbf{A}\times\mathbf{B}$ |
|---|---|---|
| Result | scalar | vector |
| Size | $AB\cos\theta$ | $AB\sin\theta$ |
| Largest when | parallel | perpendicular |
| Zero when | perpendicular | parallel |
| Swap the order | no change | sign reverses |
| Main uses | work, power, angles, projections | moments, areas, rotation, magnetic force |

## Moments as cross products

A force can do more than push an object along. It can turn it. The turning effect of a force about a point is called its **moment** about that point. When the turning is about the shaft of a motor or a bolt, engineers usually call it **torque**. The unit is the newton metre, N m.

You know the school version: moment equals force times perpendicular distance from the pivot to the line of the force. The vector version is

$$\mathbf{M}_O = \mathbf{r}\times\mathbf{F}$$

where $\mathbf{r}$ is the position vector from the point $O$ to *any* point on the line of action of the force. The magnitude is

$$M_O = rF\sin\theta = F\,(r\sin\theta) = Fd$$

and $d = r\sin\theta$ is exactly the perpendicular distance from $O$ to the line of action, as the figure shows. The direction of $\mathbf{M}_O$ is the axis about which the force tries to turn the object, with the sense given by the right-hand rule: curl your fingers the way the object would turn and your thumb points along $\mathbf{M}_O$.

```figure
caption: An 80 N force acts on a spanner 0.25 m from the bolt, at 60° to the handle. Only the component at right angles to the handle turns the bolt. Equivalently, the full force acts at the perpendicular distance d from the bolt.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="lime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="apr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="grey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <line x1="396" y1="324.8" x2="574" y2="16.5" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="120" y="150" width="380" height="24" rx="12" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="130" cy="162" r="24" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M130 148L142.1 155V169L130 176L117.9 169V155Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <line x1="130" y1="162" x2="400" y2="317.9" stroke="#eef3e2" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>
  <path d="M389.6 311.9L395.6 301.5L406 307.5" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <line x1="490" y1="162" x2="561" y2="39" stroke="#f0a173" stroke-width="4.5" marker-end="url(#apr)"/>
  <line x1="490" y1="162" x2="490" y2="46" stroke="#e4eeb2" stroke-width="3" marker-end="url(#lime)"/>
  <line x1="490" y1="162" x2="558" y2="162" stroke="#a9bfb2" stroke-width="3" marker-end="url(#grey)"/>
  <path d="M520 162A30 30 0 0 0 505 136" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <text x="526" y="146" fill="#eef3e2" font-size="14">60°</text>
  <circle cx="490" cy="162" r="5" fill="#eef3e2"/>
  <text x="578" y="56" fill="#f0a173" font-size="16" font-weight="600">F = 80 N</text>
  <text x="478" y="76" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">F sin 60° = 69.3 N</text>
  <text x="570" y="184" fill="#a9bfb2" font-size="14">F cos 60°: no turning</text>
  <text x="310" y="138" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">r = 0.25 m</text>
  <text x="124" y="214" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">O</text>
  <text x="200" y="306" fill="#eef3e2" font-size="14" text-anchor="middle">d = r sin 60° = 0.217 m</text>
  <text x="586" y="262" fill="#a9bfb2" font-size="14" text-anchor="middle">line of action</text>
  <line x1="530" y1="256" x2="442" y2="256" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M176 134A52 52 0 0 0 102 118" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#lime)"/>
  <text x="60" y="96" fill="#e4eeb2" font-size="15" font-weight="600">M = 17.3 N m</text>
</svg>
```

For the spanner in the figure, $M = rF\sin\theta = 0.25 \times 80 \times \sin 60^\circ = 17.3\ \text{N m}$. You get the same answer two other ways: as the perpendicular component of the force times the full distance, $69.3 \times 0.25$, or as the full force times the perpendicular distance, $80 \times 0.217$. Pushing at right angles to the handle would give the most torque for the effort, $0.25 \times 80 = 20\ \text{N m}$.

### The plane case

If the force and the position vector both lie in the $x$–$y$ plane, their $z$ components are zero and the cross product has only a $z$ component:

$$M_z = xF_y - yF_x$$

A positive $M_z$ is anticlockwise when you look down the $z$ axis at the plane, and a negative one is clockwise. This single formula replaces all the effort of finding perpendicular distances. It also shows a useful result called **Varignon's theorem**: the moment of a force equals the sum of the moments of its components. The term $xF_y$ is the moment of the $y$ component and $-yF_x$ is the moment of the $x$ component.

> [!real] Torque wrenches
> The nuts holding a car wheel must be tight enough not to work loose and not so tight that the studs stretch. Manufacturers specify a torque, about 110 N m for a typical family car. A mechanic sets a torque wrench to that value and it clicks when the moment about the nut reaches it. With a wrench 0.40 m long that takes a force of $110/0.40 = 275\ \text{N}$ at right angles to the handle, about the weight of a 28 kg mass. Doubling the handle length would halve the force. That is all a lever is.

### Worked example: will the servo hold the arm?

A robot arm link is 0.35 m long and pivots on a servo motor at its shoulder. The link has mass 0.25 kg, with its weight acting at its midpoint. It holds a payload of 0.60 kg at its tip. (a) Find the moment about the shoulder when the arm is raised $40^\circ$ above the horizontal. (b) The servo is sold as "25 kg cm". Can it hold the arm horizontal?

(a) Put the origin at the shoulder, $x$ horizontal and $y$ up. The tip is at

$$\mathbf{r}_{\text{tip}} = (0.35\cos 40^\circ,\ 0.35\sin 40^\circ) = (0.2681,\ 0.2250)\ \text{m}$$

and the midpoint is at half of that, $(0.1341,\ 0.1125)\ \text{m}$. The forces are weights, straight down: $\mathbf{F}_{\text{payload}} = (0, -5.886)\ \text{N}$ and $\mathbf{F}_{\text{link}} = (0, -2.453)\ \text{N}$.

Using $M_z = xF_y - yF_x$ with $F_x = 0$ for both:

$$M_z = 0.2681 \times (-5.886) + 0.1341 \times (-2.453) = -1.578 - 0.329 = -1.907\ \text{N m}$$

The minus sign means clockwise: gravity tries to drop the arm. The servo must supply $1.91\ \text{N m}$ anticlockwise. Notice that the height of each point, the $y$ coordinate, never entered. A vertical force has a moment that depends only on how far out it acts horizontally.

(b) When the arm is horizontal the horizontal distances are greatest, 0.35 m and 0.175 m:

$$|M_z| = 0.35 \times 5.886 + 0.175 \times 2.453 = 2.060 + 0.429 = 2.489\ \text{N m}$$

The rating "25 kg cm" means the weight of 25 kg acting at 1 cm: $25 \times 9.81\ \text{N} \times 0.01\ \text{m} = 2.45\ \text{N m}$. That is just below the 2.49 N m needed, so the servo will stall with the arm horizontal. A real design needs a margin of at least 50%: use a stronger servo, a shorter link or a lighter payload. Motor sizing is treated in [[robotics/actuators]].

### Worked example: a guy cable on a mast

A vertical mast 6.0 m tall stands at the origin with the $z$ axis pointing up. A cable runs from the top of the mast, $A = (0, 0, 6)\ \text{m}$, to a ground anchor at $B = (3, -2, 0)\ \text{m}$. The tension in the cable is 900 N. Find the moment of the cable force about the base of the mast.

First write the force as a vector. The cable pulls the top of the mast towards $B$, so its direction is from $A$ to $B$:

$$\mathbf{r}_{AB} = (3 - 0,\ -2 - 0,\ 0 - 6) = (3, -2, -6)\ \text{m} \qquad |\mathbf{r}_{AB}| = \sqrt{9 + 4 + 36} = 7\ \text{m}$$

$$\mathbf{F} = 900 \times \frac{(3, -2, -6)}{7} = (385.7,\ -257.1,\ -771.4)\ \text{N}$$

The position vector from the base to the point where the force acts is $\mathbf{r} = (0, 0, 6)\ \text{m}$. Now the cross product, component by component:

$$M_x = r_yF_z - r_zF_y = 0 - 6 \times (-257.1) = 1543\ \text{N m}$$

$$M_y = r_zF_x - r_xF_z = 6 \times 385.7 - 0 = 2314\ \text{N m}$$

$$M_z = r_xF_y - r_yF_x = 0 - 0 = 0$$

$$\mathbf{M}_O = (1543,\ 2314,\ 0)\ \text{N m} \qquad M_O = \sqrt{1543^{2} + 2314^{2}} = 2781\ \text{N m}$$

Check the answer against physical sense. The vertical component of the force, $-771.4\ \text{N}$, points straight down the mast, through the base, so it has no moment. Only the horizontal part, of size $\sqrt{385.7^{2} + 257.1^{2}} = 463.6\ \text{N}$, bends the mast, and $463.6 \times 6 = 2781\ \text{N m}$. And $M_z = 0$ because the cable does not twist the mast about its own axis. A second cable on the opposite side is needed to cancel this bending.

## Relative velocity

Velocity is always measured relative to something. A passenger walking down the aisle of a train moves at 1 m/s relative to the train and perhaps 40 m/s relative to the track. Both are correct. Engineers write $\mathbf{v}_{A/B}$ for "the velocity of $A$ relative to $B$".

The rule for changing the reference is a vector addition. For an aircraft $P$, the air $A$ and the ground $G$:

$$\mathbf{v}_{P/G} = \mathbf{v}_{P/A} + \mathbf{v}_{A/G}$$

In words: velocity over the ground equals velocity through the air plus the velocity of the air over the ground (the wind). The subscripts chain together, with the inner letter repeated. The same equation rearranged gives the velocity of one moving object as seen from another:

$$\mathbf{v}_{A/B} = \mathbf{v}_A - \mathbf{v}_B$$

Two words keep the directions straight. **Heading** is the direction the vehicle points, the direction of $\mathbf{v}_{P/A}$. **Track** is the direction it actually travels over the ground, the direction of $\mathbf{v}_{P/G}$. With no wind they are the same. In a crosswind they differ by the **crab angle**.

```figure
caption: The wind triangle for a drone that must travel due north in a 5 m/s wind blowing towards the east. It points 24.6° into the wind. Its speed over the ground is the third side of the triangle, less than its airspeed.
<svg viewBox="0 0 720 390">
  <defs>
    <marker id="lime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="apr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="wht" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="grey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <path class="flow" d="M30 150H190" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 210H190" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 270H190" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="34" y="128" fill="#a9bfb2" font-size="14">wind blowing east</text>
  <line x1="650" y1="110" x2="650" y2="52" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#grey)"/>
  <text x="650" y="132" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">N</text>
  <line x1="390" y1="330" x2="390" y2="96" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#lime)"/>
  <line x1="390" y1="330" x2="282.5" y2="95.5" stroke="#eef3e2" stroke-width="4" marker-end="url(#wht)"/>
  <line x1="280" y1="90" x2="382" y2="90" stroke="#f0a173" stroke-width="4" marker-end="url(#apr)"/>
  <path d="M390 270A60 60 0 0 0 365 275.5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="379" y1="271" x2="436" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <text x="442" y="295" fill="#a9bfb2" font-size="14">crab angle 24.6°</text>
  <circle cx="390" cy="330" r="7" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="390" y="362" fill="#eef3e2" font-size="14" text-anchor="middle">start</text>
  <text x="335" y="72" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">wind 5 m/s</text>
  <text x="306" y="196" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">velocity through</text>
  <text x="306" y="216" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">the air 12 m/s</text>
  <text x="306" y="236" fill="#a9bfb2" font-size="14" text-anchor="end">(heading)</text>
  <text x="406" y="196" fill="#e4eeb2" font-size="15" font-weight="600">velocity over the</text>
  <text x="406" y="216" fill="#e4eeb2" font-size="15" font-weight="600">ground 10.9 m/s</text>
  <text x="406" y="236" fill="#a9bfb2" font-size="14">(track)</text>
</svg>
```

### Worked example: flying a drone straight in a crosswind

A delivery drone cruises at 12 m/s through the air. Its target is 2.4 km due north. A steady wind of 5 m/s blows from the west. Find the heading it must hold, its speed over the ground and the flight time.

Take $x$ east and $y$ north. The wind blows towards the east, $\mathbf{v}_{A/G} = (5, 0)\ \text{m/s}$. The ground velocity must point north, $\mathbf{v}_{P/G} = (0, v_g)$. Let the drone head at an angle $\beta$ west of north, so $\mathbf{v}_{P/A} = (-12\sin\beta,\ 12\cos\beta)$.

The vector equation $\mathbf{v}_{P/G} = \mathbf{v}_{P/A} + \mathbf{v}_{A/G}$ gives one equation per axis:

East: $0 = -12\sin\beta + 5 \quad\Rightarrow\quad \sin\beta = \dfrac{5}{12} \quad\Rightarrow\quad \beta = 24.6^\circ$

North: $v_g = 12\cos 24.6^\circ = \sqrt{12^{2} - 5^{2}} = 10.91\ \text{m/s}$

$$t = \frac{2400}{10.91} = 220\ \text{s}$$

In still air the trip takes $2400/12 = 200\ \text{s}$. A pure crosswind neither helps nor hinders directly, yet it costs 10% more time and battery, because part of the drone's airspeed is spent cancelling the drift.

What if the drone simply pointed north? Its ground velocity would be $(5, 12)\ \text{m/s}$: a speed of 13 m/s on a track $\tan^{-1}(5/12) = 22.6^\circ$ east of north. After 200 s it would be level with the target and 1000 m east of it.

There is also a limit. The equation $\sin\beta = w/v$ has no solution if the crosswind $w$ is larger than the airspeed $v$. A drone that is slower than the wind cannot hold its track at all, whatever its heading.

> [!real] Landing sideways
> An airliner approaching at 70 m/s with a crosswind of 15 m/s across the runway must point $\sin^{-1}(15/70) = 12^\circ$ away from the runway direction to stay over the centre line. Just before touchdown the pilot uses the rudder to swing the nose straight, so that the wheels roll in the direction they point. Every airliner type has a maximum crosswind demonstrated in flight tests, typically somewhere around 30 to 40 knots (15 to 20 m/s). Beyond it, crews divert to a runway that faces the wind.

The same triangle governs a boat crossing a river, a swimmer in a current and a robot on a moving conveyor. Replace "air" with whatever medium carries the vehicle.

> [!try] Find the wind with your drone
> Hover a GPS drone, then fly it at a fixed tilt angle in four directions (north, east, south, west) and note the ground speed each time. The differences between opposite directions are twice the wind's components along those axes. Combine the two components into a wind speed and direction, and compare with a weather app.

## Going deeper

### Equilibrium in three dimensions

In space, $\sum\mathbf{F} = \mathbf{0}$ gives three equations, so you can find three unknown forces meeting at a point. The trigonometry of angles in 3D is awkward, but with unit vectors it is routine: write each cable force as an unknown tension times a known unit vector, add the components, and solve.

### Worked example: three cables holding a speaker cluster

A speaker cluster of mass 90 kg hangs from a ring $P$. Three cables run from $P$ to anchor points in the roof. With $P$ as the origin, $x$ east, $y$ north and $z$ up, the anchors are at $A = (2, 3, 6)\ \text{m}$, $B = (-3, 2, 6)\ \text{m}$ and $C = (0, -8, 6)\ \text{m}$. Find the tension in each cable.

Lengths and unit vectors:

$$|\mathbf{r}_A| = \sqrt{4 + 9 + 36} = 7 \qquad |\mathbf{r}_B| = \sqrt{9 + 4 + 36} = 7 \qquad |\mathbf{r}_C| = \sqrt{0 + 64 + 36} = 10$$

$$\hat{\mathbf{u}}_A = \tfrac17(2, 3, 6) \qquad \hat{\mathbf{u}}_B = \tfrac17(-3, 2, 6) \qquad \hat{\mathbf{u}}_C = \tfrac1{10}(0, -8, 6)$$

The weight is $90 \times 9.81 = 882.9\ \text{N}$ downwards. Equilibrium of the ring requires

$$T_A\hat{\mathbf{u}}_A + T_B\hat{\mathbf{u}}_B + T_C\hat{\mathbf{u}}_C + (0, 0, -882.9) = \mathbf{0}$$

The fractions are easier to handle if we define $a = T_A/7$, $b = T_B/7$ and $c = T_C/10$. These are tensions per metre of cable. The three component equations are then

- $x$: $2a - 3b = 0$
- $y$: $3a + 2b - 8c = 0$
- $z$: $6a + 6b + 6c = 882.9$

From the $x$ equation, $b = \tfrac23 a$. Put this into the $y$ equation: $3a + \tfrac43 a = 8c$, so $c = \tfrac{13}{24}a$. Put both into the $z$ equation:

$$6a\left(1 + \tfrac23 + \tfrac{13}{24}\right) = 882.9 \quad\Rightarrow\quad 13.25\,a = 882.9 \quad\Rightarrow\quad a = 66.63\ \text{N/m}$$

Then $b = 44.42\ \text{N/m}$ and $c = 36.09\ \text{N/m}$. Multiply by the lengths:

$$T_A = 7 \times 66.63 = 466\ \text{N} \qquad T_B = 7 \times 44.42 = 311\ \text{N} \qquad T_C = 10 \times 36.09 = 361\ \text{N}$$

Check the vertical balance: $466 \times \tfrac67 + 311 \times \tfrac67 + 361 \times \tfrac6{10} = 399.8 + 266.5 + 216.6 = 882.9\ \text{N}$. All three tensions are positive, as they must be, because a cable can only pull. If a solution ever gives a negative tension, that cable would be slack and the arrangement cannot hold the load as drawn. The tensions add to 1138 N, 29% more than the weight, the price of the cables not being vertical.

### The moment about an axis

A door can only turn about its hinge line, and a wheel about its axle. What matters then is not the whole moment vector but its component along that axis. If $\hat{\mathbf{u}}$ is a unit vector along the axis and $O$ is any point on it, the moment about the axis is

$$M_{\text{axis}} = \hat{\mathbf{u}}\cdot(\mathbf{r}\times\mathbf{F})$$

This combination of a dot and a cross product is called the **scalar triple product**. It uses both products in their natural roles: the cross product builds the moment, and the dot product projects it onto the direction you care about. In the mast example, the moment about the $x$ axis is $\hat{\mathbf{i}}\cdot\mathbf{M}_O = 1543\ \text{N m}$, and the moment about the mast's own axis is zero.

The magnitude of the scalar triple product of three vectors is also the volume of the box (parallelepiped) they define, which is zero exactly when the three vectors lie in one plane.

### Where vectors go next

Velocity and acceleration are vectors that change with time, and differentiating them component by component gives the kinematics of [[foundations/newton]]. Moments and equilibrium of whole bodies, rather than single points, are the subject of [[foundations/rotation]] and [[mechanical/statics]]. The force in every bar of a bridge follows from resolving at each joint, as in [[civil/trusses]]. And when a robot arm has several joints, the components of a vector must be converted from one rotated set of axes to another, which is done with rotation matrices in [[robotics/kinematics]].

One caution for later. Forces, velocities and moments add as vectors. Large rotations do not: turning a book $90^\circ$ about one axis and then $90^\circ$ about another gives a different result if you swap the order. Angular velocity is a true vector. A finite rotation is not.

## Explore it

```lab
title: The wind triangle
intro: A drone must follow a straight track over the ground. Set its airspeed and the wind, and see the heading correction and ground speed it gets.
var va = 12 | 8..30 step 0.5 | Airspeed | m/s
var w = 5 | 0..7 step 0.5 | Wind speed | m/s
var beta = 90 | 0..180 step 5 | Angle between track and where the wind comes from | degrees
var d = 2.4 | 0.5..10 step 0.1 | Distance to fly | km
out crab = deg(asin(w*sin(rad(beta))/va)) | Crab angle into the wind | degrees
out vg = va*cos(asin(w*sin(rad(beta))/va)) - w*cos(rad(beta)) | Ground speed | m/s
out t = d*1000/vg | Flight time | s
out extra = (va/vg - 1)*100 | Extra time compared with still air | %
plot vg vs beta | Ground speed against wind direction
line still = va | Speed in still air
try: An angle of 0 is a headwind, 90 a pure crosswind and 180 a tailwind. Predict, then check, the angle at which the ground speed equals the still-air speed. It is not 90 degrees: explain why using the wind triangle. Then fly the same route out and back (angle 30, then 150). Is the total time the same as with no wind?
```

## Formulas to know

- $F_x = F\cos\theta,\quad F_y = F\sin\theta$ :: components of a vector at angle $\theta$ to the $x$ axis
- $F = \sqrt{F_x^{2} + F_y^{2} + F_z^{2}}$ :: magnitude of a vector from its components
- $\hat{\mathbf{u}} = \dfrac{\mathbf{A}}{A}$ :: unit vector in the direction of $\mathbf{A}$; multiply by a tension to get a cable force
- $\sum\mathbf{F} = \mathbf{0}$ :: equilibrium: the components of all the forces sum to zero along every axis
- $\mathbf{A}\cdot\mathbf{B} = AB\cos\theta = A_xB_x + A_yB_y + A_zB_z$ :: dot product, used for angles, projections, work and power
- $W = \mathbf{F}\cdot\mathbf{d}$ :: work done by a constant force over a displacement
- $\mathbf{A}\times\mathbf{B} = (A_yB_z - A_zB_y,\ A_zB_x - A_xB_z,\ A_xB_y - A_yB_x)$ :: cross product, perpendicular to both vectors, of size $AB\sin\theta$
- $\mathbf{M}_O = \mathbf{r}\times\mathbf{F}$ :: moment of a force about a point $O$
- $M_z = xF_y - yF_x$ :: moment in a plane; positive is anticlockwise
- $\mathbf{v}_{P/G} = \mathbf{v}_{P/A} + \mathbf{v}_{A/G}$ :: ground velocity equals velocity through the air plus wind
- $T = \dfrac{W}{2\sin\theta}$ :: tension in each of two equal cables at angle $\theta$ to the horizontal carrying a weight $W$

## Watch out

- Do not add magnitudes. Forces of 30 N and 40 N at right angles give 50 N, not 70 N.
- Cosine goes with the component next to the angle. If the angle is measured from the vertical, the vertical component takes the cosine.
- The inverse tangent cannot tell opposite quadrants apart. Sketch the vector and add $180^\circ$ when the $x$ component is negative.
- The order matters in a cross product. $\mathbf{r}\times\mathbf{F}$ is the moment. $\mathbf{F}\times\mathbf{r}$ is its negative.
- In $\mathbf{M} = \mathbf{r}\times\mathbf{F}$, the vector $\mathbf{r}$ runs from the pivot to the force, not the other way round.
- Wind direction is named for where the wind comes from. A west wind blows towards the east.
- Heading is not track. The nose points along the velocity through the air, and the path over the ground is the vector sum with the wind.
- A dot product is a number and a cross product is a vector. An answer of the wrong type means the wrong product.

## Check yourself

1. [mcq] Which of these is a vector quantity?
   - ( ) energy
   - ( ) mass
   - (x) momentum
   - ( ) temperature
   > Momentum is mass times velocity and has a direction. Energy, mass and temperature are scalars.
2. [mcq] A 30 N force and a 40 N force act on the same object. Which resultant is impossible?
   - ( ) 10 N
   - ( ) 50 N
   - ( ) 70 N
   - (x) 80 N
   > The resultant lies between $40 - 30 = 10\ \text{N}$ (opposite) and $40 + 30 = 70\ \text{N}$ (same direction). 80 N cannot be reached.
3. [mcq] A force $F$ acts at an angle $\theta$ measured from the vertical. Its horizontal component is
   - ( ) $F\cos\theta$
   - (x) $F\sin\theta$
   - ( ) $F\tan\theta$
   - ( ) $F/\cos\theta$
   > The vertical component is next to the angle, so it takes the cosine. The horizontal component is opposite the angle and takes the sine.
4. [mcq] The dot product of two non-zero vectors is zero. The vectors are
   - ( ) parallel
   - (x) perpendicular
   - ( ) equal in magnitude
   - ( ) opposite in direction
   > $\mathbf{A}\cdot\mathbf{B} = AB\cos\theta$ is zero when $\cos\theta = 0$, that is $\theta = 90^\circ$.
5. [mcq] In right-handed axes, what is $\hat{\mathbf{j}}\times\hat{\mathbf{i}}$?
   - ( ) $\hat{\mathbf{k}}$
   - (x) $-\hat{\mathbf{k}}$
   - ( ) $0$
   - ( ) $1$
   > $\hat{\mathbf{i}}\times\hat{\mathbf{j}} = \hat{\mathbf{k}}$, and reversing the order reverses the sign.
6. [mcq] You push on a spanner with a fixed force. The torque on the nut is greatest when the force is
   - ( ) along the handle, towards the nut
   - ( ) at $45^\circ$ to the handle
   - (x) at right angles to the handle
   - ( ) along the handle, away from the nut
   > $M = rF\sin\theta$ is largest when $\sin\theta = 1$. A force along the handle passes through the nut and has no moment.
7. [mcq] Two equal cables hold up a sign. As the cables are made closer to horizontal, the tension in each
   - ( ) falls towards half the weight
   - ( ) stays equal to half the weight
   - (x) rises without limit
   - ( ) rises until it equals the weight, then stops
   > $T = W/(2\sin\theta)$. As $\theta \to 0$, $\sin\theta \to 0$ and the tension grows without limit.
8. [mcq] A boat's engine drives it at 3 m/s through the water. The river flows at 4 m/s. The boat wants to reach the point directly opposite on the far bank. It
   - ( ) must point $53^\circ$ upstream
   - ( ) must point $37^\circ$ upstream
   - ( ) must point straight across
   - (x) cannot do it on any heading
   > It would need $\sin\beta = 4/3$, which is impossible. A boat slower than the current is always carried downstream.
9. [num] A force has components $(3, -4, 12)\ \text{kN}$. Find its magnitude in kN.
   = 13 ± 0.1 kN | calc: sqrt(3^2+4^2+12^2)
   > $F = \sqrt{9 + 16 + 144} = \sqrt{169} = 13\ \text{kN}$.
10. [num] A crate of mass 40 kg rests on a ramp inclined at $20^\circ$. Find the component of its weight acting down the slope, in newtons. Take $g = 9.81\ \text{m/s}^2$.
   = 134 ± 1.5 N | calc: 40*9.81*sin(rad(20))
   > The weight is $392.4\ \text{N}$ straight down. The slope makes $20^\circ$ with the horizontal, so the weight makes $20^\circ$ with the normal to the slope. The component along the slope is $392.4\sin 20^\circ = 134\ \text{N}$.
11. [num] A lamp of mass 12 kg hangs from the midpoint of a cable. Each half of the cable makes $25^\circ$ with the horizontal. Find the tension in the cable, in newtons.
   = 139 ± 1.5 N | calc: 12*9.81/(2*sin(rad(25)))
   > Vertical equilibrium: $2T\sin 25^\circ = 12 \times 9.81 = 117.7\ \text{N}$, so $T = 117.7/(2 \times 0.4226) = 139\ \text{N}$.
12. [num] A cable pulls a cart with force $\mathbf{F} = (30, -10, 5)\ \text{N}$ while the cart moves through $\mathbf{d} = (6, 2, -4)\ \text{m}$. Find the work done by the cable, in joules.
   = 140 ± 1 J | calc: 30*6+(-10)*2+5*(-4)
   > $W = \mathbf{F}\cdot\mathbf{d} = 180 - 20 - 20 = 140\ \text{J}$.
13. [num] A door is 0.80 m wide. You push on its outer edge with 25 N, at $40^\circ$ to the plane of the door. Find the moment about the hinge line, in N m.
   = 12.9 ± 0.15 N m | calc: 0.8*25*sin(rad(40))
   > $M = rF\sin\theta = 0.80 \times 25 \times \sin 40^\circ = 12.9\ \text{N m}$. Only the component at right angles to the door, $25\sin 40^\circ = 16.1\ \text{N}$, turns it.
14. [num] A force $\mathbf{F} = (-20, 50)\ \text{N}$ acts at the point $(0.40, 0.30)\ \text{m}$. Find its moment about the origin in N m, taking anticlockwise as positive.
   = 26 ± 0.3 N m | calc: 0.4*50-0.3*(-20)
   > $M_z = xF_y - yF_x = 0.40 \times 50 - 0.30 \times (-20) = 20 + 6 = 26\ \text{N m}$, anticlockwise. Both components turn the same way.
15. [num] A boat that moves at 3.0 m/s through the water must cross a river 90 m wide to the point directly opposite. The river flows at 1.2 m/s. How long does the crossing take, in seconds?
   = 32.7 ± 0.4 s | calc: 90/sqrt(3^2-1.2^2)
   > The boat points upstream at $\sin^{-1}(1.2/3.0) = 23.6^\circ$. Its speed straight across is $\sqrt{3.0^{2} - 1.2^{2}} = 2.75\ \text{m/s}$, so $t = 90/2.75 = 32.7\ \text{s}$.
16. [num] A wind load on a bridge is $\mathbf{F} = (300, -120, 40)\ \text{N}$. A diagonal brace points along $(2, 2, 1)$. Find the component of the wind load along the brace, in newtons.
   = 133 ± 1.5 N | calc: (300*2-120*2+40*1)/3
   > The unit vector along the brace is $(2, 2, 1)/3$, since $\sqrt{4 + 4 + 1} = 3$. The component is $\mathbf{F}\cdot\hat{\mathbf{u}} = (600 - 240 + 40)/3 = 133\ \text{N}$.
17. [num] A triangular solar sail panel has corners at $(0, 0, 0)$, $(1.2, 0, 0.3)$ and $(0.4, 0.9, 0)$ metres. Find its area in $\text{m}^2$.
   = 0.560 ± 0.006 m² | calc: 0.5*sqrt((0*0-0.3*0.9)^2+(0.3*0.4-1.2*0)^2+(1.2*0.9-0*0.4)^2)
   > Two edges from the origin are $\mathbf{A} = (1.2, 0, 0.3)$ and $\mathbf{B} = (0.4, 0.9, 0)$. $\mathbf{A}\times\mathbf{B} = (0 - 0.27,\ 0.12 - 0,\ 1.08 - 0) = (-0.27, 0.12, 1.08)$, with magnitude $1.120$. The triangle is half the parallelogram: $0.560\ \text{m}^2$.
18. [num] A quadcopter of mass 1.5 kg must accelerate horizontally at $4.0\ \text{m/s}^2$ while holding its height. Find the total thrust it needs, in newtons. Take $g = 9.81\ \text{m/s}^2$ and ignore drag.
   = 15.9 ± 0.2 N | calc: 1.5*sqrt(4^2+9.81^2)
   > The thrust needs a vertical component $mg = 14.72\ \text{N}$ and a horizontal component $ma = 6.0\ \text{N}$. $T = \sqrt{14.72^{2} + 6.0^{2}} = 15.9\ \text{N}$, at a tilt of $\tan^{-1}(4.0/9.81) = 22.2^\circ$.
19. [num] A drone with an airspeed of 15 m/s must fly a track due north for 3.0 km. The wind is 8.0 m/s, coming from $40^\circ$ east of north. Find the flight time in seconds.
   = 377 ± 4 s | calc: 3000/(15*cos(asin(8*sin(rad(40))/15))-8*cos(rad(40)))
   > The wind has a crosswind part $8\sin 40^\circ = 5.14\ \text{m/s}$ and a headwind part $8\cos 40^\circ = 6.13\ \text{m/s}$. The crab angle is $\sin^{-1}(5.14/15) = 20.0^\circ$. Ground speed $= 15\cos 20.0^\circ - 6.13 = 14.09 - 6.13 = 7.96\ \text{m/s}$. Time $= 3000/7.96 = 377\ \text{s}$, nearly twice the 200 s of still air.
20. [num] A cable runs from the top of a 12 m tower at $A = (0, 0, 12)\ \text{m}$ to the ground at $B = (4, -3, 0)\ \text{m}$ and carries a tension of 1400 N. Find the magnitude of its moment about the base of the tower, in N m.
   = 6460 ± 60 N m | calc: 12*1400*5/13
   > $\mathbf{r}_{AB} = (4, -3, -12)$, of length 13 m, so $\mathbf{F} = 1400(4, -3, -12)/13 = (430.8, -323.1, -1292.3)\ \text{N}$. With $\mathbf{r} = (0, 0, 12)$: $\mathbf{M} = (12 \times 323.1,\ 12 \times 430.8,\ 0) = (3877, 5169, 0)\ \text{N m}$, of magnitude 6460 N m. Shortcut: the horizontal part of the force is $1400 \times 5/13 = 538.5\ \text{N}$ and it acts 12 m above the base.
21. [num] A load hangs from two cables that make $20^\circ$ and $35^\circ$ with the horizontal. Each cable is rated for a maximum tension of 2.0 kN. Find the largest mass that can be hung, in kg. Take $g = 9.81\ \text{m/s}^2$.
   = 178 ± 2 kg | calc: 2000/(cos(rad(20))/sin(rad(55)))/9.81
   > Solving the two equilibrium equations for a weight $W$ gives $T_{20} = W\cos 35^\circ/\sin 55^\circ = W$ and $T_{35} = W\cos 20^\circ/\sin 55^\circ = 1.147W$. The steeper cable reaches its limit first: $1.147W = 2000\ \text{N}$, so $W = 1743\ \text{N}$ and $m = 1743/9.81 = 178\ \text{kg}$.
22. [num] Ship A is at the origin moving east at 6.0 m/s. Ship B is at $(3000, -2000)\ \text{m}$ moving north at 5.0 m/s. If neither changes course, how close do they come? Answer in metres.
   = 384 ± 4 m | calc: abs(3000*5-(-2000)*(-6))/sqrt(6^2+5^2)
   > Work in A's frame. The velocity of B relative to A is $\mathbf{v} = (0, 5) - (6, 0) = (-6, 5)\ \text{m/s}$, and B starts at $\mathbf{r} = (3000, -2000)$. B moves along a straight line in this frame, and the closest approach is the perpendicular distance from A to that line: $d = |\mathbf{r}\times\mathbf{v}|/|\mathbf{v}| = |3000 \times 5 - (-2000)(-6)|/\sqrt{61} = 3000/7.81 = 384\ \text{m}$. This is the calculation a collision-avoidance system performs.
23. [open] A zip line is to be strung between two trees. A friend says: "Pull the cable really tight so it is perfectly straight, then it will be strongest." Use vectors to explain why this is wrong and what a sensible design does instead.
   > At the rider's position the cable's two tensions must have vertical components that add up to the rider's weight: $2T\sin\theta \approx W$, so $T = W/(2\sin\theta)$. If the cable were straight, $\theta = 0$, the tension would have no vertical component and could not support any weight, so the required tension tends to infinity. In practice the cable stretches and sags until it can carry the load, but a small sag angle still means a tension many times the rider's weight (about 5.7 times at $5^\circ$), which loads the cable and both anchors. A sensible design allows a definite sag (a few percent of the span), calculates the tension at that angle with the heaviest rider, and chooses a cable and anchors rated for several times that value. Dynamic loads from bouncing make the margin more important.
24. [open] A servo at the shoulder of a robot arm must hold a load at the end of a link of length $L$. Derive an expression for the holding torque as a function of the link's angle above the horizontal, state where it is largest, and explain how a designer could reduce the largest torque without changing the payload.
   > With the origin at the shoulder, the tip is at $(L\cos\phi, L\sin\phi)$ and the load is $(0, -mg)$. $M_z = xF_y - yF_x = -mgL\cos\phi$. The servo must supply $mgL\cos\phi$ in the opposite sense. This is largest, $mgL$, when $\phi = 0$ (arm horizontal) and zero when the arm is vertical, because the weight's line of action then passes through the pivot. Include the link's own weight acting at its centre: $(m + \tfrac12 m_{\text{link}})gL\cos\phi$ for a uniform link. To reduce the peak: shorten the link; make the link lighter; add a counterweight or spring on the other side of the pivot so that its moment opposes the load's; mount heavy motors for outer joints close to the shoulder; or use a gearbox to trade speed for torque.

## Key terms

- **Scalar**: a quantity with magnitude only, such as mass or energy.
- **Vector**: a quantity with magnitude and direction, such as force or velocity.
- **Component**: the part of a vector along a chosen axis.
- **Unit vector**: a vector of magnitude 1 used to give a direction, such as $\hat{\mathbf{i}}$, $\hat{\mathbf{j}}$ and $\hat{\mathbf{k}}$ along the axes.
- **Resultant**: the single vector equal to the sum of several vectors.
- **Equilibrium**: the state in which the resultant force on an object is zero, so that it stays at rest or moves at constant velocity.
- **Free-body diagram**: a drawing of one object alone with every force acting on it shown as an arrow.
- **Dot product**: $\mathbf{A}\cdot\mathbf{B} = AB\cos\theta$, a scalar measuring how far two vectors point the same way.
- **Cross product**: $\mathbf{A}\times\mathbf{B}$, a vector of size $AB\sin\theta$ perpendicular to both.
- **Moment**: the turning effect of a force about a point, $\mathbf{r}\times\mathbf{F}$; called torque when it acts about a shaft.
- **Line of action**: the infinite straight line along which a force acts.
- **Relative velocity**: the velocity of one object as measured from another, $\mathbf{v}_{A/B} = \mathbf{v}_A - \mathbf{v}_B$.
- **Heading**: the direction a vehicle points, the direction of its velocity through the air or water.
- **Track**: the direction of a vehicle's velocity over the ground.
