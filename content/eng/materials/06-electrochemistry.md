---
id: electrochemistry
title: Electrochemistry, batteries and corrosion
stage: Chemical engineering
minutes: 85
summary: Predict the voltage of an electrochemical cell, relate current to mass with Faraday's laws, size and assess a lithium-ion pack, and calculate and prevent corrosion.
real: Why the Statue of Liberty nearly came apart at the seams
keywords: electrochemistry, redox, oxidation, reduction, anode, cathode, electrode potential, cell voltage, nernst equation, faraday, electrolysis, electroplating, battery, lithium-ion, lipo, 18650, capacity, mah, amp hour, c-rate, internal resistance, state of charge, voltage sag, thermal runaway, corrosion, rust, galvanic corrosion, galvanising, sacrificial anode, stainless steel, battery gets hot, how long will my battery last, how many cells do i need, which battery should i use, why is my battery voltage dropping, why is my bolt rusting, can i put aluminium against steel, how much hydrogen can i make, 4s battery
builds: battery pack, drone, e-bike, electric skateboard, power bank, solar battery bank, electroplating rig, electrolyser, lemon battery, rc car, robot, boat, bike frame, anodising tank, fuel cell
prereq: balances
---

## First look

A battery, a rusting bolt, a chrome-plated tap and a hydrogen electrolyser are the same kind of device. In each one a chemical reaction has been split in two. One half gives up electrons at one place, the other half takes them at another, and the electrons travel between the two through a metal while ions complete the circuit through a liquid. If the reaction runs by itself and we collect the electrons, we have a battery. If it runs by itself and we do not want it, we have corrosion. If we push it backwards with a power supply, we have electrolysis.

This lesson gives you the tools to put numbers on all of these. You will find the voltage of a cell from a table of electrode potentials, connect that voltage to energy, correct it for concentration with the Nernst equation, and use Faraday's laws to turn amperes into grams. You will then look inside a lithium-ion cell, work out where its capacity comes from, and design a pack: voltage, capacity, run time, sag and heat. Finally you will calculate how fast steel corrodes and how to stop it.

## Redox reactions and the electrochemical cell

Put a strip of zinc into copper sulfate solution. The zinc dissolves, and copper metal appears on its surface:

$$\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}$$

Each zinc atom has handed two electrons to a copper ion. Losing electrons is **oxidation**. Gaining them is **reduction**. Together they make a **redox** reaction, and it can be written as two **half-reactions**:

$$\text{Zn} \rightarrow \text{Zn}^{2+} + 2e^- \quad\text{(oxidation)} \qquad\qquad \text{Cu}^{2+} + 2e^- \rightarrow \text{Cu} \quad\text{(reduction)}$$

In the beaker the electrons jump directly and the energy is wasted as heat. Now separate the halves. Put the zinc in a solution of zinc ions, the copper in a solution of copper ions, and join the metals with a wire. The electrons must now travel through the wire to get from zinc to copper, and on the way they can do work. This is a **galvanic cell**, here the Daniell cell.

```figure
caption: The Daniell cell. Zinc dissolves and pushes electrons round the wire to the copper, where copper ions plate out. Ions moving through the salt bridge complete the circuit.
<svg viewBox="0 0 720 385">
  <path d="M112 200 L268 200 L268 318 L112 318 Z" fill="#2f6b54" stroke="none"/>
  <path d="M452 200 L608 200 L608 318 L452 318 Z" fill="#2f6b54" stroke="none"/>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M110 150 L110 320 L270 320 L270 150"/>
    <path d="M450 150 L450 320 L610 320 L610 150"/>
    <path d="M232 290 L232 122 L488 122 L488 290"/>
    <path d="M248 290 L248 138 L472 138 L472 290"/>
  </g>
  <rect x="150" y="110" width="30" height="180" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="540" y="110" width="30" height="180" fill="#f0a173" stroke="#eef3e2" stroke-width="2"/>
  <path d="M165 110 L165 50 L555 50 L555 110" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path class="flow" d="M165 104 L165 44 L555 44 L555 104" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <path class="flow" d="M480 284 L480 130 L240 130 L240 284" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="360" cy="50" r="22" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="360" y="56" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">V</text>
  <text x="250" y="30" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">electrons</text>
  <text x="470" y="30" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">1.10 V</text>
  <text x="360" y="166" fill="#eef3e2" font-size="14" text-anchor="middle">Salt bridge</text>
  <text x="360" y="186" fill="#a9bfb2" font-size="14" text-anchor="middle">negative ions drift this way</text>
  <text x="200" y="262" fill="#eef3e2" font-size="14" text-anchor="middle">Zn²⁺</text>
  <text x="514" y="262" fill="#eef3e2" font-size="14" text-anchor="middle">Cu²⁺</text>
  <text x="165" y="346" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Zinc anode (−)</text>
  <text x="165" y="370" fill="#a9bfb2" font-size="14" text-anchor="middle">Zn → Zn²⁺ + 2e⁻</text>
  <text x="555" y="346" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Copper cathode (+)</text>
  <text x="555" y="370" fill="#a9bfb2" font-size="14" text-anchor="middle">Cu²⁺ + 2e⁻ → Cu</text>
</svg>
```

Every electrochemical cell has the same four parts.

- The **anode** is the electrode where oxidation happens. It releases electrons into the external circuit.
- The **cathode** is the electrode where reduction happens. It takes electrons from the circuit.
- The **electrolyte** is a liquid, paste or solid that conducts ions but not electrons.
- An **external circuit** carries the electrons from anode to cathode.

Charge must not pile up. As zinc ions enter the left-hand solution, negative ions must arrive or positive ions leave. The salt bridge, a tube of salt solution, lets ions pass between the two sides. Remove it and the current stops at once. Inside a cell, current is carried by ions. Outside, by electrons.

> [!key] Two definitions that never change
> Oxidation is at the anode. Reduction is at the cathode. In a cell that is discharging, the anode is the negative terminal. In electrolysis, or a battery on charge, the power supply forces the reactions backwards, and the electrode that was the anode becomes the cathode. Battery engineers still call the negative electrode "the anode" at all times, by convention.

> [!real] The first battery
> In 1800 Alessandro Volta stacked discs of zinc and copper in pairs, separated by card soaked in salt water. Each pair gave under a volt, and a tall pile gave enough to produce sparks and shocks. It was the first source of steady electric current, and within weeks other scientists had used one to split water into hydrogen and oxygen. The unit of potential difference is named after him.

## Electrode potentials and cell voltage

How many volts does a cell give? Each half-reaction has its own tendency to proceed, measured as a **standard electrode potential** $E^\circ$. A single electrode's potential cannot be measured alone, so all are measured against a reference: the standard hydrogen electrode, defined as zero. By convention the table lists every half-reaction as a reduction, at 25 °C with all dissolved species at 1 mol/L and gases at 1 bar.

| Half-reaction (written as reduction) | $E^\circ$ (V) |
|---|---|
| $\text{Li}^+ + e^- \rightarrow \text{Li}$ | −3.04 |
| $\text{Mg}^{2+} + 2e^- \rightarrow \text{Mg}$ | −2.37 |
| $\text{Al}^{3+} + 3e^- \rightarrow \text{Al}$ | −1.66 |
| $\text{Zn}^{2+} + 2e^- \rightarrow \text{Zn}$ | −0.76 |
| $\text{Fe}^{2+} + 2e^- \rightarrow \text{Fe}$ | −0.44 |
| $2\text{H}^+ + 2e^- \rightarrow \text{H}_2$ | 0.00 |
| $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$ | +0.34 |
| $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \rightarrow 4\text{OH}^-$ | +0.40 |
| $\text{Ag}^+ + e^- \rightarrow \text{Ag}$ | +0.80 |
| $\text{O}_2 + 4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2\text{O}$ | +1.23 |
| $\text{Au}^{3+} + 3e^- \rightarrow \text{Au}$ | +1.50 |

