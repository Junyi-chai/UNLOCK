---
id: heat-transfer
title: Heat transfer: conduction, convection, radiation and the devices that use them
stage: Chemical engineering
minutes: 85
summary: Calculate how fast heat flows through walls, into fluids and across space, and use thermal resistance, fins, the lumped cooling model and the log-mean temperature difference to design real equipment.
real: How a ceramic tile can glow orange and still be picked up by its corners
keywords: heat transfer, conduction, convection, radiation, thermal conductivity, fourier's law, insulation, r-value, u-value, thermal resistance, heat loss, newton's law of cooling, heat transfer coefficient, stefan-boltzmann, emissivity, fin, heat sink, cooling time, time constant, biot number, heat exchanger, lmtd, counterflow, radiator, how thick should the insulation be, how long will it take to cool, why is my motor overheating, battery gets hot, my heat sink is too small, how to keep ice frozen, how hot does the outside of a kiln get, solar cooker temperature, cooling fan, thermal paste
builds: insulated box, cool box, kiln, forge, solar cooker, heat sink, battery pack, 3d printer hot end, rocket stove, solar water heater, incubator, pc cooling loop, greenhouse, still, heat exchanger
prereq: balances
---

## First look

The energy balances in [[materials/balances]] told you how much heat a process needs or releases. They did not tell you how big the equipment must be to move that heat, or how long it takes. A boiler needs 374 kW: how many square metres of tube is that? A cool box gains heat through its walls: how many hours will the ice last? A motor driver dissipates 5 W: will it cook itself? These are questions about rates, and rates are the subject of heat transfer.

Heat moves in three ways. **Conduction** passes it through matter from atom to atom. **Convection** carries it away in a moving fluid. **Radiation** sends it across empty space as electromagnetic waves. In this lesson you will learn the law for each, then combine them using one powerful idea, thermal resistance, which turns a heat-flow problem into a circuit problem. You will derive the equations for fins, for objects cooling over time and for heat exchangers, and use them to size an insulated box, a heat sink, a quench and a kiln wall.

## Conduction and Fourier's law

In a solid, heat is passed along by vibrating atoms and, in metals, by free electrons. Experiments show that the rate of heat flow $q$ (in watts) through a slab is proportional to its area $A$ and to the temperature gradient. This is **Fourier's law**:

$$q = -kA\,\frac{dT}{dx}$$

$k$ is the **thermal conductivity** of the material, in W/(m K). The minus sign says heat flows down the temperature gradient, from hot to cold. The heat flow per unit area, $q'' = q/A$, is the **heat flux** in W/m².

Consider a flat wall of thickness $L$ at steady state, with faces at $T_1$ and $T_2$. Nothing accumulates, so the same $q$ crosses every plane in the wall. If $k$ is constant, $dT/dx$ must be constant too: the temperature falls in a straight line. Then $dT/dx = (T_2 - T_1)/L$ and

$$q = \frac{kA\,(T_1 - T_2)}{L}$$

| Material | $k$ (W/(m K)), about | Material | $k$ (W/(m K)), about |
|---|---|---|---|
| Copper | 400 | Water | 0.60 |
| Aluminium | 237 | Plastics (PLA, ABS, nylon) | 0.2 |
| Carbon steel | 50 | Wood | 0.13 |
| Stainless steel | 15 | Mineral wool, glass fibre | 0.04 |
| Concrete | 1.4 | Polystyrene foam | 0.035 |
| Glass | 1.0 | Still air | 0.026 |
| Brick | 0.7 | Silica aerogel | 0.015 |

The range is more than ten thousand to one. Metals conduct well because their free electrons carry heat as well as charge, the same electron sea you met in [[materials/structure-bonding]]. Insulating materials are nearly all the same thing: still air, trapped in fibres or bubbles small enough to stop it circulating. No ordinary solid insulation can beat the conductivity of air itself.

### Worked example: heat loss through a brick wall

A solid brick wall is 215 mm thick and has an area of 12 m². Its inner surface is at 18 °C and its outer surface at 4 °C. Take $k = 0.7\ \text{W/(m K)}$. Find the heat flow.

$$q = \frac{kA\,(T_1 - T_2)}{L} = \frac{0.7 \times 12 \times (18 - 4)}{0.215} = 547\ \text{W}$$

One wall of one room loses as much as a small electric heater supplies. Over a day that is $0.547\ \text{kW} \times 24\ \text{h} = 13\ \text{kWh}$. Replacing the brick with the same thickness of mineral wool ($k = 0.04$) would cut the loss by a factor of $0.7/0.04 = 17.5$, to 31 W.

## Thermal resistance: turning heat flow into a circuit

Rewrite the wall equation as

$$q = \frac{T_1 - T_2}{R}, \qquad R_{cond} = \frac{L}{kA}$$

This has the form of Ohm's law from [[foundations/circuits]]: a flow equals a driving difference divided by a resistance. Temperature difference plays the part of voltage, heat flow the part of current, and $R$ is the **thermal resistance** in K/W. The analogy is exact, so everything you know about resistors applies. Layers that the heat must cross one after another are in series, and their resistances add. Paths side by side are in parallel.

At a surface in contact with a fluid, the heat flow is described by a **heat transfer coefficient** $h$ (explained in the next section): $q = hA\,(T_s - T_\infty)$, where $T_s$ is the surface temperature and $T_\infty$ the temperature of the fluid far away. That is a resistance too:

$$R_{conv} = \frac{1}{hA}$$

So for a wall of several layers between two fluids,

$$q = \frac{T_{\infty,1} - T_{\infty,2}}{R_{total}}, \qquad R_{total} = \frac{1}{h_1A} + \sum_j\frac{L_j}{k_jA} + \frac{1}{h_2A}$$

Engineers often quote the result as an **overall heat transfer coefficient** $U$, defined by $q = UA\,\Delta T$, so that $U = 1/(R_{total}A)$. In buildings this is the U-value. Once $q$ is known, the temperature at any interface follows by working along the chain: the temperature drop across each resistance is $qR$.

```figure
caption: The wall of the cool box in the worked example. Temperature drops across each resistance in proportion to its size, so most of the 30 K falls across the foam.
<svg viewBox="0 0 720 410">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="290" y="40" width="140" height="270" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="360" y="64" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Foam, 30 mm</text>
  <path d="M100 290 L230 290 C268 290 282 276 290 254 L430 98 C438 86 452 80 490 80 L620 80" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="290" cy="254" r="5" fill="#e4eeb2"/><circle cx="430" cy="98" r="5" fill="#e4eeb2"/>
  <text x="100" y="274" fill="#eef3e2" font-size="15" font-weight="600">Inside air, 0 °C</text>
  <text x="620" y="64" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Outside air, 30 °C</text>
  <text x="278" y="240" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">5.2 °C</text>
  <text x="444" y="120" fill="#e4eeb2" font-size="14" font-weight="600">27.4 °C</text>
  <line x1="610" y1="190" x2="480" y2="190" stroke="#f0a173" stroke-width="4" marker-end="url(#a)"/>
  <text x="545" y="174" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Heat flow q</text>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M100 350 L150 350 L158 338 L172 362 L186 338 L200 362 L214 338 L228 362 L236 350 L290 350"/>
    <path d="M290 350 L315 350 L323 338 L337 362 L351 338 L365 362 L379 338 L393 362 L401 350 L430 350"/>
    <path d="M430 350 L484 350 L492 338 L506 362 L520 338 L534 362 L548 338 L562 362 L570 350 L620 350"/>
  </g>
  <g fill="#e4eeb2">
    <circle cx="100" cy="350" r="5"/><circle cx="290" cy="350" r="5"/><circle cx="430" cy="350" r="5"/><circle cx="620" cy="350" r="5"/>
  </g>
  <g fill="#a9bfb2" font-size="14" text-anchor="middle">
    <text x="193" y="392">inside film, 1/(hA)</text>
    <text x="360" y="392">foam, L/(kA)</text>
    <text x="527" y="392">outside film, 1/(hA)</text>
  </g>
</svg>
```

