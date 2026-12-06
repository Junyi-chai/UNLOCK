---
id: semiconductors
title: Semiconductor devices: diodes, transistors and their thermal limits
stage: Electronics
minutes: 120
summary: Explain how pn junctions, diodes, BJTs and MOSFETs work, use them to rectify, switch and amplify, and check that a design will not overheat.
real: How a fingernail of silicon switches the current that drives a car
keywords: semiconductor, silicon, doping, pn junction, diode, led, led resistor, zener, rectifier, bridge rectifier, smoothing capacitor, ripple, transistor, bjt, npn, mosfet, gate, threshold voltage, rds on, saturation, switch, amplifier, gain, beta, transconductance, heatsink, thermal resistance, junction temperature, thermal runaway, what resistor do i need for my led, my transistor gets hot, my mosfet is burning, how do i switch a motor from an arduino, logic level mosfet, why 0.7 volts, base resistor, flyback diode, power supply design
builds: led lamp, phone charger, power supply, motor driver, robot, drone, e-bike, speaker amplifier, relay driver, solar charger, weather station, arduino project, guitar pedal, electronic speed controller, led strip dimmer, battery protection circuit, radio receiver
prereq: dc-analysis
---

## First look

The processor in a modern phone contains more than ten billion transistors, each a switch a few tens of nanometres across. The inverter of an electric car contains a few dozen transistors, each able to switch hundreds of amperes thousands of times a second. They are the same kind of device, built from the same element, working on the same principle. No other invention has been scaled across so many orders of magnitude.

Resistors, capacitors and inductors are linear and passive: they cannot make a decision or add power to a signal. Semiconductor devices can. A diode lets current flow one way only. A transistor lets a small signal control a large current, which is what makes switching and amplification possible. By the end of this lesson you will be able to explain where a diode's behaviour comes from, design a rectifier power supply, use bipolar and MOS transistors as switches and as amplifiers, and calculate whether a device will survive the heat it generates.

## Semiconductors and doping

Silicon has four outer electrons. In a crystal each atom shares them with four neighbours in covalent bonds, leaving no electrons free to move. At absolute zero pure silicon is an insulator. At room temperature, thermal vibration breaks a tiny fraction of the bonds. Each broken bond frees an electron and leaves behind a gap in the bonding, called a **hole**. A neighbouring electron can hop into the hole, which moves the hole the other way, so a hole behaves as a mobile positive charge. The energy needed to break a bond is the **band gap**, 1.12 eV in silicon (1 eV, one electronvolt, is $1.602 \times 10^{-19}$ J).

Pure silicon at 300 K has about $10^{10}$ free electrons per cubic centimetre, and the same number of holes, among $5 \times 10^{22}$ atoms. That makes it a poor conductor, with a resistivity of a few hundred thousand ohm centimetres. Its usefulness comes from **doping**: deliberately replacing a few silicon atoms with atoms of another element.

- A **donor** such as phosphorus has five outer electrons. Four form bonds and the fifth is free. Silicon doped with donors is **n-type**: its majority carriers are electrons.
- An **acceptor** such as boron has three outer electrons. It leaves one bond incomplete, which is a hole. Silicon doped with acceptors is **p-type**: its majority carriers are holes.

The conductivity of a semiconductor with $n$ electrons and $p$ holes per unit volume is

$$\sigma = q\,(n\mu_n + p\mu_p)$$

where $q$ is the electron charge and $\mu_n$, $\mu_p$ are the **mobilities** (drift speed per unit electric field). With $10^{16}$ phosphorus atoms per cm³ ($10^{22}$ per m³) and $\mu_n = 0.135\ \text{m}^2/\text{V s}$:

$$\sigma = 1.602 \times 10^{-19} \times 10^{22} \times 0.135 = 216\ \text{S/m} \qquad \rho = \frac{1}{\sigma} = 0.46\ \Omega\,\text{cm}$$

Replacing one atom in five million has cut the resistivity by a factor of several hundred thousand. Doping gives engineers control of both the conductivity and the *sign* of the carriers, region by region, in one crystal.

> [!real] The invention that started it
> The first transistor was demonstrated at Bell Telephone Laboratories in December 1947 by John Bardeen and Walter Brattain, working in William Shockley's group. It was a point-contact device made of germanium. Shockley then devised the more robust junction transistor. The three shared the 1956 Nobel Prize in Physics. Transistors replaced vacuum tubes, which were large, fragile and wasted watts of power heating a filament, and so made portable and then integrated electronics possible.

## The pn junction

Make one piece of silicon p-type on one side and n-type on the other. At the boundary, electrons from the n side diffuse into the p side, where there are few electrons, and holes diffuse the other way. Each electron that leaves the n side leaves behind a fixed, positively charged donor atom. Each hole that leaves the p side leaves a fixed, negatively charged acceptor.

So a thin layer on either side of the boundary is stripped of mobile carriers and contains fixed charge: positive on the n side and negative on the p side. This is the **depletion region**. The fixed charges set up an electric field pointing from n to p, which pushes carriers back against the diffusion. Equilibrium is reached when the two effects balance. The field corresponds to a potential difference across the junction, the **built-in potential**

$$V_{bi} = V_T\ln\frac{N_A N_D}{n_i^2} \qquad\text{where}\qquad V_T = \frac{kT}{q}$$

Here $N_A$ and $N_D$ are the acceptor and donor concentrations, $n_i$ is the carrier concentration of pure silicon, $k = 1.381 \times 10^{-23}\ \text{J/K}$ is Boltzmann's constant and $T$ is the absolute temperature. The quantity $V_T$ is the **thermal voltage**: 25.9 mV at 300 K. For $N_A = N_D = 10^{16}\ \text{cm}^{-3}$ and $n_i = 10^{10}\ \text{cm}^{-3}$, $V_{bi} = 0.0259 \times \ln 10^{12} = 0.71\ \text{V}$.

```figure
caption: A pn junction and its circuit symbol. Diffusion of carriers across the boundary leaves a depletion region of fixed charge, and its electric field forms a barrier that an applied forward voltage lowers.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <rect x="120" y="70" width="200" height="120" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="400" y="70" width="200" height="120" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="320" y="70" width="80" height="120" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="340" cy="95" r="10" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="335" y1="95" x2="345" y2="95" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <circle cx="340" cy="130" r="10" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="335" y1="130" x2="345" y2="130" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <circle cx="340" cy="165" r="10" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="335" y1="165" x2="345" y2="165" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <circle cx="380" cy="95" r="10" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="375" y1="95" x2="385" y2="95" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="380" y1="90" x2="380" y2="100" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <circle cx="380" cy="130" r="10" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="375" y1="130" x2="385" y2="130" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="380" y1="125" x2="380" y2="135" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <circle cx="380" cy="165" r="10" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="375" y1="165" x2="385" y2="165" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="380" y1="160" x2="380" y2="170" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <circle cx="150" cy="95" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="200" cy="150" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="250" cy="100" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="180" cy="120" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="280" cy="160" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="230" cy="135" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="290" cy="110" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="150" cy="165" r="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="430" cy="100" r="4.5" fill="#eef3e2"/>
  <circle cx="480" cy="160" r="4.5" fill="#eef3e2"/>
  <circle cx="530" cy="105" r="4.5" fill="#eef3e2"/>
  <circle cx="570" cy="150" r="4.5" fill="#eef3e2"/>
  <circle cx="450" cy="140" r="4.5" fill="#eef3e2"/>
  <circle cx="510" cy="135" r="4.5" fill="#eef3e2"/>
  <circle cx="560" cy="95" r="4.5" fill="#eef3e2"/>
  <circle cx="420" cy="170" r="4.5" fill="#eef3e2"/>
  <path d="M40 130 L120 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M600 130 L680 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="220" y="58" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">p-type: mobile holes</text>
  <text x="500" y="58" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">n-type: mobile electrons</text>
  <line x1="396" y1="36" x2="326" y2="36" stroke="#f0a173" stroke-width="3" marker-end="url(#aa)"/>
  <text x="360" y="24" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">built-in field E</text>
  <text x="360" y="212" fill="#a9bfb2" font-size="14" text-anchor="middle">depletion region</text>
  <text x="360" y="230" fill="#a9bfb2" font-size="13" text-anchor="middle">(no mobile carriers)</text>
  <text x="40" y="116" fill="#a9bfb2" font-size="14">anode</text>
  <text x="680" y="116" fill="#a9bfb2" font-size="14" text-anchor="end">cathode</text>
  <path d="M220 290 L348 290" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M372 290 L500 290" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(360 290)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round"/></g>
  <line class="flow" x1="236" y1="318" x2="300" y2="318" stroke="#e4eeb2" stroke-width="3" marker-end="url(#al)"/>
  <text x="312" y="323" fill="#e4eeb2" font-size="14">forward current: p to n</text>
  <text x="206" y="295" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="end">A</text>
  <text x="514" y="295" fill="#eef3e2" font-size="16" font-weight="600">K</text>
</svg>
```

Now apply a voltage.

- **Forward bias** (p side positive). The applied voltage opposes the built-in field and lowers the barrier. The number of carriers with enough thermal energy to cross rises *exponentially* with the reduction in barrier height, so current rises very steeply.
- **Reverse bias** (n side positive). The barrier is raised and the depletion region widens. Only the few minority carriers generated thermally near the junction are swept across. The current is tiny and almost independent of voltage.

Both cases are described by one equation, the **Shockley diode equation**:

$$I = I_S\left(e^{V/(nV_T)} - 1\right)$$

$I_S$ is the **saturation current**, typically $10^{-15}$ to $10^{-9}$ A for small silicon diodes, and $n$ is an ideality factor between 1 and 2. For a reverse voltage of more than a few tenths of a volt, $I \approx -I_S$. For forward bias the exponential dominates, and two consequences are worth remembering.

- Multiplying the current by 10 raises the voltage by only $nV_T\ln 10 \approx 60\ \text{mV}$ (for $n = 1$). Over the whole useful range of current, from a milliampere to an ampere, the forward voltage of a silicon diode stays between about 0.6 and 0.8 V. This is the origin of the "0.7 V" rule.
- At a fixed current the forward voltage falls by about 2 mV for each kelvin rise in temperature. A diode is a simple thermometer, and this effect will matter later.

If the reverse voltage is made large enough the junction **breaks down** and conducts heavily. In a rectifier diode this is a limit to be avoided. A **Zener diode** is made to break down at a precise voltage and is used that way round as a voltage reference.

## Diodes in circuits

A diode is non-linear, so superposition and Thévenin's theorem do not apply to it directly. Three levels of model are used.

| Model | Forward | Reverse | Use it for |
|---|---|---|---|
| Ideal | short circuit | open circuit | understanding what a circuit does |
| Constant drop | 0.7 V source (silicon) | open circuit | most hand calculations |
| Exponential | Shockley equation | $-I_S$ | precise work, simulation |

To use the first two models, *assume* a state for each diode (on or off), solve the resulting linear circuit, and check: an "on" diode must carry forward current, and an "off" diode must have less than its turn-on voltage across it. If the check fails, the assumption was wrong.

