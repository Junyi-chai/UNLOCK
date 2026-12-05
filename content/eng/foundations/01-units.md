---
id: units
title: Units, dimensions and estimation
stage: Mathematical tools
minutes: 80
summary: Convert units without slips, check and even discover formulas with dimensions, state how sure you are of a measurement, and estimate any quantity to within a factor of a few before you build.
real: How a pound and newton mix-up lost a Mars probe
keywords: units, si units, unit conversion, convert units, dimensions, dimensional analysis, check my formula, is my equation right, buckingham pi, dimensionless number, reynolds number, scale model, wind tunnel, significant figures, sig figs, rounding, uncertainty, error bars, percentage error, how accurate is my measurement, tolerance, estimate, fermi estimate, order of magnitude, rough calculation, mah to wh, battery energy, psi to pascal, rpm to rad per second, kwh to joules, my answer is way too big
builds: drone, model rocket, bridge, robot arm, solar charger, go-kart, wind turbine, weather station, 3d printer, speaker, underwater robot, rc car
prereq: none
---

## First look

On 23 September 1999 the Mars Climate Orbiter fired its engine to enter orbit around Mars and was never heard from again. Nothing had broken. One team's software reported thruster impulse in pound-force seconds, and another team's software read the same numbers as newton seconds. Every number was right. The units were wrong, by a factor of 4.45, and the spacecraft flew too deep into the atmosphere.

Engineering is done with numbers that mean something physical, and the meaning lives in the units. In this lesson you will learn to carry units through a calculation so that mistakes show themselves, to use dimensions to test a formula and even to discover one, to say honestly how uncertain a result is, and to estimate a quantity in your head before you trust a calculator or a simulation. These four habits are used in every other lesson on this site.

## Quantities, units and the SI

A **physical quantity** is a number multiplied by a unit. "The beam is 2.4" says nothing. "The beam is 2.4 m long" says something you can build. The unit is part of the value, and it obeys algebra: you can multiply it, divide it and cancel it like any other symbol.

Engineers almost everywhere use the **International System of Units**, the SI. It has seven **base units**. Every other unit is built from them.

| Quantity | Base unit | Symbol | Dimension symbol |
|---|---|---|---|
| time | second | s | T |
| length | metre | m | L |
| mass | kilogram | kg | M |
| electric current | ampere | A | I |
| temperature | kelvin | K | Θ |
| amount of substance | mole | mol | N |
| luminous intensity | candela | cd | J |

A **derived unit** is a product of powers of base units. Many have their own names, usually after a person.

| Quantity | Unit | In other units | In base units |
|---|---|---|---|
| force | newton, N | | $\text{kg m s}^{-2}$ |
| pressure, stress | pascal, Pa | $\text{N/m}^2$ | $\text{kg m}^{-1}\text{ s}^{-2}$ |
| energy, work | joule, J | $\text{N m}$ | $\text{kg m}^{2}\text{ s}^{-2}$ |
| power | watt, W | $\text{J/s}$ | $\text{kg m}^{2}\text{ s}^{-3}$ |
| charge | coulomb, C | $\text{A s}$ | $\text{A s}$ |
| potential difference | volt, V | $\text{W/A}$ | $\text{kg m}^{2}\text{ s}^{-3}\text{ A}^{-1}$ |
| resistance | ohm, Ω | $\text{V/A}$ | $\text{kg m}^{2}\text{ s}^{-3}\text{ A}^{-2}$ |
| frequency | hertz, Hz | | $\text{s}^{-1}$ |

You do not need to memorise the right-hand column. You need to be able to rebuild it. The newton comes from $F = ma$: a mass in kg times an acceleration in $\text{m/s}^2$. The joule comes from work, force times distance. The watt is a joule per second. The volt is the energy per unit charge, so it is a joule per coulomb, which is the same as a watt per ampere.

```figure
caption: Each named unit is the one before it multiplied or divided by a base unit. Follow the arrows and you can rebuild any derived unit from kg, m, s and A.
<svg viewBox="0 0 720 350">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <rect x="20" y="30" width="110" height="60" rx="8" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="75" y="56" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">kg  m  s</text>
  <text x="75" y="78" fill="#a9bfb2" font-size="13" text-anchor="middle">base units</text>
  <rect x="180" y="30" width="150" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="255" y="56" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">newton, N</text>
  <text x="255" y="78" fill="#eef3e2" font-size="14" text-anchor="middle">kg m/s²</text>
  <rect x="380" y="30" width="150" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="455" y="56" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">joule, J</text>
  <text x="455" y="78" fill="#eef3e2" font-size="14" text-anchor="middle">N m</text>
  <rect x="580" y="30" width="120" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="640" y="56" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">watt, W</text>
  <text x="640" y="78" fill="#eef3e2" font-size="14" text-anchor="middle">J/s</text>
  <rect x="180" y="150" width="150" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="255" y="176" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">pascal, Pa</text>
  <text x="255" y="198" fill="#eef3e2" font-size="14" text-anchor="middle">N/m²</text>
  <rect x="20" y="270" width="110" height="60" rx="8" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <text x="75" y="296" fill="#e4eeb2" font-size="17" font-weight="600" text-anchor="middle">A</text>
  <text x="75" y="318" fill="#a9bfb2" font-size="13" text-anchor="middle">base unit</text>
  <rect x="180" y="270" width="150" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="255" y="296" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">coulomb, C</text>
  <text x="255" y="318" fill="#eef3e2" font-size="14" text-anchor="middle">A s</text>
  <rect x="380" y="270" width="150" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="455" y="296" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">ohm, Ω</text>
  <text x="455" y="318" fill="#eef3e2" font-size="14" text-anchor="middle">V/A</text>
  <rect x="580" y="270" width="120" height="60" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="640" y="296" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">volt, V</text>
  <text x="640" y="318" fill="#eef3e2" font-size="14" text-anchor="middle">W/A</text>
  <line x1="130" y1="60" x2="176" y2="60" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ar)"/>
  <line x1="330" y1="60" x2="376" y2="60" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="354" y="46" fill="#a9bfb2" font-size="14" text-anchor="middle">× m</text>
  <line x1="530" y1="60" x2="576" y2="60" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="554" y="46" fill="#a9bfb2" font-size="14" text-anchor="middle">÷ s</text>
  <line x1="255" y1="90" x2="255" y2="146" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="268" y="124" fill="#a9bfb2" font-size="14">÷ m²</text>
  <line x1="130" y1="300" x2="176" y2="300" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="154" y="286" fill="#a9bfb2" font-size="14" text-anchor="middle">× s</text>
  <line x1="640" y1="90" x2="640" y2="266" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="653" y="184" fill="#a9bfb2" font-size="14">÷ A</text>
  <line x1="580" y1="300" x2="534" y2="300" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="556" y="286" fill="#a9bfb2" font-size="14" text-anchor="middle">÷ A</text>
  <text x="455" y="170" fill="#a9bfb2" font-size="14" text-anchor="middle">so in base units</text>
  <text x="455" y="196" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">V = kg m² s⁻³ A⁻¹</text>
</svg>
```

### Prefixes

Prefixes scale a unit by powers of ten so that numbers stay readable.

| Prefix | Symbol | Factor | Example |
|---|---|---|---|
| giga | G | $10^{9}$ | steel has a stiffness of about 200 GPa |
| mega | M | $10^{6}$ | a wind turbine rated at 3 MW |
| kilo | k | $10^{3}$ | a 4.7 kΩ resistor |
| milli | m | $10^{-3}$ | a 3 mm bolt |
| micro | µ | $10^{-6}$ | a 100 µF capacitor |
| nano | n | $10^{-9}$ | a 5 nm transistor feature |

The safest working rule is: **convert everything to base SI units before you substitute, and convert the answer back at the end**. The classic trap is a prefix inside a power. A cross-section of $20\ \text{mm}^2$ is not $20 \times 10^{-3}\ \text{m}^2$. The prefix is squared along with the unit:

$$20\ \text{mm}^2 = 20 \times (10^{-3}\ \text{m})^2 = 20 \times 10^{-6}\ \text{m}^2$$

> [!real] The kilogram used to be a lump of metal
> From 1889 until 2019 the kilogram was defined as the mass of one platinum-iridium cylinder kept in a vault near Paris. Copies drifted from it by tens of micrograms over a century, and nobody could say which had changed. Since 20 May 2019 every SI base unit is defined by fixing the value of a constant of nature. The kilogram now follows from the Planck constant, fixed at exactly $6.626\,070\,15 \times 10^{-34}\ \text{J s}$, so any well-equipped laboratory can realise it without a trip to Paris.

