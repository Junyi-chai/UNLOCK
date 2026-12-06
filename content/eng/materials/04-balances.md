---
id: balances
title: Mass and energy balances: accounting for every kilogram and joule
stage: Chemical engineering
minutes: 80
summary: Draw a process flow diagram, write and solve mass balances with and without reaction and recycle, and add an energy balance to find heating, cooling and flame temperatures.
real: How an ammonia plant turns a 15 percent reaction into a 98 percent process
keywords: mass balance, material balance, energy balance, process flow diagram, pfd, stream, basis, steady state, stoichiometry, mole, limiting reactant, excess air, conversion, yield, selectivity, recycle, purge, extent of reaction, enthalpy, heat of reaction, heat of formation, combustion, flame temperature, latent heat, distillation, evaporator, how much fuel do i need, how much product will i get, scale up my recipe, why is my reaction getting hot, how much water do i have to boil off, how much air does a burner need, where did the rest go, air fuel ratio
builds: still, solar still, biodiesel reactor, fermenter, rocket stove, forge, kiln, boiler, water filter, desalination rig, hydroponics system, electrolyser, compost heater, gas burner
prereq: none
---

## First look

A chemical plant can cover a square kilometre and contain a thousand pipes, yet the first calculation done on it fits on one page. Draw a box around the plant. Whatever goes in must come out or pile up inside. That single idea, applied carefully, tells you how much product you will make, how much fuel you will burn, how big the recycle pump must be and how much cooling water you need, before a single vessel is designed.

This lesson teaches you to do that accounting. You will draw a process flow diagram, choose a basis, and write balances on total mass, on each component and on energy. You will handle reactions using stoichiometry, measure reactor performance with conversion, selectivity and yield, and see why recycle makes poor reactions profitable. Then you will add the energy balance, find the heat released by a reaction from tables, and estimate a flame temperature. The same method works for a still, a kiln, a fermenter or a rocket stove.

## The balance equation and the flow diagram

Choose a region of space and call it the **system**. Its edge is the **system boundary**. For any quantity that can be counted, such as total mass, the mass of salt, or the moles of nitrogen:

$$\text{accumulation} = \text{in} - \text{out} + \text{generation} - \text{consumption}$$

"In" and "out" are flows across the boundary. "Generation" and "consumption" happen inside, by chemical reaction. Three simplifications cover most problems.

- **Total mass is neither generated nor consumed.** So is the mass of each chemical element. Moles of a compound, and even total moles, can change in a reaction.
- **At steady state nothing accumulates.** Every flow and composition is constant in time, and the balance becomes *in + generation = out + consumption*.
- **With no reaction**, each component obeys *in = out* at steady state.

A **process flow diagram** (PFD) shows each unit as a box and each **stream** as an arrow, labelled with its flow rate and composition. Drawing it is not decoration. It is the step where you decide what is known, what is unknown, and where to put system boundaries.

```figure
caption: A reactor with a separator, recycle and purge. A balance can be written around any boundary: the whole process (apricot), one unit (lime), or a mixing point.
<svg viewBox="0 0 720 350">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <rect x="100" y="34" width="456" height="262" rx="10" fill="none" stroke="#f0a173" stroke-width="2" stroke-dasharray="8 7"/>
  <rect x="206" y="126" width="140" height="110" rx="8" fill="none" stroke="#e4eeb2" stroke-width="2" stroke-dasharray="8 7"/>
  <g fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path class="flow" d="M14 180 L108 180" marker-end="url(#a)"/>
    <path class="flow" d="M150 180 L218 180" marker-end="url(#a)"/>
    <path class="flow" d="M332 180 L410 180" marker-end="url(#a)"/>
    <path class="flow" d="M508 220 L690 220" marker-end="url(#a)"/>
    <path class="flow" d="M460 110 L460 66 L130 66 L130 158" marker-end="url(#a)"/>
    <path class="flow" d="M460 66 L690 66" marker-end="url(#a)"/>
  </g>
  <circle cx="130" cy="180" r="19" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="130" y="185" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Mix</text>
  <rect x="222" y="146" width="108" height="68" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="276" y="186" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Reactor</text>
  <rect x="414" y="112" width="94" height="138" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="461" y="186" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Separator</text>
  <circle cx="460" cy="66" r="5" fill="#eef3e2"/>
  <text x="12" y="164" fill="#eef3e2" font-size="14">Fresh feed</text>
  <text x="290" y="54" fill="#eef3e2" font-size="14" text-anchor="middle">Recycle</text>
  <text x="620" y="54" fill="#eef3e2" font-size="14" text-anchor="middle">Purge</text>
  <text x="620" y="208" fill="#eef3e2" font-size="14" text-anchor="middle">Product</text>
  <text x="276" y="258" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">Reactor boundary</text>
  <text x="320" y="320" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Overall boundary: crossed only by feed, product and purge</text>
</svg>
```

A reliable procedure:

1. Draw the PFD and label every stream with what is known and a symbol for what is not.
2. Choose a **basis**: one flow or amount that everything else is measured against, such as 100 mol of feed or 1 hour of operation. If no flow is given, choose a convenient one. The answers scale in proportion.
3. Choose a boundary and write the balances. With $c$ components you can write $c$ independent balances around each boundary (for example each component, or total mass and $c - 1$ components).
4. Count unknowns and independent equations. If they match, solve. If there are more unknowns, find more information or try another boundary. This count is called a **degree-of-freedom analysis**.
5. Check with a balance you did not use.

Compositions are given as mass fractions or mole fractions, which add up to one. Use mass units when nothing reacts, and moles as soon as something does.

> [!real] The airliner that ran out of fuel
> On 23 July 1983 an Air Canada Boeing 767 flying from Montreal to Edmonton ran out of fuel at cruising height. The aircraft was new and metric, and its fuel gauges were not working, so the fuel on board was measured with dipsticks in litres and converted to mass by hand. The crew used the factor 1.77, which is the mass of a litre of jet fuel in pounds, where they needed 0.80, its mass in kilograms. The aircraft left with less than half the fuel they believed it carried. The pilots glided it to a disused airfield at Gimli, Manitoba, and everyone survived. A balance is only as good as its units and its basis.

## Balances without reaction: mixing and separating

Mixers, dryers, evaporators, filters and distillation columns rearrange material without changing it chemically. For each one, write a total balance and a balance for each component.

### Worked example: concentrating fruit juice

An evaporator is fed 1000 kg/h of juice containing 12% dissolved solids by mass. It boils off water to leave a concentrate with 58% solids. Find the flow of concentrate and of water vapour.

*Basis:* 1 hour, so 1000 kg of feed. Let $P$ be the mass of concentrate and $W$ the mass of water evaporated. No solids leave in the vapour.

Solids balance (in = out): $0.12 \times 1000 = 0.58\,P$, so $P = 206.9\ \text{kg}$.