A **light-emitting diode (LED)** is a pn junction in a material whose band gap corresponds to visible light. When an electron and a hole recombine at the junction, the energy is released as a photon of energy close to the band gap, $E = hc/\lambda$. With $hc = 1240\ \text{eV nm}$, red light at 630 nm needs 1.97 eV and blue at 450 nm needs 2.76 eV. The forward voltage of an LED is therefore roughly its photon energy in electronvolts: about 2 V for red, about 3 V for blue and white. Because the current rises exponentially with voltage, an LED must never be connected straight to a voltage source. Something must set the current.

> [!real] The blue LED and the end of the light bulb
> Red and green LEDs existed from the 1960s, but white light needs blue, and an efficient blue LED needed high-quality gallium nitride, which resisted every attempt for two decades. Isamu Akasaki, Hiroshi Amano and Shuji Nakamura solved it in Japan in the early 1990s and received the 2014 Nobel Prize in Physics. A white LED is a blue LED coated with a phosphor that converts part of its light to yellow. LED lamps now produce the same light as a filament bulb for roughly a tenth of the electrical power.

### Worked example: a resistor for a white LED

A white LED has a forward voltage of 3.0 V at its rated current of 20 mA. (a) Choose a series resistor for a 5.0 V supply and find the efficiency. (b) Repeat for a 12 V supply. (c) Suggest a better arrangement at 12 V.

**(a)** The resistor must drop the difference: $R = \dfrac{5.0 - 3.0}{0.020} = 100\ \Omega$. It dissipates $0.020^2 \times 100 = 0.040\ \text{W}$ and the LED receives $3.0 \times 0.020 = 0.060\ \text{W}$. Efficiency $= 3.0/5.0 = 60\%$.

**(b)** $R = \dfrac{12 - 3.0}{0.020} = 450\ \Omega$, dissipating 0.18 W. Efficiency $= 3.0/12 = 25\%$. Three quarters of the power heats the resistor.

**(c)** Put three LEDs in series. They need 9.0 V between them, so $R = (12 - 9.0)/0.020 = 150\ \Omega$ and the efficiency is $9.0/12 = 75\%$, with three times the light for the same current. This is exactly how 12 V LED strip is built: groups of three LEDs with one resistor.

### Worked example: finding an operating point exactly

A silicon diode with $I_S = 1.0 \times 10^{-14}\ \text{A}$ and $n = 1$ is connected in series with a 1.0 kΩ resistor across a 3.0 V supply. Find the current and the diode voltage at 300 K.

**Two equations.** The resistor and supply give a straight line, the **load line**: $I = \dfrac{3.0 - V}{1000}$. The diode gives $V = V_T\ln\dfrac{I}{I_S}$ (the $-1$ is negligible in forward bias). They cannot be solved algebraically, but iteration converges quickly because the diode voltage changes so little.

**Guess** $V = 0.70\ \text{V}$. Then $I = (3.0 - 0.70)/1000 = 2.300\ \text{mA}$.

**Improve.** $V = 0.02585\ln\dfrac{2.300 \times 10^{-3}}{10^{-14}} = 0.02585 \times 26.16 = 0.6763\ \text{V}$.

**Repeat.** $I = (3.0 - 0.6763)/1000 = 2.324\ \text{mA}$, and then $V = 0.02585\ln(2.324 \times 10^{11}) = 0.6766\ \text{V}$.

The answer has settled: $I = 2.32\ \text{mA}$ and $V = 0.677\ \text{V}$. The constant-drop model gave 2.30 mA at the first step, an error of 1%. That is why the 0.7 V model is good enough for most design.

```figure
caption: The operating point is where the diode's exponential curve crosses the load line set by the supply and the resistor. Because the curve is so steep, the diode voltage is close to 0.7 V for almost any load line.
<svg viewBox="0 0 720 350">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="90" y1="290" x2="680" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="90" y1="290" x2="90" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="90" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <line x1="188.3" y1="290" x2="188.3" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="188.3" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <line x1="286.7" y1="290" x2="286.7" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="286.7" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <line x1="385" y1="290" x2="385" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="385" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1.5</text>
  <line x1="483.3" y1="290" x2="483.3" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="483.3" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <line x1="581.7" y1="290" x2="581.7" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="581.7" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">2.5</text>
  <line x1="680" y1="290" x2="680" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="680" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <line x1="84" y1="290" x2="90" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="295" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="84" y1="218.6" x2="90" y2="218.6" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="223.6" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <line x1="84" y1="147.1" x2="90" y2="147.1" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="152.1" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <line x1="84" y1="75.7" x2="90" y2="75.7" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="78" y="80.7" fill="#a9bfb2" font-size="13" text-anchor="end">3</text>
  <text x="385" y="338" fill="#a9bfb2" font-size="15" text-anchor="middle">Diode voltage (V)</text>
  <text x="46" y="165" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 46 165)">Current (mA)</text>
  <line x1="90" y1="75.7" x2="680" y2="290" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <path d="M90 290 L90.7 290 L91.4 290 L92 290 L92.7 290 L93.4 290 L94.1 290 L94.7 290 L95.4 290 L96.1 290 L96.8 290 L97.4 290 L98.1 290 L98.8 290 L99.5 290 L100.1 290 L100.8 290 L101.5 290 L102.2 290 L102.8 290 L103.5 290 L104.2 290 L104.9 290 L105.5 290 L106.2 290 L106.9 290 L107.6 290 L108.2 290 L108.9 290 L109.6 290 L110.3 290 L110.9 290 L111.6 290 L112.3 290 L113 290 L113.7 290 L114.3 290 L115 290 L115.7 290 L116.4 290 L117 290 L117.7 290 L118.4 290 L119.1 290 L119.7 290 L120.4 290 L121.1 290 L121.8 290 L122.4 290 L123.1 290 L123.8 290 L124.5 290 L125.1 290 L125.8 290 L126.5 290 L127.2 290 L127.8 290 L128.5 290 L129.2 290 L129.9 290 L130.5 290 L131.2 290 L131.9 290 L132.6 290 L133.2 290 L133.9 290 L134.6 290 L135.3 290 L135.9 290 L136.6 290 L137.3 290 L138 290 L138.7 290 L139.3 290 L140 290 L140.7 290 L141.4 290 L142 290 L142.7 290 L143.4 290 L144.1 290 L144.7 290 L145.4 290 L146.1 290 L146.8 290 L147.4 290 L148.1 290 L148.8 290 L149.5 290 L150.1 290 L150.8 290 L151.5 290 L152.2 290 L152.8 290 L153.5 290 L154.2 290 L154.9 290 L155.5 290 L156.2 290 L156.9 290 L157.6 290 L158.2 290 L158.9 290 L159.6 290 L160.3 290 L161 290 L161.6 290 L162.3 290 L163 290 L163.7 290 L164.3 290 L165 290 L165.7 290 L166.4 290 L167 290 L167.7 290 L168.4 290 L169.1 290 L169.7 290 L170.4 290 L171.1 290 L171.8 290 L172.4 290 L173.1 290 L173.8 290 L174.5 290 L175.1 290 L175.8 290 L176.5 290 L177.2 290 L177.8 290 L178.5 290 L179.2 290 L179.9 290 L180.5 290 L181.2 290 L181.9 289.9 L182.6 289.9 L183.2 289.9 L183.9 289.9 L184.6 289.9 L185.3 289.9 L186 289.9 L186.6 289.9 L187.3 289.9 L188 289.8 L188.7 289.8 L189.3 289.8 L190 289.8 L190.7 289.7 L191.4 289.7 L192 289.6 L192.7 289.6 L193.4 289.5 L194.1 289.4 L194.7 289.4 L195.4 289.3 L196.1 289.2 L196.8 289.1 L197.4 288.9 L198.1 288.8 L198.8 288.6 L199.5 288.4 L200.1 288.2 L200.8 287.9 L201.5 287.6 L202.2 287.3 L202.8 286.9 L203.5 286.4 L204.2 285.9 L204.9 285.4 L205.5 284.7 L206.2 283.9 L206.9 283.1 L207.6 282.1 L208.3 281 L208.9 279.7 L209.6 278.2 L210.3 276.6 L211 274.7 L211.6 272.5 L212.3 270 L213 267.1 L213.7 263.9 L214.3 260.2 L215 255.9 L215.7 251.1 L216.4 245.6 L217 239.3 L217.7 232.1 L218.4 223.8 L219.1 214.4 L219.7 203.7 L220.4 191.4 L221.1 177.4 L221.8 161.4 L222.4 143.1 L223.1 122.2 L223.8 98.4 L224.5 71.1 L225.1 40" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="223.1" y1="124" x2="223.1" y2="290" stroke="#f0a173" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"/>
  <line x1="90" y1="124" x2="223.1" y2="124" stroke="#f0a173" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6"/>
  <circle cx="223.1" cy="124" r="7" fill="#f0a173"/>
  <text x="239.1" y="114" fill="#f0a173" font-size="15" font-weight="600">operating point: 0.68 V, 2.32 mA</text>
  <text x="231.6" y="54.3" fill="#e4eeb2" font-size="15" font-weight="600">diode</text>
  <text x="463.7" y="197.4" fill="#eef3e2" font-size="14" font-weight="600">load line: I = (3 V − V) / 1 kΩ</text>
  <text x="97.9" y="65.7" fill="#a9bfb2" font-size="13">3 V / 1 kΩ</text>
  <text x="676.1" y="278" fill="#a9bfb2" font-size="13" text-anchor="end">3 V</text>
</svg>
```

## Rectifiers and DC power supplies

Electricity arrives from the mains as AC, a voltage that reverses 50 or 60 times a second. Electronics needs DC. Converting one to the other is **rectification**, the diode's oldest job. A sinusoidal voltage quoted as $V_{rms}$ has a peak value $V_p = \sqrt2\,V_{rms}$ ([[electrical/ac-circuits]] explains why).

- A **half-wave rectifier** is one diode in series with the load. It passes the positive half-cycles and blocks the negative ones. Half the time there is no output.
- A **bridge rectifier** uses four diodes. On each half-cycle two of them conduct, steering the current through the load in the same direction. The output is the absolute value of the input, less two diode drops: $V_{peak,out} = V_p - 2V_D$.

The rectified output still falls to zero twice per cycle. A **smoothing capacitor** across the load fixes that. A capacitor stores charge $q = Cv$, so drawing a current $I$ from it for a time $\Delta t$ lowers its voltage by $\Delta V = I\,\Delta t/C$ ([[electrical/transients]] treats capacitors fully). The capacitor is charged to the peak by the diodes and then supplies the load alone until the next peak arrives. For a bridge rectifier that interval is about half a mains period, $1/(2f)$, so the peak-to-peak **ripple** is approximately

$$\Delta V \approx \frac{I_{load}}{2fC}$$

For a half-wave rectifier the gap is a whole period and the ripple is twice as large. The approximation assumes the ripple is small compared with the peak voltage, so that the load current is nearly constant and the diodes conduct only briefly near each peak.

Each diode must also withstand the reverse voltage applied when it is off, the **peak inverse voltage**. In a bridge this is about $V_p$.

