---
id: buckling
title: Columns and buckling
stage: Beams and columns
minutes: 85
summary: Predict the load at which a column buckles from its stiffness, length, end conditions and cross-section, allow for the imperfections of real columns, and use a design curve to size a compression member.
real: Why the Quebec Bridge fell before it carried a single train
keywords: buckling, column, strut, euler load, critical load, effective length, slenderness, slenderness ratio, radius of gyration, compression member, bracing, imperfection, initial bow, squash load, crushing, design curve, perry-robertson, my tower bends sideways, my bridge legs bow out, why do thin sticks snap sideways, spaghetti tower, how tall can my tower be, table leg wobbles, stilts, scaffolding, pole bends under load, local buckling, crushed can
builds: tower, spaghetti tower, paper tower, popsicle-stick bridge, truss bridge, treehouse, table, stool, shelf unit, loft bed, scaffold, crane, tripod, stilts, tent pole, drone landing gear, robot leg, pergola
prereq: bending
---

## First look

Stand a plastic ruler on end and press down on the top with your palm. At first nothing happens. Push harder and, quite suddenly, the ruler bows out sideways. Let go and it springs back, undamaged. The plastic was nowhere near being crushed. The ruler failed because it became unstable, and the load at which that happened had nothing to do with the strength of the material.

This is **buckling**, and it governs the design of almost every member in compression: columns, truss struts, bridge piers, scaffold tubes, crane booms and table legs. In this lesson you will derive the load at which an ideal column buckles, learn how its ends and its cross-section change that load, see why real columns fail earlier than the ideal theory predicts, and use a design curve of the kind found in codes to size a real column.

## Two ways for a column to fail

A member in tension has only one way to fail: the stress $P/A$ reaches the strength of the material. Its length and the shape of its cross-section do not matter.

A member in compression has two.

**Crushing.** A short, stocky column fails when the stress reaches the yield or crushing strength $\sigma_y$. The load at which this happens is the **squash load**

$$P_y = \sigma_y A$$

**Buckling.** A long, slender column bends sideways at a much smaller load. To see why, imagine the column bent very slightly by some small disturbance. Two things now compete. The elastic stiffness of the column tries to straighten it. The axial load $P$, which now acts at a lever arm equal to the sideways deflection, tries to bend it further. If $P$ is small, stiffness wins and the column springs back: the straight position is **stable**. If $P$ is large, the load wins and the deflection grows: the straight position is **unstable**. The load at which the two exactly balance is the **critical load** $P_{cr}$.

Buckling is therefore a failure of stiffness, not of strength. A column made of stronger steel with the same Young's modulus buckles at exactly the same load.

> [!key] Stability is a different question from strength
> Strength asks: is the stress less than the material can take? Stability asks: if the structure is disturbed slightly, does it return? A structure must pass both tests, and for slender compression members the second one is the harder.

## Euler's critical load

Take an ideal column: perfectly straight, of uniform flexural rigidity $EI$, with a pin at each end, loaded exactly along its axis. Let it be slightly bent, with a sideways deflection $v(x)$ at a distance $x$ from one end.

Cut the column at $x$ and consider the part between the cut and the nearer end. The load $P$ acts along the original straight line, a distance $v$ from the centroid of the cut section. So the bending moment there has size $Pv$, and it acts to increase the curvature. With the sign convention of [[civil/bending]], $M = -Pv$, and the beam equation $EI\,v'' = M$ becomes

$$EI\,\frac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} = -P\,v \qquad\text{or}\qquad \frac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} + k^{2}v = 0, \quad k^{2} = \frac{P}{EI}$$

This is the equation of simple harmonic motion, with $x$ in place of time. Its general solution is

$$v = A\sin kx + B\cos kx$$

Apply the boundary conditions. At $x = 0$ the deflection is zero, so $B = 0$. At $x = L$ the deflection is also zero:

$$A\sin kL = 0$$

There are two possibilities. Either $A = 0$, and the column is straight, or $\sin kL = 0$, which needs $kL = n\pi$ for a whole number $n$. Substituting $k^{2} = P/EI$:

$$P = \frac{n^{2}\pi^{2}EI}{L^{2}}$$

Only at these special loads can the column be in equilibrium in a bent shape. The smallest, with $n = 1$, is the one that matters:

$$P_{cr} = \frac{\pi^{2}EI}{L^{2}}$$

This is the **Euler load**, derived by Leonhard Euler in the middle of the eighteenth century, long before anyone built columns slender enough to need it. The buckled shape is a half sine wave, $v = A\sin(\pi x/L)$.

Read the formula carefully.

- The strength of the material does not appear. Only its stiffness $E$ does.
- The load depends on $1/L^{2}$. Doubling the length of a column divides its buckling load by four.
- The load depends on $I$, so the column buckles about the axis with the smallest second moment of area. A ruler always bows in its thin direction.
- The amplitude $A$ is not determined. At $P_{cr}$ the ideal column is in neutral equilibrium: it can rest at any small deflection.

The higher values, $n = 2, 3, \dots$, correspond to shapes with two, three or more half waves. A column takes these shapes only if it is held in position at the points in between, and that fact is the basis of bracing.

### Worked example: a steel rod in compression

A solid steel rod 20 mm in diameter and 1.5 m long is pinned at both ends. Take $E = 210\ \text{GPa}$ and a yield stress of 250 MPa. Find the Euler load and compare it with the squash load.

$$I = \frac{\pi D^{4}}{64} = \frac{\pi \times 20^{4}}{64} = 7854\ \text{mm}^4 = 7.854 \times 10^{-9}\ \text{m}^4$$

$$P_{cr} = \frac{\pi^{2} \times 210 \times 10^{9} \times 7.854 \times 10^{-9}}{1.5^{2}} = 7235\ \text{N} = 7.2\ \text{kN}$$

The area is $\pi \times 10^{2} = 314\ \text{mm}^2$, so the squash load is $250 \times 314 = 78\,500\ \text{N} = 78.5\ \text{kN}$.

The rod buckles at 9% of the load that would crush it. The stress at buckling is only $7235/314 = 23\ \text{MPa}$. In tension the same rod would carry 78.5 kN. This is the calculation that was missing in [[civil/trusses]], and it shows why compression members need so much more material than ties.

## End conditions and effective length

A column whose ends are held more firmly is harder to buckle. Rather than solve the differential equation again for every case, engineers compare each column with the pin-ended one.

The Euler shape is a half sine wave between two points of zero bending moment. Any buckled column contains such a piece somewhere: the part between two points of contraflexure. The length of that piece is the **effective length** $L_e$, and the buckling load is that of a pin-ended column of that length:

$$P_{cr} = \frac{\pi^{2}EI}{L_e^{2}}, \qquad L_e = KL$$