Total balance: $1000 = P + W$, so $W = 793.1\ \text{kg}$.

Check with a water balance: in $= 880\ \text{kg}$; out $= 0.42 \times 206.9 + 793.1 = 86.9 + 793.1 = 880\ \text{kg}$. It closes.

The solids acted as a **tie component**: a substance that passes through unchanged in one stream, which links the feed to the product in a single equation. Look for one in every problem. Notice also the size of the job: nearly four fifths of the feed has to be boiled off, which is why evaporation dominates the energy bill of a juice or sugar factory.

### Worked example: a distillation column

A column is fed 1000 kg/h of fermented wash containing 10% ethanol by mass. The distillate from the top is 90% ethanol. The bottoms stream is 0.5% ethanol. Find both product flows and the fraction of the ethanol that is recovered in the distillate.

```figure
caption: The column in the worked example. Two unknown flows need two equations: a total balance and an ethanol balance around the dashed boundary.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="250" y="62" width="180" height="258" rx="10" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="8 7"/>
  <rect x="304" y="78" width="72" height="226" rx="30" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="306" y1="120" x2="356" y2="120"/><line x1="324" y1="150" x2="374" y2="150"/><line x1="306" y1="180" x2="356" y2="180"/><line x1="324" y1="210" x2="374" y2="210"/><line x1="306" y1="240" x2="356" y2="240"/><line x1="324" y1="270" x2="374" y2="270"/>
  </g>
  <g fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path class="flow" d="M60 195 L298 195" marker-end="url(#a)"/>
    <path class="flow" d="M340 78 L340 44 L640 44" marker-end="url(#a)"/>
    <path class="flow" d="M340 304 L340 338 L640 338" marker-end="url(#a)"/>
  </g>
  <line x1="212" y1="282" x2="298" y2="282" stroke="#f0a173" stroke-width="3.5" marker-end="url(#h)"/>
  <text x="206" y="287" fill="#f0a173" font-size="14" font-weight="600" text-anchor="end">Heat in</text>
  <line x1="382" y1="100" x2="468" y2="100" stroke="#f0a173" stroke-width="3.5" marker-end="url(#h)"/>
  <text x="476" y="105" fill="#f0a173" font-size="14" font-weight="600">Heat out</text>
  <text x="60" y="178" fill="#eef3e2" font-size="15" font-weight="600">Feed F = 1000 kg/h</text>
  <text x="60" y="220" fill="#a9bfb2" font-size="14">10% ethanol</text>
  <text x="450" y="30" fill="#eef3e2" font-size="15" font-weight="600">Distillate D</text>
  <text x="450" y="66" fill="#a9bfb2" font-size="14">90% ethanol</text>
  <text x="450" y="324" fill="#eef3e2" font-size="15" font-weight="600">Bottoms B</text>
  <text x="450" y="360" fill="#a9bfb2" font-size="14">0.5% ethanol</text>
</svg>
```

*Basis:* 1 hour. Unknowns: $D$ and $B$. Two components, so two independent balances.

Total: $1000 = D + B$.

Ethanol: $0.10 \times 1000 = 0.90\,D + 0.005\,B$.

Substitute $B = 1000 - D$ into the ethanol balance:

$$100 = 0.90D + 5 - 0.005D \quad\Rightarrow\quad D = \frac{95}{0.895} = 106.1\ \text{kg/h}, \qquad B = 893.9\ \text{kg/h}$$

Recovery: ethanol in distillate $= 0.90 \times 106.1 = 95.5\ \text{kg/h}$ out of 100, so 95.5%. The other 4.5 kg/h leaves in the bottoms. The general result is worth remembering: $D = F\,\dfrac{x_F - x_B}{x_D - x_B}$, where $x$ is the ethanol fraction in each stream.

> [!real] Drinking water from the sea
> Seawater contains about 35 g of salt per kilogram. A reverse-osmosis plant pushes it at high pressure against a membrane that passes water but almost no salt. If 45% of the feed is recovered as fresh water, a salt balance on 1000 kg of feed gives $35\,000\ \text{g} = C \times 550\ \text{kg}$, so the reject brine holds $C = 63.6\ \text{g/kg}$, nearly twice the concentration of the sea. Recovering more water makes the brine stronger still, which raises the pressure needed and the risk of salts crystallising on the membrane. The mass balance sets the limit before any membrane is chosen.

## Stoichiometry: balances with reaction

When a reaction occurs, molecules are consumed and generated in fixed proportions given by the balanced equation. For the combustion of methane,

$$\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$$

each mole of methane consumes 2 mol of oxygen and generates 1 mol of carbon dioxide and 2 mol of water. The numbers are the **stoichiometric coefficients**. Give them a sign: negative for reactants, positive for products. Then a single variable describes how far the reaction has gone. The **extent of reaction** $\xi$ (in moles) is defined so that for every species $i$ with coefficient $\nu_i$,

$$n_i = n_{i,0} + \nu_i\,\xi$$

where $n_{i,0}$ is the amount fed and $n_i$ the amount leaving. For methane combustion $\nu_{\text{CH}_4} = -1$, $\nu_{\text{O}_2} = -2$, $\nu_{\text{CO}_2} = +1$ and $\nu_{\text{H}_2\text{O}} = +2$. One equation of this form for each species replaces the generation and consumption terms in the balance.

Reactants are rarely fed in exact proportion. The **limiting reactant** is the one that would run out first: the one with the smallest value of $n_{i,0}/|\nu_i|$. The others are in **excess**:

$$\text{fractional excess} = \frac{\text{amount fed} - \text{amount needed to react with all the limiting reactant}}{\text{amount needed}}$$

Burners are always run with excess air, to make sure that all the fuel finds oxygen. Dry air is 21% oxygen and 79% nitrogen by moles (counting argon with the nitrogen), so every mole of oxygen brings $79/21 = 3.76$ mol of nitrogen with it.

### Worked example: flue gas from a gas burner

Methane is burned completely with 20% excess air. Find the composition of the flue gas and the mass of air needed per kilogram of fuel.

*Basis:* 100 mol of $\text{CH}_4$. Methane is the limiting reactant, and complete combustion means $\xi = 100\ \text{mol}$.

Oxygen needed: $2 \times 100 = 200\ \text{mol}$. Oxygen fed: $1.20 \times 200 = 240\ \text{mol}$. Nitrogen fed with it: $240 \times 79/21 = 902.9\ \text{mol}$.

Apply $n_i = n_{i,0} + \nu_i\xi$:

| Species | In (mol) | $\nu_i$ | Out (mol) | Mole % in flue gas |
|---|---|---|---|---|
| $\text{CH}_4$ | 100 | −1 | 0 | 0 |
| $\text{O}_2$ | 240 | −2 | 40 | 3.2 |
| $\text{N}_2$ | 902.9 | 0 | 902.9 | 72.6 |
| $\text{CO}_2$ | 0 | +1 | 100 | 8.0 |
| $\text{H}_2\text{O}$ | 0 | +2 | 200 | 16.1 |
| Total | 1242.9 | | 1242.9 | 100 |