## Converting units without losing a spacecraft

There is one reliable method for converting units: **multiply by one**. Because $1\ \text{km} = 1000\ \text{m}$, the fraction $\dfrac{1000\ \text{m}}{1\ \text{km}}$ equals one, and multiplying by it changes the unit without changing the quantity. Write the units in every step and cancel them like algebra:

$$72\ \frac{\text{km}}{\text{h}} \times \frac{1000\ \text{m}}{1\ \text{km}} \times \frac{1\ \text{h}}{3600\ \text{s}} = 20\ \frac{\text{m}}{\text{s}}$$

If the units that are left are not the units you wanted, you have used a factor upside down, and you can see it before you have a wrong number.

Some non-SI units are so common in workshops and data sheets that you must be fluent in them.

| Unit | Where you meet it | In SI |
|---|---|---|
| kilowatt-hour, kWh | electricity bills, car batteries | $3.6 \times 10^{6}\ \text{J}$ |
| milliamp-hour, mAh | small batteries | $3.6\ \text{C}$ of charge (not energy) |
| bar | tyre and gas pressure | $10^{5}\ \text{Pa}$ |
| pound per square inch, psi | tyre pressure, hydraulics | about $6895\ \text{Pa}$ |
| revolution per minute, rpm | motors | $2\pi/60 \approx 0.1047\ \text{rad/s}$ |
| inch | propellers, screens, pipe sizes | $25.4\ \text{mm}$ exactly |
| pound-force, lbf | older thrust and load data | about $4.448\ \text{N}$ |
| knot | ships and aircraft | about $0.5144\ \text{m/s}$ |

Notice that the milliamp-hour is a unit of charge. A battery's energy also depends on its voltage, which is why two packs with the same mAh rating can hold very different amounts of energy.

### Worked example: how much energy is in a drone battery?

A lithium-polymer pack is labelled "4S, 1500 mAh, 14.8 V". Find its stored energy in watt-hours and in joules. The drone draws 85 W of electrical power in a hover, and to protect the cells only 80% of the energy should be used. Estimate the hover time.

Charge: $1500\ \text{mAh} = 1.5\ \text{A h}$.

Energy is charge times voltage, because a volt is a joule per coulomb:

$$E = 1.5\ \text{A h} \times 14.8\ \text{V} = 22.2\ \text{W h}$$

To reach joules, multiply by one in the form $3600\ \text{s}/1\ \text{h}$:

$$E = 22.2\ \text{W h} \times \frac{3600\ \text{s}}{1\ \text{h}} = 79\,920\ \text{W s} \approx 79.9\ \text{kJ}$$

Usable energy is $0.8 \times 22.2 = 17.76\ \text{W h}$. Time is energy divided by power:

$$t = \frac{17.76\ \text{W h}}{85\ \text{W}} = 0.209\ \text{h} = 0.209 \times 60\ \text{min} \approx 12.5\ \text{min}$$

The units did the checking. Watt-hours divided by watts leaves hours, as a time should.

> [!real] Mars Climate Orbiter, 1999
> The spacecraft's small thrusters fired regularly to manage its spin. Ground software supplied by the contractor reported the impulse of each firing in pound-force seconds. NASA's navigation software expected newton seconds. One pound-force second is 4.45 newton seconds, so every firing was under-counted by that factor, and over nine months the predicted path drifted from the real one. The orbiter reached Mars about 57 km above the surface instead of the planned 226 km and was destroyed. The fix would have been a unit label and a check at the interface between the two teams.

> [!real] The Gimli Glider, 1983
> Air Canada Flight 143, a new Boeing 767, was one of the airline's first aircraft to measure fuel in kilograms. Its fuel gauges were not working, so the crew dipped the tanks: 7682 litres. The flight needed 22 300 kg. To convert litres to mass they used the factor 1.77, which is the density of jet fuel in pounds per litre. The correct figure was 0.803 kg per litre. Their sum gave 4917 litres to add. The aircraft really needed about 20 100 litres more, so it left with roughly half the fuel required. Both engines stopped at 12 500 m. The crew glided the airliner to a disused air base at Gimli, Manitoba, and everyone survived.

Check the Gimli numbers yourself. The tanks held $7682\ \text{L} \times 0.803\ \text{kg/L} = 6169\ \text{kg}$, so the shortfall was $22\,300 - 6169 = 16\,131\ \text{kg}$, which is $16\,131 \div 0.803 = 20\,089\ \text{L}$. The crew's version was $7682 \times 1.77 = 13\,597$ (really pounds, taken as kilograms), then $22\,300 - 13\,597 = 8703$, then $8703 \div 1.77 = 4917\ \text{L}$. A number without a unit attached carried the mistake through three steps.

## Dimensions: the grammar of equations

The **dimension** of a quantity says what kind of thing it is, without saying which unit is used. A length has dimension L whether it is in metres, inches or light-years. We write the dimension of a quantity $x$ as $[x]$. For mechanics three dimensions are enough: mass M, length L and time T. Electrical quantities add current I, and thermal ones add temperature Θ.

| Quantity | Defining relation | Dimension |
|---|---|---|
| velocity | distance / time | $\text{L T}^{-1}$ |
| acceleration | velocity / time | $\text{L T}^{-2}$ |
| force | mass × acceleration | $\text{M L T}^{-2}$ |
| pressure, stress | force / area | $\text{M L}^{-1}\text{T}^{-2}$ |
| energy, work, torque | force × distance | $\text{M L}^{2}\text{T}^{-2}$ |
| power | energy / time | $\text{M L}^{2}\text{T}^{-3}$ |
| density | mass / volume | $\text{M L}^{-3}$ |
| dynamic viscosity | stress / (velocity / distance) | $\text{M L}^{-1}\text{T}^{-1}$ |

Three rules follow from the fact that you cannot add a length to a time.

1. **Every term in an equation must have the same dimension.** This is the principle of dimensional homogeneity. In $s = ut + \tfrac12 at^2$ each of the three terms is a length.
2. **The argument of a function such as $\sin$, $\exp$ or $\ln$ must be dimensionless.** You cannot take the exponential of 3 seconds. In a capacitor discharge $V = V_0 e^{-t/RC}$, so the product $RC$ must be a time.
3. **Pure numbers and angles are dimensionless.** An angle in radians is an arc length divided by a radius, a ratio of two lengths. This is why formulas such as $v = \omega r$ only work with $\omega$ in rad/s, never in rpm or degrees per second.

> [!key] A formula with the wrong dimensions is certainly wrong
> A formula with the right dimensions is not certainly right, because dimensions cannot see pure numbers such as $\tfrac12$ or $2\pi$. But the check takes thirty seconds and catches most algebra slips. Do it every time.

### Worked example: checking a beam formula

A horizontal strip of aluminium is clamped at one end and loaded at the free end with a force $F$. A handbook gives the tip deflection as

$$\delta = \frac{F L^{3}}{3 E I}$$

where $L$ is the length, $E$ is Young's modulus of the material (a stiffness, measured in Pa) and $I$ is the second moment of area of the cross-section (measured in $\text{m}^4$). A student has copied it as $\delta = FL^{2}/(3EI)$. Which is right? Then find the deflection for $F = 5\ \text{N}$, $L = 0.40\ \text{m}$, a strip 20 mm wide and 3 mm thick with $I = bh^{3}/12$, and $E = 69\ \text{GPa}$.

Dimensions of each factor: $[F] = \text{M L T}^{-2}$, $[L^3] = \text{L}^3$, $[E] = \text{M L}^{-1}\text{T}^{-2}$, $[I] = \text{L}^4$.

$$\left[\frac{F L^{3}}{E I}\right] = \frac{\text{M L T}^{-2} \times \text{L}^{3}}{\text{M L}^{-1}\text{T}^{-2} \times \text{L}^{4}} = \frac{\text{M L}^{4}\text{T}^{-2}}{\text{M L}^{3}\text{T}^{-2}} = \text{L}$$

A length, as a deflection must be. The student's version has one fewer power of L on top, so it is dimensionless and cannot be a deflection.

Now the numbers, in base SI units. The width is $b = 0.020\ \text{m}$ and the thickness is $h = 0.003\ \text{m}$:

$$I = \frac{b h^{3}}{12} = \frac{0.020 \times 0.003^{3}}{12} = 4.5 \times 10^{-11}\ \text{m}^4$$

$$\delta = \frac{5 \times 0.40^{3}}{3 \times 69 \times 10^{9} \times 4.5 \times 10^{-11}} = \frac{0.32}{9.315} = 0.0344\ \text{m}$$

