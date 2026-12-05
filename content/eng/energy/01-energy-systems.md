---
id: energy-systems
title: Energy systems: accounting for energy, power, efficiency and cost
stage: Energy accounting
minutes: 95
summary: Keep honest accounts of energy and power through a whole system, from fuel or sunlight to useful work, and work out what each kilowatt-hour really costs.
real: Why a 3 GW wind farm cannot replace a 3 GW power station, and what it does instead
keywords: energy, power, kilowatt-hour, kwh, watt-hours, efficiency, energy losses, sankey diagram, capacity factor, load factor, load curve, peak demand, base load, power budget, how much power does my project use, how long will my battery last, duty cycle, average power, energy density, levelised cost, lcoe, discount rate, payback, cost per kwh, primary energy
builds: off-grid weather station, solar phone charger, solar bird feeder camera, e-bike, wind turbine, water wheel, data logger, electric go-kart, camper van power system, greenhouse controller
prereq: none
---

## First look

A wind farm with 3 GW of turbines and a nuclear station rated at 3 GW have the same number on the nameplate. Over a year the nuclear station delivers roughly two to three times as much electricity. A litre of petrol and a 40 kg electric car battery module hold about the same energy, yet the battery drives the car further. A solar panel is free to run but costs money to buy, while a gas turbine is cheap to buy and costly to run. None of these comparisons can be settled by one number. They need accounts.

This lesson teaches the accounting that every energy engineer uses before any detailed design. You will track energy and power through chains of conversions, describe a demand that changes through the day, turn a nameplate rating into a yearly energy yield, and put a fair price on a unit of energy from machines with very different costs. The same accounts size the battery of a weather station and the generating fleet of a country. Only the prefixes change.

## Energy and power: the two ledgers

You know from [[foundations/energy]] that power is the rate of energy transfer. Energy engineering keeps two ledgers, and most mistakes come from mixing them up.

- **Energy** $E$ is a quantity, like the water in a tank. Its SI unit is the joule (J).
- **Power** $P$ is a rate, like the flow from a tap. Its SI unit is the watt, $1\ \text{W} = 1\ \text{J/s}$.

They are linked by calculus. If $P(t)$ is the power at time $t$, then

$$P = \frac{dE}{dt}, \qquad E = \int_{t_1}^{t_2} P(t)\,dt .$$

Energy is the area under a power-time graph. When power is constant this is simply $E = Pt$.

The joule is small. A slice of toast holds about 400 kJ. So the energy industry uses a larger unit built from the same idea: one **kilowatt-hour** (kWh) is the energy delivered by 1 kW flowing for 1 hour.

$$1\ \text{kWh} = 1000\ \text{W} \times 3600\ \text{s} = 3.6 \times 10^{6}\ \text{J} = 3.6\ \text{MJ}$$

A kilowatt-hour is an energy. A kilowatt is a power. "Kilowatts per hour" is almost never what anyone means. For small builds the watt-hour (Wh, 3600 J) is handier, and battery makers quote charge in ampere-hours (Ah). Multiply ampere-hours by the battery voltage to get watt-hours.

| Quantity | Unit | In joules | Where you meet it |
|---|---|---|---|
| Energy | 1 Wh | 3600 J | phone and drone batteries |
| Energy | 1 kWh | 3.6 MJ | electricity bills, car batteries |
| Energy | 1 MWh, 1 GWh, 1 TWh | $3.6\times10^{9}$, $3.6\times10^{12}$, $3.6\times10^{15}$ J | power stations, countries |
| Energy | 1 EJ | $10^{18}$ J | world energy statistics |
| Power | 1 kW, 1 MW, 1 GW | $10^{3}$, $10^{6}$, $10^{9}$ W | kettle, wind turbine, large power station |

Three further words tell you *where* in the system an energy figure was measured.

- **Primary energy** is energy as found in nature: the chemical energy in coal, oil and gas, the heat in a reactor, the sunlight on a panel.
- **Final energy** is what is delivered to the user: electricity at the socket, petrol in the tank, gas at the meter.
- **Useful energy** is what the user actually wanted: light on the desk, heat in the room, motion of the car.

Each step down loses something, so primary is always the largest. When two reports disagree about "how much energy a country uses", they are often quoting different ledgers.

> [!real] You are a 100 W machine
> A typical adult eats about 2000 kcal a day. One kilocalorie is 4184 J, so that is 8.4 MJ per day, or $8.4\times10^{6} \div 86\,400 \approx 97\ \text{W}$ averaged over the day. Humanity's primary energy use is roughly 600 EJ a year, which works out at about 19 TW, or about 2.4 kW for each person on Earth. Each of us has the equivalent of two dozen people working for us around the clock.

### Worked example: a household in three units

A house uses 2900 kWh of electricity and 12 000 kWh of gas in a year. Find its total final energy in gigajoules and its average power.

Total: $2900 + 12\,000 = 14\,900\ \text{kWh}$.

In joules: $14\,900 \times 3.6\ \text{MJ} = 53\,640\ \text{MJ} = 53.6\ \text{GJ}$.

A year has $365 \times 24 = 8760$ hours, so the average power is

$$\bar P = \frac{14\,900\ \text{kWh}}{8760\ \text{h}} = 1.70\ \text{kW}.$$

The house behaves like a 1.7 kW appliance that is never switched off. Its real demand swings from a few hundred watts at night to perhaps 20 kW on a winter evening with the boiler running. The average hides that swing, which is why the next sections matter.

## Average power and the duty cycle

Most things you build do not draw a steady power. A sensor node sleeps, wakes, measures, transmits and sleeps again. What decides the battery size is the **average power**, which is the energy over one full cycle divided by the cycle time $T$:

$$\bar P = \frac{1}{T}\int_0^T P(t)\,dt .$$

For a device that switches between a few steady states, the integral becomes a weighted sum. If state $i$ draws $P_i$ for time $t_i$,

$$\bar P = \frac{\sum_i P_i t_i}{\sum_i t_i}.$$

The fraction of time spent in the active state is the **duty cycle**. A low duty cycle is the cheapest way there is to save energy, because it costs nothing but firmware.

### Worked example: power budget for a weather station

An off-grid weather station wakes every 10 minutes. For 15 s it reads its sensors and sends data by radio, drawing 120 mA from a 5 V supply. The rest of the time it sleeps at 2 mA. Find the average power, the energy used per day, and how that compares with leaving it awake.

Active power: $P_a = 5 \times 0.120 = 0.60\ \text{W}$. Sleep power: $P_s = 5 \times 0.002 = 0.010\ \text{W}$.

One cycle lasts 600 s: 15 s active and 585 s asleep.

$$\bar P = \frac{0.60 \times 15 + 0.010 \times 585}{600} = \frac{9.00 + 5.85}{600} = 0.0248\ \text{W}$$

Energy per day: $0.0248\ \text{W} \times 24\ \text{h} = 0.594\ \text{Wh}$, which is 2140 J.