Total moles happen to be unchanged for this reaction, because three moles of reactants make three of products. Flue-gas analysers dry the sample first. On a dry basis the total is 1042.9 mol, giving 9.6% $\text{CO}_2$ and 3.8% $\text{O}_2$. A technician reading 3.8% oxygen on the analyser knows the burner is running at 20% excess air.

Air fed: $240 + 902.9 = 1142.9\ \text{mol}$, of mean molar mass 28.97 g/mol, so $33.1\ \text{kg}$. Fuel: $100 \times 16.04\ \text{g} = 1.604\ \text{kg}$. The air-fuel ratio is $33.1/1.604 = 20.6\ \text{kg}$ of air per kilogram of methane. Almost all of what goes up a chimney is the air that came in.

> [!real] Stoichiometry kept the Apollo 13 crew alive
> Spacecraft remove the carbon dioxide that astronauts breathe out by passing cabin air through lithium hydroxide: $2\,\text{LiOH} + \text{CO}_2 \rightarrow \text{Li}_2\text{CO}_3 + \text{H}_2\text{O}$. The equation says that each kilogram of $\text{CO}_2$ uses up $2 \times 23.95/44.01 = 1.09\ \text{kg}$ of lithium hydroxide, and a person produces about a kilogram of $\text{CO}_2$ a day. When an oxygen tank failed on Apollo 13 in April 1970, three men had to live in a lunar module stocked for two men for two days. Its canisters would be used up before they reached Earth, and the spare canisters from the command module were the wrong shape to fit. Engineers on the ground worked out an adapter that the crew built from plastic bags, card and tape.

## Conversion, selectivity and yield

Reactions seldom go to completion, and reactants often form things you did not want. Three numbers describe how well a reactor performs. All are defined for a chosen reactant, usually the limiting one.

$$\text{conversion } X = \frac{\text{moles of reactant consumed}}{\text{moles of reactant fed}}$$

$$\text{selectivity } S = \frac{\text{moles of reactant converted to the desired product}}{\text{moles of reactant consumed}}$$

$$\text{yield } Y = \frac{\text{moles of reactant converted to the desired product}}{\text{moles of reactant fed}} = X \times S$$

Conversion says how much reacted. Selectivity says how much of what reacted went the right way. Yield is the product of the two. With several reactions, use one extent for each: $n_i = n_{i,0} + \sum_j \nu_{ij}\xi_j$.

### Worked example: making ethylene oxide

Ethylene oxide, the starting material for antifreeze and polyester, is made by passing ethylene and oxygen over a silver catalyst. Some ethylene burns instead:

$$\text{C}_2\text{H}_4 + \tfrac12\text{O}_2 \rightarrow \text{C}_2\text{H}_4\text{O} \qquad (1)$$

$$\text{C}_2\text{H}_4 + 3\,\text{O}_2 \rightarrow 2\,\text{CO}_2 + 2\,\text{H}_2\text{O} \qquad (2)$$

A reactor is fed 100 mol/s of ethylene. The outlet contains 80 mol/s of ethylene and 16 mol/s of ethylene oxide. Find the conversion, selectivity and yield, the oxygen consumed and the carbon dioxide made.

Ethylene consumed: $100 - 80 = 20\ \text{mol/s}$, so $X = 20/100 = 20\%$.

Reaction (1) makes one mole of oxide per mole of ethylene, so $\xi_1 = 16\ \text{mol/s}$. The ethylene balance, $80 = 100 - \xi_1 - \xi_2$, gives $\xi_2 = 4\ \text{mol/s}$.

$$S = \frac{16}{20} = 80\%, \qquad Y = \frac{16}{100} = 16\% = X \times S$$

Oxygen consumed: $\tfrac12\xi_1 + 3\xi_2 = 8 + 12 = 20\ \text{mol/s}$. Carbon dioxide made: $2\xi_2 = 8\ \text{mol/s}$.

One fifth of the reacted ethylene burned, but it used 60% of the oxygen. The plant is run at low conversion on purpose, because pushing the conversion up makes the selectivity fall. That choice only makes sense if the 80 mol/s of unreacted ethylene is not thrown away, which leads to recycle.

## Recycle and purge

If a reactor converts only part of its feed, separate the product and send the unreacted material back to the reactor inlet. This is **recycle**. It changes the economics completely, and it needs two different measures of conversion:

- **single-pass conversion**: based on what enters and leaves the reactor itself;
- **overall conversion**: based on the fresh feed and what finally leaves the whole process.

Take the simplest case: a reactant with single-pass conversion $X$, a perfect separator, and all unreacted material recycled. Let $F$ be the fresh feed, $R$ the recycle and $N$ the flow into the reactor. A balance at the mixing point gives $N = F + R$. The reactor leaves $N(1 - X)$ unreacted, and all of it is recycled, so $R = N(1 - X)$. Then

$$N = F + N(1 - X) \quad\Rightarrow\quad N = \frac{F}{X}, \qquad R = F\,\frac{1 - X}{X}$$

The overall conversion is 100%, whatever $X$ is. The price is a reactor, compressor and separator that must handle $1/X$ times the fresh feed.

There is one danger. Anything that enters with the feed, does not react and is not removed by the separator has no way out. It goes round and round and its concentration climbs without limit. To prevent this a small **purge** stream is bled off the recycle. At steady state the purge must remove the inert material as fast as it arrives.

### Worked example: the ammonia synthesis loop

Ammonia is made by $\text{N}_2 + 3\,\text{H}_2 \rightarrow 2\,\text{NH}_3$. A loop receives a fresh feed of 100 mol/h of nitrogen and 300 mol/h of hydrogen. The single-pass conversion is 15%. All the ammonia is condensed out in the separator, and the unreacted gas is recycled.

**(a) With pure feed and no purge**, find the ammonia produced, the recycle flow and the flow into the reactor.

Overall balance: nothing but ammonia leaves, so every nitrogen atom fed leaves as ammonia. Production $= 2 \times 100 = 200\ \text{mol/h}$.

Reactor: nitrogen consumed per pass is 100 mol/h (it must equal the fresh feed at steady state), and that is 15% of the nitrogen entering:

$$N_{\text{N}_2} = \frac{100}{0.15} = 666.7\ \text{mol/h}$$

Recycled nitrogen $= 666.7 - 100 = 566.7\ \text{mol/h}$, with three times as much hydrogen, 1700 mol/h. Total recycle $= 2267\ \text{mol/h}$, which is 5.7 times the fresh feed of 400 mol/h. The reactor handles 2667 mol/h to make 200 mol/h of product.