```figure
caption: A bridge rectifier steers both half-cycles through the load in the same direction. The capacitor charges to the peak and then supplies the load between peaks, leaving a small sawtooth ripple.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M50 146 L50 60 L200 60 L200 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M50 194 L50 280 L200 280 L200 250" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(50 170)"><circle r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-13 0c4 -14 9 -14 13 0c4 14 9 14 13 0" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M120 170 L200 90 L280 170 L200 250 L120 170" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(160 130) rotate(-45)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(160 210) rotate(45)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(240 130) rotate(45)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/></g>
  <g transform="translate(240 210) rotate(-45)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/></g>
  <path d="M120 170 L96 170 L96 196" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80 196h32M86 203h20M92 210h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M280 170 L310 170 L310 100 L430 100" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="350" cy="100" r="4.5" fill="#eef3e2"/>
  <path d="M350 100 L350 159" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M350 171 L350 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(350 165) rotate(90)"><line x1="-6" y1="-18" x2="-6" y2="18" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/><line x1="6" y1="-18" x2="6" y2="18" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/></g>
  <path d="M334 226h32M340 233h20M346 240h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M430 100 L430 132" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(430 162) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M430 192 L430 226" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M414 226h32M420 233h20M426 240h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="330" y="150" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">C</text>
  <text x="452" y="158" fill="#eef3e2" font-size="14">load</text>
  <text x="452" y="176" fill="#eef3e2" font-size="14">RL</text>
  <text x="300" y="90" fill="#eef3e2" font-size="18" font-weight="600" text-anchor="middle">+</text>
  <text x="100" y="46" fill="#a9bfb2" font-size="14" text-anchor="middle">AC in</text>
  <text x="240" y="318" fill="#a9bfb2" font-size="14" text-anchor="middle">Bridge rectifier with smoothing capacitor</text>
  <line x1="510" y1="270" x2="700" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="510" y1="270" x2="510" y2="70" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="504" y1="270" x2="510" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="498" y="275" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="504" y1="96.1" x2="510" y2="96.1" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="498" y="101.1" fill="#a9bfb2" font-size="13" text-anchor="end">Vp</text>
  <path d="M510 270 L510.9 259.1 L511.9 248.2 L512.9 237.4 L513.8 226.7 L514.8 216.3 L515.7 206 L516.6 196 L517.6 186.2 L518.5 176.8 L519.5 167.8 L520.5 159.1 L521.4 150.9 L522.4 143.2 L523.3 136 L524.3 129.3 L525.2 123.2 L526.1 117.6 L527.1 112.6 L528 108.3 L529 104.6 L530 101.6 L530.9 99.2 L531.9 97.5 L532.8 96.4 L533.8 96.1 L534.7 96.4 L535.6 97.5 L536.6 99.2 L537.5 101.6 L538.5 104.6 L539.5 108.3 L540.4 112.6 L541.4 117.6 L542.3 123.2 L543.3 129.3 L544.2 136 L545.1 143.2 L546.1 150.9 L547 159.1 L548 167.8 L549 176.8 L549.9 186.2 L550.9 196 L551.8 206 L552.8 216.3 L553.7 226.7 L554.6 237.4 L555.6 248.2 L556.5 259.1 L557.5 270 L558.5 259.1 L559.4 248.2 L560.4 237.4 L561.3 226.7 L562.3 216.3 L563.2 206 L564.1 196 L565.1 186.2 L566 176.8 L567 167.8 L568 159.1 L568.9 150.9 L569.9 143.2 L570.8 136 L571.8 129.3 L572.7 123.2 L573.6 117.6 L574.6 112.6 L575.5 108.3 L576.5 104.6 L577.5 101.6 L578.4 99.2 L579.4 97.5 L580.3 96.4 L581.3 96.1 L582.2 96.4 L583.1 97.5 L584.1 99.2 L585 101.6 L586 104.6 L587 108.3 L587.9 112.6 L588.9 117.6 L589.8 123.2 L590.8 129.3 L591.7 136 L592.6 143.2 L593.6 150.9 L594.5 159.1 L595.5 167.8 L596.5 176.8 L597.4 186.2 L598.4 196 L599.3 206 L600.3 216.3 L601.2 226.7 L602.1 237.4 L603.1 248.2 L604 259.1 L605 270 L606 259.1 L606.9 248.2 L607.9 237.4 L608.8 226.7 L609.8 216.3 L610.7 206 L611.6 196 L612.6 186.2 L613.5 176.8 L614.5 167.8 L615.5 159.1 L616.4 150.9 L617.4 143.2 L618.3 136 L619.3 129.3 L620.2 123.2 L621.1 117.6 L622.1 112.6 L623 108.3 L624 104.6 L625 101.6 L625.9 99.2 L626.9 97.5 L627.8 96.4 L628.8 96.1 L629.7 96.4 L630.6 97.5 L631.6 99.2 L632.5 101.6 L633.5 104.6 L634.5 108.3 L635.4 112.6 L636.4 117.6 L637.3 123.2 L638.3 129.3 L639.2 136 L640.1 143.2 L641.1 150.9 L642 159.1 L643 167.8 L644 176.8 L644.9 186.2 L645.9 196 L646.8 206 L647.8 216.3 L648.7 226.7 L649.6 237.4 L650.6 248.2 L651.5 259.1 L652.5 270 L653.5 259.1 L654.4 248.2 L655.4 237.4 L656.3 226.7 L657.3 216.3 L658.2 206 L659.1 196 L660.1 186.2 L661 176.8 L662 167.8 L663 159.1 L663.9 150.9 L664.9 143.2 L665.8 136 L666.8 129.3 L667.7 123.2 L668.6 117.6 L669.6 112.6 L670.5 108.3 L671.5 104.6 L672.5 101.6 L673.4 99.2 L674.4 97.5 L675.3 96.4 L676.3 96.1 L677.2 96.4 L678.1 97.5 L679.1 99.2 L680 101.6 L681 104.6 L682 108.3 L682.9 112.6 L683.9 117.6 L684.8 123.2 L685.8 129.3 L686.7 136 L687.6 143.2 L688.6 150.9 L689.5 159.1 L690.5 167.8 L691.5 176.8 L692.4 186.2 L693.4 196 L694.3 206 L695.3 216.3 L696.2 226.7 L697.1 237.4 L698.1 248.2 L699 259.1 L700 270" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 5"/>
  <path d="M510 270 L510.5 264.5 L510.9 259.1 L511.4 253.6 L511.9 248.2 L512.4 242.8 L512.9 237.4 L513.3 232.1 L513.8 226.7 L514.3 221.5 L514.8 216.3 L515.2 211.1 L515.7 206 L516.2 200.9 L516.6 196 L517.1 191 L517.6 186.2 L518.1 181.5 L518.5 176.8 L519 172.2 L519.5 167.8 L520 163.4 L520.5 159.1 L520.9 155 L521.4 150.9 L521.9 147 L522.4 143.2 L522.8 139.5 L523.3 136 L523.8 132.6 L524.3 129.3 L524.7 126.2 L525.2 123.2 L525.7 120.3 L526.1 117.6 L526.6 115 L527.1 112.6 L527.6 110.4 L528 108.3 L528.5 106.4 L529 104.6 L529.5 103 L530 101.6 L530.4 100.3 L530.9 99.2 L531.4 98.2 L531.9 97.5 L532.3 96.9 L532.8 96.4 L533.3 96.2 L533.8 96.1 L534.2 96.2 L534.7 96.4 L535.2 96.8 L535.6 97.3 L536.1 97.7 L536.6 98.1 L537.1 98.5 L537.5 98.9 L538 99.4 L538.5 99.8 L539 100.2 L539.5 100.6 L539.9 101 L540.4 101.4 L540.9 101.9 L541.4 102.3 L541.8 102.7 L542.3 103.1 L542.8 103.5 L543.3 103.9 L543.7 104.4 L544.2 104.8 L544.7 105.2 L545.1 105.6 L545.6 106 L546.1 106.4 L546.6 106.9 L547 107.3 L547.5 107.7 L548 108.1 L548.5 108.5 L549 109 L549.4 109.4 L549.9 109.8 L550.4 110.2 L550.9 110.6 L551.3 111 L551.8 111.5 L552.3 111.9 L552.8 112.3 L553.2 112.7 L553.7 113.1 L554.2 113.5 L554.6 114 L555.1 114.4 L555.6 114.8 L556.1 115.2 L556.5 115.6 L557 116 L557.5 116.5 L558 116.9 L558.5 117.3 L558.9 117.7 L559.4 118.1 L559.9 118.6 L560.4 119 L560.8 119.4 L561.3 119.8 L561.8 120.2 L562.3 120.6 L562.7 121.1 L563.2 121.5 L563.7 121.9 L564.1 122.3 L564.6 122.7 L565.1 123.1 L565.6 123.6 L566 124 L566.5 124.4 L567 124.8 L567.5 125.2 L568 125.6 L568.4 126.1 L568.9 126.5 L569.4 126.9 L569.9 127.3 L570.3 127.7 L570.8 128.2 L571.3 128.6 L571.8 129 L572.2 126.2 L572.7 123.2 L573.2 120.3 L573.6 117.6 L574.1 115 L574.6 112.6 L575.1 110.4 L575.5 108.3 L576 106.4 L576.5 104.6 L577 103 L577.5 101.6 L577.9 100.3 L578.4 99.2 L578.9 98.2 L579.4 97.5 L579.8 96.9 L580.3 96.4 L580.8 96.2 L581.3 96.1 L581.7 96.2 L582.2 96.4 L582.7 96.8 L583.1 97.3 L583.6 97.7 L584.1 98.1 L584.6 98.5 L585 98.9 L585.5 99.4 L586 99.8 L586.5 100.2 L587 100.6 L587.4 101 L587.9 101.4 L588.4 101.9 L588.9 102.3 L589.3 102.7 L589.8 103.1 L590.3 103.5 L590.8 103.9 L591.2 104.4 L591.7 104.8 L592.2 105.2 L592.6 105.6 L593.1 106 L593.6 106.4 L594.1 106.9 L594.5 107.3 L595 107.7 L595.5 108.1 L596 108.5 L596.5 109 L596.9 109.4 L597.4 109.8 L597.9 110.2 L598.4 110.6 L598.8 111 L599.3 111.5 L599.8 111.9 L600.3 112.3 L600.7 112.7 L601.2 113.1 L601.7 113.5 L602.1 114 L602.6 114.4 L603.1 114.8 L603.6 115.2 L604 115.6 L604.5 116 L605 116.5 L605.5 116.9 L606 117.3 L606.4 117.7 L606.9 118.1 L607.4 118.6 L607.9 119 L608.3 119.4 L608.8 119.8 L609.3 120.2 L609.8 120.6 L610.2 121.1 L610.7 121.5 L611.2 121.9 L611.6 122.3 L612.1 122.7 L612.6 123.1 L613.1 123.6 L613.5 124 L614 124.4 L614.5 124.8 L615 125.2 L615.5 125.6 L615.9 126.1 L616.4 126.5 L616.9 126.9 L617.4 127.3 L617.8 127.7 L618.3 128.2 L618.8 128.6 L619.3 129 L619.7 126.2 L620.2 123.2 L620.7 120.3 L621.1 117.6 L621.6 115 L622.1 112.6 L622.6 110.4 L623 108.3 L623.5 106.4 L624 104.6 L624.5 103 L625 101.6 L625.4 100.3 L625.9 99.2 L626.4 98.2 L626.9 97.5 L627.3 96.9 L627.8 96.4 L628.3 96.2 L628.8 96.1 L629.2 96.2 L629.7 96.4 L630.2 96.8 L630.6 97.3 L631.1 97.7 L631.6 98.1 L632.1 98.5 L632.5 98.9 L633 99.4 L633.5 99.8 L634 100.2 L634.5 100.6 L634.9 101 L635.4 101.4 L635.9 101.9 L636.4 102.3 L636.8 102.7 L637.3 103.1 L637.8 103.5 L638.3 103.9 L638.7 104.4 L639.2 104.8 L639.7 105.2 L640.1 105.6 L640.6 106 L641.1 106.4 L641.6 106.9 L642 107.3 L642.5 107.7 L643 108.1 L643.5 108.5 L644 109 L644.4 109.4 L644.9 109.8 L645.4 110.2 L645.9 110.6 L646.3 111 L646.8 111.5 L647.3 111.9 L647.8 112.3 L648.2 112.7 L648.7 113.1 L649.2 113.5 L649.6 114 L650.1 114.4 L650.6 114.8 L651.1 115.2 L651.5 115.6 L652 116 L652.5 116.5 L653 116.9 L653.5 117.3 L653.9 117.7 L654.4 118.1 L654.9 118.6 L655.4 119 L655.8 119.4 L656.3 119.8 L656.8 120.2 L657.3 120.6 L657.7 121.1 L658.2 121.5 L658.7 121.9 L659.1 122.3 L659.6 122.7 L660.1 123.1 L660.6 123.6 L661 124 L661.5 124.4 L662 124.8 L662.5 125.2 L663 125.6 L663.4 126.1 L663.9 126.5 L664.4 126.9 L664.9 127.3 L665.3 127.7 L665.8 128.2 L666.3 128.6 L666.8 129 L667.2 126.2 L667.7 123.2 L668.2 120.3 L668.6 117.6 L669.1 115 L669.6 112.6 L670.1 110.4 L670.5 108.3 L671 106.4 L671.5 104.6 L672 103 L672.5 101.6 L672.9 100.3 L673.4 99.2 L673.9 98.2 L674.4 97.5 L674.8 96.9 L675.3 96.4 L675.8 96.2 L676.3 96.1 L676.7 96.2 L677.2 96.4 L677.7 96.8 L678.1 97.3 L678.6 97.7 L679.1 98.1 L679.6 98.5 L680 98.9 L680.5 99.4 L681 99.8 L681.5 100.2 L682 100.6 L682.4 101 L682.9 101.4 L683.4 101.9 L683.9 102.3 L684.3 102.7 L684.8 103.1 L685.3 103.5 L685.8 103.9 L686.2 104.4 L686.7 104.8 L687.2 105.2 L687.6 105.6 L688.1 106 L688.6 106.4 L689.1 106.9 L689.5 107.3 L690 107.7 L690.5 108.1 L691 108.5 L691.5 109 L691.9 109.4 L692.4 109.8 L692.9 110.2 L693.4 110.6 L693.8 111 L694.3 111.5 L694.8 111.9 L695.3 112.3 L695.7 112.7 L696.2 113.1 L696.7 113.5 L697.1 114 L697.6 114.4 L698.1 114.8 L698.6 115.2 L699 115.6 L699.5 116 L700 116.5" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="634.5" y1="96.1" x2="634.5" y2="132.6" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="629.7" y1="96.1" x2="639.2" y2="96.1" stroke="#f0a173" stroke-width="2" stroke-linecap="round"/>
  <line x1="629.7" y1="132.6" x2="639.2" y2="132.6" stroke="#f0a173" stroke-width="2" stroke-linecap="round"/>
  <text x="634.5" y="86.1" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">ripple ΔV</text>
  <text x="605" y="294" fill="#a9bfb2" font-size="14" text-anchor="middle">time</text>
  <text x="605" y="318" fill="#a9bfb2" font-size="14" text-anchor="middle">dashed: no capacitor</text>
</svg>
```