The tip drops about 34 mm. Had we left $h$ in millimetres, $I$ would have been wrong by a factor of $10^{12}$. Later lessons derive this formula; see [[civil/bending]].

## Finding the form of a law

Dimensions can do more than check. If you know which quantities a result depends on, dimensions often tell you *how* it depends on them.

Take a pendulum: a small mass $m$ on a light string of length $\ell$, swinging under gravity $g$. Suppose its period $t_p$ (the time for one full swing) depends only on $m$, $\ell$ and $g$. Try a product of powers with an unknown pure number $C$ in front:

$$t_p = C\, m^{a}\, \ell^{b}\, g^{c}$$

The left side has dimension T. The right side has dimension $\text{M}^{a}\,\text{L}^{b}\,(\text{L T}^{-2})^{c}$. Match the power of each base dimension on both sides:

- M: $0 = a$
- L: $0 = b + c$
- T: $1 = -2c$

So $c = -\tfrac12$, $b = \tfrac12$ and $a = 0$:

$$t_p = C\sqrt{\frac{\ell}{g}}$$

Without solving any equation of motion we have learned that the mass does not matter, and that a pendulum four times as long swings half as fast. One experiment fixes the number: $C = 2\pi$ for small swings. For $\ell = 1\ \text{m}$ this gives $t_p = 2\pi\sqrt{1/9.81} = 2.01\ \text{s}$.

### Worked example: how thrust scales with propeller size

A propeller of diameter $D$ spins at $n$ revolutions per second in air of density $\rho$. Assume the thrust $T$ depends only on these three. Find the form of the law. A 5 inch propeller ($D = 0.127\ \text{m}$) has a measured constant $C_T = 0.11$. Find its thrust at 20 000 rpm in air of density $1.225\ \text{kg/m}^3$.

Write $T = C_T\, \rho^{a}\, n^{b}\, D^{c}$. Dimensions: $[T] = \text{M L T}^{-2}$, $[\rho] = \text{M L}^{-3}$, $[n] = \text{T}^{-1}$, $[D] = \text{L}$.

- M: $1 = a$
- T: $-2 = -b$, so $b = 2$
- L: $1 = -3a + c$, so $c = 4$

$$T = C_T\, \rho\, n^{2} D^{4}$$

This is the standard propeller thrust law, and $C_T$ is called the thrust coefficient. Now the numbers. First convert the speed: $n = 20\,000 \div 60 = 333.3\ \text{rev/s}$.

$$T = 0.11 \times 1.225 \times 333.3^{2} \times 0.127^{4} = 0.11 \times 1.225 \times 111\,111 \times 2.601 \times 10^{-4} = 3.89\ \text{N}$$

About 3.9 N, enough to lift roughly 400 g. The exponents carry the design lesson. Thrust goes with the *fourth* power of diameter, so a propeller twice as wide at the same speed gives 16 times the thrust. This is why heavy-lift drones use large, slow propellers. Propellers are treated properly in [[aerospace/propulsion]].

> [!real] Measuring a bomb from a photograph
> In 1947 the US government released photographs of the first nuclear test, each stamped with a time and a scale bar. The energy of the bomb was still secret. The British physicist G. I. Taylor reasoned that the radius $R$ of the fireball could depend only on the energy $E$, the time $t$ since detonation and the density $\rho$ of the air. Only one combination of those has the dimension of length: $R = C\,(E t^{2}/\rho)^{1/5}$, with $C$ close to 1. Reading $R$ and $t$ off the pictures, he estimated the yield at about 17 kilotons of TNT. The official figure was about 20. He published the result in 1950.

## Dimensionless groups and scale models

The power-product method works when there is only one way to combine the variables. Usually there are more variables than that. The drag force $F$ on a smooth ball of diameter $D$ moving at speed $v$ through a fluid depends on the fluid's density $\rho$ and also on its dynamic viscosity $\mu$ (its resistance to being sheared, in Pa s). That is five quantities, $F, \rho, v, D, \mu$, built from three dimensions, M, L and T.

You could measure $F$ for ten values of each of the four inputs. That is $10^{4}$ experiments, and the results would fill a book of tables. Dimensional analysis offers something far better. Combine the variables into groups that have no dimensions at all:

$$C_D = \frac{F}{\tfrac12 \rho v^{2} A} \qquad\qquad Re = \frac{\rho v D}{\mu}$$

Here $A = \pi D^{2}/4$ is the frontal area of the ball. $C_D$ is the **drag coefficient** and $Re$ is the **Reynolds number**. Check that $Re$ is dimensionless:

$$[Re] = \frac{\text{M L}^{-3} \times \text{L T}^{-1} \times \text{L}}{\text{M L}^{-1}\text{T}^{-1}} = \frac{\text{M L}^{-1}\text{T}^{-1}}{\text{M L}^{-1}\text{T}^{-1}} = 1$$

A physical law cannot depend on the units we happen to choose, so it must be a relation between dimensionless groups. With five variables and three dimensions there are $5 - 3 = 2$ independent groups, and the whole law collapses to

$$C_D = f(Re)$$

One curve, measured once, covers every smooth sphere in every fluid at every speed: a ball bearing sinking in oil, a football in air, a weather balloon.

```figure
caption: Drag coefficient of a smooth sphere against Reynolds number, on logarithmic axes. Tests in oil, water and air all fall on a single curve, because two dimensionless groups hold all the physics.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="310" x2="690" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="237.5" y1="310" x2="237.5" y2="316" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="385" y1="310" x2="385" y2="316" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="532.5" y1="310" x2="532.5" y2="316" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="680" y1="310" x2="680" y2="316" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="283" x2="90" y2="283" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="215.5" x2="90" y2="215.5" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="148" x2="90" y2="148" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="80.5" x2="90" y2="80.5" stroke="#a9bfb2" stroke-width="2"/>
  <text x="90" y="334" fill="#a9bfb2" font-size="13" text-anchor="middle">0.1</text>
  <text x="237.5" y="334" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="385" y="334" fill="#a9bfb2" font-size="13" text-anchor="middle">10³</text>
  <text x="532.5" y="334" fill="#a9bfb2" font-size="13" text-anchor="middle">10⁵</text>
  <text x="680" y="334" fill="#a9bfb2" font-size="13" text-anchor="middle">10⁷</text>
  <text x="76" y="288" fill="#a9bfb2" font-size="13" text-anchor="end">0.1</text>
  <text x="76" y="220" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="76" y="153" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="76" y="85" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <text x="385" y="366" fill="#a9bfb2" font-size="15" text-anchor="middle">Reynolds number, ρ v D / μ</text>
  <text x="30" y="173" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 173)">Drag coefficient</text>
  <line x1="90" y1="54.8" x2="311" y2="257.3" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M90.0 53.9 L97.4 60.5 L104.8 67.1 L112.1 73.7 L119.5 80.2 L126.9 86.7 L134.3 93.1 L141.6 99.5 L149.0 105.8 L156.4 112.1 L163.8 118.2 L171.1 124.3 L178.5 130.3 L185.9 136.3 L193.3 142.0 L200.6 147.7 L208.0 153.2 L215.4 158.6 L222.8 163.8 L230.1 168.9 L237.5 173.8 L244.9 178.5 L252.3 183.0 L259.6 187.3 L267.0 191.5 L274.4 195.5 L281.8 199.3 L289.1 202.9 L296.5 206.4 L303.9 209.7 L311.3 212.9 L318.6 215.9 L326.0 218.8 L333.4 221.6 L340.8 224.3 L348.1 226.9 L355.5 229.4 L362.9 231.7 L370.3 233.9 L377.6 236.0 L385.0 237.9 L392.4 239.6 L399.8 241.0 L407.1 242.1 L414.5 242.9 L421.9 243.4 L429.3 243.5 L436.6 243.3 L444.0 242.8 L451.4 242.0 L458.8 241.2 L466.1 240.2 L473.5 239.3 L480.9 238.5 L488.3 237.8 L495.6 237.3 L503.0 236.9 L510.4 236.6 L517.8 236.4 L525.1 236.3 L532.5 236.3 L539.9 236.4 L547.2 236.5 L554.6 236.6 L562.0 240.9 L567.9 250.8 L572.3 269.2 L576.8 283.0 L591.5 283.0 L606.3 277.7 L635.8 269.2 L665.3 264.2 L680.0 262.7" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="119.5" cy="80.2" r="6" fill="#f0a173" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="178.5" cy="130.3" r="6" fill="#f0a173" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="237.5" cy="173.8" r="6" fill="#f0a173" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="296.5" cy="206.4" r="6" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="355.5" cy="229.4" r="6" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="414.5" cy="242.9" r="6" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="473.5" cy="239.3" r="6" fill="#eef3e2" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="532.5" cy="236.3" r="6" fill="#eef3e2" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="420" cy="56" r="6" fill="#f0a173" stroke="#1b3a2d" stroke-width="2"/>
  <text x="434" y="61" fill="#eef3e2" font-size="14">in oil</text>
  <circle cx="504" cy="56" r="6" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <text x="518" y="61" fill="#eef3e2" font-size="14">in water</text>
  <circle cx="606" cy="56" r="6" fill="#eef3e2" stroke="#1b3a2d" stroke-width="2"/>
  <text x="620" y="61" fill="#eef3e2" font-size="14">in air</text>
  <text x="196" y="104" fill="#a9bfb2" font-size="14">slow, sticky flow: 24 / Re</text>
  <text x="352" y="274" fill="#eef3e2" font-size="14">nearly constant, about 0.45</text>
  <line x1="612" y1="212" x2="578" y2="256" stroke="#eef3e2" stroke-width="2"/>
  <text x="596" y="202" fill="#eef3e2" font-size="14" font-weight="600">drag crisis</text>
</svg>
```