```figure
caption: Buckled shapes for four sets of end conditions. The effective length is the length of the half sine wave between points of zero moment, and the buckling load goes with one over its square.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="110" y1="70" x2="110" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M110 270 L111.6 266 L113.3 262 L114.9 258 L116.5 254 L118 250 L119.6 246 L121.1 242 L122.5 238 L123.9 234 L125.3 230 L126.6 226 L127.8 222 L129 218 L130 214 L131 210 L132 206 L132.8 202 L133.5 198 L134.2 194 L134.7 190 L135.2 186 L135.5 182 L135.8 178 L135.9 174 L136 170 L135.9 166 L135.8 162 L135.5 158 L135.2 154 L134.7 150 L134.2 146 L133.5 142 L132.8 138 L132 134 L131 130 L130 126 L129 122 L127.8 118 L126.6 114 L125.3 110 L123.9 106 L122.5 102 L121.1 98 L119.6 94 L118 90 L116.5 86 L114.9 82 L113.3 78 L111.6 74 L110 70" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M110 270 L111.6 266 L113.3 262 L114.9 258 L116.5 254 L118 250 L119.6 246 L121.1 242 L122.5 238 L123.9 234 L125.3 230 L126.6 226 L127.8 222 L129 218 L130 214 L131 210 L132 206 L132.8 202 L133.5 198 L134.2 194 L134.7 190 L135.2 186 L135.5 182 L135.8 178 L135.9 174 L136 170 L135.9 166 L135.8 162 L135.5 158 L135.2 154 L134.7 150 L134.2 146 L133.5 142 L132.8 138 L132 134 L131 130 L130 126 L129 122 L127.8 118 L126.6 114 L125.3 110 L123.9 106 L122.5 102 L121.1 98 L119.6 94 L118 90 L116.5 86 L114.9 82 L113.3 78 L111.6 74 L110 70" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <path d="M110 270 L96 292 L124 292 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="110" cy="270" r="5" fill="#eef3e2"/>
  <circle cx="110" cy="70" r="5" fill="#eef3e2"/>
  <line x1="92" y1="62" x2="92" y2="78" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="128" y1="62" x2="128" y2="78" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="110" y1="26" x2="110" y2="60" stroke="#f0a173" stroke-width="3.5" marker-end="url(#p)"/>
  <text x="110" y="318" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">pinned – pinned</text>
  <text x="110" y="340" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Le = L</text>
  <text x="110" y="362" fill="#a9bfb2" font-size="14" text-anchor="middle">Pcr × 1</text>
  <line x1="280" y1="70" x2="280" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M280 270 L280.1 266 L280.3 262 L280.6 258 L281 254 L281.5 250 L282.1 246 L282.9 242 L283.7 238 L284.6 234 L285.5 230 L286.5 226 L287.6 222 L288.7 218 L289.8 214 L291 210 L292.1 206 L293.2 202 L294.3 198 L295.4 194 L296.4 190 L297.3 186 L298.2 182 L299.1 178 L299.8 174 L300.4 170 L301 166 L301.4 162 L301.7 158 L301.9 154 L302 150 L301.9 146 L301.8 142 L301.5 138 L301 134 L300.4 130 L299.7 126 L298.9 122 L298 118 L296.9 114 L295.8 110 L294.5 106 L293.1 102 L291.7 98 L290.2 94 L288.6 90 L286.9 86 L285.2 82 L283.5 78 L281.8 74 L280 70" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M291 210 L292.1 206 L293.2 202 L294.3 198 L295.4 194 L296.4 190 L297.3 186 L298.2 182 L299.1 178 L299.8 174 L300.4 170 L301 166 L301.4 162 L301.7 158 L301.9 154 L302 150 L301.9 146 L301.8 142 L301.5 138 L301 134 L300.4 130 L299.7 126 L298.9 122 L298 118 L296.9 114 L295.8 110 L294.5 106 L293.1 102 L291.7 98 L290.2 94 L288.6 90 L286.9 86 L285.2 82 L283.5 78 L281.8 74 L280 70" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <rect x="250" y="270" width="60" height="16" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M258 286l-8 8M272 286l-8 8M286 286l-8 8M300 286l-8 8" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <circle cx="280" cy="70" r="5" fill="#eef3e2"/>
  <line x1="262" y1="62" x2="262" y2="78" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="298" y1="62" x2="298" y2="78" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="280" y1="26" x2="280" y2="60" stroke="#f0a173" stroke-width="3.5" marker-end="url(#p)"/>
  <text x="280" y="318" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">fixed – pinned</text>
  <text x="280" y="340" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Le = 0.7L</text>
  <text x="280" y="362" fill="#a9bfb2" font-size="14" text-anchor="middle">Pcr × 2</text>
  <line x1="450" y1="70" x2="450" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M450 270 L450.1 266 L450.3 262 L450.7 258 L451.2 254 L451.9 250 L452.7 246 L453.6 242 L454.6 238 L455.7 234 L456.9 230 L458.1 226 L459.4 222 L460.6 218 L461.9 214 L463.1 210 L464.3 206 L465.4 202 L466.4 198 L467.3 194 L468.1 190 L468.8 186 L469.3 182 L469.7 178 L469.9 174 L470 170 L469.9 166 L469.7 162 L469.3 158 L468.8 154 L468.1 150 L467.3 146 L466.4 142 L465.4 138 L464.3 134 L463.1 130 L461.9 126 L460.6 122 L459.4 118 L458.1 114 L456.9 110 L455.7 106 L454.6 102 L453.6 98 L452.7 94 L451.9 90 L451.2 86 L450.7 82 L450.3 78 L450.1 74 L450 70" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M460.6 218 L461.9 214 L463.1 210 L464.3 206 L465.4 202 L466.4 198 L467.3 194 L468.1 190 L468.8 186 L469.3 182 L469.7 178 L469.9 174 L470 170 L469.9 166 L469.7 162 L469.3 158 L468.8 154 L468.1 150 L467.3 146 L466.4 142 L465.4 138 L464.3 134 L463.1 130 L461.9 126 L460.6 122" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <rect x="420" y="270" width="60" height="16" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M428 286l-8 8M442 286l-8 8M456 286l-8 8M470 286l-8 8" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <rect x="428" y="58" width="44" height="12" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="450" y1="20" x2="450" y2="54" stroke="#f0a173" stroke-width="3.5" marker-end="url(#p)"/>
  <text x="450" y="318" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">fixed – fixed</text>
  <text x="450" y="340" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Le = 0.5L</text>
  <text x="450" y="362" fill="#a9bfb2" font-size="14" text-anchor="middle">Pcr × 4</text>
  <line x1="620" y1="70" x2="620" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M620 270 L620 266 L620.1 262 L620.2 258 L620.3 254 L620.4 250 L620.6 246 L620.8 242 L621.1 238 L621.4 234 L621.7 230 L622 226 L622.4 222 L622.8 218 L623.2 214 L623.7 210 L624.2 206 L624.7 202 L625.3 198 L625.9 194 L626.5 190 L627.1 186 L627.8 182 L628.5 178 L629.2 174 L630 170 L630.7 166 L631.5 162 L632.3 158 L633.2 154 L634 150 L634.9 146 L635.8 142 L636.7 138 L637.6 134 L638.6 130 L639.5 126 L640.5 122 L641.5 118 L642.5 114 L643.5 110 L644.5 106 L645.5 102 L646.6 98 L647.6 94 L648.7 90 L649.7 86 L650.8 82 L651.9 78 L652.9 74 L654 70" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M620 270 L620 266 L620.1 262 L620.2 258 L620.3 254 L620.4 250 L620.6 246 L620.8 242 L621.1 238 L621.4 234 L621.7 230 L622 226 L622.4 222 L622.8 218 L623.2 214 L623.7 210 L624.2 206 L624.7 202 L625.3 198 L625.9 194 L626.5 190 L627.1 186 L627.8 182 L628.5 178 L629.2 174 L630 170 L630.7 166 L631.5 162 L632.3 158 L633.2 154 L634 150 L634.9 146 L635.8 142 L636.7 138 L637.6 134 L638.6 130 L639.5 126 L640.5 122 L641.5 118 L642.5 114 L643.5 110 L644.5 106 L645.5 102 L646.6 98 L647.6 94 L648.7 90 L649.7 86 L650.8 82 L651.9 78 L652.9 74 L654 70" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <rect x="590" y="270" width="60" height="16" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M598 286l-8 8M612 286l-8 8M626 286l-8 8M640 286l-8 8" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <line x1="654" y1="26" x2="654" y2="60" stroke="#f0a173" stroke-width="3.5" marker-end="url(#p)"/>
  <text x="620" y="318" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">fixed – free</text>
  <text x="620" y="340" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Le = 2L</text>
  <text x="620" y="362" fill="#a9bfb2" font-size="14" text-anchor="middle">Pcr × 0.25</text>
  <circle cx="291" cy="210" r="5" fill="#f0a173"/>
  <circle cx="460" cy="220" r="5" fill="#f0a173"/>
  <circle cx="460" cy="120" r="5" fill="#f0a173"/>
  <text x="18" y="24" fill="#a9bfb2" font-size="14">Lime: the part that bends like a pin-ended column. Dots: points of zero moment.</text>
</svg>
```

| End conditions | $K = L_e/L$ | Buckling load relative to pin-ended |
|---|---|---|
| Pinned at both ends | 1.0 | 1 |
| Fixed at one end, pinned at the other | 0.7 | 2 |
| Fixed at both ends | 0.5 | 4 |
| Fixed at one end, free at the other | 2.0 | 0.25 |

