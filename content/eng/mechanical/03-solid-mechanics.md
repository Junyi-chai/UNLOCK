---
id: solid-mechanics
title: Mechanics of materials: stress, strain, shafts and fatigue
stage: Strength and materials
minutes: 130
summary: Turn the forces from a free-body diagram into stresses and deflections, then size bolts, rods, shafts and pressure vessels with a safety factor against yielding and fatigue.
real: Why two jet airliners broke apart in 1954, and what a window corner had to do with it
keywords: stress, strain, young's modulus, stiffness, strength, yield, tensile strength, will it break, how thick should it be, how strong is a bolt, shear stress, bearing stress, axial load, extension, thermal stress, torsion, shaft diameter, twisting, polar moment, hollow shaft, combined loading, principal stress, von mises, mohr's circle, pressure vessel, hoop stress, safety factor, factor of safety, stress concentration, stress raiser, crack, fatigue, s-n curve, endurance limit, my part keeps snapping, 3d print strength
builds: go-kart, robot arm, bike frame, drone frame, 3d printer, trebuchet, engine, crane, drive shaft, pressure vessel, catapult, bracket, gearbox, suspension, bolt joint
prereq: statics
---

## First look

Statics tells you the force in a bolt, a rod or a shaft. It does not tell you whether the part survives. A 10 kN pull is nothing to a crane hook and fatal to a paper clip. To decide, you need to know how intensely the material is loaded at each point, how much it deforms, and how that compares with what the material can stand. In 1954 two de Havilland Comet jet airliners came apart in the air although every calculated load was within the strength of the aluminium skin. The cause was a combination of two effects covered in this lesson: stress concentration and fatigue.

By the end you will be able to find the stress and the stretch in rods and bolted joints, share load between parts that deform together, size a shaft for torque and twist, combine bending, torsion and pressure into one equivalent stress, choose a safety factor, and check a part against failure after millions of load cycles.

## Stress: force per unit area

Cut a loaded body with an imaginary plane and look at one side. The other side must have been exerting forces across the cut, spread over the cut surface. **Stress** is the intensity of that internal force: force per unit area. Its unit is the pascal, $1\ \text{Pa} = 1\ \text{N/m}^2$. Engineering stresses are large, so the megapascal is the working unit, and conveniently $1\ \text{MPa} = 1\ \text{N/mm}^2$.

Stress comes in two kinds, according to the direction of the force relative to the cut.

**Normal stress** $\sigma$ acts perpendicular to the surface. For a straight bar of cross-sectional area $A$ carrying an axial force $P$ through its centroid,

$$\sigma = \frac{P}{A}$$

It is positive in tension and negative in compression. The formula gives the average stress, and it is also the actual stress at every point of the section away from the ends, holes and changes of shape.

**Shear stress** $\tau$ acts parallel to the surface. For a pin or bolt cut across by a force $V$,

$$\tau_{avg} = \frac{V}{A}$$

A pin that passes through three plates is cut on two planes at once. It is in **double shear**, and each plane carries half the load.

```figure
caption: A clevis joint. The pull P crosses from the eye to the fork through two cross-sections of the pin, so each shear plane carries P/2.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="70" y="140" width="80" height="30" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M150 80 L440 80 L440 118 L190 118 L190 192 L440 192 L440 230 L150 230 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <rect x="290" y="124" width="270" height="62" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <rect x="560" y="140" width="80" height="30" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <rect x="345" y="60" width="40" height="190" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <line x1="318" y1="121" x2="412" y2="121" stroke="#f0a173" stroke-width="3" stroke-dasharray="7 5"/>
  <line x1="318" y1="189" x2="412" y2="189" stroke="#f0a173" stroke-width="3" stroke-dasharray="7 5"/>
  <line x1="644" y1="155" x2="700" y2="155" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <line x1="66" y1="155" x2="14" y2="155" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="676" y="138" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">P</text>
  <text x="40" y="138" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">P</text>
  <text x="365" y="46" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">pin</text>
  <text x="240" y="104" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">fork</text>
  <text x="480" y="160" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">eye</text>
  <text x="456" y="112" fill="#f0a173" font-size="14">shear plane</text>
  <text x="456" y="212" fill="#f0a173" font-size="14">shear plane</text>
  <text x="360" y="282" fill="#a9bfb2" font-size="14" text-anchor="middle">Pin shear area = 2 × (π d² / 4). Bearing area on the eye = d × t.</text>
</svg>
```

A third kind of loading matters in joints. Where the pin presses on the side of its hole, the contact pressure is called **bearing stress**. The true pressure distribution is complicated, so designers use the force divided by the projected area, pin diameter times plate thickness:

$$\sigma_b = \frac{P}{d\,t}$$

A joint has to be checked for every way it could fail: the rod pulling apart, the pin shearing, the hole crushing, and the plate tearing out behind the hole.

### Worked example: checking a clevis joint

A steel tie rod of diameter 12 mm carries a tension of 15 kN. It ends in an eye 12 mm thick, held in a fork by a pin of diameter 10 mm, as in the figure. Find the tensile stress in the rod, the shear stress in the pin and the bearing stress on the eye.

**Rod.** $A = \pi(6)^2 = 113.1\ \text{mm}^2$, so $\sigma = 15\,000/113.1 = 133\ \text{MPa}$.

**Pin.** It is in double shear. Each plane has area $\pi(5)^2 = 78.5\ \text{mm}^2$:

$$\tau = \frac{15\,000}{2 \times 78.5} = 95.5\ \text{MPa}$$

**Bearing on the eye.** $\sigma_b = \dfrac{15\,000}{10 \times 12} = 125\ \text{MPa}$.

Working in newtons and millimetres gives megapascals directly. If the pin had been in single shear, with one fork plate, its shear stress would have been 191 MPa, and the joint would also bend. That is why highly loaded joints are made as forks.

## Strain and the stress-strain curve

Stress is what the material feels. **Strain** is how it responds. **Normal strain** $\varepsilon$ is the change in length per unit length,

$$\varepsilon = \frac{\delta}{L}$$

where $\delta$ is the extension of a length $L$. It has no unit. Strains in metals in service are small, so they are often quoted in microstrain: $1000\ \mu\varepsilon = 0.001 = 0.1$ percent. **Shear strain** $\gamma$ is the change, in radians, of an angle that was a right angle.

Pull a specimen in a testing machine, record stress against strain, and you get the material's signature.

```figure
caption: Stress against strain for a low-carbon steel in tension. The elastic part is so stiff that on this scale it looks vertical: yield arrives at a strain of only 0.00125.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Strain</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Stress (MPa)</text>
  <text x="90" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="270" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.10</text>
  <text x="450" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.20</text>
  <text x="630" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.30</text>
  <line x1="270" y1="320" x2="270" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="450" y1="320" x2="450" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="630" y1="320" x2="630" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="78" y="275" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <text x="78" y="225" fill="#a9bfb2" font-size="13" text-anchor="end">200</text>
  <text x="78" y="175" fill="#a9bfb2" font-size="13" text-anchor="end">300</text>
  <text x="78" y="125" fill="#a9bfb2" font-size="13" text-anchor="end">400</text>
  <line x1="84" y1="270" x2="90" y2="270" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="220" x2="90" y2="220" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="170" x2="90" y2="170" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="120" x2="90" y2="120" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M90 320 L92 195 L126 195 C200 150 340 120 450 120 C530 120 590 135 630 155" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="92" cy="195" r="6" fill="#f0a173"/>
  <circle cx="450" cy="120" r="6" fill="#f0a173"/>
  <circle cx="630" cy="155" r="6" fill="#f0a173"/>
  <text x="112" y="228" fill="#f0a173" font-size="15" font-weight="600">Yield, 250 MPa</text>
  <text x="450" y="98" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Ultimate strength, 400 MPa</text>
  <text x="640" y="186" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Fracture</text>
  <text x="106" y="290" fill="#eef3e2" font-size="14">elastic: slope E = 200 GPa</text>
  <text x="270" y="176" fill="#eef3e2" font-size="14" text-anchor="middle">strain hardening</text>
  <text x="545" y="160" fill="#eef3e2" font-size="14" text-anchor="middle">necking</text>
</svg>
```

