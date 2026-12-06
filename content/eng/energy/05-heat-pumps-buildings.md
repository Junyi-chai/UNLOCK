---
id: heat-pumps-buildings
title: Heat engines, heat pumps and buildings
stage: Heat and buildings
minutes: 100
summary: Derive the Carnot limits for engines and heat pumps, calculate the heat a building loses through its fabric and ventilation, and estimate a year's heating energy from degree-days.
real: How a heat pump delivers three units of heat for one unit of electricity without breaking any law of physics
keywords: heat engine, carnot efficiency, second law, entropy, heat pump, cop, coefficient of performance, refrigerator, fridge, air conditioner, how does a heat pump work, insulation, u-value, r-value, thermal resistance, heat loss, my shed is cold, how much insulation do I need, draughts, ventilation loss, air changes, degree-days, heating bill, boiler size, thermal mass, passive solar, passivhaus, double glazing, keep it warm, keep it cool
builds: insulated doghouse, solar cooker, greenhouse, cool box, insulated chicken coop, tiny house, solar water heater, incubator, garden office, camper van, thermoelectric cooler, cold frame
prereq: energy-systems
---

## First look

A good gas boiler turns about 90% of the fuel's energy into heat for the house. A heat pump delivers about 300% of the electrical energy it uses. A modern power station throws away between 40% and 60% of its fuel's energy as warm water or warm air, and no amount of engineering will ever reduce that to zero. These three facts look as if they belong to different subjects. They are all consequences of one law, the second law of thermodynamics, and of one formula found by a young French engineer in 1824.

This lesson has two halves that meet in the middle. The first is about machines that turn heat into work and work into heat: you will derive the limit on their performance and see how real heat pumps compare with it. The second is about the buildings those machines keep warm: you will calculate how fast heat escapes through walls, windows and draughts, and how much energy that adds up to over a winter. Together they let you size a heating system, and they explain why the cheapest unit of heat is the one the building never loses.

## Heat engines and the second law

A **heat engine** is any device that takes in heat from a hot source, turns part of it into work and rejects the rest to a cold sink. A steam turbine, a car engine and a thermoelectric generator are all heat engines.

Work in absolute temperatures throughout this section: $T(\text{K}) = T(\text{°C}) + 273.15$. Let the engine take in heat $Q_h$ from a source at temperature $T_h$, reject heat $Q_c$ to a sink at $T_c$, and deliver work $W$, all measured over one complete cycle. The engine returns to its starting state at the end of the cycle, so its own energy is unchanged, and the first law (conservation of energy) gives

$$W = Q_h - Q_c .$$

The **thermal efficiency** is the work obtained per unit of heat supplied:

$$\eta = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h} .$$

The first law would allow $Q_c = 0$ and an efficiency of 100%. Experience says otherwise. Nobody has ever built an engine that takes heat from a single source and turns all of it into work. That observation is one form of the **second law of thermodynamics**. Another form, due to Rudolf Clausius, is the one everybody knows from daily life: heat does not flow of its own accord from a cold body to a hotter one.

### Entropy

To make the second law quantitative, Clausius defined a property called **entropy**, $S$. When a body at absolute temperature $T$ receives a small amount of heat $\delta Q$ reversibly, its entropy rises by

$$dS = \frac{\delta Q}{T} .$$

Entropy has units of J/K. A **reservoir** is a body so large that its temperature does not change when heat enters or leaves, so a reservoir at temperature $T$ that receives heat $Q$ gains entropy $Q/T$, and one that gives up heat $Q$ loses $Q/T$.

In these terms the second law says: **the total entropy of an isolated system never decreases.** It stays constant in an ideal, **reversible** process and increases in every real one.

Check that this reproduces Clausius's statement. Let heat $Q$ flow directly from a hot reservoir at $T_h$ to a cold one at $T_c$. The hot one loses entropy $Q/T_h$ and the cold one gains $Q/T_c$. The total change is $Q(1/T_c - 1/T_h)$, which is positive because $T_c < T_h$. The process is allowed. The reverse flow would give a negative total, so it is forbidden.

## The Carnot limit

Now apply the entropy rule to a heat engine working between two reservoirs. Over one cycle:

- the hot reservoir gives up $Q_h$, so its entropy changes by $-Q_h/T_h$;
- the cold reservoir receives $Q_c$, so its entropy changes by $+Q_c/T_c$;
- the engine returns to its starting state, so its entropy change is zero;
- the work output carries no entropy.

The second law requires the total to be zero or positive:

$$-\frac{Q_h}{T_h} + \frac{Q_c}{T_c} \ge 0 \quad\Rightarrow\quad \frac{Q_c}{Q_h} \ge \frac{T_c}{T_h} .$$

The engine *must* reject at least the fraction $T_c/T_h$ of the heat it takes in. Substituting into the expression for efficiency,

$$\eta = 1 - \frac{Q_c}{Q_h} \le 1 - \frac{T_c}{T_h} .$$

The upper bound is the **Carnot efficiency**:

$$\eta_C = 1 - \frac{T_c}{T_h} .$$

It is reached only by a reversible engine, one with no friction and no heat flowing across a finite temperature difference. It depends on nothing but the two temperatures. The working fluid, the mechanism and the skill of the builder do not appear.

> [!key] What the Carnot limit says
> The rejected heat is not waste caused by poor design. It is the price of getting rid of the entropy that came in with the heat. To raise the limit, raise the temperature of the source or lower the temperature of the sink. Nothing else helps.

Three consequences are worth keeping in mind.

1. **Hotter is better.** With the sink at 300 K, a source at 600 K allows 50% and a source at 1500 K allows 80%. The history of engines is largely the history of materials that survive higher temperatures.
2. **Low-temperature heat is worth little.** Heat at 90 °C with surroundings at 20 °C can give at most 19% of its energy as work. This is why "waste heat" from industry is hard to turn into electricity, though it is perfectly good for heating buildings.
3. **Heat and work are not equivalent.** A joule of work can always be turned into a joule of heat. A joule of heat can be turned only partly into work. Electricity is high-grade energy; warm water is low-grade.

> [!real] A 28-year-old and the steam engine
> Sadi Carnot, a French military engineer, published *Reflections on the Motive Power of Fire* in 1824, when he was 28. Steam engines of the day turned only a few percent of their fuel's energy into work, and nobody knew whether there was a limit. Carnot showed that there was one and that it depended only on the temperatures between which the engine worked. He did this before the first law of thermodynamics had been established. He died of cholera eight years later, and his work was almost unnoticed for a generation.

### Worked example: a steam power station

A power station raises steam at 565 °C and condenses it at 30 °C. It delivers 500 MW of electricity at an overall efficiency of 42%. Find (a) the Carnot efficiency between these temperatures, (b) the rate at which fuel energy is used and heat is rejected, and (c) the least heat that any engine between these temperatures would have to reject while producing 500 MW.

**(a)** $T_h = 565 + 273.15 = 838.15\ \text{K}$ and $T_c = 303.15\ \text{K}$.

$$\eta_C = 1 - \frac{303.15}{838.15} = 0.638$$

**(b)** Heat supplied: $Q_h = 500/0.42 = 1190\ \text{MW}$. Heat rejected: $1190 - 500 = 690\ \text{MW}$.

**(c)** A Carnot engine would need $500/0.638 = 783\ \text{MW}$ of heat and would reject $283\ \text{MW}$.

The real station achieves about two thirds of the Carnot efficiency. The gap comes from temperature differences in the boiler and condenser, friction in the turbine and losses in the generator. Even a perfect station would reject 283 MW. The cooling towers are a requirement of physics.

> [!real] Two engines in series
> The most efficient large power stations are combined-cycle gas plants. A gas turbine burns fuel at well over 1200 °C and its exhaust, still at about 600 °C, raises steam for a second turbine. Using the heat twice, across the whole temperature range from flame to cooling water, lets the best plants convert a little over 60% of the fuel's energy into electricity. That is about 20 percentage points more than either turbine could manage alone.

