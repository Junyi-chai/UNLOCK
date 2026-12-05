---
id: solar-pv
title: Solar photovoltaics: from sunlight to a sized system
stage: Renewable generation
minutes: 100
summary: Predict the sunlight reaching a tilted panel, read and model a cell's I-V curve, find its maximum power point, and size an array and battery for a real load.
real: Why a 100 W panel on a dull December day might give you 5 W, and how to design for it
keywords: solar panel, photovoltaic, pv, solar cell, irradiance, insolation, peak sun hours, tilt angle, which way should my panel face, how big a solar panel do I need, i-v curve, open-circuit voltage, short-circuit current, maximum power point, mppt, fill factor, panel not charging battery, battery runs out overnight, shading, bypass diode, charge controller, solar sizing, days of autonomy, panel gets hot, series and parallel panels, off-grid
builds: solar phone charger, solar bird feeder camera, off-grid weather station, solar garden light, solar car, solar boat, solar water pump, camper van power system, solar powered greenhouse fan, cubesat
prereq: energy-systems
---

## First look

A solar panel has no moving parts, burns nothing and can work for decades. It is also the most misunderstood component in hobby electronics. The number printed on the back, say 100 W, is the power it gives in a test laboratory under a bright artificial sun at 25 °C. On a roof at noon in June it may give 80 W. Lying flat under a grey December sky it may give 5 W. Connect it straight to the wrong load and it can give far less than it is able to, even in full sun.

This lesson explains each of those gaps and shows you how to design around them. You will calculate where the sun is and how much power lands on a tilted surface. You will model a solar cell as a current source beside a diode, derive its current-voltage curve and find the point of maximum power. Then you will size a panel and battery for a load that must keep running through winter nights. The method is the one used for a bird feeder camera and for a satellite.

## Sunlight as an energy resource

The Sun delivers radiation to the top of Earth's atmosphere at about 1361 W on every square metre facing it. This is the **solar constant**. **Irradiance**, symbol $G$, is the power of sunlight per unit area, in W/m². The atmosphere absorbs and scatters part of the beam, so less arrives at the ground.

How much less depends on how much air the light crosses. The **air mass** (AM) is the path length through the atmosphere divided by the path length when the Sun is directly overhead. If the Sun's **elevation**, its angle above the horizon, is $\alpha$, then to a good approximation for $\alpha$ above about 10°

$$\text{AM} = \frac{1}{\sin\alpha} .$$

Overhead Sun gives AM1. An elevation of 41.8° gives AM1.5, and this is the standard for testing panels. A widely used empirical fit for the direct beam on a clear day is

$$G_b = 1353 \times 0.7^{\,(\text{AM}^{0.678})}\ \text{W/m}^2 .$$

It gives about 950 W/m² at AM1 and about 850 W/m² at AM1.5. This is a fit to measurements, not a law, and haze or altitude change it.

Sunlight reaches a panel by three routes.

- **Direct (beam) radiation** comes straight from the Sun's disc. It casts sharp shadows.
- **Diffuse radiation** has been scattered by air and cloud and comes from the whole sky. On a clear day it is roughly 10 to 20% of the total. Under thick cloud it is all there is, typically 50 to 200 W/m².
- **Reflected radiation** comes off the ground. It matters on snow or beside water.

Panels are rated at **standard test conditions** (STC): an irradiance of 1000 W/m², the AM1.5 spectrum and a cell temperature of 25 °C. A panel's "watts peak" (Wp) is its output under exactly those conditions.

The energy arriving over a day is the **insolation**, $H = \int G\,dt$, in kWh/m² per day. Because the rating irradiance is exactly 1 kW/m², insolation in kWh/m² per day is numerically equal to the number of hours of 1000 W/m² sunshine that would deliver the same energy. Engineers call this number the **peak sun hours**. A day with 4.2 kWh/m² has 4.2 peak sun hours, however the energy was spread through the day.

```figure
caption: A clear day's irradiance (curve) and the rectangle of 1000 W/m² sunshine with the same area. Its width, 6.1 hours, is the day's peak sun hours.
<svg viewBox="0 0 720 360">
  <path d="M90 300 L112.5 274.9 L135 250.3 L157.5 226.5 L180 204 L202.5 183.1 L225 164.2 L247.5 147.7 L270 133.7 L292.5 122.6 L315 114.5 L337.5 109.6 L360 108 L382.5 109.6 L405 114.5 L427.5 122.6 L450 133.7 L472.5 147.7 L495 164.2 L517.5 183.1 L540 204 L562.5 226.5 L585 250.3 L607.5 274.9 L630 300 Z" fill="#2f6b54"/>
  <rect x="222.5" y="60" width="275" height="240" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="8 6"/>
  <polyline points="90.0 300.0 112.5 274.9 135.0 250.3 157.5 226.5 180.0 204.0 202.5 183.1 225.0 164.2 247.5 147.7 270.0 133.7 292.5 122.6 315.0 114.5 337.5 109.6 360.0 108.0 382.5 109.6 405.0 114.5 427.5 122.6 450.0 133.7 472.5 147.7 495.0 164.2 517.5 183.1 540.0 204.0 562.5 226.5 585.0 250.3 607.5 274.9 630.0 300.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="90" y1="300" x2="680" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Solar time (hours)</text>
  <text x="30" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 170)">Irradiance (W/m²)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">06</text>
  <text x="225" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">09</text>
  <text x="360" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">12</text>
  <text x="495" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <text x="630" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">18</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">500</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">1000</text>
  <text x="360" y="88" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">6.1 peak sun hours</text>
  <text x="360" y="200" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Real day, peak 800 W/m²</text>
  <text x="360" y="224" fill="#eef3e2" font-size="14" text-anchor="middle">area = 6.1 kWh/m²</text>
  <text x="514" y="80" fill="#f0a173" font-size="14">Same area</text>
</svg>
```

### Worked example: insolation on a clear day

On a clear day the irradiance on a panel rises and falls roughly as half a sine wave. Model it as $G(t) = G_\text{max}\sin(\pi t/T_d)$, where $T_d = 12\ \text{h}$ is the length of the day and $G_\text{max} = 800\ \text{W/m}^2$. Find the insolation and the peak sun hours.

$$H = \int_0^{T_d} G_\text{max}\sin\!\left(\frac{\pi t}{T_d}\right)dt = G_\text{max}\,\frac{T_d}{\pi}\Big[-\cos\frac{\pi t}{T_d}\Big]_0^{T_d} = \frac{2\,G_\text{max}\,T_d}{\pi}$$

$$H = \frac{2 \times 800 \times 12}{\pi} = 6110\ \text{Wh/m}^2 = 6.11\ \text{kWh/m}^2$$

That is 6.11 peak sun hours. The factor $2/\pi = 0.637$ is the average of a half sine wave: the mean irradiance through the daylight hours is only 64% of the noon value. The figure shows this result.

## Where is the Sun? Solar geometry

To know the irradiance on a panel you need the direction of the Sun. Three angles fix it.

**Declination**, $\delta$, is the latitude at which the Sun is directly overhead at noon. Earth's axis is tilted by 23.45°, so $\delta$ swings between $+23.45°$ at the June solstice and $-23.45°$ at the December solstice, passing through zero at the equinoxes. For day number $n$ of the year (1 January is $n = 1$),

$$\delta = 23.45°\,\sin\!\left(\frac{360°\,(284 + n)}{365}\right).$$

**Latitude**, $\phi$, is where you are, positive north of the equator.

**Hour angle**, $h$, is the time measured as an angle. Earth turns 360° in 24 hours, so $h = 15°$ for each hour away from **solar noon**, the moment the Sun is highest. It is negative in the morning.

Spherical trigonometry gives the Sun's elevation $\alpha$ at any moment:

$$\sin\alpha = \sin\phi\,\sin\delta + \cos\phi\,\cos\delta\,\cos h .$$

Two special cases do most of the work.

**At solar noon** $h = 0$, and the right-hand side becomes $\cos(\phi - \delta)$, so

