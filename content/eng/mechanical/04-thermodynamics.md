---
id: thermodynamics
title: Thermodynamics: energy, entropy and engine cycles
stage: Energy and fluids
minutes: 130
summary: Apply the first and second laws to closed and flowing systems, and predict the efficiency and work output of petrol engines and gas turbines from their ideal cycles.
real: Why no engine can turn all of its fuel into work, and how close the best ones get
keywords: thermodynamics, heat, work, internal energy, enthalpy, first law, second law, entropy, ideal gas law, specific heat, adiabatic, isothermal, isentropic, compression ratio, heat engine, efficiency, carnot, otto cycle, brayton cycle, petrol engine, diesel, gas turbine, jet engine, turbine, compressor, nozzle, heat pump, cop, refrigerator, pv diagram, why does air get hot when compressed, how efficient is my engine, stirling engine, steam engine
builds: engine, stirling engine, steam engine, air compressor, model jet engine, heat pump, refrigerator, go-kart, air cannon, pneumatic launcher, turbocharger, fire piston, rocket stove, compressed air car
prereq: dynamics
---

## First look

A litre of petrol releases about 32 million joules when it burns. A good car engine turns roughly a third of that into work at the crankshaft, and the rest leaves as hot exhaust and warm coolant. Engineers have spent two centuries improving engines, and the best gas-turbine power stations now convert more than 60 percent of their fuel energy into electricity. No one will ever build one that converts 100 percent, and the reason is not friction or poor workmanship. It is a law of nature.

Thermodynamics is the accounting of energy and of its quality. The first law says energy is conserved, whether it crosses a boundary as heat or as work. The second law says that heat cannot be turned completely into work, and it measures the shortfall with a property called entropy. In this lesson you will apply both laws to gas in a cylinder and to gas flowing steadily through compressors, turbines and nozzles, then assemble those pieces into the ideal cycles of the petrol engine and the gas turbine and calculate their efficiency.

## Systems, states and the ideal gas

Every analysis starts by choosing a **system**: the quantity of matter or region of space you are studying. Everything else is the **surroundings**, and the surface between them is the **boundary**.

- A **closed system** contains a fixed mass. Energy can cross the boundary as heat or work, but matter cannot. The gas trapped in a cylinder by a piston is the standard example.
- An **open system**, or **control volume**, is a region of space that mass flows through, such as a turbine, a nozzle or a radiator.
- An **isolated system** exchanges neither mass nor energy with anything.

The condition of a system is described by its **properties**: pressure $p$, temperature $T$, volume $V$, mass $m$, and others to come. **Intensive** properties, such as pressure and temperature, do not depend on how much matter there is. **Extensive** properties, such as volume and energy, are proportional to the mass. Dividing an extensive property by mass gives a **specific** property, written with a lower-case letter: specific volume $v = V/m$ (the reciprocal of density), specific internal energy $u$, and so on.

A system is in a definite **state** when its properties have settled values throughout. A **process** takes it from one state to another, and a **cycle** is a sequence of processes that returns it to its starting state. For a simple compressible substance, two independent intensive properties fix the state. The relation between them is the **equation of state**. For gases at moderate pressures it is the **ideal gas law**:

$$pV = mRT \qquad\text{or}\qquad pv = RT$$

Here $p$ is the absolute pressure, $T$ is the absolute temperature in kelvin, and $R$ is the specific gas constant, the universal gas constant divided by the molar mass. For air, $R = 287\ \text{J/(kg K)}$.

> [!watch] Absolute pressure, absolute temperature
> Gauges read pressure relative to the atmosphere. A tyre at "2.2 bar" on the gauge is at about 3.2 bar absolute. Every thermodynamic formula needs absolute pressure and temperature in kelvin. Ratios of Celsius temperatures or gauge pressures are meaningless.

### Worked example: air in a compressor tank

A workshop compressor has a 50 litre tank holding air at 8.0 bar absolute and $20^\circ\text{C}$. (a) What mass of air is in the tank? (b) The tank is left in the sun and warms to $60^\circ\text{C}$. Find the new pressure, and the heat the air has absorbed. Take $c_v = 718\ \text{J/(kg K)}$ for air (defined in the next section).

**(a)** $T_1 = 293.15\ \text{K}$, $p_1 = 800\ \text{kPa}$ and $V = 0.050\ \text{m}^3$:

$$m = \frac{p_1V}{RT_1} = \frac{800\times10^{3} \times 0.050}{287 \times 293.15} = 0.475\ \text{kg}$$

At atmospheric pressure the same tank would hold 0.060 kg.

**(b)** The volume and mass are fixed, so $p/T$ is constant:

$$p_2 = p_1\frac{T_2}{T_1} = 800 \times \frac{333.15}{293.15} = 909\ \text{kPa}$$

The gas does no work because the boundary does not move, so all the heat goes into internal energy:

$$Q = mc_v(T_2 - T_1) = 0.475 \times 718 \times 40 = 13\,700\ \text{J} = 13.7\ \text{kJ}$$

The pressure rose by 14 percent, in proportion to the absolute temperature, not by the factor of three that the Celsius readings might suggest.

## The first law for a closed system

Energy crosses the boundary of a closed system in two ways. **Work** is energy transfer by a force acting through a distance. **Heat** is energy transfer driven by a temperature difference. Neither is a property of the system. A system does not contain heat or work. It contains **internal energy** $U$: the kinetic and potential energy of its molecules.

We use this sign convention throughout: heat $Q$ is positive when it enters the system, and work $W$ is positive when it is done *by* the system on its surroundings. Conservation of energy for a closed system at rest is then the **first law**:

$$Q - W = \Delta U$$

Heat in, less work out, equals the rise in stored energy.

The most important kind of work is done by a moving boundary. When gas at pressure $p$ pushes a piston of area $A$ outwards by $dx$, it does work $pA\,dx = p\,dV$. Over a whole process,

$$W = \int_1^2 p\,dV$$

This is the area under the process curve on a pressure-volume diagram. It requires the process to be slow enough for the gas to have a single well-defined pressure at each instant: a **quasi-equilibrium** process. Because the area depends on the route between the two states, work depends on the path, and so, by the first law, does heat.

> [!real] Joule's paddle wheel
> In the 1840s James Joule, a brewer from Salford, let falling weights turn a paddle wheel in an insulated vessel of water and measured the tiny rise in temperature with thermometers he could read to a fraction of a degree. However the work was done, the same amount of it always produced the same temperature rise: about 4.2 kJ to warm one kilogram of water by one kelvin. That showed heat and work are two forms of the same quantity, and it is why the unit of energy carries his name.

### Specific heats

The **specific heat** of a substance is the energy needed to raise the temperature of unit mass by one kelvin. For a gas it matters whether the volume or the pressure is held fixed, because at constant pressure the gas expands and does work.

At constant volume no work is done, so all the heat raises the internal energy: $c_v = (\partial u/\partial T)_v$. For an ideal gas, internal energy depends on temperature only, so for any process at all,

$$\Delta u = c_v\,\Delta T$$

At constant pressure it is convenient to define a new property, **enthalpy**:

$$h = u + pv$$

Then the heat added at constant pressure is $q = \Delta u + p\,\Delta v = \Delta h$, and $c_p = (\partial h/\partial T)_p$. For an ideal gas $h = u + RT$ also depends on temperature only, so $\Delta h = c_p\,\Delta T$. Differentiating $h = u + RT$ gives

$$c_p - c_v = R$$

The ratio $\gamma = c_p/c_v$ appears constantly. For air near room temperature, $c_p = 1005\ \text{J/(kg K)}$, $c_v = 718\ \text{J/(kg K)}$ and $\gamma = 1.40$.

### Four basic processes

| Process | Held constant | Work done by the gas, per kg | Heat added, per kg |
|---|---|---|---|
| Isochoric | volume | 0 | $c_v(T_2 - T_1)$ |
| Isobaric | pressure | $p(v_2 - v_1)$ | $c_p(T_2 - T_1)$ |
| Isothermal | temperature | $RT\ln(v_2/v_1)$ | equal to the work |
| Adiabatic, reversible | no heat transfer | $c_v(T_1 - T_2)$ | 0 |

The isothermal result comes from $w = \int p\,dv$ with $p = RT/v$ and $T$ constant. Since $\Delta u = 0$, the heat added equals the work done.

The adiabatic case needs a derivation. With no heat transfer the first law for a small step is $du = -p\,dv$. For an ideal gas $du = c_v\,dT$ and $p = RT/v$:

$$c_v\,dT = -\frac{RT}{v}\,dv \quad\Rightarrow\quad \frac{dT}{T} = -\frac{R}{c_v}\frac{dv}{v}$$