### Worked example: how long will the ice last?

A cool box has inside dimensions 0.40 m by 0.30 m by 0.30 m and walls of 30 mm polystyrene foam ($k = 0.035\ \text{W/(m K)}$). The air inside is at 0 °C and outside at 30 °C. The film coefficients are $5\ \text{W/(m}^2\text{ K)}$ inside and $10\ \text{W/(m}^2\text{ K)}$ outside. Find the heat gain, the surface temperatures, and how long 2.0 kg of ice lasts (latent heat of fusion 334 kJ/kg). Then repeat with 60 mm of foam.

Area: $A = 2 \times (0.40 \times 0.30 + 0.40 \times 0.30 + 0.30 \times 0.30) = 0.66\ \text{m}^2$.

Resistance of one square metre (three resistances in series):

$$R'' = \frac{1}{5} + \frac{0.030}{0.035} + \frac{1}{10} = 0.200 + 0.857 + 0.100 = 1.157\ \text{m}^2\text{ K/W}$$

Heat flux and heat flow:

$$q'' = \frac{30}{1.157} = 25.9\ \text{W/m}^2, \qquad q = 25.9 \times 0.66 = 17.1\ \text{W}$$

Surface temperatures: inside $0 + 25.9 \times 0.200 = 5.2\ ^\circ\text{C}$, outside $30 - 25.9 \times 0.100 = 27.4\ ^\circ\text{C}$.

Ice life: $t = \dfrac{2.0 \times 334\,000}{17.1} = 3.9\times10^{4}\ \text{s} = 10.8\ \text{h}$.

With 60 mm of foam, $R'' = 0.200 + 1.714 + 0.100 = 2.014\ \text{m}^2\text{ K/W}$, so $q = 0.66 \times 30/2.014 = 9.8\ \text{W}$ and the ice lasts 18.9 h. Doubling the foam did not double the life, because the two air films were already providing a quarter of the resistance and they have not changed. (The estimate uses the inside area throughout. The real box does slightly worse, because heat also enters through the thicker corners and the lid seal.)

A single pane of window glass shows the same effect in the opposite extreme. For 4 mm glass with films of 8 and 25 W/(m² K), $R'' = 0.125 + 0.004 + 0.040 = 0.169\ \text{m}^2\text{ K/W}$. The glass supplies only 2% of the resistance. Thicker glass would do almost nothing. A second pane with a trapped layer of gas adds a large new resistance and roughly halves the loss.

> [!real] The vacuum flask attacks all three modes
> James Dewar invented the vacuum flask in 1892 to store liquefied gases. It is a bottle with a double wall. The space between the walls is pumped out, so there is almost no gas to conduct or convect. The facing glass surfaces are silvered, which gives them a very low emissivity and cuts radiation to a few percent of what bare glass would exchange. What is left is conduction along the thin glass neck and through the stopper. Every good insulation system follows the same recipe: identify each path for heat and add resistance to the one that carries most.

### Cylinders: pipes and their insulation

For a pipe wall or a layer of pipe insulation, the area that the heat crosses grows with radius. Apply Fourier's law at radius $r$, where the area is $2\pi rL$ for a pipe of length $L$:

$$q = -k\,(2\pi rL)\,\frac{dT}{dr}$$

At steady state $q$ is the same at every radius. Separate the variables and integrate from the inner radius $r_1$ (at $T_1$) to the outer radius $r_2$ (at $T_2$):

$$q\int_{r_1}^{r_2}\frac{dr}{r} = -2\pi kL\int_{T_1}^{T_2}dT \quad\Rightarrow\quad q = \frac{2\pi kL\,(T_1 - T_2)}{\ln(r_2/r_1)}, \qquad R_{cyl} = \frac{\ln(r_2/r_1)}{2\pi kL}$$

## Convection

A fluid flowing over a surface carries heat away far faster than conduction through still fluid could. Right at the surface the fluid is stationary, and heat must conduct across a thin, slow-moving **boundary layer** before the flow sweeps it away. All the detail of the flow is packed into one number, the heat transfer coefficient $h$, defined by **Newton's law of cooling**:

$$q = hA\,(T_s - T_\infty)$$

If the boundary layer were a stagnant film of thickness $\delta$ and conductivity $k_f$, comparing with Fourier's law would give $h = k_f/\delta$. Anything that thins the boundary layer raises $h$: higher speed, turbulence, a fluid with higher conductivity. In **natural convection** the flow is driven only by buoyancy, as warm fluid rises. In **forced convection** a fan or pump drives it.

| Situation | $h$ (W/(m² K)), about |
|---|---|
| Natural convection in air | 2 to 25 |
| Forced convection in air | 25 to 250 |
| Forced convection in water | 500 to 10 000 |
| Boiling water | 2500 to 100 000 |

Values of $h$ come from experiments, organised with dimensionless groups as in [[foundations/units]]. The **Nusselt number** $Nu = hD/k_f$ compares the actual heat transfer with pure conduction across a length $D$. For turbulent flow inside a pipe of diameter $D$, a widely used fit to the data is the Dittus-Boelter equation, $Nu = 0.023\,Re^{0.8}Pr^{0.4}$, where $Re$ is the Reynolds number and $Pr$ the Prandtl number, a property of the fluid (about 7 for water at room temperature and 0.7 for air). Water at 1 m/s in a 20 mm pipe has $Re = 20\,000$, so $Nu = 0.023 \times 20\,000^{0.8} \times 7^{0.4} = 138$ and $h = 138 \times 0.60/0.020 = 4100\ \text{W/(m}^2\text{ K)}$. The exponent 0.8 means that doubling the flow speed raises $h$ by 74%, at the price of roughly four times the pressure drop.

> [!real] Why a processor needs paste, fins and a fan
> A desktop processor can release more than 100 W from a chip a few square centimetres in area. Even with a fan, air gives $h$ of perhaps 50 W/(m² K), so a bare chip surface of 10 cm² at 60 K above the air could shed only $50 \times 0.001 \times 60 = 3\ \text{W}$. The heat sink solves this by spreading the heat through aluminium or copper into fins with a hundred times the area. Thermal paste fills the microscopic air gaps between chip and heat sink, which would otherwise be a large resistance in series. Each part attacks a different resistance in the chain.

## Radiation

Every surface above absolute zero emits electromagnetic radiation, and needs no material to carry it. The power emitted rises with the fourth power of absolute temperature. For a real surface of area $A$ at absolute temperature $T$, the **Stefan-Boltzmann law** gives

$$q_{emit} = \varepsilon\,\sigma A\,T^{4}$$

where $\sigma = 5.67\times10^{-8}\ \text{W/(m}^2\text{ K}^4)$ and $\varepsilon$ is the **emissivity**, between 0 and 1. A perfect emitter ($\varepsilon = 1$) is called a black body. Most paints of any colour, skin, brick, wood and oxidised metals have $\varepsilon$ of about 0.85 to 0.95 at ordinary temperatures. Polished metals are the exception, at about 0.03 to 0.1. A surface also absorbs radiation from its surroundings, and a good emitter is an equally good absorber at the same wavelengths. For a small object in large surroundings at absolute temperature $T_{sur}$, the net heat flow is

$$q_{rad} = \varepsilon\,\sigma A\left(T_s^{4} - T_{sur}^{4}\right)$$

To fit radiation into a resistance network, factorise the difference of fourth powers:

$$T_s^{4} - T_{sur}^{4} = (T_s^{2} + T_{sur}^{2})(T_s + T_{sur})(T_s - T_{sur})$$

so that $q_{rad} = h_rA\,(T_s - T_{sur})$ with a **radiation coefficient**

$$h_r = \varepsilon\,\sigma\,(T_s^{2} + T_{sur}^{2})(T_s + T_{sur})$$

Radiation and convection leave the same surface side by side, so they act in parallel and their coefficients add. Near room temperature $h_r$ is about 5 to 6 W/(m² K) for a surface with high emissivity, as large as natural convection. Radiation is never negligible for an object cooling in still air.