### Worked example: designing an unregulated supply

A transformer gives 12 V RMS at 50 Hz. It feeds a bridge rectifier (0.7 V per diode) and a smoothing capacitor, and the load draws 0.50 A. (a) Find the peak output voltage. (b) Choose a capacitor for at most 1.5 V of ripple. (c) Find the minimum and average output voltage with the nearest standard capacitor, 3300 µF. (d) What reverse voltage must the diodes withstand?

**(a)** $V_p = 12\sqrt2 = 16.97\ \text{V}$. Two diodes conduct at a time, so the output peaks at $16.97 - 1.4 = 15.6\ \text{V}$.

**(b)** $C = \dfrac{I}{2f\,\Delta V} = \dfrac{0.50}{2 \times 50 \times 1.5} = 3.33 \times 10^{-3}\ \text{F} = 3300\ \mu\text{F}$.

**(c)** With 3300 µF, $\Delta V = \dfrac{0.50}{100 \times 3300 \times 10^{-6}} = 1.52\ \text{V}$. The output swings between 15.6 V and $15.6 - 1.52 = 14.1\ \text{V}$, with an average of about 14.8 V.

**(d)** Each off diode sees about $V_p - 0.7 = 16.3\ \text{V}$. In practice a 50 V or 100 V part is used to allow for mains surges.

Notice that a "12 V" transformer gives nearly 15 V DC at this load, and more at light load. A **regulator** follows the capacitor to produce a steady voltage, and it needs its input to stay above its output at the bottom of the ripple.

The simplest regulator is a Zener diode fed through a resistor from the unregulated supply, with the load in parallel with the Zener. The resistor carries the load current plus the Zener current, and the Zener takes up whatever the load does not use. It works only for small currents, because the Zener must dissipate the full power when the load is disconnected.

## The bipolar junction transistor

A **bipolar junction transistor (BJT)** is two pn junctions back to back, sharing a very thin middle layer. In an **npn** transistor the layers are an n-type **emitter**, a thin p-type **base** and an n-type **collector**.

Forward-bias the base-emitter junction and electrons flow from the emitter into the base. The base is so thin, and so lightly doped, that almost all of these electrons pass straight through it and are swept into the collector by the field of the reverse-biased base-collector junction. Only a small fraction recombine in the base and have to be replaced by current from the base terminal. The result is that a small base current $I_B$ controls a much larger collector current $I_C$:

$$I_C = \beta I_B \qquad I_E = I_C + I_B = (\beta + 1)I_B$$

The **current gain** $\beta$ is typically 50 to 300. It varies widely between transistors of the same type and with temperature, so good designs never depend on its exact value. More fundamentally, the collector current is set by the base-emitter voltage through the same exponential as a diode: $I_C = I_S\,e^{V_{BE}/V_T}$.

A BJT has three regions of operation.

| Region | Condition | Behaviour | Used as |
|---|---|---|---|
| Cut-off | $V_{BE}$ below about 0.6 V | $I_C \approx 0$ | open switch |
| Active | $V_{BE} \approx 0.7$ V, $V_{CE}$ above about 0.3 V | $I_C = \beta I_B$, independent of $V_{CE}$ | amplifier |
| Saturation | both junctions forward biased | $V_{CE} \approx 0.2$ V, $I_C < \beta I_B$ | closed switch |

**The BJT as a switch.** Put the load between the supply and the collector, and ground the emitter. With no base current the transistor is cut off and the load is off. Supply enough base current and the collector voltage falls until the transistor saturates at $V_{CE(sat)} \approx 0.2\ \text{V}$. The load current is then set by the load, not by the transistor: $I_C = (V_{CC} - V_{CE(sat)})/R_{load}$. To guarantee saturation in spite of the spread in $\beta$, designers supply far more base current than $I_C/\beta$, commonly $I_C/10$ to $I_C/20$.

```figure
caption: Two low-side switches driven from a microcontroller pin. The BJT needs a steady base current, set by RB. The MOSFET needs only a gate voltage, with a small series resistor to limit the charging current and a pull-down to keep it off during start-up. Both inductive loads have a flyback diode.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="150" y1="60" x2="300" y2="60" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="225" y="44" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">+5 V</text>
  <path d="M206 60 L206 78" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(206 114) rotate(90)"><path d="M-36 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0a9 9 0 0 1 18 0" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M206 150 L206 180" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(190 220)"><path d="M-34 0H-6M-6 -18V18M-6 -8L16 -24V-40M-6 8L16 24V40" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 24L5.5 22.5L11 15Z" fill="#eef3e2"/></g>
  <path d="M206 260 L206 286" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M190 286h32M196 293h20M202 300h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M206 160 L270 160 L270 126" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M270 102 L270 60" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(270 114) rotate(-90)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/></g>
  <circle cx="206" cy="160" r="4.5" fill="#eef3e2"/>
  <circle cx="270" cy="60" r="4.5" fill="#eef3e2"/>
  <circle cx="206" cy="60" r="4.5" fill="#eef3e2"/>
  <path d="M40 220 L72 220" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(102 220)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M132 220 L156 220" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="102" y="198" fill="#eef3e2" font-size="15" text-anchor="middle">RB</text>
  <text x="40" y="246" fill="#a9bfb2" font-size="14">GPIO 3.3 V</text>
  <text x="188" y="112" fill="#eef3e2" font-size="14" text-anchor="end">relay</text>
  <text x="188" y="130" fill="#eef3e2" font-size="14" text-anchor="end">coil</text>
  <line x1="226" y1="240" x2="226" y2="278" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <text x="236" y="264" fill="#e4eeb2" font-size="14" font-weight="600">IC</text>
  <line x1="134" y1="204" x2="158" y2="204" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <text x="146" y="192" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">IB</text>
  <text x="170" y="326" fill="#a9bfb2" font-size="14" text-anchor="middle">npn transistor: current-driven</text>
  <line x1="500" y1="60" x2="660" y2="60" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="580" y="44" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">+12 V</text>
  <path d="M556 60 L556 84" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(556 110)"><circle r="26" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M-10 9V-9L0 4L10 -9V9" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path d="M556 136 L556 186" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(540 220)"><path d="M-34 0H-12M-12 -16V16M-3 -22V22M-3 -14H16V-34M-3 14H16V34" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 9L11 14L3 19Z" fill="#eef3e2"/></g>
  <path d="M556 254 L556 286" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M540 286h32M546 293h20M552 300h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M556 160 L630 160 L630 124" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M630 100 L630 60" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(630 112) rotate(-90)"><path d="M-12 -12L-12 12L12 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><line x1="12" y1="-12" x2="12" y2="12" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/></g>
  <circle cx="556" cy="160" r="4.5" fill="#eef3e2"/>
  <circle cx="630" cy="60" r="4.5" fill="#eef3e2"/>
  <circle cx="556" cy="60" r="4.5" fill="#eef3e2"/>
  <path d="M380 220 L420 220" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(450 220)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M480 220 L506 220" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="400" cy="220" r="4.5" fill="#eef3e2"/>
  <path d="M400 220 L400 232" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(400 262) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M400 292 L400 296" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M384 296h32M390 303h20M396 310h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="450" y="198" fill="#eef3e2" font-size="14" text-anchor="middle">100 Ω</text>
  <text x="384" y="266" fill="#eef3e2" font-size="14" text-anchor="end">100 kΩ</text>
  <text x="380" y="206" fill="#a9bfb2" font-size="14" text-anchor="end">GPIO</text>
  <text x="516" y="114" fill="#eef3e2" font-size="14" text-anchor="end">motor</text>
  <line x1="576" y1="192" x2="576" y2="230" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <text x="586" y="216" fill="#e4eeb2" font-size="14" font-weight="600">ID</text>
  <text x="560" y="326" fill="#a9bfb2" font-size="14" text-anchor="middle">n-channel MOSFET: voltage-driven</text>
</svg>
```