Since $R/c_v = (c_p - c_v)/c_v = \gamma - 1$, integrating gives $\ln(T_2/T_1) = -(\gamma - 1)\ln(v_2/v_1)$, that is

$$Tv^{\gamma - 1} = \text{constant}$$

Substituting $T = pv/R$ gives the two equivalent forms

$$pv^{\gamma} = \text{constant} \qquad \frac{T_2}{T_1} = \left(\frac{p_2}{p_1}\right)^{(\gamma - 1)/\gamma}$$

Compress a gas without letting heat escape and its temperature rises, because the work you do has nowhere to go but internal energy.

### Worked example: compressing air sixteen-fold

Air at 100 kPa and 300 K is compressed in an insulated cylinder to one sixteenth of its volume. (a) Find the final temperature and pressure. (b) Find the work needed per kilogram. (c) Compare with a slow compression at constant temperature.

**(a)** Reversible and adiabatic, with $v_1/v_2 = 16$:

$$T_2 = T_1\left(\frac{v_1}{v_2}\right)^{\gamma - 1} = 300 \times 16^{0.4} = 909\ \text{K} \qquad p_2 = p_1\left(\frac{v_1}{v_2}\right)^{\gamma} = 100 \times 16^{1.4} = 4850\ \text{kPa}$$

**(b)** With $q = 0$ the first law gives $w = -\Delta u$:

$$w = -c_v(T_2 - T_1) = -0.718 \times (909 - 300) = -438\ \text{kJ/kg}$$

The minus sign means work is done *on* the gas: 438 kJ for each kilogram.

**(c)** Isothermally, $T$ stays at 300 K and the pressure rises only to $16 \times 100 = 1600\ \text{kPa}$:

$$w = RT\ln\frac{v_2}{v_1} = 0.287 \times 300 \times \ln\frac{1}{16} = -239\ \text{kJ/kg}$$

Isothermal compression needs 45 percent less work, because the gas is kept cool and so pushes back less. That is why large air compressors work in stages with coolers between them.

> [!real] Ignition without a spark
> The air in part (a) ends at 909 K, about $636^\circ\text{C}$, well above the temperature at which diesel fuel ignites by itself. This is exactly how a diesel engine works. Rudolf Diesel's engine, which first ran successfully in 1897, has no spark plugs: it compresses air alone, with a compression ratio typically between 14 and 22, and injects fuel into air that is already hot enough to light it. The fire piston, a traditional fire-starting tool from South-East Asia, does the same thing by hand: a sharp push on a close-fitting plunger in a tube ignites a scrap of tinder at its tip.

## Open systems and the steady-flow energy equation

Most engineering devices are not sealed cylinders. Fluid flows through them continuously. Draw a control volume round the device and suppose conditions are **steady**: nothing inside changes with time, so mass flows in at section 1 and out at section 2 at the same rate $\dot{m}$.

Follow one kilogram of fluid through. It carries in its internal energy $u_1$, kinetic energy $\tfrac12 c_1^2$ (where $c$ is the flow speed) and potential energy $gz_1$. In addition, the fluid behind it has to push it in against the pressure $p_1$. That **flow work** is force times distance, $p_1A_1 \times (v_1/A_1) = p_1v_1$ per kilogram. The same happens in reverse at the exit. Between the two sections, heat $q$ is added and shaft work $w$ is taken out, per kilogram. Energy in equals energy out:

$$q + u_1 + p_1v_1 + \tfrac12 c_1^2 + gz_1 = w + u_2 + p_2v_2 + \tfrac12 c_2^2 + gz_2$$

The combination $u + pv$ is the enthalpy $h$. This is why enthalpy exists: it bundles internal energy with the flow work that always accompanies flowing fluid. The result is the **steady-flow energy equation**:

$$q - w = (h_2 - h_1) + \tfrac12(c_2^2 - c_1^2) + g(z_2 - z_1)$$

Multiply by the mass flow rate $\dot{m}$ to get rates in watts. For gas-flow machinery the height term is negligible, and the equation simplifies further for each kind of device.

| Device | Typical simplifications | Result |
|---|---|---|
| Turbine | adiabatic, kinetic energy change small | $w = h_1 - h_2 = c_p(T_1 - T_2)$ |
| Compressor, fan | adiabatic, kinetic energy change small | $w_{in} = h_2 - h_1$ |
| Nozzle | adiabatic, no shaft work | $\tfrac12(c_2^2 - c_1^2) = h_1 - h_2$ |
| Heater, combustor, heat exchanger | no shaft work, kinetic energy change small | $q = h_2 - h_1$ |
| Throttle valve | adiabatic, no work, kinetic energy change small | $h_2 = h_1$ |

Mass conservation supplies the flow rate: $\dot{m} = \rho Ac$, the same at inlet and outlet in steady flow. The flow of liquids, where the pressure terms dominate, is taken up in [[mechanical/fluid-mechanics]].

### Worked example: a hair dryer, a turbine and a nozzle

**(a) Heater.** A hair dryer draws 1500 W and passes 0.040 kg/s of air, entering at $20^\circ\text{C}$. Ignoring the small fan work and kinetic energy, find the outlet temperature.

$$\dot{Q} = \dot{m}c_p(T_2 - T_1) \quad\Rightarrow\quad T_2 - T_1 = \frac{1500}{0.040 \times 1005} = 37.3\ \text{K}$$

The air leaves at about $57^\circ\text{C}$.

**(b) Turbine.** Hot gas flows through an adiabatic turbine at 2.0 kg/s, entering at 1100 K and leaving at 750 K. Taking $c_p = 1.005\ \text{kJ/(kg K)}$, find the power output.

$$\dot{W} = \dot{m}c_p(T_1 - T_2) = 2.0 \times 1.005 \times (1100 - 750) = 704\ \text{kW}$$

**(c) Nozzle.** Gas enters a jet nozzle at 900 K with negligible speed and leaves at 700 K. Find the exit speed.

$$\tfrac12 c_2^2 = c_p(T_1 - T_2) \quad\Rightarrow\quad c_2 = \sqrt{2 \times 1005 \times 200} = 634\ \text{m/s}$$

Here $c_p$ must be in J/(kg K), not kJ, for the speed to come out in m/s. A nozzle converts enthalpy into kinetic energy. A turbine converts it into shaft work. The same equation describes both.

## The second law: heat engines and their limits

The first law would be satisfied if a cup of tea cooled further and used the energy to lift itself off the table. That never happens. Some processes go one way only: heat flows from hot to cold, gases expand into a vacuum, friction turns work into heat. The **second law of thermodynamics** captures this direction.

A **heat engine** is a device that works in a cycle, takes in heat $Q_H$ from a hot source, produces net work $W$, and rejects heat $Q_C$ to a cold sink. Over a cycle the internal energy returns to its starting value, so the first law gives $W = Q_H - Q_C$. The **thermal efficiency** is what you get divided by what you pay for:

$$\eta = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H}$$

```figure
caption: A heat engine takes heat from a hot source, turns part into work and must reject the rest. Run backwards, the same device uses work to move heat from cold to hot.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="180" y="28" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Heat engine</text>
  <rect x="80" y="46" width="200" height="40" fill="#1b3a2d" stroke="#f0a173" stroke-width="2"/>
  <text x="180" y="72" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Hot source, 800 K</text>
  <rect x="80" y="290" width="200" height="40" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <text x="180" y="316" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">Cold sink, 300 K</text>
  <circle cx="180" cy="188" r="40" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <text x="180" y="193" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">engine</text>
  <path class="flow" d="M180 90 L180 140" fill="none" stroke="#f0a173" stroke-width="5" marker-end="url(#f)"/>
  <path class="flow" d="M180 230 L180 282" fill="none" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <path class="flow" d="M222 188 L300 188" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <text x="166" y="120" fill="#f0a173" font-size="14" text-anchor="end">QH = 1000 kJ</text>
  <text x="166" y="262" fill="#f0a173" font-size="14" text-anchor="end">QC = 375 kJ</text>
  <text x="270" y="170" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">W = 625 kJ</text>
  <text x="540" y="28" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Heat pump or refrigerator</text>
  <rect x="440" y="46" width="200" height="40" fill="#1b3a2d" stroke="#f0a173" stroke-width="2"/>
  <text x="540" y="72" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Warm room</text>
  <rect x="440" y="290" width="200" height="40" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <text x="540" y="316" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">Cold outdoors</text>
  <circle cx="540" cy="188" r="40" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <text x="540" y="193" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">pump</text>
  <path class="flow" d="M540 282 L540 236" fill="none" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <path class="flow" d="M540 144 L540 94" fill="none" stroke="#f0a173" stroke-width="5" marker-end="url(#f)"/>
  <path class="flow" d="M660 188 L588 188" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#l)"/>
  <text x="526" y="262" fill="#f0a173" font-size="14" text-anchor="end">QC in</text>
  <text x="526" y="120" fill="#f0a173" font-size="14" text-anchor="end">QH out</text>
  <text x="640" y="170" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">W in</text>
</svg>
```

