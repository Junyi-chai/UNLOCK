---
id: trusses
title: Trusses: joints, sections and zero-force members
stage: Loads and equilibrium
minutes: 80
summary: Find the force in every member of a pin-jointed truss by the method of joints and the method of sections, spot zero-force members by inspection, and use the results to choose a truss form and size its members.
real: How triangles of thin steel carry trains across the Firth of Forth
keywords: truss, method of joints, method of sections, zero-force member, tension, compression, tie, strut, pin joint, gusset plate, pratt truss, howe truss, warren truss, roof truss, bridge truss, triangulation, which stick breaks first, where will my bridge break, why triangles are strong, popsicle bridge design, spaghetti bridge, member force, chord, diagonal, bracing, wobbly frame, crane jib
builds: popsicle-stick bridge, spaghetti bridge, paper bridge, balsa bridge, roof truss, shed, tower, crane, treehouse, pergola, bicycle frame, swing set, shelf bracket, greenhouse, stage rig
prereq: loads
---

## First look

Push sideways on a square frame made of four sticks pinned at the corners and it folds flat. Add one diagonal and it becomes rigid. That diagonal turns the square into two triangles, and a triangle cannot change shape unless one of its sides changes length. A truss is a structure built entirely from this idea: straight members joined into triangles, so that every member is either pulled or pushed along its length and none is bent.

Pulling and pushing along the axis is the most efficient way to use material, which is why trusses carry railway bridges, stadium roofs, crane jibs, electricity pylons and the backbone of the International Space Station. In this lesson you will learn to find the force in every member of a truss, quickly and reliably. You will be able to say which members of a bridge are in tension, which are in compression, which carry nothing at all, and which one will fail first.

## The ideal truss

A real truss has stiff joints, members with weight, and loads that land wherever they like. To analyse it we use an idealised model with three assumptions.

1. Members are straight and are joined at their ends by frictionless pins.
2. Loads and reactions act only at the joints.
3. The weight of each member is small compared with the loads, or is shared equally between its two end joints.

Take any member and draw its free-body diagram. Forces act on it only at its two ends, because nothing touches it anywhere else. A pin cannot apply a moment. For the member to be in equilibrium, the two end forces must be equal, opposite and collinear, which means they must act along the line joining the pins. Such a member is called a **two-force member**. It carries a single **axial force**, constant along its length.

So each member of an ideal truss has just one unknown. If the member is being stretched it is in **tension** and is called a tie. If it is being squashed it is in **compression** and is called a strut. We use the sign convention that tension is positive.

> [!key] One unknown per member
> Because every member of an ideal truss is a two-force member, the whole state of the truss is described by one number per member: its axial force. That is what makes trusses solvable by hand.

Real trusses come close to this model when the members are slender and their centre lines meet at a point at each joint. Bolted, riveted or welded joints do resist some rotation, and this bends the members slightly. The resulting stresses are called secondary stresses, and for slender members they are usually a small correction.

> [!real] The backbone of the International Space Station
> The solar arrays, radiators and many experiments of the International Space Station are mounted on the Integrated Truss Structure, an aluminium truss about 109 m long that was launched in sections and joined in orbit between 2000 and 2009. Launch mass is the most expensive thing in spaceflight, so the designers chose the form that carries load with the least material: triangulated members in pure tension and compression.

## Counting members: is the truss rigid and determinate?

Start with one triangle: 3 joints and 3 members. To add a new joint and fix its position you need two new members. So a truss built up from triangles in this way, called a **simple truss**, with $j$ joints has

$$m = 3 + 2(j - 3) = 2j - 3$$

members. Now count unknowns and equations. The unknowns are the $m$ member forces and the $r$ reaction components. Each joint is a point where forces meet, so it gives two equilibrium equations, $\sum F_x = 0$ and $\sum F_y = 0$, and $2j$ equations in all. Therefore

$$m + r < 2j \ \text{: a mechanism}, \qquad m + r = 2j \ \text{: determinate}, \qquad m + r > 2j \ \text{: indeterminate}$$

With the usual pin and roller, $r = 3$ and the determinate condition becomes $m = 2j - 3$, the same as the simple-truss rule. As in [[civil/loads]], the count is necessary but not sufficient. A truss can have the right number of members in the wrong places: one panel with crossed diagonals and its neighbour with none satisfies the count, yet the empty panel can still fold.

A truss with one member too many is **redundant**. It is stiffer and it survives the loss of one member, but statics alone cannot find its forces.

## The method of joints

Each joint is in equilibrium under the external load on it and the forces from the members that meet there. Since all these forces pass through the joint, there is no moment equation, only

$$\sum F_x = 0, \qquad \sum F_y = 0$$

Two equations solve for two unknowns. The method of joints is therefore a march through the truss, always choosing a joint with no more than two unknown member forces.

The procedure:

1. Find the support reactions from equilibrium of the whole truss.
2. Draw every unknown member force as a tension, an arrow pulling away from the joint. A positive answer then means tension and a negative answer means compression.
3. Start at a joint with at most two unknowns, usually a support. Resolve horizontally and vertically.
4. Move to the next joint that now has at most two unknowns. By Newton's third law, a member pulls on the joints at its two ends with equal and opposite forces.
5. Use the last joint, whose forces are all known by then, as a check.

For a member at angle $\theta$ to the horizontal, the components of its force $F$ are $F\cos\theta$ and $F\sin\theta$. In practice it is quicker to use the member's geometry. A member that runs 3 m across and 4 m up has length 5 m, so its components are $\tfrac{3}{5}F$ and $\tfrac{4}{5}F$.

### Worked example: a three-member roof truss

A roof truss is a triangle ABC. A is a pin at the origin, B is a roller 4 m to the right, and the apex C is 1.5 m above the middle of AB. A 12 kN load acts downwards at C. Find the three member forces.

By symmetry each reaction is 6 kN upwards. Each rafter runs 2 m across and 1.5 m up, so its length is 2.5 m, with $\sin\theta = 0.6$ and $\cos\theta = 0.8$.

Joint A has two unknowns, $F_{AC}$ and $F_{AB}$. Draw both as tensions.

Vertical: $6 + 0.6F_{AC} = 0$, so $F_{AC} = -10\ \text{kN}$. The rafter is in compression.

Horizontal: $F_{AB} + 0.8F_{AC} = 0$, so $F_{AB} = +8\ \text{kN}$. The bottom member is in tension.

By symmetry $F_{BC} = -10\ \text{kN}$. Check at joint C: the two rafters push up on C with $2 \times 0.6 \times 10 = 12\ \text{kN}$, which balances the load.

The rafters push outwards at their feet, and the tie AB stops them spreading. Take the tie away and the walls must resist an 8 kN outward thrust. This is why old roofs without ties push their walls over.

### Worked example: a Pratt truss by the method of joints

The truss in the figure spans 12 m in four 3 m panels and is 4 m high. Lower joints are A, B, C, D, E and upper joints are F, G, H, above B, C and D. Loads of 30 kN act at B, C and D. Find all the member forces.

