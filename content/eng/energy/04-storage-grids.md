---
id: storage-grids
title: Storage and grids: keeping supply and demand in step
stage: Systems and storage
minutes: 100
summary: Size a battery, a pumped-hydro scheme or a hot-water store for a job, account for every loss on the way in and out, choose an inverter, and explain how a grid holds its frequency.
real: How a battery in South Australia steadied a grid within a fraction of a second of a power station failing
keywords: battery, energy storage, battery capacity, amp hours to watt hours, c-rate, internal resistance, voltage sag, battery gets hot, battery runs out overnight, how long will my battery last, depth of discharge, round-trip efficiency, battery pack, series and parallel cells, pumped hydro, thermal storage, hot water tank, flywheel, supercapacitor, hydrogen storage, inverter, dc to ac, pure sine wave, rms voltage, what size inverter do I need, grid frequency, inertia, blackout, power bank, self-consumption
builds: e-bike, power bank, solar phone charger, off-grid weather station, camper van power system, home battery, electric go-kart, drone, solar water heater, uninterruptible power supply, electric skateboard
prereq: solar-pv
---

## First look

An electricity grid is the largest machine people have built, and it has a strange property: it stores almost nothing. The power going in from generators must match the power coming out to users at every instant, to within a small fraction of a percent. For a century that match was kept by burning more or less fuel. Wind and solar farms cannot be told when to generate, so the match must increasingly be kept another way: by storing energy when there is a surplus and releasing it when there is a shortage.

The same problem appears on your workbench. A solar panel charges by day and the load runs at night. An e-bike must deliver bursts of power that no small generator could supply directly. In this lesson you will learn how to describe any energy store with a handful of numbers, how batteries, pumped hydro and thermal stores work and what each is good for, how an inverter turns a battery's direct current into mains-like alternating current, and how a grid's frequency reveals the balance between supply and demand.

## What every store has in common

Any energy store, from a coin cell to a mountain reservoir, is described by the same few quantities.

- **Energy capacity** $E$, in Wh, kWh or MWh: how much it holds.
- **Power rating** $P$, in W, kW or MW: how fast it can be filled or emptied.
- **Duration** $t_d = E/P$: how long it can run at full power.
- **Round-trip efficiency** $\eta_{rt}$: the energy got out divided by the energy put in.
- **State of charge** (SoC): the fraction of the capacity currently stored.
- **Self-discharge**: how fast it leaks when left alone.
- **Lifetime**: how many charge-discharge cycles, or years, it survives.

Power and energy are separate design choices. A store built for a short, sharp job has a high power for its energy. A store built to carry a town through the night has the reverse.

### Round-trip efficiency

Losses occur on the way in and on the way out. If the charging path has efficiency $\eta_c$ and the discharging path $\eta_d$, then putting in $E_\text{in}$ stores $\eta_c E_\text{in}$ and returns $\eta_d\eta_c E_\text{in}$:

$$\eta_{rt} = \frac{E_\text{out}}{E_\text{in}} = \eta_c\,\eta_d .$$

Every converter between the store and the user multiplies in as well, exactly as in the efficiency chains of [[energy/energy-systems]].

| Store | Typical round-trip efficiency | Typical duration | Suits |
|---|---|---|---|
| Capacitor, supercapacitor | about 95% | seconds | bursts, regenerative braking |
| Flywheel | about 85 to 90% | seconds to minutes | smoothing, frequency support |
| Lithium-ion battery | about 85 to 95% | minutes to hours | vehicles, daily shifting |
| Lead-acid battery | about 75 to 85% | hours | cheap stand-alone systems |
| Pumped hydro | about 70 to 80% | hours to a day | bulk grid storage |
| Hot water or molten salt (heat out) | about 90% or more | hours to days | heating, solar thermal plant |
| Hydrogen (electricity to electricity) | about 30 to 40% | days to months | seasonal storage |

```figure
caption: Typical time for which each kind of store can discharge at full power, on a logarithmic time axis. No single technology covers the range from seconds to seasons.
<svg viewBox="0 0 720 350">
  <line x1="200" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="200" y1="40" x2="200" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="320.9" y1="40" x2="320.9" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="441.8" y1="40" x2="441.8" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="535.7" y1="40" x2="535.7" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="636.1" y1="40" x2="636.1" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <rect x="200" y="52" width="121" height="22" rx="5" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <rect x="268" y="92" width="133" height="22" rx="5" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <rect x="401" y="132" width="102" height="22" rx="5" fill="#e4eeb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="483" y="172" width="71" height="22" rx="5" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <rect x="442" y="212" width="139" height="22" rx="5" fill="#f0a173" stroke="#eef3e2" stroke-width="2"/>
  <rect x="536" y="252" width="140" height="22" rx="5" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <text x="188" y="68" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Supercapacitor</text>
  <text x="188" y="108" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Flywheel</text>
  <text x="188" y="148" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Lithium-ion battery</text>
  <text x="188" y="188" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Pumped hydro</text>
  <text x="188" y="228" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Heat store</text>
  <text x="188" y="268" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Hydrogen</text>
  <text x="200" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">1 s</text>
  <text x="320.9" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">1 min</text>
  <text x="441.8" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">1 hour</text>
  <text x="535.7" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">1 day</text>
  <text x="636.1" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">1 month</text>
  <text x="445" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">Time to discharge at full power</text>
</svg>
```

## Batteries: capacity, C-rate and packs

A battery stores energy chemically. The chemistry is covered in [[materials/electrochemistry]]. Here we treat a cell as a component with a rating plate.

**Capacity** is the charge a cell can deliver, in ampere-hours (Ah). **Energy** is capacity times the nominal voltage:

$$E\ (\text{Wh}) = C\ (\text{Ah}) \times V_\text{nom} .$$

Nominal voltages are set by the chemistry: about 3.6 to 3.7 V for common lithium-ion cells, 3.2 V for lithium iron phosphate, 2.0 V for a lead-acid cell and 1.2 V for nickel-metal hydride. A "20 000 mAh" power bank holds 20 Ah at about 3.7 V, which is 74 Wh. After conversion to 5 V at USB, it delivers perhaps 60 Wh, or 12 Ah at 5 V. The ampere-hour figure means nothing without the voltage.

The **C-rate** measures current relative to capacity. A current of 1C would empty the cell in one hour. For a 3 Ah cell, 1C is 3 A, 2C is 6 A and C/10 is 0.3 A:

$$\text{C-rate} = \frac{I}{C}, \qquad \text{discharge time} \approx \frac{1}{\text{C-rate}}\ \text{hours}.$$

Cells have maximum C-rates for charge and discharge. Energy cells, made for laptops and cars, hold a lot and tolerate perhaps 1C to 3C. Power cells, made for drones and tools, hold less and deliver 20C or more.

### Building a pack

Cells are joined into packs just as solar cells are joined into modules.

- $N_s$ cells **in series** multiply the voltage: $V_\text{pack} = N_s V_\text{cell}$.
- $N_p$ cells **in parallel** multiply the capacity and the current rating: $C_\text{pack} = N_p C_\text{cell}$.

A pack described as "13S4P" has 13 groups in series, each of 4 cells in parallel. The energy is the same however the cells are arranged: $E_\text{pack} = N_s N_p E_\text{cell}$.

### Depth of discharge and life

The **depth of discharge** (DoD) is the fraction of the capacity used in a cycle. Deep cycles wear a battery faster. A lithium-ion cell cycled to 100% depth might last several hundred to a thousand cycles; the same cell cycled between 20% and 80% lasts several times longer. Heat, very fast charging and storage at full charge also shorten life. A **battery management system** (BMS) measures every cell group and disconnects the pack before any cell is overcharged, over-discharged or overheated.