**(b) The fresh feed also contains 4.0 mol/h of argon and methane**, which do not react or condense. The inert content of the recycle gas must not exceed 10%. Find the purge rate and the overall conversion.

The purge has the same composition as the recycle gas, 10% inerts. Inert balance over the whole process (in = out):

$$4.0 = 0.10 \times P \quad\Rightarrow\quad P = 40\ \text{mol/h}$$

The purge carries away $0.90 \times 40 = 36\ \text{mol/h}$ of nitrogen and hydrogen, in the ratio 1 to 3. Reactants converted $= 400 - 36 = 364\ \text{mol/h}$, so

$$\text{overall conversion} = \frac{364}{400} = 91\%, \qquad \text{ammonia made} = \frac{364}{2} = 182\ \text{mol/h}$$

One percent of inerts in the feed has cost 9% of the production. Halving the allowed inert level to 5% would double the purge and the loss. The designer balances that loss against the larger, more expensive loop needed to tolerate more inerts. Real plants recover hydrogen from the purge gas and burn the rest as fuel.

> [!real] The reaction that feeds half the world
> The Haber-Bosch process makes ammonia from nitrogen and hydrogen over an iron catalyst at about 400 to 500 °C and 150 to 250 bar. Even under those conditions only about 15 to 20% of the gas reacts on each pass. The loop design in the worked example, first run at industrial scale at Oppau in Germany in 1913, turns that into an overall conversion of about 98%. Nearly all nitrogen fertiliser begins as ammonia from such loops, and about half of the nitrogen in the food people eat today was fixed this way.

## Energy balances

Energy is conserved too, and the balance has the same form. For a system with streams flowing through it at steady state, the first law of thermodynamics becomes

$$\dot Q - \dot W_s = \sum_{\text{out}}\dot m\,h - \sum_{\text{in}}\dot m\,h$$

where $\dot Q$ is the rate of heat flow into the system, $\dot W_s$ is the rate of shaft work done by the system (by a turbine, or negative for a pump or stirrer), $\dot m$ is a mass flow rate and $h$ is the **specific enthalpy** of the stream, in J/kg. Changes in kinetic and potential energy have been left out, which is a good approximation for most process equipment. Enthalpy, $h = u + pv$, is the internal energy $u$ plus the work $pv$ needed to push the fluid across the boundary against pressure $p$ (here $v$ is the volume per kilogram). Using it means that the work of flowing in and out is already counted. [[mechanical/thermodynamics]] develops this fully.

Only differences in enthalpy matter. Two kinds of change cover most cases.

- **Sensible heat**: a change of temperature with no change of phase. $\Delta h = c_p\,\Delta T$, where $c_p$ is the specific heat capacity at constant pressure. For liquid water $c_p = 4.18\ \text{kJ/(kg K)}$.
- **Latent heat**: a change of phase at constant temperature. $\Delta h = h_{fg}$, the latent heat of vaporisation. For water at 100 °C and atmospheric pressure $h_{fg} = 2257\ \text{kJ/kg}$.

```figure
caption: Heating 1 kg of water from 20 °C to steam at 150 °C at atmospheric pressure. Boiling takes nearly seven times the energy of warming the liquid, with no rise in temperature.
<svg viewBox="0 0 720 370">
  <line x1="100" y1="310" x2="680" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="310" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="390" y="356" fill="#a9bfb2" font-size="15" text-anchor="middle">Enthalpy added (kJ per kg)</text>
  <text x="40" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 180)">Temperature (°C)</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="100" y="330">0</text><text x="200" y="330">500</text><text x="300" y="330">1000</text><text x="400" y="330">1500</text><text x="500" y="330">2000</text><text x="600" y="330">2500</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="88" y="315">0</text><text x="88" y="233">50</text><text x="88" y="152">100</text><text x="88" y="71">150</text>
  </g>
  <line x1="100" y1="147.5" x2="167" y2="147.5" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M100 277.5 L167 147.5 L618 147.5 L638 66" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="167" cy="147.5" r="5" fill="#f0a173"/><circle cx="618" cy="147.5" r="5" fill="#f0a173"/>
  <text x="150" y="250" fill="#eef3e2" font-size="14">Liquid warms: 334 kJ</text>
  <text x="392" y="128" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Boiling: 2257 kJ at constant temperature</text>
  <text x="620" y="60" fill="#eef3e2" font-size="14" text-anchor="end">Steam warms: 100 kJ</text>
</svg>
```

### Worked example: sizing a small boiler

A boiler must turn 500 kg/h of water at 20 °C into steam at 150 °C and atmospheric pressure. Take $c_p = 2.0\ \text{kJ/(kg K)}$ for steam. Find the heat duty. If the burner transfers 85% of the heat of combustion to the water and methane releases 50.0 MJ/kg, find the fuel rate.

Enthalpy rise per kilogram, in three steps along the path in the figure:

$$\Delta h = 4.18 \times (100 - 20) + 2257 + 2.0 \times (150 - 100) = 334 + 2257 + 100 = 2691\ \text{kJ/kg}$$

There is no shaft work, so the energy balance is $\dot Q = \dot m\,\Delta h$:

$$\dot Q = \frac{500}{3600}\ \text{kg/s} \times 2691\ \text{kJ/kg} = 374\ \text{kW}$$

Fuel: the burner must release $374/0.85 = 440\ \text{kW}$, so

$$\dot m_{fuel} = \frac{440\ \text{kW}}{50\,000\ \text{kJ/kg}} = 8.80\times10^{-3}\ \text{kg/s} = 31.7\ \text{kg/h}$$

Enthalpy is a state function, so any path between the same start and end states gives the same $\Delta h$. We chose the path for which the data were to hand. From the last section, 31.7 kg/h of methane at 20% excess air needs $31.7 \times 20.6 = 653\ \text{kg/h}$ of air: the mass balance and the energy balance work together.

## Energy balances with reaction

Chemical reactions absorb or release energy because the bonds in the products differ from those in the reactants. The **standard heat of reaction** $\Delta H_r^\circ$ is the enthalpy change when the reaction proceeds by one mole of extent, with reactants and products at 25 °C and 1 bar. It is negative for an **exothermic** reaction (heat released) and positive for an **endothermic** one.

