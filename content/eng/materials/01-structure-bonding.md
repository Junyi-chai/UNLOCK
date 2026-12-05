---
id: structure-bonding
title: Structure and bonding: why materials behave as they do
stage: Materials science
minutes: 75
summary: Explain the stiffness, density, strength and melting point of a material from its bonds, its crystal structure and its defects, and predict how processing will change them.
real: Why a jet engine blade is grown as one single crystal
keywords: bonding, atomic bond, ionic, covalent, metallic bond, van der waals, crystal structure, unit cell, fcc, bcc, lattice, packing factor, density from unit cell, defects, vacancy, dislocation, grain, grain boundary, grain size, microstructure, alloy, diffusion, carburising, case hardening, heat treatment, annealing, work hardening, why is steel stronger than iron, why do metals bend, why is glass brittle, why is diamond hard, which material should i use, what is my part made of, metal got harder when i bent it, families of materials, ceramic, polymer, composite, x-ray diffraction
builds: knife, bike frame, 3d printed part, forge, kiln, heat treated tool, gear, wire jewellery, cast aluminium part, spring, drone frame, telescope mirror
prereq: none
---

## First look

Bend a steel paperclip and it stays bent. Bend a glass rod and it snaps. Stretch a rubber band and it springs back from five times its length. All three are made of atoms held together by electrical forces, yet they behave in completely different ways. The reason is not the atoms alone. It is how the atoms are bonded, how they are arranged, and what faults that arrangement contains.

This lesson gives you the chain of reasoning that materials engineers use every day: bonding sets the stiffness and melting point, crystal structure sets the density and the ways atoms can slide, and defects set the strength. By the end you will be able to calculate the density of a metal from its unit cell, estimate a Young's modulus from a bond-energy curve, work out how long a steel gear must sit in a furnace to be case hardened, and explain why making the grains of a metal smaller makes it stronger.

## Four kinds of bond, four families of material

Atoms attract each other because of the electrons in their outer shells. There are four main ways this happens, and each gives a recognisable kind of material.

- **Ionic bonding.** One atom gives up electrons and another takes them, making positive and negative ions that attract. Sodium chloride and magnesium oxide are examples. The bond is strong and it is not directional, but ions of the same sign must never become neighbours.
- **Covalent bonding.** Neighbouring atoms share pairs of electrons. The bonds point in fixed directions. Diamond, silicon and the backbone of every polymer chain are covalent.
- **Metallic bonding.** Each atom releases its outer electrons into a shared "sea" that moves freely between the positive ion cores. The bond is strong, non-directional and does not care which metal atom sits next to which.
- **Secondary bonding.** Weak attractions between molecules that are already complete: van der Waals forces between any two molecules, and the stronger hydrogen bond in water, nylon and wood. These are ten to a hundred times weaker than the first three.

The strength of a bond is measured by its **bond energy**: the energy needed to pull the atoms apart. The table gives typical values. Notice how closely melting temperature follows bond energy, because melting needs enough thermal energy to let atoms break away from their neighbours.

| Substance | Bond type | Bond energy (kJ/mol), about | Melting point (°C), about |
|---|---|---|---|
| Argon | van der Waals | 8 | −189 |
| Water (ice) | hydrogen | 51 | 0 |
| Mercury | metallic | 68 | −39 |
| Aluminium | metallic | 324 | 660 |
| Iron | metallic | 406 | 1538 |
| Sodium chloride | ionic | 640 | 801 |
| Tungsten | metallic | 849 | 3410 |
| Diamond | covalent | 713 | above 3500 |

Compare these with the thermal energy available. At temperature $T$ each atom has an energy of order $k_BT$, where $k_B = 1.381\times10^{-23}\ \text{J/K} = 8.617\times10^{-5}\ \text{eV/K}$ is Boltzmann's constant. At room temperature $k_BT \approx 0.026\ \text{eV}$. The bond energy of iron is about 4.2 eV per atom, 160 times larger, so iron is solid. Argon's is about 0.08 eV per atom, so argon is a gas.

Engineers sort materials into four **families** by their bonding:

| Family | Bonding | Typical behaviour |
|---|---|---|
| Metals | metallic | stiff, strong, ductile, conduct heat and electricity |
| Ceramics and glasses | ionic and covalent | very stiff and hard, brittle, resist heat, insulate |
| Polymers | covalent chains held together by secondary bonds | light, flexible, low melting, easy to shape |
| Composites | two families combined | properties designed by mixing, for example stiff fibres in a light polymer |

> [!real] Diamond and graphite: same atoms, different bonds
> Diamond and graphite are both pure carbon. In diamond every atom makes four covalent bonds to neighbours in three dimensions, which gives the stiffest common solid known, with a Young's modulus of about 1000 GPa. In graphite each atom makes three strong bonds inside a flat sheet, and the sheets are held to each other only by van der Waals forces. The sheets slide off easily, which is why a pencil leaves a mark and why graphite is used as a dry lubricant. Chemistry alone does not tell you the properties. Structure does.

## The bond as a spring: energy, force and stiffness

Two atoms a distance $r$ apart have a potential energy $U(r)$. At long range they attract. At very short range their inner electron shells overlap and they repel strongly. A simple model that captures both is the Lennard-Jones potential:

$$U(r) = U_0\left[\left(\frac{r_0}{r}\right)^{12} - 2\left(\frac{r_0}{r}\right)^{6}\right]$$

Here $U_0$ is the depth of the energy well (the bond energy of the pair) and $r_0$ is the equilibrium spacing. The first term is the repulsion and the second the attraction. The exact powers suit van der Waals solids, but the shape of the curve is the same for every bond type, and the three results that follow are general.