Two equivalent statements of the second law say what such devices cannot do.

- **Kelvin-Planck:** no device operating in a cycle can take heat from a single reservoir and convert it entirely into work. Every heat engine must reject some heat, so $\eta < 1$.
- **Clausius:** no device operating in a cycle can transfer heat from a colder body to a hotter one with no other effect. A refrigerator needs a work input.

Run a heat engine backwards and it becomes a **refrigerator** or a **heat pump**: work goes in, heat $Q_C$ is drawn from the cold side and $Q_H = Q_C + W$ is delivered to the hot side. Their figure of merit is the **coefficient of performance**:

$$COP_R = \frac{Q_C}{W} \qquad COP_{HP} = \frac{Q_H}{W} = COP_R + 1$$

A COP is usually greater than one, which breaks no law: the device moves heat, it does not create it. See [[energy/heat-pumps-buildings]].

A process is **reversible** if it can be undone leaving no trace on the system or the surroundings. Reversible processes are an ideal limit. Friction, heat transfer across a finite temperature difference, unrestrained expansion and mixing all make real processes **irreversible**. The reversible process is the standard against which real machines are judged, because it is the best that is possible.

## The Carnot cycle

In 1824 a young French engineer, Sadi Carnot, asked what the most efficient possible heat engine would look like. His answer: every step must be reversible, so heat may only be exchanged when the working fluid is at the same temperature as the reservoir. That leaves a cycle of four processes.

1. Isothermal expansion at $T_H$, absorbing heat $Q_H$.
2. Reversible adiabatic expansion, cooling from $T_H$ to $T_C$.
3. Isothermal compression at $T_C$, rejecting heat $Q_C$.
4. Reversible adiabatic compression, heating from $T_C$ back to $T_H$.

Work it through for an ideal gas with states 1, 2, 3, 4 at the corners. On the isotherms, heat equals work:

$$q_H = RT_H\ln\frac{v_2}{v_1} \qquad q_C = RT_C\ln\frac{v_3}{v_4}$$

On the adiabats, $Tv^{\gamma - 1}$ is constant, so $T_Hv_2^{\gamma - 1} = T_Cv_3^{\gamma - 1}$ and $T_Hv_1^{\gamma - 1} = T_Cv_4^{\gamma - 1}$. Dividing one by the other gives $v_2/v_1 = v_3/v_4$. The logarithms are equal and cancel:

$$\frac{q_C}{q_H} = \frac{T_C}{T_H} \quad\Rightarrow\quad \eta_{Carnot} = 1 - \frac{T_C}{T_H}$$

Two general results, known as Carnot's principles, follow from the second law. No engine working between two given reservoirs can be more efficient than a reversible one. And all reversible engines working between the same two reservoirs have the same efficiency, whatever the working fluid. If either were false, you could couple the better engine to the other one running in reverse and build a device that violates the Clausius statement. So the Carnot efficiency is a universal upper limit, set by the two temperatures alone, in kelvin.

For a reversed Carnot cycle the same ratio gives

$$COP_{HP,Carnot} = \frac{T_H}{T_H - T_C} \qquad COP_{R,Carnot} = \frac{T_C}{T_H - T_C}$$

> [!key] What the Carnot limit tells a designer
> To raise efficiency, add heat at the highest possible temperature and reject it at the lowest possible temperature. The cold end is fixed by the environment at about 300 K. So the history of engines is largely the history of materials that survive hotter gas.

### Worked example: checking an inventor's claim

An inventor claims an engine that takes 1000 kJ of heat from a source at 800 K, rejects heat to the surroundings at 300 K, and delivers 700 kJ of work per cycle. (a) Is the claim possible? (b) What is the most work it could deliver, and the least heat it must reject? (c) What is the best possible COP of a heat pump warming a room at $35^\circ\text{C}$ from outdoor air at $0^\circ\text{C}$?

**(a)** The claimed efficiency is $700/1000 = 70$ percent. The Carnot limit is

$$\eta_{Carnot} = 1 - \frac{300}{800} = 0.625$$

The claim exceeds the limit, so it is impossible. No test is needed.

**(b)** At best $W = 0.625 \times 1000 = 625\ \text{kJ}$, with $Q_C = 375\ \text{kJ}$ rejected. These are the numbers on the figure above.

**(c)** With $T_H = 308.15\ \text{K}$ and $T_C = 273.15\ \text{K}$:

$$COP_{HP,Carnot} = \frac{308.15}{308.15 - 273.15} = 8.8$$

Real heat pumps under these conditions achieve roughly 3 to 4, because of irreversibilities in the compressor, the expansion valve and the temperature differences needed to drive heat through the exchangers.

## Entropy

The Carnot result $q_C/q_H = T_C/T_H$ can be rearranged as $q_H/T_H - q_C/T_C = 0$. Summed round a reversible cycle, the quantity "heat received divided by the temperature at which it is received" comes to zero. Any quantity whose change round a cycle is zero is a property. Clausius named this one **entropy**, $S$, and defined its change by

$$dS = \frac{\delta Q_{rev}}{T}$$

where $\delta Q_{rev}$ is the heat received in a reversible step at absolute temperature $T$. The unit is J/K. On a diagram of temperature against entropy, the area under a reversible process is the heat transferred, just as the area under a $p$-$V$ curve is the work.

For a real, irreversible process the entropy of the system rises by more than $\delta Q/T$. Put the system and everything it interacts with together into one isolated system, and the result is the **principle of increase of entropy**:

$$\Delta S_{total} = \Delta S_{system} + \Delta S_{surroundings} = S_{gen} \ge 0$$

The **entropy generated**, $S_{gen}$, is zero for a reversible process and positive for every real one. It can never be negative. This is the second law in its most useful form: a quantitative test of whether a process is possible, and a measure of how wasteful it is.

Apply it to the inventor's engine. The source loses entropy $1000/800 = 1.25\ \text{kJ/K}$. If 700 kJ became work, only 300 kJ would reach the sink, which would gain $300/300 = 1.00\ \text{kJ/K}$. The engine itself returns to its starting state. The total change would be $-0.25\ \text{kJ/K}$: negative, so impossible. With 375 kJ rejected, the sink gains exactly 1.25 kJ/K and the total is zero, the reversible limit.

### Entropy of an ideal gas

For a reversible step, $\delta q = T\,ds$ and $\delta w = p\,dv$, so the first law reads $T\,ds = du + p\,dv$. It contains only properties, so it holds between any two states, however the process actually took place. With $du = c_v\,dT$ and $p/T = R/v$:

$$ds = c_v\frac{dT}{T} + R\frac{dv}{v} \quad\Rightarrow\quad s_2 - s_1 = c_v\ln\frac{T_2}{T_1} + R\ln\frac{v_2}{v_1}$$

or, using $dh = du + p\,dv + v\,dp$ to write $T\,ds = dh - v\,dp$,

$$s_2 - s_1 = c_p\ln\frac{T_2}{T_1} - R\ln\frac{p_2}{p_1}$$

A process that is both adiabatic and reversible has $\delta Q_{rev} = 0$ throughout, so its entropy is constant. It is called **isentropic**. Setting $s_2 = s_1$ in the second formula gives back $T_2/T_1 = (p_2/p_1)^{(\gamma - 1)/\gamma}$, the adiabatic relation derived earlier.

Real compressors and turbines are nearly adiabatic but not reversible. Their quality is measured by an **isentropic efficiency**, comparing the real machine with an isentropic one working between the same pressures:

$$\eta_c = \frac{w_{isentropic}}{w_{actual}} \quad\text{(compressor)} \qquad \eta_t = \frac{w_{actual}}{w_{isentropic}} \quad\text{(turbine)}$$

Typical values are 0.8 to 0.9.

### Worked example: the cost of a temperature difference

**(a)** Heat leaks steadily at 2.0 kW through a furnace wall from the inside surface at 600 K to the outside at 300 K. Find the rate of entropy generation and the work that has been thrown away.

The 600 K side loses entropy at $2000/600 = 3.33\ \text{W/K}$. The 300 K side gains it at $2000/300 = 6.67\ \text{W/K}$. The wall is in a steady state, so

$$\dot{S}_{gen} = 2000\left(\frac{1}{300} - \frac{1}{600}\right) = 3.33\ \text{W/K}$$

No energy has been lost: 2.0 kW went in and 2.0 kW came out. But a Carnot engine placed between 600 K and 300 K could have turned half of it, 1.0 kW, into work. That opportunity is gone. In general the lost work is $T_0\dot{S}_{gen}$, where $T_0$ is the temperature of the surroundings: $300 \times 3.33 = 1000\ \text{W}$.

