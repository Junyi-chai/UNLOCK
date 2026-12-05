---
id: biofluids
title: Blood flow: pressure, resistance and the pulse
stage: Mechanics of the body
minutes: 95
summary: Treat the circulation as a pumped hydraulic circuit, derive Poiseuille's law and the Windkessel model, and use them to size blood pumps, judge a narrowed artery and explain what a blood pressure reading means.
real: Why halving an artery's radius cuts its flow sixteen-fold
keywords: blood flow, blood pressure, poiseuille's law, viscosity, vascular resistance, cardiac output, mmhg, systolic and diastolic, mean arterial pressure, windkessel, compliance, pulse wave velocity, reynolds number in arteries, stenosis, stent, artificial heart, lvad, blood pump, how does a blood pressure cuff work, why does a narrow artery reduce flow, peristaltic pump, heart power, laminar flow in a tube, murray's law, dialysis
builds: blood pressure monitor, peristaltic pump, artificial heart model, heart pump simulator, syringe pump, pulse wave sensor, microfluidic chip, dialysis model, flow phantom, iv drip controller, mock circulation loop
prereq: biomechanics
---

## First look

Your heart is a pump about the size of your fist. It moves about 5 litres of blood every minute through a branching network that ends in billions of capillaries, and it does so with a mechanical output of little more than one watt. It can do this because the vessels are arranged cleverly: wide elastic pipes near the heart, billions of tiny tubes in parallel at the far end, and muscular valves in between that set where the blood goes.

This lesson treats the circulation as an engineer treats any pumped circuit. You will relate pressure to flow through resistance, derive Poiseuille's law for flow in a tube from a force balance, see why the fourth power of radius dominates everything, and model the elastic arteries as a capacitor to explain the two numbers in a blood pressure reading. Then you will use the same tools on real devices: blood pumps, heart valves, dialysers and stents. If you have met pipe flow in [[mechanical/fluid-mechanics]], you will recognise the physics; here the pipes stretch and the fluid is alive.

## A pumped circuit

The heart is two pumps in series. The right side sends blood through the lungs at low pressure. The left side sends it round the rest of the body (the **systemic circulation**) at high pressure. Because the two sides are in series, each must pump the same volume per minute.

The volume flow rate out of one side of the heart is the **cardiac output** $Q$. It is the volume ejected per beat, the **stroke volume** $SV$, times the heart rate $HR$:

$$Q = SV \times HR$$

A resting adult has a stroke volume of about 70 mL and a heart rate of about 70 beats per minute, giving about 5 L/min, or $8.3 \times 10^{-5}\ \text{m}^3/\text{s}$.

Clinical pressures are quoted in millimetres of mercury above atmospheric pressure: $1\ \text{mmHg} = 133.3\ \text{Pa}$. Pressure in the large arteries swings between a peak, the **systolic** pressure (about 120 mmHg), while the heart ejects, and a minimum, the **diastolic** pressure (about 80 mmHg), just before the next beat. The time-averaged value is the **mean arterial pressure** (MAP). Because the heart spends about one third of each beat ejecting and two thirds refilling, a good estimate is

$$\text{MAP} \approx P_{dia} + \tfrac{1}{3}\left(P_{sys} - P_{dia}\right)$$

Blood returns to the right side of the heart at only a few mmHg. The pressure difference between the arteries and the great veins drives the whole cardiac output through the body. By analogy with Ohm's law (see [[foundations/circuits]]), define the **vascular resistance** as

$$R = \frac{\Delta P}{Q}$$

Pressure difference plays the part of voltage, volume flow rate the part of current. The analogy is exact for steady laminar flow, and it means that the series and parallel rules for resistors apply to blood vessels.

### Worked example: resistance and power of the systemic circulation

A resting adult has a blood pressure of 120/80 mmHg, a pressure of 3 mmHg in the great veins and a cardiac output of 5.0 L/min. Find the mean arterial pressure, the total resistance of the systemic circulation, and the hydraulic power of the left side of the heart.

$$\text{MAP} = 80 + \tfrac{1}{3}(120 - 80) = 93.3\ \text{mmHg}$$

The driving pressure is $93.3 - 3 = 90.3\ \text{mmHg} = 90.3 \times 133.3 = 12\,040\ \text{Pa}$. The flow is $Q = 5.0 \times 10^{-3}/60 = 8.33 \times 10^{-5}\ \text{m}^3/\text{s}$.

$$R = \frac{12\,040}{8.33 \times 10^{-5}} = 1.45 \times 10^{8}\ \text{Pa s/m}^3$$

In the units physiologists use, $R = 90.3/83.3 = 1.08\ \text{mmHg s/mL}$.

A pump that raises the pressure of a flow $Q$ by $\Delta P$ delivers hydraulic power $\Delta P\,Q$. The left ventricle fills at nearly zero pressure and ejects at about the mean arterial pressure:

$$\dot W = 93.3 \times 133.3 \times 8.33 \times 10^{-5} = 1.04\ \text{W}$$

The right side works against only about 15 mmHg and adds about 0.17 W. Over a day the heart delivers about 104 kJ of hydraulic work in roughly 100 000 beats. Any artificial heart must match this output, continuously, for years.

## Pressure from height

Blood has density $\rho \approx 1060\ \text{kg/m}^3$. In a column of fluid at rest the pressure rises with depth $h$ as $\rho g h$. For blood,

$$\rho g = 1060 \times 9.81 = 10\,400\ \text{Pa/m} = 0.78\ \text{mmHg per cm}$$

This is not small. In a person standing still, the arteries of the foot, about 1.2 m below the heart, carry an extra $1060 \times 9.81 \times 1.2 = 12.5\ \text{kPa} = 94\ \text{mmHg}$, about double the pressure at heart level. The arteries of the brain, about 0.35 m above the heart, have about 27 mmHg less. The same offset applies to the veins. One-way valves in the leg veins and the squeezing action of the calf muscles pump blood upwards and keep the venous pressure in the feet well below the 94 mmHg of a static column.

Three practical points follow. Blood pressure must be measured at the level of the heart: a cuff 10 cm too low reads about 8 mmHg too high. A pressure sensor on a drip line must be zeroed at heart height. And anything that increases the effective $g$ along the body makes it harder to supply the brain.

### Worked example: a pilot in a tight turn

A pilot sits upright with the eyes 0.30 m above the heart. The mean arterial pressure at heart level is 93 mmHg. Estimate the acceleration, in multiples of $g$, at which the arterial pressure at eye level falls to zero if the body does not respond.

In a turn that presses the pilot into the seat with an acceleration of $n\,g$, the hydrostatic pressure drop between heart and eye is $\rho\,(n g)\,h$. Set it equal to the heart-level pressure:

$$n = \frac{P}{\rho g h} = \frac{93 \times 133.3}{1060 \times 9.81 \times 0.30} = 4.0$$

At about 4 g the simple model predicts no pressure to drive blood through the eyes and brain. This agrees with experience: a relaxed, unprotected person begins to lose vision at about 4 g.

> [!real] Anti-g suits and the giraffe's tight skin
> Fast-jet pilots wear trousers with air bladders that inflate automatically in a turn. They squeeze the legs and abdomen, which stops blood pooling in the lower body and raises the pressure at the heart. A giraffe solves the same hydrostatic problem all day. Its head is about 2 m above its heart, which costs $1060 \times 9.81 \times 2.0 = 20.8\ \text{kPa} = 156\ \text{mmHg}$, so its arterial pressure at heart level is about twice a human's, and the tight skin of its lower legs acts like a built-in pressure suit.

## Speed and area: continuity

Blood is nearly incompressible, so in steady flow the volume flow rate is the same through every complete cross-section of the circulation. If the total cross-sectional area at some level is $A$ and the mean speed there is $\bar v$,

$$Q = A\,\bar v = \text{constant}$$

The aorta, the single artery leaving the heart, is about 2.5 cm in diameter. Each time arteries branch, the daughters are narrower but there are more of them, and the total area grows. By the capillaries the total area is about 2500 cm², some 500 times that of the aorta.

### Worked example: from the aorta to the capillaries

Take $Q = 5.0\ \text{L/min}$. Find the mean speed in an aorta of diameter 2.5 cm, the mean speed in the capillaries if their total cross-section is 2500 cm², and the number of open capillaries if each is 8 µm in diameter.