```figure
caption: Bond energy against separation for a strong bond and a weak bond. Depth sets the melting point, curvature at the bottom sets the stiffness, and lopsidedness sets the thermal expansion.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="90" y1="40" x2="90" y2="335" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="190" x2="690" y2="190" stroke="#a9bfb2" stroke-width="2"/>
  <text x="40" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 190)">Potential energy U</text>
  <text x="76" y="195" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="690" y="176" fill="#a9bfb2" font-size="15" text-anchor="end">Separation r</text>
  <path d="M222 63 L229 105 L235 138 L241 163 L248 182 L254 197 L261 207 L267 215 L274 220 L280 224 L287 226 L293 228 L299 228 L306 228 L312 228 L319 227 L325 226 L332 225 L338 224 L345 222 L351 221 L357 219 L364 218 L370 217 L377 215 L383 214 L390 213 L396 212 L403 210 L409 209 L415 208 L422 207 L428 206 L435 205 L441 205 L448 204 L454 203 L461 202 L467 202 L473 201 L480 200 L486 200 L493 199 L499 199 L506 198 L512 198 L519 198 L525 197 L531 197 L538 196 L544 196 L551 196 L557 196 L564 195 L570 195 L577 195 L583 195 L589 194 L596 194 L602 194 L609 194 L615 194 L622 193 L628 193 L635 193 L641 193 L647 193 L654 193 L660 193 L667 192" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M145 84 L151 161 L158 214 L164 250 L171 273 L177 288 L183 296 L190 299 L196 300 L203 298 L209 295 L216 290 L222 286 L229 280 L235 275 L241 270 L248 265 L254 260 L261 255 L267 251 L274 246 L280 243 L287 239 L293 235 L299 232 L306 229 L312 227 L319 224 L325 222 L332 219 L338 217 L345 216 L351 214 L357 212 L364 211 L370 209 L377 208 L383 207 L390 206 L396 205 L403 204 L409 203 L415 202 L422 201 L428 201 L435 200 L441 199 L448 199 L454 198 L461 198 L467 197 L473 197 L480 197 L486 196 L493 196 L499 196 L506 195 L512 195 L519 195 L525 194 L531 194 L538 194 L544 194 L551 194 L557 193 L564 193 L570 193 L577 193 L583 193 L589 193 L596 192 L602 192 L609 192 L615 192 L622 192 L628 192 L635 192 L641 192 L647 192 L654 192 L660 192 L667 191" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="194" y1="190" x2="194" y2="300" stroke="#eef3e2" stroke-width="2" stroke-dasharray="5 5"/>
  <circle cx="194" cy="300" r="6" fill="#e4eeb2"/>
  <text x="200" y="176" fill="#eef3e2" font-size="15" font-weight="600">r₀</text>
  <line x1="204" y1="300" x2="600" y2="300" stroke="#f0a173" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="600" y1="196" x2="600" y2="294" stroke="#f0a173" stroke-width="3" marker-start="url(#h)" marker-end="url(#h)"/>
  <text x="612" y="252" fill="#f0a173" font-size="15" font-weight="600">Bond energy</text>
  <text x="330" y="150" fill="#a9bfb2" font-size="15" font-weight="600">Weak bond: shallow, wide well</text>
  <text x="214" y="326" fill="#e4eeb2" font-size="15" font-weight="600">Strong bond: deep, narrow well</text>
  <text x="214" y="348" fill="#eef3e2" font-size="14">Curvature at the bottom = bond stiffness</text>
  <text x="104" y="60" fill="#eef3e2" font-size="14">Repulsion</text>
</svg>
```

**Equilibrium spacing.** The force between the atoms is $F = -\dfrac{dU}{dr}$. At equilibrium the force is zero, so the energy is at its minimum:

$$\frac{dU}{dr} = U_0\left[-\frac{12\,r_0^{12}}{r^{13}} + \frac{12\,r_0^{6}}{r^{7}}\right] = 0 \quad\Rightarrow\quad r = r_0$$

and there $U(r_0) = U_0(1 - 2) = -U_0$. The atoms sit at the bottom of the well, $U_0$ below the energy of separated atoms.

**Bond stiffness.** For a small stretch $\delta = r - r_0$ the bond behaves as a spring, $F = S\delta$, where the stiffness $S$ is the curvature of the well:

$$S = \left.\frac{d^2U}{dr^2}\right|_{r_0} = U_0\left[\frac{156\,r_0^{12}}{r_0^{14}} - \frac{84\,r_0^{6}}{r_0^{8}}\right] = \frac{72\,U_0}{r_0^{2}}$$

A deep, narrow well gives a stiff bond.

**From bond stiffness to Young's modulus.** Picture a solid as atoms on a grid of spacing $r_0$, with one bond per atom crossing any plane. Each bond occupies an area $r_0^2$. Pull the solid so each bond stretches by $\delta$. The stress $\sigma$ (force per area) and the strain $\varepsilon$ (stretch per length) are

$$\sigma = \frac{S\delta}{r_0^{2}}, \qquad \varepsilon = \frac{\delta}{r_0}, \qquad\text{so}\qquad E = \frac{\sigma}{\varepsilon} = \frac{S}{r_0}$$

$E$ is the **Young's modulus**, the stiffness of the material itself, which you will use throughout [[materials/mechanical-properties]]. This simple estimate explains the whole range of moduli. Covalent bonds have $S$ of about 50 to 180 N/m, metallic bonds about 15 to 75 N/m, and van der Waals bonds about 0.5 to 1 N/m. Divide by a spacing of about 0.2 to 0.4 nm and you get hundreds of gigapascals for diamond and steel and a few gigapascals for a solid held together by secondary bonds.

**Thermal expansion.** The well is lopsided: steep on the repulsion side, gentle on the attraction side. As the atoms vibrate with more energy they spend more time on the gentle side, so their average spacing grows. That is thermal expansion. Deep wells are more symmetric near the bottom, so strongly bonded materials (tungsten, ceramics) expand less than weakly bonded ones (polymers).

### Worked example: the stiffness of solid argon

For two argon atoms $U_0 = 0.0103\ \text{eV}$ and $r_0 = 0.382\ \text{nm}$. Estimate the bond stiffness and Young's modulus of solid argon, and the stretch at which the bond is strongest.

Convert the energy: $U_0 = 0.0103 \times 1.602\times10^{-19} = 1.65\times10^{-21}\ \text{J}$.

Bond stiffness:

$$S = \frac{72\,U_0}{r_0^2} = \frac{72 \times 1.65\times10^{-21}}{(0.382\times10^{-9})^2} = 0.814\ \text{N/m}$$

Young's modulus:

$$E \approx \frac{S}{r_0} = \frac{0.814}{0.382\times10^{-9}} = 2.1\times10^{9}\ \text{Pa} = 2.1\ \text{GPa}$$

That is the right size: solids held together only by van der Waals forces have moduli of a few gigapascals, a hundred times less than steel.

The restoring force is greatest where $\dfrac{d^2U}{dr^2} = 0$, that is where $156\,r_0^{12}r^{-14} = 84\,r_0^{6}r^{-8}$, giving $(r/r_0)^6 = 13/7$ and $r = 1.109\,r_0$. The bond is at its strongest when stretched by only 11%. Beyond that it weakens and breaks. This is why no solid can be stretched elastically by more than about a tenth of its length, and it sets an upper limit on strength of the order of $E/10$ to $E/30$. Real materials fall far short of that limit. The reason, as you will see, is defects.

## Crystals: how atoms pack

In most solids the atoms sit in a regular repeating pattern called a **crystal lattice**. The smallest block that repeats to build the whole pattern is the **unit cell**. For the common metals it is a cube with edge length $a$, the **lattice parameter**. Treat each atom as a hard sphere of radius $r$ that touches its nearest neighbours.