### Worked example: an e-bike pack

An e-bike pack is built as 13S4P from lithium-ion cells of 3.6 V, 3.0 Ah and 47 g. Find its voltage, capacity, energy, and the mass of cells. If the bike uses 15 Wh/km and only 90% of the pack's energy is used, how far does it go? What C-rate does the motor demand when it draws 500 W?

Voltage: $13 \times 3.6 = 46.8\ \text{V}$. Capacity: $4 \times 3.0 = 12\ \text{Ah}$.

Energy: $46.8 \times 12 = 562\ \text{Wh}$.

Cells: $13 \times 4 = 52$, with mass $52 \times 0.047 = 2.44\ \text{kg}$. The specific energy of the cells is $562/2.44 = 230\ \text{Wh/kg}$.

Range: $0.90 \times 562/15 = 33.7\ \text{km}$.

At 500 W the current is $500/46.8 = 10.7\ \text{A}$, which is $10.7/12 = 0.89\text{C}$. Each cell carries a quarter of that, 2.7 A. This is a gentle rate, so ordinary energy cells are suitable. A drone that empties its pack in six minutes runs at 10C and needs power cells.

## Internal resistance: voltage sag, heat and power limits

A real cell is not an ideal voltage source. To a good first approximation it behaves as an ideal source of EMF $\mathcal{E}$ (its open-circuit voltage) in series with an **internal resistance** $R$, as in [[foundations/circuits]]. When a current $I$ is drawn, the terminal voltage is

$$V = \mathcal{E} - IR .$$

Three consequences follow from this one line.

**Voltage sag.** The terminal voltage drops in proportion to the current. A pack that reads 46.8 V at rest may fall to 43 V under hard acceleration. If the sag takes the voltage below the cut-off of the controller, the device shuts down even though the battery is far from empty.

**Heat.** The power lost inside the cell is $I^{2}R$. It grows with the *square* of the current, so doubling the current quadruples the heating.

**Efficiency.** The cell's chemical power is $\mathcal{E}I$ and the delivered power is $VI$, so the discharge efficiency is

$$\eta_d = \frac{VI}{\mathcal{E}I} = \frac{V}{\mathcal{E}} = 1 - \frac{IR}{\mathcal{E}} .$$

Efficiency falls linearly with current. A battery discharged slowly returns more of its energy than one discharged fast. The same resistance acts during charging, when the charger must apply $\mathcal{E} + IR$.

### The most power a battery can give

The delivered power is

$$P = VI = \mathcal{E}I - I^{2}R .$$

This is a parabola in $I$. Setting $dP/dI = \mathcal{E} - 2IR = 0$ gives the maximum at $I = \mathcal{E}/2R$, where the terminal voltage has fallen to $\mathcal{E}/2$ and

$$P_\text{max} = \frac{\mathcal{E}^{2}}{4R} .$$

At that point the efficiency is exactly 50%: as much power heats the battery as reaches the load. This is the maximum power transfer theorem of [[electrical/dc-analysis]], and it marks a limit, not a design target. Practical systems stay far to the left of the peak, where efficiency is above 90%.

```figure
caption: Terminal voltage (pale) and delivered power (lime) against current for a 46.8 V pack with 0.0975 Ω internal resistance. Normal use is the narrow band on the left, far below the peak.
<svg viewBox="0 0 720 360">
  <rect x="90" y="50" width="46" height="250" fill="#2f6b54" opacity="0.7"/>
  <line x1="90" y1="300" x2="660" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="300" x2="660" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="366" y1="75.4" x2="366" y2="300" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="90" y1="66" x2="642" y2="300" stroke="#eef3e2" stroke-width="4" stroke-linecap="round"/>
  <polyline points="90.0 300.0 113.0 264.1 136.0 231.4 159.0 201.7 182.0 175.2 205.0 151.8 228.0 131.5 251.0 114.4 274.0 100.3 297.0 89.4 320.0 81.6 343.0 76.9 366.0 75.4 389.0 76.9 412.0 81.6 435.0 89.4 458.0 100.3 481.0 114.4 504.0 131.5 527.0 151.8 550.0 175.2 573.0 201.7 596.0 231.4 619.0 264.1 642.0 300.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="366" cy="75.4" r="6" fill="#f0a173"/>
  <text x="375" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Current (A)</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Terminal voltage (V)</text>
  <text x="702" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(90 702 170)">Power (kW)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="205" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">100</text>
  <text x="320" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">200</text>
  <text x="435" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">300</text>
  <text x="550" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">400</text>
  <text x="78" y="205" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="78" y="105" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <text x="668" y="225" fill="#a9bfb2" font-size="13">2</text>
  <text x="668" y="145" fill="#a9bfb2" font-size="13">4</text>
  <text x="668" y="65" fill="#a9bfb2" font-size="13">6</text>
  <text x="366" y="56" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Peak 5.6 kW at 240 A</text>
  <text x="366" y="122" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Power delivered</text>
  <text x="196" y="84" fill="#eef3e2" font-size="15" font-weight="600">Terminal voltage</text>
  <text x="146" y="288" fill="#eef3e2" font-size="14">Normal use</text>
</svg>
```

### Worked example: sag and heating in the e-bike pack

Each cell of the 13S4P pack has an internal resistance of 30 mΩ. Find the pack's internal resistance. Then find the terminal voltage, the heat generated and the discharge efficiency at 20 A and at 40 A, and the theoretical maximum power.

Each parallel group of 4 has resistance $0.030/4 = 0.0075\ \Omega$. Thirteen groups in series give $R = 13 \times 0.0075 = 0.0975\ \Omega$.

| Current | Terminal voltage $\mathcal{E} - IR$ | Heat $I^{2}R$ | Delivered power | Efficiency $V/\mathcal{E}$ |
|---|---|---|---|---|
| 20 A | $46.8 - 1.95 = 44.85\ \text{V}$ | 39 W | 897 W | 95.8% |
| 40 A | $46.8 - 3.90 = 42.90\ \text{V}$ | 156 W | 1716 W | 91.7% |

Doubling the current doubled the voltage sag and quadrupled the heat. At 40 A each cell carries 10 A and dissipates $10^{2} \times 0.030 = 3\ \text{W}$, which is a lot for a 47 g cell wrapped in a closed case. Sustained, it would overheat.

Maximum power: $P_\text{max} = 46.8^{2}/(4 \times 0.0975) = 5616\ \text{W}$ at 240 A, with the terminal voltage down to 23.4 V and 5.6 kW of heating. No pack survives that for more than moments. The practical limit is thermal, long before the electrical one.

> [!try] Measure a battery's internal resistance
> Measure a battery's voltage with nothing connected. Then connect a known load, such as a 10 Ω power resistor or a small motor with an ammeter in series, and measure the voltage again while the current flows. The internal resistance is the voltage drop divided by the current, $R = (\mathcal{E} - V)/I$. Try a fresh cell and an old one of the same type. Rising internal resistance is the clearest sign of an ageing battery.

### Worked example: a round trip through a home battery

A home battery system charges from the AC mains and later supplies AC loads. The inverter-charger is 97% efficient when charging and 95% when discharging. The battery itself loses 4% of the energy on the way in and 4% on the way out. (a) Find the AC-to-AC round-trip efficiency. (b) How much mains energy must go in to supply 5.0 kWh to the loads? (c) The battery costs USD 300 per kWh of capacity and lasts 4000 cycles at 90% depth of discharge. Estimate the cost that storage adds to each kWh delivered, if the electricity used for charging costs USD 0.10 per kWh.

**(a)** $\eta_{rt} = 0.97 \times 0.96 \times 0.96 \times 0.95 = 0.849$.

