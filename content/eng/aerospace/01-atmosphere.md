---
id: atmosphere
title: The atmosphere and aerodynamic forces
stage: Aerodynamics
minutes: 80
summary: Model the air at any altitude, turn speed into dynamic pressure, and use Reynolds number, Mach number and force coefficients to scale any aerodynamic force.
real: Why an airliner cruises where the air is a quarter as dense
keywords: atmosphere, standard atmosphere, isa, air density, air pressure, altitude, density altitude, dynamic pressure, pitot tube, airspeed sensor, true airspeed, indicated airspeed, reynolds number, mach number, speed of sound, viscosity, lift coefficient, drag coefficient, wind tunnel, dimensional analysis, how thin is the air, why does my drone fly worse in the mountains, how high can a balloon go
builds: drone, rc plane, glider, weather balloon, model rocket, kite, wind tunnel, airspeed sensor, hovercraft, wind turbine
prereq: none
---

## First look

Every flying machine is a machine for pushing on air. How hard the air pushes back depends on how much air there is, how fast it arrives, how big the machine is, and two subtler things: how sticky the air is and how easily it is squeezed. An airliner at 11 km flies through air with less than a third of the density at the runway. A weather balloon launched as a 1.5 m sphere swells to the size of a small house before it bursts. A quadcopter that hovers happily at the coast can run out of thrust on a hot afternoon in the mountains.

This lesson gives you the tools that every later lesson in this course uses. You will derive how pressure, density and temperature change with height, and learn the standard model that all aircraft are designed against. You will turn airspeed into dynamic pressure and see how a pitot tube measures it. Then you will use dimensional analysis to show that every aerodynamic force can be written as a coefficient that depends only on shape, angle, Reynolds number and Mach number. That one result is why a wind-tunnel model can stand in for an aircraft.

## Air as a gas: pressure, density and temperature

Air is made of molecules, but for almost all of flight we treat it as a **continuum**: a smooth material with properties defined at every point. At sea level a cube of air one micrometre on a side still holds about 25 million molecules, so averages over tiny volumes are meaningful.

Three properties describe the state of the air at a point:

- **Pressure** $p$ is the force per unit area that the air exerts on any surface, in pascals ($1\ \text{Pa} = 1\ \text{N/m}^2$). It acts at right angles to the surface.
- **Density** $\rho$ is mass per unit volume, in $\text{kg/m}^3$.
- **Temperature** $T$ is measured in kelvin for every gas calculation. $T(\text{K}) = T(^\circ\text{C}) + 273.15$.

These three are tied together by the **ideal gas law**. In the form engineers use for air,

$$p = \rho R T$$

where $R = 287.05\ \text{J/(kg K)}$ is the specific gas constant for dry air. It is the universal gas constant, $8.314\ \text{J/(mol K)}$, divided by the molar mass of air, $0.028\,96\ \text{kg/mol}$. Know any two of $p$, $\rho$ and $T$ and you know the third.

The equation says that density is proportional to pressure and inversely proportional to absolute temperature. Hot air at the same pressure is thinner. This single fact explains hot-air balloons, thermals and why aircraft perform worse in summer.

### Worked example: air density in a workshop

A barometer reads 101.3 kPa in a workshop at $20^\circ\text{C}$. Find the air density. Then find it on a $35^\circ\text{C}$ afternoon at the same pressure.

Convert to kelvin: $T = 20 + 273.15 = 293.15\ \text{K}$. Rearrange the gas law for density:

$$\rho = \frac{p}{RT} = \frac{101\,300}{287.05 \times 293.15} = 1.204\ \text{kg/m}^3$$

At $35^\circ\text{C}$, $T = 308.15\ \text{K}$ and

$$\rho = \frac{101\,300}{287.05 \times 308.15} = 1.145\ \text{kg/m}^3$$

The ratio is $293.15/308.15 = 0.951$. A 15 K rise has removed about 5% of the air. Every aerodynamic force at a given speed falls by the same 5%.

## How pressure falls with height

Pressure at any level is caused by the weight of all the air above it. To make that exact, look at a thin horizontal slab of still air with area $A$ and thickness $\mathrm{d}h$, where $h$ is height above sea level.

```figure
caption: A thin slab of still air. The pressure below must be larger than the pressure above by exactly enough to carry the slab's weight.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <line x1="50" y1="304" x2="670" y2="304" stroke="#a9bfb2" stroke-width="2"/>
  <text x="56" y="326" fill="#a9bfb2" font-size="14">Sea level</text>
  <line x1="96" y1="304" x2="96" y2="52" stroke="#a9bfb2" stroke-width="2" marker-end="url(#q)"/>
  <text x="108" y="62" fill="#a9bfb2" font-size="15">height h</text>
  <rect x="230" y="36" width="160" height="268" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <rect x="230" y="150" width="160" height="40" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="340" y1="262" x2="340" y2="198" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <text x="354" y="246" fill="#e4eeb2" font-size="16" font-weight="600">p A</text>
  <line x1="340" y1="78" x2="340" y2="142" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <text x="354" y="100" fill="#e4eeb2" font-size="16" font-weight="600">(p + dp) A</text>
  <line x1="272" y1="170" x2="272" y2="244" stroke="#f0a173" stroke-width="4" marker-end="url(#o)"/>
  <text x="214" y="236" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">weight ρ g A dh</text>
  <line x1="398" y1="150" x2="440" y2="150" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="398" y1="190" x2="440" y2="190" stroke="#a9bfb2" stroke-width="2"/>
  <text x="450" y="176" fill="#eef3e2" font-size="16" font-weight="600">dh</text>
  <text x="500" y="176" fill="#a9bfb2" font-size="14">slab, area A</text>
  <text x="446" y="252" fill="#eef3e2" font-size="15">p A = (p + dp) A + ρ g A dh</text>
  <text x="446" y="280" fill="#e4eeb2" font-size="16" font-weight="600">dp = − ρ g dh</text>
</svg>
```

Three vertical forces act on the slab. The air below pushes up with force $pA$. The air above pushes down with $(p + \mathrm{d}p)A$, where $\mathrm{d}p$ is the change in pressure across the slab. The slab's weight is its mass $\rho A\,\mathrm{d}h$ times $g$. The slab is not accelerating, so the forces balance:

$$pA - (p + \mathrm{d}p)A - \rho g A\,\mathrm{d}h = 0$$

The $pA$ terms cancel and $A$ divides out, leaving the **hydrostatic equation**:

$$\frac{\mathrm{d}p}{\mathrm{d}h} = -\rho g$$

Pressure falls with height at a rate set by the local density. At sea level $\rho g = 1.225 \times 9.81 = 12.0\ \text{Pa}$ per metre. Climb one storey of a building and the pressure drops by about 36 Pa. The barometric sensor in a flight controller resolves a few pascals, which is how a drone holds its height to within about a metre.

Water is nearly incompressible, so in a lake $\rho$ is constant and pressure grows linearly with depth. Air is compressible. Its density depends on the pressure, so we must use the gas law to remove $\rho$:

$$\frac{\mathrm{d}p}{\mathrm{d}h} = -\frac{p\,g}{R\,T} \qquad\Longrightarrow\qquad \frac{\mathrm{d}p}{p} = -\frac{g}{R\,T}\,\mathrm{d}h$$

This is a first-order differential equation of the kind you met in [[foundations/integrals]]. To integrate it we need to know how $T$ varies with $h$. That is a statement about the weather, not about mechanics, so engineers agree on a standard answer.

## The International Standard Atmosphere

The real atmosphere changes from hour to hour. To compare aircraft, calibrate instruments and write performance charts, the industry uses one agreed model: the **International Standard Atmosphere** (ISA). It fixes sea-level conditions and a temperature profile, and everything else follows from the two equations above.

