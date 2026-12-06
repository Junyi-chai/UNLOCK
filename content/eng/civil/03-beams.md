---
id: beams
title: Beams: shear force and bending moment diagrams
stage: Beams and columns
minutes: 80
summary: Cut a beam anywhere and find the shear force and bending moment inside it, draw both diagrams quickly from the load, and see how moving or fixing the supports changes where and how hard the beam is bent.
real: Why Fallingwater's famous balconies began to droop
keywords: beam, shear force, bending moment, shear force diagram, bending moment diagram, sfd, bmd, sagging, hogging, cantilever, simply supported, overhang, point of contraflexure, point load, udl, fixed end, continuous beam, where will my beam break, where is the beam weakest, how far can a shelf stick out, where to put the supports, diving board, balcony, plank bending, macaulay, moving load, influence line
builds: shelf, bookcase, paper bridge, popsicle-stick bridge, beam bridge, treehouse, deck, balcony, loft bed, skate ramp, workbench, diving board, crane, shed roof, pergola
prereq: loads
---

## First look

Rest a ruler across two books and press down in the middle. It bends most, and will eventually break, under your finger. Now clamp one end of the ruler to the edge of a desk and press down on the free end. This time it breaks at the desk edge, a long way from your finger. The load is the same kind of load, yet the place of greatest danger has moved. Something inside the beam is carrying the load to the supports, and it is not the same at every point.

That something is a pair of internal forces: the shear force and the bending moment. In this lesson you will learn to find them at any section of a beam and to draw them as diagrams along its length. From those diagrams an engineer reads off where a beam is working hardest, where it could be made lighter, where concrete needs its steel bars, and where the supports should go. Sizing the beam itself comes next, in [[civil/bending]].

## Inside a beam: shear force and bending moment

A **beam** is a member that carries loads acting across its length. A truss member only stretches or shortens. A beam bends.

To see what happens inside, use the idea from [[civil/loads]]: if the whole beam is in equilibrium, so is every part of it. Cut the beam at a distance $x$ from its left end and throw away the right part. The left part still has its reaction and its share of the loads, and these do not balance on their own. The right part must have been applying forces to the left part across the cut. In a plane there can be three of them:

- an **axial force** $N$ along the beam,
- a **shear force** $V$ across the beam,
- a **bending moment** $M$.

For a horizontal beam with vertical loads, $N = 0$, and we are left with $V$ and $M$. They are the resultants of the stresses on the cut face, and they depend on where the cut is made, so we write $V(x)$ and $M(x)$.

```figure
caption: Cutting a beam exposes the shear force V and bending moment M on the cut face. They are drawn here in their positive directions, and they are equal and opposite on the two parts.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="q" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <rect x="60" y="50" width="600" height="14" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M70 64 L56 86 L84 86 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M650 64 L638 80 L662 80 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="643" cy="86" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="657" cy="86" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <line x1="200" y1="12" x2="200" y2="44" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <text x="212" y="26" fill="#f0a173" font-size="15" font-weight="600">P</text>
  <line x1="360" y1="30" x2="360" y2="96" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="6 5"/>
  <text x="372" y="38" fill="#f0a173" font-size="14" font-weight="600">cut</text>
  <line x1="92" y1="104" x2="354" y2="104" stroke="#a9bfb2" stroke-width="2" marker-start="url(#q)" marker-end="url(#q)"/>
  <text x="222" y="124" fill="#a9bfb2" font-size="15" text-anchor="middle">x</text>
  <rect x="60" y="210" width="210" height="14" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M70 224 L56 246 L84 246 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <line x1="200" y1="166" x2="200" y2="204" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <text x="212" y="182" fill="#f0a173" font-size="15" font-weight="600">P</text>
  <line x1="70" y1="304" x2="70" y2="256" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <text x="82" y="298" fill="#f0a173" font-size="15" font-weight="600">RA</text>
  <line x1="284" y1="186" x2="284" y2="250" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="264" y="258" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">V</text>
  <path d="M306 262 A50 50 0 0 0 306 174" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="338" y="223" fill="#e4eeb2" font-size="16" font-weight="600">M</text>
  <rect x="450" y="210" width="210" height="14" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M650 224 L638 240 L662 240 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="643" cy="246" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="657" cy="246" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <line x1="650" y1="304" x2="650" y2="258" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <text x="638" y="298" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">RB</text>
  <line x1="436" y1="250" x2="436" y2="186" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="458" y="258" fill="#e4eeb2" font-size="16" font-weight="600">V</text>
  <path d="M414 262 A50 50 0 0 1 414 174" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#g)"/>
  <text x="382" y="223" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">M</text>
  <text x="165" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">left part</text>
  <text x="555" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">right part</text>
</svg>
```

### Sign convention

Signs matter, so fix them now.

- **Shear force** $V$ is positive when it acts downwards on the cut face of the left part (and so upwards on the right part). Equilibrium of the left part then gives a simple rule: $V$ at a section equals the sum of the upward forces to the left of it, minus the downward ones.
- **Bending moment** $M$ is positive when it bends the beam into a smile, concave upwards. This is called **sagging**. The bottom of the beam is stretched and the top is squashed. A negative moment bends the beam into a frown and is called **hogging**: the top is stretched. The rule for calculation: $M$ at a section equals the sum of the moments about the section of all forces to its left, counting clockwise as positive. An upward force to the left of the section gives a sagging moment.

You may use the forces to the right of the section instead, with the directions reversed. Both sides must give the same answer, which is a useful check.

> [!real] Ships hog and sag too
> Naval architects treat a ship's hull as a beam, loaded by its weight and supported by buoyancy. When a wave crest is under the middle of the ship, the ends droop and the hull hogs. When crests support the bow and stern, the middle sags. On 17 June 2013 the 316 m container ship MOL Comfort broke in two in the Indian Ocean when its hull failed in bending amidships. Both halves later sank. The terms hogging and sagging come from shipbuilding.

## Finding V and M by cutting

The direct method is to cut the beam in each region between loads, draw the left part, and apply equilibrium.

### Worked example: a point load on a simply supported beam

A beam spans $L = 6\ \text{m}$ between a pin at A and a roller at B. A 30 kN load acts 2 m from A. Find $V(x)$ and $M(x)$ and the largest bending moment.

Reactions: moments about B give $6R_A = 30 \times 4$, so $R_A = 20\ \text{kN}$ and $R_B = 10\ \text{kN}$.

Region 1, $0 < x < 2$. The only force to the left of the cut is $R_A$:

$$V = 20\ \text{kN}, \qquad M = 20x\ \text{kN m}$$

Region 2, $2 < x < 6$. Now the load is also to the left:

$$V = 20 - 30 = -10\ \text{kN}, \qquad M = 20x - 30(x - 2) = 60 - 10x\ \text{kN m}$$

The shear force is constant in each region and jumps down by 30 kN at the load. The bending moment rises in a straight line to $20 \times 2 = 40\ \text{kN m}$ under the load, then falls in a straight line to zero at B. The largest moment is under the load.