Two of these can be seen by symmetry. A column fixed at both ends buckles into a full cosine wave with points of contraflexure at the quarter points, so the middle half behaves as a pin-ended column of length $L/2$. A flagpole, fixed at the base and free at the top, is half of a pin-ended column of length $2L$: reflect it in the ground and the mirror image completes the half sine wave.

The same idea explains bracing. A pin-ended column held in position at mid-height must buckle into two half waves. Its effective length is $L/2$ and its buckling load is four times as large. Bracing at the third points gives nine times. The brace does not need to be strong. It only has to stop a small sideways movement, and design codes typically ask it to resist a force of about 1% to 2% of the load in the column.

Real ends are never perfectly fixed, because foundations and beams rotate a little. Design codes therefore use slightly larger values, such as 0.7 instead of 0.5 for a column fixed at both ends, and 0.85 instead of 0.7. The value that matters most is whether the top of the column is free to move sideways. If it is, $K$ is at least 1 and can be 2 or more, whatever the ends look like.

### Worked example: one tube, four end conditions

A steel tube has an outer diameter of 100 mm and a wall thickness of 5 mm. It is 4 m long, with $E = 210\ \text{GPa}$ and a yield stress of 355 MPa. Find its Euler load for each of the four end conditions and compare with the squash load.

$$I = \frac{\pi(100^{4} - 90^{4})}{64} = 1.688 \times 10^{6}\ \text{mm}^4, \qquad A = \frac{\pi(100^{2} - 90^{2})}{4} = 1492\ \text{mm}^2$$

Pinned at both ends:

$$P_{cr} = \frac{\pi^{2} \times 210 \times 10^{9} \times 1.688 \times 10^{-6}}{4^{2}} = 218.7\ \text{kN}$$

The other cases follow by dividing by $K^{2}$:

| End conditions | $L_e$ (m) | $P_{cr}$ (kN) |
|---|---|---|
| Fixed, free | 8.0 | 54.7 |
| Pinned, pinned | 4.0 | 218.7 |
| Fixed, pinned | 2.8 | 446 |
| Fixed, fixed | 2.0 | 875 |

The squash load is $355 \times 1492 = 529.8\ \text{kN}$.

The same tube carries anything from 55 kN to more than 500 kN, depending only on how its ends are held. For the fixed-ended case the Euler load of 875 kN is larger than the squash load, so the column would yield first: its capacity is limited to about 530 kN, and in practice somewhat less, as you will see below.

## Slenderness and critical stress

Divide the Euler load by the area to get the average stress at buckling:

$$\sigma_{cr} = \frac{P_{cr}}{A} = \frac{\pi^{2}E}{L_e^{2}}\cdot\frac{I}{A}$$

The ratio $I/A$ has units of length squared. Define the **radius of gyration** $r$ by

$$r = \sqrt{\frac{I}{A}}$$

It is the distance from the axis at which the whole area could be concentrated to give the same $I$. Then

$$\sigma_{cr} = \frac{\pi^{2}E}{\lambda^{2}}, \qquad \lambda = \frac{L_e}{r}$$

The single number $\lambda$ is the **slenderness ratio**. It collects everything about the geometry of the column: its length, its end conditions and its cross-section. Two columns of the same material and the same slenderness buckle at the same stress, whatever their size.

For a rectangle of thickness $b$ in the direction of buckling, $r = b/\sqrt{12} = 0.289b$. For a solid circle, $r = D/4$. For a thin-walled tube, $r \approx 0.35D$.

The Euler stress falls rapidly as slenderness rises. Setting $\sigma_{cr} = \sigma_y$ gives the slenderness at which buckling and yielding would occur together:

$$\lambda_1 = \pi\sqrt{\frac{E}{\sigma_y}}$$

For steel with $E = 210\ \text{GPa}$ this is 94 for a yield stress of 235 MPa and 76 for 355 MPa. Columns much more slender than $\lambda_1$ fail by elastic buckling. Columns much stockier fail by yielding. Most real building columns have slenderness between 40 and 120, right in the region where the two interact.

### Worked example: a timber stud and its brace

A timber wall stud is 50 mm by 100 mm in section and 2.4 m high, pinned at top and bottom, with $E = 10\ \text{GPa}$. Find its Euler load. Then find the effect of a horizontal brace at mid-height that prevents movement in the plane of the wall, the 50 mm direction.

The stud can buckle in two directions and each has its own $I$.

Out of the wall's plane, bending about the strong axis, depth 100 mm: $I = 50 \times 100^{3}/12 = 4.17 \times 10^{6}\ \text{mm}^4$.

In the wall's plane, bending about the weak axis, depth 50 mm: $I = 100 \times 50^{3}/12 = 1.04 \times 10^{6}\ \text{mm}^4$.

Unbraced, the weak direction governs:

$$P_{cr} = \frac{\pi^{2} \times 10 \times 10^{9} \times 1.04 \times 10^{-6}}{2.4^{2}} = 17.8\ \text{kN}$$

Its slenderness is $2400/(50/\sqrt{12}) = 166$, which is very slender.

With the brace, the effective length for weak-axis buckling is 1.2 m and the load rises by four, to 71.4 kN. Buckling about the strong axis is unaffected by this brace, and its load is

$$P_{cr} = \frac{\pi^{2} \times 10 \times 10^{9} \times 4.17 \times 10^{-6}}{2.4^{2}} = 71.4\ \text{kN}$$

The two are now equal. That is no accident: the depth is twice the width, so $I$ is four times larger about the strong axis, and halving the weak-axis length makes up exactly the same factor of four. A short piece of timber between the studs has quadrupled the capacity of the wall. In real walls the sheathing or plasterboard often provides this restraint all the way up.

> [!try] Brace a ruler
> Stand a 30 cm plastic ruler on kitchen scales and press down until it buckles. Note the reading. Now let a friend hold the middle of the ruler lightly between finger and thumb, so it cannot move sideways there, and press again. The ruler buckles into an S shape at about four times the load. Notice how little force your friend needs.

## Shapes that resist buckling

For a given amount of material, the buckling load is proportional to $I$, and so to $r^{2}$. A good column section has a large radius of gyration about every axis, because the column will find the weakest one.

- A **solid rod** keeps its material close to the centre. It is the worst choice.
- A **tube** puts all of the material at the largest radius, in every direction. For compression alone it is the ideal section.
- An **I-section** made for beams is deep and narrow, with a small $I$ about its minor axis. Sections made for columns are nearly as wide as they are deep, and are often called H-sections or universal columns.
- **Built-up columns** made of several members held apart by lacing or battens gain a large $r$ from the spacing, but only if the lacing is strong enough to make the parts act together.

Compare the tube of the last example, with $A = 1492\ \text{mm}^2$ and $I = 1.688 \times 10^{6}\ \text{mm}^4$, with a solid rod of the same area. The rod's diameter is $\sqrt{4A/\pi} = 43.6\ \text{mm}$ and its second moment of area is $\pi \times 43.6^{4}/64 = 0.177 \times 10^{6}\ \text{mm}^4$, which is 9.5 times smaller. As a 4 m pin-ended column the rod buckles at 23 kN and the tube at 219 kN. The steel is the same and so is the weight.

There is a limit to how thin the wall can be. If it is too thin, the wall itself buckles in small local wrinkles before the column as a whole bends. This is **local buckling**, the failure you see when you stand on an empty drinks can.

> [!real] The Quebec Bridge, 1907
> The Quebec Bridge over the St Lawrence was to be the longest cantilever span in the world. On 29 August 1907, with the southern half nearly complete, it collapsed in seconds and 75 of the 86 men working on it died. The failure began in the lower chords near the main pier, huge compression members built up from four steel plates joined by light latticing. The latticing was too weak to make the plates act as one member, and the chords buckled. Bends in these chords had been seen and reported for weeks. The dead load had also been underestimated when the span was lengthened, and the error was noticed but not corrected. A telegram ordering work to stop arrived too late to be acted on.

> [!real] The West Gate Bridge, Melbourne, 1970
> The steel box girders of the West Gate Bridge were lifted in two half-width pieces and bolted together in the air. On one span the halves did not match in height, and heavy concrete blocks were placed on the higher one to push it down. The thin top plate, in compression, buckled. To flatten the buckle, bolts were removed from a splice in that plate, which took away the little strength it had left. On 15 October 1970 the 112 m span fell, killing 35 workers. With two other box girder failures at about the same time, it led to new design rules for thin steel plates in compression.