Aorta: $A = \pi(0.0125)^2 = 4.91 \times 10^{-4}\ \text{m}^2$, so

$$\bar v = \frac{8.33 \times 10^{-5}}{4.91 \times 10^{-4}} = 0.17\ \text{m/s}$$

Capillaries: $A = 0.25\ \text{m}^2$, so $\bar v = 8.33 \times 10^{-5}/0.25 = 3.3 \times 10^{-4}\ \text{m/s}$, a third of a millimetre per second.

One capillary has area $\pi(4 \times 10^{-6})^2 = 5.03 \times 10^{-11}\ \text{m}^2$, so the number open is $0.25/5.03 \times 10^{-11} = 5 \times 10^{9}$.

A capillary is about 1 mm long, so blood spends about 3 s in it. That slow passage, through tubes barely wider than a red blood cell, is what gives oxygen time to diffuse out. The design uses a small number of wide pipes for cheap transport and an enormous number of tiny ones for exchange.

## Viscosity and Poiseuille's law

Why does it take pressure to push blood through a tube at all? Because blood is **viscous**. In a flowing fluid, layers slide over one another, and each layer drags on its neighbours. For a **Newtonian** fluid the shear stress $\tau$ (force per unit area between layers) is proportional to the velocity gradient:

$$\tau = \mu\,\frac{du}{dy}$$

The constant $\mu$ is the **dynamic viscosity**, in Pa s. Water at body temperature has $\mu \approx 0.7\ \text{mPa s}$. Blood in arteries behaves as a fluid with $\mu \approx 3.5\ \text{mPa s}$, five times water, mostly because of the red cells that fill about 45% of its volume.

### Deriving the law

Consider steady flow in a straight, rigid tube of radius $r$ and length $L$, with pressure $P_1$ at the inlet and $P_2$ at the outlet. Write $\Delta P = P_1 - P_2$. Assume the flow is laminar (in smooth layers), fully developed (the same at every cross-section), and that the fluid is Newtonian and does not slip at the wall.

**Step 1: force balance.** Isolate a cylinder of fluid of radius $s$, centred on the axis. It is not accelerating, so the forces on it balance. Pressure pushes it forwards with $\Delta P\,\pi s^2$. The slower fluid outside drags it back with shear stress $\tau$ acting on its curved surface of area $2\pi s L$:

$$\Delta P\,\pi s^2 = \tau\,2\pi s L \qquad\Rightarrow\qquad \tau = \frac{\Delta P\,s}{2L}$$

The shear stress is zero on the axis and greatest at the wall.

**Step 2: velocity gradient.** The speed $u$ falls as $s$ increases, so $\tau = -\mu\,du/ds$:

$$\frac{du}{ds} = -\frac{\Delta P}{2\mu L}\,s$$

**Step 3: integrate.** Using the no-slip condition $u = 0$ at $s = r$,

$$u(s) = \frac{\Delta P}{4\mu L}\left(r^2 - s^2\right)$$

The velocity profile is a parabola, with a maximum $u_{max} = \Delta P\,r^2/(4\mu L)$ on the axis.

**Step 4: add up the flow.** A thin ring between $s$ and $s + ds$ has area $2\pi s\,ds$ and carries flow $u\,2\pi s\,ds$:

$$Q = \int_0^r \frac{\Delta P}{4\mu L}\left(r^2 - s^2\right)2\pi s\,ds = \frac{\pi\,\Delta P}{2\mu L}\left[\frac{r^2 s^2}{2} - \frac{s^4}{4}\right]_0^r = \frac{\pi\,\Delta P\,r^4}{8\mu L}$$

This is **Poiseuille's law**:

$$Q = \frac{\pi r^4}{8\mu L}\,\Delta P \qquad\text{so}\qquad R = \frac{8\mu L}{\pi r^4}$$

Two more results follow. The mean speed is $\bar v = Q/(\pi r^2) = u_{max}/2$. And the shear stress the blood exerts on the vessel wall is

$$\tau_w = \frac{\Delta P\,r}{2L} = \frac{4\mu Q}{\pi r^3}$$

```figure
caption: Laminar flow in a vessel. Left: the speed is zero at the wall and greatest on the axis, forming a parabola. Right: the cylinder of fluid used in the derivation, pushed by the pressure difference and held back by shear on its curved surface.
<svg viewBox="0 0 720 320">
  <defs>
    <marker id="va" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="sa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="30" y1="88" x2="700" y2="88" stroke="#eef3e2" stroke-width="4" stroke-linecap="round"/>
  <line x1="30" y1="252" x2="700" y2="252" stroke="#eef3e2" stroke-width="4" stroke-linecap="round"/>
  <path class="flow" d="M40 130 H130" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M40 170 H130" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M40 210 H130" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="150" y1="90" x2="150" y2="250" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M150 90 Q550 170 150 250" fill="none" stroke="#e4eeb2" stroke-width="3"/>
  <line x1="150" y1="100" x2="197" y2="100" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <line x1="150" y1="120" x2="272" y2="120" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <line x1="150" y1="140" x2="322" y2="140" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <line x1="150" y1="160" x2="347" y2="160" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <line x1="150" y1="180" x2="347" y2="180" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <line x1="150" y1="200" x2="322" y2="200" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <line x1="150" y1="220" x2="272" y2="220" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <line x1="150" y1="240" x2="197" y2="240" stroke="#e4eeb2" stroke-width="2" marker-end="url(#va)"/>
  <text x="150" y="66" fill="#e4eeb2" font-size="15" font-weight="600">Speed profile: a parabola</text>
  <text x="150" y="284" fill="#a9bfb2" font-size="14">Zero speed at the wall</text>
  <path d="M384 172 V250 M378 172 H390 M378 250 H390" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="396" y="228" fill="#a9bfb2" font-size="15">r</text>
  <rect x="450" y="130" width="180" height="80" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="450" y1="170" x2="630" y2="170" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 6"/>
  <path d="M470 168 V132 M464 132 H476" stroke="#eef3e2" stroke-width="2" fill="none"/>
  <text x="482" y="156" fill="#eef3e2" font-size="15">s</text>
  <text x="560" y="198" fill="#eef3e2" font-size="14" text-anchor="middle">length L</text>
  <line x1="406" y1="150" x2="446" y2="150" stroke="#e4eeb2" stroke-width="4" marker-end="url(#va)"/>
  <text x="424" y="136" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">P₁</text>
  <line x1="674" y1="150" x2="634" y2="150" stroke="#e4eeb2" stroke-width="3" marker-end="url(#va)"/>
  <text x="658" y="136" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">P₂</text>
  <line x1="590" y1="122" x2="500" y2="122" stroke="#f0a173" stroke-width="3" marker-end="url(#sa)"/>
  <line x1="590" y1="218" x2="500" y2="218" stroke="#f0a173" stroke-width="3" marker-end="url(#sa)"/>
  <text x="545" y="110" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Shear drag</text>
  <text x="545" y="284" fill="#a9bfb2" font-size="14" text-anchor="middle">Fluid cylinder of radius s</text>
</svg>
```

### Worked example: pressure drop along an artery

A straight artery has radius 2.0 mm and length 100 mm and carries 2.0 mL/s of blood with $\mu = 3.5\ \text{mPa s}$. Find its resistance, the pressure drop, the mean and peak speeds, and the wall shear stress.

$$R = \frac{8 \times 3.5 \times 10^{-3} \times 0.100}{\pi\,(2.0 \times 10^{-3})^4} = \frac{2.8 \times 10^{-3}}{5.03 \times 10^{-11}} = 5.57 \times 10^{7}\ \text{Pa s/m}^3$$

$$\Delta P = RQ = 5.57 \times 10^{7} \times 2.0 \times 10^{-6} = 111\ \text{Pa} = 0.84\ \text{mmHg}$$

The mean speed is $\bar v = 2.0 \times 10^{-6}/(\pi \times 4.0 \times 10^{-6}) = 0.159\ \text{m/s}$ and the peak is twice that, 0.318 m/s. The wall shear stress is

$$\tau_w = \frac{4 \times 3.5 \times 10^{-3} \times 2.0 \times 10^{-6}}{\pi\,(2.0 \times 10^{-3})^3} = 1.1\ \text{Pa}$$