A high (positive) potential means the species on the left strongly wants electrons. A low (negative) potential means the metal on the right readily gives them up. When two half-cells are joined, the one with the higher potential is reduced and becomes the cathode. The other runs in reverse as the anode. The standard cell voltage is

$$E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$$

Do not multiply a potential by the number of electrons. Potential is energy per unit charge, so it does not depend on how much reaction happens.

**Voltage is energy.** When a reaction transfers $n$ moles of electrons per mole of reaction, the charge moved is $nF$, where $F = 96\,485\ \text{C/mol}$ is the **Faraday constant**, the charge of a mole of electrons. Moving charge $nF$ through a potential difference $E$ delivers electrical work $nFE$. Thermodynamics shows that the greatest work obtainable from a reaction at constant temperature and pressure is the fall in its Gibbs energy $G$. So

$$\Delta G = -nFE$$

A positive cell voltage means a negative $\Delta G$: the reaction runs by itself. This equation is the bridge between the heats of reaction in [[materials/balances]] and the voltages on a meter.

### Worked example: the Daniell cell

Find the standard voltage of a zinc-copper cell and the electrical work available per mole of zinc.

Copper has the higher potential, so it is the cathode:

$$E^\circ_{cell} = 0.34 - (-0.76) = 1.10\ \text{V}$$

Two electrons are transferred per zinc atom, so $n = 2$:

$$\Delta G^\circ = -nFE^\circ = -2 \times 96\,485 \times 1.10 = -212\,000\ \text{J/mol} = -212\ \text{kJ/mol}$$

One mole of zinc is 65.4 g, so the cell can deliver at most $212/65.4 = 3.2\ \text{kJ}$ per gram of zinc, or 0.90 Wh per gram. Repeat this for lithium against a +1 V cathode and you get about 4 V and a far lighter anode. That is the whole case for lithium batteries in two lines of arithmetic.

## Faraday's laws: from current to mass

Current is charge per second, and every electron that flows corresponds to a fixed amount of reaction. If a current $I$ flows for a time $t$, the charge is $Q = It$, the moles of electrons are $Q/F$, and the moles of a substance that needs $n$ electrons each are $Q/(nF)$. The mass reacted is

$$m = \frac{I\,t\,M}{n\,F}$$

where $M$ is the molar mass. This is **Faraday's law of electrolysis**. It applies to every electrode process: metal plated, metal corroded, gas evolved, or lithium moved in a battery. It is a mass balance with electrons as one of the species.

In **electrolysis** an external supply drives a reaction that would not go by itself: plating a metal, refining copper, making aluminium, chlorine or hydrogen. The supply must provide at least the cell voltage of the reverse reaction, plus extra to overcome resistance and make the reaction go at a useful rate.

### Worked example: copper plating

A steel part with a surface area of 150 cm² is to be plated with 20 µm of copper from a copper sulfate bath ($\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$) at 3.0 A. Copper has density 8960 kg/m³ and molar mass 63.55 g/mol. How long does it take?

Mass of copper: $m = \rho \times \text{area} \times \text{thickness} = 8960 \times 0.0150 \times 20\times10^{-6} = 2.69\times10^{-3}\ \text{kg} = 2.69\ \text{g}$.

Rearrange Faraday's law for time:

$$t = \frac{m\,n\,F}{I\,M} = \frac{2.69 \times 2 \times 96\,485}{3.0 \times 63.55} = 2720\ \text{s} = 45\ \text{min}$$

The current density is $3.0/150 = 0.020\ \text{A/cm}^2$, a typical value. Plating at ten times the current would be ten times faster, but the deposit would be rough and powdery, because copper ions cannot reach the surface quickly enough. Rates in electrochemistry are set by current, and quality by current density.

## The Nernst equation: when conditions are not standard

Table potentials assume concentrations of 1 mol/L. Real cells are never there, and their voltage shifts as the reactants are used up. Thermodynamics gives the Gibbs energy change at any composition as

$$\Delta G = \Delta G^\circ + RT\ln Q$$

where $R = 8.314\ \text{J/(mol K)}$, $T$ is the absolute temperature and $Q$ is the **reaction quotient**: the concentrations of the products multiplied together, divided by those of the reactants, each raised to the power of its coefficient. Pure solids and liquids count as 1. Substitute $\Delta G = -nFE$ and $\Delta G^\circ = -nFE^\circ$ and divide by $-nF$:

$$E = E^\circ - \frac{RT}{nF}\ln Q$$

This is the **Nernst equation**. At 25 °C, $RT/F = 0.0257\ \text{V}$, and converting to base-10 logarithms gives the form most often used:

$$E = E^\circ - \frac{0.0592\ \text{V}}{n}\log_{10}Q$$

A tenfold change in $Q$ shifts the voltage by only $59/n$ millivolts. Cell voltages are not very sensitive to concentration, which is why a battery's voltage stays fairly steady until it is nearly flat.

As the cell discharges, products build up, $Q$ grows and $E$ falls. When $E$ reaches zero the cell is dead: the reaction is at equilibrium and $Q$ equals the equilibrium constant $K$. Setting $E = 0$:

$$\ln K = \frac{nFE^\circ}{RT}$$

### Worked example: a tired Daniell cell

A Daniell cell has been running for some time. The zinc ion concentration is 1.0 mol/L and the copper ion concentration has fallen to 0.010 mol/L. Find the cell voltage at 25 °C, and the equilibrium constant of the reaction.

For $\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}$ the metals are pure solids, so

$$Q = \frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]} = \frac{1.0}{0.010} = 100$$

$$E = 1.10 - \frac{0.0592}{2}\log_{10}100 = 1.10 - 0.059 = 1.04\ \text{V}$$

Using up 99% of the copper ions has cost only 0.06 V.

$$\log_{10}K = \frac{nE^\circ}{0.0592} = \frac{2 \times 1.10}{0.0592} = 37.2 \quad\Rightarrow\quad K \approx 1.5\times10^{37}$$

The reaction goes essentially to completion. A voltage of about one volt corresponds to an enormous equilibrium constant, because the Nernst relation is logarithmic.

The same equation runs the pH meter. For the hydrogen electrode, each unit of pH shifts the potential by 59 mV, so a voltmeter reading becomes a measurement of acidity. It also tells us how oxidising dissolved oxygen is in neutral water: for $\text{O}_2 + 4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2\text{O}$ at pH 7, $E = 1.23 - 0.0592 \times 7 = 0.81\ \text{V}$. That is far above iron's −0.44 V, and it is the reason iron rusts.

## Inside a lithium-ion cell

A lithium-ion cell stores energy by moving lithium ions between two host materials. Neither electrode dissolves or plates. Each has a crystal structure with spaces that lithium can slide into and out of, a process called **intercalation**.

