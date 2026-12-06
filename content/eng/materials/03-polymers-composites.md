---
id: polymers-composites
title: Polymers and composites: chains, time and fibres
stage: Materials science
minutes: 80
summary: Predict how a plastic part behaves with temperature and time from its chain structure, and design a fibre composite or laminate to a target stiffness and strength.
real: Why a rubber seal that works in summer can fail on a freezing morning
keywords: polymer, plastic, chain, monomer, molecular weight, thermoplastic, thermoset, elastomer, rubber, glass transition, tg, crystallinity, viscoelastic, creep, stress relaxation, maxwell model, composite, carbon fibre, fibreglass, epoxy, rule of mixtures, laminate, layup, ply, pla, petg, abs, nylon, tpu, filament, 3d printing material, which filament should i use, my 3d print warped, my 3d print keeps snapping, print went soft in the car, plastic part sagged over time, how strong is carbon fibre, how many layers of fibreglass, layer adhesion, resin
builds: 3d printed part, drone frame, carbon fibre panel, fibreglass boat, skateboard deck, rc plane wing, bike frame, phone case, gasket, composite wing, kayak paddle, enclosure, robot gripper
prereq: mechanical-properties
---

## First look

A carrier bag, a car tyre, a bulletproof vest and the wing of a Boeing 787 are all made from polymers: long chain molecules built mostly from carbon and hydrogen. Their properties cover an enormous range. Rubber stretches to seven times its length. A drawn polyethylene fibre is stiffer than aluminium. The same plastic can be a rigid solid at breakfast and a floppy sheet on a car dashboard by lunch. Metals do none of these things.

This lesson explains why. You will see how chain length, cross-links and crystallinity set a polymer's stiffness, why every polymer has a glass transition temperature that splits its behaviour in two, and why time matters as much as load. Then you will add stiff fibres to make composites, derive the rule of mixtures, stack plies into a laminate, and use all of it to choose a 3D printing filament with reasons. By the end you will be able to predict the sag of a plastic shelf after a year and the stiffness of a carbon fibre panel before you make it.

## Chains: what a polymer is

A polymer is made by joining thousands of small molecules (monomers) end to end. Ethylene, $\text{C}_2\text{H}_4$, becomes polyethylene: a backbone of carbon atoms, each carrying two hydrogens. The unit that repeats along the chain is the **repeat unit**, and the number of repeat units in a chain is the **degree of polymerisation** $n$:

$$n = \frac{M_n}{m_0}$$

where $M_n$ is the average molar mass of the chains and $m_0$ the molar mass of one repeat unit. A real polymer contains chains of many lengths, so $M_n$ is an average.

Recall from [[materials/structure-bonding]] that the atoms along the backbone are joined by strong covalent bonds, while separate chains attract each other only through weak secondary bonds. Almost everything about polymers follows from that contrast, plus one fact of geometry: each backbone bond can rotate, so a chain is not a straight rod. It is a tangled, randomly coiled thread. If a chain has $N$ bonds of length $l$ pointing in random directions, the average straight-line distance between its ends is

$$R = l\sqrt{N}$$

which is the result for a random walk of $N$ steps.

### Worked example: how long is a polyethylene chain?

A polyethylene has $M_n = 280\,000\ \text{g/mol}$. The repeat unit $\text{C}_2\text{H}_4$ has molar mass 28.05 g/mol and contributes two backbone bonds, each 0.154 nm long. Find the degree of polymerisation, the length of the fully stretched chain, and the end-to-end distance of the random coil.

$$n = \frac{280\,000}{28.05} = 9980, \qquad N = 2n = 19\,960\ \text{bonds}$$

The backbone zigzags with a bond angle of $109.5^\circ$, so each bond advances the chain by $0.154 \times \sin(54.75^\circ) = 0.126\ \text{nm}$. Stretched out:

$$L = 19\,960 \times 0.126 = 2520\ \text{nm} = 2.5\ \mu\text{m}$$

Coiled:

$$R = 0.154 \times \sqrt{19\,960} = 21.8\ \text{nm}$$

The coil is more than a hundred times shorter than the stretched chain. Scale the chain up to the thickness of cooked spaghetti (2 mm) and it would be about 17 m long, tangled with thousands of others. Two things follow. Pulling on a polymer mostly uncoils chains and slides them past each other, which takes far less force than stretching covalent bonds. And long chains tangle more, so strength and toughness rise with molar mass.

### Three classes of polymer

| Class | Structure | On heating | Examples |
|---|---|---|---|
| Thermoplastic | separate chains, no cross-links | softens and melts, can be remoulded | polyethylene, PLA, ABS, nylon, PET |
| Thermoset | chains joined into one network by many covalent cross-links | does not melt, chars | epoxy, polyester resin, phenolic |
| Elastomer | coiled chains with a few cross-links | stays rubbery, does not melt | natural rubber, silicone, polyurethane |

Some thermoplastics have regular chains that can fold into ordered, tightly packed regions called crystallites, separated by tangled (amorphous) regions. These are **semi-crystalline**: polyethylene, polypropylene, nylon, PET. Others, with bulky or irregular chains, stay fully amorphous: polystyrene, acrylic, polycarbonate, ABS. Crystalline regions are denser and stiffer, so the **degree of crystallinity** can be found from the density $\rho$ of a sample:

$$X_c = \frac{\rho_c\,(\rho - \rho_a)}{\rho\,(\rho_c - \rho_a)}$$

where $\rho_c$ and $\rho_a$ are the densities of fully crystalline and fully amorphous material. This is a mass fraction. It comes from adding the volumes of the two regions: $\dfrac{1}{\rho} = \dfrac{X_c}{\rho_c} + \dfrac{1 - X_c}{\rho_a}$.

### Worked example: crystallinity of a milk bottle

A sample of high-density polyethylene has density 0.955 g/cm³. Take $\rho_c = 0.998$ and $\rho_a = 0.870\ \text{g/cm}^3$. Find its crystallinity.

$$X_c = \frac{0.998 \times (0.955 - 0.870)}{0.955 \times (0.998 - 0.870)} = \frac{0.0848}{0.1222} = 0.694$$

About 69% of the material is crystalline. Low-density polyethylene, whose chains have side branches that get in the way of folding, is only about 50% crystalline. That is why a milk bottle is stiff and cloudy and a freezer bag is soft and clearer: the crystallites both stiffen the plastic and scatter light.

> [!real] The strongest polyethylene is the same stuff as a carrier bag
> Bulk polyethylene has a Young's modulus of about 1 GPa, because loading it works against the weak bonds between coiled chains. If very long chains are dissolved, spun and drawn so that they lie straight and parallel, the load is carried by the covalent backbone itself. The resulting fibre, sold as Dyneema and Spectra, has a modulus of about 100 GPa and is used for climbing slings, mooring ropes and body armour. Aramid fibres such as Kevlar work in the same way. Nothing in the chemistry changed. Only the arrangement of the chains did.

## The glass transition

Cool a rubber ball in liquid nitrogen and it shatters like glass. Warm a rigid acrylic sheet in an oven and it drapes like leather. Every polymer has a temperature, the **glass transition temperature** $T_g$, at which the amorphous part of it changes from a hard glass to a soft rubber.

Below $T_g$ there is too little thermal energy and too little free space between chains for segments of the backbone to rotate. The chains are frozen in place, and loading the material stretches secondary bonds, giving a modulus of about 1 to 4 GPa. Above $T_g$, segments tens of atoms long can wriggle and rotate. The chains uncoil under load, and the modulus drops by a factor of about a thousand, to a few megapascals.

