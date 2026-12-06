---
id: bending
title: Bending stress and deflection: why I-beams work
stage: Beams and columns
minutes: 90
summary: Turn a bending moment into stresses and deflections, calculate the second moment of area of any section, check a beam for bending, shear and stiffness, and explain why material placed far from the neutral axis does the most work.
real: Why a ruler is a hundred times stiffer on edge than flat
keywords: bending stress, flexure formula, second moment of area, moment of inertia of a section, section modulus, neutral axis, i-beam, h-beam, box section, hollow tube, shear stress, deflection, sag, stiffness, young's modulus, euler-bernoulli, curvature, parallel axis theorem, how much will it sag, my shelf is bending, my bridge bends too much, why is a tube stronger, which way up should the plank go, how thick should the beam be, bouncy floor, laminated beam, glue line
builds: shelf, bookcase, paper bridge, popsicle-stick bridge, balsa bridge, beam bridge, treehouse, deck, loft bed, workbench, skate ramp, diving board, drone arm, robot arm, bicycle frame, crane, pergola, floor joist
prereq: beams
---

## First look

Hold a plastic ruler flat and bend it. It curves easily. Turn it on edge and try again. It hardly moves. Nothing about the material has changed, and the cross-sectional area is the same. Only the arrangement of the material relative to the direction of bending is different. For a 30 mm by 3 mm ruler the difference in stiffness is a factor of 100.

In [[civil/beams]] you learned to find the bending moment and shear force at every section of a beam. This lesson turns those into the things that decide whether a beam is good enough: the stress in the material and the deflection of the beam. You will derive the flexure formula, learn to calculate the one property of a cross-section that matters most, and see why steel beams are rolled into the shape of a letter I. By the end you will be able to choose the size of a real beam for both strength and stiffness.

## What bending does to a beam

Consider a length of beam under a constant bending moment and no shear force, a state called **pure bending**. Draw straight lines across its side before loading. After loading, experiments show that the lines are still straight, but they have tilted towards each other. This observation is the foundation of beam theory:

> [!key] Plane sections remain plane
> Cross-sections that are flat and at right angles to the beam before bending stay flat and at right angles to the bent axis. This is the Euler-Bernoulli assumption. It is very accurate for beams whose length is more than about ten times their depth.

In a sagging beam the lines tilt so that the top of the beam gets shorter and the bottom gets longer. Somewhere in between there must be a layer that does not change length. This is the **neutral surface**. Where it crosses a cross-section is the **neutral axis**.

```figure
caption: A sagging beam bends into an arc. Fibres above the neutral axis shorten and fibres below it stretch, in proportion to their distance from it, so the stress varies in a straight line across the depth.
<svg viewBox="0 0 720 300">
  <path d="M165 159.9 A150 150 0 0 0 315 159.9 L355 229.2 A230 230 0 0 1 125 229.2 Z" fill="#2f6b54"/>
  <path d="M165 159.9 A150 150 0 0 0 315 159.9" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round"/>
  <path d="M125 229.2 A230 230 0 0 0 355 229.2" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <path d="M145 194.5 A190 190 0 0 0 335 194.5" fill="none" stroke="#eef3e2" stroke-width="2" stroke-dasharray="7 6"/>
  <line x1="240" y1="30" x2="125" y2="229.2" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="240" y1="30" x2="355" y2="229.2" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <circle cx="240" cy="30" r="4" fill="#a9bfb2"/>
  <text x="254" y="34" fill="#a9bfb2" font-size="14">centre of curvature</text>
  <text x="314" y="118" fill="#a9bfb2" font-size="15" font-weight="600">R</text>
  <text x="240" y="76" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">θ</text>
  <text x="372" y="164" fill="#f0a173" font-size="14" font-weight="600">shortened</text>
  <text x="372" y="200" fill="#eef3e2" font-size="14" font-weight="600">neutral axis</text>
  <text x="372" y="236" fill="#e4eeb2" font-size="14" font-weight="600">stretched</text>
  <text x="515" y="84" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Section</text>
  <text x="620" y="84" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Stress</text>
  <rect x="490" y="110" width="50" height="140" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <line x1="478" y1="180" x2="690" y2="180" stroke="#eef3e2" stroke-width="2" stroke-dasharray="7 6"/>
  <path d="M620 110 L570 110 L620 180 Z" fill="#f0a173" opacity="0.55"/>
  <path d="M620 180 L670 250 L620 250 Z" fill="#e4eeb2" opacity="0.55"/>
  <path d="M570 110 L670 250" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="620" y1="104" x2="620" y2="256" stroke="#a9bfb2" stroke-width="2"/>
  <text x="560" y="128" fill="#f0a173" font-size="14" font-weight="600" text-anchor="end">C</text>
  <text x="682" y="244" fill="#e4eeb2" font-size="14" font-weight="600">T</text>
  <text x="632" y="150" fill="#eef3e2" font-size="15" font-weight="600">σ = My/I</text>
</svg>
```

Take a short length of beam that subtends an angle $\theta$ at the centre of curvature, and let $R$ be the **radius of curvature** of the neutral surface. A fibre on the neutral surface has length $R\theta$, before and after bending. A fibre at a height $y$ above the neutral surface lies on a circle of radius $R - y$, so its length after bending is $(R - y)\theta$. Its strain is the change in length divided by the original length:

$$\varepsilon = \frac{(R - y)\theta - R\theta}{R\theta} = -\frac{y}{R}$$

The strain is proportional to the distance from the neutral axis. Fibres above it ($y > 0$) are compressed in a sagging beam, and fibres below it are stretched. The quantity $\kappa = 1/R$ is the **curvature** of the beam.

## The flexure formula

Now add the material. For a linear elastic material, stress is Young's modulus $E$ times strain (Hooke's law, from [[mechanical/solid-mechanics]]):

$$\sigma = E\varepsilon = -\frac{E y}{R}$$

The stress also varies in a straight line across the depth, from the largest compression at one face to the largest tension at the other. Two conditions tie this stress distribution to the forces on the section.

**No net axial force.** A beam under transverse load has $N = 0$. Summing the stress over the area $A$ of the section:

$$N = \int_A \sigma\,\mathrm{d}A = -\frac{E}{R}\int_A y\,\mathrm{d}A = 0 \quad\Rightarrow\quad \int_A y\,\mathrm{d}A = 0$$

The first moment of area about the neutral axis is zero. That is the definition of an axis through the centroid. So the neutral axis passes through the centroid of the cross-section.

**The stresses add up to the bending moment.** The force on an element of area is $\sigma\,\mathrm{d}A$ and its lever arm about the neutral axis is $y$. Compression above and tension below combine into a sagging moment:

$$M = -\int_A \sigma\,y\,\mathrm{d}A = \frac{E}{R}\int_A y^{2}\,\mathrm{d}A = \frac{EI}{R}$$

where

$$I = \int_A y^{2}\,\mathrm{d}A$$