Less than 1 mmHg is lost along 10 cm of a medium artery. Large arteries are cheap pipes. A wall shear stress of about 1 Pa is typical of healthy arteries, and the cells lining the vessel sense it and adjust the vessel's diameter to keep it there.

## The fourth power and where the pressure is lost

The $r^4$ in Poiseuille's law is the most important fact in vascular engineering. Halve the radius and the resistance rises 16 times. Narrow a vessel by only 16% and its resistance doubles, since $0.84^{-4} = 2.0$. Widen it by 19% and the flow doubles for the same pressure, since $1.19^4 = 2.0$.

The body uses this for control. The smallest arteries, the **arterioles**, are wrapped in smooth muscle. A small change in muscle tension changes the radius a little and the resistance a lot. By opening the arterioles of working muscle and narrowing those of the gut, the body redirects flow in seconds without changing the pressure in the main arteries.

Vessels obey the circuit rules. In series (one after another) resistances add: $R = R_1 + R_2$. In parallel (side by side) the conductances add: $1/R = 1/R_1 + 1/R_2$. A single arteriole of radius 15 µm and length 1 mm has a resistance of about $1.8 \times 10^{14}\ \text{Pa s/m}^3$, a million times the whole systemic resistance. The body copes by having an enormous number of them in parallel.

```figure
caption: Mean pressure through the systemic circulation, with the pulse superimposed. Hardly any pressure is lost in the large arteries. The largest drop is across the arterioles, which also smooth out the pulse.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="310" x2="670" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="46" stroke="#a9bfb2" stroke-width="2"/>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Pressure (mmHg)</text>
  <text x="78" y="315" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="231" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <text x="78" y="147" fill="#a9bfb2" font-size="13" text-anchor="end">80</text>
  <text x="78" y="63" fill="#a9bfb2" font-size="13" text-anchor="end">120</text>
  <path d="M84 226 H90 M84 142 H90 M84 58 H90" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M190 310 V244 M300 310 V244 M410 310 V244 M520 310 V244" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <path d="M90 115 L92 92 L94 77 L96 73 L98 83 L100 103 L102 127 L104 147 L106 157 L108 153 L110 138 L112 115 L114 92 L116 77 L118 74 L120 84 L122 104 L124 127 L126 147 L128 157 L130 154 L132 138 L134 116 L136 93 L138 78 L140 74 L142 84 L144 104 L146 128 L148 148 L150 158 L152 154 L154 139 L156 116 L158 93 L160 78 L162 75 L164 85 L166 104 L168 128 L170 148 L172 158 L174 155 L176 139 L178 117 L180 94 L182 78 L184 75 L186 85 L188 105 L190 129 L192 149 L194 159 L196 156 L198 141 L200 118 L202 96 L204 80 L206 77 L208 87 L210 108 L212 132 L214 152 L216 162 L218 159 L220 144 L222 121 L224 99 L226 83 L228 80 L230 90 L232 111 L234 135 L236 155 L238 165 L240 162 L242 146 L244 124 L246 102 L248 86 L250 83 L252 93 L254 114 L256 137 L258 158 L260 168 L262 165 L264 149 L266 127 L268 105 L270 89 L272 86 L274 96 L276 116 L278 140 L280 161 L282 171 L284 168 L286 152 L288 130 L290 107 L292 92 L294 89 L296 99 L298 119 L300 143 L302 164 L304 175 L306 172 L308 159 L310 141 L312 124 L314 114 L316 114 L318 124 L320 142 L322 161 L324 176 L326 184 L328 183 L330 174 L332 162 L334 151 L336 145 L338 146 L340 154 L342 166 L344 179 L346 189 L348 195 L350 195 L352 190 L354 183 L356 177 L358 174 L360 176 L362 182 L364 189 L366 197 L368 204 L370 207 L372 208 L374 206 L376 204 L378 202 L380 202 L382 204 L384 208 L386 212 L388 217 L390 220 L392 222 L394 223 L396 224 L398 225 L400 226 L402 228 L404 230 L406 232 L408 235 L410 237" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M90 115 L190 117 L300 132 L410 237 L520 279 L660 304" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="140" y="336" fill="#a9bfb2" font-size="14" text-anchor="middle">Aorta</text>
  <text x="245" y="336" fill="#a9bfb2" font-size="14" text-anchor="middle">Arteries</text>
  <text x="355" y="336" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Arterioles</text>
  <text x="465" y="336" fill="#a9bfb2" font-size="14" text-anchor="middle">Capillaries</text>
  <text x="595" y="336" fill="#a9bfb2" font-size="14" text-anchor="middle">Veins</text>
  <text x="150" y="52" fill="#eef3e2" font-size="14">Pulse: 120 over 80</text>
  <text x="424" y="160" fill="#f0a173" font-size="15" font-weight="600">Largest pressure drop</text>
  <text x="540" y="262" fill="#e4eeb2" font-size="15" font-weight="600">Mean pressure</text>
  <text x="380" y="366" fill="#a9bfb2" font-size="14" text-anchor="middle">Position along the circulation</text>
</svg>
```

## Laminar or turbulent, and the cost of speed

Poiseuille's law holds only for laminar flow. Whether flow stays laminar depends on the **Reynolds number**, the ratio of inertial to viscous effects:

$$Re = \frac{\rho\,\bar v\,D}{\mu}$$

where $D$ is the vessel diameter. In a long straight pipe, steady flow is laminar below $Re \approx 2000$. For the aorta at the mean speed of 0.17 m/s, $Re = 1060 \times 0.17 \times 0.025/0.0035 \approx 1300$. At the peak of ejection the speed reaches about 1 m/s and $Re \approx 7600$, so brief bursts of disturbed flow occur there. Everywhere else in a healthy circulation the flow is laminar; in a capillary $Re$ is about 0.001. Laminar flow is quiet. Turbulent flow makes sound, which is why a stethoscope can find a leaking valve or a narrowed artery.

> [!real] How a blood pressure cuff hears the answer
> In 1905 the Russian surgeon Nikolai Korotkov described the method still used with a cuff and stethoscope. The cuff is inflated until it squashes the artery in the upper arm shut, then slowly deflated. When cuff pressure falls just below systolic pressure, blood spurts through the partly collapsed artery at each beat, and the disturbed flow makes a tapping sound. When cuff pressure falls below diastolic pressure the artery stays open throughout the beat, flow becomes laminar and the sound disappears. The two cuff pressures at which the sounds start and stop are the reading.

Where a passage narrows sharply, a second loss appears that Poiseuille's law does not include. By continuity the blood must speed up, and by Bernoulli's equation its pressure falls by

$$P_1 - P_2 = \tfrac{1}{2}\rho\left(v_2^2 - v_1^2\right)$$

Beyond a smooth, gradual narrowing most of this pressure would be recovered. Beyond a sharp one the jet breaks up into turbulence, the kinetic energy becomes heat, and the pressure is lost for good.

### Worked example: the pressure drop across a narrowed heart valve

A healthy aortic valve opens to about 3.0 cm². Disease can stiffen the valve so that it opens to only 1.0 cm². At the peak of ejection the flow is 400 mL/s. Find the jet speed and the pressure drop for each valve, neglecting the speed upstream.

Healthy: $v = 400 \times 10^{-6}/3.0 \times 10^{-4} = 1.33\ \text{m/s}$, and

$$\Delta P = \tfrac{1}{2} \times 1060 \times 1.33^2 = 942\ \text{Pa} = 7\ \text{mmHg}$$

Narrowed: $v = 400 \times 10^{-6}/1.0 \times 10^{-4} = 4.0\ \text{m/s}$, and

$$\Delta P = \tfrac{1}{2} \times 1060 \times 4.0^2 = 8480\ \text{Pa} = 64\ \text{mmHg}$$

The ventricle must now generate 64 mmHg more than the aortic pressure at the peak of every beat. Because the loss goes with the square of the speed, and the speed goes inversely with the area, the pressure drop rises with the inverse square of the valve area.

> [!real] The "4 v squared" rule in the heart clinic
> Put the density of blood into Bernoulli's equation and convert to mmHg: $\tfrac{1}{2} \times 1060/133.3 = 3.98$. So $\Delta P \approx 4v^2$, with $\Delta P$ in mmHg and $v$ in m/s. Cardiologists measure the jet speed through a valve with Doppler ultrasound (see [[biomedical/medical-imaging]]) and use this rule to estimate the pressure drop without putting a pressure sensor inside the heart.