Left awake, the station would use $0.60 \times 24 = 14.4\ \text{Wh}$ a day, 24 times more. Notice also where the energy goes in the duty-cycled design: 5.85 J of every 14.85 J per cycle, about 39%, is spent asleep. Halving the sleep current would save more than shortening the radio burst by 4 s. A power budget tells you which improvement is worth making.

> [!try] Write a power budget before you buy a battery
> List every part of your build, its current in each state and the time spent in that state. Add a column for energy per day. The largest number in that column is the one to attack first. This table is the single most useful page in any battery or solar project, and it is exactly what the sizing methods in [[energy/solar-pv]] and [[energy/storage-grids]] take as their input.

## Efficiency chains and energy flow diagrams

No conversion is perfect. The **efficiency** of a device is the fraction of the input energy that comes out in the form you wanted:

$$\eta = \frac{E_\text{useful out}}{E_\text{in}} = \frac{P_\text{useful out}}{P_\text{in}} .$$

The rest is not destroyed. The first law of thermodynamics says energy is conserved, so the remainder leaves as something you did not want, nearly always low-temperature heat.

Real systems are chains of conversions. If the output of device 1 is the input of device 2, and so on, the overall efficiency is the **product** of the stage efficiencies:

$$\eta_\text{total} = \eta_1\,\eta_2\,\eta_3 \cdots \eta_n .$$

To see why, follow the energy. Stage 1 turns $E_\text{in}$ into $\eta_1 E_\text{in}$. Stage 2 turns that into $\eta_2 \eta_1 E_\text{in}$. Each stage multiplies what the last one left.

Two consequences follow, and both are used daily in design.

1. A long chain of good components can still be poor. Five stages at 90% each give $0.9^{5} = 0.59$.
2. Because the factors multiply, a 10% relative improvement in *any* stage gives the same 10% improvement overall. So you should improve the stage where a gain is cheapest, not necessarily the stage that looks worst.

Engineers draw these accounts as an **energy flow diagram** (a Sankey diagram, after the Irish engineer Matthew Sankey, who drew one for a steam engine in 1898). The width of each band is proportional to the energy it carries, so the eye sees at once where the losses are.

```figure
caption: Energy flow from fuel to lifted water. Band widths are to scale: half the fuel energy is gone before any electricity leaves the power station.
<svg viewBox="0 0 720 360">
  <path d="M50 60 H615 V107.4 H565 V112.6 H480 V141 H380 V152 H280 V160 H140 V260 H50 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M615 50 L642 83.7 L615 117 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M140 160 Q254 160 254 274 V296 H154 V274 Q154 260 140 260 Z" fill="#f0a173" opacity="0.85"/>
  <path d="M280 152 Q302 152 302 174 V296 H294 V174 Q294 160 280 160 Z" fill="#f0a173" opacity="0.85"/>
  <path d="M380 141 Q405 141 405 166 V296 H394 V166 Q394 152 380 152 Z" fill="#f0a173" opacity="0.85"/>
  <path d="M480 112.6 Q522.4 112.6 522.4 155 V296 H494 V155 Q494 141 480 141 Z" fill="#f0a173" opacity="0.85"/>
  <path d="M565 107.4 Q584.2 107.4 584.2 126.6 V296 H579 V126.6 Q579 112.6 565 112.6 Z" fill="#f0a173" opacity="0.85"/>
  <line x1="140" y1="60" x2="140" y2="160" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <line x1="280" y1="60" x2="280" y2="152" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <line x1="380" y1="60" x2="380" y2="141" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <line x1="480" y1="60" x2="480" y2="112.6" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <line x1="565" y1="60" x2="565" y2="107.4" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <text x="140" y="42" fill="#a9bfb2" font-size="14" text-anchor="middle">Power station</text>
  <text x="280" y="42" fill="#a9bfb2" font-size="14" text-anchor="middle">Grid</text>
  <text x="380" y="42" fill="#a9bfb2" font-size="14" text-anchor="middle">Motor</text>
  <text x="480" y="42" fill="#a9bfb2" font-size="14" text-anchor="middle">Pump</text>
  <text x="565" y="42" fill="#a9bfb2" font-size="14" text-anchor="middle">Pipe</text>
  <text x="95" y="150" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Fuel</text>
  <text x="95" y="172" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">100</text>
  <text x="210" y="116" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">50</text>
  <text x="330" y="112" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">46</text>
  <text x="430" y="106" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">40.5</text>
  <text x="522" y="92" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">26.3</text>
  <text x="590" y="90" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">23.7</text>
  <text x="652" y="80" fill="#e4eeb2" font-size="15" font-weight="600">Water</text>
  <text x="652" y="99" fill="#e4eeb2" font-size="15" font-weight="600">lifted</text>
  <text x="204" y="320" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Waste heat 50</text>
  <text x="309" y="236" fill="#f0a173" font-size="14">Grid 4</text>
  <text x="412" y="236" fill="#f0a173" font-size="14">Motor 5.5</text>
  <text x="508" y="320" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Pump 14.2</text>
  <text x="591" y="236" fill="#f0a173" font-size="14">Pipe 2.6</text>
  <text x="50" y="346" fill="#a9bfb2" font-size="13">Numbers are energy per 100 units of fuel</text>
</svg>
```

### Worked example: from gas to lifted water

A farm pump lifts water 30 m from a borehole. The electricity comes from a gas-fired power station. The stage efficiencies are: power station 0.50, transmission and distribution 0.92, electric motor 0.88, pump 0.65, and pipe friction leaves 0.90 of the pump's output as real lift. How much fuel energy is needed to lift 10 m³ of water? Which is the better upgrade: a pump with efficiency 0.80, or a power station with efficiency 0.55?

Overall efficiency:

$$\eta_\text{total} = 0.50 \times 0.92 \times 0.88 \times 0.65 \times 0.90 = 0.237$$

Useful energy is the gain in gravitational potential energy of 10 m³, which is 10 000 kg, of water:

$$E_\text{useful} = mgh = 10\,000 \times 9.81 \times 30 = 2.94\ \text{MJ}$$

Fuel energy:

$$E_\text{fuel} = \frac{E_\text{useful}}{\eta_\text{total}} = \frac{2.94}{0.237} = 12.4\ \text{MJ} \quad (3.45\ \text{kWh})$$

Less than a quarter of the fuel energy ends up as lifted water. The figure above shows these numbers to scale.

Upgrades: the better pump multiplies the total by $0.80/0.65 = 1.23$. The better power station multiplies it by $0.55/0.50 = 1.10$. The pump upgrade saves more, and the farmer can actually buy it. With the 0.80 pump, $\eta_\text{total} = 0.291$ and the fuel needed falls to 10.1 MJ.

> [!real] The lamp that was really a heater
> A 60 W filament lamp gives about 800 lumens of light. An LED lamp gives the same light for 8 or 9 W. The filament lamp turned about 95% of its electricity into heat. Lighting is one of the few places where a single change of technology has cut the final energy needed for a service by a factor of six or more, and it happened in millions of homes within about a decade.

