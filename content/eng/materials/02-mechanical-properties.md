---
id: mechanical-properties
title: Mechanical properties and failure: from the tensile test to material selection
stage: Materials science
minutes: 80
summary: Read a stress-strain curve, predict when a part will yield, crack, fatigue or creep, and choose the best material for a job with a material index.
real: Why the first jet airliner broke apart after only a few thousand flights
keywords: stress, strain, young's modulus, stiffness, yield strength, tensile strength, uts, ductility, toughness, hardness, vickers, brittle, fracture toughness, crack, stress concentration, notch, fatigue, s-n curve, endurance limit, creep, material selection, ashby chart, strength to weight, which material should i use, why did my part snap, my 3d print keeps snapping, part broke after a few weeks, bracket bent, is aluminium stronger than steel, lightest material for a frame, why does glass shatter, sharp corner cracked, safety factor
builds: bike frame, drone frame, 3d printed part, bridge model, crane, catapult, go-kart chassis, rc plane spar, pressure vessel, climbing hold, spring, knife, robot arm, shelf bracket
prereq: structure-bonding
---

## First look

A steel bolt, a glass bottle and a nylon cable tie can all carry the same load on the day they are made. What separates them is how they fail. The bolt stretches and gives a warning. The bottle shatters without one. The cable tie slowly lets go over months. An aircraft panel can carry its load safely ten thousand times and break on the next. Engineers need numbers that describe each of these behaviours, and tests that measure them.

In this lesson you will learn to read the stress-strain curve from a tensile test and take from it stiffness, yield strength, tensile strength, ductility and toughness. You will then meet the three ways parts fail below their yield strength: fast fracture from a crack, fatigue under repeated load, and creep at high temperature. Finally you will use a material index to choose the lightest material that does a job. By the end you will be able to say how long a crack a part can tolerate, how many load cycles it will last, and why a spar made of spruce can beat one made of steel.

## Stress, strain and the elastic constants

Pull on a bar with a force $F$. A thick bar feels it less than a thin one, so we divide by the original cross-section area $A_0$ to get the **stress**:

$$\sigma = \frac{F}{A_0}$$

Stress has the unit pascal (N/m²). Engineering stresses are usually in megapascals: 1 MPa = 1 N/mm². A long bar stretches more than a short one, so we divide the extension $\Delta L$ by the original length $L_0$ to get the **strain**, which has no unit:

$$\varepsilon = \frac{\Delta L}{L_0}$$

Stress and strain describe the material, not the size of the part. For small strains they are proportional. This is **Hooke's law**:

$$\sigma = E\,\varepsilon$$

$E$ is Young's modulus. In [[materials/structure-bonding]] you saw that it comes straight from the stiffness of the atomic bonds. Combining the three equations gives the extension of a bar of length $L_0$:

$$\Delta L = \frac{F\,L_0}{A_0\,E}$$

Two more constants complete the elastic picture. When a bar is stretched it gets thinner. The sideways strain is a fixed fraction of the lengthways strain, $\varepsilon_{lat} = -\nu\,\varepsilon$, where $\nu$ is **Poisson's ratio**, about 0.3 for most metals. A force acting along a surface, like the force on a bolt in a hinge, causes **shear stress** $\tau = F/A$ and a shear strain $\gamma$ (the angle of distortion in radians), linked by the **shear modulus** $G$: $\tau = G\gamma$. For a material that behaves the same in all directions, $G = \dfrac{E}{2(1+\nu)}$.

## The tensile test: reading a stress-strain curve

In a tensile test a machine pulls a specimen of known size at a steady rate and records force and extension until it breaks. Plotting stress against strain gives the most useful single graph in materials engineering.

```figure
caption: Engineering stress-strain curve for a mild steel. The elastic part is drawn wider than to scale: the real yield strain is only about 0.001.
<svg viewBox="0 0 720 370">
  <line x1="90" y1="310" x2="670" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="358" fill="#a9bfb2" font-size="15" text-anchor="middle">Strain</text>
  <text x="32" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 32 180)">Stress (MPa)</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="90" y="330">0</text><text x="183" y="330">0.05</text><text x="277" y="330">0.10</text><text x="370" y="330">0.15</text><text x="463" y="330">0.20</text><text x="557" y="330">0.25</text><text x="650" y="330">0.30</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="78" y="263">100</text><text x="78" y="211">200</text><text x="78" y="159">300</text><text x="78" y="107">400</text><text x="78" y="55">500</text>
  </g>
  <line x1="106" y1="310" x2="136" y2="162" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M90 310 L115 187 C120 168 140 160 170 146 C260 104 380 82 463 82 C520 82 565 95 594 112" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="135" cy="164" r="6" fill="#f0a173"/>
  <text x="150" y="182" fill="#f0a173" font-size="15" font-weight="600">Yield (0.2% proof), 280 MPa</text>
  <circle cx="463" cy="82" r="6" fill="#f0a173"/>
  <text x="463" y="62" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Tensile strength, 439 MPa</text>
  <path d="M586 104 L602 120 M602 104 L586 120" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <text x="612" y="116" fill="#f0a173" font-size="15" font-weight="600">Fracture</text>
  <text x="150" y="250" fill="#eef3e2" font-size="14">Elastic: slope = E</text>
  <path d="M146 246 L112 232" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/>
  <text x="300" y="140" fill="#eef3e2" font-size="14" text-anchor="middle">Work hardening</text>
  <text x="530" y="140" fill="#eef3e2" font-size="14" text-anchor="middle">Necking</text>
  <text x="380" y="270" fill="#a9bfb2" font-size="14" text-anchor="middle">Area under the curve = energy absorbed per volume</text>
</svg>
```

Follow the curve from the origin.

1. **Elastic region.** A straight line of slope $E$. Bonds stretch. Remove the load and the specimen returns to its original length.
2. **Yield.** Dislocations start to move and the deformation becomes permanent (plastic). Many metals show no sharp yield point, so engineers define the **0.2% proof stress**: draw a line parallel to the elastic line, starting at a strain of 0.002, and read the stress where it meets the curve. This is the **yield strength** $\sigma_y$.
3. **Work hardening.** The stress keeps rising because dislocations multiply and block each other. The specimen stretches evenly along its length.
4. **Tensile strength.** The maximum on the curve is the **ultimate tensile strength** (UTS), $\sigma_{UTS}$. Here a **neck** forms: one region thins faster than work hardening can strengthen it.
5. **Fracture.** All further stretching happens in the neck. The engineering stress falls because the force is still divided by the original area, although the stress in the neck itself keeps rising.

**Ductility** is how much plastic strain the material survives. It is reported as percentage elongation, $100\,(L_f - L_0)/L_0$, or percentage reduction of area at the neck, $100\,(A_0 - A_f)/A_0$. A ceramic or a glass has almost none: its curve is a straight line that ends suddenly.

The area under the curve has units of $\text{Pa} = \text{J/m}^3$. It is the work done per cubic metre. The area under the elastic part only is the energy that can be stored and recovered, the **modulus of resilience**:

$$U_r = \int_0^{\varepsilon_y}\sigma\,d\varepsilon = \tfrac12\,\sigma_y\,\varepsilon_y = \frac{\sigma_y^{2}}{2E}$$

The whole area up to fracture is the energy absorbed before breaking. A good spring material needs high resilience (high $\sigma_y$, modest $E$). A car crumple zone needs a large total area.

### Worked example: reading a tensile test