```figure
caption: Member forces in the Pratt truss, in kN. The top chord and end diagonals are in compression (apricot), the bottom chord and inner diagonals are in tension (lime), and the centre vertical carries nothing.
<svg viewBox="0 0 720 400">
  <defs>
    <marker id="w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <line x1="60" y1="28" x2="100" y2="28" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <text x="110" y="33" fill="#e4eeb2" font-size="14" font-weight="600">tension (T)</text>
  <line x1="240" y1="28" x2="280" y2="28" stroke="#f0a173" stroke-width="4" stroke-linecap="round"/>
  <text x="290" y="33" fill="#f0a173" font-size="14" font-weight="600">compression (C)</text>
  <line x1="460" y1="28" x2="500" y2="28" stroke="#a9bfb2" stroke-width="3" stroke-dasharray="6 6"/>
  <text x="510" y="33" fill="#a9bfb2" font-size="14" font-weight="600">zero force</text>
  <g stroke="#e4eeb2" stroke-width="4" stroke-linecap="round">
    <line x1="90" y1="270" x2="630" y2="270"/>
    <line x1="225" y1="90" x2="225" y2="270"/>
    <line x1="495" y1="90" x2="495" y2="270"/>
    <line x1="225" y1="90" x2="360" y2="270"/>
    <line x1="495" y1="90" x2="360" y2="270"/>
  </g>
  <g stroke="#f0a173" stroke-width="4" stroke-linecap="round">
    <line x1="225" y1="90" x2="495" y2="90"/>
    <line x1="90" y1="270" x2="225" y2="90"/>
    <line x1="630" y1="270" x2="495" y2="90"/>
  </g>
  <line x1="360" y1="90" x2="360" y2="270" stroke="#a9bfb2" stroke-width="3" stroke-dasharray="6 6"/>
  <g fill="#1b3a2d" stroke="#eef3e2" stroke-width="2">
    <circle cx="90" cy="270" r="6"/><circle cx="225" cy="270" r="6"/><circle cx="360" cy="270" r="6"/><circle cx="495" cy="270" r="6"/><circle cx="630" cy="270" r="6"/>
    <circle cx="225" cy="90" r="6"/><circle cx="360" cy="90" r="6"/><circle cx="495" cy="90" r="6"/>
  </g>
  <path d="M90 276 L72 304 L108 304 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M630 276 L614 298 L646 298 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="621" cy="304" r="5" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="639" cy="304" r="5" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <g stroke="#eef3e2" stroke-width="3">
    <line x1="225" y1="280" x2="225" y2="330" marker-end="url(#w)"/>
    <line x1="360" y1="280" x2="360" y2="330" marker-end="url(#w)"/>
    <line x1="495" y1="280" x2="495" y2="330" marker-end="url(#w)"/>
    <line x1="90" y1="372" x2="90" y2="318" marker-end="url(#w)"/>
    <line x1="630" y1="372" x2="630" y2="318" marker-end="url(#w)"/>
  </g>
  <g fill="#eef3e2" font-size="14">
    <text x="225" y="352" text-anchor="middle">30 kN</text>
    <text x="360" y="352" text-anchor="middle">30 kN</text>
    <text x="495" y="352" text-anchor="middle">30 kN</text>
    <text x="102" y="368">45 kN</text>
    <text x="618" y="368" text-anchor="end">45 kN</text>
  </g>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="62" y="264">A</text><text x="200" y="296">B</text><text x="338" y="296">C</text><text x="472" y="296">D</text><text x="658" y="264">E</text>
    <text x="225" y="74">F</text><text x="360" y="74">G</text><text x="495" y="74">H</text>
  </g>
  <g font-size="14" font-weight="600">
    <text x="157" y="258" fill="#e4eeb2" text-anchor="middle">33.75</text>
    <text x="278" y="258" fill="#e4eeb2" text-anchor="middle">33.75</text>
    <text x="442" y="258" fill="#e4eeb2" text-anchor="middle">33.75</text>
    <text x="563" y="258" fill="#e4eeb2" text-anchor="middle">33.75</text>
    <text x="292" y="78" fill="#f0a173" text-anchor="middle">45</text>
    <text x="428" y="78" fill="#f0a173" text-anchor="middle">45</text>
    <text x="138" y="172" fill="#f0a173" text-anchor="end">56.25</text>
    <text x="582" y="172" fill="#f0a173">56.25</text>
    <text x="234" y="206" fill="#e4eeb2">30</text>
    <text x="486" y="206" fill="#e4eeb2" text-anchor="end">30</text>
    <text x="296" y="150" fill="#e4eeb2">18.75</text>
    <text x="424" y="150" fill="#e4eeb2" text-anchor="end">18.75</text>
    <text x="369" y="206" fill="#a9bfb2">0</text>
  </g>
</svg>
```

Check the count: $j = 8$, $m = 13$, $r = 3$, and $13 + 3 = 16 = 2 \times 8$. Determinate.

Reactions: the loading is symmetrical, so $A_y = E_y = 45\ \text{kN}$.

Each diagonal runs 3 m across and 4 m up, length 5 m, so its horizontal component is $\tfrac{3}{5}F$ and its vertical component is $\tfrac{4}{5}F$.

Joint A (unknowns $F_{AF}$, $F_{AB}$):

$$45 + \tfrac{4}{5}F_{AF} = 0 \ \Rightarrow\ F_{AF} = -56.25\ \text{kN}, \qquad F_{AB} + \tfrac{3}{5}F_{AF} = 0 \ \Rightarrow\ F_{AB} = +33.75\ \text{kN}$$

Joint B (unknowns $F_{BF}$, $F_{BC}$): horizontally $F_{BC} = F_{AB} = 33.75\ \text{kN}$. Vertically $F_{BF} - 30 = 0$, so $F_{BF} = +30\ \text{kN}$. The vertical simply hangs the load at B from joint F.

Joint F (unknowns $F_{FC}$, $F_{FG}$). The forces on F are AF pulling towards A, BF pulling down, FC pulling down and to the right, and FG pulling to the right.

```figure
caption: Free-body diagrams of joints A and F. Unknown forces are drawn as tensions, pulling away from the joint. The known compression in AF is drawn pushing on joint F.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="u" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="150" y="36" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Joint A</text>
  <line x1="150" y1="230" x2="222" y2="134" stroke="#e4eeb2" stroke-width="4" marker-end="url(#u)"/>
  <line x1="150" y1="230" x2="280" y2="230" stroke="#e4eeb2" stroke-width="4" marker-end="url(#u)"/>
  <line x1="150" y1="316" x2="150" y2="244" stroke="#f0a173" stroke-width="4" marker-end="url(#k)"/>
  <circle cx="150" cy="230" r="8" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="232" y="124" fill="#e4eeb2" font-size="15" font-weight="600">AF = ?</text>
  <text x="290" y="235" fill="#e4eeb2" font-size="15" font-weight="600">AB = ?</text>
  <text x="162" y="310" fill="#f0a173" font-size="15" font-weight="600">45 kN</text>
  <path d="M192 230 A42 42 0 0 0 175 196" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="200" y="212" fill="#a9bfb2" font-size="14">53.1°</text>
  <text x="74" y="150" fill="#a9bfb2" font-size="14">3 across,</text>
  <text x="74" y="170" fill="#a9bfb2" font-size="14">4 up, 5 long</text>
  <line x1="360" y1="40" x2="360" y2="310" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 8"/>
  <text x="520" y="36" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Joint F</text>
  <line x1="448" y1="246" x2="511" y2="162" stroke="#f0a173" stroke-width="4" marker-end="url(#k)"/>
  <line x1="520" y1="150" x2="520" y2="256" stroke="#f0a173" stroke-width="4" marker-end="url(#k)"/>
  <line x1="520" y1="150" x2="592" y2="246" stroke="#e4eeb2" stroke-width="4" marker-end="url(#u)"/>
  <line x1="520" y1="150" x2="650" y2="150" stroke="#e4eeb2" stroke-width="4" marker-end="url(#u)"/>
  <circle cx="520" cy="150" r="8" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="436" y="270" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">56.25 kN</text>
  <text x="520" y="282" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">30 kN</text>
  <text x="600" y="268" fill="#e4eeb2" font-size="15" font-weight="600">FC = ?</text>
  <text x="620" y="134" fill="#e4eeb2" font-size="15" font-weight="600">FG = ?</text>
  <text x="400" y="110" fill="#a9bfb2" font-size="14">AF pushes</text>
  <text x="400" y="130" fill="#a9bfb2" font-size="14">on the joint</text>
</svg>
```