### Worked example: a wood stove

The steel body of a stove has a surface area of 1.5 m² at 250 °C and an emissivity of 0.9. The room and its air are at 20 °C, and the natural convection coefficient is $8\ \text{W/(m}^2\text{ K)}$. Find the heat output by each mode.

Radiation, with temperatures in kelvin ($T_s = 523\ \text{K}$, $T_{sur} = 293\ \text{K}$):

$$q_{rad} = 0.9 \times 5.67\times10^{-8} \times 1.5 \times (523^{4} - 293^{4}) = 7.65\times10^{-8} \times 6.745\times10^{10} = 5160\ \text{W}$$

Convection: $q_{conv} = 8 \times 1.5 \times (250 - 20) = 2760\ \text{W}$.

Total: 7.9 kW, of which 65% is radiation. The radiation coefficient is $h_r = 0.9 \times 5.67\times10^{-8} \times (523^2 + 293^2) \times 816 = 15.0\ \text{W/(m}^2\text{ K)}$, nearly twice the convection coefficient. This is why you feel a stove on your face from across the room even while the air is still cool, and why stoves are painted black, not polished.

> [!real] Tiles that glow but do not burn
> The underside of the Space Shuttle was covered with tiles made of fine silica fibres, more than 90% empty space by volume. During re-entry their surface passed 1200 °C. The tiles had a very low thermal conductivity, and a dark glass coating with high emissivity that radiated most of the incoming heat straight back out. In a well-known demonstration, a tile taken from a furnace while still glowing orange can be held by its corners with bare fingers: the surface is too poor a conductor to deliver heat to the skin quickly, and the corners cool by radiation within seconds.

## Fins: extending the surface

When convection is the bottleneck, as it nearly always is with air, the cure is more area. A **fin** is a strip of conducting material sticking out from a hot surface. The difficulty is that the fin cools along its length, so the far end works less well than the root. How long is worth having?

```figure
caption: A fin loses heat by convection all along its length, so its temperature falls from base to tip. The short fin from the worked example stays close to base temperature. A fin five times longer wastes most of its extra length.
<svg viewBox="0 0 720 380">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="50" y="40" width="60" height="130" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="80" y="188" fill="#eef3e2" font-size="14" text-anchor="middle">Hot base</text>
  <rect x="110" y="92" width="450" height="26" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5"/>
  <g stroke="#f0a173" stroke-width="2.5">
    <line x1="150" y1="88" x2="150" y2="52" marker-end="url(#a)"/><line x1="230" y1="88" x2="230" y2="58" marker-end="url(#a)"/><line x1="310" y1="88" x2="310" y2="62" marker-end="url(#a)"/><line x1="390" y1="88" x2="390" y2="66" marker-end="url(#a)"/><line x1="470" y1="88" x2="470" y2="68" marker-end="url(#a)"/><line x1="540" y1="88" x2="540" y2="70" marker-end="url(#a)"/>
    <line x1="150" y1="122" x2="150" y2="158" marker-end="url(#a)"/><line x1="230" y1="122" x2="230" y2="152" marker-end="url(#a)"/><line x1="310" y1="122" x2="310" y2="148" marker-end="url(#a)"/><line x1="390" y1="122" x2="390" y2="144" marker-end="url(#a)"/><line x1="470" y1="122" x2="470" y2="142" marker-end="url(#a)"/><line x1="540" y1="122" x2="540" y2="140" marker-end="url(#a)"/>
  </g>
  <path class="flow" d="M600 40 L130 40" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="640" y="45" fill="#a9bfb2" font-size="14" text-anchor="middle">Air flow</text>
  <text x="640" y="110" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Convection</text>
  <line x1="110" y1="340" x2="590" y2="340" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="110" y1="340" x2="110" y2="215" stroke="#a9bfb2" stroke-width="2"/>
  <text x="335" y="368" fill="#a9bfb2" font-size="14" text-anchor="middle">Distance along the fin</text>
  <text x="98" y="244" fill="#a9bfb2" font-size="13" text-anchor="end">Base</text>
  <text x="98" y="334" fill="#a9bfb2" font-size="13" text-anchor="end">Air</text>
  <line x1="110" y1="330" x2="590" y2="330" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M110 240.0 L155 241.5 L200 242.8 L245 244.0 L290 245.0 L335 245.8 L380 246.5 L425 247.0 L470 247.4 L515 247.6 L560 247.7" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M110 240.0 L133 248.2 L155 255.7 L178 262.3 L200 268.3 L223 273.7 L245 278.5 L268 282.9 L290 286.7 L313 290.1 L335 293.1 L358 295.7 L380 298.0 L403 300.0 L425 301.6 L448 303.0 L470 304.1 L493 305.0 L515 305.6 L538 306.0 L560 306.1" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="572" y="236" fill="#e4eeb2" font-size="14" font-weight="600">mL = 0.43</text>
  <text x="572" y="300" fill="#f0a173" font-size="14" font-weight="600">mL = 2</text>
  <text x="335" y="228" fill="#eef3e2" font-size="14" text-anchor="middle">Temperature above the air</text>
</svg>
```

Take a fin of constant cross-section area $A_c$ and perimeter $P$, with conductivity $k$, in a fluid at $T_\infty$ with coefficient $h$. Assume the temperature varies only along the fin (coordinate $x$ from the base). Write a steady energy balance on a slice from $x$ to $x + dx$: conduction in at $x$ equals conduction out at $x + dx$ plus convection from the slice's surface, $P\,dx$.

$$-kA_c\left.\frac{dT}{dx}\right|_{x} = -kA_c\left.\frac{dT}{dx}\right|_{x+dx} + hP\,dx\,(T - T_\infty)$$

Divide by $dx$ and let it shrink. The difference of the two gradients becomes a second derivative:

$$kA_c\,\frac{d^{2}T}{dx^{2}} = hP\,(T - T_\infty)$$

Define the excess temperature $\theta = T - T_\infty$ and the fin parameter $m$:

$$\frac{d^{2}\theta}{dx^{2}} = m^{2}\theta, \qquad m = \sqrt{\frac{hP}{kA_c}}$$

The functions whose second derivative is $m^2$ times themselves are $e^{mx}$ and $e^{-mx}$, so $\theta = C_1e^{mx} + C_2e^{-mx}$. Two conditions fix the constants: $\theta = \theta_b$ at the base, and (a good approximation for a thin fin) no heat leaves through the tip, so $d\theta/dx = 0$ at $x = L$. The solution is

$$\frac{\theta}{\theta_b} = \frac{\cosh\,m(L - x)}{\cosh\,mL}$$

The heat entering the fin is found from Fourier's law at the base:

$$q_f = -kA_c\left.\frac{d\theta}{dx}\right|_{0} = \sqrt{hPkA_c}\;\theta_b\tanh(mL)$$

The **fin efficiency** $\eta_f$ compares this with the heat the fin would shed if all of it were at the base temperature, $hPL\,\theta_b$:

$$\eta_f = \frac{\tanh(mL)}{mL}$$

Since $\tanh(mL)$ approaches 1 once $mL$ exceeds about 2, a longer fin than that adds metal but almost no heat flow. Good fins have $mL$ below about 1, which means thin, short and made of a good conductor.

### Worked example: one fin of a heat sink

An aluminium fin ($k = 200\ \text{W/(m K)}$) is 1.5 mm thick, 50 mm wide and 30 mm long. Its base is at 80 °C, and a fan blows air at 25 °C over it with $h = 30\ \text{W/(m}^2\text{ K)}$. Find the heat it removes, its efficiency and its tip temperature.

Geometry: $P = 2 \times (0.050 + 0.0015) = 0.103\ \text{m}$ and $A_c = 0.050 \times 0.0015 = 7.5\times10^{-5}\ \text{m}^2$.

$$m = \sqrt{\frac{30 \times 0.103}{200 \times 7.5\times10^{-5}}} = \sqrt{206} = 14.35\ \text{m}^{-1}, \qquad mL = 14.35 \times 0.030 = 0.431$$