A steel specimen has diameter 10.0 mm and gauge length 50.0 mm. In the elastic region a load of 15.7 kN stretches it by 0.0476 mm. The 0.2% offset line meets the curve at 22.0 kN, and the maximum load is 34.5 kN. After fracture the gauge length is 63.5 mm and the neck diameter is 6.2 mm. Find $E$, the yield strength, the tensile strength, the elongation and the reduction of area.

Area: $A_0 = \pi \times (5.0\times10^{-3})^2 = 7.854\times10^{-5}\ \text{m}^2$.

Modulus: $\sigma = \dfrac{15\,700}{7.854\times10^{-5}} = 199.9\ \text{MPa}$ and $\varepsilon = \dfrac{0.0476}{50.0} = 9.52\times10^{-4}$, so

$$E = \frac{199.9\times10^{6}}{9.52\times10^{-4}} = 2.10\times10^{11}\ \text{Pa} = 210\ \text{GPa}$$

Yield strength: $\sigma_y = \dfrac{22\,000}{7.854\times10^{-5}} = 280\ \text{MPa}$.

Tensile strength: $\sigma_{UTS} = \dfrac{34\,500}{7.854\times10^{-5}} = 439\ \text{MPa}$.

Elongation: $\dfrac{63.5 - 50.0}{50.0} = 27\%$.

Reduction of area: $1 - \left(\dfrac{6.2}{10.0}\right)^2 = 61.6\%$.

These are the numbers a steel supplier prints on a test certificate. The modulus identifies it as a steel. The yield strength and high ductility show it is a soft, low-carbon grade.

## True stress, true strain and hardness

Engineering stress uses the original area, which is wrong once the bar has thinned. **True stress** $\sigma_t = F/A$ uses the actual area $A$, and **true strain** adds up each small extension divided by the current length:

$$\varepsilon_t = \int_{L_0}^{L}\frac{dL}{L} = \ln\!\left(\frac{L}{L_0}\right) = \ln(1+\varepsilon)$$

Plastic flow happens by slip, which does not change the volume, so $A\,L = A_0L_0$. Then $A = A_0/(1+\varepsilon)$ and

$$\sigma_t = \frac{F}{A} = \sigma\,(1+\varepsilon)$$

These two conversions hold up to the start of necking. The true stress-strain curve of a metal keeps rising all the way to fracture, and between yield and fracture it is often fitted by $\sigma_t = K\varepsilon_t^{\,n}$, where $n$ is the **work-hardening exponent** (about 0.1 to 0.5).

### Worked example: the true stress at the tensile strength

The steel in the last example reaches its tensile strength of 439 MPa at an engineering strain of 0.20. Find the true stress and true strain there.

$$\sigma_t = 439 \times (1 + 0.20) = 527\ \text{MPa}, \qquad \varepsilon_t = \ln(1.20) = 0.182$$

The metal at the tensile strength is carrying 527 MPa, not 439 MPa. It has not become weaker. It has become thinner. In the neck at fracture the load was 27.0 kN on a diameter of 6.2 mm, a true stress of $27\,000/(\pi \times 0.0031^2) = 894\ \text{MPa}$, more than double the engineering tensile strength.

### Hardness: a quick, cheap strength test

A **hardness** test presses a small, very hard indenter into the surface with a known force and measures the size of the dent. The Vickers test uses a diamond pyramid. With the force $F$ in kilograms-force and the mean diagonal $d$ of the square dent in millimetres, the Vickers hardness number is

$$HV = \frac{1.854\,F}{d^{2}}$$

which is force divided by the sloping area of the dent. Because the material under the indenter is squeezed from all sides, it yields at about three times the stress needed in simple tension. So hardness expressed as a pressure is roughly $H \approx 3\sigma_y$. Converting kgf/mm² to MPa (multiply by 9.81) gives the handy rule $\sigma_y \approx 3.3\,HV$ in megapascals. It is rough, good to perhaps 10 to 20 percent, and it reads high for metals that work harden strongly.

### Worked example: checking a bolt without breaking it

A bolt is supposed to have a yield strength of at least 640 MPa. A Vickers test with a 10 kgf load leaves a dent with a mean diagonal of 0.35 mm. Is the bolt likely to meet its specification?

$$HV = \frac{1.854 \times 10}{0.35^{2}} = 151$$

As a pressure this is $151 \times 9.81 = 1485\ \text{MPa}$, so

$$\sigma_y \approx \frac{1485}{3} = 495\ \text{MPa}$$

That is well short of 640 MPa, by more than the uncertainty of the rule. The bolt is probably a lower grade than claimed. The test took a minute and left a mark a third of a millimetre across, which is why hardness testing is used to check heat treatment on every production line.

## Fast fracture: why cracks matter more than strength

Some parts break at stresses far below their yield strength, suddenly and with no stretching. The cause is always a crack or sharp notch.

```figure
caption: Lines of force must pass around a crack, so they crowd together at its tips. The local stress there is many times the applied stress and falls away with distance.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <rect x="70" y="80" width="260" height="210" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <g fill="none" stroke="#a9bfb2" stroke-width="2">
    <path d="M90 80 L90 290"/>
    <path d="M115 80 C115 150 113 165 113 185 C113 205 115 220 115 290"/>
    <path d="M140 80 C140 150 133 165 133 185 C133 205 140 220 140 290"/>
    <path d="M165 80 C165 140 148 160 146 185 C148 210 165 230 165 290"/>
    <path d="M185 80 C185 130 144 155 141 185 C144 215 185 240 185 290"/>
    <path d="M215 80 C215 130 256 155 259 185 C256 215 215 240 215 290"/>
    <path d="M235 80 C235 140 252 160 254 185 C252 210 235 230 235 290"/>
    <path d="M260 80 C260 150 267 165 267 185 C267 205 260 220 260 290"/>
    <path d="M285 80 C285 150 287 165 287 185 C287 205 285 220 285 290"/>
    <path d="M310 80 L310 290"/>
  </g>
  <ellipse cx="200" cy="185" rx="46" ry="5" fill="#12291f" stroke="#e4eeb2" stroke-width="2.5"/>
  <line x1="158" y1="212" x2="242" y2="212" stroke="#eef3e2" stroke-width="2" marker-start="url(#d)" marker-end="url(#d)"/>
  <text x="200" y="234" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">2a</text>
  <g stroke="#f0a173" stroke-width="3.5">
    <line x1="120" y1="72" x2="120" y2="38" marker-end="url(#f)"/><line x1="200" y1="72" x2="200" y2="38" marker-end="url(#f)"/><line x1="280" y1="72" x2="280" y2="38" marker-end="url(#f)"/>
    <line x1="120" y1="298" x2="120" y2="332" marker-end="url(#f)"/><line x1="200" y1="298" x2="200" y2="332" marker-end="url(#f)"/><line x1="280" y1="298" x2="280" y2="332" marker-end="url(#f)"/>
  </g>
  <text x="300" y="52" fill="#f0a173" font-size="16" font-weight="600">σ</text>
  <text x="300" y="330" fill="#f0a173" font-size="16" font-weight="600">σ</text>
  <line x1="440" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="440" y1="300" x2="440" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <text x="565" y="328" fill="#a9bfb2" font-size="14" text-anchor="middle">Distance ahead of crack tip</text>
  <text x="414" y="175" fill="#a9bfb2" font-size="14" text-anchor="middle" transform="rotate(-90 414 175)">Local stress</text>
  <path d="M452 62 C458 180 505 226 690 236" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="440" y1="246" x2="690" y2="246" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="686" y="268" fill="#f0a173" font-size="14" font-weight="600" text-anchor="end">Applied stress σ</text>
  <text x="480" y="100" fill="#e4eeb2" font-size="14" font-weight="600">Rises steeply</text>
  <text x="480" y="120" fill="#e4eeb2" font-size="14" font-weight="600">near the tip</text>
</svg>
```