## Heat pumps and refrigerators: the engine run backwards

Run a heat engine in reverse. Work $W$ is put in, heat $Q_c$ is taken from the cold reservoir and heat $Q_h = Q_c + W$ is delivered to the hot one. The machine does not turn work into heat. It uses work to *move* heat uphill, from cold to hot.

If the cold side is what you care about, the machine is a **refrigerator** or air conditioner. If the hot side is what you care about, it is a **heat pump**. They are the same machine.

```figure
caption: Left: a heat engine takes in 100 units of heat, delivers 40 as work and must reject 60. Right: a heat pump uses 1 unit of work to collect 2 units of heat from outside and deliver 3 to the house.
<svg viewBox="0 0 720 340">
  <rect x="80" y="40" width="200" height="50" rx="6" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <rect x="80" y="270" width="200" height="50" rx="6" fill="none" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M150 90 H210 V132 H222 L180 152 L138 132 H150 Z" fill="#f0a173"/>
  <path d="M162 210 H198 V250 H208 L180 270 L152 250 H162 Z" fill="#f0a173" opacity="0.6"/>
  <path d="M212 168 H284 V158 L308 180 L284 202 V192 H212 Z" fill="#e4eeb2"/>
  <circle cx="180" cy="180" r="36" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="180" y="185" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Engine</text>
  <text x="180" y="70" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Hot source</text>
  <text x="180" y="300" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">Cold sink</text>
  <text x="130" y="122" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Heat in 100</text>
  <text x="144" y="240" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Heat out 60</text>
  <text x="262" y="148" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Work 40</text>
  <text x="180" y="24" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Heat engine</text>
  <rect x="440" y="40" width="200" height="50" rx="6" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <rect x="440" y="270" width="200" height="50" rx="6" fill="none" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M520 270 V234 H508 L540 212 L572 234 H560 V270 Z" fill="#f0a173" opacity="0.6"/>
  <path d="M408 170 H484 V160 L506 180 L484 200 V190 H408 Z" fill="#e4eeb2"/>
  <path d="M510 150 V112 H496 L540 90 L584 112 H570 V150 Z" fill="#f0a173"/>
  <circle cx="540" cy="180" r="36" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="540" y="185" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Pump</text>
  <text x="540" y="70" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Warm house</text>
  <text x="540" y="300" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">Cold outside air</text>
  <text x="596" y="128" fill="#f0a173" font-size="15" font-weight="600">Heat out 3</text>
  <text x="582" y="248" fill="#f0a173" font-size="15" font-weight="600">Heat in 2</text>
  <text x="446" y="150" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Work 1</text>
  <text x="540" y="24" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Heat pump</text>
</svg>
```

Because the output is larger than the work input, "efficiency" is the wrong word. The measure is the **coefficient of performance** (COP): what you want divided by the work you pay for.

$$\text{COP}_\text{heating} = \frac{Q_h}{W}, \qquad \text{COP}_\text{cooling} = \frac{Q_c}{W} .$$

Since $Q_h = Q_c + W$, the two are related by $\text{COP}_\text{heating} = \text{COP}_\text{cooling} + 1$.

### The Carnot limit on COP

Apply the entropy rule again. The cold reservoir loses $Q_c/T_c$ and the hot one gains $Q_h/T_h$:

$$\frac{Q_h}{T_h} - \frac{Q_c}{T_c} \ge 0 \quad\Rightarrow\quad Q_c \le Q_h\,\frac{T_c}{T_h} .$$

Then $W = Q_h - Q_c \ge Q_h\,(1 - T_c/T_h)$, so

$$\text{COP}_\text{heating} = \frac{Q_h}{W} \le \frac{T_h}{T_h - T_c}, \qquad \text{COP}_\text{cooling} \le \frac{T_c}{T_h - T_c} .$$

The limiting heating COP is the reciprocal of the Carnot efficiency between the same temperatures. The important quantity is the **temperature lift**, $T_h - T_c$. The smaller the lift, the less work is needed to move each joule. A heat pump asked to lift heat by 30 K can in principle reach a COP of about 10. Asked to lift it by 60 K, it can reach about 5.

### How a real heat pump works

Nearly all heat pumps and refrigerators use the **vapour-compression cycle**. A fluid called the refrigerant is chosen so that it boils at a low temperature when its pressure is low and condenses at a high temperature when its pressure is high. It goes round a closed loop of four components.

1. **Evaporator.** Cold liquid refrigerant at low pressure boils at, say, $-5$ °C. Because it is colder than the outside air, heat flows into it from the air. This is $Q_c$.
2. **Compressor.** An electric motor compresses the vapour. Its pressure and temperature rise sharply. This is the work input $W$.
3. **Condenser.** The hot, high-pressure vapour condenses at, say, 45 °C, giving up its latent heat to the water of the heating system. This is $Q_h$.
4. **Expansion valve.** The liquid passes through a narrow valve. Its pressure falls, part of it flashes to vapour and it cools to the evaporator temperature, ready to go round again.

```figure
caption: The vapour-compression cycle. The refrigerant boils at low pressure to collect heat from the cold side, and condenses at high pressure to release it on the warm side. The compressor provides the pressure difference.
<svg viewBox="0 0 720 350">
  <defs>
    <marker id="ha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="192" y="130" width="56" height="100" rx="6" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="472" y="130" width="56" height="100" rx="6" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M360 290 H240 Q220 290 220 270 V90 Q220 70 240 70 H360" fill="none" stroke="#e4eeb2" stroke-width="4"/>
  <path class="flow" d="M360 70 H480 Q500 70 500 90 V270 Q500 290 480 290 H360" fill="none" stroke="#f0a173" stroke-width="4"/>
  <circle cx="360" cy="70" r="22" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M350 60 L374 70 L350 80 Z" fill="#eef3e2"/>
  <path d="M340 276 L360 290 L340 304 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M380 276 L360 290 L380 304 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="40" y1="205" x2="184" y2="205" stroke="#f0a173" stroke-width="4" marker-end="url(#ha)"/>
  <line x1="536" y1="205" x2="680" y2="205" stroke="#f0a173" stroke-width="4" marker-end="url(#ha)"/>
  <text x="360" y="34" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Compressor: work in</text>
  <text x="360" y="332" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Expansion valve</text>
  <text x="180" y="150" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Evaporator</text>
  <text x="180" y="172" fill="#a9bfb2" font-size="14" text-anchor="end">boils at −5 °C</text>
  <text x="180" y="232" fill="#f0a173" font-size="14" text-anchor="end">Heat from outside air</text>
  <text x="540" y="150" fill="#f0a173" font-size="15" font-weight="600">Condenser</text>
  <text x="540" y="172" fill="#a9bfb2" font-size="14">condenses at 45 °C</text>
  <text x="540" y="232" fill="#f0a173" font-size="14">Heat out to the house</text>
  <text x="360" y="108" fill="#a9bfb2" font-size="14" text-anchor="middle">vapour</text>
  <text x="360" y="262" fill="#a9bfb2" font-size="14" text-anchor="middle">liquid</text>
  <text x="262" y="186" fill="#e4eeb2" font-size="14">Low pressure</text>
  <text x="458" y="186" fill="#f0a173" font-size="14" text-anchor="end">High pressure</text>
</svg>
```

Real machines reach roughly 40 to 60% of the Carnot COP. The shortfall has three main causes. Heat only flows if there is a temperature difference, so the refrigerant must be several degrees colder than the outside air and several degrees hotter than the heating water, which makes the real lift bigger than the nominal one. The compressor has friction and electrical losses. And the expansion valve is an irreversible throttle.

The design lesson is to keep the lift small. A heat pump feeding underfloor heating at 35 °C does much better than one feeding small radiators at 60 °C. A **ground-source** heat pump, drawing on soil that stays at about 10 °C all winter, does better in cold weather than an **air-source** one, at the cost of burying pipes.