## Why real columns fail early

Tests on real columns do not follow the Euler curve. Slender columns come close to it. Stocky columns come close to the squash load. In between, real columns fail at loads well below both. The reason is that no real column is ideal.

- It is never perfectly straight. Rolled steel columns are allowed an initial bow of about $L/1000$, and site-built ones more.
- The load is never exactly central.
- Rolling and welding leave **residual stresses** locked into steel sections, so some fibres yield early.

All of these act in the same way, and the first is the easiest to analyse. Suppose a pin-ended column has an initial bow in the shape of a half sine wave with amplitude $e_0$:

$$v_0 = e_0\sin\frac{\pi x}{L}$$

Under a load $P$ it deflects further by $v$. The moment at any section is now $P$ times the total deflection, so the beam equation for the additional deflection is

$$EI\,\frac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} = -P\,(v_0 + v)$$

Try a solution of the same shape, $v = a\sin(\pi x/L)$. Substituting, and cancelling the sine:

$$-EI\,\frac{\pi^{2}}{L^{2}}\,a = -P\,(e_0 + a)$$

The group $\pi^{2}EI/L^{2}$ is the Euler load $P_{cr}$, so $a\,P_{cr} = P(e_0 + a)$ and $a = e_0 P/(P_{cr} - P)$. The total deflection at mid-height is

$$\delta = e_0 + a = \frac{e_0}{1 - P/P_{cr}}$$

The initial bow is multiplied by the **amplification factor** $1/(1 - P/P_{cr})$. At half the Euler load the bow has doubled. At 90% it is ten times as large. The deflection grows without limit as $P$ approaches $P_{cr}$.

```figure
caption: Load against sideways deflection for a 4 m column. A perfect column stays straight and then buckles suddenly. A real one bends from the start and its deflection runs away as the load approaches the Euler load.
<svg viewBox="0 0 720 370">
  <line x1="100" y1="300" x2="680" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="300" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="390" y="354" fill="#a9bfb2" font-size="15" text-anchor="middle">Sideways deflection at mid-height (mm)</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Load P / Pcr</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="100" y="320">0</text><text x="240" y="320">25</text><text x="380" y="320">50</text><text x="520" y="320">75</text><text x="660" y="320">100</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="90" y="194">0.5</text><text x="90" y="84">1.0</text>
  </g>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="240" y1="300" x2="240" y2="306"/><line x1="380" y1="300" x2="380" y2="306"/><line x1="520" y1="300" x2="520" y2="306"/><line x1="660" y1="300" x2="660" y2="306"/>
    <line x1="94" y1="190" x2="100" y2="190"/>
  </g>
  <path d="M100 300 L100 80 L660 80" fill="none" stroke="#f0a173" stroke-width="3" stroke-dasharray="8 6"/>
  <path d="M122.4 300 L128 256 L133.6 226.7 L139.2 205.7 L144.8 190 L150.4 177.8 L156 168 L161.6 160 L167.2 153.3 L172.8 147.7 L178.4 142.9 L184 138.7 L189.6 135 L195.2 131.8 L200.8 128.9 L206.4 126.3 L212 124 L234.4 116.7 L256.8 111.4 L279.2 107.5 L301.6 104.4 L324 102 L346.4 100 L368.8 98.3 L391.2 96.9 L413.6 95.7 L436 94.7 L458.4 93.8 L480.8 92.9 L503.2 92.2 L525.6 91.6 L548 91 L570.4 90.5 L592.8 90 L615.2 89.6 L637.6 89.2 L660 88.8" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <path d="M189.6 300 L195.2 287.1 L200.8 275.6 L206.4 265.3 L212 256 L234.4 226.7 L256.8 205.7 L279.2 190 L301.6 177.8 L324 168 L346.4 160 L368.8 153.3 L391.2 147.7 L413.6 142.9 L436 138.7 L458.4 135 L480.8 131.8 L503.2 128.9 L525.6 126.3 L548 124 L570.4 121.9 L592.8 120 L615.2 118.3 L637.6 116.7 L660 115.2" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <text x="250" y="68" fill="#f0a173" font-size="14" font-weight="600">perfect column: nothing, then sudden buckling</text>
  <text x="268" y="133.3" fill="#e4eeb2" font-size="14" font-weight="600">initial bow 4 mm</text>
  <text x="391.2" y="173.7" fill="#eef3e2" font-size="14" font-weight="600">initial bow 16 mm</text>
</svg>
```

An imperfect column therefore has no sudden moment of buckling. It bends from the first newton of load, and it is both compressed and bent. The largest compressive stress, on the inside of the bow at mid-height, is

$$\sigma_{max} = \frac{P}{A} + \frac{P\,\delta\,c}{I}$$

where $c$ is the distance from the centroid to the extreme fibre. The column begins to fail when this reaches the yield stress, which happens before $P$ reaches $P_{cr}$.

> [!real] Railway track in a heatwave
> Modern rails are welded into continuous lengths, so they cannot expand when they warm up. A rise in temperature $\Delta T$ produces a compressive stress $E\alpha\,\Delta T$, where $\alpha \approx 12 \times 10^{-6}$ per kelvin for steel. In Britain rail is installed to be stress-free at 27 °C. On a hot day, with the rail 30 K above that, the stress is about 76 MPa. In a rail with a cross-section of about 7700 mm² that is a force of nearly 600 kN. If the sleepers and ballast do not hold the track firmly enough, it buckles sideways into a "sun kink", which is why speed limits are imposed in heatwaves.

### Worked example: an imperfect column

The 100 mm by 5 mm steel tube, 4 m long and pinned at both ends, has an initial bow of 8 mm, which is $L/500$. Its Euler load is 218.7 kN. Find the mid-height deflection and the largest stress at loads of 100 kN and 150 kN. Then find the load at which the steel first yields at 355 MPa.

At 100 kN: $P/P_{cr} = 0.457$, so the amplification factor is $1/(1 - 0.457) = 1.84$ and $\delta = 8 \times 1.84 = 14.7\ \text{mm}$.

$$\sigma_{max} = \frac{100\,000}{1492} + \frac{100\,000 \times 14.7 \times 50}{1.688 \times 10^{6}} = 67.0 + 43.7 = 110.7\ \text{MPa}$$

At 150 kN: $P/P_{cr} = 0.686$, the amplification factor is 3.18 and $\delta = 25.5\ \text{mm}$.

$$\sigma_{max} = 100.5 + 113.2 = 213.7\ \text{MPa}$$

The load went up by 50% and the stress nearly doubled. The bending part of the stress is growing much faster than the load.

For first yield, write $\sigma = P/A$ for the average stress and $\sigma_E = P_{cr}/A = 146.5\ \text{MPa}$ for the Euler stress. Using $I = Ar^{2}$, the stress equation becomes

$$\sigma_y = \sigma\left(1 + \frac{\eta}{1 - \sigma/\sigma_E}\right), \qquad \eta = \frac{e_0\,c}{r^{2}}$$

Here $r^{2} = I/A = 1131\ \text{mm}^2$, so $\eta = 8 \times 50/1131 = 0.354$. Rearranging gives a quadratic in $\sigma$:

$$(\sigma_y - \sigma)(\sigma_E - \sigma) = \eta\,\sigma_E\,\sigma$$

whose smaller root is

$$\sigma = \tfrac{1}{2}\left[\sigma_y + (1 + \eta)\sigma_E\right] - \sqrt{\tfrac{1}{4}\left[\sigma_y + (1 + \eta)\sigma_E\right]^{2} - \sigma_y\sigma_E}$$

With $\sigma_y = 355$ and $(1 + \eta)\sigma_E = 198.4$: $\sigma = 276.7 - \sqrt{276.7^{2} - 52\,022} = 276.7 - 156.6 = 120.1\ \text{MPa}$.

The load at first yield is $120.1 \times 1492 = 179\ \text{kN}$. That is 82% of the Euler load and only 34% of the squash load. An 8 mm bow in a 4 m column, hardly visible to the eye, has cost nearly a fifth of the ideal capacity.