**Stress concentration.** For an elliptical hole of half-length $a$ and tip radius $\rho_t$ in a wide plate under stress $\sigma$, the stress at the tip is

$$\sigma_{max} = \sigma\left(1 + 2\sqrt{\frac{a}{\rho_t}}\right)$$

A round hole ($\rho_t = a$) triples the stress. A crack 1 mm long with a tip radius of 1 µm multiplies it by about 64. In a ductile metal the tip yields and blunts, which spreads the load. In a brittle material nothing blunts the tip, the bonds there break, and the crack runs.

**Stress intensity and fracture toughness.** For a sharp crack the tip stress is not a useful number, because in theory it is infinite. What controls fracture is the strength of the whole stress field around the tip, measured by the **stress intensity factor**:

$$K = Y\sigma\sqrt{\pi a}$$

Here $a$ is the crack length for a crack starting at an edge, or half the length for a crack inside the plate, and $Y$ is a number near 1 that depends on geometry ($Y = 1$ for a small central crack in a wide plate, about 1.12 for an edge crack). The crack runs when $K$ reaches a critical value, the **fracture toughness** $K_{Ic}$, which is a property of the material with the unusual unit $\text{MPa}\sqrt{\text{m}}$. The condition for fast fracture is

$$Y\sigma\sqrt{\pi a} = K_{Ic}$$

This one equation links three things: the stress the designer chooses, the crack size the inspector can find, and the toughness the materials engineer supplies. Fix any two and the third follows. The critical crack length at a given stress is

$$a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^{2}$$

| Material | Yield strength (MPa), about | $K_{Ic}$ ($\text{MPa}\sqrt{\text{m}}$), about |
|---|---|---|
| Mild steel | 250 | 140 |
| High-strength steel (4340, hardened) | 1470 | 55 |
| Titanium alloy Ti-6Al-4V | 900 | 55 |
| Aluminium alloy 7075-T6 | 500 | 27 |
| Epoxy | 50 | 0.5 |
| Acrylic (PMMA) | 60 | 1.2 |
| Alumina | (brittle) | 4 |
| Window glass | (brittle) | 0.75 |

Notice the trade: within one family, raising the yield strength usually lowers the toughness. Strength is not the same as safety.

### Worked example: how big a crack can it stand?

Two wide plates carry a stress equal to half their yield strength. One is aluminium alloy 7075-T6 ($\sigma_y = 500\ \text{MPa}$, $K_{Ic} = 27\ \text{MPa}\sqrt{\text{m}}$). The other is mild steel ($\sigma_y = 250\ \text{MPa}$, $K_{Ic} = 140\ \text{MPa}\sqrt{\text{m}}$). Find the critical half-length of a central crack in each ($Y = 1$).

Aluminium, $\sigma = 250\ \text{MPa}$:

$$a_c = \frac{1}{\pi}\left(\frac{27}{250}\right)^{2} = 3.71\times10^{-3}\ \text{m} = 3.7\ \text{mm}$$

Mild steel, $\sigma = 125\ \text{MPa}$:

$$a_c = \frac{1}{\pi}\left(\frac{140}{125}\right)^{2} = 0.399\ \text{m}$$

The aluminium plate fails from a crack 7.4 mm long from tip to tip. An inspector must find cracks smaller than that. The mild steel plate tolerates a crack 0.8 m long, by which time it would be obvious. This is why high-strength alloys in aircraft need regular crack inspections and a steel garden gate does not.

> [!real] Ships that broke in half
> During the Second World War the United States built thousands of cargo ships and tankers with welded hulls in place of riveted ones. Many developed serious cracks and some broke in two. In January 1943 the tanker Schenectady split across its deck and sides while moored in calm water at its fitting-out dock in Oregon. Three things combined. The steel became brittle in cold water (many steels lose toughness sharply below a transition temperature). Square hatch corners concentrated stress. And a welded hull is one continuous piece of metal, so a crack that started could run right round, where a riveted seam would have stopped it. The study of these failures founded modern fracture mechanics.

> [!try] Why a 3D print snaps along its layers
> Print two identical thin bars, one lying flat and one standing upright, and bend each until it breaks. The upright one snaps cleanly between layers at a much lower force. The grooves between layers are rows of sharp notches, and the bond between layers has low toughness. Rounding inside corners with a fillet, and orienting the part so the load runs along the layers, are the two cheapest fixes for a print that keeps snapping.

## Fatigue: failure under repeated loading

A stress that a part survives once may break it after a million repeats. This is **fatigue**. Under cyclic load, slip at a stress concentration starts a tiny crack. Each cycle the crack grows a little. When it reaches the critical length $a_c$ the part fails by fast fracture. Most service failures of machines are fatigue failures.

Fatigue tests apply a stress that swings between $\sigma_{max}$ and $\sigma_{min}$. The **stress amplitude** is $\sigma_a = \tfrac12(\sigma_{max} - \sigma_{min})$ and the **mean stress** is $\sigma_m = \tfrac12(\sigma_{max} + \sigma_{min})$. Plotting $\sigma_a$ against the number of cycles to failure $N_f$, on a logarithmic axis, gives the **S-N curve**.

```figure
caption: S-N curves. Many steels have an endurance limit below which they never fail. Aluminium alloys have none: every stress level eventually causes failure.
<svg viewBox="0 0 720 370">
  <line x1="100" y1="310" x2="680" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="310" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="390" y="358" fill="#a9bfb2" font-size="15" text-anchor="middle">Cycles to failure (log scale)</text>
  <text x="38" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 38 180)">Stress amplitude (MPa)</text>
  <g fill="#a9bfb2" font-size="14" text-anchor="middle">
    <text x="100" y="332">10³</text><text x="212" y="332">10⁴</text><text x="324" y="332">10⁵</text><text x="436" y="332">10⁶</text><text x="548" y="332">10⁷</text><text x="660" y="332">10⁸</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="88" y="263">100</text><text x="88" y="211">200</text><text x="88" y="159">300</text><text x="88" y="107">400</text><text x="88" y="55">500</text>
  </g>
  <path d="M100 76 L436 185 L660 185" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100 138 C260 190 480 240 660 258" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round"/>
  <line x1="100" y1="185" x2="436" y2="185" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="470" y="170" fill="#e4eeb2" font-size="15" font-weight="600">Steel: endurance limit</text>
  <text x="470" y="282" fill="#f0a173" font-size="15" font-weight="600">Aluminium alloy: no limit</text>
  <text x="240" y="92" fill="#eef3e2" font-size="14">Higher stress, shorter life</text>
</svg>
```

Three tools turn this curve into design numbers.

- **Basquin's law.** In the sloping, high-cycle part of the curve, $\sigma_a = C\,N_f^{-b}$, where $C$ and $b$ are constants found from tests. The exponent $b$ is small, about 0.05 to 0.12, so life is extremely sensitive to stress: a 10% rise in stress can halve the life or worse.
- **The Goodman rule.** A tensile mean stress holds cracks open and shortens life. The allowable amplitude falls linearly from the zero-mean value $\sigma_e$ to nothing when the mean stress equals the tensile strength: $\sigma_a = \sigma_e\left(1 - \dfrac{\sigma_m}{\sigma_{UTS}}\right)$.
- **Miner's rule.** Real loads vary. If the part sees $n_i$ cycles at a stress level where the life would be $N_i$, it uses up a fraction $n_i/N_i$ of its life. Failure is predicted when the fractions add up to one: $\sum \dfrac{n_i}{N_i} = 1$.