In general, for a load $P$ at distance $a$ from A and $b$ from B, with $a + b = L$:

$$M_{max} = \frac{Pab}{L}$$

Here $30 \times 2 \times 4 / 6 = 40\ \text{kN m}$. With the load at mid-span this becomes $PL/4$, its largest possible value.

### Worked example: a uniform load on a simply supported beam

A beam spans 5 m and carries a UDL of 8 kN/m. Find $V(x)$, $M(x)$ and the largest moment.

Each reaction is $8 \times 5 / 2 = 20\ \text{kN}$. Cut at $x$. To the left are the reaction and a length $x$ of load, with resultant $8x$ acting at its middle, $x/2$ from the cut:

$$V = 20 - 8x, \qquad M = 20x - 8x \cdot \frac{x}{2} = 20x - 4x^{2}$$

The shear force falls in a straight line from $+20\ \text{kN}$ to $-20\ \text{kN}$, passing through zero at mid-span. The bending moment is a parabola. Its maximum is where $\mathrm{d}M/\mathrm{d}x = 20 - 8x = 0$, at $x = 2.5\ \text{m}$:

$$M_{max} = 20 \times 2.5 - 4 \times 2.5^{2} = 25\ \text{kN m}$$

For any span $L$ and load $w$ the same steps give the most used formula in structural engineering:

$$M_{max} = \frac{wL^{2}}{8}$$

Notice the $L^2$. Doubling a span quadruples the bending moment. Notice also that the maximum moment occurred exactly where the shear force was zero. That is not a coincidence.

## How load, shear and moment are linked

Take a short element of the beam, of length $\mathrm{d}x$, carrying a distributed load of intensity $w$ (downwards positive). On its left face act $V$ and $M$. On its right face they have changed slightly, to $V + \mathrm{d}V$ and $M + \mathrm{d}M$.

```figure
caption: A short element of a beam. Balancing the vertical forces gives dV/dx = −w. Balancing moments gives dM/dx = V.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="e1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="e2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="e3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <line x1="290" y1="70" x2="430" y2="70" stroke="#f0a173" stroke-width="2"/>
  <g stroke="#f0a173" stroke-width="2">
    <line x1="290" y1="70" x2="290" y2="112" marker-end="url(#e2)"/>
    <line x1="318" y1="70" x2="318" y2="112" marker-end="url(#e2)"/>
    <line x1="346" y1="70" x2="346" y2="112" marker-end="url(#e2)"/>
    <line x1="374" y1="70" x2="374" y2="112" marker-end="url(#e2)"/>
    <line x1="402" y1="70" x2="402" y2="112" marker-end="url(#e2)"/>
    <line x1="430" y1="70" x2="430" y2="112" marker-end="url(#e2)"/>
  </g>
  <text x="360" y="54" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">w per unit length</text>
  <rect x="280" y="120" width="160" height="40" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="262" y1="198" x2="262" y2="126" stroke="#e4eeb2" stroke-width="4" marker-end="url(#e1)"/>
  <text x="252" y="216" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">V</text>
  <path d="M236 184 A50 50 0 0 1 236 96" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#e1)"/>
  <text x="198" y="146" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">M</text>
  <line x1="458" y1="124" x2="458" y2="196" stroke="#e4eeb2" stroke-width="4" marker-end="url(#e1)"/>
  <text x="468" y="216" fill="#e4eeb2" font-size="16" font-weight="600">V + dV</text>
  <path d="M484 184 A50 50 0 0 0 484 96" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#e1)"/>
  <text x="522" y="146" fill="#e4eeb2" font-size="16" font-weight="600">M + dM</text>
  <line x1="286" y1="250" x2="434" y2="250" stroke="#a9bfb2" stroke-width="2" marker-start="url(#e3)" marker-end="url(#e3)"/>
  <line x1="280" y1="236" x2="280" y2="264" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="440" y1="236" x2="440" y2="264" stroke="#a9bfb2" stroke-width="2"/>
  <text x="360" y="278" fill="#a9bfb2" font-size="15" text-anchor="middle">dx</text>
</svg>
```

Vertical equilibrium, upwards positive:

$$V - w\,\mathrm{d}x - (V + \mathrm{d}V) = 0 \quad\Rightarrow\quad \frac{\mathrm{d}V}{\mathrm{d}x} = -w$$

Moment equilibrium about the right-hand face, clockwise positive. The shear force $V$ on the left face has a lever arm $\mathrm{d}x$, and the load $w\,\mathrm{d}x$ acts at the middle of the element with a lever arm $\mathrm{d}x/2$:

$$M + V\,\mathrm{d}x - w\,\mathrm{d}x\cdot\frac{\mathrm{d}x}{2} - (M + \mathrm{d}M) = 0$$

The term in $(\mathrm{d}x)^2$ is negligible compared with the others as $\mathrm{d}x \to 0$, leaving

$$\frac{\mathrm{d}M}{\mathrm{d}x} = V$$

Combining the two:

$$\frac{\mathrm{d}^{2}M}{\mathrm{d}x^{2}} = -w$$

These three equations are the heart of beam theory. Read them in words.

- The slope of the shear force diagram at any point equals minus the load intensity there.
- The slope of the bending moment diagram at any point equals the shear force there.
- Therefore the bending moment has a maximum or minimum where the shear force passes through zero.

Integrating between two sections $x_1$ and $x_2$ gives the same statements as areas:

$$V_2 - V_1 = -\int_{x_1}^{x_2} w\,\mathrm{d}x, \qquad M_2 - M_1 = \int_{x_1}^{x_2} V\,\mathrm{d}x$$

The change in shear force between two sections equals minus the area of the load diagram between them. The change in bending moment equals the area of the shear force diagram between them.

Concentrated effects are handled separately, because $w$ is infinite at a point load:

- A downward point load $P$ makes the shear force drop suddenly by $P$. An upward reaction makes it jump up. The moment diagram is continuous there but has a sharp change of slope, a kink.
- An applied couple makes the bending moment jump suddenly by the size of the couple, and leaves the shear force unchanged.

| Load on a region | Shear force diagram | Bending moment diagram |
|---|---|---|
| None | constant (horizontal line) | straight sloping line |
| Uniform, $w$ | straight sloping line | parabola |
| Linearly varying | parabola | cubic curve |
| Point load | sudden step | kink |
| Couple | no change | sudden step |

> [!key] Each diagram is the integral of the one above it
> Load, shear force and bending moment form a chain. Integrate the load to get the shear force. Integrate the shear force to get the bending moment. Each integration raises the degree of the curve by one.

## Drawing the diagrams quickly

With the relations in hand you rarely need to cut the beam in every region. Work from left to right.

1. Find the reactions.
2. Shear force: start at zero just off the left end. Step up at every upward force and down at every downward force. Between point loads, fall at a slope of $-w$. The diagram must return to zero at the right end. If it does not, the reactions are wrong.
3. Bending moment: start at zero at a free or simply supported end. Between key points, add the area of the shear force diagram. Mark a maximum wherever the shear force crosses zero. The diagram must end at zero at a free or simply supported end.
4. Sketch the shapes from the table: straight where there is no load, parabolic under a uniform load, curving so that the slope always equals $V$.