```figure
caption: Stiffness against temperature on a log scale. An amorphous polymer loses about three decades of modulus at the glass transition. Crystallites hold a semi-crystalline polymer together up to its melting point, and cross-links stop flow altogether.
<svg viewBox="0 0 720 370">
  <line x1="110" y1="310" x2="690" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="110" y1="310" x2="110" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="390" y="352" fill="#a9bfb2" font-size="15" text-anchor="middle">Temperature</text>
  <text x="22" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 22 180)">Young's modulus (log scale)</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="100" y="54">10 GPa</text><text x="100" y="106">1 GPa</text><text x="100" y="158">100 MPa</text><text x="100" y="210">10 MPa</text><text x="100" y="262">1 MPa</text>
  </g>
  <line x1="305" y1="50" x2="305" y2="310" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="540" y1="50" x2="540" y2="310" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="305" y="330" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Tg</text>
  <text x="540" y="330" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Tm</text>
  <path d="M110 66 C200 68 280 70 300 86 C320 110 380 116 460 124 C510 130 530 150 548 308" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M110 78 C200 80 270 82 290 102 C310 132 315 222 345 240 C400 248 450 252 480 262 C510 275 530 295 550 308" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <path d="M474 258 C520 256 600 254 684 252" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="9 7"/>
  <text x="200" y="108" fill="#eef3e2" font-size="14" text-anchor="middle">Glassy: chains frozen</text>
  <text x="412" y="104" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Semi-crystalline</text>
  <text x="360" y="196" fill="#e4eeb2" font-size="15" font-weight="600">Amorphous</text>
  <text x="412" y="282" fill="#e4eeb2" font-size="14" text-anchor="middle">Rubbery plateau</text>
  <text x="566" y="238" fill="#f0a173" font-size="15" font-weight="600">Cross-linked</text>
  <text x="566" y="296" fill="#a9bfb2" font-size="14">Melt flows</text>
</svg>
```

Where $T_g$ sits compared with room temperature decides what the polymer is used for.

| Polymer | $T_g$ (°C), about | At room temperature |
|---|---|---|
| Polyethylene (HDPE) | −120 | tough: amorphous part is rubbery, crystallites give stiffness |
| Natural rubber | −70 | rubber |
| Polypropylene | −10 | tough, but brittle in a freezer |
| Nylon 6,6 (dry) | 50 | stiff and tough |
| PLA | 60 | glassy, stiff, brittle |
| PETG | 80 | glassy, fairly tough |
| ABS | 105 | glassy, toughened by rubber particles |
| Acrylic (PMMA) | 105 | glassy, brittle |
| Polycarbonate | 147 | glassy, very tough |

Stiff backbones, bulky side groups and strong attractions between chains all raise $T_g$. Small molecules that get between the chains (plasticisers) lower it: unplasticised PVC is a rigid drainpipe, plasticised PVC is a flexible cable sheath. Water does the same to nylon, which is why a nylon print is stiffer when dry. For an amorphous polymer, $T_g$ is the top of its useful range as a structural solid. For an elastomer it is the bottom.

> [!real] A cold morning and a rubber ring
> The space shuttle Challenger was launched on 28 January 1986 after a night of freezing temperatures at the launch site. A joint in one of its solid rocket boosters was sealed by rubber O-rings, which must spring back within a fraction of a second as the joint flexes at ignition. Close to its glass transition a rubber responds slowly. The cold ring did not follow the opening joint, hot gas escaped past it, and the vehicle was destroyed 73 seconds after lift-off. At the inquiry the physicist Richard Feynman squeezed a piece of the O-ring material in a clamp, dipped it in iced water, and showed that it stayed squashed when released.

## Viscoelasticity: when time matters

A steel spring under a steady load holds its position for years. A polymer does not. Hang a weight from a nylon line and it keeps stretching: this is **creep**. Stretch a polymer strap to a fixed length and the tension in it fades: this is **stress relaxation**. Load it quickly and it is stiff, load it slowly and it is soft. A material whose response depends on time is **viscoelastic**: part elastic solid, part viscous liquid.

Engineers model this behaviour with two ideal elements. A spring obeys Hooke's law, $\sigma = E\varepsilon$. A **dashpot** (a piston in oil) obeys Newton's law of viscosity: its stress is proportional to its rate of strain, $\sigma = \eta\,\dfrac{d\varepsilon}{dt}$, where $\eta$ is a viscosity in Pa s.

```figure
caption: Two simple viscoelastic models and what each predicts. The Maxwell model relaxes its stress when held at fixed strain. The Kelvin-Voigt model creeps towards a limit when held at fixed stress.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <text x="190" y="32" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Maxwell: in series</text>
  <text x="550" y="32" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Kelvin-Voigt: in parallel</text>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M50 58 L50 102"/>
    <path d="M50 80 L70 80 L78 66 L94 94 L110 66 L126 94 L142 66 L158 94 L166 80 L235 80"/>
    <path d="M235 66 L235 94"/>
    <path d="M222 60 L266 60 L266 100 L222 100"/>
    <path d="M266 80 L300 80"/>
    <path d="M410 58 L410 102"/>
    <path d="M410 80 L430 80 M430 50 L430 112 M600 50 L600 112 M600 80 L630 80"/>
    <path d="M430 60 L458 60 L466 48 L482 72 L498 48 L514 72 L530 48 L546 72 L554 60 L600 60"/>
    <path d="M430 100 L505 100 M505 88 L505 112"/>
    <path d="M492 84 L536 84 L536 116 L492 116 M536 100 L600 100"/>
  </g>
  <line x1="300" y1="80" x2="340" y2="80" stroke="#f0a173" stroke-width="3.5" marker-end="url(#a)"/>
  <line x1="630" y1="80" x2="670" y2="80" stroke="#f0a173" stroke-width="3.5" marker-end="url(#a)"/>
  <text x="118" y="122" fill="#a9bfb2" font-size="14" text-anchor="middle">spring E</text>
  <text x="246" y="124" fill="#a9bfb2" font-size="14" text-anchor="middle">dashpot η</text>
  <text x="346" y="64" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">σ</text>
  <text x="676" y="64" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">σ</text>
  <line x1="70" y1="330" x2="340" y2="330" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="70" y1="330" x2="70" y2="160" stroke="#a9bfb2" stroke-width="2"/>
  <text x="205" y="356" fill="#a9bfb2" font-size="14" text-anchor="middle">Time</text>
  <text x="46" y="245" fill="#a9bfb2" font-size="14" text-anchor="middle" transform="rotate(-90 46 245)">Stress</text>
  <path d="M70 180 C110 262 200 310 340 322" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <text x="150" y="200" fill="#e4eeb2" font-size="14" font-weight="600">Strain held fixed:</text>
  <text x="150" y="220" fill="#e4eeb2" font-size="14" font-weight="600">stress relaxes</text>
  <line x1="430" y1="330" x2="700" y2="330" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="430" y1="330" x2="430" y2="160" stroke="#a9bfb2" stroke-width="2"/>
  <text x="565" y="356" fill="#a9bfb2" font-size="14" text-anchor="middle">Time</text>
  <text x="406" y="245" fill="#a9bfb2" font-size="14" text-anchor="middle" transform="rotate(-90 406 245)">Strain</text>
  <line x1="430" y1="190" x2="700" y2="190" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="696" y="178" fill="#f0a173" font-size="14" font-weight="600" text-anchor="end">limit σ/E</text>
  <path d="M430 330 C470 240 560 204 700 196" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <text x="530" y="280" fill="#e4eeb2" font-size="14" font-weight="600">Stress held fixed:</text>
  <text x="530" y="300" fill="#e4eeb2" font-size="14" font-weight="600">strain creeps</text>
</svg>
```