| Quantity | Symbol | ISA sea-level value |
|---|---|---|
| Temperature | $T_0$ | 288.15 K ($15^\circ\text{C}$) |
| Pressure | $p_0$ | 101 325 Pa |
| Density | $\rho_0$ | 1.225 kg/m³ |
| Gravity | $g$ | 9.806 65 m/s² |
| Lapse rate (0 to 11 km) | $\lambda$ | 6.5 K per km |

### The troposphere: temperature falls linearly

From sea level to 11 km, the **troposphere**, the model temperature falls at a constant **lapse rate** $\lambda = 0.0065\ \text{K/m}$:

$$T = T_0 - \lambda h$$

Then $\mathrm{d}T = -\lambda\,\mathrm{d}h$, so $\mathrm{d}h = -\mathrm{d}T/\lambda$. Substitute into the differential equation:

$$\frac{\mathrm{d}p}{p} = \frac{g}{R\lambda}\,\frac{\mathrm{d}T}{T}$$

Integrate from sea level ($p_0$, $T_0$) to height $h$ ($p$, $T$). Both sides are logarithms:

$$\ln\frac{p}{p_0} = \frac{g}{R\lambda}\,\ln\frac{T}{T_0} \qquad\Longrightarrow\qquad \frac{p}{p_0} = \left(\frac{T}{T_0}\right)^{g/(R\lambda)}$$

The exponent is a pure number: $g/(R\lambda) = 9.806\,65/(287.05 \times 0.0065) = 5.256$. Density follows from the gas law, $\rho/\rho_0 = (p/p_0)(T_0/T)$:

$$\frac{\rho}{\rho_0} = \left(\frac{T}{T_0}\right)^{4.256}$$

The density ratio $\rho/\rho_0$ is used so often that it has its own symbol, $\sigma$.

### The lower stratosphere: temperature is constant

From 11 km to 20 km the model temperature is constant at $T_{11} = 216.65\ \text{K}$ ($-56.5^\circ\text{C}$). With $T$ constant the differential equation integrates directly:

$$\ln\frac{p}{p_{11}} = -\frac{g}{RT_{11}}(h - h_{11}) \qquad\Longrightarrow\qquad \frac{p}{p_{11}} = \exp\!\left(-\frac{h - h_{11}}{H}\right)$$

where $H = RT_{11}/g = 6342\ \text{m}$ is the **scale height**. Every 6.3 km of climb in the stratosphere divides the pressure by $e \approx 2.718$. Since $T$ is constant, density falls by the same factor.

| Altitude (m) | $T$ (K) | $p$ (kPa) | $\rho$ (kg/m³) | $\sigma$ | Speed of sound (m/s) |
|---|---|---|---|---|---|
| 0 | 288.15 | 101.33 | 1.2250 | 1.000 | 340.3 |
| 1000 | 281.65 | 89.87 | 1.1117 | 0.908 | 336.4 |
| 2000 | 275.15 | 79.50 | 1.0065 | 0.822 | 332.5 |
| 3000 | 268.65 | 70.11 | 0.9091 | 0.742 | 328.6 |
| 5000 | 255.65 | 54.02 | 0.7361 | 0.601 | 320.5 |
| 8000 | 236.15 | 35.60 | 0.5252 | 0.429 | 308.1 |
| 11 000 | 216.65 | 22.63 | 0.3639 | 0.297 | 295.1 |
| 15 000 | 216.65 | 12.04 | 0.1937 | 0.158 | 295.1 |
| 20 000 | 216.65 | 5.47 | 0.0880 | 0.072 | 295.1 |

```figure
caption: The standard atmosphere to 20 km. Temperature falls in a straight line to the tropopause and then holds. Pressure falls faster than density because the air also gets colder.
<svg viewBox="0 0 720 400">
  <line x1="110" y1="340" x2="672" y2="340" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="110" y1="340" x2="110" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="388" fill="#a9bfb2" font-size="15" text-anchor="middle">Fraction of the sea-level value</text>
  <text x="46" y="195" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 46 195)">Altitude (km)</text>
  <text x="110" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="247.5" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0.25</text>
  <text x="385" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <text x="522.5" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0.75</text>
  <text x="660" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">1.0</text>
  <text x="98" y="344" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="98" y="272" fill="#a9bfb2" font-size="13" text-anchor="end">5</text>
  <text x="98" y="200" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="98" y="127" fill="#a9bfb2" font-size="13" text-anchor="end">15</text>
  <text x="98" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <line x1="104" y1="267.5" x2="110" y2="267.5" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="104" y1="195" x2="110" y2="195" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="104" y1="122.5" x2="110" y2="122.5" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="104" y1="50" x2="110" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="110" y1="180.5" x2="672" y2="180.5" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="668" y="170" fill="#a9bfb2" font-size="14" text-anchor="end">Tropopause, 11 km</text>
  <path d="M660.0 340.0 L523.5 180.5 L523.5 50.0" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M660.0 340.0 L597.8 325.5 L541.5 311.0 L490.6 296.5 L444.6 282.0 L403.2 267.5 L366.1 253.0 L332.9 238.5 L303.2 224.0 L276.9 209.5 L253.5 195.0 L232.8 180.5 L214.9 166.0 L199.6 151.5 L186.5 137.0 L175.4 122.5 L165.8 108.0 L157.7 93.5 L150.7 79.0 L144.8 64.5 L139.7 50.0" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M660.0 340.0 L609.1 325.5 L561.9 311.0 L518.2 296.5 L477.8 282.0 L440.5 267.5 L406.2 253.0 L374.7 238.5 L345.8 224.0 L319.4 209.5 L295.3 195.0 L273.4 180.5 L249.6 166.0 L229.2 151.5 L211.8 137.0 L197.0 122.5 L184.3 108.0 L173.4 93.5 L164.2 79.0 L156.3 64.5 L149.5 50.0" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="536" y="112" fill="#f0a173" font-size="15" font-weight="600">Temperature</text>
  <text x="330" y="262" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Pressure</text>
  <text x="352" y="212" fill="#e4eeb2" font-size="15" font-weight="600">Density</text>
  <text x="128" y="312" fill="#a9bfb2" font-size="14">Troposphere</text>
  <text x="300" y="92" fill="#a9bfb2" font-size="14">Stratosphere</text>
</svg>
```

### Worked example: the standard atmosphere at 3000 m

Find the ISA temperature, pressure and density at 3000 m.

Temperature: $T = 288.15 - 0.0065 \times 3000 = 268.65\ \text{K}$, which is $-4.5^\circ\text{C}$.

Temperature ratio: $T/T_0 = 268.65/288.15 = 0.9323$.

Pressure: $p = 101\,325 \times 0.9323^{5.256} = 101\,325 \times 0.6919 = 70\,108\ \text{Pa}$.

Density: $\rho = 1.225 \times 0.9323^{4.256} = 1.225 \times 0.7421 = 0.909\ \text{kg/m}^3$.

Check with the gas law: $p/(RT) = 70\,108/(287.05 \times 268.65) = 0.909\ \text{kg/m}^3$. The two routes agree, as they must. At 3000 m a wing has lost 26% of its air but only 7% of its temperature.

### Worked example: cruise conditions at 12 000 m

Find the ISA pressure and density at 12 000 m.

This is above the tropopause, so work in two stages. First reach 11 km with the troposphere formula: $T_{11} = 216.65\ \text{K}$ and $p_{11} = 101\,325 \times (216.65/288.15)^{5.256} = 22\,632\ \text{Pa}$.

Then apply the isothermal law for the last 1000 m:

$$p = 22\,632 \times \exp\!\left(-\frac{1000}{6342}\right) = 22\,632 \times 0.8541 = 19\,330\ \text{Pa}$$

$$\rho = \frac{p}{RT} = \frac{19\,330}{287.05 \times 216.65} = 0.311\ \text{kg/m}^3$$