The **endurance limit** of a steel is roughly half its tensile strength, for a polished specimen. Rough surfaces, notches, welds and corrosion all lower it, because they supply the starting crack.

### Worked example: fatigue life under mixed loading

Tests on an aluminium alloy give a life of $10^5$ cycles at an amplitude of 180 MPa and $10^7$ cycles at 110 MPa. A suspension arm made of it sees, in each month of use, 1000 cycles at 200 MPa, 20 000 cycles at 150 MPa and 100 000 cycles at 130 MPa. Estimate its life.

Fit Basquin's law through the two test points. Dividing $180 = C(10^5)^{-b}$ by $110 = C(10^7)^{-b}$:

$$\frac{180}{110} = (100)^{b} \quad\Rightarrow\quad b = \frac{\ln(180/110)}{\ln 100} = \frac{0.4925}{4.605} = 0.107$$

Then $C = 180 \times (10^5)^{0.107} = 617\ \text{MPa}$, and the life at any amplitude is $N_f = (C/\sigma_a)^{1/b}$:

| $\sigma_a$ (MPa) | $N_f$ (cycles) | $n$ per month | $n/N_f$ |
|---|---|---|---|
| 200 | $3.73\times10^{4}$ | 1000 | 0.0268 |
| 150 | $5.50\times10^{5}$ | 20 000 | 0.0364 |
| 130 | $2.10\times10^{6}$ | 100 000 | 0.0477 |

Damage per month $= 0.0268 + 0.0364 + 0.0477 = 0.111$. Miner's rule predicts failure after $1/0.111 = 9.0$ months.

Look at the table. The 1000 big cycles do nearly as much damage as twenty times as many medium ones. Rare, heavy loads dominate fatigue life. Miner's rule is a rough estimate (real lives scatter by a factor of two or more either way), so a designer would apply a generous safety factor.

> [!real] The Comet and the corner of a window
> The de Havilland Comet entered service in 1952 as the first jet airliner. In 1954 two of them broke up in flight. Investigators at the Royal Aircraft Establishment sealed a complete fuselage in a water tank and pressurised it again and again to imitate flights. After a few thousand cycles the cabin burst from a fatigue crack that started at the corner of an opening in the skin, where the stress was several times the average. Every pressurisation was one load cycle. Since then pressure cabins have rounded openings, are designed so that a crack is stopped before it becomes critical, and are fatigue tested as whole structures.

## Creep: slow flow at high temperature

Hold a metal under constant stress at high temperature and it stretches slowly and continuously, even below its yield strength. This is **creep**. Atoms diffuse, vacancies let dislocations climb past obstacles, and grains slide along their boundaries. All of these need thermal energy, so creep matters only when the absolute temperature is above about 0.3 to 0.4 of the absolute melting temperature $T_m$ for metals. For steel that means above roughly 400 °C. For lead ($T_m = 601\ \text{K}$) and for most polymers, room temperature is already hot.

A creep test shows three stages: a short primary stage as the material hardens, a long **steady-state** stage with constant strain rate, and a tertiary stage where internal voids grow until rupture. Designs are based on the steady-state rate:

$$\dot\varepsilon = A\,\sigma^{n}\exp\!\left(-\frac{Q}{RT}\right)$$

where $A$ and $n$ are constants ($n$ is about 3 to 8 for dislocation creep), $Q$ is an activation energy close to that for diffusion, and $R = 8.314\ \text{J/(mol K)}$. The Arrhenius term is the same one that governed diffusion in the last lesson. For a steel with $Q = 280\ \text{kJ/mol}$, raising the temperature from 600 °C to 650 °C multiplies the creep rate by $\exp\!\left[\frac{280\,000}{8.314}\left(\frac{1}{873} - \frac{1}{923}\right)\right] = 8.1$.

Creep tests cannot run for the 30-year life of a power station, so engineers test at a higher temperature for a shorter time and extrapolate. The **Larson-Miller parameter** combines temperature and time to rupture $t_r$ (in hours) into one number that depends only on stress:

$$P = T\,(C + \log_{10}t_r)$$

with $T$ in kelvin and $C \approx 20$ for many steels. Two conditions with the same stress and the same $P$ are equivalent.

### Worked example: predicting a 5-year life from a 4-day test

A steel steam-pipe sample, tested at the working stress, ruptures after 100 hours at 650 °C. Estimate its life at the working temperature of 550 °C. Take $C = 20$.

Test condition: $P = 923 \times (20 + \log_{10}100) = 923 \times 22 = 20\,306$.

Service condition, same stress so same $P$:

$$823 \times (20 + \log_{10}t_r) = 20\,306 \quad\Rightarrow\quad \log_{10}t_r = \frac{20\,306}{823} - 20 = 4.673$$

$$t_r = 10^{4.673} = 4.7\times10^{4}\ \text{h} \approx 5.4\ \text{years}$$

A temperature drop of 100 °C turns four days into more than five years. Run the plant 20 °C too hot and that life falls to about 1.4 years. This is why power station operators log metal temperatures continuously.

> [!real] Steam pipes with a finite life
> The main steam pipes of a coal or gas power station carry steam at well over 500 °C and high pressure for decades. At that temperature the steel creeps. The pipes are designed on creep-rupture data for a life of the order of 100 000 hours or more, they are measured for swelling during shutdowns, and they are replaced before the calculated life runs out. Old lead roofing shows the same physics at room temperature: over centuries the sheet slowly flows downhill under its own weight.

## Choosing a material: indices and selection charts

"Which material should I use?" has a precise answer once you say what the part must do. The method, developed by Michael Ashby at Cambridge, has three steps: state the **function** (tie, beam, panel, spring), the **constraint** (must not deflect more than this, must not yield), and the **objective** (usually minimum mass or cost). Then eliminate the free dimension to find a group of material properties, the **material index**, that should be as large as possible.

**A light, stiff tie.** A rod of length $L$ and area $A$ in tension has stiffness $S = EA/L$ and mass $m = \rho AL$, where $\rho$ is the density. The area is free, so eliminate it: $A = SL/E$, giving

$$m = S\,L^{2}\left(\frac{\rho}{E}\right)$$

The lightest tie has the largest $E/\rho$, the **specific stiffness**.

**A light, stiff beam.** A beam of length $L$ with a square section of side $b$, loaded at mid-span and supported at its ends, deflects by $\delta = \dfrac{FL^3}{48EI}$, where $I = b^4/12 = A^2/12$ is the second moment of area (see [[civil/bending]]). Its stiffness is

$$S = \frac{F}{\delta} = \frac{48EI}{L^{3}} = \frac{4EA^{2}}{L^{3}} \quad\Rightarrow\quad A = \sqrt{\frac{SL^{3}}{4E}}$$

$$m = \rho A L = \frac{\sqrt S}{2}\,L^{5/2}\left(\frac{\rho}{E^{1/2}}\right)$$

The lightest beam has the largest $E^{1/2}/\rho$. The power of $E$ has changed because a beam can gain stiffness by spreading its material away from the centre line, and a low-density material lets it spread further for the same mass.