**(b)** A 0.50 kg steel part at 900 K is quenched in 10 kg of water at 290 K in an insulated tank. Take $c = 0.46\ \text{kJ/(kg K)}$ for steel and $4.18\ \text{kJ/(kg K)}$ for water. Find the entropy generated.

Energy balance for the final temperature $T_f$:

$$T_f = \frac{0.50 \times 0.46 \times 900 + 10 \times 4.18 \times 290}{0.50 \times 0.46 + 10 \times 4.18} = 293.3\ \text{K}$$

For a solid or liquid, $dS = mc\,dT/T$, so $\Delta S = mc\ln(T_2/T_1)$:

$$\Delta S_{steel} = 0.50 \times 0.46 \times \ln\frac{293.3}{900} = -0.258\ \text{kJ/K} \qquad \Delta S_{water} = 10 \times 4.18 \times \ln\frac{293.3}{290} = +0.478\ \text{kJ/K}$$

$$S_{gen} = -0.258 + 0.478 = 0.221\ \text{kJ/K}$$

The steel's entropy falls, which is allowed, because the water's rises by more. The total is positive, so the process is irreversible: the part will never reheat itself by cooling the water.

## The Otto cycle: petrol engines

A four-stroke spark-ignition engine draws in a fuel-air mixture, compresses it, burns it, expands the hot gas to do work, and pushes out the exhaust. To analyse it, replace the real engine by an **air-standard cycle**: the working fluid is a fixed mass of air treated as an ideal gas with constant specific heats, combustion is replaced by heat addition from outside, and the exhaust and intake are replaced by heat rejection. The result is the **Otto cycle**.

- **1 to 2:** isentropic compression, from the largest volume to the smallest.
- **2 to 3:** heat added at constant volume (the piston barely moves during combustion).
- **3 to 4:** isentropic expansion (the power stroke).
- **4 to 1:** heat rejected at constant volume (the exhaust valve opens).

The **compression ratio** is $r = V_1/V_2$, the largest volume divided by the smallest.

```figure
caption: The ideal Otto cycle of the worked example, to scale. Compression runs along the lower curve from 1 to 2 and expansion along the upper curve from 3 to 4. The enclosed area is the net work.
<svg viewBox="0 0 720 380">
  <line x1="100" y1="320" x2="670" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="320" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Specific volume (m³/kg)</text>
  <text x="40" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 180)">Pressure (MPa)</text>
  <text x="224" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.2</text>
  <text x="349" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.4</text>
  <text x="473" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.6</text>
  <text x="598" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0.8</text>
  <line x1="224" y1="320" x2="224" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="349" y1="320" x2="349" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="473" y1="320" x2="473" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="598" y1="320" x2="598" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="88" y="271" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="88" y="217" fill="#a9bfb2" font-size="13" text-anchor="end">4</text>
  <text x="88" y="163" fill="#a9bfb2" font-size="13" text-anchor="end">6</text>
  <text x="88" y="109" fill="#a9bfb2" font-size="13" text-anchor="end">8</text>
  <text x="88" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <line x1="94" y1="266" x2="100" y2="266" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="212" x2="100" y2="212" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="158" x2="100" y2="158" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="104" x2="100" y2="104" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="50" x2="100" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M635.5 317.3 L586.5 316.9 L542.0 316.5 L501.6 316.0 L464.9 315.4 L431.5 314.7 L401.2 314.0 L373.6 313.1 L348.6 312.1 L325.8 311.0 L305.2 309.7 L286.4 308.2 L269.4 306.5 L253.9 304.5 L239.8 302.3 L227.0 299.8 L215.4 296.8 L204.8 293.5 L195.2 289.7 L186.5 285.4 L178.6 280.4 L171.4 274.7 L164.9 268.2 L158.9 260.7 L153.6 252.2 L153.6 64.2 L158.9 96.3 L164.9 124.4 L171.4 149.0 L178.6 170.5 L186.5 189.3 L195.2 205.7 L204.8 220.1 L215.4 232.6 L227.0 243.6 L239.8 253.2 L253.9 261.6 L269.4 269.0 L286.4 275.4 L305.2 281.0 L325.8 285.9 L348.6 290.2 L373.6 293.9 L401.2 297.2 L431.5 300.1 L464.9 302.6 L501.6 304.8 L542.0 306.7 L586.5 308.4 L635.5 309.8 Z" fill="#2f6b54" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="635.5" cy="317.3" r="5" fill="#eef3e2"/>
  <circle cx="153.6" cy="252.2" r="5" fill="#eef3e2"/>
  <circle cx="153.6" cy="64.2" r="5" fill="#f0a173"/>
  <circle cx="635.5" cy="309.8" r="5" fill="#eef3e2"/>
  <text x="652" y="328" fill="#eef3e2" font-size="15" font-weight="600">1</text>
  <text x="136" y="258" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">2</text>
  <text x="136" y="68" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">3</text>
  <text x="652" y="306" fill="#eef3e2" font-size="15" font-weight="600">4</text>
  <text x="172" y="60" fill="#f0a173" font-size="14">9.5 MPa, 2843 K</text>
  <text x="184" y="130" fill="#f0a173" font-size="14">heat in at constant volume</text>
  <text x="330" y="264" fill="#eef3e2" font-size="14">expansion (power stroke)</text>
  <text x="630" y="290" fill="#f0a173" font-size="14" text-anchor="end">heat out</text>
  <line x1="400" y1="196" x2="218" y2="272" stroke="#a9bfb2" stroke-width="2"/>
  <text x="408" y="194" fill="#e4eeb2" font-size="15" font-weight="600">enclosed area = net work, 903 kJ/kg</text>
</svg>
```

**Efficiency.** Heat is added at constant volume from 2 to 3 and rejected at constant volume from 4 to 1:

$$q_{in} = c_v(T_3 - T_2) \qquad q_{out} = c_v(T_4 - T_1)$$

$$\eta = 1 - \frac{q_{out}}{q_{in}} = 1 - \frac{T_4 - T_1}{T_3 - T_2}$$

The two isentropic processes span the same volume ratio, so $T_2/T_1 = T_3/T_4 = r^{\gamma - 1}$. Write $T_2 = T_1r^{\gamma - 1}$ and $T_3 = T_4r^{\gamma - 1}$, and the fraction becomes $(T_4 - T_1)/[r^{\gamma - 1}(T_4 - T_1)]$:

$$\eta_{Otto} = 1 - \frac{1}{r^{\gamma - 1}}$$

The ideal efficiency depends only on the compression ratio and $\gamma$. It does not depend on how much fuel is burnt. A higher compression ratio always helps, with diminishing returns: 8 gives 56 percent, 10 gives 60 percent, 12 gives 63 percent.

What stops designers raising $r$ indefinitely is **knock**. Compression heats the mixture, and if it gets too hot the unburnt part ignites spontaneously ahead of the flame, producing pressure waves that can destroy the piston. Petrol engines are limited to compression ratios of about 9 to 14, depending on fuel octane rating, cooling and injection method.

A useful measure of an engine's output is the **mean effective pressure**: the constant pressure that, acting on the piston through one power stroke, would give the same net work.

$$MEP = \frac{w_{net}}{v_1 - v_2}$$

### Worked example: an ideal petrol engine

An air-standard Otto cycle has a compression ratio of 10. At the start of compression the air is at 100 kPa and 300 K. Combustion adds 1500 kJ per kilogram of air. Find the temperature and pressure at each corner, the efficiency, the net work and the mean effective pressure. Then estimate the ideal power of a 250 cm³ four-stroke engine at 6000 rev/min.

**State 2,** after isentropic compression:

$$T_2 = 300 \times 10^{0.4} = 753.6\ \text{K} \qquad p_2 = 100 \times 10^{1.4} = 2512\ \text{kPa}$$

**State 3,** after heat addition at constant volume:

$$T_3 = T_2 + \frac{q_{in}}{c_v} = 753.6 + \frac{1500}{0.718} = 2843\ \text{K} \qquad p_3 = p_2\frac{T_3}{T_2} = 2512 \times \frac{2843}{753.6} = 9476\ \text{kPa}$$

**State 4,** after isentropic expansion:

$$T_4 = \frac{T_3}{10^{0.4}} = 1132\ \text{K} \qquad p_4 = p_1\frac{T_4}{T_1} = 377\ \text{kPa}$$

**Heat rejected.** $q_{out} = 0.718 \times (1132 - 300) = 597\ \text{kJ/kg}$.

**Net work and efficiency.** $w_{net} = 1500 - 597 = 903\ \text{kJ/kg}$, so $\eta = 903/1500 = 0.602$. The formula agrees: $1 - 10^{-0.4} = 0.602$.

