---
id: loads
title: Loads, supports and load paths
stage: Loads and equilibrium
minutes: 75
summary: Estimate the dead, live, wind and seismic loads on a structure, trace them to the ground, find the support reactions, and decide whether the structure is stable and determinate.
real: Why one changed connection brought down the Hyatt Regency walkways
keywords: loads, dead load, live load, imposed load, wind load, snow load, earthquake, seismic, distributed load, udl, reaction, support reaction, pin support, roller, fixed support, free body diagram, load path, tributary area, statically determinate, indeterminate, stability, load factor, safety factor, limit state, how much weight can it hold, will my shelf hold, how strong does it need to be, tipping over, overturning, will it fall over
builds: paper bridge, popsicle-stick bridge, treehouse, shelf, bookcase, shed, tower, deck, skate ramp, loft bed, pergola, swing set, garden wall, sign post, dam model
prereq: none
---

## First look

Every structure has one job: to take forces that act on it and deliver them safely to the ground. A bookshelf does it for a row of books. A stadium roof does it for its own steel, a metre of snow and a winter gale. Before an engineer chooses a single beam, two questions must be answered. What forces will act? And by what route will each one travel to the ground?

In this lesson you will learn to estimate the loads on a structure, turn spread-out loads into forces you can calculate with, find the reactions at the supports, and test whether a structure is stable and whether statics alone can solve it. You will finish by applying load factors, the margins that design codes use to keep the chance of failure very small. Everything else in this course starts from these skills.

## What a structure has to carry

Engineers call anything that causes forces in a structure an **action** or a **load**. Loads are sorted by how they behave in time, because that decides how well we can predict them.

- **Dead loads** (permanent actions, symbol $G$) are always there: the weight of the structure itself and of everything fixed to it, such as floor finishes, ceilings, pipes and cladding. They are found from volumes and unit weights, so they are known quite accurately.
- **Live loads** or **imposed loads** (variable actions, $Q$) come and go: people, furniture, vehicles, stored goods. Nobody can know them exactly, so codes give values that are rarely exceeded.
- **Environmental loads** come from nature: snow, wind, earthquakes, temperature changes, water and soil pressure.
- **Accidental loads** are rare events such as vehicle impact, fire or explosion.

The **unit weight** $\gamma$ of a material is its weight per unit volume, $\gamma = \rho g$, where $\rho$ is density and $g = 9.81\ \text{m/s}^2$. Structural engineers work in kilonewtons (kN) and metres, so unit weights are in $\text{kN/m}^3$ and floor loads are in $\text{kN/m}^2$, which is the same as kilopascals (kPa). One kilonewton is roughly the weight of a 100 kg mass.

| Material | Unit weight ($\text{kN/m}^3$) |
|---|---|
| Softwood timber | about 5 |
| Water | 9.81 |
| Brickwork | about 18 to 20 |
| Soil (moist) | about 18 to 20 |
| Reinforced concrete | 25 |
| Steel | 77 |

Typical imposed loads from European and American codes are about 1.5 kPa for the floors of houses, 2.5 to 3 kPa for offices and classrooms, and 5 kPa for places where a crowd can gather. A dense crowd really can reach 5 kPa: that is five 100 kg people on every square metre.

A slab of thickness $t$ has a dead load per unit area of $\gamma t$. A 200 mm reinforced concrete slab weighs $25 \times 0.2 = 5\ \text{kPa}$. Notice that this is larger than the office load it is built to carry. In most concrete buildings and almost all long bridges, the structure mainly carries itself.

> [!real] Sampoong Department Store, Seoul, 1995
> The building was designed as offices and converted to a department store during construction. A fifth floor of restaurants with heavy heated concrete floors was added, columns were made thinner than designed, and large air-conditioning units were placed on the roof and later dragged across it. The extra dead load overstressed the slab around the columns. On 29 June 1995 the slabs punched through and the building collapsed in seconds, killing 502 people. The loads had changed, but the structure had not.

## Load paths and tributary areas

A **load path** is the chain of members a force passes through on its way to the ground. In a typical building the chain is: slab, beams, columns, foundations, soil. Each link receives load from the one before, and each must be strong enough. A structure is only as strong as the weakest link on its load path.

To find how much load each member receives, we use the idea of a **tributary area**: the part of the floor whose load flows to that member. A slab that spans one way between parallel beams hands half of each panel to the beam on either side. So a beam with neighbours at spacing $s$ on both sides carries a strip of floor of width $s$, called the tributary width. A floor pressure $p$ (in kPa) then becomes a load per unit length on the beam:

$$w = p\,s$$

with $w$ in kN/m. In the same way, an interior column collects the floor area that reaches halfway to each neighbouring column.

```figure
caption: Plan of a floor. Each beam carries a strip of slab reaching halfway to its neighbours, and each column collects a rectangle of floor.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="d1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <rect x="90" y="105" width="180" height="90" fill="#4f9a6e" opacity="0.55"/>
  <rect x="90" y="105" width="180" height="90" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <rect x="360" y="195" width="180" height="90" fill="#2f6b54" opacity="0.8"/>
  <rect x="360" y="195" width="180" height="90" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <g stroke="#eef3e2" stroke-width="3" stroke-linecap="round">
    <line x1="90" y1="60" x2="630" y2="60"/>
    <line x1="90" y1="150" x2="630" y2="150"/>
    <line x1="90" y1="240" x2="630" y2="240"/>
    <line x1="90" y1="330" x2="630" y2="330"/>
  </g>
  <g fill="#eef3e2">
    <rect x="83" y="53" width="14" height="14"/><rect x="263" y="53" width="14" height="14"/><rect x="443" y="53" width="14" height="14"/><rect x="623" y="53" width="14" height="14"/>
    <rect x="83" y="143" width="14" height="14"/><rect x="263" y="143" width="14" height="14"/><rect x="443" y="143" width="14" height="14"/><rect x="623" y="143" width="14" height="14"/>
    <rect x="83" y="233" width="14" height="14"/><rect x="263" y="233" width="14" height="14"/><rect x="443" y="233" width="14" height="14"/><rect x="623" y="233" width="14" height="14"/>
    <rect x="83" y="323" width="14" height="14"/><rect x="263" y="323" width="14" height="14"/><rect x="443" y="323" width="14" height="14"/><rect x="623" y="323" width="14" height="14"/>
  </g>
  <text x="180" y="132" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Beam's strip</text>
  <text x="180" y="180" fill="#eef3e2" font-size="14" text-anchor="middle">4 m wide, 8 m long</text>
  <text x="450" y="222" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Column's area</text>
  <text x="450" y="272" fill="#eef3e2" font-size="14" text-anchor="middle">4 m by 8 m</text>
  <line x1="96" y1="32" x2="264" y2="32" stroke="#a9bfb2" stroke-width="2" marker-start="url(#d1)" marker-end="url(#d1)"/>
  <text x="180" y="24" fill="#a9bfb2" font-size="14" text-anchor="middle">8 m</text>
  <line x1="56" y1="66" x2="56" y2="144" stroke="#a9bfb2" stroke-width="2" marker-start="url(#d1)" marker-end="url(#d1)"/>
  <text x="30" y="110" fill="#a9bfb2" font-size="14" text-anchor="middle">4 m</text>
  <line x1="585" y1="72" x2="585" y2="138" stroke="#a9bfb2" stroke-width="2" marker-start="url(#d1)" marker-end="url(#d1)"/>
  <text x="572" y="110" fill="#a9bfb2" font-size="14" text-anchor="end">slab spans</text>
  <text x="360" y="360" fill="#a9bfb2" font-size="14" text-anchor="middle">Lines are beams, squares are columns</text>
</svg>
```