In this lesson sagging moments are plotted above the axis, like any graph of a positive quantity. Many structural engineers plot the bending moment on the side of the beam that is in tension, which puts sagging below the axis. Always check which convention a drawing uses.

### Worked example: a beam with an overhang

A beam ABC is 10 m long. It rests on a pin at A ($x = 0$) and a roller at B ($x = 8\ \text{m}$), and overhangs 2 m to C. It carries 10 kN/m between A and B and a 30 kN point load at C. Draw the shear force and bending moment diagrams. Find the largest sagging and hogging moments and the point where the moment is zero.

```figure
caption: Load, shear force and bending moment for the overhanging beam, drawn to scale one under another. The moment peaks where the shear crosses zero, and the beam hogs over support B.
<svg viewBox="0 0 720 460">
  <defs>
    <marker id="b1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="110" y1="36" x2="510" y2="36" stroke="#f0a173" stroke-width="2"/>
  <g stroke="#f0a173" stroke-width="2">
    <line x1="110" y1="36" x2="110" y2="64" marker-end="url(#b1)"/><line x1="160" y1="36" x2="160" y2="64" marker-end="url(#b1)"/>
    <line x1="210" y1="36" x2="210" y2="64" marker-end="url(#b1)"/><line x1="260" y1="36" x2="260" y2="64" marker-end="url(#b1)"/>
    <line x1="310" y1="36" x2="310" y2="64" marker-end="url(#b1)"/><line x1="360" y1="36" x2="360" y2="64" marker-end="url(#b1)"/>
    <line x1="410" y1="36" x2="410" y2="64" marker-end="url(#b1)"/><line x1="460" y1="36" x2="460" y2="64" marker-end="url(#b1)"/>
    <line x1="510" y1="36" x2="510" y2="64" marker-end="url(#b1)"/>
  </g>
  <text x="310" y="26" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">10 kN/m</text>
  <line x1="610" y1="18" x2="610" y2="64" stroke="#f0a173" stroke-width="3.5" marker-end="url(#b1)"/>
  <text x="622" y="34" fill="#f0a173" font-size="14" font-weight="600">30 kN</text>
  <rect x="110" y="68" width="500" height="12" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M110 80 L98 100 L122 100 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M510 80 L499 96 L521 96 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="504" cy="101" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="516" cy="101" r="4" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <text x="134" y="104" fill="#eef3e2" font-size="14">A: 32.5 kN up</text>
  <text x="532" y="104" fill="#eef3e2" font-size="14">B: 77.5 kN up</text>
  <text x="624" y="80" fill="#eef3e2" font-size="14" font-weight="600">C</text>
  <g stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6">
    <line x1="272.5" y1="120" x2="272.5" y2="365"/>
    <line x1="510" y1="112" x2="510" y2="413"/>
  </g>
  <path d="M110 215 L110 185.8 L272.5 215 Z" fill="#4f9a6e" opacity="0.6"/>
  <path d="M272.5 215 L510 257.8 L510 215 Z" fill="#2f6b54" opacity="0.9"/>
  <path d="M510 215 L510 188 L610 188 L610 215 Z" fill="#4f9a6e" opacity="0.6"/>
  <line x1="90" y1="215" x2="640" y2="215" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M110 215 L110 185.8 L510 257.8 L510 188 L610 188 L610 215" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round"/>
  <text x="80" y="220" fill="#a9bfb2" font-size="14" text-anchor="end">V (kN)</text>
  <text x="120" y="176" fill="#e4eeb2" font-size="14" font-weight="600">+32.5</text>
  <text x="500" y="278" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">−47.5</text>
  <text x="560" y="178" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">+30</text>
  <path d="M110 365 L122.5 358.8 L135 353 L147.5 347.8 L160 343 L172.5 338.8 L185 335 L197.5 331.8 L210 329 L222.5 326.8 L235 325 L247.5 323.8 L260 323 L272.5 322.8 L285 323 L297.5 323.8 L310 325 L322.5 326.8 L335 329 L347.5 331.8 L360 335 L372.5 338.8 L385 343 L397.5 347.8 L410 353 L422.5 358.8 L435 365 Z" fill="#4f9a6e" opacity="0.6"/>
  <path d="M435 365 L447.5 371.8 L460 379 L472.5 386.8 L485 395 L497.5 403.8 L510 413 L610 365 Z" fill="#2f6b54" opacity="0.9"/>
  <line x1="90" y1="365" x2="640" y2="365" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M110 365 L122.5 358.8 L135 353 L147.5 347.8 L160 343 L172.5 338.8 L185 335 L197.5 331.8 L210 329 L222.5 326.8 L235 325 L247.5 323.8 L260 323 L272.5 322.8 L285 323 L297.5 323.8 L310 325 L322.5 326.8 L335 329 L347.5 331.8 L360 335 L372.5 338.8 L385 343 L397.5 347.8 L410 353 L422.5 358.8 L435 365 L447.5 371.8 L460 379 L472.5 386.8 L485 395 L497.5 403.8 L510 413 L610 365" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round"/>
  <text x="80" y="362" fill="#a9bfb2" font-size="14" text-anchor="end">M</text>
  <text x="80" y="380" fill="#a9bfb2" font-size="14" text-anchor="end">(kN m)</text>
  <text x="284" y="312" fill="#e4eeb2" font-size="14" font-weight="600">+52.8 at 3.25 m</text>
  <text x="524" y="418" fill="#e4eeb2" font-size="14" font-weight="600">−60 at B</text>
  <circle cx="435" cy="365" r="5" fill="#f0a173"/>
  <text x="398" y="336" fill="#f0a173" font-size="14" font-weight="600">M = 0 at 6.5 m</text>
  <g fill="#a9bfb2" font-size="14" text-anchor="middle">
    <text x="110" y="448">0</text><text x="272" y="448">3.25</text><text x="435" y="448">6.5</text><text x="510" y="448">8</text><text x="610" y="448">10 m</text>
  </g>
</svg>
```

Reactions: moments about A give $8R_B = (10 \times 8) \times 4 + 30 \times 10 = 620$, so $R_B = 77.5\ \text{kN}$. Then $R_A = 80 + 30 - 77.5 = 32.5\ \text{kN}$.

Shear force. Start at A with a step up of 32.5 kN. Under the uniform load it falls at 10 kN per metre, so $V = 32.5 - 10x$. It crosses zero at $x = 3.25\ \text{m}$ and reaches $32.5 - 80 = -47.5\ \text{kN}$ just left of B. The reaction at B lifts it by 77.5 kN to $+30\ \text{kN}$. There is no load between B and C, so it stays at $+30\ \text{kN}$, and the 30 kN load at C returns it to zero. The diagram closes.

Bending moment. Start at zero at A. The first area of the shear diagram is a triangle of height 32.5 kN and base 3.25 m:

$$M_{max} = \tfrac{1}{2} \times 32.5 \times 3.25 = 52.8\ \text{kN m at } x = 3.25\ \text{m}$$

The next area is a triangle of height $-47.5\ \text{kN}$ and base 4.75 m, an area of $-112.8\ \text{kN m}$:

$$M_B = 52.8 - 112.8 = -60\ \text{kN m}$$

Check from the right: the 30 kN load at C, 2 m from B, gives a hogging moment of $30 \times 2 = 60\ \text{kN m}$. It agrees. From B to C the area is $30 \times 2 = +60$, which brings the moment back to zero at the free end.

Between A and B, $M = 32.5x - 5x^{2}$, which is zero at $x = 0$ and at $x = 6.5\ \text{m}$. At 6.5 m the beam changes from sagging to hogging. Such a point is called a **point of contraflexure**.

The largest moment in magnitude is the hogging moment of 60 kN m at B, not the sagging moment in the span. A designer who looked only at mid-span would have missed it.

## Cantilevers

A **cantilever** is fixed at one end and free at the other. Everything it carries must pass through the fixed end, which supplies a vertical reaction and a fixing moment.

The quick way to analyse a cantilever is to cut it and keep the part on the free side. That part has no reactions on it, so the internal forces follow directly from the loads between the cut and the tip.

### Worked example: a cantilever with two loads

A balcony beam projects 3 m from a wall. It carries a UDL of 4 kN/m along its length and a 6 kN load from a railing at its tip. Find the shear force and bending moment at the wall and sketch how they vary.

Measure $s$ from the free end towards the wall. On the part between the tip and the cut there is the tip load, and a length $s$ of uniform load with resultant $4s$ at $s/2$ from the cut. These loads push the free part downwards, and bend it into a frown:

$$|V| = 6 + 4s, \qquad M = -\left(6s + 2s^{2}\right)$$

At the wall, $s = 3\ \text{m}$:

$$|V| = 6 + 12 = 18\ \text{kN}, \qquad M = -(18 + 18) = -36\ \text{kN m}$$

The shear force grows linearly from 6 kN at the tip to 18 kN at the wall. The bending moment is hogging everywhere, zero at the tip and growing as a parabola to 36 kN m at the wall. The top of the beam is in tension along its whole length.

For reference, a cantilever of length $L$ has a root moment of $PL$ under a tip load and $wL^{2}/2$ under a uniform load, four times the $wL^{2}/8$ of a simply supported beam of the same span.

> [!real] Fallingwater, Pennsylvania
> Frank Lloyd Wright's Fallingwater, finished in the late 1930s, has reinforced concrete terraces that cantilever several metres over a waterfall. A cantilever hogs, so its tension steel must be at the top. The engineers on site thought the design had too little and quietly added more bars, but it was still not enough. The terraces sagged as soon as the formwork was removed and kept creeping downwards for decades, reaching about 18 cm at the worst point. In 2002 the main cantilever beams were strengthened with high-strength steel cables tensioned inside them.

> [!real] An aircraft wing is a cantilever
> A wing is a cantilever fixed at the fuselage, loaded upwards by lift. The bending moment is greatest at the wing root, which is why wings are deepest and strongest there and taper towards the tip. In the ultimate load test of the Boeing 787 in 2010, the wings were loaded to 150% of the largest load expected in service, and the tips bent upwards by about 7.6 m without breaking.

## Loads that vary along the beam

When the load intensity is not constant, integrate. The constants of integration come from the conditions at the ends.

### Worked example: a triangular load

A 6 m simply supported beam carries a load that increases linearly from zero at A to 12 kN/m at B, such as water pressure on a vertical board. Find the position and size of the largest bending moment.

The intensity is $w(x) = 2x$ kN/m. The total load is $\tfrac{1}{2} \times 12 \times 6 = 36\ \text{kN}$, acting 4 m from A, so $R_A = 36 \times 2/6 = 12\ \text{kN}$ and $R_B = 24\ \text{kN}$.

Integrate $\mathrm{d}V/\mathrm{d}x = -2x$ with $V(0) = R_A = 12$:

$$V = 12 - x^{2}$$

Integrate $\mathrm{d}M/\mathrm{d}x = V$ with $M(0) = 0$:

$$M = 12x - \frac{x^{3}}{3}$$

Check the far end: $M(6) = 72 - 72 = 0$, as it must be at a roller.

The moment is greatest where $V = 0$: $x^{2} = 12$, so $x = 3.46\ \text{m}$. This is not at mid-span and not under the centroid of the load.

$$M_{max} = 12 \times 3.464 - \frac{3.464^{3}}{3} = 41.57 - 13.86 = 27.7\ \text{kN m}$$

In symbols, for a peak intensity $w_0$: the maximum is at $x = L/\sqrt{3}$ and equals $w_0 L^{2}/(9\sqrt{3})$.

## How the supports shape the moment diagram

The loads on a beam are usually given. The supports are the designer's choice, and they change the bending moments enormously.

Start from $\mathrm{d}^2M/\mathrm{d}x^2 = -w$. For a span of length $L$ under a uniform load, integrating twice gives $M = -\tfrac{1}{2}wx^{2} + C_1 x + C_2$. Let the moments at the two ends be $M_A$ and $M_B$. Fitting the constants to these gives

$$M(x) = \frac{w\,x\,(L - x)}{2} + M_A + (M_B - M_A)\frac{x}{L}$$

The first term is the parabola of a simply supported beam, with its peak of $wL^{2}/8$. The rest is a straight line joining the end moments. So whatever the supports do, the moment diagram of a uniformly loaded span is always the same parabola, hung from a straight line between its end moments. Supports cannot change the shape. They can only raise or lower it. At mid-span:

$$M_{mid} = \frac{wL^{2}}{8} + \frac{M_A + M_B}{2}$$

If the ends are held so that they hog, $M_A$ and $M_B$ are negative and the sagging moment at mid-span is reduced by the same amount. The total height of the diagram, from the end moments to the middle, is always $wL^{2}/8$.