$$q_f = \sqrt{30 \times 0.103 \times 200 \times 7.5\times10^{-5}} \times (80 - 25) \times \tanh(0.431) = 0.2153 \times 55 \times 0.4058 = 4.81\ \text{W}$$

Efficiency: $\eta_f = 0.4058/0.431 = 0.94$. Tip: $\theta_{tip} = 55/\cosh(0.431) = 50.3\ \text{K}$, so the tip is at 75.3 °C.

The patch of base that the fin covers, with no fin, would lose only $30 \times 7.5\times10^{-5} \times 55 = 0.12\ \text{W}$. The fin multiplies that by 39. A heat sink with twelve such fins removes about 58 W, enough for a motor driver or a bank of power LEDs. The fan matters too: in still air with $h = 8$ the same heat sink would manage roughly a quarter of that.

## Transient cooling: the lumped model

How long does a hot object take to cool? In general the temperature inside it varies with both position and time, which needs a partial differential equation. But if heat conducts through the object much more easily than it crosses the surface film, the whole object stays at nearly one temperature, and the problem collapses to a first-order equation. The test is the **Biot number**:

$$Bi = \frac{hL_c}{k}, \qquad L_c = \frac{V}{A}$$

where $V$ is the volume, $A$ the surface area and $k$ the conductivity of the solid. $Bi$ is the ratio of the internal conduction resistance to the external film resistance. If $Bi < 0.1$, the temperature differences inside the object are less than about 5% of the difference between surface and fluid, and the **lumped capacitance model** is accurate.

Energy balance on the whole object, of density $\rho$ and specific heat $c$ (rate of change of stored energy equals minus the rate of loss):

$$\rho Vc\,\frac{dT}{dt} = -hA\,(T - T_\infty)$$

This is the same exponential-decay equation as the stirred tank in [[materials/balances]]. With initial temperature $T_0$:

$$\frac{T - T_\infty}{T_0 - T_\infty} = e^{-t/\tau}, \qquad \tau = \frac{\rho Vc}{hA}$$

The **time constant** $\tau$ is a thermal capacitance, $\rho Vc$, multiplied by a thermal resistance, $1/(hA)$. It is the thermal twin of the $RC$ time constant of a circuit. Small objects with a lot of surface respond quickly, which is why a thermocouple for measuring fast changes is made from very fine wire.

### Worked example: quenching a steel ball

A steel ball of diameter 20 mm ($\rho = 7850\ \text{kg/m}^3$, $c = 470\ \text{J/(kg K)}$, $k = 50\ \text{W/(m K)}$) is heated to 850 °C and dropped into stirred oil at 50 °C, where $h = 500\ \text{W/(m}^2\text{ K)}$. How long until it reaches 150 °C? Compare with cooling in still air at 50 °C with $h = 20\ \text{W/(m}^2\text{ K)}$.

For a sphere $L_c = V/A = \dfrac{\tfrac43\pi r^3}{4\pi r^2} = \dfrac r3 = 3.33\times10^{-3}\ \text{m}$.

Check: $Bi = \dfrac{500 \times 3.33\times10^{-3}}{50} = 0.033 < 0.1$. The lumped model applies.

$$\tau = \frac{\rho c L_c}{h} = \frac{7850 \times 470 \times 3.33\times10^{-3}}{500} = 24.6\ \text{s}$$

$$t = \tau\,\ln\!\left(\frac{T_0 - T_\infty}{T - T_\infty}\right) = 24.6 \times \ln\!\left(\frac{800}{100}\right) = 24.6 \times 2.079 = 51\ \text{s}$$

In still air $\tau = 24.6 \times 500/20 = 615\ \text{s}$, and the same cooling takes $615 \times 2.079 = 1280\ \text{s}$, about 21 minutes. The oil cools the ball 25 times faster. That difference in cooling rate is what decides whether the carbon in the steel has time to diffuse, and so whether the ball ends up hard or soft, as described in [[materials/structure-bonding]]. (Radiation would speed up the first part of the air cooling noticeably. It has been left out here.)

## Heat exchangers

A **heat exchanger** transfers heat from one flowing fluid to another through a wall: a car radiator, a boiler tube, the condenser on a still. Two equations describe it. The first is an energy balance on each fluid, with no shaft work and no losses:

$$q = \dot m_h\,c_{p,h}\,(T_{h,in} - T_{h,out}) = \dot m_c\,c_{p,c}\,(T_{c,out} - T_{c,in})$$

where subscripts $h$ and $c$ mean the hot and cold streams. The second is a rate equation. The temperature difference between the fluids changes along the exchanger, so we need the right average. The next section shows that it is the **log-mean temperature difference** (LMTD):

$$q = UA\,\Delta T_{lm}, \qquad \Delta T_{lm} = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$$

where $\Delta T_1$ and $\Delta T_2$ are the differences between the hot and cold fluid temperatures at the two ends of the exchanger, and $U$ is the overall coefficient through both fluid films and the wall.

```figure
caption: Temperatures along the oil cooler in the worked example. In parallel flow the difference collapses towards the outlet. In counterflow it stays large along the whole length, so less area is needed.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="h" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="c" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="200" y="36" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Parallel flow</text>
  <text x="540" y="36" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Counterflow</text>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="80" y1="300" x2="330" y2="300"/><line x1="80" y1="300" x2="80" y2="60"/>
    <line x1="420" y1="300" x2="670" y2="300"/><line x1="420" y1="300" x2="420" y2="60"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="70" y="304">0</text><text x="70" y="204">50</text><text x="70" y="104">100</text>
    <text x="410" y="304">0</text><text x="410" y="204">50</text><text x="410" y="104">100</text>
  </g>
  <text x="34" y="180" fill="#a9bfb2" font-size="14" text-anchor="middle" transform="rotate(-90 34 180)">Temperature (°C)</text>
  <text x="200" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">Position along exchanger</text>
  <text x="540" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">Position along exchanger</text>
  <path d="M80 80.0 L104 98.2 L128 113.9 L152 127.2 L176 138.7 L200 148.5 L224 156.9 L248 164.1 L272 170.2 L296 175.5 L320 180.0" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80 260.0 L104 252.4 L128 245.8 L152 240.2 L176 235.4 L200 231.3 L224 227.8 L248 224.8 L272 222.2 L296 220.0 L320 218.1" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M420 80.0 L468 104.6 L516 126.6 L564 146.4 L612 164.1 L660 180.0" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M420 218.1 L468 228.4 L516 237.7 L564 245.9 L612 253.3 L660 260.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M150 126 L154 128.4" stroke="#f0a173" stroke-width="2" marker-end="url(#h)"/>
  <path d="M150 240.6 L154 239.8" stroke="#e4eeb2" stroke-width="2" marker-end="url(#c)"/>
  <path d="M514 125.7 L518 127.5" stroke="#f0a173" stroke-width="2" marker-end="url(#h)"/>
  <path d="M566 246.2 L562 245.6" stroke="#e4eeb2" stroke-width="2" marker-end="url(#c)"/>
  <text x="200" y="124" fill="#f0a173" font-size="14" font-weight="600">Hot oil</text>
  <text x="200" y="262" fill="#e4eeb2" font-size="14" font-weight="600">Cooling water</text>
  <text x="560" y="118" fill="#f0a173" font-size="14" font-weight="600">Hot oil</text>
  <text x="470" y="262" fill="#e4eeb2" font-size="14" font-weight="600">Cooling water</text>
  <g stroke="#eef3e2" stroke-width="2" stroke-dasharray="4 5">
    <line x1="92" y1="92" x2="92" y2="254"/><line x1="310" y1="182" x2="310" y2="214"/>
    <line x1="432" y1="90" x2="432" y2="214"/><line x1="650" y1="182" x2="650" y2="254"/>
  </g>
  <g fill="#eef3e2" font-size="13">
    <text x="98" y="180">90 K</text><text x="270" y="204" text-anchor="end">19 K</text>
    <text x="438" y="160">69 K</text><text x="644" y="222" text-anchor="end">40 K</text>
  </g>
</svg>
```