### Worked example: the effect of flow temperature

An air-source heat pump must supply 8.0 kW of heat on a day when the outside air is at 0 °C. Assume it achieves 50% of the Carnot COP calculated between the outside air and the water flow temperature. Find its COP and electrical power (a) with underfloor heating at 35 °C and (b) with radiators at 55 °C.

**(a)** $T_h = 308.15\ \text{K}$, lift 35 K. Carnot COP $= 308.15/35 = 8.80$. Real COP $= 0.5 \times 8.80 = 4.40$.

Electrical power: $8.0/4.40 = 1.82\ \text{kW}$. The other 6.18 kW is collected from the outside air.

**(b)** $T_h = 328.15\ \text{K}$, lift 55 K. Carnot COP $= 328.15/55 = 5.97$. Real COP $= 2.98$.

Electrical power: $8.0/2.98 = 2.68\ \text{kW}$.

Raising the flow temperature by 20 K raises the electricity use by 48%. This is why a heat pump installation often includes larger radiators or underfloor pipes: a larger emitter gives the same heat at a lower water temperature. It also means that insulating a house helps twice. It reduces the heat needed, and it lets the remaining heat be delivered at a lower temperature and a better COP.

### Worked example: heat pump or boiler?

A house needs 10 000 kWh of heat a year. Compare the gas burned (a) in a boiler of 90% efficiency and (b) in a gas-fired power station of 50% efficiency that supplies, through a grid 92% efficient, a heat pump with a seasonal COP of 3.2. (c) Below what COP would the heat pump use more gas than the boiler?

**(a)** Boiler: $10\,000/0.90 = 11\,100\ \text{kWh}$ of gas.

**(b)** Each kWh of gas becomes $0.50 \times 0.92 = 0.46\ \text{kWh}$ of electricity at the house and then $0.46 \times 3.2 = 1.47\ \text{kWh}$ of heat. Gas needed: $10\,000/1.47 = 6790\ \text{kWh}$.

The heat pump route uses 39% less gas, even though every unit of its electricity came from burning gas and more than half of the gas's energy was rejected at the power station. The heat pump more than recovers that loss by collecting ambient heat.

**(c)** The routes break even when $0.46 \times \text{COP} = 0.90$, so $\text{COP} = 1.96$. Any heat pump with a seasonal COP above about 2 saves fuel in this comparison. As more of the grid's electricity comes from wind, solar, hydro and nuclear plant, the saving grows.

> [!try] Feel a heat pump at work
> Put your hand near the grille at the back or underneath a refrigerator while the compressor is running. The warm air is $Q_h$: the heat taken out of the food plus the electrical work. A refrigerator is a heat pump that heats your kitchen with heat collected from inside a cold box. An open fridge door cannot cool a room, because $Q_h$ is always larger than $Q_c$.

## Heat loss from a building: conduction and U-values

A heating system only has to replace the heat a building loses. Heat leaves in two main ways: by conduction through the walls, roof, floor and windows, and with the warm air that leaks out or is ventilated away.

### Conduction and thermal resistance

For a flat slab of material of thickness $L$ and area $A$, with a steady temperature difference $\Delta T$ across it, Fourier's law gives the rate of heat flow:

$$\dot Q = \frac{k\,A\,\Delta T}{L},$$

where $k$ is the material's **thermal conductivity** in W/(m K). The full theory is in [[materials/heat-transfer]].

Rewrite this as $\dot Q/A = \Delta T/R$, with

$$R = \frac{L}{k} \quad (\text{m}^2\,\text{K/W}).$$

$R$ is the **thermal resistance** of one square metre of the layer. The form is exactly Ohm's law, with temperature difference in place of voltage and heat flow per square metre in place of current. And just as with resistors in series, when heat passes through several layers one after another the same heat flows through each, the temperature drops add, and so the resistances add:

$$R_\text{total} = R_{si} + \frac{L_1}{k_1} + \frac{L_2}{k_2} + \cdots + R_{so} .$$

The two extra terms are **surface resistances**. A thin film of still air clings to each face of a wall and resists the flow of heat. Standard values for a wall are $R_{si} = 0.13\ \text{m}^2\text{K/W}$ inside and $R_{so} = 0.04\ \text{m}^2\text{K/W}$ outside.

| Material | Thermal conductivity $k$, W/(m K) |
|---|---|
| Copper | about 400 |
| Steel | about 50 |
| Concrete (dense) | about 1.4 to 2 |
| Brick | about 0.6 to 0.8 |
| Glass | about 1.0 |
| Timber (softwood) | about 0.13 |
| Mineral wool, expanded polystyrene | about 0.035 |
| Rigid polyurethane foam | about 0.025 |
| Still air | 0.026 |

Insulating materials work by trapping air in small pockets so that it cannot circulate. Their conductivity is close to that of still air itself.

### The U-value

The **U-value** (thermal transmittance) of a building element is the heat flow through one square metre for each kelvin of temperature difference between the air inside and the air outside:

$$U = \frac{1}{R_\text{total}} \quad (\text{W/(m}^2\,\text{K)}), \qquad \dot Q = U\,A\,(T_\text{in} - T_\text{out}) .$$

A low U-value means good insulation. Typical values: a solid brick wall about 2, an uninsulated cavity wall about 1.4, a modern insulated wall about 0.2 to 0.3, single glazing about 5, double glazing about 1.2 to 1.6 and triple glazing about 0.8. In North America the same idea is quoted as an R-value in imperial units, and one SI unit of $R$ equals 5.68 imperial units.

### Worked example: U-value of a cavity wall

A wall consists, from the inside, of 13 mm plaster ($k = 0.57$), 100 mm concrete block ($k = 0.51$), 100 mm mineral wool ($k = 0.035$) and 102 mm brick ($k = 0.77$), with $k$ in W/(m K). Find its U-value, the heat flow per square metre when it is 20 °C inside and 0 °C outside, and the temperature at each side of the insulation. Compare with the same wall with an empty 50 mm air cavity (resistance 0.18 m²K/W) in place of the mineral wool.

| Layer | $R = L/k$ (m²K/W) | Running total |
|---|---|---|
| Inside surface | 0.130 | 0.130 |
| Plaster, 0.013/0.57 | 0.023 | 0.153 |
| Block, 0.100/0.51 | 0.196 | 0.349 |
| Mineral wool, 0.100/0.035 | 2.857 | 3.206 |
| Brick, 0.102/0.77 | 0.132 | 3.338 |
| Outside surface | 0.040 | 3.378 |

$$U = \frac{1}{3.378} = 0.296\ \text{W/(m}^2\,\text{K)}$$

Heat flow: $\dot q = U\Delta T = 0.296 \times 20 = 5.92\ \text{W/m}^2$.

The temperature drop across any layer is $\dot q R$. From the inside air to the warm face of the insulation the resistance is 0.349, so the drop is $5.92 \times 0.349 = 2.07\ \text{K}$ and the temperature is 17.9 °C. Across the insulation the drop is $5.92 \times 2.857 = 16.9\ \text{K}$, giving 1.0 °C on its cold face.

With an empty cavity, $R_\text{total} = 3.378 - 2.857 + 0.18 = 0.701$ and $U = 1.43\ \text{W/(m}^2\,\text{K)}$. Filling the cavity cuts the heat loss through the wall by a factor of 4.8.

Of the 20 K difference, 17 K falls across the mineral wool. The insulation carries 85% of the wall's resistance in a third of its thickness. Note also that the inside surface is at $20 - 5.92 \times 0.13 = 19.2\ \text{°C}$. In the uninsulated wall it would be at 16.3 °C. Cold inner surfaces feel uncomfortable and attract condensation and mould, so insulation improves more than the fuel bill.