### Worked example: switching a relay from a microcontroller

A 5 V relay with a 70 Ω coil is to be switched by an npn transistor driven from a 3.3 V output pin that can supply 8 mA. The transistor has a minimum $\beta$ of 100. Choose the base resistor and find the power dissipated in the transistor.

**Collector current when on.** $I_C = \dfrac{5.0 - 0.2}{70} = 68.6\ \text{mA}$.

**Base current.** The bare minimum is $68.6/100 = 0.69\ \text{mA}$. Allowing for the spread in $\beta$, use $I_C/20 = 3.4\ \text{mA}$, which the pin can supply.

**Base resistor.** The pin is at 3.3 V and the base at 0.7 V:

$$R_B = \frac{3.3 - 0.7}{3.43\ \text{mA}} = 758\ \Omega \quad\rightarrow\quad \text{use } 680\ \Omega$$

With 680 Ω, $I_B = 2.6/680 = 3.8\ \text{mA}$.

**Power in the transistor.** $P = V_{CE}I_C + V_{BE}I_B = 0.2 \times 68.6 + 0.7 \times 3.8 = 16\ \text{mW}$. The transistor controls a third of a watt in the relay coil and barely warms up, because a saturated switch has almost no voltage across it.

**What if the base resistor were 100 kΩ?** Then $I_B = 26\ \mu\text{A}$ and the transistor would be in its active region with $I_C = 100 \times 26\ \mu\text{A} = 2.6\ \text{mA}$. The relay would not pull in. A switch must be driven fully on or fully off. Do not forget the flyback diode across the coil ([[electrical/transients]]).

## The MOSFET

The **metal-oxide-semiconductor field-effect transistor (MOSFET)** is the transistor in every digital chip and almost every modern power circuit. An n-channel MOSFET has two n-type regions, the **source** and the **drain**, set in a p-type body. Between them, on the surface, lies a thin layer of insulating oxide with a conducting **gate** on top.

With no gate voltage there is no conducting path: the drain-body junction is reverse biased. Apply a positive voltage to the gate and its electric field, acting through the oxide, repels holes from the surface and attracts electrons. Above the **threshold voltage** $V_{th}$ the surface becomes n-type and forms a **channel** joining source and drain. More gate voltage draws in more electrons and the channel conducts better.

```figure
caption: Cross-section of an n-channel MOSFET. The gate is insulated from the silicon, so it draws no steady current. Its electric field attracts electrons to the surface, where they form a conducting channel between source and drain.
<svg viewBox="0 0 720 345">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <rect x="150" y="170" width="420" height="130" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="180" y="170" width="110" height="48" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="430" y="170" width="110" height="48" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="290" y="158" width="140" height="12" fill="#f0a173" stroke="#f0a173" stroke-width="2"/>
  <rect x="290" y="128" width="140" height="30" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M292 176H428" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M235 170 L235 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M360 128 L360 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M485 170 L485 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M360 300 L360 326" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="235" y="78" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">source S</text>
  <text x="360" y="78" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">gate G</text>
  <text x="485" y="78" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">drain D</text>
  <text x="235" y="200" fill="#eef3e2" font-size="15" text-anchor="middle">n+</text>
  <text x="485" y="200" fill="#eef3e2" font-size="15" text-anchor="middle">n+</text>
  <text x="360" y="262" fill="#eef3e2" font-size="15" text-anchor="middle">p-type body</text>
  <text x="376" y="330" fill="#a9bfb2" font-size="13">body (joined to source)</text>
  <text x="590" y="148" fill="#eef3e2" font-size="14">gate electrode</text>
  <line x1="432" y1="143" x2="584" y2="143" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="590" y="172" fill="#f0a173" font-size="14">oxide insulator</text>
  <line x1="432" y1="165" x2="584" y2="168" stroke="#f0a173" stroke-width="2" stroke-linecap="round"/>
  <text x="360" y="206" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="middle">electron channel</text>
  <text x="360" y="224" fill="#e4eeb2" font-size="13" text-anchor="middle">when VGS is above Vth</text>
  <line x1="470" y1="40" x2="250" y2="40" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <text x="360" y="30" fill="#a9bfb2" font-size="13" text-anchor="middle">conventional current, drain to source</text>
</svg>
```

The gate is insulated, so it carries no steady current. A MOSFET is controlled by voltage, where a BJT is controlled by current. The gate does behave as a small capacitor, which must be charged and discharged every time the transistor switches.

With $V_{GS}$ the gate-source voltage and $V_{DS}$ the drain-source voltage, there are three regions.

| Region | Condition | Drain current | Used as |
|---|---|---|---|
| Cut-off | $V_{GS} < V_{th}$ | 0 | open switch |
| Triode (ohmic) | $V_{GS} > V_{th}$ and $V_{DS}$ small | $I_D \approx k(V_{GS} - V_{th})V_{DS}$ | closed switch: a resistance $R_{DS(on)}$ |
| Saturation | $V_{GS} > V_{th}$ and $V_{DS} > V_{GS} - V_{th}$ | $I_D = \tfrac12 k(V_{GS} - V_{th})^2$ | amplifier, current source |

The constant $k$, in A/V², depends on the carrier mobility, the oxide thickness and the shape of the channel. In the triode region the MOSFET looks like a resistor $R_{DS(on)} = 1/[k(V_{GS} - V_{th})]$, which can be a few milliohms in a power device.

**The MOSFET as a switch.** Three checks decide whether a MOSFET suits a job.

1. *Is it fully on at the gate voltage you have?* $R_{DS(on)}$ is quoted at a particular $V_{GS}$, often 10 V. A "logic-level" MOSFET is one specified at 4.5 V or lower. A gate voltage only just above $V_{th}$ leaves the device partly on, with a high resistance and a lot of heat.
2. *Conduction loss.* When on, it dissipates $P_{cond} = I^2R_{DS(on)}$.
3. *Switching loss.* During each transition the device briefly has both a large voltage across it and a large current through it. If the voltage and current ramp linearly over a total transition time $t_{sw}$ per cycle (rise plus fall), the energy lost per cycle is about $\tfrac12 VI\,t_{sw}$, so at a switching frequency $f$

$$P_{sw} \approx \tfrac12\,V\,I\,t_{sw}\,f$$

The transition time is set by how fast the gate can be charged: $t \approx Q_g/I_g$, where $Q_g$ is the **gate charge** from the datasheet and $I_g$ is the current the driver can supply.

### Worked example: a MOSFET switching a motor

A logic-level MOSFET with $R_{DS(on)} = 20\ \text{m}\Omega$ at $V_{GS} = 4.5\ \text{V}$ and total gate charge $Q_g = 20\ \text{nC}$ switches a 12 V, 10 A motor with PWM at 20 kHz. Assume the motor current is 10 A whenever the transistor is on. Find (a) the conduction loss when on, (b) the switching loss if the gate is driven directly from a microcontroller pin limited to 20 mA, and (c) the switching loss with a gate driver that supplies 1.0 A.

**(a)** $P_{cond} = 10^2 \times 0.020 = 2.0\ \text{W}$ while on. The voltage dropped across the switch is only $10 \times 0.020 = 0.20\ \text{V}$.

**(b)** Each transition takes $t = Q_g/I_g = 20 \times 10^{-9}/0.020 = 1.0\ \mu\text{s}$, so $t_{sw} = 2.0\ \mu\text{s}$ per cycle.

$$P_{sw} = \tfrac12 \times 12 \times 10 \times 2.0 \times 10^{-6} \times 20\,000 = 2.4\ \text{W}$$

The switching loss is larger than the conduction loss. A slowly driven MOSFET is the commonest reason home-built motor drivers overheat.

**(c)** With 1.0 A of gate drive each transition takes 20 ns, $t_{sw} = 40\ \text{ns}$, and $P_{sw} = \tfrac12 \times 12 \times 10 \times 40 \times 10^{-9} \times 20\,000 = 0.048\ \text{W}$, fifty times less. The average gate current is only $Q_g f = 0.40\ \text{mA}$, but it must be delivered in short, strong pulses. That is the job of a gate-driver chip.

At full duty the transistor wastes about 2 W while controlling 120 W: better than 98% efficient. No resistor-based control could approach that, and this is why power electronics is built on switches ([[electrical/electric-machines]] develops PWM drives).

> [!real] Silicon carbide in the electric car
> The inverter of an electric car chops the battery voltage into three-phase AC for the motor, switching hundreds of amperes at several hundred volts. For decades this was done with silicon IGBTs, a device combining a MOS gate with a bipolar output. The Tesla Model 3, launched in 2017, was the first mass-produced car to use silicon carbide MOSFETs in its main inverter. Silicon carbide has a band gap almost three times that of silicon, so devices withstand higher fields and temperatures and switch with lower losses. A percent or two saved in the inverter is a percent or two more range from the same battery. Gallium nitride transistors have done the same for phone and laptop chargers, which is why they have shrunk.

## Heat: the limit on every device

Every watt dissipated in a semiconductor is generated in a piece of silicon a few millimetres across and must flow out to the surrounding air. The temperature of the silicon itself, the **junction temperature** $T_J$, must stay below a maximum given in the datasheet, typically 125 to 175 °C. Above it the device degrades rapidly or fails at once.

In steady state, heat flow obeys a law with the same form as Ohm's law. The temperature difference between two points is proportional to the heat flowing between them:

$$\Delta T = P\,R_\theta$$

$R_\theta$ is the **thermal resistance** in °C/W (or K/W). Temperature plays the part of voltage and heat flow the part of current, so thermal resistances in series add. From the junction to the case of the package ($R_{\theta JC}$), from the case through an insulating pad to the heatsink ($R_{\theta CS}$), and from the heatsink to the surrounding air ($R_{\theta SA}$):

$$T_J = T_A + P\,(R_{\theta JC} + R_{\theta CS} + R_{\theta SA})$$

where $T_A$ is the **ambient temperature**. With no heatsink, the datasheet gives a single junction-to-ambient figure $R_{\theta JA}$.