Vertical: the compression in AF pushes up on F with $\tfrac{4}{5} \times 56.25 = 45\ \text{kN}$, and BF pulls down with 30 kN, so

$$45 - 30 - \tfrac{4}{5}F_{FC} = 0 \ \Rightarrow\ F_{FC} = +18.75\ \text{kN}$$

Horizontal: AF pushes F to the right with $\tfrac{3}{5} \times 56.25 = 33.75\ \text{kN}$, and FC pulls it to the right with $\tfrac{3}{5} \times 18.75 = 11.25\ \text{kN}$, so

$$33.75 + 11.25 + F_{FG} = 0 \ \Rightarrow\ F_{FG} = -45\ \text{kN}$$

Joint G: horizontally $F_{GH} = F_{FG} = -45\ \text{kN}$. Vertically there is no load, and only CG has a vertical component, so $F_{CG} = 0$.

The right half follows by symmetry. Check at joint C, which we have not used: the two diagonals pull up with $2 \times \tfrac{4}{5} \times 18.75 = 30\ \text{kN}$, CG adds nothing, and the load is 30 kN down. It balances.

## Zero-force members

The centre vertical CG in the last example carries no force. Members like this are called **zero-force members**, and you can often spot them before doing any calculation. Two rules follow directly from joint equilibrium.

**Rule 1.** If only two members meet at a joint, they are not collinear, and no external load or reaction acts there, both members are zero-force members. Proof: resolve at right angles to one member. Only the other member has a component in that direction, so its force must be zero. Then the first must be zero as well.

**Rule 2.** If three members meet at a joint, two of them are collinear, and no external load or reaction acts there, the third member is a zero-force member. Proof: resolve at right angles to the collinear pair. Only the third member has a component in that direction, so its force is zero. The forces in the collinear pair are then equal.

Both rules fail as soon as a load or reaction acts at the joint. Then the "idle" member carries exactly the component of that load that the others cannot.

Zero-force members are not useless. They are there because:

- the loading changes. A member that is idle under one load carries force under another, as a train crossing a bridge shows.
- they hold the joints of long compression members in place and so stop them buckling, as you will see in [[civil/buckling]].
- they carry the weight of the members themselves, which the ideal model ignores.

### Worked example: finding zero-force members by inspection

The truss in the figure has lower joints A, B, C, D, E at 3 m spacing and upper joints J, F, G, H, K directly above them, 4 m higher. It has all five verticals, and diagonals AF, FC, CH and HE. A is a pin and E is a roller. A single 60 kN load acts at C. Find every member force.

```figure
caption: Seven of the seventeen members carry no force under this load. Only the bottom chord and the "W" of diagonals with the top chord between them are working.
<svg viewBox="0 0 720 390">
  <defs>
    <marker id="z" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <g stroke="#a9bfb2" stroke-width="3" stroke-dasharray="6 6">
    <line x1="90" y1="100" x2="90" y2="280"/>
    <line x1="90" y1="100" x2="225" y2="100"/>
    <line x1="225" y1="100" x2="225" y2="280"/>
    <line x1="360" y1="100" x2="360" y2="280"/>
    <line x1="495" y1="100" x2="495" y2="280"/>
    <line x1="495" y1="100" x2="630" y2="100"/>
    <line x1="630" y1="100" x2="630" y2="280"/>
  </g>
  <g stroke="#e4eeb2" stroke-width="4" stroke-linecap="round">
    <line x1="90" y1="280" x2="630" y2="280"/>
    <line x1="225" y1="100" x2="360" y2="280"/>
    <line x1="495" y1="100" x2="360" y2="280"/>
  </g>
  <g stroke="#f0a173" stroke-width="4" stroke-linecap="round">
    <line x1="225" y1="100" x2="495" y2="100"/>
    <line x1="90" y1="280" x2="225" y2="100"/>
    <line x1="630" y1="280" x2="495" y2="100"/>
  </g>
  <g fill="#1b3a2d" stroke="#eef3e2" stroke-width="2">
    <circle cx="90" cy="280" r="6"/><circle cx="225" cy="280" r="6"/><circle cx="360" cy="280" r="6"/><circle cx="495" cy="280" r="6"/><circle cx="630" cy="280" r="6"/>
    <circle cx="90" cy="100" r="6"/><circle cx="225" cy="100" r="6"/><circle cx="360" cy="100" r="6"/><circle cx="495" cy="100" r="6"/><circle cx="630" cy="100" r="6"/>
  </g>
  <path d="M90 286 L72 312 L108 312 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M630 286 L614 306 L646 306 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="621" cy="312" r="5" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="639" cy="312" r="5" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <line x1="360" y1="290" x2="360" y2="344" stroke="#eef3e2" stroke-width="4" marker-end="url(#z)"/>
  <text x="360" y="370" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">60 kN</text>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="62" y="276">A</text><text x="225" y="306">B</text><text x="336" y="306">C</text><text x="495" y="306">D</text><text x="658" y="276">E</text>
    <text x="90" y="84">J</text><text x="225" y="84">F</text><text x="360" y="84">G</text><text x="495" y="84">H</text><text x="630" y="84">K</text>
  </g>
  <g font-size="14" font-weight="600">
    <text x="292" y="88" fill="#f0a173" text-anchor="middle">45 C</text>
    <text x="428" y="88" fill="#f0a173" text-anchor="middle">45 C</text>
    <text x="172" y="212" fill="#f0a173">37.5 C</text>
    <text x="548" y="212" fill="#f0a173" text-anchor="end">37.5 C</text>
    <text x="300" y="160" fill="#e4eeb2">37.5 T</text>
    <text x="420" y="160" fill="#e4eeb2" text-anchor="end">37.5 T</text>
    <text x="157" y="268" fill="#e4eeb2" text-anchor="middle">22.5 T</text>
    <text x="563" y="268" fill="#e4eeb2" text-anchor="middle">22.5 T</text>
  </g>
  <text x="360" y="30" fill="#a9bfb2" font-size="14" text-anchor="middle">Dashed members carry zero force under this load</text>
</svg>
```

Count first: $j = 10$, $m = 17$, $r = 3$, and $17 + 3 = 20 = 2j$. Determinate.

Inspect the joints.

- Joint J: two members (AJ and JF) at right angles, no load. Rule 1: both are zero.
- Joint K: the same. EK and HK are zero.
- Joint B: AB and BC are collinear, BF is the third member, no load. Rule 2: BF is zero.
- Joint D: the same. DH is zero.
- Joint G: FG and GH are collinear, CG is the third member, no load. Rule 2: CG is zero.

That is seven zero-force members, found without any arithmetic. Joint C looks similar to B, but it carries the load, so no rule applies.