```figure
caption: The three cubic unit cells. Lime atoms are the ones added to the simple cube. Only the fraction of each atom inside the cube belongs to that cell.
<svg viewBox="0 0 720 350">
  <text x="134" y="50" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Simple cubic</text>
  <text x="359" y="50" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Body-centred (BCC)</text>
  <text x="584" y="50" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Face-centred (FCC)</text>
  <g fill="none" stroke="#a9bfb2" stroke-width="2">
    <path d="M88 90 L228 90 L228 230 L88 230 Z M40 270 L88 230"/>
    <path d="M313 90 L453 90 L453 230 L313 230 Z M265 270 L313 230"/>
    <path d="M538 90 L678 90 L678 230 L538 230 Z M490 270 L538 230"/>
  </g>
  <g fill="#4f9a6e" stroke="#e4eeb2" stroke-width="2">
    <circle cx="359" cy="180" r="15"/>
    <circle cx="608" cy="160" r="11"/>
    <circle cx="584" cy="250" r="11"/>
    <circle cx="514" cy="180" r="11"/>
  </g>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round">
    <path d="M40 130 L180 130 L180 270 L40 270 Z M40 130 L88 90 M180 130 L228 90 M180 270 L228 230"/>
    <path d="M265 130 L405 130 L405 270 L265 270 Z M265 130 L313 90 M405 130 L453 90 M405 270 L453 230"/>
    <path d="M490 130 L630 130 L630 270 L490 270 Z M490 130 L538 90 M630 130 L678 90 M630 270 L678 230"/>
  </g>
  <g fill="#4f9a6e" stroke="#e4eeb2" stroke-width="2">
    <circle cx="560" cy="200" r="11"/>
    <circle cx="584" cy="110" r="11"/>
    <circle cx="654" cy="180" r="11"/>
  </g>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2">
    <circle cx="88" cy="90" r="9"/><circle cx="228" cy="90" r="9"/><circle cx="228" cy="230" r="9"/><circle cx="88" cy="230" r="9"/>
    <circle cx="40" cy="130" r="11"/><circle cx="180" cy="130" r="11"/><circle cx="180" cy="270" r="11"/><circle cx="40" cy="270" r="11"/>
    <circle cx="313" cy="90" r="9"/><circle cx="453" cy="90" r="9"/><circle cx="453" cy="230" r="9"/><circle cx="313" cy="230" r="9"/>
    <circle cx="265" cy="130" r="11"/><circle cx="405" cy="130" r="11"/><circle cx="405" cy="270" r="11"/><circle cx="265" cy="270" r="11"/>
    <circle cx="538" cy="90" r="9"/><circle cx="678" cy="90" r="9"/><circle cx="678" cy="230" r="9"/><circle cx="538" cy="230" r="9"/>
    <circle cx="490" cy="130" r="11"/><circle cx="630" cy="130" r="11"/><circle cx="630" cy="270" r="11"/><circle cx="490" cy="270" r="11"/>
  </g>
  <text x="134" y="310" fill="#eef3e2" font-size="14" text-anchor="middle">1 atom, 6 neighbours</text>
  <text x="134" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">52% filled</text>
  <text x="359" y="310" fill="#eef3e2" font-size="14" text-anchor="middle">2 atoms, 8 neighbours</text>
  <text x="359" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">68% filled</text>
  <text x="584" y="310" fill="#eef3e2" font-size="14" text-anchor="middle">4 atoms, 12 neighbours</text>
  <text x="584" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">74% filled</text>
</svg>
```

**Counting atoms.** A corner atom is shared by eight cubes, so each cube owns one eighth of it. A face atom is shared by two cubes. An atom at the centre belongs to one cube only.

- Body-centred cubic (BCC): $8 \times \tfrac18 + 1 = 2$ atoms per cell. Iron at room temperature, chromium and tungsten are BCC.
- Face-centred cubic (FCC): $8 \times \tfrac18 + 6 \times \tfrac12 = 4$ atoms per cell. Aluminium, copper, nickel, silver and gold are FCC.

**Linking $a$ to $r$.** Find the line along which atoms touch. In FCC they touch along a face diagonal, of length $\sqrt2\,a$, which holds four radii: $\sqrt2\,a = 4r$, so $a = 2\sqrt2\,r$. In BCC they touch along the body diagonal, of length $\sqrt3\,a$: $\sqrt3\,a = 4r$, so $a = 4r/\sqrt3$.

The number of nearest neighbours of each atom is its **coordination number**: 8 for BCC and 12 for FCC. Twelve is the most that equal spheres can have, so FCC is called close-packed. The hexagonal close-packed (HCP) structure of magnesium, zinc and titanium also has twelve neighbours. It stacks the same close-packed layers in a different order.

### Worked example: how full is an FCC crystal?

Find the atomic packing factor (APF) of FCC and BCC: the fraction of the unit cell's volume filled by atoms.

FCC has 4 atoms and $a = 2\sqrt2\,r$:

$$\text{APF} = \frac{4 \times \tfrac43\pi r^3}{a^3} = \frac{\tfrac{16}{3}\pi r^3}{16\sqrt2\,r^3} = \frac{\pi}{3\sqrt2} = 0.740$$

BCC has 2 atoms and $a = 4r/\sqrt3$:

$$\text{APF} = \frac{2 \times \tfrac43\pi r^3}{(4r/\sqrt3)^3} = \frac{\tfrac83\pi r^3}{64r^3/(3\sqrt3)} = \frac{\sqrt3\,\pi}{8} = 0.680$$

The radius cancels, so the result holds for every FCC or BCC metal. FCC fills 74% of space, the densest possible packing of equal spheres. BCC fills 68%. Iron changes from BCC to FCC when heated above 912 °C, and because FCC packs tighter the iron shrinks slightly as it transforms. Blacksmiths and heat treaters have to allow for that change in size.

## Density from the unit cell

A crystal is its unit cell repeated, so the density of the unit cell is the density of the metal. If the cell contains $n$ atoms of molar mass $A$ and has volume $V_c$, then

$$\rho = \frac{n\,A}{V_c\,N_A}$$

where $N_A = 6.022\times10^{23}\ \text{mol}^{-1}$ is Avogadro's number. The top line is the mass of $n$ moles of atoms. Dividing by $N_A$ gives the mass of $n$ atoms.

### Worked example: the density of copper

Copper is FCC with atomic radius 0.128 nm and molar mass 63.55 g/mol. Predict its density.

Lattice parameter: $a = 2\sqrt2 \times 0.128 = 0.3620\ \text{nm} = 3.620\times10^{-8}\ \text{cm}$.

Cell volume: $V_c = a^3 = 4.744\times10^{-23}\ \text{cm}^3$.

Mass of four atoms: $4 \times 63.55 / 6.022\times10^{23} = 4.221\times10^{-22}\ \text{g}$.

$$\rho = \frac{4.221\times10^{-22}}{4.744\times10^{-23}} = 8.90\ \text{g/cm}^3$$

The measured value is 8.94 g/cm³. A model of hard spheres in a cube predicts the density of a real metal to better than 1%. The same calculation run backwards lets you find an atomic radius from a measured density, or decide whether an unknown metal is BCC or FCC.

> [!key] Why metals are dense and polymers are light
> Density depends on two things: how heavy the atoms are and how tightly they pack. Metals have heavy atoms packed to 68% or 74%. Polymers are made mostly of light carbon and hydrogen atoms in loosely packed chains. That is why steel is about 7900 kg/m³ and polyethylene about 950 kg/m³.

## Point defects and diffusion

No crystal is perfect. The simplest fault is a **vacancy**: a lattice site with no atom on it. Making a vacancy costs an energy $Q_v$, but it also increases disorder, so at any temperature above absolute zero some vacancies exist in equilibrium. Statistical thermodynamics gives the fraction of sites that are empty:

$$\frac{N_v}{N} = \exp\!\left(-\frac{Q_v}{k_BT}\right)$$

where $N$ is the number of sites per cubic metre, $N_v$ the number of vacancies per cubic metre and $T$ the absolute temperature. This exponential form, called an **Arrhenius** law, appears whenever atoms need a burst of thermal energy to do something. It makes the result extremely sensitive to temperature.

### Worked example: vacancies in hot copper

For copper $Q_v = 0.90\ \text{eV}$ per vacancy and the density is 8.94 g/cm³. Find the number of vacancies per cubic metre at 1000 °C and compare with 20 °C.