```figure
caption: A selection chart of Young's modulus against density on log scales. Each family occupies its own region. Materials above the dashed line make lighter beams than those below it.
<svg viewBox="0 0 720 370">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="362" fill="#a9bfb2" font-size="15" text-anchor="middle">Density (kg/m³, log scale)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Young's modulus (GPa)</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="90" y="340">100</text><text x="322" y="340">1000</text><text x="554" y="340">10 000</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="80" y="324">0.01</text><text x="80" y="268">0.1</text><text x="80" y="212">1</text><text x="80" y="156">10</text><text x="80" y="100">100</text><text x="80" y="46">1000</text>
  </g>
  <line x1="130" y1="220" x2="470" y2="56" stroke="#eef3e2" stroke-width="2" stroke-dasharray="7 6"/>
  <ellipse cx="150" cy="280" rx="52" ry="24" fill="#2f6b54" stroke="#a9bfb2" stroke-width="2" transform="rotate(-25 150 280)"/>
  <ellipse cx="270" cy="152" rx="45" ry="15" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <ellipse cx="337" cy="210" rx="28" ry="38" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <ellipse cx="330" cy="294" rx="26" ry="20" fill="#2f6b54" stroke="#a9bfb2" stroke-width="2"/>
  <ellipse cx="515" cy="88" rx="115" ry="22" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" transform="rotate(-12 515 88)"/>
  <ellipse cx="452" cy="62" rx="45" ry="18" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <ellipse cx="376" cy="112" rx="18" ry="30" fill="#4f9a6e" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="150" y="285" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Foams</text>
  <text x="216" y="140" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="end">Woods</text>
  <text x="376" y="216" fill="#eef3e2" font-size="14" font-weight="600">Polymers</text>
  <text x="366" y="299" fill="#eef3e2" font-size="14" font-weight="600">Rubbers</text>
  <text x="590" y="130" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Metals</text>
  <text x="452" y="30" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Ceramics</text>
  <text x="346" y="84" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">Composites</text>
  <text x="150" y="190" fill="#a9bfb2" font-size="13" text-anchor="middle">Equal √E/ρ</text>
</svg>
```

Plotting $E$ against $\rho$ on log scales turns each index into a family of straight lines. Lines of constant $E/\rho$ have slope 1, and lines of constant $E^{1/2}/\rho$ have slope 2. Slide the line up and to the left, and the last materials it touches are the best.

| Material | $E$ (GPa), about | $\rho$ (kg/m³), about | $E/\rho$ (tie) | $E^{1/2}/\rho$ (beam) |
|---|---|---|---|---|
| Steel | 210 | 7850 | 26.8 | 1.85 |
| Titanium alloy | 110 | 4500 | 24.4 | 2.33 |
| Aluminium alloy | 70 | 2700 | 25.9 | 3.10 |
| Magnesium alloy | 45 | 1740 | 25.9 | 3.86 |
| Spruce, along the grain | 10 | 450 | 22.2 | 7.03 |
| Carbon fibre composite, along the fibres | 140 | 1600 | 87.5 | 7.40 |

(Indices are in GPa and Mg/m³.) The common metals have almost exactly the same specific stiffness. For a tie in tension, none of them is better than steel. For a beam, aluminium beats steel, and spruce matches carbon fibre.

### Worked example: the lightest beam for a given stiffness

A beam 1.0 m long with a solid square section must have a mid-span stiffness of $1.0\times10^{5}\ \text{N/m}$ (500 N deflects it 5 mm). Find the mass of the beam in steel, aluminium, spruce and carbon fibre composite.

For steel, $E = 210\times10^{9}\ \text{Pa}$:

$$A = \sqrt{\frac{SL^3}{4E}} = \sqrt{\frac{1.0\times10^{5}\times1.0^{3}}{4\times210\times10^{9}}} = 3.45\times10^{-4}\ \text{m}^2, \qquad b = \sqrt A = 18.6\ \text{mm}$$

$$m = \rho A L = 7850 \times 3.45\times10^{-4} \times 1.0 = 2.71\ \text{kg}$$

Repeating for the others:

| Material | Side $b$ (mm) | Mass (kg) |
|---|---|---|
| Steel | 18.6 | 2.71 |
| Aluminium alloy | 24.4 | 1.61 |
| Spruce | 39.8 | 0.71 |
| Carbon fibre composite | 20.6 | 0.68 |

The masses are in the inverse ratio of the beam index, as the derivation predicted. The spruce beam is twice as thick as the steel one and a quarter of the mass. This is why early aircraft, and model aircraft today, use spruce and balsa spars, and why racing bikes moved from steel to fat-tubed aluminium to carbon fibre. A real choice must also check strength, toughness, cost and whether the thicker section fits.

## Going deeper

### Why necking starts where it does

During a tensile test the load is $F = \sigma_t A$. A neck becomes unstable at the maximum load, where $dF = 0$:

$$dF = \sigma_t\,dA + A\,d\sigma_t = 0 \quad\Rightarrow\quad \frac{d\sigma_t}{\sigma_t} = -\frac{dA}{A}$$

Volume is constant, so $A\,L$ is constant and $-\dfrac{dA}{A} = \dfrac{dL}{L} = d\varepsilon_t$. Therefore

$$\frac{d\sigma_t}{d\varepsilon_t} = \sigma_t$$

Necking begins when the rate of work hardening has fallen to the value of the true stress itself. This is **Considère's criterion**. For $\sigma_t = K\varepsilon_t^{\,n}$ it gives $nK\varepsilon_t^{\,n-1} = K\varepsilon_t^{\,n}$, so $\varepsilon_t = n$. The true strain at the tensile strength equals the work-hardening exponent. For the steel in the worked example that gives $n \approx 0.18$. Metals with a large $n$, such as annealed copper and stainless steel, stretch a long way before necking, which makes them good for pressing into deep shapes.

### Griffith's energy argument for fracture

Why does a crack run at a particular stress? In 1920 A. A. Griffith answered with an energy balance. Take a plate of unit thickness under stress $\sigma$ with a central crack of length $2a$. The material near the crack faces is unloaded, which releases elastic strain energy. A full analysis gives the energy released as

$$U_{el} = -\frac{\pi\sigma^{2}a^{2}}{E}$$

Creating the crack costs surface energy. There are two faces, each of area $2a$, so with a surface energy $\gamma$ per unit area the cost is $U_s = 4a\gamma$. The crack can grow when growing lowers the total energy, that is when $\dfrac{d}{da}(U_{el} + U_s) \le 0$:

$$-\frac{2\pi\sigma^{2}a}{E} + 4\gamma = 0 \quad\Rightarrow\quad \sigma_f = \sqrt{\frac{2E\gamma}{\pi a}}$$

Rearranged, $\sigma_f\sqrt{\pi a} = \sqrt{2E\gamma}$: the left side is the stress intensity $K$, and the right side contains only material properties. Griffith had found fracture toughness. For glass, with $E = 70\ \text{GPa}$ and $\gamma \approx 1\ \text{J/m}^2$, a surface flaw only 1 µm deep gives $\sigma_f = \sqrt{2 \times 70\times10^{9} \times 1/(\pi \times 10^{-6})} = 211\ \text{MPa}$, far below the theoretical strength of several gigapascals. In metals the plastic work done at the crack tip is thousands of times larger than $2\gamma$. Replacing $2\gamma$ by the total energy absorbed per unit area of crack, the **toughness** $G_c$, gives the general result

$$K_{Ic} = \sqrt{E\,G_c}$$

### Crack growth: the Paris law

Fatigue cracks grow at a rate that depends on the range of stress intensity in each cycle, $\Delta K = Y\Delta\sigma\sqrt{\pi a}$, where $\Delta\sigma$ is the stress range. Over a wide middle range the growth per cycle follows the **Paris law**:

$$\frac{da}{dN} = C\,(\Delta K)^{m}$$

with $m$ about 3 for steels. This is a first-order differential equation of the kind you solved in [[foundations/integrals]]. Separate the variables and integrate from the initial crack length $a_i$ to the final length $a_f$:

$$N_f = \int_{a_i}^{a_f}\frac{da}{C\left(Y\Delta\sigma\sqrt{\pi a}\right)^{m}} = \frac{1}{C\,(Y\Delta\sigma)^{m}\pi^{m/2}}\int_{a_i}^{a_f}a^{-m/2}\,da$$

For $m = 3$ the integral is $2\left(a_i^{-1/2} - a_f^{-1/2}\right)$, so

$$N_f = \frac{2}{C\,(Y\Delta\sigma)^{3}\pi^{3/2}}\left(\frac{1}{\sqrt{a_i}} - \frac{1}{\sqrt{a_f}}\right)$$

### Worked example: how many cycles until the crack is critical?

A steel crane hook plate has an edge crack ($Y = 1.12$). Inspection can reliably find cracks 0.5 mm deep. The stress cycles between 0 and 150 MPa on each lift, but the crack only opens in the upper part of the cycle, so take $\Delta\sigma = 120\ \text{MPa}$. For this steel $K_{Ic} = 60\ \text{MPa}\sqrt{\text{m}}$, and the Paris constants are $C = 6.9\times10^{-12}$ and $m = 3$ (for $da/dN$ in metres per cycle and $\Delta K$ in $\text{MPa}\sqrt{\text{m}}$). How many lifts can it make after an inspection that finds nothing?

*Step 1: the final crack length.* Fast fracture happens at the maximum stress, 150 MPa:

$$a_f = \frac{1}{\pi}\left(\frac{60}{1.12 \times 150}\right)^{2} = 0.0406\ \text{m} = 40.6\ \text{mm}$$

*Step 2: the starting crack.* Assume the largest crack that could have been missed: $a_i = 0.5\times10^{-3}\ \text{m}$.

*Step 3: integrate.* Keep lengths in metres and stress in MPa to match the constants.

$$\frac{1}{\sqrt{a_i}} - \frac{1}{\sqrt{a_f}} = 44.72 - 4.96 = 39.76\ \text{m}^{-1/2}$$

$$C\,(Y\Delta\sigma)^3\pi^{3/2} = 6.9\times10^{-12} \times (134.4)^3 \times 5.568 = 9.33\times10^{-5}$$

$$N_f = \frac{2 \times 39.76}{9.33\times10^{-5}} = 8.5\times10^{5}\ \text{cycles}$$

*Step 4: interpret.* At 200 lifts a day this is about 12 years. But look at where the life is spent. Starting instead from a 2 mm crack gives $3.7\times10^{5}$ cycles: the first 1.5 mm of growth used more than half the life, and the last 38 mm use the rest. Cracks grow slowly when small and fast when large. A sensible inspection interval is a fraction of $N_f$, perhaps one third, so there are at least two chances to find the crack before it becomes critical. This approach, called damage-tolerant design, is how aircraft and bridges are kept safe.

## Explore it

```lab
title: Yield or fracture?
intro: Set a material's toughness and yield strength, then change the crack length to see which failure comes first.
var a = 2 | 0.1..50 step 0.1 | Crack length a | mm
var KIc = 27 | 0.5..150 step 0.5 | Fracture toughness | MPa√m
var sy = 500 | 50..1500 step 10 | Yield strength | MPa
var s = 250 | 10..800 step 10 | Applied stress | MPa
out sf = KIc/sqrt(pi*a/1000) | Stress that causes fast fracture | MPa
out K = s*sqrt(pi*a/1000) | Stress intensity at the applied stress | MPa√m
out ac = 1000/pi*(KIc/s)^2 | Critical crack length at the applied stress | mm
out at = 1000/pi*(KIc/sy)^2 | Crack length where fracture and yield coincide | mm
plot sf vs a | Fracture stress against crack length
line yield = sy | Yield strength
try: The starting values are aluminium alloy 7075-T6. Find the crack length where the fracture curve crosses the yield line. Below it the plate yields first, above it the plate snaps. Now enter mild steel (140 and 250) and then window glass (0.75, and set yield to its maximum). Explain from the equation why a tough, soft metal is forgiving of cracks and a hard, strong one is not.
```

## Formulas to know

- $\sigma = \dfrac{F}{A_0}, \quad \varepsilon = \dfrac{\Delta L}{L_0}, \quad \sigma = E\varepsilon$ :: stress, strain and Hooke's law for the elastic region
- $U_r = \dfrac{\sigma_y^{2}}{2E}$ :: the elastic energy a material can store per cubic metre before it yields
- $\sigma_t = \sigma(1+\varepsilon), \quad \varepsilon_t = \ln(1+\varepsilon)$ :: true stress and true strain from engineering values, valid up to necking
- $HV = \dfrac{1.854F}{d^{2}}, \quad \sigma_y \approx 3.3\,HV$ :: Vickers hardness from load (kgf) and dent diagonal (mm), and a rough yield strength in MPa
- $K = Y\sigma\sqrt{\pi a}$ :: stress intensity at a crack of length $a$; fast fracture when $K = K_{Ic}$
- $a_c = \dfrac{1}{\pi}\left(\dfrac{K_{Ic}}{Y\sigma}\right)^{2}$ :: the critical crack length at stress $\sigma$
- $\sigma_a = C\,N_f^{-b}$ :: Basquin's law: fatigue life falls steeply as the stress amplitude rises
- $\sum \dfrac{n_i}{N_i} = 1$ :: Miner's rule: fatigue damage at different stress levels adds up to failure
- $\dot\varepsilon = A\sigma^{n}\exp\!\left(-\dfrac{Q}{RT}\right)$ :: steady-state creep rate rises as a power of stress and exponentially with temperature
- $P = T(C + \log_{10}t_r)$ :: Larson-Miller parameter: trades temperature against time to creep rupture
- $\dfrac{da}{dN} = C(\Delta K)^{m}$ :: Paris law: fatigue crack growth per cycle
- $M_{tie} = \dfrac{E}{\rho}, \quad M_{beam} = \dfrac{E^{1/2}}{\rho}$ :: material indices to maximise for a light, stiff tie and a light, stiff beam

## Watch out

- Stiff, strong, hard and tough are four different properties. Glass is stiff and hard but not tough. Rubber is tough but not stiff. Always ask which one the job needs.
- A stronger alloy is often less tolerant of cracks. Raising yield strength usually lowers $K_{Ic}$, and the critical crack length depends on the square of their ratio.
- In $K = Y\sigma\sqrt{\pi a}$, $a$ is the full length of an edge crack but half the length of an internal crack. Put $a$ in metres to get $\text{MPa}\sqrt{\text{m}}$.
- Staying below the yield strength does not make a part safe under repeated loads. Fatigue happens at stresses well below yield.
- Aluminium alloys have no endurance limit. There is no stress amplitude, however small, that guarantees infinite life.
- The engineering stress falls after the tensile strength only because it uses the original area. The material in the neck is carrying more stress than ever.
- The Larson-Miller and Arrhenius equations need temperature in kelvin, and the logarithm in Larson-Miller is base 10 with time in hours.
- A material index depends on the shape of the load. The best material for a tie is not the best for a beam.

## Check yourself

1. [mcq] Which property is measured by the slope of the first straight part of a stress-strain curve?
   - ( ) Yield strength
   - (x) Young's modulus
   - ( ) Toughness
   - ( ) Ductility
   > In the elastic region $\sigma = E\varepsilon$, so the slope is Young's modulus, the stiffness of the material.
2. [mcq] Why does the engineering stress fall between the tensile strength and fracture in a ductile metal?
   - ( ) The metal becomes weaker as dislocations are used up
   - ( ) The elastic modulus drops
   - (x) A neck forms, so the load falls, but the stress is still calculated with the original area
   - ( ) The testing machine slows down
   > The metal keeps work hardening, and the true stress in the neck rises. The load falls because the neck's area shrinks faster than the metal hardens.