### Worked example: a narrowed coronary artery, at rest and in exercise

A coronary artery supplies heart muscle through a bed of small vessels. At rest, with a healthy artery, the flow is 1.0 mL/s under a driving pressure of 88 mmHg. A fatty deposit then narrows a 10 mm length of the artery from a radius of 1.5 mm to 0.45 mm (a 70% reduction in diameter). In exercise the small vessels dilate until their resistance is one quarter of its resting value. Find the flow at rest and in exercise, with and without the narrowing. Take $\mu = 3.5\ \text{mPa s}$ and neglect the resistance of the healthy artery.

The driving pressure is $88 \times 133.3 = 11\,730\ \text{Pa}$. The resting resistance of the small vessels is

$$R_m = \frac{11\,730}{1.0 \times 10^{-6}} = 1.17 \times 10^{10}\ \text{Pa s/m}^3$$

The narrowed segment has

$$R_s = \frac{8 \times 3.5 \times 10^{-3} \times 0.010}{\pi\,(0.45 \times 10^{-3})^4} = 2.17 \times 10^{9}\ \text{Pa s/m}^3$$

The two are in series.

At rest: $Q = 11\,730/(1.17 \times 10^{10} + 2.17 \times 10^{9}) = 0.85\ \text{mL/s}$, a fall of 15%.

In exercise without the narrowing: $Q = 11\,730/(1.17 \times 10^{10}/4) = 4.0\ \text{mL/s}$.

In exercise with it: $Q = 11\,730/(2.93 \times 10^{9} + 2.17 \times 10^{9}) = 2.3\ \text{mL/s}$, a fall of 42%.

The narrowing costs little at rest because the small vessels dominate the total resistance. In exercise they open up, the narrowing becomes the largest resistance in the path, and the heart muscle gets only 58% of the flow it is asking for. This is why chest pain from a narrowed coronary artery typically appears on exertion. Poiseuille's law also underestimates the loss, since it leaves out the jet losses described above.

## Elastic arteries: compliance and the Windkessel

The heart ejects blood for only about a third of each beat, yet flow through the capillaries is nearly steady. Something stores blood during ejection and releases it afterwards. That something is the elastic wall of the aorta and large arteries.

The **compliance** of a vessel or a set of vessels is the volume it takes up per unit rise in pressure:

$$C = \frac{dV}{dP}$$

The large arteries of a young adult have a total compliance of about 1 to 2 mL/mmHg. Veins are many times more compliant, and at any moment hold about two thirds of the blood volume.

In 1899 the German physiologist Otto Frank turned this into a model named after the air chamber (in German, *Windkessel*) that old fire engines used to turn the strokes of a hand pump into a steady jet. Treat the arteries as one elastic chamber of compliance $C$ at pressure $P$, emptying through the peripheral resistance $R$ into veins at about zero pressure.

**Conservation of volume** for the chamber says that inflow minus outflow equals the rate of storage:

$$Q_{in}(t) - \frac{P}{R} = \frac{dV}{dt} = C\,\frac{dP}{dt}$$

$$C\,\frac{dP}{dt} + \frac{P}{R} = Q_{in}(t)$$

This is the same first-order equation as a capacitor $C$ in parallel with a resistor $R$, fed by a current source (see [[electrical/transients]]). Pressure is voltage, flow is current.

```figure
caption: The Windkessel model. The elastic arteries store blood while the heart ejects and release it between beats. The circuit below obeys the same equation, with pressure as voltage and flow as current.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="wa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="40" y="62" width="100" height="64" rx="12" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="90" y="100" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Heart</text>
  <path d="M140 80 H200 C250 34 370 34 420 80 H560 M140 108 H200 C250 154 370 154 420 108 H560" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <path class="pulse" d="M200 74 C250 20 370 20 420 74 M200 114 C250 168 370 168 420 114" fill="none" stroke="#e4eeb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path class="flow" d="M146 94 H640" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="310" y="70" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Elastic arteries</text>
  <text x="310" y="128" fill="#a9bfb2" font-size="14" text-anchor="middle">stretch and store</text>
  <text x="496" y="46" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Narrow vessels resist</text>
  <path d="M560 80 L600 62 H660 M560 108 L600 126 H660" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="640" y="150" fill="#a9bfb2" font-size="14" text-anchor="middle">Veins</text>
  <path d="M130 220 H560 M130 330 H560" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <line x1="130" y1="220" x2="130" y2="253" stroke="#eef3e2" stroke-width="2"/>
  <line x1="130" y1="297" x2="130" y2="330" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="130" cy="275" r="22" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <line x1="130" y1="288" x2="130" y2="264" stroke="#e4eeb2" stroke-width="3" marker-end="url(#wa)"/>
  <text x="98" y="280" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Q(t)</text>
  <line x1="330" y1="220" x2="330" y2="268" stroke="#eef3e2" stroke-width="2"/>
  <line x1="330" y1="282" x2="330" y2="330" stroke="#eef3e2" stroke-width="2"/>
  <line x1="306" y1="268" x2="354" y2="268" stroke="#e4eeb2" stroke-width="4"/>
  <line x1="306" y1="282" x2="354" y2="282" stroke="#e4eeb2" stroke-width="4"/>
  <text x="368" y="280" fill="#e4eeb2" font-size="15" font-weight="600">C stores</text>
  <path d="M520 220 V244 L508 250 L532 262 L508 274 L532 286 L508 298 L520 304 V330" fill="none" stroke="#f0a173" stroke-width="3" stroke-linejoin="round"/>
  <text x="546" y="280" fill="#f0a173" font-size="15" font-weight="600">R drains</text>
  <circle cx="420" cy="220" r="5" fill="#eef3e2"/>
  <text x="420" y="204" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Pressure P</text>
</svg>
```

**Diastole.** While the heart refills, the aortic valve is shut and $Q_{in} = 0$. The equation becomes $dP/dt = -P/(RC)$, whose solution is an exponential decay (see [[foundations/integrals]]):

$$P(t) = P_0\,e^{-t/\tau}, \qquad \tau = RC$$

**The mean.** Average the equation over one whole beat. In a steady rhythm the pressure returns to its starting value, so the average of $dP/dt$ is zero and

$$\overline{P} = R\,\overline{Q}$$

The mean pressure is set by cardiac output and resistance alone. Compliance does not change the mean. It sets how far the pressure swings either side of it.

### Worked example: the diastolic decay

A person has $R = 1.1\ \text{mmHg s/mL}$ and $C = 1.0\ \text{mL/mmHg}$. The pressure is 116 mmHg when the aortic valve closes, and the next ejection begins 0.556 s later. Find the time constant and the diastolic pressure.

$$\tau = RC = 1.1 \times 1.0 = 1.1\ \text{s}$$

$$P_{dia} = 116\,e^{-0.556/1.1} = 116 \times 0.603 = 70\ \text{mmHg}$$

The pressure has fallen by only 40% when the next beat arrives, because the time constant is longer than the gap between beats. If the heart slows, diastole lengthens and the diastolic pressure falls further.

A quick estimate of the swing follows from the definition of compliance. If the whole stroke volume were stored before any ran off, the pressure would rise by $SV/C$. Some does run off during ejection, so the **pulse pressure** $P_{sys} - P_{dia}$ is somewhat less than $SV/C$. Arteries stiffen with age, $C$ falls, and the pulse pressure widens: systolic pressure rises while diastolic falls. A widening pulse pressure is a mechanical sign of stiff arteries.

### Pulse waves

The Windkessel treats the arteries as a single chamber in which pressure rises everywhere at once. In reality the pressure pulse travels along the arteries as a wave, at the **pulse wave velocity** $c$. For a thin-walled elastic tube of diameter $D$, wall thickness $h$ and Young's modulus $E$, the **Moens-Korteweg equation** gives

$$c = \sqrt{\frac{E\,h}{\rho\,D}}$$

For an aorta with $E \approx 0.5\ \text{MPa}$ and $h/D \approx 0.1$, $c = \sqrt{0.5 \times 10^{6} \times 0.1/1060} = 6.9\ \text{m/s}$. This is far faster than the blood itself, which moves at about 0.2 m/s: the wave is a disturbance passed along the wall, as a ripple crosses a pond without carrying the water with it. The pulse you feel at your wrist arrives about a tenth of a second after the heartbeat. Stiffer arteries carry the pulse faster, so pulse wave velocity is used as a measure of arterial stiffness. Wearables estimate it from the delay between the heart's electrical signal and the pulse at the wrist, as you will see in [[biomedical/biosensing]].