Atom sites per cubic metre:

$$N = \frac{\rho N_A}{A} = \frac{8.94\times10^{6}\ \text{g/m}^3 \times 6.022\times10^{23}}{63.55\ \text{g/mol}} = 8.47\times10^{28}\ \text{m}^{-3}$$

At $T = 1273\ \text{K}$ the exponent is $\dfrac{0.90}{8.617\times10^{-5}\times1273} = 8.205$, so

$$\frac{N_v}{N} = e^{-8.205} = 2.73\times10^{-4}, \qquad N_v = 2.73\times10^{-4}\times8.47\times10^{28} = 2.3\times10^{25}\ \text{m}^{-3}$$

About one site in 3700 is empty. At 293 K the same formula gives a fraction of $3.3\times10^{-16}$. Heating by 980 K has multiplied the number of vacancies by about a million million.

Other point defects matter just as much:

- A **substitutional** atom replaces a host atom. Zinc in copper makes brass. This works well when the two atoms differ in radius by less than about 15% and have the same crystal structure.
- An **interstitial** atom squeezes into the gaps between host atoms. Carbon in iron makes steel. Carbon is small enough to fit, but it distorts the lattice around it, and that distortion is what makes steel strong.

A mixture of this kind is a **solid solution**, and an **alloy** is any metal with other elements deliberately added.

### Diffusion: atoms on the move

Vacancies let atoms move. An atom next to a vacancy can jump into it, and small interstitial atoms can hop from gap to gap. This slow mixing of atoms in a solid is **diffusion**. If the concentration $C$ of the diffusing atoms varies with position $x$, there is a net flow from high concentration to low. **Fick's first law** says the flux $J$ (atoms per square metre per second) is proportional to the concentration gradient:

$$J = -D\,\frac{dC}{dx}$$

The **diffusion coefficient** $D$ (in m²/s) follows an Arrhenius law, because each jump needs thermal energy:

$$D = D_0\exp\!\left(-\frac{Q}{RT}\right)$$

Here $Q$ is the activation energy per mole, $R = 8.314\ \text{J/(mol K)}$ is the gas constant and $D_0$ is a constant for the pair of materials. When the surface of a part is held at a high concentration, the diffusing atoms spread inwards over a characteristic distance

$$x \approx \sqrt{D\,t}$$

after a time $t$. At this depth the concentration has risen about half way from its starting value to the surface value. Check the units: $\sqrt{\text{m}^2/\text{s}\times\text{s}} = \text{m}$. The square root is important. To go twice as deep takes four times as long.

### Worked example: case hardening a gear

A steel gear is carburised: held in a carbon-rich gas so that carbon diffuses into the surface, which can then be hardened while the core stays tough. For carbon in FCC iron $D_0 = 2.3\times10^{-5}\ \text{m}^2/\text{s}$ and $Q = 148\ \text{kJ/mol}$. How long does it take for the diffusion distance to reach 0.5 mm at 950 °C? How much time is saved at 1050 °C?

At $T = 1223\ \text{K}$:

$$D = 2.3\times10^{-5}\exp\!\left(-\frac{148\,000}{8.314\times1223}\right) = 2.3\times10^{-5}\times e^{-14.555} = 1.10\times10^{-11}\ \text{m}^2/\text{s}$$

Rearranging $x = \sqrt{Dt}$:

$$t = \frac{x^2}{D} = \frac{(0.5\times10^{-3})^2}{1.10\times10^{-11}} = 2.28\times10^{4}\ \text{s} = 6.3\ \text{h}$$

At $T = 1323\ \text{K}$, $D = 3.30\times10^{-11}\ \text{m}^2/\text{s}$, three times larger, and $t = 2.1\ \text{h}$. A rise of 100 °C, only 8% in absolute temperature, cuts the furnace time by a factor of three. This is why heat treaters control temperature so carefully, and also why they do not simply go hotter: the grains of the steel grow at high temperature, which weakens it.

> [!real] Silicon chips are made by controlled diffusion
> A silicon wafer starts as a single crystal of extreme purity. It is turned into transistors by adding tiny, exact amounts of boron or phosphorus atoms to chosen regions, then heating the wafer so the atoms diffuse to the right depth. The engineers use exactly the two equations above. A furnace step at around 1000 °C that lasts minutes moves the atoms a fraction of a micrometre. At the working temperature of a chip the same movement would take far longer than the age of the universe, which is why the pattern stays put.

## Dislocations: why metals bend instead of snapping

The estimate from the bond curve said a perfect crystal should need a stress of roughly a tenth of its modulus before planes of atoms slide over each other. For copper that would be several gigapascals. A real, soft copper crystal starts to deform permanently at a shear stress of around one megapascal, thousands of times less. The explanation, proposed in 1934 and later seen directly in electron microscopes, is a line defect called a **dislocation**.

```figure
caption: An edge dislocation. The extra half-plane ends at the slip plane. Under shear it moves sideways one atomic step at a time, breaking only one row of bonds at once.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <text x="365" y="30" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Extra half-plane of atoms</text>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2">
    <circle cx="188" cy="60" r="13"/><circle cx="237" cy="60" r="13"/><circle cx="283" cy="60" r="13"/><circle cx="327" cy="60" r="13"/><circle cx="403" cy="60" r="13"/><circle cx="447" cy="60" r="13"/><circle cx="493" cy="60" r="13"/><circle cx="542" cy="60" r="13"/>
    <circle cx="188" cy="110" r="13"/><circle cx="237" cy="110" r="13"/><circle cx="283" cy="110" r="13"/><circle cx="327" cy="110" r="13"/><circle cx="403" cy="110" r="13"/><circle cx="447" cy="110" r="13"/><circle cx="493" cy="110" r="13"/><circle cx="542" cy="110" r="13"/>
    <circle cx="188" cy="160" r="13"/><circle cx="237" cy="160" r="13"/><circle cx="283" cy="160" r="13"/><circle cx="327" cy="160" r="13"/><circle cx="403" cy="160" r="13"/><circle cx="447" cy="160" r="13"/><circle cx="493" cy="160" r="13"/><circle cx="542" cy="160" r="13"/>
    <circle cx="190" cy="210" r="13"/><circle cx="240" cy="210" r="13"/><circle cx="290" cy="210" r="13"/><circle cx="340" cy="210" r="13"/><circle cx="390" cy="210" r="13"/><circle cx="440" cy="210" r="13"/><circle cx="490" cy="210" r="13"/><circle cx="540" cy="210" r="13"/>
    <circle cx="190" cy="260" r="13"/><circle cx="240" cy="260" r="13"/><circle cx="290" cy="260" r="13"/><circle cx="340" cy="260" r="13"/><circle cx="390" cy="260" r="13"/><circle cx="440" cy="260" r="13"/><circle cx="490" cy="260" r="13"/><circle cx="540" cy="260" r="13"/>
    <circle cx="190" cy="310" r="13"/><circle cx="240" cy="310" r="13"/><circle cx="290" cy="310" r="13"/><circle cx="340" cy="310" r="13"/><circle cx="390" cy="310" r="13"/><circle cx="440" cy="310" r="13"/><circle cx="490" cy="310" r="13"/><circle cx="540" cy="310" r="13"/>
  </g>
  <g fill="#4f9a6e" stroke="#e4eeb2" stroke-width="2.5">
    <circle cx="365" cy="60" r="13"/><circle cx="365" cy="110" r="13"/><circle cx="365" cy="160" r="13"/>
  </g>
  <line x1="150" y1="185" x2="580" y2="185" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="7 6"/>
  <path d="M365 176 L365 195 M352 195 L378 195" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <text x="592" y="190" fill="#a9bfb2" font-size="15" font-weight="600">Slip plane</text>
  <line x1="592" y1="110" x2="680" y2="110" stroke="#f0a173" stroke-width="4" marker-end="url(#s)"/>
  <text x="592" y="92" fill="#f0a173" font-size="15" font-weight="600">Shear</text>
  <line x1="140" y1="260" x2="52" y2="260" stroke="#f0a173" stroke-width="4" marker-end="url(#s)"/>
  <text x="52" y="242" fill="#f0a173" font-size="15" font-weight="600">Shear</text>
  <text x="365" y="348" fill="#eef3e2" font-size="14" text-anchor="middle">The dislocation line runs into the page at the apricot mark</text>
</svg>
```