**Mean effective pressure.** $v_1 = RT_1/p_1 = 0.287 \times 300/100 = 0.861\ \text{m}^3\text{/kg}$ and $v_2 = 0.0861\ \text{m}^3\text{/kg}$:

$$MEP = \frac{903}{0.861 - 0.0861} = 1165\ \text{kPa}$$

**Power.** A four-stroke engine has one power stroke every two revolutions, so at 6000 rev/min there are 50 cycles per second. Work per cycle is $MEP \times$ displacement:

$$\dot{W} = 1165\times10^{3} \times 250\times10^{-6} \times 50 = 14\,600\ \text{W} = 14.6\ \text{kW}$$

**Reality check.** A real 250 cm³ engine might give half to two thirds of this. The air-standard cycle ignores heat lost to the cylinder walls, the time combustion takes, friction, the work of pumping gas in and out, and above all the fact that the specific heats of real combustion gases rise at high temperature, which lowers $T_3$ and the efficiency. The Carnot efficiency between 300 K and 2843 K would be 89 percent. The Otto cycle falls short of that because most of its heat is added well below the peak temperature and rejected well above the lowest.

## The Brayton cycle: gas turbines

A gas turbine, whether it drives a generator or an aircraft, works with steady flow. Air is compressed, fuel is burnt in it at roughly constant pressure, and the hot gas expands through a turbine. The turbine drives the compressor, and what is left over is the useful output. The air-standard model is the **Brayton cycle**.

- **1 to 2:** isentropic compression in the compressor.
- **2 to 3:** heat added at constant pressure in the combustor.
- **3 to 4:** isentropic expansion in the turbine.
- **4 to 1:** heat rejected at constant pressure (the exhaust mixes with the atmosphere).

Each component is a steady-flow device, so the energy terms are enthalpy differences:

$$w_c = c_p(T_2 - T_1) \qquad q_{in} = c_p(T_3 - T_2) \qquad w_t = c_p(T_3 - T_4) \qquad q_{out} = c_p(T_4 - T_1)$$

With **pressure ratio** $r_p = p_2/p_1$, both isentropic processes span the same pressure ratio, so $T_2/T_1 = T_3/T_4 = r_p^{(\gamma - 1)/\gamma}$. The same algebra as for the Otto cycle gives

$$\eta_{Brayton} = 1 - \frac{T_4 - T_1}{T_3 - T_2} = 1 - \frac{1}{r_p^{(\gamma - 1)/\gamma}}$$

The **back work ratio** $w_c/w_t$ is the fraction of the turbine's output consumed by the compressor. In a gas turbine it is large, typically 40 to 60 percent, which makes the net output very sensitive to the quality of both machines.

```figure
caption: The Brayton cycle of the worked example on temperature-entropy axes. Solid lines are the ideal cycle. Dashed lines show a real compressor and turbine, which generate entropy and so lean to the right.
<svg viewBox="0 0 720 380">
  <line x1="100" y1="330" x2="670" y2="330" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="330" x2="100" y2="30" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="372" fill="#a9bfb2" font-size="15" text-anchor="middle">Specific entropy above state 1 (kJ/kg K)</text>
  <text x="40" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 180)">Temperature (K)</text>
  <text x="147" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="380" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <text x="613" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">1.0</text>
  <line x1="147" y1="330" x2="147" y2="336" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="380" y1="330" x2="380" y2="336" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="613" y1="330" x2="613" y2="336" stroke="#a9bfb2" stroke-width="2"/>
  <text x="88" y="277" fill="#a9bfb2" font-size="13" text-anchor="end">300</text>
  <text x="88" y="219" fill="#a9bfb2" font-size="13" text-anchor="end">600</text>
  <text x="88" y="161" fill="#a9bfb2" font-size="13" text-anchor="end">900</text>
  <text x="88" y="103" fill="#a9bfb2" font-size="13" text-anchor="end">1200</text>
  <text x="88" y="45" fill="#a9bfb2" font-size="13" text-anchor="end">1500</text>
  <line x1="94" y1="272" x2="100" y2="272" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="214" x2="100" y2="214" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="156" x2="100" y2="156" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="98" x2="100" y2="98" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="40" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M146.7 272 L146.7 212 L166.2 207 L185.7 201.8 L205.1 196.4 L224.6 190.7 L244.1 184.8 L263.6 178.7 L283 172.2 L302.5 165.6 L322 158.6 L341.5 151.3 L360.9 143.7 L380.4 135.8 L399.9 127.6 L419.4 119 L438.8 110.1 L458.3 100.8 L477.8 91 L497.3 80.9 L516.7 70.3 L536.2 59.3 L536.2 196.9 L524.4 200.2 L502.2 206.2 L480 212 L457.8 217.4 L435.5 222.6 L413.3 227.6 L391.1 232.3 L368.9 236.9 L346.7 241.2 L324.5 245.3 L302.2 249.2 L280 252.9 L257.8 256.5 L235.6 259.9 L213.4 263.1 L191.1 266.2 L168.9 269.2 Z" fill="#2f6b54" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M536.2 196.9 L546.6 193.9 L568.9 187.3 L591.1 180.4" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="146.7" y1="272" x2="187" y2="201.5" stroke="#f0a173" stroke-width="3" stroke-dasharray="7 5"/>
  <line x1="536.2" y1="59.3" x2="591.1" y2="180.4" stroke="#f0a173" stroke-width="3" stroke-dasharray="7 5"/>
  <circle cx="146.7" cy="272" r="5" fill="#eef3e2"/>
  <circle cx="146.7" cy="212" r="5" fill="#eef3e2"/>
  <circle cx="536.2" cy="59.3" r="5" fill="#eef3e2"/>
  <circle cx="536.2" cy="196.9" r="5" fill="#eef3e2"/>
  <circle cx="187" cy="201.5" r="5" fill="#f0a173"/>
  <circle cx="591.1" cy="180.4" r="5" fill="#f0a173"/>
  <text x="134" y="290" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">1</text>
  <text x="134" y="210" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">2s</text>
  <text x="186" y="186" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">2</text>
  <text x="536" y="44" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">3</text>
  <text x="528" y="220" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">4s</text>
  <text x="604" y="178" fill="#f0a173" font-size="15" font-weight="600">4</text>
  <text x="170" y="112" fill="#eef3e2" font-size="14">heat in at constant pressure</text>
  <text x="250" y="294" fill="#eef3e2" font-size="14" text-anchor="middle">heat out at constant pressure</text>
  <text x="200" y="240" fill="#eef3e2" font-size="14">compressor</text>
  <text x="524" y="134" fill="#eef3e2" font-size="14" text-anchor="end">turbine</text>
  <text x="656" y="314" fill="#f0a173" font-size="14" text-anchor="end">dashed: real machines</text>
</svg>
```

For a fixed turbine inlet temperature there is a trade-off. Raising the pressure ratio raises the efficiency, but it also raises $T_2$, leaving less room to add heat before reaching the temperature limit. The net work per kilogram peaks at an intermediate pressure ratio and falls to zero when the compressor outlet reaches the turbine inlet temperature.

> [!real] Turbine blades that run hotter than their melting point
> The Carnot argument says to add heat at the highest possible temperature, so gas-turbine designers have pushed turbine inlet temperatures up for seventy years. In modern airliner engines the gas entering the first turbine stage is hotter than the melting point of the nickel alloy the blades are made of. The blades survive because each one is cast as a single crystal, coated with a thin ceramic layer, and cooled from inside by air bled from the compressor, which then flows out through rows of tiny holes to form a protective film over the surface. The same technology in power-station gas turbines, with a steam cycle added to recover the exhaust heat, gives combined-cycle plants efficiencies above 60 percent.

### Worked example: a gas turbine, ideal and real

A gas turbine takes in air at 100 kPa and 300 K. The pressure ratio is 12 and the turbine inlet temperature is 1400 K. Take $c_p = 1.005\ \text{kJ/(kg K)}$ and $\gamma = 1.4$. (a) For the ideal cycle, find the efficiency, the net work and the back work ratio. (b) Repeat with a compressor isentropic efficiency of 0.85 and a turbine isentropic efficiency of 0.88.

**Temperature ratio.** $(\gamma - 1)/\gamma = 0.2857$, and $12^{0.2857} = 2.034$.

**(a) Ideal.**

$$T_{2s} = 300 \times 2.034 = 610.2\ \text{K} \qquad T_{4s} = \frac{1400}{2.034} = 688.3\ \text{K}$$

$$w_c = 1.005(610.2 - 300) = 311.7\ \text{kJ/kg} \qquad w_t = 1.005(1400 - 688.3) = 715.2\ \text{kJ/kg}$$

$$w_{net} = 715.2 - 311.7 = 403.5\ \text{kJ/kg} \qquad q_{in} = 1.005(1400 - 610.2) = 793.8\ \text{kJ/kg}$$