```figure
caption: A lithium-ion cell on discharge. Lithium ions leave the graphite, cross the separator through the electrolyte and enter the oxide. The electrons they leave behind must go round the outside circuit, through the load.
<svg viewBox="0 0 720 390">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="150" y="70" width="18" height="250" fill="#f0a173" stroke="#eef3e2" stroke-width="2"/>
  <rect x="168" y="70" width="152" height="250" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <rect x="320" y="70" width="40" height="250" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="360" y="70" width="152" height="250" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <rect x="512" y="70" width="18" height="250" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2.5">
    <line x1="176" y1="96" x2="312" y2="96"/><line x1="176" y1="132" x2="312" y2="132"/><line x1="176" y1="168" x2="312" y2="168"/><line x1="176" y1="204" x2="312" y2="204"/><line x1="176" y1="240" x2="312" y2="240"/><line x1="176" y1="276" x2="312" y2="276"/><line x1="176" y1="306" x2="312" y2="306"/>
  </g>
  <g stroke="#a9bfb2" stroke-width="2">
    <path d="M368 110 L504 110 M368 150 L504 150 M368 190 L504 190 M368 230 L504 230 M368 270 L504 270 M400 78 L400 312 M436 78 L436 312 M472 78 L472 312" fill="none"/>
  </g>
  <g stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7">
    <line x1="333" y1="74" x2="333" y2="316"/><line x1="347" y1="74" x2="347" y2="316"/>
  </g>
  <g fill="#e4eeb2">
    <circle cx="196" cy="114" r="5"/><circle cx="236" cy="114" r="5"/><circle cx="210" cy="150" r="5"/><circle cx="196" cy="222" r="5"/><circle cx="240" cy="258" r="5"/><circle cx="204" cy="291" r="5"/><circle cx="276" cy="186" r="5"/>
    <circle cx="418" cy="130" r="5"/><circle cx="454" cy="210" r="5"/><circle cx="490" cy="290" r="5"/>
  </g>
  <g fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round">
    <path class="flow" d="M262 150 L420 170" marker-end="url(#a)"/>
    <path class="flow" d="M262 222 L420 250" marker-end="url(#a)"/>
    <path class="flow" d="M262 291 L384 291" marker-end="url(#a)"/>
  </g>
  <text x="340" y="204" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Li⁺</text>
  <path d="M159 70 L159 36 L521 36 L521 70" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path class="flow" d="M165 66 L165 42 L515 42 L515 66" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <rect x="300" y="20" width="80" height="34" rx="6" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="340" y="42" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Load</text>
  <text x="230" y="26" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">electrons</text>
  <text x="244" y="346" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Graphite (−)</text>
  <text x="436" y="346" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Metal oxide (+)</text>
  <text x="120" y="372" fill="#f0a173" font-size="14" text-anchor="middle">Copper foil</text>
  <text x="340" y="372" fill="#a9bfb2" font-size="14" text-anchor="middle">Separator and electrolyte</text>
  <text x="560" y="372" fill="#a9bfb2" font-size="14" text-anchor="middle">Aluminium foil</text>
</svg>
```

- The **negative electrode** is graphite, the layered form of carbon from [[materials/structure-bonding]]. Lithium fits between the sheets, up to one lithium for six carbons. On discharge: $\text{LiC}_6 \rightarrow \text{C}_6 + \text{Li}^+ + e^-$.
- The **positive electrode** is a lithium metal oxide or phosphate, such as $\text{LiCoO}_2$, a nickel-manganese-cobalt oxide (NMC) or $\text{LiFePO}_4$ (LFP). On discharge: $\text{CoO}_2 + \text{Li}^+ + e^- \rightarrow \text{LiCoO}_2$ (in practice only about half the lithium is cycled).
- The **electrolyte** is a lithium salt dissolved in organic solvents. Water cannot be used: at 4 V it would be split.
- The **separator** is a porous polymer film, about 20 µm thick, which lets ions through but keeps the electrodes apart.

Lithium in graphite sits about 0.1 V above lithium metal, close to −3 V on the hydrogen scale, and the oxide sits near +1 V. The difference gives the cell voltage of about 3.7 V. As lithium leaves the graphite and fills the oxide, both potentials shift, in the way the Nernst equation describes, so the open-circuit voltage falls from 4.2 V when full to about 3.0 V when empty.

| Cell chemistry | Nominal voltage (V) | Specific energy (Wh/kg), about |
|---|---|---|
| Lead-acid | 2.0 | 35 |
| Nickel-metal hydride | 1.2 | 80 |
| Lithium iron phosphate (LFP) | 3.2 | 160 |
| Lithium NMC or cobalt oxide | 3.6 to 3.7 | 250 |

### Worked example: where a cell's capacity comes from

Use Faraday's law to find the theoretical capacity, in mAh per gram, of graphite ($\text{LiC}_6$, 72.07 g of carbon per mole of lithium) and of $\text{LiCoO}_2$ (97.87 g/mol) when half its lithium is cycled. Then estimate the mass of active material in a 3.0 Ah cell.

One mole of electrons is $96\,485\ \text{C} = 96\,485/3600 = 26.80\ \text{Ah}$.

Graphite stores one electron per 72.07 g:

$$\frac{26\,800\ \text{mAh}}{72.07\ \text{g}} = 372\ \text{mAh/g}$$

Lithium cobalt oxide, cycling half a lithium per formula unit:

$$\frac{0.5 \times 26\,800}{97.87} = 137\ \text{mAh/g}$$

For 3.0 Ah the cell needs at least $3000/372 = 8.1\ \text{g}$ of graphite and $3000/137 = 21.9\ \text{g}$ of oxide, 30 g in all. A real 3.0 Ah cylindrical cell weighs about 46 g. The other third is foil, separator, electrolyte, binder and the steel can. Notice that the oxide is the heavy part. This is why research on higher-capacity positive electrodes matters so much, and why lithium metal itself, at 3860 mAh/g, is so tempting as a negative electrode.

> [!real] From laboratory to pocket
> The lithium-ion cell was developed through the 1970s and 1980s by Stanley Whittingham, John Goodenough and Akira Yoshino, who shared the Nobel Prize in Chemistry in 2019. Sony put the first commercial cells on sale in 1991, for camcorders. The idea that made them safe enough to sell was to avoid lithium metal altogether and shuttle lithium ions between two host materials.

## Capacity, C-rate and internal resistance

Four numbers describe a cell for a designer.

- **Capacity** is the charge it can deliver, in ampere-hours: $1\ \text{Ah} = 3600\ \text{C}$.
- **Energy** is capacity times voltage, in watt-hours. A 3.0 Ah cell at a nominal 3.6 V stores $10.8\ \text{Wh}$.
- **C-rate** is current divided by capacity. For a 3.0 Ah cell, 1C is 3.0 A and empties it in one hour. 3C is 9.0 A and empties it in 20 minutes.
- **Internal resistance** $R_{int}$ lumps together the resistance of the electrolyte, electrodes and tabs, as in [[foundations/circuits]].

Under load the terminal voltage is the open-circuit voltage $V_{oc}$ minus the drop across the internal resistance:

$$V = V_{oc} - I\,R_{int}$$

The power lost inside the cell is $P_{heat} = I^2R_{int}$. It appears as heat, and it rises with the square of the current.

```figure
caption: Discharge curves for a 3.0 Ah cell with 30 mΩ internal resistance, modelled as open-circuit voltage minus IR. Higher current lowers the whole curve, so the cut-off is reached sooner and less energy is delivered.
<svg viewBox="0 0 720 370">
  <line x1="90" y1="310" x2="670" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="356" fill="#a9bfb2" font-size="15" text-anchor="middle">Charge delivered (Ah)</text>
  <text x="36" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 36 180)">Cell voltage (V)</text>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="90" y="330">0</text><text x="265" y="330">1.0</text><text x="440" y="330">2.0</text><text x="615" y="330">3.0</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="78" y="314">2.5</text><text x="78" y="242">3.0</text><text x="78" y="170">3.5</text><text x="78" y="98">4.0</text>
  </g>
  <line x1="90" y1="238" x2="670" y2="238" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="100" y="260" fill="#f0a173" font-size="14" font-weight="600">Cut-off, 3.0 V</text>
  <path d="M90 67 L143 84 L195 96 L248 108 L300 120 L353 132 L405 141 L458 151 L510 162 L536 168 L563 182 L578 190 L589 204 L603 236" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 78 L143 95 L195 106 L248 118 L300 130 L353 142 L405 152 L458 161 L510 173 L536 179 L563 192 L578 200 L589 215 L600 234" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 104 L143 121 L195 132 L248 144 L300 156 L353 168 L405 178 L458 187 L510 199 L536 205 L563 218 L578 226 L586 237" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="300" y="100" fill="#e4eeb2" font-size="14" font-weight="600">0.2C (0.6 A)</text>
  <text x="430" y="130" fill="#eef3e2" font-size="14" font-weight="600">1C (3 A)</text>
  <text x="250" y="182" fill="#f0a173" font-size="14" font-weight="600">3C (9 A): 0.27 V lower</text>
</svg>
```