The remaining ten members form a much simpler truss. Reactions are 30 kN each.

Joint A (AJ is zero, so only AF and AB remain): $30 + \tfrac{4}{5}F_{AF} = 0$ gives $F_{AF} = -37.5\ \text{kN}$, and $F_{AB} = -\tfrac{3}{5}F_{AF} = +22.5\ \text{kN}$.

Joint F (JF and BF are zero): vertically the push from AF, $\tfrac{4}{5} \times 37.5 = 30\ \text{kN}$ upwards, is balanced by FC pulling down, so $F_{FC} = +37.5\ \text{kN}$. Horizontally $22.5 + 22.5 + F_{FG} = 0$, so $F_{FG} = -45\ \text{kN}$.

Along the bottom chord, joints B and D have no other horizontal force, so the chord force is 22.5 kN all the way along. Check at C: the two diagonals pull up with $2 \times \tfrac{4}{5} \times 37.5 = 60\ \text{kN}$. Correct.

## The method of sections

The method of joints finds every force, but it is slow if you want only one or two members in the middle of a long truss, and an arithmetic slip at one joint spoils everything after it. The **method of sections** goes straight to the member you want.

The idea is the same one used for reactions. If the whole truss is in equilibrium, so is any part of it. Cut the truss in two with an imaginary line. The members that are cut are replaced by their axial forces, which now appear as external forces on each part. Each part is a rigid body in a plane, so three equations are available:

$$\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum M = 0$$

The procedure:

1. Find the reactions, unless the part you keep has no supports.
2. Pass a cut through the member you want, cutting no more than three members whose forces are unknown.
3. Keep whichever side has fewer forces on it. Draw the cut members as tensions, pulling away from the part you kept.
4. To find one force directly, take moments about the point where the other two cut members meet. Their forces pass through that point and drop out of the equation.
5. If two of the cut members are parallel, find the third by resolving at right angles to them.

### Worked example: three members of a six-panel bridge truss

A Pratt truss spans 24 m in six 4 m panels and is 3 m high. Lower joints are L0 to L6 and upper joints U1 to U5. A 50 kN load acts at each of L1 to L5. In the left half the diagonals run from U1 down to L2 and from U2 down to L3. Find the forces in U2U3, L2L3 and U2L3.

```figure
caption: The part of the truss to the left of the cut. Moments about L3 give the top chord force alone, and moments about U2 give the bottom chord force alone.
<svg viewBox="0 0 720 400">
  <defs>
    <marker id="s1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="s2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="s3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <line x1="528" y1="213.5" x2="543" y2="225" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <g stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round">
    <line x1="100" y1="230" x2="440" y2="230"/>
    <line x1="250" y1="118" x2="440" y2="118"/>
    <line x1="100" y1="230" x2="250" y2="118"/>
    <line x1="250" y1="118" x2="250" y2="230"/>
    <line x1="250" y1="118" x2="400" y2="230"/>
    <line x1="400" y1="118" x2="400" y2="230"/>
    <line x1="400" y1="118" x2="440" y2="147.9"/>
  </g>
  <g stroke="#e4eeb2" stroke-width="4">
    <line x1="448" y1="118" x2="520" y2="118" marker-end="url(#s2)"/>
    <line x1="448" y1="230" x2="520" y2="230" marker-end="url(#s2)"/>
    <line x1="448" y1="153.8" x2="516" y2="204.6" marker-end="url(#s2)"/>
  </g>
  <path d="M444 84 C436 130 452 190 444 262" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="7 6"/>
  <text x="444" y="72" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">cut</text>
  <g fill="#1b3a2d" stroke="#eef3e2" stroke-width="2">
    <circle cx="100" cy="230" r="6"/><circle cx="250" cy="230" r="6"/><circle cx="400" cy="230" r="6"/>
    <circle cx="250" cy="118" r="6"/><circle cx="400" cy="118" r="6"/>
  </g>
  <circle cx="550" cy="230" r="7" fill="none" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M100 236 L82 262 L118 262 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <g stroke="#eef3e2" stroke-width="3.5">
    <line x1="100" y1="336" x2="100" y2="274" marker-end="url(#s1)"/>
    <line x1="250" y1="240" x2="250" y2="296" marker-end="url(#s1)"/>
    <line x1="400" y1="240" x2="400" y2="296" marker-end="url(#s1)"/>
  </g>
  <g fill="#eef3e2" font-size="14">
    <text x="112" y="332">125 kN</text>
    <text x="250" y="318" text-anchor="middle">50 kN</text>
    <text x="400" y="318" text-anchor="middle">50 kN</text>
  </g>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="70" y="226">L0</text><text x="226" y="254">L1</text><text x="376" y="254">L2</text>
    <text x="250" y="102">U1</text><text x="400" y="102">U2</text>
  </g>
  <text x="578" y="235" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">L3</text>
  <g fill="#e4eeb2" font-size="15" font-weight="600">
    <text x="532" y="123">U2U3</text>
    <text x="496" y="168">U2L3</text>
    <text x="462" y="256">L2L3</text>
  </g>
  <line x1="106" y1="372" x2="244" y2="372" stroke="#a9bfb2" stroke-width="2" marker-start="url(#s3)" marker-end="url(#s3)"/>
  <text x="175" y="364" fill="#a9bfb2" font-size="14" text-anchor="middle">4 m</text>
  <line x1="256" y1="372" x2="394" y2="372" stroke="#a9bfb2" stroke-width="2" marker-start="url(#s3)" marker-end="url(#s3)"/>
  <text x="325" y="364" fill="#a9bfb2" font-size="14" text-anchor="middle">4 m</text>
  <line x1="670" y1="124" x2="670" y2="224" stroke="#a9bfb2" stroke-width="2" marker-start="url(#s3)" marker-end="url(#s3)"/>
  <text x="682" y="180" fill="#a9bfb2" font-size="14">3 m</text>
</svg>
```

Reactions: total load 250 kN, symmetrical, so 125 kN at each end.

Cut through the third panel, between joints 2 and 3. The cut passes through U2U3, U2L3 and L2L3. Keep the left part. The forces on it are the 125 kN reaction at L0, the 50 kN loads at L1 and L2, and the three cut-member forces, drawn as tensions.

**Top chord.** U2L3 and L2L3 both pass through L3, at $x = 12\ \text{m}$. Take moments about L3, anticlockwise positive. The top chord force acts to the right, 3 m above L3, so it gives a clockwise moment $3F_{U2U3}$:

$$-125 \times 12 + 50 \times 8 + 50 \times 4 - 3F_{U2U3} = 0 \ \Rightarrow\ F_{U2U3} = \frac{-900}{3} = -300\ \text{kN}$$

Compression, as expected for a top chord.

**Bottom chord.** U2U3 and U2L3 both pass through U2, at $x = 8\ \text{m}$ and 3 m up. The bottom chord force acts to the right, 3 m below U2, giving an anticlockwise moment:

$$-125 \times 8 + 50 \times 4 + 3F_{L2L3} = 0 \ \Rightarrow\ F_{L2L3} = \frac{800}{3} = +266.7\ \text{kN}$$

**Diagonal.** The two chords are horizontal, so only the diagonal has a vertical component. It runs 4 m across and 3 m down, length 5 m, so a tension in it pulls the left part downwards with $\tfrac{3}{5}F$:

$$125 - 50 - 50 - \tfrac{3}{5}F_{U2L3} = 0 \ \Rightarrow\ F_{U2L3} = +41.7\ \text{kN}$$