```figure
caption: The thermal circuit of a regulator on a heatsink, using the numbers of the worked example. Each thermal resistance drops temperature in proportion to the heat flowing through it.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <g transform="translate(70 200) rotate(-90)"><circle r="24" fill="#1b3a2d" stroke="#f0a173" stroke-width="2.5"/><path d="M-13 0H11M4 -7L12 0L4 7" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <path d="M70 176 L70 130 L130 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M70 224 L70 270 L650 270 L650 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M344 270h32M350 277h20M356 284h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <g transform="translate(200 130)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(380 130)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(560 130)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M130 130 L170 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M230 130 L350 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M410 130 L530 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M590 130 L650 130" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="130" cy="130" r="6" fill="#f0a173"/>
  <text x="130" y="86" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">junction</text>
  <text x="130" y="108" fill="#f0a173" font-size="15" text-anchor="middle">120.5 °C</text>
  <circle cx="290" cy="130" r="6" fill="#eef3e2"/>
  <text x="290" y="86" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">case</text>
  <text x="290" y="108" fill="#eef3e2" font-size="15" text-anchor="middle">85.5 °C</text>
  <circle cx="470" cy="130" r="6" fill="#eef3e2"/>
  <text x="470" y="86" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">heatsink</text>
  <text x="470" y="108" fill="#eef3e2" font-size="15" text-anchor="middle">82 °C</text>
  <circle cx="650" cy="130" r="6" fill="#e4eeb2"/>
  <text x="650" y="86" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">ambient</text>
  <text x="650" y="108" fill="#e4eeb2" font-size="15" text-anchor="middle">40 °C</text>
  <text x="200" y="174" fill="#eef3e2" font-size="14" text-anchor="middle">RθJC</text>
  <text x="200" y="194" fill="#a9bfb2" font-size="14" text-anchor="middle">5 °C/W</text>
  <text x="380" y="174" fill="#eef3e2" font-size="14" text-anchor="middle">RθCS</text>
  <text x="380" y="194" fill="#a9bfb2" font-size="14" text-anchor="middle">0.5 °C/W</text>
  <text x="560" y="174" fill="#eef3e2" font-size="14" text-anchor="middle">RθSA</text>
  <text x="560" y="194" fill="#a9bfb2" font-size="14" text-anchor="middle">6 °C/W</text>
  <text x="106" y="222" fill="#f0a173" font-size="15" font-weight="600">heat</text>
  <text x="106" y="242" fill="#f0a173" font-size="15">P = 7 W</text>
  <path class="flow" d="M150 150H630" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" marker-end="url(#aa)"/>
  <text x="360" y="316" fill="#a9bfb2" font-size="14" text-anchor="middle">Temperature plays the part of voltage, heat flow the part of current</text>
</svg>
```

### Worked example: does the regulator need a heatsink?

A linear regulator in a TO-220 package turns 12 V into 5.0 V at 1.0 A. Its datasheet gives $R_{\theta JA} = 65\ \text{°C/W}$ with no heatsink, $R_{\theta JC} = 5.0\ \text{°C/W}$, and a maximum junction temperature of 125 °C. The air inside the enclosure may reach 40 °C. (a) Can it run without a heatsink? (b) What heatsink is needed, using an insulating pad of 0.5 °C/W? (c) Find the temperatures along the path with a 6.0 °C/W heatsink.

**Power.** A linear regulator passes the load current and drops the excess voltage, so $P = (12 - 5.0) \times 1.0 = 7.0\ \text{W}$. It delivers 5.0 W, an efficiency of 42%.

**(a)** $T_J = 40 + 7.0 \times 65 = 495\ \text{°C}$. No. Without a heatsink the most it can dissipate is $(125 - 40)/65 = 1.3\ \text{W}$.

**(b)** The total thermal resistance must not exceed $\dfrac{125 - 40}{7.0} = 12.1\ \text{°C/W}$. Subtracting the fixed parts: $R_{\theta SA} \le 12.1 - 5.0 - 0.5 = 6.6\ \text{°C/W}$.

**(c)** With 6.0 °C/W the total is 11.5 °C/W and $T_J = 40 + 7.0 \times 11.5 = 120.5\ \text{°C}$. Working back along the chain: the case is at $120.5 - 7.0 \times 5.0 = 85.5\ \text{°C}$ and the heatsink at $85.5 - 7.0 \times 0.5 = 82\ \text{°C}$, hot enough to burn a finger.

This design works but has almost no margin. The better answer is to stop making the heat: a switching regulator at 90% efficiency would dissipate about 0.6 W and need no heatsink at all.

> [!real] Why a processor needs a fan
> A desktop processor can dissipate more than 100 W from a silicon die a few square centimetres in area. That is a higher heat flux than the surface of a kitchen hotplate. The whole thermal path is engineered: a thinned die, a metal lid, thermal paste to fill microscopic air gaps, copper heat pipes and a finned heatsink with forced air. When cooling cannot keep up, the processor protects itself by slowing its clock, which is called thermal throttling. A phone has no fan at all, which is why it dims its screen and slows down when left in the sun.

> [!try] Feel a thermal resistance
> Run a 5 V regulator or a power resistor at about 1 W with no heatsink and, carefully, note how quickly it becomes too hot to touch (roughly 60 °C). Now clamp it to a piece of aluminium the size of your palm and try again. You have lowered the thermal resistance to the air several times over. Never test parts running at mains voltage this way.

## Going deeper

### The transistor as an amplifier: the small-signal model

In its active region a BJT obeys $I_C = I_S\,e^{V_{BE}/V_T}$. That is violently non-linear, yet transistors make linear amplifiers. The method is to **bias** the transistor at a steady operating point with DC, and then apply a signal small enough that the curve is nearly straight over the range used. This is the linear approximation of [[foundations/derivatives]].

Let the bias current be $I_C$, and let a small change $v_{be}$ in base-emitter voltage cause a small change $i_c$ in collector current. The slope of the curve at the operating point is

$$g_m = \frac{dI_C}{dV_{BE}} = \frac{1}{V_T}\,I_S\,e^{V_{BE}/V_T} = \frac{I_C}{V_T}$$

This is the **transconductance**. It depends only on the bias current and the temperature, not on the individual transistor: at $I_C = 1\ \text{mA}$, $g_m = 38.7\ \text{mS}$ for every silicon BJT. For small signals the transistor is therefore a dependent current source, $i_c = g_m v_{be}$. Since $i_b = i_c/\beta$, the base looks like a resistance

$$r_\pi = \frac{v_{be}}{i_b} = \frac{\beta}{g_m}$$

A resistance $r_\pi$ between base and emitter, and a current source $g_m v_{be} = \beta i_b$ from collector to emitter, make up the **hybrid-pi model**. It is exactly the dependent-source model analysed in [[electrical/dc-analysis]]. DC supplies are constant, so for small signals they are short circuits.

**The common-emitter amplifier.** Ground the emitter (for signals), apply the input to the base, and connect a resistor $R_C$ from the collector to the supply. A small input $v_{in} = v_{be}$ produces $i_c = g_m v_{in}$, which flows through $R_C$ and lowers the collector voltage:

$$A_v = \frac{v_{out}}{v_{in}} = -g_m R_C$$

The minus sign means the output is inverted. If a resistor $R_E$ is left in the emitter lead, part of the input appears across it. Then $v_{in} = i_b r_\pi + (\beta + 1)i_b R_E$ and $v_{out} = -\beta i_b R_C$, so

$$A_v = -\frac{\beta R_C}{r_\pi + (\beta + 1)R_E} \approx -\frac{R_C}{R_E + 1/g_m}$$

When $R_E \gg 1/g_m$ the gain is simply $-R_C/R_E$, a ratio of two resistors that does not depend on the transistor at all. Gain has been traded for predictability. This is negative feedback, the idea on which [[electrical/op-amps]] is built.

For a MOSFET in saturation the same method gives $g_m = dI_D/dV_{GS} = k(V_{GS} - V_{th}) = \sqrt{2kI_D}$, and a common-source amplifier has gain $-g_m R_D$. Its gate draws no current, so its input resistance is essentially infinite.

### Worked example: analysing a common-emitter amplifier

An npn transistor with $\beta = 200$ is used with a 12 V supply. The base is biased by a divider, $R_1 = 47\ \text{k}\Omega$ to the supply and $R_2 = 10\ \text{k}\Omega$ to ground. $R_C = 4.7\ \text{k}\Omega$ and $R_E = 1.0\ \text{k}\Omega$. Take $V_{BE} = 0.70\ \text{V}$ and $V_T = 25.85\ \text{mV}$. Find (a) the DC operating point, (b) the voltage gain with $R_E$ in circuit, and (c) the gain and input resistance if $R_E$ is bypassed for signals by a large capacitor.

**(a) Bias.** Replace the divider by its Thévenin equivalent:

$$V_{th} = 12 \times \frac{10}{47 + 10} = 2.105\ \text{V} \qquad R_{th} = \frac{47 \times 10}{57} = 8.25\ \text{k}\Omega$$

KVL round the base-emitter loop, with $I_E = (\beta + 1)I_B$:

$$V_{th} = I_B R_{th} + V_{BE} + (\beta + 1)I_B R_E \quad\Rightarrow\quad I_B = \frac{2.105 - 0.70}{8.25 + 201 \times 1.0}\ \text{mA} = 6.72\ \mu\text{A}$$

$I_C = 200 \times 6.72\ \mu\text{A} = 1.343\ \text{mA}$ and $I_E = 1.350\ \text{mA}$. Then $V_E = 1.35\ \text{V}$, $V_C = 12 - 4.7 \times 1.343 = 5.69\ \text{V}$ and $V_{CE} = 5.69 - 1.35 = 4.34\ \text{V}$. This is well above 0.3 V, so the transistor is in its active region as assumed.

A quick estimate ignoring base current gives $I_E \approx (2.105 - 0.70)/1.0 = 1.41\ \text{mA}$, within 5%. The emitter resistor makes the bias insensitive to $\beta$.

**(b) Small-signal parameters.** $g_m = \dfrac{I_C}{V_T} = \dfrac{1.343}{25.85} = 52.0\ \text{mS}$ and $r_\pi = \dfrac{\beta}{g_m} = \dfrac{200}{0.0520} = 3.85\ \text{k}\Omega$.

$$A_v = -\frac{\beta R_C}{r_\pi + (\beta + 1)R_E} = -\frac{200 \times 4.7}{3.85 + 201} = -4.59$$

The rule of thumb $-R_C/R_E = -4.7$ is within 3%.

**(c) With the bypass capacitor** the emitter is grounded for signals and $A_v = -g_m R_C = -0.0520 \times 4700 = -244$. The signal source sees the bias resistors in parallel with $r_\pi$:

$$R_{in} = 47 \parallel 10 \parallel 3.85 = 2.62\ \text{k}\Omega$$

The gain has risen 53 times, but it now depends on $g_m$, and so on bias current and temperature, and the input must stay below a few millivolts for the response to remain linear.

### Electro-thermal feedback and thermal runaway

Device parameters depend on temperature, and temperature depends on dissipation, so the electrical and thermal circuits form a feedback loop.

In a BJT held at fixed $V_{BE}$, the collector current rises steeply with temperature (the 2 mV per kelvin effect). More current means more heat, which means more current. If the loop gain exceeds one the device destroys itself. This is **thermal runaway**. It is why BJTs connected directly in parallel do not share current: the one that is slightly hotter takes more, and gets hotter still. Emitter resistors are the standard cure.