- **Elastic region.** At first stress is proportional to strain, and the specimen springs back fully when unloaded. This is **Hooke's law**: $\sigma = E\varepsilon$. The slope $E$ is **Young's modulus**, a measure of the stiffness of the material itself.
- **Yield.** At the **yield strength** $\sigma_y$ the material starts to deform permanently. Unload it now and it does not return to its original length. For metals with no sharp yield point, the yield strength is defined as the stress that leaves a permanent strain of 0.2 percent.
- **Strain hardening and ultimate strength.** Beyond yield the metal can carry more stress as it deforms, up to the **ultimate tensile strength** $\sigma_u$.
- **Necking and fracture.** Past the ultimate strength the deformation concentrates in a neck and the specimen breaks. A **ductile** material stretches a great deal first (10 percent or more). A **brittle** one, such as cast iron, glass or a ceramic, breaks with almost no permanent deformation and no warning.

When a bar stretches it also gets thinner. The ratio of lateral contraction to axial extension is **Poisson's ratio**, $\nu = -\varepsilon_{lat}/\varepsilon_{axial}$, about 0.3 for most metals. In shear, Hooke's law reads $\tau = G\gamma$, where $G$ is the **shear modulus**. For an isotropic material the three constants are linked:

$$G = \frac{E}{2(1 + \nu)}$$

so steel with $E = 200\ \text{GPa}$ and $\nu = 0.3$ has $G \approx 77\ \text{GPa}$.

| Material | $E$ (GPa) | Yield strength (MPa) | Density (kg/m³) |
|---|---|---|---|
| Structural steel | 200 | 250 | 7850 |
| High-strength bolt steel | 200 | about 640 and above | 7850 |
| Aluminium alloy 6061-T6 | 69 | about 275 | 2700 |
| Titanium alloy Ti-6Al-4V | about 114 | about 880 | 4430 |
| PLA (3D printed, along the layers) | about 3.5 | about 50 (breaks) | 1250 |
| Softwood, along the grain | about 10 | about 40 (breaks) | about 500 |

These are typical values. Always check the data for the actual grade and condition. For how the microstructure sets these numbers, see [[materials/mechanical-properties]].

> [!watch] Stiff and strong are different things
> Stiffness is $E$: how much a material deflects elastically under a given stress. Strength is $\sigma_y$ or $\sigma_u$: the stress at which it yields or breaks. Heat treatment and alloying can triple the strength of a steel and leave $E$ at 200 GPa. If a steel part bends too much, a stronger steel will not help. You must change the shape or the material.

## Axial members

Consider a bar of length $L$, area $A$ and modulus $E$ under an axial force $P$. Combine the three definitions $\sigma = P/A$, $\varepsilon = \delta/L$ and $\sigma = E\varepsilon$:

$$\frac{P}{A} = E\,\frac{\delta}{L} \quad\Rightarrow\quad \delta = \frac{PL}{AE}$$

The bar behaves as a spring of stiffness $k = P/\delta = AE/L$. The product $AE$ is the **axial rigidity**. If the force or the section changes along the bar, add the extension of each segment, or integrate: $\delta = \int \dfrac{P(x)}{A(x)E}\,dx$.

Temperature changes strain too. A free bar heated by $\Delta T$ grows by $\delta_T = \alpha L\,\Delta T$, where $\alpha$ is the **coefficient of thermal expansion**, about $12\times10^{-6}\ \text{K}^{-1}$ for steel and $23\times10^{-6}\ \text{K}^{-1}$ for aluminium. Free expansion causes no stress. If the bar is prevented from expanding, the supports must squeeze it back by the same amount, which needs a stress

$$\sigma = -E\alpha\,\Delta T$$

independent of the bar's length and area.

> [!real] Stress locked into railway track
> Modern track is continuously welded, with no expansion gaps, so the rail cannot change length. A steel rail that is 30 K hotter than the temperature at which it was fastened down carries a compressive stress of $E\alpha\Delta T = 200\times10^{9} \times 12\times10^{-6} \times 30 = 72\ \text{MPa}$, with nothing visible to show for it. On very hot days this compression can make the track buckle sideways. Railways control it by fixing the rail at a chosen "stress-free" temperature, often by stretching it with hydraulic tensors before clamping, and by imposing speed limits in heat waves. Buckling is treated in [[civil/buckling]].

### Worked example: extension of a stepped bar

A steel rod ($E = 200\ \text{GPa}$) of diameter 20 mm and length 400 mm is joined end to end to an aluminium rod ($E = 70\ \text{GPa}$) of diameter 30 mm and length 300 mm. The assembly carries a tension of 25 kN. Find the stress in each part and the total extension.

**Areas.** Steel: $\pi(10)^2 = 314.2\ \text{mm}^2$. Aluminium: $\pi(15)^2 = 706.9\ \text{mm}^2$.

**Stresses.** The same 25 kN passes through both: $\sigma_{st} = 25\,000/314.2 = 79.6\ \text{MPa}$ and $\sigma_{al} = 25\,000/706.9 = 35.4\ \text{MPa}$.

**Extensions.** With forces in N, lengths in mm and $E$ in MPa:

$$\delta_{st} = \frac{25\,000 \times 400}{314.2 \times 200\,000} = 0.159\ \text{mm} \qquad \delta_{al} = \frac{25\,000 \times 300}{706.9 \times 70\,000} = 0.152\ \text{mm}$$

**Total.** $\delta = 0.159 + 0.152 = 0.311\ \text{mm}$.

The aluminium part is shorter and has more than twice the area, yet stretches almost as much as the steel, because its modulus is about a third as large.

### Statically indeterminate members

When several members share a load and must deform together, statics alone cannot say how the load divides. You met this limit in [[mechanical/statics]]. The missing equation is **compatibility**: a statement of how the deformations must fit together. The method always has three steps.

1. **Equilibrium:** relate the unknown forces to the loads.
2. **Compatibility:** write the geometric condition the deformations must satisfy.
3. **Force-deformation:** substitute $\delta = PL/AE$ (and $\alpha L\Delta T$ if needed) into the compatibility equation and solve.

For two members side by side between rigid end plates, compatibility says they shorten equally, and the result is that each carries load in proportion to its rigidity $AE$. Stiff parts attract load.

### Worked example: a bolt tightened through a sleeve

A steel bolt of diameter 10 mm passes through an aluminium tube of outer diameter 20 mm and inner diameter 12 mm. Both have a working length of 150 mm. The nut is brought up snug and then tightened a further quarter turn. The thread pitch is 1.5 mm. Take $E_{st} = 200\ \text{GPa}$ and $E_{al} = 70\ \text{GPa}$. (a) Find the stress in the bolt and in the tube. (b) The assembly is then warmed by 50 K. Find the new bolt stress.

**(a) Equilibrium.** With no external load, the tension $F$ in the bolt equals the compression $F$ in the tube.

**Compatibility.** A quarter turn advances the nut by $\Delta = 1.5/4 = 0.375\ \text{mm}$. This must be taken up by the bolt stretching and the tube shortening:

$$\delta_{bolt} + \delta_{tube} = \Delta$$

**Force-deformation.** Areas: $A_{st} = \tfrac{\pi}{4}(10)^2 = 78.54\ \text{mm}^2$ and $A_{al} = \tfrac{\pi}{4}(20^2 - 12^2) = 201.1\ \text{mm}^2$. Rigidities: $A_{st}E_{st} = 15.71\times10^{6}\ \text{N}$ and $A_{al}E_{al} = 14.07\times10^{6}\ \text{N}$.

$$FL\left(\frac{1}{A_{st}E_{st}} + \frac{1}{A_{al}E_{al}}\right) = \Delta \quad\Rightarrow\quad F = \frac{0.375/150}{6.366\times10^{-8} + 7.105\times10^{-8}} = 18\,560\ \text{N}$$

**Stresses.** Bolt: $18\,560/78.54 = 236\ \text{MPa}$ in tension. Tube: $18\,560/201.1 = 92.3\ \text{MPa}$ in compression. As a check, the bolt stretches 0.177 mm and the tube shortens 0.198 mm, which add to 0.375 mm.

**(b) Heating.** Aluminium wants to expand more than steel. Free, the tube would outgrow the bolt by $(\alpha_{al} - \alpha_{st})\Delta T\,L$. The bolt will not allow that, so an extra force $\Delta F$ develops, stretching the bolt and squeezing the tube until the lengths match:

$$\Delta F\,L\left(\frac{1}{A_{st}E_{st}} + \frac{1}{A_{al}E_{al}}\right) = (\alpha_{al} - \alpha_{st})\,\Delta T\,L$$