## Design curves

The quadratic above is the **Perry-Robertson formula**. Design codes are built on it. Instead of asking the designer to guess an initial bow, the code supplies an imperfection parameter $\eta$ chosen so that the formula matches the results of thousands of column tests, including the effects of residual stress and eccentricity.

In the Eurocode for steel the result is written as a **reduction factor** $\chi$ applied to the squash load:

$$N_b = \chi\,A\,f_y$$

where $N_b$ is the design buckling resistance and $f_y$ the yield strength. The steps are:

1. Find the slenderness $\lambda = L_e/r$ about each axis, and take the larger.
2. Find the relative slenderness $\bar{\lambda} = \lambda/\lambda_1$, where $\lambda_1 = \pi\sqrt{E/f_y}$. This is also $\sqrt{A f_y/N_{cr}}$, the square root of the squash load over the Euler load.
3. Find $\phi = \tfrac{1}{2}\left[1 + \alpha(\bar{\lambda} - 0.2) + \bar{\lambda}^{2}\right]$, where $\alpha$ is the imperfection factor for the type of section.
4. Find $\chi = \dfrac{1}{\phi + \sqrt{\phi^{2} - \bar{\lambda}^{2}}}$, but not more than 1.

The imperfection factor $\alpha$ is 0.21 for hot-finished hollow sections, 0.34 for many rolled I-sections about their major axis, and 0.49 for welded sections and for rolled sections about their minor axis. A larger $\alpha$ means a section more sensitive to imperfections. For $\bar{\lambda} \le 0.2$ no reduction is needed.

```figure
caption: Failure stress against slenderness for steel with a yield stress of 355 MPa. Real columns follow the design curve, which lies below both ideal limits and furthest below them near a slenderness of 76, where the limits meet.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="310" x2="680" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Slenderness Le / r</text>
  <text x="30" y="176" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 176)">Failure stress (MPa)</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="90" y="330">0</text><text x="235" y="330">50</text><text x="380" y="330">100</text><text x="525" y="330">150</text><text x="670" y="330">200</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="80" y="249">100</text><text x="80" y="184">200</text><text x="80" y="119">300</text><text x="80" y="83.3">355</text>
  </g>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="235" y1="310" x2="235" y2="316"/><line x1="380" y1="310" x2="380" y2="316"/><line x1="525" y1="310" x2="525" y2="316"/><line x1="670" y1="310" x2="670" y2="316"/>
    <line x1="84" y1="245" x2="90" y2="245"/><line x1="84" y1="180" x2="90" y2="180"/><line x1="84" y1="115" x2="90" y2="115"/>
  </g>
  <line x1="90" y1="79.3" x2="311.6" y2="79.3" stroke="#f0a173" stroke-width="3" stroke-dasharray="8 6"/>
  <path d="M298.8 50.1 L304.6 64 L310.4 76.8 L316.2 88.6 L322 99.5 L327.8 109.6 L333.6 119.1 L339.4 127.8 L345.2 136 L351 143.7 L356.8 150.8 L362.6 157.5 L368.4 163.8 L374.2 169.7 L380 175.3 L385.8 180.5 L391.6 185.4 L397.4 190.1 L403.2 194.5 L409 198.7 L414.8 202.6 L420.6 206.3 L426.4 209.9 L432.2 213.2 L438 216.4 L443.8 219.5 L449.6 222.4 L455.4 225.1 L461.2 227.8 L467 230.3 L472.8 232.7 L478.6 235 L484.4 237.2 L490.2 239.3 L496 241.3 L501.8 243.2 L507.6 245 L513.4 246.8 L519.2 248.5 L525 250.1 L530.8 251.7 L536.6 253.2 L542.4 254.6 L548.2 256 L554 257.4 L559.8 258.7 L565.6 259.9 L571.4 261.1 L577.2 262.3 L583 263.4 L588.8 264.5 L594.6 265.5 L600.4 266.5 L606.2 267.5 L612 268.4 L617.8 269.3 L623.6 270.2 L629.4 271.1 L635.2 271.9 L641 272.7 L646.8 273.5 L652.6 274.2 L658.4 274.9 L664.2 275.6 L670 276.3" fill="none" stroke="#f0a173" stroke-width="3" stroke-dasharray="8 6"/>
  <path d="M90 79.3 L101.6 79.3 L113.2 79.3 L124.8 79.3 L136.4 80 L148 84.3 L159.6 88.7 L171.2 93.3 L182.8 98 L194.4 103.1 L206 108.4 L217.6 114.1 L229.2 120.2 L240.8 126.7 L252.4 133.5 L264 140.7 L275.6 148.2 L287.2 155.9 L298.8 163.7 L310.4 171.5 L322 179 L333.6 186.4 L345.2 193.5 L356.8 200.2 L368.4 206.5 L380 212.5 L391.6 218 L403.2 223.2 L414.8 228.1 L426.4 232.6 L438 236.7 L449.6 240.6 L461.2 244.2 L472.8 247.6 L484.4 250.7 L496 253.6 L507.6 256.3 L519.2 258.8 L530.8 261.2 L542.4 263.4 L554 265.5 L565.6 267.4 L577.2 269.2 L588.8 270.9 L600.4 272.5 L612 274 L623.6 275.5 L635.2 276.8 L646.8 278.1 L658.4 279.3 L670 280.4" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="311.6" y1="79.3" x2="311.6" y2="310" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <circle cx="311.6" cy="79.3" r="5" fill="#f0a173"/>
  <text x="311.6" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">76</text>
  <text x="120" y="66" fill="#f0a173" font-size="14" font-weight="600">yield: crushing</text>
  <text x="333.6" y="72" fill="#f0a173" font-size="14" font-weight="600">Euler: π²E / (Le/r)²</text>
  <text x="414.8" y="262.1" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">design curve</text>
  <text x="414.8" y="280.1" fill="#e4eeb2" font-size="14" text-anchor="end">(real columns)</text>
  <text x="525" y="150" fill="#eef3e2" font-size="14" text-anchor="middle">biggest gap where the</text>
  <text x="525" y="170" fill="#eef3e2" font-size="14" text-anchor="middle">two ideal limits meet</text>
</svg>
```

At very small slenderness the design curve meets the yield stress, and at very large slenderness it approaches the Euler curve. In between it lies well below both. At $\bar{\lambda} = 1$, where the ideal theory says the column should reach yield and the Euler load together, the real strength is only about 60% of either.

### Worked example: choosing a column section

A pin-ended column 3.5 m long must carry a design axial load of 600 kN. It is to be a hot-finished square hollow section in steel with $f_y = 355\ \text{MPa}$ and $E = 210\ \text{GPa}$, so $\alpha = 0.21$ and $\lambda_1 = 76.4$. Check three candidates: 100 by 100 by 8 mm, 100 by 100 by 10 mm and 120 by 120 by 8 mm. Ignore the rounded corners.

For a square tube of outer width $B$ and wall thickness $t$: $A = B^{2} - (B - 2t)^{2}$ and $I = \left[B^{4} - (B - 2t)^{4}\right]/12$.

**100 by 8.** $A = 2944\ \text{mm}^2$, $I = 4.184 \times 10^{6}\ \text{mm}^4$, $r = 37.7\ \text{mm}$.

$\lambda = 3500/37.7 = 92.8$, so $\bar{\lambda} = 92.8/76.4 = 1.215$.

$\phi = \tfrac{1}{2}\left[1 + 0.21 \times 1.015 + 1.215^{2}\right] = 1.345$

$\chi = 1/\left(1.345 + \sqrt{1.345^{2} - 1.215^{2}}\right) = 0.521$

$N_b = 0.521 \times 2944 \times 355 = 544\ \text{kN}$. Not enough.

**100 by 10.** A thicker wall: $A = 3600\ \text{mm}^2$, $I = 4.920 \times 10^{6}\ \text{mm}^4$, $r = 37.0\ \text{mm}$. Then $\lambda = 94.7$, $\bar{\lambda} = 1.239$, $\phi = 1.377$, $\chi = 0.506$ and

$N_b = 0.506 \times 3600 \times 355 = 646\ \text{kN}$. Adequate, with 22% more steel than the first.