The density is 25% of the sea-level value. A common mistake is to use the troposphere formula above 11 km. It would give a temperature of 210 K, colder than the model, and the wrong pressure.

> [!real] Why airliners cruise at about 11 km
> Jet airliners cruise between about 10 and 12 km, close to the tropopause. The thin air there cuts drag at a given true speed, and the cold air improves the efficiency of the engine cycle. Above the tropopause the temperature stops falling, so that benefit ends while thrust keeps falling with density. The outside pressure of about 23 kPa is far too low to breathe, so the cabin is pressurised to the equivalent of about 1800 to 2400 m. The fuselage is a pressure vessel carrying a difference of roughly 55 kPa on every square metre of skin.

## Real days: pressure altitude and density altitude

The real atmosphere rarely matches the standard. Engineers and pilots handle this with two equivalent altitudes.

**Pressure altitude** is the height in the ISA that has the pressure you measure. An altimeter is a pressure gauge with a scale printed in metres or feet using the ISA formula. A flight controller's barometer does the same calculation in software.

**Density altitude** is the height in the ISA that has the density you actually have. It is the number that matters for performance, because lift, drag, propeller thrust and engine power all depend on density. Hot air, low pressure and high humidity all raise the density altitude.

> [!key] Aircraft feel density, altimeters feel pressure
> Wings, propellers and engines respond to density. The altimeter responds to pressure. On a hot day the two disagree, and performance is worse than the altimeter suggests.

### Worked example: a hot afternoon at a high airport

An airport lies at a pressure altitude of 4061 m. The standard temperature there would be $-11.4^\circ\text{C}$, but on a summer afternoon it is $20^\circ\text{C}$. Find the density, the density altitude, and the factor by which take-off speed over the ground rises compared with ISA sea level.

Pressure from the ISA at 4061 m: $T_\text{ISA} = 288.15 - 0.0065 \times 4061 = 261.75\ \text{K}$, so

$$p = 101\,325 \times \left(\frac{261.75}{288.15}\right)^{5.256} = 61\,150\ \text{Pa}$$

Actual density, using the actual temperature of 293.15 K:

$$\rho = \frac{61\,150}{287.05 \times 293.15} = 0.727\ \text{kg/m}^3 \qquad \sigma = \frac{0.727}{1.225} = 0.593$$

Density altitude: solve $\sigma = (T/T_0)^{4.256}$ for the ISA temperature that gives this density. $T/T_0 = 0.593^{1/4.256} = 0.8845$, so $T = 254.9\ \text{K}$ and $h = (288.15 - 254.9)/0.0065 = 5120\ \text{m}$. The aircraft behaves as if it were more than a kilometre higher than the airport really is.

Take-off speed: a wing needs the same dynamic pressure $\tfrac12\rho V^2$ to lift the same weight (next section). So $V \propto 1/\sqrt{\rho}$, and the speed rises by $1/\sqrt{0.593} = 1.30$. The aircraft must reach a 30% higher ground speed, with engines that make less thrust in the thin air.

> [!real] The 4 km runway at El Alto
> El Alto International Airport serves La Paz in Bolivia from an elevation of about 4060 m. Its main runway is about 4 km long, far longer than a sea-level airport handling the same aircraft would need, because true take-off and landing speeds are so much higher in the thin air. Airliners operating there need special high-altitude certification.

## Dynamic pressure and measuring airspeed

Follow a small parcel of air along a streamline in steady flow. If friction is negligible and the density stays constant, the work done on the parcel by pressure equals its gain in kinetic energy. The result is **Bernoulli's equation**, derived in [[mechanical/fluid-mechanics]]:

$$p + \tfrac{1}{2}\rho V^2 = \text{constant along a streamline}$$

Here $p$ is the **static pressure**, the pressure you would feel moving with the air, and $V$ is the flow speed. The second term has the units of pressure and is called the **dynamic pressure**:

$$q = \tfrac{1}{2}\rho V^2$$

Dynamic pressure is the kinetic energy per unit volume of the oncoming air. Where the flow is brought to rest, all of it turns into extra pressure. Such a point is a **stagnation point**, and the pressure there is the **total pressure** $p_0 = p + q$. (The subscript 0 here means "stagnation". Do not confuse it with the sea-level pressure in the previous sections.)

Dynamic pressure is the natural unit of aerodynamic force. Every lift and drag formula in this course is $q$ times an area times a coefficient.

### The pitot-static tube

A **pitot-static tube** measures $q$ directly. An open tube faces the flow. Air cannot pass through it, so the mouth is a stagnation point and the tube fills to pressure $p_0$. Small holes in the side of the tube, where the flow slides past undisturbed, sense the static pressure $p$. A differential pressure sensor between the two reads

$$p_0 - p = \tfrac{1}{2}\rho V^2 \qquad\Longrightarrow\qquad V = \sqrt{\frac{2\,(p_0 - p)}{\rho}}$$

```figure
caption: A pitot-static tube. The central streamline stops at the mouth, where the pressure rises to the total pressure. Side ports feel only the static pressure. The difference is the dynamic pressure.
<svg viewBox="0 0 720 340">
  <path class="flow" d="M30 58 L690 58" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 100 L690 100" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 165 L252 165" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M30 228 L540 228" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 268 L540 268" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M276 148 L640 148 L640 262 L606 262 L606 182 L276 182 C262 182 258 172 258 165 C258 158 262 148 276 148 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M260 165 L614 165 L614 262" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M400 149 L400 156 L630 156 L630 262" fill="none" stroke="#f0a173" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="400" cy="148" r="4" fill="#f0a173"/>
  <circle cx="258" cy="165" r="5" fill="#e4eeb2"/>
  <rect x="566" y="262" width="112" height="50" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="622" y="293" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Gauge</text>
  <text x="56" y="148" fill="#e4eeb2" font-size="15" font-weight="600">Stagnation point: V = 0</text>
  <text x="400" y="132" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Static port: p</text>
  <text x="56" y="84" fill="#a9bfb2" font-size="14">Air arriving at speed V</text>
  <text x="150" y="312" fill="#e4eeb2" font-size="16" font-weight="600">Gauge reads p0 − p = ½ ρ V²</text>
</svg>
```

The sensor gives $q$, not speed. To turn $q$ into speed you need the density, and a simple airspeed indicator does not know it. By convention it assumes sea-level density $\rho_0$. The speed it shows is called **equivalent airspeed** (EAS, $V_e$), and for low-speed aircraft it is essentially the **indicated airspeed** the pilot reads. The actual speed through the air is the **true airspeed** (TAS, $V$). Both describe the same dynamic pressure:

$$\tfrac{1}{2}\rho_0 V_e^2 = \tfrac{1}{2}\rho V^2 \qquad\Longrightarrow\qquad V_e = V\sqrt{\sigma}$$

This turns out to be useful, not a nuisance. A wing stalls at a fixed dynamic pressure for a given weight, so it stalls at the same *indicated* speed at every altitude. Pilots fly approach speeds by the indicator without needing to know the density. Navigation needs true airspeed and wind.

### Worked example: a drone airspeed sensor in the hills

A fixed-wing survey drone flies at 1500 m where ISA conditions hold ($\rho = 1.058\ \text{kg/m}^3$). Its pitot sensor reads 180 Pa. The autopilot's firmware converts pressure to speed using sea-level density. What speed does it report, and what is the true airspeed?

Reported (equivalent) airspeed:

$$V_e = \sqrt{\frac{2 \times 180}{1.225}} = 17.14\ \text{m/s}$$

True airspeed:

$$V = \sqrt{\frac{2 \times 180}{1.058}} = 18.45\ \text{m/s}$$