**(b)** $E_\text{in} = 5.0/0.849 = 5.89\ \text{kWh}$. The 0.89 kWh difference becomes heat.

**(c)** Over its life, each kWh of capacity delivers $4000 \times 0.90 \times (0.96 \times 0.95) = 3283\ \text{kWh}$ to the loads. The capital cost per delivered kWh is $300/3283 = \text{USD}\ 0.091$. The charging energy costs $0.10/0.849 = \text{USD}\ 0.118$ per delivered kWh. Stored electricity therefore costs about USD 0.21 per kWh, twice the price of the electricity that went in.

Storage is worth using only when the energy is worth at least that much more at the time it is released. Cycle life matters as much as purchase price: a battery that costs half as much but lasts a quarter as many cycles is the more expensive one.

## Pumped hydro: storage by the gigawatt-hour

The oldest and still the largest form of grid storage uses two reservoirs at different heights. When electricity is plentiful, water is pumped uphill. When it is needed, the water runs back down through the same machines, which work as turbines (see [[energy/wind-hydro]]).

Raising a volume $V$ of water of density $\rho$ through a height $h$ stores gravitational potential energy

$$E = \rho\,g\,V\,h .$$

Each cubic metre raised 100 m stores $1000 \times 9.81 \times 100 = 0.98\ \text{MJ}$, only 0.27 kWh. Gravity is a weak way to store energy, so pumped hydro needs large volumes and large heights. Its strengths are cheap capacity once the reservoirs exist, a life of many decades, and a fast response.

With a generating efficiency $\eta_g$ and a pumping efficiency $\eta_p$, the energy delivered is $\eta_g\rho gVh$, the energy needed to refill is $\rho gVh/\eta_p$, and the round-trip efficiency is $\eta_p\eta_g$, typically 0.70 to 0.80.

### Worked example: a mountain as a battery

A pumped-storage station has an upper reservoir with a working volume of $7.0\times10^{6}\ \text{m}^3$, an average head of 500 m and a generating capacity of 1.7 GW. Its generating efficiency is 0.90 and its pumping efficiency 0.87. Find (a) the energy it can deliver, (b) how long it can run at full power, (c) the water flow at full power, and (d) the round-trip efficiency.

**(a)** Stored potential energy:

$$E = 1000 \times 9.81 \times 7.0\times10^{6} \times 500 = 3.43\times10^{13}\ \text{J} = 9.54\ \text{GWh}.$$

Delivered: $0.90 \times 9.54 = 8.58\ \text{GWh}$.

**(b)** $t_d = 8.58\ \text{GWh}/1.7\ \text{GW} = 5.0\ \text{h}$.

**(c)** From $P = \eta_g\rho g Q h$: $Q = \dfrac{1.7\times10^{9}}{0.90 \times 1000 \times 9.81 \times 500} = 385\ \text{m}^3/\text{s}$.

**(d)** $\eta_{rt} = 0.87 \times 0.90 = 0.78$. Refilling takes $9.54/0.87 = 10.96\ \text{GWh}$ of electricity.

For scale, storing 8.58 GWh in lithium-ion cells at 250 Wh/kg would need about 34 000 tonnes of cells. The reservoir instead holds seven million tonnes of water, which costs nothing and never wears out.

> [!real] Electric Mountain
> Dinorwig power station in north Wales, opened in 1984, is built inside the mountain Elidir Fawr. Its six reversible pump-turbines can deliver about 1.7 GW from a head of roughly 500 m, and it stores about 9 GWh. It was designed to reach full power from standstill in about 75 seconds, and faster still when the machines are already spinning in air. For decades it has been the grid's answer to sudden events, including the evening surges in demand described in [[energy/energy-systems]].

## Thermal storage: heat is the cheap one

About half of the world's final energy is used as heat. Storing heat is far cheaper than storing electricity, and it is often overlooked.

### Sensible heat

Warming a mass $m$ of a material with **specific heat capacity** $c$ through a temperature rise $\Delta T$ stores

$$E = m\,c\,\Delta T .$$

Water is an excellent store: $c = 4186\ \text{J/(kg K)}$, higher than almost any other common substance, and it is cheap and safe. A kilogram of water heated by 45 K stores 188 kJ, or 52 Wh. That is a fifth of a lithium-ion cell's specific energy, in a material that costs almost nothing.

### Latent heat

Melting or freezing a material stores energy at constant temperature: $E = mL$, where $L$ is the **latent heat of fusion**. Ice stores 334 kJ/kg as it melts. Phase-change materials are used where a steady temperature matters, for example in cold-chain packaging.

### A store leaks: the cooling time constant

A hot tank loses heat through its insulation at a rate proportional to the temperature difference from its surroundings. Let the tank be at temperature $T$, the room at $T_a$, and let the tank's overall **heat loss coefficient** be $UA$ in W/K (this is developed in [[energy/heat-pumps-buildings]]). An energy balance on the water gives

$$m c\,\frac{dT}{dt} = -UA\,(T - T_a) .$$

This is a first-order differential equation of the kind solved in [[foundations/integrals]]. Writing $\theta = T - T_a$, it becomes $d\theta/dt = -\theta/\tau$ with

$$\tau = \frac{mc}{UA},$$

and its solution is exponential decay:

$$T(t) = T_a + (T_0 - T_a)\,e^{-t/\tau} .$$

The **time constant** $\tau$ is the time for the temperature difference to fall to $1/e \approx 37\%$ of its starting value. A larger tank or better insulation gives a longer $\tau$. Because volume grows with the cube of size and surface area with the square, large stores hold their heat far longer than small ones. This is why heat can be stored for months in very large tanks and pits, but only for hours in a mug.

### Worked example: a hot-water cylinder

A 200 litre cylinder is heated from 15 °C to 60 °C. Its insulation gives $UA = 1.5\ \text{W/K}$ and it stands in a room at 20 °C. Find (a) the energy stored, (b) how long a 3 kW immersion heater takes to heat it, (c) the initial rate of heat loss and the time constant, and (d) the temperature after 24 hours with no water drawn off.

**(a)** $m = 200\ \text{kg}$. $E = 200 \times 4186 \times 45 = 37.7\ \text{MJ} = 10.5\ \text{kWh}$.

**(b)** $t = 37.7\times10^{6}/3000 = 12\,560\ \text{s} = 3.5\ \text{h}$.

**(c)** Initial loss: $UA\,(T_0 - T_a) = 1.5 \times 40 = 60\ \text{W}$.

$\tau = \dfrac{mc}{UA} = \dfrac{200 \times 4186}{1.5} = 558\,000\ \text{s} = 155\ \text{h}$.

**(d)** $T(24) = 20 + 40\,e^{-24/155} = 20 + 40 \times 0.857 = 54.3\ \text{°C}$.

The cylinder holds as much energy as a home battery costing thousands, and loses only 1.3 kWh in a day. A household with solar panels can send its midday surplus to the immersion heater and store it as hot water for a small fraction of the cost of storing it in a battery. The catch is that it comes back only as heat.

> [!real] Solar power after dark
> The Gemasolar plant in southern Spain, which began operating in 2011, focuses sunlight from a field of mirrors onto a tower, where it heats molten nitrate salt to about 565 °C. The hot salt is kept in an insulated tank and used to raise steam for a turbine of about 20 MW. The tank holds enough heat for about 15 hours at full output, so the plant can generate through the night. It was the first commercial solar plant to run around the clock.

> [!key] Store energy in the form you will use it
> Each conversion costs efficiency and money. If the final use is heat, store heat. If it is motion in a vehicle, store electricity in a battery. Converting electricity to hydrogen and back loses about two thirds, so that route is kept for jobs nothing else can do, such as storage across seasons.

## Inverters: from DC to AC