3. [mcq] Two steels have the same Young's modulus. Steel A has a yield strength of 300 MPa and steel B of 1200 MPa. Identical springs are made of each. Compared with A, the spring made of B can store
   - ( ) the same elastic energy
   - ( ) 4 times the elastic energy
   - (x) 16 times the elastic energy
   - ( ) one quarter of the elastic energy
   > Resilience is $\sigma_y^2/2E$. Four times the yield strength gives $4^2 = 16$ times the stored energy per volume.
4. [mcq] A plate contains a crack. The crack length doubles while the applied stress stays the same. The stress intensity factor
   - ( ) doubles
   - (x) increases by a factor of $\sqrt2$
   - ( ) increases by a factor of 4
   - ( ) stays the same
   > $K = Y\sigma\sqrt{\pi a}$ depends on the square root of crack length.
5. [mcq] Which change is most likely to improve the fatigue life of a machined steel shaft with a sharp step in diameter?
   - ( ) Making the shaft from a steel with a higher Young's modulus
   - (x) Adding a generous fillet radius at the step and polishing it
   - ( ) Painting the shaft
   - ( ) Making the step sharper so that it is easier to inspect
   > Fatigue cracks start at stress concentrations. A fillet lowers the local stress and a smooth surface removes crack starters.
6. [mcq] At room temperature, which of these is most likely to creep noticeably under a steady load?
   - ( ) A steel bolt
   - ( ) A tungsten rod
   - ( ) An alumina tile
   - (x) A nylon cable tie
   > Creep matters when the temperature is a large fraction of the melting or softening temperature in kelvin. For polymers (and lead), room temperature is already high on that scale.
7. [mcq] You need the lightest possible strut that must not stretch more than a set amount under a tensile load. Using the table in this lesson, which statement is true?
   - ( ) Aluminium is clearly the best metal because it is the least dense
   - ( ) Steel is clearly the best metal because it is the stiffest
   - (x) Steel, aluminium and titanium are nearly equal, and carbon fibre composite is far better
   - ( ) Spruce is the best choice
   > For a tie the index is $E/\rho$. The metals all lie between 24 and 27, and unidirectional carbon fibre composite is about 87.
8. [num] A steel rod of diameter 6.0 mm carries a tensile load of 4.0 kN. Find the stress in MPa.
   = 141.5 ± 1.5 MPa | calc: 4000/(pi*0.003^2)/1e6
   > $A = \pi \times 0.003^2 = 2.827\times10^{-5}\ \text{m}^2$. $\sigma = 4000/2.827\times10^{-5} = 1.415\times10^{8}\ \text{Pa} = 141.5\ \text{MPa}$.
9. [num] An aluminium wire ($E = 70\ \text{GPa}$) is 2.0 m long with a cross-section of 1.5 mm². How far does it stretch under a load of 300 N? Answer in mm.
   = 5.71 ± 0.06 mm | calc: 300*2/(1.5e-6*70e9)*1000
   > $\Delta L = \dfrac{FL_0}{A_0E} = \dfrac{300 \times 2.0}{1.5\times10^{-6} \times 70\times10^{9}} = 5.71\times10^{-3}\ \text{m} = 5.71\ \text{mm}$.
10. [num] A titanium specimen of diameter 8.0 mm and gauge length 40 mm extends elastically by 0.058 mm under a load of 8.0 kN. Find Young's modulus in GPa.
   = 109.8 ± 1.5 GPa | calc: (8000/(pi*0.004^2))/(0.058/40)/1e9
   > $\sigma = 8000/(\pi \times 0.004^2) = 159.2\ \text{MPa}$. $\varepsilon = 0.058/40 = 1.45\times10^{-3}$. $E = 159.2\times10^{6}/1.45\times10^{-3} = 109.8\ \text{GPa}$.
11. [num] A titanium alloy has a yield strength of 900 MPa and a Young's modulus of 110 GPa. Find its modulus of resilience in MJ/m³.
   = 3.68 ± 0.04 MJ/m³ | calc: 900^2/(2*110000)
   > $U_r = \sigma_y^2/2E = (900\times10^{6})^2/(2 \times 110\times10^{9}) = 3.68\times10^{6}\ \text{J/m}^3$.
12. [num] A Vickers hardness test uses a load of 30 kgf and leaves a dent with mean diagonal 0.48 mm. Find the Vickers hardness number.
   = 241 ± 3 | calc: 1.854*30/0.48^2
   > $HV = 1.854 \times 30/0.48^2 = 55.62/0.2304 = 241$. The rule $\sigma_y \approx 3.3\,HV$ suggests a yield strength of roughly 790 MPa.
13. [num] A wide plate carries a stress of 180 MPa and contains a central crack 8.0 mm long from tip to tip. Take $Y = 1$. Find the stress intensity factor in $\text{MPa}\sqrt{\text{m}}$.
   = 20.2 ± 0.2 | calc: 180*sqrt(pi*0.004)
   > For an internal crack $a$ is the half-length, 4.0 mm. $K = 180 \times \sqrt{\pi \times 0.004} = 180 \times 0.1121 = 20.2\ \text{MPa}\sqrt{\text{m}}$.
14. [num] A sheet of window glass ($K_{Ic} = 0.75\ \text{MPa}\sqrt{\text{m}}$) has a surface scratch 20 µm deep, which acts as an edge crack with $Y = 1.12$. At what tensile stress, in MPa, does it break?
   = 84.5 ± 1 MPa | calc: 0.75/(1.12*sqrt(pi*20e-6))
   > $\sigma_f = \dfrac{K_{Ic}}{Y\sqrt{\pi a}} = \dfrac{0.75}{1.12 \times \sqrt{\pi \times 20\times10^{-6}}} = \dfrac{0.75}{1.12 \times 7.927\times10^{-3}} = 84.5\ \text{MPa}$.
15. [num] A titanium alloy part ($K_{Ic} = 55\ \text{MPa}\sqrt{\text{m}}$) carries a stress of 450 MPa. Find the critical length of an edge crack ($Y = 1.12$) in mm.
   = 3.79 ± 0.05 mm | calc: 1000/pi*(55/(1.12*450))^2
   > $a_c = \dfrac{1}{\pi}\left(\dfrac{55}{1.12 \times 450}\right)^2 = \dfrac{0.01191}{\pi} = 3.79\times10^{-3}\ \text{m}$.
16. [num] A steel has an endurance limit of 200 MPa under fully reversed loading and a tensile strength of 600 MPa. Using the Goodman rule, what stress amplitude is allowed, in MPa, when the mean stress is 150 MPa?
   = 150 ± 1 MPa | calc: 200*(1-150/600)
   > $\sigma_a = \sigma_e(1 - \sigma_m/\sigma_{UTS}) = 200 \times (1 - 0.25) = 150\ \text{MPa}$.
17. [num] An alloy follows Basquin's law $\sigma_a = 900\,N_f^{-0.09}$ with $\sigma_a$ in MPa. Find the life at an amplitude of 250 MPa. Answer in millions of cycles.
   = 1.52 ± 0.05 million cycles | calc: (900/250)^(1/0.09)/1e6
   > $N_f = (900/250)^{1/0.09} = 3.6^{11.11} = 1.52\times10^{6}$ cycles.
18. [num] On every flight a wing fitting sees 20 cycles at a stress level where its fatigue life is $1.0\times10^{5}$ cycles and 300 cycles at a level where its life is $1.0\times10^{6}$ cycles. Use Miner's rule to estimate the number of flights to failure.
   = 2000 ± 10 flights | calc: 1/(20/1e5+300/1e6)
   > Damage per flight $= 20/10^5 + 300/10^6 = 2.0\times10^{-4} + 3.0\times10^{-4} = 5.0\times10^{-4}$. Flights to failure $= 1/5.0\times10^{-4} = 2000$.