The ratio is $1/\sqrt{\sigma} = 1/\sqrt{0.8637} = 1.076$. The drone covers ground 7.6% faster than the reading suggests. Its stall speed in terms of the *reported* number is unchanged, so the stall margin set in the autopilot stays valid. Its flight-time estimate and wind estimate do need the correction.

## What an aerodynamic force can depend on

Put a body in a wind. What can the force $F$ on it depend on? For a given shape held at a given angle, the physics offers only these:

- the density of the fluid, $\rho$
- the speed of the flow, $V$
- the size of the body, a reference length $l$
- the viscosity of the fluid, $\mu$ (its resistance to shearing, in Pa s)
- the speed of sound in the fluid, $a$ (a measure of how easily it compresses)

So $F = f(\rho, V, l, \mu, a)$: one unknown function of five variables. Mapping it by experiment looks hopeless. Ten values of each variable would need 100 000 tests. Dimensional analysis, from [[foundations/units]], collapses the problem.

There are six quantities and three base dimensions: mass M, length L and time T. The Buckingham pi theorem says the relation can be rewritten using $6 - 3 = 3$ dimensionless groups. Choose $\rho$, $V$ and $l$ as the repeating variables, because between them they contain all three dimensions, and combine each remaining quantity with them.

**Group 1, from the force.** Seek exponents so that $\Pi_1 = F\rho^x V^y l^z$ has no dimensions. The dimensions are $[F] = \text{M L T}^{-2}$, $[\rho] = \text{M L}^{-3}$, $[V] = \text{L T}^{-1}$ and $[l] = \text{L}$. Balance each base dimension:

- M: $1 + x = 0$, so $x = -1$
- T: $-2 - y = 0$, so $y = -2$
- L: $1 - 3x + y + z = 0$, so $1 + 3 - 2 + z = 0$ and $z = -2$

$$\Pi_1 = \frac{F}{\rho V^2 l^2}$$

**Group 2, from the viscosity.** $[\mu] = \text{M L}^{-1}\text{T}^{-1}$. The same method gives $\Pi_2 = \mu/(\rho V l)$. Its reciprocal is the **Reynolds number**:

$$Re = \frac{\rho V l}{\mu}$$

**Group 3, from the speed of sound.** $a$ and $V$ have the same dimensions, so $\Pi_3 = a/V$. Its reciprocal is the **Mach number**:

$$M = \frac{V}{a}$$

The whole relation is now

$$\frac{F}{\rho V^2 l^2} = \phi(Re,\ M)$$

for a given shape and angle. A function of five variables has become a function of two. By convention we write $\tfrac12\rho V^2$ instead of $\rho V^2$ so that the dynamic pressure appears, and a reference area $S$ instead of $l^2$. The left side is then a **force coefficient**:

$$C_F = \frac{F}{\tfrac12\rho V^2 S} = \phi(\text{shape},\ \text{angle},\ Re,\ M)$$

> [!key] The central result of experimental aerodynamics
> Two flows around bodies of the same shape, at the same angle, with the same Reynolds number and the same Mach number, have the same force coefficients. The bodies can be different sizes, in different fluids, at different speeds.

## Reynolds number: how much viscosity matters

The Reynolds number compares two kinds of force in the flow. Inertial forces, from accelerating the fluid around the body, scale as $\rho V^2 l^2$. Viscous forces, from layers of fluid shearing past each other, scale as $\mu (V/l)\,l^2 = \mu V l$. Their ratio is

$$\frac{\rho V^2 l^2}{\mu V l} = \frac{\rho V l}{\mu} = Re$$

It is often written with the **kinematic viscosity** $\nu = \mu/\rho$, so that $Re = Vl/\nu$. For sea-level ISA air, $\mu = 1.789 \times 10^{-5}\ \text{Pa s}$ and $\nu = 1.46 \times 10^{-5}\ \text{m}^2/\text{s}$. A quick rule at sea level is $Re \approx 68\,500 \times V \times l$ with $V$ in m/s and $l$ in metres. For a wing, $l$ is the chord: the distance from the leading edge to the trailing edge.

Air sticks to a surface. Right at the skin its speed relative to the body is zero (the **no-slip condition**), and it rises to the outer flow speed across a thin **boundary layer**. Reynolds number decides the character of that layer:

- At low $Re$ the boundary layer is **laminar**: smooth layers sliding over each other. Friction is low, but a laminar layer separates easily from a curved surface.
- At high $Re$ the layer becomes **turbulent**: full of small eddies that mix fast outer air down towards the wall. Friction is higher, but the layer clings to the surface much better.
- On a smooth flat plate the change, called **transition**, happens where the Reynolds number based on distance from the leading edge reaches roughly $5 \times 10^5$.

| Flyer | Typical chord (m) | Typical speed (m/s) | Reynolds number |
|---|---|---|---|
| Fruit fly wing | 0.001 | 2 | about 150 |
| Paper aeroplane | 0.08 | 4 | about 20 000 |
| Small drone propeller blade | 0.02 | 60 | about 80 000 |
| RC glider | 0.18 | 10 | about 120 000 |
| Light aircraft | 1.5 | 60 | about 6 million |
| Airliner at cruise | 4.2 | 230 | about 25 million |

Below about $Re = 100\,000$ aerofoils behave differently. The laminar layer can separate and reattach as a bubble, maximum lift falls and drag rises. This is why a model built as an exact small copy of a full-size aircraft flies worse than the original, and why small models use thin, sharp-nosed sections.

> [!real] Dimples on a golf ball
> A golf ball flies at a Reynolds number of about 100 000 to 200 000. A smooth ball at that Reynolds number has a laminar boundary layer that separates early and leaves a wide, low-pressure wake. The dimples trip the layer to turbulent. It stays attached further round the ball, the wake narrows, and the drag coefficient falls from about 0.5 to about 0.25. Cyclists' skinsuits and the seam on a cricket ball use the same effect.

### Worked example: Reynolds and Mach numbers of a glider and an airliner

Compare an RC glider (chord 0.18 m, 10 m/s, sea level) with an airliner (chord 4.19 m, Mach 0.78 at 11 km, where $\rho = 0.3639\ \text{kg/m}^3$, $\mu = 1.422 \times 10^{-5}\ \text{Pa s}$ and $a = 295.1\ \text{m/s}$).

Glider:

$$Re = \frac{1.225 \times 10 \times 0.18}{1.789 \times 10^{-5}} = 1.23 \times 10^{5} \qquad M = \frac{10}{340.3} = 0.029$$

Airliner: the true airspeed is $V = 0.78 \times 295.1 = 230.2\ \text{m/s}$.

$$Re = \frac{0.3639 \times 230.2 \times 4.19}{1.422 \times 10^{-5}} = 2.47 \times 10^{7}$$

The airliner's Reynolds number is 200 times larger and its Mach number 27 times larger. The two flows are not similar, and coefficients measured on one do not apply to the other. Note that the thin air at altitude lowers $Re$: at sea level and the same true speed the airliner's value would be about three times higher.

## Mach number: how much compressibility matters

Pressure disturbances travel through air at the **speed of sound**. For an ideal gas,

$$a = \sqrt{\gamma R T}$$

where $\gamma = 1.4$ is the ratio of specific heats for air. The speed of sound depends only on temperature: $340.3\ \text{m/s}$ at $15^\circ\text{C}$ and $295.1\ \text{m/s}$ at $-56.5^\circ\text{C}$. The same true airspeed is therefore a higher Mach number at altitude.

A body announces its arrival to the air ahead by pressure waves. When $M$ is small those waves race far ahead and the air moves aside smoothly with almost no change in density. As $M$ rises the air is squeezed. A useful estimate is that the fractional density change at a stagnation point is about $M^2/2$. At $M = 0.3$ that is 4.5%, which is the usual limit for treating air as **incompressible**. Below it, Bernoulli's equation in the simple form above is accurate to a few percent.