Batteries and solar panels are direct-current (DC) devices. Mains appliances and the grid use alternating current (AC), a voltage that varies sinusoidally:

$$v(t) = V_\text{pk}\sin(2\pi f t),$$

with frequency $f$ of 50 Hz or 60 Hz. An **inverter** converts DC to AC.

### RMS and peak

The mains voltage is quoted as its **root-mean-square** (RMS) value, the steady voltage that would give the same heating in a resistor. The mean of $\sin^{2}$ over a cycle is $\tfrac12$, so

$$V_\text{rms} = \sqrt{\overline{v^{2}}} = \frac{V_\text{pk}}{\sqrt2} .$$

A 230 V supply swings between $+325\ \text{V}$ and $-325\ \text{V}$. AC circuit theory is covered in [[electrical/ac-circuits]].

### How an inverter makes a sine wave

The core of an inverter is an **H-bridge**: four transistor switches arranged so that the DC supply can be connected to the load either way round (the same circuit drives motors in [[electrical/electric-machines]]). Switching the polarity 50 times a second gives a crude square wave.

To make a clean sine wave, the switches are driven at a much higher frequency, typically tens of kilohertz, with **pulse-width modulation** (PWM). The fraction of each short switching period for which the output is connected, the duty cycle, is varied smoothly so that the *average* output over each period follows a sine wave. A small inductor and capacitor then filter out the switching frequency and leave the 50 Hz sine. Since the average can never exceed the supply, the DC voltage feeding the bridge must be at least the peak of the sine: 325 V for a 230 V output. An inverter running from a 12 V or 48 V battery therefore includes a step-up stage, either a high-frequency converter or a transformer.

### Choosing an inverter

- **Continuous rating.** It must exceed the sum of the loads that run together.
- **Surge rating.** Motors and compressors draw several times their running current for a moment when they start. A fridge that runs at 100 W may need 600 W or more to start.
- **Waveform.** A "pure sine wave" inverter suits everything. Cheaper "modified sine wave" units make a stepped wave that some motors, chargers and audio equipment dislike.
- **Efficiency and standby power.** A good inverter is 90 to 97% efficient near full load, but it draws a fixed power just to be switched on. That matters for small loads.
- **DC current.** The battery current is $I_\text{dc} = P_\text{ac}/(\eta V_\text{dc})$. At low battery voltages it is very large.

Inverters connected to the grid have further duties. A **grid-following** inverter measures the grid's voltage waveform and injects current exactly in step with it. For the safety of line workers, it must disconnect if the grid fails; this is called anti-islanding protection. A **grid-forming** inverter creates the voltage waveform itself, as in an off-grid system, and can be programmed to behave like a spinning generator.

### Worked example: an inverter for a camper van

A camper van needs 1500 W of 230 V AC for short periods. The inverter is 90% efficient at this load. The battery cables have a total resistance of 4 mΩ. (a) Find the battery current and the cable loss for a 12 V system and for a 48 V system. (b) The inverter's losses are modelled as a fixed 15 W plus 4% of the output power. Find its efficiency when supplying a 30 W load, and the energy it uses in a day if left switched on with no load.

**(a)** DC input power: $1500/0.90 = 1667\ \text{W}$.

At 12 V: $I = 1667/12 = 139\ \text{A}$. Cable loss $= 139^{2} \times 0.004 = 77\ \text{W}$, and the cables drop $139 \times 0.004 = 0.56\ \text{V}$, nearly 5% of the supply.

At 48 V: $I = 1667/48 = 34.7\ \text{A}$. Cable loss $= 34.7^{2} \times 0.004 = 4.8\ \text{W}$.

Four times the voltage gives a quarter of the current and one sixteenth of the cable loss. This is why larger systems use 24 V or 48 V, why electric cars use 400 V or 800 V, and why grids transmit at hundreds of kilovolts.

**(b)** At 30 W output the loss is $15 + 0.04 \times 30 = 16.2\ \text{W}$, so the efficiency is $30/46.2 = 65\%$. At 1500 W the same model gives $1500/1575 = 95\%$.

Left on with no load, the inverter uses $15 \times 24 = 360\ \text{Wh}$ a day. That is ten times the daily energy of the bird feeder camera in [[energy/solar-pv]]. Small loads should be run directly from DC whenever possible, and an inverter should be sized for its job and switched off when it is not needed.

## Balancing a grid

### Frequency is the balance indicator

Most of a traditional grid's power comes from **synchronous generators**: large machines whose rotors turn in exact step with the grid's frequency. A two-pole generator on a 50 Hz grid turns at 3000 rev/min, and every such machine across a whole continent turns in synchronism, as if joined by one shaft.

Those rotors, with the turbines attached to them, store kinetic energy $E_k = \tfrac12 J\omega^{2}$, where $J$ is the moment of inertia and $\omega$ the angular speed (see [[foundations/rotation]]). Suppose demand suddenly exceeds the mechanical power being supplied by the turbines. The electrical power still flows, because the loads are connected. The shortfall is drawn from the only store available, the kinetic energy of the rotors. They slow down, and since rotor speed and frequency are locked together, **the frequency falls**. If supply exceeds demand, the rotors speed up and the frequency rises.

Frequency is therefore a signal, available at every socket, of the balance between supply and demand. Grid operators hold it within narrow limits, typically within about 0.2 Hz of nominal in normal operation.

### How fast does frequency fall?

Engineers describe a system's inertia by its **inertia constant** $H$, the stored kinetic energy divided by the rated power $S$ of the machines:

$$H = \frac{E_k}{S} \quad (\text{in seconds}).$$

Typical values are 2 to 9 s for steam and gas turbine sets. $H$ is the time for which the rotors' kinetic energy could supply rated power.

Now apply conservation of energy. If the load exceeds the generation by $\Delta P$, the kinetic energy falls at that rate: $dE_k/dt = -\Delta P$. Since $\omega \propto f$, we have $E_k \propto f^{2}$, so

$$\frac{dE_k}{dt} = \frac{2E_k}{f}\,\frac{df}{dt} .$$

Combining the two, and evaluating at the nominal frequency $f_0$ with $E_k = HS$:

$$\frac{df}{dt} = -\frac{f_0\,\Delta P}{2HS} .$$

This is the **swing equation** in its simplest form. The initial **rate of change of frequency** (RoCoF) after a sudden loss of generation depends only on the size of the loss compared with the system's stored kinetic energy.

### The layers of response

1. **Inertia** (instantly). Rotors give up kinetic energy. Nothing has to be measured or switched. Inertia does not fix the imbalance; it buys time.
2. **Primary response** (within seconds). Governors on generators sense the falling speed and open their valves. Batteries can respond in well under a second. The frequency stops falling and settles at a slightly low value.
3. **Secondary response** (minutes). Operators and automatic controls bring on more generation to restore the frequency to nominal.
4. **Reserve** (tens of minutes to hours). Slower plant is started to release the fast-acting response for the next event.

Wind turbines, solar panels and batteries connect through inverters and have no spinning mass locked to the grid. As they replace synchronous generators, the system's inertia falls and the frequency moves faster after a fault. The remedy is faster response, and batteries with grid-forming inverters can provide it.

### Worked example: losing a generator

A grid is supplying 30 GW from synchronous machines whose combined inertia constant is 4 s. A 1.0 GW generator trips. (a) Find the stored kinetic energy and the initial rate of change of frequency on a 50 Hz system. (b) If nothing responded, how long would the frequency take to reach 49.2 Hz, where automatic disconnection of customers might begin? (c) Repeat for a day with much wind and solar, when the synchronous machines running have only half the stored energy. (d) In case (c), what difference does a battery make if it injects 400 MW within a fraction of a second?