In **parallel flow** both fluids enter at the same end. The difference is large at the inlet and small at the outlet, and the cold fluid can never leave hotter than the hot fluid leaves. In **counterflow** they enter at opposite ends. The difference is more even, the LMTD is larger for the same four temperatures, and the cold outlet can be hotter than the hot outlet.

### Worked example: sizing an oil cooler

Hot oil ($c_p = 2100\ \text{J/(kg K)}$) flowing at 0.50 kg/s must be cooled from 110 °C to 60 °C by water ($c_p = 4180\ \text{J/(kg K)}$) entering at 20 °C at 0.60 kg/s. The overall coefficient is $350\ \text{W/(m}^2\text{ K)}$. Find the area needed in counterflow and in parallel flow.

Duty, from the oil side: $q = 0.50 \times 2100 \times (110 - 60) = 52\,500\ \text{W}$.

Water outlet, from the water side: $T_{c,out} = 20 + \dfrac{52\,500}{0.60 \times 4180} = 20 + 20.9 = 40.9\ ^\circ\text{C}$.

*Counterflow.* At the end where oil enters, water leaves: $\Delta T_1 = 110 - 40.9 = 69.1\ \text{K}$. At the other end: $\Delta T_2 = 60 - 20 = 40\ \text{K}$.

$$\Delta T_{lm} = \frac{69.1 - 40}{\ln(69.1/40)} = \frac{29.1}{0.546} = 53.2\ \text{K}, \qquad A = \frac{q}{U\,\Delta T_{lm}} = \frac{52\,500}{350 \times 53.2} = 2.82\ \text{m}^2$$

*Parallel flow.* $\Delta T_1 = 110 - 20 = 90\ \text{K}$ and $\Delta T_2 = 60 - 40.9 = 19.1\ \text{K}$.

$$\Delta T_{lm} = \frac{90 - 19.1}{\ln(90/19.1)} = \frac{70.9}{1.552} = 45.7\ \text{K}, \qquad A = \frac{52\,500}{350 \times 45.7} = 3.28\ \text{m}^2$$

Counterflow does the same job with 14% less area. The advantage grows as the outlet temperatures approach each other, and if the water had to leave above 60 °C, parallel flow could not do the job at any size.

> [!real] Penguins use counterflow
> A penguin stands on ice with bare feet, yet loses little heat through them. In its legs the arteries carrying warm blood down to the feet lie right against the veins bringing cold blood back up. The two flows run in opposite directions, forming a counterflow heat exchanger. Warm arterial blood hands its heat to the returning venous blood before it reaches the foot, so the feet are supplied with blood that is already cold, only a few degrees above freezing, and the heat stays in the body. Wading birds and the flippers of whales and seals use the same arrangement.

## Combined modes: a kiln wall

Real surfaces lose heat by convection and radiation at once, and radiation makes the problem non-linear, because $h_r$ depends on the unknown surface temperature. The method is to write an energy balance at the surface and solve it by trial.

### Worked example: how hot is the outside of a kiln?

A kiln wall has 115 mm of insulating firebrick ($k = 0.30\ \text{W/(m K)}$) backed by 25 mm of ceramic fibre board ($k = 0.10\ \text{W/(m K)}$). The inside surface is held at 1200 °C. The outside loses heat to a workshop at 25 °C by natural convection ($h = 8\ \text{W/(m}^2\text{ K)}$) and by radiation ($\varepsilon = 0.85$). Find the outside surface temperature, the heat flux, and the power needed to hold temperature if the kiln has 2.0 m² of wall.

*Step 1: conduction resistance of one square metre.*

$$R'' = \frac{0.115}{0.30} + \frac{0.025}{0.10} = 0.383 + 0.250 = 0.633\ \text{m}^2\text{ K/W}$$

*Step 2: surface energy balance.* At steady state the flux conducted to the outer surface equals the flux leaving it. With $T_s$ in kelvin:

$$\frac{1473 - T_s}{0.633} = 8\,(T_s - 298) + 0.85 \times 5.67\times10^{-8}\,(T_s^{4} - 298^{4})$$

*Step 3: solve by trial.* Guess $T_s$, and compare the two sides.

| Guess $T_s$ (K) | Flux arriving (W/m²) | Flux leaving (W/m²) |
|---|---|---|
| 350 | 1773 | 759 |
| 380 | 1726 | 1281 |
| 400 | 1694 | 1670 |
| 401 | 1692 | 1692 |

The balance closes at $T_s = 401\ \text{K} = 128\ ^\circ\text{C}$, with a flux of 1690 W/m². Of that, convection carries $8 \times 103 = 825\ \text{W/m}^2$ and radiation 868 W/m².

*Step 4: power and interface temperature.* Loss $= 1690 \times 2.0 = 3.4\ \text{kW}$. The temperature between the brick and the fibre board is $1200 - 1692 \times 0.383 = 551\ ^\circ\text{C}$.

*Step 5: judge the answer.* An outside surface at 128 °C will burn skin instantly, so this wall needs a guard or more insulation. Because the surface resistance is small compared with the wall (about 0.06 against 0.63 m² K/W), the flux is controlled by the wall: doubling the fibre board to 50 mm adds 0.25 to the resistance and cuts the loss by about a quarter. The interface temperature also matters, since each layer must be rated for the temperature it actually sees.

## Going deeper

### Where the log-mean comes from

Take a parallel-flow exchanger and write $C_h = \dot m_hc_{p,h}$ and $C_c = \dot m_cc_{p,c}$ for the heat capacity rates of the two streams. Across a small area $dA$ the heat transferred is $dq = U\,\Delta T\,dA$, where $\Delta T = T_h - T_c$ at that point. The hot stream cools and the cold stream warms:

$$dT_h = -\frac{dq}{C_h}, \qquad dT_c = +\frac{dq}{C_c}$$

Subtract to get the change in the local temperature difference:

$$d(\Delta T) = -dq\left(\frac{1}{C_h} + \frac{1}{C_c}\right) = -U\,\Delta T\left(\frac{1}{C_h} + \frac{1}{C_c}\right)dA$$

Separate the variables and integrate from one end (difference $\Delta T_1$) to the other ($\Delta T_2$):

$$\ln\!\left(\frac{\Delta T_2}{\Delta T_1}\right) = -UA\left(\frac{1}{C_h} + \frac{1}{C_c}\right)$$

The overall energy balances give $1/C_h = (T_{h,in} - T_{h,out})/q$ and $1/C_c = (T_{c,out} - T_{c,in})/q$. Adding them, the bracket equals $(\Delta T_1 - \Delta T_2)/q$. Substituting and rearranging:

$$q = UA\,\frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$$

The temperature difference decays exponentially along the exchanger, and the log-mean is the correct average of an exponential. The same steps for counterflow change only a sign and give the same formula. When $\Delta T_1 = \Delta T_2$ the formula reads 0/0, and the mean is simply that common value.

### The critical radius of insulation

Adding insulation to a flat wall always reduces heat loss. On a thin wire or small pipe it can do the opposite. Insulation of outer radius $r$ on a cylinder of length $L$ adds conduction resistance but also enlarges the outer surface, which lowers the convection resistance:

$$R(r) = \frac{\ln(r/r_1)}{2\pi kL} + \frac{1}{h\,(2\pi rL)}$$

To find the radius of least resistance, differentiate and set to zero:

$$\frac{dR}{dr} = \frac{1}{2\pi kLr} - \frac{1}{2\pi hLr^{2}} = 0 \quad\Rightarrow\quad r_{cr} = \frac{k}{h}$$

Below this **critical radius**, adding insulation increases the heat loss. Above it, insulation works as expected.

### Worked example: does insulating a wire keep it cooler?

A copper wire of radius 1.0 mm dissipates 5.0 W per metre. It is in air with $h = 10\ \text{W/(m}^2\text{ K)}$. Compare its temperature rise above the air when bare and when coated with 1.0 mm of PVC ($k = 0.20\ \text{W/(m K)}$).