```figure
caption: The same uniform load on the same length of beam with three support arrangements, to one scale. Fixing the ends or moving the supports inwards shares the moment between hogging and sagging.
<svg viewBox="0 0 720 340">
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="130" y="28">Simply supported</text>
    <text x="360" y="28">Fixed at both ends</text>
    <text x="590" y="28">Supports moved in</text>
  </g>
  <g stroke="#eef3e2" stroke-width="4" stroke-linecap="round">
    <line x1="40" y1="60" x2="220" y2="60"/>
    <line x1="270" y1="60" x2="450" y2="60"/>
    <line x1="500" y1="60" x2="680" y2="60"/>
  </g>
  <g fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round">
    <path d="M40 63 L30 80 L50 80 Z"/><path d="M220 63 L210 80 L230 80 Z"/>
    <path d="M537.3 63 L527.3 80 L547.3 80 Z"/><path d="M642.7 63 L632.7 80 L652.7 80 Z"/>
  </g>
  <g stroke="#a9bfb2" stroke-width="3">
    <line x1="267" y1="42" x2="267" y2="80"/><line x1="453" y1="42" x2="453" y2="80"/>
  </g>
  <path d="M267 48l-8 8M267 60l-8 8M267 72l-8 8M453 48l8 8M453 60l8 8M453 72l8 8" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <path d="M40 200 L45 190.3 L50 181.1 L55 172.5 L60 164.4 L65 156.9 L70 150 L75 143.6 L80 137.8 L85 132.5 L90 127.8 L95 123.6 L100 120 L105 116.9 L110 114.4 L115 112.5 L120 111.1 L125 110.3 L130 110 L135 110.3 L140 111.1 L145 112.5 L150 114.4 L155 116.9 L160 120 L165 123.6 L170 127.8 L175 132.5 L180 137.8 L185 143.6 L190 150 L195 156.9 L200 164.4 L205 172.5 L210 181.1 L215 190.3 L220 200 Z" fill="#4f9a6e" opacity="0.6" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M270 200 L270 260 L275 250.3 L280 241.1 L285 232.5 L290 224.4 L295 216.9 L300 210 L305 203.6 L310 197.8 L315 192.5 L320 187.8 L325 183.6 L330 180 L335 176.9 L340 174.4 L345 172.5 L350 171.1 L355 170.3 L360 170 L365 170.3 L370 171.1 L375 172.5 L380 174.4 L385 176.9 L390 180 L395 183.6 L400 187.8 L405 192.5 L410 197.8 L415 203.6 L420 210 L425 216.9 L430 224.4 L435 232.5 L440 241.1 L445 250.3 L450 260 L450 200 Z" fill="#4f9a6e" opacity="0.6" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M500 200 L505 200.3 L510 201.1 L515 202.5 L520 204.4 L525 206.9 L530 210 L535 213.6 L537.3 215.4 L540 212.3 L545 207.1 L550 202.3 L555 198.2 L560 194.6 L565 191.5 L570 189 L575 187.1 L580 185.7 L585 184.8 L590 184.6 L595 184.8 L600 185.7 L605 187.1 L610 189 L615 191.5 L620 194.6 L625 198.2 L630 202.3 L635 207.1 L640 212.3 L642.7 215.4 L645 213.6 L650 210 L655 206.9 L660 204.4 L665 202.5 L670 201.1 L675 200.3 L680 200 Z" fill="#4f9a6e" opacity="0.6" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="30" y1="200" x2="230" y2="200"/><line x1="260" y1="200" x2="460" y2="200"/><line x1="490" y1="200" x2="690" y2="200"/>
  </g>
  <g fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">
    <text x="130" y="100">+wL²/8</text>
    <text x="360" y="160">+wL²/24</text>
    <text x="360" y="284">−wL²/12 at each end</text>
    <text x="590" y="172">+0.021 wL²</text>
    <text x="590" y="242">−0.021 wL² at supports</text>
  </g>
  <g fill="#a9bfb2" font-size="14" text-anchor="middle">
    <text x="130" y="322">largest: 0.125 wL²</text>
    <text x="360" y="322">largest: 0.083 wL²</text>
    <text x="590" y="322">largest: 0.021 wL²</text>
  </g>
</svg>
```

| Support arrangement, uniform load $w$ | Largest hogging moment | Largest sagging moment |
|---|---|---|
| Simply supported | 0 | $wL^{2}/8$ at mid-span |
| Cantilever | $wL^{2}/2$ at the wall | 0 |
| Fixed at both ends | $wL^{2}/12$ at each end | $wL^{2}/24$ at mid-span |
| Fixed at one end, simply supported at the other | $wL^{2}/8$ at the fixed end | $9wL^{2}/128$ |
| Two equal spans, continuous over the middle support | $wL^{2}/8$ over the middle support | $9wL^{2}/128$ in each span |

The first two rows are determinate and come from statics. The last three are indeterminate. Their end moments depend on how the beam deflects, and you will derive them in [[civil/bending]]. But once an end moment is known, the hanging-parabola rule gives the rest: for the fixed-ended beam, $wL^{2}/8 - wL^{2}/12 = wL^{2}/24$.

Three practical lessons follow.

- **Continuity saves material.** Running a beam over several supports, or fixing its ends, makes hogging moments at the supports that relieve the spans. The largest moment falls from $wL^{2}/8$ to $wL^{2}/12$ or less.
- **Overhangs help.** A short overhang beyond each support creates a hogging moment there, which lifts the whole parabola and reduces the sagging in the middle.
- **Hinges can be placed where the moment is zero.** A hinge at a point of contraflexure changes nothing for that loading, but makes the beam determinate. This is the idea behind the Gerber beam in [[civil/loads]].

Reinforced concrete follows the moment diagram exactly. Concrete is weak in tension, so steel bars are placed on the tension side: at the bottom where the beam sags, at the top where it hogs. In a continuous beam the bars are at the bottom in the middle of each span and at the top over each support, and in a cantilever they are at the top throughout.

### Worked example: where should the two supports go?

A uniform plank of length $L$ carries a uniform load $w$ along its whole length, including its own weight. It is to rest on two supports placed symmetrically, each a distance $a$ from an end. Find the value of $a$ that makes the largest bending moment as small as possible. Then compare a 6 m plank carrying 0.5 kN/m on supports at its ends and at the best positions.

Each reaction is $wL/2$.

Hogging moment at a support, from the overhang alone: $M_s = -\tfrac{1}{2}wa^{2}$.

Sagging moment at the centre, taking the left half. The reaction $wL/2$ acts at a distance $(L/2 - a)$ from the centre, and the load on the half plank, $wL/2$, acts at $L/4$ from the centre:

$$M_c = \frac{wL}{2}\left(\frac{L}{2} - a\right) - \frac{wL}{2}\cdot\frac{L}{4} = \frac{wL^{2}}{8} - \frac{wLa}{2}$$

As $a$ increases, the hogging moment grows and the sagging moment shrinks. The largest moment in the plank is smallest when the two are equal in size:

$$\frac{wa^{2}}{2} = \frac{wL^{2}}{8} - \frac{wLa}{2} \quad\Rightarrow\quad 4a^{2} + 4La - L^{2} = 0$$

The positive root is

$$a = \frac{\sqrt{2} - 1}{2}L = 0.207L$$

The moment is then $\tfrac{1}{2}w(0.207L)^{2} = 0.0214\,wL^{2}$, compared with $0.125\,wL^{2}$ for supports at the ends. That is 5.8 times smaller.

For the 6 m plank: supports at the ends give $0.5 \times 6^{2}/8 = 2.25\ \text{kN m}$. Supports 1.24 m in from each end give $0.0214 \times 0.5 \times 36 = 0.39\ \text{kN m}$. Nothing was added to the plank. Only the supports moved. This is why long loads on a lorry, shelves and scaffold boards are supported at about a fifth of their length from each end.

> [!try] Find the sweet spot with a metre rule
> Lay a flexible metre rule across two pencils at its ends and load it evenly with coins. Note the sag. Move the pencils in to the 21 cm and 79 cm marks. The middle sags far less and the ends droop a little. You have made the hogging and sagging moments equal.