## Engineering the circulation: pumps and stents

### Blood pumps

An artificial heart, or a **ventricular assist device** (VAD) that helps a failing ventricle, must deliver about 5 L/min against about 100 mmHg: roughly one watt of hydraulic power. That is easy. The hard requirements come from the fluid.

- **Do not break the cells.** Red cells burst (haemolysis) when the shear stress on them is too high for too long. Stresses of the order of 150 Pa are damaging if they last, compared with about 1 Pa at a normal artery wall. Fast-moving pump parts must have carefully shaped gaps.
- **Do not let blood stand still.** Blood that stagnates, or that touches a rough foreign surface, clots. Every surface in a pump must be washed continuously by the flow.
- **Do not heat it.** Losses in the motor and bearings must be small enough that blood-contacting surfaces stay within a degree or two of body temperature.
- **Run for years.** At 70 beats per minute a pulsing pump flexes 37 million times a year.

Early devices copied the heart with flexible sacs squeezed by air. Most modern assist devices are instead small rotary pumps that give continuous flow. Their only moving part is an impeller spinning at several thousand revolutions per minute, and in recent designs it is suspended magnetically so that there are no bearings to wear or to trap blood.

> [!real] From the Jarvik-7 to pumps with no pulse
> On 2 December 1982 surgeons at the University of Utah implanted a Jarvik-7 total artificial heart in Barney Clark, a retired dentist, who lived for 112 days. The device was driven by compressed air through tubes from a large external console. Modern assist devices such as the HeartMate 3 are centrifugal pumps with a magnetically levitated rotor, powered through a cable from wearable batteries. Because the flow is continuous, some patients have little or no pulse that can be felt at the wrist.

### Stents

A **stent** is a small metal mesh tube that props open a narrowed artery. It is delivered collapsed on a catheter, usually threaded in from an artery in the wrist or groin, and expanded in place. Balloon-expandable stents are made from stainless steel or cobalt-chromium alloy and are stretched beyond their yield point by an inflating balloon so that they stay open. Self-expanding stents are made from nitinol, a nickel-titanium alloy that springs back to a preset shape. The first balloon widening of a coronary artery was carried out by Andreas Grüntzig in Zurich in 1977, and the first coronary stents were implanted in 1986.

The mechanics you have met explain the design. Restoring the radius restores flow through the $r^4$ law, so a small shortfall in expansion matters. The stent must resist the inward squeeze of the stretched artery wall. For a thin-walled tube of radius $r$ and wall thickness $h$ under internal pressure $P$, cutting the tube in half lengthways and balancing forces gives the **hoop stress** in the wall:

$$\sigma_\theta = \frac{P\,r}{h}$$

This is the law of Laplace. For an aorta with $r = 12.5\ \text{mm}$ and $h = 2\ \text{mm}$ at 93 mmHg, $\sigma_\theta = 12\,400 \times 0.0125/0.002 = 78\ \text{kPa}$. If a weak section bulges into an aneurysm, $r$ grows and $h$ thins, so the stress rises as the wall weakens: a dangerous positive feedback. Fabric-covered stents (stent grafts) are used to line such a bulge and take the pressure off its wall. Finally, the stent struts must disturb the flow as little as possible, because regions of low or stagnant wall shear encourage the tissue regrowth that can narrow the vessel again. Since the early 2000s many stents have carried a drug coating that slows this regrowth. The materials questions return in [[biomedical/biomaterials]].

> [!try] Build a mock circulation
> Connect a small peristaltic pump, a short length of soft silicone tube or a party balloon on a T-piece (the compliance), and a screw clamp on the outlet tube (the resistance). Run water round the loop and watch the outlet. With the balloon clamped off, the flow comes in spurts. With it open, the flow steadies. Tighten the clamp and the balloon swells as the mean pressure rises. You have built a Windkessel.

## Going deeper

### The Windkessel in a steady rhythm

The diastolic decay is only half the cycle. To find both systolic and diastolic pressure, give the model a simple inflow: a constant $Q_0$ for the ejection time $T_s$, then zero for the rest of the beat, $T_d$. The period is $T = T_s + T_d$ and the stroke volume is $SV = Q_0 T_s$.

During ejection the equation $C\,dP/dt + P/R = Q_0$ has the solution that starts from the diastolic pressure $P_d$ and heads towards $Q_0R$:

$$P(t) = Q_0R + \left(P_d - Q_0R\right)e^{-t/\tau}$$

At the end of ejection, $P_s = Q_0R + (P_d - Q_0R)\,e^{-T_s/\tau}$. During diastole the pressure decays, so $P_d = P_s\,e^{-T_d/\tau}$. In a steady rhythm both must hold. Substitute the second into the first and solve for $P_s$:

$$P_s = Q_0R\;\frac{1 - e^{-T_s/\tau}}{1 - e^{-T/\tau}}, \qquad P_d = P_s\,e^{-T_d/\tau}$$

### Worked example: what stiff arteries do to blood pressure

A heart beats 72 times a minute with a stroke volume of 70 mL, ejecting for one third of each beat. The peripheral resistance is 1.1 mmHg s/mL. Find the systolic and diastolic pressures for a compliance of 1.0 mL/mmHg, and again for arteries that have stiffened to 0.5 mL/mmHg.

The period is $T = 60/72 = 0.833\ \text{s}$, so $T_s = 0.278\ \text{s}$ and $T_d = 0.556\ \text{s}$. The ejection flow is $Q_0 = 70/0.278 = 252\ \text{mL/s}$ and $Q_0R = 277\ \text{mmHg}$. The mean pressure is $\overline{Q}R = (70 \times 72/60) \times 1.1 = 92.4\ \text{mmHg}$ in both cases.

With $C = 1.0$: $\tau = 1.1\ \text{s}$, $e^{-T_s/\tau} = 0.777$ and $e^{-T/\tau} = 0.469$.

$$P_s = 277 \times \frac{1 - 0.777}{1 - 0.469} = 116\ \text{mmHg}, \qquad P_d = 116 \times e^{-0.556/1.1} = 70\ \text{mmHg}$$

With $C = 0.5$: $\tau = 0.55\ \text{s}$, $e^{-T_s/\tau} = 0.603$ and $e^{-T/\tau} = 0.220$.

$$P_s = 277 \times \frac{1 - 0.603}{1 - 0.220} = 141\ \text{mmHg}, \qquad P_d = 141 \times e^{-0.556/0.55} = 51\ \text{mmHg}$$

A simple model with two parameters gives a realistic 116/70. Halving the compliance leaves the mean unchanged but turns the reading into 141/51. The heart must now eject against a higher peak pressure, and the low diastolic pressure matters too, because the heart's own muscle is supplied with blood mainly during diastole.