$$\Delta F = \frac{(23 - 12)\times10^{-6} \times 50}{1.347\times10^{-7}} = 4080\ \text{N}$$

The bolt tension rises to $18\,560 + 4080 = 22\,640\ \text{N}$, a stress of 288 MPa. Cooling the assembly would reduce the clamping force by the same amount. Joints between different metals that see temperature swings, such as an aluminium cylinder head held by steel bolts, must be designed with this in mind.

## Torsion of circular shafts

A shaft transmits power by twisting. To find the stress, look at how a circular shaft deforms. Experiments and symmetry agree on two facts: each cross-section stays plane and circular, and each radius stays straight. Sections simply rotate relative to one another like a stack of coins.

Take a slice of length $dx$ whose two faces rotate relative to each other by a small angle $d\phi$. A line on the surface of a cylinder of radius $\rho$ inside the shaft, originally parallel to the axis, is tilted through the shear strain $\gamma$. The arc moved by its end is both $\gamma\,dx$ and $\rho\,d\phi$, so

$$\gamma = \rho\,\frac{d\phi}{dx}$$

Shear strain is zero at the centre and grows in proportion to the radius. With Hooke's law, so does the stress:

$$\tau = G\gamma = G\rho\,\frac{d\phi}{dx}$$

The torque $T$ on the section is the sum of the moments of the shear forces $\tau\,dA$ about the axis:

$$T = \int_A \rho\,\tau\,dA = G\,\frac{d\phi}{dx}\int_A \rho^2\,dA = GJ\,\frac{d\phi}{dx}$$

The integral $J = \int\rho^2\,dA$ is the **polar second moment of area**. Eliminate $d\phi/dx$ between the last two equations to get the **torsion formula**, and integrate along a uniform shaft of length $L$ to get the angle of twist:

$$\tau = \frac{T\rho}{J} \qquad \tau_{max} = \frac{Tr}{J} \qquad \phi = \frac{TL}{GJ}$$

For a solid shaft of diameter $d$, a thin ring of radius $\rho$ has area $2\pi\rho\,d\rho$, so

$$J = \int_0^{d/2}\rho^2\,2\pi\rho\,d\rho = \frac{\pi d^4}{32} \qquad\text{and so}\qquad \tau_{max} = \frac{16T}{\pi d^3}$$

For a hollow shaft with outer and inner diameters $d_o$ and $d_i$, $J = \dfrac{\pi}{32}(d_o^4 - d_i^4)$.

```figure
caption: Shear stress in a twisted shaft grows in proportion to the radius. The core of a solid shaft carries little, so a hollow shaft uses its material far better.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <text x="180" y="30" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Solid shaft</text>
  <circle cx="180" cy="180" r="110" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <line x1="180" y1="180" x2="290" y2="180" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="180" y1="180" x2="290" y2="107" stroke="#f0a173" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="210" y1="180" x2="210" y2="164" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="240" y1="180" x2="240" y2="144" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="270" y1="180" x2="270" y2="124" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="290" y1="180" x2="290" y2="111" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <circle cx="180" cy="180" r="4" fill="#eef3e2"/>
  <text x="166" y="206" fill="#eef3e2" font-size="14" text-anchor="middle">zero</text>
  <text x="304" y="112" fill="#f0a173" font-size="15" font-weight="600">τ max</text>
  <text x="180" y="318" fill="#a9bfb2" font-size="14" text-anchor="middle">core material is lightly stressed</text>
  <text x="540" y="30" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Hollow shaft</text>
  <circle cx="540" cy="180" r="110" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <circle cx="540" cy="180" r="77" fill="#12291f" stroke="#eef3e2" stroke-width="3"/>
  <line x1="540" y1="180" x2="650" y2="180" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="617" y1="129" x2="650" y2="107" stroke="#f0a173" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="617" y1="180" x2="617" y2="133" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="634" y1="180" x2="634" y2="122" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="650" y1="180" x2="650" y2="111" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <circle cx="540" cy="180" r="4" fill="#eef3e2"/>
  <text x="664" y="112" fill="#f0a173" font-size="15" font-weight="600">τ max</text>
  <text x="540" y="318" fill="#a9bfb2" font-size="14" text-anchor="middle">all of the wall is working hard</text>
</svg>
```

Because $J$ depends on the fourth power of diameter, the material near the surface does nearly all the work. Remove the lightly stressed core and you lose little strength and a lot of mass.

The torque follows from the power. A shaft turning at angular speed $\omega$ (in rad/s) transmits

$$P = T\omega$$

so for a given power, a faster shaft carries less torque and can be thinner. This is why gearboxes put the reduction as close to the load as possible.

### Worked example: sizing a go-kart axle

A go-kart's rear axle must transmit 9.0 kW at 600 rev/min. The axle is steel with $G = 80\ \text{GPa}$, and the shear stress is to be kept below 60 MPa. (a) Find the smallest solid diameter. (b) A 25 mm solid axle is chosen. Find its maximum shear stress and its twist over a 1.0 m length. (c) Compare a hollow axle of 30 mm outer and 24 mm inner diameter.

**Torque.** $\omega = 600 \times 2\pi/60 = 62.83\ \text{rad/s}$, so $T = P/\omega = 9000/62.83 = 143.2\ \text{N m}$.

**(a) Minimum diameter.** From $\tau_{max} = 16T/(\pi d^3)$:

$$d = \left(\frac{16T}{\pi\tau}\right)^{1/3} = \left(\frac{16 \times 143.2}{\pi \times 60\times10^{6}}\right)^{1/3} = 0.0230\ \text{m} = 23.0\ \text{mm}$$

**(b) 25 mm solid.** $J = \pi(0.025)^4/32 = 3.835\times10^{-8}\ \text{m}^4$.

$$\tau_{max} = \frac{143.2 \times 0.0125}{3.835\times10^{-8}} = 46.7\ \text{MPa} \qquad \phi = \frac{143.2 \times 1.0}{80\times10^{9} \times 3.835\times10^{-8}} = 0.0467\ \text{rad} = 2.7^\circ$$

**(c) Hollow 30/24 mm.** $J = \dfrac{\pi}{32}(0.030^4 - 0.024^4) = 4.695\times10^{-8}\ \text{m}^4$.

$$\tau_{max} = \frac{143.2 \times 0.015}{4.695\times10^{-8}} = 45.8\ \text{MPa} \qquad \phi = 2.2^\circ$$

The cross-sectional areas are $491\ \text{mm}^2$ for the solid axle and $\tfrac{\pi}{4}(30^2 - 24^2) = 254\ \text{mm}^2$ for the tube. The hollow axle is slightly stronger, 18 percent stiffer in twist, and has 52 percent of the mass. That is why car propeller shafts, bicycle frames and aircraft control rods are tubes.

## Combined loading and stress at a point

Real parts rarely carry one kind of load. A pedal crank bends and twists at once. A pressurised tank is stretched in two directions. To judge such a part you need the state of stress at its most highly loaded point, and a way of comparing it with a simple tensile test.

Two more standard results supply the ingredients.

**Bending.** A beam carrying a bending moment $M$ has a normal stress that varies linearly across the depth: $\sigma = My/I$, where $y$ is the distance from the neutral axis and $I$ is the second moment of area. It is derived in [[civil/bending]]. For a solid round bar the greatest value, at the surface, is

$$\sigma_{max} = \frac{32M}{\pi d^3}$$

**Thin-walled pressure vessels.** Take a cylinder of radius $r$ and wall thickness $t$, with $t$ much smaller than $r$, holding gas at a gauge pressure $p$. Cut a length $L$ in half along its axis. The pressure pushes the two halves apart with a force $p \times 2rL$, the pressure times the projected area. Two strips of wall, each of area $tL$, hold them together with the **hoop stress** $\sigma_h$:

$$2\sigma_h tL = 2prL \quad\Rightarrow\quad \sigma_h = \frac{pr}{t}$$

Now cut across the cylinder. The pressure on the end cap, $p\pi r^2$, is carried by the ring of wall of area $2\pi rt$ with the **axial stress** $\sigma_a$:

$$\sigma_a\,2\pi rt = p\pi r^2 \quad\Rightarrow\quad \sigma_a = \frac{pr}{2t}$$

The hoop stress is twice the axial stress, so a cylinder under internal pressure splits along its length.