**The Maxwell model** puts the spring and dashpot in series. Both carry the same stress, and their strains add, so their strain rates add:

$$\frac{d\varepsilon}{dt} = \frac{1}{E}\frac{d\sigma}{dt} + \frac{\sigma}{\eta}$$

Hold the strain constant, so $d\varepsilon/dt = 0$:

$$\frac{d\sigma}{dt} = -\frac{E}{\eta}\,\sigma$$

This is the first-order decay equation from [[foundations/integrals]]. Its solution, starting from stress $\sigma_0$, is

$$\sigma(t) = \sigma_0\,e^{-t/\tau}, \qquad \tau = \frac{\eta}{E}$$

The **relaxation time** $\tau$ is the time for the stress to fall to $1/e$ (37%) of its starting value. Loads applied for much less than $\tau$ see a spring. Loads applied for much longer see a liquid.

**The Kelvin-Voigt model** puts them in parallel. Both have the same strain, and their stresses add:

$$\sigma = E\varepsilon + \eta\,\frac{d\varepsilon}{dt}$$

Apply a constant stress $\sigma$ at $t = 0$ with $\varepsilon = 0$. Rearranged, $\dfrac{d\varepsilon}{dt} = \dfrac{1}{\tau}\left(\dfrac{\sigma}{E} - \varepsilon\right)$, which says the strain approaches $\sigma/E$ at a rate proportional to how far it still has to go:

$$\varepsilon(t) = \frac{\sigma}{E}\left(1 - e^{-t/\tau}\right)$$

Neither model alone matches a real polymer. Maxwell creeps without limit and Kelvin-Voigt cannot respond instantly. Putting a spring $E_1$ in series with a Kelvin-Voigt unit ($E_2$, $\eta$) gives the **standard linear solid**, which has an instant elastic strain followed by delayed creep:

$$\varepsilon(t) = \frac{\sigma}{E_1} + \frac{\sigma}{E_2}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{\eta}{E_2}$$

Designers handle all this with one practical number, the **creep modulus** $E_c(t) = \sigma/\varepsilon(t)$: the stress divided by the total strain after time $t$. You use it in place of $E$ in the ordinary formulas, choosing the value for the life of the part.

### Worked example: a strap that loses its tension

A polymer strap is pulled tight around a crate to a stress of 8.0 MPa and fixed. After 30 days the stress has fallen to 6.0 MPa. Model the strap as a Maxwell material. When will the stress reach 4.0 MPa?

From $\sigma = \sigma_0e^{-t/\tau}$:

$$\tau = \frac{t}{\ln(\sigma_0/\sigma)} = \frac{30}{\ln(8.0/6.0)} = \frac{30}{0.2877} = 104\ \text{days}$$

For the stress to halve from its starting value:

$$t = \tau\ln\!\left(\frac{8.0}{4.0}\right) = 104 \times 0.693 = 72\ \text{days}$$

The strap needs re-tensioning about every two months. The same reasoning explains why plastic bolts and snap-fits loosen, and why a press-fit bearing in a printed housing works free.

### Worked example: a shelf that sags over a year

A plastic shelf is loaded so that the maximum stress is 3.0 MPa. Its material behaves as a standard linear solid with $E_1 = 1.5\ \text{GPa}$, $E_2 = 0.60\ \text{GPa}$ and $\tau = 2000\ \text{h}$. Find the strain immediately after loading and after one year (8760 h), and the creep modulus at one year.

Immediately: $\varepsilon(0) = \dfrac{3.0}{1500} = 0.0020 = 0.20\%$.

After one year:

$$\varepsilon = \frac{3.0}{1500} + \frac{3.0}{600}\left(1 - e^{-8760/2000}\right) = 0.0020 + 0.0050 \times 0.9875 = 0.00694 = 0.69\%$$

Creep modulus: $E_c = \dfrac{3.0}{0.00694} = 432\ \text{MPa} = 0.43\ \text{GPa}$.

The shelf's deflection is proportional to strain, so after a year it has sagged 3.5 times as far as on the day it was loaded, with no change in load. A design that uses the short-term modulus of 1.5 GPa from a data sheet will be badly wrong. Use the one-year creep modulus instead.

### Temperature speeds up time

Chain movement is thermally activated, so warming a polymer shortens every relaxation time. Between $T_g$ and about $T_g + 100\ \text{K}$ the factor $a_T$ by which relaxation times change, compared with their values at $T_g$, follows the **Williams-Landel-Ferry (WLF) equation**:

$$\log_{10}a_T = \frac{-C_1\,(T - T_g)}{C_2 + (T - T_g)}$$

with $C_1 \approx 17.4$ and $C_2 \approx 51.6\ \text{K}$ for many amorphous polymers.

### Worked example: a print in a hot car

A PLA phone holder ($T_g = 60\ ^\circ\text{C}$) is left on a dashboard. Compare the rate at which it relaxes and sags at 70 °C and at 80 °C.

At 70 °C, $T - T_g = 10\ \text{K}$:

$$\log_{10}a_T = \frac{-17.44 \times 10}{51.6 + 10} = -2.83$$

At 80 °C, $T - T_g = 20\ \text{K}$:

$$\log_{10}a_T = \frac{-17.44 \times 20}{51.6 + 20} = -4.87$$

The ratio of relaxation times is $10^{-2.83 - (-4.87)} = 10^{2.04} \approx 110$. Ten degrees more makes the part sag about 110 times faster. Just above $T_g$, relaxation times that were years become hours and then seconds. A closed car in summer sun can pass 60 °C inside, which is enough to ruin a PLA part and is the reason dashboards are made from polymers with a higher $T_g$.

## Composites and the rule of mixtures

Thin fibres of glass, carbon or aramid are far stronger than the same material in bulk, because a fine fibre cannot contain a large crack. On their own, fibres are useless in compression or bending. Embedded in a polymer **matrix**, they become a structural material. The matrix holds the fibres in place, transfers load between them, and protects their surfaces. This is a **fibre composite**.

| Material | $E$ (GPa), about | Tensile strength (MPa), about | Density (kg/m³), about |
|---|---|---|---|
| E-glass fibre | 72 | 2000 | 2550 |
| Carbon fibre (standard) | 230 | 3500 | 1800 |
| Aramid fibre | 125 | 3000 | 1440 |
| Epoxy resin | 3.5 | 70 | 1200 |

Let the fibres take up a fraction $V_f$ of the volume and the matrix $V_m = 1 - V_f$. Subscripts $f$ and $m$ mean fibre and matrix.

**Loaded along the fibres.** Fibres and matrix are bonded, so they stretch together: both have the same strain $\varepsilon$. The stresses differ: $\sigma_f = E_f\varepsilon$ and $\sigma_m = E_m\varepsilon$. The total force on a cross-section of area $A$ is shared by area:

$$\sigma_1 A = \sigma_f\,(V_fA) + \sigma_m\,(V_mA) \quad\Rightarrow\quad \sigma_1 = (E_fV_f + E_mV_m)\,\varepsilon$$