```figure
caption: Aortic pressure from the Windkessel model at 72 beats per minute. Healthy compliance gives about 116 over 70. Halving the compliance widens the swing to about 141 over 51 while the mean stays at 92 mmHg.
<svg viewBox="0 0 720 370">
  <line x1="90" y1="310" x2="670" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="44" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="356" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Aortic pressure (mmHg)</text>
  <text x="90" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="245" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <text x="400" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">1.0</text>
  <text x="555" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">1.5</text>
  <text x="78" y="315" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <text x="78" y="215" fill="#a9bfb2" font-size="13" text-anchor="end">80</text>
  <text x="78" y="115" fill="#a9bfb2" font-size="13" text-anchor="end">120</text>
  <path d="M84 210 H90 M84 110 H90 M245 310 V316 M400 310 V316 M555 310 V316" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="179" x2="650" y2="179" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 8"/>
  <path d="M90 282 L95 265 L100 249 L106 233 L111 217 L116 202 L121 188 L126 174 L131 160 L137 147 L142 134 L147 122 L152 110 L157 98 L162 86 L168 75 L173 65 L176 58 L183 72 L188 82 L193 92 L199 101 L204 110 L209 119 L214 128 L219 136 L224 145 L230 152 L235 160 L240 168 L245 175 L250 182 L255 189 L261 195 L266 202 L271 208 L276 214 L281 220 L286 225 L292 231 L297 236 L302 242 L307 247 L312 251 L317 256 L323 261 L328 265 L333 270 L338 274 L343 278 L348 282 L354 265 L359 249 L364 233 L369 217 L374 202 L379 188 L385 174 L390 160 L395 147 L400 134 L405 122 L410 110 L416 98 L421 86 L426 75 L431 65 L434 58 L441 72 L447 82 L452 92 L457 101 L462 110 L467 119 L472 128 L478 136 L483 145 L488 152 L493 160 L498 168 L503 175 L509 182 L514 189 L519 195 L524 202 L529 208 L534 214 L540 220 L545 225 L550 231 L555 236 L560 242 L565 247 L571 251 L576 256 L581 261 L586 265 L591 270 L596 274 L602 278 L607 282 L612 265 L617 249 L622 233 L627 217 L633 202 L638 188 L643 174 L648 160" fill="none" stroke="#f0a173" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="8 6"/>
  <path d="M90 234 L95 227 L100 219 L106 211 L111 204 L116 197 L121 189 L126 182 L131 175 L137 168 L142 162 L147 155 L152 148 L157 142 L162 135 L168 129 L173 123 L176 119 L183 125 L188 129 L193 133 L199 137 L204 141 L209 146 L214 149 L219 153 L224 157 L230 161 L235 165 L240 168 L245 172 L250 176 L255 179 L261 183 L266 186 L271 189 L276 193 L281 196 L286 199 L292 202 L297 206 L302 209 L307 212 L312 215 L317 218 L323 220 L328 223 L333 226 L338 229 L343 232 L348 234 L354 227 L359 219 L364 211 L369 204 L374 197 L379 189 L385 182 L390 175 L395 168 L400 162 L405 155 L410 148 L416 142 L421 135 L426 129 L431 123 L434 119 L441 125 L447 129 L452 133 L457 137 L462 141 L467 146 L472 149 L478 153 L483 157 L488 161 L493 165 L498 168 L503 172 L509 176 L514 179 L519 183 L524 186 L529 189 L534 193 L540 196 L545 199 L550 202 L555 206 L560 209 L565 212 L571 215 L576 218 L581 220 L586 223 L591 226 L596 229 L602 232 L607 234 L612 227 L617 219 L622 211 L627 204 L633 197 L638 189 L643 182 L648 175" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="196" y="52" fill="#f0a173" font-size="15" font-weight="600">Stiff arteries: 141 over 51</text>
  <text x="452" y="52" fill="#e4eeb2" font-size="15" font-weight="600">Healthy: 116 over 70</text>
  <text x="656" y="184" fill="#a9bfb2" font-size="13">Mean 92</text>
  <text x="262" y="302" fill="#eef3e2" font-size="14" text-anchor="middle">Decay with time constant RC</text>
</svg>
```

### Where the simple models stop

**Pulsatile flow.** Poiseuille's law assumes steady flow, but arterial flow pulses. Whether the parabolic profile has time to form in each beat is measured by the **Womersley number**

$$\alpha = r\sqrt{\frac{\omega\rho}{\mu}}$$

where $\omega = 2\pi f$ is the angular frequency of the heartbeat. When $\alpha$ is well below 1, viscosity acts faster than the pulse and Poiseuille's law holds at each instant. This is true in arterioles and capillaries, where $\alpha \approx 0.02$. In the aorta, $\alpha = 0.0125\sqrt{2\pi \times 1.2 \times 1060/0.0035} \approx 19$: inertia dominates, the profile is nearly flat with thin shear layers at the wall, and the flow lags behind the pressure gradient. Fortunately the large arteries contribute little resistance, so the error in using Poiseuille's law for the whole circulation is small.

**Blood is not quite Newtonian.** At low shear rates red cells stack together and the viscosity rises. In tubes narrower than about 0.3 mm the cells move towards the axis, leaving a slippery cell-poor layer at the wall, and the apparent viscosity falls (the Fåhræus-Lindqvist effect). In capillaries the cells travel in single file and continuum fluid mechanics no longer applies.

**Why vessels have the radii they do.** A wide vessel wastes little pumping power but holds a lot of blood, which costs the body energy to make and maintain. Suppose the upkeep costs a power $k$ per unit volume of blood. For a vessel of length $L$ carrying flow $Q$, the total power is

$$\dot W = Q^2\,\frac{8\mu L}{\pi r^4} + k\,\pi r^2 L$$

Set $d\dot W/dr = 0$:

$$-\frac{32\mu L Q^2}{\pi r^5} + 2k\pi r L = 0 \qquad\Rightarrow\qquad Q = \frac{\pi}{4}\sqrt{\frac{k}{\mu}}\;r^3$$

The best radius makes flow proportional to $r^3$. At a branch, flow is conserved, so the radii obey **Murray's law**: $r_0^3 = r_1^3 + r_2^3$. Because $\tau_w = 4\mu Q/(\pi r^3)$, a network that obeys Murray's law has the same wall shear stress in every vessel. Measurements on real arterial trees agree well, and designers of microfluidic chips and artificial lungs use the same rule to lay out channels that do not damage blood.

## Explore it

```lab
title: The Windkessel: what sets your blood pressure
intro: Change the heart and the arteries, and watch systolic, diastolic and mean pressure respond.
var C = 1 | 0.3..3 step 0.05 | Arterial compliance | mL/mmHg
var R = 1.1 | 0.5..2.5 step 0.05 | Peripheral resistance | mmHg s/mL
var SV = 70 | 40..120 step 5 | Stroke volume | mL
var HR = 72 | 40..180 step 2 | Heart rate | beats/min
out CO = SV*HR/1000 | Cardiac output | L/min
out MAP = SV*HR/60*R | Mean arterial pressure | mmHg
out tau = R*C | Time constant RC | s
out Ps = 3*MAP*(1 - exp(-(20/HR)/tau))/(1 - exp(-(60/HR)/tau)) | Systolic pressure | mmHg
out Pd = Ps*exp(-(40/HR)/tau) | Diastolic pressure | mmHg
out PP = Ps - Pd | Pulse pressure | mmHg
plot Ps, Pd vs C | Systolic and diastolic pressure against compliance
line Pm = SV*HR/60*R | Mean pressure
try: Predict what happens to the three pressures when compliance is halved, then check. Next, model exercise: raise heart rate to 140 and stroke volume to 100. The mean pressure becomes absurd. What must the body do to resistance to bring it back near 100 mmHg, and which vessels do that?
```

## Formulas to know

- $Q = SV \times HR$ :: cardiac output from stroke volume and heart rate
- $R = \dfrac{\Delta P}{Q}$ :: vascular resistance, the hydraulic form of Ohm's law
- $\text{MAP} \approx P_{dia} + \tfrac{1}{3}(P_{sys} - P_{dia})$ :: mean arterial pressure from a blood pressure reading
- $\Delta P = \rho g h$ :: hydrostatic pressure difference over a height $h$; about 0.78 mmHg per cm for blood
- $Q = A\,\bar v$ :: continuity; where the total area is larger the blood moves more slowly
- $Q = \dfrac{\pi r^4}{8\mu L}\,\Delta P$ :: Poiseuille's law for steady laminar flow in a rigid tube
- $\tau_w = \dfrac{4\mu Q}{\pi r^3}$ :: shear stress that flowing blood exerts on the vessel wall
- $Re = \dfrac{\rho \bar v D}{\mu}$ :: Reynolds number; steady pipe flow is laminar below about 2000
- $P_1 - P_2 = \tfrac{1}{2}\rho\,(v_2^2 - v_1^2)$ :: Bernoulli pressure drop into a narrowing; about $4v^2$ in mmHg for a blood jet
- $C\,\dfrac{dP}{dt} + \dfrac{P}{R} = Q_{in}(t)$ :: the Windkessel equation; in diastole $P = P_0 e^{-t/RC}$
- $c = \sqrt{\dfrac{Eh}{\rho D}}$ :: Moens-Korteweg pulse wave velocity in an elastic artery
- $\sigma_\theta = \dfrac{P\,r}{h}$ :: hoop stress in a thin vessel wall (law of Laplace)

## Watch out