$$\eta = \frac{403.5}{793.8} = 0.508 \qquad \text{back work ratio} = \frac{311.7}{715.2} = 0.44$$

The formula agrees: $1 - 1/2.034 = 0.508$.

**(b) Real machines.** The real compressor needs more work than the ideal one, and the real turbine delivers less:

$$w_c = \frac{311.7}{0.85} = 366.7\ \text{kJ/kg} \qquad w_t = 0.88 \times 715.2 = 629.4\ \text{kJ/kg}$$

The actual temperatures follow from these: $T_2 = 300 + 366.7/1.005 = 664.9\ \text{K}$ and $T_4 = 1400 - 629.4/1.005 = 773.7\ \text{K}$.

$$w_{net} = 629.4 - 366.7 = 262.7\ \text{kJ/kg} \qquad q_{in} = 1.005(1400 - 664.9) = 738.8\ \text{kJ/kg}$$

$$\eta = \frac{262.7}{738.8} = 0.356 \qquad \text{back work ratio} = \frac{366.7}{629.4} = 0.58$$

**What happened.** The compressor lost 15 percent and the turbine 12 percent, yet the net work fell by 35 percent and the efficiency from 51 to 36 percent. The net output is a small difference between two large numbers, so modest losses in each machine are magnified. This is why the first practical gas turbines had to wait for efficient compressors, and why the exhaust, still at 774 K, is worth capturing.

## Going deeper

### The Diesel cycle and the price of slow combustion

In a diesel engine fuel is injected over a finite time as the piston starts to move down, so combustion is closer to constant pressure than constant volume. The air-standard **Diesel cycle** replaces the Otto cycle's constant-volume heat addition with a constant-pressure one, from $v_2$ to $v_3$. Define the **cut-off ratio** $r_c = v_3/v_2$.

Heat is added at constant pressure, $q_{in} = c_p(T_3 - T_2)$, and rejected at constant volume, $q_{out} = c_v(T_4 - T_1)$, so

$$\eta = 1 - \frac{T_4 - T_1}{\gamma(T_3 - T_2)}$$

Express every temperature in terms of $T_1$. Isentropic compression gives $T_2 = T_1r^{\gamma - 1}$. Constant pressure from 2 to 3 gives $T_3 = T_2r_c$. The expansion from 3 to 4 spans the volume ratio $v_4/v_3 = r/r_c$, so $T_4 = T_3(r_c/r)^{\gamma - 1} = T_1r_c^{\gamma}$. Substituting:

$$\eta_{Diesel} = 1 - \frac{1}{r^{\gamma - 1}}\left[\frac{r_c^{\gamma} - 1}{\gamma(r_c - 1)}\right]$$

The term in square brackets is always greater than one, so at the same compression ratio a Diesel cycle is *less* efficient than an Otto cycle. As $r_c$ approaches one the bracket approaches one and the two agree.

### Worked example: diesel against petrol

Compare an ideal Diesel cycle with $r = 18$ and $r_c = 2.0$ with an ideal Otto cycle at $r = 10$.

**Diesel.** $r^{\gamma - 1} = 18^{0.4} = 3.178$. The bracket is $\dfrac{2^{1.4} - 1}{1.4(2 - 1)} = \dfrac{2.639 - 1}{1.4} = 1.171$.

$$\eta_{Diesel} = 1 - \frac{1.171}{3.178} = 0.632$$

**Otto at 10.** $\eta = 1 - 10^{-0.4} = 0.602$.

An Otto cycle at $r = 18$ would reach 68.5 percent, but a petrol engine cannot run there because the mixture would knock. The diesel compresses air alone, so there is nothing to ignite early, and it can use the high compression ratio. It gives back part of the gain through its slower heat addition and still finishes ahead. That, together with the absence of throttling losses at part load, is why diesel engines are more efficient than petrol engines.

### Why real cycles fall short, and how engineers claw it back

Every departure from reversibility generates entropy and costs work equal to $T_0S_{gen}$. In real engines the main sources are combustion itself (a highly irreversible chemical reaction), heat transfer across large temperature differences, friction in fluids and bearings, and throttling. Engineers recover some of the loss with ideas that follow directly from this lesson.

- **Regeneration.** In a gas turbine the exhaust at $T_4$ is hotter than the compressed air at $T_2$. A heat exchanger can use the exhaust to preheat the air before the combustor, saving fuel. It works only when $T_4 > T_2$, so only at modest pressure ratios.
- **Intercooling and reheat.** Compressing in stages with cooling between them approaches isothermal compression and reduces compressor work, as in the sixteen-fold compression example. Expanding in stages with reheating between them does the reverse for the turbine.
- **Combined cycles.** The exhaust of a gas turbine is hot enough to raise steam for a second engine. The steam cycle rejects its heat near ambient temperature, so together they span almost the whole temperature range that the Carnot argument says matters.
- **Turbocharging.** A petrol or diesel engine's exhaust at state 4 is still well above atmospheric pressure. A small turbine in the exhaust recovers some of that energy to drive a compressor that packs more air into the cylinder.

One limit of the models in this lesson is the assumption of constant specific heats. Above about 1000 K the specific heats of air and combustion products rise noticeably, and at the highest temperatures molecules begin to dissociate. Accurate engine calculations use tabulated properties or software. The air-standard results remain the right guide to the trends: what to raise, what to lower, and where the losses hide.

## Explore it

```lab
title: Compression ratio and efficiency
intro: An ideal Otto cycle. Change the compression ratio and the heat added, and compare the cycle with the Carnot limit between its own extreme temperatures.
var r = 10 | 4..20 step 0.5 | Compression ratio |
var qin = 1500 | 500..2500 step 50 | Heat added per kg of air | kJ/kg
var T1 = 300 | 250..350 step 5 | Intake temperature | K
var gam = 1.4 | 1.2..1.4 step 0.01 | Ratio of specific heats γ |
out cv = 0.287/(gam - 1) | Specific heat at constant volume | kJ/(kg K)
out T2 = T1*r^(gam - 1) | Temperature after compression | K
out T3 = T2 + qin/cv | Peak temperature | K
out eta = 100*(1 - r^(1 - gam)) | Otto efficiency | %
out etaC = 100*(1 - T1/T3) | Carnot efficiency between T1 and the peak | %
out wnet = eta*qin/100 | Net work | kJ/kg
out mep = wnet/(0.287*T1/100*(1 - 1/r)) | Mean effective pressure (intake at 100 kPa) | kPa
plot eta, etaC vs r | Otto and Carnot efficiency against compression ratio
try: Predict what doubling the heat added will do to the Otto efficiency, then try it. Why does the efficiency not change while the Carnot limit does? Next lower γ from 1.4 to 1.3, which is closer to real hot combustion gas, and explain the drop using the efficiency formula. Finally find the compression ratio at which the temperature after compression passes 750 K, a rough knock limit, and say what this means for a real petrol engine.
```

## Formulas to know

- $pV = mRT$ :: ideal gas law, with absolute pressure, temperature in kelvin and $R = 287\ \text{J/(kg K)}$ for air
- $Q - W = \Delta U,\quad W = \int p\,dV$ :: first law for a closed system, and boundary work
- $\Delta u = c_v\,\Delta T,\quad \Delta h = c_p\,\Delta T,\quad c_p - c_v = R$ :: internal energy and enthalpy changes of an ideal gas
- $pv^{\gamma} = \text{constant},\quad \dfrac{T_2}{T_1} = \left(\dfrac{v_1}{v_2}\right)^{\gamma - 1} = \left(\dfrac{p_2}{p_1}\right)^{(\gamma - 1)/\gamma}$ :: reversible adiabatic (isentropic) process of an ideal gas
- $q - w = (h_2 - h_1) + \tfrac12(c_2^2 - c_1^2) + g(z_2 - z_1)$ :: steady-flow energy equation per kilogram of fluid
- $\eta = \dfrac{W}{Q_H} = 1 - \dfrac{Q_C}{Q_H}$ :: thermal efficiency of any heat engine
- $\eta_{Carnot} = 1 - \dfrac{T_C}{T_H}$ :: the highest efficiency possible between two temperatures, in kelvin
- $COP_{HP} = \dfrac{Q_H}{W} \le \dfrac{T_H}{T_H - T_C}$ :: coefficient of performance of a heat pump and its Carnot limit
- $dS = \dfrac{\delta Q_{rev}}{T},\quad S_{gen} \ge 0$ :: definition of entropy, and the second law as entropy generation
- $s_2 - s_1 = c_p\ln\dfrac{T_2}{T_1} - R\ln\dfrac{p_2}{p_1}$ :: entropy change of an ideal gas
- $\eta_{Otto} = 1 - \dfrac{1}{r^{\gamma - 1}}$ :: ideal efficiency of a petrol engine with compression ratio $r$
- $\eta_{Brayton} = 1 - \dfrac{1}{r_p^{(\gamma - 1)/\gamma}}$ :: ideal efficiency of a gas turbine with pressure ratio $r_p$