It can be found from tables of the **standard heat of formation** $\Delta H_f^\circ$: the enthalpy change when one mole of a compound is formed from its elements. Elements in their normal state have $\Delta H_f^\circ = 0$. Because enthalpy is a state function, you may imagine the reactants being taken apart into elements and the elements being reassembled into products (Hess's law):

$$\Delta H_r^\circ = \sum_i \nu_i\,\Delta H_{f,i}^\circ$$

with $\nu_i$ positive for products and negative for reactants.

| Substance | $\Delta H_f^\circ$ (kJ/mol) | Substance | $\Delta H_f^\circ$ (kJ/mol) |
|---|---|---|---|
| $\text{CH}_4$ (g) | −74.8 | $\text{CO}_2$ (g) | −393.5 |
| $\text{C}_2\text{H}_5\text{OH}$ (l) | −277.7 | $\text{H}_2\text{O}$ (g) | −241.8 |
| $\text{NH}_3$ (g) | −45.9 | $\text{H}_2\text{O}$ (l) | −285.8 |
| $\text{CO}$ (g) | −110.5 | $\text{O}_2$, $\text{N}_2$, $\text{H}_2$ (g) | 0 |

To write the energy balance for a reactor, imagine this path: cool the feed from its inlet temperature $T_{in}$ to 25 °C, react at 25 °C, then heat the products to the outlet temperature $T_{out}$. With mean molar heat capacities $C_{p,i}$ and $T_{ref} = 25\ ^\circ\text{C}$:

$$\dot Q = \dot\xi\,\Delta H_r^\circ + \sum_{\text{out}}\dot n_i\,C_{p,i}\,(T_{out} - T_{ref}) - \sum_{\text{in}}\dot n_i\,C_{p,i}\,(T_{in} - T_{ref})$$

If the reactor is perfectly insulated, $\dot Q = 0$ and all the heat of reaction goes into warming the products. The outlet temperature is then the **adiabatic reaction temperature**, or for a burner the **adiabatic flame temperature**, the highest temperature the flame can reach.

### Worked example: how hot is a methane flame?

Methane and air enter a burner at 25 °C. **(a)** Find the standard heat of combustion to water vapour. **(b)** Estimate the adiabatic flame temperature with exactly the stoichiometric amount of air. **(c)** Repeat for 20% excess air. Use mean molar heat capacities over the range of 54 J/(mol K) for $\text{CO}_2$, 43 for $\text{H}_2\text{O}$, 33 for $\text{N}_2$ and 35 for $\text{O}_2$.

**(a)** For $\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O(g)}$:

$$\Delta H_r^\circ = (-393.5) + 2(-241.8) - (-74.8) - 2(0) = -802.3\ \text{kJ/mol}$$

Per kilogram of methane this is $802.3/0.01604 = 50.0\ \text{MJ/kg}$, the value used for the boiler. (If the water condenses, use −285.8 and the result is −890.3 kJ/mol. The two values are called the lower and higher heating values.)

**(b)** *Basis:* 1 mol of methane, $\xi = 1$. Products: 1 mol $\text{CO}_2$, 2 mol $\text{H}_2\text{O}$ and $2 \times 3.76 = 7.52$ mol $\text{N}_2$. The feed is at $T_{ref}$, so the inlet term is zero. With $\dot Q = 0$:

$$0 = -802\,300 + \left(\sum n_iC_{p,i}\right)(T_{ad} - 298)$$

$$\sum n_iC_{p,i} = 1(54) + 2(43) + 7.52(33) = 388.2\ \text{J/K}$$

$$T_{ad} - 298 = \frac{802\,300}{388.2} = 2067\ \text{K} \quad\Rightarrow\quad T_{ad} \approx 2365\ \text{K}$$

**(c)** With 20% excess air the products also contain 0.4 mol of unused $\text{O}_2$ and a further $0.4 \times 3.76 = 1.50$ mol of $\text{N}_2$:

$$\sum n_iC_{p,i} = 388.2 + 0.4(35) + 1.504(33) = 451.8\ \text{J/K}, \qquad T_{ad} = 298 + \frac{802\,300}{451.8} = 2074\ \text{K}$$

The measured value for a stoichiometric methane-air flame is about 2230 K. Our estimate is a little high because above about 2000 K some $\text{CO}_2$ and $\text{H}_2\text{O}$ molecules split apart, which absorbs energy. The method still shows what matters. Nitrogen makes up most of the product gas and soaks up most of the heat. Excess air cools the flame by nearly 300 K. Burning in pure oxygen removes the 7.52 mol of nitrogen, which is why an oxy-fuel torch can cut steel and an air torch cannot.

## Going deeper

### When things change: unsteady balances

At start-up, shut-down and in every batch process, the accumulation term is not zero. The balance becomes a differential equation. Consider a well-stirred tank of constant liquid volume $V$. Liquid flows in at volumetric rate $q$ carrying a dissolved substance at concentration $C_{in}$, and mixture flows out at the same rate. "Well stirred" means the outlet concentration equals the concentration $C$ everywhere in the tank. The balance on the dissolved substance over a short time is

$$\frac{d(VC)}{dt} = q\,C_{in} - q\,C \quad\Rightarrow\quad \frac{dC}{dt} = \frac{1}{\tau}\,(C_{in} - C), \qquad \tau = \frac{V}{q}$$

$\tau$ is the **residence time**, the average time liquid spends in the tank. This is the same first-order equation as the Kelvin-Voigt creep in [[materials/polymers-composites]] and the RC circuit in [[electrical/transients]]. Separate the variables and integrate from the starting concentration $C_0$:

$$\int_{C_0}^{C}\frac{dC}{C_{in} - C} = \int_0^t\frac{dt}{\tau} \quad\Rightarrow\quad C(t) = C_{in} + (C_0 - C_{in})\,e^{-t/\tau}$$

The concentration moves exponentially from where it started to the inlet value. After one residence time 63% of the change is complete, and after three, 95%. An energy balance on a stirred tank being heated has exactly the same form, with temperature in place of concentration.

### Worked example: flushing a tank

A 2000 L stirred tank holds brine at 50 g/L. It is flushed with water that contains 2.0 g/L of salt, flowing in at 40 L/min, while mixture overflows at the same rate. How long until the tank concentration falls to 5.0 g/L, and how much water is used? What would it take to reach 2.5 g/L?

Residence time: $\tau = 2000/40 = 50\ \text{min}$.

Rearrange the solution for $t$:

$$t = \tau\,\ln\!\left(\frac{C_0 - C_{in}}{C - C_{in}}\right) = 50 \times \ln\!\left(\frac{50 - 2.0}{5.0 - 2.0}\right) = 50 \times \ln 16 = 139\ \text{min}$$

Water used: $139 \times 40 = 5550\ \text{L}$, nearly three tank volumes.

For 2.5 g/L: $t = 50 \times \ln(48/0.5) = 50 \times 4.56 = 228\ \text{min}$ and 9130 L. Getting from 5.0 to 2.5 g/L took as long again as the first 90% of the job, and the tank can never go below the 2.0 g/L of the flushing water. A faster alternative is to drain the tank and refill it: two drain-and-fill cycles use only 4000 L. The balance, not intuition, tells you which method wastes less water.

### Heat capacities that vary

Heat capacities rise with temperature. Over a wide range, tables give them as polynomials, $C_p = a + bT + cT^2$, and the sensible heat becomes an integral:

$$\Delta H = \int_{T_1}^{T_2}C_p\,dT = a(T_2 - T_1) + \frac{b}{2}(T_2^2 - T_1^2) + \frac{c}{3}(T_2^3 - T_1^3)$$

The "mean heat capacity" used in the flame calculation is this integral divided by $T_2 - T_1$. Since the mean depends on the answer, an accurate flame temperature needs iteration: guess $T_{ad}$, find the mean heat capacities, recompute $T_{ad}$, and repeat until it stops changing. For the same reason the heat of reaction itself changes with temperature, and the path through 25 °C used above is the safe way to handle it.

## Explore it

```lab
title: Recycle loop
intro: Set the single-pass conversion and the purge fraction, and watch what recycle does to the overall conversion and the size of the loop.
var X = 0.15 | 0.05..0.95 step 0.01 | Single-pass conversion |
var p = 0.02 | 0.005..1 step 0.005 | Fraction of unreacted gas purged |
var F = 400 | 50..1000 step 10 | Fresh feed | mol/h
var dH = 46 | 0..200 step 1 | Heat released per mole reacted | kJ/mol
out N = F/(1-(1-p)*(1-X)) | Flow into the reactor | mol/h
out R = N-F | Recycle flow | mol/h
out Xo = 100*N*X/F | Overall conversion | %
out lost = N*(1-X)*p | Reactant lost in the purge | mol/h
out Q = N*X*dH/3600 | Heat to remove from the reactor | kW
plot Xo vs X | Overall conversion against single-pass conversion
line full = 100 | Complete conversion
try: Start with the ammonia-like values. Predict the overall conversion if you set the purge fraction to 1 (no recycle at all), then check. Bring the purge fraction back to 0.02 and note the recycle flow. Now halve the single-pass conversion: what happens to the recycle flow and to the overall conversion? Explain why plants accept a reactor six times bigger than the fresh feed.
```

## Formulas to know

- $\text{accumulation} = \text{in} - \text{out} + \text{generation} - \text{consumption}$ :: the general balance on any countable quantity in any system
- $n_i = n_{i,0} + \nu_i\,\xi$ :: moles of each species leaving a reactor, from the stoichiometric coefficient and the extent of reaction
- $X = \dfrac{\text{consumed}}{\text{fed}}, \quad S = \dfrac{\text{to desired product}}{\text{consumed}}, \quad Y = XS$ :: conversion, selectivity and yield of a reactant
- $N = \dfrac{F}{X}, \quad R = F\,\dfrac{1 - X}{X}$ :: reactor feed and recycle flow for full recycle with single-pass conversion $X$
- $\dot Q - \dot W_s = \sum_{\text{out}}\dot m\,h - \sum_{\text{in}}\dot m\,h$ :: steady-state energy balance for a flowing system
- $\Delta h = c_p\,\Delta T, \quad \Delta h = h_{fg}$ :: sensible heat for a temperature change and latent heat for a phase change
- $\Delta H_r^\circ = \sum_i \nu_i\,\Delta H_{f,i}^\circ$ :: heat of reaction from heats of formation (Hess's law)
- $\dot Q = \dot\xi\,\Delta H_r^\circ + \sum_{\text{out}}\dot n_iC_{p,i}(T_{out} - T_{ref}) - \sum_{\text{in}}\dot n_iC_{p,i}(T_{in} - T_{ref})$ :: energy balance on a reactor
- $C(t) = C_{in} + (C_0 - C_{in})\,e^{-t/\tau}, \quad \tau = \dfrac{V}{q}$ :: concentration in a stirred tank after a change in the feed

## Watch out

- Mass is conserved in a reaction, but moles are not. Never write "moles in = moles out" for a reacting system. Balance atoms or use the extent of reaction.
- Percentages must say what they are percentages of: by mass or by moles, wet basis or dry basis. A flue gas with 8.0% carbon dioxide wet is 9.6% dry.
- Excess air is calculated from the oxygen needed for complete combustion of all the fuel, not from the oxygen that actually reacted.
- Single-pass conversion and overall conversion are different numbers. A loop can have 15% of one and 98% of the other.
- You cannot write more independent balances than there are components. With two components, the total balance and the two component balances give only two independent equations.
- The heat of combustion depends on whether the water leaves as vapour or liquid. Use the lower heating value when the flue gas leaves hot, as it nearly always does.
- A negative $\Delta H_r$ means heat is released. In the energy balance that heat must be removed (negative $\dot Q$) to hold the temperature steady.
- Every recycle loop needs a way out for inert material. Without a purge, an impurity of 0.1% in the feed will eventually fill the loop.

## Check yourself

1. [mcq] A process is at steady state. Which term of the general balance equation is zero?
   - ( ) In
   - ( ) Generation
   - (x) Accumulation
   - ( ) Consumption
   > Steady state means nothing inside the system changes with time, so nothing accumulates. Material may still flow in and out and react.
2. [mcq] For a system in which a chemical reaction takes place, which quantity is always conserved?
   - ( ) Total moles
   - ( ) Moles of each compound
   - (x) Total mass
   - ( ) Volume
   > Reactions rearrange atoms, so the mass of each element and the total mass are conserved. Moles of compounds change, and total moles may change too.
3. [mcq] A reactor is fed 3 mol of hydrogen and 2 mol of oxygen for the reaction $2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}$. Which is the limiting reactant?
   - (x) Hydrogen
   - ( ) Oxygen
   - ( ) Neither: they are in stoichiometric proportion
   - ( ) Water
   > Divide each amount by its coefficient: hydrogen $3/2 = 1.5$, oxygen $2/1 = 2$. Hydrogen has the smaller value, so it runs out first. Oxygen is in excess.
4. [mcq] Adding a recycle stream around a reactor and separator, with nothing else changed,
   - ( ) raises the single-pass conversion
   - (x) raises the overall conversion
   - ( ) lowers the flow through the reactor
   - ( ) removes the need for a separator
   > Recycle gives unreacted material another chance, so more of the fresh feed is converted overall. The conversion per pass is set by the reactor, and the flow through it goes up.
5. [mcq] Why does a recycle loop need a purge stream?
   - ( ) To raise the reactor temperature
   - ( ) To increase the single-pass conversion
   - (x) To remove inert material that would otherwise build up in the loop
   - ( ) To reduce the size of the reactor
   > Anything that does not react and is not removed by the separator has no other exit. At steady state the purge removes it as fast as the feed brings it in.
6. [mcq] The standard heat of reaction of a process is −92 kJ/mol. To keep the reactor at a constant temperature you must
   - ( ) add heat, because the reaction is endothermic
   - (x) remove heat, because the reaction is exothermic
   - ( ) do nothing, because enthalpy is a state function
   - ( ) add more catalyst
   > A negative heat of reaction means the products have less enthalpy than the reactants, and the difference appears as heat that must be taken away.