## Going deeper

### One expression for the whole beam

Writing a new expression for $M$ in every region is tedious. **Macaulay brackets** avoid it. Define

$$\langle x - a \rangle^{n} = \begin{cases} 0 & x < a \\ (x - a)^{n} & x \ge a \end{cases}$$

A term in angle brackets is switched on only after $x$ passes $a$. Each load then contributes one term to the bending moment, valid for the whole beam:

- a downward point load $P$ at $x = a$ contributes $-P\langle x - a\rangle^{1}$, and an upward reaction $R$ contributes $+R\langle x - a\rangle^{1}$,
- a uniform load $w$ starting at $x = a$ contributes $-\tfrac{1}{2}w\langle x - a\rangle^{2}$. If it stops at $x = b$, add $+\tfrac{1}{2}w\langle x - b\rangle^{2}$ to cancel it beyond that point.

Brackets integrate like ordinary powers: $\int \langle x - a\rangle^{n}\,\mathrm{d}x = \langle x - a\rangle^{n+1}/(n+1)$.

For the overhanging beam above, the reaction at A acts from $x = 0$, the uniform load runs from 0 and stops at 8 m, and the reaction at B switches on at 8 m:

$$M(x) = 32.5x - 5x^{2} + 5\langle x - 8\rangle^{2} + 77.5\langle x - 8\rangle$$

Check at $x = 9\ \text{m}$: $292.5 - 405 + 5 + 77.5 = -30\ \text{kN m}$, which is the 30 kN load times its 1 m lever arm. Check at the tip, $x = 10\ \text{m}$: $325 - 500 + 20 + 155 = 0$. A single expression like this is what you will integrate twice in [[civil/bending]] to find deflections.

### Loads that move

A bridge must carry a vehicle wherever it happens to be. For a single load $P$ at a distance $a$ from the left support, the moment under the load is $Pa(L - a)/L$, greatest when the load is at mid-span, where it equals $PL/4$. A graph of the effect at one fixed section as a unit load moves across the span is called an **influence line**. It tells the designer where to place loads to produce the worst case, and it is the reason for the pattern loading you met in [[civil/loads]].

With more than one moving load, the worst position is less obvious.

### Worked example: two axles crossing a bridge

A vehicle has two axles, each applying 60 kN, spaced 3 m apart. It crosses a simply supported span of 10 m. Find the largest bending moment that occurs anywhere in the beam, and the position of the vehicle that causes it.

Let the front axle be at $x$ and the rear axle at $x + 3$, both on the span. Moments about the right support give the left reaction:

$$R_A = \frac{60(10 - x) + 60(10 - x - 3)}{10} = 6(17 - 2x)$$

Between point loads the moment diagram is straight, so the largest moment is under an axle. Under the axle at $x$:

$$M(x) = R_A\,x = 6x(17 - 2x) = 102x - 12x^{2}$$

Set $\mathrm{d}M/\mathrm{d}x = 102 - 24x = 0$: $x = 4.25\ \text{m}$. Then $R_A = 6 \times 8.5 = 51\ \text{kN}$ and

$$M_{max} = 51 \times 4.25 = 216.75\ \text{kN m}$$

The axles are at 4.25 m and 7.25 m. The resultant of the two loads is at 5.75 m, so the centre of the span, at 5 m, lies exactly half-way between the critical axle and the resultant. This is a general rule for a group of moving loads.

Compare two tempting guesses. With the vehicle centred on the span, axles at 3.5 m and 6.5 m, $R_A = 60\ \text{kN}$ and the moment under each axle is $60 \times 3.5 = 210\ \text{kN m}$. With one axle exactly at mid-span, axles at 5 m and 8 m, $R_A = 42\ \text{kN}$ and the moment is again $42 \times 5 = 210\ \text{kN m}$. The true maximum is 3% larger than either. In symbols, for two equal loads $P$ a distance $d$ apart, $M_{max} = P(L - d/2)^{2}/(2L)$, provided both loads are on the span.

### What statics cannot give

Everything in this lesson needed only equilibrium, so it applies to determinate beams. For a beam fixed at both ends there are four unknown reactions and only two useful equations. The missing information is geometric: the slope of the beam must be zero at each wall. Turning a bending moment into a slope and a deflection needs the stiffness of the beam, which is the subject of the next lesson.

## Explore it

```lab
title: Moment under a moving load
intro: Move a point load along a simply supported beam that also carries a uniform load, and watch the reactions and the bending moment under the load.
var L = 6 | 2..12 step 0.5 | Span | m
var P = 30 | 0..100 step 5 | Point load | kN
var w = 8 | 0..30 step 1 | Uniform load | kN/m
var f = 0.33 | 0..1 step 0.01 | Load position as a fraction of the span |
out RA = w*L/2 + P*(1-f) | Left reaction | kN
out RB = w*L/2 + P*f | Right reaction | kN
out Mp = P*f*(1-f)*L + w*L^2*f*(1-f)/2 | Bending moment under the point load | kN m
out Mmax = P*L/4 + w*L^2/8 | Moment with the load at mid-span | kN m
plot Mp vs f | Moment under the load against its position
line peak = P*L/4 + w*L^2/8 | PL/4 + wL²/8
try: Predict the position that gives the largest moment under the load, then check. Set the uniform load to zero and double the span: by what factor does the peak moment change? Now set the point load to zero and double the span again. Explain the difference using the two formulas.
```

## Formulas to know

- $\dfrac{\mathrm{d}V}{\mathrm{d}x} = -w$ :: the shear force falls at a rate equal to the load intensity
- $\dfrac{\mathrm{d}M}{\mathrm{d}x} = V$ :: the slope of the bending moment diagram is the shear force, so $M$ peaks where $V = 0$
- $M_2 - M_1 = \displaystyle\int_{x_1}^{x_2} V\,\mathrm{d}x$ :: the change in bending moment is the area of the shear force diagram
- $M_{max} = \dfrac{wL^{2}}{8}$ :: simply supported beam under a uniform load
- $M_{max} = \dfrac{Pab}{L}$ :: simply supported beam with a point load at $a$ from one end and $b$ from the other; $PL/4$ at mid-span
- $M_{root} = -PL,\quad M_{root} = -\dfrac{wL^{2}}{2}$ :: cantilever with a tip load, and with a uniform load
- $M_{mid} = \dfrac{wL^{2}}{8} + \dfrac{M_A + M_B}{2}$ :: mid-span moment of any uniformly loaded span with end moments $M_A$ and $M_B$ (hogging negative)
- $a = 0.207L$ :: overhang at each end that minimises the largest moment in a uniformly loaded beam on two supports
- $M_{max} = \dfrac{w_0 L^{2}}{9\sqrt{3}}$ :: simply supported beam under a triangular load, at $L/\sqrt{3}$ from the zero end

## Watch out