is the **second moment of area** of the section about its neutral axis, with units of $\text{m}^4$ or $\text{mm}^4$. Putting the pieces together gives the two central results of beam theory:

$$\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}$$

in magnitude. The first part is the **flexure formula**:

$$\sigma = \frac{My}{I}$$

The stress is greatest at the fibre furthest from the neutral axis, at a distance $c$. Defining the **elastic section modulus** $Z = I/c$,

$$\sigma_{max} = \frac{Mc}{I} = \frac{M}{Z}$$

The second part, $M = EI/R$, says that the curvature of a beam is proportional to the bending moment. The product $EI$ is the **flexural rigidity**: a material property $E$ times a geometric property $I$.

Notice what is not in the flexure formula. Young's modulus does not appear. For a given bending moment, the stress in a steel beam and a timber beam of the same shape is identical. $E$ matters only for how much the beam curves.

The assumptions are worth listing, because every one of them has a limit: the beam is straight and slender, the material is linear elastic with the same $E$ in tension and compression, plane sections remain plane, and the section is symmetrical about the plane of loading.

### Worked example: a floor joist, on edge and flat

A timber joist 50 mm wide and 200 mm deep spans 4 m, simply supported, and carries a uniform load of 2 kN/m. Find the largest bending stress. What would it be if the joist were laid flat?

Largest moment: $M = wL^{2}/8 = 2 \times 4^{2}/8 = 4\ \text{kN m} = 4 \times 10^{6}\ \text{N mm}$.

For a rectangle of width $b$ and depth $d$ (derived in the next section), $I = bd^{3}/12$ and $c = d/2$, so $Z = bd^{2}/6$.

On edge: $Z = 50 \times 200^{2}/6 = 333\,300\ \text{mm}^3$.

$$\sigma_{max} = \frac{4 \times 10^{6}}{333\,300} = 12.0\ \text{MPa}$$

Laid flat, $b = 200\ \text{mm}$ and $d = 50\ \text{mm}$: $Z = 200 \times 50^{2}/6 = 83\,300\ \text{mm}^3$ and

$$\sigma_{max} = \frac{4 \times 10^{6}}{83\,300} = 48.0\ \text{MPa}$$

The same piece of wood is four times as highly stressed when laid flat, enough to break most softwoods. Its second moment of area is 16 times smaller, so it would also sag 16 times as much. Working in newtons and millimetres gives stress directly in $\text{N/mm}^2$, which is the same as MPa.

## The second moment of area

The second moment of area measures how far the material of a section lies from the neutral axis, with distance counted squared.

**Rectangle.** For width $b$ and depth $d$, take a strip of height $\mathrm{d}y$ at distance $y$ from the centroidal axis. Its area is $b\,\mathrm{d}y$:

$$I = \int_{-d/2}^{d/2} y^{2}\,b\,\mathrm{d}y = b\left[\frac{y^{3}}{3}\right]_{-d/2}^{d/2} = \frac{bd^{3}}{12}$$

The depth is cubed. Doubling the depth of a beam makes it eight times as stiff and, through $Z = bd^{2}/6$, four times as strong. Doubling the width only doubles both.

**Circle.** For a solid circle of diameter $D$, $I = \pi D^{4}/64$. For a tube with outer diameter $D$ and inner diameter $d$, subtract the hole: $I = \pi(D^{4} - d^{4})/64$.

**The parallel axis theorem.** Real sections are built from simple shapes whose own centroids are not on the neutral axis of the whole. Let a shape of area $A$ have second moment $I_c$ about an axis through its own centroid. About a parallel axis a distance $h$ away, a point at height $y'$ above the shape's centroid is at $y = y' + h$, so

