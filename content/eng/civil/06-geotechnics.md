---
id: geotechnics
title: Soil, water and foundations
stage: Ground and water
minutes: 85
summary: Calculate the pressure of water and soil on walls and dams, find the effective stress in the ground, size a footing so the soil neither fails nor settles too much, and check a retaining wall or dam against sliding and overturning.
real: Why the Tower of Pisa leans, and why it has not fallen
keywords: soil, foundation, footing, hydrostatic pressure, water pressure, dam, retaining wall, earth pressure, active pressure, passive pressure, effective stress, pore pressure, water table, bearing capacity, settlement, consolidation, clay, sand, friction angle, sliding, overturning, uplift, seepage, quicksand, liquefaction, my wall is leaning, how deep should the foundation be, will the ground hold it, garden wall falling over, pond wall, sinking into mud, posts in the ground
builds: dam model, retaining wall, garden wall, raised bed, pond, fish tank, aquarium, shed base, treehouse post, deck footing, fence post, sandcastle, flood barrier, swimming pool, water tank, tower, skate ramp base, pergola footing
prereq: loads
---

## First look

Every structure in this course ends in the ground. The best beam and the stiffest column are worth nothing if the soil under them squeezes out sideways, or slowly compresses by half a metre on one side only. The ground is also the one structural material that nobody gets to specify. It arrives as it is, different at every site, usually wet, and it has to be measured before it can be trusted.

In this lesson you will learn how water presses on dams and walls, how soil carries load through the contact between its grains, and why the water in its pores matters so much. You will then be able to calculate the push of soil on a retaining wall, size a footing so that the ground beneath it does not fail, estimate how far and how fast a clay layer will settle, and check a wall or a small dam against sliding and overturning.

## Water pressure

In a fluid at rest the pressure is the same in all directions and depends only on depth. Consider a column of water of cross-sectional area $A$ reaching from the surface down to a depth $z$. Its weight is $\rho_w g A z$, and this is carried by the pressure on its base, so

$$p = \rho_w g z = \gamma_w z$$

where $\rho_w = 1000\ \text{kg/m}^3$ is the density of water and $\gamma_w = 9.81\ \text{kN/m}^3$ is its unit weight. This is gauge pressure, measured above atmospheric pressure, which acts on everything and cancels. The pressure increases by 9.81 kPa for every metre of depth. It does not depend on how much water there is: a wall holding back a narrow slot of water 3 m deep is loaded exactly as hard as one holding back a lake 3 m deep.

On a vertical wall the pressure rises linearly from zero at the surface to $\gamma_w h$ at the bottom of a depth $h$. This is a triangular distributed load of the kind met in [[civil/loads]]. For a 1 m length of wall, a strip of height $\mathrm{d}z$ at depth $z$ carries a force $\gamma_w z\,\mathrm{d}z$, so the total force and its moment about the surface are

$$F = \int_0^h \gamma_w z\,\mathrm{d}z = \tfrac{1}{2}\gamma_w h^{2}, \qquad \int_0^h \gamma_w z^{2}\,\mathrm{d}z = \tfrac{1}{3}\gamma_w h^{3}$$

Dividing, the resultant acts at a depth of $\tfrac{2}{3}h$, which is one third of the depth above the base. The overturning moment about the base is therefore

$$M = F\cdot\frac{h}{3} = \tfrac{1}{6}\gamma_w h^{3}$$

### Worked example: a flood wall

A vertical flood wall holds back water 3 m deep. Find the pressure at the base, the force on each metre of wall and its moment about the base. What happens if the flood is 20% deeper?

$$p_{max} = 9.81 \times 3 = 29.4\ \text{kPa}$$

$$F = \tfrac{1}{2} \times 9.81 \times 3^{2} = 44.1\ \text{kN per metre}$$

It acts 1 m above the base, so $M = 44.1 \times 1 = 44.1\ \text{kN m per metre}$.

With 3.6 m of water the force goes with $h^{2}$ and becomes $44.1 \times 1.2^{2} = 63.6\ \text{kN/m}$, a rise of 44%. The moment goes with $h^{3}$ and becomes $44.1 \times 1.2^{3} = 76.3\ \text{kN m/m}$, a rise of 73%. A wall that just survives its design flood has very little in hand for a slightly bigger one.

## Gravity dams

A **gravity dam** resists the water by its own weight alone. It can fail in three ways as a rigid body, and each needs a check.

- **Sliding** along its base. The resistance is friction, $\mu$ times the net vertical force on the base.
- **Overturning** about its downstream edge, the toe.
- **Overstressing the foundation**, or tension at the upstream edge, the heel. Unreinforced concrete and rock joints cannot take tension, so the base must stay in compression everywhere.

A fourth force complicates all three. Water under pressure seeps into the joint between the dam and its foundation and into cracks in the rock. It pushes upwards on the base of the dam. This **uplift** reduces the effective weight of the dam, and with it the friction, and it adds to the overturning moment. With no drainage, the uplift pressure is usually taken to fall linearly from the full reservoir pressure at the heel to the tailwater pressure at the toe.

```figure
caption: Forces on each metre of a triangular gravity dam 30 m high. The water pushes sideways, the weight holds the dam down, and uplift under the base works against the weight.
<svg viewBox="0 0 720 410">
  <defs>
    <marker id="h1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="h2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="50" y="70" width="250" height="240" fill="#2f6b54" opacity="0.45"/>
  <path class="flow" d="M50 70 L300 70" fill="none" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M300 70 L300 310 L492 310 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
  <line x1="30" y1="310" x2="690" y2="310" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M300 70 L200 310" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <g stroke="#f0a173" stroke-width="2">
    <line x1="275" y1="130" x2="296" y2="130" marker-end="url(#h1)"/>
    <line x1="250" y1="190" x2="296" y2="190" marker-end="url(#h1)"/>
    <line x1="225" y1="250" x2="296" y2="250" marker-end="url(#h1)"/>
    <line x1="204" y1="302" x2="296" y2="302" marker-end="url(#h1)"/>
  </g>
  <line x1="120" y1="230" x2="214" y2="230" stroke="#f0a173" stroke-width="4.5" marker-end="url(#h1)"/>
  <text x="62" y="212" fill="#f0a173" font-size="15" font-weight="600">Water 4415 kN</text>
  <text x="62" y="254" fill="#f0a173" font-size="14">10 m above base</text>
  <text x="62" y="96" fill="#a9bfb2" font-size="14">reservoir, 30 m deep</text>
  <line x1="364" y1="176" x2="364" y2="262" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#h2)"/>
  <text x="430" y="196" fill="#e4eeb2" font-size="15" font-weight="600">Weight 8640 kN</text>
  <text x="430" y="216" fill="#e4eeb2" font-size="14">8 m from the heel</text>
  <path d="M300 310 L300 370 L492 310 Z" fill="#f0a173" opacity="0.35" stroke="#f0a173" stroke-width="2"/>
  <g stroke="#f0a173" stroke-width="2">
    <line x1="316" y1="362" x2="316" y2="316" marker-end="url(#h1)"/>
    <line x1="356" y1="350" x2="356" y2="316" marker-end="url(#h1)"/>
    <line x1="396" y1="338" x2="396" y2="316" marker-end="url(#h1)"/>
  </g>
  <text x="420" y="364" fill="#f0a173" font-size="15" font-weight="600">Uplift 3532 kN with no drains</text>
  <text x="290" y="334" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="end">heel</text>
  <text x="500" y="302" fill="#eef3e2" font-size="14" font-weight="600">toe</text>
  <text x="560" y="96" fill="#a9bfb2" font-size="14">height 30 m, base 24 m</text>
  <text x="560" y="116" fill="#a9bfb2" font-size="14">forces per metre of dam</text>
</svg>
```