Think of moving a large rug across a floor. Dragging the whole rug at once is hard, because you fight friction over its whole area. Instead you can push a ruck from one edge to the other. Only a small strip moves at any moment, and when the ruck arrives the whole rug has shifted. A dislocation is the ruck. When it has crossed the crystal, the top half has moved one atomic spacing relative to the bottom half. This sliding is called **slip**, and permanent (plastic) deformation in metals is the movement of enormous numbers of dislocations.

Three consequences follow, and they explain most of the behaviour of metals.

1. **Metals are ductile because dislocations move easily in them.** The metallic bond is non-directional, so an atom at the dislocation can swap neighbours without the bond breaking for good. Slip happens most easily on close-packed planes in close-packed directions. FCC metals have twelve such slip systems and are very ductile.
2. **Anything that blocks dislocations makes a metal stronger.** Strength is not the strength of the bonds. It is the stress needed to push dislocations past obstacles.
3. **Ceramics are brittle because their dislocations cannot move.** In an ionic crystal, slip would bring ions of the same charge face to face. In a covalent crystal the directional bonds must be broken and remade. The stress needed is so high that a crack spreads first.

> [!try] Feel dislocations multiply
> Take a length of soft copper wire (stripped household cable works) and bend it back and forth at one spot. It bends easily at first, then becomes stiffer to bend, and finally cracks. Each bend creates more dislocations, which tangle and block each other. This is **work hardening**. Now heat the bent part in a gas flame until it glows dull red and let it cool. It is soft again: the heat let atoms diffuse and the dislocations cleared. That is **annealing**.

## Grains and microstructure: strength you can engineer

A piece of metal is almost never one crystal. When liquid metal freezes, crystals start growing at many points and meet each other at random angles. Each crystal is a **grain**, typically 10 to 100 µm across, and the surfaces where grains meet are **grain boundaries**. The pattern of grains, phases and defects, seen under a microscope, is the **microstructure**. Two pieces of the same alloy with different microstructures can differ in strength by a factor of five.

Engineers use four methods to block dislocations.

| Method | Obstacle | Example |
|---|---|---|
| Grain refinement | grain boundaries | fine-grained structural steel |
| Solid-solution strengthening | misfit atoms that distort the lattice | zinc in brass, carbon in steel |
| Work hardening | other dislocations | cold-drawn wire, hammered blades |
| Precipitation hardening | tiny particles of a second phase | aircraft aluminium alloys |

A dislocation cannot easily cross a grain boundary, because the slip plane on the other side points in a different direction. Smaller grains mean more boundaries. The **Hall-Petch equation** describes the effect on the yield strength $\sigma_y$, the stress at which permanent deformation starts:

$$\sigma_y = \sigma_0 + \frac{k_y}{\sqrt{d}}$$

where $d$ is the average grain diameter and $\sigma_0$ and $k_y$ are constants for the material.

### Worked example: refining the grains of mild steel

For a mild steel take $\sigma_0 = 70\ \text{MPa}$ and $k_y = 0.74\ \text{MPa m}^{1/2}$. Find the yield strength for a grain size of 50 µm and again after processing that reduces it to 5 µm.

With $d = 50\times10^{-6}\ \text{m}$, $\sqrt d = 7.07\times10^{-3}\ \text{m}^{1/2}$:

$$\sigma_y = 70 + \frac{0.74}{7.07\times10^{-3}} = 70 + 105 = 175\ \text{MPa}$$

With $d = 5\times10^{-6}\ \text{m}$, $\sqrt d = 2.24\times10^{-3}\ \text{m}^{1/2}$:

$$\sigma_y = 70 + \frac{0.74}{2.24\times10^{-3}} = 70 + 331 = 401\ \text{MPa}$$

Making the grains ten times smaller more than doubles the strength, with no change in composition and no loss of toughness. Modern structural steels are made this way, by rolling at controlled temperatures.

> [!real] Jet engine blades with no grain boundaries at all
> Grain boundaries help at room temperature but become a weakness near the melting point, where atoms diffuse quickly along them and the grains slide past each other. The turbine blades behind the combustion chamber of a jet engine sit in gas that is hotter than the melting point of the blade alloy, kept alive by cooling air and a ceramic coating. Each blade is cast from a nickel superalloy as one single crystal, using a spiral passage in the mould that lets only one grain grow through. With no grain boundaries, the blade resists slow stretching (creep) far better.

## Why each family behaves as it does

You can now connect bonding and structure to behaviour.

| Material | Family | Young's modulus (GPa), about | Density (kg/m³), about |
|---|---|---|---|
| Diamond | ceramic | 1000 | 3500 |
| Alumina | ceramic | 380 | 3950 |
| Steel | metal | 210 | 7870 |
| Copper | metal | 120 | 8940 |
| Aluminium | metal | 70 | 2700 |
| Window glass | glass | 70 | 2500 |
| Nylon | polymer | 2 to 3 | 1140 |
| Polyethylene (HDPE) | polymer | 1 | 950 |

**Metals** have strong, non-directional bonds and close-packed crystals. So they are stiff and dense, they conduct through their free electrons, and they deform by dislocation movement. Their strength can be tuned over a wide range by alloying and processing, while the modulus hardly changes, because the modulus depends on the bonds and not on the defects.

**Ceramics** have strong ionic or covalent bonds, which makes them stiffer and harder than metals and able to resist heat. The same bonds lock their dislocations, so they cannot relieve stress by flowing and they break from small cracks. **Glasses** are ceramics whose atoms froze in a disordered, non-crystalline (amorphous) arrangement.

**Polymers** have strong covalent bonds along each chain but only weak secondary bonds between chains. Stretching a polymer mostly works against the weak bonds and uncoils the chains, so the modulus is low. Heating overcomes the secondary bonds first, so polymers soften at a few hundred degrees at most. [[materials/polymers-composites]] develops this.

**Composites** combine families to get what neither has alone: for example carbon fibres (stiff, strong, covalent sheets) in epoxy (light, tough enough to protect the fibres).