$$\alpha_\text{noon} = 90° - \phi + \delta .$$

**At sunrise and sunset** $\alpha = 0$, so $\cos h_s = -\tan\phi\,\tan\delta$. The day lasts from $-h_s$ to $+h_s$, and since 15° is one hour,

$$\text{day length} = \frac{2h_s}{15°}\ \text{hours}, \qquad h_s = \arccos(-\tan\phi\,\tan\delta) .$$

### The cosine law for a tilted surface

A beam of irradiance $G_b$, measured on a surface facing the Sun squarely, falls on a panel whose normal makes an **angle of incidence** $\theta$ with the beam. A slice of beam with cross-section $A_\perp$ is spread over a panel area $A = A_\perp/\cos\theta$. The power is the same, so the irradiance on the panel is

$$G_\text{panel} = G_b\cos\theta \ (+\ \text{diffuse and reflected light}).$$

For a panel that faces the equator and is tilted at angle $\beta$ to the horizontal, tilting it by $\beta$ has the same effect as moving it $\beta$ degrees of latitude towards the equator. So

$$\cos\theta = \sin\delta\,\sin(\phi - \beta) + \cos\delta\,\cos(\phi - \beta)\,\cos h .$$

At solar noon this reduces to $\theta = \phi - \beta - \delta$, which is the same as $\theta = 90° - \alpha_\text{noon} - \beta$.

```figure
caption: A panel tilted at angle β with the Sun at elevation α. Only the component of the beam along the panel's normal counts, so the panel receives the beam irradiance times cos θ.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="as" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <line x1="60" y1="280" x2="680" y2="280" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="226.8" y1="151.4" x2="226.8" y2="280" stroke="#a9bfb2" stroke-width="3"/>
  <line x1="380" y1="280" x2="226.8" y2="151.4" stroke="#4f9a6e" stroke-width="12" stroke-linecap="round"/>
  <line x1="380" y1="280" x2="226.8" y2="151.4" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="636" cy="34" r="18" fill="#e4eeb2"/>
  <path class="flow" d="M606 41 L310 212" fill="none" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#as)"/>
  <line x1="303.4" y1="215.7" x2="384" y2="119.7" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <line x1="303.4" y1="215.7" x2="500" y2="215.7" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M348.4 162.1 A70 70 0 0 1 364 180.7" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <path d="M443.4 215.7 A140 140 0 0 0 424.6 145.7" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <path d="M330 280 A50 50 0 0 1 341.7 247.9" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <text x="370" y="160" fill="#f0a173" font-size="17" font-weight="600">θ</text>
  <text x="452" y="188" fill="#f0a173" font-size="17" font-weight="600">α</text>
  <text x="304" y="268" fill="#f0a173" font-size="17" font-weight="600">β</text>
  <text x="372" y="112" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Normal to panel</text>
  <text x="520" y="130" fill="#e4eeb2" font-size="15" font-weight="600">Direct beam</text>
  <text x="96" y="206" fill="#eef3e2" font-size="15" font-weight="600">Panel, tilt β</text>
  <text x="520" y="302" fill="#a9bfb2" font-size="14">Horizontal ground</text>
  <text x="60" y="326" fill="#a9bfb2" font-size="14">At solar noon: θ = 90° − α − β</text>
</svg>
```

### Worked example: December and June at latitude 52° N

A site is at latitude 52° N. For the December and June solstices, find the Sun's noon elevation, the clear-sky beam irradiance, and the beam irradiance on (a) a horizontal surface and (b) a south-facing panel tilted at 60°. Also find the day length.

**December**, $\delta = -23.45°$.

$\alpha_\text{noon} = 90 - 52 - 23.45 = 14.55°$. Air mass $= 1/\sin 14.55° = 3.98$.

$G_b = 1353 \times 0.7^{(3.98^{0.678})} = 545\ \text{W/m}^2$.

Horizontal ($\beta = 0$, so $\theta = 90° - \alpha$): $545 \times \sin 14.55° = 137\ \text{W/m}^2$.

Tilted 60°: $\theta = 90 - 14.55 - 60 = 15.45°$, and $545 \times \cos 15.45° = 525\ \text{W/m}^2$.

Day length: $h_s = \arccos(-\tan 52° \times \tan(-23.45°)) = 56.3°$, so the day lasts $2 \times 56.3/15 = 7.5\ \text{h}$.

**June**, $\delta = +23.45°$.

$\alpha_\text{noon} = 61.45°$, air mass 1.14, $G_b = 917\ \text{W/m}^2$.

Horizontal: $917 \times \sin 61.45° = 805\ \text{W/m}^2$. Tilted 60°: $\theta = -31.45°$, giving $917 \times \cos 31.45° = 782\ \text{W/m}^2$. Day length 16.5 h.

In December the steep tilt nearly quadruples the noon beam irradiance, from 137 to 525 W/m². In June it costs 3%. A panel that must work all winter should be tilted steeply. Add the short day and the cloud of a northern winter, and December's insolation can be a tenth of June's. A system that must run all year is sized for the worst month.

> [!key] Choosing a tilt
> Face the panel towards the equator. A tilt equal to the latitude maximises the yearly total. A tilt about 15° steeper than the latitude favours winter, which is what an off-grid system needs. At noon the beam is square to the panel when $\beta = \phi - \delta$.

> [!real] A race across Australia on the power of a hairdryer
> The World Solar Challenge runs about 3000 km from Darwin to Adelaide. The rules limit the area of solar cells to a few square metres, so a car collects roughly 1 kW in good sun, about the power of a small hairdryer. The winning cars average highway speeds on that budget. They manage it with very low drag, low mass and careful energy accounts: the team's strategists use exactly the solar geometry in this section to predict the irradiance along the route hour by hour.

## Inside the cell: a current source beside a diode

A silicon solar cell is a large, flat pn junction (see [[electrical/semiconductors]]). A photon with enough energy frees an electron from its bond, leaving a hole. The electric field built into the junction pushes the electron one way and the hole the other before they can recombine. This flow of charge is the **photocurrent**, $I_L$. It is proportional to the rate at which useful photons arrive, so

$$I_L \propto G .$$

Double the irradiance and the photocurrent doubles. A solar cell is therefore best thought of as a *current source* set by the light.

The same junction is also a diode. When a voltage $V$ appears across the cell, the diode is forward biased and conducts some of the photocurrent straight back through the junction. The diode current follows the Shockley equation, so the current delivered to the outside circuit is

$$I = I_L - I_0\left[\exp\!\left(\frac{V}{nV_T}\right) - 1\right].$$

Here $I_0$ is the diode's **saturation current** (tiny, of order $10^{-10}$ A for a good cell), $n$ is the **ideality factor** (between 1 and 2, and 1 for an ideal junction), and $V_T$ is the **thermal voltage**

$$V_T = \frac{kT}{q},$$