| Regime | Mach number | What changes |
|---|---|---|
| Incompressible | below 0.3 | density constant; coefficients depend on $Re$ only |
| Subsonic compressible | 0.3 to about 0.8 | pressure changes are amplified; lift slope rises |
| Transonic | about 0.8 to 1.2 | local supersonic patches and shock waves; drag rises steeply |
| Supersonic | 1.2 to 5 | shock waves everywhere; different aerofoil shapes needed |
| Hypersonic | above 5 | intense heating; chemistry of air matters |

Dynamic pressure can be written in terms of Mach number. Substitute $\rho = p/(RT)$ and $V^2 = M^2\gamma R T$:

$$q = \tfrac12\rho V^2 = \tfrac12\,\frac{p}{RT}\,M^2\gamma RT = \tfrac12\gamma p M^2$$

At a given Mach number the air loads depend only on the static pressure. An airliner at $M = 0.78$ and 11 km has $q = 0.5 \times 1.4 \times 22\,632 \times 0.78^2 = 9640\ \text{Pa}$, the same as flying at only 125 m/s at sea level.

> [!real] Propeller and rotor tips
> The tip of a spinning blade moves much faster than the aircraft. A 0.25 m diameter drone propeller at 12 000 rev/min has a tip speed of $\pi \times 0.25 \times 200 = 157\ \text{m/s}$, about Mach 0.46. Helicopter rotors are designed to keep the advancing tip below about Mach 0.9, because shock waves there cost power and make the characteristic loud slapping noise. This Mach limit, not engine power, is the main reason helicopters are slow.

## Force and moment coefficients

The resultant aerodynamic force on an aircraft is split into two components defined by the oncoming flow, not by the aircraft or the ground:

- **Lift** $L$ acts at right angles to the oncoming flow.
- **Drag** $D$ acts along the oncoming flow.

There is also a **pitching moment** $M_p$ about a chosen point, which tries to rotate the nose up or down. The standard coefficients are

$$C_L = \frac{L}{qS} \qquad C_D = \frac{D}{qS} \qquad C_m = \frac{M_p}{qSc}$$

where $S$ is a reference area and $c$ a reference length, normally the mean chord. The moment needs the extra length to stay dimensionless.

The reference area is a convention, and you must always check which one is being used:

| Object | Usual reference area |
|---|---|
| Aircraft, wing, glider | wing planform area (seen from above) |
| Car, cyclist, rocket, parachute | frontal area (seen from the front) |
| Propeller, rotor, wind turbine | disc area swept by the blades |
| Ship hull, airship | wetted area or volume to the power 2/3 |

For a two-dimensional wing section we use forces per unit span, $L'$ in N/m, and lower-case coefficients: $c_l = L'/(qc)$ and $c_d = D'/(qc)$.

### Worked example: from wind-tunnel readings to full-size forces

A 1:5 model of an RC aircraft has wing area $0.12\ \text{m}^2$. In a wind tunnel at 30 m/s with air density $1.20\ \text{kg/m}^3$, the balance reads 38.9 N of lift and 2.6 N of drag. Find $C_L$ and $C_D$. Then predict the lift and drag of the full-size aircraft at 22 m/s at sea level, at the same angle of attack.

Tunnel dynamic pressure: $q = \tfrac12 \times 1.20 \times 30^2 = 540\ \text{Pa}$.

$$C_L = \frac{38.9}{540 \times 0.12} = 0.600 \qquad C_D = \frac{2.6}{540 \times 0.12} = 0.0401$$

The full-size wing is 5 times larger in every length, so 25 times larger in area: $S = 3.0\ \text{m}^2$. Flight dynamic pressure: $q = \tfrac12 \times 1.225 \times 22^2 = 296.5\ \text{Pa}$.

$$L = 296.5 \times 3.0 \times 0.600 = 534\ \text{N} \qquad D = 296.5 \times 3.0 \times 0.0401 = 35.7\ \text{N}$$

How far can we trust this? Both Mach numbers are below 0.1, so compressibility is not an issue. But the model's Reynolds number, with a 0.06 m chord, is about $1.2 \times 10^5$, while the aircraft's, with a 0.30 m chord, is about $4.5 \times 10^5$. The model sits in the awkward low-$Re$ range, so the real aircraft will probably have slightly lower drag and higher maximum lift than the test suggests. The lift prediction in the middle of the range is the most reliable number.

### Worked example: matching Reynolds number in a wind tunnel

A light aircraft has a wing chord of 1.5 m and wing area $16\ \text{m}^2$. It cruises at 60 m/s at 2000 m, where $\rho = 1.0065\ \text{kg/m}^3$ and $\mu = 1.726 \times 10^{-5}\ \text{Pa s}$. A 1:8 model is to be tested at the full-scale Reynolds number. (a) What speed is needed in a sea-level atmospheric tunnel? (b) What speed is needed in a tunnel pressurised to 5 atmospheres at $15^\circ\text{C}$? (c) At $C_L = 0.45$, compare the lift on the model in the pressurised tunnel with the lift on the aircraft.

**(a)** Set $Re_\text{model} = Re_\text{full}$:

$$\frac{\rho_m V_m c_m}{\mu_m} = \frac{\rho V c}{\mu} \qquad\Longrightarrow\qquad V_m = V\,\frac{\rho}{\rho_m}\,\frac{\mu_m}{\mu}\,\frac{c}{c_m}$$

$$V_m = 60 \times \frac{1.0065}{1.225} \times \frac{1.789}{1.726} \times 8 = 409\ \text{m/s}$$

That is Mach 1.20 in the tunnel, while the aircraft flies at $60/332.5 = $ Mach 0.18. The Reynolds numbers would match but the flow would be full of shock waves. The test would be meaningless.

**(b)** Viscosity depends on temperature and hardly at all on pressure, while density is proportional to pressure. At 5 atmospheres $\rho_m = 5 \times 1.225 = 6.125\ \text{kg/m}^3$, so the required speed falls by a factor of 5:

$$V_m = \frac{409}{5} = 81.8\ \text{m/s}$$

This is Mach 0.24: still incompressible, like the aircraft. Both similarity parameters are now satisfied closely enough.

**(c)** The model wing area is $16/8^2 = 0.25\ \text{m}^2$. Dynamic pressures:

$$q_m = \tfrac12 \times 6.125 \times 81.8^2 = 20\,480\ \text{Pa} \qquad q = \tfrac12 \times 1.0065 \times 60^2 = 1812\ \text{Pa}$$

$$L_m = 20\,480 \times 0.25 \times 0.45 = 2304\ \text{N} \qquad L = 1812 \times 16 \times 0.45 = 13\,040\ \text{N}$$

The small model carries nearly 18% of the full aircraft's lift on 1/64 of the area. Its wing loading is 11 times higher than the real wing's. Models for pressurised tunnels are machined from solid steel for this reason.

> [!real] Cold, dense wind tunnels
> Matching the Reynolds number of a large airliner with a model a few metres across needs more than pressure. The European Transonic Windtunnel in Cologne circulates nitrogen cooled to as low as about 110 K at pressures up to about 4.5 bar. Cold gas is denser and less viscous, which raises $Re$, and its lower speed of sound means the required Mach number is reached at a lower speed and fan power. NASA's National Transonic Facility in Virginia works the same way.

## Going deeper

The models in this lesson are deliberately simple. Each has a limit, and each limit opens onto more advanced theory.

### Geopotential altitude

We integrated the hydrostatic equation with $g$ constant. In fact gravity weakens with height as $g = g_0\,[r/(r + z)]^2$, where $z$ is the geometric height and $r = 6357\ \text{km}$ is the Earth radius used by the ISA. The standard keeps the simple formulae by redefining the height variable. The **geopotential altitude** $h$ is defined by $g_0\,\mathrm{d}h = g\,\mathrm{d}z$, which integrates to