> [!watch] Efficiencies multiply, they do not average
> Three stages at 90%, 90% and 30% do not average to 70%. The chain delivers $0.9 \times 0.9 \times 0.3 = 0.243$. One poor stage sets the ceiling for the whole system.

## Energy density: how much can you carry?

For anything that moves or sits far from a socket, the question is how much energy can be stored per kilogram or per litre.

- **Specific energy** is energy per unit mass, in MJ/kg or Wh/kg.
- **Energy density** is energy per unit volume, in MJ/L or Wh/L.

| Store | Specific energy (MJ/kg) | In Wh/kg | Notes |
|---|---|---|---|
| Hydrogen (fuel only) | about 120 | about 33 000 | very low density as a gas, so tanks are heavy |
| Petrol, diesel, jet fuel | about 43 to 44 | about 12 000 | about 32 to 36 MJ per litre |
| Natural gas (methane) | about 50 | about 14 000 | |
| Dry wood | about 16 | about 4400 | |
| Lithium-ion cell | about 0.5 to 0.9 | about 150 to 250 | improving slowly |
| Lead-acid battery | about 0.11 to 0.14 | about 30 to 40 | cheap and heavy |
| Water raised 100 m | 0.001 | 0.27 | from $gh = 9.81 \times 100\ \text{J/kg}$ |

A fuel's figure does not include the oxygen it burns, which the air supplies free. A battery must carry both of its reactants. That is the root of the gap.

The table gives *stored* energy. What matters is *useful* energy, so each row must be multiplied by the efficiency of the machine that uses it. A petrol engine in a car averages about 25%. A battery and motor together deliver about 85 to 90%. The useful gap is therefore much smaller than the stored gap, though still large.

> [!real] Why there are electric cars but no electric airliners
> Jet fuel stores about 12 kWh/kg and a good lithium-ion cell about 0.25 kWh/kg, a ratio of nearly 50. A car can carry a 400 kg battery and still work. A long-range airliner at take-off is nearly half fuel by mass, so replacing that fuel with batteries of the same energy would need tens of times the aircraft's whole mass. This is an accounting result, and no detailed design can escape it. Battery aircraft are therefore being developed for short hops, where the energy needed is small.

## Load curves: demand changes with time

Plot the power demanded by a house, a factory or a country against time of day and you get a **load curve**. Three numbers summarise it.

- **Peak load** $P_\text{max}$: the highest power. Wires, transformers and generators must be sized for this.
- **Average load** $\bar P$: the energy divided by the time. Fuel and energy bills follow this.
- **Load factor**: the ratio of the two.

$$\text{LF} = \frac{\bar P}{P_\text{max}} = \frac{E}{P_\text{max}\,T}$$

A load factor near 1 means steady demand and equipment that is well used. A low load factor means expensive equipment standing idle most of the time, waiting for a short peak. The minimum of the curve is called the **base load**: the demand that is always there.

```figure
caption: A daily load curve for a small town. The area under the curve is the day's energy. The shaded cap above 50 MW lasts 6.4 hours but holds only 2% of the energy.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <text x="384" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Time of day (hours)</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Demand (MW)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="237" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="384" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">12</text>
  <text x="531" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">18</text>
  <text x="678" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">24</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="221" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="78" y="137" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <text x="78" y="53" fill="#a9bfb2" font-size="13" text-anchor="end">60</text>
  <path d="M403.3 90 L413.1 85.3 L422.9 81.2 L432.7 77.5 L442.5 74.5 L452.3 72.2 L462.1 70.4 L471.9 69.4 L481.7 69 L491.5 69.3 L501.3 70.3 L511.1 72 L520.9 74.4 L530.7 77.3 L540.5 80.9 L550.3 85 L560.7 90 Z" fill="#f0a173" opacity="0.8"/>
  <line x1="90" y1="132" x2="678" y2="132" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="7 6"/>
  <line x1="90" y1="90" x2="678" y2="90" stroke="#f0a173" stroke-width="2" stroke-dasharray="7 6"/>
  <polyline points="90.0 163.5 102.3 170.4 114.5 176.5 126.8 182.0 139.0 186.6 151.3 190.2 163.5 192.9 175.8 194.5 188.0 195.0 200.3 194.5 212.5 192.9 224.8 190.2 237.0 186.6 249.3 182.0 261.5 176.5 273.8 170.4 286.0 163.5 298.3 156.1 310.5 148.3 322.8 140.2 335.0 132.0 347.3 123.8 359.5 115.7 371.8 107.9 384.0 100.5 396.3 93.6 408.5 87.5 420.8 82.0 433.0 77.4 445.3 73.8 457.5 71.1 469.8 69.5 482.0 69.0 494.3 69.5 506.5 71.1 518.8 73.8 531.0 77.4 543.3 82.0 555.5 87.5 567.8 93.6 580.0 100.5 592.3 107.9 604.5 115.7 616.8 123.8 629.0 132.0 641.3 140.2 653.5 148.3 665.8 156.1 678.0 163.5" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="482" cy="69" r="6" fill="#e4eeb2"/>
  <circle cx="188" cy="195" r="6" fill="#e4eeb2"/>
  <text x="482" y="52" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Peak 55 MW</text>
  <text x="188" y="222" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Base load 25 MW</text>
  <text x="102" y="124" fill="#a9bfb2" font-size="14">Average 40 MW</text>
  <text x="102" y="82" fill="#f0a173" font-size="14">50 MW level</text>
  <text x="586" y="64" fill="#f0a173" font-size="14">Peaking energy</text>
</svg>
```

### Worked example: integrating a load curve

The demand of a town over a day is modelled as

$$P(t) = 40 - 15\cos\!\left(\frac{2\pi (t-4)}{24}\right)\ \text{MW},$$

with $t$ in hours after midnight. Find (a) the peak, the base load and when they occur, (b) the energy used in a day and the load factor, (c) for how many hours demand exceeds 50 MW, and (d) the energy delivered above the 50 MW level.

**(a)** The cosine is $+1$ at $t = 4$, giving the minimum $40 - 15 = 25\ \text{MW}$ at 04:00. It is $-1$ at $t = 16$, giving the peak $55\ \text{MW}$ at 16:00.

**(b)** Over one full period the cosine integrates to zero, so

$$E = \int_0^{24} P\,dt = 40 \times 24 = 960\ \text{MWh}.$$

The average is 40 MW and the load factor is $40/55 = 0.727$.

**(c)** Write $x = 2\pi(t-4)/24$. Demand exceeds 50 MW when $40 - 15\cos x > 50$, that is $\cos x < -\tfrac{2}{3}$. The boundary is $x_1 = \arccos(-\tfrac23) = 2.3005\ \text{rad}$, and the condition holds from $x_1$ to $2\pi - x_1$. That is a fraction $(2\pi - 2x_1)/2\pi = 0.2677$ of the day:

$$0.2677 \times 24 = 6.43\ \text{h}, \quad \text{from about 12:47 to 19:13}.$$

**(d)** Since $dt = \dfrac{24}{2\pi}dx$,