Check with horizontal equilibrium, which we have not used: $-300 + 266.7 + \tfrac{4}{5} \times 41.7 = 0$. It balances.

Three members found with three equations, and no need to work through the eleven joints.

### Worked example: a crane jib without finding reactions

A cantilever truss is bolted to a wall at A, at the origin, and at E, 1.5 m above A. Lower joints B, C and D are at $x = 2$, 4 and 6 m. Upper joints F and G are at $x = 2$ and 4 m, 1.5 m up. The members are the lower chord AB, BC, CD, the upper chord EF, FG, the sloping end member GD, verticals BF and CG, and diagonals EB and FC. Loads of 15 kN at the tip D and 10 kN at C act downwards. Find the forces in EF, AB and EB.

Cut vertically through the first panel, between the wall and joints B and F. The cut passes through EF, EB and AB. Keep the right part: it has no supports, so the reactions are never needed.

**EF.** The other two cut members meet at B, at $x = 2\ \text{m}$. About B, the loads give clockwise moments of $15 \times 4$ and $10 \times 2$. The force in EF acts 1.5 m above B and must balance them:

$$1.5\,F_{EF} = 15 \times 4 + 10 \times 2 = 80 \ \Rightarrow\ F_{EF} = +53.3\ \text{kN (tension)}$$

**AB.** The other two cut members meet at E. About E, the loads have lever arms of 6 m and 4 m:

$$1.5\,F_{AB} = -(15 \times 6 + 10 \times 4) = -130 \ \Rightarrow\ F_{AB} = -86.7\ \text{kN (compression)}$$

**EB.** Only the diagonal has a vertical component. It runs 2 m across and 1.5 m down, length 2.5 m, so $\tfrac{1.5}{2.5}F_{EB} = 15 + 10$, giving $F_{EB} = +41.7\ \text{kN}$ in tension.

In a cantilever the top chord is in tension and the bottom chord in compression, the reverse of a simply supported span. The chord forces grow towards the wall, where the lever arms of the loads are longest.

## Truss forms and the beam analogy

The method of sections reveals a pattern. In a truss with horizontal chords of depth $h$:

- each **chord** force equals the moment of all the forces on one side of the cut, taken about the opposite joint, divided by $h$. Call that moment $M$. Then chord force $= M/h$.
- each **diagonal** carries, through its vertical component, the net vertical force on one side of the cut. Call that $V$. Then diagonal force $= V/\sin\theta$.

The quantities $M$ and $V$ are the bending moment and shear force that you will study in [[civil/beams]]. A truss is a beam with the unnecessary material removed. The chords do the job of resisting $M$ and the diagonals and verticals do the job of resisting $V$. Under a spread load, $M$ is largest at mid-span, so chord forces peak there. $V$ is largest at the supports, so the end diagonals work hardest. Doubling the depth $h$ halves the chord forces, which is why long trusses are deep.

The common forms differ in which way the diagonals slope.

| Form | Diagonals | Verticals | Suits |
|---|---|---|---|
| Pratt (1844) | slope down towards mid-span: tension | compression | steel: long members in tension |
| Howe (1840) | slope up towards mid-span: compression | tension | timber with iron rods as verticals |
| Warren (1848) | alternate up and down, no verticals needed | none or light | welded steel, fewest members |

For the six-panel bridge above, solving both arrangements gives:

| Member | Pratt (kN) | Howe (kN) |
|---|---|---|
| End diagonal | 208.3 C | 208.3 C |
| First inner diagonal | 125 T | 125 C |
| Second inner diagonal | 41.7 T | 41.7 C |
| Centre top chord | 300 C | 266.7 C |
| Centre bottom chord | 266.7 T | 300 T |

The diagonals are the longest members. Long members in compression are weak because they buckle, so in steel it pays to put the diagonals in tension, as the Pratt does. Timber is awkward to join in tension but takes compression well through simple bearing, so nineteenth-century timber bridges used the Howe form with wrought-iron rods as the tension verticals.

> [!real] The Forth Bridge, Scotland, 1890
> The Forth Bridge carries the railway across the Firth of Forth on three huge double cantilevers, with two main spans of 521 m each. It was designed by John Fowler and Benjamin Baker after the Tay Bridge disaster of 1879, and it was made to look as strong as it is. The compression members are steel tubes up to 3.7 m in diameter, a shape that resists buckling. The tension members are lighter open lattices. Baker explained it to the public with a "human cantilever": two men sitting on chairs with outstretched arms and sticks, supporting a third man between them. Their arms were in tension and the sticks in compression.

### Worked example: which stick fails first?

You build a Warren truss bridge from identical craft sticks, as equilateral triangles of side 100 mm. The bottom chord has joints B0 to B4 and spans 400 mm. The top chord has joints T1 to T4 above the middle of each bottom member. The load $P$ hangs from B2 at mid-span. Your tests show that a single stick carries 350 N in tension before its glued joint fails, but buckles at 70 N in compression. Find the load at which the bridge fails, and the cheapest way to double it.

Reactions are $P/2$ each. The diagonals slope at $60^\circ$, with $\sin 60^\circ = 0.866$ and $\cos 60^\circ = 0.5$. The height is $h = 86.6\ \text{mm}$.

Joint B0: vertically $P/2 + 0.866F = 0$, so the end diagonal carries $-0.577P$. Horizontally the first bottom member carries $+0.289P$.

Every panel has the same vertical force $P/2$ to carry, so every diagonal carries $0.577P$, alternately compression and tension: B0T1 compression, T1B1 tension, B1T2 compression, T2B2 tension.

For the middle of the top chord, cut through T2T3, T2B2 and B1B2 and take moments about B2 for the left part:

$$\tfrac{P}{2} \times 200 + F_{T2T3} \times 86.6 = 0 \ \Rightarrow\ F_{T2T3} = -1.155P$$

For the bottom chord member B1B2, take moments about T2, which is 150 mm from the support: $F_{B1B2} = \tfrac{P}{2} \times 150 / 86.6 = +0.866P$.

The largest compression is $1.155P$ in T2T3, and the largest tension is $0.866P$ in B1B2 and B2B3.

- Buckling of T2T3: $1.155P = 70$, so $P = 60.6\ \text{N}$.
- Tension failure of B1B2: $0.866P = 350$, so $P = 404\ \text{N}$.

The bridge fails at about 61 N, when the middle of the top chord buckles. The tension members are using only 15% of their strength at that load.

To improve it, add a second stick alongside T2T3 so that the pair buckles at 140 N. Then T2T3 allows $P = 140 / 1.155 = 121\ \text{N}$. The next members to fail are the compression diagonals and the outer top chord members, all at $0.577P = 70\ \text{N}$, which is also $P = 121\ \text{N}$. One extra stick, in the right place, has doubled the strength of the bridge. To go further you must stiffen all six of those members at once. Put material where the force is.

## From forces to members

Once the axial force $F$ in a member is known, its stress is

$$\sigma = \frac{F}{A}$$

where $A$ is the cross-sectional area, as in [[mechanical/solid-mechanics]]. A tension member is safe if this stress is below the design strength of the material, so the area needed is $A \ge F / f_d$. For the bottom chord L2L3 of the bridge example, with $F = 266.7\ \text{kN}$ and steel of design strength 355 MPa,

$$A \ge \frac{266.7 \times 10^{3}}{355} = 751\ \text{mm}^2$$