## Watch out

- Use kelvin and absolute pressure in every gas formula and every efficiency. $1 - T_C/T_H$ with Celsius temperatures is wrong.
- Heat and work are transfers, not contents. A system has internal energy, enthalpy and entropy. It does not "have" heat.
- State your sign convention and keep to it. Here heat in and work out are positive, so compression work comes out negative.
- $\Delta u = c_v\Delta T$ holds for an ideal gas in *any* process, not only at constant volume. $c_v$ is not limited to constant-volume processes.
- $pv^{\gamma} = \text{constant}$ needs the process to be both adiabatic and reversible. An insulated but turbulent compressor does not follow it, which is why isentropic efficiency exists.
- For flowing fluid use enthalpy, not internal energy. The turbine work is $c_p\Delta T$, not $c_v\Delta T$.
- The Carnot efficiency is a ceiling, not an estimate. Real engines reach perhaps half to two thirds of it.
- Entropy can fall in part of a system. Only the total, including the surroundings, cannot decrease.
- Compression ratio is a ratio of volumes (Otto, Diesel). Pressure ratio is a ratio of pressures (Brayton). They take different exponents.

## Check yourself

1. [mcq] Which of these is best analysed as an open system (control volume)?
   - ( ) The air sealed in a bicycle tyre
   - ( ) Gas trapped in a cylinder with both valves closed
   - (x) A turbine with gas flowing steadily through it
   - ( ) A sealed tin of soup being heated
   > Mass crosses the boundary of a turbine continuously. The others contain a fixed mass and are closed systems.
2. [mcq] Which of these is an intensive property?
   - ( ) Volume
   - ( ) Internal energy
   - ( ) Mass
   - (x) Temperature
   > Temperature does not depend on the amount of matter. Divide a system in two and each half has the same temperature but half the volume, mass and energy.
3. [mcq] An ideal gas expands slowly at constant temperature. Which is true?
   - ( ) No heat is transferred
   - (x) The heat added equals the work done by the gas
   - ( ) Its internal energy rises
   - ( ) Its pressure stays constant
   > For an ideal gas, internal energy depends only on temperature, so $\Delta U = 0$ and the first law gives $Q = W$.
4. [mcq] Enthalpy $h = u + pv$ is the natural energy property for flowing fluids because
   - ( ) flowing fluids have no internal energy
   - (x) it includes the flow work needed to push fluid across the boundary
   - ( ) it is always conserved
   - ( ) it is the same as kinetic energy
   > Each kilogram entering a control volume brings its internal energy and has work $pv$ done on it by the fluid behind. The two always occur together.
5. [mcq] Which of these would violate the second law of thermodynamics?
   - ( ) A heat pump delivering 4 kJ of heat for each 1 kJ of work
   - ( ) An engine with an efficiency of 40 percent between 1000 K and 300 K
   - (x) An engine that turns all the heat it takes from the sea into work, in a cycle, with no other effect
   - ( ) A refrigerator that needs an electricity supply
   > This is exactly what the Kelvin-Planck statement forbids: a cyclic device exchanging heat with one reservoir and producing net work.
6. [mcq] A Carnot engine works between 900 K and 300 K. Which change raises its efficiency more?
   - ( ) Raising the hot temperature by 50 K
   - (x) Lowering the cold temperature by 50 K
   - ( ) Both give the same improvement
   - ( ) Neither changes the efficiency
   > At present $\eta = 1 - 300/900 = 0.667$. Raising $T_H$ to 950 K gives 0.684. Lowering $T_C$ to 250 K gives 0.722. A given change matters more at the cold end, though in practice the cold end is fixed by the surroundings.
7. [mcq] The efficiency of the ideal Otto cycle depends on
   - ( ) the amount of heat added per cycle
   - ( ) the peak temperature only
   - (x) the compression ratio and the ratio of specific heats only
   - ( ) the engine speed
   > $\eta = 1 - r^{1 - \gamma}$. In the ideal cycle, heat added changes the work output, not the efficiency.
8. [mcq] During a real, irreversible process in an isolated system, the total entropy
   - ( ) decreases
   - ( ) stays the same
   - (x) increases
   - ( ) may increase or decrease depending on the process
   > $S_{gen} > 0$ for every irreversible process. It is zero only in the reversible limit and never negative.
9. [num] A room measures 5.0 m by 4.0 m by 2.5 m and contains air at 101.3 kPa and $20^\circ\text{C}$. Take $R = 287\ \text{J/(kg K)}$. Find the mass of air in kilograms.
   = 60.2 ± 0.6 kg | calc: 101300*50/(287*293.15)
   > $m = pV/RT = 101\,300 \times 50/(287 \times 293.15) = 60.2\ \text{kg}$.
10. [num] A gas expands at a constant pressure of 200 kPa from 0.10 m³ to 0.25 m³. Find the work done by the gas in kJ.
   = 30 ± 0.3 kJ | calc: 200*(0.25 - 0.1)
   > $W = p\,\Delta V = 200 \times 0.15 = 30\ \text{kJ}$.
11. [num] A closed system receives 80 kJ of heat and does 30 kJ of work. Find the change in its internal energy in kJ.
   = 50 ± 0.5 kJ | calc: 80 - 30
   > $\Delta U = Q - W = 80 - 30 = 50\ \text{kJ}$.
12. [num] 2.0 kg of air in a rigid tank is heated from $20^\circ\text{C}$ to $120^\circ\text{C}$. Take $c_v = 0.718\ \text{kJ/(kg K)}$. Find the heat added in kJ.
   = 143.6 ± 1.5 kJ | calc: 2*0.718*100
   > No work is done at constant volume, so $Q = mc_v\Delta T = 2.0 \times 0.718 \times 100 = 143.6\ \text{kJ}$.
13. [num] One kilogram of air expands isothermally at 300 K from 500 kPa to 100 kPa. Find the work done by the air in kJ.
   = 138.6 ± 1.5 kJ | calc: 0.287*300*ln(5)
   > $w = RT\ln(v_2/v_1) = RT\ln(p_1/p_2) = 0.287 \times 300 \times \ln 5 = 138.6\ \text{kJ}$.
14. [num] Air at 290 K is compressed isentropically to one eighth of its volume. Take $\gamma = 1.4$. Find its final temperature in kelvin.
   = 666 ± 5 K | calc: 290*8^0.4
   > $T_2 = T_1(v_1/v_2)^{\gamma - 1} = 290 \times 8^{0.4} = 666\ \text{K}$.
15. [num] An adiabatic compressor takes in 0.50 kg/s of air at 300 K and delivers it at 480 K. Take $c_p = 1.005\ \text{kJ/(kg K)}$. Find the power input in kW.
   = 90.5 ± 0.9 kW | calc: 0.5*1.005*180
   > $\dot{W} = \dot{m}c_p(T_2 - T_1) = 0.50 \times 1.005 \times 180 = 90.5\ \text{kW}$.
16. [num] Air enters an adiabatic nozzle at 50 m/s and its temperature falls by 80 K as it passes through. Take $c_p = 1005\ \text{J/(kg K)}$. Find the exit speed in m/s.
   = 404 ± 4 m/s | calc: sqrt(50^2 + 2*1005*80)
   > $\tfrac12(c_2^2 - c_1^2) = c_p\Delta T$, so $c_2 = \sqrt{50^2 + 2 \times 1005 \times 80} = \sqrt{163\,300} = 404\ \text{m/s}$.
17. [num] Find the Carnot efficiency, in percent, of an engine working between 1200 K and 300 K.
   = 75 ± 0.5 % | calc: 100*(1 - 300/1200)
   > $\eta = 1 - T_C/T_H = 1 - 0.25 = 75$ percent.
18. [num] Find the greatest possible COP of a heat pump that delivers heat at $40^\circ\text{C}$ taking heat from outdoor air at $-5^\circ\text{C}$.
   = 6.96 ± 0.07 | calc: 313.15/45
   > $COP = T_H/(T_H - T_C) = 313.15/45 = 6.96$. The temperatures must be in kelvin in the numerator. The difference is the same in kelvin or Celsius.
19. [num] Find the ideal efficiency, in percent, of an Otto cycle with a compression ratio of 9 and $\gamma = 1.4$.
   = 58.5 ± 0.5 % | calc: 100*(1 - 9^(-0.4))
   > $\eta = 1 - 9^{-0.4} = 1 - 0.415 = 58.5$ percent.