> [!real] Drinks cans and sausages
> An aluminium drinks can has a wall about 0.1 mm thick, a radius of about 33 mm and an internal pressure of very roughly 300 kPa above atmospheric. The hoop stress is $pr/t \approx 300\times10^{3} \times 0.033/0.0001 \approx 100\ \text{MPa}$, a serious stress for a container you can crush in one hand when it is empty. The pressure is part of the structure: it keeps the thin wall in tension so that full cans can be stacked high. The factor of two between hoop and axial stress explains a kitchen observation as well. A sausage that bursts in the pan splits lengthwise, not around its middle.

### Principal stresses

At a point on the surface of a part the stress is usually **plane stress**: normal stresses $\sigma_x$ and $\sigma_y$ on two perpendicular faces, and a shear stress $\tau_{xy}$. If you turn the imaginary cut through the point to a different angle, the normal and shear stresses on it change. *Going deeper* derives how. The result is that there is always one orientation in which the shear stress vanishes and the normal stresses take their extreme values. These are the **principal stresses**:

$$\sigma_{1,2} = \frac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}$$

At $45^\circ$ to the principal directions the in-plane shear stress is greatest, and equal to the square root term:

$$\tau_{max} = \frac{\sigma_1 - \sigma_2}{2}$$

A shaft in pure torsion has $\sigma_x = \sigma_y = 0$, so $\sigma_{1,2} = \pm\tau$: tension and compression at $45^\circ$ to the axis. That is why a stick of chalk, which is brittle and weak in tension, breaks along a $45^\circ$ spiral when you twist it.

## Yield criteria and safety factors

A tensile test tells you that the material yields when a single stress reaches $\sigma_y$. Which combination of $\sigma_1$ and $\sigma_2$ makes it yield? Yielding in metals is slip of crystal planes, driven by shear, and two criteria are in general use for ductile materials.

- **Maximum shear stress (Tresca).** Yield occurs when the greatest shear stress reaches the value it has in a tensile test at yield, $\sigma_y/2$. It is simple and slightly conservative.
- **Distortion energy (von Mises).** Yield occurs when the energy of shape change reaches its value at yield in a tensile test. For plane stress this gives a single **equivalent stress**

$$\sigma_{vm} = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2} = \sqrt{\sigma_x^2 - \sigma_x\sigma_y + \sigma_y^2 + 3\tau_{xy}^2}$$

and yielding begins when $\sigma_{vm} = \sigma_y$. It agrees best with experiments on ductile metals and is what stress-analysis software reports. For a bar with one normal stress $\sigma$ and a shear stress $\tau$, as on a shaft, it reduces to $\sigma_{vm} = \sqrt{\sigma^2 + 3\tau^2}$.

Brittle materials do not yield. They break when the largest tensile principal stress reaches the tensile strength.

No one designs a part to reach yield at its working load. The **factor of safety** is

$$n = \frac{\text{strength}}{\text{working stress}} = \frac{\sigma_y}{\sigma_{vm}}$$

It covers what you do not know: loads larger than expected, material weaker than the data sheet, dimensions at the bad end of their tolerance, approximations in the analysis, corrosion and wear. Its size is a judgement about uncertainty and consequences. Aircraft structures use 1.5 on the ultimate load, because mass is precious and loads, materials and manufacture are tightly controlled and tested. General machinery typically uses 2 to 4. Lifting slings use 5 or more, because they are abused, hard to inspect, and people stand under the load.

### Worked example: bending and torsion in a crank

A pedal crank is modelled as a force of 800 N applied at the end of an arm 200 mm long, fixed at right angles to a solid steel spindle of diameter 30 mm. The spindle is built in to a rigid support 250 mm from the plane of the arm. The steel yields at 350 MPa. Find the principal stresses at the most highly stressed point of the spindle and the factor of safety against yielding.

**Loads at the support.** The force bends the spindle with $M = 800 \times 0.250 = 200\ \text{N m}$ and twists it with $T = 800 \times 0.200 = 160\ \text{N m}$. There is also a direct shear force of 800 N, but its stress is zero at the top and bottom surface, where bending is greatest, and small elsewhere, so we neglect it.

**Stresses at the top surface.** With $d^3 = 2.7\times10^{-5}\ \text{m}^3$:

$$\sigma = \frac{32M}{\pi d^3} = \frac{32 \times 200}{\pi \times 2.7\times10^{-5}} = 75.5\ \text{MPa} \qquad \tau = \frac{16T}{\pi d^3} = \frac{16 \times 160}{\pi \times 2.7\times10^{-5}} = 30.2\ \text{MPa}$$

**Principal stresses.** With $\sigma_x = 75.5$, $\sigma_y = 0$, $\tau_{xy} = 30.2$:

$$\sigma_{1,2} = 37.7 \pm \sqrt{37.7^2 + 30.2^2} = 37.7 \pm 48.3 \quad\Rightarrow\quad \sigma_1 = 86.0\ \text{MPa},\quad \sigma_2 = -10.6\ \text{MPa}$$

The greatest shear stress is 48.3 MPa.

**Equivalent stress.**

$$\sigma_{vm} = \sqrt{75.5^2 + 3(30.2)^2} = 91.8\ \text{MPa}$$

**Factor of safety.** By von Mises, $n = 350/91.8 = 3.8$. By Tresca, $n = (350/2)/48.3 = 3.6$. The two criteria differ by 5 percent, and Tresca is the more cautious. Note that the torsion raised the equivalent stress from 75.5 to 91.8 MPa. Ignoring it would have overstated the safety factor by a fifth.

### Worked example: a compressed-air receiver

A workshop air receiver is a steel cylinder of mean radius 150 mm and wall thickness 3.0 mm, holding air at a gauge pressure of 1.2 MPa (12 bar). The steel yields at 250 MPa. Find the stresses in the wall and the factor of safety against yielding.

**Thin-wall check.** $r/t = 50$, comfortably more than 10, so the thin-wall formulas apply.

**Stresses.** $\sigma_h = pr/t = 1.2 \times 150/3.0 = 60\ \text{MPa}$ and $\sigma_a = 30\ \text{MPa}$. There is no shear stress on these faces, so they are the principal stresses.

**Equivalent stress.**

$$\sigma_{vm} = \sqrt{60^2 - 60 \times 30 + 30^2} = \sqrt{2700} = 52.0\ \text{MPa}$$

**Factor of safety.** $n = 250/52.0 = 4.8$.

The equivalent stress is *less* than the hoop stress, because the second tension reduces the shear that drives yielding. Each end cap, however, is pushed off with a force of $p\pi r^2 = 1.2\times10^{6} \times \pi \times 0.15^2 = 84.8\ \text{kN}$, the weight of more than eight tonnes. Stored gas energy is the real hazard of pressure vessels, which is why their welds, openings and corrosion allowances are governed by design codes and not by a single formula.

## Stress concentration

All the formulas so far give a **nominal stress**, which assumes the stress spreads smoothly. Wherever the shape changes suddenly, at a hole, a groove, a thread root, a keyway or a sharp internal corner, the lines of force must crowd round the obstacle and the local stress rises. The **stress concentration factor** is

$$K_t = \frac{\sigma_{max}}{\sigma_{nom}}$$

It depends only on the geometry. A small circular hole in a wide plate under tension gives $K_t = 3$: the stress at the edge of the hole is three times the stress far away. For an elliptical hole of half-width $a$ across the load and tip radius $\rho$, Inglis showed in 1913 that

$$K_t = 1 + 2\sqrt{\frac{a}{\rho}}$$

so a sharp, crack-like notch gives an enormous factor. A shoulder on a shaft with a fillet radius of a twentieth of the diameter gives roughly 2. Charts of $K_t$ for standard shapes fill whole handbooks.

How much this matters depends on the material and the loading.

- **Ductile material, steady load.** The small overstressed zone yields, the stress redistributes, and the part carries on. Static design of ductile parts often ignores $K_t$.
- **Brittle material.** There is no yielding to relieve the peak. The part breaks when the local stress reaches the strength. This is how glass is cut: a light scratch, then a small bending load.
- **Any material, repeated load.** Fatigue cracks start at the peak stress. Stress concentration is the most common root cause of fatigue failure.

The remedies are all about making the flow of force smooth: generous fillet radii, drilled holes at the ends of slots and cracks, tapered changes of section, and keeping holes away from highly stressed regions.