### Worked example: from floor pressure to column load

An office floor is a 200 mm reinforced concrete slab spanning one way between steel beams 4 m apart. The beams span 8 m between columns. Finishes and services add 1.5 kPa, the beam weighs 1.0 kN/m, and the imposed load is 3.0 kPa. Find the dead and imposed loads on an interior beam, its end reactions, and the load at the base of an interior column that supports five identical floors.

Slab dead load: $25 \times 0.2 = 5.0\ \text{kPa}$. Total dead pressure: $5.0 + 1.5 = 6.5\ \text{kPa}$.

Beam line loads, with tributary width 4 m:

$$g = 6.5 \times 4 + 1.0 = 27\ \text{kN/m}, \qquad q = 3.0 \times 4 = 12\ \text{kN/m}$$

The beam is symmetrical, so each end reaction is half the total load: $27 \times 8 / 2 = 108\ \text{kN}$ dead and $12 \times 8 / 2 = 48\ \text{kN}$ imposed.

An interior column receives one such reaction from the beam on each side, so each floor adds $216\ \text{kN}$ dead and $96\ \text{kN}$ imposed. You get the same numbers from the column's tributary area of $4 \times 8 = 32\ \text{m}^2$: dead $6.5 \times 32 + 1.0 \times 8 = 216\ \text{kN}$, imposed $3.0 \times 32 = 96\ \text{kN}$. Two routes to one answer is a good check.

Five floors give $G = 1080\ \text{kN}$ and $Q = 480\ \text{kN}$ at the base, before the column's own weight. The ground under that one column must carry the weight of about 160 tonnes.

> [!real] The Hyatt Regency walkways, Kansas City, 1981
> Two walkways hung one above the other from the roof on steel rods. In the original design each rod ran continuously through the upper walkway down to the lower one, so the nut under the upper walkway's box beam carried only the upper walkway. To make construction easier the single rod was replaced by two: one from the roof to the upper beam, and a second from the upper beam down to the lower walkway. Now the upper beam's connection carried both walkways, twice the intended load. On 17 July 1981 the connection tore through during a dance and 114 people died. Nobody had redrawn the load path.

## Distributed loads and their resultants

Most real loads are spread out. A **distributed load** on a beam is described by its intensity $w(x)$, the force per unit length at position $x$, in N/m or kN/m. A uniformly distributed load (UDL) has constant $w$.

To find support reactions, a distributed load can be replaced by a single **resultant** force that has the same total force and the same moment about every point. Consider a thin slice of load of width $\mathrm{d}x$ at position $x$. It exerts a force $w(x)\,\mathrm{d}x$ and a moment $x\,w(x)\,\mathrm{d}x$ about the origin. Adding the slices over the loaded length from $a$ to $b$:

$$W = \int_a^b w(x)\,\mathrm{d}x, \qquad \bar{x} = \frac{1}{W}\int_a^b x\,w(x)\,\mathrm{d}x$$

The resultant $W$ is the area under the load diagram, and it acts through the centroid $\bar{x}$ of that area. This is the centroid integral you met in [[foundations/integrals]]. Two cases cover most problems:

- A uniform load $w$ over length $L$ has resultant $wL$ at the middle of the loaded length.
- A triangular load rising from zero to $w_0$ over length $L$ has resultant $\tfrac{1}{2}w_0 L$ acting $\tfrac{2}{3}L$ from the zero end.

> [!watch] The resultant is for reactions only
> Replacing a distributed load by its resultant gives the correct support reactions, because reactions depend only on total force and total moment. It does not give the correct forces inside the beam. A UDL and a single central force of the same total bend a beam by different amounts, as you will see in [[civil/beams]].

### Worked example: a trapezoidal load

Drifted snow loads a 6 m roof beam with an intensity that rises linearly from 4 kN/m at the left end to 10 kN/m at the right end. Find the resultant and where it acts.

Split the trapezium into a rectangle of height 4 kN/m and a triangle of height 6 kN/m.

- Rectangle: $4 \times 6 = 24\ \text{kN}$ acting at $x = 3\ \text{m}$.
- Triangle: $\tfrac{1}{2} \times 6 \times 6 = 18\ \text{kN}$ acting at $x = \tfrac{2}{3} \times 6 = 4\ \text{m}$.

Total: $W = 42\ \text{kN}$. Taking moments about the left end,

$$\bar{x} = \frac{24 \times 3 + 18 \times 4}{42} = \frac{144}{42} = 3.43\ \text{m}$$

Check by integration with $w(x) = 4 + x$: $\int_0^6 (4+x)\,\mathrm{d}x = 24 + 18 = 42$, and $\int_0^6 x(4+x)\,\mathrm{d}x = 72 + 72 = 144$. The same.

## Wind and earthquake loads

### Wind

Moving air that is brought to rest exerts the **dynamic pressure**

$$q = \tfrac{1}{2}\rho v^{2}$$

where $\rho \approx 1.225\ \text{kg/m}^3$ is the density of air and $v$ is the wind speed. The force on a surface of area $A$ is

$$F = q\,C_f\,A$$

where $C_f$ is a **force coefficient** with no unit, measured in wind tunnels. It depends on shape: about 1.2 to 1.3 for the combined push and suction on a rectangular building, about 1.8 for a free-standing signboard. Because of the square, a 40 m/s storm gust pushes four times as hard as a 20 m/s breeze. Wind also sucks: on roofs and on the downwind face the pressure is below atmospheric, so light roofs must be held down, not just held up.

Wind speed increases with height above the ground and over open country, so codes give a design speed that depends on location, terrain and height. The design speed is usually the gust expected to be exceeded on average once in 50 years.

> [!real] Ferrybridge cooling towers, Yorkshire, 1965
> On 1 November 1965 three of the eight concrete cooling towers at Ferrybridge C power station collapsed in a gale. The towers stood in two close rows, and the wind funnelled between the upwind towers and struck those behind harder than a single tower would have felt. The design had also used an average wind speed without allowing properly for gusts. Because pressure goes with $v^2$, a modest error in speed became a large error in load.

### Earthquakes

An earthquake does not push on a building. It moves the ground, and the building's mass resists being accelerated. By Newton's second law the building feels an inertia force $F = ma$ at each floor, acting horizontally. Engineers often replace the shaking by an **equivalent static force** at the base, called the base shear:

$$V = C_s\,W$$