$$E_1 = E_fV_f + E_m(1 - V_f)$$

This is the **rule of mixtures**: a volume-weighted average, the same form as springs in parallel.

**Loaded across the fibres.** Now fibre and matrix are in series, like layers in a sandwich pulled apart. Each carries the same stress $\sigma$, and the strains add in proportion to thickness:

$$\varepsilon_2 = V_f\frac{\sigma}{E_f} + V_m\frac{\sigma}{E_m} \quad\Rightarrow\quad \frac{1}{E_2} = \frac{V_f}{E_f} + \frac{1 - V_f}{E_m}$$

The soft matrix now dominates, like the softest spring in a series chain. The density follows a simple rule of mixtures too: $\rho = \rho_fV_f + \rho_m(1 - V_f)$.

```figure
caption: Loaded along the fibres, a composite's stiffness rises in a straight line with fibre fraction. Loaded across them it barely rises at all. The curves are for carbon fibre in epoxy.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <text x="200" y="40" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Along the fibres: equal strain</text>
  <rect x="100" y="56" width="200" height="90" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <g stroke="#e4eeb2" stroke-width="5">
    <line x1="102" y1="72" x2="298" y2="72"/><line x1="102" y1="90" x2="298" y2="90"/><line x1="102" y1="108" x2="298" y2="108"/><line x1="102" y1="126" x2="298" y2="126"/>
  </g>
  <line x1="306" y1="101" x2="356" y2="101" stroke="#f0a173" stroke-width="4" marker-end="url(#a)"/>
  <line x1="94" y1="101" x2="44" y2="101" stroke="#f0a173" stroke-width="4" marker-end="url(#a)"/>
  <text x="200" y="204" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Across the fibres: equal stress</text>
  <rect x="100" y="220" width="200" height="90" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <g stroke="#e4eeb2" stroke-width="5">
    <line x1="125" y1="222" x2="125" y2="308"/><line x1="155" y1="222" x2="155" y2="308"/><line x1="185" y1="222" x2="185" y2="308"/><line x1="215" y1="222" x2="215" y2="308"/><line x1="245" y1="222" x2="245" y2="308"/><line x1="275" y1="222" x2="275" y2="308"/>
  </g>
  <line x1="306" y1="265" x2="356" y2="265" stroke="#f0a173" stroke-width="4" marker-end="url(#a)"/>
  <line x1="94" y1="265" x2="44" y2="265" stroke="#f0a173" stroke-width="4" marker-end="url(#a)"/>
  <text x="200" y="340" fill="#a9bfb2" font-size="14" text-anchor="middle">Lime: fibres. Green: matrix.</text>
  <line x1="470" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="470" y1="300" x2="470" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <text x="580" y="346" fill="#a9bfb2" font-size="14" text-anchor="middle">Fibre volume fraction</text>
  <text x="418" y="175" fill="#a9bfb2" font-size="14" text-anchor="middle" transform="rotate(-90 418 175)">Modulus (GPa)</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="470" y="320">0</text><text x="520" y="320">0.2</text><text x="570" y="320">0.4</text><text x="620" y="320">0.6</text><text x="670" y="320">0.8</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="460" y="205">100</text><text x="460" y="105">200</text>
  </g>
  <path d="M470 297 L670 115" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <path d="M470 296.5 L495 296.1 L520 295.6 L545 295.0 L570 294.2 L595 293.1 L620 291.4 L645 288.7 L658 286.6 L670 283.5" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="574" y="160" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Along</text>
  <text x="640" y="270" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Across</text>
</svg>
```

**Strength along the fibres.** Carbon and glass fibres break at a smaller strain than the matrix. When the fibres reach their strength $\sigma_f^{*}$ at strain $\varepsilon_f^{*} = \sigma_f^{*}/E_f$, the matrix carries only $E_m\varepsilon_f^{*}$, so

$$\sigma_1^{*} = \sigma_f^{*}V_f + E_m\,\varepsilon_f^{*}\,(1 - V_f)$$

Across the fibres the strength is no better than the matrix, typically 30 to 60 MPa, and often worse because the fibres act as stress concentrations.

### Worked example: a unidirectional carbon-epoxy ply

A ply has 60% by volume of carbon fibre ($E_f = 230\ \text{GPa}$, $\rho_f = 1800\ \text{kg/m}^3$) in epoxy ($E_m = 3.5\ \text{GPa}$, $\rho_m = 1200\ \text{kg/m}^3$). Find $E_1$, $E_2$, the density, and the fraction of an axial load carried by the fibres.

$$E_1 = 230 \times 0.60 + 3.5 \times 0.40 = 138.0 + 1.4 = 139.4\ \text{GPa}$$

$$\frac{1}{E_2} = \frac{0.60}{230} + \frac{0.40}{3.5} = 0.00261 + 0.11429 = 0.11690\ \text{GPa}^{-1} \quad\Rightarrow\quad E_2 = 8.55\ \text{GPa}$$

$$\rho = 1800 \times 0.60 + 1200 \times 0.40 = 1560\ \text{kg/m}^3$$

Load share of the fibres: $\dfrac{E_fV_f}{E_1} = \dfrac{138.0}{139.4} = 99.0\%$.

Along the fibres the ply is two thirds as stiff as steel at one fifth of the density. Across them it is sixteen times less stiff, hardly better than plain epoxy. The fibres carry 99% of an axial load, so the matrix is there to hold them, not to carry load. A unidirectional ply is superb in one direction and poor in the other two.

## Laminates: stiffness where you need it

Real parts are loaded in more than one direction, so plies are stacked at different angles to make a **laminate**. The stacking order is written in brackets from the outside inwards, for example $[0/90/{\pm}45]_s$, where the subscript $s$ means the stack is mirrored about the mid-plane.

```figure
caption: A quasi-isotropic lay-up. Each ply is stiff along its own fibres, and together the four directions give the same in-plane stiffness in every direction.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path d="M110 90 L340 90 L420 46 L190 46 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M130 79 L168 90 M150 68 L225 90 M170 57 L283 90 M190 46 L340 90 M248 46 L360 79 M305 46 L380 68 M363 46 L400 57" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <path d="M110 170 L340 170 L420 126 L190 126 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M139 170 L219 126 M168 170 L248 126 M196 170 L276 126 M225 170 L305 126 M254 170 L334 126 M283 170 L363 126 M311 170 L391 126" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <path d="M110 250 L340 250 L420 206 L190 206 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M170 217 L248 206 M150 228 L305 206 M130 239 L363 206 M110 250 L420 206 M168 250 L400 217 M225 250 L380 228 M283 250 L360 239" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <path d="M110 330 L340 330 L420 286 L190 286 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M126 321 L356 321 M142 312 L372 312 M158 304 L388 304 M174 295 L404 295" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <g fill="#eef3e2" font-size="16" font-weight="600">
    <text x="440" y="74">−45°</text><text x="440" y="154">90°</text><text x="440" y="234">+45°</text><text x="440" y="314">0°</text>
  </g>
  <line x1="110" y1="350" x2="200" y2="350" stroke="#f0a173" stroke-width="3.5" marker-end="url(#a)"/>
  <text x="212" y="355" fill="#f0a173" font-size="14" font-weight="600">0° direction</text>
  <text x="530" y="120" fill="#eef3e2" font-size="15" font-weight="600">Lay-up efficiency η</text>
  <g fill="#a9bfb2" font-size="14">
    <text x="530" y="150">all 0°: 1</text>
    <text x="530" y="176">0/90: 1/2</text>
    <text x="530" y="202">±45 only: 1/4</text>
    <text x="530" y="228">0/90/±45: 3/8</text>
  </g>
</svg>
```