```figure
caption: Temperature through the insulated cavity wall, to scale. Almost all of the 20 K drop occurs across the mineral wool, because it has almost all of the thermal resistance.
<svg viewBox="0 0 720 340">
  <rect x="170" y="50" width="15.6" height="250" fill="#a9bfb2"/>
  <rect x="185.6" y="50" width="120" height="250" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="305.6" y="50" width="120" height="250" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <rect x="425.6" y="50" width="122.4" height="250" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <polyline points="60 80 150 80 170 87.7 185.6 89 305.6 100.7 425.6 269.8 548 277.6 568 280 680 280" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="305.6" cy="100.7" r="5" fill="#f0a173"/>
  <circle cx="425.6" cy="269.8" r="5" fill="#f0a173"/>
  <text x="60" y="64" fill="#e4eeb2" font-size="15" font-weight="600">Inside 20 °C</text>
  <text x="680" y="264" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Outside 0 °C</text>
  <text x="318" y="92" fill="#f0a173" font-size="15" font-weight="600">17.9 °C</text>
  <text x="414" y="262" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">1.0 °C</text>
  <text x="160" y="324" fill="#a9bfb2" font-size="14" text-anchor="end">Plaster</text>
  <text x="245.6" y="324" fill="#eef3e2" font-size="14" text-anchor="middle">Block 100 mm</text>
  <text x="365.6" y="324" fill="#eef3e2" font-size="14" text-anchor="middle">Wool 100 mm</text>
  <text x="486.8" y="324" fill="#eef3e2" font-size="14" text-anchor="middle">Brick 102 mm</text>
  <text x="365.6" y="180" fill="#eef3e2" font-size="14" text-anchor="middle">17 K drop</text>
</svg>
```

## The whole building: fabric and ventilation

### The heat loss coefficient

Every element of the building's envelope loses heat in parallel, each driven by the same temperature difference. Adding them gives the **fabric heat loss coefficient**, $\sum U_i A_i$, in W/K.

Ventilation adds to it. Fresh air is needed for breathing and to remove moisture, and unplanned air leaks in through gaps as well. Every cubic metre of cold air that replaces warm air must be heated. If the building's volume is $V$ and the air inside is replaced $n$ times an hour (the **air change rate**), the volume flow is $nV/3600$ in m³/s. Air has density $\rho \approx 1.2\ \text{kg/m}^3$ and specific heat capacity $c_p \approx 1005\ \text{J/(kg K)}$, so the heat carried away per kelvin of temperature difference is

$$H_v = \rho\,c_p\,\frac{nV}{3600} = \frac{1.2 \times 1005}{3600}\,nV \approx 0.33\,nV \quad (\text{W/K}).$$

The total **heat loss coefficient** of the building is

$$H = \sum U_i A_i + 0.33\,nV \quad (\text{W/K}),$$

and the heating power needed to hold the inside at $T_\text{in}$ when the outside is at $T_\text{out}$ is

$$\dot Q = H\,(T_\text{in} - T_\text{out}) .$$

One number, $H$, summarises the building. A leaky old house might have $H = 400\ \text{W/K}$. A well-insulated new one of the same size might have 100 W/K.

### Worked example: sizing the heating for a house

A two-storey house has the envelope below. Its heated volume is 250 m³ and its air change rate is 0.7 per hour. Find the heat loss coefficient, the share due to ventilation, and the heating power needed to keep 21 °C inside on a design day of $-3$ °C.

| Element | Area (m²) | U (W/m²K) | $UA$ (W/K) |
|---|---|---|---|
| Walls | 85 | 0.30 | 25.5 |
| Roof | 50 | 0.16 | 8.0 |
| Ground floor | 50 | 0.25 | 12.5 |
| Windows | 18 | 1.4 | 25.2 |
| Doors | 4 | 1.8 | 7.2 |
| Fabric total | | | 78.4 |

Ventilation: $H_v = 0.33 \times 0.7 \times 250 = 57.8\ \text{W/K}$.

Total: $H = 78.4 + 57.8 = 136\ \text{W/K}$.

Design heat loss: $\dot Q = 136 \times (21 - (-3)) = 136 \times 24 = 3270\ \text{W}$.

A heat source of about 3.3 kW, plus an allowance for heating up from cold and for hot water, will keep this house warm in the coldest weather it is designed for.

Two things stand out. The windows are 9% of the envelope's area but lose as much heat as all the walls. And ventilation is 42% of the total. In a well-insulated building, air leakage becomes the largest single loss, and the next improvement has to be airtightness, not thicker insulation.

> [!watch] Insulation has diminishing returns
> The U-value is $1/(R_0 + L/k)$. The first 100 mm of mineral wool took the wall from 1.43 to 0.30 W/(m² K). A second 100 mm takes it to 0.16, and a third only to 0.11. Each extra layer saves less than the one before, while costing the same. Past a certain point, money is better spent on windows, airtightness or the heating system.

## Degree-days: energy over a season

The design heat loss sizes the heating system. The yearly bill depends on how cold it is, and for how long. The heating energy over a season is

$$E = \int H\,\big(T_\text{base} - T_\text{out}(t)\big)\,dt,$$

taken over all the time for which the outside temperature is below a **base temperature** $T_\text{base}$. The base temperature is lower than the room temperature, because people, appliances and sunshine supply free heat. A common convention is a base of 15.5 °C for a building held at about 19 to 20 °C.

The integral of the temperature deficit is a property of the climate alone. It is tabulated as **degree-days**:

$$DD = \int \max\big(0,\ T_\text{base} - T_\text{out}\big)\,dt \quad (\text{K day}).$$

A day with a mean outside temperature of 5.5 °C contributes 10 degree-days to a base of 15.5 °C. Southern England has about 2000 degree-days a year, Scotland about 2500, Stockholm about 4000. With $H$ in W/K, the yearly heating energy is

$$E\ (\text{kWh}) = \frac{H \times DD \times 24}{1000} .$$

The fuel or electricity needed is this divided by the boiler's efficiency or the heat pump's seasonal COP.

```figure
caption: Outside temperature through a year, modelled as a cosine. The shaded area between the curve and the base temperature is the number of degree-days, here about 1990 K day.
<svg viewBox="0 0 720 360">
  <path d="M90 114 L90 264 L109.4 262 L128.9 256.2 L148.3 246.9 L167.8 234.3 L187.2 219.1 L206.6 202 L226.1 183.6 L245.5 164.8 L264.9 146.4 L284.4 129.2 L303.8 114 Z" fill="#f0a173" opacity="0.7"/>
  <path d="M460.2 114 L479.6 129.2 L499.1 146.4 L518.5 164.8 L537.9 183.6 L557.4 202 L576.8 219.1 L596.2 234.3 L615.7 246.9 L635.1 256.2 L654.6 262 L674 264 L674 114 Z" fill="#f0a173" opacity="0.7"/>
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="114" x2="674" y2="114" stroke="#eef3e2" stroke-width="2.5" stroke-dasharray="8 6"/>
  <polyline points="90.0 264.0 109.5 262.0 128.9 256.2 148.4 246.8 167.9 234.2 187.3 219.0 206.8 201.8 226.3 183.4 245.7 164.6 265.2 146.2 284.7 129.0 304.1 113.8 323.6 101.2 343.1 91.8 362.5 86.0 382.0 84.0 401.5 86.0 420.9 91.8 440.4 101.2 459.9 113.8 479.3 129.0 498.8 146.2 518.3 164.6 537.7 183.4 557.2 201.8 576.7 219.0 596.1 234.2 615.6 246.8 635.1 256.2 654.5 262.0 674.0 264.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="382" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Month</text>
  <text x="34" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 170)">Outside temperature (°C)</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">Jan</text>
  <text x="234" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">Apr</text>
  <text x="380" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">Jul</text>
  <text x="527" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">Oct</text>
  <text x="674" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">Jan</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="245" fill="#a9bfb2" font-size="13" text-anchor="end">5</text>
  <text x="78" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="78" y="125" fill="#a9bfb2" font-size="13" text-anchor="end">15</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="382" y="68" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Outside temperature</text>
  <text x="674" y="102" fill="#eef3e2" font-size="14" text-anchor="end">Base 15.5 °C</text>
  <text x="104" y="180" fill="#eef3e2" font-size="15" font-weight="600">Heating needed</text>
  <text x="664" y="180" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Heating needed</text>
  <text x="382" y="230" fill="#a9bfb2" font-size="14" text-anchor="middle">No heating needed</text>
</svg>
```