$$h = \frac{r\,z}{r + z}$$

All ISA tables are written in terms of $h$. At a geometric height of 11 000 m, $h = 10\,981\ \text{m}$: a difference of 0.17%. For aircraft the distinction is negligible. For a sounding rocket at 100 km it is 1.5%.

### A general layer

The method of the troposphere works for any layer with a constant lapse rate $\lambda$ starting from base values $p_b$, $T_b$ at height $h_b$:

$$\frac{p}{p_b} = \left(\frac{T_b - \lambda (h - h_b)}{T_b}\right)^{g/(R\lambda)}$$

As $\lambda \to 0$ this tends to the exponential law, since $(1 - x/n)^n \to e^{-x}$. The full ISA is a stack of seven such layers reaching 86 km. Above 20 km the temperature rises again, because ozone absorbs ultraviolet light and warms the upper stratosphere.

### Humidity

The gas constant $R = 287.05\ \text{J/(kg K)}$ is for dry air. Water vapour has a molar mass of 18 g/mol against 29 g/mol for dry air, so replacing some air molecules with water molecules makes the mixture *lighter*. Humid air is less dense than dry air at the same pressure and temperature. The effect is small, about 1% on a hot, humid day, but it adds to the density altitude.

### Compressible flow and the pitot tube

Bernoulli's equation assumed constant density. When air is brought to rest without friction or heat transfer, the exact relation between total and static pressure for an ideal gas is the **isentropic** formula

$$\frac{p_0}{p} = \left(1 + \frac{\gamma - 1}{2}M^2\right)^{\gamma/(\gamma - 1)}$$

Expanding it as a series in $M^2$ (a linear approximation followed by higher terms, in the sense of [[foundations/derivatives]]) gives

$$p_0 - p = q\left(1 + \frac{M^2}{4} + \frac{M^4}{40} + \dots\right)$$

The bracket is the correction to the incompressible result. At $M = 0.3$ it is 1.023, an error of about 2%. That justifies the incompressible limit of $M = 0.3$ quantitatively.

### Worked example: a pitot tube at cruise

An airliner cruises at $M = 0.78$ at 11 km ($p = 22\,632\ \text{Pa}$, $\rho = 0.3639\ \text{kg/m}^3$, $a = 295.1\ \text{m/s}$). Find the pressure difference its pitot-static system measures. What true airspeed would the incompressible formula give from that reading, and how wrong is it?

Total-to-static ratio:

$$\frac{p_0}{p} = \left(1 + 0.2 \times 0.78^2\right)^{3.5} = 1.1217^{3.5} = 1.4947$$

Measured difference: $p_0 - p = 22\,632 \times 0.4947 = 11\,195\ \text{Pa}$.

True dynamic pressure: $q = \tfrac12 \times 1.4 \times 22\,632 \times 0.78^2 = 9638\ \text{Pa}$. The measured difference is 16% larger than $q$, in agreement with the series: $1 + 0.152 + 0.009 = 1.161$.

Incompressible estimate of speed:

$$V = \sqrt{\frac{2 \times 11\,195}{0.3639}} = 248.0\ \text{m/s}$$

The true airspeed is $0.78 \times 295.1 = 230.2\ \text{m/s}$. The simple formula over-reads by 7.8%. Air data computers on fast aircraft therefore solve the isentropic relation for $M$ first, then use a measured temperature to find $a$ and the true airspeed.

### Where the continuum ends

The **mean free path** is the average distance a molecule travels between collisions. At sea level it is about 70 nanometres. It grows in inverse proportion to density, and at 100 km it is of the order of 0.1 m, comparable with the size of a small satellite. There the air no longer behaves as a continuum, the no-slip condition fails, and forces must be found by counting molecular impacts. The ratio of mean free path to body size is the **Knudsen number**, a third similarity parameter that matters only at the edge of space. You will meet that region again in [[aerospace/rockets-orbits]].

## Explore it

```lab
title: Flying through the standard atmosphere
intro: Climb through the troposphere and watch what happens to the air, to your dynamic pressure and to your Reynolds and Mach numbers.
var h = 0 | 0..11000 step 100 | Altitude | m
var V = 20 | 2..250 step 1 | True airspeed | m/s
var dT = 0 | -30..30 step 1 | Temperature above standard | K
var c = 0.25 | 0.05..5 step 0.05 | Wing chord | m
out T = 288.15 - 0.0065*h + dT | Air temperature | K
out p = 101325*((288.15 - 0.0065*h)/288.15)^5.256 | Pressure | Pa
out rho = p/(287.05*T) | Density | kg/m³
out q = 0.5*rho*V^2 | Dynamic pressure | Pa
out Ve = V*sqrt(rho/1.225) | Equivalent airspeed | m/s
out M = V/sqrt(1.4*287.05*T) | Mach number |
out Re = rho*V*c/(1.458e-6*T^1.5/(T + 110.4))/1000000 | Reynolds number | million
plot rho vs h | Density against altitude
line half = 0.6125 | Half of sea-level density
try: Predict the altitude at which the density is half its sea-level value, then find it on the plot. Now set the temperature 20 K above standard and find it again. Next hold the true airspeed at 100 m/s and climb from 0 to 11 000 m. Which of q, Mach number and Reynolds number rise and which fall? Explain each change using its formula.
```

## Formulas to know

- $p = \rho R T$ :: ideal gas law for air, with $R = 287.05\ \text{J/(kg K)}$ and $T$ in kelvin
- $\dfrac{\mathrm{d}p}{\mathrm{d}h} = -\rho g$ :: hydrostatic equation: pressure falls with height at a rate set by the local density
- $T = T_0 - \lambda h$ :: ISA temperature in the troposphere, with $T_0 = 288.15\ \text{K}$ and $\lambda = 0.0065\ \text{K/m}$
- $\dfrac{p}{p_0} = \left(\dfrac{T}{T_0}\right)^{5.256}$ :: ISA pressure up to 11 km
- $\sigma = \dfrac{\rho}{\rho_0} = \left(\dfrac{T}{T_0}\right)^{4.256}$ :: ISA density ratio up to 11 km
- $p = p_{11}\exp\!\left(-\dfrac{h - 11\,000}{6342}\right)$ :: ISA pressure from 11 km to 20 km, where the temperature is constant at 216.65 K
- $q = \tfrac12\rho V^2 = \tfrac12\gamma p M^2$ :: dynamic pressure, the scale of every aerodynamic force
- $V_e = V\sqrt{\sigma}$ :: equivalent airspeed from true airspeed
- $Re = \dfrac{\rho V l}{\mu} = \dfrac{V l}{\nu}$ :: Reynolds number, the ratio of inertial to viscous forces
- $M = \dfrac{V}{a},\quad a = \sqrt{\gamma R T}$ :: Mach number and the speed of sound, which depends on temperature only
- $C_L = \dfrac{L}{qS},\quad C_D = \dfrac{D}{qS},\quad C_m = \dfrac{M_p}{qSc}$ :: lift, drag and pitching-moment coefficients

## Watch out

- Use kelvin in every gas-law and atmosphere calculation. Putting $15$ in place of $288.15$ is the most common error in this topic.
- The troposphere formulae stop at 11 km. Above that, start from the 11 km values and use the exponential law.
- A pitot tube measures dynamic pressure, not speed. Turning it into true airspeed needs the actual density.
- Reynolds number needs a stated length. For wings it is the chord, for a sphere or cylinder the diameter, for a boundary layer the distance from the leading edge.
- Mach number is speed divided by the *local* speed of sound, which falls with temperature. 250 m/s is Mach 0.73 at sea level and Mach 0.85 at 11 km.
- A coefficient means nothing without its reference area. A car's $C_D$ of 0.3 on frontal area and a wing's $C_D$ of 0.03 on planform area cannot be compared directly.
- Matching speed between a model and the real thing does not make the flows similar. Matching Reynolds and Mach numbers does.
- Lift and drag are defined relative to the oncoming air, not relative to the ground or the aircraft's axis.