$$E_{>50} = \frac{24}{2\pi}\int_{x_1}^{2\pi - x_1}\left(-10 - 15\cos x\right)dx = \frac{24}{2\pi}\Big[-10x - 15\sin x\Big]_{x_1}^{2\pi-x_1}$$

Using $\sin(2\pi - x_1) = -\sin x_1$ and $\sin x_1 = \sqrt{1 - 4/9} = 0.7454$:

$$E_{>50} = \frac{24}{2\pi}\Big[-10(2\pi - 2x_1) + 30\sin x_1\Big] = 3.820 \times \left(-16.82 + 22.36\right) = 21.2\ \text{MWh}$$

The top 5 MW of capacity runs for 6.4 hours a day yet supplies only $21.2/960 = 2.2\%$ of the energy. Plant built to cover peaks earns its keep from very little energy. Hold on to this result. It explains the economics of peaking plant and of storage later in the course.

> [!real] Half-time kettles
> Grid operators in Great Britain plan for "TV pickup": the jump in demand when millions of people switch on kettles at the same moment. The largest on record, about 2800 MW, came at the end of the penalty shoot-out in the 1990 football World Cup semi-final between England and West Germany. That is the output of two or three large power stations, needed within a minute or two. Pumped-storage hydro stations are held ready for exactly these moments.

## Capacity factor: from nameplate to yearly energy

A generator has a **rated power** (its capacity or nameplate rating), the most it can deliver continuously. It rarely runs at that level all year. The **capacity factor** is the energy it actually delivers in a period divided by the energy it would deliver running flat out for the whole period:

$$\text{CF} = \frac{E_\text{actual}}{P_\text{rated}\,T}$$

Over a year $T = 8760\ \text{h}$, so the annual yield is $E = P_\text{rated} \times 8760\ \text{h} \times \text{CF}$.

Capacity factor is the load factor idea seen from the supply side. It is below 1 for different reasons in different machines.

| Plant | Typical capacity factor | What limits it |
|---|---|---|
| Nuclear | about 0.9 | refuelling and maintenance outages |
| Offshore wind | about 0.4 | the wind |
| Onshore wind | about 0.25 to 0.35 | the wind |
| Solar PV, northern Europe | about 0.10 | night, winter, cloud |
| Solar PV, deserts | about 0.20 to 0.25 | night |
| Gas peaking plant | below 0.10 | it is only called on at peaks |

Capacity factor is not efficiency. A solar panel with 20% efficiency converts 20% of the sunlight that lands on it. Its capacity factor of 10 to 25% says how its yearly output compares with its rating, and that depends on the site. And a low capacity factor is not a fault in itself. A peaking gas turbine has a low one by design, and wind has a low one because the fuel is free and variable.

### Worked example: the same rating, different energy

A wind farm has 30 turbines of 3.6 MW each. Last year it delivered 331 GWh. (a) Find its capacity factor. (b) How much wind capacity, and how many such turbines, would deliver the same yearly energy as a 1.2 GW nuclear station with a capacity factor of 0.90?

**(a)** Rated power: $30 \times 3.6 = 108\ \text{MW}$. Running flat out it would give $108 \times 8760 = 946\,080\ \text{MWh}$.

$$\text{CF} = \frac{331\,000}{946\,080} = 0.350$$

**(b)** The nuclear station delivers $1.2 \times 0.90 \times 8760 = 9461\ \text{GWh}$ a year. Matching energies means matching the products $P_\text{rated} \times \text{CF}$:

$$P_\text{wind} = \frac{1.2 \times 0.90}{0.35} = 3.09\ \text{GW}, \qquad \frac{3090}{3.6} \approx 857\ \text{turbines}.$$

About 2.6 times the nameplate capacity is needed for the same energy. Even then the two are not interchangeable: the wind farm will sometimes give 3 GW and sometimes nothing. Matching energy over a year is one requirement. Matching power at every moment is another, and it is the subject of [[energy/storage-grids]].

## What does a unit of energy cost?

A solar farm costs a great deal to build and almost nothing to run. A gas turbine is the reverse. To compare them you need one figure for each: the average cost of every kilowatt-hour over the plant's whole life. This is the **levelised cost of energy** (LCOE).

### Money has a time value

A sum of money next year is worth less than the same sum today, because today's money could be invested and earn a return, and because the future is uncertain. If the yearly return, the **discount rate**, is $r$, then a payment $A$ received $k$ years from now has a **present value**

$$\text{PV} = \frac{A}{(1+r)^{k}} .$$

### The capital recovery factor

Suppose you pay a capital cost $C_0$ today and want to recover it through $n$ equal yearly payments $A$, the first one a year from now. The present value of all the payments must equal $C_0$:

$$C_0 = \sum_{k=1}^{n}\frac{A}{(1+r)^{k}} .$$

This is a geometric series with first term $A/(1+r)$ and ratio $q = 1/(1+r)$. The sum of $n$ terms of a geometric series is $a(1-q^{n})/(1-q)$, so

$$C_0 = \frac{A}{1+r}\cdot\frac{1 - (1+r)^{-n}}{1 - \dfrac{1}{1+r}} = A\,\frac{1 - (1+r)^{-n}}{r} .$$

Solving for the payment gives $A = \text{CRF} \times C_0$, where the **capital recovery factor** is

$$\text{CRF} = \frac{r}{1-(1+r)^{-n}} = \frac{r(1+r)^{n}}{(1+r)^{n}-1} .$$

It is the fraction of the capital cost you must earn back each year. Check the limits. As $r \to 0$, CRF tends to $1/n$: you simply divide the cost by the number of years. As $n \to \infty$, CRF tends to $r$: you pay interest for ever.

### The levelised cost

LCOE is defined as the present value of all costs divided by the present value of all energy produced:

$$\text{LCOE} = \frac{\displaystyle\sum_{k=0}^{n}\frac{C_k}{(1+r)^{k}}}{\displaystyle\sum_{k=1}^{n}\frac{E_k}{(1+r)^{k}}}$$

where $C_k$ is the cost and $E_k$ the energy in year $k$. Selling every unit at exactly this price makes the project break even at discount rate $r$. When the yearly running cost $M$ (operation, maintenance and fuel) and the yearly energy $E$ are the same every year, the sums collapse and the formula becomes

$$\text{LCOE} = \frac{\text{CRF}\times C_0 + M}{E} .$$

For a plant that burns fuel, the fuel cost per unit of electricity is the fuel price per unit of heat divided by the plant's efficiency.

### Worked example: a rooftop solar system

A 5 kW rooftop PV system costs USD 7000 installed. It needs USD 100 a year of maintenance, has a capacity factor of 0.12 and lasts 25 years. Find the LCOE at a discount rate of 5%, then at 0% and 8%.

Yearly energy: $E = 5 \times 8760 \times 0.12 = 5256\ \text{kWh}$.

At $r = 0.05$, $(1.05)^{25} = 3.386$, so

$$\text{CRF} = \frac{0.05 \times 3.386}{3.386 - 1} = 0.07095 .$$