20. [num] Find the ideal efficiency, in percent, of a Brayton cycle with a pressure ratio of 15 and $\gamma = 1.4$.
   = 53.9 ± 0.5 % | calc: 100*(1 - 15^(-0.4/1.4))
   > $\eta = 1 - 15^{-0.2857} = 1 - 0.461 = 53.9$ percent.
21. [num] 2.0 kg of water is heated from $20^\circ\text{C}$ to $80^\circ\text{C}$. Take $c = 4.18\ \text{kJ/(kg K)}$. Find its entropy change in kJ/K.
   = 1.557 ± 0.016 kJ/K | calc: 2*4.18*ln(353.15/293.15)
   > $\Delta S = mc\ln(T_2/T_1) = 2.0 \times 4.18 \times \ln(353.15/293.15) = 1.557\ \text{kJ/K}$.
22. [num] 500 kJ of heat flows from a reservoir at 500 K directly to a reservoir at 300 K. Find the entropy generated in kJ/K.
   = 0.667 ± 0.007 kJ/K | calc: 500*(1/300 - 1/500)
   > The hot reservoir loses $500/500 = 1.000\ \text{kJ/K}$ and the cold one gains $500/300 = 1.667\ \text{kJ/K}$. $S_{gen} = 0.667\ \text{kJ/K}$. The work that could have been produced, with surroundings at 300 K, is $300 \times 0.667 = 200\ \text{kJ}$.
23. [num] A compressor takes air at 100 kPa and 300 K and delivers it at 800 kPa. Its isentropic efficiency is 0.80. Take $c_p = 1.005\ \text{kJ/(kg K)}$ and $\gamma = 1.4$. Find the actual work input in kJ/kg.
   = 306 ± 3 kJ/kg | calc: 1.005*300*(8^(0.4/1.4) - 1)/0.8
   > $T_{2s} = 300 \times 8^{0.2857} = 543.4\ \text{K}$. Ideal work is $1.005 \times 243.4 = 244.6\ \text{kJ/kg}$. Actual work is $244.6/0.80 = 306\ \text{kJ/kg}$, and the real outlet temperature is $300 + 243.4/0.80 = 604\ \text{K}$.
24. [num] An ideal Otto cycle has a compression ratio of 8. Air starts compression at 100 kPa and 290 K, and 1200 kJ/kg of heat is added. Take $c_v = 0.718\ \text{kJ/(kg K)}$ and $\gamma = 1.4$. Find the peak temperature in kelvin.
   = 2338 ± 20 K | calc: 290*8^0.4 + 1200/0.718
   > $T_2 = 290 \times 8^{0.4} = 666.2\ \text{K}$. $T_3 = T_2 + q_{in}/c_v = 666.2 + 1671.3 = 2338\ \text{K}$.
25. [num] For the cycle in the previous question, with $R = 0.287\ \text{kJ/(kg K)}$, find the mean effective pressure in kPa.
   = 931 ± 10 kPa | calc: 1200*(1 - 8^(-0.4))/(0.287*290/100*(1 - 1/8))
   > $\eta = 1 - 8^{-0.4} = 0.5647$, so $w_{net} = 677.7\ \text{kJ/kg}$. $v_1 = RT_1/p_1 = 0.8323\ \text{m}^3\text{/kg}$ and $v_1 - v_2 = 0.8323 \times 7/8 = 0.7283\ \text{m}^3\text{/kg}$. $MEP = 677.7/0.7283 = 931\ \text{kPa}$.
26. [num] A gas turbine has a pressure ratio of 10, an inlet temperature of 290 K and a turbine inlet temperature of 1300 K. The compressor and turbine have isentropic efficiencies of 0.82 and 0.87. Take $c_p = 1.005\ \text{kJ/(kg K)}$ and $\gamma = 1.4$. Find the thermal efficiency in percent.
   = 31.7 ± 0.4 % | calc: 100*(0.87*(1300 - 1300/10^(0.4/1.4)) - 290*(10^(0.4/1.4) - 1)/0.82)/(1300 - 290 - 290*(10^(0.4/1.4) - 1)/0.82)
   > $10^{0.2857} = 1.931$, so $T_{2s} = 559.9\ \text{K}$ and $T_{4s} = 673.3\ \text{K}$. $w_c = 1.005(559.9 - 290)/0.82 = 330.8\ \text{kJ/kg}$, giving $T_2 = 619.1\ \text{K}$. $w_t = 0.87 \times 1.005(1300 - 673.3) = 547.9\ \text{kJ/kg}$. $q_{in} = 1.005(1300 - 619.1) = 684.3\ \text{kJ/kg}$. $\eta = (547.9 - 330.8)/684.3 = 31.7$ percent, against 48.2 percent for the ideal cycle.
27. [open] Starting from the first law and the ideal gas law, derive $Tv^{\gamma - 1} = \text{constant}$ for a reversible adiabatic process, and explain physically why a gas gets hotter when it is compressed quickly.
   > Mark scheme: for a small reversible step with $\delta q = 0$, the first law gives $du = -p\,dv$. Substitute $du = c_v\,dT$ and $p = RT/v$ to get $c_v\,dT/T = -R\,dv/v$. Use $R = c_p - c_v$ so that $R/c_v = \gamma - 1$. Integrate to get $\ln T + (\gamma - 1)\ln v = \text{constant}$, hence $Tv^{\gamma - 1} = \text{constant}$, and with $pv = RT$, $pv^{\gamma} = \text{constant}$. Physically, the piston does work on the gas; with no time for heat to leave, all of it becomes internal energy, which for an ideal gas means a higher temperature. At the molecular level, molecules rebound faster from an advancing piston.
28. [open] Derive the efficiency of the ideal Otto cycle in terms of the compression ratio. Then explain why real petrol engines do not simply use a compression ratio of 20, and why a diesel engine can.
   > Mark scheme: $q_{in} = c_v(T_3 - T_2)$, $q_{out} = c_v(T_4 - T_1)$, $\eta = 1 - (T_4 - T_1)/(T_3 - T_2)$. Isentropic relations $T_2/T_1 = T_3/T_4 = r^{\gamma - 1}$ give $\eta = 1 - r^{1 - \gamma}$. A petrol engine compresses a fuel-air mixture; at high $r$ the end-gas temperature exceeds the auto-ignition temperature and it detonates (knock), which damages the engine, so $r$ is limited to about 9 to 14 depending on fuel and design. A diesel compresses air only and injects the fuel near the end of compression, so there is nothing to ignite early, and the high temperature is actually needed for ignition. A full answer notes the diminishing returns of efficiency with $r$ and rising friction and peak pressure.
29. [open] In the gas-turbine worked example, component efficiencies of 85 and 88 percent cut the net work by 35 percent. Explain why gas turbines are so sensitive to component losses, using the back work ratio, and describe two ways of recovering energy from the exhaust.
   > Mark scheme: net work is the difference between turbine work and compressor work, and the compressor absorbs a large fraction (40 to 60 percent) of turbine output. A percentage loss in each large quantity becomes a much larger percentage of their small difference; a numerical illustration from the example earns credit. Irreversibility also raises $T_2$ (slightly reducing heat input) and raises $T_4$ (more heat rejected). Recovery: a regenerator that uses exhaust to preheat compressed air before the combustor, effective when $T_4 > T_2$; a combined cycle in which the exhaust raises steam for a steam turbine; using the exhaust for process or district heating (cogeneration).

## Key terms

- **System**: the quantity of matter or region of space chosen for study; closed if no mass crosses its boundary, open if mass flows through.
- **Property**: a characteristic of a system, such as pressure or temperature, whose value depends only on its present state.
- **Internal energy**: the energy stored in a substance by the motion and interaction of its molecules.
- **Enthalpy**: $h = u + pv$, internal energy plus flow work; the energy property for flowing fluids.
- **Specific heat**: the energy needed to raise the temperature of unit mass by one kelvin, at constant volume ($c_v$) or constant pressure ($c_p$).
- **Adiabatic**: with no heat transfer across the boundary.
- **Reversible process**: an ideal process that can be undone leaving no change in the system or its surroundings.
- **Isentropic**: at constant entropy; the result of a process that is both adiabatic and reversible.
- **Heat engine**: a device working in a cycle that takes in heat at a high temperature, produces work and rejects heat at a low temperature.
- **Thermal efficiency**: the net work output of a heat engine divided by the heat supplied.
- **Coefficient of performance**: the useful heat moved by a refrigerator or heat pump divided by the work input.
- **Entropy**: a property defined by $dS = \delta Q_{rev}/T$; its total never decreases, and its generation measures irreversibility.
- **Compression ratio**: the largest cylinder volume divided by the smallest in a piston engine.
- **Mean effective pressure**: the net work of a cycle divided by the volume swept by the piston.
- **Back work ratio**: the fraction of a gas turbine's turbine output that is used to drive its compressor.