### Worked example: a year's heating from degree-days

The daily mean outside temperature at a site is modelled as $T_\text{out}(d) = 10.5 - 7.5\cos(2\pi d/365)$ °C, where $d$ is the day of the year. (a) Find the number of degree-days to a base of 15.5 °C, and the length of the heating season. (b) For the house of the previous example ($H = 136\ \text{W/K}$), using the round figure of 2000 degree-days, find the yearly heating energy, the gas used by a 90% efficient boiler and the electricity used by a heat pump with a seasonal COP of 3.2.

**(a)** The deficit is $15.5 - T_\text{out} = 5 + 7.5\cos x$, with $x = 2\pi d/365$. It is positive while $\cos x > -\tfrac23$, that is for $-x_1 < x < x_1$ with $x_1 = \arccos(-\tfrac23) = 2.3005\ \text{rad}$. Since $dd = (365/2\pi)\,dx$,

$$DD = \frac{365}{2\pi}\int_{-x_1}^{x_1}(5 + 7.5\cos x)\,dx = \frac{365}{2\pi}\big[10x_1 + 15\sin x_1\big] .$$

With $\sin x_1 = 0.7454$: $DD = 58.09 \times (23.005 + 11.180) = 1986\ \text{K day}$.

The heating season is the fraction $x_1/\pi = 0.732$ of the year, 267 days, from late September to early May.

**(b)** $E = \dfrac{136 \times 2000 \times 24}{1000} = 6530\ \text{kWh}$.

Boiler: $6530/0.90 = 7260\ \text{kWh}$ of gas. Heat pump: $6530/3.2 = 2040\ \text{kWh}$ of electricity.

Because the energy is proportional to $H$, every improvement to the building scales the bill directly. If mechanical ventilation with heat recovery cut the ventilation loss by 85%, $H$ would fall from 136 to 87 W/K and the yearly demand to 4180 kWh, a saving of 36%.

## Passive design

**Passive design** means shaping the building so that it needs little heating and cooling in the first place. It rests on five ideas, each of which follows from the equations above.

1. **Insulate continuously.** Reduce $\sum UA$. Insulation must wrap the building without gaps. A **thermal bridge** is a path of high conductivity through the insulation, such as a steel lintel, a concrete balcony slab or a wall tie. Because heat flows in parallel paths, a small bridge can carry a large share of the loss.
2. **Make it airtight, then ventilate on purpose.** Reduce $0.33\,nV$. Uncontrolled leakage is replaced by a fan-driven system in which the outgoing stale air warms the incoming fresh air through a heat exchanger. Such systems recover 80 to 90% of the heat.
3. **Collect the sun.** Glazing facing the equator admits low winter sun. The fraction of solar energy that passes through glazing is its **g-value**, about 0.5 to 0.7 for double glazing. An overhang or external shade blocks the high summer sun, which the solar geometry of [[energy/solar-pv]] lets you calculate.
4. **Use thermal mass.** Heavy materials inside the insulation, such as concrete floors and masonry walls, absorb heat by day and release it at night. If the building's heat capacity is $C$ in J/K, its temperature responds to a change with the time constant $\tau = C/H$, exactly as for the hot-water tank in [[energy/storage-grids]]. A long time constant smooths out daily swings.
5. **Keep the shape compact.** Heat is lost through the surface but the useful space is the volume. A compact shape has less surface for each cubic metre.

> [!real] The house with no conventional heating system
> The first Passivhaus was a terrace of four homes completed in 1991 in Darmstadt, Germany, to a concept developed by Wolfgang Feist and Bo Adamson. It combined very thick insulation, triple glazing, an airtight envelope and ventilation with heat recovery. The standard that grew from it limits the heat needed for space heating to 15 kWh per square metre of floor area per year, roughly a tenth of what a typical older house uses. At that level, the occupants, their appliances and the sun supply most of the heat.

> [!real] Cooling a building the way termites do
> The Eastgate Centre, an office and shopping complex in Harare, Zimbabwe, opened in 1996. Its architect, Mick Pearce, working with engineers from Arup, took ideas from termite mounds, which stay at a nearly steady temperature inside while the air outside swings widely between day and night. The building has heavy masonry with a large thermal mass, and fans draw cool night air through hollow floors to carry away the heat stored during the day. It has no conventional air conditioning and uses a small fraction of the energy of comparable buildings in the city.

### Worked example: an insulated doghouse

A doghouse is a box 0.9 m by 0.6 m by 0.6 m (outside dimensions, and treat all six faces as losing heat). A resting dog gives off about 60 W. Air leaks through the door flap at 3 air changes an hour. Find the steady temperature rise inside above the outside air (a) if the walls are bare 12 mm plywood ($k = 0.13$) and (b) if 50 mm of expanded polystyrene ($k = 0.035$) is added. Use surface resistances of 0.13 and 0.04 m²K/W.

Surface area: $A = 2 \times (0.9 \times 0.6 + 0.9 \times 0.6 + 0.6 \times 0.6) = 2.88\ \text{m}^2$. Volume: $0.324\ \text{m}^3$.

Ventilation: $H_v = 0.33 \times 3 \times 0.324 = 0.32\ \text{W/K}$.

**(a)** $R = 0.13 + 0.012/0.13 + 0.04 = 0.262\ \text{m}^2\text{K/W}$, so $U = 3.81$ and $UA = 11.0\ \text{W/K}$.

$H = 11.0 + 0.32 = 11.3\ \text{W/K}$. In steady state the heat lost equals the heat generated, so

$$\Delta T = \frac{\dot Q}{H} = \frac{60}{11.3} = 5.3\ \text{K}.$$

**(b)** $R = 0.262 + 0.050/0.035 = 1.691$, so $U = 0.591$ and $UA = 1.70\ \text{W/K}$.

$H = 1.70 + 0.32 = 2.02\ \text{W/K}$, and $\Delta T = 60/2.02 = 30\ \text{K}$.

With 50 mm of insulation the dog alone keeps its house about 30 K above the outside air. On a night at $-5$ °C that is the difference between 0 °C and 25 °C. In fact the insulated box would be too warm on a mild night, so it needs an adjustable vent. This small example contains the whole of passive design: a small heat source is enough once $H$ is small.

## Going deeper

### The Carnot cycle from first principles

The entropy argument proved the Carnot limit but did not show that any engine can reach it. Carnot's own cycle does. Take $n$ moles of an ideal gas in a cylinder and carry out four reversible steps.

1. **Isothermal expansion** at $T_h$ from volume $V_1$ to $V_2$. The internal energy of an ideal gas depends only on temperature, so it does not change, and all the heat taken in becomes work: $Q_h = \int_{V_1}^{V_2} p\,dV = nRT_h\ln(V_2/V_1)$, using $p = nRT/V$.
2. **Adiabatic expansion** (no heat flow) from $V_2$ to $V_3$. The gas cools from $T_h$ to $T_c$. For a reversible adiabatic change of an ideal gas, $TV^{\gamma-1}$ is constant, where $\gamma$ is the ratio of specific heats. So $T_hV_2^{\gamma-1} = T_cV_3^{\gamma-1}$.
3. **Isothermal compression** at $T_c$ from $V_3$ to $V_4$. Heat $Q_c = nRT_c\ln(V_3/V_4)$ is rejected.
4. **Adiabatic compression** from $V_4$ back to $V_1$, warming the gas to $T_h$: $T_hV_1^{\gamma-1} = T_cV_4^{\gamma-1}$.