$$I = \int (y' + h)^{2}\,\mathrm{d}A = \int y'^{2}\,\mathrm{d}A + 2h\int y'\,\mathrm{d}A + h^{2}\int \mathrm{d}A$$

The middle integral is the first moment about the shape's own centroid, which is zero. Therefore

$$I = I_c + Ah^{2}$$

The procedure for a built-up section is:

1. Split the section into rectangles (or other simple shapes).
2. Find the centroid of the whole section: $\bar{y} = \sum A_i y_i / \sum A_i$, measured from any convenient line.
3. For each part, add its own $I_c$ to $A_i h_i^{2}$, where $h_i$ is the distance from its centroid to the centroid of the whole.
4. Sum the parts. Holes are subtracted.

### Worked example: second moment of area of an I-section

An I-section is 300 mm deep overall. Its two flanges are 150 mm wide and 15 mm thick, and its web is 10 mm thick. Find $I$ and $Z$ about the horizontal centroidal axis, and the share of $I$ provided by the flanges.

The section is symmetrical, so the neutral axis is at mid-depth. The quickest route is to subtract: a 150 by 300 rectangle, less two rectangles each 70 mm wide and 270 mm deep on either side of the web.

$$I = \frac{150 \times 300^{3}}{12} - \frac{140 \times 270^{3}}{12} = 337.5 \times 10^{6} - 229.6 \times 10^{6} = 107.9 \times 10^{6}\ \text{mm}^4$$

$$Z = \frac{I}{c} = \frac{107.9 \times 10^{6}}{150} = 719 \times 10^{3}\ \text{mm}^3$$

Check by adding the parts. Each flange has area $150 \times 15 = 2250\ \text{mm}^2$ and its centroid is $150 - 7.5 = 142.5\ \text{mm}$ from the neutral axis:

$$I_{flange} = \frac{150 \times 15^{3}}{12} + 2250 \times 142.5^{2} = 0.04 \times 10^{6} + 45.69 \times 10^{6} = 45.73 \times 10^{6}\ \text{mm}^4$$

The web is $10 \times 270$: $I_{web} = 10 \times 270^{3}/12 = 16.40 \times 10^{6}\ \text{mm}^4$.

Total: $2 \times 45.73 + 16.40 = 107.9 \times 10^{6}\ \text{mm}^4$. It agrees.

The flanges supply $91.46/107.9 = 85\%$ of the second moment of area with 62% of the material. Almost all of that comes from the $Ah^{2}$ term: the flanges' own $I_c$ is negligible. What counts is how far away they are.

### Worked example: a T-section that is not symmetrical

A T-shaped beam has a flange 120 mm wide and 20 mm thick on top of a web 20 mm wide and 160 mm deep. It carries a sagging moment of 10 kN m. Find the largest tensile and compressive stresses.

Areas: flange $2400\ \text{mm}^2$ with its centroid 170 mm above the bottom, web $3200\ \text{mm}^2$ with its centroid 80 mm above the bottom.

Centroid of the whole, from the bottom:

$$\bar{y} = \frac{3200 \times 80 + 2400 \times 170}{5600} = 118.6\ \text{mm}$$

The neutral axis is well above mid-depth, pulled towards the flange.

Second moment of area by the parallel axis theorem:

$$I = \frac{20 \times 160^{3}}{12} + 3200 \times (118.6 - 80)^{2} + \frac{120 \times 20^{3}}{12} + 2400 \times (170 - 118.6)^{2}$$

$$I = (6.83 + 4.76 + 0.08 + 6.35) \times 10^{6} = 18.02 \times 10^{6}\ \text{mm}^4$$

The top fibre is $180 - 118.6 = 61.4\ \text{mm}$ from the neutral axis and the bottom fibre is 118.6 mm from it. In sagging the top is compressed and the bottom stretched:

$$\sigma_{top} = \frac{10 \times 10^{6} \times 61.4}{18.02 \times 10^{6}} = 34.1\ \text{MPa (compression)}, \qquad \sigma_{bottom} = \frac{10 \times 10^{6} \times 118.6}{18.02 \times 10^{6}} = 65.8\ \text{MPa (tension)}$$

The tensile stress is nearly twice the compressive stress, because the bottom of the web is twice as far from the neutral axis. An unsymmetrical section has two section moduli, and the smaller one governs. This shape suits a material that is strong in compression and weak in tension only if it is used the other way up, or in hogging.

## Why I-beams work

The flexure formula says that stress is zero at the neutral axis and largest at the top and bottom faces. Material near the neutral axis of a solid rectangle is hardly working: it is lightly stressed and it has a short lever arm. Material at the faces is fully stressed and has the longest lever arm. An efficient beam therefore moves material away from the neutral axis, as far as it can.

The I-section does exactly this. Two flanges carry almost all of the bending as a pair of forces, compression in one and tension in the other, separated by nearly the full depth. A thin web holds them apart and, as you will see below, carries the shear force. It is the same idea as the truss in [[civil/trusses]]: chords for moment, web members for shear.

```figure
caption: Four sections with the same area of 7200 mm², and so the same weight per metre, drawn to one scale. Their second moments of area about the horizontal axis differ by a factor of 25.
<svg viewBox="0 0 720 330">
  <text x="360" y="30" fill="#a9bfb2" font-size="14" text-anchor="middle">Same area, same weight. I in units of 10⁶ mm⁴</text>
  <line x1="40" y1="150" x2="690" y2="150" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="84.5" y="124.5" width="51" height="51" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="262.8" y="60" width="14.4" height="180" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M405 60 H495 V69 H453 V231 H495 V240 H405 V231 H447 V69 H405 Z" fill="#4f9a6e" stroke="#e4eeb2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M560 90 H680 V210 H560 Z M565.7 95.7 V204.3 H674.3 V95.7 Z" fill="#2f6b54" fill-rule="evenodd" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <g fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">
    <text x="110" y="270">Square bar</text>
    <text x="270" y="270">Plate on edge</text>
    <text x="450" y="270">I-section</text>
    <text x="620" y="270">Square tube</text>
  </g>
  <g fill="#a9bfb2" font-size="14" text-anchor="middle">
    <text x="110" y="292">85 × 85</text>
    <text x="270" y="292">24 × 300</text>
    <text x="450" y="292">150 × 300</text>
    <text x="620" y="292">200 × 200 × 9.4</text>
  </g>
  <g fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="110" y="316">I = 4.3</text>
    <text x="270" y="316">I = 54</text>
    <text x="450" y="316">I = 108</text>
    <text x="620" y="316">I = 44</text>
  </g>
</svg>
```

The I-section of the last worked example has an area of $7200\ \text{mm}^2$. Compare it with other shapes of the same area:

| Section, area 7200 mm² | $I$ ($10^{6}\ \text{mm}^4$) | Relative stiffness |
|---|---|---|
| Solid square, 84.9 mm | 4.32 | 1 |
| Square tube, 200 mm, 9.4 mm wall | 43.7 | 10 |
| Plate on edge, 24 by 300 mm | 54.0 | 12.5 |
| I-section, 150 by 300 mm | 107.9 | 25 |

The I-section is 25 times as stiff in bending as a square bar of the same weight. If it is so good, why not make the flanges even thinner and wider, and the beam even deeper? Because thin plates in compression buckle. A very thin compression flange wrinkles, a very thin web buckles in shear, and a deep narrow beam twists and falls sideways before the material yields. A plate on edge has a good $I$ on paper but would flop over in practice. Rolled steel sections are proportioned to keep these failures just out of reach. The square tube has less than half the $I$ of the I-section, but it is equally stiff in both directions and far better in torsion, which is why it is used for columns, crane booms and bicycle frames.

> [!real] The Britannia Bridge, Wales, 1850
> To carry the railway to Holyhead across the Menai Strait, Robert Stephenson needed spans of about 140 m, far beyond any beam built before. With William Fairbairn and Eaton Hodgkinson he tested model tubes of wrought iron to destruction. The round and oval tubes failed early. The best shape was a deep rectangular box with the trains running inside it. The tests showed the thin top plate buckling in compression well before the bottom tore in tension, so the top was rebuilt as a row of small cells to stiffen it. The bridge was the direct ancestor of the modern box girder.

> [!real] Bones and bamboo are tubes
> The long bones of your arms and legs are hollow shafts of dense bone around a core of marrow. Bamboo is a tube with stiffening diaphragms at each node. Both are loaded mainly in bending from any direction, and a tube puts the material as far from the neutral axis as possible whichever way the bending acts. For the same mass a tube is several times as stiff and strong in bending as a solid rod. Bird wing bones push the idea further, with thin walls and internal struts.

> [!real] Sandwich panels: an I-beam in two directions
> Corrugated cardboard has two thin paper faces held apart by a fluted core. The floors and many interior panels of airliners are honeycomb sandwich panels: thin stiff skins of composite or aluminium bonded to a very light honeycomb core. The skins act as the flanges and carry the bending. The core acts as the web: it carries the shear and keeps the skins apart. The panel is far stiffer than the two skins bonded directly together, for almost no extra weight.

## Shear stress in beams

Bending stress is not the whole story. Where the bending moment changes along the beam there is a shear force $V$, and it must be carried by shear stress $\tau$ on the cross-section.

Stack three loose planks across a gap and load them. Each bends separately and they slide over one another at the ends. Glue them together and the sliding is prevented: the glue line carries a shear stress acting along the beam. This **horizontal shear** exists in every beam, and at any point it equals the vertical shear stress on the cross-section.

To find it, take a slice of beam of length $\mathrm{d}x$ and consider only the part of the slice above a level $y_1$. On its two ends the bending stresses differ, because the moment changes from $M$ to $M + \mathrm{d}M$. The net end force pushing this part along the beam is

$$\mathrm{d}F = \int_{A'} \frac{\mathrm{d}M\,y}{I}\,\mathrm{d}A = \frac{\mathrm{d}M}{I}\,Q, \qquad Q = \int_{A'} y\,\mathrm{d}A$$

where $A'$ is the area of the section above the level $y_1$ and $Q$ is its first moment about the neutral axis, equal to $A'$ times the distance of its centroid from the neutral axis. The only thing that can balance $\mathrm{d}F$ is shear stress on the bottom of the part, which has area $b\,\mathrm{d}x$, where $b$ is the width of the section at that level. So $\tau\,b\,\mathrm{d}x = \mathrm{d}M\,Q/I$, and since $\mathrm{d}M/\mathrm{d}x = V$:

$$\tau = \frac{VQ}{Ib}$$

**Rectangle.** Above a level $y_1$ the area is $b(d/2 - y_1)$ and its centroid is at $(d/2 + y_1)/2$, so $Q = \tfrac{1}{2}b(d^{2}/4 - y_1^{2})$. The shear stress is a parabola: zero at the top and bottom faces, and greatest at the neutral axis, where

$$\tau_{max} = \frac{3V}{2bd} = 1.5\,\frac{V}{A}$$

The pattern is the opposite of bending stress, which is zero at the neutral axis and greatest at the faces.

**I-section.** In the flanges $b$ is large, so $\tau$ is small. At the junction with the web $b$ drops suddenly and $\tau$ jumps. Across the web it is almost uniform. The web carries nearly all the shear force, and a good estimate is

$$\tau_{web} \approx \frac{V}{d\,t_w}$$

with $d$ the depth and $t_w$ the web thickness.

```figure
caption: Stresses in the I-section of the worked example under a moment of 100 kN m and a shear force of 100 kN. The flanges carry the bending and the web carries the shear.
<svg viewBox="0 0 720 320">
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="115" y="36">Section</text>
    <text x="330" y="36">Bending stress</text>
    <text x="560" y="36">Shear stress</text>
  </g>
  <path d="M70 70 H160 V79 H118 V241 H160 V250 H70 V241 H112 V79 H70 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="50" y1="160" x2="670" y2="160" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="174" y="152" fill="#a9bfb2" font-size="13">neutral axis</text>
  <path d="M330 70 L260 70 L330 160 Z" fill="#f0a173" opacity="0.55"/>
  <path d="M330 160 L400 250 L330 250 Z" fill="#e4eeb2" opacity="0.55"/>
  <path d="M260 70 L400 250" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="330" y1="64" x2="330" y2="256" stroke="#a9bfb2" stroke-width="2"/>
  <text x="258" y="60" fill="#f0a173" font-size="14" font-weight="600">139 MPa C</text>
  <text x="402" y="272" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">139 MPa T</text>
  <path d="M520 70 L524 79 L579.4 79 Q613.2 160 579.4 241 L524 241 L520 250 Z" fill="#4f9a6e" opacity="0.6" stroke="#e4eeb2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="520" y1="64" x2="520" y2="256" stroke="#a9bfb2" stroke-width="2"/>
  <text x="606" y="150" fill="#e4eeb2" font-size="14" font-weight="600">38 MPa</text>
  <text x="588" y="74" fill="#e4eeb2" font-size="14" font-weight="600">30 MPa</text>
  <text x="504" y="78" fill="#a9bfb2" font-size="13" text-anchor="end">2 MPa</text>
  <text x="330" y="304" fill="#a9bfb2" font-size="14" text-anchor="middle">largest at the faces</text>
  <text x="560" y="304" fill="#a9bfb2" font-size="14" text-anchor="middle">almost all in the web</text>
</svg>
```

For the I-section above with $V = 100\ \text{kN}$: at the neutral axis $Q = 150 \times 15 \times 142.5 + 10 \times 135 \times 67.5 = 411\,750\ \text{mm}^3$, so $\tau = 100\,000 \times 411\,750 / (107.9 \times 10^{6} \times 10) = 38.2\ \text{MPa}$. The simple estimate using the web alone, $100\,000/(270 \times 10) = 37.0\ \text{MPa}$, is within 3%.

Shear stress is usually much smaller than bending stress in slender beams, but it governs in short, heavily loaded beams and in materials that are weak in shear. Timber is weak in shear along the grain, so short timber beams split lengthways near the supports, where $V$ is greatest.

### Worked example: is the glue strong enough?

A beam is made by gluing three planks, each 100 mm wide and 40 mm thick, into a section 100 mm wide and 120 mm deep. The shear force is 6 kN. Find the shear stress in the glue lines and the largest shear stress in the beam. How much stiffer and stronger is the glued beam than the three planks left loose?

$I = 100 \times 120^{3}/12 = 14.4 \times 10^{6}\ \text{mm}^4$.

The glue lines are 20 mm above and below the neutral axis. Above the upper glue line is one plank, of area $4000\ \text{mm}^2$ with its centroid 40 mm from the neutral axis:

$$Q = 4000 \times 40 = 160\,000\ \text{mm}^3, \qquad \tau_{glue} = \frac{6000 \times 160\,000}{14.4 \times 10^{6} \times 100} = 0.67\ \text{MPa}$$

At the neutral axis: $\tau_{max} = 1.5 \times 6000/(100 \times 120) = 0.75\ \text{MPa}$.

Ordinary wood glue is far stronger than this, so the beam acts as one piece.

Loose planks each bend about their own neutral axis: $I = 3 \times 100 \times 40^{3}/12 = 1.6 \times 10^{6}\ \text{mm}^4$, which is nine times smaller. Their combined section modulus is $3 \times 100 \times 40^{2}/6 = 80\,000\ \text{mm}^3$, against $100 \times 120^{2}/6 = 240\,000\ \text{mm}^3$ for the glued beam, three times smaller. A thin layer of glue carrying less than 1 MPa makes the beam nine times as stiff and three times as strong. This is how glued laminated timber and plywood work.

## Deflection: the Euler-Bernoulli equation

A beam can be strong enough and still be useless if it sags too much. Floors bounce, plaster cracks, doors jam and water ponds on flat roofs. Design codes limit deflection, typically to between span/250 and span/360.

Let $v(x)$ be the upward deflection of the beam's axis. For small slopes the curvature of the curve $v(x)$ is $\mathrm{d}^2v/\mathrm{d}x^2$. With sagging moments positive, a positive moment makes the beam concave upwards, which is positive curvature. So $M = EI/R$ becomes the **Euler-Bernoulli beam equation**:

$$EI\,\frac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} = M(x)$$