where $W$ is the weight of the building and $C_s$ is a seismic coefficient, roughly the design acceleration as a fraction of $g$, adjusted for the building's natural period and its ability to absorb energy. Values from 0.05 to 0.3 are common. The base shear is then shared between the floors. Upper floors swing further, so floor $i$, with weight $W_i$ at height $h_i$, is given

$$F_i = V\,\frac{W_i h_i}{\sum W_j h_j}$$

Two things follow. Seismic force is proportional to weight, so a heavy roof is dangerous. And the forces are horizontal, which most gravity structures are poor at resisting unless walls or bracing are provided.

> [!real] Mexico City, 1985
> The 19 September 1985 earthquake was centred about 350 km from Mexico City, yet it destroyed hundreds of buildings there. The city centre stands on a soft, drained lake bed that shook with a period of about 2 seconds. Buildings of roughly 6 to 15 storeys have natural periods close to that, so they resonated and suffered most, while many low buildings and some tall towers nearby survived. The load on a structure in an earthquake depends on the structure itself.

### Worked example: wind on a signboard

A roadside sign is 3 m wide and 2 m high, with its centre 4 m above the ground. Take a design gust of 30 m/s and $C_f = 1.8$. Find the wind force and its moment about the base of the posts.

$$q = \tfrac{1}{2} \times 1.225 \times 30^{2} = 551\ \text{Pa}$$

$$F = 551 \times 1.8 \times (3 \times 2) = 5954\ \text{N} \approx 5.95\ \text{kN}$$

The pressure is uniform over the board, so the resultant acts at its centre, 4 m up. The overturning moment at ground level is $5.95 \times 4 = 23.8\ \text{kN m}$. The force is modest, about the weight of 600 kg, but the lever arm makes the moment large. Tall, light structures are governed by wind.

### Worked example: seismic forces on a three-storey frame

A three-storey building has floors at heights 3.5 m, 7.0 m and 10.5 m. Each floor weighs 2000 kN. The seismic coefficient is 0.15. The building is 12 m wide. Find the force at each floor, the overturning moment at the base, and the extra push and pull in the outer columns.

Base shear: $V = 0.15 \times 6000 = 900\ \text{kN}$.

The weights are equal, so the forces are in proportion to height, and $\sum h = 21\ \text{m}$:

$$F_1 = 900 \times \frac{3.5}{21} = 150\ \text{kN}, \quad F_2 = 300\ \text{kN}, \quad F_3 = 450\ \text{kN}$$

Overturning moment at the base:

$$M = 150 \times 3.5 + 300 \times 7.0 + 450 \times 10.5 = 7350\ \text{kN m}$$

If the outer column lines 12 m apart resist this as a couple, one line is pushed down and the other pulled up by $7350 / 12 = 612.5\ \text{kN}$. If each outer line carries a quarter of the building's weight, 1500 kN, the columns stay in compression here. In a lighter or narrower building they would not, and the foundations would need to resist uplift.

## Supports and reactions

A support stops some movements of the structure, and for each movement it stops it can supply a force. Real supports are messy, so we use three ideal types in two dimensions.

- A **roller** stops movement at right angles to the surface it rolls on. It supplies one reaction force, normal to that surface. Bridge bearings that let the deck expand in hot weather are rollers.
- A **pin** (or hinge) stops movement in every direction but allows rotation. It supplies two reaction components, usually written $R_x$ and $R_y$.
- A **fixed** (built-in) support stops movement and rotation. It supplies two force components and a moment. A flagpole set in concrete and a balcony cast into a wall are fixed.

```figure
caption: The three ideal supports. Count the unknown reactions each one supplies: one, two and three.
<svg viewBox="0 0 720 330">
  <defs>
    <marker id="r1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="120" y="34" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Roller: 1 unknown</text>
  <text x="360" y="34" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Pin: 2 unknowns</text>
  <text x="600" y="34" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Fixed: 3 unknowns</text>
  <rect x="40" y="100" width="160" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M120 118 L96 158 L144 158 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="106" cy="167" r="8" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="134" cy="167" r="8" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <line x1="70" y1="177" x2="170" y2="177" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M80 177l-10 12M100 177l-10 12M120 177l-10 12M140 177l-10 12M160 177l-10 12" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="120" y1="268" x2="120" y2="200" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#r1)"/>
  <text x="134" y="262" fill="#e4eeb2" font-size="15" font-weight="600">Ry</text>
  <text x="120" y="304" fill="#a9bfb2" font-size="14" text-anchor="middle">free to slide and turn</text>
  <rect x="280" y="100" width="160" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M360 118 L332 168 L388 168 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="360" cy="118" r="5" fill="#eef3e2"/>
  <line x1="310" y1="168" x2="410" y2="168" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M320 168l-10 12M340 168l-10 12M360 168l-10 12M380 168l-10 12M400 168l-10 12" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="360" y1="268" x2="360" y2="192" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#r1)"/>
  <text x="374" y="262" fill="#e4eeb2" font-size="15" font-weight="600">Ry</text>
  <line x1="262" y1="80" x2="322" y2="80" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#r1)"/>
  <text x="262" y="68" fill="#e4eeb2" font-size="15" font-weight="600">Rx</text>
  <text x="360" y="304" fill="#a9bfb2" font-size="14" text-anchor="middle">free to turn only</text>
  <rect x="520" y="60" width="26" height="130" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M520 80l-12 12M520 104l-12 12M520 128l-12 12M520 152l-12 12M520 176l-12 12" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="546" y="116" width="140" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <line x1="566" y1="230" x2="566" y2="146" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#r1)"/>
  <text x="580" y="226" fill="#e4eeb2" font-size="15" font-weight="600">Ry</text>
  <line x1="640" y1="90" x2="580" y2="90" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#r1)"/>
  <text x="650" y="95" fill="#e4eeb2" font-size="15" font-weight="600">Rx</text>
  <path d="M640 178 A34 34 0 0 1 606 212" fill="none" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#r1)"/>
  <text x="652" y="212" fill="#e4eeb2" font-size="15" font-weight="600">M</text>
  <text x="600" y="304" fill="#a9bfb2" font-size="14" text-anchor="middle">cannot move or turn</text>
</svg>
```

To find the reactions, draw a **free-body diagram**: the structure cut free from its supports, with every load and every unknown reaction shown as an arrow. For a body at rest in a plane, the three equilibrium equations from [[foundations/rotation]] must hold:

$$\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum M = 0$$

Moments can be taken about any point. A good choice is a point where an unknown acts, because that unknown then drops out of the equation. If you guess the direction of a reaction wrongly, the answer simply comes out negative.

### Worked example: reactions of an overhanging beam

A beam ABC is 8 m long. It rests on a pin at A ($x = 0$) and a roller at B ($x = 6\ \text{m}$), and overhangs 2 m to C. It carries a UDL of 12 kN/m over its whole length, a 20 kN downward point load at C, and a 40 kN load at $x = 2\ \text{m}$ that pushes down and to the right at $60^\circ$ below the horizontal. Find the reactions.