## Check yourself

1. [mcq] The speed of sound in air depends on
   - ( ) pressure only
   - ( ) density only
   - (x) temperature only
   - ( ) altitude directly, whatever the temperature
   > $a = \sqrt{\gamma R T}$. Pressure and density do not appear separately. Altitude matters only through temperature.
2. [mcq] On a day when the pressure is unchanged but the temperature rises from $5^\circ\text{C}$ to $30^\circ\text{C}$, the air density
   - ( ) rises, because hot molecules push harder
   - (x) falls by about 8%
   - ( ) falls by a factor of 6
   - ( ) does not change
   > $\rho = p/(RT)$ with $T$ in kelvin. The ratio is $278.15/303.15 = 0.918$. Using Celsius would give the absurd factor of 6.
3. [mcq] In the ISA troposphere, pressure falls with height faster than density does because
   - ( ) gravity gets weaker with height
   - (x) temperature also falls, and $\rho = p/(RT)$
   - ( ) the air becomes more humid
   - ( ) the gas law fails at altitude
   > Density is proportional to $p/T$. As $T$ falls, it partly offsets the fall in $p$, so $\rho/\rho_0 = (T/T_0)^{4.256}$ while $p/p_0 = (T/T_0)^{5.256}$.
4. [mcq] An aircraft climbs while its pilot holds a constant indicated (equivalent) airspeed. Its true airspeed
   - ( ) stays the same
   - ( ) decreases
   - (x) increases
   - ( ) falls to zero at the tropopause
   > $V = V_e/\sqrt{\sigma}$. As density falls, the same dynamic pressure needs a higher true speed.
5. [mcq] The force on a body depends on $\rho$, $V$, $l$, $\mu$ and $a$. How many independent dimensionless groups describe the problem?
   - ( ) 2
   - (x) 3
   - ( ) 5
   - ( ) 6
   > Six quantities (including the force) and three base dimensions give $6 - 3 = 3$ groups: the force coefficient, the Reynolds number and the Mach number.
6. [mcq] The Reynolds number is best described as
   - ( ) the ratio of flow speed to the speed of sound
   - ( ) the ratio of lift to drag
   - (x) the ratio of inertial forces to viscous forces in the flow
   - ( ) the ratio of dynamic pressure to static pressure
   > $Re = \rho V l/\mu$ compares $\rho V^2 l^2$ with $\mu V l$.
7. [mcq] A half-size model is tested at the same angle, the same Reynolds number and the same Mach number as the full-size wing. Which statement is correct?
   - ( ) The forces on the model equal the forces on the wing
   - (x) The force coefficients are equal, but the forces differ
   - ( ) Neither forces nor coefficients can be compared
   - ( ) The coefficients are halved
   > Similarity guarantees equal coefficients. Forces also depend on $q$ and $S$, which differ.
8. [mcq] Why can air be treated as incompressible below about Mach 0.3?
   - ( ) Air cannot be compressed at low speed
   - ( ) Viscosity is negligible there
   - (x) Density changes in the flow are only a few percent
   - ( ) The speed of sound becomes infinite
   > The density change at a stagnation point is about $M^2/2$, which is 4.5% at $M = 0.3$.
9. [num] A barometer reads 95.0 kPa and the temperature is $5^\circ\text{C}$. Find the air density in kg/m³. Use $R = 287.05\ \text{J/(kg K)}$.
   = 1.190 ± 0.01 kg/m³ | calc: 95000/(287.05*278.15)
   > $T = 278.15\ \text{K}$. $\rho = p/(RT) = 95\,000/(287.05 \times 278.15) = 1.190\ \text{kg/m}^3$.
10. [num] Find the ISA temperature at 7000 m, in kelvin.
   = 242.65 ± 0.3 K | calc: 288.15-6.5*7
   > $T = 288.15 - 0.0065 \times 7000 = 242.65\ \text{K}$, which is $-30.5^\circ\text{C}$.
11. [num] Find the dynamic pressure, in Pa, of sea-level ISA air ($\rho = 1.225\ \text{kg/m}^3$) moving at 25 m/s.
   = 383 ± 3 Pa | calc: 0.5*1.225*25^2
   > $q = \tfrac12 \times 1.225 \times 625 = 383\ \text{Pa}$.
12. [num] A pitot-static sensor on a model aircraft at sea level ($\rho = 1.225\ \text{kg/m}^3$) reads 95 Pa. Find the airspeed in m/s.
   = 12.45 ± 0.15 m/s | calc: sqrt(2*95/1.225)
   > $V = \sqrt{2 \times 95/1.225} = 12.45\ \text{m/s}$.
13. [num] Find the speed of sound, in m/s, in air at $-40^\circ\text{C}$. Use $\gamma = 1.4$ and $R = 287.05\ \text{J/(kg K)}$.
   = 306.1 ± 1 m/s | calc: sqrt(1.4*287.05*233.15)
   > $T = 233.15\ \text{K}$. $a = \sqrt{1.4 \times 287.05 \times 233.15} = 306.1\ \text{m/s}$.
14. [num] A model wing of chord 0.25 m flies at 15 m/s at sea level, where $\nu = 1.46 \times 10^{-5}\ \text{m}^2/\text{s}$. Find the Reynolds number. Give your answer in thousands (so 250 000 is entered as 250).
   = 257 ± 3 thousand | calc: 15*0.25/1.46e-5/1000
   > $Re = Vc/\nu = 15 \times 0.25/(1.46 \times 10^{-5}) = 2.57 \times 10^5$, or 257 thousand.
15. [num] A car has frontal area $2.2\ \text{m}^2$. At 30 m/s in air of density $1.2\ \text{kg/m}^3$ its drag is 420 N. Find its drag coefficient based on frontal area.
   = 0.354 ± 0.005 | calc: 420/(0.5*1.2*30^2*2.2)
   > $q = \tfrac12 \times 1.2 \times 900 = 540\ \text{Pa}$. $C_D = 420/(540 \times 2.2) = 0.354$.
16. [num] Find the ISA pressure at 5000 m, in kPa.
   = 54.0 ± 0.5 kPa | calc: 101.325*(255.65/288.15)^5.256
   > $T = 288.15 - 32.5 = 255.65\ \text{K}$. $p = 101.325 \times (255.65/288.15)^{5.256} = 54.0\ \text{kPa}$.
17. [num] An aircraft at 8000 m in the ISA ($\sigma = 0.4287$) shows an equivalent airspeed of 80 m/s. Find its true airspeed in m/s.
   = 122.2 ± 1.2 m/s | calc: 80/sqrt(0.4287)
   > $V = V_e/\sqrt{\sigma} = 80/\sqrt{0.4287} = 122.2\ \text{m/s}$.
18. [num] Find the ISA pressure at 16 000 m, in kPa. Use $p_{11} = 22.632\ \text{kPa}$ and $T = 216.65\ \text{K}$ above 11 km.
   = 10.29 ± 0.1 kPa | calc: 22.632*exp(-9.80665*5000/(287.05*216.65))
   > Isothermal layer: $p = p_{11}\exp[-g(h - h_{11})/(RT)]$. The exponent is $-9.80665 \times 5000/(287.05 \times 216.65) = -0.788$, so $p = 22.632 \times 0.4545 = 10.29\ \text{kPa}$.