### Worked example: is this dam stable?

A concrete gravity dam has a triangular cross-section with a vertical upstream face, 30 m high and 24 m wide at the base. The reservoir is full to the crest. Concrete weighs $24\ \text{kN/m}^3$ and the friction coefficient on the rock is 0.7. Work per metre length. Check sliding, overturning and the position of the resultant, first with no uplift and then with full uplift.

Weight: $W = \tfrac{1}{2} \times 24 \times 30 \times 24 = 8640\ \text{kN}$. The centroid of the triangle is one third of the base from the vertical face, so $W$ acts 8 m from the heel and 16 m from the toe.

Water: $F = \tfrac{1}{2} \times 9.81 \times 30^{2} = 4415\ \text{kN}$, acting 10 m above the base.

**No uplift.**

Sliding: resistance $0.7 \times 8640 = 6048\ \text{kN}$ against 4415 kN, a factor of safety of 1.37.

Overturning about the toe: restoring moment $8640 \times 16 = 138\,240\ \text{kN m}$, overturning moment $4415 \times 10 = 44\,145\ \text{kN m}$, a factor of 3.13.

Position of the resultant on the base, measured from the toe:

$$\bar{x} = \frac{138\,240 - 44\,145}{8640} = 10.9\ \text{m}$$

The middle third of a 24 m base runs from 8 m to 16 m from the toe. The resultant is inside it, so the whole base is in compression. The reason for this rule is derived in the section on retaining walls.

**Full uplift.** The uplift pressure falls from $9.81 \times 30 = 294\ \text{kPa}$ at the heel to zero at the toe:

$$U = \tfrac{1}{2} \times 294.3 \times 24 = 3532\ \text{kN}$$

acting 8 m from the heel, on the same line as the weight.

Sliding: $0.7 \times (8640 - 3532)/4415 = 0.81$. The dam slides.

Overturning: $138\,240/(44\,145 + 3532 \times 16) = 1.37$.

Uplift has removed 41% of the dam's effective weight. This is why real dams have a grout curtain under the heel to lengthen the seepage path and a line of drains just downstream of it to release the pressure. If the drains cut the uplift to one third, $U = 1177\ \text{kN}$ and the sliding factor recovers to $0.7 \times (8640 - 1177)/4415 = 1.18$. Real dams also rely on the shear strength of the bond with the rock and on a base keyed into it.

> [!real] The St Francis Dam, California, 1928
> The St Francis Dam was a concrete gravity dam about 56 m high, built to store water for Los Angeles. It was raised twice during construction without widening its base, and it had almost no provision against uplift. On the night of 12 March 1928, days after the reservoir was first filled to the top, it failed. The flood that followed killed more than 400 people. Later studies found that the eastern abutment stood on an ancient landslide and that uplift had left the dam with almost no margin against sliding and overturning. The disaster led to the independent review of dam designs.

## Soil, pore water and effective stress

Soil is a collection of mineral grains with spaces between them, called **pores** or voids. The pores hold air, water or both. Below the **water table** they are full of water and the soil is saturated. Typical unit weights are 16 to 19 $\text{kN/m}^3$ for soil above the water table and 18 to 21 $\text{kN/m}^3$ when saturated.

Take a horizontal plane at depth $z$. Three stresses are defined on it.

- The **total vertical stress** $\sigma_v$ is the weight of everything above the plane, grains and water together, per unit area: $\sigma_v = \sum \gamma_i h_i$ over the layers above.
- The **pore water pressure** $u$ is the pressure of the water in the pores. With no flow it is hydrostatic: $u = \gamma_w z_w$, where $z_w$ is the depth below the water table.
- The **effective stress** is the difference:

$$\sigma' = \sigma - u$$

This is Karl Terzaghi's **principle of effective stress**, published in the 1920s, and it is the foundation of soil mechanics. The total stress is shared between the water and the skeleton of grains. The water pressure acts equally all round each grain and neither squeezes the grains together nor makes them slide. Only the part of the stress carried through the contacts between grains can do that. So the strength of a soil and its compression are controlled by $\sigma'$, not by $\sigma$.

> [!key] Soil behaviour is governed by effective stress
> A soil gets stronger and stiffer only when the effective stress rises. Raising the water pressure in the pores, with the total stress unchanged, weakens the soil. Most landslides, most retaining wall failures and all quicksand come from this one fact.

### Worked example: stresses in layered ground

The ground consists of 4 m of sand over 6 m of clay. The water table is 2 m below the surface. The sand weighs $17\ \text{kN/m}^3$ above the water table and $20\ \text{kN/m}^3$ below it. The clay is saturated and weighs $18\ \text{kN/m}^3$. Find the total stress, pore pressure and effective vertical stress at depths of 2 m, 4 m and 10 m. Then find the effective stress at 4 m after a flood raises the water table to the surface.

```figure
caption: Vertical stresses in the layered ground of the worked example. Below the water table the pore pressure takes a growing share of the total stress, and the effective stress rises more slowly.
<svg viewBox="0 0 720 390">
  <rect x="70" y="50" width="130" height="112" fill="#4f9a6e" opacity="0.45" stroke="#eef3e2" stroke-width="2"/>
  <rect x="70" y="162" width="130" height="168" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <line x1="60" y1="106" x2="230" y2="106" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="7 5"/>
  <path d="M212 94 L228 94 L220 106 Z" fill="#f0a173"/>
  <text x="135" y="86" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">sand</text>
  <text x="135" y="142" fill="#eef3e2" font-size="14" text-anchor="middle">sand, wet</text>
  <text x="135" y="252" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">clay</text>
  <g fill="#a9bfb2" font-size="14" text-anchor="end">
    <text x="58" y="55">0</text><text x="58" y="111">2 m</text><text x="58" y="167">4 m</text><text x="58" y="335">10 m</text>
  </g>
  <text x="480" y="20" fill="#a9bfb2" font-size="15" text-anchor="middle">Stress (kPa)</text>
  <line x1="280" y1="50" x2="690" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="280" y1="50" x2="280" y2="340" stroke="#a9bfb2" stroke-width="2"/>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="280" y="42">0</text><text x="380" y="42">50</text><text x="480" y="42">100</text><text x="580" y="42">150</text><text x="680" y="42">200</text>
  </g>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="380" y1="50" x2="380" y2="56"/><line x1="480" y1="50" x2="480" y2="56"/><line x1="580" y1="50" x2="580" y2="56"/><line x1="680" y1="50" x2="680" y2="56"/>
  </g>
  <g stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7">
    <line x1="200" y1="106" x2="690" y2="106"/><line x1="200" y1="162" x2="690" y2="162"/><line x1="200" y1="330" x2="690" y2="330"/>
  </g>
  <path d="M280 50 L348 106 L428 162 L644 330" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M280 106 L319.2 162 L437 330" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M280 50 L348 106 L388.8 162 L487 330" fill="none" stroke="#e4eeb2" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="644" y="356" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">total 182</text>
  <text x="414" y="356" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">pore 78</text>
  <text x="512" y="356" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">effective 104</text>
  <text x="560" y="230" fill="#eef3e2" font-size="14">total stress</text>
  <text x="286" y="262" fill="#f0a173" font-size="14">pore pressure</text>
  <text x="456" y="230" fill="#e4eeb2" font-size="14" text-anchor="end">effective</text>
</svg>
```