The curve has three regions worth knowing. At very low Reynolds number the flow is slow and syrupy, viscosity dominates, and $C_D = 24/Re$. Between about $10^{3}$ and $2 \times 10^{5}$ the coefficient is nearly constant at about 0.45, so drag grows with $v^{2}$. Near $Re \approx 3 \times 10^{5}$ the thin layer of flow next to the surface turns turbulent, the wake narrows and the drag coefficient suddenly falls by a factor of about four. This is the **drag crisis**. The dimples on a golf ball trigger it at a lower speed, which is why a dimpled ball flies further than a smooth one.

### Similarity: why small models work

If two situations have the same shape and the same values of all the dimensionless groups, they are **dynamically similar**: one is a perfect scale copy of the other, forces and all. This is what makes wind tunnels, towing tanks and water channels useful. You do not have to match the speed, the size or even the fluid. You have to match the groups.

### Worked example: testing an underwater robot in a wind tunnel

A team is building an underwater robot 1.2 m long that will cruise at 1.5 m/s in water. They have a wind tunnel but no water tunnel. The kinematic viscosity $\nu = \mu/\rho$ is $1.0 \times 10^{-6}\ \text{m}^2\text{/s}$ for water and $1.5 \times 10^{-5}\ \text{m}^2\text{/s}$ for air. Densities are 1000 and 1.2 $\text{kg/m}^3$. (a) What tunnel speed gives the right Reynolds number for the full-size hull? (b) The drag measured in the tunnel is 82.0 N. What is the drag in water, and what thruster power does cruising need?

(a) Using $\nu$, the Reynolds number is $Re = vD/\nu$, with the hull length as the reference length. In water:

$$Re = \frac{1.5 \times 1.2}{1.0 \times 10^{-6}} = 1.8 \times 10^{6}$$

Set the same value in air and solve for the speed:

$$v_{\text{air}} = \frac{Re\, \nu_{\text{air}}}{D} = \frac{1.8 \times 10^{6} \times 1.5 \times 10^{-5}}{1.2} = 22.5\ \text{m/s}$$

That is an easy speed for a small wind tunnel, and slow enough (under a tenth of the speed of sound) for the air to behave as incompressible, like water.

(b) Equal Reynolds numbers mean equal drag coefficients. So $F/(\rho v^{2} D^{2})$ is the same in both tests:

$$\frac{F_{\text{water}}}{F_{\text{air}}} = \frac{\rho_w v_w^{2}}{\rho_a v_a^{2}} = \frac{1000 \times 1.5^{2}}{1.2 \times 22.5^{2}} = \frac{2250}{607.5} = 3.70$$

$$F_{\text{water}} = 3.70 \times 82.0 = 304\ \text{N}$$

Power is force times speed: $P = 304 \times 1.5 = 456\ \text{W}$ delivered to the water. The thrusters and motors are not perfectly efficient, so the battery must supply more.

> [!real] Wind tunnels filled with freezing nitrogen
> A model airliner one-fiftieth of full size would need fifty times the flight speed to match the Reynolds number in ordinary air, which is impossible. So the largest transonic test facilities change the fluid instead. NASA's National Transonic Facility in Virginia and the European Transonic Windtunnel in Cologne blow pressurised nitrogen gas cooled to far below $-100\ ^\circ\text{C}$. Cold, dense gas has a much lower kinematic viscosity, so a small model reaches the Reynolds number of the real aircraft at the correct Mach number.

Other dimensionless groups appear throughout engineering. The Mach number (speed divided by the speed of sound) governs compressibility. The Froude number $v/\sqrt{gL}$ governs waves made by ships. You will meet them in [[aerospace/atmosphere]] and [[mechanical/fluid-mechanics]].

## Significant figures

A calculator gives ten digits. Your measurements do not justify ten digits. **Significant figures** are the digits of a number that carry real information.

- All non-zero digits are significant, and so are zeros between them: 2.05 has three.
- Leading zeros only place the decimal point: 0.004 50 has three significant figures (4, 5 and the final 0).
- Trailing zeros after a decimal point are significant: 3.60 V claims more than 3.6 V.
- Trailing zeros in a whole number are ambiguous. Write $4.20 \times 10^{3}\ \text{N}$, not 4200 N, if you mean three figures.

Two rules of thumb keep you honest in arithmetic.

1. When multiplying or dividing, give the result to as many significant figures as the *least* precise input.
2. When adding or subtracting, give the result to the decimal place of the least precise input.

A printed bracket has mass 12.4 g and volume $9.87\ \text{cm}^3$. The calculator says the density is $1.256\,332\,3\ \text{g/cm}^3$. Both inputs have three significant figures, so report $1.26\ \text{g/cm}^3$.

Three further habits matter in practice. Keep one or two extra "guard" digits in intermediate steps and round only at the end, or rounding errors pile up. Treat exact numbers, such as the 2 in $2\pi r$ or the 3600 seconds in an hour, as having unlimited significant figures. And remember that most engineering data (material strengths, loads, friction coefficients) are known to two or three figures at best, so an answer such as 221.048 53 MPa claims knowledge nobody has.

## Uncertainty and how it spreads

Significant figures are a rough way to show precision. The proper way is to state an **uncertainty**: a best estimate and a range, such as $d = 1.20 \pm 0.02\ \text{mm}$. The range is where you believe the true value lies.

Uncertainty has two sources. **Random** effects scatter repeated readings around a mean: electrical noise, reaction time, a ruler read at slightly different angles. **Systematic** effects shift every reading the same way: a balance that reads 2 g heavy, a tape measure that has stretched. Averaging reduces random uncertainty. It does nothing for a systematic error. A measurement is **precise** if its random scatter is small, and **accurate** if it is close to the true value. A digital caliper with a bent jaw is precise and inaccurate.

The **absolute uncertainty** $\delta x$ has the same unit as $x$. The **relative uncertainty** is $\delta x / x$, often given as a percentage. For the wire above it is $0.02/1.20 = 1.7\%$.

If you take $N$ independent readings with scatter (standard deviation) $s$, the uncertainty of their mean is about $s/\sqrt{N}$. Ten timings that scatter by 0.2 s give a mean good to about 0.06 s. Four times the precision costs sixteen times the readings.

### How uncertainty propagates

You rarely measure the thing you want. You measure other things and calculate. The uncertainty in the inputs spreads to the result, and the rules come from asking how a small change in each input changes the output.

For a sum or difference $z = x \pm y$, the largest possible error is when both inputs are off in the worst direction, so the absolute uncertainties add: $\delta z = \delta x + \delta y$.

For a product $z = xy$, expand the changed product:

$$(x + \delta x)(y + \delta y) = xy + y\,\delta x + x\,\delta y + \delta x\,\delta y$$

The last term is the product of two small numbers and can be dropped. The change in $z$ is $\delta z \approx y\,\delta x + x\,\delta y$. Divide by $z = xy$:

$$\frac{\delta z}{z} \approx \frac{\delta x}{x} + \frac{\delta y}{y}$$

For a product the *relative* uncertainties add. The same result holds for a quotient. For a power $z = x^{n}$, the relative uncertainty is multiplied by the power: $\delta z / z \approx |n|\,\delta x / x$. A 1% uncertainty in a diameter becomes 2% in an area and 3% in a volume.