> [!real] The Comet and the corner of a window
> The de Havilland Comet was the first jet airliner, flying at altitudes that needed a pressurised cabin. In January and April 1954 two Comets broke up in flight over the Mediterranean. Investigators at the Royal Aircraft Establishment at Farnborough sealed a complete fuselage in a water tank and pumped its pressure up and down to imitate flights. After the equivalent of about 3000 flights the cabin split open, from a fatigue crack that began at the corner of an opening cut in the skin, where the stress was several times the nominal hoop stress. Each flight was one load cycle. The cabin had survived a static test at twice its working pressure, yet it failed at working pressure once the cycles had accumulated. Later pressurised aircraft have windows with generously rounded corners, and fatigue testing of a whole airframe became standard practice.

## Fatigue

A paper clip survives being bent once and breaks if you bend it back and forth twenty times. Metals subjected to repeated stress fail at stresses well below their yield strength. This is **fatigue**, and it accounts for the great majority of mechanical failures in service. A crack starts at a point of high local stress, usually at the surface. Each cycle extends it by a tiny amount. When the remaining section can no longer carry the load, it breaks suddenly. There is little or no visible deformation beforehand.

A stress cycle is described by its greatest and least values:

$$\sigma_a = \frac{\sigma_{max} - \sigma_{min}}{2} \qquad \sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2}$$

where $\sigma_a$ is the **stress amplitude** and $\sigma_m$ the **mean stress**. A rotating axle carrying a steady bending load is fully reversed: each point on its surface goes from tension to compression once per revolution, with $\sigma_m = 0$.

Fatigue data are found by cycling many specimens at different amplitudes and counting cycles to failure. The result is the **S-N curve**.

```figure
caption: S-N curves on logarithmic axes. Steel levels off at an endurance limit, below which life is effectively unlimited. Aluminium alloys keep falling.
<svg viewBox="0 0 720 380">
  <line x1="120" y1="320" x2="660" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="120" y1="320" x2="120" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <text x="390" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Cycles to failure, N</text>
  <text x="40" y="186" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 186)">Stress amplitude (MPa)</text>
  <text x="120" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">10³</text>
  <text x="220" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">10⁴</text>
  <text x="320" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">10⁵</text>
  <text x="420" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">10⁶</text>
  <text x="520" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">10⁷</text>
  <text x="620" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">10⁸</text>
  <line x1="220" y1="320" x2="220" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="320" y1="320" x2="320" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="420" y1="320" x2="420" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="520" y1="320" x2="520" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="620" y1="320" x2="620" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="108" y="325" fill="#a9bfb2" font-size="13" text-anchor="end">50</text>
  <text x="108" y="250" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <text x="108" y="174" fill="#a9bfb2" font-size="13" text-anchor="end">200</text>
  <text x="108" y="99" fill="#a9bfb2" font-size="13" text-anchor="end">400</text>
  <line x1="114" y1="245" x2="120" y2="245" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="114" y1="169" x2="120" y2="169" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="114" y1="94" x2="120" y2="94" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M120 94 L420 169 L640 169" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M120 126 L640 250" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round"/>
  <line x1="420" y1="169" x2="420" y2="320" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="530" y="152" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Steel: endurance limit</text>
  <text x="520" y="268" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Aluminium: no limit</text>
  <text x="250" y="96" fill="#eef3e2" font-size="14">finite life: fewer cycles at higher stress</text>
</svg>
```

Three features of the curve matter for design.

- In the finite-life region the curve is close to a straight line on logarithmic axes. This is **Basquin's law**, $\sigma_a = A\,N^{b}$, with $b$ typically around $-0.1$. A small exponent has a large effect: reducing the stress amplitude by 10 percent roughly triples the life.
- Steels and titanium alloys show an **endurance limit** $S_e$: an amplitude below which the specimen survives indefinitely. For polished steel specimens it is about half the ultimate tensile strength. Real parts are lower, often much lower, because of surface roughness, size, corrosion and stress concentrations.
- Aluminium alloys have no true endurance limit. Their curve keeps falling, so an aluminium structure under repeated loading has a finite life and must be inspected or retired.

A tensile mean stress makes things worse, because it helps to open cracks. The simplest allowance is the **Goodman line**: the combination of amplitude and mean stress is safe, with factor of safety $n$, when

$$\frac{\sigma_a}{S_e} + \frac{\sigma_m}{\sigma_u} = \frac{1}{n}$$

With $\sigma_m = 0$ this says $\sigma_a = S_e/n$. With $\sigma_a = 0$ it says $\sigma_m = \sigma_u/n$, a static failure. A stress concentration is included by multiplying the stress amplitude by the concentration factor. Strictly a slightly smaller fatigue notch factor $K_f$ should be used, because materials are not fully sensitive to very sharp notches. Using $K_t$ is safe.

> [!real] Broken railway axles and the first fatigue tests
> In the 1840s railway axles began to break without warning after long service, although they had passed every static test. In 1842 a broken locomotive axle caused a derailment and fire on the line from Versailles to Paris in which dozens of passengers died. The German railway engineer August Wöhler spent the 1850s and 1860s testing axles in machines that rotated them under a bending load, so that every revolution was one fully reversed stress cycle. He showed that life depended on the stress amplitude, and that below a certain amplitude steel axles did not fail at all. The S-N curve is still called the Wöhler curve.

### Worked example: a bar with a hole under repeated load

A steel bar 50 mm wide and 8 mm thick has a 10 mm hole drilled through its centre. It carries a tension that cycles between 4 kN and 28 kN. The steel has $\sigma_u = 500\ \text{MPa}$ and $\sigma_y = 350\ \text{MPa}$, and the endurance limit of the bar, allowing for its surface finish, is 200 MPa. For this geometry, $K_t = 2.5$ based on the net section. Find the factor of safety against fatigue failure, and compare it with the same bar with no hole.

**Nominal stresses on the net section.** The area through the hole is $(50 - 10) \times 8 = 320\ \text{mm}^2$.

$$\sigma_{min} = \frac{4000}{320} = 12.5\ \text{MPa} \qquad \sigma_{max} = \frac{28\,000}{320} = 87.5\ \text{MPa}$$

**Mean and amplitude.** $\sigma_m = 50.0\ \text{MPa}$ and $\sigma_a = 37.5\ \text{MPa}$.

**Apply the concentration factor to the amplitude.** $K_t\sigma_a = 2.5 \times 37.5 = 93.8\ \text{MPa}$.

**Goodman.**

$$\frac{1}{n} = \frac{93.8}{200} + \frac{50.0}{500} = 0.469 + 0.100 = 0.569 \quad\Rightarrow\quad n = 1.76$$

**Static check.** The peak stress at the edge of the hole is $2.5 \times 87.5 = 219\ \text{MPa}$, below the yield strength of 350 MPa, so there is no yielding on the first cycle.

**Without the hole.** The area is $400\ \text{mm}^2$, so $\sigma_m = 40\ \text{MPa}$ and $\sigma_a = 30\ \text{MPa}$, and

$$\frac{1}{n} = \frac{30}{200} + \frac{40}{500} = 0.230 \quad\Rightarrow\quad n = 4.35$$

One 10 mm hole removes a fifth of the area but cuts the fatigue safety factor by a factor of 2.5. Against a single static overload it would have cost only the fifth. Decide where the holes go before you decide how thick the bar is.

> [!try] Find the endurance limit of a paper clip
> Straighten a steel paper clip. Bend it sharply back and forth through a large angle and count the cycles to failure: usually ten to twenty. Now take another and flex it through a small angle, just enough to feel it spring back each time. You will give up counting long before it breaks. Feel the first clip near the break straight after it fails: it is warm, because plastic strain turns work into heat.

## Going deeper

### How stress changes with direction

The principal stress formula was quoted without proof. Here is where it comes from. Take a small element in plane stress with $\sigma_x$, $\sigma_y$ and $\tau_{xy}$, and cut it with a plane whose normal makes an angle $\theta$ with the $x$ axis. The cut face has area $dA$. The faces it cuts off have areas $dA\cos\theta$ (the $x$ face) and $dA\sin\theta$ (the $y$ face). Stress times area is force, so equilibrium of the wedge in the direction of the normal gives

$$\sigma_\theta\,dA = \sigma_x(dA\cos\theta)\cos\theta + \sigma_y(dA\sin\theta)\sin\theta + 2\tau_{xy}(dA\sin\theta)\cos\theta$$