Yearly capital charge: $0.07095 \times 7000 = \text{USD}\ 496.7$.

$$\text{LCOE} = \frac{496.7 + 100}{5256} = \text{USD}\ 0.114\ \text{per kWh}$$

At $r = 0$ the capital charge is $7000/25 = 280$ and the LCOE is $380/5256 = \text{USD}\ 0.072$ per kWh. At $r = 0.08$ the CRF is 0.0937 and the LCOE is USD 0.144 per kWh.

The sun did not change, yet the cost of the electricity doubled between 0% and 8%. For capital-heavy plant (solar, wind, hydro, nuclear) the cost of borrowing matters as much as the hardware.

> [!key] What LCOE does and does not tell you
> LCOE is the cost of an average unit over the plant's life. It says nothing about *when* the units arrive. A kilowatt-hour at 18:00 on a still winter evening is worth far more than one at noon in June. Use LCOE to compare plants that do the same job, and treat it with care when they do not.

## Reading the three accounts together

Before any detailed design, an energy engineer answers the same questions for a sensor node or for a national grid.

1. **What is the service?** Light, heat, motion, data. State it in useful energy per day and the peak useful power.
2. **What is the chain?** Draw the energy flow diagram back to the source and multiply the efficiencies. This gives final and primary energy.
3. **What is the shape?** Sketch the load curve. Read off the peak, the average and the load factor. The peak sizes the hardware and the average sizes the energy source.
4. **What can the source deliver?** Rated power times capacity factor gives its average power. The source's average must cover the load's average divided by the chain efficiency. Storage must cover the mismatch in timing.
5. **What does it cost?** Annualise the capital with the capital recovery factor, add running costs and divide by the yearly energy.

For the weather station of the earlier example, the load is 0.594 Wh a day. A small solar panel in a British winter has a capacity factor of perhaps 0.03, because December days are short and dull. If the charging chain (panel electronics, battery in and out, regulator) has an efficiency of 0.65, the panel's rating must be at least

$$P_\text{rated} = \frac{\bar P_\text{load}}{\eta\,\text{CF}} = \frac{0.0248}{0.65 \times 0.03} = 1.27\ \text{W}.$$

A 2 W panel would do, with a battery to carry the station through nights and dull spells. The whole of [[energy/solar-pv]] refines that one line.

## Going deeper

### The load-duration curve

Take a year of hourly demand and sort it from highest to lowest. The result is the **load-duration curve** $L(h)$: the demand that is exceeded for $h$ hours a year. It throws away the order of events and keeps how long each level of demand lasts. The area under it is still the year's energy,

$$E = \int_0^{8760} L(h)\,dh .$$

A horizontal slice of the curve at height $L$ is a slab of capacity that runs for $h(L)$ hours a year. Capacity near the bottom runs all year. Capacity at the top runs for a few hours.

### Screening curves: which plant for which slice?

Let a plant type have a fixed cost $F$ per kilowatt per year (its annualised capital, $\text{CRF} \times C_0$, plus fixed maintenance) and a variable cost $c$ per kilowatt-hour (mainly fuel). One kilowatt of it that runs for $h$ hours a year costs

$$\text{cost per kW-year} = F + c\,h .$$

Plot this against $h$ for each type and you get straight lines called **screening curves**. A plant with low $F$ and high $c$ (a simple gas turbine) is cheapest for small $h$. A plant with high $F$ and low $c$ (nuclear, or a combined-cycle plant) is cheapest for large $h$. They cross where

$$F_1 + c_1 h^{*} = F_2 + c_2 h^{*} \quad\Rightarrow\quad h^{*} = \frac{F_1 - F_2}{c_2 - c_1} .$$

Slices of demand that last longer than $h^{*}$ should be served by the high-capital plant, and shorter slices by the low-capital plant. Reading $L(h^{*})$ off the load-duration curve gives the capacity of each. This is the simplest version of the optimisation that real system planners run with dozens of plant types.

```figure
caption: A load-duration curve cut at the crossover time of 3000 hours. Demand below 850 MW lasts long enough to justify high-capital baseload plant. The triangle above it is cheaper to serve with peaking plant.
<svg viewBox="0 0 720 360">
  <path d="M90 87.5 L288 87.5 L668 159.5 L668 300 L90 300 Z" fill="#2f6b54"/>
  <path d="M90 50 L288 87.5 L90 87.5 Z" fill="#f0a173" opacity="0.85"/>
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="30" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="50" x2="668" y2="159.5" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="288" y1="87.5" x2="288" y2="300" stroke="#eef3e2" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="90" y1="87.5" x2="288" y2="87.5" stroke="#eef3e2" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="380" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Hours per year that demand exceeds the level</text>
  <text x="30" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 170)">Demand (MW)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="288" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">3000</text>
  <text x="668" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">8760</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="164" fill="#a9bfb2" font-size="13" text-anchor="end">562</text>
  <text x="78" y="92" fill="#a9bfb2" font-size="13" text-anchor="end">850</text>
  <text x="78" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">1000</text>
  <text x="380" y="220" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Baseload plant: 850 MW</text>
  <text x="380" y="244" fill="#eef3e2" font-size="14" text-anchor="middle">runs nearly all year</text>
  <text x="250" y="52" fill="#f0a173" font-size="15" font-weight="600">Peaking plant: 150 MW, under 3000 h</text>
  <text x="480" y="112" fill="#e4eeb2" font-size="14">Load-duration curve</text>
</svg>
```

### Worked example: the cheapest mix of two plant types

A system's load-duration curve is approximately the straight line $L(h) = 1000 - 0.05h$ MW for $0 \le h \le 8760$. Baseload plant costs USD 240 per kW per year fixed and USD 20 per MWh variable. Peaking plant costs USD 60 per kW per year fixed and USD 80 per MWh variable. Find the cheapest capacity mix, each plant's capacity factor, the yearly cost, and the saving compared with using baseload plant alone.

**Crossover.** Work per kilowatt, with variable costs in USD per kWh (0.02 and 0.08):

$$240 + 0.02h^{*} = 60 + 0.08h^{*} \quad\Rightarrow\quad h^{*} = \frac{180}{0.06} = 3000\ \text{h}.$$

**Capacities.** $L(3000) = 1000 - 150 = 850\ \text{MW}$. Demand below 850 MW lasts more than 3000 h, so build 850 MW of baseload. The top $1000 - 850 = 150\ \text{MW}$ is peaking plant.

**Energies.** Total energy is the area under the line:

$$E = \int_0^{8760}(1000 - 0.05h)\,dh = 1000(8760) - 0.025(8760)^{2} = 6\,841\,560\ \text{MWh}.$$

The peaking plant serves the triangle above 850 MW: $\tfrac12 \times 3000\ \text{h} \times 150\ \text{MW} = 225\,000\ \text{MWh}$. The baseload plant serves the rest, $6\,616\,560\ \text{MWh}$.

**Capacity factors.** Baseload: $6\,616\,560/(850 \times 8760) = 0.889$. Peaking: $225\,000/(150 \times 8760) = 0.171$.