Real cells lose a little more at high rates than this simple model shows, because lithium cannot diffuse through the electrode particles quickly enough, and they lose much more when cold, because every resistance in the cell rises.

**Packs.** Cells in series add their voltages. Cells in parallel add their capacities. A pack labelled $s$S$p$P has $s$ groups in series, each of $p$ cells in parallel:

$$V_{pack} = s\,V_{cell}, \qquad Q_{pack} = p\,Q_{cell}, \qquad R_{pack} = \frac{s}{p}\,R_{cell}$$

**Limits.** Charging above about 4.2 V per cell damages the positive electrode and the electrolyte. Discharging below about 2.5 V dissolves the copper foil. Charging fast, or below 0 °C, can plate metallic lithium on the graphite, which can grow through the separator. A battery management system watches every cell's voltage and temperature to keep it inside these limits. If a cell is heated above roughly 130 to 150 °C, by a short circuit, overcharge or a hot neighbour, the separator melts, the electrodes react directly and the cell heats itself further. This is **thermal runaway**.

### Worked example: a drone pack

A quadcopter draws an average of 18 A. Its pack is 4S2P, built from cells of 3.0 Ah, 3.6 V nominal, 30 mΩ and 46 g, with specific heat 950 J/(kg K) and surface area $4.19\times10^{-3}\ \text{m}^2$ each. Find **(a)** the pack voltage, capacity, energy and specific energy, **(b)** the C-rate and ideal flight time, **(c)** the voltage under load and the efficiency, and **(d)** the cell temperature at the end of the flight if each cell loses heat to 25 °C air with $h = 12\ \text{W/(m}^2\text{ K)}$.

**(a)** $V = 4 \times 3.6 = 14.4\ \text{V}$. $Q = 2 \times 3.0 = 6.0\ \text{Ah}$. Energy $= 14.4 \times 6.0 = 86.4\ \text{Wh}$. Mass of cells $= 8 \times 0.046 = 0.368\ \text{kg}$, so 235 Wh/kg.

**(b)** C-rate $= 18/6.0 = 3\text{C}$, with each cell carrying 9.0 A. Ideal flight time $= 6.0/18 = 0.333\ \text{h} = 20\ \text{min}$.

**(c)** $R_{pack} = \dfrac{4}{2} \times 0.030 = 0.060\ \Omega$. Sag $= 18 \times 0.060 = 1.08\ \text{V}$, so the pack delivers 13.3 V at nominal charge. Efficiency $= 13.32/14.4 = 92.5\%$. The other 7.5% is heat: $I^2R = 18^2 \times 0.060 = 19.4\ \text{W}$, or 2.43 W in each cell.

**(d)** This is the lumped heating problem from [[materials/heat-transfer]], with a heat source. Each cell obeys $mc\,\dfrac{dT}{dt} = P_{heat} - hA\,(T - T_\infty)$, whose solution rises towards a steady value:

$$T - T_\infty = \frac{P_{heat}}{hA}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{mc}{hA}$$

$$\frac{P_{heat}}{hA} = \frac{2.43}{12 \times 4.19\times10^{-3}} = 48.3\ \text{K}, \qquad \tau = \frac{0.046 \times 950}{12 \times 4.19\times10^{-3}} = 869\ \text{s}$$

After 20 min (1200 s): $T - T_\infty = 48.3 \times (1 - e^{-1200/869}) = 48.3 \times 0.749 = 36\ \text{K}$. The cells finish at about 61 °C.

That is at the upper limit most cell makers allow for discharge (about 60 °C), and cells in the middle of a tightly wrapped pack would be hotter. Moving to 4S3P cuts the current per cell to 6.0 A and the heat per cell to 1.08 W, less than half, for 50% more mass. A battery that "gets hot" is nearly always one that is being asked for too high a C-rate.

> [!real] When a pack overheats at 12 000 metres
> The Boeing 787 was the first airliner to use large lithium-ion batteries for its electrical system. In January 2013, within two weeks of each other, a battery burned in a parked aircraft at Boston and another failed in flight over Japan. In both, one cell went into thermal runaway and heated its neighbours until they followed. The worldwide fleet was grounded for about three months. The fix added insulation and spacing between the cells, so that one failing cell cannot heat the next, and enclosed the battery in a steel box vented to the outside of the aircraft.

## Corrosion: the cell you did not design

Corrosion is a galvanic cell that forms by itself on a metal surface. For steel in damp air, the two half-reactions are

$$\text{Fe} \rightarrow \text{Fe}^{2+} + 2e^- \quad\text{(anode)} \qquad\qquad \text{O}_2 + 2\text{H}_2\text{O} + 4e^- \rightarrow 4\text{OH}^- \quad\text{(cathode)}$$

The metal itself is the wire. The film of water is the electrolyte. The iron and hydroxide ions meet, and further reaction with oxygen turns them into hydrated iron oxide: rust.

```figure
caption: Corrosion under a drop of water. The centre of the drop is short of oxygen and becomes the anode, where iron dissolves. The edge, rich in oxygen, becomes the cathode. Electrons travel through the steel between them.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="360" y="32" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">Centre, little oxygen: anode. Fe → Fe²⁺ + 2e⁻</text>
  <text x="360" y="56" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Edge, plenty of oxygen: cathode. O₂ + 2H₂O + 4e⁻ → 4OH⁻</text>
  <path d="M150 240 C180 110 540 110 570 240 Z" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5"/>
  <rect x="50" y="240" width="620" height="100" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M332 240 Q360 264 388 240 Z" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
  <ellipse cx="250" cy="237" rx="24" ry="5" fill="#f0a173"/>
  <ellipse cx="470" cy="237" rx="24" ry="5" fill="#f0a173"/>
  <text x="250" y="222" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">rust</text>
  <text x="470" y="222" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">rust</text>
  <g fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round">
    <path d="M350 236 L322 204" marker-end="url(#i)"/>
    <path d="M370 236 L398 204" marker-end="url(#i)"/>
    <path class="flow" d="M340 262 C300 310 220 310 186 252" marker-end="url(#i)"/>
    <path class="flow" d="M380 262 C420 310 500 310 534 252" marker-end="url(#i)"/>
  </g>
  <text x="360" y="190" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Fe²⁺</text>
  <text x="360" y="150" fill="#a9bfb2" font-size="14" text-anchor="middle">Water drop</text>
  <text x="262" y="322" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">e⁻</text>
  <text x="458" y="322" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">e⁻</text>
  <text x="90" y="322" fill="#eef3e2" font-size="15" font-weight="600">Steel</text>
  <g stroke="#f0a173" stroke-width="3">
    <line x1="112" y1="128" x2="166" y2="212" marker-end="url(#o)"/>
    <line x1="608" y1="128" x2="554" y2="212" marker-end="url(#o)"/>
  </g>
  <text x="98" y="116" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">O₂</text>
  <text x="622" y="116" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">O₂</text>
</svg>
```