> [!real] Why a blacksmith quenches a blade
> Heat a carbon steel above about 800 °C and it becomes FCC, which dissolves carbon easily. Cool it slowly and the carbon has time to diffuse out into separate particles of iron carbide, leaving soft iron. Plunge it into water and the carbon has no time to move. It is trapped in a strained, distorted crystal called martensite, which is full of obstacles to dislocations and is very hard and brittle. Gentle reheating (tempering) lets a little carbon move and trades some hardness for toughness. Every step is control of diffusion and microstructure.

## Going deeper

### How strong should a perfect crystal be?

Slide one plane of atoms over another by a distance $x$. The planes are a distance $h$ apart, and the atoms along the slip direction are a distance $b$ apart. The shear stress $\tau$ needed must be zero at $x = 0$ and again at $x = b$, where every atom is back in a lattice site. The simplest function with this property is a sine wave:

$$\tau = \tau_{max}\sin\!\left(\frac{2\pi x}{b}\right)$$

For small $x$ the crystal is elastic, so $\tau = G\gamma$, where $G$ is the shear modulus and $\gamma = x/h$ is the shear strain. For small $x$ the sine is approximately its argument:

$$\tau_{max}\,\frac{2\pi x}{b} = G\,\frac{x}{h} \quad\Rightarrow\quad \tau_{max} = \frac{G\,b}{2\pi h} \approx \frac{G}{2\pi}$$

since $b \approx h$. For copper $G \approx 45\ \text{GPa}$, so $\tau_{max} \approx 7\ \text{GPa}$. This is the **theoretical shear strength**. Real bulk copper yields at a stress thousands of times smaller, and the gap is the evidence for dislocations. The estimate is not wrong: tiny, nearly perfect crystals called whiskers, and defect-free glass fibres, do approach this theoretical limit. It is the reason thin fibres are so strong and the starting point for composites.

### How we know: Bragg's law

Crystal structures are measured with X-rays, whose wavelength $\lambda$ is similar to the spacing between atoms. Waves reflected from neighbouring planes of atoms, a distance $d$ apart, travel paths that differ by $2d\sin\theta$, where $\theta$ is the angle between the beam and the planes. The reflections reinforce only when the path difference is a whole number $n$ of wavelengths:

$$n\lambda = 2d\sin\theta$$

Planes in a cubic crystal are labelled by three whole numbers $(hkl)$ called Miller indices, and the spacing of the $(hkl)$ planes is

$$d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$

A detector measures the angle $2\theta$ between the incoming and reflected beams. Each peak gives a $d$, and the pattern of peaks identifies the structure: for BCC the first peak comes from the (110) planes, and for FCC from the (111) planes.

### Worked example: identifying a metal from one X-ray peak

A BCC metal is examined with copper X-rays of wavelength 0.1542 nm. Its first peak, from the (110) planes with $n = 1$, appears at $2\theta = 44.72^\circ$. Find the lattice parameter and atomic radius. Then, given that its molar mass is 55.85 g/mol, find its density and name the metal.

Bragg's law with $\theta = 22.36^\circ$:

$$d_{110} = \frac{\lambda}{2\sin\theta} = \frac{0.1542}{2\times\sin 22.36^\circ} = 0.2027\ \text{nm}$$

Lattice parameter: $a = d_{110}\sqrt{1^2+1^2+0^2} = 0.2027 \times \sqrt2 = 0.2866\ \text{nm}$.

Atomic radius, using the BCC relation $\sqrt3\,a = 4r$: $r = \sqrt3 \times 0.2866 / 4 = 0.1241\ \text{nm}$.

Density, with 2 atoms per BCC cell and $a = 2.866\times10^{-8}\ \text{cm}$:

$$\rho = \frac{2 \times 55.85}{(2.866\times10^{-8})^3 \times 6.022\times10^{23}} = 7.88\ \text{g/cm}^3$$

A molar mass of 55.85 g/mol and a density of 7.88 g/cm³ identify iron. One angle, measured on a bench instrument, has given the size of the atom, the size of the unit cell and the density. The same method measures the strain in a loaded part (the peaks shift as $d$ changes) and the grain size (the peaks broaden as the grains get smaller).

## Explore it

```lab
title: Case hardening furnace
intro: Set the furnace temperature and time, and see how far carbon diffuses into steel.
var T = 950 | 700..1150 step 10 | Furnace temperature | °C
var t = 6 | 0.5..24 step 0.5 | Time in furnace | h
var Q = 148 | 100..200 step 2 | Activation energy | kJ/mol
const D0 = 0.000023
const R = 8.314
out D = D0*exp(-Q*1000/(R*(T+273.15)))*1e12 | Diffusion coefficient | µm²/s
out x = sqrt(D*t*3600)/1000 | Diffusion distance | mm
out t1 = 1e6/D/3600 | Time to reach 1 mm at this temperature | h
plot x vs T | Diffusion distance against furnace temperature
line target = 0.5 | 0.5 mm target
try: Predict what happens to the diffusion distance if you double the time, then check. Now find two different combinations of temperature and time that both give 0.5 mm. Which would you choose if furnace fuel is expensive, and which if large grains would ruin the part? Finally raise the activation energy to 200 kJ/mol and explain why diffusion almost stops.
```

## Formulas to know

- $F = -\dfrac{dU}{dr}$ :: the force between two atoms is minus the slope of the bond-energy curve; it is zero at the equilibrium spacing
- $E \approx \dfrac{S}{r_0}, \quad S = \left.\dfrac{d^2U}{dr^2}\right|_{r_0}$ :: Young's modulus from the bond stiffness and the atomic spacing
- $a = 2\sqrt2\,r\ \text{(FCC)}, \quad a = \dfrac{4r}{\sqrt3}\ \text{(BCC)}$ :: lattice parameter from atomic radius
- $\rho = \dfrac{nA}{V_cN_A}$ :: density from the number of atoms in the unit cell, the molar mass and the cell volume
- $\dfrac{N_v}{N} = \exp\!\left(-\dfrac{Q_v}{k_BT}\right)$ :: the fraction of lattice sites that are vacant at temperature $T$
- $J = -D\,\dfrac{dC}{dx}$ :: Fick's first law: atoms flow down a concentration gradient
- $D = D_0\exp\!\left(-\dfrac{Q}{RT}\right)$ :: the diffusion coefficient rises steeply with temperature
- $x \approx \sqrt{Dt}$ :: the distance atoms diffuse in time $t$; twice the depth needs four times the time
- $\sigma_y = \sigma_0 + \dfrac{k_y}{\sqrt d}$ :: Hall-Petch: smaller grains give a higher yield strength
- $n\lambda = 2d\sin\theta$ :: Bragg's law: the angles at which a crystal reflects X-rays

## Watch out