**Cost.**

| Item | Calculation | USD million per year |
|---|---|---|
| Baseload fixed | $850\,000\ \text{kW} \times 240$ | 204.0 |
| Baseload variable | $6\,616\,560 \times 20$ | 132.3 |
| Peaking fixed | $150\,000\ \text{kW} \times 60$ | 9.0 |
| Peaking variable | $225\,000 \times 80$ | 18.0 |
| Total | | 363.3 |

The average cost is $363.3\times10^{6}/6\,841\,560 = \text{USD}\ 53.1$ per MWh.

**All baseload.** 1000 MW of baseload would cost $240 + 136.8 = \text{USD}\ 376.8$ million. The mix saves USD 13.5 million a year, even though the peaking plant's own energy costs far more per unit. Paying a high price for a small amount of energy is cheaper than building expensive plant that stands idle.

### Continuous discounting

If costs and revenues flow continuously, the sum in the present-value formula becomes an integral. With a continuous discount rate $\rho$, a steady flow of $a$ per year for $T$ years has present value

$$\text{PV} = \int_0^{T} a\,e^{-\rho t}\,dt = \frac{a\left(1 - e^{-\rho T}\right)}{\rho} .$$

Compare this with the discrete result $A\,(1-(1+r)^{-n})/r$. They agree when $e^{\rho} = 1 + r$, that is $\rho = \ln(1+r)$. The integral form is the one used when output decays smoothly, for example a solar panel whose yield falls by about 0.5% a year: replace $a$ by $a\,e^{-\delta t}$ and the answer is the same formula with $\rho + \delta$ in place of $\rho$. Degradation acts exactly like a higher discount rate on the energy.

### A limit of first-law accounting

Counting joules treats all energy as equal. It is not. A joule of electricity can do nearly a joule of work, but a joule of heat at 40 °C can do very little. The second law of thermodynamics sets how much work a quantity of heat can yield, and you will meet it in [[energy/heat-pumps-buildings]]. It is why "waste heat 50" in the flow diagram is not simply carelessness, and why a heat pump can deliver three units of heat for one unit of electricity without breaking the first law.

## Explore it

```lab
title: What does a megawatt-hour cost?
intro: Set the cost and performance of a power plant and watch its levelised cost respond.
var cap = 1200 | 300..6000 step 50 | Capital cost | USD/kW
var cf = 0.3 | 0.05..0.95 step 0.01 | Capacity factor |
var r = 5 | 0.5..12 step 0.5 | Discount rate | %
var n = 25 | 5..60 step 1 | Lifetime | years
var run = 10 | 0..120 step 1 | Fuel and running cost | USD/MWh
out crf = (r/100)*(1+r/100)^n/((1+r/100)^n-1) | Capital recovery factor | per year
out E = 8760*cf | Energy per kW each year | kWh
out capcost = 1000*crf*cap/E | Capital part of the cost | USD/MWh
out lcoe = capcost + run | Levelised cost | USD/MWh
plot lcoe vs cf | Levelised cost against capacity factor
line ref = 60 | A wholesale price of USD 60/MWh
try: Set up a solar farm (capital 900, capacity factor 0.15, running cost 5) and a gas turbine (capital 700, capacity factor 0.5, running cost 70). Predict which is hurt more when the discount rate rises from 3% to 10%, then test it. Use the formula for the capital recovery factor to explain what you see.
```

## Formulas to know

- $E = \int_{t_1}^{t_2} P(t)\,dt$ :: energy is the area under the power-time curve; for constant power, $E = Pt$
- $1\ \text{kWh} = 3.6\ \text{MJ}$ :: the conversion between the industry's energy unit and the joule
- $\bar P = \dfrac{\sum_i P_i t_i}{\sum_i t_i}$ :: average power of a device that switches between steady states
- $\eta_\text{total} = \eta_1 \eta_2 \cdots \eta_n$ :: efficiencies in a chain multiply
- $\text{LF} = \dfrac{\bar P}{P_\text{max}}$ :: load factor, how evenly a demand uses the equipment built for its peak
- $\text{CF} = \dfrac{E_\text{actual}}{P_\text{rated}\,T}$ :: capacity factor; yearly energy is rated power times 8760 h times CF
- $\text{CRF} = \dfrac{r(1+r)^{n}}{(1+r)^{n}-1}$ :: the fraction of a capital cost to be recovered each year for $n$ years at discount rate $r$
- $\text{LCOE} = \dfrac{\text{CRF}\times C_0 + M}{E}$ :: levelised cost when yearly running cost $M$ and yearly energy $E$ are constant
- $h^{*} = \dfrac{F_1 - F_2}{c_2 - c_1}$ :: running hours at which two plant types cost the same per kilowatt-year

## Watch out

- Power and energy are different ledgers. A battery is rated in Wh or kWh (energy), a motor in W or kW (power). "kW per hour" is nearly always a mistake.
- Efficiencies in a chain multiply. Do not add or average them, and do not forget the unglamorous stages such as cables, regulators and chargers.
- Capacity factor is not efficiency. A 20% efficient panel can have a 10% capacity factor, and the two numbers mean unrelated things.
- Size hardware for the peak and energy sources for the average. A battery that holds enough energy may still be unable to deliver the peak current.
- Check which ledger a figure is in before comparing: primary, final or useful. Electricity from a thermal power station represents two to three times as much primary energy.
- LCOE compares the cost of average units. It hides when the energy is delivered, so it cannot by itself rank a solar farm against a peaking plant.
- A discount rate of zero is not neutral. It assumes money now and money in 25 years are worth the same, which no lender accepts.

## Check yourself

1. [mcq] Which of these is a unit of energy?
   - ( ) kilowatt
   - (x) kilowatt-hour
   - ( ) kilowatt per hour
   - ( ) ampere
   > A kilowatt-hour is a power (1 kW) multiplied by a time (1 h), which gives an energy of 3.6 MJ. The kilowatt is a power.
2. [mcq] A charger is 90% efficient, a battery returns 90% of the energy put into it, and a motor is 80% efficient. The overall efficiency from socket to shaft is closest to
   - ( ) 87%
   - ( ) 80%
   - (x) 65%
   - ( ) 26%
   > Efficiencies multiply: $0.9 \times 0.9 \times 0.8 = 0.648$. Averaging them (87%) or taking the lowest (80%) are the common mistakes.
3. [mcq] A generator's capacity factor is
   - ( ) the fraction of fuel energy it turns into electricity
   - ( ) the fraction of the year for which it is switched on
   - (x) its actual energy output divided by the output it would give running at rated power all the time
   - ( ) its peak output divided by its average output
   > Capacity factor compares actual energy with rated power times elapsed time. A plant can be on all year at part load and still have a low capacity factor.
4. [mcq] Two towns use the same energy in a day. Town A has a load factor of 0.8 and town B has 0.5. Which statement is true?
   - ( ) Town A needs a larger power station
   - (x) Town B has the higher peak demand
   - ( ) Town B uses its equipment more fully
   - ( ) Their peak demands are equal
   > Same energy means the same average power. Peak equals average divided by load factor, so the lower load factor (B) has the higher peak and needs more capacity.