A full analysis (classical laminate theory) needs matrices, but a simple estimate works well for stiffness. Stretch the laminate by a strain $\varepsilon$ along the 0° direction. A fibre lying at angle $\theta$ to that direction is stretched along its own length by only $\varepsilon\cos^2\theta$. The force it then carries points along the fibre, and only part of it acts along the load direction on the cross-section, which brings in another factor of $\cos^2\theta$. So a ply at angle $\theta$ contributes $\cos^4\theta$ of its fibre stiffness. Averaging over the plies gives the **lay-up efficiency factor** (the Krenchel factor):

$$\eta = \sum_i f_i\cos^4\theta_i, \qquad E \approx \eta\,E_fV_f + E_m(1 - V_f)$$

where $f_i$ is the fraction of fibres at angle $\theta_i$. For a 0/90 cross-ply, half the fibres give $\cos^4 0^\circ = 1$ and half give $\cos^4 90^\circ = 0$, so $\eta = \tfrac12$. For equal amounts at 0°, 90°, +45° and −45°, $\eta = \tfrac14(1 + 0 + \tfrac14 + \tfrac14) = \tfrac38$. That lay-up is called **quasi-isotropic** because its in-plane stiffness is the same in every direction.

Three practical rules follow from the mechanics.

- Put 0° plies along the main load, ±45° plies where there is shear or twisting, and 90° plies to stop splitting.
- Make the laminate symmetric about its mid-plane. If it is not, the plies shrink by different amounts in different directions as the hot resin cools, and the panel warps.
- Plies are only bonded to each other by matrix. Loads that pull plies apart, or impacts, cause **delamination**. Never rely on a laminate through its thickness.

### Worked example: is a carbon panel really better than aluminium?

Using the ply from the last example ($V_f = 0.60$), estimate the in-plane modulus of a quasi-isotropic laminate and compare its specific stiffness with aluminium ($E = 70\ \text{GPa}$, $\rho = 2700\ \text{kg/m}^3$).

$$E \approx \tfrac38 \times 230 \times 0.60 + 3.5 \times 0.40 = 51.75 + 1.4 = 53.2\ \text{GPa}$$

Specific stiffness, in GPa per Mg/m³: laminate $53.2/1.56 = 34.1$, aluminium $70/2.70 = 25.9$, unidirectional ply $139.4/1.56 = 89.4$.

A quasi-isotropic carbon panel is less stiff than aluminium of the same thickness, and only about 30% better for the same mass. Used this way, carbon fibre is expensive "black aluminium". The large gains come from putting most of the fibres in the direction of the main load, which is possible only when the designer knows the loads. That is the real skill in composite design.

> [!real] Airliners made of plastic
> The Boeing 787, which entered service in 2011, has a structure that is about half composite by mass, including a fuselage wound in one-piece carbon-epoxy barrel sections. The wings use plies concentrated along the span to carry bending, with ±45° plies to carry twist. Composites do not corrode and resist fatigue well, which allows a higher cabin pressure and humidity than in an aluminium aircraft. The same approach, with cheaper glass fibre, builds wind turbine blades that are now more than 100 m long.

## Materials for 3D printing

A filament printer melts a thermoplastic, lays it down as a bead, and relies on each new bead welding to the one below. Every idea in this lesson shows up in the result.

**Layer bonding is chain diffusion.** A weld forms only if chains wriggle across the boundary and tangle with chains on the other side. They can do that only while the interface is above $T_g$, which lasts a second or so. A hotter nozzle, a warm enclosure and slower cooling give the chains more time and a stronger bond. Even so, strength across the layers is often half the strength along the beads, or less. In the language of [[materials/mechanical-properties]], the layer boundaries are planes of low toughness lined with notches.

**Warping is thermal contraction below $T_g$.** Above $T_g$ the plastic relaxes any stress in seconds. Once it cools below $T_g$ it is a solid and shrinks by a strain $\alpha\,\Delta T$, where $\alpha$ is the expansion coefficient, while the layer underneath has already shrunk. For ABS ($\alpha \approx 90\times10^{-6}\ \text{K}^{-1}$) cooling from 105 °C to 25 °C gives a strain of 0.72%. For PLA ($\alpha \approx 70\times10^{-6}\ \text{K}^{-1}$) cooling from 60 °C to 25 °C gives 0.25%. That is why ABS lifts off the bed and needs a heated enclosure, and PLA usually does not.

| Filament | $T_g$ (°C), about | Modulus (GPa), about | Character | Use it for |
|---|---|---|---|---|
| PLA | 60 | 3.5 | stiff, brittle, creeps, easy to print | prototypes, indoor parts with little load |
| PETG | 80 | 2.0 | tougher, good layer bonding | brackets, outdoor parts, enclosures |
| ABS / ASA | 105 | 2.2 | tough, warps, needs enclosure | parts near motors, car interiors |
| Nylon | 50 | 1.5 to 2.5 | very tough, good in fatigue, absorbs water | gears, hinges, snap-fits |
| Polycarbonate | 147 | 2.3 | strong, tough, hard to print | hot or highly loaded parts |
| TPU | below 0 | 0.02 to 0.1 | an elastomer | tyres, gaskets, grippers |

Filaments filled with chopped carbon or glass fibre are stiffer and warp less, because the fibres line up along the bead as it leaves the nozzle. They are much less effective than continuous fibres, for a reason derived in the next section.

> [!try] Find the glass transition of a filament
> Print three thin strips, 100 mm by 10 mm by 1 mm, in the same filament. Clamp one end of each to the edge of a baking tray so that 80 mm overhangs, and hang a small nut on the free end. Put the tray in an oven, raise the temperature 10 °C at a time, and wait five minutes at each step. Note the temperature at which the strips suddenly droop. That is close to $T_g$. Compare PLA with PETG.

## Going deeper

### Why short fibres are less effective: the critical length

A fibre in a composite is not pulled by its ends. Load gets into it through shear stress at its surface, where the matrix grips it. Consider a fibre of diameter $d$ and suppose the interface (or the matrix beside it) can carry a shear stress $\tau$ at most. Take a length $x$ measured from one end. The shear force on its surface is $\tau \times \pi d\,x$, and this must equal the tensile force in the fibre at that point, $\sigma_f(x) \times \pi d^2/4$:

$$\sigma_f(x)\,\frac{\pi d^{2}}{4} = \tau\,\pi d\,x \quad\Rightarrow\quad \sigma_f(x) = \frac{4\tau x}{d}$$

The stress in the fibre is zero at its end and builds up linearly with distance. From both ends it climbs towards the middle, so the greatest stress, at the middle of a fibre of length $l$, is $\sigma_{f,max} = 2\tau l/d$. For the fibre to reach its breaking strength $\sigma_f^{*}$ at its centre, its length must be at least the **critical fibre length**:

$$l_c = \frac{\sigma_f^{*}\,d}{2\tau}$$

Fibres shorter than $l_c$ pull out of the matrix before they break, and their strength is wasted. Because the stress rises linearly from zero at each end, the average stress in a fibre of length $l < l_c$ is half its peak, $\bar\sigma_f = \tau l/d$.

### Worked example: chopped carbon fibre in a printed part