- Strength and stiffness are different things. Stiffness (Young's modulus) comes from the bonds and hardly changes with heat treatment or alloying. Strength comes from defects and can change by a factor of ten.
- In the Arrhenius equations the temperature must be in kelvin. Using 950 instead of 1223 gives an answer that is wrong by many powers of ten.
- Match the energy units to the constant: use $k_B$ with energies per atom (eV or J) and $R$ with energies per mole (J/mol). Convert kJ/mol to J/mol first.
- Count shared atoms correctly. A corner atom contributes one eighth to a cell and a face atom one half. FCC has 4 atoms per cell, not 14.
- Atoms touch along the face diagonal in FCC and along the body diagonal in BCC. They do not touch along the cube edge in either.
- Diffusion distance grows with the square root of time. Doubling the time does not double the depth.
- A dislocation is a line, not a missing atom. A missing atom is a vacancy.

## Check yourself

1. [mcq] Which kind of bonding holds one polymer chain to the next in polyethylene?
   - ( ) Covalent
   - ( ) Ionic
   - ( ) Metallic
   - (x) Secondary (van der Waals)
   > The carbon atoms along each chain are joined by covalent bonds, but separate chains attract each other only through weak van der Waals forces. This is why polyethylene is soft and melts at a low temperature.
2. [mcq] How many atoms belong to one FCC unit cell?
   - ( ) 1
   - ( ) 2
   - (x) 4
   - ( ) 14
   > Eight corners each contribute one eighth and six faces each contribute one half: $8\times\tfrac18 + 6\times\tfrac12 = 4$. Fourteen is the number of atoms drawn, not the number owned.
3. [mcq] A steel is heat treated so that its yield strength doubles. Its Young's modulus
   - ( ) doubles as well
   - ( ) halves
   - (x) stays almost the same
   - ( ) rises by a factor of $\sqrt2$
   > Modulus is set by the stiffness of the atomic bonds, which heat treatment does not change. Strength is set by obstacles to dislocations, which it does change.
4. [mcq] Which of these is a line defect?
   - ( ) A vacancy
   - ( ) An interstitial carbon atom
   - (x) A dislocation
   - ( ) A grain boundary
   > Vacancies and interstitials are point defects, a grain boundary is a surface defect, and a dislocation is a line running through the crystal.
5. [mcq] Why are ionic ceramics brittle while metals are ductile?
   - ( ) Ceramic bonds are weaker than metallic bonds
   - ( ) Ceramics contain no dislocations at all
   - (x) Slip in a ceramic would bring ions of the same charge together, so dislocations cannot move easily
   - ( ) Ceramics have larger grains
   > Ceramic bonds are strong. The problem is that dislocation movement is blocked by the charge pattern (or by directional covalent bonds), so stress is relieved by cracking and not by slip.
6. [mcq] The grain size of a metal is reduced from 40 µm to 10 µm. According to the Hall-Petch equation, the grain-size term $k_y/\sqrt d$
   - ( ) is unchanged
   - (x) doubles
   - ( ) increases four times
   - ( ) halves
   > The term depends on $1/\sqrt d$. Reducing $d$ by a factor of 4 increases $1/\sqrt d$ by a factor of 2.
7. [mcq] A carburising treatment gives a diffusion distance of 0.4 mm in 3 hours. At the same temperature, how long is needed for 0.8 mm?
   - ( ) 4.2 hours
   - ( ) 6 hours
   - ( ) 9 hours
   - (x) 12 hours
   > $x \approx \sqrt{Dt}$, so $t \propto x^2$. Doubling the depth needs four times the time: $4 \times 3 = 12$ hours.
8. [num] Aluminium is FCC with atomic radius 0.143 nm. Find its lattice parameter in nm.
   = 0.404 ± 0.002 nm | calc: 2*sqrt(2)*0.143
   > In FCC atoms touch along the face diagonal: $\sqrt2\,a = 4r$, so $a = 2\sqrt2\,r = 2.828 \times 0.143 = 0.404\ \text{nm}$.
9. [num] Chromium is BCC with lattice parameter 0.2885 nm and molar mass 52.00 g/mol. Find its density in g/cm³. Take $N_A = 6.022\times10^{23}\ \text{mol}^{-1}$.
   = 7.19 ± 0.05 g/cm³ | calc: 2*52.00/((0.2885e-7)^3*6.022e23)
   > BCC has 2 atoms per cell. $V_c = (2.885\times10^{-8}\ \text{cm})^3 = 2.401\times10^{-23}\ \text{cm}^3$. $\rho = \dfrac{2\times52.00}{2.401\times10^{-23}\times6.022\times10^{23}} = 7.19\ \text{g/cm}^3$.
10. [num] Nickel is FCC with atomic radius 0.125 nm and molar mass 58.69 g/mol. Predict its density in g/cm³.
   = 8.82 ± 0.08 g/cm³ | calc: 4*58.69/((2*sqrt(2)*0.125e-7)^3*6.022e23)
   > $a = 2\sqrt2 \times 0.125 = 0.3536\ \text{nm} = 3.536\times10^{-8}\ \text{cm}$, so $V_c = 4.419\times10^{-23}\ \text{cm}^3$. With 4 atoms per cell, $\rho = \dfrac{4\times58.69}{4.419\times10^{-23}\times6.022\times10^{23}} = 8.82\ \text{g/cm}^3$. The measured value is about 8.9 g/cm³.
11. [num] Aluminium has a Young's modulus of 70 GPa and a nearest-neighbour spacing of 0.286 nm. Use $E \approx S/r_0$ to estimate the stiffness of one bond in N/m.
   = 20 ± 0.5 N/m | calc: 70e9*0.286e-9
   > $S \approx E\,r_0 = 70\times10^{9} \times 0.286\times10^{-9} = 20\ \text{N/m}$, a typical value for a metallic bond.
12. [num] Two krypton atoms interact through $U(r) = U_0[(r_0/r)^{12} - 2(r_0/r)^6]$ with $U_0 = 0.0140\ \text{eV}$ and $r_0 = 0.410\ \text{nm}$. Find the bond stiffness in N/m. Take $1\ \text{eV} = 1.602\times10^{-19}\ \text{J}$.
   = 0.96 ± 0.02 N/m | calc: 72*0.0140*1.602e-19/(0.410e-9)^2
   > $S = 72U_0/r_0^2 = \dfrac{72 \times 0.0140 \times 1.602\times10^{-19}}{(0.410\times10^{-9})^2} = \dfrac{1.615\times10^{-19}}{1.681\times10^{-19}} = 0.96\ \text{N/m}$.
13. [num] The energy to form a vacancy in aluminium is 0.75 eV. How many vacancies are there per million lattice sites at 600 °C? Take $k_B = 8.617\times10^{-5}\ \text{eV/K}$.
   = 46.8 ± 1 per million | calc: 1e6*exp(-0.75/(8.617e-5*873))
   > $T = 873\ \text{K}$. $\dfrac{N_v}{N} = \exp\!\left(-\dfrac{0.75}{8.617\times10^{-5}\times873}\right) = e^{-9.970} = 4.68\times10^{-5}$, which is 46.8 per million.
14. [num] For carbon diffusing in FCC iron, $D_0 = 2.3\times10^{-5}\ \text{m}^2/\text{s}$ and $Q = 148\ \text{kJ/mol}$. Find $D$ at 900 °C. Give your answer in units of $10^{-12}\ \text{m}^2/\text{s}$.
   = 5.9 ± 0.1 | calc: 2.3e-5*exp(-148000/(8.314*1173))*1e12
   > $T = 1173\ \text{K}$. $D = 2.3\times10^{-5}\times\exp(-148\,000/(8.314\times1173)) = 2.3\times10^{-5}\times e^{-15.176} = 5.9\times10^{-12}\ \text{m}^2/\text{s}$.
15. [num] A steel obeys the Hall-Petch equation with $\sigma_0 = 70\ \text{MPa}$ and $k_y = 0.74\ \text{MPa m}^{1/2}$. What grain diameter, in µm, gives a yield strength of 350 MPa?
   = 6.98 ± 0.1 µm | calc: (0.74/(350-70))^2*1e6
   > $k_y/\sqrt d = 350 - 70 = 280\ \text{MPa}$, so $\sqrt d = 0.74/280 = 2.643\times10^{-3}\ \text{m}^{1/2}$ and $d = 6.98\times10^{-6}\ \text{m} = 6.98\ \mu\text{m}$.
16. [num] Copper is FCC with lattice parameter 0.3615 nm. X-rays of wavelength 0.1542 nm are reflected from its (111) planes with $n = 1$. At what angle $2\theta$, in degrees, does the peak appear?
   = 43.4 ± 0.2 degrees | calc: 2*deg(asin(0.1542/(2*0.3615/sqrt(3))))
   > $d_{111} = a/\sqrt3 = 0.2087\ \text{nm}$. $\sin\theta = \lambda/(2d) = 0.1542/0.4174 = 0.3694$, so $\theta = 21.68^\circ$ and $2\theta = 43.4^\circ$.
17. [num] The shear modulus of aluminium is 26 GPa. Estimate its theoretical shear strength, in GPa, using $\tau_{max} \approx G/2\pi$.
   = 4.14 ± 0.05 GPa | calc: 26/(2*pi)
   > $\tau_{max} = 26/(2\pi) = 4.14\ \text{GPa}$. Pure aluminium actually yields at a few tens of megapascals, more than a hundred times lower, because dislocations move at low stress.
18. [num] Iron changes from BCC to FCC at 912 °C. Assume the atoms are hard spheres whose radius does not change. Find the percentage change in volume (give a negative number for shrinkage).
   = -8.1 ± 0.2 % | calc: ((2*sqrt(2))^3/4-(4/sqrt(3))^3/2)/((4/sqrt(3))^3/2)*100
   > Work with volume per atom. BCC: $a^3/2 = (4r/\sqrt3)^3/2 = 6.158\,r^3$. FCC: $a^3/4 = (2\sqrt2\,r)^3/4 = 5.657\,r^3$. Change $= (5.657 - 6.158)/6.158 = -8.1\%$. The measured shrinkage is much smaller, about 1%, because the effective radius of an iron atom is a little larger when it has twelve neighbours than when it has eight. The hard-sphere model gets the sign right but not the size.
19. [num] The vacancy fraction in a metal is measured as $1.0\times10^{-6}$ at 700 K and $1.0\times10^{-4}$ at 1000 K. Find the vacancy formation energy in eV. Take $k_B = 8.617\times10^{-5}\ \text{eV/K}$.
   = 0.926 ± 0.01 eV | calc: 8.617e-5*ln(100)/(1/700-1/1000)
   > Take the ratio of the two Arrhenius expressions: $\dfrac{f_2}{f_1} = \exp\!\left[\dfrac{Q_v}{k_B}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)\right]$. So $Q_v = \dfrac{k_B\ln(100)}{1/700 - 1/1000} = \dfrac{8.617\times10^{-5}\times4.605}{4.286\times10^{-4}} = 0.926\ \text{eV}$.