19. [num] At what altitude in the ISA, in metres, is the air density exactly half its sea-level value?
   = 6660 ± 60 m | calc: (288.15-288.15*0.5^(1/4.256))/0.0065
   > Set $(T/T_0)^{4.256} = 0.5$, so $T/T_0 = 0.5^{1/4.256} = 0.8497$ and $T = 244.84\ \text{K}$. Then $h = (288.15 - 244.84)/0.0065 = 6660\ \text{m}$. This is inside the troposphere, so the formula is valid.
20. [num] An airfield has a pressure altitude of 1600 m, and the temperature is $32^\circ\text{C}$. By what percentage is the true take-off speed higher than at ISA sea level? Assume take-off needs the same dynamic pressure.
   = 13.3 ± 0.4 % | calc: (sqrt(1.225/(101325*((288.15-0.0065*1600)/288.15)^5.256/(287.05*305.15)))-1)*100
   > Pressure at 1600 m in the ISA: $T_\text{ISA} = 277.75\ \text{K}$, $p = 101\,325 \times (277.75/288.15)^{5.256} = 83\,520\ \text{Pa}$. Actual density: $\rho = 83\,520/(287.05 \times 305.15) = 0.9535\ \text{kg/m}^3$. Same $q$ means $V \propto 1/\sqrt{\rho}$: $\sqrt{1.225/0.9535} = 1.133$, so 13.3% faster.
21. [num] A weather balloon is filled with $1.5\ \text{m}^3$ of helium at ISA sea level. Assume the helium stays at the pressure and temperature of the surrounding air. Find its volume in m³ at 20 km, where $p = 5475\ \text{Pa}$ and $T = 216.65\ \text{K}$.
   = 20.9 ± 0.3 m³ | calc: 1.5*(101325/5475)*(216.65/288.15)
   > The mass of helium is fixed, so $pV/T$ is constant. $V = 1.5 \times (101\,325/5475) \times (216.65/288.15) = 20.9\ \text{m}^3$. The volume grows 14-fold and the diameter by $14^{1/3} = 2.4$.
22. [num] An airliner of mass 64 000 kg and wing area $122.6\ \text{m}^2$ cruises level at Mach 0.78 at 11 km, where $p = 22\,632\ \text{Pa}$. Find its lift coefficient. Use $g = 9.80665\ \text{m/s}^2$ and $\gamma = 1.4$.
   = 0.531 ± 0.006 | calc: 64000*9.80665/(0.5*1.4*22632*0.78^2*122.6)
   > $q = \tfrac12\gamma p M^2 = 0.5 \times 1.4 \times 22\,632 \times 0.78^2 = 9638\ \text{Pa}$. Level flight means $L = mg = 627\,600\ \text{N}$. $C_L = L/(qS) = 627\,600/(9638 \times 122.6) = 0.531$.
23. [num] A 1:5 model of a wing (full-size chord 0.30 m, flight speed 20 m/s in air with $\nu = 1.46 \times 10^{-5}\ \text{m}^2/\text{s}$ and $\rho = 1.225\ \text{kg/m}^3$) is tested in a water tunnel ($\nu = 1.0 \times 10^{-6}\ \text{m}^2/\text{s}$, $\rho = 1000\ \text{kg/m}^3$) at the full-size Reynolds number. Find the ratio of the force on the model to the force on the full-size wing.
   = 3.83 ± 0.06 | calc: (1000/1.225)*((20*(1.0e-6/1.46e-5)*5)/20)^2/25
   > Equal $Re$: $V_m = V(\nu_m/\nu)(c/c_m) = 20 \times (1/14.6) \times 5 = 6.85\ \text{m/s}$. Equal coefficients, so the force ratio is $(\rho_m/\rho)(V_m/V)^2(l_m/l)^2 = 816.3 \times 0.1173 \times 0.04 = 3.83$. The small model in slow water feels nearly four times the force.
24. [open] Starting from a force balance on a thin slab of air, derive the ISA formula for pressure in the troposphere. State each assumption you make.
   > Mark scheme: slab of area $A$ and thickness $\mathrm{d}h$ in equilibrium gives $\mathrm{d}p = -\rho g\,\mathrm{d}h$ (assumes still air, constant $g$). Ideal gas law $\rho = p/(RT)$ (dry air) gives $\mathrm{d}p/p = -g\,\mathrm{d}h/(RT)$. Assume a constant lapse rate, $T = T_0 - \lambda h$, so $\mathrm{d}h = -\mathrm{d}T/\lambda$. Integrate both sides from sea level: $\ln(p/p_0) = [g/(R\lambda)]\ln(T/T_0)$. Hence $p/p_0 = (T/T_0)^{g/(R\lambda)}$ with exponent 5.256. A full answer notes the formula is valid only to 11 km.
25. [open] A team wants to predict the drag of a new racing bicycle and rider by testing a 1:4 scale model in a small wind tunnel at the real riding speed of 15 m/s. Explain why the result may be misleading, and suggest two ways to do the test better.
   > Mark scheme: similarity needs equal Reynolds number, not equal speed. At the same speed in the same air the model's $Re$ is a quarter of the real value, so the boundary layer may be laminar where the real one is turbulent, separation moves and $C_D$ changes (the drag-crisis effect seen on golf balls). Mach number is small in both cases so it does not matter. Better tests: run the model four times faster (60 m/s, still Mach 0.18); use a pressurised or water tunnel to raise $Re$; test at full scale; add trip strips to force transition where it occurs on the real rider. Credit for noting that forces must then be scaled using coefficients and the correct reference area.
26. [open] A quadcopter hovers easily at a sea-level test site in winter. The same aircraft, with the same payload, struggles to climb at a mountain site at 3000 m on a warm day. Explain why using the ideas of this lesson, and say what the designer could change.
   > Mark scheme: thrust of a propeller is a force coefficient times $\rho$ times (tip speed)$^2$ times area. At 3000 m ISA density is 74% of sea level and a warm day lowers it further (density altitude is higher than true altitude). For the same thrust the propellers must spin faster by about $1/\sqrt{\sigma}$, about 16% or more, which may exceed the motors' speed or current limit and needs more power. Options: larger diameter or higher-pitch propellers, lower mass, higher-voltage battery or higher-speed motors, accept a lower payload. Credit for noting the barometric altimeter reads pressure altitude, not density altitude.

## Key terms

- **Continuum**: a model of a fluid as a smooth material with properties defined at every point, valid when the body is much larger than the molecular mean free path.
- **Ideal gas law**: the relation $p = \rho R T$ linking pressure, density and absolute temperature.
- **Hydrostatic equation**: $\mathrm{d}p/\mathrm{d}h = -\rho g$, the balance between pressure change and the weight of still fluid.
- **International Standard Atmosphere (ISA)**: the agreed model of how temperature, pressure and density vary with altitude.
- **Lapse rate**: the rate at which temperature falls with height, 6.5 K per km in the ISA troposphere.
- **Tropopause**: the boundary at 11 km in the ISA between the troposphere and the stratosphere.
- **Scale height**: the height over which pressure falls by a factor of $e$ in an isothermal layer, $RT/g$.
- **Density altitude**: the ISA altitude that has the same density as the air you are actually in.
- **Dynamic pressure**: $q = \tfrac12\rho V^2$, the kinetic energy per unit volume of the oncoming air.
- **Stagnation point**: a point on a body where the flow is brought to rest and the pressure equals the total pressure.
- **Equivalent airspeed**: the speed at sea-level density that would give the same dynamic pressure, $V_e = V\sqrt{\sigma}$.
- **Viscosity**: a fluid's resistance to shearing, $\mu$, measured in Pa s.
- **Boundary layer**: the thin layer next to a surface in which the flow speed rises from zero to the outer value.
- **Reynolds number**: $Re = \rho V l/\mu$, the ratio of inertial to viscous forces.
- **Mach number**: $M = V/a$, the ratio of flow speed to the local speed of sound.
- **Force coefficient**: a force divided by dynamic pressure and a reference area, such as $C_L$ or $C_D$.