**120 by 8.** A wider tube: $A = 3584\ \text{mm}^2$, $I = 7.531 \times 10^{6}\ \text{mm}^4$, $r = 45.8\ \text{mm}$. Then $\lambda = 76.4$, $\bar{\lambda} = 0.999$, $\phi = 1.083$, $\chi = 0.666$ and

$N_b = 0.666 \times 3584 \times 355 = 847\ \text{kN}$. Comfortably adequate.

The last two sections weigh the same to within half a percent, yet the wider one carries 31% more. Thickening the wall added area but slightly reduced the radius of gyration. Widening the tube raised $r$, lowered the slenderness and lifted $\chi$ from 0.51 to 0.67. For a slender column, spend material on width before thickness, until the wall becomes thin enough for local buckling to matter.

Notice also the gap between theory and practice. For the 120 by 8 tube the Euler load is 1274 kN and the squash load is 1272 kN, almost equal. The design resistance of 847 kN is two thirds of either.

## Going deeper

### Any end conditions

The effective length factors can be derived, not just quoted. For a column whose ends may carry shear and moment, differentiate the bending equation twice to remove the unknown end forces. The result is a fourth-order equation that holds for every column:

$$EI\,\frac{\mathrm{d}^{4}v}{\mathrm{d}x^{4}} + P\,\frac{\mathrm{d}^{2}v}{\mathrm{d}x^{2}} = 0, \qquad v = A\sin kx + B\cos kx + Cx + D$$

with $k^{2} = P/EI$ as before. Four boundary conditions, two at each end, give four equations for $A$, $B$, $C$ and $D$. They have a solution other than zero only for particular values of $kL$.

Take a column fixed at $x = 0$ and pinned at $x = L$. The conditions are $v = 0$ and $v' = 0$ at the base, and $v = 0$ and $v'' = 0$ at the top. The first two give $D = -B$ and $C = -kA$. The condition $v''(L) = 0$ gives $B = -A\tan kL$. Substituting everything into $v(L) = 0$ leaves

$$\tan kL = kL$$

The smallest root is $kL = 4.493$. Therefore

$$P_{cr} = \frac{4.493^{2}\,EI}{L^{2}} = \frac{20.19\,EI}{L^{2}} = \frac{\pi^{2}EI}{(0.699L)^{2}}$$

which is the value $K = 0.7$ in the table. The same method gives $K$ for any combination of fixed, pinned, free or spring-restrained ends.

### Buckling beyond the elastic limit

Euler's formula assumes the material is elastic up to the moment of buckling. For a stocky column the Euler stress is above the limit of proportionality, and the material is already softening. What matters for stability is the stiffness of the material at the stress it is actually carrying. Replacing $E$ by the **tangent modulus** $E_t$, the slope of the stress-strain curve at that stress, gives

$$\sigma_{cr} = \frac{\pi^{2}E_t}{\lambda^{2}}$$

Friedrich Engesser proposed this in 1889, and in 1947 Francis Shanley showed that it is the load at which a real column begins to bend. It is the correct ideal theory for materials with a rounded stress-strain curve, such as aluminium alloys and stainless steel, and it is the main method used for aircraft structures.

### How tall can a column be?

A tall, free-standing column can buckle under nothing but its own weight. The load now increases down the column, so the Euler formula does not apply directly. The solution, found by Alfred Greenhill in 1881 using Bessel functions, is that a uniform column, fixed at the base and free at the top, becomes unstable at a height

$$L_{max} = \left(7.837\,\frac{EI}{\rho g A}\right)^{1/3}$$

where $\rho$ is the density.

### Worked example: the tallest possible tree

Treat a tree trunk as a uniform solid cylinder of radius 0.25 m, with $E = 10\ \text{GPa}$ and density $500\ \text{kg/m}^3$. Find the height at which it would buckle under its own weight. How does the limit change with the radius?

For a solid circle, $I/A = r^{2}/4 = 0.25^{2}/4 = 0.015\,63\ \text{m}^2$.

$$L_{max} = \left(7.837 \times \frac{10 \times 10^{9} \times 0.015\,63}{500 \times 9.81}\right)^{1/3} = \left(249\,700\right)^{1/3} = 63\ \text{m}$$

Real trees with trunks half a metre across are much shorter than this, typically around a quarter of the limit. They need the margin because they also carry branches, leaves, snow and wind, and because a trunk tapers.

Since $I/A \propto r^{2}$, the limiting height goes as $r^{2/3}$. To double the height a trunk must be $2^{3/2} = 2.8$ times as thick. Tall trees are therefore proportionally stouter than saplings, and the same scaling law limits chimneys, masts and towers. It is also the reason a spaghetti tower that stands at 30 cm will not stand at 60 cm if you simply double its height.

### Other kinds of buckling

The column is the simplest member of a large family. Thin plates in compression buckle into waves, as at West Gate. Thin cylinders and domes buckle into dimples, at loads that are extremely sensitive to imperfections. Deep beams buckle by twisting and moving sideways, as noted in [[civil/bending]]. Whole frames buckle by swaying. In every case the pattern is the one you have met here: an ideal critical load set by stiffness and geometry, and a real strength below it set by imperfections. The roof in [[civil/trusses]] that collapsed at Hartford was a failure of bracing: its compression members had a longer effective length than the designers assumed.

## Explore it

```lab
title: How much can this tube carry?
intro: Change the length, diameter, wall thickness and end conditions of a steel tube column and compare its Euler load, squash load and design resistance.
var L = 4 | 0.5..10 step 0.25 | Length | m
var D = 100 | 30..300 step 5 | Outer diameter | mm
var t = 5 | 2..15 step 0.5 | Wall thickness | mm
var K = 1 | 0.5..2 step 0.05 | Effective length factor |
const E = 210000
const fy = 355
out A = pi*(D^2 - (D-2*t)^2)/4 | Area | mm²
out r = sqrt((D^4 - (D-2*t)^4)/(16*(D^2 - (D-2*t)^2))) | Radius of gyration | mm
out lam = K*L*1000/r | Slenderness |
out Pe = pi^2*E*A*r^2/(K*L*1000)^2/1000 | Euler load | kN
out Py = fy*A/1000 | Squash load | kN
out lb = sqrt(Py/Pe) | Relative slenderness |
out phi = 0.5*(1 + 0.21*(lb-0.2) + lb^2) | Phi |
out Pd = Py*min(1, 1/(phi + sqrt(phi^2 - lb^2))) | Design buckling resistance | kN
plot Pe, Pd vs L | Euler load and design resistance against length
line squash = fy*pi*(D^2 - (D-2*t)^2)/4/1000 | Squash load
try: Find the length at which the Euler load equals the squash load. What fraction of that load does the design resistance reach there? Now keep the area roughly constant: double the diameter and halve the wall thickness. Predict the change in the Euler load before you look, and explain it using the radius of gyration.
```

## Formulas to know

- $P_{cr} = \dfrac{\pi^{2}EI}{L_e^{2}}$ :: Euler buckling load of an ideal column with effective length $L_e$
- $L_e = KL$ :: effective length; $K$ is 1 for pinned ends, 0.7 fixed-pinned, 0.5 fixed-fixed, 2 for a flagpole
- $r = \sqrt{I/A}$ :: radius of gyration of a cross-section
- $\lambda = L_e/r,\quad \sigma_{cr} = \dfrac{\pi^{2}E}{\lambda^{2}}$ :: slenderness ratio and the Euler stress
- $\lambda_1 = \pi\sqrt{E/\sigma_y}$ :: slenderness at which the Euler stress equals the yield stress
- $\delta = \dfrac{e_0}{1 - P/P_{cr}}$ :: mid-height deflection of a column with initial bow $e_0$
- $\sigma_{max} = \dfrac{P}{A} + \dfrac{P\delta c}{I}$ :: largest stress in a bowed column
- $N_b = \chi A f_y,\quad \chi = \dfrac{1}{\phi + \sqrt{\phi^{2} - \bar{\lambda}^{2}}}$ :: design buckling resistance, with $\phi = \tfrac{1}{2}[1 + \alpha(\bar{\lambda} - 0.2) + \bar{\lambda}^{2}]$ and $\bar{\lambda} = \lambda/\lambda_1$
- $L_{max} = \left(7.837\,EI/\rho g A\right)^{1/3}$ :: height at which a uniform free-standing column buckles under its own weight