Divide the two adiabatic relations: $(V_2/V_1)^{\gamma-1} = (V_3/V_4)^{\gamma-1}$, so $V_2/V_1 = V_3/V_4$. The two logarithms are therefore equal, and

$$\frac{Q_c}{Q_h} = \frac{T_c}{T_h} \quad\Rightarrow\quad \eta = 1 - \frac{T_c}{T_h} .$$

A real, constructible cycle reaches the limit, provided it is run infinitely slowly so that every step is reversible. Notice that $Q_h/T_h = Q_c/T_c$: the entropy taken in equals the entropy rejected, as the earlier argument required.

### Efficiency at maximum power

A Carnot engine has a practical flaw: to be reversible it must run infinitely slowly, so its power is zero. A real engine needs temperature differences to drive heat in and out at a useful rate. If the only irreversibility is this heat transfer, the efficiency at *maximum power* turns out to be

$$\eta = 1 - \sqrt{\frac{T_c}{T_h}},$$

a result associated with Curzon and Ahlborn (1975). For the steam station in the first worked example it gives $1 - \sqrt{303/838} = 0.40$, remarkably close to the 42% that such plants achieve. The Carnot value is the limit for a machine that is in no hurry. Real plants sit near the limit for a machine that must earn its keep.

### Exergy: the quality of energy

The maximum work obtainable from heat $Q$ at temperature $T$ when the surroundings are at $T_0$ is $Q\,(1 - T_0/T)$. This is called the **exergy** of the heat. Electricity is all exergy. Heat at 20 °C in a room, with 5 °C outside, has an exergy of only 5% of its energy. Burning gas at 1500 °C to produce heat at 20 °C destroys almost all of the fuel's exergy, even in a "90% efficient" boiler. A heat pump comes much closer to supplying only the exergy that is needed, and this is the deeper reason for its high COP. Energy accounts in [[energy/energy-systems]] count quantity. Exergy accounts count quality as well.

### Worked example: how thick should insulation be?

A flat roof has a thermal resistance of $R_0 = 0.50\ \text{m}^2\text{K/W}$ before insulation. Insulation with $k = 0.035\ \text{W/(m K)}$ costs USD 60 per cubic metre installed. Heat costs USD 0.10 per kWh, the climate has 2000 degree-days, and the owner values savings over 15 years (ignore discounting). Find the thickness that minimises the total cost per square metre, the U-value there, and compare the total cost with that of 100 mm and 400 mm.

**Set up the cost.** For one square metre with insulation thickness $L$:

- insulation cost: $c_i L$, with $c_i = 60$ USD/m³;
- heat lost per year: $U \times DD \times 24/1000$ kWh, with $U = 1/(R_0 + L/k)$.

Define the value of one unit of U-value over the period:

$$A_e = 0.10 \times \frac{2000 \times 24}{1000} \times 15 = 72\ \text{USD per W/(m}^2\,\text{K)}.$$

Total cost: $C(L) = c_iL + \dfrac{A_e}{R_0 + L/k}$.

**Minimise.** Differentiate and set to zero:

$$\frac{dC}{dL} = c_i - \frac{A_e/k}{(R_0 + L/k)^{2}} = 0 \quad\Rightarrow\quad R_0 + \frac{L}{k} = \sqrt{\frac{A_e}{c_i k}} \quad\Rightarrow\quad L^{*} = \sqrt{\frac{kA_e}{c_i}} - kR_0 .$$

The second derivative is positive, so this is a minimum.

**Numbers.** $L^{*} = \sqrt{\dfrac{0.035 \times 72}{60}} - 0.035 \times 0.50 = 0.205 - 0.0175 = 0.187\ \text{m}$.

$U^{*} = 1/(0.50 + 0.187/0.035) = 0.171\ \text{W/(m}^2\,\text{K)}$.

| Thickness | Insulation cost (USD/m²) | Heat cost over 15 years (USD/m²) | Total (USD/m²) |
|---|---|---|---|
| 100 mm | 6.0 | 21.4 | 27.4 |
| 187 mm | 11.2 | 12.3 | 23.5 |
| 400 mm | 24.0 | 6.0 | 30.0 |

The best thickness is about 190 mm. The minimum is shallow: anywhere from 150 to 250 mm costs within a few percent of the best. Notice the structure of the answer. The optimum grows only with the *square root* of the energy price and of the number of years, so doubling the price of heat raises the best thickness by about 41%, not 100%. And if the heat came from a heat pump with a COP of 3, each kWh of heat would cost a third as much, and the economic thickness would fall. Efficient supply and low demand compete for the same savings, which is why they must be designed together.

## Explore it

```lab
title: Heat pump meets house
intro: Set a house's heat loss coefficient and a heat pump's flow temperature, then sweep the outside temperature and watch the heat demand and the electricity needed.
var Tout = 2 | -15..15 step 0.5 | Outside temperature | °C
var Tflow = 40 | 25..70 step 1 | Water flow temperature | °C
var H = 150 | 40..500 step 5 | Heat loss coefficient | W/K
var frac = 0.5 | 0.3..0.7 step 0.01 | Fraction of Carnot COP achieved |
const Tin = 20
out Q = H*(Tin-Tout)/1000 | Heat demand | kW
out COPc = (Tflow+273.15)/(Tflow-Tout) | Carnot COP |
out COP = frac*COPc | Real COP |
out Pel = Q/COP | Electrical power | kW
out free = Q-Pel | Heat collected from outside | kW
plot Q, Pel vs Tout | Heat demand and electrical power against outside temperature
try: Predict how the electrical power changes when the outside temperature falls from 5 °C to −10 °C, then check. Two things get worse at once: say what they are. Now lower the flow temperature from 55 °C to 35 °C and explain the saving with the Carnot formula. Finally halve the heat loss coefficient. Which change saves more electricity on a cold day?
```

## Formulas to know

- $\eta = \dfrac{W}{Q_h} = 1 - \dfrac{Q_c}{Q_h}$ :: thermal efficiency of any heat engine
- $\eta_C = 1 - \dfrac{T_c}{T_h}$ :: Carnot limit on efficiency, with temperatures in kelvin
- $\text{COP}_\text{heating} = \dfrac{Q_h}{W} \le \dfrac{T_h}{T_h - T_c}$ :: heating coefficient of performance and its Carnot limit
- $\text{COP}_\text{cooling} = \dfrac{Q_c}{W} \le \dfrac{T_c}{T_h - T_c}$ :: cooling coefficient of performance and its Carnot limit
- $R = \dfrac{L}{k}$ :: thermal resistance of one square metre of a layer of thickness $L$ and conductivity $k$
- $U = \dfrac{1}{R_{si} + \sum L_i/k_i + R_{so}}$ :: U-value of a layered wall, roof or floor
- $H = \sum U_iA_i + 0.33\,nV$ :: heat loss coefficient of a building in W/K, fabric plus ventilation
- $\dot Q = H\,(T_\text{in} - T_\text{out})$ :: steady heating power needed
- $E = \dfrac{H \times DD \times 24}{1000}$ :: yearly heating energy in kWh from degree-days
- $\tau = \dfrac{C}{H}$ :: thermal time constant of a building with heat capacity $C$

## Watch out

- Use kelvin in every Carnot and COP formula. With Celsius temperatures the answers are meaningless.
- A COP above 1 does not break conservation of energy. The heat pump moves heat that already exists; the work only pays for the lift.
- The Carnot COP uses the refrigerant's temperatures, which are colder than the source and hotter than the sink. Real COPs are about half of the value calculated from air and water temperatures.
- Thermal resistances add for layers in series. U-values do not add. Convert to resistances first, add them, then invert.
- U-values multiply by area and add for elements side by side. A small area with a high U-value, such as a window or a thermal bridge, can dominate.
- Do not forget ventilation. In a well-insulated building it is often the largest single loss.
- Degree-days already allow for free heat gains through the base temperature. Do not use the room temperature as the base.
- More insulation always saves energy, but each extra layer saves less than the last.