Together with the relations from [[civil/beams]] it completes a chain of derivatives:

$$\text{deflection } v \ \to\ \text{slope } \frac{\mathrm{d}v}{\mathrm{d}x} \ \to\ \text{moment } M = EI\frac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} \ \to\ \text{shear } V = \frac{\mathrm{d}M}{\mathrm{d}x} \ \to\ \text{load } w = -\frac{\mathrm{d}V}{\mathrm{d}x}$$

To find the deflection, write $M(x)$, integrate twice, and fix the two constants of integration from the **boundary conditions**: $v = 0$ at a simple support, and both $v = 0$ and $\mathrm{d}v/\mathrm{d}x = 0$ at a fixed end.

### Worked example: tip deflection of a cantilever

A cantilever of length $L$ and flexural rigidity $EI$ carries a load $P$ at its tip. Derive the tip deflection. Then evaluate it for a 50 by 200 mm timber joist ($E = 10\ \text{GPa}$) projecting 1.5 m with a 1 kN tip load.

Measure $x$ from the wall. The moment at $x$ is hogging, from the load at a lever arm $(L - x)$: $M = -P(L - x)$.

$$EI\,\frac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} = -P(L - x)$$

Integrate once: $EI\,\dfrac{\mathrm{d}v}{\mathrm{d}x} = -P\left(Lx - \dfrac{x^{2}}{2}\right) + C_1$. The slope is zero at the wall, so $C_1 = 0$.