with $k = 1.381\times10^{-23}\ \text{J/K}$ (Boltzmann's constant), $T$ the absolute temperature and $q = 1.602\times10^{-19}\ \text{C}$ (the electron charge). At 25 °C, $V_T = 25.7\ \text{mV}$.

Two points on this curve are easy to measure with a multimeter.

**Short circuit**, $V = 0$. The exponential term vanishes and $I = I_L$. The **short-circuit current** $I_{sc}$ equals the photocurrent.

**Open circuit**, $I = 0$. All the photocurrent flows through the diode. Setting $I = 0$ and solving for the voltage gives the **open-circuit voltage**

$$V_{oc} = nV_T\,\ln\!\left(\frac{I_L}{I_0} + 1\right).$$

At both of these points the power $P = VI$ is zero. All the useful operation lies between them.

### Worked example: open-circuit voltage of a silicon cell

A 156 mm square silicon cell has $I_L = 9.0\ \text{A}$ at 1000 W/m², $I_0 = 1.5\times10^{-10}\ \text{A}$ and $n = 1$. Find $V_{oc}$ at 25 °C. Then find $V_{oc}$ when the irradiance falls to 200 W/m².

$$V_{oc} = 0.02569 \times \ln\!\left(\frac{9.0}{1.5\times10^{-10}} + 1\right) = 0.02569 \times \ln(6.0\times10^{10}) = 0.02569 \times 24.82 = 0.638\ \text{V}$$

At 200 W/m² the photocurrent is $0.2 \times 9.0 = 1.8\ \text{A}$:

$$V_{oc} = 0.02569 \times \ln(1.2\times10^{10}) = 0.596\ \text{V}$$

The light fell by a factor of five. The current fell by a factor of five, but the voltage fell by only $V_T\ln 5 = 41\ \text{mV}$, about 6%. Current follows the light in proportion. Voltage follows it only logarithmically. A single silicon cell gives about 0.6 V in almost any light, which is why cells are always wired in series.

> [!real] The first solar-powered satellite
> Vanguard 1, launched by the United States in March 1958, was the first satellite to carry solar cells. Its chemical battery ran down within a few months. The solar-powered transmitter kept working until 1964. Six small silicon cells delivering about a watt between them settled the question of how spacecraft should be powered, and almost every satellite since has used photovoltaics. Space was the first market that would pay for solar cells, and it funded their early development.

## The maximum power point

Between short circuit and open circuit the power $P = VI$ rises, peaks and falls. The peak is the **maximum power point** (MPP), with voltage $V_{mp}$ and current $I_{mp}$.

To find it, differentiate $P = VI$ with respect to $V$ and set the result to zero:

$$\frac{dP}{dV} = I + V\frac{dI}{dV} = 0 \quad\Rightarrow\quad \frac{dI}{dV} = -\frac{I}{V} .$$

This has a geometric meaning. A straight line from the origin to the operating point has slope $I/V$. At the MPP the curve's own slope is equal and opposite to it.

Now use the cell equation. Write $a = nV_T$ to keep the algebra short. Then $dI/dV = -(I_0/a)\,e^{V/a}$, and the condition becomes

$$I_L - I_0\left(e^{V/a} - 1\right) - \frac{V}{a}\,I_0\,e^{V/a} = 0 \quad\Rightarrow\quad I_0\,e^{V/a}\left(1 + \frac{V}{a}\right) = I_L + I_0 .$$

From the open-circuit result, $I_L + I_0 = I_0\,e^{V_{oc}/a}$. Substituting and taking logarithms,

$$V_{mp} = V_{oc} - a\,\ln\!\left(1 + \frac{V_{mp}}{a}\right).$$

The unknown appears on both sides, so there is no neat closed form. The equation is solved by **iteration**: guess $V_{mp} = V_{oc}$, put the guess into the right-hand side, and repeat with each new value. It settles in three or four steps.

The **fill factor** says how close the curve comes to the ideal rectangle of sides $V_{oc}$ and $I_{sc}$:

$$\text{FF} = \frac{V_{mp}\,I_{mp}}{V_{oc}\,I_{sc}} .$$

Good silicon cells have a fill factor of about 0.75 to 0.83. The cell's **efficiency** is its maximum electrical power divided by the light power falling on its area $A$:

$$\eta = \frac{V_{mp}\,I_{mp}}{G\,A} = \frac{\text{FF}\;V_{oc}\,I_{sc}}{G\,A} .$$

```figure
caption: Current (pale) and power (lime) against voltage for a 36-cell module. Power is the area of the rectangle under the operating point, and it is largest at the knee of the curve.
<svg viewBox="0 0 720 360">
  <rect x="90" y="97" width="428.5" height="203" fill="#2f6b54" opacity="0.7"/>
  <line x1="90" y1="300" x2="650" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="650" y1="300" x2="650" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="518.5" y1="97" x2="518.5" y2="300" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 6"/>
  <polyline points="90.0 84.0 124.5 84.0 159.0 84.0 193.5 84.0 228.0 84.0 262.5 84.0 297.0 84.0 331.5 84.0 366.0 84.1 400.5 84.2 435.0 84.6 446.5 85.0 458.0 85.5 469.5 86.2 481.0 87.4 492.5 89.1 504.0 91.8 515.5 95.8 527.0 101.8 538.5 111.0 550.0 124.9 561.5 146.0 573.0 178.0 584.5 226.5 590.3 259.4 596.0 300.0" fill="none" stroke="#eef3e2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="90.0 300.0 124.5 284.9 159.0 269.8 193.5 254.6 228.0 239.5 262.5 224.4 297.0 209.3 331.5 194.2 366.0 179.1 400.5 164.0 435.0 149.2 446.5 144.5 458.0 139.8 469.5 135.4 481.0 131.3 492.5 127.8 504.0 125.1 515.5 123.7 527.0 124.3 538.5 128.0 550.0 136.6 561.5 152.7 573.0 180.5 584.5 226.3 590.3 258.8 596.0 300.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="518.5" cy="97" r="6" fill="#f0a173"/>
  <circle cx="518.5" cy="123.6" r="6" fill="#f0a173"/>
  <text x="370" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Voltage (V)</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Current (A)</text>
  <text x="702" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(90 702 170)">Power (W)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="205" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="320" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="435" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <text x="550" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">20</text>
  <text x="78" y="233" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="78" y="161" fill="#a9bfb2" font-size="13" text-anchor="end">4</text>
  <text x="78" y="89" fill="#a9bfb2" font-size="13" text-anchor="end">6</text>
  <text x="660" y="305" fill="#a9bfb2" font-size="13">0</text>
  <text x="660" y="221" fill="#a9bfb2" font-size="13">50</text>
  <text x="660" y="137" fill="#a9bfb2" font-size="13">100</text>
  <text x="660" y="53" fill="#a9bfb2" font-size="13">150</text>
  <text x="102" y="66" fill="#eef3e2" font-size="15" font-weight="600">Isc = 6.0 A</text>
  <text x="560" y="66" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">MPP: 18.6 V, 5.64 A, 105 W</text>
  <text x="604" y="284" fill="#eef3e2" font-size="14">Voc</text>
  <text x="300" y="262" fill="#e4eeb2" font-size="15" font-weight="600">Power curve</text>
  <text x="150" y="150" fill="#eef3e2" font-size="14">Rectangle area = power</text>
</svg>
```

### Worked example: finding the maximum power point

For the cell of the previous example ($I_L = 9.0\ \text{A}$, $I_0 = 1.5\times10^{-10}\ \text{A}$, $a = 0.02569\ \text{V}$, $V_{oc} = 0.6376\ \text{V}$), find the maximum power point, the fill factor and the efficiency at 1000 W/m².

Iterate $V \leftarrow V_{oc} - a\ln(1 + V/a)$, starting from $V = V_{oc}$:

| Step | $V$ put in (V) | $V$ out (V) |
|---|---|---|
| 1 | 0.6376 | 0.5541 |
| 2 | 0.5541 | 0.5576 |
| 3 | 0.5576 | 0.5574 |
| 4 | 0.5574 | 0.5574 |

So $V_{mp} = 0.557\ \text{V}$. The current there is

$$I_{mp} = 9.0 - 1.5\times10^{-10}\left(e^{0.5574/0.02569} - 1\right) = 9.0 - 0.397 = 8.60\ \text{A}.$$

$P_{mp} = 0.5574 \times 8.603 = 4.80\ \text{W}$.

$$\text{FF} = \frac{4.80}{0.6376 \times 9.0} = 0.836$$

The cell's area is $0.156^{2} = 0.02434\ \text{m}^2$, so the light power is 24.3 W and

$$\eta = \frac{4.80}{24.3} = 0.197 .$$

About 20% of the sunlight becomes electricity. Note how flat the top of the power curve is and how steep the far side: at the MPP the cell delivers 95.6% of its short-circuit current at 87% of its open-circuit voltage. Real cells have a slightly lower fill factor because of internal resistance, which the last section covers.

## Meeting the load: where does the panel actually operate?

A panel does not choose its own operating point. The load does. The operating point is where the panel's I-V curve crosses the load's own I-V line.

- A **resistor** $R$ has the line $I = V/R$. The crossing is at the MPP only if $R = V_{mp}/I_{mp}$. A smaller resistance pulls the panel down towards short circuit. A larger one pushes it towards open circuit.
- A **battery** holds the voltage almost fixed. A panel connected to a battery through a simple switch operates at the battery's voltage, wherever that falls on the curve.

Compare this with the maximum power transfer result in [[electrical/dc-analysis]]. There, a source with fixed internal resistance delivers most power to a matched load. A solar panel is not a fixed-resistance source, so the matching condition is the more general one, $dI/dV = -I/V$.

A **maximum power point tracker** (MPPT) is a switching DC-DC converter placed between panel and load. It adjusts its own input voltage until the panel sits at its MPP, then converts that power to whatever voltage the load or battery needs, with an efficiency of about 95 to 98%. Because irradiance and temperature shift the MPP all day, the controller keeps hunting: a common method nudges the voltage, checks whether the power rose, and keeps going in whichever direction helps.

The cheaper alternative, a **PWM controller**, simply connects the panel to the battery and switches it off when the battery is full. It works acceptably when the panel's $V_{mp}$ is only a little above the battery voltage.

### Worked example: direct connection against MPPT

A 36-cell module has $I_{sc} = 6.0\ \text{A}$, $V_{oc} = 22.0\ \text{V}$, $V_{mp} = 18.63\ \text{V}$ and $I_{mp} = 5.64\ \text{A}$ (the module in the figure). It charges a 12 V battery that sits at 12.5 V. Compare the charging current (a) through a PWM controller and (b) through an MPPT controller of 96% efficiency. (c) What resistance would load the module at its MPP, and what power does a 10 Ω resistor draw?

**(a)** The module is held at 12.5 V. This is far to the left of the knee, where the curve is flat, so the current is almost $I_{sc}$. The cell equation gives 5.998 A. Power into the battery is $12.5 \times 5.998 = 75.0\ \text{W}$.

**(b)** The MPPT holds the module at 18.63 V, where it gives $18.63 \times 5.636 = 105.0\ \text{W}$. The converter delivers $0.96 \times 105.0 = 100.8\ \text{W}$ at 12.5 V, a current of $100.8/12.5 = 8.06\ \text{A}$.

The MPPT delivers 34% more charge from the same panel. The current into the battery, 8.06 A, is larger than the panel's short-circuit current. This breaks no law: the converter trades voltage for current, and power is conserved apart from its 4% loss.

**(c)** $R = V_{mp}/I_{mp} = 18.63/5.636 = 3.31\ \Omega$. For 10 Ω the operating point is where $V/10$ equals the module current. Solving numerically gives $V = 21.47\ \text{V}$ and $I = 2.15\ \text{A}$, so $P = 46.1\ \text{W}$. The resistor is too large, the module is pushed almost to open circuit, and more than half of the available power is left unused.

> [!try] Find the knee with a multimeter
> In steady sun, measure a small panel's open-circuit voltage and short-circuit current. Then connect resistors of several values in turn, measure the voltage across each and calculate $I = V/R$ and $P = V^2/R$. Plot current and power against voltage. You will have drawn the panel's I-V curve, and you will see how narrow the range of good loads is.

## Heat, shade and wiring: from cells to arrays

### Temperature

A hot panel gives less power. The photocurrent rises very slightly with temperature, but $V_{oc}$ falls by about 2.2 mV per °C for each silicon cell. This seems to contradict $V_{oc} = nV_T\ln(I_L/I_0)$, in which $V_T$ grows with temperature. The explanation is that the saturation current $I_0$ rises very steeply with temperature, roughly doubling every 5 °C, and the logarithm falls faster than $V_T$ rises.

Makers quote a **temperature coefficient of power**, $\gamma$, typically $-0.3$ to $-0.4\%$ per °C for silicon. At cell temperature $T_c$ and irradiance $G$ the maximum power is approximately

$$P = P_\text{STC}\;\frac{G}{1000}\;\big[1 + \gamma\,(T_c - 25)\big].$$

A cell in sunshine runs well above the air temperature. The **nominal operating cell temperature** (NOCT) is the cell temperature in 800 W/m² sunshine with air at 20 °C and a light wind, typically about 45 °C. Assuming the rise above air temperature $T_a$ is proportional to irradiance,

$$T_c = T_a + \frac{\text{NOCT} - 20}{800}\,G .$$

### Worked example: a rooftop module on a hot afternoon

A 400 W module has $\gamma = -0.35\%$ per °C and NOCT 45 °C. Find its maximum power in 1000 W/m² sunshine when the air is at (a) 35 °C and (b) $-5$ °C.

**(a)** $T_c = 35 + \dfrac{45 - 20}{800} \times 1000 = 66.3\ \text{°C}$.

$P = 400 \times \big[1 - 0.0035 \times (66.3 - 25)\big] = 400 \times 0.856 = 342\ \text{W}$.

**(b)** $T_c = -5 + 31.3 = 26.3\ \text{°C}$, and $P = 400 \times (1 - 0.0035 \times 1.25) = 398\ \text{W}$.

The module loses 14% of its rating on the hot day purely through temperature. Panels perform best on cold, bright days, and they need an air gap behind them to shed heat.

### Series and parallel

A single cell gives about 0.5 V at its MPP, which is too low to be useful. Cells and modules are combined in two ways.

- **In series** the same current flows through every cell and the voltages add. A module of 36 cells has $V_{oc} \approx 36 \times 0.61 = 22\ \text{V}$, suited to charging a 12 V battery. Modules of 60 or 72 cells give 30 to 50 V.
- **In parallel** the voltage is common and the currents add.

An array of $N_s$ modules in each series string and $N_p$ strings in parallel has voltage $N_s V_\text{module}$, current $N_p I_\text{module}$ and power $N_s N_p P_\text{module}$.

### Shade

Series connection has a weakness. Every cell in a string must carry the same current, and a cell can only supply its own photocurrent. Shade one cell and its photocurrent collapses. The other cells then try to force their larger current through it, driving it into reverse bias, where it absorbs power instead of producing it and heats up. This is a **hot spot**. One leaf on one cell can cut the output of a whole module by far more than the fraction of area shaded.

The defence is the **bypass diode**, wired across each group of about 20 cells. When a group is shaded and goes into reverse, its diode conducts and the string current flows around the group. The module loses that group's voltage, about a third of the total, instead of nearly everything.

> [!watch] A little shade is not a little loss
> Shading 5% of a module's area can remove a third or more of its power, because cells in series share one current. Site a panel so that no pole, branch or aerial shades any part of it during the hours that matter.

> [!real] Dust on Mars
> NASA's rover Opportunity landed on Mars in January 2004 with solar arrays and a mission planned for 90 Martian days. Dust settling on the arrays steadily cut their output, but gusts of wind cleaned them from time to time, and the rover kept working for more than 14 years. Contact was lost in June 2018, when a dust storm that covered the whole planet darkened the sky for weeks and the batteries could not be recharged. On Earth the same effect is called soiling, and solar farms in deserts budget for regular cleaning.

## Sizing a stand-alone system

An off-grid system has four parts: the array, a charge controller, a battery and the load. The array must collect, on an average day in the worst month, at least the energy the load uses plus all the losses. The battery must carry the load through the night and through a run of dull days.

```figure
caption: A stand-alone solar system. The array is sized from the daily energy and the worst month's sunshine. The battery is sized from the daily energy and the number of dull days to survive.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="af" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="40" y="70" width="150" height="90" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="90" y1="70" x2="90" y2="160" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="140" y1="70" x2="140" y2="160" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="40" y1="115" x2="190" y2="115" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="285" y="70" width="150" height="90" rx="8" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="530" y="70" width="150" height="90" rx="8" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="285" y="230" width="150" height="70" rx="8" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="345" y="220" width="30" height="10" fill="#eef3e2"/>
  <path class="flow" d="M190 115 L279 115" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#af)"/>
  <path class="flow" d="M435 115 L524 115" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#af)"/>
  <path class="flow" d="M340 160 L340 214" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#af)"/>
  <path class="flow" d="M395 220 L395 166" fill="none" stroke="#f0a173" stroke-width="4"/>
  <text x="115" y="52" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Solar array</text>
  <text x="360" y="52" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Charge controller</text>
  <text x="605" y="52" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Load</text>
  <text x="360" y="110" fill="#eef3e2" font-size="15" text-anchor="middle">MPPT</text>
  <text x="360" y="132" fill="#a9bfb2" font-size="14" text-anchor="middle">about 95%</text>
  <text x="605" y="110" fill="#eef3e2" font-size="15" text-anchor="middle">36 Wh</text>
  <text x="605" y="132" fill="#a9bfb2" font-size="14" text-anchor="middle">each day</text>
  <text x="360" y="262" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Battery</text>
  <text x="360" y="284" fill="#eef3e2" font-size="14" text-anchor="middle">12.8 V, 15 Ah</text>
  <text x="115" y="186" fill="#a9bfb2" font-size="14" text-anchor="middle">60 W peak</text>
  <text x="326" y="194" fill="#e4eeb2" font-size="14" text-anchor="end">charge by day</text>
  <text x="409" y="194" fill="#f0a173" font-size="14">discharge at night</text>
</svg>
```

The method has five steps.

1. **Load.** Write a power budget (see [[energy/energy-systems]]) and find the daily energy $E_\text{load}$ in Wh.
2. **Resource.** Find the insolation on the tilted panel in the worst month, $H$, in peak sun hours per day. Solar atlases and free online tools give monthly values for any location.
3. **Losses.** Multiply the efficiencies between panel and load: dirt and temperature, wiring, controller, and the battery's round trip. The product, $\eta_\text{sys}$, is typically 0.65 to 0.80.
4. **Array.** In $H$ peak sun hours a panel rated $P_\text{array}$ produces $P_\text{array} H$ before losses, so

$$P_\text{array} = \frac{E_\text{load}}{H\,\eta_\text{sys}} \times (\text{margin}).$$

5. **Battery.** For $N$ days of **autonomy** (days of running with no sun), with a maximum **depth of discharge** DoD and a discharge efficiency $\eta_\text{out}$,

$$E_\text{batt} = \frac{N\,E_\text{load}}{\text{DoD}\times\eta_\text{out}}, \qquad \text{capacity in Ah} = \frac{E_\text{batt}}{V_\text{batt}} .$$

Depth of discharge matters because draining a battery fully shortens its life. Lead-acid batteries are usually limited to about 50%, lithium iron phosphate to about 80 to 90%. Battery chemistry is covered in [[materials/electrochemistry]] and storage more generally in [[energy/storage-grids]].

### Worked example: a bird feeder camera that runs all winter

A camera on a bird feeder uses a small single-board computer that averages 1.5 W, day and night. The site receives 1.0 peak sun hours per day on a steeply tilted panel in December and 5.0 in June. Losses: dirt and temperature 0.90, wiring 0.97, MPPT controller 0.95, battery round trip 0.90. Size the panel with a 25% margin, and a 12.8 V lithium iron phosphate battery for 4 days of autonomy at 80% depth of discharge with 95% discharge efficiency.

**Load.** $E_\text{load} = 1.5 \times 24 = 36\ \text{Wh}$ per day.

**Losses.** $\eta_\text{sys} = 0.90 \times 0.97 \times 0.95 \times 0.90 = 0.746$.

**Array.** $P_\text{array} = \dfrac{36}{1.0 \times 0.746} = 48.2\ \text{W}$. With the margin, $1.25 \times 48.2 = 60\ \text{W}$.

**Battery.** $E_\text{batt} = \dfrac{4 \times 36}{0.80 \times 0.95} = 189\ \text{Wh}$, which is $189/12.8 = 14.8\ \text{Ah}$. Choose 15 Ah.

**Check the recovery.** After four sunless days the battery is down by $4 \times 36 = 144\ \text{Wh}$ of delivered energy. On an average December day the panel supplies $60 \times 1.0 \times 0.746 = 44.8\ \text{Wh}$ of usable energy, a surplus of only 8.8 Wh over the load. Refilling the battery takes $144/8.8 \approx 16$ average days. The system survives, but with little to spare, and the margin on the array is what makes recovery possible at all.

**Check the summer.** In June the same panel yields $60 \times 5.0 \times 0.746 = 224\ \text{Wh}$ a day, six times the load. The controller simply stops charging when the battery is full. A system sized for December wastes most of what it could collect in June. That is the price of having no grid, and the cheapest remedy is nearly always to cut the load: a 1.5 W computer that sleeps for most of the night would halve the panel and the battery.

> [!real] A power station you can see from orbit
> Bhadla Solar Park in the desert of Rajasthan, India, has a capacity of more than 2 GW spread over roughly 57 km². That is about 40 W of peak capacity for each square metre of land, far below the 200 W or so per square metre of the modules themselves, because rows must be spaced so that they do not shade each other when the Sun is low. The row spacing comes from the same noon elevation formula you used above, applied to midwinter.

## Going deeper

### Series and shunt resistance

The ideal equation ignores two real effects. Current must cross the thin metal fingers and the silicon itself, which adds a **series resistance** $R_s$. Defects let a little current leak across the junction, which acts as a **shunt resistance** $R_{sh}$ in parallel with it. The voltage across the junction is then $V + IR_s$, not $V$, and the full **single-diode model** is

$$I = I_L - I_0\left[\exp\!\left(\frac{V + IR_s}{nV_T}\right) - 1\right] - \frac{V + IR_s}{R_{sh}} .$$

The current now appears on both sides, so even a single point on the curve must be found numerically. The effects are easy to describe, though. Series resistance leaves $V_{oc}$ unchanged (no current, no drop) but tilts the steep part of the curve and lowers the fill factor. Shunt resistance leaves $I_{sc}$ almost unchanged but slopes the flat part. A useful approximation, valid when the loss is small, is

$$\text{FF} \approx \text{FF}_0\,(1 - r_s), \qquad r_s = \frac{R_s\,I_{sc}}{V_{oc}},$$

where $\text{FF}_0$ is the ideal fill factor. An empirical formula due to Martin Green gives $\text{FF}_0$ directly from the normalised voltage $v_{oc} = V_{oc}/(nV_T)$:

$$\text{FF}_0 = \frac{v_{oc} - \ln(v_{oc} + 0.72)}{v_{oc} + 1} .$$

For the cell in the worked examples, $v_{oc} = 0.6376/0.02569 = 24.82$ and the formula gives $\text{FF}_0 = 0.836$, matching the iteration. With a series resistance of only 5 mΩ, $r_s = 0.005 \times 9.0/0.6376 = 0.071$, the fill factor falls to 0.777 and the cell's power from 4.80 W to 4.46 W. Five thousandths of an ohm costs 7% of the output, which is why cell makers work so hard on the metal contacts.

### Why not 100% efficient?

A photon can free an electron only if its energy exceeds the semiconductor's **band gap**, $E_g$. A photon's energy is $E = hc/\lambda$, where $h$ is Planck's constant, $c$ the speed of light and $\lambda$ the wavelength. For silicon $E_g = 1.12\ \text{eV}$, which corresponds to $\lambda = 1107\ \text{nm}$ in the near infrared. Two losses follow at once.

- Photons with longer wavelengths than this have too little energy and are not absorbed usefully.
- Photons with more energy than $E_g$ free one electron each, and the surplus becomes heat within about a picosecond. A green photon of 2.5 eV wastes more than half its energy.

A low band gap catches more photons but wastes more of each. A high band gap wastes less of each but catches fewer. William Shockley and Hans Queisser showed in 1961 that for a single junction under unconcentrated sunlight the best compromise gives an efficiency of about one third, and that silicon's band gap is close to the best. Commercial silicon modules reach a little over 20%. Cells that stack several junctions with different band gaps beat the single-junction limit, and they are used on spacecraft where area and mass are precious.

### Worked example: designing strings for a charge controller

Six 440 W modules will charge a 48 V battery bank through an MPPT controller. Each module has $V_{oc} = 49.5\ \text{V}$, $V_{mp} = 41.5\ \text{V}$, $I_{mp} = 10.6\ \text{A}$ and $I_{sc} = 11.2\ \text{A}$ at STC. Its temperature coefficients are $-0.27\%$ per °C for $V_{oc}$ and $-0.35\%$ per °C for power; assume $V_{mp}$ also falls by 0.35% per °C. The controller must never see more than 150 V, and it needs an input at least 5 V above the battery's charging voltage of 57.6 V. Cell temperatures at the site range from $-10$ °C on a clear winter morning to 70 °C in summer. How should the modules be connected, and what charging current flows on a hot day in 1000 W/m² sunshine if the controller is 97% efficient?

**Highest voltage.** Voltage is highest when the cells are cold and the array is open circuit. At $-10$ °C, which is 35 °C below the rating temperature,

$$V_{oc} = 49.5 \times \big[1 + 0.0027 \times 35\big] = 54.2\ \text{V per module}.$$

Three in series would give 162.5 V, above the 150 V limit. Two in series give 108.4 V. So at most two modules per string.

**Lowest working voltage.** At 70 °C, which is 45 °C above the rating temperature,

$$V_{mp} = 41.5 \times \big[1 - 0.0035 \times 45\big] = 35.0\ \text{V per module}.$$

One module per string gives 35.0 V, below the $57.6 + 5 = 62.6\ \text{V}$ the controller needs. Two in series give 69.9 V, which is enough.

**Layout.** Both limits are met only by two modules in series. Six modules therefore form three strings of two, wired in parallel.

**Currents.** The array's short-circuit current is $3 \times 11.2 = 33.6\ \text{A}$. Wiring and fuses are sized with a safety factor of 1.25, giving 42 A.

**Hot-day output.** $P = 6 \times 440 \times (1 - 0.0035 \times 45) = 2224\ \text{W}$. After the controller, $0.97 \times 2224 = 2157\ \text{W}$ reaches the battery at 57.6 V, a charging current of 37.5 A.

The array rated at 2640 W delivers 2157 W on a hot day in full sun. The cold-morning check is the one that protects the hardware: on that morning the same array could briefly exceed its rating, and its open-circuit voltage is at its highest. Every string design is this pair of checks, cold for voltage and hot for performance.

## Explore it

```lab
title: Hunt the maximum power point
intro: Slide the operating voltage of a 36-cell module and watch the power. Then change the sunlight and the cell temperature and hunt again. Temperature is modelled simply, by shifting the curve 0.08 V lower for each degree above 25 °C.
var G = 1000 | 100..1200 step 50 | Irradiance on the panel | W/m²
var T = 25 | -10..80 step 1 | Cell temperature | °C
var V = 12.5 | 0..24 step 0.1 | Operating voltage | V
const a = 1.2024
const I0 = 6.793e-8
out IL = 6*G/1000 | Photocurrent | A
out Voc = a*ln(IL/I0+1) - 0.08*(T-25) | Open-circuit voltage | V
out I = max(0, IL - I0*(exp((V+0.08*(T-25))/a)-1)) | Current at this voltage | A
out P = V*I | Power at this voltage | W
out Vmp = Voc - a*ln(1+(Voc-a*ln(1+Voc/a))/a) | Voltage of the maximum power point | V
out Pmp = Vmp*(IL - I0*(exp((Vmp+0.08*(T-25))/a)-1)) | Maximum power available | W
plot P vs V | Power against operating voltage
line ref = 105 | Rated power at standard test conditions
try: A 12 V battery holds the module at 12.5 V. Predict what fraction of the available power you get, then check. Now halve the irradiance: does the best voltage halve? Raise the cell temperature to 70 °C and explain, using the cell equation, which way the knee moves and why a simple controller loses less on a hot day.
```

## Formulas to know

- $\alpha_\text{noon} = 90° - \phi + \delta$ :: the Sun's elevation at solar noon at latitude $\phi$ when the declination is $\delta$
- $\delta = 23.45°\sin\!\left(\dfrac{360°(284+n)}{365}\right)$ :: declination on day $n$ of the year
- $G_\text{panel} = G_b\cos\theta$ :: beam irradiance on a surface whose normal makes angle $\theta$ with the Sun's direction
- $I = I_L - I_0\left[\exp\!\left(\dfrac{V}{nV_T}\right) - 1\right]$ :: the ideal solar cell: photocurrent minus diode current
- $V_{oc} = nV_T\ln\!\left(\dfrac{I_L}{I_0} + 1\right)$ :: open-circuit voltage; it rises only with the logarithm of the light
- $V_{mp} = V_{oc} - nV_T\ln\!\left(1 + \dfrac{V_{mp}}{nV_T}\right)$ :: the maximum power voltage, solved by iteration
- $\text{FF} = \dfrac{V_{mp}I_{mp}}{V_{oc}I_{sc}}$ :: fill factor, how square the I-V curve is
- $P = P_\text{STC}\,\dfrac{G}{1000}\,\big[1 + \gamma(T_c - 25)\big]$ :: module power at irradiance $G$ and cell temperature $T_c$
- $P_\text{array} = \dfrac{E_\text{load}}{H\,\eta_\text{sys}}$ :: array rating needed for a daily load, with $H$ in peak sun hours
- $E_\text{batt} = \dfrac{N\,E_\text{load}}{\text{DoD}\times\eta_\text{out}}$ :: battery energy for $N$ days of autonomy

## Watch out

- A panel's rated power is its output at 1000 W/m² and a cell temperature of 25 °C. Outdoors both conditions are rarely met together, so expect less.
- Peak sun hours are not hours of daylight. They are the day's insolation in kWh/m², which is far smaller than the day length in winter.
- A solar cell is not a battery with a fixed voltage. Its current is set by the light and its voltage by the load, and the power can be anything from zero to the maximum.
- Short-circuiting a panel does not harm it and gives zero power. Open circuit also gives zero power. Maximum power lies near the knee, at roughly 80% of the open-circuit voltage.
- Do not size an off-grid system on the yearly average sunshine. Size it for the worst month, or it will fail in the season you most need it.
- Shade on one cell limits the current of every cell in series with it. Partial shade costs far more than the shaded fraction.
- Check the array's open-circuit voltage at the coldest temperature against the controller's limit. Voltage is highest when the panel is cold.

## Check yourself

1. [mcq] Standard test conditions for a solar module are
   - ( ) 1361 W/m², 20 °C air temperature, AM0
   - (x) 1000 W/m², 25 °C cell temperature, AM1.5 spectrum
   - ( ) 800 W/m², 45 °C cell temperature, AM1.5 spectrum
   - ( ) 1000 W/m², 25 °C air temperature, AM1
   > The rating uses 1000 W/m² with the AM1.5 spectrum and the cells held at 25 °C. The 800 W/m² figure belongs to the NOCT test, and 1361 W/m² is the solar constant in space.
2. [mcq] The irradiance on a cell doubles while its temperature stays the same. What happens?
   - ( ) Both the short-circuit current and the open-circuit voltage double
   - ( ) The open-circuit voltage doubles and the current is unchanged
   - (x) The short-circuit current doubles and the open-circuit voltage rises slightly
   - ( ) Neither changes, because both are fixed by the silicon
   > Photocurrent is proportional to irradiance. The voltage depends on $\ln(I_L/I_0)$, so doubling the light adds only $nV_T\ln 2$, about 18 mV per cell.
3. [mcq] A module heats from 25 °C to 65 °C in constant sunshine. Its output
   - ( ) rises, because hot electrons move more easily
   - ( ) is unchanged
   - (x) falls, mainly because the open-circuit voltage falls
   - ( ) falls, mainly because the short-circuit current falls
   > The saturation current rises steeply with temperature, which lowers the voltage by about 2.2 mV per cell per °C. The current barely changes.
4. [mcq] The fill factor of a cell is
   - ( ) the fraction of the cell's area covered by silicon
   - ( ) the fraction of sunlight converted to electricity
   - (x) the maximum power divided by the product of open-circuit voltage and short-circuit current
   - ( ) the ratio of $V_{mp}$ to $V_{oc}$
   > $\text{FF} = V_{mp}I_{mp}/(V_{oc}I_{sc})$. It measures how close the I-V curve is to a rectangle.
5. [mcq] One cell in a series string of 36 is covered by a leaf, and the module has no bypass diodes. The module's current
   - ( ) falls by 1/36
   - (x) falls to roughly what the shaded cell can supply
   - ( ) is unchanged, because the other 35 cells make up for it
   - ( ) reverses direction
   > Cells in series carry the same current, so the weakest cell limits the whole string. The shaded cell is driven into reverse and dissipates power.
6. [mcq] A 36-cell module with $V_{mp} = 18\ \text{V}$ charges a 12 V battery through a simple PWM controller. The module operates
   - ( ) at its maximum power point
   - (x) near the battery's voltage, below its maximum power point
   - ( ) at its open-circuit voltage
   - ( ) at whatever voltage gives the largest current
   > A PWM controller connects the panel directly to the battery, which fixes the voltage. The panel then gives nearly $I_{sc}$ at about 12 to 14 V, well below $V_{mp}$.
7. [mcq] For an off-grid system that must work through a northern winter, the best fixed tilt is
   - ( ) horizontal, to see the whole sky
   - ( ) equal to the latitude minus about 15°
   - (x) steeper than the latitude, by about 15°
   - ( ) vertical
   > The winter Sun is low. At noon the beam is square to the panel when $\beta = \phi - \delta$, and $\delta$ is negative in winter, so the best tilt exceeds the latitude.
8. [mcq] A site has "3.5 peak sun hours" on a given day. This means
   - ( ) the Sun was above the horizon for 3.5 hours
   - ( ) the irradiance exceeded 1000 W/m² for 3.5 hours
   - (x) the day's insolation was 3.5 kWh/m²
   - ( ) a panel gives its rated power for exactly 3.5 hours
   > Peak sun hours are the insolation in kWh/m², expressed as the equivalent number of hours at 1000 W/m².
9. [num] Find the Sun's elevation at solar noon on the December solstice at latitude 40° N. Answer in degrees.
   = 26.55 ± 0.2 degrees | calc: 90-40-23.45
   > $\alpha = 90° - \phi + \delta = 90 - 40 - 23.45 = 26.55°$.
10. [num] Find the solar declination on 4 February ($n = 35$). Answer in degrees, with the correct sign.
   = -16.7 ± 0.2 degrees | calc: 23.45*sin(2*pi*(284+35)/365)
   > $\delta = 23.45°\sin(360° \times 319/365) = 23.45° \times (-0.712) = -16.7°$.
11. [num] A module of area 1.6 m² and efficiency 21% faces the Sun squarely in an irradiance of 800 W/m². Ignoring temperature effects, what electrical power does it give, in watts?
   = 268.8 ± 3 W | calc: 1.6*0.21*800
   > $P = \eta G A = 0.21 \times 800 \times 1.6 = 268.8\ \text{W}$.
12. [num] A direct beam of 850 W/m² strikes a panel at an angle of incidence of 35°. What beam irradiance does the panel receive, in W/m²?
   = 696 ± 5 W/m² | calc: 850*cos(rad(35))
   > $G = G_b\cos\theta = 850 \times \cos 35° = 696\ \text{W/m}^2$.
13. [num] On a clear day the irradiance on a panel follows half a sine wave with a peak of 700 W/m² and a day length of 10 hours. Find the insolation in kWh/m².
   = 4.46 ± 0.05 kWh/m² | calc: 2*700*10/pi/1000
   > $H = 2G_\text{max}T_d/\pi = 2 \times 700 \times 10/\pi = 4456\ \text{Wh/m}^2 = 4.46\ \text{kWh/m}^2$.
14. [num] A small cell has $I_L = 3.2\ \text{A}$, $I_0 = 2.0\times10^{-9}\ \text{A}$ and $n = 1$. Taking $V_T = 0.0257\ \text{V}$, find its open-circuit voltage in volts.
   = 0.545 ± 0.004 V | calc: 0.0257*ln(3.2/2e-9+1)
   > $V_{oc} = 0.0257 \times \ln(1.6\times10^{9}) = 0.0257 \times 21.19 = 0.545\ \text{V}$.
15. [num] A cell has $V_{oc} = 0.68\ \text{V}$, $I_{sc} = 9.8\ \text{A}$, $V_{mp} = 0.575\ \text{V}$ and $I_{mp} = 9.25\ \text{A}$. Find its fill factor.
   = 0.798 ± 0.006 | calc: 0.575*9.25/(0.68*9.8)
   > $\text{FF} = (0.575 \times 9.25)/(0.68 \times 9.8) = 5.319/6.664 = 0.798$.
16. [num] A module has NOCT 47 °C. Estimate its cell temperature when the air is at 30 °C and the irradiance is 900 W/m². Answer in °C.
   = 60.4 ± 0.5 °C | calc: 30+(47-20)/800*900
   > $T_c = T_a + \dfrac{\text{NOCT} - 20}{800}G = 30 + \dfrac{27}{800} \times 900 = 60.4\ \text{°C}$.
17. [num] A 300 W module has a temperature coefficient of power of $-0.40\%$ per °C. What is its maximum power at 1000 W/m² with the cells at 60 °C? Answer in watts.
   = 258 ± 2 W | calc: 300*(1-0.004*(60-25))
   > $P = 300 \times [1 - 0.004 \times 35] = 300 \times 0.86 = 258\ \text{W}$.
18. [num] A cabin uses 480 Wh a day. The worst month has 2.5 peak sun hours on the panel and the system efficiency is 0.70. What array rating is needed, in watts, before any margin is added?
   = 274 ± 3 W | calc: 480/(2.5*0.7)
   > $P_\text{array} = E_\text{load}/(H\eta_\text{sys}) = 480/(2.5 \times 0.70) = 274\ \text{W}$.
19. [num] A load of 120 Wh a day must run for 3 days without sun from a 12 V lead-acid battery limited to 50% depth of discharge. Ignoring discharge losses, what capacity is needed, in Ah?
   = 60 ± 0.6 Ah | calc: 120*3/0.5/12
   > $E_\text{batt} = 3 \times 120/0.5 = 720\ \text{Wh}$, and $720/12 = 60\ \text{Ah}$.
20. [num] At latitude 30° N on a day when the declination is $+15°$, find the Sun's elevation at 15:00 solar time. Answer in degrees.
   = 46.1 ± 0.4 degrees | calc: deg(asin(sin(rad(30))*sin(rad(15))+cos(rad(30))*cos(rad(15))*cos(rad(45))))
   > Three hours after noon, $h = 45°$. $\sin\alpha = \sin 30°\sin 15° + \cos 30°\cos 15°\cos 45° = 0.1294 + 0.5915 = 0.7209$, so $\alpha = 46.1°$.
21. [num] Find the length of the day at latitude 60° N when the declination is $-20°$. Answer in hours.
   = 6.79 ± 0.07 h | calc: 2*deg(acos(-tan(rad(60))*tan(rad(-20))))/15
   > $\cos h_s = -\tan 60° \times \tan(-20°) = 0.6304$, so $h_s = 50.9°$. Day length $= 2 \times 50.9/15 = 6.79\ \text{h}$.
22. [num] A 60-cell module has ideality factor $n = 1.2$. Taking $V_T = 0.0257\ \text{V}$ and assuming the saturation current does not change, by how many volts does the module's open-circuit voltage fall when the irradiance drops to one quarter?
   = 2.57 ± 0.03 V | calc: 60*1.2*0.0257*ln(4)
   > For each cell $\Delta V_{oc} = nV_T\ln 4 = 1.2 \times 0.0257 \times 1.386 = 0.0428\ \text{V}$. For 60 cells in series, $60 \times 0.0428 = 2.57\ \text{V}$. (The $+1$ in the logarithm is negligible.)
23. [num] A cell has $V_{oc} = 0.600\ \text{V}$ and $nV_T = 0.026\ \text{V}$. Use the iteration $V \leftarrow V_{oc} - nV_T\ln(1 + V/nV_T)$, starting from $V = V_{oc}$, to find the maximum power voltage. Answer in volts to three decimal places.
   = 0.521 ± 0.002 V | calc: 0.60-0.026*ln(1+(0.60-0.026*ln(1+(0.60-0.026*ln(1+0.60/0.026))/0.026))/0.026)
   > Step 1: $0.600 - 0.026\ln(24.08) = 0.5173$. Step 2: $0.600 - 0.026\ln(20.90) = 0.5210$. Step 3: $0.5208$. It has converged to $V_{mp} = 0.521\ \text{V}$, which is 87% of $V_{oc}$.
24. [num] A 160 W module has $I_{sc} = 9.5\ \text{A}$, $V_{mp} = 17.8\ \text{V}$ and $I_{mp} = 8.99\ \text{A}$. It charges a battery at 13.0 V. With a PWM controller the module delivers almost $I_{sc}$ at the battery voltage. With an MPPT controller of 95% efficiency it works at its maximum power point. Find the ratio of the power delivered by the MPPT controller to that delivered by the PWM controller.
   = 1.23 ± 0.02 | calc: 0.95*17.8*8.99/(9.5*13.0)
   > PWM: $9.5 \times 13.0 = 123.5\ \text{W}$. MPPT: $0.95 \times 17.8 \times 8.99 = 152.0\ \text{W}$. Ratio $= 152.0/123.5 = 1.23$, so the MPPT controller delivers 23% more.
25. [num] At an equinox a panel is tilted at an angle equal to the latitude, so that $\cos\theta = \cos h$. Assume a constant beam irradiance of 800 W/m² from 5 hours before solar noon to 5 hours after, and ignore diffuse light. Find the ratio of the energy collected by this fixed panel to the energy collected by a panel that tracks the Sun perfectly over the same 10 hours.
   = 0.738 ± 0.008 | calc: (12/pi)*2*sin(rad(75))/10
   > With $t$ in hours from noon, $h = \pi t/12$ rad. Fixed panel: $\int_{-5}^{5} 800\cos(\pi t/12)\,dt = 800 \times \dfrac{12}{\pi} \times 2\sin 75° = 800 \times 7.379 = 5903\ \text{Wh/m}^2$. Tracker: $800 \times 10 = 8000\ \text{Wh/m}^2$. Ratio $= 0.738$. Tracking gains 36% here, less in practice because the beam weakens at low Sun.
26. [num] A weather station averages 0.8 W all day. The worst month gives 0.8 peak sun hours on the panel and the system efficiency is 0.70. The battery is a 3.7 V lithium-ion pack that must give 5 days of autonomy at 80% depth of discharge (ignore discharge losses). Find the battery capacity needed, in Ah.
   = 32.4 ± 0.4 Ah | calc: 0.8*24*5/0.8/3.7
   > Daily load $= 0.8 \times 24 = 19.2\ \text{Wh}$. Battery energy $= 5 \times 19.2/0.8 = 120\ \text{Wh}$. Capacity $= 120/3.7 = 32.4\ \text{Ah}$. The panel needed is $19.2/(0.8 \times 0.70) = 34.3\ \text{W}$ before margin.
27. [num] A module has $V_{oc} = 49.5\ \text{V}$ at 25 °C with a temperature coefficient of $-0.27\%$ per °C. A charge controller accepts at most 250 V. What is the open-circuit voltage of a string of four modules at a cell temperature of $-15$ °C? Answer in volts. (Decide for yourself whether the string is safe.)
   = 219.4 ± 1.5 V | calc: 4*49.5*(1+0.0027*40)
   > The cells are 40 °C below the rating temperature, so each module gives $49.5 \times (1 + 0.0027 \times 40) = 54.85\ \text{V}$. Four in series give 219.4 V, which is below 250 V, so the string is safe. Five would give 274 V and would not be.
28. [open] Starting from $P = VI$ and the ideal cell equation, derive the equation that the maximum power voltage must satisfy, and explain how you would solve it.
   > Differentiate: $dP/dV = I + V\,dI/dV = 0$. With $a = nV_T$, $dI/dV = -(I_0/a)e^{V/a}$. Substituting the cell equation gives $I_L + I_0 = I_0e^{V/a}(1 + V/a)$. Use $I_L + I_0 = I_0e^{V_{oc}/a}$ from the open-circuit condition, take logarithms and rearrange to $V_{mp} = V_{oc} - a\ln(1 + V_{mp}/a)$. The unknown is on both sides (a transcendental equation), so iterate: start with $V = V_{oc}$, evaluate the right-hand side, feed the result back in, and stop when successive values agree. A full answer notes the geometric meaning, $dI/dV = -I/V$, and that $I_{mp}$ then follows from the cell equation.
29. [open] Explain why shading a small part of a module can remove most of its output, and how bypass diodes limit the damage. Say what a bypass diode does not fix.
   > Cells in a module are in series, so all carry the same current, and a cell cannot pass more than its own photocurrent in the forward direction. A shaded cell's photocurrent is small, so either the string current falls to that level or the other cells force current through it in reverse bias, where it absorbs power and heats (a hot spot). A bypass diode across each group of cells conducts when its group goes into reverse, letting the string current flow around the group. The module then loses only that group's voltage (about a third for three diodes) rather than nearly all its power, and the shaded cell is protected from overheating. The diode does not recover the shaded group's power, it drops a little voltage itself, and it creates an I-V curve with more than one power peak, which can confuse a simple MPPT algorithm.
30. [open] A friend's solar phone charger "works in the garden but will not charge the phone through the window on a cloudy day". Using the ideas in this lesson, give at least three separate reasons and suggest what to change.
   > Points a full answer makes: (1) irradiance under cloud is 50 to 200 W/m², a tenth or less of the rating irradiance, and photocurrent is proportional to irradiance, so the available power is a tenth or less of the rated watts; (2) window glass reflects and absorbs some light, and the panel indoors sees only part of the sky, cutting diffuse light further; (3) the angle of incidence may be large, bringing the cosine loss; (4) a phone needs a minimum current and a steady 5 V before it will start charging, so below that threshold it gives up even though the panel is producing something; (5) without MPPT the panel may sit far from its maximum power point. Suggestions: put the panel outside, facing the Sun and unshaded; use a larger panel sized for the worst conditions rather than the rating; charge a power bank or battery through a proper controller, then charge the phone from that.

## Key terms

- **Irradiance**: the power of sunlight per unit area, in W/m².
- **Insolation**: the solar energy received per unit area over a period, usually in kWh/m² per day.
- **Peak sun hours**: the day's insolation expressed as the equivalent number of hours at 1000 W/m².
- **Air mass**: the path length of sunlight through the atmosphere relative to the path when the Sun is overhead.
- **Declination**: the latitude at which the Sun is overhead at noon on a given day, between $-23.45°$ and $+23.45°$.
- **Hour angle**: the time from solar noon expressed as an angle, 15° for each hour.
- **Angle of incidence**: the angle between the Sun's rays and the normal to a surface.
- **Standard test conditions**: 1000 W/m², AM1.5 spectrum and 25 °C cell temperature, at which a module's rated power is measured.
- **Photocurrent**: the current generated by light in a solar cell, proportional to irradiance.
- **Short-circuit current**: the current a cell delivers when its terminals are joined, equal to the photocurrent.
- **Open-circuit voltage**: the voltage across a cell when no current is drawn.
- **Maximum power point**: the voltage and current at which a cell or module delivers the most power.
- **Fill factor**: maximum power divided by the product of open-circuit voltage and short-circuit current.
- **MPPT**: maximum power point tracker, a converter that holds a panel at its maximum power point.
- **Bypass diode**: a diode across a group of cells that carries the string current around the group when it is shaded.
- **Depth of discharge**: the fraction of a battery's capacity that is used before recharging.
- **Autonomy**: the number of days a stand-alone system can run its load with no solar input.