Three ideas explain most corrosion problems.

**Everything needed for a cell must be present.** Anode, cathode, electrolyte and an electron path. Remove any one and corrosion stops. Dry steel does not rust. Steel under oxygen-free water rusts very slowly.

**Dissimilar metals in contact form a cell.** The metal with the lower potential becomes the anode and corrodes faster than it would alone, while the other is protected. This is **galvanic corrosion**. In seawater the practical order, from most noble to most active, is roughly: graphite, titanium, stainless steel, copper alloys, steel, aluminium, zinc, magnesium. A small anode joined to a large cathode is the worst case, because all the cathode's current is concentrated on a small area. Steel rivets in a copper sheet vanish quickly. Copper rivets in a steel sheet last.

**Some metals protect themselves.** Aluminium, titanium and chromium are very reactive, yet they last, because they form a thin, dense, tightly bonded oxide film that seals the surface. This is **passivation**. Stainless steel is steel with at least about 10.5% chromium, enough to form such a film. Rust on plain steel is porous and flaky, so it protects nothing.

**How fast?** Corrosion is an anode reaction, so Faraday's law applies. If the anodic current density is $i$ (in A/m²), the mass lost per unit area per second is $iM/(nF)$. Dividing by the density $\rho$ gives the rate at which the surface retreats:

$$\text{penetration rate} = \frac{i\,M}{n\,F\,\rho}$$

### Worked example: how fast does steel corrode?

Measurements on a buried steel tank show a corrosion current density of 10 µA/cm². Iron has molar mass 55.85 g/mol and density 7870 kg/m³. Find the penetration rate in mm per year, and the time to lose 5 mm of wall.

Convert: $10\ \mu\text{A/cm}^2 = 10\times10^{-6}\ \text{A} \times 10^{4}\ \text{cm}^2/\text{m}^2 = 0.10\ \text{A/m}^2$.

$$\text{rate} = \frac{0.10 \times 0.05585}{2 \times 96\,485 \times 7870} = 3.68\times10^{-12}\ \text{m/s}$$

One year is $3.156\times10^{7}\ \text{s}$, so the rate is $1.16\times10^{-4}\ \text{m/year} = 0.116\ \text{mm/year}$.

Time to lose 5 mm: $5/0.116 = 43\ \text{years}$, if the attack is uniform. It rarely is. The same current concentrated in pits can perforate the wall many times faster, which is why corrosion engineers worry more about pitting than about average loss. A handy rule follows from the calculation: for steel, 1 µA/cm² is about 0.012 mm per year.

> [!real] The Statue of Liberty's hidden cell
> The statue is a skin of copper sheet, about 2.4 mm thick, hung on an iron framework. Its designers knew that copper touching iron in salty air makes a galvanic cell, and they separated the two with cloth soaked in shellac. Over a century the insulation broke down and soaked up water. The iron bars, as the anode, corroded and swelled, pulling rivets out through the copper. In the restoration completed in 1986 the iron bars were replaced with stainless steel, separated from the copper by a layer of PTFE.

## Protecting metals

Each method of protection removes one of the four parts of the corrosion cell, or reverses the current.

- **Barrier coatings.** Paint, powder coat, grease, enamel and plating keep the electrolyte away from the metal. They work until they are scratched.
- **Sacrificial protection.** Connect the steel to a more active metal, which becomes the anode and corrodes in its place. **Galvanising** coats steel with zinc. At a scratch the zinc still protects the exposed steel, which paint cannot do. Ships, pipelines and water heaters carry blocks of zinc, aluminium or magnesium for the same purpose.
- **Impressed current.** A power supply drives electrons into the structure from an inert anode, forcing the whole surface to be a cathode. Long pipelines and harbour piling use this, with the current adjusted to hold the steel at a protective potential.
- **Alloy choice.** Use a metal that passivates: stainless steel, aluminium, titanium. Anodising thickens aluminium's oxide film electrolytically.
- **Design.** Avoid joining dissimilar metals, or insulate them from each other with plastic washers and sleeves. Avoid crevices and pockets that hold water. Let water drain.

Both sacrificial and impressed-current methods are **cathodic protection**: they make the structure the cathode of a cell on purpose.

### Worked example: sizing sacrificial anodes for a boat

A steel hull has 30 m² of wetted surface. Experience shows that painted steel in seawater needs a protection current of about 20 mA/m². Zinc ($\text{Zn} \rightarrow \text{Zn}^{2+} + 2e^-$, 65.38 g/mol) delivers about 95% of its theoretical charge. What mass of zinc is consumed per year?

Current: $I = 30 \times 0.020 = 0.60\ \text{A}$.

Theoretical capacity of zinc, from Faraday's law:

$$\frac{nF}{M} = \frac{2 \times 96\,485}{65.38} = 2951\ \text{C/g} = 820\ \text{Ah/kg}$$

Usable capacity: $0.95 \times 820 = 779\ \text{Ah/kg}$.

Charge needed in a year: $0.60 \times 8760 = 5256\ \text{Ah}$.

$$m = \frac{5256}{779} = 6.7\ \text{kg per year}$$

The owner would fit perhaps 10 kg, in several blocks spread along the hull so that every part of the steel is within reach, and replace them when half consumed. If the paint is damaged the bare steel demands more current and the anodes waste away faster, which is a useful warning sign at the yearly inspection.

## Going deeper

### Voltage, heat and entropy

The Gibbs energy is related to the enthalpy $H$ and entropy $S$ by $\Delta G = \Delta H - T\Delta S$. Two voltages follow for any cell reaction:

$$E_{rev} = -\frac{\Delta G}{nF}, \qquad E_{tn} = -\frac{\Delta H}{nF}$$

$E_{rev}$ is the reversible voltage: what an ideal cell delivers, or the least an electrolyser needs. $E_{tn}$ is the **thermoneutral voltage**: the voltage at which the electrical energy equals the whole enthalpy change. The gap between them is the heat $T\Delta S$ that an ideal cell must exchange with its surroundings. Differentiating $\Delta G = -nFE$ with respect to temperature gives the temperature coefficient of a cell:

$$\frac{dE}{dT} = \frac{\Delta S}{nF}$$

For hydrogen and oxygen forming liquid water, $\Delta G^\circ = -237.1\ \text{kJ/mol}$ and $\Delta H^\circ = -285.8\ \text{kJ/mol}$ at 25 °C, with $n = 2$. So $E_{rev} = 1.23\ \text{V}$ and $E_{tn} = 1.48\ \text{V}$. A fuel cell can turn at most $237.1/285.8 = 83\%$ of the heat of combustion into electricity, a limit that has nothing to do with the Carnot limit on heat engines.

### Why real cells fall short: overpotential

The Nernst equation gives the voltage at zero current. To make a reaction go at a finite rate, the electrode must be pushed away from its equilibrium potential by an **overpotential** $\eta$. Three kinds add up.

- **Ohmic**: $IR$ drops in electrolyte, electrodes and contacts. Proportional to current.
- **Activation**: the extra push needed to transfer electrons across the electrode surface. At useful currents it follows the **Tafel equation**, $\eta = b\,\log_{10}(i/i_0)$, where $i$ is the current density, $i_0$ is the exchange current density (a measure of how fast the reaction is at equilibrium) and $b$ is typically 0.03 to 0.12 V per tenfold change in current. Catalysts work by raising $i_0$.
- **Concentration**: reactants cannot diffuse to the surface as fast as they are used, so the local concentration falls and, by the Nernst equation, so does the voltage.