```figure
caption: A rectangle with sides L and W grows by two thin strips when its sides are uncertain. The corner piece is the product of two small lengths and is negligible, which is why relative uncertainties add for a product.
<svg viewBox="0 0 720 340">
  <rect x="90" y="90" width="340" height="180" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="430" y="90" width="40" height="180" fill="#e4eeb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="90" y="60" width="340" height="30" fill="#e4eeb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="430" y="60" width="40" height="30" fill="#f0a173" stroke="#eef3e2" stroke-width="2"/>
  <text x="260" y="186" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">area A = L W</text>
  <text x="260" y="80" fill="#1b3a2d" font-size="15" font-weight="600" text-anchor="middle">L δW</text>
  <text x="455" y="180" fill="#1b3a2d" font-size="15" font-weight="600" text-anchor="middle" transform="rotate(-90 455 180)">W δL</text>
  <line x1="90" y1="296" x2="430" y2="296" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="288" x2="90" y2="304" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="430" y1="288" x2="430" y2="304" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="470" y1="288" x2="470" y2="304" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="430" y1="296" x2="470" y2="296" stroke="#a9bfb2" stroke-width="2"/>
  <text x="260" y="322" fill="#a9bfb2" font-size="15" text-anchor="middle">L</text>
  <text x="450" y="322" fill="#a9bfb2" font-size="15" text-anchor="middle">δL</text>
  <line x1="64" y1="90" x2="64" y2="270" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="56" y1="270" x2="72" y2="270" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="56" y1="90" x2="72" y2="90" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="56" y1="60" x2="72" y2="60" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="64" y1="60" x2="64" y2="90" stroke="#a9bfb2" stroke-width="2"/>
  <text x="40" y="186" fill="#a9bfb2" font-size="15" text-anchor="middle">W</text>
  <text x="36" y="80" fill="#a9bfb2" font-size="15" text-anchor="middle">δW</text>
  <line x1="462" y1="66" x2="502" y2="42" stroke="#f0a173" stroke-width="2"/>
  <text x="508" y="42" fill="#f0a173" font-size="14" font-weight="600">δL δW: negligible</text>
  <text x="508" y="120" fill="#a9bfb2" font-size="14">extra area</text>
  <text x="508" y="146" fill="#eef3e2" font-size="16" font-weight="600">δA ≈ W δL + L δW</text>
  <text x="508" y="200" fill="#a9bfb2" font-size="14">divide by A = L W</text>
  <text x="508" y="226" fill="#e4eeb2" font-size="16" font-weight="600">δA/A ≈ δL/L + δW/W</text>
</svg>
```

Adding the uncertainties directly gives the **worst case**: every input wrong in the most harmful direction at once. If the inputs are independent and random, that is unlikely, and the standard method is to add in **quadrature** (the square root of the sum of the squares).

| Calculation | Worst case | Independent random errors |
|---|---|---|
| $z = x + y$ or $x - y$ | $\delta z = \delta x + \delta y$ | $\delta z = \sqrt{\delta x^{2} + \delta y^{2}}$ |
| $z = xy$ or $x/y$ | $\dfrac{\delta z}{z} = \dfrac{\delta x}{x} + \dfrac{\delta y}{y}$ | $\dfrac{\delta z}{z} = \sqrt{\left(\dfrac{\delta x}{x}\right)^{2} + \left(\dfrac{\delta y}{y}\right)^{2}}$ |
| $z = x^{n}$ | $\dfrac{\delta z}{z} = n\,\dfrac{\delta x}{x}$ | the same |

> [!watch] Subtracting two nearly equal numbers
> If a tank weighs $50.0 \pm 0.1\ \text{kg}$ full and $49.6 \pm 0.1\ \text{kg}$ after a test, the fuel used is $0.4 \pm 0.2\ \text{kg}$ in the worst case: an uncertainty of 50%, from two readings each good to 0.2%. When a result is a small difference of large numbers, measure the difference directly if you can.

### Worked example: is this wire safe?

A steel wire in a model suspension bridge carries a measured tension $F = 250 \pm 5\ \text{N}$. Its diameter, measured with a micrometer, is $d = 1.20 \pm 0.02\ \text{mm}$. Find the tensile stress $\sigma = F/A$ and its uncertainty. The steel yields (stretches permanently) at 250 MPa. Is the wire safe?

Area and best estimate of the stress, in base units:

$$A = \frac{\pi d^{2}}{4} = \frac{\pi \times (1.20 \times 10^{-3})^{2}}{4} = 1.131 \times 10^{-6}\ \text{m}^2$$

$$\sigma = \frac{F}{A} = \frac{250}{1.131 \times 10^{-6}} = 2.210 \times 10^{8}\ \text{Pa} = 221.0\ \text{MPa}$$

Relative uncertainties: force $5/250 = 2.0\%$, and diameter $0.02/1.20 = 1.67\%$. The stress contains $d^{2}$, so the diameter contributes $2 \times 1.67 = 3.33\%$.

Worst case: $2.0 + 3.33 = 5.33\%$, which is $0.0533 \times 221.0 = 11.8\ \text{MPa}$.

Quadrature: $\sqrt{2.0^{2} + 3.33^{2}} = 3.89\%$, which is $8.6\ \text{MPa}$.

Report $\sigma = 221 \pm 9\ \text{MPa}$ (or $\pm 12$ MPa worst case). The best estimate is 12% below yield, but the worst case reaches 233 MPa, only 7% below. And notice which measurement matters: the diameter, good to 0.02 mm, contributes more uncertainty than the force. An engineer would not accept this margin. Real designs keep working stress well below yield with a safety factor; see [[mechanical/solid-mechanics]].

## Estimation: Fermi problems

Before any detailed calculation, an engineer should know roughly what the answer will be. Is the motor power 5 W, 500 W or 50 kW? An **order-of-magnitude estimate** answers that in a minute, and it is the best defence against a misplaced decimal point or a simulation fed the wrong units.

Such estimates are called **Fermi problems** after the physicist Enrico Fermi, who was famous for them. His classroom example was "How many piano tuners work in Chicago?". At the first nuclear test in 1945 he dropped scraps of paper as the blast wave passed, watched how far they were blown, and estimated the yield at about 10 kilotons within minutes. The measured value was about 20.

The method:

1. Break the unknown into factors you can guess.
2. Estimate each factor to one significant figure. Use what you know: your own mass, the size of a room, the numbers in the table below.
3. Multiply. Errors that are too high and too low partly cancel.
4. Sanity-check the result against something familiar, and state it as a power of ten.

When you can only bound a factor ("more than 10, fewer than 1000"), take the geometric mean, $\sqrt{10 \times 1000} = 100$, not the arithmetic mean. It is the value that is wrong by the same *factor* either way.

| Quantity | Round value |
|---|---|
| density of air at sea level | $1.2\ \text{kg/m}^3$ |
| density of water | $1000\ \text{kg/m}^3$ |
| density of steel | about $8000\ \text{kg/m}^3$ |
| atmospheric pressure | $10^{5}\ \text{Pa}$ |
| full sunlight on the ground | about $1000\ \text{W/m}^2$ |
| power a fit person can sustain | about 100 W |
| energy in petrol | about 45 MJ/kg |
| energy in a lithium-ion cell | about 0.7 MJ/kg |
| acceleration of free fall | about $10\ \text{m/s}^2$ |

### Worked example: can a house roof run a car?

Estimate how far an electric car could drive each day on the output of solar panels on one house roof.

Break it into factors.

- Usable roof area: a house is about 8 m by 10 m and half the roof faces the Sun, so about $20\ \text{m}^2$ of panel.
- Full sunlight delivers about $1000\ \text{W/m}^2$, and panels convert about 20% of it: $20 \times 1000 \times 0.2 = 4000\ \text{W}$ at midday in summer.
- The Sun is low or hidden most of the time. Averaged over a year in a temperate country, a panel gives the equivalent of about 3 hours of full output per day.
- Daily energy: $4\ \text{kW} \times 3\ \text{h} = 12\ \text{kW h}$.
- An electric car travels about 6 km per kWh.

$$\text{distance} \approx 12\ \text{kW h} \times 6\ \frac{\text{km}}{\text{kW h}} \approx 70\ \text{km per day}$$

A typical daily commute is 30 to 50 km, so the answer is "yes, on average". The estimate also shows what matters most. The largest uncertainty is the sunshine: a cloudy winter week gives a small fraction of the average, so the design problem is storage, not panel area. That conclusion came from five rough numbers. Sizing a real array is covered in [[energy/solar-pv]].