## Watch out

- Buckling load depends on stiffness $E$, not strength. Swapping mild steel for high-strength steel does nothing for a slender column.
- A column buckles about its weakest axis. Always check the smallest $I$ and the smallest radius of gyration, unless bracing changes the effective length in that direction.
- Use the effective length, not the actual length. A flagpole has $L_e = 2L$, so its buckling load is a quarter of the pin-ended value, not the same.
- The Euler load is an upper limit. Real columns with slenderness between about 40 and 120 fail well below both the Euler load and the squash load. Use a design curve.
- Bracing only helps in the direction it restrains. A brace in the plane of a wall does nothing for buckling out of the wall.
- Halving the length quadruples the Euler load. Doubling the diameter of a solid rod multiplies it by 16. Do not scale buckling loads linearly.
- A member that carries tension under one loading may carry compression under another. Check truss diagonals and ties for load reversal before making them slender.

## Check yourself

1. [mcq] Two pin-ended columns are identical except that one is mild steel with a yield stress of 235 MPa and the other is high-strength steel with a yield stress of 460 MPa. Both are very slender. The Euler buckling load of the high-strength column is
   - ( ) about twice as large
   - ( ) about 40% larger
   - (x) the same
   - ( ) smaller
   > The Euler load is $\pi^2EI/L^2$. Both steels have the same Young's modulus, so the loads are equal. Strength matters only for stocky columns.
2. [mcq] The length of a pin-ended column is doubled. Its Euler load becomes
   - ( ) half as large
   - (x) a quarter as large
   - ( ) an eighth as large
   - ( ) twice as large
   > $P_{cr} \propto 1/L^2$, and $1/2^2 = 1/4$.
3. [mcq] The theoretical effective length of a column of length $L$ that is fixed against rotation and translation at both ends is
   - ( ) $2L$
   - ( ) $L$
   - ( ) $0.7L$
   - (x) $0.5L$
   > The buckled shape has points of contraflexure at the quarter points, so the middle half acts as a pin-ended column of length $L/2$.
4. [num] A square timber rod 20 mm by 20 mm and 1.2 m long is pinned at both ends. Take $E = 12\ \text{GPa}$. Find its Euler load in newtons.
   = 1097 ± 11 N | calc: pi^2*12e9*(0.02^4/12)/1.2^2
   > $I = 20^4/12 = 13\,333\ \text{mm}^4 = 1.333 \times 10^{-8}\ \text{m}^4$. $P_{cr} = \pi^2 \times 12 \times 10^9 \times 1.333 \times 10^{-8}/1.44 = 1097\ \text{N}$.
5. [num] Find the smallest radius of gyration of a rectangular section 60 mm by 120 mm, in mm.
   = 17.32 ± 0.2 mm | calc: 60/sqrt(12)
   > About the weak axis, $r = b/\sqrt{12}$ with $b$ the smaller dimension: $60/3.464 = 17.3\ \text{mm}$.
6. [num] A column 3 m long is pinned at both ends and has a radius of gyration of 25 mm. Find its slenderness ratio.
   = 120 ± 0.5 | calc: 3000/25
   > $\lambda = L_e/r = 3000/25 = 120$.
7. [mcq] A pin-ended timber post is 50 mm by 100 mm in section and has no bracing. When it buckles it will bend
   - (x) in the 50 mm direction, about the axis with the smaller second moment of area
   - ( ) in the 100 mm direction, about the axis with the larger second moment of area
   - ( ) diagonally, about a corner
   - ( ) in either direction with equal likelihood
   > Buckling takes the easiest route. The post is far more flexible in its thin direction, where $I = 100 \times 50^3/12$ is a quarter of the other value.
8. [num] Find the Euler critical stress, in MPa, of a steel column with a slenderness ratio of 120. Take $E = 210\ \text{GPa}$.
   = 143.9 ± 1.5 MPa | calc: pi^2*210000/120^2
   > $\sigma_{cr} = \pi^2E/\lambda^2 = \pi^2 \times 210\,000/14\,400 = 143.9\ \text{MPa}$.
9. [mcq] Compared with the predictions of the ideal theory, real columns of intermediate slenderness fail
   - ( ) at the Euler load exactly
   - ( ) at the squash load exactly
   - ( ) between the Euler load and the squash load
   - (x) below both the Euler load and the squash load
   > Initial bow, eccentricity and residual stress cause bending from the start, so yield is reached before either ideal limit. The shortfall is greatest where the two limits are close.
10. [num] An aluminium alloy has $E = 70\ \text{GPa}$ and a yield stress of 250 MPa. Find the slenderness ratio at which its Euler stress equals its yield stress.
   = 52.6 ± 0.5 | calc: pi*sqrt(70000/250)
   > $\lambda_1 = \pi\sqrt{E/\sigma_y} = \pi\sqrt{280} = 52.6$. Aluminium columns become "slender" much sooner than steel ones.
11. [num] A steel flagpole is a tube with $I = 2.0 \times 10^{6}\ \text{mm}^4$, 6 m tall, fixed at the base and free at the top. Take $E = 210\ \text{GPa}$. Find the Euler load for a vertical force applied at the top, in kN.
   = 28.8 ± 0.3 kN | calc: pi^2*210e9*2e-6/(2*6)^2/1000
   > $L_e = 2L = 12\ \text{m}$. $P_{cr} = \pi^2 \times 210 \times 10^9 \times 2.0 \times 10^{-6}/144 = 28.8\ \text{kN}$.
12. [num] A pin-ended column has an Euler load of 45 kN. It is then braced at its third points so that it cannot move sideways there, in the direction it would buckle. Find its new Euler load in kN.
   = 405 ± 2 kN | calc: 45*3^2
   > The column must now buckle in three half waves, so $L_e = L/3$ and the load rises by $3^2 = 9$ to 405 kN. In practice another axis, or yielding, would govern first.
13. [mcq] For the same cross-sectional area of steel, which section makes the best pin-ended column with no bracing?
   - ( ) A solid round bar
   - ( ) A flat plate
   - ( ) A deep, narrow I-section
   - (x) A round or square tube
   > A tube places the material far from the centroid in every direction, giving the largest minimum radius of gyration. The plate and the narrow I-section are weak about one axis.
14. [num] A column with an initial bow of 5 mm at mid-height is loaded to 60% of its Euler load. Find its total mid-height deflection in mm.
   = 12.5 ± 0.1 mm | calc: 5/(1 - 0.6)
   > $\delta = e_0/(1 - P/P_{cr}) = 5/0.4 = 12.5\ \text{mm}$.
15. [num] A tube has an outer diameter of 60 mm and an inner diameter of 50 mm. A solid round bar has the same cross-sectional area. Both are used as pin-ended columns of the same length and material. Find the ratio of the tube's Euler load to the bar's.
   = 5.55 ± 0.06 | calc: (60^2 + 50^2)/(60^2 - 50^2)
   > The ratio of Euler loads is the ratio of $I$. With equal areas, $I_{tube}/I_{bar} = (D^2 + d^2)/(D^2 - d^2) = 6100/1100 = 5.55$.
16. [num] A solid round steel rod 2 m long, pinned at both ends, must have an Euler load of at least 150 kN. Take $E = 210\ \text{GPa}$. Find the smallest diameter in mm.
   = 49.3 ± 0.5 mm | calc: (64*150e3*2^2/(pi^2*210e9)/pi)^0.25*1000
   > $I = P L^2/(\pi^2E) = 150\,000 \times 4/(\pi^2 \times 210 \times 10^9) = 2.895 \times 10^{-7}\ \text{m}^4$. $D = (64I/\pi)^{1/4} = 0.0493\ \text{m}$.