**(a)** $E_k = HS = 4 \times 30 = 120\ \text{GW s} = 120\ \text{GJ}$.

$$\frac{df}{dt} = -\frac{50 \times 1.0}{2 \times 120} = -0.208\ \text{Hz/s}$$

**(b)** A fall of 0.8 Hz at 0.208 Hz/s takes $0.8/0.208 = 3.8\ \text{s}$.

**(c)** With $E_k = 60\ \text{GJ}$, the rate doubles to $0.417\ \text{Hz/s}$ and the time halves to 1.9 s.

**(d)** The battery cuts the imbalance from 1.0 GW to 0.6 GW, so the rate falls to $50 \times 0.6/(2 \times 60) = 0.25\ \text{Hz/s}$, and the time to 49.2 Hz rises to 3.2 s.

A few seconds is all the time there is. Mechanical governors need most of that to act. On a low-inertia day, fast-acting storage is the difference between a recoverable event and a blackout.

> [!real] The fastest response on the grid
> The Hornsdale Power Reserve in South Australia, completed at the end of 2017, was then the largest lithium-ion battery in the world: 100 MW of power and 129 MWh of energy. Within weeks, a large coal-fired generating unit hundreds of kilometres away tripped without warning. The battery began injecting power into the grid within a fraction of a second, before the conventional plant contracted to respond had moved. The event showed grid operators around the world that batteries could do this job.

> [!real] Nine August 2019
> On 9 August 2019 a lightning strike on a transmission line in England was followed within seconds by the loss of output from an offshore wind farm and a gas-fired power station. In total about 1.9 GW of generation was lost, more than the reserve being held. The frequency fell to 48.8 Hz, at which point automatic protection disconnected about a million customers to save the rest of the system. Supplies were restored within an hour, but trains were stranded for much longer. The system's inertia and the speed of its response were central to the investigation that followed.

## Going deeper

### Frequency after a disturbance

The swing equation alone predicts a frequency that falls for ever. Two things stop it. Many loads, especially motors, draw less power as frequency falls. And primary response adds power in proportion to the frequency error. Lump both into one constant $K$, in MW per Hz, and let $\Delta f = f - f_0$. Energy conservation now gives

$$\frac{2HS}{f_0}\,\frac{d(\Delta f)}{dt} = -\Delta P - K\,\Delta f .$$

This is the same first-order equation as the cooling tank. Its solution is

$$\Delta f(t) = -\frac{\Delta P}{K}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{2HS}{f_0 K} .$$

The frequency falls at first at the rate given by inertia alone, then levels off at a steady error $\Delta P/K$. For the 30 GW system with $H = 4\ \text{s}$, a loss of 1 GW and $K = 2500\ \text{MW/Hz}$, the steady error is 0.4 Hz and $\tau = 2 \times 4 \times 30\,000/(50 \times 2500) = 1.9\ \text{s}$.

```figure
caption: Frequency after the loss of 1 GW on a 30 GW system. Inertia sets the initial slope. Frequency response arrests the fall and holds a new, slightly low frequency until slower reserves restore it.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="138" y1="94.3" x2="264.7" y2="300" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="7 6"/>
  <line x1="138" y1="231.5" x2="676" y2="231.5" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <polyline points="90 94.3 138.0 94.3 160.0 125.8 182.0 150.0 204.0 168.7 226.0 183.1 248.0 194.2 270.0 202.7 292.0 209.3 314.0 214.4 336.0 218.3 358.0 221.4 380.0 223.7 402.0 225.5 424.0 226.9 446.0 227.9 468.0 228.7 490.0 229.4 512.0 229.9 534.0 230.2 556.0 230.5 578.0 230.7 600.0 230.9 622.0 231.1 644.0 231.2 666.0 231.2" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="138" cy="94.3" r="6" fill="#f0a173"/>
  <text x="390" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Time after the generator trips (s)</text>
  <text x="30" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 170)">Frequency (Hz)</text>
  <text x="138" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="226" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="314" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="402" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="490" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">8</text>
  <text x="578" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="666" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">12</text>
  <text x="80" y="99" fill="#a9bfb2" font-size="13" text-anchor="end">50.0</text>
  <text x="80" y="168" fill="#a9bfb2" font-size="13" text-anchor="end">49.8</text>
  <text x="80" y="236" fill="#a9bfb2" font-size="13" text-anchor="end">49.6</text>
  <text x="80" y="296" fill="#a9bfb2" font-size="13" text-anchor="end">49.4</text>
  <text x="150" y="78" fill="#f0a173" font-size="15" font-weight="600">Generator trips</text>
  <text x="276" y="286" fill="#f0a173" font-size="14">Inertia only: 0.21 Hz/s</text>
  <text x="420" y="204" fill="#e4eeb2" font-size="15" font-weight="600">With frequency response</text>
  <text x="676" y="256" fill="#a9bfb2" font-size="14" text-anchor="end">New steady frequency 49.6 Hz</text>
</svg>
```

Real grids are less tidy. Governors act with a delay, so the frequency typically undershoots to a lowest point, the **nadir**, before recovering. Modelling that needs a second-order system of the kind studied in [[robotics/modelling]] and [[robotics/feedback]]. A grid is, in the end, a very large feedback control problem.

### Net load and the shape of the storage problem

Subtract wind and solar output from demand and you get the **net load**, the part that everything else must supply. On a sunny day the net load sags at midday and climbs steeply at sunset as solar output falls while evening demand rises. Storage has three distinct jobs on such a system, on three time scales: seconds (frequency), hours (moving midday solar into the evening) and weeks or seasons (calm, dark winter spells). The first two suit batteries and pumped hydro. The third is the hard one, because a store cycled only a few times a year earns very little from each kWh of capacity, as the cost calculation in the home-battery example shows.

### Worked example: sizing a battery for a solar home

A house has a constant load of 0.80 kW. Its solar array produces $P_\text{PV}(t) = 3.0\sin\!\big(\pi(t-6)/12\big)$ kW between 06:00 and 18:00 and nothing at night, with $t$ in hours. The battery is 95% efficient on charge and on discharge and may be cycled to 90% depth of discharge. Find (a) the solar energy produced and the energy the house uses in a day, (b) when the array produces a surplus, and how much surplus energy there is, (c) the energy the house needs from the battery, (d) the battery capacity required, and (e) what is left over.

```figure
caption: The solar home's day. Solar output above the load line charges the battery (surplus). The battery then supplies the load through the evening and night (deficit).
<svg viewBox="0 0 720 360">
  <path d="M237 300 L249.3 272.6 L262.3 244 L505.7 244 L518.8 272.6 L531 300 Z" fill="#2f6b54"/>
  <path d="M262.3 244 L274.4 218.2 L286.6 193.8 L298.8 171.2 L311 150.8 L323.1 132.9 L335.3 117.8 L347.5 105.8 L359.7 97.1 L371.8 91.8 L384 90 L396.2 91.8 L408.3 97.1 L420.5 105.8 L432.7 117.8 L444.9 132.9 L457 150.8 L469.2 171.2 L481.4 193.8 L493.6 218.2 L505.7 244 Z" fill="#4f9a6e"/>
  <path d="M90 300 L90 244 L262.3 244 L249.3 272.6 L237 300 Z" fill="#f0a173" opacity="0.75"/>
  <path d="M678 300 L678 244 L505.7 244 L518.8 272.6 L531 300 Z" fill="#f0a173" opacity="0.75"/>
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="244" x2="678" y2="244" stroke="#eef3e2" stroke-width="3"/>
  <polyline points="237.0 300.0 249.3 272.6 261.5 245.6 273.8 219.6 286.0 195.0 298.3 172.2 310.5 151.5 322.8 133.4 335.0 118.1 347.3 106.0 359.5 97.2 371.8 91.8 384.0 90.0 396.3 91.8 408.5 97.2 420.8 106.0 433.0 118.1 445.3 133.4 457.5 151.5 469.8 172.2 482.0 195.0 494.3 219.6 506.5 245.6 518.8 272.6 531.0 300.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="384" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Time of day (hours)</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Power (kW)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="237" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="384" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">12</text>
  <text x="531" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">18</text>
  <text x="678" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">24</text>
  <text x="78" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="78" y="165" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="78" y="95" fill="#a9bfb2" font-size="13" text-anchor="end">3</text>
  <text x="384" y="72" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Solar output</text>
  <text x="384" y="176" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Surplus 14.1 kWh</text>
  <text x="384" y="198" fill="#eef3e2" font-size="14" text-anchor="middle">charges the battery</text>
  <text x="384" y="278" fill="#eef3e2" font-size="14" text-anchor="middle">Used directly 8.8 kWh</text>
  <text x="100" y="278" fill="#eef3e2" font-size="14">Deficit</text>
  <text x="668" y="278" fill="#eef3e2" font-size="14" text-anchor="end">Deficit</text>
  <text x="668" y="230" fill="#eef3e2" font-size="14" text-anchor="end">Load 0.8 kW</text>
</svg>
```