Integrate again: $EI\,v = -P\left(\dfrac{Lx^{2}}{2} - \dfrac{x^{3}}{6}\right) + C_2$. The deflection is zero at the wall, so $C_2 = 0$.

At the tip, $x = L$:

$$v(L) = -\frac{P}{EI}\left(\frac{L^{3}}{2} - \frac{L^{3}}{6}\right) = -\frac{PL^{3}}{3EI}$$

The minus sign means downwards. For the joist, $I = 33.33 \times 10^{6}\ \text{mm}^4 = 33.33 \times 10^{-6}\ \text{m}^4$, so $EI = 10 \times 10^{9} \times 33.33 \times 10^{-6} = 333\,300\ \text{N m}^2$ and

$$\delta = \frac{1000 \times 1.5^{3}}{3 \times 333\,300} = 3.4 \times 10^{-3}\ \text{m} = 3.4\ \text{mm}$$

The same method gives the standard results below. For the simply supported beam under uniform load, $M = \tfrac{1}{2}wLx - \tfrac{1}{2}wx^{2}$; two integrations with $v(0) = v(L) = 0$ give a mid-span deflection of $5wL^{4}/384EI$.

| Beam and load | Largest deflection |
|---|---|
| Cantilever, load $P$ at the tip | $PL^{3}/3EI$ |
| Cantilever, uniform load $w$ | $wL^{4}/8EI$ |
| Simply supported, load $P$ at mid-span | $PL^{3}/48EI$ |
| Simply supported, uniform load $w$ | $5wL^{4}/384EI$ |
| Fixed at both ends, uniform load $w$ | $wL^{4}/384EI$ |

Every entry has the form (load) × (length)³ / $EI$. Deflection is far more sensitive to span than stress is. Under a uniform load, doubling the span multiplies the bending moment by 4 and the deflection by 16. Fixing the ends of a beam cuts its deflection by a factor of five. Because the equation is linear, deflections from separate loads can simply be added. This is the **principle of superposition**.

### Worked example: choosing a floor joist for strength and stiffness

Timber floor joists 47 mm wide at 400 mm centres span 4.5 m, simply supported. The floor's dead load is 0.5 kPa and the imposed load is 1.5 kPa. The design bending strength of the timber is 11 MPa and $E = 11\ \text{GPa}$. Deflection under the unfactored load must not exceed span/250. Find the depth needed, and say which requirement governs. What changes if the span is 5.5 m?

**Strength** (ultimate limit state, factored loads from [[civil/loads]]).

$$w_d = (1.35 \times 0.5 + 1.5 \times 1.5) \times 0.4 = 1.17\ \text{kN/m}, \qquad M_d = \frac{1.17 \times 4.5^{2}}{8} = 2.96\ \text{kN m}$$

$$Z \ge \frac{2.96 \times 10^{6}}{11} = 269\,200\ \text{mm}^3, \qquad d \ge \sqrt{\frac{6Z}{b}} = \sqrt{\frac{6 \times 269\,200}{47}} = 185\ \text{mm}$$

**Stiffness** (serviceability, unfactored loads). $w = 2.0 \times 0.4 = 0.8\ \text{kN/m} = 0.8\ \text{N/mm}$, and the limit is $4500/250 = 18\ \text{mm}$.

$$I \ge \frac{5wL^{4}}{384E\delta} = \frac{5 \times 0.8 \times 4500^{4}}{384 \times 11\,000 \times 18} = 21.6 \times 10^{6}\ \text{mm}^4, \qquad d \ge \sqrt[3]{\frac{12I}{b}} = 177\ \text{mm}$$

Strength governs, just. Choose the next standard size, 47 by 200 mm. Check: $Z = 313\,300\ \text{mm}^3$ gives $\sigma = 9.5\ \text{MPa}$, and $I = 31.3 \times 10^{6}\ \text{mm}^4$ gives $\delta = 12.4\ \text{mm}$, which is span/363.

**A longer span.** Suppose the span grows to 5.5 m. For strength, $M \propto L^{2}$, so $Z \propto L^{2}$ and $d \propto L$: the depth needed is $185 \times 5.5/4.5 = 227\ \text{mm}$. For stiffness with a limit of span/250, $I \propto L^{4}/L = L^{3}$, so $d \propto L$ as well: $177 \times 5.5/4.5 = 216\ \text{mm}$. Strength still governs.

Many timber codes also cap the deflection of domestic floors at a fixed value, such as 14 mm, to control bounce. With a fixed limit, $I \propto L^{4}$ and $d \propto L^{4/3}$. For the 5.5 m span,

$$I \ge \frac{5 \times 0.8 \times 5500^{4}}{384 \times 11\,000 \times 14} = 61.9 \times 10^{6}\ \text{mm}^4, \qquad d \ge 251\ \text{mm}$$

Now stiffness governs, by a clear margin. Always check both limit states. Short, heavily loaded beams are usually governed by strength or shear. Long, lightly loaded ones are governed by deflection.

## Going deeper

### Solving beams that statics cannot

In [[civil/beams]] the moments in fixed and continuous beams were quoted without proof, because equilibrium alone cannot find them. Deflections supply the missing equations. The method is superposition: remove enough supports to make the beam determinate, find the deflection where the support was, then find the support force that pushes the beam back to where it has to be.

### Worked example: the propped cantilever

A beam of length $L = 6\ \text{m}$ is fixed at A and rests on a roller at B. It carries a uniform load of 10 kN/m. Find the reaction at B, the fixing moment at A and the largest sagging moment.

There are four reactions and three equations: one redundant. Choose $R_B$ as the redundant and remove the roller. What is left is a cantilever.

Under the uniform load alone, the tip of the cantilever would move down by $wL^{4}/8EI$.

Under an upward force $R_B$ alone at the tip, it would move up by $R_B L^{3}/3EI$.

The real beam does not move at B, so the two must cancel:

$$\frac{R_B L^{3}}{3EI} = \frac{wL^{4}}{8EI} \quad\Rightarrow\quad R_B = \frac{3wL}{8}$$

$EI$ has cancelled: the answer does not depend on the size or material of the beam, as long as it is uniform. With the numbers, $R_B = 3 \times 10 \times 6/8 = 22.5\ \text{kN}$.

Now statics finishes the job. $R_A = 60 - 22.5 = 37.5\ \text{kN}$. The moment at A:

$$M_A = R_B L - \frac{wL^{2}}{2} = \frac{3wL^{2}}{8} - \frac{wL^{2}}{2} = -\frac{wL^{2}}{8} = -45\ \text{kN m}$$

The shear force is zero at a distance $R_B/w = 2.25\ \text{m}$ from B, which is $3L/8$, and the sagging moment there is

$$M_{max} = \frac{R_B^{2}}{2w} = \frac{22.5^{2}}{20} = 25.3\ \text{kN m} = \frac{9wL^{2}}{128}$$

These are the values in the table in [[civil/beams]]. The fixed-ended beam follows in the same way with two redundants and gives $wL^{2}/12$ at each end.

A simply supported beam would have $R_B = wL/2 = 30\ \text{kN}$. Fixing end A has drawn load towards it: the stiffer end attracts more force. This is the rule from [[civil/loads]], now with a reason behind it.

### Where the simple theory stops

**Shear deformation.** The Euler-Bernoulli equation counts only the deflection caused by bending. Shear also deforms the beam a little. For a solid rectangular beam the extra deflection is a few percent when the span is ten times the depth and grows rapidly for shorter beams. Sandwich panels with soft cores are the main case where it cannot be ignored. Timoshenko beam theory includes it.

**Beyond the elastic limit.** The flexure formula holds until the outer fibres yield, at a moment $M_y = \sigma_y Z$. A ductile steel beam does not fail there. Yielding spreads inwards until the whole section is at the yield stress, half in tension and half in compression, at the **plastic moment** $M_p$. For a rectangle $M_p = \sigma_y bd^{2}/4$, which is 1.5 times $M_y$. For an I-section the ratio is only about 1.15, because the flanges, where most of the material is, yield almost together. Modern steel design is based on $M_p$.

**Instability.** A deep, narrow beam can fail by twisting and bending sideways, called lateral-torsional buckling, at a stress far below yield. Holding the compression flange in place, as a floor slab does, prevents it. Buckling is the subject of [[civil/buckling]].

## Explore it

```lab
title: Size a rectangular beam
intro: Choose the width, depth, span, load and material stiffness of a simply supported rectangular beam and watch its stress and deflection.
var d = 200 | 50..400 step 5 | Depth | mm
var b = 50 | 20..200 step 5 | Width | mm
var L = 4 | 1..8 step 0.25 | Span | m
var w = 2 | 0.5..20 step 0.5 | Uniform load | kN/m
var E = 11 | 5..210 step 1 | Young's modulus | GPa
out I = b*d^3/12/1e6 | Second moment of area | 10⁶ mm⁴
out M = w*L^2/8 | Largest bending moment | kN m
out sig = M*1e6/(b*d^2/6) | Largest bending stress | MPa
out tau = 1.5*(w*L/2)*1000/(b*d) | Largest shear stress | MPa
out del = 5*w*(L*1000)^4/(384*E*1000*b*d^3/12) | Mid-span deflection | mm
out ratio = L*1000/del | Span divided by deflection |
plot del vs d | Deflection against depth
line lim = L*1000/360 | Limit: span/360
try: Start with the default joist. Predict what happens to the stress and the deflection if you double the depth, then check. Now return to 200 mm and double the width instead. Which uses the extra timber better? Finally change Young's modulus from 11 (timber) to 200 (steel): which outputs change and which do not, and why?
```

## Formulas to know

- $\varepsilon = -\dfrac{y}{R}$ :: strain in a fibre at height $y$ above the neutral axis of a beam bent to radius $R$
- $\dfrac{M}{I} = \dfrac{\sigma}{y} = \dfrac{E}{R}$ :: the bending equation, linking moment, stress and curvature
- $\sigma_{max} = \dfrac{Mc}{I} = \dfrac{M}{Z}$ :: largest bending stress, with $Z = I/c$ the section modulus
- $I = \dfrac{bd^{3}}{12},\quad Z = \dfrac{bd^{2}}{6}$ :: rectangle of width $b$ and depth $d$
- $I = \dfrac{\pi (D^{4} - d^{4})}{64}$ :: circular tube with outer diameter $D$ and inner diameter $d$
- $I = I_c + Ah^{2}$ :: parallel axis theorem, for building up $I$ of a compound section
- $\tau = \dfrac{VQ}{Ib}$ :: shear stress at a level where the width is $b$ and the area beyond has first moment $Q$; $1.5V/A$ at the centre of a rectangle
- $EI\,\dfrac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} = M(x)$ :: Euler-Bernoulli equation; integrate twice for the deflection
- $\delta = \dfrac{PL^{3}}{3EI},\quad \delta = \dfrac{5wL^{4}}{384EI}$ :: cantilever with a tip load; simply supported beam with a uniform load
- $R_B = \dfrac{3wL}{8}$ :: prop reaction of a uniformly loaded propped cantilever

## Watch out

- The second moment of area depends on the axis. A 50 by 200 joist has $I = 33.3 \times 10^{6}\ \text{mm}^4$ on edge and $2.1 \times 10^{6}\ \text{mm}^4$ flat. Always use the dimension parallel to the load as the depth $d$ in $bd^{3}/12$.
- Do not confuse the second moment of area (units $\text{mm}^4$, about bending) with the mass moment of inertia from [[foundations/rotation]] (units $\text{kg m}^2$, about rotation). They share a symbol and a name in many books.
- Young's modulus does not affect the stress in a determinate beam, only its deflection. A stiffer material does not make a beam stronger.
- For an unsymmetrical section, find the centroid first. The neutral axis is at the centroid, not at mid-depth, and the largest stress is at the face further from it.
- You cannot add the $I$ values of separate parts unless each is taken about the same axis. Use the parallel axis theorem to shift them, and remember the $Ah^2$ term usually dominates.
- Keep units consistent. Working in N and mm gives stress in MPa. In deflection formulas, a load in kN/m is numerically equal to N/mm, and $E$ in GPa must be multiplied by 1000 to get MPa.
- Bending stress is zero at the neutral axis and largest at the faces. Shear stress is the other way round. Drill holes for pipes and cables near the neutral axis in the middle of the span, not near the faces and not near the supports.

## Check yourself

1. [mcq] In a beam of linear elastic material under bending, the bending stress at the neutral axis is
   - ( ) the largest in the section
   - ( ) equal to the average stress
   - (x) zero
   - ( ) equal to the shear stress
   > Strain, and so stress, is proportional to the distance $y$ from the neutral axis. At $y = 0$ it is zero.
2. [mcq] The depth of a rectangular beam is doubled and its width is unchanged. Its second moment of area becomes
   - ( ) twice as large
   - ( ) four times as large
   - (x) eight times as large
   - ( ) sixteen times as large
   > $I = bd^3/12$, and $2^3 = 8$.