Critical radius: $r_{cr} = 0.20/10 = 0.020\ \text{m} = 20\ \text{mm}$. The wire is far below it.

Bare, per metre: $R = \dfrac{1}{10 \times 2\pi \times 0.0010} = 15.9\ \text{K/W}$, so the rise is $5.0 \times 15.9 = 80\ \text{K}$.

Coated, outer radius 2.0 mm:

$$R = \frac{\ln(2.0/1.0)}{2\pi \times 0.20} + \frac{1}{10 \times 2\pi \times 0.0020} = 0.55 + 7.96 = 8.51\ \text{K/W}$$

The rise is $5.0 \times 8.51 = 43\ \text{K}$. The insulated wire runs 37 K cooler than the bare one. Electrical insulation on thin wires helps them shed heat, which is one reason cable current ratings are not as low as you might expect. Pipes are different: a steam pipe of radius 30 mm is already beyond the critical radius of any real insulation, so lagging always helps.

### Inside the solid: the heat equation

When the Biot number is not small, temperature varies inside the object. An energy balance on a thin slice, exactly like the one for the fin but with storage in place of convection, gives the **heat equation**:

$$\frac{\partial T}{\partial t} = \alpha\,\frac{\partial^{2}T}{\partial x^{2}}, \qquad \alpha = \frac{k}{\rho c}$$

$\alpha$ is the **thermal diffusivity**, in m²/s. This is the same mathematics as the diffusion of atoms in [[materials/structure-bonding]], and it has the same consequence: a temperature change penetrates a distance of about $\sqrt{\alpha t}$ in time $t$, so the time for heat to soak through a thickness $L$ is about $L^2/\alpha$. For steel, $\alpha = 50/(7850 \times 470) = 1.4\times10^{-5}\ \text{m}^2/\text{s}$, and 10 mm takes about 7 s. For a brick wall, $\alpha \approx 4.6\times10^{-7}\ \text{m}^2/\text{s}$, and 215 mm takes about 28 hours. That lag is why a thick-walled building stays cool through a hot afternoon, and why a kiln must be heated and cooled slowly to avoid large temperature differences, and cracking, inside the ware.

## Explore it

```lab
title: How much insulation is enough?
intro: Set up a wall between a warm side and a cold side, and see how the heat flow responds to thickness, material and air movement.
var L = 30 | 5..300 step 5 | Wall thickness | mm
var k = 0.035 | 0.015..1.5 step 0.005 | Conductivity of the wall | W/(m K)
var ho = 10 | 2..60 step 1 | Outside film coefficient | W/(m² K)
var dT = 30 | 5..1200 step 5 | Temperature difference | K
var A = 0.66 | 0.1..20 step 0.01 | Wall area | m²
const hi = 5
out R = 1/hi+L/1000/k+1/ho | Resistance of one square metre | m² K/W
out U = 1/R | U-value | W/(m² K)
out q = U*A*dT | Heat flow | W
out share = 100*(L/1000/k)/R | Share of the resistance in the wall itself | %
out ice = 334000/q/3600 | Time for this heat flow to melt 1 kg of ice | h
plot q vs L | Heat flow against wall thickness
try: The starting values are the cool box from the lesson. Predict the heat flow at 60 mm, then check. Keep doubling the thickness: why does each doubling help less? Now set the conductivity to 1.0 (glass) and the thickness to 5 mm and raise the outside film coefficient from 5 to 50, as if the wind had picked up. Explain why wind matters so much for a window and so little for the foam box.
```

## Formulas to know

- $q = -kA\,\dfrac{dT}{dx}$ :: Fourier's law: conduction is proportional to area and temperature gradient
- $R_{cond} = \dfrac{L}{kA}, \quad R_{conv} = \dfrac{1}{hA}, \quad R_{cyl} = \dfrac{\ln(r_2/r_1)}{2\pi kL}$ :: thermal resistances of a flat layer, a surface film and a cylindrical layer
- $q = \dfrac{\Delta T}{R_{total}} = UA\,\Delta T$ :: heat flow through resistances in series, and the overall coefficient
- $q = hA\,(T_s - T_\infty)$ :: Newton's law of cooling for convection
- $q_{rad} = \varepsilon\sigma A\,(T_s^{4} - T_{sur}^{4})$ :: net radiation from a small surface to large surroundings, with temperatures in kelvin
- $h_r = \varepsilon\sigma\,(T_s^{2} + T_{sur}^{2})(T_s + T_{sur})$ :: radiation written as an equivalent heat transfer coefficient
- $q_f = \sqrt{hPkA_c}\;\theta_b\tanh(mL), \quad m = \sqrt{\dfrac{hP}{kA_c}}$ :: heat removed by a fin with an insulated tip
- $\eta_f = \dfrac{\tanh(mL)}{mL}$ :: fin efficiency: the fraction of the ideal heat flow that a fin achieves
- $Bi = \dfrac{hL_c}{k}, \quad L_c = \dfrac VA$ :: Biot number: below 0.1 the object can be treated as one temperature
- $\dfrac{T - T_\infty}{T_0 - T_\infty} = e^{-t/\tau}, \quad \tau = \dfrac{\rho Vc}{hA}$ :: lumped cooling or heating of an object
- $q = UA\,\Delta T_{lm}, \quad \Delta T_{lm} = \dfrac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$ :: heat exchanger rate equation with the log-mean temperature difference
- $r_{cr} = \dfrac kh$ :: critical radius: insulation thinner than this on a wire increases heat loss

## Watch out

- Radiation needs absolute temperature. Putting Celsius values into $T^4$ gives nonsense. Temperature differences in conduction and convection may be in kelvin or Celsius, since the size of the degree is the same.
- The conductivity in the Biot number is that of the solid. The conductivity in the Nusselt number is that of the fluid. They look alike and mean opposite things.
- Do not ignore the air films. For thin or highly conducting walls they are nearly all of the resistance, and making the wall thicker changes little.
- A fin is not always worth having. If $mL$ is much above 2, the outer part of the fin is nearly at air temperature and does nothing.
- Check the Biot number before using the lumped model. For a large or poorly conducting object in a strongly cooling fluid, the centre lags far behind the surface.
- In the log-mean temperature difference, $\Delta T_1$ and $\Delta T_2$ are differences between the two fluids at the same end of the exchanger, not the temperature change of one fluid.
- Shiny metal surfaces have low emissivity. A polished aluminium heat sink radiates far less than an anodised or painted one.
- Doubling insulation does not halve heat loss unless the insulation is the only significant resistance.

## Check yourself

1. [mcq] Which mode of heat transfer can cross a vacuum?
   - ( ) Conduction
   - ( ) Convection
   - (x) Radiation
   - ( ) None of them
   > Conduction and convection need matter. Radiation is electromagnetic waves and needs none, which is how the Sun heats the Earth.
2. [mcq] Most solid insulating materials work mainly because
   - ( ) their solid fibres are exceptionally poor conductors
   - (x) they trap still air, which has a very low conductivity
   - ( ) they reflect infrared radiation
   - ( ) they absorb moisture
   > Mineral wool, foams and fabrics are mostly air held in pockets too small for it to circulate. Their conductivity is a little above that of still air.
3. [mcq] A wall has three layers in series. The temperature drop across each layer is
   - ( ) the same for all layers
   - (x) proportional to that layer's thermal resistance
   - ( ) proportional to that layer's conductivity
   - ( ) largest in the thinnest layer
   > The same heat flow passes through each, so $\Delta T = qR$ for each layer, just as voltage divides across resistors in series.
4. [mcq] A single-glazed window has film resistances much larger than the resistance of the glass. Making the glass twice as thick will
   - ( ) halve the heat loss
   - ( ) reduce the heat loss by about a quarter
   - (x) hardly change the heat loss
   - ( ) increase the heat loss
   > The glass is only about 2% of the total resistance, so doubling it raises the total by about 2%.