At 2 m: $\sigma_v = 17 \times 2 = 34\ \text{kPa}$, $u = 0$, $\sigma'_v = 34\ \text{kPa}$.

At 4 m: $\sigma_v = 34 + 20 \times 2 = 74\ \text{kPa}$, $u = 9.81 \times 2 = 19.6\ \text{kPa}$, $\sigma'_v = 54.4\ \text{kPa}$.

At 10 m: $\sigma_v = 74 + 18 \times 6 = 182\ \text{kPa}$, $u = 9.81 \times 8 = 78.5\ \text{kPa}$, $\sigma'_v = 103.5\ \text{kPa}$.

After the flood all 4 m of sand is saturated. At 4 m: $\sigma_v = 20 \times 4 = 80\ \text{kPa}$, $u = 9.81 \times 4 = 39.2\ \text{kPa}$ and $\sigma'_v = 40.8\ \text{kPa}$.

The total stress went up, because the soil is heavier, yet the effective stress fell by 25%. The sand at that depth is now a quarter weaker than it was. Below the water table each metre of soil adds only its **buoyant unit weight** $\gamma' = \gamma_{sat} - \gamma_w$ to the effective stress, about 10 $\text{kN/m}^3$ in place of 17 to 20.

## The strength of soil

Soil has almost no tensile strength. It fails in shear, by one mass of grains sliding over another. Its shear strength comes mainly from friction between the grains, so it is proportional to how hard the grains are pressed together, which is the effective stress. The **Mohr-Coulomb** failure criterion says that sliding occurs on a plane when the shear stress $\tau$ on it reaches

$$\tau_f = c' + \sigma'\tan\phi'$$

where $\sigma'$ is the effective normal stress on the plane, $\phi'$ is the **angle of friction** of the soil and $c'$ is its cohesion. Clean sands and gravels have $c' = 0$ and $\phi'$ between about $30^\circ$ and $40^\circ$. Dry sand poured into a heap stands at its angle of repose, which is close to $\phi'$ for loose sand.

Clay behaves differently in the short term. Its pores are so fine that water takes months or years to move through them. When a clay is loaded quickly, the water cannot escape, the extra load is carried at first by a rise in pore pressure, and the effective stress does not change. The clay then has a fixed strength that does not depend on the load, called the **undrained shear strength** $s_u$. Values range from under 20 kPa for very soft clay to over 150 kPa for stiff clay. For clay the period just after construction is usually the most dangerous.

> [!try] Why sandcastles need damp sand
> Dry sand and flooded sand both slump to a low slope. Damp sand stands vertically. In damp sand, thin films of water at the grain contacts are in tension, with a pore pressure below atmospheric. A negative $u$ makes $\sigma' = \sigma - u$ larger than $\sigma$, pressing the grains together and giving the sand strength. Flood it and the suction vanishes. Build two towers, one damp and one soaked, and load each with a book.

## Earth pressure on retaining walls

Water presses sideways as hard as it presses down. Soil does not, because it has shear strength. The horizontal effective stress in soil is a fraction $K$ of the vertical effective stress:

$$\sigma'_h = K\,\sigma'_v$$

The value of $K$ depends on how the soil has been allowed to move.

- If a wall moves slightly away from the soil, the soil expands sideways until it is on the point of failing. The pressure falls to its lowest possible value, the **active pressure**, with coefficient $K_a$.
- If a wall is pushed into the soil, the soil is compressed until it fails. The pressure rises to its highest possible value, the **passive pressure**, with coefficient $K_p$.
- With no movement at all the pressure is in between, the **at-rest** value $K_0 \approx 1 - \sin\phi'$.

William Rankine found the two limits in 1857. For a soil with no cohesion, a smooth vertical wall and level ground,

$$K_a = \frac{1 - \sin\phi'}{1 + \sin\phi'}, \qquad K_p = \frac{1 + \sin\phi'}{1 - \sin\phi'} = \frac{1}{K_a}$$

These are derived in Going deeper. For $\phi' = 30^\circ$, $K_a = 1/3$ and $K_p = 3$: a factor of nine between them. A very small movement, about a thousandth of the wall height, is enough to reach the active state, so free-standing retaining walls are designed for $K_a$. Rigid basement walls that cannot move are designed for $K_0$.

In dry soil of unit weight $\gamma$ the vertical stress at depth $z$ is $\gamma z$, so the active pressure is $K_a\gamma z$, a triangle like water pressure but smaller. The force on a wall of height $H$, per metre, is

$$P_a = \tfrac{1}{2}K_a\gamma H^{2}$$

acting $H/3$ above the base. With $K_a = 1/3$ and $\gamma = 18\ \text{kN/m}^3$, soil pushes like a fluid of unit weight $6\ \text{kN/m}^3$, about 60% of the push of water.

If water collects behind the wall, both act together. The soil contributes $K_a\sigma'_v$, calculated with the buoyant unit weight, and the water adds its full pressure $u$, because water has $K = 1$.

**Pressure under the base.** The weight of the wall and the thrust of the soil combine into a resultant that meets the base off-centre. Let the vertical load per metre be $V$, the base width $B$ and the eccentricity of the resultant from the centre of the base $e$. The base behaves like the cross-section of a short column under an axial load $V$ and a moment $Ve$. From [[civil/bending]], with $A = B$ and $Z = B^{2}/6$ per metre:

$$q = \frac{V}{B} \pm \frac{Ve}{B^{2}/6} = \frac{V}{B}\left(1 \pm \frac{6e}{B}\right)$$

The pressure at one edge falls to zero when $e = B/6$. For the whole base to stay in compression, the resultant must fall within the middle third of the base. This is the **middle third rule**, used for walls, dams and footings alike.