3. [mcq] The main reason an I-section is efficient in bending is that
   - ( ) it has a larger cross-sectional area than a rectangle
   - (x) most of its material is far from the neutral axis, where stress and lever arm are greatest
   - ( ) its web carries most of the bending moment
   - ( ) steel is stronger when rolled into an I shape
   > $I = \int y^2\,\mathrm{d}A$ rewards distance from the neutral axis. The flanges put most of the area at the largest $y$.
4. [num] Find the second moment of area of a rectangular section 60 mm wide and 180 mm deep about its horizontal centroidal axis. Answer in units of $10^{6}\ \text{mm}^4$.
   = 29.16 ± 0.2 | calc: 60*180^3/12/1e6
   > $I = bd^3/12 = 60 \times 180^3/12 = 29.16 \times 10^6\ \text{mm}^4$.
5. [num] A beam with section modulus $Z = 400 \times 10^{3}\ \text{mm}^3$ carries a bending moment of 12 kN m. Find the largest bending stress in MPa.
   = 30 ± 0.2 MPa | calc: 12e6/400e3
   > $\sigma = M/Z = 12 \times 10^6 / 400 \times 10^3 = 30\ \text{MPa}$.
6. [mcq] In a rectangular beam, the shear stress due to a shear force is greatest
   - ( ) at the top and bottom faces
   - (x) at the neutral axis
   - ( ) at a quarter of the depth
   - ( ) it is uniform over the depth
   > $\tau = VQ/Ib$ and $Q$ is largest when the cut is at the neutral axis. The distribution is a parabola with its peak, $1.5V/A$, at mid-depth.
7. [num] A rectangular timber beam 100 mm wide and 300 mm deep carries a shear force of 45 kN. Find the largest shear stress in MPa.
   = 2.25 ± 0.02 MPa | calc: 1.5*45000/(100*300)
   > $\tau_{max} = 1.5V/A = 1.5 \times 45\,000/30\,000 = 2.25\ \text{MPa}$.
8. [mcq] A steel beam is replaced by an aluminium beam of exactly the same shape under the same load. Aluminium has about one third of the Young's modulus of steel. In this statically determinate beam
   - ( ) the stress triples and the deflection is unchanged
   - ( ) both the stress and the deflection triple
   - (x) the stress is unchanged and the deflection triples
   - ( ) neither changes
   > $\sigma = My/I$ contains no $E$. Deflection is proportional to $1/EI$, so one third of the modulus gives three times the deflection.
9. [num] A solid circular bar 40 mm in diameter is used as a beam and carries a bending moment of 0.5 kN m. Find the largest bending stress in MPa.
   = 79.6 ± 0.8 MPa | calc: 0.5e6*20/(pi*40^4/64)
   > $I = \pi D^4/64 = 125\,660\ \text{mm}^4$. $\sigma = Mc/I = 0.5 \times 10^6 \times 20/125\,660 = 79.6\ \text{MPa}$.
10. [num] A steel cantilever 2 m long has $I = 8 \times 10^{6}\ \text{mm}^4$ and $E = 200\ \text{GPa}$. It carries a 5 kN load at its tip. Find the tip deflection in mm.
   = 8.33 ± 0.1 mm | calc: 5000*2^3/(3*200e9*8e-6)*1000
   > $\delta = PL^3/3EI = 5000 \times 8/(3 \times 200 \times 10^9 \times 8 \times 10^{-6}) = 8.33 \times 10^{-3}\ \text{m}$.
11. [num] A simply supported steel beam spans 6 m and carries a uniform load of 10 kN/m. $I = 80 \times 10^{6}\ \text{mm}^4$ and $E = 200\ \text{GPa}$. Find the mid-span deflection in mm.
   = 10.55 ± 0.1 mm | calc: 5*10e3*6^4/(384*200e9*80e-6)*1000
   > $\delta = 5wL^4/384EI = 5 \times 10\,000 \times 1296/(384 \times 200 \times 10^9 \times 80 \times 10^{-6}) = 0.01055\ \text{m}$. That is span/569.
12. [mcq] The span of a simply supported beam under a fixed uniform load per metre is doubled. Its mid-span deflection becomes
   - ( ) twice as large
   - ( ) four times as large
   - ( ) eight times as large
   - (x) sixteen times as large
   > $\delta = 5wL^4/384EI$, and $2^4 = 16$. The bending moment, by contrast, only quadruples.
13. [mcq] A shelf sags too much. Which single change reduces the deflection most?
   - ( ) Doubling the width of the board
   - (x) Doubling the thickness of the board
   - ( ) Using a material with twice the Young's modulus
   - ( ) Using a material with twice the strength
   > Deflection is proportional to $1/(E\,b\,d^3)$. Doubling the width or $E$ halves it. Doubling the thickness divides it by 8. Strength has no effect on deflection.
14. [num] A symmetrical I-section is 400 mm deep overall, with flanges 200 mm wide and 20 mm thick and a web 12 mm thick. Find its second moment of area about the horizontal centroidal axis in units of $10^{6}\ \text{mm}^4$.
   = 335.7 ± 3 | calc: (200*400^3 - 188*360^3)/12/1e6
   > Subtract the two side rectangles (total width 188 mm, depth 360 mm) from the enclosing rectangle: $(200 \times 400^3 - 188 \times 360^3)/12 = 335.7 \times 10^6\ \text{mm}^4$.
15. [num] A T-section has a flange 150 mm wide and 30 mm thick on top of a web 30 mm wide and 170 mm deep. Find the height of its centroid above the bottom of the web in mm.
   = 131.9 ± 1 mm | calc: (30*170*85 + 150*30*185)/(30*170 + 150*30)
   > Web: $5100\ \text{mm}^2$ at 85 mm. Flange: $4500\ \text{mm}^2$ at 185 mm. $\bar{y} = (433\,500 + 832\,500)/9600 = 131.9\ \text{mm}$.
16. [num] For the T-section in question 15, find the second moment of area about its horizontal centroidal axis in units of $10^{6}\ \text{mm}^4$.
   = 36.53 ± 0.4 | calc: (30*170^3/12 + 5100*(131.875-85)^2 + 150*30^3/12 + 4500*(185-131.875)^2)/1e6
   > Web: $12.28 + 5100 \times 46.875^2/10^6 = 12.28 + 11.21$. Flange: $0.34 + 4500 \times 53.125^2/10^6 = 0.34 + 12.70$. Total $36.53 \times 10^6\ \text{mm}^4$.
17. [num] The T-section of questions 15 and 16 carries a sagging bending moment of 20 kN m. Find the largest tensile stress in MPa.
   = 72.2 ± 0.8 MPa | calc: 20e6*131.875/36.52625e6
   > In sagging the bottom is in tension, 131.9 mm from the neutral axis: $\sigma = 20 \times 10^6 \times 131.9/36.53 \times 10^6 = 72.2\ \text{MPa}$. The compressive stress at the top is only 37.3 MPa.