**(a)** Solar: $E_\text{PV} = \dfrac{2 \times 3.0 \times 12}{\pi} = 22.9\ \text{kWh}$ (the half-sine integral from [[energy/solar-pv]]). Load: $0.80 \times 24 = 19.2\ \text{kWh}$. Over the day the array produces more than the house uses.

**(b)** Let $x = \pi(t-6)/12$. There is a surplus when $3.0\sin x > 0.80$, that is $\sin x > 0.2667$, from $x_1 = \arcsin 0.2667 = 0.2699\ \text{rad}$ to $\pi - x_1$. In clock time, $t = 6 + 12x/\pi$, so from 07:02 to 16:58.

With $dt = (12/\pi)\,dx$, the surplus energy is

$$E_s = \frac{12}{\pi}\int_{x_1}^{\pi - x_1}(3.0\sin x - 0.80)\,dx = \frac{12}{\pi}\Big[6.0\cos x_1 - 0.80\,(\pi - 2x_1)\Big] .$$

With $\cos x_1 = 0.9638$: $E_s = 3.820 \times (5.783 - 2.081) = 14.1\ \text{kWh}$.

**(c)** Solar energy used directly: $22.9 - 14.1 = 8.8\ \text{kWh}$. The rest of the load must come from the battery: $19.2 - 8.8 = 10.4\ \text{kWh}$. Without a battery the house would supply only $8.8/19.2 = 46\%$ of its own needs, even though the array generates 119% of them.

**(d)** To deliver 10.4 kWh through a 95% efficient discharge, the battery must release $10.4/0.95 = 10.97\ \text{kWh}$ of stored energy. At 90% depth of discharge the capacity needed is $10.97/0.90 = 12.2\ \text{kWh}$.

**(e)** Storing 10.97 kWh takes $10.97/0.95 = 11.5\ \text{kWh}$ of the surplus. That leaves $14.1 - 11.5 = 2.6\ \text{kWh}$ to export, send to a hot-water cylinder, or waste.

Check the power as well as the energy: the largest charging power is $3.0 - 0.8 = 2.2\ \text{kW}$, a rate of only 0.18C for a 12.2 kWh battery, which is easy. On this clear day the house runs entirely on its own solar power. A week of dull winter days is a different matter: the battery covers one night, not a season, which is the distinction drawn above.

## Explore it

```lab
title: Push a battery
intro: Draw more and more current from a battery and watch the voltage sag, the heat rise and the efficiency fall.
var I = 10 | 0.5..60 step 0.5 | Load current | A
var Rm = 100 | 10..400 step 5 | Internal resistance | mΩ
var E = 46.8 | 3..60 step 0.1 | Open-circuit voltage | V
var C = 12 | 1..100 step 0.5 | Capacity | Ah
out V = E - I*Rm/1000 | Terminal voltage | V
out P = V*I | Power delivered | W
out loss = I^2*Rm/1000 | Heat inside the battery | W
out eff = 100*V/E | Discharge efficiency | %
out crate = I/C | C-rate | C
out t = 60*C/I | Time to empty | min
plot P, loss vs I | Delivered power and internal heating against current
try: With the starting values, predict the current at which heating reaches 10% of the delivered power, then find it. Now set the open-circuit voltage to 12 V and the resistance to 200 mΩ and raise the current until the delivered power stops rising. Use the formula for maximum power to explain where the peak is, and why you would never run a battery there.
```

## Formulas to know

- $E\,(\text{Wh}) = C\,(\text{Ah}) \times V_\text{nom}$ :: a battery's energy from its capacity and nominal voltage
- $\eta_{rt} = \eta_c\,\eta_d$ :: round-trip efficiency is the product of the charging and discharging efficiencies
- $V = \mathcal{E} - IR$ :: terminal voltage of a battery with EMF $\mathcal{E}$ and internal resistance $R$
- $P_\text{max} = \dfrac{\mathcal{E}^{2}}{4R}$ :: the greatest power a battery can deliver, reached when the terminal voltage is half the EMF
- $E = \rho g V h$ :: energy stored by raising a volume $V$ of water through height $h$
- $E = mc\,\Delta T$ :: heat stored by warming mass $m$ through $\Delta T$
- $T(t) = T_a + (T_0 - T_a)e^{-t/\tau},\ \tau = \dfrac{mc}{UA}$ :: cooling of a heat store towards the surrounding temperature
- $V_\text{rms} = \dfrac{V_\text{pk}}{\sqrt2}$ :: RMS value of a sinusoidal voltage
- $I_\text{dc} = \dfrac{P_\text{ac}}{\eta\,V_\text{dc}}$ :: battery current drawn by an inverter
- $\dfrac{df}{dt} = -\dfrac{f_0\,\Delta P}{2HS}$ :: initial rate of change of grid frequency after a power imbalance $\Delta P$

## Watch out

- Ampere-hours are not energy. Multiply by the voltage to get watt-hours before comparing batteries of different voltages.
- Do not plan to use all of a battery's capacity. Allow for depth of discharge, cold weather, ageing and the losses in every converter.
- A battery has a power limit as well as an energy limit. Check the C-rate and the voltage sag at peak current, not only the watt-hours.
- Round-trip efficiency includes both directions and every converter in the path. A "95% efficient" battery behind two 95% conversions returns about 81%.
- Mains voltage is quoted as RMS. The peak is $\sqrt2$ times larger, and the DC supply to an inverter bridge must exceed the peak.
- Inertia does not correct an imbalance. It only slows the fall in frequency while something else responds.
- A store that is right for seconds is wrong for seasons. Match the duration $E/P$ to the job before comparing costs.

## Check yourself

1. [mcq] A power bank is labelled 10 000 mAh and contains cells of 3.7 V. Its stored energy is closest to
   - ( ) 10 Wh
   - (x) 37 Wh
   - ( ) 50 Wh
   - ( ) 10 kWh
   > $E = 10\ \text{Ah} \times 3.7\ \text{V} = 37\ \text{Wh}$. The capacity refers to the cells, not to the 5 V output.
2. [mcq] The current drawn from a battery doubles. The heat generated in its internal resistance
   - ( ) stays the same
   - ( ) doubles
   - (x) rises four times
   - ( ) halves
   > Internal heating is $I^{2}R$, so doubling the current gives four times the heat.