A flat bar 75 mm by 10 mm would do. The shape of the section does not matter for tension, only its area, although bolt holes reduce the area that counts.

Compression members are different. A slender strut fails by bending sideways long before the material is crushed, at a load that depends on its length and the shape of its section. The top chord U2U3 carries 300 kN in compression and would need a tube or an I-section several times heavier than the 751 mm² bar. That calculation is the subject of [[civil/buckling]]. For now the rule is: tension members are sized by area, compression members by stiffness, and joints must be at least as strong as the members they join.

> [!real] Hartford Civic Center roof, Connecticut, 1978
> The arena roof was a steel space truss about 91 m by 110 m, standing on only four columns. In the early hours of 18 January 1978, under snow and ice, the whole roof fell onto the seating. A basketball game with several thousand spectators had ended a few hours earlier, and nobody was hurt. Investigators found that the top compression members were not braced as the computer model had assumed, so they buckled at loads far below their design strength. Once a few had buckled, their forces moved to neighbours that then buckled in turn.

> [!real] The I-35W bridge, Minneapolis, 2007
> On 1 August 2007 the steel deck truss carrying Interstate 35W over the Mississippi collapsed in the evening rush hour, killing 13 people. The members were adequate. The US National Transportation Safety Board found that some of the gusset plates, the steel plates that connect the members at a joint, were only about half the thickness they should have been, an error in the original 1960s design. Later resurfacing had added dead load, and on the day of the collapse construction materials were stockpiled on the deck above the weak joints. A truss is only as strong as its joints.

> [!try] Feel tension and compression in a model
> Build the three-member roof truss from two rulers and a piece of string as the tie. Press down on the apex. The string goes taut and the rulers push outwards on your fingers. Now swap the tie for a drinking straw and one rafter for string: the truss collapses at once, because string cannot push. Members in compression need stiffness. Members in tension need only strength.

## Going deeper

### All the joints at once

The method of joints writes two linear equations per joint. Collect all $2j$ of them and you have a matrix equation

$$\mathbf{A}\,\mathbf{f} = -\mathbf{p}$$

where $\mathbf{f}$ is the list of the $m$ member forces and $r$ reactions, $\mathbf{p}$ is the list of joint loads, and each column of the **equilibrium matrix** $\mathbf{A}$ holds the direction cosines of one member at its two ends. If $m + r = 2j$ the matrix is square. If its determinant is not zero there is exactly one solution for any loading: the truss is determinate and stable. If the determinant is zero the truss is a mechanism, however good the member count looks. This is the precise form of the warning that counting is necessary but not sufficient, and it is how structural analysis programs treat trusses. The member forces in this lesson were checked in exactly this way.

### How far does a truss deflect?

Member forces also tell us how much a truss moves. A member of length $L$, area $A$ and Young's modulus $E$ under a force $F$ changes length by

$$e = \frac{FL}{AE}$$

To turn these small length changes into the deflection of a joint we use the **principle of virtual work**. Imagine a unit load applied alone at the joint, in the direction of the deflection $\delta$ we want. It causes member forces $f_i$ that are in equilibrium with it. Now let the truss take up its real deformed shape. The unit load moves through $\delta$ and does work $1 \times \delta$. Each force $f_i$ moves through the real extension $e_i$ of its member. For a system in equilibrium, the work of the external forces equals the work of the internal forces during any small compatible displacement, so

$$\delta = \sum_i f_i\,e_i = \sum_i \frac{f_i F_i L_i}{A_i E_i}$$

This is the **unit load method**. It needs two analyses of the same truss: one for the real loads, giving $F_i$, and one for a unit load, giving $f_i$.

### Worked example: mid-span deflection of the Pratt truss

Find the vertical deflection of joint C in the four-panel Pratt truss solved earlier, under its three 30 kN loads. Every member is steel with $E = 200\ \text{GPa}$ and $A = 1500\ \text{mm}^2$.

The real forces $F$ are known. For a unit load at C, the reactions are 0.5 each. Joint A gives $f_{AF} = -0.5 \times \tfrac{5}{4} = -0.625$ and $f_{AB} = 0.375$. With no load at B or D, the verticals BF and DH are zero. Joint F gives $f_{FC} = +0.625$ and $f_{FG} = -0.75$.

| Members | $L$ (m) | $F$ (kN) | $f$ | $fFL$ (kN m) | Number | Total |
|---|---|---|---|---|---|---|
| Bottom chord | 3 | 33.75 | 0.375 | 37.97 | 4 | 151.9 |
| Top chord | 3 | −45 | −0.75 | 101.25 | 2 | 202.5 |
| End diagonals | 5 | −56.25 | −0.625 | 175.78 | 2 | 351.6 |
| Inner diagonals | 5 | 18.75 | 0.625 | 58.59 | 2 | 117.2 |
| Verticals | 4 | 30, 0, 30 | 0 | 0 | 3 | 0 |

The sum is $823.1\ \text{kN m}$. With $AE = 1500 \times 10^{-6} \times 200 \times 10^{9} = 3.0 \times 10^{8}\ \text{N}$,

$$\delta = \frac{823.1 \times 10^{3}}{3.0 \times 10^{8}} = 2.74 \times 10^{-3}\ \text{m} = 2.7\ \text{mm}$$

That is the span divided by about 4400: trusses are very stiff. Notice that compression members contribute positive terms, because both $F$ and $f$ are negative. The end diagonals contribute 43% of the deflection, so making those two members heavier is the most effective way to stiffen this truss.

### Beyond the ideal model

Three limits of the ideal truss are worth knowing. A redundant truss needs the same compatibility idea as an indeterminate beam: the extra member's force is the one that makes the deformed members fit together, and the unit load method supplies the equation. Loads applied between joints bend the loaded member, which must then be designed as a beam and a strut together. And real trusses are three-dimensional: a plane truss is stable only in its own plane and needs bracing to stop it falling sideways, which is why bridges have two trusses joined by cross-frames and roofs have purlins and diagonal bracing.

## Explore it

```lab
title: The triangle roof truss
intro: Change the span and rise of a simple triangular truss and watch the rafter compression and tie tension.
var P = 20 | 1..100 step 1 | Load at the apex | kN
var L = 8 | 2..20 step 0.5 | Span | m
var h = 2 | 0.3..8 step 0.1 | Rise | m
out th = deg(atan(2*h/L)) | Rafter slope | degrees
out C = P/(2*sin(atan(2*h/L))) | Compression in each rafter | kN
out T = P/(2*tan(atan(2*h/L))) | Tension in the tie | kN
out Lr = sqrt((L/2)^2 + h^2) | Length of each rafter | m
plot C, T vs h | Member forces against rise
line half = P/2 | Half the load
try: Predict what happens to the two forces as the rise becomes very small, then check. Explain it with joint equilibrium at the support. Why does the rafter force approach half the load as the truss becomes tall, and why is a very tall truss still a poor design?
```

## Formulas to know

- $m + r = 2j$ :: a plane truss with $m$ members, $r$ reactions and $j$ joints is statically determinate (if also stable)
- $\sum F_x = 0,\quad \sum F_y = 0$ :: equilibrium of a joint, the basis of the method of joints
- $\sum F_x = 0,\ \sum F_y = 0,\ \sum M = 0$ :: equilibrium of a cut part, the basis of the method of sections
- $F_{chord} = \dfrac{M}{h}$ :: chord force from the moment $M$ of the forces on one side of a cut and the truss depth $h$
- $F_{diag} = \dfrac{V}{\sin\theta}$ :: diagonal force from the net vertical force $V$ on one side of a cut
- $\sigma = \dfrac{F}{A}$ :: axial stress in a member; a tension member needs $A \ge F/f_d$
- $e = \dfrac{FL}{AE}$ :: change in length of a member under axial force
- $\delta = \sum \dfrac{f F L}{A E}$ :: joint deflection by the unit load method