and along the cut face

$$\tau_\theta\,dA = -(\sigma_x - \sigma_y)(dA\sin\theta)\cos\theta + \tau_{xy}\,dA(\cos^2\theta - \sin^2\theta)$$

Using the double-angle identities $\cos^2\theta = \tfrac12(1 + \cos 2\theta)$, $\sin^2\theta = \tfrac12(1 - \cos 2\theta)$ and $2\sin\theta\cos\theta = \sin 2\theta$:

$$\sigma_\theta = \frac{\sigma_x + \sigma_y}{2} + \frac{\sigma_x - \sigma_y}{2}\cos 2\theta + \tau_{xy}\sin 2\theta$$

$$\tau_\theta = -\frac{\sigma_x - \sigma_y}{2}\sin 2\theta + \tau_{xy}\cos 2\theta$$

Move the average stress to the left of the first equation, square both equations and add. The terms in $\theta$ combine through $\sin^2 2\theta + \cos^2 2\theta = 1$ and leave

$$\left(\sigma_\theta - \frac{\sigma_x + \sigma_y}{2}\right)^2 + \tau_\theta^2 = \left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2 = R^2$$

This is the equation of a circle in a plot of $\tau_\theta$ against $\sigma_\theta$: **Mohr's circle**. Its centre is at the average normal stress and its radius is $R$. Every orientation of the cut is one point on the circle, and turning the cut through $\theta$ moves the point round the circle through $2\theta$. The two points where the circle crosses the $\sigma$ axis have no shear stress and are the principal stresses, centre $\pm R$. The top of the circle is the greatest in-plane shear stress, equal to $R$, on planes at $45^\circ$ to the principal ones. For the crank in the worked example the centre is at 37.7 MPa and the radius is 48.3 MPa.

### Thin-walled tubes: why a closed section matters

The torsion formula holds only for circular shafts. For any closed thin-walled tube, of whatever shape, there is an equally simple result. Let the wall have thickness $t$ and carry a shear stress $\tau$. The product $q = \tau t$, the **shear flow**, is the same all round the tube: a small piece of wall is in equilibrium along the axis only if the force per unit length entering one edge equals that leaving the other. Each element of wall of length $ds$ carries a force $q\,ds$, whose moment about a point inside the tube is $q$ times twice the area of the triangle it subtends. Summing round the tube:

$$T = 2A_m q \quad\Rightarrow\quad \tau = \frac{T}{2A_m t}$$

where $A_m$ is the area enclosed by the mid-line of the wall. This is **Bredt's formula**. For a thin circular tube of mean radius $r$ it gives the torsion constant $J = 2\pi r^3t$.

Now slit the tube along its length. It becomes an open section, and an open thin section twists like a flat strip of width $b$ equal to its perimeter, with torsion constant

$$J_{open} = \tfrac13 bt^3$$

### Worked example: a slit tube

A drone arm is an aluminium tube of mean radius 15 mm and wall thickness 1.5 mm, with $G = 26\ \text{GPa}$. It carries a torque of 20 N m. Compare its stress and twist per metre with those of the same tube after a narrow slot has been cut along its whole length for wiring.

**Closed tube.** $A_m = \pi(0.015)^2 = 7.07\times10^{-4}\ \text{m}^2$.

$$\tau = \frac{T}{2A_m t} = \frac{20}{2 \times 7.07\times10^{-4} \times 0.0015} = 9.4\ \text{MPa}$$

$J = 2\pi r^3 t = 2\pi(0.015)^3(0.0015) = 3.18\times10^{-8}\ \text{m}^4$, so the twist per metre is $T/(GJ) = 20/(26\times10^{9} \times 3.18\times10^{-8}) = 0.0242\ \text{rad} = 1.4^\circ$.

**Slit tube.** The perimeter is $b = 2\pi(0.015) = 0.0942\ \text{m}$.

$$J_{open} = \tfrac13(0.0942)(0.0015)^3 = 1.06\times10^{-10}\ \text{m}^4$$

The ratio of the two constants is $3(r/t)^2 = 300$. The slit tube is 300 times less stiff in torsion. Its peak shear stress is $Tt/J_{open} = 20 \times 0.0015/1.06\times10^{-10} = 283\ \text{MPa}$, thirty times higher and well beyond the shear yield of the alloy, and the elastic formula predicts a twist of more than a full turn per metre. The arm would fail.

One saw cut, which removes almost no material, destroys the torsional stiffness, because the shear flow can no longer circulate. This is why chassis rails, bike frames and drone arms use closed tubes, why an open-topped cardboard box is floppy until the lid is taped, and why any long slot in a tube needs a closing plate.

### What this lesson left out

Three failure modes need their own theory. Slender members in compression fail by **buckling** at stresses far below yield: see [[civil/buckling]]. A part that already contains a crack is governed by **fracture toughness**, not strength: see [[materials/mechanical-properties]]. And at high temperature metals **creep**, stretching slowly under a steady stress. Composite and 3D-printed parts add direction-dependent strength, treated in [[materials/polymers-composites]].

## Explore it

```lab
title: Size a drive shaft
intro: Choose the power and speed, then find the lightest steel shaft that keeps the shear stress under the limit.
var d = 25 | 8..60 step 0.5 | Outer diameter | mm
var k = 0 | 0..0.9 step 0.05 | Bore ratio (inner diameter ÷ outer diameter) |
var P = 9 | 1..50 step 0.5 | Power | kW
var n = 600 | 100..6000 step 50 | Speed | rev/min
const tauy = 150
out T = P*1000/(n*2*pi/60) | Torque | N m
out J = pi*d^4*(1 - k^4)/32 | Polar second moment of area | mm⁴
out tau = T*1000*(d/2)/J | Maximum shear stress | MPa
out twist = deg(T*1000*1000/(80000*J)) | Twist per metre | °
out SF = tauy/tau | Safety factor on a shear yield of 150 MPa |
out mass = 7850*pi/4*(d/1000)^2*(1 - k^2) | Mass per metre | kg
plot tau vs d | Maximum shear stress against outer diameter
line lim = 150 | Shear yield
try: Find the solid diameter that gives a safety factor of 3. Note its mass per metre. Now set the bore ratio to 0.8 and increase the outer diameter until the safety factor is 3 again. How much mass have you saved, and why? Then double the speed at the same power. Use the equations to explain what happens to the stress.
```

## Formulas to know

- $\sigma = \dfrac{P}{A},\quad \tau = \dfrac{V}{A},\quad \sigma_b = \dfrac{P}{dt}$ :: average normal, shear and bearing stress
- $\sigma = E\varepsilon,\quad \tau = G\gamma,\quad G = \dfrac{E}{2(1 + \nu)}$ :: Hooke's law in tension and in shear, and the link between the elastic constants
- $\delta = \dfrac{PL}{AE}$ :: extension of a uniform bar under axial load
- $\sigma = -E\alpha\,\Delta T$ :: stress in a bar that is prevented from expanding
- $\tau = \dfrac{T\rho}{J},\quad \phi = \dfrac{TL}{GJ},\quad J = \dfrac{\pi}{32}(d_o^4 - d_i^4)$ :: torsion of a circular shaft: stress, twist and polar second moment of area
- $P = T\omega$ :: power transmitted by a shaft
- $\sigma_h = \dfrac{pr}{t},\quad \sigma_a = \dfrac{pr}{2t}$ :: hoop and axial stress in a thin-walled cylinder under pressure
- $\sigma_{1,2} = \dfrac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\dfrac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}$ :: principal stresses in plane stress
- $\sigma_{vm} = \sqrt{\sigma^2 + 3\tau^2}$ :: von Mises equivalent stress for one normal stress and one shear stress
- $K_t = \dfrac{\sigma_{max}}{\sigma_{nom}}$ :: stress concentration factor; 3 for a small round hole in a wide plate
- $\dfrac{\sigma_a}{S_e} + \dfrac{\sigma_m}{\sigma_u} = \dfrac{1}{n}$ :: Goodman line for fatigue with a mean stress
- $\tau = \dfrac{T}{2A_m t}$ :: Bredt's formula for shear stress in a closed thin-walled tube

## Watch out