5. [mcq] The absolute temperature of a surface is doubled. The power it emits by radiation becomes
   - ( ) twice as large
   - ( ) four times as large
   - ( ) eight times as large
   - (x) sixteen times as large
   > Emitted power is proportional to $T^4$, and $2^4 = 16$.
6. [mcq] For which object is the lumped capacitance model most likely to be valid?
   - ( ) A large potato baking in an oven
   - ( ) A thick concrete wall on a sunny day
   - (x) A small copper bead cooling in still air
   - ( ) A glass bottle plunged into iced water
   > The Biot number $hL_c/k$ is small when the object is small, the solid conducts well and $h$ is low. Copper, small size and still air give all three.
7. [mcq] Compared with a parallel-flow heat exchanger with the same inlet and outlet temperatures, a counterflow exchanger
   - ( ) has a smaller log-mean temperature difference and needs more area
   - (x) has a larger log-mean temperature difference and needs less area
   - ( ) transfers heat in the opposite direction
   - ( ) cannot be used with liquids
   > Counterflow keeps the temperature difference more uniform along the length, which gives a larger mean and so a smaller area for the same duty.
8. [mcq] A hot plate at 80 °C in a room at 20 °C loses heat by natural convection with $h = 6\ \text{W/(m}^2\text{ K)}$. Its surface has emissivity 0.9. Which statement is most accurate?
   - ( ) Radiation is negligible below 500 °C
   - (x) Radiation and convection are of similar size
   - ( ) Radiation is about a hundred times larger than convection
   - ( ) There is no radiation because the plate is not glowing
   > At these temperatures $h_r \approx 0.9 \times 5.67\times10^{-8} \times (353^2 + 293^2) \times 646 \approx 7\ \text{W/(m}^2\text{ K)}$, about the same as the convection coefficient.
9. [num] The aluminium base of a pan is 5.0 mm thick with an area of 0.030 m², and $k = 237\ \text{W/(m K)}$. It passes 2000 W from the hob to the food. Find the temperature difference across the base in K.
   = 1.41 ± 0.02 K | calc: 2000*0.005/(237*0.03)
   > $\Delta T = \dfrac{qL}{kA} = \dfrac{2000 \times 0.0050}{237 \times 0.030} = 1.41\ \text{K}$. A good conductor spreads heat with almost no temperature difference.
10. [num] A wall consists of 100 mm of brick ($k = 0.70$), 80 mm of mineral wool ($k = 0.040$) and 12 mm of plasterboard ($k = 0.17$, all in W/(m K)). The inside and outside film resistances are 0.13 and 0.04 m² K/W. Find the U-value in W/(m² K).
   = 0.42 ± 0.005 W/(m² K) | calc: 1/(0.1/0.7+0.08/0.04+0.012/0.17+0.13+0.04)
   > $R'' = 0.143 + 2.000 + 0.071 + 0.13 + 0.04 = 2.383\ \text{m}^2\text{ K/W}$, so $U = 1/2.383 = 0.42\ \text{W/(m}^2\text{ K)}$. The mineral wool supplies 84% of the resistance.
11. [num] A steam pipe has an outer radius of 30 mm and a surface temperature of 150 °C. It is covered with 40 mm of insulation with $k = 0.050\ \text{W/(m K)}$, whose outer surface is at 35 °C. Find the heat loss per metre of pipe in W.
   = 42.6 ± 0.5 W | calc: 2*pi*0.05*115/ln(70/30)
   > $q/L = \dfrac{2\pi k\,(T_1 - T_2)}{\ln(r_2/r_1)} = \dfrac{2\pi \times 0.050 \times 115}{\ln(70/30)} = \dfrac{36.13}{0.847} = 42.6\ \text{W/m}$.
12. [num] A clothed person has a surface area of 1.8 m², emissivity 0.95 and an average surface temperature of 30 °C. The walls of the room are at 15 °C. Find the net heat loss by radiation in W.
   = 150 ± 2 W | calc: 0.95*5.67e-8*1.8*(303^4-288^4)
   > $q = 0.95 \times 5.67\times10^{-8} \times 1.8 \times (303^4 - 288^4) = 9.70\times10^{-8} \times 1.549\times10^{9} = 150\ \text{W}$. This is more than a resting person generates, which is why a room with cold walls feels chilly even when the air is warm.
13. [num] A wide, thin aluminium fin ($k = 180\ \text{W/(m K)}$) is 2.0 mm thick and 40 mm long, with $h = 25\ \text{W/(m}^2\text{ K)}$. For a wide fin $P/A_c \approx 2/t$, where $t$ is the thickness. Find the fin efficiency.
   = 0.932 ± 0.005 | calc: tanh(sqrt(2*25/(180*0.002))*0.04)/(sqrt(2*25/(180*0.002))*0.04)
   > $m = \sqrt{2h/(kt)} = \sqrt{50/0.36} = 11.79\ \text{m}^{-1}$, so $mL = 0.471$. The lab syntax has no tanh key on some calculators: $\tanh(0.471) = 0.439$. $\eta_f = 0.439/0.471 = 0.932$.
14. [num] A steel sphere of diameter 10 mm ($k = 45\ \text{W/(m K)}$) is cooled in a stream of air with $h = 200\ \text{W/(m}^2\text{ K)}$. Find its Biot number, using $L_c = r/3$.
   = 0.0074 ± 0.0002 | calc: 200*(0.005/3)/45
   > $L_c = 0.005/3 = 1.67\times10^{-3}\ \text{m}$. $Bi = 200 \times 1.67\times10^{-3}/45 = 0.0074$, far below 0.1, so the lumped model is valid.
15. [num] A lithium-ion cell has mass 46 g, specific heat 950 J/(kg K) and surface area $4.19\times10^{-3}\ \text{m}^2$. After a hard discharge it is at 55 °C. It then cools in air at 25 °C with $h = 12\ \text{W/(m}^2\text{ K)}$. Using the lumped model, how many minutes does it take to reach 35 °C?
   = 15.9 ± 0.3 min | calc: 0.046*950/(12*4.19e-3)*ln(30/10)/60
   > $\tau = \dfrac{mc}{hA} = \dfrac{0.046 \times 950}{12 \times 4.19\times10^{-3}} = 869\ \text{s}$. $t = \tau\ln\!\left(\dfrac{55 - 25}{35 - 25}\right) = 869 \times 1.099 = 955\ \text{s} = 15.9\ \text{min}$.
16. [num] A heat exchanger has temperature differences between the two fluids of 60 K at one end and 20 K at the other. Find the log-mean temperature difference in K.
   = 36.4 ± 0.3 K | calc: (60-20)/ln(60/20)
   > $\Delta T_{lm} = \dfrac{60 - 20}{\ln 3} = \dfrac{40}{1.0986} = 36.4\ \text{K}$. It is below the arithmetic mean of 40 K, as it always is.
17. [num] Water flows through a heater at 0.20 kg/s and receives 15 kW. Take $c_p = 4180\ \text{J/(kg K)}$. Find its temperature rise in K.
   = 17.9 ± 0.2 K | calc: 15000/(0.2*4180)
   > $\Delta T = \dfrac{q}{\dot mc_p} = \dfrac{15\,000}{0.20 \times 4180} = 17.9\ \text{K}$.
18. [num] Water flows in a 25 mm pipe with $Re = 50\,000$ and $Pr = 5.0$. Its conductivity is 0.62 W/(m K). Use $Nu = 0.023\,Re^{0.8}Pr^{0.4}$ to find the heat transfer coefficient in W/(m² K).
   = 6240 ± 70 W/(m² K) | calc: 0.023*50000^0.8*5^0.4*0.62/0.025
   > $Nu = 0.023 \times 50\,000^{0.8} \times 5.0^{0.4} = 0.023 \times 5743 \times 1.904 = 251.5$. $h = Nu\,k_f/D = 251.5 \times 0.62/0.025 = 6240\ \text{W/(m}^2\text{ K)}$.