3. [mcq] Four identical cells are connected as 2S2P. Compared with one cell, the pack has
   - ( ) four times the voltage and the same capacity
   - ( ) the same voltage and four times the capacity
   - (x) twice the voltage and twice the capacity
   - ( ) twice the voltage and four times the energy per cell
   > Two in series double the voltage. Two in parallel double the ampere-hours. The energy is four times that of one cell.
4. [mcq] Which store is best matched to carrying a region through a two-week calm, dark winter spell?
   - ( ) flywheels
   - ( ) supercapacitors
   - ( ) lithium-ion batteries
   - (x) hydrogen or another stored fuel
   > A two-week store is cycled only a few times a year, so its capacity must be very cheap per kWh even if its efficiency is poor. Batteries and flywheels have costly capacity and suit frequent cycling.
5. [mcq] On a 230 V, 50 Hz supply, the peak voltage is about
   - ( ) 163 V
   - ( ) 230 V
   - (x) 325 V
   - ( ) 460 V
   > $V_\text{pk} = \sqrt2 \times 230 = 325\ \text{V}$.
6. [mcq] Demand on a grid suddenly exceeds generation. In the first second, the extra energy comes from
   - ( ) batteries inside every home
   - (x) the kinetic energy of spinning generators, which slow down
   - ( ) the electric field in the transmission lines
   - ( ) nowhere: the lights dim until generation catches up
   > Synchronous machines give up kinetic energy as they slow, which is why the frequency falls. This inertia buys time for controlled responses.
7. [mcq] As inverter-connected wind and solar replace synchronous generators, and nothing else is changed, the grid's frequency after a fault
   - ( ) changes more slowly
   - (x) changes faster
   - ( ) is unaffected
   - ( ) rises instead of falling
   > Less spinning mass means less stored kinetic energy, so the same power imbalance changes the frequency faster. Fast response from batteries can compensate.
8. [mcq] A hot-water tank is replaced by one twice as tall, twice as wide and twice as deep, with the same insulation thickness. Its cooling time constant
   - ( ) is unchanged
   - (x) roughly doubles
   - ( ) rises four times
   - ( ) rises eight times
   > $\tau = mc/UA$. Mass scales with volume (8 times) and $UA$ with surface area (4 times), so $\tau$ doubles. Large stores keep heat longer.
9. [num] A lead-acid battery is rated 12 V, 100 Ah. Find its stored energy in kWh.
   = 1.2 ± 0.01 kWh | calc: 12*100/1000
   > $E = 12 \times 100 = 1200\ \text{Wh} = 1.2\ \text{kWh}$.
10. [num] A 5 Ah cell is discharged at 15 A. How many minutes does it last, assuming its full capacity is available?
   = 20 ± 0.3 min | calc: 60*5/15
   > The rate is $15/5 = 3\text{C}$, so the cell lasts one third of an hour, 20 minutes.
11. [num] A pack is built as 10S3P from cells of 3.7 V and 2.5 Ah. Find its energy in Wh.
   = 277.5 ± 3 Wh | calc: 10*3.7*3*2.5
   > Voltage $= 37\ \text{V}$, capacity $= 7.5\ \text{Ah}$, energy $= 37 \times 7.5 = 277.5\ \text{Wh}$.
12. [num] A battery has an EMF of 12.6 V and an internal resistance of 0.05 Ω. Find its terminal voltage when it supplies 30 A.
   = 11.1 ± 0.1 V | calc: 12.6-30*0.05
   > $V = \mathcal{E} - IR = 12.6 - 1.5 = 11.1\ \text{V}$.
13. [num] A storage system has a charging efficiency of 96% and a discharging efficiency of 95%, and the energy passes through a 97% efficient inverter in each direction. Find the round-trip efficiency in percent.
   = 85.8 ± 0.9 % | calc: 100*0.96*0.95*0.97*0.97
   > $0.96 \times 0.95 \times 0.97 \times 0.97 = 0.858$.
14. [num] A pumped-storage reservoir holds a working volume of $2.0\times10^{6}\ \text{m}^3$ at a head of 300 m. With a generating efficiency of 0.88, how much electrical energy can it deliver, in MWh?
   = 1439 ± 15 MWh | calc: 0.88*1000*9.81*2e6*300/3.6e9
   > $E = \eta\rho gVh = 0.88 \times 1000 \times 9.81 \times 2.0\times10^{6} \times 300 = 5.18\times10^{12}\ \text{J}$. Dividing by $3.6\times10^{9}\ \text{J/MWh}$ gives 1439 MWh.
15. [num] How much energy, in kWh, is needed to heat 300 litres of water from 20 °C to 65 °C? Take $c = 4186\ \text{J/(kg K)}$.
   = 15.7 ± 0.2 kWh | calc: 300*4186*45/3.6e6
   > $E = mc\Delta T = 300 \times 4186 \times 45 = 56.5\ \text{MJ} = 15.7\ \text{kWh}$.
16. [num] An inverter supplies 800 W of AC from a 24 V battery with an efficiency of 92%. Find the battery current in amperes.
   = 36.2 ± 0.4 A | calc: 800/0.92/24
   > $I = P_\text{ac}/(\eta V_\text{dc}) = 800/(0.92 \times 24) = 36.2\ \text{A}$.
17. [num] A battery costs USD 400 per kWh of capacity and lasts 3000 cycles at 80% depth of discharge. Its discharge path is 90% efficient. Find the capital cost per kWh delivered, in USD.
   = 0.185 ± 0.003 USD | calc: 400/(3000*0.8*0.9)
   > Each kWh of capacity delivers $3000 \times 0.8 \times 0.9 = 2160\ \text{kWh}$ over its life. $400/2160 = \text{USD}\ 0.185$ per kWh.
18. [num] A solid steel flywheel is a uniform disc of mass 100 kg and radius 0.30 m spinning at 20 000 rev/min. Find its kinetic energy in kWh. (The moment of inertia of a disc is $\tfrac12 mr^{2}$.)
   = 2.74 ± 0.03 kWh | calc: 0.5*(0.5*100*0.3^2)*(20000*2*pi/60)^2/3.6e6
   > $J = \tfrac12 \times 100 \times 0.09 = 4.5\ \text{kg m}^2$. $\omega = 20\,000 \times 2\pi/60 = 2094\ \text{rad/s}$. $E = \tfrac12 J\omega^{2} = 9.87\ \text{MJ} = 2.74\ \text{kWh}$. The rim moves at 628 m/s, which is why real flywheels use carbon fibre and a vacuum housing.
19. [num] A 50 Hz grid has 50 GW of synchronous plant running with an inertia constant of 5 s. A 1.5 GW import cable trips. Find the magnitude of the initial rate of change of frequency in Hz/s.
   = 0.15 ± 0.002 Hz/s | calc: 50*1.5/(2*5*50)
   > $\left|\dfrac{df}{dt}\right| = \dfrac{f_0\Delta P}{2HS} = \dfrac{50 \times 1.5}{2 \times 5 \times 50} = 0.15\ \text{Hz/s}$.
20. [num] A tank holds 150 kg of water at 60 °C in a room at 18 °C. Its heat loss coefficient is 2.0 W/K. Find the water temperature after 12 hours with no heating and no water drawn. Take $c = 4186\ \text{J/(kg K)}$.
   = 54.6 ± 0.3 °C | calc: 18+42*exp(-12*3600/(150*4186/2))
   > $\tau = mc/UA = 150 \times 4186/2.0 = 313\,950\ \text{s} = 87.2\ \text{h}$. $T = 18 + 42e^{-12/87.2} = 18 + 42 \times 0.871 = 54.6\ \text{°C}$.