A battery under load gives less than its open-circuit voltage by the sum of these, and an electrolyser needs more than its reversible voltage by the same sum. The simple model $V = V_{oc} - IR_{int}$ lumps all three into one resistance, which works well over a limited range of current. The same ideas govern corrosion: the corrosion rate is the current at which the anode and cathode overpotentials bring both reactions to a common potential.

### Worked example: an electrolyser for green hydrogen

An electrolyser splits water, $\text{H}_2\text{O} \rightarrow \text{H}_2 + \tfrac12\text{O}_2$, using 100 cells in series. Each cell runs at 1.90 V and a current density of 1.5 A/cm². The plant must make 1.0 kg of hydrogen per hour (molar mass 2.016 g/mol). Find **(a)** the current, **(b)** the electrical power and the energy used per kilogram, **(c)** the efficiency based on the heat of combustion of hydrogen, **(d)** the electrode area per cell, **(e)** the cooling needed, and **(f)** the water consumed.

**(a)** Hydrogen rate: $1000/2.016 = 496.0\ \text{mol/h} = 0.1378\ \text{mol/s}$. Each mole needs $n = 2$ moles of electrons, so the total current over all cells is

$$I_{total} = 0.1378 \times 2 \times 96\,485 = 26\,590\ \text{A}$$

The cells are in series, so each carries the same current and each makes one hundredth of the hydrogen: the stack current is $26\,590/100 = 266\ \text{A}$.

**(b)** Stack voltage $= 100 \times 1.90 = 190\ \text{V}$. Power $= 190 \times 266 = 50.5\ \text{kW}$. Making 1.0 kg takes one hour, so the energy use is 50.5 kWh/kg.

**(c)** The heat of combustion of hydrogen to liquid water is 285.8 kJ/mol, which is $285.8/2.016 = 141.8\ \text{MJ/kg} = 39.4\ \text{kWh/kg}$. Efficiency $= 39.4/50.5 = 78\%$. The same number comes from the voltages: $E_{tn}/V = 1.481/1.90 = 78\%$.

**(d)** Area per cell $= 266/1.5 = 177\ \text{cm}^2$, a square about 13 cm on a side.

**(e)** Energy supplied above the thermoneutral voltage becomes heat: $P_{heat} = I_{total} \times (1.90 - 1.481) = 26\,590 \times 0.419 = 11.1\ \text{kW}$. This must be removed by the circulating water, which is a heat exchanger problem from [[materials/heat-transfer]].

**(f)** Mass balance: one mole of water (18.02 g) per mole of hydrogen, so $18.02/2.016 = 8.94\ \text{kg}$ of water per kilogram of hydrogen.

*Judging the design.* Running at a lower current density would lower the overpotentials and raise the efficiency, but the same output would then need more cell area, and so more of the expensive catalyst and membrane. Every electrochemical plant, and every battery pack, is a compromise between efficiency and size set by this trade.

## Explore it

```lab
title: Battery pack designer
intro: Choose the pack layout and the load, and see the voltage, run time and heat.
var S = 4 | 1..14 step 1 | Cells in series |
var P = 2 | 1..10 step 1 | Cells in parallel |
var I = 18 | 1..120 step 1 | Load current | A
var Rc = 30 | 5..100 step 1 | Resistance of one cell | mΩ
var Ah = 3 | 1..5 step 0.1 | Capacity of one cell | Ah
out V = 3.6*S | Nominal pack voltage | V
out cap = P*Ah | Pack capacity | Ah
out En = V*cap | Stored energy | Wh
out C = I/cap | C-rate |
out Rp = S*Rc/P/1000 | Pack resistance | Ω
out Vl = V-I*Rp | Voltage under load | V
out heat = I^2*Rp/(S*P) | Heat in each cell | W
out t = cap/I*60 | Ideal run time | min
plot Vl vs I | Pack voltage under load against current
line cut = 3.0*S | Cut-off voltage
try: The starting values are the drone pack from the lesson. Predict the heat in each cell if you change to three cells in parallel, then check. Now go back to 2P and raise the current until the loaded voltage meets the cut-off line: this is the largest current the pack can supply at all, even when half charged. How does that limit change if the cells are cold and their resistance doubles? Explain why a pack that works in summer can shut down in winter.
```

## Formulas to know

- $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$ :: standard cell voltage from the two reduction potentials
- $\Delta G = -nFE$ :: the electrical work available from a cell reaction; positive voltage means the reaction runs by itself
- $m = \dfrac{ItM}{nF}$ :: Faraday's law: mass reacted at an electrode by current $I$ in time $t$
- $E = E^\circ - \dfrac{RT}{nF}\ln Q = E^\circ - \dfrac{0.0592}{n}\log_{10}Q$ :: Nernst equation, with the second form valid at 25 °C
- $\ln K = \dfrac{nFE^\circ}{RT}$ :: equilibrium constant from the standard cell voltage
- $V = V_{oc} - IR_{int}, \quad P_{heat} = I^{2}R_{int}$ :: terminal voltage and internal heating of a cell under load
- $V_{pack} = sV_{cell}, \quad Q_{pack} = pQ_{cell}, \quad R_{pack} = \dfrac spR_{cell}$ :: voltage, capacity and resistance of an $s$S$p$P pack
- $\text{C-rate} = \dfrac{I}{Q}$ :: current as a multiple of capacity; run time in hours is its reciprocal
- $\text{penetration rate} = \dfrac{iM}{nF\rho}$ :: corrosion rate from the anodic current density
- $E_{rev} = -\dfrac{\Delta G}{nF}, \quad E_{tn} = -\dfrac{\Delta H}{nF}$ :: reversible and thermoneutral voltages of a cell reaction

## Watch out

- Oxidation is always at the anode, but the anode's sign changes. It is negative in a discharging cell and positive in an electrolysis cell.
- Do not multiply an electrode potential by the number of electrons when combining half-reactions. Potentials are per unit charge. The number of electrons enters only through $\Delta G = -nFE$ and the Nernst equation.
- Capacity in Ah is not energy. Two packs of 5 Ah can store very different energies if their voltages differ. Compare watt-hours.
- Cells in parallel do not raise the voltage, and cells in series do not raise the capacity in Ah. Both raise the energy.
- Heat in a cell goes with the square of the current. Doubling the current gives four times the heat, and in half the run time.
- A metal that is more reactive on the table is not always the one that corrodes fastest. Aluminium and stainless steel are protected by their oxide films, until something such as chloride breaks the film.
- Joining a small piece of active metal to a large area of noble metal is the worst galvanic arrangement. Make the fasteners more noble than the sheet, not less.
- Convert current density carefully: $1\ \mu\text{A/cm}^2 = 0.01\ \text{A/m}^2$.

## Check yourself

1. [mcq] In any electrochemical cell, the anode is the electrode where
   - ( ) reduction takes place
   - (x) oxidation takes place
   - ( ) positive ions are always deposited
   - ( ) the potential is always positive
   > The anode is defined by oxidation: it releases electrons to the external circuit. Its sign depends on whether the cell is discharging or being driven.
2. [mcq] In a Daniell cell the salt bridge is removed. What happens?
   - ( ) The voltage doubles
   - ( ) The current reverses
   - (x) The current stops, because charge can no longer be balanced in the two solutions
   - ( ) Nothing changes
   > Ions must move between the half-cells to balance the electrons moving through the wire. Without that path the circuit is open.
3. [mcq] Which pair of metals, used as the two electrodes of a cell with suitable solutions, gives the highest standard voltage?
   - ( ) Zinc and iron
   - ( ) Iron and copper
   - ( ) Zinc and copper
   - (x) Magnesium and silver
   > The voltage is the difference of the two potentials. Magnesium (−2.37 V) and silver (+0.80 V) differ by 3.17 V, far more than the others.