## Check yourself

1. [mcq] A heat engine works between a source at 600 K and a sink at 300 K. Its efficiency cannot exceed
   - ( ) 100%
   - ( ) 67%
   - (x) 50%
   - ( ) 33%
   > $\eta_C = 1 - T_c/T_h = 1 - 300/600 = 0.50$.
2. [mcq] Why must a heat engine reject heat to a cold sink?
   - ( ) Because of friction in its moving parts
   - ( ) Because energy is not conserved in a cycle
   - (x) Because the entropy that enters with the heat must be passed on, and only heat can carry it away
   - ( ) Because engineers have not yet found a perfect working fluid
   > Work carries no entropy. Over a cycle the engine must get rid of the entropy $Q_h/T_h$ it received, which requires rejecting at least $Q_c = Q_hT_c/T_h$.
3. [mcq] A heat pump has a COP of 3.5. For every 1 kWh of electricity it uses, it
   - ( ) creates 3.5 kWh of energy
   - (x) delivers 3.5 kWh of heat, of which 2.5 kWh was collected from the cold source
   - ( ) delivers 2.5 kWh of heat
   - ( ) wastes 2.5 kWh
   > $Q_h = \text{COP} \times W = 3.5\ \text{kWh}$ and $Q_c = Q_h - W = 2.5\ \text{kWh}$. Energy is conserved.
4. [mcq] Which change improves a heat pump's COP the most?
   - ( ) Using a more powerful compressor
   - (x) Reducing the temperature difference between where heat is collected and where it is delivered
   - ( ) Running it only at night
   - ( ) Raising the water flow temperature
   > The limit is $T_h/(T_h - T_c)$, so a smaller lift gives a higher COP. Raising the flow temperature increases the lift.
5. [mcq] A wall has three layers with thermal resistances 0.2, 2.5 and 0.3 m²K/W, and surface resistances totalling 0.17. Its U-value is closest to
   - ( ) 3.17 W/(m² K)
   - ( ) 0.40 W/(m² K)
   - (x) 0.32 W/(m² K)
   - ( ) 0.11 W/(m² K)
   > Resistances in series add: $0.2 + 2.5 + 0.3 + 0.17 = 3.17$. $U = 1/3.17 = 0.32$.
6. [mcq] In a steady state, where is the largest temperature drop through a layered wall?
   - ( ) Across the thickest layer
   - ( ) Across the densest layer
   - (x) Across the layer with the largest thermal resistance
   - ( ) It is the same across every layer
   > The same heat flux passes through every layer, and the drop across each is $\dot qR$, so the largest resistance takes the largest drop.
7. [mcq] A very well-insulated house still has a significant heating demand. The most likely largest remaining loss is
   - ( ) conduction through the roof
   - (x) air leakage and ventilation
   - ( ) radiation from the chimney
   - ( ) conduction through internal walls
   > Once the fabric loss is small, the term $0.33\,nV$ dominates unless the building is airtight and has heat recovery.
8. [mcq] The base temperature used for heating degree-days is below the indoor temperature because
   - ( ) thermometers outdoors read low
   - ( ) boilers are less than 100% efficient
   - (x) people, appliances and sunshine provide free heat
   - ( ) the walls store heat overnight
   > Internal and solar gains hold the building a few degrees above the outside temperature without any heating, so heating is needed only when the outside falls below the base temperature.
9. [num] Find the Carnot efficiency, in percent, of an engine working between 450 °C and 25 °C.
   = 58.8 ± 0.5 % | calc: 100*(1-298.15/723.15)
   > $T_h = 723.15\ \text{K}$, $T_c = 298.15\ \text{K}$. $\eta_C = 1 - 298.15/723.15 = 0.588$.
10. [num] An engine takes in heat at 2000 W and has an efficiency of 35%. At what rate does it reject heat, in watts?
   = 1300 ± 10 W | calc: 2000*(1-0.35)
   > $W = 0.35 \times 2000 = 700\ \text{W}$, so $Q_c = 2000 - 700 = 1300\ \text{W}$.
11. [num] Find the Carnot heating COP for delivering heat at 45 °C from a source at 5 °C.
   = 7.95 ± 0.08 | calc: (45+273.15)/(45-5)
   > $\text{COP} = T_h/(T_h - T_c) = 318.15/40 = 7.95$.
12. [num] A heat pump with a COP of 3.5 supplies 6.0 kW of heat. How much of that heat, in kW, is collected from the outside air?
   = 4.29 ± 0.05 kW | calc: 6-6/3.5
   > Electrical power $= 6.0/3.5 = 1.71\ \text{kW}$. Heat from the air $= 6.0 - 1.71 = 4.29\ \text{kW}$.
13. [num] Find the Carnot cooling COP of a refrigerator that keeps its inside at 5 °C in a kitchen at 30 °C.
   = 11.1 ± 0.15 | calc: (5+273.15)/(30-5)
   > $\text{COP}_\text{cooling} = T_c/(T_h - T_c) = 278.15/25 = 11.1$.
14. [num] A roof consists of 20 mm of timber boarding ($k = 0.14$) and 150 mm of mineral wool ($k = 0.04$), with surface resistances of 0.13 and 0.04 m²K/W. Find its U-value in W/(m² K).
   = 0.246 ± 0.003 | calc: 1/(0.13+0.02/0.14+0.15/0.04+0.04)
   > $R = 0.13 + 0.143 + 3.75 + 0.04 = 4.063\ \text{m}^2\text{K/W}$. $U = 1/4.063 = 0.246$.
15. [num] Windows of total area 6.0 m² have a U-value of 1.4 W/(m² K). Find the heat loss through them, in watts, when it is 20 °C inside and 2 °C outside.
   = 151 ± 2 W | calc: 1.4*6*18
   > $\dot Q = UA\Delta T = 1.4 \times 6.0 \times 18 = 151\ \text{W}$.
16. [num] A house has a volume of 300 m³ and an air change rate of 0.5 per hour. Find the ventilation heat loss, in watts, when the temperature difference between inside and outside is 20 K.
   = 990 ± 10 W | calc: 0.33*0.5*300*20
   > $H_v = 0.33 \times 0.5 \times 300 = 49.5\ \text{W/K}$. Loss $= 49.5 \times 20 = 990\ \text{W}$.
17. [num] A house has a heat loss coefficient of 250 W/K in a climate with 2400 degree-days. Find the gas energy, in kWh, used in a year by a boiler of 88% efficiency.
   = 16364 ± 170 kWh | calc: 0.25*2400*24/0.88
   > Heat needed $= 250 \times 2400 \times 24/1000 = 14\,400\ \text{kWh}$. Gas $= 14\,400/0.88 = 16\,364\ \text{kWh}$.
18. [num] What is the greatest amount of work, in kWh, that could be obtained from 1.0 kWh of heat available at 80 °C when the surroundings are at 15 °C?
   = 0.184 ± 0.003 kWh | calc: 1-288.15/353.15
   > The limit is the Carnot efficiency: $1 - 288.15/353.15 = 0.184$. Low-temperature heat has little capacity to do work.
19. [num] A wall has a total thermal resistance of 0.52 m²K/W before insulation. What thickness of insulation with $k = 0.035\ \text{W/(m K)}$ must be added to reach a U-value of 0.18 W/(m² K)? Answer in metres.
   = 0.176 ± 0.002 m | calc: 0.035*(1/0.18-0.52)
   > Required $R_\text{total} = 1/0.18 = 5.556$. The insulation must supply $5.556 - 0.52 = 5.036\ \text{m}^2\text{K/W}$, so $L = kR = 0.035 \times 5.036 = 0.176\ \text{m}$.