- Poiseuille's law needs radius to the fourth power, not diameter squared or area. A 20% change in radius changes resistance by a factor of about two.
- Convert before you calculate: 1 mmHg is 133.3 Pa, 1 mL is $10^{-6}\ \text{m}^3$ and 1 L/min is $1.67 \times 10^{-5}\ \text{m}^3/\text{s}$.
- Mean arterial pressure is not the average of systolic and diastolic. Diastole lasts longer, so the mean sits about one third of the way up from diastolic.
- Compliance does not change the mean pressure. Mean pressure is cardiac output times resistance; compliance sets the size of the swing about the mean.
- The pulse wave is not the blood. The wave travels at several metres per second; the blood moves at a fraction of a metre per second.
- Poiseuille's law is for laminar, steady, fully developed flow. Across a sharp narrowing or a valve, the Bernoulli jet loss is usually larger than the viscous loss.
- Blood moves slowest in the capillaries, not fastest. Each capillary is narrow, but their total cross-section is hundreds of times that of the aorta.

## Check yourself

1. [mcq] In the hydraulic analogy with an electric circuit, volume flow rate corresponds to
   - ( ) voltage
   - (x) current
   - ( ) resistance
   - ( ) capacitance
   > Pressure difference drives flow as voltage drives current, and $R = \Delta P/Q$ matches $R = V/I$.
2. [mcq] Blood flows most slowly in the capillaries because
   - ( ) each capillary is very narrow, and narrow tubes always have slow flow
   - ( ) the pressure there is lowest
   - (x) their total cross-sectional area is far larger than that of any other level of the circulation
   - ( ) blood is more viscous there
   > Continuity: $Q = A\bar v$ with the same $Q$ at every level. The total capillary area is about 500 times the aortic area.
3. [mcq] An arteriole's radius falls by half while the pressure difference across it stays the same. The flow through it becomes
   - ( ) one half
   - ( ) one quarter
   - ( ) one eighth
   - (x) one sixteenth
   > Poiseuille: $Q \propto r^4$ and $(1/2)^4 = 1/16$.
4. [mcq] In laminar flow in a tube, the shear stress in the fluid is
   - ( ) the same everywhere
   - ( ) greatest on the axis and zero at the wall
   - (x) zero on the axis and greatest at the wall
   - ( ) zero everywhere because the flow is steady
   > The force balance gives $\tau = \Delta P\,s/(2L)$, which grows in proportion to distance from the axis.
5. [mcq] In the Windkessel model, halving arterial compliance while cardiac output and resistance stay the same will
   - ( ) raise the mean pressure
   - ( ) lower the mean pressure
   - (x) leave the mean pressure unchanged but widen the gap between systolic and diastolic
   - ( ) leave all three pressures unchanged
   > Mean pressure is $R\overline{Q}$. A stiffer chamber stores less volume per mmHg, so pressure swings further each beat.
6. [mcq] A blood pressure cuff is used on the calf of a person who is standing. Compared with the true pressure at heart level the reading will be
   - ( ) the same
   - (x) much higher, because of the column of blood between heart and calf
   - ( ) lower, because pressure is lost along the arteries
   - ( ) lower, because the calf is further from the heart
   > The hydrostatic term $\rho g h$ adds about 0.78 mmHg for every centimetre below the heart. Viscous loss in large arteries is tiny by comparison.
7. [mcq] Why are most modern ventricular assist devices rotary pumps with a magnetically suspended impeller?
   - ( ) They produce a stronger pulse than the natural heart
   - ( ) They need no electrical power
   - (x) They have one moving part, no flexing membrane to fatigue and no bearings where blood can stagnate and clot
   - ( ) They cannot damage red cells at any speed
   > Durability and freedom from stagnant regions are the gains. Rotary pumps can still damage cells if shear stresses are too high, so the gaps must be designed carefully.
8. [num] Convert a pressure of 120 mmHg to kilopascals.
   = 16.0 ± 0.1 kPa | calc: 120*133.3/1000
   > $120 \times 133.3 = 15\,996\ \text{Pa} = 16.0\ \text{kPa}$.
9. [num] An athlete at rest has a stroke volume of 100 mL and a heart rate of 48 beats per minute. Find the cardiac output in L/min.
   = 4.8 ± 0.05 L/min | calc: 100*48/1000
   > $Q = SV \times HR = 100 \times 48 = 4800\ \text{mL/min} = 4.8\ \text{L/min}$. A large stroke volume lets a trained heart beat slowly.
10. [num] A blood pressure reading is 135/85 mmHg. Estimate the mean arterial pressure in mmHg.
   = 101.7 ± 0.5 mmHg | calc: 85 + (135 - 85)/3
   > $\text{MAP} \approx 85 + \tfrac13(50) = 101.7\ \text{mmHg}$.
11. [num] A wrist blood pressure monitor is used with the wrist hanging 20 cm below the heart. By how many mmHg does it over-read? Take $\rho = 1060\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$.
   = 15.6 ± 0.2 mmHg | calc: 1060*9.81*0.20/133.3
   > $\rho g h = 1060 \times 9.81 \times 0.20 = 2080\ \text{Pa} = 15.6\ \text{mmHg}$. This is why the instructions say to hold the wrist at heart height.
12. [num] An artery of diameter 6.0 mm carries 300 mL/min. Find the mean speed of the blood in m/s.
   = 0.177 ± 0.002 m/s | calc: (300e-6/60)/(pi*0.003^2)
   > $Q = 5.0 \times 10^{-6}\ \text{m}^3/\text{s}$ and $A = \pi(0.003)^2 = 2.83 \times 10^{-5}\ \text{m}^2$, so $\bar v = 0.177\ \text{m/s}$.
13. [num] Blood ($\mu = 3.5\ \text{mPa s}$) flows at 0.50 mL/s through a vessel of radius 1.0 mm and length 50 mm. Find the pressure drop in pascals.
   = 223 ± 3 Pa | calc: 8*3.5e-3*0.05*0.5e-6/(pi*(1e-3)^4)
   > $\Delta P = 8\mu L Q/(\pi r^4) = 7.0 \times 10^{-10}/3.14 \times 10^{-12} = 223\ \text{Pa}$, which is 1.7 mmHg.
14. [num] Plaque reduces the radius of a long vessel by 20% along its whole length. If the pressure difference is unchanged, by what percentage does the flow fall?
   = 59 ± 0.5 % | calc: (1 - 0.8^4)*100
   > $Q \propto r^4$, so the new flow is $0.8^4 = 0.41$ of the old. The fall is 59%.
15. [num] At the peak of ejection blood moves at 1.2 m/s in an aorta of diameter 25 mm. Find the Reynolds number. Take $\rho = 1060\ \text{kg/m}^3$ and $\mu = 3.5\ \text{mPa s}$.
   = 9086 ± 100 | calc: 1060*1.2*0.025/3.5e-3
   > $Re = \rho v D/\mu = 1060 \times 1.2 \times 0.025/0.0035 = 9086$, well above 2000, so the flow can be briefly disturbed at peak ejection.
16. [num] Blood approaches a narrowed valve at 1.0 m/s and passes through it as a jet at 3.5 m/s. Use Bernoulli's equation with $\rho = 1060\ \text{kg/m}^3$ to find the pressure drop in mmHg.
   = 44.7 ± 0.5 mmHg | calc: 0.5*1060*(3.5^2 - 1.0^2)/133.3
   > $\Delta P = \tfrac12 \times 1060 \times (12.25 - 1.0) = 5963\ \text{Pa} = 44.7\ \text{mmHg}$.
17. [num] A patient has peripheral resistance 1.2 mmHg s/mL and arterial compliance 1.25 mL/mmHg. The aortic pressure is 110 mmHg when the valve closes. Using the Windkessel model, find the pressure 0.60 s later, in mmHg.
   = 73.7 ± 0.7 mmHg | calc: 110*exp(-0.60/(1.2*1.25))
   > $\tau = RC = 1.5\ \text{s}$, so $P = 110\,e^{-0.60/1.5} = 110 \times 0.670 = 73.7\ \text{mmHg}$.
18. [num] During light exercise the cardiac output is 6.0 L/min and the mean arterial pressure is 100 mmHg. Taking the filling pressure as zero, find the hydraulic power of the left ventricle in watts.
   = 1.33 ± 0.02 W | calc: 100*133.3*6e-3/60
   > $\dot W = \Delta P\,Q = 13\,330 \times 1.0 \times 10^{-4} = 1.33\ \text{W}$.