```figure
caption: Forces on a mass concrete retaining wall 3 m high. The soil thrust tries to slide and overturn the wall, and it shifts the ground pressure towards the toe.
<svg viewBox="0 0 720 390">
  <defs>
    <marker id="w1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="w2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="390" y="110" width="290" height="180" fill="#4f9a6e" opacity="0.4"/>
  <line x1="390" y1="110" x2="680" y2="110" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="40" y1="290" x2="680" y2="290" stroke="#a9bfb2" stroke-width="2.5"/>
  <rect x="300" y="110" width="90" height="180" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3"/>
  <path d="M390 110 L450 290 L390 290 Z" fill="#f0a173" opacity="0.35" stroke="#f0a173" stroke-width="2"/>
  <g stroke="#f0a173" stroke-width="2">
    <line x1="408" y1="170" x2="394" y2="170" marker-end="url(#w1)"/>
    <line x1="428" y1="230" x2="394" y2="230" marker-end="url(#w1)"/>
    <line x1="446" y1="282" x2="394" y2="282" marker-end="url(#w1)"/>
  </g>
  <line x1="540" y1="230" x2="462" y2="230" stroke="#f0a173" stroke-width="4.5" marker-end="url(#w1)"/>
  <text x="550" y="226" fill="#f0a173" font-size="15" font-weight="600">Thrust 27 kN</text>
  <text x="550" y="246" fill="#f0a173" font-size="14">1 m above base</text>
  <text x="535" y="150" fill="#eef3e2" font-size="14" text-anchor="middle">dry sand, 18 kN/m³, φ = 30°</text>
  <line x1="345" y1="150" x2="345" y2="236" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#w2)"/>
  <text x="345" y="96" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Weight 108 kN</text>
  <path d="M300 290 L300 350 L390 290 Z" fill="#e4eeb2" opacity="0.3" stroke="#e4eeb2" stroke-width="2"/>
  <g stroke="#e4eeb2" stroke-width="2">
    <line x1="308" y1="342" x2="308" y2="296" marker-end="url(#w2)"/>
    <line x1="338" y1="322" x2="338" y2="296" marker-end="url(#w2)"/>
  </g>
  <text x="290" y="348" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">144 kPa at the toe</text>
  <text x="400" y="312" fill="#e4eeb2" font-size="14" font-weight="600">0 at the heel</text>
  <text x="345" y="378" fill="#a9bfb2" font-size="14" text-anchor="middle">base 1.5 m</text>
  <line x1="262" y1="114" x2="262" y2="286" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="254" y1="110" x2="270" y2="110" stroke="#a9bfb2" stroke-width="2"/>
  <text x="250" y="204" fill="#a9bfb2" font-size="14" text-anchor="end">3 m</text>
  <text x="120" y="280" fill="#a9bfb2" font-size="14">ground in front</text>
</svg>
```

### Worked example: a mass concrete retaining wall

A rectangular concrete wall 3 m high and 1.5 m thick, with unit weight $24\ \text{kN/m}^3$, retains level dry sand with $\gamma = 18\ \text{kN/m}^3$ and $\phi' = 30^\circ$. The friction coefficient under the base is 0.5. Ignore any soil in front of the wall. Check overturning and sliding and find the pressure under the base. Then repeat the stability checks with the drains blocked and water standing to the full height behind the wall, taking the saturated unit weight as $20\ \text{kN/m}^3$.

**Drained.** $K_a = 1/3$.

$$P_a = \tfrac{1}{2} \times \tfrac{1}{3} \times 18 \times 3^{2} = 27\ \text{kN/m, acting 1 m above the base}$$

$$W = 3 \times 1.5 \times 24 = 108\ \text{kN/m, acting 0.75 m from the toe}$$

Overturning about the toe: $108 \times 0.75 / (27 \times 1) = 81/27 = 3.0$.

Sliding: $0.5 \times 108 / 27 = 2.0$.

Resultant: its distance from the toe is $(81 - 27)/108 = 0.5\ \text{m}$, which is exactly $B/3$. The eccentricity is $0.75 - 0.5 = 0.25\ \text{m} = B/6$, on the edge of the middle third:

$$q_{max} = \frac{108}{1.5}\left(1 + \frac{6 \times 0.25}{1.5}\right) = 144\ \text{kPa at the toe}, \qquad q_{min} = 0\ \text{at the heel}$$

The wall is satisfactory, provided the ground can carry 144 kPa.

**Drains blocked.** The soil now has a buoyant unit weight of $20 - 9.81 = 10.19\ \text{kN/m}^3$.

Soil thrust: $\tfrac{1}{2} \times \tfrac{1}{3} \times 10.19 \times 9 = 15.3\ \text{kN/m}$.

Water thrust: $\tfrac{1}{2} \times 9.81 \times 9 = 44.1\ \text{kN/m}$.

Total: 59.4 kN/m, still acting 1 m above the base. The thrust has more than doubled.

Overturning: $81/59.4 = 1.36$. Sliding: $54/59.4 = 0.91$. The wall slides, and this is before allowing for uplift under its base.

Most retaining wall failures happen in wet weather for exactly this reason. A free-draining layer of gravel behind the wall and weep holes through it cost very little and remove more than half of the load.

## Bearing capacity of foundations

A foundation spreads a concentrated load over enough ground that the soil does not fail. If a footing is loaded too heavily, wedges of soil beneath and beside it shear and are pushed sideways and upwards, and the footing sinks and tilts. The pressure that causes this is the **ultimate bearing capacity** $q_{ult}$.

For a long strip footing of width $B$, with its base at a depth $D$ below the surface, Terzaghi wrote the capacity as the sum of three effects:

$$q_{ult} = c\,N_c + q_0\,N_q + \tfrac{1}{2}\gamma B\,N_\gamma$$

- $cN_c$ is the contribution of cohesion.
- $q_0 N_q$ is the contribution of the **surcharge** $q_0 = \gamma D$, the weight of soil beside the footing that holds the failing wedge down. Deeper footings are stronger.
- $\tfrac{1}{2}\gamma B N_\gamma$ is the contribution of the weight of the soil in the failing wedge. Wider footings on sand are stronger per square metre, not just in total.

The **bearing capacity factors** depend only on the friction angle:

$$N_q = e^{\pi\tan\phi}\tan^{2}\!\left(45^\circ + \tfrac{\phi}{2}\right), \qquad N_c = (N_q - 1)\cot\phi$$

Several expressions are in use for $N_\gamma$. The Eurocode gives $N_\gamma = 2(N_q - 1)\tan\phi$.

| $\phi$ | $N_c$ | $N_q$ | $N_\gamma$ |
|---|---|---|---|
| $0^\circ$ | 5.14 | 1.0 | 0 |
| $25^\circ$ | 20.7 | 10.7 | 9.0 |
| $30^\circ$ | 30.1 | 18.4 | 20.1 |
| $35^\circ$ | 46.1 | 33.3 | 45.2 |

The factors rise very steeply. Five degrees of friction angle more than doubles the capacity of a footing on sand, which is why the angle must be measured, not guessed.

For clay loaded quickly, use $\phi = 0$ and $c = s_u$:

$$q_{ult} = 5.14\,s_u + q_0$$

For square and circular footings on clay the first term is about 20% larger. Below the water table, the weight terms use the buoyant unit weight, which roughly halves them.

The working pressure is kept well below failure. The traditional rule is a **factor of safety** of 3 on the net capacity:

$$q_{allow} = \frac{q_{ult} - q_0}{3} + q_0$$

So large a factor is used because soil properties vary from place to place and because it also keeps settlements acceptable.