- Stiffness and strength are separate properties. A stronger grade of the same metal deflects exactly as much.
- Count the shear planes. A pin in double shear has twice the area resisting the load, and bearing stress uses the projected area $d \times t$, not the curved surface.
- Keep units consistent. Newtons and millimetres give megapascals. Mixing metres with millimetres in $J$, which goes with the fourth power, gives errors of a factor of $10^{12}$.
- The torsion formula $\tau = Tr/J$ is for circular sections only. Square, open or slit sections are far weaker and more flexible than their area suggests.
- Stresses in different directions do not simply add. Combine a normal stress and a shear stress through the principal stresses or the von Mises stress.
- A part that passes a static strength check can still fail by fatigue. Under repeated load, compare the stress amplitude with the endurance limit and include the stress concentration.
- Hoop stress is twice the axial stress in a cylinder. Use the hoop stress for the wall thickness.
- A free thermal expansion causes no stress. Stress appears only when the expansion is restrained.

## Check yourself

1. [mcq] A steel rod carries a fixed tensile load. If its diameter is doubled, the stress in it
   - ( ) halves
   - (x) falls to a quarter
   - ( ) stays the same
   - ( ) doubles
   > Stress is force over area, and area goes with diameter squared, so the stress falls by a factor of four.
2. [mcq] Two bars have identical dimensions. One is mild steel, the other a heat-treated steel three times as strong. Under the same small load, the stronger bar stretches
   - ( ) one third as much
   - ( ) three times as much
   - (x) the same amount
   - ( ) not at all
   > Extension depends on $E$, which is about 200 GPa for all steels. Strength sets when it yields, not how much it deflects elastically.
3. [mcq] A pin joins a fork to an eye and carries a load $P$. The average shear stress in the pin, of cross-sectional area $A$, is
   - ( ) $P/A$
   - (x) $P/(2A)$
   - ( ) $2P/A$
   - ( ) $P/(4A)$
   > The pin is in double shear: two cross-sections share the load.
4. [mcq] In a solid circular shaft under torsion, the shear stress is greatest
   - ( ) at the centre
   - ( ) halfway between the centre and the surface
   - (x) at the outer surface
   - ( ) nowhere: it is uniform
   > $\tau = T\rho/J$ grows in proportion to the radius, from zero on the axis to a maximum at the surface.
5. [mcq] A closed cylindrical tank is over-pressurised until it bursts. The split is most likely to run
   - (x) along the length of the cylinder
   - ( ) around the circumference
   - ( ) at $45^\circ$ in a spiral
   - ( ) across the end cap
   > The hoop stress $pr/t$ is twice the axial stress $pr/2t$, so the wall fails across the hoop direction, giving a lengthwise split.
6. [mcq] A small hole is drilled in a part made of a ductile steel. The hole matters most when the load is
   - ( ) a single steady pull well below yield
   - ( ) compressive
   - (x) repeated millions of times
   - ( ) applied slowly
   > Under a steady load, local yielding relieves the stress peak. Under repeated load, fatigue cracks start at the peak, so the concentration factor applies in full.
7. [mcq] Which statement about fatigue is correct?
   - ( ) Fatigue failure only happens if the stress exceeds the yield strength
   - ( ) Aluminium alloys have a clear endurance limit, steels do not
   - (x) Steels can have an endurance limit, below which life is effectively unlimited
   - ( ) A tensile mean stress improves fatigue life
   > Fatigue occurs below yield. Steels and titanium alloys show an endurance limit, aluminium alloys do not, and tensile mean stress reduces life.
8. [num] A rod of diameter 8.0 mm carries a tension of 5.0 kN. Find the tensile stress in MPa.
   = 99.5 ± 1 MPa | calc: 5000/(pi*4^2)
   > $A = \pi(4)^2 = 50.3\ \text{mm}^2$ and $\sigma = 5000/50.3 = 99.5\ \text{MPa}$.
9. [num] A steel wire 2.0 m long stretches elastically by 1.5 mm. Take $E = 200\ \text{GPa}$. Find the stress in MPa.
   = 150 ± 1.5 MPa | calc: 200000*1.5/2000
   > $\varepsilon = 1.5/2000 = 0.00075$ and $\sigma = E\varepsilon = 200\,000 \times 0.00075 = 150\ \text{MPa}$.
10. [num] A part has a yield strength of 275 MPa and a working von Mises stress of 110 MPa. Find the factor of safety against yielding.
   = 2.5 ± 0.03 | calc: 275/110
   > $n = \sigma_y/\sigma_{vm} = 275/110 = 2.5$.
11. [num] A steel cable of diameter 6.0 mm and length 12 m carries 2.0 kN. Take $E = 200\ \text{GPa}$. Find its extension in millimetres.
   = 4.24 ± 0.05 mm | calc: 2000*12000/(pi*3^2*200000)
   > $\delta = PL/AE = 2000 \times 12\,000/(28.27 \times 200\,000) = 4.24\ \text{mm}$.
12. [num] A steel rail is held so that it cannot change length. Its temperature rises by 35 K. Take $E = 200\ \text{GPa}$ and $\alpha = 12\times10^{-6}\ \text{K}^{-1}$. Find the magnitude of the compressive stress in MPa.
   = 84 ± 1 MPa | calc: 200000*12e-6*35
   > $\sigma = E\alpha\Delta T = 200\,000 \times 12\times10^{-6} \times 35 = 84\ \text{MPa}$.
13. [num] A bolt with an 8.0 mm diameter shank is loaded in single shear. The allowable shear stress is 120 MPa. Find the largest load it may carry, in kN.
   = 6.03 ± 0.06 kN | calc: 120*pi*4^2/1000
   > $V = \tau A = 120 \times \pi(4)^2 = 6030\ \text{N} = 6.03\ \text{kN}$.
14. [num] A solid shaft of diameter 30 mm carries a torque of 250 N m. Find the maximum shear stress in MPa.
   = 47.2 ± 0.5 MPa | calc: 16*250/(pi*0.03^3)/1e6
   > $\tau_{max} = 16T/(\pi d^3) = 16 \times 250/(\pi \times 2.7\times10^{-5}) = 47.2\ \text{MPa}$.
15. [num] The shaft in the previous question is 1.2 m long and made of steel with $G = 80\ \text{GPa}$. Find its angle of twist in degrees.
   = 2.70 ± 0.03 ° | calc: deg(250*1.2/(80e9*pi*0.03^4/32))
   > $J = \pi(0.03)^4/32 = 7.95\times10^{-8}\ \text{m}^4$. $\phi = TL/GJ = 250 \times 1.2/(80\times10^{9} \times 7.95\times10^{-8}) = 0.0472\ \text{rad} = 2.70^\circ$.
16. [num] A cylindrical tank of radius 0.40 m and wall thickness 8.0 mm holds gas at a gauge pressure of 1.5 MPa. Find the hoop stress in MPa.
   = 75 ± 0.8 MPa | calc: 1.5*400/8
   > $\sigma_h = pr/t = 1.5 \times 400/8 = 75\ \text{MPa}$. The axial stress is half of this.
17. [num] At a point on a part, $\sigma_x = 60\ \text{MPa}$, $\sigma_y = 0$ and $\tau_{xy} = 40\ \text{MPa}$. Find the larger principal stress in MPa.
   = 80 ± 0.8 MPa | calc: 30 + sqrt(30^2 + 40^2)
   > $\sigma_1 = 30 + \sqrt{30^2 + 40^2} = 30 + 50 = 80\ \text{MPa}$. The other is $-20\ \text{MPa}$.
18. [num] A plate 60 mm wide and 5.0 mm thick has a central hole of diameter 12 mm and carries a tension of 18 kN. Take $K_t = 2.5$ on the net section. Find the peak stress at the edge of the hole in MPa.
   = 187.5 ± 2 MPa | calc: 2.5*18000/((60 - 12)*5)
   > Net area is $48 \times 5 = 240\ \text{mm}^2$, nominal stress is $75\ \text{MPa}$, and the peak is $2.5 \times 75 = 187.5\ \text{MPa}$.
19. [num] A shaft must transmit 15 kW at 1450 rev/min with a maximum shear stress of 40 MPa. Find the smallest solid diameter in millimetres.
   = 23.3 ± 0.3 mm | calc: (16*15000/(1450*2*pi/60)/(pi*40e6))^(1/3)*1000
   > $T = P/\omega = 15\,000/151.8 = 98.8\ \text{N m}$. $d = (16T/\pi\tau)^{1/3} = (16 \times 98.8/(\pi \times 40\times10^{6}))^{1/3} = 0.0233\ \text{m}$.