- Do not replace a distributed load by its resultant when finding $V$ and $M$ inside the loaded length. Use only the part of the load on the side of the cut you kept.
- The largest bending moment is where the shear force is zero or changes sign, which is not always at mid-span and not always under a load. Check the supports of overhanging and continuous beams as well.
- A point load causes a step in the shear force and only a kink in the bending moment. A couple causes a step in the bending moment and nothing in the shear force.
- Hogging and sagging are about which face is in tension. In a cantilever carrying downward load the top is in tension, the opposite of a simply supported beam.
- Check which way a bending moment diagram is drawn. Some engineers plot sagging upwards, others plot the moment on the tension side.
- The bending moment under a uniform load grows with the square of the span. A beam that is fine at 3 m is not fine at 6 m with a little extra depth.
- Both diagrams must close: shear back to zero at the far end, and moment back to zero at a free or simply supported end. If they do not, find the mistake before going on.

## Check yourself

1. [mcq] A beam is sagging at a certain section. Which statement is correct?
   - ( ) The top of the beam is in tension there
   - (x) The bottom of the beam is in tension there
   - ( ) The shear force must be zero there
   - ( ) The beam must be a cantilever
   > Sagging bends the beam concave upwards, like a smile. The bottom fibres are stretched and the top fibres are compressed.
2. [mcq] Along a part of a beam that carries a uniformly distributed load, the shear force diagram and bending moment diagram are
   - ( ) both straight lines
   - ( ) constant and a straight line
   - (x) a straight sloping line and a parabola
   - ( ) a parabola and a cubic
   > $\mathrm{d}V/\mathrm{d}x = -w$ is constant, so $V$ is linear. $\mathrm{d}M/\mathrm{d}x = V$ is linear, so $M$ is quadratic.
3. [mcq] At a section where the shear force diagram crosses zero, the bending moment
   - ( ) is zero
   - (x) has a local maximum or minimum
   - ( ) has a sudden step
   - ( ) changes from sagging to hogging
   > $\mathrm{d}M/\mathrm{d}x = V$, so where $V = 0$ the moment diagram has zero slope: a turning point.
4. [num] A simply supported beam spans 4 m and carries a single 20 kN load at mid-span. Find the largest bending moment in kN m.
   = 20 ± 0.1 kN m | calc: 20*4/4
   > $M_{max} = PL/4 = 20 \times 4/4 = 20\ \text{kN m}$.
5. [num] A simply supported beam spans 5 m and carries a uniform load of 6 kN/m. Find the largest bending moment in kN m.
   = 18.75 ± 0.1 kN m | calc: 6*5^2/8
   > $M_{max} = wL^2/8 = 6 \times 25/8 = 18.75\ \text{kN m}$.
6. [mcq] At a point on a beam where a downward point load is applied, with no couple,
   - ( ) the bending moment has a step and the shear force a kink
   - (x) the shear force has a step and the bending moment a kink
   - ( ) both diagrams have a step
   - ( ) neither diagram changes
   > The point load changes $V$ suddenly by $P$. Since $\mathrm{d}M/\mathrm{d}x = V$, the slope of $M$ changes suddenly, giving a kink, but $M$ itself is continuous.
7. [num] A cantilever 2.5 m long carries a 4 kN load at its free end. Find the magnitude of the bending moment at the fixed end in kN m.
   = 10 ± 0.05 kN m | calc: 4*2.5
   > $M = PL = 4 \times 2.5 = 10\ \text{kN m}$, hogging.
8. [num] A simply supported beam spans 8 m and carries a 40 kN point load 3 m from the left support. Find the largest bending moment in kN m.
   = 75 ± 0.4 kN m | calc: 40*3*5/8
   > $M_{max} = Pab/L = 40 \times 3 \times 5/8 = 75\ \text{kN m}$, under the load.
9. [mcq] A beam is fixed at both ends and carries a uniform load. Compared with the same beam simply supported, the sagging moment at mid-span is
   - ( ) the same, $wL^2/8$
   - ( ) two thirds as large
   - (x) one third as large, $wL^2/24$
   - ( ) zero
   > The end moments are $-wL^2/12$. The parabola of height $wL^2/8$ hangs from them, leaving $wL^2/8 - wL^2/12 = wL^2/24$ at mid-span.
10. [num] A simply supported beam spans 6 m and carries a uniform load of 12 kN/m together with a 30 kN point load at mid-span. Find the largest bending moment in kN m.
   = 99 ± 0.5 kN m | calc: 12*6^2/8 + 30*6/4
   > Both effects peak at mid-span, so they add: $12 \times 36/8 + 30 \times 6/4 = 54 + 45 = 99\ \text{kN m}$.
11. [mcq] A reinforced concrete balcony cantilevers from a building. Its main reinforcing bars should be placed
   - (x) near the top surface, because the top is in tension
   - ( ) near the bottom surface, because the bottom is in tension
   - ( ) at mid-depth, where the stress is greatest
   - ( ) only at the free end
   > A cantilever under downward load hogs along its whole length, so the top is in tension. Steel placed at the bottom by mistake has caused real balcony collapses.
12. [num] The shear force in a beam is $+18\ \text{kN}$ at the left support, where the bending moment is zero, and falls linearly to $-6\ \text{kN}$ at a section 4 m away. Find the bending moment at that section in kN m.
   = 24 ± 0.2 kN m | calc: (18 + (-6))/2*4
   > The change in $M$ is the area under the shear diagram: average shear $(18 - 6)/2 = 6\ \text{kN}$ over 4 m gives 24 kN m.
13. [num] For the beam in question 12, find the largest bending moment between the two sections in kN m.
   = 27 ± 0.2 kN m | calc: 0.5*18*3
   > The shear falls by 24 kN in 4 m, 6 kN per metre, so it is zero 3 m from the support. The area of the triangle up to there is $\tfrac12 \times 18 \times 3 = 27\ \text{kN m}$.
14. [num] A beam is supported at A ($x = 0$) and B ($x = 6\ \text{m}$) and overhangs to $x = 8\ \text{m}$. It carries 9 kN/m over its full 8 m length. Find the largest sagging bending moment in kN m.
   = 32 ± 0.3 kN m | calc: (9*8 - 9*8*4/6)^2/(2*9)
   > $6R_B = 72 \times 4$, so $R_B = 48\ \text{kN}$ and $R_A = 24\ \text{kN}$. $V = 24 - 9x$ is zero at $x = 2.667\ \text{m}$. $M_{max} = R_A^2/(2w) = 24^2/18 = 32\ \text{kN m}$.
15. [num] For the beam in question 14, find the distance from A of the point of contraflexure, in metres.
   = 5.333 ± 0.03 m | calc: 2*24/9
   > Between A and B, $M = 24x - 4.5x^2 = 0$ gives $x = 24/4.5 = 5.33\ \text{m}$. Beyond that the beam hogs, reaching $-9 \times 2 \times 1 = -18\ \text{kN m}$ at B.