19. [num] A concrete floor slab is 0.20 m thick and has a thermal diffusivity of $7.0\times10^{-7}\ \text{m}^2/\text{s}$. Estimate the time, in hours, for a temperature change at one face to soak through to the other, using $t \approx L^2/\alpha$.
   = 15.9 ± 0.2 h | calc: 0.2^2/7e-7/3600
   > $t = 0.20^2/7.0\times10^{-7} = 5.71\times10^{4}\ \text{s} = 15.9\ \text{h}$. A slab this thick smooths out the daily temperature cycle.
20. [num] A walk-in freezer is held at −20 °C in a room at 25 °C. The heat flux through its walls must not exceed 10 W/m². The film coefficients are 8 W/(m² K) inside and 10 W/(m² K) outside, and the wall is polyurethane foam with $k = 0.025\ \text{W/(m K)}$. Find the minimum foam thickness in mm.
   = 107 ± 1.5 mm | calc: (45/10-1/8-1/10)*0.025*1000
   > Required total resistance: $R'' = \Delta T/q'' = 45/10 = 4.50\ \text{m}^2\text{ K/W}$. The films supply $1/8 + 1/10 = 0.225$. The foam must supply $4.275\ \text{m}^2\text{ K/W}$, so $L = 4.275 \times 0.025 = 0.107\ \text{m}$.
21. [num] The absorber plate of a solar cooker sits in an evacuated enclosure, so it loses heat only by radiation from its front face. It receives 900 W/m² of sunlight and absorbs 90% of it. Its emissivity is 0.90 and the surroundings are at 300 K. Find its steady temperature in °C.
   = 120.3 ± 1.5 °C | calc: (0.9*900/(0.9*5.67e-8)+300^4)^0.25-273.15
   > Energy balance per square metre: absorbed $=$ net emitted, so $0.90 \times 900 = 0.90 \times 5.67\times10^{-8}\,(T^4 - 300^4)$. Then $T^4 = \dfrac{810}{5.103\times10^{-8}} + 8.10\times10^{9} = 1.587\times10^{10} + 0.810\times10^{10} = 2.397\times10^{10}$, and $T = 393.5\ \text{K} = 120.3\ ^\circ\text{C}$. A selective coating that still absorbs 90% of sunlight but has an emissivity of 0.10 in the infrared would raise this to about 350 °C.
22. [num] Hot water at 0.80 kg/s is cooled from 90 °C to 50 °C in a counterflow exchanger by cold water entering at 15 °C at 1.2 kg/s. Take $c_p = 4180\ \text{J/(kg K)}$ for both and $U = 1200\ \text{W/(m}^2\text{ K)}$. Find the area required in m².
   = 2.70 ± 0.04 m² | calc: 0.8*4180*40/(1200*((90-(15+0.8*40/1.2))-(50-15))/ln((90-(15+0.8*40/1.2))/(50-15)))
   > Duty: $q = 0.80 \times 4180 \times 40 = 133\,760\ \text{W}$. Cold outlet: $15 + 133\,760/(1.2 \times 4180) = 41.7\ ^\circ\text{C}$. Counterflow ends: $\Delta T_1 = 90 - 41.7 = 48.3\ \text{K}$ and $\Delta T_2 = 50 - 15 = 35\ \text{K}$. $\Delta T_{lm} = 13.3/\ln(48.3/35) = 41.3\ \text{K}$. $A = 133\,760/(1200 \times 41.3) = 2.70\ \text{m}^2$.
23. [num] A thin electrical cable is coated with a plastic of conductivity 0.15 W/(m K) and cooled by air with $h = 8.0\ \text{W/(m}^2\text{ K)}$. Find the critical radius of insulation in mm.
   = 18.75 ± 0.2 mm | calc: 0.15/8*1000
   > $r_{cr} = k/h = 0.15/8.0 = 0.01875\ \text{m}$. Any cable thinner than this loses heat more easily with the coating than without it.
24. [open] Starting from an energy balance on a slice of a fin, derive the differential equation $\dfrac{d^2\theta}{dx^2} = m^2\theta$ and state the two boundary conditions used for a fin with an insulated tip. Explain in words why a fin with $mL = 5$ is a poor design.
   > Mark scheme: slice of length $dx$, conduction in $-kA_c\,dT/dx$ at $x$, conduction out at $x + dx$, convection $hP\,dx\,(T - T_\infty)$; steady state so in = out; divide by $dx$ to obtain $kA_c\,d^2T/dx^2 = hP(T - T_\infty)$; define $\theta$ and $m^2 = hP/(kA_c)$; boundary conditions $\theta(0) = \theta_b$ and $d\theta/dx = 0$ at $x = L$; for $mL = 5$, $\tanh(mL) \approx 1$ so the heat flow is the same as for an infinitely long fin, efficiency is $1/5$, the outer part is almost at fluid temperature and adds mass and cost but no heat transfer; better to use more, shorter fins or a better conductor.
25. [open] A student's battery pack overheats during fast charging. The cells are wrapped tightly together in foam tape inside a closed plastic box. Using the idea of a chain of thermal resistances from the centre of a cell to the room air, identify the resistances, say which are likely to be largest, and propose three changes with reasons.
   > Mark scheme: chain is conduction inside the cell, contact or tape layer, air gap or foam, box wall (plastic, low $k$), outer film to room air by natural convection and radiation; the largest are the foam tape and trapped air (very low $k$), then the outer natural-convection film on a small box area; cells in the middle of the pack have the longest path; changes: remove foam and space the cells for air flow or bond them to an aluminium plate (replace a large conduction resistance), add vents and a fan (raise $h$ from about 5 to 50), use a metal or finned case (more area, higher $k$), add thermal pads to cut contact resistance, reduce the heat generated by charging more slowly; mention that the cell time constant means temperature keeps rising for many minutes, so short tests mislead.
26. [open] Explain why the log-mean, and not the arithmetic mean, is the correct average temperature difference for a heat exchanger. Then describe a situation in which a parallel-flow exchanger cannot do a job that a counterflow exchanger can.
   > Mark scheme: local rate is $dq = U\,\Delta T\,dA$ and each fluid's temperature changes in proportion to $dq$, so $d(\Delta T) \propto -\Delta T\,dA$ and the difference varies exponentially along the exchanger; integrating gives $\ln(\Delta T_2/\Delta T_1) \propto -UA$ and combining with the overall energy balance gives the log-mean; the arithmetic mean overestimates because most of the length operates at the smaller differences; in parallel flow both streams approach a common temperature, so the cold outlet can never exceed the hot outlet; a duty that requires the cold stream to leave hotter than the hot stream leaves (a temperature cross, for example heating water to 70 °C with a stream that cools from 90 to 60 °C) needs counterflow.

## Key terms

- **Conduction**: heat transfer through a material by atomic vibration and electron motion, without bulk movement.
- **Thermal conductivity**: the property $k$ that relates heat flux to temperature gradient in Fourier's law.
- **Thermal resistance**: temperature difference divided by heat flow, the thermal equivalent of electrical resistance.
- **Overall heat transfer coefficient**: $U$, the heat flow per unit area per kelvin through a whole chain of resistances.
- **Convection**: heat transfer between a surface and a moving fluid.
- **Heat transfer coefficient**: $h$, the heat flux from a surface per kelvin of difference between surface and fluid.
- **Emissivity**: the ratio of the radiation a surface emits to that of a perfect black body at the same temperature.
- **Fin efficiency**: the heat a fin removes divided by what it would remove if it were all at its base temperature.
- **Biot number**: the ratio of conduction resistance inside a body to convection resistance at its surface.
- **Time constant**: the time for a lumped object's temperature difference from its surroundings to fall to 37% of its starting value.
- **Log-mean temperature difference**: the correct average driving temperature difference along a heat exchanger.
- **Counterflow**: an exchanger arrangement in which the two fluids flow in opposite directions.
- **Thermal diffusivity**: $\alpha = k/(\rho c)$, which sets how quickly temperature changes spread through a solid.