5. [mcq] For the same country and year, which figure is largest?
   - (x) primary energy
   - ( ) final energy
   - ( ) useful energy
   - ( ) they are equal, because energy is conserved
   > Energy is conserved, but each conversion sends some to waste heat. Primary energy includes all those losses, so it is the largest.
6. [mcq] The discount rate rises from 3% to 9%. Which plant's levelised cost rises by the largest percentage?
   - ( ) a gas turbine, because its fuel is costly
   - (x) a solar farm, because nearly all of its cost is capital paid at the start
   - ( ) both rise by the same percentage
   - ( ) neither changes, because LCOE does not depend on the discount rate
   > The discount rate acts through the capital recovery factor, which multiplies the capital cost. A plant whose cost is mostly fuel is affected much less.
7. [mcq] A slice of demand occurs for only 200 hours a year. The cheapest plant to serve it has
   - ( ) high fixed cost and low running cost
   - (x) low fixed cost and high running cost
   - ( ) high fixed cost and high running cost
   - ( ) the highest efficiency available
   > Cost per kilowatt-year is $F + ch$. When $h$ is small the fixed cost $F$ dominates, so low capital cost wins even if each unit of energy is dear.
8. [num] Convert 18 MJ to kilowatt-hours.
   = 5 ± 0.05 kWh | calc: 18/3.6
   > $1\ \text{kWh} = 3.6\ \text{MJ}$, so $18/3.6 = 5\ \text{kWh}$.
9. [num] A 60 W aquarium pump runs for 5 hours every day. How much energy does it use in a year of 365 days? Answer in kWh.
   = 109.5 ± 1 kWh | calc: 60*5*365/1000
   > $E = Pt = 0.060\ \text{kW} \times 5\ \text{h} \times 365 = 109.5\ \text{kWh}$.
10. [num] A coal power station is 38% efficient, the grid delivers 94% of what is sent out, and an electric motor is 85% efficient. What is the overall efficiency from coal to shaft work, in percent?
   = 30.4 ± 0.3 % | calc: 100*0.38*0.94*0.85
   > $0.38 \times 0.94 \times 0.85 = 0.3036$, about 30.4%.
11. [num] Using the chain in question 10, how much coal energy, in kWh, is needed to deliver 2 kWh of shaft work?
   = 6.59 ± 0.07 kWh | calc: 2/(0.38*0.94*0.85)
   > Input equals output divided by efficiency: $2/0.3036 = 6.59\ \text{kWh}$.
12. [num] A 2 MW wind turbine delivers 4.9 GWh in a year. What is its capacity factor?
   = 0.28 ± 0.003 | calc: 4900/(2*8760)
   > Flat out it would give $2 \times 8760 = 17\,520\ \text{MWh}$. $\text{CF} = 4900/17\,520 = 0.280$.
13. [num] A 250 W solar panel is installed where the capacity factor is 0.11. How much energy does it deliver in a year? Answer in kWh.
   = 240.9 ± 2.5 kWh | calc: 0.25*8760*0.11
   > $E = 0.25\ \text{kW} \times 8760\ \text{h} \times 0.11 = 240.9\ \text{kWh}$.
14. [num] A GPS tracker draws 80 mA for 20 s in every 5 minutes and 0.5 mA for the rest of the time. It runs from a 2000 mAh battery. For how many days will it run? Assume the whole capacity can be used.
   = 14.4 ± 0.2 days | calc: 2000/((20*80+280*0.5)/300)/24
   > Average current $= (20 \times 80 + 280 \times 0.5)/300 = 5.8\ \text{mA}$. Life $= 2000/5.8 = 344.8\ \text{h} = 14.4$ days.
15. [num] A workshop's demand over a day is $P(t) = 1.2 + 0.3t - 0.0125t^{2}$ kW, with $t$ in hours from 0 to 24. Find the energy used in the day, in kWh.
   = 57.6 ± 0.5 kWh | calc: 1.2*24+0.15*24^2-0.0125*24^3/3
   > $E = \int_0^{24} P\,dt = 1.2(24) + 0.15(24)^{2} - \tfrac{0.0125}{3}(24)^{3} = 28.8 + 86.4 - 57.6 = 57.6\ \text{kWh}$.
16. [num] For the workshop in question 15, find the load factor. You will need the peak demand first.
   = 0.8 ± 0.01 | calc: (57.6/24)/(1.2+0.3*12-0.0125*12^2)
   > $dP/dt = 0.3 - 0.025t = 0$ at $t = 12\ \text{h}$, where $P = 1.2 + 3.6 - 1.8 = 3.0\ \text{kW}$. Average $= 57.6/24 = 2.4\ \text{kW}$. Load factor $= 2.4/3.0 = 0.80$.
17. [num] Calculate the capital recovery factor for a discount rate of 6% and a life of 20 years. Give four decimal places.
   = 0.0872 ± 0.0005 | calc: 0.06*1.06^20/(1.06^20-1)
   > $(1.06)^{20} = 3.2071$. $\text{CRF} = 0.06 \times 3.2071/2.2071 = 0.0872$.
18. [num] A wind turbine costs USD 1500 per kW to build and USD 40 per kW per year to maintain. Its capacity factor is 0.35. Using a discount rate of 6% and a life of 20 years, find its levelised cost in USD per MWh.
   = 55.7 ± 0.6 USD/MWh | calc: 1000*(0.06*1.06^20/(1.06^20-1)*1500+40)/(8760*0.35)
   > Per kW: capital charge $= 0.08718 \times 1500 = 130.8$, plus 40 gives 170.8 USD a year. Energy $= 8760 \times 0.35 = 3066\ \text{kWh}$. LCOE $= 170.8/3066 = 0.0557$ USD/kWh, which is 55.7 USD/MWh.
19. [num] A petrol engine and drivetrain deliver 25% of the fuel's energy to the wheels, and petrol holds 44 MJ/kg. A battery pack holds 0.9 MJ/kg, and 90% of that reaches the wheels. What mass of battery, in kg, delivers the same energy to the wheels as 40 kg of petrol?
   = 543 ± 6 kg | calc: 40*44*0.25/(0.9*0.9)
   > Petrol delivers $40 \times 44 \times 0.25 = 440\ \text{MJ}$ to the wheels. Each kilogram of battery delivers $0.9 \times 0.9 = 0.81\ \text{MJ}$. Mass $= 440/0.81 = 543\ \text{kg}$. The stored-energy ratio is 49, but the useful ratio is about 14.