In a MOSFET used as a switch, $R_{DS(on)}$ *rises* with temperature, roughly doubling between 25 °C and 150 °C. Parallel MOSFETs therefore share current well: the hotter device has more resistance and takes less. But a single MOSFET carrying a fixed current dissipates more as it warms, and that also is positive feedback, as the last example shows.

### Worked example: a MOSFET that heats itself

A MOSFET carries a steady 8.0 A. Its on-resistance is 25 mΩ at 25 °C and rises linearly by 0.6% of that value per kelvin: $R(T_J) = R_{25}[1 + \alpha(T_J - 25)]$ with $\alpha = 0.006\ \text{K}^{-1}$. It is mounted on a circuit board giving $R_{\theta JA} = 40\ \text{°C/W}$, in air at 40 °C. Its maximum junction temperature is 150 °C. (a) Estimate $T_J$ using the 25 °C resistance. (b) Find the true steady-state $T_J$. (c) Find the largest current that keeps $T_J$ at or below 125 °C. (d) At what current does the temperature run away without limit?

**(a) Naive estimate.** $P = 8.0^2 \times 0.025 = 1.6\ \text{W}$, so $T_J = 40 + 1.6 \times 40 = 104\ \text{°C}$. This looks safe.

**(b) With feedback.** In steady state the junction temperature must satisfy

$$T_J = T_A + I^2 R_{25}\left[1 + \alpha(T_J - 25)\right]R_{\theta JA}$$

Let $B = I^2 R_{25} R_{\theta JA} = 64 \times 0.025 \times 40 = 64\ \text{K}$. The equation is linear in $T_J$:

$$T_J = T_A + B(1 - 25\alpha) + B\alpha\,T_J \quad\Rightarrow\quad T_J = \frac{T_A + B(1 - 25\alpha)}{1 - B\alpha}$$

$$T_J = \frac{40 + 64 \times 0.85}{1 - 64 \times 0.006} = \frac{94.4}{0.616} = 153\ \text{°C}$$

The true temperature is 49 °C above the naive estimate and over the limit. At this temperature the resistance is $25 \times [1 + 0.006 \times 128] = 44\ \text{m}\Omega$ and the dissipation is 2.8 W, not 1.6 W.

**(c) Current for 125 °C.** At 125 °C, $R = 0.025 \times (1 + 0.006 \times 100) = 0.040\ \Omega$. The allowed dissipation is $(125 - 40)/40 = 2.125\ \text{W}$, so

$$I = \sqrt{\frac{2.125}{0.040}} = 7.3\ \text{A}$$

**(d) Runaway.** The denominator $1 - B\alpha$ reaches zero when $I^2 R_{25} R_{\theta JA}\,\alpha = 1$:

$$I = \frac{1}{\sqrt{0.025 \times 40 \times 0.006}} = 12.9\ \text{A}$$

At that current no steady temperature exists: each kelvin of heating adds enough dissipation to cause more than a kelvin of further heating. The device would fail long before, but the calculation shows why thermal margins vanish faster than a simple estimate suggests. Always evaluate $R_{DS(on)}$ at the hot junction temperature, never at 25 °C.

## Explore it

```lab
title: How hot does the MOSFET get?
intro: A MOSFET switch carries a steady current. Its on-resistance rises 0.6% per kelvin, so heating feeds back on itself.
var I = 8 | 1..10 step 0.1 | Load current | A
var R25 = 25 | 5..30 step 1 | On-resistance at 25 °C | mΩ
var Rth = 40 | 5..50 step 1 | Thermal resistance, junction to ambient | °C/W
var Ta = 40 | 0..60 step 1 | Ambient temperature | °C
const al = 0.006
out P25 = I^2*R25*0.001 | Dissipation using the 25 °C resistance | W
out Tn = Ta + P25*Rth | Naive junction temperature | °C
out B = I^2*R25*0.001*Rth | Feedback strength I²·R25·Rθ | K
out Tj = (Ta + B*(1 - 25*al))/(1 - B*al) | True junction temperature | °C
out Rhot = R25*(1 + al*(Tj - 25)) | On-resistance when hot | mΩ
out P = I^2*Rhot*0.001 | True dissipation | W
out Irun = 1/sqrt(R25*0.001*Rth*al) | Runaway current | A
plot Tj, Tn vs I | Junction temperature against current: true and naive
line Tmax = 150 | Maximum junction temperature
try: With the starting values the naive estimate says 104 °C. What does the true curve say, and at what current does it cross the 150 °C line? Now find two different single changes that each make 8 A safe with at least 25 °C of margin: one electrical and one thermal. Which would you choose for a drone's speed controller, where mass matters?
```

## Formulas to know

- $I = I_S\left(e^{V/(nV_T)} - 1\right)$ :: Shockley diode equation: exponential forward current, tiny reverse current
- $V_T = \dfrac{kT}{q}$ :: thermal voltage, 25.9 mV at 300 K; a tenfold change in diode current needs about 60 mV
- $R = \dfrac{V_S - V_F}{I_F}$ :: series resistor that sets the current of an LED with forward voltage $V_F$
- $\Delta V \approx \dfrac{I_{load}}{2fC}$ :: peak-to-peak ripple of a full-wave rectifier with a smoothing capacitor
- $I_C = \beta I_B$ :: BJT in its active region: base current controls collector current
- $I_D = \tfrac12 k\,(V_{GS} - V_{th})^2$ :: MOSFET in saturation: gate voltage controls drain current
- $P_{cond} = I^2 R_{DS(on)}$ :: conduction loss in a MOSFET that is switched on
- $P_{sw} \approx \tfrac12\,V\,I\,t_{sw}\,f$ :: switching loss, with $t_{sw}$ the total rise plus fall time in each cycle
- $T_J = T_A + P\,(R_{\theta JC} + R_{\theta CS} + R_{\theta SA})$ :: junction temperature from dissipated power and the chain of thermal resistances
- $g_m = \dfrac{I_C}{V_T}$ :: transconductance of a BJT at bias current $I_C$
- $A_v = -g_m R_C \quad\text{or}\quad A_v \approx -\dfrac{R_C}{R_E}$ :: gain of a common-emitter amplifier, without and with an emitter resistor

## Watch out

- An LED or diode connected straight across a voltage source has nothing to limit its current. Always include a resistor or a current-regulating driver.
- "Saturation" means opposite things. A saturated BJT is fully on with a low voltage across it (a closed switch). A MOSFET in saturation is acting as a current source (an amplifier). The MOSFET region that corresponds to a closed switch is the triode or ohmic region.
- A MOSFET's threshold voltage is where it just begins to conduct, not where it is fully on. Choose a device whose $R_{DS(on)}$ is specified at your gate voltage.
- Do not design around a particular value of $\beta$. It varies by a factor of three or more between transistors of the same type.
- A transistor that is half on dissipates far more than one that is fully on or fully off. Slow switching edges and under-driven gates cause most overheated switches.
- The no-load output of a rectifier and capacitor is the *peak* of the AC voltage, about 1.4 times the RMS value, less the diode drops.
- Use the on-resistance at the hot junction temperature when calculating dissipation, not the headline 25 °C figure.
- A flyback diode is needed across every inductive load a transistor switches.

## Check yourself

1. [mcq] Doping silicon with phosphorus, which has five outer electrons, produces
   - ( ) p-type silicon, in which holes are the majority carriers
   - (x) n-type silicon, in which electrons are the majority carriers
   - ( ) an insulator
   - ( ) a pn junction
   > Four of phosphorus's electrons bond with neighbouring silicon atoms and the fifth is free to move, so the material has extra mobile electrons: n-type.
2. [mcq] The depletion region of a pn junction contains
   - ( ) many free electrons and holes
   - (x) fixed charged dopant atoms but almost no mobile carriers
   - ( ) no charge of any kind
   - ( ) only free electrons
   > Mobile carriers have diffused away and recombined, leaving the fixed ionised donors and acceptors, whose field forms the barrier.
3. [mcq] The forward current of a silicon diode increases by a factor of 10. Its forward voltage rises by about
   - ( ) 0.7 V
   - ( ) 10 times
   - (x) 60 mV
   - ( ) 2 mV
   > $\Delta V = nV_T\ln 10 \approx 0.0259 \times 2.30 = 60\ \text{mV}$ for $n = 1$. This is why the forward voltage is nearly constant.
4. [mcq] A BJT used as a switch is driven hard on. Which statement describes it?
   - ( ) It is in the active region with $I_C = \beta I_B$
   - (x) It is saturated: $V_{CE} \approx 0.2$ V and the collector current is set by the load
   - ( ) It is cut off
   - ( ) It has its full supply voltage across it
   > In saturation both junctions are forward biased and $V_{CE}$ is small. $I_C$ is less than $\beta I_B$ and is fixed by the external circuit.
5. [mcq] Why does the gate of a MOSFET draw no steady current?
   - ( ) Because the threshold voltage is very high
   - ( ) Because the gate is reverse biased
   - (x) Because the gate is separated from the channel by an insulating oxide layer
   - ( ) Because the channel has a very low resistance
   > The gate acts through its electric field across the oxide. It only needs current briefly to charge or discharge its capacitance.
6. [mcq] In a full-wave rectifier with a smoothing capacitor, doubling the capacitance (with the same load current)
   - ( ) doubles the ripple voltage
   - (x) halves the ripple voltage
   - ( ) doubles the peak output voltage
   - ( ) has no effect
   > $\Delta V \approx I/(2fC)$, so ripple is inversely proportional to $C$. The peak voltage is set by the transformer and diodes.
7. [mcq] Two MOSFETs are connected in parallel to share a large current. They share well because
   - ( ) their threshold voltages are identical
   - ( ) MOSFETs have no thermal resistance
   - (x) on-resistance rises with temperature, so the hotter device takes less current
   - ( ) their gates draw no current
   > A positive temperature coefficient of resistance gives negative feedback on current sharing. BJTs behave the opposite way and need emitter resistors.
8. [num] A red LED with a forward voltage of 2.0 V is to run at 15 mA from a 9.0 V battery. Find the series resistance in ohms.
   = 467 ± 5 Ω | calc: (9-2)/0.015
   > $R = (9.0 - 2.0)/0.015 = 467\ \Omega$. The nearest standard value above is 470 Ω.
9. [num] An LED emits light of wavelength 470 nm. Find the photon energy in electronvolts, using $hc = 1240\ \text{eV nm}$.
   = 2.64 ± 0.03 eV | calc: 1240/470
   > $E = hc/\lambda = 1240/470 = 2.64\ \text{eV}$, so the LED's forward voltage will be a little under 3 V.
10. [num] A transformer supplies 9.0 V RMS to a bridge rectifier whose diodes each drop 0.7 V. Find the peak voltage across the smoothing capacitor in volts.
   = 11.3 ± 0.1 V | calc: 9*sqrt(2)-1.4
   > $V_p = 9.0\sqrt2 = 12.73\ \text{V}$. Two diodes conduct in series: $12.73 - 1.4 = 11.3\ \text{V}$.