## Watch out

- The force a member exerts on a joint is opposite to the force the joint exerts on the member. A member in compression pushes on the joints at both of its ends.
- A negative answer is not a mistake. If you drew the unknown as a tension, negative means compression. Keep the sign when you carry the force to the next joint.
- The zero-force rules apply only at joints with no external load and no reaction. A support joint almost never qualifies.
- Zero force under one loading does not mean the member can be removed. It may carry load under another loading, or it may brace a compression member.
- In the method of sections, do not cut more than three members with unknown forces, and include every external force on the part you keep, including reactions.
- $m + r = 2j$ does not prove a truss is stable. Check that every panel is triangulated.
- A truss with pinned joints cannot carry a load applied part-way along a member without bending that member.

## Check yourself

1. [mcq] Why does each member of an ideal truss carry only an axial force?
   - ( ) Because truss members are always made of steel
   - (x) Because forces act on it only at its two pinned ends, so they must be equal, opposite and along the member
   - ( ) Because the joints are welded rigid
   - ( ) Because the loads are always vertical
   > A member loaded only at two frictionless pins is a two-force member. Equilibrium requires the two end forces to be collinear, so they act along the line joining the pins.
2. [mcq] A plane truss has 9 joints, 15 members and is supported on a pin and a roller. It is
   - (x) statically determinate, provided it is properly triangulated
   - ( ) a mechanism
   - ( ) indeterminate to the first degree
   - ( ) indeterminate to the third degree
   > $m + r = 15 + 3 = 18 = 2j$. The count is satisfied, so it is determinate if the members are arranged to make it stable.
3. [num] A plane truss with 12 joints is supported on a pin and a roller. How many members must it have to be statically determinate?
   = 21 ± 0 | calc: 2*12 - 3
   > $m = 2j - r = 24 - 3 = 21$.
4. [mcq] In the method of joints, an unknown member force drawn as a tension works out to be $-18\ \text{kN}$. This means
   - ( ) there is an arithmetic mistake
   - ( ) the member is in tension of 18 kN
   - (x) the member is in compression of 18 kN
   - ( ) the member is a zero-force member
   > With unknowns drawn as tensions, a negative result means the force acts the other way: the member pushes on the joint, so it is in compression.
5. [mcq] At a joint with no external load, three members meet. Two of them lie along the same straight line. The third member
   - ( ) carries the largest force of the three
   - ( ) carries the same force as the other two
   - (x) carries zero force
   - ( ) cannot be analysed by statics
   > Resolving at right angles to the collinear pair, only the third member has a component, so its force must be zero (Rule 2).
6. [num] A symmetrical triangular roof truss spans 8 m and rises 2 m. A 20 kN load acts downwards at the apex. Find the magnitude of the compression in each rafter in kN.
   = 22.36 ± 0.2 kN | calc: 20/(2*sin(atan(2/4)))
   > Each reaction is 10 kN. The rafter runs 4 m across and 2 m up, length 4.472 m, so $\sin\theta = 0.4472$. At the support, $10 = F\sin\theta$ gives $F = 22.36\ \text{kN}$.
7. [num] For the truss in question 6, find the tension in the horizontal tie in kN.
   = 20 ± 0.2 kN | calc: 20/(2*tan(atan(2/4)))
   > Horizontal equilibrium at the support: $T = F\cos\theta = 22.36 \times 0.8944 = 20\ \text{kN}$. Equivalently $T = (P/2)/\tan\theta = 10/0.5$.
8. [mcq] In a simply supported Pratt truss under downward loads, the diagonals slope downwards towards mid-span. They are designed this way so that
   - ( ) the diagonals carry no force
   - (x) the long diagonals are in tension and the shorter verticals take the compression
   - ( ) the top chord is in tension
   - ( ) the truss becomes statically indeterminate
   > Long compression members buckle easily. The Pratt arrangement puts the longest members in tension, where only their area matters.
9. [num] A steel tie in a roof truss carries a tension of 180 kN. The design strength of the steel is 275 MPa. Find the smallest cross-sectional area that is adequate, in mm².
   = 654.5 ± 5 mm² | calc: 180000/275
   > $A = F/f_d = 180\,000\ \text{N} / 275\ \text{N/mm}^2 = 654.5\ \text{mm}^2$.
10. [num] A Pratt truss spans 30 m in six 5 m panels and is 4 m high. A load of 80 kN acts at each of the five interior lower joints. Using a cut through the third panel, find the magnitude of the force in the top chord member U2U3 in kN.
   = 450 ± 3 kN | calc: (200*15 - 80*10 - 80*5)/4
   > Reactions are 200 kN. Moments about L3 for the left part: $200 \times 15 - 80 \times 10 - 80 \times 5 = 1800\ \text{kN m}$. Dividing by the 4 m depth gives 450 kN, in compression.
11. [num] For the truss in question 10, find the force in the bottom chord member L2L3 in kN (tension positive).
   = 400 ± 3 kN | calc: (200*10 - 80*5)/4
   > Moments about U2 (10 m from the support) for the left part: $200 \times 10 - 80 \times 5 = 1600\ \text{kN m}$. Dividing by 4 m gives 400 kN in tension.
12. [num] For the truss in question 10, find the force in the diagonal U2L3, which runs from U2 down to L3, in kN (tension positive).
   = 64.0 ± 0.6 kN | calc: (200 - 160)*sqrt(5^2+4^2)/4
   > The net vertical force on the left part is $200 - 80 - 80 = 40\ \text{kN}$ upwards. The diagonal is $\sqrt{41} = 6.403\ \text{m}$ long with a 4 m vertical projection, so $F \times 4/6.403 = 40$ and $F = 64.0\ \text{kN}$ in tension.
13. [mcq] The depth of a parallel-chord truss is doubled while the span and loads stay the same. The chord forces at mid-span
   - ( ) double
   - ( ) stay the same
   - (x) halve
   - ( ) fall to a quarter
   > Chord force is $M/h$. The moment $M$ of the loads does not depend on the depth, so doubling $h$ halves the force.
14. [mcq] A member of a bridge truss is found to carry zero force under a uniform load on every joint. The best conclusion is that
   - ( ) it can safely be removed to save weight
   - ( ) the analysis must contain a mistake
   - (x) it may still be needed for other load positions and to brace compression members
   - ( ) it is carrying bending instead
   > Zero force is a property of one loading. A moving load will put force into the member, and many such members exist to shorten the unbraced length of struts.
15. [num] A steel member 5 m long with cross-sectional area 1500 mm² carries a tension of 56.25 kN. Take $E = 200\ \text{GPa}$. Find its extension in mm.
   = 0.9375 ± 0.01 mm | calc: 56250*5/(1500e-6*200e9)*1000
   > $e = FL/(AE) = 56\,250 \times 5 / (1500 \times 10^{-6} \times 200 \times 10^{9}) = 9.375 \times 10^{-4}\ \text{m} = 0.94\ \text{mm}$.