> [!real] The Transcona grain elevator, Canada, 1913
> A large concrete grain elevator near Winnipeg stood on a raft foundation over clay. In October 1913, as it was filled with grain for the first time, the bin house began to settle and then tilted to almost 27 degrees from the vertical within a day. The pressure had reached the bearing capacity of the clay. The structure itself was so stiff that it survived almost undamaged, and it was later jacked back upright onto new foundations taken down to rock. Decades afterwards, engineers showed that the formula $q_{ult} \approx 5.14\,s_u$ predicts the failure pressure closely.

### Worked example: sizing two footings

(a) A wall carries 180 kN per metre onto a strip footing founded 1 m deep in clay with $s_u = 75\ \text{kPa}$ and $\gamma = 19\ \text{kN/m}^3$. Find the footing width for a factor of safety of 3.

(b) A strip footing 1.2 m wide is founded 1 m deep in sand with $\phi' = 30^\circ$ and $\gamma = 18\ \text{kN/m}^3$. Find its ultimate bearing capacity with the water table far below, and with the water table at the level of the base, where $\gamma_{sat} = 20\ \text{kN/m}^3$.

(a) Surcharge: $q_0 = 19 \times 1 = 19\ \text{kPa}$.

$$q_{ult} = 5.14 \times 75 + 19 = 404.5\ \text{kPa}, \qquad q_{allow} = \frac{385.5}{3} + 19 = 147.5\ \text{kPa}$$

Width: $B = 180/147.5 = 1.22\ \text{m}$. Use 1.25 m. On clay the capacity per square metre does not depend on the width, so the width is simply load divided by allowable pressure.

(b) With $c = 0$, $q_0 = 18\ \text{kPa}$, $N_q = 18.4$ and $N_\gamma = 20.1$:

$$q_{ult} = 18 \times 18.4 + \tfrac{1}{2} \times 18 \times 1.2 \times 20.1 = 331 + 217 = 548\ \text{kPa}$$

With the water table at the base, the soil below is buoyant, with $\gamma' = 10.19\ \text{kN/m}^3$, so the last term becomes $\tfrac{1}{2} \times 10.19 \times 1.2 \times 20.1 = 123\ \text{kPa}$ and

$$q_{ult} = 331 + 123 = 454\ \text{kPa}$$

A rise in the water table has cost 17% of the capacity. If it rose to the surface the surcharge term would be roughly halved as well.

## Settlement

Long before the ground fails it compresses. A little settlement is harmless if it is uniform. What damages buildings is **differential settlement**, where one part goes down more than another, cracking walls and tilting towers.

In sands and gravels the settlement is small and happens as the load is applied. In clays it is larger and slow, by a process called **consolidation**. When load is placed on saturated clay, the water in the pores cannot escape at once, so at first the water carries the whole of the added stress as extra pore pressure. Over time the water drains towards more permeable layers, the extra pore pressure decays, the effective stress rises by the same amount and the skeleton of grains compresses. The clay behaves like a soaked sponge under a weight: it squashes only as fast as the water can get out.

**How much.** For a clay layer of thickness $H$ under an increase in vertical effective stress $\Delta\sigma'$, the final settlement is

$$s = m_v\,\Delta\sigma'\,H$$

where $m_v$ is the **coefficient of volume compressibility**, measured in the laboratory by compressing a sample that cannot spread sideways. Typical values run from 0.05 $\text{m}^2/\text{MN}$ for stiff clay to over 1 $\text{m}^2/\text{MN}$ for soft clay.

**How fast.** The time needed to reach a given fraction of the final settlement is

$$t = \frac{T_v\,d^{2}}{c_v}$$

where $c_v$ is the **coefficient of consolidation** (in $\text{m}^2/\text{year}$), $d$ is the longest distance a drop of water must travel to reach a drainage boundary, and $T_v$ is a dimensionless time factor: 0.197 for 50% of the settlement and 0.848 for 90%. If the clay can drain to permeable layers both above and below, $d$ is half its thickness. If it drains one way only, $d$ is the full thickness.

The time depends on the square of the drainage path. A layer twice as thick takes four times as long. Engineers shorten the path by installing closely spaced vertical drains through soft clay, so that water flows sideways a metre or so and not vertically for ten.

> [!real] The Leaning Tower of Pisa
> The bell tower at Pisa was begun in 1173 on a shallow foundation over soft clay and silt. It began to lean during construction as the ground consolidated more on the south side. Work stopped for long periods, and the pauses probably saved it: they gave the clay time to drain and gain strength before more weight was added. By 1990 the tower leaned at about 5.5 degrees and was closed. Between 1999 and 2001 engineers removed small amounts of soil from beneath the north side through inclined drill holes, so that the high side settled a little. This reduced the lean by about half a degree and the tower was reopened.

> [!real] Kansai International Airport, Japan
> Kansai airport stands on an artificial island built in Osaka Bay in about 18 m of water, over a thick bed of soft clay. The designers knew the clay would consolidate under the weight of the fill, and installed around a million vertical sand drains to speed it up. Even so, the island has settled by more than 11 m since construction began, more than was first predicted. The terminal building stands on columns that can be jacked up and packed with steel plates to keep it level as the ground continues to sink.

### Worked example: how much and how long?

A site has a layer of soft clay 6 m thick, with sand above and below it. The clay has $m_v = 0.4\ \text{m}^2/\text{MN}$ and $c_v = 2\ \text{m}^2/\text{year}$. The site is to be raised with 3 m of fill of unit weight $19\ \text{kN/m}^3$, placed over a wide area. Find the final settlement, and the times for 50% and 90% of it. How long would 90% take if the layer below the clay were impermeable rock?

The fill covers a wide area, so the stress increase is the same at all depths: $\Delta\sigma' = 3 \times 19 = 57\ \text{kPa} = 0.057\ \text{MN/m}^2$.

$$s = 0.4 \times 0.057 \times 6 = 0.137\ \text{m} = 137\ \text{mm}$$

The clay drains both ways, so $d = 3\ \text{m}$.

$$t_{50} = \frac{0.197 \times 3^{2}}{2} = 0.89\ \text{years}, \qquad t_{90} = \frac{0.848 \times 3^{2}}{2} = 3.8\ \text{years}$$

Half of the settlement arrives in the first 11 months, but the next 40% takes another three years. With rock below, $d = 6\ \text{m}$ and every time is multiplied by four: 90% takes 15 years.

A building put up as soon as the fill is placed would go down with the ground by more than 100 mm. The usual answers are to place the fill early and wait, to add extra fill temporarily to squeeze the clay faster, to install vertical drains, or to carry the building on piles down to firm ground.

## Going deeper

### Rankine's coefficients from the Mohr circle

Consider an element of dry, cohesionless soil at depth $z$ behind a smooth wall. The vertical and horizontal stresses on it are principal stresses. On the Mohr diagram of shear stress against normal stress, the state of stress is a circle through $\sigma'_v$ and $\sigma'_h$ on the horizontal axis, with centre $\tfrac{1}{2}(\sigma'_v + \sigma'_h)$ and radius $\tfrac{1}{2}|\sigma'_v - \sigma'_h|$. The Mohr-Coulomb failure condition $\tau = \sigma'\tan\phi'$ is a straight line through the origin at an angle $\phi'$.

The soil fails when the circle grows until it touches the line. The radius drawn to the point of contact is at right angles to the line, so in the right-angled triangle formed by the origin, the centre and the point of contact,