A carbon-filled nylon filament contains fibres of diameter 7.0 µm and strength 3500 MPa. The interface can carry a shear stress of 30 MPa. After passing through the extruder and the nozzle the fibres are about 0.15 mm long. Find the critical length, the peak stress in a fibre, and the fraction of the fibre's strength that is used on average. What does this mean for the designer?

*Critical length.*

$$l_c = \frac{3500 \times 7.0\times10^{-3}\ \text{mm}}{2 \times 30} = 0.408\ \text{mm}$$

*Peak stress.* The fibres are shorter than $l_c$, so they cannot be broken. At the centre:

$$\sigma_{f,max} = \frac{2\tau l}{d} = \frac{2 \times 30 \times 0.15}{7.0\times10^{-3}} = 1290\ \text{MPa}$$

*Average stress.* $\bar\sigma_f = \tau l/d = 643\ \text{MPa}$, which is $643/3500 = 18\%$ of the fibre strength.

*Meaning.* Each fibre delivers less than a fifth of its strength, and the part fails by fibres pulling out of the nylon. Add the modest fibre fraction of such filaments (about 15 to 20% by volume) and the fact that there are no fibres crossing the layer boundaries, and the result is clear. Chopped-fibre filament gives a useful gain in stiffness and much less warping, a modest gain in strength along the beads, and no gain at all across the layers. To use the full strength of the fibre, it must be many times longer than $l_c$: several millimetres at least, or continuous.

### Why rubber is elastic: an entropy spring

The elasticity of a metal comes from stretching bonds, which stores energy. Rubber is different. Its chains are joined into a network by occasional cross-links, and between cross-links each chain is a random coil. A coil has an enormous number of possible shapes. Pull its ends apart and the number of shapes available falls: its entropy decreases. Thermal motion constantly drives the chain back towards the more probable coiled state, and that tendency is the restoring force. Statistical thermodynamics gives the shear modulus of the network as

$$G = N_c\,k_BT = \frac{\rho RT}{M_c}$$

where $N_c$ is the number of network chains per cubic metre, $\rho$ the density, and $M_c$ the average molar mass between cross-links. For natural rubber with $\rho = 910\ \text{kg/m}^3$ and $M_c = 5.0\ \text{kg/mol}$ at 293 K, $G = 910 \times 8.314 \times 293/5.0 = 4.4\times10^{5}\ \text{Pa}$, and Young's modulus is $E \approx 3G = 1.3\ \text{MPa}$, about right for a rubber band.

The formula makes two predictions that no bond-stretching model could. More cross-links (smaller $M_c$) make a stiffer rubber: this is vulcanisation, discovered by Charles Goodyear in 1839, and taken to its limit it gives hard ebonite. And the modulus is proportional to absolute temperature. A stretched rubber band under a fixed weight contracts when you heat it, the opposite of a metal wire.

## Explore it

```lab
title: Design a composite ply
intro: Choose the fibre, the matrix, the fibre fraction and the lay-up, and compare the result with aluminium.
var Vf = 0.6 | 0.05..0.7 step 0.01 | Fibre volume fraction |
var Ef = 230 | 70..400 step 2 | Fibre modulus | GPa
var Em = 3.5 | 1..6 step 0.1 | Matrix modulus | GPa
var eta = 1 | 0.2..1 step 0.025 | Lay-up efficiency |
const rhof = 1800
const rhom = 1200
out E1 = eta*Ef*Vf+Em*(1-Vf) | Modulus along the 0° direction | GPa
out E2 = 1/(Vf/Ef+(1-Vf)/Em) | Modulus across a single ply | GPa
out rho = rhof*Vf+rhom*(1-Vf) | Density | kg/m³
out spec = E1/(rho/1000) | Specific stiffness | GPa per Mg/m³
plot E1, E2 vs Vf | Modulus along and across against fibre fraction
line alu = 70 | Aluminium, 70 GPa
try: Start with unidirectional carbon (efficiency 1). At what fibre fraction does the ply match aluminium's 70 GPa? Now set the efficiency to 0.375 for a quasi-isotropic lay-up. Can it reach 70 GPa at any practical fibre fraction? Switch the fibre modulus to 72 GPa for glass and explain why fibreglass boats are thick. Finally, double the matrix modulus and say which of the two curves cares.
```

## Formulas to know

- $n = \dfrac{M_n}{m_0}$ :: degree of polymerisation: the number of repeat units in an average chain
- $R = l\sqrt{N}$ :: end-to-end distance of a randomly coiled chain of $N$ bonds of length $l$
- $X_c = \dfrac{\rho_c(\rho - \rho_a)}{\rho(\rho_c - \rho_a)}$ :: mass fraction of crystalline polymer from the measured density
- $\sigma(t) = \sigma_0e^{-t/\tau}, \quad \tau = \dfrac{\eta}{E}$ :: stress relaxation of a Maxwell material held at fixed strain
- $\varepsilon(t) = \dfrac{\sigma}{E_1} + \dfrac{\sigma}{E_2}\left(1 - e^{-t/\tau}\right)$ :: creep of a standard linear solid under constant stress
- $\log_{10}a_T = \dfrac{-C_1(T - T_g)}{C_2 + (T - T_g)}$ :: WLF equation: how much faster a polymer relaxes above its glass transition
- $E_1 = E_fV_f + E_m(1 - V_f)$ :: rule of mixtures: stiffness of a composite along its fibres
- $\dfrac{1}{E_2} = \dfrac{V_f}{E_f} + \dfrac{1 - V_f}{E_m}$ :: stiffness across the fibres, dominated by the matrix
- $E \approx \eta E_fV_f + E_m(1 - V_f), \quad \eta = \sum f_i\cos^4\theta_i$ :: laminate stiffness from the lay-up efficiency factor
- $l_c = \dfrac{\sigma_f^{*}d}{2\tau}$ :: critical fibre length: shorter fibres pull out before they break
- $G = \dfrac{\rho RT}{M_c}$ :: shear modulus of a rubber from its cross-link density

## Watch out

- A data-sheet modulus for a plastic is a short-term value. Under a load that lasts months, use the creep modulus, which can be a third of it or less.
- The glass transition is not melting. An amorphous polymer has no melting point at all, and a semi-crystalline one stays solid above $T_g$ until its crystallites melt.
- In the rule of mixtures use volume fractions, not mass fractions. Carbon fibre is denser than epoxy, so 60% by volume is about 69% by mass.
- A composite's quoted stiffness and strength apply along the fibres only. Across the fibres, and between plies, it is little better than the resin.
- A quasi-isotropic carbon laminate is not three times stiffer than aluminium. It is less stiff. The advantage of composites comes from aligning fibres with the load.
- In the WLF equation the constants apply with $T_g$ as the reference temperature and only from $T_g$ to about 100 K above it.
- Printed parts are weakest across the layers. Decide the print orientation from the load direction, not from what needs least support.

## Check yourself

1. [mcq] Why can a thermoplastic be melted and remoulded while a thermoset cannot?
   - ( ) Thermosets have shorter chains
   - ( ) Thermoplastics contain metal atoms
   - (x) Thermoplastic chains are held together only by secondary bonds, while a thermoset is one network joined by covalent cross-links
   - ( ) Thermosets are always crystalline
   > Heat overcomes the weak bonds between separate chains, so a thermoplastic flows. A thermoset's cross-links are covalent, and they break only at temperatures that destroy the polymer.