20. [num] A small insulated cabin has a heat capacity of 12 MJ/K and a heat loss coefficient of 180 W/K. The heating is switched off when it is 20 °C inside and 5 °C outside. Find the inside temperature 6 hours later, in °C.
   = 15.8 ± 0.2 °C | calc: 5+15*exp(-6*3600/(12e6/180))
   > $\tau = C/H = 12\times10^{6}/180 = 66\,667\ \text{s} = 18.5\ \text{h}$. $T = 5 + 15e^{-6/18.5} = 5 + 15 \times 0.723 = 15.8\ \text{°C}$.
21. [num] A heat pump's evaporator runs 8 K below the outside air and its condenser 5 K above the water flow temperature. It achieves 50% of the Carnot COP calculated between the evaporator and condenser temperatures. Find its COP when the outside air is at 2 °C and the flow temperature is 40 °C.
   = 3.12 ± 0.04 | calc: 0.5*(45+273.15)/(45-(-6))
   > Evaporator at $-6$ °C, condenser at 45 °C, so the lift is 51 K. Carnot COP $= 318.15/51 = 6.24$. Real COP $= 3.12$.
22. [num] A house needs 12 144 kWh of heat a year. Gas costs USD 0.07 per kWh and the boiler is 90% efficient. Electricity costs USD 0.24 per kWh. What seasonal COP must a heat pump reach for its running cost to equal the boiler's?
   = 3.09 ± 0.03 | calc: 0.24/0.07*0.9
   > Boiler heat costs $0.07/0.90 = 0.0778$ USD per kWh. Heat pump heat costs $0.24/\text{COP}$. Setting them equal gives $\text{COP} = 0.24 \times 0.90/0.07 = 3.09$. The answer does not depend on the heat demand.
23. [num] The daily mean outside temperature at a site is $T(d) = 9 - 8\cos(2\pi d/365)$ °C. Find the number of degree-days in a year to a base of 15 °C.
   = 2301 ± 25 K day | calc: (365/(2*pi))*(12*acos(-0.75)+16*sin(acos(-0.75)))
   > The deficit is $6 + 8\cos x$, positive for $|x| < x_1 = \arccos(-0.75) = 2.4189\ \text{rad}$. $DD = \dfrac{365}{2\pi}\big[12x_1 + 16\sin x_1\big] = 58.09 \times (29.03 + 10.58) = 2301\ \text{K day}$.
24. [num] A reversible heat engine works between 1000 K and 300 K. All of its work drives a reversible heat pump that lifts heat from 270 K to 320 K. For each joule of heat supplied to the engine at 1000 K, how many joules does the heat pump deliver at 320 K?
   = 4.48 ± 0.05 J | calc: (1-300/1000)*(320/(320-270))
   > Engine work per joule: $1 - 300/1000 = 0.70\ \text{J}$. Heat pump COP: $320/50 = 6.4$. Heat delivered: $0.70 \times 6.4 = 4.48\ \text{J}$. High-temperature heat used this way gives several times more low-temperature heat than burning the fuel directly, which is the principle of gas-driven heat pumps and of combining power stations with heat pumps.
25. [num] Insulation with $k = 0.040\ \text{W/(m K)}$ costs USD 80 per cubic metre. Each unit of U-value costs USD 90 in heat over the period considered, and the wall's resistance before insulation is 0.40 m²K/W. Find the thickness that minimises total cost, in metres.
   = 0.196 ± 0.003 m | calc: sqrt(0.04*90/80)-0.04*0.4
   > $L^{*} = \sqrt{kA_e/c_i} - kR_0 = \sqrt{0.040 \times 90/80} - 0.040 \times 0.40 = 0.212 - 0.016 = 0.196\ \text{m}$.
26. [open] Using the idea of entropy, derive the Carnot limit on the efficiency of a heat engine working between two reservoirs. State clearly where the second law is used.
   > Over one cycle the engine takes $Q_h$ from the hot reservoir at $T_h$, rejects $Q_c$ to the cold reservoir at $T_c$ and delivers $W = Q_h - Q_c$ (first law, engine returns to its initial state). Entropy changes: hot reservoir $-Q_h/T_h$, cold reservoir $+Q_c/T_c$, engine zero (cyclic), work carries none. Second law: total entropy change $\ge 0$, so $Q_c/T_c \ge Q_h/T_h$, that is $Q_c/Q_h \ge T_c/T_h$. Then $\eta = 1 - Q_c/Q_h \le 1 - T_c/T_h$, with equality only for a reversible engine. A full answer notes that temperatures are absolute, that the limit is independent of the working substance, and that reaching it requires no friction and no heat transfer across a finite temperature difference.
27. [open] An inventor claims a device that takes in 1200 W of heat from a source at 400 K, rejects heat to surroundings at 300 K and delivers 500 W of work. Assess the claim in two ways.
   > Efficiency claimed: $500/1200 = 41.7\%$. Carnot limit: $1 - 300/400 = 25\%$, so at most 300 W is possible; the claim exceeds it. Entropy check: heat rejected would be 700 W, so the entropy rate is $-1200/400 + 700/300 = -3.00 + 2.33 = -0.67\ \text{W/K}$, a decrease in total entropy, which the second law forbids. The device must reject at least $1200 \times 300/400 = 900\ \text{W}$. The first law is satisfied (1200 = 500 + 700), which shows that conserving energy is not enough to make a device possible.
28. [open] Your school wants to cut the heating bill of an old, draughty building with single glazing and an old boiler. Set out, in order, what you would measure or calculate and what you would recommend, using the ideas in this lesson.
   > Measure or estimate areas and U-values of each element and the air change rate; compute $\sum UA$ and $0.33nV$ to find $H$ and see which terms dominate. Use local degree-days to estimate yearly energy $H \times DD \times 24/1000$ and compare with fuel bills to check the model and the boiler efficiency. Rank measures by saving per unit cost: draught-proofing and loft insulation usually come first (cheap, large reduction in $H$), then wall insulation and replacing single glazing (U about 5) with double or triple glazing; note diminishing returns with thickness. Consider controls (heating only when occupied, lower set point; thermal time constant decides how early to switch on). Only then size a new heat source for the reduced design heat loss; a heat pump benefits from the lower load because lower flow temperatures raise the COP. Mention ventilation with heat recovery once the building is airtight, and the need for enough fresh air and for avoiding condensation on cold surfaces.

## Key terms

- **Heat engine**: a device that takes in heat from a hot source, converts part to work and rejects the rest to a cold sink.
- **Second law of thermodynamics**: the total entropy of an isolated system never decreases; equivalently, heat does not flow unaided from cold to hot.
- **Entropy**: a property whose change is the heat received reversibly divided by the absolute temperature.
- **Reversible process**: an ideal process with no friction and no heat flow across a finite temperature difference, which produces no entropy.
- **Carnot efficiency**: the greatest possible efficiency of a heat engine between two temperatures, $1 - T_c/T_h$.
- **Heat pump**: a machine that uses work to move heat from a colder place to a warmer one.
- **Coefficient of performance**: the useful heat moved by a heat pump or refrigerator divided by the work put in.
- **Temperature lift**: the difference between the temperatures at which a heat pump collects and delivers heat.
- **Thermal conductivity**: a material property giving the heat flow per unit area for a unit temperature gradient, in W/(m K).
- **Thermal resistance**: thickness divided by conductivity for a layer, in m²K/W; resistances of layers in series add.
- **U-value**: the heat flow through one square metre of a building element per kelvin of temperature difference between inside and outside air.
- **Air change rate**: the number of times per hour that the air in a building is replaced.
- **Heat loss coefficient**: the total heat loss of a building per kelvin of temperature difference, in W/K.
- **Degree-days**: the time integral of the amount by which the outside temperature is below a base temperature.
- **Thermal bridge**: a path of high conductivity that bypasses the insulation.
- **Thermal mass**: the heat capacity of a building's heavy materials, which slows its response to temperature changes.