17. [num] A timber stud 38 mm by 89 mm in section is 2.4 m high and pinned at both ends, with $E = 9\ \text{GPa}$. It is braced at mid-height against movement in the 38 mm direction only. Find the Euler load that governs, in kN.
   = 25.1 ± 0.3 kN | calc: min(pi^2*9e9*(0.089*0.038^3/12)/1.2^2, pi^2*9e9*(0.038*0.089^3/12)/2.4^2)/1000
   > Weak direction with $L_e = 1.2\ \text{m}$: $I = 89 \times 38^3/12 = 4.07 \times 10^5\ \text{mm}^4$, giving 25.1 kN. Strong direction with $L_e = 2.4\ \text{m}$: $I = 38 \times 89^3/12 = 2.23 \times 10^6\ \text{mm}^4$, giving 34.4 kN. The weak direction still governs.
18. [num] A long steel rail is held so that it cannot expand. It is free of stress at 20 °C. Find the compressive stress in it at 55 °C, in MPa. Take $E = 210\ \text{GPa}$ and $\alpha = 12 \times 10^{-6}\ \text{K}^{-1}$.
   = 88.2 ± 0.9 MPa | calc: 210000*12e-6*(55-20)
   > $\sigma = E\alpha\Delta T = 210\,000 \times 12 \times 10^{-6} \times 35 = 88.2\ \text{MPa}$.
19. [num] A solid round steel rod 10 mm in diameter and 1 m long is pinned between two rigid supports and is free of stress. Find the temperature rise, in kelvin, at which it buckles. Take $\alpha = 12 \times 10^{-6}\ \text{K}^{-1}$.
   = 5.14 ± 0.06 K | calc: pi^2/(12e-6*(1000/2.5)^2)
   > Buckling occurs when $E\alpha\Delta T = \pi^2E/\lambda^2$, so $\Delta T = \pi^2/(\alpha\lambda^2)$, independent of $E$. Here $r = D/4 = 2.5\ \text{mm}$ and $\lambda = 400$: $\Delta T = \pi^2/(12 \times 10^{-6} \times 160\,000) = 5.1\ \text{K}$. Slender restrained members buckle with very small temperature changes.
20. [num] A steel column has a relative slenderness $\bar{\lambda} = 1.0$, an area of 5000 mm², $f_y = 355\ \text{MPa}$ and an imperfection factor $\alpha = 0.34$. Find its design buckling resistance in kN.
   = 1060 ± 11 kN | calc: 5000*355/1000/(1.136 + sqrt(1.136^2 - 1))
   > $\phi = 0.5[1 + 0.34 \times 0.8 + 1] = 1.136$. $\chi = 1/(1.136 + \sqrt{1.136^2 - 1}) = 0.597$. $N_b = 0.597 \times 5000 \times 355 = 1060\ \text{kN}$, against a squash load and an Euler load of 1775 kN each.
21. [num] A steel column has an area of 4000 mm², a minimum radius of gyration of 40 mm and an effective length of 4 m. $f_y = 275\ \text{MPa}$, $E = 210\ \text{GPa}$ and $\alpha = 0.49$. Find its design buckling resistance in kN.
   = 503 ± 6 kN | calc: 4000*275/1000/(0.5*(1+0.49*(100/(pi*sqrt(210000/275))-0.2)+(100/(pi*sqrt(210000/275)))^2) + sqrt((0.5*(1+0.49*(100/(pi*sqrt(210000/275))-0.2)+(100/(pi*sqrt(210000/275)))^2))^2 - (100/(pi*sqrt(210000/275)))^2))
   > $\lambda = 4000/40 = 100$. $\lambda_1 = \pi\sqrt{210\,000/275} = 86.8$, so $\bar{\lambda} = 1.152$. $\phi = 0.5[1 + 0.49 \times 0.952 + 1.327] = 1.397$. $\chi = 1/(1.397 + \sqrt{1.397^2 - 1.152^2}) = 0.457$. $N_b = 0.457 \times 4000 \times 275 = 503\ \text{kN}$.
22. [num] A pin-ended steel tube column has $A = 1492\ \text{mm}^2$, $I = 1.688 \times 10^{6}\ \text{mm}^4$, an outer radius of 50 mm and an Euler load of 218.7 kN. It has an initial bow of 4 mm. Find the largest compressive stress in it under a load of 120 kN, in MPa.
   = 111.9 ± 1.2 MPa | calc: 120000/1492 + 120000*(4/(1 - 120/218.7))*50/1.688e6
   > Amplification: $1/(1 - 120/218.7) = 2.216$, so $\delta = 8.86\ \text{mm}$. $\sigma = 120\,000/1492 + 120\,000 \times 8.86 \times 50/1.688 \times 10^6 = 80.4 + 31.5 = 111.9\ \text{MPa}$.
23. [num] A straight, uniform, solid steel rod of radius 5 mm stands vertically, fixed at its base and free at the top. Take $E = 210\ \text{GPa}$ and density $7850\ \text{kg/m}^3$. Find the height, in metres, at which it buckles under its own weight.
   = 5.11 ± 0.06 m | calc: (7.837*210e9*0.005^2/(4*7850*9.81))^(1/3)
   > $I/A = r^2/4 = 6.25 \times 10^{-6}\ \text{m}^2$. $L_{max} = (7.837 \times 210 \times 10^9 \times 6.25 \times 10^{-6}/(7850 \times 9.81))^{1/3} = (133.6)^{1/3} = 5.11\ \text{m}$.
24. [open] Explain why a light brace at the mid-height of a slender column can increase its buckling load fourfold, even though the brace carries only a small force. What must be true of the brace for this to work?
   > Mark scheme: buckling load depends on effective length squared; an unbraced pin-ended column buckles in one half sine wave with its largest deflection at mid-height; a brace that prevents sideways movement there forces the second mode, two half waves, with $L_e = L/2$ and $P_{cr}$ four times larger. The brace does not carry the column load: it only needs to hold a point in position against the small sideways force generated by the initial imperfection, typically 1% to 2% of the axial load, so it needs adequate stiffness and a modest strength. Conditions: the brace must act in the direction of buckling (each axis needs its own restraint), be anchored to something that is itself stable, be stiff enough that the point does not move appreciably, and have connections that work in both tension and compression or be provided on both sides.
25. [open] The compression chords of the Quebec Bridge were built up from separate plates joined by light lattice bars. Using the ideas of this lesson, explain why the strength of the lattice mattered so much, and state two warning signs or checks that could have prevented the collapse.
   > Mark scheme: a built-up member gets its large second moment of area and radius of gyration from the separation of its parts (parallel axis theorem), but only if the parts are forced to act together; the lacing carries the shear between them, like the web of a beam or the glue in a laminated beam; if the lacing is too weak or flexible the plates buckle individually with a far smaller $I$ and far larger slenderness, at a fraction of the intended load. Imperfections are amplified by $1/(1 - P/P_{cr})$, so visible bows that grow under load indicate the load is close to critical. Checks and signs: recalculating dead load when the span was changed; designing lacing for a transverse shear of a few percent of the axial load; treating measured and increasing bends in compression members as a reason to stop and unload; independent checking of the design.

## Key terms

- **Buckling**: sudden sideways bending of a member in compression when the straight position becomes unstable.
- **Critical load**: the smallest axial load at which an ideal column can be in equilibrium in a bent shape.
- **Euler load**: the critical load of an ideal elastic column, $\pi^2EI/L_e^2$.
- **Squash load**: the load at which a short column yields in direct compression, $\sigma_yA$.
- **Effective length**: the length of the pin-ended column that has the same buckling load as the real column.
- **Radius of gyration**: $r = \sqrt{I/A}$, a measure of how far the area of a section lies from its centroidal axis.
- **Slenderness ratio**: effective length divided by radius of gyration, $\lambda = L_e/r$.
- **Initial imperfection**: a departure from the ideal, such as a small initial bow or an off-centre load, present before loading.
- **Amplification factor**: $1/(1 - P/P_{cr})$, the factor by which an axial load magnifies an initial bow.
- **Residual stress**: stress locked into a member by rolling, welding or cooling, present with no load applied.
- **Reduction factor**: the fraction $\chi$ of the squash load that a real column can carry, read from a design curve.
- **Local buckling**: buckling of a thin wall or plate of a member into short wrinkles, without the member as a whole bending.
- **Bracing**: members that hold points on a column or beam in position and so reduce its effective length.
- **Tangent modulus**: the slope of the stress-strain curve at a given stress, used in place of $E$ for inelastic buckling.