$$\sin\phi' = \frac{\text{radius}}{\text{distance to centre}} = \frac{\sigma'_1 - \sigma'_3}{\sigma'_1 + \sigma'_3}$$

where $\sigma'_1$ and $\sigma'_3$ are the larger and smaller principal stresses. Rearranging,

$$\frac{\sigma'_3}{\sigma'_1} = \frac{1 - \sin\phi'}{1 + \sin\phi'}$$

In the active case the wall moves away and the horizontal stress falls until failure, so $\sigma'_h$ is the smaller stress and $\sigma'_h/\sigma'_v = K_a$. In the passive case the wall pushes in, the horizontal stress becomes the larger one, and $\sigma'_h/\sigma'_v = 1/K_a = K_p$. The same triangle shows that the failure planes lie at $45^\circ + \phi'/2$ to the horizontal in the active case, steep wedges that slide down behind the wall, and at $45^\circ - \phi'/2$ in the passive case, shallow wedges pushed up in front of it.

### Flowing water and quick conditions

So far the pore water has been at rest. When it flows, it drags on the grains. Water flows through soil in proportion to the **hydraulic gradient** $i$, the loss of head per unit length of flow path. This is Darcy's law, $v = ki$, with $k$ the permeability. Where water flows upwards, the drag acts against the weight of the grains. The effective stress in a column of soil with upward flow is

$$\sigma'_v = (\gamma' - i\,\gamma_w)\,z$$

It falls to zero at the **critical hydraulic gradient**