18. [num] A timber joist 50 mm wide must carry a bending moment of 5 kN m without the bending stress exceeding 10 MPa. Find the smallest depth that is adequate, in mm.
   = 245 ± 2.5 mm | calc: sqrt(6*5e6/(50*10))
   > $Z = M/\sigma = 500\,000\ \text{mm}^3 = bd^2/6$, so $d = \sqrt{6 \times 500\,000/50} = 245\ \text{mm}$.
19. [num] A steel strip 2 mm thick, with $E = 200\ \text{GPa}$, is bent around a drum. Find the smallest drum radius, in mm, for which the bending stress in the strip stays below 300 MPa. Treat the radius as measured to the middle of the strip.
   = 667 ± 7 mm | calc: 200000*1/300
   > From $\sigma/y = E/R$ with $y = 1\ \text{mm}$ at the surface: $R = Ey/\sigma = 200\,000 \times 1/300 = 667\ \text{mm}$. This is why band-saw blades and steel tapes are thin.
20. [num] A tube has an outer diameter of 50 mm and an inner diameter of 44 mm. A solid round bar is made from the same amount of material per metre. Find the ratio of the tube's second moment of area to the solid bar's.
   = 7.87 ± 0.08 | calc: (50^2 + 44^2)/(50^2 - 44^2)
   > Equal area means the bar's diameter satisfies $D_s^2 = 50^2 - 44^2 = 564$. Ratio $= (50^4 - 44^4)/D_s^4 = (50^2 + 44^2)(50^2 - 44^2)/(50^2 - 44^2)^2 = 4436/564 = 7.87$. Same mass, nearly eight times the stiffness.
21. [num] A beam is fixed at one end and rests on a roller at the other, 8 m away. It carries a uniform load of 12 kN/m. Find the reaction at the roller in kN.
   = 36 ± 0.3 kN | calc: 3*12*8/8
   > For a propped cantilever under uniform load, $R = 3wL/8 = 3 \times 12 \times 8/8 = 36\ \text{kN}$, found by making the tip deflections $wL^4/8EI$ and $RL^3/3EI$ cancel.
22. [num] For the beam in question 21, find the magnitude of the bending moment at the fixed end in kN m.
   = 96 ± 1 kN m | calc: 12*8^2/2 - 36*8
   > $M_A = R_BL - wL^2/2 = 288 - 384 = -96\ \text{kN m}$, which is $wL^2/8$ in magnitude, hogging.
23. [num] A simply supported steel beam ($E = 200\ \text{GPa}$) spans 8 m and carries an unfactored uniform load of 25 kN/m. The deflection must not exceed span/360. Find the smallest second moment of area that is adequate, in units of $10^{6}\ \text{mm}^4$.
   = 300 ± 3 | calc: 5*25e3*8^4*360/(384*200e9*8)*1e6
   > Limit: $\delta = 8000/360 = 22.2\ \text{mm}$. $I \ge 5wL^4/(384E\delta) = 5wL^3 \times 360/(384E) = 5 \times 25\,000 \times 512 \times 360/(384 \times 200 \times 10^9) = 3.0 \times 10^{-4}\ \text{m}^4 = 300 \times 10^6\ \text{mm}^4$.
24. [num] A beam is made from two planks, each 100 mm wide and 50 mm thick, glued one on top of the other to form a section 100 mm square. It spans 3 m, simply supported, with a 16 kN point load at mid-span. Find the shear stress in the glue line in MPa.
   = 1.2 ± 0.02 MPa | calc: 1.5*8000/(100*100)
   > The shear force is $16/2 = 8\ \text{kN}$ throughout. The glue line is at the neutral axis, where $\tau = 1.5V/A = 1.5 \times 8000/10\,000 = 1.2\ \text{MPa}$. Check with $VQ/Ib$: $Q = 5000 \times 25 = 125\,000\ \text{mm}^3$, $I = 8.33 \times 10^6\ \text{mm}^4$, $\tau = 8000 \times 125\,000/(8.33 \times 10^6 \times 100) = 1.2\ \text{MPa}$.
25. [open] Derive the flexure formula $\sigma = My/I$ for a beam in pure bending. State each assumption where you use it, and show why the neutral axis passes through the centroid of the section.
   > Mark scheme: plane sections remain plane, so a fibre at height $y$ from the neutral surface has length $(R - y)\theta$ and strain $-y/R$; linear elastic material with one modulus, so $\sigma = -Ey/R$; zero net axial force gives $\int y\,\mathrm{d}A = 0$, which places the neutral axis at the centroid; moment of the stresses gives $M = (E/R)\int y^2\,\mathrm{d}A = EI/R$; eliminating $E/R$ gives $\sigma = My/I$ in magnitude, with compression on the concave side. Credit a statement of limits: slender straight beam, stresses below yield, section symmetrical about the loading plane, shear deformation ignored.
26. [open] A student's popsicle-stick beam bridge, made of sticks glued flat in a single layer, sags badly under a small load. Using the ideas of this lesson, suggest three changes that would stiffen it without using many more sticks, and explain why each works.
   > Mark scheme: (1) turn the sticks on edge or build depth: $I \propto d^3$, so the same material arranged deeper is far stiffer; (2) separate two layers of sticks with spacers or a web to make a box or I-section: the $Ah^2$ term of the parallel axis theorem dominates, and the web or spacers must be glued well enough to carry the shear $VQ/Ib$, otherwise the layers slide and act separately; (3) glue layers together rather than leaving them loose: a glued stack of $n$ layers is $n^2$ times stiffer than the loose stack; (4) shorten the span, add an intermediate support or fix the ends: deflection goes with $L^3$ or $L^4$ and fixed ends cut it by up to five; (5) brace the compression edge so the deep section does not buckle sideways. Any three, each tied to a formula, for full marks.

## Key terms

- **Pure bending**: bending under a constant moment with no shear force.
- **Neutral axis**: the line in a cross-section where the bending strain and stress are zero; it passes through the centroid.
- **Curvature**: the reciprocal of the radius of curvature, $\kappa = 1/R$, equal to $M/EI$.
- **Second moment of area**: $I = \int y^2\,\mathrm{d}A$, the geometric property of a section that measures its resistance to bending.
- **Section modulus**: $Z = I/c$, so that the largest bending stress is $M/Z$.
- **Flexural rigidity**: the product $EI$, the stiffness of a beam in bending.
- **Flexure formula**: $\sigma = My/I$, the bending stress at a distance $y$ from the neutral axis.
- **Parallel axis theorem**: $I = I_c + Ah^2$, used to move a second moment of area to a parallel axis.
- **Flange**: one of the two wide plates of an I-section, which carry most of the bending.
- **Web**: the thin plate joining the flanges, which carries most of the shear.
- **First moment of area**: $Q = \int y\,\mathrm{d}A$ for part of a section, used in the shear stress formula.
- **Boundary conditions**: the known deflections and slopes at supports, used to fix the constants when integrating the beam equation.
- **Superposition**: adding the separate effects of several loads, valid because the beam equation is linear.
- **Plastic moment**: the bending moment at which the whole section has yielded.