2. [mcq] A polymer has a glass transition temperature of −60 °C and is lightly cross-linked. At room temperature it is
   - ( ) a rigid glass
   - (x) a rubber
   - ( ) a viscous liquid
   - ( ) a brittle crystal
   > Room temperature is far above $T_g$, so chain segments move freely, and the cross-links stop the chains flowing past each other. That combination is an elastomer.
3. [mcq] Which statement about the glass transition is correct?
   - ( ) It is the temperature at which the crystallites melt
   - ( ) Below it the polymer is rubbery
   - (x) Above it, segments of the chains in the amorphous regions can move, and the modulus falls by a factor of about a thousand
   - ( ) It occurs only in thermosets
   > $T_g$ concerns the amorphous regions. Below it they are a glass, above it they are rubbery.
4. [mcq] A polymer strap is stretched and clamped at a fixed length. Over the following weeks
   - ( ) its strain increases
   - (x) its stress decreases
   - ( ) its stress increases
   - ( ) nothing changes
   > At fixed strain the chains slowly rearrange and the stress relaxes. Increasing strain under fixed stress is creep, the other face of the same behaviour.
5. [mcq] A unidirectional glass-epoxy ply is loaded at right angles to its fibres. Its stiffness is controlled mainly by
   - ( ) the fibre modulus
   - (x) the matrix modulus
   - ( ) the fibre diameter
   - ( ) the fibre strength
   > Across the fibres the two phases are in series and carry the same stress, so the soft matrix supplies most of the strain.
6. [mcq] Which lay-up gives the same in-plane stiffness in all directions?
   - ( ) All plies at 0°
   - ( ) Equal numbers at 0° and 90°
   - ( ) Equal numbers at +45° and −45°
   - (x) Equal numbers at 0°, 90°, +45° and −45°
   > This is the quasi-isotropic lay-up, with efficiency factor 3/8 in every in-plane direction. A 0/90 cross-ply is stiff along 0° and 90° but soft at 45°.
7. [mcq] A bracket is to hold a sensor next to a car windscreen, where summer temperatures reach 75 °C. Which filament is the best choice?
   - ( ) PLA, because it is the stiffest
   - ( ) TPU, because it is flexible
   - (x) ABS or ASA, because the glass transition is well above 75 °C
   - ( ) PETG, because its glass transition is 80 °C
   > A part should stay comfortably below $T_g$. PLA (60 °C) would sag, and PETG at 5 °C below its $T_g$ would creep quickly under load. ABS and ASA have $T_g$ near 105 °C.
8. [mcq] Why does chopped carbon fibre strengthen a printed part much less than continuous fibre would?
   - ( ) Chopped fibres are made from weaker carbon
   - (x) The fibres are shorter than the critical length, so they pull out before reaching their strength
   - ( ) The nylon dissolves the fibres
   - ( ) Short fibres have a lower Young's modulus
   > Load enters a fibre by shear along its surface. A short fibre has too little surface to build up its breaking stress.
9. [num] A polypropylene has $M_n = 210\,000\ \text{g/mol}$. Its repeat unit has molar mass 42.08 g/mol. Find the degree of polymerisation.
   = 4990 ± 30 | calc: 210000/42.08
   > $n = M_n/m_0 = 210\,000/42.08 = 4990$ repeat units.
10. [num] A chain has 5000 backbone bonds, each 0.154 nm long. Treating it as a random coil, find its end-to-end distance in nm.
   = 10.9 ± 0.1 nm | calc: 0.154*sqrt(5000)
   > $R = l\sqrt N = 0.154 \times \sqrt{5000} = 0.154 \times 70.7 = 10.9\ \text{nm}$.
11. [num] A polypropylene sample has density 0.905 g/cm³. Take the crystalline density as 0.946 g/cm³ and the amorphous density as 0.855 g/cm³. Find the percentage crystallinity by mass.
   = 57.4 ± 0.8 % | calc: 0.946*(0.905-0.855)/(0.905*(0.946-0.855))*100
   > $X_c = \dfrac{0.946 \times 0.050}{0.905 \times 0.091} = \dfrac{0.0473}{0.08236} = 0.574$.
12. [num] A Maxwell material has $E = 2.0\ \text{GPa}$ and $\eta = 4.0\times10^{13}\ \text{Pa s}$. Find its relaxation time in hours.
   = 5.56 ± 0.06 h | calc: 4e13/2e9/3600
   > $\tau = \eta/E = 4.0\times10^{13}/2.0\times10^{9} = 2.0\times10^{4}\ \text{s} = 5.56\ \text{h}$.
13. [num] A gasket behaves as a Maxwell material with a relaxation time of 40 days. It is compressed to a stress of 12 MPa and held. Find the stress after 100 days, in MPa.
   = 0.985 ± 0.015 MPa | calc: 12*exp(-100/40)
   > $\sigma = 12 \times e^{-100/40} = 12 \times e^{-2.5} = 12 \times 0.0821 = 0.985\ \text{MPa}$. The seal has lost more than 90% of its clamping stress.
14. [num] A glass-epoxy ply has 50% fibre by volume, with $E_f = 72\ \text{GPa}$ and $E_m = 3.0\ \text{GPa}$. Find its modulus along the fibres in GPa.
   = 37.5 ± 0.3 GPa | calc: 72*0.5+3*0.5
   > $E_1 = 72 \times 0.5 + 3.0 \times 0.5 = 37.5\ \text{GPa}$.
15. [num] For the ply in the previous question, find the modulus across the fibres in GPa.
   = 5.76 ± 0.06 GPa | calc: 1/(0.5/72+0.5/3)
   > $\dfrac{1}{E_2} = \dfrac{0.5}{72} + \dfrac{0.5}{3.0} = 0.00694 + 0.16667 = 0.17361\ \text{GPa}^{-1}$, so $E_2 = 5.76\ \text{GPa}$.
16. [num] A carbon-epoxy composite has a fibre volume fraction of 0.55. The fibre density is 1800 kg/m³ and the resin density is 1200 kg/m³. Find the mass fraction of fibre, as a percentage.
   = 64.7 ± 0.5 % | calc: 0.55*1800/(0.55*1800+0.45*1200)*100
   > Composite density $= 0.55 \times 1800 + 0.45 \times 1200 = 1530\ \text{kg/m}^3$. Fibre mass per cubic metre $= 990\ \text{kg}$. Mass fraction $= 990/1530 = 64.7\%$.
17. [num] A woven glass-epoxy laminate has equal fibres at 0° and 90°, a total fibre volume fraction of 0.45, $E_f = 72\ \text{GPa}$ and $E_m = 3.0\ \text{GPa}$. Estimate its modulus along the 0° direction in GPa.
   = 17.85 ± 0.2 GPa | calc: 0.5*72*0.45+3*0.55
   > The efficiency factor of a 0/90 lay-up is $\tfrac12$. $E \approx 0.5 \times 72 \times 0.45 + 3.0 \times 0.55 = 16.2 + 1.65 = 17.85\ \text{GPa}$, a quarter of aluminium's modulus.
18. [num] A unidirectional carbon-epoxy ply has $V_f = 0.60$, $E_f = 230\ \text{GPa}$, $E_m = 3.5\ \text{GPa}$ and fibre strength 3500 MPa. The fibres break before the matrix. Find the tensile strength of the ply along the fibres in MPa.
   = 2121 ± 20 MPa | calc: 3500*0.6+3500*(3500/230000)*0.4
   > Fibre failure strain $= 3500/230\,000 = 0.01522$. Matrix stress at that strain $= 3500\ \text{MPa} \times 0.01522 = 53.3\ \text{MPa}$. Strength $= 3500 \times 0.60 + 53.3 \times 0.40 = 2100 + 21 = 2121\ \text{MPa}$.