$$i_c = \frac{\gamma'}{\gamma_w} = \frac{\gamma_{sat} - \gamma_w}{\gamma_w}$$

which is close to 1 for most soils. At that point the grains are floating. The sand has no strength at all and behaves as a dense liquid. This is a **quick condition**, the real quicksand. Inside excavations and at the downstream toe of dams it appears as boiling sand, and if grains are carried away the erosion can work backwards through the soil as a pipe. Piping has destroyed many earth dams.

The same collapse of effective stress happens when loose saturated sand is shaken by an earthquake. The grains try to settle into a denser packing, the water cannot escape in time, and the pore pressure rises until $\sigma'$ is near zero. This is **liquefaction**.

> [!real] Niigata, Japan, 1964
> In the Niigata earthquake of 16 June 1964, large areas of loose, saturated sand beside the Shinano River liquefied. At Kawagishi-cho, several four-storey apartment blocks sank and rotated as the ground beneath them lost its strength. One came to rest lying almost on its side. The buildings were barely damaged and people climbed out along the walls. The earthquake, together with the Alaska earthquake of the same year, began the modern study of liquefaction.

### Worked example: is the excavation floor safe?

A sheet-pile wall surrounds an excavation in sand with $\gamma_{sat} = 20\ \text{kN/m}^3$. The water outside stands 4 m above the water level kept inside by pumping. Water seeps down outside the wall, under its tip and up to the floor of the excavation. Analysis of the flow shows that half of the 4 m head is lost over the final 3 m of upward flow inside the excavation. Find the factor of safety against a quick condition, and the embedment needed to raise it to 2.

Critical gradient: $i_c = (20 - 9.81)/9.81 = 1.04$.

Upward gradient at the floor: $i = 2/3 = 0.67$.

Factor of safety: $1.04/0.67 = 1.56$.

For a factor of 2 the gradient must not exceed $1.04/2 = 0.52$, so the 2 m of head must be lost over at least $2/0.52 = 3.85\ \text{m}$ of upward flow. Driving the sheet piles about 0.85 m deeper achieves this. Lengthening the flow path is the standard defence against seepage, under a cofferdam and under a dam alike.

### Consolidation is diffusion

The decay of excess pore pressure $u_e$ in a clay layer obeys Terzaghi's consolidation equation

$$\frac{\partial u_e}{\partial t} = c_v\,\frac{\partial^{2} u_e}{\partial z^{2}}$$

It has exactly the form of the equation for heat conduction, with pore pressure in place of temperature. That is why time scales with the square of the drainage path: the time for heat to soak through a slab, and for water to drain from a clay layer, both go as thickness squared over a diffusion coefficient. The time factor $T_v = c_v t/d^{2}$ is the dimensionless group that results, an example of the method in [[foundations/units]].

## Explore it

```lab
title: Will the wall stand?
intro: Set the height and thickness of a rectangular concrete retaining wall and the properties of the dry soil behind it, then check sliding and overturning.
var B = 1.5 | 0.3..4 step 0.05 | Wall thickness | m
var H = 3 | 1..6 step 0.1 | Wall height | m
var phi = 30 | 20..40 step 1 | Soil friction angle | degrees
var g = 18 | 14..22 step 0.5 | Soil unit weight | kN/m³
var mu = 0.5 | 0.3..0.8 step 0.05 | Base friction coefficient |
out Ka = (1 - sin(rad(phi)))/(1 + sin(rad(phi))) | Active pressure coefficient |
out Pa = 0.5*Ka*g*H^2 | Soil thrust | kN/m
out W = 24*B*H | Wall weight | kN/m
out FSo = (W*B/2)/(Pa*H/3) | Factor of safety, overturning |
out FSs = mu*W/Pa | Factor of safety, sliding |
out x = (W*B/2 - Pa*H/3)/W | Resultant from toe | m
out e6 = (B/2 - x)/(B/6) | Eccentricity as a fraction of B/6 (above 1 means uplift at the heel) |
plot FSo, FSs vs B | Factors of safety against wall thickness
line need = 1.5 | Minimum of 1.5
try: Find the thinnest 3 m wall that has both factors above 1.5 and keeps the resultant in the middle third. Which requirement governs? Now double the height and predict the thickness needed before you look. Explain why the thickness must grow in proportion to the height, using how the thrust and the weight each depend on H.
```

## Formulas to know

- $p = \gamma_w z$ :: water pressure at depth $z$; $\gamma_w = 9.81\ \text{kN/m}^3$
- $F = \tfrac{1}{2}\gamma_w h^{2}$ :: water force per metre on a vertical wall, acting $h/3$ above the base
- $\sigma' = \sigma - u$ :: effective stress: total stress less pore water pressure
- $\tau_f = c' + \sigma'\tan\phi'$ :: Mohr-Coulomb shear strength of soil
- $K_a = \dfrac{1 - \sin\phi'}{1 + \sin\phi'},\quad K_p = \dfrac{1}{K_a}$ :: Rankine active and passive earth pressure coefficients
- $P_a = \tfrac{1}{2}K_a\gamma H^{2}$ :: active thrust per metre on a wall of height $H$ retaining dry soil, acting at $H/3$
- $q = \dfrac{V}{B}\left(1 \pm \dfrac{6e}{B}\right)$ :: pressure under a base with eccentric load; no tension if $e \le B/6$
- $q_{ult} = cN_c + q_0N_q + \tfrac{1}{2}\gamma BN_\gamma$ :: bearing capacity of a strip footing; $5.14s_u + q_0$ on clay
- $s = m_v\,\Delta\sigma'\,H$ :: final consolidation settlement of a clay layer
- $t = \dfrac{T_v d^{2}}{c_v}$ :: time for consolidation; $T_v = 0.197$ for 50%, 0.848 for 90%
- $i_c = \dfrac{\gamma_{sat} - \gamma_w}{\gamma_w}$ :: upward hydraulic gradient at which soil loses all strength

## Watch out

- Water pressure depends on depth only, not on the volume of water. A thin film of water behind a wall pushes as hard as a lake of the same depth.
- Below the water table, do not apply $K_a$ to the total stress. Apply it to the effective stress, then add the full water pressure.
- The resultant of a triangular pressure acts one third of the height above the base, not at mid-height.
- A rise in the water table increases total stress slightly but reduces effective stress, so the soil gets weaker even though it gets heavier.
- Passive resistance needs large movements to develop, and the soil in front of a wall may be dug away later. Do not rely on it without thought.
- Bearing capacity is not the only check on a footing. Settlement, especially differential settlement on clay, often governs, and it may take years to appear.
- Consolidation time goes with the square of the drainage path. Use half the layer thickness only if water can escape at both the top and the bottom.
- Uplift reduces the weight available for friction. Leaving it out of a dam or basement calculation is unsafe.

## Check yourself

1. [mcq] Two vertical walls each hold back water 2 m deep. Behind wall A the water extends 0.1 m back. Behind wall B it extends 100 m. The water force per metre on wall A is
   - ( ) a thousand times smaller than on wall B
   - ( ) ten times smaller than on wall B
   - (x) the same as on wall B
   - ( ) larger than on wall B
   > Pressure in a fluid at rest depends only on depth, $p = \gamma_w z$. The amount of water behind the wall is irrelevant.
2. [mcq] The resultant water force on a vertical wall holding back water of depth $h$ acts at
   - ( ) $h/2$ above the base
   - (x) $h/3$ above the base
   - ( ) $2h/3$ above the base
   - ( ) the water surface
   > The pressure diagram is a triangle with its largest value at the base. Its centroid is one third of the height above the base.
3. [mcq] The effective stress in a saturated soil is
   - ( ) the total stress plus the pore water pressure
   - ( ) the pore water pressure alone
   - (x) the total stress minus the pore water pressure
   - ( ) the weight of the water above the point
   > $\sigma' = \sigma - u$. It is the part of the stress carried by the contacts between grains, and it controls strength and compression.
4. [num] Find the water pressure at a depth of 12 m in a reservoir, in kPa.
   = 117.7 ± 1 kPa | calc: 9.81*12
   > $p = \gamma_w z = 9.81 \times 12 = 117.7\ \text{kPa}$.
5. [num] A vertical wall holds back water 4 m deep. Find the water force on each metre length of the wall in kN.
   = 78.5 ± 0.8 kN | calc: 0.5*9.81*4^2
   > $F = \tfrac12\gamma_wh^2 = 0.5 \times 9.81 \times 16 = 78.5\ \text{kN/m}$.
6. [num] For the wall in question 5, find the overturning moment about the base per metre length, in kN m.
   = 104.6 ± 1 kN m | calc: 9.81*4^3/6
   > $M = F \times h/3 = 78.48 \times 1.333 = 104.6\ \text{kN m/m}$, or directly $\gamma_wh^3/6$.
7. [mcq] The water table in a sand rises from well below a footing to the ground surface. The effective stress in the sand beneath the footing
   - ( ) increases, because the soil is heavier
   - ( ) is unchanged
   - (x) decreases, because the pore pressure rises more than the total stress
   - ( ) becomes equal to the total stress
   > Saturation adds a little to the total stress, but the pore pressure rises by $\gamma_w$ per metre. The net effect is that each metre contributes only the buoyant unit weight.
8. [num] A saturated soil has a unit weight of $19\ \text{kN/m}^3$ and the water table is at the ground surface. Find the vertical effective stress at a depth of 5 m, in kPa.
   = 45.95 ± 0.5 kPa | calc: 5*(19 - 9.81)
   > $\sigma_v = 95\ \text{kPa}$, $u = 49.05\ \text{kPa}$, so $\sigma'_v = 45.95\ \text{kPa}$. Equivalently $\gamma' z = 9.19 \times 5$.
9. [num] Find the Rankine active earth pressure coefficient for a sand with a friction angle of $35^\circ$.
   = 0.271 ± 0.003 | calc: (1 - sin(rad(35)))/(1 + sin(rad(35)))
   > $K_a = (1 - 0.5736)/(1 + 0.5736) = 0.271$.
10. [mcq] For a soil with $\phi' = 30^\circ$, the passive pressure coefficient is
   - ( ) one third of the active coefficient
   - ( ) equal to the active coefficient
   - ( ) three times the active coefficient
   - (x) nine times the active coefficient
   > $K_a = 1/3$ and $K_p = 1/K_a = 3$, so $K_p/K_a = 9$. Soil resists being pushed far more strongly than it pushes.
11. [num] A wall 4 m high retains level dry sand with $\gamma = 18\ \text{kN/m}^3$ and $\phi' = 30^\circ$. Find the active thrust per metre length in kN.
   = 48 ± 0.5 kN | calc: 0.5*(1/3)*18*4^2
   > $P_a = \tfrac12 K_a\gamma H^2 = 0.5 \times \tfrac13 \times 18 \times 16 = 48\ \text{kN/m}$, acting 1.33 m above the base.
12. [num] A strip footing rests on the surface of a clay with an undrained shear strength of 50 kPa. Find its ultimate bearing capacity in kPa.
   = 257 ± 2 kPa | calc: 5.14*50
   > With no surcharge, $q_{ult} = 5.14s_u = 257\ \text{kPa}$.
13. [mcq] The main purpose of gravel backfill and weep holes behind a retaining wall is to
   - ( ) make the wall heavier
   - ( ) increase the friction angle of the soil
   - (x) stop water pressure building up behind the wall
   - ( ) reduce the settlement of the wall
   > Water has $K = 1$ and adds its full hydrostatic pressure. Trapped water can more than double the thrust on a wall, so it is drained away.
14. [num] A column applies a load of 600 kN to a square pad footing. The allowable bearing pressure is 150 kPa. Ignoring the weight of the footing, find the side length required in metres.
   = 2 ± 0.02 m | calc: sqrt(600/150)
   > Area $= 600/150 = 4\ \text{m}^2$, so the side is 2 m.
15. [num] A clay layer 5 m thick has $m_v = 0.3\ \text{m}^2/\text{MN}$. The vertical effective stress in it is increased by 80 kPa. Find the final consolidation settlement in mm.
   = 120 ± 1.5 mm | calc: 0.3e-3*80*5*1000
   > $s = m_v\Delta\sigma' H = 0.3 \times 0.080 \times 5 = 0.12\ \text{m}$.
16. [num] A clay layer 8 m thick lies between two sand layers and has $c_v = 1.5\ \text{m}^2/\text{year}$. Find the time for 50% consolidation in years ($T_v = 0.197$).
   = 2.1 ± 0.03 years | calc: 0.197*4^2/1.5
   > Drainage both ways, so $d = 4\ \text{m}$. $t = 0.197 \times 16/1.5 = 2.1$ years.
17. [mcq] The clay layer in question 16 is instead underlain by impermeable rock. The time for 50% consolidation becomes
   - ( ) half as long
   - ( ) the same
   - ( ) twice as long
   - (x) four times as long
   > The drainage path doubles from 4 m to 8 m, and time goes with $d^2$.
18. [num] Each metre of a gravity dam weighs 5000 kN. The uplift force on its base is 1500 kN and the horizontal water force is 2200 kN. The friction coefficient on the foundation is 0.75. Find the factor of safety against sliding.
   = 1.19 ± 0.02 | calc: 0.75*(5000 - 1500)/2200
   > Net vertical force $= 3500\ \text{kN}$. Resistance $= 0.75 \times 3500 = 2625\ \text{kN}$. Factor $= 2625/2200 = 1.19$.
19. [num] The base of a retaining wall is 2 m wide and carries a vertical load of 300 kN per metre at an eccentricity of 0.2 m from its centre. Find the largest pressure under the base in kPa.
   = 240 ± 2 kPa | calc: 300/2*(1 + 6*0.2/2)
   > $q_{max} = (V/B)(1 + 6e/B) = 150 \times 1.6 = 240\ \text{kPa}$. The smallest is $150 \times 0.4 = 60\ \text{kPa}$; $e < B/6 = 0.33\ \text{m}$, so there is no uplift.
20. [num] A wall 4 m high retains sand with $\phi' = 30^\circ$ and a saturated unit weight of $20\ \text{kN/m}^3$. The drains are blocked and the water table is at the top of the wall. Find the total horizontal thrust per metre length, soil plus water, in kN.
   = 105.7 ± 1 kN | calc: 0.5*(1/3)*(20 - 9.81)*4^2 + 0.5*9.81*4^2
   > Soil: $\tfrac12 \times \tfrac13 \times 10.19 \times 16 = 27.2\ \text{kN/m}$. Water: $\tfrac12 \times 9.81 \times 16 = 78.5\ \text{kN/m}$. Total 105.7 kN/m, more than twice the 48 kN/m of the drained case in question 11.
21. [num] A strip footing 1.5 m wide is founded 0.8 m deep in dry sand with $\gamma = 18\ \text{kN/m}^3$ and $\phi' = 30^\circ$, for which $N_q = 18.4$ and $N_\gamma = 20.1$. Find its ultimate bearing capacity in kPa.
   = 536 ± 6 kPa | calc: 18*0.8*18.4 + 0.5*18*1.5*20.1
   > $q_0 = 14.4\ \text{kPa}$. $q_{ult} = 14.4 \times 18.4 + 0.5 \times 18 \times 1.5 \times 20.1 = 265 + 271 = 536\ \text{kPa}$.
22. [num] A concrete gravity dam with unit weight $24\ \text{kN/m}^3$ has a triangular section with a vertical upstream face and is 20 m high, with the reservoir at its crest. Ignoring uplift, find the smallest base width, in metres, for which the resultant falls within the middle third of the base.
   = 12.79 ± 0.13 m | calc: 20*sqrt(9.81/24)
   > Take moments about the downstream middle-third point, $2B/3$ from the heel. The weight $\tfrac12BH\gamma_c$ acts at $B/3$ from the heel, a lever arm of $B/3$. The water force $\tfrac12\gamma_wH^2$ acts at $H/3$. Setting them equal: $\tfrac12BH\gamma_c \cdot B/3 = \tfrac12\gamma_wH^2 \cdot H/3$, so $B = H\sqrt{\gamma_w/\gamma_c} = 20 \times 0.639 = 12.8\ \text{m}$.
23. [num] A sand has a saturated unit weight of $19\ \text{kN/m}^3$. Find the upward hydraulic gradient at which it becomes quick.
   = 0.937 ± 0.01 | calc: (19 - 9.81)/9.81
   > $i_c = (\gamma_{sat} - \gamma_w)/\gamma_w = 9.19/9.81 = 0.937$.
24. [open] The Tower of Pisa leans because of the ground, not because of the tower. Explain, using the ideas of consolidation and effective stress, why it began to lean, why the long pauses during its construction may have saved it, and how removing soil from beneath the high side could reduce the lean.
   > Mark scheme: the tower stands on soft, compressible clay and silt; load raises pore pressure, which dissipates slowly as water drains, so settlement continues for years; slightly more compressible ground or a slight initial tilt on one side gives differential settlement, and the tilt moves the resultant towards that side, increasing pressure and settlement there (a self-reinforcing process); undrained strength of the clay was low at first, so building quickly could have caused a bearing failure; pauses allowed excess pore pressure to dissipate, raising effective stress and so strength before more load was added; removing soil under the north (high) side causes controlled settlement there, rotating the tower back and moving the resultant towards the centre of the foundation, which reduces the pressure on the south side.
25. [open] You are asked to design a 1.2 m high wall to hold back the soil of a raised garden. List the checks you would make and the information you would need, and describe three features you would include to keep the wall safe in wet weather.
   > Mark scheme: information: soil type, unit weight and friction angle of the retained soil and the foundation soil, water conditions, any load on the ground behind (cars, a shed, a slope), allowable bearing pressure. Checks: active thrust $\tfrac12K_a\gamma H^2$ at $H/3$ plus any surcharge and water; sliding (base friction against thrust); overturning about the toe; resultant within the middle third and toe pressure below the allowable bearing pressure; strength of the wall itself in bending and shear. Features: free-draining gravel behind the wall, a perforated drain pipe at the base and weep holes through the wall so water pressure cannot build up; a base wide enough (roughly half the height or more for a mass wall) and founded below loose topsoil and frost depth; a slight backward lean or a heel that puts soil weight on the base; a geotextile to stop soil clogging the drainage. Credit recognising that blocked drains can more than double the thrust.

## Key terms

- **Hydrostatic pressure**: the pressure in a fluid at rest, $\gamma_w z$, acting equally in all directions.
- **Uplift**: upward water pressure on the base of a dam, wall or basement.
- **Water table**: the level in the ground below which the pores are full of water at positive pressure.
- **Pore water pressure**: the pressure $u$ of the water in the pores of a soil.
- **Effective stress**: total stress minus pore water pressure, the stress carried by the grain contacts.
- **Angle of friction**: the angle $\phi'$ that sets how the shear strength of a soil grows with effective stress.
- **Undrained shear strength**: the shear strength $s_u$ of a clay loaded too quickly for water to drain.
- **Active pressure**: the smallest sideways pressure a soil can exert, reached when a wall yields away from it.
- **Passive pressure**: the largest sideways pressure a soil can resist, reached when a wall is pushed into it.
- **Bearing capacity**: the pressure under a foundation at which the soil fails in shear.
- **Middle third rule**: a base stays wholly in compression only if the resultant load falls within its middle third.
- **Consolidation**: the slow compression of a saturated clay as water drains from its pores.
- **Differential settlement**: unequal settlement of different parts of a structure.
- **Hydraulic gradient**: the loss of water head per unit length along a flow path through soil.
- **Liquefaction**: loss of strength of loose saturated sand when shaking raises its pore pressure.