4. [mcq] The same current is passed for the same time through solutions of silver nitrate ($\text{Ag}^+$) and copper sulfate ($\text{Cu}^{2+}$). Compared with the moles of copper deposited, the moles of silver deposited are
   - ( ) the same
   - (x) twice as many
   - ( ) half as many
   - ( ) four times as many
   > The same charge passes through each. Silver needs one electron per atom and copper two, so twice as many silver atoms are deposited.
5. [mcq] A pack is rebuilt from 4S1P to 4S2P using the same type of cell, and the load current is unchanged. The heat generated in each cell
   - ( ) is unchanged
   - ( ) halves
   - (x) falls to one quarter
   - ( ) doubles
   > Each cell now carries half the current, and heat per cell is $I^2R$, so it falls by a factor of four.
6. [mcq] Why is lithium such a good basis for a battery?
   - ( ) It is the most abundant metal
   - ( ) It does not react with water
   - (x) It has the most negative electrode potential and a very low molar mass
   - ( ) It has the highest density of any metal
   > A very negative potential gives a high cell voltage, and a low molar mass gives many electrons per gram. Lithium is in fact very reactive with water, which is why the electrolyte is organic.
7. [mcq] A steel bolt is used to fasten a large copper plate on a boat. What is most likely to happen?
   - ( ) The copper plate corrodes rapidly
   - (x) The steel bolt corrodes rapidly
   - ( ) Neither corrodes, because they protect each other
   - ( ) Both corrode at the same rate as they would alone
   > Steel is the more active metal, so it is the anode. The large copper area supplies a large cathode current, all concentrated on the small bolt.
8. [mcq] Galvanised steel continues to resist rust even where the zinc coating is scratched through, because
   - ( ) zinc oxide is harder than steel
   - ( ) the scratch heals with fresh zinc from the air
   - (x) the surrounding zinc acts as a sacrificial anode and makes the exposed steel a cathode
   - ( ) steel does not corrode in the presence of any other metal
   > Zinc is more active than iron, so it corrodes in preference and supplies electrons to the bare steel, which is therefore protected.
9. [num] Find the standard voltage of a cell made from a zinc electrode ($E^\circ = -0.76\ \text{V}$) and a silver electrode ($E^\circ = +0.80\ \text{V}$). Answer in volts.
   = 1.56 ± 0.01 V | calc: 0.80-(-0.76)
   > Silver has the higher potential and is the cathode. $E^\circ_{cell} = 0.80 - (-0.76) = 1.56\ \text{V}$.
10. [num] For the zinc-silver cell above, the reaction $\text{Zn} + 2\text{Ag}^+ \rightarrow \text{Zn}^{2+} + 2\text{Ag}$ transfers two electrons. Find $\Delta G^\circ$ in kJ/mol. Give the sign. Take $F = 96\,485\ \text{C/mol}$.
   = -301 ± 3 kJ/mol | calc: -2*96485*1.56/1000
   > $\Delta G^\circ = -nFE^\circ = -2 \times 96\,485 \times 1.56 = -301\,000\ \text{J/mol}$.
11. [num] An aluminium smelting cell runs at 300 kA. The reaction is $\text{Al}^{3+} + 3e^- \rightarrow \text{Al}$ and the molar mass of aluminium is 26.98 g/mol. Assuming every electron makes aluminium, find the mass produced per hour in kg.
   = 100.7 ± 1 kg | calc: 300000*3600*26.98/(3*96485)/1000
   > $m = \dfrac{ItM}{nF} = \dfrac{3.0\times10^{5} \times 3600 \times 26.98}{3 \times 96\,485} = 1.007\times10^{5}\ \text{g} = 100.7\ \text{kg}$.
12. [num] A small electrolyser passes 50 A through one cell for 2.0 hours. Hydrogen needs two electrons per molecule and has molar mass 2.016 g/mol. Find the mass of hydrogen produced in grams.
   = 3.76 ± 0.04 g | calc: 50*7200/(2*96485)*2.016
   > Charge $= 50 \times 7200 = 3.6\times10^{5}\ \text{C}$. Moles of hydrogen $= 3.6\times10^{5}/(2 \times 96\,485) = 1.866$. Mass $= 1.866 \times 2.016 = 3.76\ \text{g}$.
13. [num] Find the potential of a copper electrode ($E^\circ = +0.34\ \text{V}$) in a solution containing $1.0\times10^{-3}\ \text{mol/L}$ of $\text{Cu}^{2+}$ at 25 °C. Answer in volts.
   = 0.251 ± 0.003 V | calc: 0.34-0.0592/2*3
   > For $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$, $Q = 1/[\text{Cu}^{2+}] = 1000$. $E = 0.34 - \dfrac{0.0592}{2}\log_{10}1000 = 0.34 - 0.089 = 0.251\ \text{V}$.
14. [num] A concentration cell has two copper electrodes, one in 1.0 mol/L and one in 0.010 mol/L copper sulfate, at 25 °C. Find its voltage in mV.
   = 59.2 ± 0.6 mV | calc: 0.0592/2*log(100)*1000
   > $E^\circ = 0$ because the electrodes are identical. The reaction moves copper ions from the concentrated side to the dilute side, with $Q = 0.010/1.0$ and $n = 2$. $E = 0 - \dfrac{0.0592}{2}\log_{10}(0.010) = 0.0592\ \text{V}$.
15. [num] Lithium iron phosphate, $\text{LiFePO}_4$, has molar mass 157.76 g/mol and cycles one lithium per formula unit. Find its theoretical capacity in mAh/g.
   = 169.9 ± 1.5 mAh/g | calc: 96485/3.6/157.76
   > One mole of electrons is $96\,485/3.6 = 26\,800\ \text{mAh}$. Per gram: $26\,800/157.76 = 169.9\ \text{mAh/g}$.
16. [num] An e-bike pack is 10S4P, built from cells of 3.6 V and 2.5 Ah. Find the energy stored in Wh.
   = 360 ± 2 Wh | calc: 10*3.6*4*2.5
   > Voltage $= 10 \times 3.6 = 36\ \text{V}$. Capacity $= 4 \times 2.5 = 10\ \text{Ah}$. Energy $= 36 \times 10 = 360\ \text{Wh}$.
17. [num] A 5.0 Ah pack supplies 35 A. Ignoring losses, how many minutes does it last?
   = 8.57 ± 0.1 min | calc: 5/35*60
   > The C-rate is $35/5.0 = 7\text{C}$, so the run time is $1/7$ of an hour $= 8.57\ \text{min}$.
18. [num] A pack reads 12.6 V with no load and 11.4 V while supplying 20 A. Find its internal resistance in mΩ.
   = 60 ± 1 mΩ | calc: (12.6-11.4)/20*1000
   > $R_{int} = \dfrac{V_{oc} - V}{I} = \dfrac{1.2}{20} = 0.060\ \Omega = 60\ \text{m}\Omega$.
19. [num] A galvanised coating corrodes with a current density of 5.0 µA/cm². Zinc has molar mass 65.38 g/mol, $n = 2$ and density 7140 kg/m³. Find the rate at which the coating thins, in µm per year. Take one year as $3.156\times10^{7}\ \text{s}$.
   = 74.9 ± 1 µm/year | calc: 0.05*0.06538/(2*96485*7140)*3.156e7*1e6
   > $i = 0.050\ \text{A/m}^2$. Rate $= \dfrac{0.050 \times 0.06538}{2 \times 96\,485 \times 7140} = 2.37\times10^{-12}\ \text{m/s}$, which is $7.49\times10^{-5}\ \text{m/year} = 74.9\ \mu\text{m/year}$. A typical 85 µm coating would last little more than a year at this rate, which is a severe environment. In ordinary outdoor air the current density is much lower.