16. [num] A simply supported beam spans 9 m and carries a load that increases linearly from zero at one end to 18 kN/m at the other. Find the largest bending moment in kN m.
   = 93.5 ± 0.9 kN m | calc: 18*9^2/(9*sqrt(3))
   > $M_{max} = w_0 L^2/(9\sqrt{3}) = 18 \times 81/15.59 = 93.5\ \text{kN m}$, at $L/\sqrt{3} = 5.20\ \text{m}$ from the zero end.
17. [num] A uniformly loaded scaffold board 4.8 m long is to rest on two supports placed symmetrically so that the largest bending moment is as small as possible. How far from each end should the supports be, in metres?
   = 0.994 ± 0.01 m | calc: (sqrt(2)-1)/2*4.8
   > $a = 0.2071L = 0.2071 \times 4.8 = 0.994\ \text{m}$.
18. [num] A simply supported beam spans 6 m. A clockwise couple of 30 kN m is applied to it 2 m from the left support, and there is no other load. Find the largest magnitude of bending moment in the beam in kN m.
   = 20 ± 0.2 kN m | calc: 30*4/6
   > The reactions form a couple of $30/6 = 5\ \text{kN}$: down at the left, up at the right. Just left of the couple $M = -5 \times 2 = -10\ \text{kN m}$. The applied couple makes $M$ jump by 30 to $+20\ \text{kN m}$, and it then falls linearly to zero over the remaining 4 m. The largest magnitude is 20 kN m.
19. [num] A span of 8 m in a continuous beam carries a uniform load of 15 kN/m. The hogging moments at its two ends are 60 kN m and 40 kN m. Find the bending moment at mid-span in kN m (sagging positive).
   = 70 ± 0.5 kN m | calc: 15*8^2/8 - (60+40)/2
   > $M_{mid} = wL^2/8 + (M_A + M_B)/2 = 120 + (-60 - 40)/2 = 70\ \text{kN m}$.
20. [num] A cantilever 4 m long carries a triangular load that is 9 kN/m at the fixed end and falls linearly to zero at the free end. Find the magnitude of the bending moment at the fixed end in kN m.
   = 24 ± 0.2 kN m | calc: 0.5*9*4*(4/3)
   > The resultant is $\tfrac12 \times 9 \times 4 = 18\ \text{kN}$, acting one third of the length from the larger end, $4/3\ \text{m}$ from the wall. $M = 18 \times 1.333 = 24\ \text{kN m}$. In symbols, $w_0L^2/6$.
21. [num] A vehicle with two axles, each applying 80 kN, 4 m apart, crosses a simply supported span of 12 m. Find the largest bending moment that occurs in the beam in kN m.
   = 333.3 ± 3 kN m | calc: 80*(12 - 4/2)^2/(2*12)
   > $M_{max} = P(L - d/2)^2/(2L) = 80 \times 10^2/24 = 333.3\ \text{kN m}$, with one axle $L/2 - d/4 = 5\ \text{m}$ from a support. With one axle at mid-span the moment would be only 320 kN m.
22. [num] A beam 10 m long rests on supports at $x = 2\ \text{m}$ and $x = 8\ \text{m}$. It carries 6 kN/m along its whole length and a 10 kN point load at the left tip, $x = 0$. Find the largest sagging bending moment in kN m.
   = 5.93 ± 0.1 kN m | calc: (6*10 + 10 - (6*10*3 - 10*2)/6 - 10 - 6*2)^2/(2*6) - (10*2 + 6*2*1)
   > Moments about the left support: $6R_2 = 60 \times 3 - 10 \times 2 = 160$, so $R_2 = 26.67\ \text{kN}$ and $R_1 = 43.33\ \text{kN}$. Moment at the left support: $-(10 \times 2 + 6 \times 2 \times 1) = -32\ \text{kN m}$. Shear just right of it: $-10 - 12 + 43.33 = 21.33\ \text{kN}$, falling at 6 kN/m, so zero 3.556 m further on. The triangle's area is $21.33^2/12 = 37.93\ \text{kN m}$, so $M_{max} = -32 + 37.93 = 5.93\ \text{kN m}$. The beam hogs over most of its length.
23. [open] Starting from a free-body diagram of a short element of a beam, derive the relations between load intensity, shear force and bending moment. State the sign convention you use and explain why the term in $(\mathrm{d}x)^2$ can be dropped.
   > Mark scheme: element of length $\mathrm{d}x$ with $V$, $M$ on the left face and $V + \mathrm{d}V$, $M + \mathrm{d}M$ on the right, load $w\,\mathrm{d}x$ downwards; clear statement of positive directions (sagging positive, $V$ positive up on the left face). Vertical equilibrium gives $\mathrm{d}V/\mathrm{d}x = -w$. Moments about one face give $\mathrm{d}M = V\,\mathrm{d}x - \tfrac12 w(\mathrm{d}x)^2$; dividing by $\mathrm{d}x$ and letting $\mathrm{d}x \to 0$, the last term is proportional to $\mathrm{d}x$ and vanishes, leaving $\mathrm{d}M/\mathrm{d}x = V$. Hence $\mathrm{d}^2M/\mathrm{d}x^2 = -w$. Credit the consequences: $M$ is a maximum where $V = 0$; areas give changes; steps at point loads and couples.
24. [open] A 3 m wooden shelf sags badly in the middle when it rests on a bracket at each end. Without changing the board, suggest two different changes to the supports that would reduce the bending, and explain each using the bending moment diagram.
   > Mark scheme: (1) move the two brackets inwards to about 0.2 of the length from each end (about 0.62 m): the overhangs create hogging moments at the brackets that lift the parabola, reducing the largest moment from $wL^2/8$ to about $0.021wL^2$, nearly six times smaller. (2) Add a third bracket at the middle: each half now spans 1.5 m, and the moment depends on span squared, so the simple-span value falls by four; as a continuous beam the largest moment is the hogging $w(L/2)^2/8$ over the middle bracket. (3) Fix the ends rigidly to the wall: end hogging moments $wL^2/12$ leave $wL^2/24$ at mid-span. A full answer sketches or describes the diagram in each case and notes that the total parabola height $wL^2/8$ per span is unchanged, only shared between hogging and sagging.

## Key terms

- **Beam**: a member that carries loads acting across its length by bending.
- **Shear force**: the internal force across a beam at a section, equal to the net transverse force on one side of it.
- **Bending moment**: the internal moment at a section, equal to the net moment about it of the forces on one side.
- **Sagging**: bending that makes a beam concave upwards, with tension at the bottom; taken as positive.
- **Hogging**: bending that makes a beam concave downwards, with tension at the top.
- **Cantilever**: a beam fixed at one end and free at the other.
- **Simply supported**: resting on a pin and a roller, so that the ends are free to rotate.
- **Overhang**: the part of a beam that projects beyond a support.
- **Point of contraflexure**: a section where the bending moment is zero and changes sign.
- **Continuous beam**: a beam that runs over more than two supports without a break.
- **Macaulay brackets**: a notation, $\langle x - a\rangle$, for a term that is zero until $x$ passes $a$, used to write one expression for a whole beam.
- **Influence line**: a graph of the effect at one fixed section as a unit load moves along the beam.