19. [num] An aorta has wall thickness 1.5 mm, diameter 20 mm and Young's modulus 0.80 MPa. Using the Moens-Korteweg equation with $\rho = 1060\ \text{kg/m}^3$, find the time in milliseconds for the pulse to travel 0.50 m.
   = 66.5 ± 0.7 ms | calc: 0.5/sqrt(0.8e6*1.5e-3/(1060*0.02))*1000
   > $c = \sqrt{Eh/(\rho D)} = \sqrt{1200/21.2} = 7.52\ \text{m/s}$, so $t = 0.50/7.52 = 0.0665\ \text{s} = 66.5\ \text{ms}$.
20. [num] A dialyser passes blood through 10 000 identical hollow fibres in parallel. Each fibre has an inner diameter of 200 µm and a length of 0.25 m. The total blood flow is 300 mL/min and $\mu = 3.5\ \text{mPa s}$. Find the pressure drop across the fibre bundle in mmHg.
   = 83.6 ± 1 mmHg | calc: 8*3.5e-3*0.25*(300e-6/60/10000)/(pi*(100e-6)^4)/133.3
   > Flow per fibre $= 5.0 \times 10^{-6}/10^{4} = 5.0 \times 10^{-10}\ \text{m}^3/\text{s}$. $\Delta P = 8\mu L q/(\pi r^4) = 8 \times 0.0035 \times 0.25 \times 5.0 \times 10^{-10}/(\pi \times 10^{-16}) = 11\,140\ \text{Pa} = 83.6\ \text{mmHg}$. Fibres in parallel share the flow and all see the same pressure drop.
21. [num] A coronary artery delivers 1.2 mL/s at rest under a driving pressure of 85 mmHg, with all the resistance in the small vessels. A narrowing of radius 0.40 mm and length 8.0 mm then forms in the artery. In exercise the small-vessel resistance falls to one third of its resting value. Using Poiseuille's law for the narrowing ($\mu = 3.5\ \text{mPa s}$), find the flow in exercise in mL/s.
   = 1.91 ± 0.03 mL/s | calc: 85*133.3/(85*133.3/1.2e-6/3 + 8*3.5e-3*0.008/(pi*(0.4e-3)^4))*1e6
   > $\Delta P = 11\,330\ \text{Pa}$. Resting small-vessel resistance $R_m = 11\,330/1.2 \times 10^{-6} = 9.44 \times 10^{9}$; in exercise $R_m/3 = 3.15 \times 10^{9}$. Narrowing: $R_s = 8 \times 0.0035 \times 0.008/(\pi \times 0.0004^4) = 2.79 \times 10^{9}$. In series, $Q = 11\,330/(5.93 \times 10^{9}) = 1.91 \times 10^{-6}\ \text{m}^3/\text{s}$. Without the narrowing the flow would be 3.6 mL/s, so the muscle receives only 53% of what it needs.
22. [num] A heart beats 60 times a minute with a stroke volume of 80 mL, ejecting at a constant rate for one third of each beat. Peripheral resistance is 1.0 mmHg s/mL and arterial compliance is 0.80 mL/mmHg. Using the steady-rhythm Windkessel result, find the systolic pressure in mmHg.
   = 114.6 ± 1.2 mmHg | calc: (80/(1/3))*1.0*(1 - exp(-(1/3)/0.8))/(1 - exp(-1/0.8))
   > $T = 1\ \text{s}$, $T_s = 0.333\ \text{s}$, $Q_0 = 240\ \text{mL/s}$, $Q_0R = 240\ \text{mmHg}$, $\tau = 0.80\ \text{s}$. $P_s = 240\,(1 - e^{-0.4167})/(1 - e^{-1.25}) = 240 \times 0.3408/0.7135 = 114.6\ \text{mmHg}$. The diastolic pressure is $114.6\,e^{-0.667/0.8} = 49.8\ \text{mmHg}$ and the mean is $80 \times 1.0 = 80\ \text{mmHg}$.
23. [num] A ventricular assist device pumps 4.5 L/min against a pressure rise of 75 mmHg. Its overall efficiency from battery to blood is 22%. It runs from a 14.8 V, 4.8 A h battery of which 80% of the capacity may be used. Find the running time in hours.
   = 16.7 ± 0.3 h | calc: 14.8*4.8*0.8/(75*133.3*4.5e-3/60/0.22)
   > Hydraulic power $= 75 \times 133.3 \times 7.5 \times 10^{-5} = 0.750\ \text{W}$. Electrical power $= 0.750/0.22 = 3.41\ \text{W}$. Usable energy $= 14.8 \times 4.8 \times 0.8 = 56.8\ \text{W h}$. Time $= 56.8/3.41 = 16.7\ \text{h}$. The other 78% of the electrical power becomes heat, most of which the blood must carry away.
24. [open] Starting from a force balance on a cylinder of fluid, derive Poiseuille's law for the flow rate in a tube, stating each assumption. Then explain two reasons why it would give a poor estimate of the pressure drop across a short, severe narrowing in a large artery.
   > Mark scheme. Assumptions: steady, laminar, fully developed flow; Newtonian fluid; rigid straight circular tube; no slip at the wall. Force balance on a cylinder of radius $s$: $\Delta P \pi s^2 = \tau 2\pi s L$, so $\tau = \Delta P s/(2L)$. Newtonian law $\tau = -\mu\,du/ds$ gives $du/ds = -\Delta P s/(2\mu L)$; integrate with $u(r) = 0$ to get $u = \Delta P (r^2 - s^2)/(4\mu L)$. Integrate $u\,2\pi s\,ds$ from 0 to $r$ to get $Q = \pi \Delta P r^4/(8\mu L)$. Limits at a narrowing: the flow is not fully developed in a short segment (entrance effects raise the loss); the jet leaving the narrowing separates and becomes turbulent, so the Bernoulli pressure drop $\tfrac12\rho v^2$ is not recovered; flow in a large artery is pulsatile with a high Womersley number; the Reynolds number in the jet may exceed the laminar limit.
25. [open] You are asked to design a bench-top mock circulation loop to test a small blood pump using water and glycerol. List the components you would include to represent the heart's load, explain what physical quantity each represents and how you would set its value, and say what you would measure.
   > Mark scheme. A compliance chamber (a sealed chamber with trapped air, or an elastic tube) after the pump to represent arterial compliance; its value is set by the trapped air volume, since $C = dV/dP \approx V_{air}/P_{abs}$ for slow changes, aiming for about 1 to 2 mL/mmHg. An adjustable clamp or needle valve to represent peripheral resistance, set so that mean pressure divided by mean flow is about 1 mmHg s/mL (93 mmHg at 5 L/min). A reservoir open to the atmosphere to represent the veins and set the filling pressure. A water-glycerol mixture of about 40% glycerol to match blood's viscosity of about 3.5 mPa s. Measure pressure before and after the resistance with pressure transducers at the same height, flow with a flow meter or by timed collection, and electrical power to the pump to find efficiency. Check that the pressure waveform shows a realistic systolic and diastolic range and exponential diastolic decay with $\tau = RC$.

## Key terms

- **Cardiac output**: the volume of blood one side of the heart pumps per minute, equal to stroke volume times heart rate.
- **Systolic and diastolic pressure**: the highest and lowest arterial pressures during one heartbeat.
- **Mean arterial pressure**: the time-averaged arterial pressure over a heartbeat, which drives flow through the body.
- **Vascular resistance**: pressure difference divided by volume flow rate for a vessel or a network of vessels.
- **Viscosity**: a fluid's resistance to shearing, the ratio of shear stress to velocity gradient.
- **Poiseuille's law**: the result that steady laminar flow in a tube is proportional to the pressure difference and to the fourth power of the radius.
- **Wall shear stress**: the tangential force per unit area that flowing blood exerts on the vessel lining.
- **Reynolds number**: the ratio of inertial to viscous effects, which predicts whether flow is laminar or turbulent.
- **Compliance**: the change in volume of a vessel per unit change in pressure.
- **Windkessel**: a model of the arteries as an elastic storage chamber draining through a resistance.
- **Pulse wave velocity**: the speed at which the pressure pulse travels along the artery wall.
- **Stenosis**: an abnormal narrowing of a vessel or valve.
- **Stent**: an expandable mesh tube placed inside a vessel to hold it open.
- **Ventricular assist device**: an implanted pump that takes over part of the work of a failing ventricle.