7. [mcq] Increasing the excess air to a burner lowers the flame temperature mainly because
   - ( ) less fuel is burned
   - ( ) the heat of combustion becomes smaller
   - (x) the same heat is shared among more moles of gas
   - ( ) the extra oxygen reacts endothermically with nitrogen
   > The heat released per mole of fuel is unchanged, but the extra oxygen and nitrogen must also be heated, so the temperature rise is smaller.
8. [mcq] In a degree-of-freedom analysis, a problem has more unknowns than independent equations. You should
   - ( ) write the total balance twice
   - ( ) assume the unknown flows are equal
   - (x) look for more information, or choose a different system boundary
   - ( ) conclude that mass is not conserved
   > Extra balances around the same boundary are not independent. More data (a composition, a ratio, a conversion) or a boundary that cuts fewer unknown streams is needed.
9. [num] 500 kg of wet timber containing 40% water by mass is dried until it contains 10% water by mass. Find the mass of water removed in kg.
   = 166.7 ± 1.5 kg | calc: 500-500*0.6/0.9
   > Dry wood is the tie component: $0.60 \times 500 = 300\ \text{kg}$. In the product this is 90% of the mass, so the product is $300/0.90 = 333.3\ \text{kg}$. Water removed $= 500 - 333.3 = 166.7\ \text{kg}$. Notice it is not 30% of 500 kg.
10. [num] A desalination plant takes in 1000 kg/h of seawater containing 35 g of salt per kg and produces 450 kg/h of fresh water containing no salt. Find the salt concentration of the reject brine in g/kg.
   = 63.6 ± 0.6 g/kg | calc: 35*1000/(1000-450)
   > Brine flow $= 1000 - 450 = 550\ \text{kg/h}$. Salt balance: $35 \times 1000 = C \times 550$, so $C = 63.6\ \text{g/kg}$.
11. [num] A column is fed 2000 kg/h of a mixture containing 40% methanol by mass. The distillate is 95% methanol and the bottoms 4% methanol. Find the distillate flow in kg/h.
   = 791 ± 5 kg/h | calc: 2000*(0.40-0.04)/(0.95-0.04)
   > Total: $2000 = D + B$. Methanol: $800 = 0.95D + 0.04B$. Substituting $B = 2000 - D$: $800 = 0.95D + 80 - 0.04D$, so $D = 720/0.91 = 791\ \text{kg/h}$.
12. [num] Propane, $\text{C}_3\text{H}_8$ (molar mass 44.10 g/mol), burns completely to $\text{CO}_2$ (44.01 g/mol) and water. What mass of $\text{CO}_2$, in kg, is produced per kg of propane?
   = 2.99 ± 0.03 kg | calc: 3*44.01/44.10
   > $\text{C}_3\text{H}_8 + 5\,\text{O}_2 \rightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$. One mole (44.10 g) of propane gives 3 mol (132.03 g) of $\text{CO}_2$: $132.03/44.10 = 2.99\ \text{kg per kg}$.
13. [num] Glucose ferments by $\text{C}_6\text{H}_{12}\text{O}_6 \rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2$. The molar masses are 180.16 g/mol for glucose and 46.07 g/mol for ethanol. What is the greatest mass of ethanol, in kg, that 10.0 kg of glucose can give?
   = 5.11 ± 0.05 kg | calc: 10*2*46.07/180.16
   > $10.0\ \text{kg}$ is $10\,000/180.16 = 55.51\ \text{mol}$ of glucose, giving $111.0\ \text{mol}$ of ethanol, which is $111.0 \times 46.07\ \text{g} = 5.11\ \text{kg}$. The rest of the mass leaves as carbon dioxide.
14. [num] Propane is burned with 25% excess air. Air is 21% oxygen by moles. How many moles of air are fed per mole of propane?
   = 29.8 ± 0.3 mol | calc: 5*1.25/0.21
   > Complete combustion needs 5 mol of $\text{O}_2$ per mole of propane. With 25% excess, 6.25 mol of $\text{O}_2$ are fed, which comes with $6.25/0.21 = 29.8\ \text{mol}$ of air.
15. [num] A reactor is fed 100 mol/h of reactant A. The outlet contains 30 mol/h of A and 56 mol/h of the desired product B, where one mole of A makes one mole of B. The rest of the A that reacted formed by-products. Find the selectivity to B as a percentage.
   = 80 ± 0.5 % | calc: 56/(100-30)*100
   > A consumed $= 100 - 30 = 70\ \text{mol/h}$. Selectivity $= 56/70 = 80\%$. The conversion is 70% and the yield is $0.70 \times 0.80 = 56\%$.
16. [num] A process with a perfect separator recycles all unreacted reactant. The fresh feed is 50 mol/h and the single-pass conversion is 25%. Find the recycle flow in mol/h.
   = 150 ± 1 mol/h | calc: 50*(1-0.25)/0.25
   > Reactor feed $N = F/X = 50/0.25 = 200\ \text{mol/h}$. Recycle $R = N - F = 150\ \text{mol/h}$.
17. [num] How much energy, in kWh, is needed to heat 150 kg of water from 15 °C to 60 °C? Take $c_p = 4.18\ \text{kJ/(kg K)}$.
   = 7.84 ± 0.08 kWh | calc: 150*4.18*45/3600
   > $Q = mc_p\Delta T = 150 \times 4.18 \times 45 = 28\,215\ \text{kJ}$. Dividing by 3600 kJ per kWh gives 7.84 kWh.
18. [num] How much heat, in kJ, is needed to turn 2.0 kg of water at 25 °C into steam at 100 °C at atmospheric pressure? Take $c_p = 4.18\ \text{kJ/(kg K)}$ and $h_{fg} = 2257\ \text{kJ/kg}$.
   = 5141 ± 50 kJ | calc: 2*(4.18*75+2257)
   > Per kg: sensible $4.18 \times 75 = 313.5\ \text{kJ}$, latent 2257 kJ, total 2570.5 kJ. For 2.0 kg: 5141 kJ. Boiling takes seven times as much as warming.
19. [num] Find the standard heat of reaction, in kJ per mole of ethanol, for $\text{C}_2\text{H}_5\text{OH(l)} + 3\,\text{O}_2 \rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O(g)}$. Use heats of formation of −277.7, −393.5 and −241.8 kJ/mol for ethanol, $\text{CO}_2$ and water vapour. Give the sign.
   = -1234.7 ± 5 kJ/mol | calc: 2*(-393.5)+3*(-241.8)-(-277.7)
   > $\Delta H_r^\circ = 2(-393.5) + 3(-241.8) - (-277.7) = -787.0 - 725.4 + 277.7 = -1234.7\ \text{kJ/mol}$. Per kilogram of ethanol that is 26.8 MJ, a little over half the value for methane.