```figure
caption: Free-body diagram of the overhanging beam. The roller at B can only push vertically, so the pin at A must take all of the horizontal force.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="fd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <line x1="90" y1="112" x2="650" y2="112" stroke="#f0a173" stroke-width="2"/>
  <g stroke="#f0a173" stroke-width="2">
    <line x1="90" y1="112" x2="90" y2="146" marker-end="url(#fa)"/>
    <line x1="146" y1="112" x2="146" y2="146" marker-end="url(#fa)"/>
    <line x1="202" y1="112" x2="202" y2="146" marker-end="url(#fa)"/>
    <line x1="258" y1="112" x2="258" y2="146" marker-end="url(#fa)"/>
    <line x1="314" y1="112" x2="314" y2="146" marker-end="url(#fa)"/>
    <line x1="370" y1="112" x2="370" y2="146" marker-end="url(#fa)"/>
    <line x1="426" y1="112" x2="426" y2="146" marker-end="url(#fa)"/>
    <line x1="482" y1="112" x2="482" y2="146" marker-end="url(#fa)"/>
    <line x1="538" y1="112" x2="538" y2="146" marker-end="url(#fa)"/>
    <line x1="594" y1="112" x2="594" y2="146" marker-end="url(#fa)"/>
    <line x1="650" y1="112" x2="650" y2="146" marker-end="url(#fa)"/>
  </g>
  <text x="400" y="98" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">12 kN/m</text>
  <rect x="90" y="148" width="560" height="16" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <line x1="184" y1="62" x2="228" y2="140" stroke="#f0a173" stroke-width="4" marker-end="url(#fa)"/>
  <text x="176" y="50" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">40 kN at 60°</text>
  <line x1="650" y1="40" x2="650" y2="104" stroke="#f0a173" stroke-width="4" marker-end="url(#fa)"/>
  <text x="640" y="50" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">20 kN</text>
  <path d="M90 164 L68 200 L112 200 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <line x1="56" y1="200" x2="124" y2="200" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M510 164 L490 194 L530 194 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="499" cy="201" r="6" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="521" cy="201" r="6" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <line x1="476" y1="209" x2="544" y2="209" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="90" y1="282" x2="90" y2="212" stroke="#e4eeb2" stroke-width="4" marker-end="url(#fb)"/>
  <text x="102" y="278" fill="#e4eeb2" font-size="15" font-weight="600">Ay = 48.4 kN</text>
  <line x1="78" y1="156" x2="24" y2="156" stroke="#e4eeb2" stroke-width="4" marker-end="url(#fb)"/>
  <text x="8" y="96" fill="#e4eeb2" font-size="15" font-weight="600">Ax = 20 kN</text>
  <line x1="510" y1="282" x2="510" y2="220" stroke="#e4eeb2" stroke-width="4" marker-end="url(#fb)"/>
  <text x="522" y="278" fill="#e4eeb2" font-size="15" font-weight="600">By = 102.2 kN</text>
  <text x="40" y="196" fill="#eef3e2" font-size="15" font-weight="600">A</text>
  <text x="556" y="200" fill="#eef3e2" font-size="15" font-weight="600">B</text>
  <text x="668" y="162" fill="#eef3e2" font-size="15" font-weight="600">C</text>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="96" y1="326" x2="224" y2="326" marker-start="url(#fd)" marker-end="url(#fd)"/>
    <line x1="236" y1="326" x2="504" y2="326" marker-start="url(#fd)" marker-end="url(#fd)"/>
    <line x1="516" y1="326" x2="644" y2="326" marker-start="url(#fd)" marker-end="url(#fd)"/>
    <line x1="90" y1="314" x2="90" y2="338"/><line x1="230" y1="314" x2="230" y2="338"/><line x1="510" y1="314" x2="510" y2="338"/><line x1="650" y1="314" x2="650" y2="338"/>
  </g>
  <text x="160" y="356" fill="#a9bfb2" font-size="14" text-anchor="middle">2 m</text>
  <text x="370" y="356" fill="#a9bfb2" font-size="14" text-anchor="middle">4 m</text>
  <text x="580" y="356" fill="#a9bfb2" font-size="14" text-anchor="middle">2 m</text>
</svg>
```

Resolve the inclined load: vertical component $40\sin 60^\circ = 34.64\ \text{kN}$ downwards, horizontal component $40\cos 60^\circ = 20\ \text{kN}$ to the right. Replace the UDL by its resultant, $12 \times 8 = 96\ \text{kN}$ at $x = 4\ \text{m}$.

Take moments about A, anticlockwise positive. The unknowns $A_x$ and $A_y$ pass through A and drop out:

$$6B_y - 96 \times 4 - 34.64 \times 2 - 20 \times 8 = 0 \quad\Rightarrow\quad B_y = \frac{613.3}{6} = 102.2\ \text{kN}$$

Vertical forces: $A_y = 96 + 34.64 + 20 - 102.2 = 48.4\ \text{kN}$.

Horizontal forces: the applied load pushes right with 20 kN, so $A_x = 20\ \text{kN}$ to the left.

Check with moments about B, which was not used: $48.43 \times 6 - 34.64 \times 4 - 96 \times 2 + 20 \times 2 = 0$. It balances. Notice that the load on the overhang increases $B_y$ and reduces $A_y$: the beam is a lever with its pivot at B.

## Determinacy and stability

A rigid body in a plane has three equilibrium equations. If the supports supply exactly three unknown reactions, properly arranged, the equations give them all. The structure is **statically determinate**. Count the reactions $r$ and compare with the equations available. For a structure made of $n$ rigid parts joined by internal hinges, each part has three equations and each hinge adds two unknown hinge forces. An equivalent, simpler count for beams is to give each internal hinge one extra equation (the moment at the hinge is zero):

$$r < 3 + h \ \text{: unstable}, \qquad r = 3 + h \ \text{: determinate}, \qquad r > 3 + h \ \text{: indeterminate}$$

where $h$ is the number of internal hinges. The excess $r - (3 + h)$ is the **degree of indeterminacy**.

| Structure | $r$ | $h$ | Verdict |
|---|---|---|---|
| Beam on a pin and a roller | 3 | 0 | determinate |
| Cantilever (one fixed end) | 3 | 0 | determinate |
| Fixed at one end, roller at the other | 4 | 0 | indeterminate, degree 1 |
| Fixed at both ends | 6 | 0 | indeterminate, degree 3 |
| Pin and two rollers (two spans) | 4 | 0 | indeterminate, degree 1 |
| Pin and two rollers with one hinge | 4 | 1 | determinate |
| Beam on two rollers only | 2 | 0 | unstable |

Counting is necessary but not sufficient. A beam on three rollers that all push vertically has $r = 3$, but nothing resists a horizontal push, so it slides. A body whose three reactions all pass through one point cannot resist a moment about that point. These are **geometrically unstable** arrangements: the reactions must be neither all parallel nor all concurrent.