> [!try] Estimate, then measure
> Estimate the mass of air in the room you are in. Guess the room's length, width and height in metres, multiply to get the volume, and multiply by $1.2\ \text{kg/m}^3$. Most people are surprised: a classroom holds more than 200 kg of air, heavier than everyone sitting in it.

## Going deeper

### The Buckingham pi theorem

The reduction from five variables to two groups is an example of a general result, the **Buckingham pi theorem**:

> [!def] Buckingham pi theorem
> If a physical law relates $n$ quantities that are built from $k$ independent base dimensions, it can be rewritten as a relation between $n - k$ independent dimensionless groups, written $\Pi_1, \Pi_2, \dots$

The recipe is:

1. List every quantity the result could depend on. This is the step that needs physical judgement. Leave one out and the answer will be wrong, and nothing in the mathematics will warn you.
2. Write the dimension of each. Count $n$ and $k$.
3. Choose $k$ "repeating" quantities that between them contain all the dimensions and cannot themselves form a dimensionless group. Density, a speed and a length are the usual choice in fluid problems.
4. Combine each remaining quantity with powers of the repeating ones to make it dimensionless. Solve for the powers exactly as in the pendulum example.

For flow in a pipe, the pressure drop per unit length $\Delta p/\ell$ depends on $\rho$, $v$, the diameter $D$ and $\mu$: five quantities, three dimensions, two groups. They come out as $\dfrac{(\Delta p/\ell)\,D}{\tfrac12\rho v^{2}}$, called the friction factor, and the Reynolds number again. Every pipe-flow chart used to size pumps is a plot of one against the other.

### Worked example: the power needed to hover

A quadcopter of mass 0.60 kg hovers on four 5 inch propellers (each of diameter 0.127 m) in air of density $1.225\ \text{kg/m}^3$. (a) Assume the power $P$ needed to hover depends only on the thrust $T$, the air density $\rho$ and the total area $A$ swept by the propellers. Find the form of the law. (b) A fuller theory gives the missing constant as $1/\sqrt{2}$. Find the ideal hover power. (c) Real propellers reach about 60% of this ideal and the motors and speed controllers are about 80% efficient. Estimate the electrical power and the hover time on the 22.2 W h pack from the first worked example, using 80% of its energy.

(a) Four quantities, three dimensions: $n - k = 1$ group, so there is a single power-product law $P = C\,T^{a}\rho^{b}A^{c}$. Dimensions: $[P] = \text{M L}^{2}\text{T}^{-3}$, $[T] = \text{M L T}^{-2}$, $[\rho] = \text{M L}^{-3}$, $[A] = \text{L}^{2}$.

- T: $-3 = -2a$, so $a = \tfrac32$
- M: $1 = a + b$, so $b = -\tfrac12$
- L: $2 = a - 3b + 2c = \tfrac32 + \tfrac32 + 2c$, so $c = -\tfrac12$

$$P = C\,\frac{T^{3/2}}{\sqrt{\rho A}}$$

(b) With $C = 1/\sqrt2$ the law is $P = T^{3/2}/\sqrt{2\rho A}$. In a hover the thrust equals the weight:

$$T = 0.60 \times 9.81 = 5.886\ \text{N}$$

$$A = 4 \times \frac{\pi \times 0.127^{2}}{4} = 0.050\,67\ \text{m}^2$$

$$P = \frac{5.886^{1.5}}{\sqrt{2 \times 1.225 \times 0.050\,67}} = \frac{14.28}{0.3523} = 40.5\ \text{W}$$

(c) Divide by each efficiency to work back to the battery:

$$P_{\text{elec}} = \frac{40.5}{0.60 \times 0.80} = 84.4\ \text{W}$$

$$t = \frac{0.8 \times 22.2\ \text{W h}}{84.4\ \text{W}} = 0.210\ \text{h} \approx 12.6\ \text{min}$$

This agrees with the 85 W assumed in the first example. Now read the law as a designer. Power rises as $T^{3/2}$: a drone 30% heavier needs $1.3^{1.5} = 1.48$ times the power, 48% more. Power falls as $1/\sqrt{A}$: doubling the propeller area cuts hover power by 29%. Heavy drones with small propellers have short flights, and dimensions alone told us so. The full derivation is in [[aerospace/propulsion]].

### Uncertainty with calculus

The propagation rules in this lesson are special cases of one formula. If a result $f$ depends on measured quantities $x_1, x_2, \dots$ with small independent uncertainties, then

$$\delta f = \sqrt{\left(\frac{\partial f}{\partial x_1}\,\delta x_1\right)^{2} + \left(\frac{\partial f}{\partial x_2}\,\delta x_2\right)^{2} + \dots}$$

The symbol $\partial f/\partial x_1$ is a **partial derivative**: the rate at which $f$ changes when $x_1$ changes and everything else is held fixed. It measures how sensitive the result is to that input. You will learn to calculate these in [[foundations/derivatives]]. The formula handles any function, including ones such as $\sin\theta$ or $e^{-t/\tau}$ where the simple rules do not apply.

### What dimensional analysis cannot do

It cannot find pure numbers such as $2\pi$ or $1/\sqrt2$. It cannot find the shape of a function such as $C_D = f(Re)$: that needs experiment or theory. And it cannot tell you that you forgot a variable. If the surface of the sphere is rough, roughness height joins the list and a third group appears. The method organises knowledge about a problem. It is not a substitute for that knowledge.

## Explore it

```lab
title: One curve for every sphere
intro: Choose a fluid and a ball, then watch the Reynolds number set the drag coefficient. The model is good up to a Reynolds number of about 300 000, below the drag crisis.
var v = 9 | 0.1..30 step 0.1 | Speed | m/s
var D = 40 | 2..200 step 1 | Ball diameter | mm
var rho = 1.2 | 1..1000 step 0.1 | Fluid density | kg/m³
var mu = 18 | 10..2000 step 1 | Fluid viscosity | µPa·s
out Re = rho*v*(D/1000)/(mu*1e-6) | Reynolds number |
out CD = 24/Re*(1+0.15*Re^0.687)+0.42/(1+42500/Re^1.16) | Drag coefficient |
out F = 0.5*rho*v^2*pi*(D/1000)^2/4*CD | Drag force | N
plot F vs v | Drag force against speed
line Wt = 0.0265 | Weight of a table-tennis ball
try: The starting values are a 40 mm table-tennis ball in air (density 1.2, viscosity 18). Find the speed where drag equals its weight: that is its terminal speed. Note the Reynolds number and drag coefficient. Now change to water (density 1000, viscosity 1000) and predict the speed that gives the same Reynolds number before you find it. Is the drag coefficient the same? Is the force? Explain both answers using the two dimensionless groups.
```

## Formulas to know

- $[F] = \text{M L T}^{-2}$ :: the dimension of force; build other dimensions from the defining equation of each quantity
- $E = QV$ :: energy stored in a battery from its charge and voltage; in amp-hours and volts this gives watt-hours
- $1\ \text{kW h} = 3.6 \times 10^{6}\ \text{J}$ :: the conversion between the energy unit on bills and the SI unit
- $Re = \dfrac{\rho v D}{\mu} = \dfrac{vD}{\nu}$ :: Reynolds number, the dimensionless group that sets the pattern of a flow
- $C_D = \dfrac{F}{\tfrac12 \rho v^{2} A}$ :: drag coefficient, drag force made dimensionless
- $n - k$ :: number of independent dimensionless groups for $n$ quantities built from $k$ base dimensions (Buckingham pi theorem)
- $\dfrac{\delta z}{z} = \sqrt{\left(\dfrac{\delta x}{x}\right)^{2} + \left(\dfrac{\delta y}{y}\right)^{2}}$ :: relative uncertainty of a product or quotient of independent measurements
- $\dfrac{\delta z}{z} = |n|\,\dfrac{\delta x}{x}$ :: relative uncertainty of a power $z = x^{n}$
- $\delta \bar{x} = \dfrac{s}{\sqrt{N}}$ :: uncertainty of the mean of $N$ readings with scatter $s$
- $T = C_T\,\rho\,n^{2}D^{4}$ :: propeller thrust, found by dimensional analysis

## Watch out

- A prefix inside a power is raised to that power: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$ and $1\ \text{cm}^3 = 10^{-6}\ \text{m}^3$.
- A milliamp-hour is charge, not energy. Multiply by the voltage to get energy.
- Formulas with angular speed need rad/s. Convert rpm with $2\pi/60$ before using $v = \omega r$ or $P = \tau\omega$.
- Correct dimensions do not prove a formula. They cannot detect a missing $\tfrac12$ or $2\pi$.
- For products and quotients add relative uncertainties, not absolute ones. For sums and differences add absolute ones.
- Do not round in the middle of a calculation. Carry guard digits and round the final answer to match the data.
- Temperatures in formulas such as the gas law must be in kelvin. A rise from 10 °C to 20 °C is not a doubling.