20. [num] A gas-fired plant costs USD 900 per kW, with fixed maintenance of USD 20 per kW per year. It is 55% efficient and gas costs USD 25 per MWh of heat. With a discount rate of 7%, a life of 25 years and a capacity factor of 0.55, find its levelised cost in USD per MWh.
   = 65.6 ± 0.7 USD/MWh | calc: (0.07*1.07^25/(1.07^25-1)*900+20)/(8.76*0.55)+25/0.55
   > $\text{CRF} = 0.08581$, so capital is 77.23 USD per kW-year and fixed costs total 97.23. Energy per kW is $8.76 \times 0.55 = 4.818\ \text{MWh}$, so fixed costs add $97.23/4.818 = 20.18$ USD/MWh. Fuel adds $25/0.55 = 45.45$ USD/MWh. Total 65.6 USD/MWh.
21. [num] The same plant as in question 20 is used only at peak times, so its capacity factor falls to 0.10. Find its levelised cost now, in USD per MWh.
   = 156.4 ± 1.6 USD/MWh | calc: (0.07*1.07^25/(1.07^25-1)*900+20)/(8.76*0.10)+25/0.55
   > Fixed costs are now spread over only $0.876\ \text{MWh}$ per kW: $97.23/0.876 = 111.0$ USD/MWh. Fuel is unchanged at 45.45. Total 156.4 USD/MWh. The same machine gives energy at more than twice the cost when it runs rarely.
22. [num] A region's demand is $P(t) = 3 + 1.5\sin(2\pi t/24)$ GW, with $t$ in hours. For how many hours each day does demand exceed 3.9 GW?
   = 7.08 ± 0.08 h | calc: 24*(pi-2*asin(0.6))/(2*pi)
   > Demand exceeds 3.9 GW when $\sin x > 0.6$ with $x = 2\pi t/24$. That holds from $x = \arcsin 0.6 = 0.6435$ to $\pi - 0.6435$, a width of 1.855 rad. As a fraction of $2\pi$ this is 0.2952, so $0.2952 \times 24 = 7.08\ \text{h}$.
23. [num] Baseload plant costs USD 300 per kW per year fixed and USD 10 per MWh variable. Peaking plant costs USD 50 per kW per year fixed and USD 90 per MWh variable. The load-duration curve is $L(h) = 2000 - 0.1h$ MW. How much baseload capacity, in MW, gives the cheapest mix?
   = 1687.5 ± 10 MW | calc: 2000-0.1*(300-50)/(0.09-0.01)
   > Crossover: $300 + 0.01h = 50 + 0.09h$ gives $h^{*} = 250/0.08 = 3125\ \text{h}$. $L(3125) = 2000 - 312.5 = 1687.5\ \text{MW}$ of baseload. The remaining 312.5 MW is peaking plant.
24. [num] A car needs 0.45 MJ at the wheels for each kilometre. As a petrol car, refining and delivery are 83% efficient and the engine and drivetrain 22%. As an electric car charged from a gas-fired grid, the power station is 50% efficient, the grid 92%, charging and battery 85%, and motor and drivetrain 88%. How many times more primary energy per kilometre does the petrol car need than the electric car?
   = 1.88 ± 0.03 | calc: (0.45/(0.83*0.22))/(0.45/(0.5*0.92*0.85*0.88))
   > Petrol chain: $0.83 \times 0.22 = 0.1826$, so $0.45/0.1826 = 2.46\ \text{MJ/km}$. Electric chain: $0.50 \times 0.92 \times 0.85 \times 0.88 = 0.3441$, so $0.45/0.3441 = 1.31\ \text{MJ/km}$. Ratio $= 2.46/1.31 = 1.88$. The 0.45 cancels: the ratio is just the ratio of chain efficiencies.
25. [open] Starting from the present value of $n$ equal yearly payments, derive the capital recovery factor and state what it tends to when the discount rate tends to zero and when the life becomes very long.
   > Set $C_0 = \sum_{k=1}^{n} A/(1+r)^{k}$. Recognise a geometric series with first term $A/(1+r)$ and ratio $1/(1+r)$; sum it to get $C_0 = A\,(1-(1+r)^{-n})/r$. Rearrange to $A = C_0\,r/(1-(1+r)^{-n})$, so $\text{CRF} = r(1+r)^{n}/((1+r)^{n}-1)$. As $r \to 0$, expand $(1+r)^{-n} \approx 1 - nr$ to get $\text{CRF} \to 1/n$ (simple straight-line recovery). As $n \to \infty$, $(1+r)^{-n} \to 0$ and $\text{CRF} \to r$ (interest only, the capital is never repaid).
26. [open] A friend says: "Solar panels are only 20% efficient and have a capacity factor of 11%, so they waste 98% of the energy." Explain what is wrong with this statement and what each number really means.
   > Efficiency (20%) is electrical output divided by the sunlight falling on the panel at that moment. Capacity factor (11%) is yearly output divided by what the panel would give at its rated power all year; it is below 1 because of night, season, weather and sun angle, not because energy is wasted. The two cannot be multiplied: the rated power already includes the efficiency. Sunlight not converted costs nothing and was not otherwise being used, so "waste" is the wrong word; the relevant measures are cost per kWh and area needed. A full answer notes that a low capacity factor affects cost (capital is spread over fewer kWh) and the need for storage or backup.
27. [open] You are designing a battery-powered wildlife camera that must run for a month. Describe the accounts you would draw up before choosing a battery, and how you would use them to decide what to improve.
   > List every component and state (sleep, sensing, camera capture, writing to card, radio), with the current or power in each state and the time per day in each. Compute energy per day for each row and the total average power. Divide by the efficiency of the regulator and allow for usable battery capacity (depth of discharge, cold weather) to get the capacity needed for 30 days, plus a margin. Check the peak current against what the battery can deliver. Rank the rows by energy: attack the largest (often sleep current or the radio). Consider lowering the duty cycle, a lower-power sleep mode, or adding a small solar panel sized from average load divided by chain efficiency and site capacity factor.

## Key terms

- **Energy**: the capacity to do work or supply heat, measured in joules; the area under a power-time graph.
- **Power**: the rate of energy transfer, measured in watts (joules per second).
- **Kilowatt-hour**: the energy delivered by 1 kW in 1 hour, equal to 3.6 MJ.
- **Primary energy**: energy in the form found in nature, before any conversion, such as the chemical energy in fuel.
- **Final energy**: energy as delivered to the user, such as electricity at the socket.
- **Efficiency**: useful output energy divided by input energy for a device or a whole chain.
- **Energy flow diagram**: a diagram, also called a Sankey diagram, in which band widths show how much energy takes each path.
- **Duty cycle**: the fraction of time a device spends in its active state.
- **Specific energy**: stored energy per unit mass of a fuel or battery.
- **Load curve**: a graph of power demand against time.
- **Load factor**: average demand divided by peak demand.
- **Base load**: the minimum demand over a period, which is always present.
- **Capacity factor**: actual energy output divided by rated power times the elapsed time.
- **Discount rate**: the yearly rate used to convert future money to its present value.
- **Capital recovery factor**: the fraction of a capital cost that must be recovered each year over a plant's life.
- **Levelised cost of energy**: the present value of all lifetime costs divided by the present value of all energy produced.
- **Load-duration curve**: demand sorted from highest to lowest, showing for how many hours each level is exceeded.