21. [num] A pumped-storage plant has a pumping efficiency of 0.88 and a generating efficiency of 0.90. It buys electricity at USD 30 per MWh to pump and sells at USD 90 per MWh when generating. Find its margin in USD for each MWh it sells, ignoring all other costs.
   = 52.1 ± 0.5 USD | calc: 90-30/(0.88*0.9)
   > Round-trip efficiency $= 0.792$, so each MWh sold needs $1/0.792 = 1.263\ \text{MWh}$ bought, costing USD 37.9. Margin $= 90 - 37.9 = \text{USD}\ 52.1$.
22. [num] A battery has an EMF of 48 V and an internal resistance of 0.08 Ω. A controller draws whatever current is needed to deliver exactly 2000 W to a motor. Find that current in amperes (take the smaller of the two mathematical solutions).
   = 45.05 ± 0.5 A | calc: (48-sqrt(48^2-4*0.08*2000))/(2*0.08)
   > $P = \mathcal{E}I - I^{2}R$ gives $0.08I^{2} - 48I + 2000 = 0$, so $I = \dfrac{48 - \sqrt{2304 - 640}}{0.16} = \dfrac{48 - 40.79}{0.16} = 45.05\ \text{A}$. The terminal voltage is 44.4 V and the efficiency 92.5%. The other root, 555 A, delivers the same power with almost all the EMF dropped inside the battery.
23. [num] To deliver 100 kWh of electricity later, compare two stores. A battery has a round-trip efficiency of 90%. A hydrogen system has an electrolyser of 70% efficiency, compression and storage of 90% and a fuel cell of 55%. How many more kWh of input electricity does the hydrogen route need than the battery?
   = 177.5 ± 2 kWh | calc: 100/(0.7*0.9*0.55)-100/0.9
   > Hydrogen chain: $0.70 \times 0.90 \times 0.55 = 0.3465$, so input $= 100/0.3465 = 288.6\ \text{kWh}$. Battery input $= 100/0.90 = 111.1\ \text{kWh}$. Difference $= 177.5\ \text{kWh}$.
24. [num] A house has a constant load of 1.0 kW. Its solar array gives $4.0\sin(\pi(t-6)/12)$ kW from 06:00 to 18:00. Find the surplus solar energy in a day, in kWh, that is, the energy generated above the load.
   = 19.5 ± 0.2 kWh | calc: (12/pi)*(8*cos(asin(0.25))-(pi-2*asin(0.25)))
   > Surplus exists when $\sin x > 0.25$, from $x_1 = 0.2527\ \text{rad}$ to $\pi - x_1$. $E_s = \dfrac{12}{\pi}\big[8.0\cos x_1 - 1.0(\pi - 2x_1)\big] = 3.820 \times (7.746 - 2.636) = 19.5\ \text{kWh}$.
25. [num] A 50 Hz system has 40 GW of synchronous plant with an inertia constant of 3.5 s, and its load damping and primary response together amount to 3000 MW/Hz. A 1.2 GW generator trips. Using the first-order model, find the frequency 2.0 s after the trip, in Hz.
   = 49.737 ± 0.01 Hz | calc: 50-(1200/3000)*(1-exp(-2/(2*3.5*40000/(50*3000))))
   > Steady error $= \Delta P/K = 1200/3000 = 0.40\ \text{Hz}$. $\tau = 2HS/(f_0K) = 2 \times 3.5 \times 40\,000/(50 \times 3000) = 1.867\ \text{s}$. $f = 50 - 0.40(1 - e^{-2/1.867}) = 50 - 0.40 \times 0.657 = 49.737\ \text{Hz}$.
26. [open] Starting from $P = VI$ and $V = \mathcal{E} - IR$, derive the maximum power a battery can deliver and the efficiency at that point. Explain why real systems operate far from it.
   > $P = \mathcal{E}I - I^{2}R$. Setting $dP/dI = \mathcal{E} - 2IR = 0$ gives $I = \mathcal{E}/2R$, $V = \mathcal{E}/2$ and $P_\text{max} = \mathcal{E}^{2}/4R$; the second derivative $-2R$ is negative, so it is a maximum. Efficiency there is $V/\mathcal{E} = 50\%$: the internal heating $I^{2}R$ equals the delivered power. Real systems stay at low current because the heat would destroy the cells, the voltage sag would trip the electronics, half the stored energy would be wasted, and cell makers limit the C-rate to protect life. Typical operation keeps efficiency above 90%, which means $IR$ below a tenth of the EMF.
27. [open] Derive the expression for the initial rate of change of frequency after a sudden loss of generation, stating what is assumed. Explain what limits the fall in a real system.
   > Assume all synchronous machines move together, with total kinetic energy $E_k = \tfrac12 J\omega^{2}$ and $\omega \propto f$. A deficit $\Delta P$ is supplied from kinetic energy: $dE_k/dt = -\Delta P$. Since $E_k \propto f^{2}$, $dE_k/dt = (2E_k/f)\,df/dt$. With $E_k = HS$ at $f = f_0$: $df/dt = -f_0\Delta P/(2HS)$. In a real system the fall is limited by load damping (motor loads draw less at lower frequency), primary response from governors and batteries proportional to the frequency error, and finally by automatic load shedding. Including a term $K\Delta f$ gives a first-order equation with time constant $2HS/(f_0K)$ and steady error $\Delta P/K$. A full answer notes that real governors act with delay, giving a nadir below the settling frequency.
28. [open] A friend wants to run a 60 W laptop charger and a 700 W kettle from a 12 V, 100 Ah lead-acid battery in a van, using a 1000 W inverter. Advise them, with numbers.
   > Usable energy: 1200 Wh nominal, about 600 Wh at 50% depth of discharge. Kettle: 700 W through a 90% inverter draws about 780 W, or 65 A at 12 V; that is 0.65C, heavy for lead-acid, so voltage will sag and usable capacity falls further at high rates. Boiling a litre takes about 0.1 kWh, so around 0.12 kWh from the battery per boil, a fifth of the usable energy. Cables must carry 65 A or more with low resistance (short and thick), with a fuse. Laptop: 60 W for 3 h is 180 Wh at AC, about 200 Wh plus the inverter's standby power; better to use a 12 V DC laptop adaptor and avoid the inverter. Suggestions: boil water on gas; if the kettle is essential, use a lithium iron phosphate battery or a 24 V system, check the inverter's surge and low-voltage cut-off, switch the inverter off when idle, and work out how the battery will be recharged (alternator, solar) each day.

## Key terms

- **Energy capacity**: the amount of energy a store can hold, in Wh or kWh.
- **Power rating**: the greatest rate at which a store can be charged or discharged.
- **Round-trip efficiency**: the energy returned by a store divided by the energy put in.
- **State of charge**: the fraction of a store's capacity that is currently filled.
- **C-rate**: charge or discharge current divided by capacity; 1C empties the battery in one hour.
- **Internal resistance**: the resistance inside a battery that causes its terminal voltage to fall under load.
- **Depth of discharge**: the fraction of a battery's capacity used in a cycle.
- **Battery management system**: electronics that monitor cells and prevent overcharge, over-discharge and overheating.
- **Pumped hydro**: storage that pumps water to a higher reservoir and later releases it through turbines.
- **Specific heat capacity**: the energy needed to warm one kilogram of a material by one kelvin.
- **Time constant**: the time for an exponential decay to fall to 37% of its starting value.
- **Inverter**: a converter that makes alternating current from direct current.
- **RMS voltage**: the steady voltage that would give the same heating as an alternating one; peak divided by $\sqrt2$ for a sine wave.
- **Pulse-width modulation**: making an average voltage by switching rapidly and varying the fraction of time switched on.
- **Inertia constant**: the kinetic energy stored in a grid's spinning machines divided by their rated power, in seconds.
- **Rate of change of frequency**: how fast grid frequency moves after an imbalance between generation and demand.
- **Net load**: demand minus the output of wind and solar generation.