Indeterminate structures are not worse. They are stiffer and have spare load paths, so one failed member need not bring the structure down. This is called **redundancy**. The price is that statics alone cannot solve them: you also need to know how the members deform, which comes in [[civil/bending]]. Determinate structures have one advantage: support settlement and temperature change cause no internal forces in them, which is why many bridges are made determinate on purpose.

### Worked example: a beam with an internal hinge

A 12 m beam has a pin at A ($x = 0$), a roller at B ($x = 6\ \text{m}$), an internal hinge at H ($x = 8\ \text{m}$) and a roller at D ($x = 12\ \text{m}$). It carries 10 kN/m over its whole length. Show that it is determinate and find the reactions.

Count: $r = 2 + 1 + 1 = 4$, $h = 1$, so $r = 3 + h$. The beam is determinate. The pin at A resists horizontal movement, so the arrangement is also stable.

Cut the beam at the hinge. The hinge carries force but no moment.

Right part HD, 4 m long, carries $10 \times 4 = 40\ \text{kN}$ at its middle. It is supported by the hinge at one end and the roller D at the other, so by symmetry $D_y = 20\ \text{kN}$ and the hinge pushes up on HD with 20 kN.

Left part AH, 8 m long, carries $10 \times 8 = 80\ \text{kN}$ at $x = 4\ \text{m}$ plus the 20 kN that HD presses down on the hinge at $x = 8\ \text{m}$. Moments about A:

$$6B_y = 80 \times 4 + 20 \times 8 = 480 \quad\Rightarrow\quad B_y = 80\ \text{kN}$$

Then $A_y = 80 + 20 - 80 = 20\ \text{kN}$. Check the whole beam: $20 + 80 + 20 = 120\ \text{kN} = 10 \times 12$. Correct.

The right part hangs from the tip of the left part's overhang. Beams built like this are called Gerber beams, and many steel bridges from around 1900 use the idea.

## Load factors and limit states

Loads are uncertain, and so are material strengths, dimensions and our calculations. Modern codes deal with this by **limit state design**. A limit state is a condition the structure must not reach.

- **Ultimate limit states** (ULS) concern safety: breaking, buckling, overturning, sliding.
- **Serviceability limit states** (SLS) concern everyday use: too much deflection, vibration or cracking.