20. [num] In an ethylene oxide reactor the desired reaction proceeds at 16 mol/s with $\Delta H_r = -105\ \text{kJ/mol}$, and complete combustion of ethylene proceeds at 4 mol/s with $\Delta H_r = -1323\ \text{kJ/mol}$. Feed and products are at the same temperature. Find the rate at which heat must be removed, in kW.
   = 6972 ± 50 kW | calc: 16*105+4*1323
   > Heat released $= 16 \times 105 + 4 \times 1323 = 1680 + 5292 = 6972\ \text{kW}$. The side reaction consumes one fifth of the ethylene that reacts but produces three quarters of the heat, which is why a loss of selectivity can lead to a runaway.
21. [num] An ammonia loop receives a fresh feed of 400 mol/h of nitrogen and hydrogen in the ratio 1 to 3, together with 2.0 mol/h of inert gas. The inert content of the purge stream is held at 5.0 mol%. All ammonia is removed in the separator. Find the overall conversion of the reactants as a percentage.
   = 90.5 ± 0.5 % | calc: (400-(2/0.05-2))/400*100
   > Inert balance: $2.0 = 0.050P$, so the purge is $P = 40\ \text{mol/h}$, of which 38 mol/h is unreacted nitrogen and hydrogen. Reactants converted $= 400 - 38 = 362\ \text{mol/h}$. Overall conversion $= 362/400 = 90.5\%$.
22. [num] Hydrogen and air enter a burner at 25 °C (298 K), with 100% excess air. The reaction is $\text{H}_2 + \tfrac12\text{O}_2 \rightarrow \text{H}_2\text{O(g)}$ with $\Delta H_r^\circ = -241.8\ \text{kJ/mol}$. Each mole of oxygen in air comes with 3.76 mol of nitrogen. Using mean heat capacities of 43, 35 and 33 J/(mol K) for water vapour, oxygen and nitrogen, estimate the adiabatic flame temperature in K.
   = 1608 ± 15 K | calc: 298+241800/(43+0.5*35+2*0.5*3.76*33)
   > Basis 1 mol $\text{H}_2$. Oxygen needed 0.5 mol, fed 1.0 mol, so 0.5 mol is left over. Nitrogen $= 1.0 \times 3.76 = 3.76\ \text{mol}$. Products: 1 mol $\text{H}_2\text{O}$, 0.5 mol $\text{O}_2$, 3.76 mol $\text{N}_2$. $\sum nC_p = 43 + 17.5 + 124.1 = 184.6\ \text{J/K}$. $\Delta T = 241\,800/184.6 = 1310\ \text{K}$, so $T_{ad} = 1608\ \text{K}$.
23. [num] A 500 L stirred tank contains dye solution at 80 g/L. Clean water flows in at 25 L/min and mixture leaves at the same rate. How many minutes does it take for the concentration to fall to 2.0 g/L?
   = 73.8 ± 0.8 min | calc: 500/25*ln(80/2)
   > $\tau = V/q = 20\ \text{min}$. With $C_{in} = 0$: $C = C_0e^{-t/\tau}$, so $t = \tau\ln(C_0/C) = 20 \times \ln 40 = 73.8\ \text{min}$.
24. [open] A friend plans to make biodiesel in a 50 L batch and asks how much methanol to buy. Describe, step by step, how you would set up the mass balance: the basis, the information you need, how you would find the limiting reactant, and why you would deliberately use an excess of one reactant. You do not need to calculate numbers.
   > Mark scheme: choose a basis (for example one batch of 50 L of oil, converted to mass with its density, then to moles with an average molar mass); write the balanced equation (one mole of triglyceride plus three of methanol gives three of methyl ester plus one of glycerol); calculate the stoichiometric methanol; identify the oil as the limiting reactant because it is the valuable feed to be fully converted; use an excess of methanol (commonly about 100%, a 6 to 1 molar ratio) because the reaction is reversible and excess drives it towards products; account for where the excess goes (it leaves in the glycerol and ester layers and should be recovered); check by a total mass balance that the masses of products equal the masses of reactants; mention units and density conversions as the likely source of error.
25. [open] Derive the expressions $N = F/X$ and $R = F(1 - X)/X$ for a reactor with single-pass conversion $X$, a perfect separator and total recycle. Then explain what limits how low a designer would let $X$ go.
   > Mark scheme: define $F$, $R$, $N$; mixing-point balance $N = F + R$; reactor leaves $N(1 - X)$ unreacted; separator returns all of it so $R = N(1 - X)$; substitute to get $N = F/X$ and $R = F(1 - X)/X$; overall conversion is 100%; as $X$ falls the recycle flow and the size and cost of the reactor, separator, compressor and heat exchangers rise as $1/X$, and so does the energy to recompress and reheat the recycle; a purge is needed for inerts and its losses rise with the recycle; low $X$ may be chosen deliberately for selectivity or because equilibrium limits it, so there is an economic optimum.
26. [open] Explain why the adiabatic flame temperature calculated with constant mean heat capacities is higher than the temperature measured in a real flame. Give at least three reasons, and say how the calculation could be improved.
   > Mark scheme: dissociation of $\text{CO}_2$ and $\text{H}_2\text{O}$ at high temperature absorbs energy (the main reason); the real flame loses heat by radiation and to surroundings, so it is not adiabatic; combustion may be incomplete (some CO and unburned fuel); heat capacities rise with temperature, so a mean chosen too low overestimates the temperature; real burners use excess air; improvements: use $C_p(T)$ polynomials and iterate, include equilibrium of dissociation reactions, include a heat-loss term $\dot Q$ in the energy balance.

## Key terms

- **System boundary**: the imaginary surface around the part of a process on which a balance is written.
- **Steady state**: operation in which no flow, composition or temperature changes with time, so nothing accumulates.
- **Basis**: the amount or flow rate chosen as the reference for a calculation.
- **Tie component**: a substance that passes unchanged from one stream to another, linking their flows in one equation.
- **Limiting reactant**: the reactant that would be used up first if the reaction went to completion.
- **Extent of reaction**: the number of moles of reaction that have occurred, $\xi$, which fixes the change in every species through its stoichiometric coefficient.
- **Conversion**: the fraction of a reactant fed that is consumed.
- **Selectivity**: the fraction of the reactant consumed that forms the desired product.
- **Yield**: the fraction of the reactant fed that forms the desired product.
- **Recycle**: a stream that returns unreacted material from a separator to the reactor inlet.
- **Purge**: a small stream removed from a recycle loop to stop inert material accumulating.
- **Enthalpy**: internal energy plus flow work, the energy carried by a stream across a system boundary.
- **Heat of reaction**: the enthalpy change when a reaction proceeds by one mole of extent at a stated temperature and pressure.
- **Adiabatic flame temperature**: the temperature the products reach when all the heat of combustion stays in them.