20. [num] A steel jetty pile has 12 m² of surface in seawater and needs a protection current of 15 mA/m². Zinc anodes deliver 780 Ah/kg. What mass of zinc, in kg, is needed for 3.0 years?
   = 6.06 ± 0.08 kg | calc: 0.015*12*3*8760/780
   > Current $= 12 \times 0.015 = 0.18\ \text{A}$. Charge $= 0.18 \times 3.0 \times 8760 = 4730\ \text{Ah}$. Mass $= 4730/780 = 6.06\ \text{kg}$.
21. [num] A steel pipe has a wall 6.0 mm thick, of which 3.0 mm is a corrosion allowance. The corrosion current density is 20 µA/cm². For iron, $M = 55.85\ \text{g/mol}$, $n = 2$ and $\rho = 7870\ \text{kg/m}^3$. How many years until the allowance is used up, assuming uniform attack? Take one year as $3.156\times10^{7}\ \text{s}$.
   = 12.9 ± 0.2 years | calc: 0.003/(0.2*0.05585/(2*96485*7870)*3.156e7)
   > $i = 0.20\ \text{A/m}^2$. Rate $= \dfrac{0.20 \times 0.05585}{2 \times 96\,485 \times 7870} = 7.36\times10^{-12}\ \text{m/s} = 0.232\ \text{mm/year}$. Life $= 3.0/0.232 = 12.9\ \text{years}$.
22. [num] A cell of mass 70 g and specific heat 950 J/(kg K) has an internal resistance of 20 mΩ. It is discharged at 12 A for 10 minutes inside a tightly insulated pack, so that no heat escapes. Find its temperature rise in K.
   = 26.0 ± 0.3 K | calc: 12^2*0.02*600/(0.07*950)
   > Heat rate $= I^2R = 144 \times 0.020 = 2.88\ \text{W}$. Energy in 600 s $= 1728\ \text{J}$. $\Delta T = \dfrac{1728}{0.070 \times 950} = 26.0\ \text{K}$. Starting from 30 °C the cell would reach 56 °C, close to its limit, after one discharge.
23. [num] For the reaction $\text{Fe} + \text{Cu}^{2+} \rightarrow \text{Fe}^{2+} + \text{Cu}$, use $E^\circ = -0.44\ \text{V}$ for iron and $+0.34\ \text{V}$ for copper to find $\log_{10}K$ at 25 °C.
   = 26.4 ± 0.2 | calc: 2*(0.34+0.44)/0.0592
   > $E^\circ_{cell} = 0.34 - (-0.44) = 0.78\ \text{V}$ with $n = 2$. $\log_{10}K = \dfrac{nE^\circ}{0.0592} = \dfrac{1.56}{0.0592} = 26.4$. An iron nail in copper sulfate solution is coated with copper, and the reaction goes essentially to completion.
24. [num] An electrolyser cell runs at 1.80 V. Hydrogen needs two electrons per molecule and has molar mass 2.016 g/mol. Find the electrical energy used per kilogram of hydrogen, in kWh.
   = 47.9 ± 0.5 kWh | calc: 2*96485*1.8/0.002016/3.6e6
   > Charge per kilogram $= \dfrac{1000}{2.016} \times 2 \times 96\,485 = 9.572\times10^{7}\ \text{C}$. Energy $= 9.572\times10^{7} \times 1.80 = 1.723\times10^{8}\ \text{J} = 47.9\ \text{kWh}$. Compared with the 39.4 kWh/kg heat of combustion, the efficiency is 82%.
25. [open] Derive the Nernst equation from $\Delta G = \Delta G^\circ + RT\ln Q$ and $\Delta G = -nFE$. Then use it to explain why the voltage of a cell stays nearly constant for most of its discharge and collapses at the end.
   > Mark scheme: substitute $-nFE = -nFE^\circ + RT\ln Q$ and divide by $-nF$ to get $E = E^\circ - (RT/nF)\ln Q$; at 25 °C this is $E^\circ - (0.0592/n)\log_{10}Q$; the dependence on composition is logarithmic, so a tenfold change in $Q$ shifts $E$ by only $59/n$ mV, and over most of the discharge $Q$ changes by modest factors; near the end a reactant concentration approaches zero, $Q$ grows without limit and $\log Q$ rises steeply, so $E$ falls rapidly; at $E = 0$ the reaction is at equilibrium with $Q = K$; a good answer notes that under load the fall is hastened by concentration overpotential and rising internal resistance.
26. [open] A student builds a 3S1P pack of 2.0 Ah cells for a robot that draws 20 A when climbing. The pack gets too hot to touch and the robot resets when the motors start. Explain both symptoms with equations and propose a better pack, giving reasons.
   > Mark scheme: C-rate is $20/2.0 = 10\text{C}$, far too high for ordinary cells; heat per cell $I^2R$ (for example $400 \times 0.03 = 12\ \text{W}$) raises temperature quickly because the cell's thermal mass is small and cooling is poor; voltage sag $IR_{pack}$ (for example $20 \times 0.09 = 1.8\ \text{V}$) drops the supply below the controller's minimum at start-up when current peaks, causing resets; improvements: more cells in parallel (3S3P cuts current per cell to a third and heat per cell to a ninth, pack resistance to a third), or high-rate cells with lower internal resistance, shorter and thicker wiring, a capacitor or separate regulated supply for the controller, air flow or spacing for cooling; check that the result stays within the makers' current and temperature limits; note that cold conditions make both problems worse.
27. [open] An aluminium bike frame has a steel bottom-bracket shell and stainless steel bolts, and is ridden on salted winter roads. Identify where galvanic corrosion is likely, which metal suffers at each joint, and three practical ways to prevent it.
   > Mark scheme: salt water is a good electrolyte; aluminium is more active than both steel and stainless steel, so the aluminium around the bolts and the bottom-bracket shell is the anode and corrodes (white powdery product, seized threads); the large aluminium area compared with small fasteners makes the attack less concentrated than the reverse case, but crevices hold salt water and break the passive film; prevention: isolate dissimilar metals with grease, anti-seize compound, plastic or coated washers and sleeves; keep water out with paint, sealant and drain holes; anodise or paint the aluminium, and wash off salt; choose fasteners close to aluminium in the galvanic series or coated ones; inspect and re-grease regularly.

## Key terms

- **Oxidation**: loss of electrons by a species, which happens at the anode.
- **Reduction**: gain of electrons by a species, which happens at the cathode.
- **Electrolyte**: a medium that conducts ions but not electrons, completing the circuit inside a cell.
- **Standard electrode potential**: the potential of a half-reaction, written as a reduction, against the hydrogen electrode under standard conditions.
- **Faraday constant**: the charge of one mole of electrons, 96 485 C/mol.
- **Nernst equation**: the relation that corrects a cell voltage for the actual concentrations of reactants and products.
- **Intercalation**: the reversible insertion of ions into spaces in a host crystal, as lithium into graphite.
- **Capacity**: the charge a cell can deliver, in ampere-hours.
- **C-rate**: discharge or charge current divided by capacity.
- **Internal resistance**: the effective resistance inside a cell that causes voltage sag and heating under load.
- **Thermal runaway**: self-accelerating heating of a cell once internal reactions release heat faster than it can escape.
- **Galvanic corrosion**: accelerated corrosion of the more active of two dissimilar metals in electrical contact in an electrolyte.
- **Passivation**: the formation of a thin, protective oxide film that slows corrosion.
- **Cathodic protection**: preventing corrosion by making a structure the cathode, using a sacrificial anode or an impressed current.
- **Overpotential**: the extra voltage beyond the equilibrium value needed to drive an electrode reaction at a finite rate.