19. [num] A steel creeps with a stress exponent $n = 5$. By what factor does the steady-state creep rate increase if the stress is raised by 15% at constant temperature?
   = 2.01 ± 0.03 | calc: 1.15^5
   > $\dot\varepsilon \propto \sigma^n$, so the factor is $1.15^5 = 2.01$. A 15% overload doubles the creep rate.
20. [num] A turbine alloy sample ruptures after 500 hours at 700 °C under the working stress. Using the Larson-Miller parameter with $C = 20$, estimate the rupture life at 620 °C under the same stress. Answer in thousands of hours.
   = 54 ± 2 thousand hours | calc: 10^(973*(20+log(500))/893-20)/1000
   > $P = 973 \times (20 + \log_{10}500) = 973 \times 22.699 = 22\,086$. At 893 K: $\log_{10}t_r = 22\,086/893 - 20 = 4.732$, so $t_r = 5.4\times10^{4}\ \text{h}$.
21. [num] Two solid square beams of the same length must have the same bending stiffness. One is titanium alloy ($E = 110\ \text{GPa}$, $\rho = 4500\ \text{kg/m}^3$) and one is aluminium alloy ($E = 70\ \text{GPa}$, $\rho = 2700\ \text{kg/m}^3$). Find the ratio of the titanium beam's mass to the aluminium beam's mass.
   = 1.33 ± 0.02 | calc: (4500/sqrt(110))/(2700/sqrt(70))
   > Beam mass is proportional to $\rho/E^{1/2}$. Ratio $= \dfrac{4500/\sqrt{110}}{2700/\sqrt{70}} = \dfrac{429.1}{322.7} = 1.33$. The titanium beam is a third heavier, even though titanium is the stiffer metal.
22. [num] A thin-walled cylindrical pressure vessel has radius 0.50 m and wall thickness 10 mm. The hoop stress in the wall is $\sigma = pr/t$, where $p$ is the pressure. The steel has $K_{Ic} = 90\ \text{MPa}\sqrt{\text{m}}$. For "leak before break", a crack that has just grown through the wall, with half-length equal to the wall thickness, must still be stable ($Y = 1$). Find the highest pressure, in MPa, that meets this condition.
   = 10.2 ± 0.15 MPa | calc: 90/sqrt(pi*0.01)*0.01/0.5
   > The crack has $a = t = 0.010\ \text{m}$. It is stable if $\sigma\sqrt{\pi a} \le K_{Ic}$, so $\sigma \le 90/\sqrt{\pi \times 0.010} = 507.8\ \text{MPa}$. Then $p = \sigma t/r = 507.8 \times 0.010/0.50 = 10.2\ \text{MPa}$. Below this pressure a growing crack lets the contents leak, which is noticed, before it can cause the vessel to burst.
23. [num] A steel plate has a central crack with initial half-length 1.0 mm. The stress range is 100 MPa, $Y = 1$, and the Paris constants are $C = 6.9\times10^{-12}$ and $m = 3$ (metres per cycle, $\text{MPa}\sqrt{\text{m}}$). How many cycles does it take for the half-length to reach 10 mm? Answer in millions of cycles.
   = 1.13 ± 0.02 million cycles | calc: 2*(1/sqrt(0.001)-1/sqrt(0.01))/(6.9e-12*100^3*pi^1.5)/1e6
   > $N = \dfrac{2}{C(Y\Delta\sigma)^3\pi^{3/2}}\left(\dfrac{1}{\sqrt{a_i}} - \dfrac{1}{\sqrt{a_f}}\right)$. The bracket is $31.62 - 10.00 = 21.62\ \text{m}^{-1/2}$. The denominator is $6.9\times10^{-12} \times 10^{6} \times 5.568 = 3.842\times10^{-5}$. $N = 2 \times 21.62/3.842\times10^{-5} = 1.13\times10^{6}$ cycles.
24. [open] Derive the material index for the lightest tie rod that must carry a tensile force $F$ without yielding. Then use the data in this lesson to compare mild steel ($\sigma_y = 250\ \text{MPa}$, $\rho = 7850\ \text{kg/m}^3$) with aluminium alloy 7075-T6 ($\sigma_y = 500\ \text{MPa}$, $\rho = 2700\ \text{kg/m}^3$).
   > Mark scheme: function tie, constraint $F/A \le \sigma_y$, objective minimum mass; $m = \rho AL$ with $A = F/\sigma_y$ gives $m = FL(\rho/\sigma_y)$; index to maximise is $\sigma_y/\rho$ (specific strength); mild steel $250/7.85 = 31.8$, 7075-T6 $500/2.70 = 185$ (MPa per Mg/m³), so the aluminium tie is about 5.8 times lighter; a good answer adds that the aluminium alloy has much lower fracture toughness and no endurance limit, so cracks and fatigue must be checked.
25. [open] A student's 3D-printed drone arm snapped at a sharp inside corner after several weeks of flying, although a new arm survives a much harder static pull. Explain what happened and give three design changes.
   > Mark scheme: the failure is fatigue, not overload, because it took many cycles (vibration from the motors, repeated landings); the sharp corner is a stress concentration where local stress is several times the average, so a crack started there; layer lines also act as notches and the bond between layers has low toughness; the crack grew each cycle until it reached the critical length for fast fracture; changes: add a fillet radius at the corner, orient the print so layers run along the arm, thicken or rib the highly stressed region to lower the stress amplitude, choose a tougher material (PETG, nylon) over a brittle one, balance the propellers to reduce the cyclic load.
26. [open] Explain, using the fracture toughness equation, why engineers say that "big structures need tough materials" and why proof testing a pressure vessel (loading it once above its working pressure) gives confidence about the cracks it contains.
   > Mark scheme: critical crack length $a_c = (1/\pi)(K_{Ic}/Y\sigma)^2$ is fixed by material and stress, not by the size of the structure; large welded structures inevitably contain flaws of millimetre size and are hard to inspect fully, so $a_c$ must be much larger than the likely flaw, which needs high $K_{Ic}$ relative to working stress; in a proof test at stress $\sigma_p$ the vessel survives, so no crack larger than $a_p = (1/\pi)(K_{Ic}/Y\sigma_p)^2$ can be present; at the lower working stress the critical size is larger, so there is a known margin of crack growth (by fatigue) before failure; the margin can be converted to a number of cycles with the Paris law.

## Key terms

- **Stress**: force divided by the area it acts on, in pascals.
- **Strain**: change in length divided by original length, with no unit.
- **Yield strength**: the stress at which permanent deformation begins, usually taken at 0.2% plastic strain.
- **Tensile strength**: the highest engineering stress on the stress-strain curve, where necking starts.
- **Ductility**: the plastic strain a material survives before fracture, given as elongation or reduction of area.
- **Hardness**: resistance to indentation, roughly three times the yield strength when expressed as a pressure.
- **Stress concentration**: a local rise in stress at a hole, notch, corner or crack.
- **Fracture toughness**: the critical stress intensity $K_{Ic}$ at which a crack runs, a material property.
- **Fatigue**: the growth of cracks, and eventual failure, under repeated loading below the yield strength.
- **Endurance limit**: the stress amplitude below which a steel survives an unlimited number of cycles.
- **Creep**: slow, continuous deformation under steady stress at high temperature.
- **Material index**: a combination of material properties that should be maximised to do a given job best.