16. [num] A cantilever truss projects 6 m from a wall. Its top and bottom chords are horizontal and 2 m apart, and it is attached to the wall at the ends of both chords. A single 24 kN load hangs from the tip. A cut next to the wall passes through the top chord, the bottom chord and a diagonal that meets the bottom chord at the wall. Find the force in the top chord member at the wall in kN, with tension positive.
   = 72 ± 0.5 kN | calc: 24*6/2
   > Keep the part to the right of the cut. The bottom chord and the diagonal both pass through the lower wall joint, so take moments there. The 24 kN load has a lever arm of 6 m, and the top chord force acts 2 m above that joint: $2F = 24 \times 6$, so $F = 72\ \text{kN}$, in tension.
17. [num] A Warren truss of equilateral triangles with side 100 mm spans 400 mm and carries a single load $P$ at the middle joint of its bottom chord. The middle top chord member carries a compression of $1.155P$ and buckles at 95 N. No other member is critical. Find the failure load $P$ in newtons.
   = 82.3 ± 0.8 N | calc: 95/(2/sqrt(3))
   > $1.155P = 95$, where $1.155 = 2/\sqrt{3}$, so $P = 82.3\ \text{N}$.
18. [num] The six-panel Pratt truss of question 10 (5 m panels, 4 m high, diagonals U1 to L2 and U2 to L3 in the left half) now carries only two loads: 120 kN at L1 and 60 kN at L2. Find the force in the diagonal U2L3 in kN, with tension positive.
   = -64.0 ± 0.6 kN | calc: ((120*25 + 60*20)/30 - 180)*sqrt(41)/4
   > Moments about L6: $30R_0 = 120 \times 25 + 60 \times 20 = 4200$, so $R_0 = 140\ \text{kN}$. Net upward force on the left part of a cut through the third panel: $140 - 180 = -40\ \text{kN}$. The diagonal's vertical component must supply this: $F \times 4/6.403 = -40$, so $F = -64.0\ \text{kN}$. The diagonal has gone into compression. A Pratt diagonal designed only for tension would fail under this uneven loading.
19. [num] A triangular truss ABC has a pin at A, a roller at B 4 m away, and its apex C 1.5 m above the middle of AB. A 12 kN downward load at C gives member forces of 8 kN tension in AB and 10 kN compression in each rafter. All members have $A = 400\ \text{mm}^2$ and $E = 200\ \text{GPa}$. Use the unit load method to find the vertical deflection of C in mm.
   = 0.7875 ± 0.01 mm | calc: (8*(8/12)*4 + 2*10*(10/12)*2.5)*1000/(400e-6*200e9)*1000
   > A unit load at C gives forces of the real ones divided by 12: $f_{AB} = 0.667$, $f_{AC} = f_{BC} = -0.833$. $\sum fFL = 0.667 \times 8 \times 4 + 2 \times 0.833 \times 10 \times 2.5 = 21.33 + 41.67 = 63.0\ \text{kN m}$. $AE = 8.0 \times 10^{7}\ \text{N}$, so $\delta = 63\,000 / 8.0 \times 10^{7} = 7.9 \times 10^{-4}\ \text{m} = 0.79\ \text{mm}$.
20. [num] A Howe truss spans 24 m in six 4 m panels and is 3 m high, with a 50 kN load at each of the five interior lower joints. Its diagonals slope upwards towards mid-span, so the first inner diagonal runs from L1 up to U2. Find the force in this diagonal in kN, with tension positive.
   = -125 ± 1 kN | calc: -(125 - 50)*5/3
   > Cut through the second panel and keep the left part. Net upward force: $125 - 50 = 75\ \text{kN}$. The diagonal runs 4 m across and 3 m up, length 5 m. A tension in it would pull the left part upwards, which cannot balance an upward net force, so it must push: $F \times 3/5 = -75$, giving $F = -125\ \text{kN}$, compression.
21. [num] In the six-panel Pratt truss of the worked example (4 m panels, 3 m high, 50 kN at each interior lower joint) the top chord U2U3 carries 300 kN in compression. The truss is redesigned 4.5 m high with the same span and loads. By what percentage does the force in U2U3 fall?
   = 33.3 ± 0.4 % | calc: 100*(1 - 3/4.5)
   > Chord force is $M/h$ with $M = 900\ \text{kN m}$ unchanged. The new force is $900/4.5 = 200\ \text{kN}$, a fall of $100/300 = 33.3\%$.
22. [num] A truss bridge is checked for a tension member of area 900 mm² and design strength 355 MPa that carries $0.866P$, and a compression member with a buckling capacity of 150 kN that carries $1.155P$, where $P$ is the central load. Find the largest safe value of $P$ in kN.
   = 129.9 ± 1.3 kN | calc: min(900*355/1000/0.866, 150/1.155)
   > Tension capacity: $900 \times 355 = 319.5\ \text{kN}$, allowing $P = 319.5/0.866 = 369\ \text{kN}$. Compression: $P = 150/1.155 = 129.9\ \text{kN}$. Buckling governs.
23. [open] Explain, using joint equilibrium, why the two zero-force member rules are true, and give two reasons why an engineer might still include a zero-force member in a real truss.
   > Mark scheme: Rule 1: at an unloaded joint with two non-collinear members, resolving perpendicular to one member leaves only the other member's component, which must therefore be zero; then the first is zero too. Rule 2: at an unloaded joint with three members, two collinear, resolving perpendicular to the collinear pair leaves only the third member's component, so it is zero, and the pair carry equal forces. Reasons to keep them: other load cases (moving or uneven loads, wind from either side) put force into them; they brace compression chords and reduce buckling length; they carry self-weight and deck loads applied between main joints; they provide stability during construction and redundancy.
24. [open] You are designing a popsicle-stick bridge to span 500 mm and carry a load hung from the middle of the bottom chord. Describe how you would decide which members to double up, and explain why adding sticks everywhere equally is a poor use of material.
   > Mark scheme: analyse the truss (joints or sections) to find each member force as a multiple of the load $P$; classify each as tension or compression; compare each force with that member's capacity (tension limited by stick or glue-joint strength, compression limited by buckling, which is much lower and gets worse with length); the member with the smallest ratio of capacity to force governs. Chord forces are largest at mid-span and diagonal forces largest near the supports, so reinforce the centre of the top chord and the end compression diagonals first, or shorten them with extra bracing. Adding sticks equally leaves the tension members far understressed while adding weight; strength is set by the weakest member, so material should follow the forces. Credit mention of joints and of sideways bracing between the two trusses.

## Key terms

- **Truss**: a structure of straight members joined into triangles so that each member carries only axial force.
- **Two-force member**: a member loaded only at its two ends, whose forces must act along the line between them.
- **Tension**: an axial force that stretches a member; such a member is a tie.
- **Compression**: an axial force that shortens a member; such a member is a strut.
- **Method of joints**: finding member forces from the two force-equilibrium equations at each joint in turn.
- **Method of sections**: finding chosen member forces from the equilibrium of the part of the truss on one side of a cut.
- **Zero-force member**: a member that carries no axial force under a particular loading.
- **Chord**: a member along the top or bottom edge of a truss.
- **Gusset plate**: a plate that connects the members meeting at a truss joint.
- **Simple truss**: a truss built from a triangle by adding one joint and two members at a time, so that $m = 2j - 3$.
- **Redundant member**: a member beyond the number needed for stability, which makes the truss statically indeterminate.
- **Unit load method**: finding a deflection by combining the real member forces with those caused by a unit load at the point of interest.