19. [num] Glass fibres of diameter 12 µm and strength 2000 MPa are embedded in a resin, and the interface can carry a shear stress of 25 MPa. Find the critical fibre length in mm.
   = 0.48 ± 0.01 mm | calc: 2000*0.012/(2*25)
   > $l_c = \dfrac{\sigma_f^{*}d}{2\tau} = \dfrac{2000 \times 0.012\ \text{mm}}{2 \times 25} = 0.48\ \text{mm}$.
20. [num] A rubber has density 920 kg/m³ and an average molar mass between cross-links of 8.0 kg/mol. Find its shear modulus at 300 K, in MPa. Take $R = 8.314\ \text{J/(mol K)}$.
   = 0.287 ± 0.004 MPa | calc: 920*8.314*300/8/1e6
   > $G = \rho RT/M_c = 920 \times 8.314 \times 300/8.0 = 2.87\times10^{5}\ \text{Pa} = 0.287\ \text{MPa}$.
21. [num] A unidirectional carbon-epoxy ply ($V_f = 0.60$, $E_f = 230\ \text{GPa}$, $E_m = 3.5\ \text{GPa}$) carries an average stress of 200 MPa along the fibres. Find the stress in the matrix, in MPa.
   = 5.02 ± 0.06 MPa | calc: 3.5*200/(230*0.6+3.5*0.4)
   > $E_1 = 139.4\ \text{GPa}$, so the strain is $200/139\,400 = 1.435\times10^{-3}$. The matrix has the same strain: $\sigma_m = 3500\ \text{MPa} \times 1.435\times10^{-3} = 5.02\ \text{MPa}$. The fibres carry $230\,000 \times 1.435\times10^{-3} = 330\ \text{MPa}$.
22. [num] A plastic clip behaves as a standard linear solid with $E_1 = 2.0\ \text{GPa}$, $E_2 = 1.0\ \text{GPa}$ and $\tau = 500\ \text{h}$. It is held at a constant stress of 4.0 MPa and will fail to grip once its strain reaches 0.50%. How many hours does that take?
   = 693 ± 8 h | calc: 500*ln(4)
   > Instant strain $= 4.0/2000 = 0.0020$. The delayed strain must supply $0.0050 - 0.0020 = 0.0030$ out of a limit of $4.0/1000 = 0.0040$, so $1 - e^{-t/\tau} = 0.75$, $e^{-t/\tau} = 0.25$, and $t = \tau\ln 4 = 500 \times 1.386 = 693\ \text{h}$, about four weeks.
23. [num] A quasi-isotropic carbon-epoxy laminate ($E_f = 230\ \text{GPa}$, $E_m = 3.5\ \text{GPa}$, efficiency factor $\tfrac38$) must have an in-plane modulus of 50 GPa. What fibre volume fraction is needed?
   = 0.562 ± 0.006 | calc: (50-3.5)/(0.375*230-3.5)
   > $E = \eta E_fV_f + E_m(1 - V_f)$, so $50 = 86.25V_f + 3.5 - 3.5V_f$ and $V_f = 46.5/82.75 = 0.562$. Repeating for 70 GPa gives $V_f = 0.80$, which is higher than can be made in practice (about 0.65), so a quasi-isotropic lay-up of this fibre cannot match aluminium's modulus.
24. [open] Derive the rule of mixtures for the modulus of a unidirectional composite loaded along its fibres, and the corresponding expression for loading across the fibres. State the assumption that is made in each case.
   > Mark scheme: along the fibres, fibre and matrix are bonded so they share the same strain (isostrain); stresses $E_f\varepsilon$ and $E_m\varepsilon$; total force is the sum over the two areas, $\sigma A = \sigma_fV_fA + \sigma_mV_mA$; divide by $\varepsilon$ to get $E_1 = E_fV_f + E_mV_m$; across the fibres, both phases carry the same stress (isostress); strains add weighted by volume fraction, $\varepsilon = V_f\sigma/E_f + V_m\sigma/E_m$; hence $1/E_2 = V_f/E_f + V_m/E_m$; comment that the first is like springs in parallel and the second like springs in series, and that the transverse result is a lower bound because real fibres do not form continuous layers.
25. [open] A student prints a wall hook in PLA. It holds a heavy bag on the first day, but two weeks later the hook has drooped and the bag has slid off. A second identical hook, printed standing upright on the bed, snapped on the first day. Explain both failures and recommend changes to the material, the print orientation and the shape.
   > Mark scheme: the droop is creep, PLA is viscoelastic and under steady stress its strain grows with time, the short-term modulus overstates long-term stiffness, creep is faster if the room is warm because $T_g$ is only about 60 °C; the snap is fracture across weak layer boundaries, the upright print put the bending tension across the layers, where bonding by chain diffusion is incomplete and the grooves act as notches; changes: print lying on its side so beads run along the hook, use PETG, ABS or nylon for better creep and toughness, lower the stress by making the section deeper, add a fillet at the root of the hook, more perimeters, and avoid placing it near a heater or window.
26. [open] You are designing the main tube of a tripod leg in carbon-epoxy. The tube is loaded mainly in compression and bending, with a little twisting. Propose a lay-up, justify the direction of each group of plies, and explain why the lay-up should be symmetric and why you would avoid making the tube from 0° plies alone.
   > Mark scheme: most plies at 0° (along the tube) because compression and bending produce stress along the axis and stiffness there scales with the fraction of 0° fibres; some ±45° plies to carry torsion as shear and to stabilise the wall; at least one 90° (hoop) ply to resist splitting, crushing by clamps and buckling of the thin wall; symmetric about the mid-surface so thermal shrinkage on cooling from cure does not warp or twist the tube; all-0° tubes split along their length because transverse strength is only that of the resin, and are easily damaged by clamping or impact; mention delamination risk and that fibre fraction of about 0.55 to 0.6 is typical.

## Key terms

- **Degree of polymerisation**: the number of repeat units in a polymer chain.
- **Thermoplastic**: a polymer of separate chains that softens when heated and can be remoulded.
- **Thermoset**: a polymer cross-linked into a single network that does not melt.
- **Elastomer**: a lightly cross-linked polymer used above its glass transition, able to stretch greatly and recover.
- **Glass transition temperature**: the temperature $T_g$ above which chain segments in the amorphous regions can move and the polymer changes from glassy to rubbery.
- **Viscoelasticity**: behaviour that is partly elastic and partly viscous, so that the response depends on time.
- **Stress relaxation**: the fall of stress with time in a material held at constant strain.
- **Creep modulus**: stress divided by total strain after a stated time under load, used in place of Young's modulus for long-term design.
- **Matrix**: the continuous phase of a composite, which holds the fibres and transfers load between them.
- **Rule of mixtures**: the volume-weighted average that gives a composite's stiffness along its fibres.
- **Laminate**: a stack of plies bonded together with their fibres at chosen angles.
- **Quasi-isotropic**: a lay-up whose in-plane stiffness is the same in every direction.
- **Delamination**: the separation of plies in a laminate, or of layers in a printed part.
- **Critical fibre length**: the shortest fibre that can be loaded to its breaking strength by shear from the matrix.