## Check yourself

1. [mcq] Which of these is an SI base unit?
   - ( ) newton
   - ( ) joule
   - (x) kelvin
   - ( ) volt
   > The seven base units are the second, metre, kilogram, ampere, kelvin, mole and candela. The newton, joule and volt are derived units.
2. [mcq] What are the dimensions of pressure?
   - ( ) $\text{M L T}^{-2}$
   - (x) $\text{M L}^{-1}\text{T}^{-2}$
   - ( ) $\text{M L}^{2}\text{T}^{-2}$
   - ( ) $\text{M L}^{-2}\text{T}^{-1}$
   > Pressure is force per area: $\text{M L T}^{-2} \div \text{L}^{2} = \text{M L}^{-1}\text{T}^{-2}$. The first option is force and the third is energy.
3. [mcq] The speed $c$ of a wave on a stretched string depends on the tension $F$ (a force) and the mass per unit length $m'$ (in kg/m). Which formula could be correct?
   - ( ) $c = F/m'$
   - ( ) $c = \sqrt{m'/F}$
   - (x) $c = \sqrt{F/m'}$
   - ( ) $c = F m'$
   > $[F/m'] = \text{M L T}^{-2} \div \text{M L}^{-1} = \text{L}^{2}\text{T}^{-2}$, and its square root is a speed. The others do not have the dimensions $\text{L T}^{-1}$.
4. [mcq] How many significant figures are in the measurement 0.004 50 m?
   - ( ) two
   - (x) three
   - ( ) five
   - ( ) six
   > Leading zeros only place the decimal point. The digits 4, 5 and the trailing 0 are significant.
5. [mcq] In the capacitor equation $V = V_0 e^{-t/RC}$, what must be true of the product $RC$?
   - ( ) It is dimensionless
   - (x) It has the dimension of time
   - ( ) It has the dimension of voltage
   - ( ) It has the dimension of 1/time
   > The argument of an exponential must be dimensionless, so $t/RC$ has no dimension and $RC$ must be a time. It is called the time constant.
6. [mcq] The power in a resistor is $P = I^{2}R$. The current is known to 2% and the resistance to 1%. What is the worst-case percentage uncertainty in the power?
   - ( ) 3%
   - ( ) 4%
   - (x) 5%
   - ( ) 2%
   > The current is squared, so it contributes $2 \times 2 = 4\%$. Adding the 1% from the resistance gives 5%.
7. [mcq] The drag force on a sphere depends on fluid density, speed, diameter and viscosity. How many independent dimensionless groups describe the problem?
   - ( ) one
   - (x) two
   - ( ) three
   - ( ) five
   > There are $n = 5$ quantities (including the force) and $k = 3$ dimensions, so $n - k = 2$ groups: the drag coefficient and the Reynolds number.
8. [mcq] A student measures $g = 9.79 \pm 0.03\ \text{m/s}^2$. The accepted local value is $9.81\ \text{m/s}^2$. What is the best conclusion?
   - ( ) The experiment is wrong because 9.79 is not 9.81
   - (x) The result agrees with the accepted value within its uncertainty
   - ( ) The uncertainty should be reduced to zero by more careful rounding
   - ( ) The accepted value must be wrong
   > The range 9.76 to 9.82 includes 9.81, so the measurement is consistent with the accepted value.
9. [num] A phone battery is rated 5000 mAh at 3.7 V. How much energy does it store? Answer in kJ.
   = 66.6 ± 0.5 kJ | calc: 5*3.7*3600/1000
   > $E = 5\ \text{A h} \times 3.7\ \text{V} = 18.5\ \text{W h}$. Multiply by 3600 s/h: $66\,600\ \text{J} = 66.6\ \text{kJ}$.
10. [num] A tyre gauge reads 32 psi. Using $1\ \text{lbf} = 4.448\ \text{N}$ and $1\ \text{in} = 25.4\ \text{mm}$, convert this to kPa.
   = 221 ± 2 kPa | calc: 32*4.448/0.0254^2/1000
   > $32\ \dfrac{\text{lbf}}{\text{in}^2} \times \dfrac{4.448\ \text{N}}{1\ \text{lbf}} \times \dfrac{1\ \text{in}^2}{(0.0254\ \text{m})^2} = 220\,600\ \text{Pa} \approx 221\ \text{kPa}$. The inch is squared, so its conversion factor is squared too.
11. [num] A 3D-printed cube has sides of 20.0 mm and a mass of 9.92 g. Find its density in $\text{kg/m}^3$.
   = 1240 ± 10 kg/m³ | calc: 9.92e-3/0.02^3
   > Volume $= 0.0200^{3} = 8.00 \times 10^{-6}\ \text{m}^3$. Density $= 9.92 \times 10^{-3} \div 8.00 \times 10^{-6} = 1240\ \text{kg/m}^3$, typical for PLA plastic.
12. [num] A model aircraft wing has a chord (front-to-back length) of 0.20 m and flies at 15 m/s. The kinematic viscosity of air is $1.5 \times 10^{-5}\ \text{m}^2\text{/s}$. Find the Reynolds number based on the chord.
   = 200000 ± 2000 | calc: 15*0.2/1.5e-5
   > $Re = vD/\nu = 15 \times 0.20 \div 1.5 \times 10^{-5} = 2.0 \times 10^{5}$.
13. [num] A pendulum has a period of 2.00 s on Earth. Gravity on the Moon is one sixth of Earth's. Find the period of the same pendulum on the Moon, in seconds.
   = 4.90 ± 0.05 s | calc: 2*sqrt(6)
   > $t_p = C\sqrt{\ell/g}$, so the period scales as $1/\sqrt{g}$. Dividing $g$ by 6 multiplies the period by $\sqrt6 = 2.449$: $2.00 \times 2.449 = 4.90\ \text{s}$.
14. [num] A 5 inch propeller gives 3.9 N of thrust at 20 000 rpm. Using $T = C_T \rho n^{2} D^{4}$ with the same $C_T$, find the thrust of a 7 inch propeller of the same shape at 14 000 rpm. Answer in newtons.
   = 7.34 ± 0.1 N | calc: 3.9*(7/5)^4*(14000/20000)^2
   > Take ratios so that $C_T$ and $\rho$ cancel: $T_2/T_1 = (n_2/n_1)^{2}(D_2/D_1)^{4} = 0.7^{2} \times 1.4^{4} = 0.49 \times 3.842 = 1.882$. So $T_2 = 3.9 \times 1.882 = 7.34\ \text{N}$. The larger, slower propeller gives nearly twice the thrust.
15. [num] A resistance is found from $R = V/I$ with $V = 5.02 \pm 0.05\ \text{V}$ and $I = 0.251 \pm 0.004\ \text{A}$. The errors are independent. Find the absolute uncertainty in $R$, in ohms, by adding in quadrature.
   = 0.38 ± 0.02 Ω | calc: (5.02/0.251)*sqrt((0.05/5.02)^2+(0.004/0.251)^2)
   > $R = 20.0\ \Omega$. Relative uncertainties are $0.05/5.02 = 1.00\%$ and $0.004/0.251 = 1.59\%$. In quadrature: $\sqrt{1.00^{2} + 1.59^{2}} = 1.88\%$. Then $\delta R = 0.0188 \times 20.0 = 0.38\ \Omega$.
16. [num] The stopping distance of a go-kart is $d = v^{2}/(2\mu g)$, where $\mu$ is the friction coefficient. The speed is known to 4% and $\mu$ to 10%, independently, and $g$ is known exactly. Find the percentage uncertainty in $d$ by adding in quadrature.
   = 12.8 ± 0.2 % | calc: sqrt((2*4)^2+10^2)
   > The speed is squared, so it contributes $2 \times 4 = 8\%$. The friction coefficient contributes 10%. In quadrature: $\sqrt{8^{2} + 10^{2}} = 12.8\%$.
17. [num] Use G. I. Taylor's formula $E = \rho R^{5}/t^{2}$ (taking the constant as 1) with $\rho = 1.2\ \text{kg/m}^3$, fireball radius $R = 140\ \text{m}$ and $t = 0.025\ \text{s}$. Give the energy in kilotons of TNT, where 1 kiloton is $4.184 \times 10^{12}\ \text{J}$.
   = 24.7 ± 0.5 kt | calc: 1.2*140^5/0.025^2/4.184e12
   > $R^{5} = 5.378 \times 10^{10}\ \text{m}^5$ and $t^{2} = 6.25 \times 10^{-4}\ \text{s}^2$, so $E = 1.2 \times 5.378 \times 10^{10} \div 6.25 \times 10^{-4} = 1.03 \times 10^{14}\ \text{J}$. Dividing by $4.184 \times 10^{12}$ gives about 25 kilotons, the right order of magnitude from a single photograph.
18. [num] A town has 20 000 homes that each use 10 kWh of electricity per day. Solar panels give $200\ \text{W/m}^2$ in full sun, and over a year they average 12% of that. Estimate the panel area needed to supply the town's average demand. Answer in hectares (1 hectare is $10\,000\ \text{m}^2$).
   = 34.7 ± 0.5 ha | calc: 20000*10/24*1000/(200*0.12)/10000
   > Daily energy is $200\,000\ \text{kW h}$, an average power of $200\,000 \div 24 = 8333\ \text{kW}$. Each square metre averages $200 \times 0.12 = 24\ \text{W}$. Area $= 8.333 \times 10^{6} \div 24 = 347\,000\ \text{m}^2 = 34.7$ hectares, a square about 590 m on a side.
19. [num] A one-third scale model of an underwater glider is tested in a wind tunnel. The full-size glider is 1.8 m long and travels at 0.50 m/s in sea water of kinematic viscosity $1.0 \times 10^{-6}\ \text{m}^2\text{/s}$. Air has kinematic viscosity $1.5 \times 10^{-5}\ \text{m}^2\text{/s}$. What tunnel speed, in m/s, matches the Reynolds number?
   = 22.5 ± 0.2 m/s | calc: 0.5*1.8/1e-6*1.5e-5/0.6
   > Full scale: $Re = 0.50 \times 1.8 \div 1.0 \times 10^{-6} = 9.0 \times 10^{5}$. The model is 0.60 m long, so $v = Re\,\nu/D = 9.0 \times 10^{5} \times 1.5 \times 10^{-5} \div 0.60 = 22.5\ \text{m/s}$. The model is smaller and air is "thinner" in kinematic terms, so the speed must rise by $3 \times 15 = 45$ times.
20. [num] In the test of question 19 the drag on the model in air is 0.90 N. The densities are $1.2\ \text{kg/m}^3$ for air and $1000\ \text{kg/m}^3$ for water. Find the drag on the full-size glider in water, in newtons.
   = 3.33 ± 0.05 N | calc: 0.9*(1000*0.5^2*1.8^2)/(1.2*22.5^2*0.6^2)
   > Equal Reynolds numbers give equal drag coefficients, so $F \propto \rho v^{2} D^{2}$. $F_{\text{full}}/F_{\text{model}} = \dfrac{1000 \times 0.50^{2} \times 1.8^{2}}{1.2 \times 22.5^{2} \times 0.60^{2}} = \dfrac{810}{218.7} = 3.70$. So $F = 3.70 \times 0.90 = 3.33\ \text{N}$.
21. [num] A quadcopter of mass 2.0 kg uses four 10 inch propellers (diameter 0.254 m each). Using $P = T^{3/2}/\sqrt{2\rho A}$ with $\rho = 1.225\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$, find the ideal hover power in watts.
   = 123 ± 2 W | calc: (2*9.81)^1.5/sqrt(2*1.225*4*pi*0.127^2)
   > $T = 19.62\ \text{N}$ and $A = 4 \times \pi \times 0.127^{2} = 0.2027\ \text{m}^2$. $T^{1.5} = 86.9$ and $\sqrt{2 \times 1.225 \times 0.2027} = 0.7047$. $P = 86.9 \div 0.7047 = 123\ \text{W}$. Compare the worked example: more than three times the mass for three times the power, because the propeller area is four times larger.
22. [num] Young's modulus of a strip is found from a bending test using $E = \dfrac{4FL^{3}}{\delta\, b\, h^{3}}$. The measurements are $F = 5.00\ \text{N} \pm 1\%$, $L = 400\ \text{mm} \pm 0.25\%$, $\delta = 34.0 \pm 0.5\ \text{mm}$, $b = 20.0\ \text{mm} \pm 0.5\%$ and $h = 3.00\ \text{mm} \pm 1\%$, all independent. Find the absolute uncertainty in $E$ in GPa, adding in quadrature.
   = 2.5 ± 0.1 GPa | calc: 4*5*0.4^3/(0.034*0.02*0.003^3)/1e9*sqrt(1^2+(3*0.25)^2+(0.5/34*100)^2+0.5^2+(3*1)^2)/100
   > Best estimate: $E = \dfrac{4 \times 5.00 \times 0.400^{3}}{0.0340 \times 0.0200 \times 0.00300^{3}} = 6.97 \times 10^{10}\ \text{Pa} = 69.7\ \text{GPa}$. Relative uncertainties: $F$ 1%, $L^{3}$ gives $3 \times 0.25 = 0.75\%$, $\delta$ gives $0.5/34.0 = 1.47\%$, $b$ 0.5%, $h^{3}$ gives $3 \times 1 = 3\%$. In quadrature: $\sqrt{1^{2} + 0.75^{2} + 1.47^{2} + 0.5^{2} + 3^{2}} = 3.60\%$. So $\delta E = 0.0360 \times 69.7 = 2.5\ \text{GPa}$. The thickness dominates because it is cubed.
23. [open] The speed $c$ of waves on deep water might depend on the wavelength $\lambda$, the acceleration of free fall $g$ and the water density $\rho$. Use dimensional analysis to find the form of the law, and say what the method can and cannot tell you.
   > Write $c = C\lambda^{a}g^{b}\rho^{d}$. Dimensions: $\text{L T}^{-1} = \text{L}^{a}(\text{L T}^{-2})^{b}(\text{M L}^{-3})^{d}$. M: $d = 0$, so density cannot appear (nothing else contains mass to cancel it). T: $-1 = -2b$ so $b = \tfrac12$. L: $1 = a + b$ so $a = \tfrac12$. Hence $c = C\sqrt{g\lambda}$: long waves travel faster, and a wave four times as long travels twice as fast. The method cannot give the number $C$ (theory gives $1/\sqrt{2\pi}$), and it relies on the list of variables being complete: in shallow water the depth matters, and for tiny ripples surface tension matters.
24. [open] You must find the density of a batch of 3D-printed cylinders to within 2%. You have a balance reading to 0.01 g and calipers reading to 0.02 mm. The cylinders are about 10 mm in diameter, 30 mm long and 3 g in mass. Decide whether this is achievable, identify the measurement that limits you, and suggest one improvement.
   > Density is $\rho = 4m/(\pi d^{2}\ell)$. Relative uncertainties: mass $0.01/3 = 0.33\%$; diameter $0.02/10 = 0.2\%$, doubled because of $d^{2}$ to give 0.4%; length $0.02/30 = 0.07\%$. Worst case is about 0.8% and quadrature about 0.5%, so 2% is achievable from resolution alone. The diameter term is the largest because it is squared, with the mass close behind. A full answer also notes systematic effects that resolution does not capture: a printed cylinder is not perfectly round and has layer ridges, so the diameter should be measured at several places and averaged, or the volume found by displacement of water. Weighing several cylinders together reduces the relative uncertainty in mass.

## Key terms

- **Base unit**: one of the seven SI units (s, m, kg, A, K, mol, cd) from which all others are built.
- **Derived unit**: a unit formed as a product of powers of base units, such as the newton or the volt.
- **Dimension**: the kind of physical quantity, written in terms of M, L, T, I and Θ, independent of the unit chosen.
- **Dimensional homogeneity**: the requirement that every term in a physical equation has the same dimension.
- **Dimensionless group**: a combination of quantities whose dimensions cancel, such as the Reynolds number.
- **Reynolds number**: the group $\rho v D/\mu$ that sets the character of a flow.
- **Dynamic similarity**: the condition in which a model and the real thing share the same shape and the same dimensionless groups, so that results transfer between them.
- **Significant figures**: the digits of a number that carry real information about its precision.
- **Absolute uncertainty**: the range $\pm\delta x$ around a best estimate, in the same unit as the quantity.
- **Relative uncertainty**: the absolute uncertainty divided by the value, often given as a percentage.
- **Systematic error**: an error that shifts every reading in the same direction and is not reduced by averaging.
- **Quadrature**: combining independent uncertainties as the square root of the sum of their squares.
- **Fermi estimate**: a rough calculation built from simple factors, aiming to be right to within a factor of a few.