11. [num] A full-wave rectified 50 Hz supply with a 4700 µF smoothing capacitor feeds a load drawing 2.0 A. Estimate the peak-to-peak ripple in volts.
   = 4.26 ± 0.05 V | calc: 2/(2*50*4700e-6)
   > $\Delta V = \dfrac{I}{2fC} = \dfrac{2.0}{100 \times 4700 \times 10^{-6}} = 4.26\ \text{V}$.
12. [num] An npn transistor with $\beta = 150$ has a base current of 40 µA. Its collector is connected to a 12 V supply through 1.0 kΩ and its emitter is grounded. Find $V_{CE}$ in volts.
   = 6 ± 0.06 V | calc: 12-150*40e-6*1000
   > $I_C = 150 \times 40\ \mu\text{A} = 6.0\ \text{mA}$. $V_{CE} = 12 - 6.0 \times 1.0 = 6.0\ \text{V}$, which confirms the active region.
13. [num] A transistor must switch 200 mA. It is driven from a 5.0 V logic output and the designer chooses a base current of one tenth of the collector current. With $V_{BE} = 0.7\ \text{V}$, find the base resistor in ohms.
   = 215 ± 3 Ω | calc: (5-0.7)/(0.2/10)
   > $I_B = 20\ \text{mA}$ and $R_B = (5.0 - 0.7)/0.020 = 215\ \Omega$.
14. [num] A MOSFET with an on-resistance of 8.0 mΩ carries 15 A. Find the conduction loss in watts.
   = 1.8 ± 0.02 W | calc: 15^2*0.008
   > $P = I^2R_{DS(on)} = 225 \times 0.008 = 1.8\ \text{W}$.
15. [num] A MOSFET has $k = 0.50\ \text{A/V}^2$ and $V_{th} = 2.0\ \text{V}$. Find its drain current in saturation with $V_{GS} = 4.0\ \text{V}$, in amperes.
   = 1 ± 0.01 A | calc: 0.5*0.5*(4-2)^2
   > $I_D = \tfrac12 k(V_{GS} - V_{th})^2 = \tfrac12 \times 0.50 \times 2.0^2 = 1.0\ \text{A}$.
16. [num] A device dissipates 3.0 W with a junction-to-ambient thermal resistance of 35 °C/W in air at 30 °C. Find the junction temperature in °C.
   = 135 ± 1 °C | calc: 30+3*35
   > $T_J = T_A + PR_{\theta JA} = 30 + 3.0 \times 35 = 135\ \text{°C}$.
17. [num] A 5.1 V Zener diode is fed from a 12 V supply through a 220 Ω resistor. A load across the Zener draws 20 mA. Find the current in the Zener in milliamperes.
   = 11.4 ± 0.2 mA | calc: ((12-5.1)/220-0.02)*1000
   > The resistor carries $(12 - 5.1)/220 = 31.4\ \text{mA}$. The load takes 20 mA, so the Zener takes the remaining 11.4 mA. If the load is removed the Zener must carry all 31.4 mA and dissipate 160 mW.
18. [num] A transistor switches 5.0 A at 24 V with PWM at 50 kHz. Its rise and fall times add up to 200 ns per cycle. Estimate the switching loss in watts.
   = 0.6 ± 0.01 W | calc: 0.5*24*5*200e-9*50e3
   > $P_{sw} = \tfrac12 VI\,t_{sw} f = \tfrac12 \times 24 \times 5.0 \times 200 \times 10^{-9} \times 50\,000 = 0.60\ \text{W}$.
19. [num] A power transistor dissipates 12 W. Its maximum junction temperature is 150 °C, the ambient is 50 °C, $R_{\theta JC} = 1.5\ \text{°C/W}$ and the mounting pad adds 0.5 °C/W. Find the largest acceptable heatsink thermal resistance in °C/W.
   = 6.33 ± 0.07 °C/W | calc: (150-50)/12-1.5-0.5
   > Total allowed $= (150 - 50)/12 = 8.33\ \text{°C/W}$. Subtract 2.0 °C/W for junction-to-case and pad: 6.33 °C/W.
20. [num] A common-emitter amplifier with its emitter grounded for signals is biased at $I_C = 2.0\ \text{mA}$ and has $R_C = 2.2\ \text{k}\Omega$. Taking $V_T = 25.85\ \text{mV}$, find the magnitude of its voltage gain.
   = 170 ± 2 | calc: 0.002/0.02585*2200
   > $g_m = I_C/V_T = 2.0/25.85 = 77.4\ \text{mS}$. $|A_v| = g_m R_C = 0.0774 \times 2200 = 170$.
21. [num] A diode with $I_S = 1.0 \times 10^{-12}\ \text{A}$ and $n = 1$ is in series with 220 Ω across a 5.0 V supply at 300 K ($V_T = 25.85\ \text{mV}$). Find the current in milliamperes.
   = 19.9 ± 0.2 mA | calc: (5-0.02585*ln(0.01994/1e-12))/220*1000
   > Iterate. Guess $V = 0.70$: $I = 4.30/220 = 19.55\ \text{mA}$. Then $V = 0.02585\ln(0.01955/10^{-12}) = 0.6126\ \text{V}$, giving $I = 4.387/220 = 19.94\ \text{mA}$ and $V = 0.6131\ \text{V}$. It has converged: $I = 19.9\ \text{mA}$.
22. [num] A transistor with $\beta = 150$ is biased from a 9.0 V supply by a divider of 33 kΩ (top) and 10 kΩ (bottom), with $R_E = 470\ \Omega$ and $R_C = 2.2\ \text{k}\Omega$. Taking $V_{BE} = 0.70\ \text{V}$, find the collector voltage in volts.
   = 3.15 ± 0.05 V | calc: 9-2.2*150*(9*10/43-0.7)/(33*10/43+151*0.47)
   > Thévenin of the divider: $V_{th} = 9.0 \times 10/43 = 2.093\ \text{V}$, $R_{th} = 7.67\ \text{k}\Omega$. $I_B = \dfrac{2.093 - 0.70}{7.67 + 151 \times 0.47}\ \text{mA} = 17.7\ \mu\text{A}$, so $I_C = 2.66\ \text{mA}$ and $V_C = 9.0 - 2.2 \times 2.66 = 3.15\ \text{V}$. With $V_E = 1.26\ \text{V}$, $V_{CE} = 1.9\ \text{V}$: active.
23. [num] A MOSFET carries a steady 6.0 A. Its on-resistance is 30 mΩ at 25 °C and rises by 0.5% of that value per kelvin. With $R_{\theta JA} = 50\ \text{°C/W}$ and an ambient of 25 °C, find the steady-state junction temperature in °C.
   = 99 ± 1 °C | calc: (25+36*0.03*50*(1-25*0.005))/(1-36*0.03*50*0.005)
   > $B = I^2R_{25}R_{\theta JA} = 36 \times 0.030 \times 50 = 54\ \text{K}$. $T_J = \dfrac{T_A + B(1 - 25\alpha)}{1 - B\alpha} = \dfrac{25 + 54 \times 0.875}{1 - 0.27} = \dfrac{72.25}{0.73} = 99\ \text{°C}$. The naive estimate with the 25 °C resistance is only 79 °C.
24. [open] Explain, in terms of carriers and the depletion region, why a pn junction conducts easily in one direction and hardly at all in the other.
   > Mark scheme: diffusion of majority carriers across the junction leaves fixed ionised dopants, forming a depletion region with a built-in field and potential barrier that stops further net diffusion. Forward bias (p positive) reduces the barrier; the number of carriers able to cross rises exponentially with voltage, so a large current flows, carried by majority carriers injected across the junction. Reverse bias raises the barrier and widens the depletion region; majority carriers cannot cross; only the small, thermally generated population of minority carriers is swept across, giving a tiny saturation current almost independent of voltage. A full answer mentions breakdown at large reverse voltage.
25. [open] A student wants to switch a 12 V, 5 A heater from a 3.3 V microcontroller pin. Compare using an npn BJT with using an n-channel MOSFET, and state what must be checked in the datasheet of the device you recommend.
   > Mark scheme: BJT needs continuous base current of roughly $I_C/10$ to $I_C/20$, i.e. 250 to 500 mA, far beyond a pin's capability, and drops about 0.2 V or more (often much more at 5 A), dissipating over 1 W; it would need a second driver transistor. MOSFET needs no steady gate current, only charging of the gate; conduction loss $I^2R_{DS(on)}$, for example 25 × 0.02 = 0.5 W. Recommend a logic-level n-channel MOSFET as a low-side switch. Check: $R_{DS(on)}$ specified at $V_{GS}$ of 3.3 V or less (not merely $V_{th}$ below 3.3 V); drain-source voltage rating comfortably above 12 V; continuous current rating; thermal resistance and resulting junction temperature using hot $R_{DS(on)}$; gate charge if PWM is used. Mention gate series resistor and pull-down; a resistive heater needs no flyback diode but long leads may.
26. [open] Explain what thermal runaway is, why it affects a bipolar transistor held at a fixed base-emitter voltage, and give two design measures that prevent it.
   > Mark scheme: positive feedback between temperature and dissipation: heating increases current, which increases dissipation, which increases heating; if the loop gain exceeds one there is no stable operating point. In a BJT at fixed $V_{BE}$, $I_C = I_S e^{V_{BE}/V_T}$ and $I_S$ rises steeply with temperature (equivalently $V_{BE}$ for a given current falls about 2 mV/K), so $I_C$ rises with temperature. Prevention: an emitter resistor (negative feedback: more current raises $V_E$ and reduces $V_{BE}$); bias by current, not voltage; a heatsink or lower thermal resistance to reduce the loop gain; a temperature-compensating bias diode mounted on the same heatsink; limiting supply voltage or current. Any two, explained.

## Key terms

- **Doping**: adding a small, controlled amount of another element to a semiconductor to set its carrier type and conductivity.
- **Hole**: a missing bonding electron in a semiconductor crystal, which behaves as a mobile positive charge.
- **Depletion region**: the layer around a pn junction that has lost its mobile carriers and contains only fixed charge.
- **Thermal voltage**: $V_T = kT/q$, about 26 mV at room temperature; the natural voltage scale of junction devices.
- **Forward bias**: a voltage applied with the p side positive, which lowers the junction barrier and lets current flow.
- **Rectifier**: a circuit that converts alternating current to current flowing in one direction.
- **Ripple**: the remaining periodic variation in the output voltage of a rectifier and smoothing capacitor.
- **Current gain**: $\beta$, the ratio of collector current to base current of a BJT in its active region.
- **Saturation (BJT)**: the fully-on state of a bipolar transistor, with a collector-emitter voltage of about 0.2 V.
- **Threshold voltage**: the gate-source voltage at which a MOSFET's channel begins to form.
- **On-resistance**: $R_{DS(on)}$, the resistance between drain and source of a MOSFET that is fully switched on.
- **Gate charge**: the charge that must be delivered to a MOSFET's gate to switch it, which sets how fast it can be switched.
- **Transconductance**: $g_m$, the change in output current per unit change in controlling voltage.
- **Junction temperature**: the temperature of the semiconductor die itself, which must stay below a rated maximum.
- **Thermal resistance**: the temperature rise per watt of heat flowing, in °C/W.
- **Thermal runaway**: self-reinforcing heating in which a rise in temperature increases dissipation without limit.