For the ultimate limit state, each **characteristic** load (a value unlikely to be exceeded in the structure's life) is multiplied by a **partial factor** greater than one, and each material strength is divided by one. The check is

$$\text{design effect of loads} \le \text{design resistance}$$

In the Eurocodes the basic design load for strength is

$$w_d = 1.35\,G_k + 1.5\,Q_k$$

where $G_k$ and $Q_k$ are the characteristic dead and imposed loads. American codes use $1.2D + 1.6L$. The imposed load has the larger factor because it is less well known. Material factors are 1.0 for structural steel, 1.15 for reinforcing bars and 1.5 for concrete in the Eurocodes: materials made in a factory vary less than concrete cast on site.

When a load helps, the opposite applies. Dead weight that holds a structure down against wind uplift or overturning is multiplied by 0.9, and the wind that tries to tip it by 1.5. Always ask of each load: does it make this failure more likely or less? Then factor it the unfavourable way. Imposed loads that help are simply left out, because they may not be there.

Several variable loads rarely peak together, so when wind, snow and crowd loads are combined, the secondary ones are multiplied by **combination factors** less than one. For serviceability checks the factors are 1.0, because the question is how the structure behaves on an ordinary day.

### Worked example: will the signboard overturn?

The signboard from the earlier example is held by a square concrete footing 1.5 m by 1.5 m in plan and 0.8 m deep, with unit weight $24\ \text{kN/m}^3$. Ignore the weight of the sign and posts and any help from the soil at the sides. Check overturning about the bottom edge of the footing, and find the footing width that satisfies the factored check if the depth stays at 0.8 m.

The wind force of 5.95 kN acts $4 + 0.8 = 4.8\ \text{m}$ above the bottom of the footing:

$$M_{over} = 5.954 \times 4.8 = 28.6\ \text{kN m}$$

Footing weight: $1.5 \times 1.5 \times 0.8 \times 24 = 43.2\ \text{kN}$, acting 0.75 m from the edge it would tip about:

$$M_{rest} = 43.2 \times 0.75 = 32.4\ \text{kN m}$$

Unfactored, the ratio is $32.4 / 28.6 = 1.13$. The sign stands in the design gust, but with almost no margin. The factored check is

$$0.9\,M_{rest} = 29.2\ \text{kN m} \quad\text{against}\quad 1.5\,M_{over} = 42.9\ \text{kN m}$$

It fails. For a square footing of width $B$ the restoring moment is $(24 \times 0.8 \times B^{2}) \times B/2 = 9.6B^{3}$, so we need

$$0.9 \times 9.6\,B^{3} \ge 42.9 \quad\Rightarrow\quad B \ge \sqrt[3]{4.96} = 1.71\ \text{m}$$

Use 1.75 m. The restoring moment grows with $B^3$, so a 17% wider footing gives a 59% larger restoring moment.

### Worked example: pattern loading and uplift

A beam has a 5 m main span between supports A and B and a 3 m overhang beyond B. The characteristic dead load is 10 kN/m and the imposed load is 15 kN/m. Find (a) the reaction at A under the full characteristic load everywhere, (b) the worst design reaction at A for uplift, and (c) the largest design reaction at B.

For a load $w_s$ on the span and $w_o$ on the overhang, moments about B give

$$5R_A = w_s \times 5 \times 2.5 - w_o \times 3 \times 1.5 \quad\Rightarrow\quad R_A = 2.5\,w_s - 0.9\,w_o$$

(a) With 25 kN/m everywhere: $R_A = 62.5 - 22.5 = 40\ \text{kN}$, comfortably downward on the support.

(b) Load on the span helps hold A down. Load on the overhang lifts it. So the worst case has the smallest possible load on the span and the largest on the overhang. Span: dead load only, with factor 0.9, giving $9\ \text{kN/m}$. Overhang: $1.35 \times 10 + 1.5 \times 15 = 36\ \text{kN/m}$.

$$R_A = 2.5 \times 9 - 0.9 \times 36 = 22.5 - 32.4 = -9.9\ \text{kN}$$

The reaction is negative. The beam would lift off support A unless it is tied down. A check with every load at its full value would never have revealed this.

(c) Every load increases $R_B$, so use $36\ \text{kN/m}$ everywhere. Then $R_A = 36 \times (2.5 - 0.9) = 57.6\ \text{kN}$ and

$$R_B = 36 \times 8 - 57.6 = 230.4\ \text{kN}$$

Placing loads on some spans and not others to find the worst effect is called **pattern loading**. It matters for every overhang and every continuous beam.

## Going deeper

### Where do the factors come from?

Load factors are not guesses. They come from treating both the load effect $S$ and the resistance $R$ as random variables. Failure is the event $R < S$. Define the safety margin $M = R - S$. If $R$ and $S$ are independent and normally distributed with means $\mu_R$, $\mu_S$ and standard deviations $\sigma_R$, $\sigma_S$, then $M$ is also normal with

$$\mu_M = \mu_R - \mu_S, \qquad \sigma_M = \sqrt{\sigma_R^{2} + \sigma_S^{2}}$$

The **reliability index** is the number of standard deviations by which the mean margin exceeds zero:

$$\beta = \frac{\mu_R - \mu_S}{\sqrt{\sigma_R^{2} + \sigma_S^{2}}}$$

and the probability of failure is $P_f = \Phi(-\beta)$, where $\Phi$ is the standard normal distribution function. The Eurocodes aim for $\beta = 3.8$ over a 50-year life for ordinary buildings, which corresponds to a failure probability of about 7 in 100 000. The partial factors 1.35, 1.5 and the material factors are calibrated so that typical structures reach that target. A more variable quantity needs a larger factor, which is why $Q$ is factored more heavily than $G$.

For example, a member with mean resistance 500 kN and standard deviation 40 kN carries a load effect with mean 280 kN and standard deviation 42 kN. Then $\beta = 220 / \sqrt{40^{2} + 42^{2}} = 220 / 58 = 3.79$, just at the target, even though the mean resistance is 1.8 times the mean load. Halving the scatter of the load would raise $\beta$ far more cheaply than adding material.

### Return periods

A characteristic wind or snow load is usually defined by a **return period** $T$: the load exceeded on average once in $T$ years, so with probability $1/T$ in any one year. The chance that it is exceeded at least once in a life of $n$ years is

$$P = 1 - \left(1 - \frac{1}{T}\right)^{n}$$

For a 50-year wind and a 50-year life, $P = 1 - 0.98^{50} = 0.64$. The "50-year storm" is more likely than not to arrive during the life of the building. That is acceptable only because the load factor of 1.5 and the material factors stand behind it. Earthquake codes instead choose the ground motion with a 10% chance of being exceeded in 50 years. Solving $0.10 = 1 - (1 - 1/T)^{50}$ gives $T = 475$ years, the figure quoted in seismic codes around the world.

### What statics cannot tell you

For an indeterminate structure, equilibrium has infinitely many solutions. The real one is selected by **compatibility**: the deformed members must still fit together and fit the supports. Stiffer paths attract more load. If one support of a two-span beam sinks a little, load moves to the others, with no change in the applied loads at all. Solving such problems needs the relation between bending moment and curvature, derived in [[civil/bending]]. Until then, remember the practical rule: load goes where the stiffness is.

## Explore it

```lab
title: Reactions of an overhanging beam
intro: Slide a point load along a beam that overhangs its right support and watch the two reactions change.
var L = 6 | 2..12 step 0.5 | Distance between supports | m
var w = 8 | 0..30 step 1 | Uniform load on the main span | kN/m
var P = 40 | 0..100 step 5 | Point load | kN
var f = 0.5 | 0..1.5 step 0.05 | Load position as a fraction of the span |
out RA = w*L/2 + P*(1-f) | Reaction at left support A | kN
out RB = w*L/2 + P*f | Reaction at right support B | kN
out tot = RA + RB | Sum of reactions | kN
out a = f*L | Load position from A | m
plot RA, RB vs f | Reactions against load position
line zero = 0 | Zero: below this the support must hold the beam down
try: Predict where the two curves cross, then check. Now move the load onto the overhang (fraction above 1) and find the position where the reaction at A reaches zero. Derive that position from moments about B and compare. What happens to it if you remove the uniform load?
```

## Formulas to know

- $w = p\,s$ :: line load on a beam from a floor pressure $p$ and tributary width $s$
- $W = \int w(x)\,\mathrm{d}x,\quad \bar{x} = \dfrac{1}{W}\int x\,w(x)\,\mathrm{d}x$ :: resultant of a distributed load and where it acts
- $q = \tfrac{1}{2}\rho v^{2},\quad F = q\,C_f\,A$ :: dynamic pressure of wind and the force on an area
- $V = C_s W,\quad F_i = V\,\dfrac{W_i h_i}{\sum W_j h_j}$ :: equivalent static earthquake force and its share at floor $i$
- $\sum F_x = 0,\ \sum F_y = 0,\ \sum M = 0$ :: equilibrium of a body in a plane, used to find reactions
- $r = 3 + h$ :: condition for a beam with $h$ internal hinges to be statically determinate
- $w_d = 1.35\,G_k + 1.5\,Q_k$ :: Eurocode design load for strength; use 0.9 on dead load that helps
- $\beta = \dfrac{\mu_R - \mu_S}{\sqrt{\sigma_R^{2} + \sigma_S^{2}}}$ :: reliability index, the margin between resistance and load in standard deviations
- $P = 1 - (1 - 1/T)^{n}$ :: chance that the $T$-year load is exceeded in $n$ years

## Watch out

- A mass in kilograms is not a load. Multiply by $g$ to get newtons, then divide by 1000 for kilonewtons. A 250 kg machine weighs 2.45 kN.
- The resultant of a distributed load gives correct reactions, but you must put the distributed load back before finding forces inside the member.
- A triangular load acts at one third of its length from the larger end, not at the middle.
- A roller can only push at right angles to its surface. If a load has a horizontal part, the pin must take all of it.
- Counting three reactions does not prove stability. Three parallel reactions, or three that meet at a point, leave the structure free to move.
- Do not apply the same factor to every load. Dead load that resists overturning or uplift takes 0.9, and helpful imposed load is left out.
- Wind pressure depends on the square of the speed. A 10% error in speed is a 21% error in load.

## Check yourself

1. [mcq] Which of these is a dead load on an office floor beam?
   - ( ) The people working on the floor
   - ( ) Filing cabinets full of paper
   - (x) The concrete slab and the ceiling fixed beneath it
   - ( ) Wind on the building's face
   > Dead loads are permanent: the structure itself and whatever is fixed to it. People and furniture are imposed loads, and wind is an environmental load.
2. [mcq] A load on a beam rises linearly from zero at the left end to $w_0$ at the right end over a length $L$. Its resultant acts
   - ( ) at the middle of the beam
   - ( ) $L/3$ from the left end
   - (x) $2L/3$ from the left end
   - ( ) at the right end
   > The resultant acts through the centroid of the triangle, which is one third of the length from the larger end, so $2L/3$ from the zero end.
3. [mcq] How many unknown reaction components does a roller support supply in a plane problem?
   - (x) One
   - ( ) Two
   - ( ) Three
   - ( ) None
   > A roller stops movement only at right angles to its surface, so it supplies one force.
4. [num] A reinforced concrete slab is 150 mm thick. Take the unit weight as $25\ \text{kN/m}^3$. What is its dead load in kPa?
   = 3.75 ± 0.02 kPa | calc: 25*0.15
   > Pressure is unit weight times thickness: $25 \times 0.15 = 3.75\ \text{kN/m}^2 = 3.75\ \text{kPa}$.
5. [num] A floor carries a total pressure of 4.5 kPa and spans one way between beams spaced 3 m apart. What line load does an interior beam carry, in kN/m? Ignore the beam's own weight.
   = 13.5 ± 0.1 kN/m | calc: 4.5*3
   > The tributary width is the beam spacing, so $w = ps = 4.5 \times 3 = 13.5\ \text{kN/m}$.
6. [mcq] The wind speed in a storm doubles. The wind force on a wall
   - ( ) doubles
   - ( ) increases by a factor of $\sqrt{2}$
   - (x) increases by a factor of four
   - ( ) increases by a factor of eight
   > Force is proportional to dynamic pressure $\tfrac{1}{2}\rho v^2$, and $2^2 = 4$.
7. [num] A simply supported beam spans 6 m between A and B. It carries a UDL of 8 kN/m over the whole span and a 30 kN point load 2 m from A. Find the reaction at A in kN.
   = 44 ± 0.3 kN | calc: 8*6/2 + 30*4/6
   > The UDL gives $8 \times 6 / 2 = 24\ \text{kN}$ to each support. Moments about B for the point load: $R_A \times 6 = 30 \times 4$, so 20 kN. Total $R_A = 44\ \text{kN}$.
8. [mcq] A continuous beam rests on a pin and two rollers and has no internal hinges. It is
   - ( ) unstable
   - ( ) statically determinate
   - (x) statically indeterminate to the first degree
   - ( ) statically indeterminate to the second degree
   > There are $2 + 1 + 1 = 4$ reactions and three equations, so one more unknown than statics can find.
9. [num] A design code gives characteristic loads $G_k = 20\ \text{kN/m}$ and $Q_k = 12\ \text{kN/m}$ on a beam. Using the Eurocode combination $1.35G_k + 1.5Q_k$, find the design load in kN/m.
   = 45 ± 0.2 kN/m | calc: 1.35*20 + 1.5*12
   > $1.35 \times 20 + 1.5 \times 12 = 27 + 18 = 45\ \text{kN/m}$.
10. [mcq] Why is the factor on imposed load (1.5) larger than the factor on dead load (1.35)?
   - ( ) Imposed loads are always heavier than dead loads
   - (x) Imposed loads are less predictable, so a larger margin is needed for the same reliability
   - ( ) Dead loads act for a shorter time
   - ( ) Imposed loads act horizontally
   > Partial factors reflect uncertainty. Dead load comes from known volumes and unit weights. Imposed load depends on how people use the building.
11. [num] A beam carries a triangular load that is zero at support A and rises to 9 kN/m at support B, 4 m away. Find the reaction at B in kN.
   = 12 ± 0.1 kN | calc: 0.5*9*4*(2/3)*4/4
   > Resultant: $\tfrac{1}{2} \times 9 \times 4 = 18\ \text{kN}$ acting $\tfrac{2}{3} \times 4 = 2.67\ \text{m}$ from A. Moments about A: $4R_B = 18 \times 2.67$, so $R_B = 12\ \text{kN}$.
12. [mcq] A beam rests on three rollers, each on a horizontal surface. Which statement is correct?
   - ( ) It is determinate because there are three reactions and three equations
   - ( ) It is indeterminate to the first degree
   - (x) It is unstable, because no reaction can resist a horizontal force
   - ( ) It is stable only if the loads are symmetrical
   > All three reactions are vertical and parallel. Nothing resists horizontal movement, so the arrangement is geometrically unstable whatever the count says.
13. [num] The design gust at a site is 35 m/s. Take air density as $1.225\ \text{kg/m}^3$. A garden wall 2.4 m high and 6 m long has a net force coefficient of 1.3. Find the wind force on the wall in kN.
   = 14.05 ± 0.15 kN | calc: 0.5*1.225*35^2*1.3*2.4*6/1000
   > $q = \tfrac{1}{2} \times 1.225 \times 35^2 = 750\ \text{Pa}$. Area is $14.4\ \text{m}^2$. $F = 750.3 \times 1.3 \times 14.4 = 14\,046\ \text{N} = 14.05\ \text{kN}$.
14. [num] An interior column supports four identical floors. Its tributary area on each floor is 6 m by 7.5 m. The characteristic dead load is 5.5 kPa and the imposed load is 2.5 kPa. Using $1.35G_k + 1.5Q_k$, find the design axial load at the base of the column in kN. Ignore the column's own weight.
   = 2012 ± 10 kN | calc: 4*6*7.5*(1.35*5.5 + 1.5*2.5)
   > Design pressure: $1.35 \times 5.5 + 1.5 \times 2.5 = 11.175\ \text{kPa}$. Area per floor: $45\ \text{m}^2$. Four floors: $4 \times 45 \times 11.175 = 2012\ \text{kN}$.
15. [num] A beam is supported at A ($x = 0$) and B ($x = 5\ \text{m}$) and overhangs to $x = 7\ \text{m}$. It carries 6 kN/m over its full 7 m length and an 18 kN point load at the tip of the overhang. Find the reaction at A in kN.
   = 5.4 ± 0.1 kN | calc: 6*7 + 18 - (6*7*3.5 + 18*7)/5
   > Moments about A: $5R_B = 42 \times 3.5 + 18 \times 7 = 273$, so $R_B = 54.6\ \text{kN}$. Then $R_A = 42 + 18 - 54.6 = 5.4\ \text{kN}$. The overhang load has almost lifted the beam off A.
16. [num] A river flood has a return period of 100 years. What is the probability, in percent, that it is exceeded at least once in a 30-year period?
   = 26.0 ± 0.3 % | calc: 100*(1 - 0.99^30)
   > $P = 1 - (1 - 1/100)^{30} = 1 - 0.99^{30} = 0.260$, or 26%.
17. [mcq] A water tank on a tower is checked for overturning in wind. Which combination is the critical one?
   - ( ) Tank full, with factor 1.35 on its weight and 1.5 on wind
   - (x) Tank empty, with factor 0.9 on the dead weight and 1.5 on wind
   - ( ) Tank full, with factor 1.0 on everything
   - ( ) Tank empty, with factor 1.35 on the dead weight and no wind
   > Weight resists overturning, so the least weight is the worst case: the water may be absent, and the dead weight that remains is reduced by 0.9. The wind that causes overturning is increased by 1.5.
18. [num] A two-storey building has floor weights of 2250 kN at heights of 4 m and 8 m. The seismic coefficient is 0.12. Using the equivalent static method with forces in proportion to $W_i h_i$, find the overturning moment at the base in kN m.
   = 3600 ± 20 kN m | calc: 0.12*4500*(4/12)*4 + 0.12*4500*(8/12)*8
   > $V = 0.12 \times 4500 = 540\ \text{kN}$. Equal weights, so $F_1 = 540 \times 4/12 = 180\ \text{kN}$ and $F_2 = 360\ \text{kN}$. $M = 180 \times 4 + 360 \times 8 = 3600\ \text{kN m}$.
19. [num] A member has a mean resistance of 420 kN with standard deviation 35 kN. The load effect has mean 250 kN and standard deviation 30 kN. Both are normally distributed and independent. Find the reliability index $\beta$.
   = 3.69 ± 0.03 | calc: (420-250)/sqrt(35^2+30^2)
   > $\beta = \dfrac{420 - 250}{\sqrt{35^2 + 30^2}} = \dfrac{170}{46.1} = 3.69$. This is slightly below the Eurocode target of 3.8.
20. [num] A free-standing brick wall is 215 mm thick and 2.0 m high, with unit weight $18\ \text{kN/m}^3$. It simply rests on its base with no tensile strength there. Wind applies a uniform net pressure $p = 1.2 \times \tfrac{1}{2}\rho v^2$ over its face, with $\rho = 1.225\ \text{kg/m}^3$. Find the wind speed in m/s at which the wall just begins to tip about its downwind edge. Use no load factors.
   = 23.8 ± 0.3 m/s | calc: sqrt(2*(18000*0.215*2*0.1075/2)/(1.225*1.2))
   > Work per metre length. Weight: $18 \times 0.215 \times 2 = 7.74\ \text{kN}$, acting at half the thickness, 0.1075 m from the edge: restoring moment $0.832\ \text{kN m}$. Wind resultant $p \times 2$ acts 1 m up: overturning moment $2p$. Setting them equal gives $p = 0.416\ \text{kPa} = 416\ \text{Pa}$. Then $v = \sqrt{2 \times 416 / (1.225 \times 1.2)} = 23.8\ \text{m/s}$. Plain walls of this height do blow over in storms, which is why they are given piers or reinforcement.
21. [num] A beam has a 4 m main span between A and B and an overhang of length $a$ beyond B. The characteristic dead load is 8 kN/m and the imposed load is 10 kN/m. For the uplift check at A, the span carries $0.9G_k$ only and the overhang carries $1.35G_k + 1.5Q_k$. Find the overhang length $a$, in metres, at which the design reaction at A just reaches zero.
   = 2.11 ± 0.02 m | calc: sqrt(2*(0.9*8*4*2)/(1.35*8+1.5*10))
   > Span load: $7.2\ \text{kN/m}$. Overhang load: $10.8 + 15 = 25.8\ \text{kN/m}$. Moments about B with $R_A = 0$: $7.2 \times 4 \times 2 = 25.8 \times a \times a/2$, so $a^2 = 115.2 / 25.8 = 4.465$ and $a = 2.11\ \text{m}$. Any longer overhang needs a tie-down at A.
22. [num] A beam is fixed at A ($x = 0$), has an internal hinge at $x = 4\ \text{m}$ and rests on a roller at D ($x = 9\ \text{m}$). It carries 6 kN/m over its whole length and a 25 kN point load at $x = 6\ \text{m}$. Find the magnitude of the moment reaction at A in kN m.
   = 168 ± 1 kN m | calc: 6*4*2 + (6*5 + 25 - (6*5*2.5 + 25*2)/5)*4
   > Right part (hinge to D, 5 m): moments about the hinge give $5D_y = 30 \times 2.5 + 25 \times 2 = 125$, so $D_y = 25\ \text{kN}$ and the hinge force is $30 + 25 - 25 = 30\ \text{kN}$. Left part is a 4 m cantilever with 6 kN/m and 30 kN at its tip: $M_A = 6 \times 4 \times 2 + 30 \times 4 = 168\ \text{kN m}$.
23. [open] A heavy book sits on a shelf that rests on two brackets screwed to a brick wall. Describe the complete load path from the book to the ground. For each link, say what kind of force it carries and what would happen if that link were the weak one.
   > Mark scheme: the book's weight presses on the shelf board; the board bends and carries the load sideways to the brackets (shear and bending in the board; a weak board sags or snaps). Each bracket acts as a small cantilever, carrying a vertical force and a moment (a weak bracket bends down). The screws carry shear and, in the top screws, tension that resists the bracket's moment (weak or short screws pull out, top first). The wall carries the vertical load down in compression and the small moment by its weight and thickness. The foundation spreads the load to the soil. A full answer notes that the load is the same all the way down but the kind of force changes, and that the weakest link governs.
24. [open] Explain why the dead load is multiplied by 0.9 rather than 1.35 when checking a lightweight roof against wind uplift, and describe one real consequence for how such roofs are built.
   > Mark scheme: factors are applied in the unfavourable direction for the failure being checked. For uplift the weight is a resistance, so overestimating it is unsafe; the lower factor allows for the roof being lighter than assumed. Wind is the destabilising action and takes 1.5. Imposed loads that would help are omitted since they may be absent. Consequence: light roofs need positive hold-down, such as straps or bolts from rafters to walls and from walls to foundations, giving a continuous tension load path to something heavy enough. Credit mention that the net uplift $1.5W - 0.9G$ can be positive even when $W < G$.
25. [open] You are planning a treehouse platform 2 m by 2 m for up to four people. List the loads you would design for, estimate a value for each, and state which combination you would use to size the main beams.
   > Mark scheme: dead load from timber volume (about $5\ \text{kN/m}^3$; a deck, joists and rails might total 0.3 to 0.5 kPa, or 1.2 to 2 kN); imposed load from people, either four people at about 0.8 kN each (3.2 kN) or a code-type floor pressure of 1.5 kPa giving 6 kN, noting that people can crowd to one side or jump; wind on the walls and roof if any, from $\tfrac{1}{2}\rho v^2$ with a sensible gust speed; snow if relevant; movement of the tree in wind as an imposed displacement. Design load $1.35G + 1.5Q$, giving about $1.35 \times 2 + 1.5 \times 6 \approx 12\ \text{kN}$ shared between the beams according to tributary width. Credit pattern loading (everyone on one side) and following the load path into the fixings and the tree.

## Key terms

- **Dead load**: the permanent weight of a structure and everything fixed to it.
- **Imposed load**: a variable load from the use of a structure, such as people, furniture or vehicles; also called live load.
- **Unit weight**: weight per unit volume, $\gamma = \rho g$, usually in $\text{kN/m}^3$.
- **Load path**: the chain of members that carries a force from where it is applied to the ground.
- **Tributary area**: the area of floor or roof whose load flows to a given member.
- **Distributed load**: a load spread along a member, described by its intensity $w$ in force per unit length.
- **Resultant**: the single force with the same total and the same moment as a distributed load.
- **Reaction**: a force or moment that a support applies to a structure.
- **Free-body diagram**: a sketch of a structure cut free from its supports, showing every force that acts on it.
- **Statically determinate**: able to be solved for all reactions and internal forces by equilibrium alone.
- **Degree of indeterminacy**: the number of unknowns beyond those that equilibrium can find.
- **Redundancy**: having more load paths than the minimum, so that one failure need not cause collapse.
- **Limit state**: a condition, such as collapse or excessive deflection, beyond which a structure no longer does its job.
- **Partial factor**: a multiplier applied to a characteristic load, or a divisor applied to a strength, to give a design value.
- **Base shear**: the total horizontal force at the base of a building used to represent an earthquake.
- **Return period**: the average time between events that exceed a given size.