20. [num] A gear must be carburised so that the diffusion distance $\sqrt{Dt}$ reaches 0.80 mm in no more than 8.0 hours. Using $D_0 = 2.3\times10^{-5}\ \text{m}^2/\text{s}$ and $Q = 148\ \text{kJ/mol}$, find the lowest furnace temperature that will do it, in °C.
   = 1012 ± 5 °C | calc: 148000/(8.314*ln(2.3e-5/((0.8e-3)^2/(8*3600))))-273.15
   > Required $D = x^2/t = (0.80\times10^{-3})^2/(8\times3600) = 2.22\times10^{-11}\ \text{m}^2/\text{s}$. From $D = D_0e^{-Q/RT}$: $T = \dfrac{Q}{R\ln(D_0/D)} = \dfrac{148\,000}{8.314\times\ln(1.035\times10^{6})} = \dfrac{148\,000}{8.314\times13.85} = 1285\ \text{K} = 1012\ ^\circ\text{C}$.
21. [open] Starting from the hard-sphere model, derive the atomic packing factor of the BCC structure. State clearly which atoms touch.
   > Mark scheme: atoms touch along the body diagonal, not the edge; body diagonal $= \sqrt3\,a = 4r$ so $a = 4r/\sqrt3$; atoms per cell $= 8\times\tfrac18 + 1 = 2$; volume of atoms $= 2\times\tfrac43\pi r^3$; cell volume $= 64r^3/(3\sqrt3)$; ratio $= \sqrt3\pi/8 = 0.68$; comment that $r$ cancels so the result is the same for all BCC metals.
22. [open] A friend says "steel is stronger than copper because its atomic bonds are stronger". Explain what is right and what is wrong in this statement, using the ideas of bond stiffness, theoretical strength and dislocations.
   > Mark scheme: bond strength sets modulus and melting point, and iron's bonds are somewhat stronger (higher $E$ and melting point); but real yield strength is hundreds to thousands of times below the theoretical strength of about $G/2\pi$ for both metals; yielding happens by dislocation movement, not by breaking all the bonds on a plane at once; strength is therefore set by obstacles to dislocations (carbon atoms, carbide particles, grain boundaries, other dislocations); pure iron is soft and steel's strength comes from carbon and microstructure; evidence: the same steel can be soft (annealed) or hard (quenched) with the same bonds.
23. [open] You have made an aluminium bracket that bends permanently under load. You cannot change its shape. Describe three ways the material itself could be changed to raise its yield strength, and explain how each one obstructs dislocations. Would any of them make the bracket noticeably stiffer?
   > Mark scheme: any three of grain refinement (boundaries stop slip, Hall-Petch), solid-solution alloying (misfit atoms strain the lattice, for example magnesium in aluminium), work hardening (cold working raises dislocation density so they tangle), precipitation hardening (fine particles pin dislocations, as in 6061-T6 or 7075-T6); each explained in terms of blocking dislocation movement; none changes Young's modulus significantly (about 70 GPa for all aluminium alloys), so elastic deflection is unchanged, only the load at which permanent bending starts.

## Key terms

- **Bond energy**: the energy needed to separate bonded atoms, equal to the depth of the well in the bond-energy curve.
- **Young's modulus**: the stiffness of a material, stress divided by strain in the elastic range, written $E$.
- **Unit cell**: the smallest block of a crystal that repeats to build the whole lattice.
- **Lattice parameter**: the edge length $a$ of a cubic unit cell.
- **Coordination number**: the number of nearest neighbours each atom has.
- **Atomic packing factor**: the fraction of a unit cell's volume occupied by atoms.
- **Vacancy**: a lattice site with no atom on it.
- **Solid solution**: a crystal in which atoms of a second element are dissolved, either replacing host atoms or sitting in the gaps between them.
- **Diffusion**: the movement of atoms through a solid by thermally activated jumps.
- **Dislocation**: a line defect whose movement through a crystal produces permanent deformation.
- **Slip**: the sliding of one part of a crystal over another along a plane as dislocations cross it.
- **Grain**: a single crystal within a solid made of many crystals; grains meet at grain boundaries.
- **Microstructure**: the arrangement of grains, phases and defects in a material, as seen under a microscope.
- **Work hardening**: the increase in strength when plastic deformation creates more dislocations that block each other.