20. [num] A hollow shaft has outer diameter 40 mm and inner diameter 30 mm and carries a torque of 600 N m. Find the maximum shear stress in MPa.
   = 69.8 ± 0.7 MPa | calc: 600*0.02/(pi/32*(0.04^4 - 0.03^4))/1e6
   > $J = \tfrac{\pi}{32}(0.04^4 - 0.03^4) = 1.718\times10^{-7}\ \text{m}^4$. $\tau = Tr/J = 600 \times 0.020/1.718\times10^{-7} = 69.8\ \text{MPa}$.
21. [num] A rigid plate is supported by a steel bar ($A = 300\ \text{mm}^2$, $E = 200\ \text{GPa}$) and an aluminium bar ($A = 600\ \text{mm}^2$, $E = 70\ \text{GPa}$) of equal length, side by side, arranged so that both shorten equally. The plate carries 90 kN. Find the force in the steel bar in kN.
   = 52.9 ± 0.5 kN | calc: 90*300*200/(300*200 + 600*70)
   > Equal shortening means each bar carries load in proportion to $AE$: steel $300 \times 200 = 60\,000$, aluminium $600 \times 70 = 42\,000$. $F_{st} = 90 \times 60/(60 + 42) = 52.9\ \text{kN}$. The steel has half the area but carries more than half the load.
22. [num] A point on a rotating shaft has a bending stress of 90 MPa and a torsional shear stress of 50 MPa. The steel yields at 300 MPa. Find the factor of safety against yielding by the von Mises criterion.
   = 2.40 ± 0.03 | calc: 300/sqrt(90^2 + 3*50^2)
   > $\sigma_{vm} = \sqrt{90^2 + 3(50)^2} = \sqrt{15\,600} = 124.9\ \text{MPa}$ and $n = 300/124.9 = 2.40$.
23. [num] A component has a stress amplitude of 80 MPa and a mean stress of 120 MPa, both including any stress concentration. The material has $S_e = 220\ \text{MPa}$ and $\sigma_u = 600\ \text{MPa}$. Find the fatigue factor of safety from the Goodman line.
   = 1.77 ± 0.02 | calc: 1/(80/220 + 120/600)
   > $1/n = 80/220 + 120/600 = 0.364 + 0.200 = 0.564$, so $n = 1.77$.
24. [num] A steel follows Basquin's law, with a life of $10^3$ cycles at an amplitude of 400 MPa and $10^6$ cycles at 200 MPa. Find the life, in thousands of cycles, at an amplitude of 250 MPa.
   = 108 ± 3 thousand cycles | calc: 1000*(250/400)^(1/(log(200/400)/3))/1000
   > $b = \log(200/400)/\log(10^6/10^3) = -0.1003$. Then $N = 10^3 \times (250/400)^{1/b} = 10^3 \times 0.625^{-9.97} = 1.08\times10^{5}$ cycles. Raising the amplitude from 200 to 250 MPa, a quarter more, cuts the life from a million cycles to about a hundred thousand.
25. [num] A steel bar of diameter 20 mm is built in at one end. At its free end, 150 mm from the support, a lever arm 250 mm long is fixed at right angles to the bar, and a force $F$ is applied at the end of the lever, perpendicular to both. The steel yields at 400 MPa. Using the von Mises criterion with a factor of safety of 2, and neglecting direct shear, find the largest allowable $F$ in newtons.
   = 596 ± 6 N | calc: 200e6*pi*0.02^3/(16*sqrt((2*0.15)^2 + 3*0.25^2))
   > At the support $M = 0.150F$ and $T = 0.250F$. $\sigma = 32M/\pi d^3$ and $\tau = 16T/\pi d^3$, so $\sigma_{vm} = \dfrac{16F}{\pi d^3}\sqrt{(2 \times 0.150)^2 + 3(0.250)^2} = \dfrac{16F}{\pi d^3}(0.5268)$. Setting this equal to $400/2 = 200\ \text{MPa}$: $F = \dfrac{200\times10^{6} \times \pi \times 8\times10^{-6}}{16 \times 0.5268} = 596\ \text{N}$.
26. [open] Derive the torsion formula $\tau = T\rho/J$ and the twist $\phi = TL/GJ$ for a circular shaft. State the assumptions, and explain why the result does not apply to a square bar.
   > Mark scheme: assumptions are a circular section, linear elastic material, small twist, cross-sections remaining plane and radii remaining straight. Geometry of a slice gives $\gamma\,dx = \rho\,d\phi$, so $\gamma = \rho\,d\phi/dx$. Hooke's law gives $\tau = G\rho\,d\phi/dx$, linear in radius. Torque is $\int\rho\tau\,dA = G(d\phi/dx)\int\rho^2\,dA = GJ\,d\phi/dx$. Eliminating $d\phi/dx$ gives $\tau = T\rho/J$, and integrating over a uniform length gives $\phi = TL/GJ$. A square section does not stay plane: it warps, the shear stress must be zero at the corners (a free surface cannot carry shear across it), and the maximum is at the middle of the sides, so the linear-in-radius assumption fails.
27. [open] Explain, using the ideas of stress concentration and fatigue, why the Comet's cabin failed after a few thousand flights although it had passed a static pressure test at twice the working pressure. What design changes follow?
   > Mark scheme: each pressurisation is one stress cycle of the hoop stress. At the corners of cut-outs the local stress was several times the nominal stress ($K_t$), so the local amplitude was high although the nominal stress was modest. Fatigue cracks start at such points below the yield strength and grow a little each cycle until the remaining skin fails suddenly. A static proof test loads the structure once: local yielding at the corners blunts the peak, and one cycle does no fatigue damage, so the test says nothing about life. Aluminium alloys have no endurance limit, so life is finite. Changes: rounded window corners and reinforced openings to lower $K_t$, lower working stress, crack-stopping features and multiple load paths, full-scale fatigue testing, and scheduled inspection.
28. [open] You are designing a torque tube for a robot arm and can choose a solid aluminium rod or an aluminium tube of the same mass per metre. Compare them for strength and stiffness in torsion, and explain what limits how thin you can make the tube wall and what happens if a slot is cut along it.
   > Mark scheme: for the same area, a tube places material at a larger radius. $J$ grows with radius squared times area, so both strength ($J/r$) and stiffness ($GJ$) are much higher for the tube; a full answer gives an estimate, for example a thin tube of mean radius $r$ has $J = 2\pi r^3t = Ar^2$ against $Ar_s^2/2$ for a solid rod. Limits on thinness: local buckling (wrinkling) of the wall under shear, denting and handling damage, difficulty of making joints and attaching fittings, and stress concentration at holes. A lengthwise slot turns the closed section into an open one. The shear flow can no longer circulate, the torsion constant falls from about $2\pi r^3t$ to $\tfrac13(2\pi r)t^3$, a factor of $3(r/t)^2$, and the stress rises sharply, so slots should be avoided or closed with a plate.

## Key terms

- **Stress**: internal force per unit area, measured in pascals; normal stress acts perpendicular to the surface and shear stress along it.
- **Strain**: deformation per unit length; a pure number.
- **Young's modulus**: the ratio $E$ of stress to strain in the elastic region; the stiffness of the material.
- **Yield strength**: the stress at which permanent deformation begins.
- **Ultimate tensile strength**: the greatest nominal stress a material reaches in a tensile test.
- **Ductile**: able to deform plastically by a large amount before breaking; the opposite is brittle.
- **Bearing stress**: the contact pressure between a pin and its hole, taken as the force over the projected area.
- **Compatibility**: the geometric condition that the deformations of connected parts must fit together.
- **Polar second moment of area**: $J = \int\rho^2\,dA$, the section property that governs torsion of a circular shaft.
- **Hoop stress**: the stress acting around the circumference of a pressurised cylinder, $pr/t$.
- **Principal stresses**: the greatest and least normal stresses at a point, acting on planes that carry no shear stress.
- **Von Mises stress**: a single equivalent stress that predicts yielding of a ductile material under combined loading.
- **Factor of safety**: the ratio of a material's strength to the working stress.
- **Stress concentration factor**: the ratio $K_t$ of the peak local stress at a change of shape to the nominal stress.
- **Fatigue**: progressive cracking and failure under repeated stress below the yield strength.
- **Endurance limit**: the stress amplitude below which a material, such as steel, survives an unlimited number of cycles.
