---
id: drag-performance
title: Drag and performance: how far, how fast, how long
stage: Aerodynamics
minutes: 80
summary: Build the drag polar of an aircraft and use it to find its best glide, its power required, its rate of climb, and its range and endurance on fuel or batteries.
real: How a 767 with empty tanks glided 100 km to a runway
keywords: drag, drag coefficient, drag polar, parasite drag, skin friction, induced drag, lift to drag ratio, glide ratio, glide angle, sink rate, best glide speed, power required, rate of climb, top speed, range, endurance, breguet, battery life, flight time, how long will my drone fly, how far can my plane glide, how big a battery do I need, why is my plane slow, streamlining
builds: glider, rc plane, fixed-wing drone, solar plane, electric car, bicycle fairing, model rocket, paper aeroplane, human-powered aircraft, wind turbine
prereq: lift
---

## First look

On 23 July 1983 an Air Canada Boeing 767 ran out of fuel at 41 000 ft over central Canada, the result of a mix-up between pounds and kilograms when the fuel was loaded. Both engines stopped. The aircraft became a 130-tonne glider. Its crew flew it at the speed that gave the flattest glide, about 12 metres forward for every metre lost, and landed on a disused airfield at Gimli, Manitoba. Everyone survived. The number that saved them, the ratio of lift to drag, is the subject of this lesson.

Lift costs drag, and drag costs energy. You will learn where drag comes from and how to summarise all of it in one curve, the drag polar. From that curve you will derive the speeds for the flattest glide and the slowest descent, the power an aircraft needs at each speed, how fast it can climb, and how far and how long it can fly on a tank of fuel or a battery. By the end you will be able to predict the flight time of your own electric model before you build it.

## Where drag comes from

Drag is the component of aerodynamic force along the oncoming flow. As in [[aerospace/atmosphere]], it is written with a coefficient, $D = q S C_D$, where $q = \tfrac12\rho V^2$ is the dynamic pressure and $S$ the wing area. It has several physically different sources.

**Skin-friction drag** is the sum of the shear stress in the boundary layer over the whole wetted surface. For a smooth flat plate of length $l$ aligned with the flow, the friction coefficient $C_f$ (drag per unit wetted area divided by $q$) depends on the Reynolds number $Re = \rho V l/\mu$:

$$C_f = \frac{1.328}{\sqrt{Re}}\ \ \text{(laminar)} \qquad\qquad C_f \approx \frac{0.074}{Re^{1/5}}\ \ \text{(turbulent)}$$

The laminar result is exact (Blasius, 1908). The turbulent one is an empirical fit, good from about $Re = 5\times10^5$ to $10^7$. At the same Reynolds number a turbulent layer has several times the friction of a laminar one.

**Pressure drag**, also called form drag, arises when the boundary layer separates and leaves a low-pressure wake behind the body. A streamlined shape closes the flow gently behind it so that the pressure recovers. A blunt shape does not. A circular cylinder has about ten times the drag of a streamlined strut of the same thickness.

**Induced drag** is the drag due to lift on a finite wing, derived in [[aerospace/lift]]: $C_{D_i} = C_L^2/(\pi e A\!R)$, where $A\!R$ is the aspect ratio and $e$ the span efficiency.

**Interference drag** appears where components meet, such as a wing-fuselage junction, and **wave drag** appears near and above the speed of sound, when shock waves form.

Engineers group everything that does not depend on lift into the **parasite drag** (or zero-lift drag), with coefficient $C_{D0}$. A first estimate comes from a drag build-up: add the friction drag of each component, with a form factor for its thickness, and divide by the wing area.

| Aircraft | Typical $C_{D0}$ |
|---|---|
| Competition sailplane | 0.008 to 0.012 |
| Jet airliner | 0.015 to 0.020 |
| Clean RC glider | 0.015 to 0.025 |
| Light aircraft with fixed undercarriage | 0.025 to 0.035 |
| RC trainer, small fixed-wing drone | 0.03 to 0.05 |

> [!real] Drag areas of cars and cyclists
> Road vehicles use frontal area as the reference, and what matters is the product $C_D A$. A modern saloon has a drag coefficient of about 0.25 to 0.30; the Mercedes-Benz EQS, at about 0.20, is among the lowest of any production car, because every count of drag costs an electric car range. A racing cyclist in a tucked position has a drag area of roughly $0.2$ to $0.25\ \text{m}^2$, and at 50 km/h about 90% of the rider's power goes into pushing air aside. That is why riders shelter in a peloton.

### Worked example: friction drag of a model wing

A model aircraft wing has chord 0.22 m and area $0.44\ \text{m}^2$. It flies at 14 m/s at sea level, where the kinematic viscosity is $\nu = 1.46\times10^{-5}\ \text{m}^2/\text{s}$ and $\rho = 1.225\ \text{kg/m}^3$. Treat the wing as a flat plate wetted on both sides. Estimate its friction drag coefficient (based on wing area) and its friction drag if the boundary layer is (a) fully laminar, (b) fully turbulent.

Reynolds number: $Re = Vc/\nu = 14 \times 0.22/(1.46\times10^{-5}) = 2.11\times10^5$.

**(a)** $C_f = 1.328/\sqrt{2.11\times10^5} = 0.002\,89$. Both surfaces are wetted, so the coefficient on wing area is $C_D = 2C_f = 0.0058$.

**(b)** $C_f = 0.074/(2.11\times10^5)^{0.2} = 0.006\,37$, so $C_D = 0.0127$.

Dynamic pressure: $q = \tfrac12 \times 1.225 \times 14^2 = 120.05\ \text{Pa}$. Drag: (a) $120.05 \times 0.44 \times 0.0058 = 0.31\ \text{N}$; (b) $120.05 \times 0.44 \times 0.0127 = 0.67\ \text{N}$.

The state of the boundary layer changes the wing's friction drag by more than a factor of two. Real model wings sit between the two limits. Add the fuselage, tail and propeller hub and a total $C_{D0}$ of about 0.018 to 0.03 is typical for a clean model.

## The drag polar

Add the two parts together:

$$C_D = C_{D0} + K C_L^2 \qquad\text{with}\qquad K = \frac{1}{\pi e A\!R}$$

This is the **drag polar**. For the whole aircraft, $e$ is called the **Oswald efficiency factor**. It is a little lower than the span efficiency of the wing alone, typically 0.7 to 0.85, because it also absorbs the small growth of fuselage and separation drag with angle of attack.

The polar holds two numbers, $C_{D0}$ and $K$, and those two numbers determine almost everything about how an aircraft performs. Streamlining and surface finish lower $C_{D0}$. Span lowers $K$.

Throughout this lesson we will use one reference aircraft, a 2 m electric model glider: mass 2.2 kg, weight $W = 21.58\ \text{N}$, wing area $S = 0.44\ \text{m}^2$, aspect ratio 9.09, $e = 0.80$, so $K = 1/(\pi \times 0.80 \times 9.09) = 0.0438$, with $C_{D0} = 0.018$ and a maximum lift coefficient $C_{L,max} = 1.15$.

```figure
caption: The drag polar of the reference glider. A straight line from the origin has slope equal to the lift-to-drag ratio, so the steepest such line, the tangent, marks the best L/D. Further up the curve is the point of least power and slowest descent.
<svg viewBox="0 0 720 400">
  <line x1="100" y1="340" x2="676" y2="340" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="388" y="388" fill="#a9bfb2" font-size="15" text-anchor="middle">Drag coefficient CD</text>
  <text x="40" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 190)">Lift coefficient CL</text>
  <text x="100" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="240" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0.02</text>
  <text x="380" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0.04</text>
  <text x="520" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0.06</text>
  <text x="660" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">0.08</text>
  <text x="88" y="249" fill="#a9bfb2" font-size="13" text-anchor="end">0.4</text>
  <text x="88" y="153" fill="#a9bfb2" font-size="13" text-anchor="end">0.8</text>
  <text x="88" y="57" fill="#a9bfb2" font-size="13" text-anchor="end">1.2</text>
  <line x1="94" y1="244" x2="100" y2="244" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="148" x2="100" y2="148" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="52" x2="100" y2="52" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="340" x2="440" y2="132.3" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="7 6"/>
  <path d="M226.0 340.0 L226.8 328.0 L229.1 316.0 L232.9 304.0 L238.3 292.0 L245.1 280.0 L253.6 268.0 L263.5 256.0 L275.0 244.0 L288.0 232.0 L302.6 220.0 L318.7 208.0 L336.3 196.0 L355.4 184.0 L376.1 172.0 L398.3 160.0 L422.1 148.0 L447.4 136.0 L474.2 124.0 L502.5 112.0 L532.4 100.0 L563.8 88.0 L596.7 76.0 L631.2 64.0 L667.2 52.0" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="352" cy="186.1" r="6" fill="#f0a173"/>
  <circle cx="604" cy="73.4" r="6" fill="#eef3e2"/>
  <circle cx="226" cy="340" r="5" fill="#eef3e2"/>
  <text x="242" y="328" fill="#eef3e2" font-size="14">CD0 = 0.018</text>
  <text x="370" y="208" fill="#f0a173" font-size="15" font-weight="600">Best L/D = 17.8</text>
  <text x="370" y="228" fill="#a9bfb2" font-size="14">CL = 0.64, CD = 2 CD0</text>
  <text x="548" y="122" fill="#eef3e2" font-size="15" font-weight="600">Least power</text>
  <text x="548" y="142" fill="#a9bfb2" font-size="14">CL = 1.11, CD = 4 CD0</text>
  <text x="124" y="246" fill="#f0a173" font-size="14">slope = CL / CD</text>
</svg>
```

## The lift-to-drag ratio

In steady level flight lift equals weight, so the drag is

$$D = \frac{W}{L/D}$$

The **lift-to-drag ratio** $L/D = C_L/C_D$ is the aerodynamic efficiency of the aircraft: how many newtons of weight it carries for each newton of thrust. To find its maximum, minimise the inverse:

$$\frac{C_D}{C_L} = \frac{C_{D0}}{C_L} + K C_L$$

Differentiate with respect to $C_L$ and set the result to zero:

$$-\frac{C_{D0}}{C_L^2} + K = 0 \qquad\Longrightarrow\qquad C_L^{*} = \sqrt{\frac{C_{D0}}{K}}$$

At this lift coefficient $K C_L^2 = C_{D0}$: **induced drag equals parasite drag**, and $C_D = 2C_{D0}$. The maximum is

$$\left(\frac{L}{D}\right)_{max} = \frac{C_L^{*}}{2C_{D0}} = \frac{1}{2\sqrt{K\,C_{D0}}} = \frac12\sqrt{\frac{\pi e A\!R}{C_{D0}}}$$

The best $L/D$ is a property of the shape alone. It does not depend on weight, altitude or wing area. It rises with the square root of aspect ratio and falls with the square root of the parasite drag coefficient.

| Flyer | Best $L/D$ |
|---|---|
| Competition sailplane | 50 to 70 |
| Wandering albatross | about 20 |
| Jet airliner in cruise | 17 to 20 |
| Light aircraft | 9 to 12 |
| Hang-glider | 12 to 16 |
| Helicopter in autorotation | about 4 |

### Drag against speed

Each $C_L$ corresponds to one speed in level flight, since $C_L = W/(qS)$. Substituting into the polar gives the drag as a function of speed:

$$D = qSC_{D0} + \frac{K W^2}{qS} = \underbrace{\tfrac12\rho V^2 S C_{D0}}_{\text{parasite},\ \propto V^2} + \underbrace{\frac{2KW^2}{\rho V^2 S}}_{\text{induced},\ \propto 1/V^2}$$

Parasite drag grows with the square of speed and induced drag falls with it. Their sum has a minimum where they are equal, at the **minimum-drag speed**:

$$V_{md} = \sqrt{\frac{2W}{\rho S C_L^{*}}} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D0}}\right)^{1/4}$$

The minimum drag itself is $D_{min} = W/(L/D)_{max} = 2W\sqrt{KC_{D0}}$.

```figure
caption: Drag of the reference glider in level flight at sea level. Parasite drag rises with speed and induced drag falls. They cross at 11.2 m/s, where the total is least. The curve begins at the stall speed.
<svg viewBox="0 0 720 400">
  <line x1="100" y1="340" x2="672" y2="340" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="386" y="388" fill="#a9bfb2" font-size="15" text-anchor="middle">Airspeed (m/s)</text>
  <text x="40" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 190)">Drag (N)</text>
  <text x="100" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="210" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="320" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <text x="430" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">20</text>
  <text x="540" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">25</text>
  <text x="650" y="362" fill="#a9bfb2" font-size="13" text-anchor="middle">30</text>
  <text x="88" y="344" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="88" y="287" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="88" y="229" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="88" y="171" fill="#a9bfb2" font-size="13" text-anchor="end">3</text>
  <text x="88" y="113" fill="#a9bfb2" font-size="13" text-anchor="end">4</text>
  <text x="88" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">5</text>
  <line x1="94" y1="282" x2="100" y2="282" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="224" x2="100" y2="224" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="166" x2="100" y2="166" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="108" x2="100" y2="108" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="50" x2="100" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="235.8" y1="269.7" x2="235.8" y2="340" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M100.0 333.0 L144.0 326.2 L188.0 317.2 L232.0 306.0 L276.0 292.5 L320.0 276.7 L364.0 258.7 L408.0 238.4 L452.0 215.9 L496.0 191.2 L540.0 164.2 L584.0 134.9 L628.0 103.4 L650.0 86.8" fill="none" stroke="#a9bfb2" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M144.0 250.5 L155.0 262.0 L166.0 271.4 L177.0 279.3 L188.0 285.8 L199.0 291.4 L210.0 296.1 L221.0 300.2 L232.0 303.7 L243.0 306.8 L254.0 309.5 L276.0 314.0 L298.0 317.6 L320.0 320.5 L364.0 324.8 L408.0 327.8 L452.0 330.1 L496.0 331.7 L540.0 333.0 L584.0 334.0 L650.0 335.1" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M173.5 257.4 L184.5 261.9 L195.5 265.2 L206.5 267.4 L217.5 268.9 L228.5 269.6 L239.5 269.7 L250.5 269.3 L261.5 268.3 L272.5 267.0 L283.5 265.3 L294.5 263.2 L305.5 260.8 L327.5 255.1 L349.5 248.4 L371.5 240.8 L393.5 232.3 L415.5 223.0 L437.5 213.0 L459.5 202.2 L481.5 190.8 L503.5 178.7 L525.5 165.9 L547.5 152.5 L569.5 138.5 L591.5 123.8 L613.5 108.6 L635.5 92.7" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="235.8" cy="269.7" r="6" fill="#e4eeb2"/>
  <circle cx="173.5" cy="257.4" r="5" fill="#eef3e2"/>
  <text x="150" y="234" fill="#eef3e2" font-size="14">Stall</text>
  <text x="206" y="204" fill="#e4eeb2" font-size="15" font-weight="600">Minimum drag: 1.21 N at 11.2 m/s</text>
  <text x="470" y="160" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Total drag</text>
  <text x="530" y="236" fill="#a9bfb2" font-size="15" font-weight="600">Parasite, ∝ V²</text>
  <text x="340" y="308" fill="#f0a173" font-size="15" font-weight="600">Induced, ∝ 1/V²</text>
</svg>
```

> [!key] Two regimes of flight
> Above $V_{md}$, going faster costs more drag: the aircraft is stable in speed. Below $V_{md}$, going *slower* costs more drag, because induced drag is climbing steeply. Pilots call this the back of the drag curve. An aircraft flown there needs more thrust to fly more slowly.

### Worked example: the best lift-to-drag ratio of the reference glider

For the reference glider find $C_L^{*}$, $(L/D)_{max}$, the minimum-drag speed at sea level and the minimum drag. Then find the drag and $L/D$ at 14 m/s.

$$C_L^{*} = \sqrt{\frac{0.018}{0.0438}} = 0.641 \qquad \left(\frac{L}{D}\right)_{max} = \frac{1}{2\sqrt{0.0438 \times 0.018}} = 17.8$$

$$V_{md} = \sqrt{\frac{2 \times 21.58}{1.225 \times 0.44 \times 0.641}} = 11.2\ \text{m/s} \qquad D_{min} = \frac{21.58}{17.8} = 1.21\ \text{N}$$

At 14 m/s, $q = 120.05\ \text{Pa}$ and $C_L = 21.58/(120.05 \times 0.44) = 0.409$. Then $C_D = 0.018 + 0.0438 \times 0.409^2 = 0.0253$, so $D = 120.05 \times 0.44 \times 0.0253 = 1.34\ \text{N}$ and $L/D = 0.409/0.0253 = 16.1$.

Of the 1.34 N, 0.95 N is parasite drag and 0.39 N is induced. Flying 25% faster than $V_{md}$ has cost only 10% in drag: the curve is flat near its minimum.

## Gliding flight

Turn the engine off. The aircraft descends along a straight path inclined at the **glide angle** $\gamma$ below the horizontal, at constant speed. Three forces act, and they must balance.

```figure
caption: Forces in a steady glide. Lift is perpendicular to the flight path and drag lies along it, so weight is the only force with a component along the path. That component balances the drag.
<svg viewBox="0 0 720 410">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <path class="flow" d="M110 105.1 L470 250.7" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="320" y1="190" x2="476" y2="190" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M420 190 A100 100 0 0 1 412.7 227.5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="428" y="216" fill="#eef3e2" font-size="16" font-weight="600">γ</text>
  <text x="484" y="195" fill="#a9bfb2" font-size="14">horizontal</text>
  <text x="118" y="90" fill="#a9bfb2" font-size="14">flight path</text>
  <g transform="rotate(22 320 190)">
    <path d="M284 188 L270 166 L286 166 L300 184 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="320" cy="190" rx="40" ry="9" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  </g>
  <line x1="320" y1="190" x2="382.6" y2="35.3" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#l)"/>
  <line x1="320" y1="190" x2="257.5" y2="164.7" stroke="#f0a173" stroke-width="4.5" marker-end="url(#o)"/>
  <line x1="320" y1="190" x2="320" y2="370" stroke="#eef3e2" stroke-width="4.5" marker-end="url(#w)"/>
  <circle cx="320" cy="190" r="5" fill="#eef3e2"/>
  <text x="398" y="54" fill="#e4eeb2" font-size="16" font-weight="600">Lift = W cos γ</text>
  <text x="250" y="210" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">Drag = W sin γ</text>
  <text x="334" y="366" fill="#eef3e2" font-size="16" font-weight="600">Weight W</text>
  <path d="M540 304 L540 368.7 L700 368.7 Z" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-linejoin="round"/>
  <text x="526" y="342" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">h</text>
  <text x="620" y="394" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">R = h × L / D</text>
</svg>
```

Resolve along and perpendicular to the flight path:

$$L = W\cos\gamma \qquad\qquad D = W\sin\gamma$$

Divide the second by the first:

$$\tan\gamma = \frac{D}{L} = \frac{1}{L/D}$$

The glide angle depends only on the lift-to-drag ratio. From height $h$ the aircraft covers a horizontal distance

$$R = \frac{h}{\tan\gamma} = h\,\frac{L}{D}$$

which is why $L/D$ is also called the **glide ratio**. The flattest glide is flown at $C_L^{*}$, that is at $V_{md}$.

Notice what is missing: the weight. A heavier glider has the same best glide angle. It simply flies that angle faster, because $V_{md} \propto \sqrt{W}$. Competition sailplanes carry water ballast for this reason. On a day of strong thermals, ballast lets them cross between thermals faster at the same glide ratio.

### Sink rate

The vertical speed of descent, the **sink rate**, is $V_v = V\sin\gamma$. For the shallow angles of efficient gliders $\sin\gamma \approx C_D/C_L$ and $L \approx W$, so $V = \sqrt{2W/(\rho S C_L)}$ and

$$V_v = \sqrt{\frac{2W}{\rho S}}\;\frac{C_D}{C_L^{3/2}}$$

Minimum sink needs the smallest value of $C_D/C_L^{3/2} = C_{D0}C_L^{-3/2} + KC_L^{1/2}$. Differentiate:

$$-\tfrac32 C_{D0}C_L^{-5/2} + \tfrac12 K C_L^{-1/2} = 0 \qquad\Longrightarrow\qquad C_L = \sqrt{\frac{3C_{D0}}{K}} = \sqrt3\,C_L^{*}$$

Here induced drag is three times parasite drag and $C_D = 4C_{D0}$. Because speed goes as $1/\sqrt{C_L}$, the minimum-sink speed is

$$V_{ms} = \frac{V_{md}}{3^{1/4}} = 0.76\,V_{md}$$

So there are two different "best" gliding speeds. Fly at $V_{md}$ to go furthest. Fly at $V_{ms}$, about a quarter slower, to stay up longest, for example when circling in a thermal.

> [!watch] Check the stall before you use the minimum-sink formula
> The minimum-sink lift coefficient $\sqrt{3C_{D0}/K}$ is large. For very clean, high-aspect-ratio aircraft it can exceed $C_{L,max}$. The wing would stall first, and the real minimum sink then occurs just above the stall speed. Always compare the result with $C_{L,max}$.

### Worked example: engine failure in a light aircraft

A light aircraft has mass 1100 kg, wing area $16.2\ \text{m}^2$, aspect ratio 7.47, $e = 0.75$ and $C_{D0} = 0.032$. Its engine fails at 1500 m above flat ground. Using sea-level density, find the best glide ratio, the speed to fly, how far it can glide, and how long the pilot has.

$K = 1/(\pi \times 0.75 \times 7.47) = 0.0568$.

$$\left(\frac{L}{D}\right)_{max} = \frac{1}{2\sqrt{0.0568 \times 0.032}} = 11.7 \qquad C_L^{*} = \sqrt{\frac{0.032}{0.0568}} = 0.750$$

$$V_{md} = \sqrt{\frac{2 \times 10\,790}{1.225 \times 16.2 \times 0.750}} = 38.1\ \text{m/s}$$

Distance: $R = 1500 \times 11.7 = 17\,600\ \text{m}$, about 17.6 km in still air. Glide angle: $\gamma = \arctan(1/11.7) = 4.9^\circ$.

Sink rate: $V_v = V/(L/D) = 38.1/11.7 = 3.25\ \text{m/s}$. Time: $1500/3.25 = 462\ \text{s}$, nearly eight minutes.

Every field within a circle of radius 17.6 km is reachable. Flying faster or slower than 38 m/s shrinks that circle. This "best glide speed" is printed in every aircraft's handbook, and it is the first thing a pilot sets after an engine failure.

### Worked example: best glide and minimum sink for the reference glider

The reference glider is released at 100 m. Compare flying at $V_{md}$ with flying at $V_{ms}$. How strong must a thermal be to hold it up?

At $V_{md} = 11.2\ \text{m/s}$: $L/D = 17.8$, so the distance is $1780\ \text{m}$. Sink rate $= 11.2/17.8 = 0.627\ \text{m/s}$; time aloft $= 100/0.627 = 159\ \text{s}$.

At minimum sink: $C_L = \sqrt3 \times 0.641 = 1.111$, which is below $C_{L,max} = 1.15$, so the formula applies (just). $C_D = 4 \times 0.018 = 0.072$ and $L/D = 1.111/0.072 = 15.4$.

$$V_{ms} = \frac{11.2}{1.316} = 8.49\ \text{m/s} \qquad V_v = \frac{8.49}{15.4} = 0.550\ \text{m/s}$$

Time aloft $= 100/0.550 = 182\ \text{s}$; distance $= 100 \times 15.4 = 1540\ \text{m}$.

Slowing down buys 23 s more flight and loses 240 m of distance. Any rising air faster than 0.55 m/s will carry the glider upwards. The minimum-sink speed is only 2% above the stall speed of 8.34 m/s, which is why thermalling gliders are flown so close to the stall.

## Power required and rate of climb

To fly level at speed $V$ the propulsion system must supply a thrust equal to the drag, and so a **power required**

$$P_R = DV = \tfrac12\rho V^3 S C_{D0} + \frac{2KW^2}{\rho V S}$$

The first term grows as $V^3$: doubling the cruising speed multiplies the parasite power by eight. The second falls as $1/V$.

Power required is weight times sink rate: $P_R = DV = W\,(D/L)\,V = W V_v$. A powered aircraft in level flight needs exactly the power that gravity would supply in a glide at the same speed. So the speed for **minimum power** is the minimum-sink speed, $V_{mp} = V_{ms} = 0.76V_{md}$, and

$$P_{R,min} = W\,V_{v,min}$$

If the **power available** from the propulsion system, $P_A$, exceeds $P_R$, the surplus raises the aircraft's potential energy. With climb rate $\dot h$,

$$P_A - P_R = W\dot h \qquad\Longrightarrow\qquad \dot h = \frac{P_A - P_R}{W}$$

For a propeller aircraft, $P_A = \eta_p P_\text{shaft}$, where $\eta_p$ is the propeller efficiency (see [[aerospace/propulsion]]). For an electric model the whole chain from battery to thrust, through speed controller, motor and propeller, typically has an efficiency $\eta$ of 0.4 to 0.6. The maximum level speed is where $P_A = P_R$: no surplus is left.

> [!real] Human-powered flight
> A fit cyclist can sustain about 250 to 300 W for an hour or more. In 1979 the *Gossamer Albatross*, pedalled by Bryan Allen, crossed the English Channel on that power. Its designers attacked both terms of the power equation: an empty mass of only about 32 kg to keep the weight down, and a wing nearly 30 m in span to keep the induced power low. It flew at only about 5 to 6 m/s, close to its minimum-power speed.

### Worked example: power, climb and top speed of an electric model

The reference glider has an electric motor. The chain from battery to thrust power has efficiency $\eta = 0.50$, and the battery can deliver 180 W. Find (a) the electrical power needed to cruise at 14 m/s, (b) the maximum rate of climb at 12 m/s, (c) an estimate of the top speed.

**(a)** From the earlier example $D = 1.337\ \text{N}$ at 14 m/s, so $P_R = 1.337 \times 14 = 18.7\ \text{W}$ and the battery must supply $18.7/0.50 = 37.4\ \text{W}$.

**(b)** Power available at full throttle: $P_A = 0.50 \times 180 = 90\ \text{W}$.

At 12 m/s: $q = 88.2\ \text{Pa}$, $C_L = 21.58/(88.2 \times 0.44) = 0.556$, $C_D = 0.018 + 0.0438 \times 0.556^2 = 0.0315$, $D = 1.224\ \text{N}$ and $P_R = 14.7\ \text{W}$.

$$\dot h = \frac{90 - 14.7}{21.58} = 3.49\ \text{m/s}$$

The climb angle is $\arcsin(3.49/12) = 16.9^\circ$.

**(c)** At high speed induced drag is small. Neglect it and set $P_A = \tfrac12\rho V^3 S C_{D0}$:

$$V_{max} \approx \left(\frac{2 \times 90}{1.225 \times 0.44 \times 0.018}\right)^{1/3} = 26.5\ \text{m/s}$$

Solving the full equation numerically gives 26.2 m/s, so the approximation is good to 1%. Because of the cube law, doubling the motor power would raise the top speed by only $2^{1/3} = 1.26$.

## Range and endurance on fuel: the Breguet equation

An aircraft that burns fuel gets lighter as it flies. Let $c_T$ be the **thrust-specific fuel consumption**: the weight of fuel burned per second for each newton of thrust, in units of 1/s. For a jet engine it is roughly constant in cruise. Then the weight $W$ changes at the rate

$$\frac{\mathrm{d}W}{\mathrm{d}t} = -c_T T = -c_T D = -\frac{c_T\,W}{L/D}$$

since thrust equals drag and $D = W/(L/D)$ in level flight. In time $\mathrm{d}t$ the aircraft travels $\mathrm{d}x = V\,\mathrm{d}t$, so

$$\mathrm{d}x = -\frac{V}{c_T}\,\frac{L}{D}\,\frac{\mathrm{d}W}{W}$$

Integrate from the initial weight $W_0$ to the final weight $W_1$, holding $V$ and $L/D$ constant:

$$R = \frac{V}{c_T}\,\frac{L}{D}\,\ln\frac{W_0}{W_1}$$

This is the **Breguet range equation**. It separates the three disciplines of aircraft design into three factors: propulsion ($V/c_T$), aerodynamics ($L/D$) and structures (the weight ratio, which is high when the empty airframe is light). The same integration over time gives the endurance, $t = (1/c_T)(L/D)\ln(W_0/W_1)$.

For a piston or turboprop engine the fuel flow is proportional to shaft power rather than thrust. Writing the fuel's heating value as $h_f$ (energy per kilogram, about 43 MJ/kg for kerosene and petrol) and the overall efficiency from fuel energy to thrust power as $\eta_o$, both cases take the same form:

$$R = \eta_o\,\frac{h_f}{g}\,\frac{L}{D}\,\ln\frac{W_0}{W_1}$$

The group $h_f/g$ is a length: 4380 km for kerosene. It is the height to which the fuel's energy could lift its own weight.

The logarithm has a harsh consequence. Carrying extra fuel means burning fuel to carry it. Doubling the fuel load does not double the range.

> [!real] Eleven days without landing
> In October 2022 a young bar-tailed godwit carrying a satellite tag flew from Alaska to Tasmania without stopping: about 13 560 km in 11 days, the longest non-stop flight recorded for any bird. Godwits roughly double their body mass with fat before leaving and shrink their digestive organs to save weight. The Breguet equation applies to them exactly as it does to an airliner: fat has an energy content close to that of jet fuel, and a weight ratio near 2 gives $\ln 2 = 0.69$.

### Worked example: the range of a jet airliner

A twin-jet airliner starts its cruise at a mass of 73 500 kg and ends it at 60 000 kg. It cruises at 230 m/s with $L/D = 17$ and $c_T = 0.6$ per hour. Find the cruise range and the overall efficiency. How much fuel would a 5500 km cruise need if the aircraft must finish at 61 500 kg?

Convert: $c_T = 0.6/3600 = 1.667\times10^{-4}\ \text{s}^{-1}$.

$$R = \frac{230}{1.667\times10^{-4}} \times 17 \times \ln\frac{73\,500}{60\,000} = 1.38\times10^{6} \times 17 \times 0.2029 = 4.76\times10^{6}\ \text{m}$$

That is 4760 km on 13.5 tonnes of fuel.

Overall efficiency: compare the two forms of the equation, $V/c_T = \eta_o h_f/g$, so

$$\eta_o = \frac{V g}{c_T h_f} = \frac{230 \times 9.81}{1.667\times10^{-4} \times 43\times10^{6}} = 0.315$$

For 5500 km, invert the equation: $W_0/W_1 = \exp\!\left[R\,c_T/(V\,L/D)\right] = \exp(0.2344) = 1.264$. So the starting mass is $61\,500 \times 1.264 = 77\,750\ \text{kg}$ and the fuel burned is 16 250 kg, 21% of the starting mass.

Because $L/D$ depends on $C_L$ and the weight is falling, holding the best $L/D$ at constant Mach number means climbing slowly as fuel burns off, so that $q$ falls in step with $W$. Airliners approximate this "cruise climb" with a series of step climbs.

## Range and endurance on batteries

A battery does not get lighter as it discharges. The weight is constant, so no logarithm appears. Let the battery hold usable energy $E$ and let $\eta$ be the efficiency from battery to thrust power. Energy balance over the flight:

$$\eta E = D \times R = \frac{W}{L/D}\,R \qquad\Longrightarrow\qquad R = \eta\,\frac{E}{W}\,\frac{L}{D}$$

With battery mass $m_b$, specific energy $e_b$ (J/kg) and total mass $m$, $E = e_b m_b$ and

$$R = \eta\,\frac{e_b}{g}\,\frac{m_b}{m}\,\frac{L}{D}$$

The structure is the same as Breguet's, with the battery mass fraction in place of the logarithm. The best range is flown at $V_{md}$, whatever the altitude. The endurance is the energy divided by the electrical power:

$$t = \frac{\eta E}{P_R}$$

and it is longest at the minimum-power speed.

The difficulty for electric flight is $e_b$. A lithium-ion pack stores about 150 to 250 Wh/kg, which is 0.54 to 0.9 MJ/kg. Kerosene stores 43 MJ/kg, roughly 60 times more. Electric drivetrains are about twice as efficient as engines, and that still leaves a factor of about 30. This is why battery aircraft today are small and short-ranged, and why batteries are studied in detail in [[materials/electrochemistry]].

### Worked example: flight time and range of the reference glider

The reference glider carries a three-cell lithium-polymer battery rated 11.1 V and 2.2 Ah. Assume 80% of the capacity is usable and $\eta = 0.50$. Find the endurance and range when cruising at 14 m/s, at $V_{md}$, and at $V_{mp}$.

Usable energy: $E = 0.80 \times 11.1 \times 2.2 \times 3600 = 70\,330\ \text{J}$ (the full pack is 24.4 Wh).

At 14 m/s: electrical power $= 37.4\ \text{W}$, so $t = 70\,330/37.4 = 1880\ \text{s} = 31.3\ \text{min}$ and $R = 14 \times 1880 = 26.3\ \text{km}$.

At $V_{md} = 11.2\ \text{m/s}$: $P_R = 1.21 \times 11.2 = 13.5\ \text{W}$, electrical power 27.1 W, $t = 43.3\ \text{min}$ and $R = 29.0\ \text{km}$. Check with the formula: $R = 0.50 \times (70\,330/21.58) \times 17.8 = 29.0\ \text{km}$.

At $V_{mp} = 8.49\ \text{m/s}$: $P_R = W V_{v,min} = 21.58 \times 0.550 = 11.9\ \text{W}$, electrical power 23.8 W, $t = 49.3\ \text{min}$ and $R = 25.1\ \text{km}$.

Slowing from 14 m/s to the minimum-power speed lengthens the flight by 58%. Flying at $V_{md}$ gives the longest distance. These are still-air figures with a constant efficiency. A headwind favours flying somewhat faster than $V_{md}$.

## Going deeper

### The best-range speed of a jet

For a jet the Breguet range is proportional to $V \times L/D$, not to $L/D$ alone, because $c_T$ is roughly constant. With $V \propto C_L^{-1/2}$ at a given weight and altitude, the quantity to maximise is $C_L^{1/2}/C_D$. Setting the derivative of $C_D/C_L^{1/2} = C_{D0}C_L^{-1/2} + KC_L^{3/2}$ to zero:

$$-\tfrac12 C_{D0}C_L^{-3/2} + \tfrac32 K C_L^{1/2} = 0 \qquad\Longrightarrow\qquad C_L = \sqrt{\frac{C_{D0}}{3K}} = \frac{C_L^{*}}{\sqrt3}$$

The jet's best-range speed is $3^{1/4} V_{md} = 1.32V_{md}$, with parasite drag three times induced drag and $L/D$ at 87% of its maximum. A jet also gains from altitude: at the same $C_L$ a lower density means a higher true speed for the same drag, so $V/c_T$ rises. Jets therefore cruise high and fast; propeller and electric aircraft have no such incentive.

The three optima form a tidy pattern:

| Goal | Quantity to maximise | $C_L$ | Speed |
|---|---|---|---|
| Minimum power, maximum endurance (propeller, electric), minimum sink | $C_L^{3/2}/C_D$ | $\sqrt3\,C_L^{*}$ | $0.76V_{md}$ |
| Minimum drag, best glide, maximum range (propeller, electric), maximum endurance (jet) | $C_L/C_D$ | $C_L^{*}$ | $V_{md}$ |
| Maximum range (jet) | $C_L^{1/2}/C_D$ | $C_L^{*}/\sqrt3$ | $1.32V_{md}$ |

### Turning flight

In a level turn at bank angle $\phi$ the wing must produce $L = nW$ with load factor $n = 1/\cos\phi$. Induced drag is proportional to $L^2$, so it rises by $n^2$: four times in a $60^\circ$ banked turn. An aircraft with little excess power cannot sustain a steep turn without losing height or speed. This sets the tightest thermal circle a glider can fly and the minimum turn radius of a drone on a survey pattern.

### Limits of the parabolic polar

The polar $C_D = C_{D0} + KC_L^2$ is a fit, and it fails in three places. Near the stall, separation adds drag much faster than $C_L^2$. For cambered wings the minimum drag occurs at a small positive $C_L$, so a better fit is $C_D = C_{D,min} + K(C_L - C_{L,0})^2$. And as the flight Mach number approaches the **drag-divergence Mach number**, about 0.8 for a swept airliner wing, shock waves add wave drag and $C_{D0}$ climbs steeply. That drag rise, not engine thrust, sets the cruise speed of every jet airliner at about Mach 0.78 to 0.85.

### Worked example: how much battery should a survey drone carry?

A fixed-wing survey drone has a mass of 1.6 kg without its battery. Its wing area is $0.50\ \text{m}^2$, with $C_{D0} = 0.026$, $K = 0.055$ and $C_{L,max} = 1.3$. Battery packs store 180 Wh/kg of which 80% is usable, and $\eta = 0.50$. Work at sea level. (a) With a 0.6 kg battery find the minimum-power speed, the endurance at that speed and the maximum range. (b) Show that the endurance at minimum power is greatest when the battery mass is twice the mass of everything else, and find that endurance. (c) Comment on whether that design is sensible.

**(a)** Total mass 2.2 kg, $W = 21.58\ \text{N}$. Minimum-power lift coefficient: $C_L = \sqrt{3 \times 0.026/0.055} = 1.191$, below $C_{L,max}$, so it is usable. $C_D = 4 \times 0.026 = 0.104$.

$$V_{mp} = \sqrt{\frac{2 \times 21.58}{1.225 \times 0.50 \times 1.191}} = 7.69\ \text{m/s} \qquad V_v = 7.69 \times \frac{0.104}{1.191} = 0.672\ \text{m/s}$$

$P_{R,min} = 21.58 \times 0.672 = 14.5\ \text{W}$, so the battery supplies 29.0 W. Usable energy: $E = 0.80 \times 180 \times 0.6 = 86.4\ \text{Wh} = 311\,000\ \text{J}$. Endurance: $t = 86.4/29.0 = 2.98\ \text{h}$, or 179 min.

Maximum range: $(L/D)_{max} = 1/(2\sqrt{0.055 \times 0.026}) = 13.2$, so $R = 0.50 \times (311\,000/21.58) \times 13.2 = 95.3\ \text{km}$, flown at $V_{md} = 10.1\ \text{m/s}$.

**(b)** Write $m_0 = 1.6\ \text{kg}$ for the fixed mass and $m_b$ for the battery. The energy is proportional to $m_b$. The minimum power is $W V_v$, and $V_v \propto \sqrt{W}$, so $P_{R,min} \propto W^{3/2} \propto (m_0 + m_b)^{3/2}$. Hence

$$t \propto f(m_b) = \frac{m_b}{(m_0 + m_b)^{3/2}}$$

Differentiate with the quotient rule and set to zero:

$$\frac{\mathrm{d}f}{\mathrm{d}m_b} = \frac{(m_0 + m_b) - \tfrac32 m_b}{(m_0 + m_b)^{5/2}} = 0 \qquad\Longrightarrow\qquad m_b = 2m_0$$

So the optimum is $m_b = 3.2\ \text{kg}$, two thirds of a 4.8 kg aircraft. Then $W = 47.09\ \text{N}$, $V_{mp} = 11.36\ \text{m/s}$, $V_v = 0.992\ \text{m/s}$, $P_{R,min} = 46.7\ \text{W}$ and the electrical power is 93.5 W. The energy is $0.80 \times 180 \times 3.2 = 460.8\ \text{Wh}$, so $t = 460.8/93.5 = 4.93\ \text{h}$, or 296 min.

**(c)** Carrying 5.3 times as much battery has raised the endurance by a factor of only 1.65. The stall speed has risen from 7.4 to 10.9 m/s, so the drone needs a much faster launch and landing. We also assumed the airframe mass stays at 1.6 kg while the load it carries triples, which no real structure allows. And the curve $f(m_b)$ is very flat near its peak: a battery of 1.6 kg, half the optimum, already gives 92% of the maximum endurance. A sensible designer stops well short of the mathematical optimum. Range behaves differently. It is proportional to $m_b/(m_0 + m_b)$, which keeps rising but with diminishing returns.

## Explore it

```lab
title: The drag curve of your aircraft
intro: Set up an aircraft and sweep the airspeed to see how parasite and induced drag trade against each other in level flight at sea level.
var V = 14 | 6..35 step 0.5 | Airspeed | m/s
var m = 2.2 | 0.5..6 step 0.1 | Mass | kg
var CD0 = 0.018 | 0.008..0.06 step 0.001 | Zero-lift drag coefficient |
var AR = 9 | 3..25 step 0.5 | Aspect ratio |
var S = 0.44 | 0.15..1.5 step 0.01 | Wing area | m²
const ef = 0.8
const rho = 1.225
out K = 1/(pi*ef*AR) | Induced drag factor K |
out CL = m*9.81/(0.5*rho*V^2*S) | Lift coefficient needed |
out Dp = 0.5*rho*V^2*S*CD0 | Parasite drag | N
out Di = 0.5*rho*V^2*S*K*CL^2 | Induced drag | N
out D = Dp + Di | Total drag | N
out LD = m*9.81/D | Lift-to-drag ratio |
out PR = D*V | Power required | W
out LDmax = 1/(2*sqrt(K*CD0)) | Best lift-to-drag ratio |
out Vmd = sqrt(2*m*9.81/(rho*S))*(K/CD0)^0.25 | Minimum-drag speed | m/s
plot D vs V | Total drag against airspeed
line Dmin = 2*m*9.81*sqrt(CD0/(pi*ef*AR)) | Minimum drag
try: Find the speed where the drag curve touches the minimum-drag line and check that parasite and induced drag are equal there. Now double the mass. Predict what happens to the minimum drag and to the speed where it occurs, then test it. Finally, find two different ways to raise the best lift-to-drag ratio to 25. If the lift coefficient needed rises above about 1.2 the real aircraft would have stalled.
```

## Formulas to know

- $C_D = C_{D0} + KC_L^2,\quad K = \dfrac{1}{\pi e A\!R}$ :: the drag polar: parasite drag plus induced drag
- $C_f = \dfrac{1.328}{\sqrt{Re}}$ :: friction coefficient of a laminar flat plate; the turbulent value is about $0.074/Re^{1/5}$
- $\left(\dfrac{L}{D}\right)_{max} = \dfrac{1}{2\sqrt{KC_{D0}}}\ \ \text{at}\ \ C_L^{*} = \sqrt{\dfrac{C_{D0}}{K}}$ :: best lift-to-drag ratio, where induced drag equals parasite drag
- $V_{md} = \sqrt{\dfrac{2W}{\rho S}}\left(\dfrac{K}{C_{D0}}\right)^{1/4}$ :: speed for minimum drag and flattest glide
- $\tan\gamma = \dfrac{1}{L/D},\quad R = h\,\dfrac{L}{D}$ :: glide angle and still-air glide distance from height $h$
- $V_v = \sqrt{\dfrac{2W}{\rho S}}\,\dfrac{C_D}{C_L^{3/2}}$ :: sink rate in a shallow glide; least at $C_L = \sqrt{3C_{D0}/K}$, speed $0.76V_{md}$
- $P_R = DV = WV_v$ :: power required for level flight
- $\dot h = \dfrac{P_A - P_R}{W}$ :: rate of climb from excess power
- $R = \dfrac{V}{c_T}\,\dfrac{L}{D}\,\ln\dfrac{W_0}{W_1}$ :: Breguet range for a jet aircraft
- $R = \eta\,\dfrac{e_b}{g}\,\dfrac{m_b}{m}\,\dfrac{L}{D}$ :: still-air range of a battery-electric aircraft
- $t = \dfrac{\eta E}{P_R}$ :: endurance of a battery-electric aircraft with usable energy $E$

## Watch out

- Not all drag rises with speed. In level flight induced drag falls as $1/V^2$, so total drag has a minimum.
- The best glide speed and the minimum-sink speed are different. Best glide goes furthest; minimum sink stays up longest and is about 24% slower.
- Extra weight does not change the best glide ratio in still air. It raises the speed at which that ratio is achieved, and it raises the sink rate.
- Power is drag times speed. Minimum drag and minimum power occur at different speeds.
- The Breguet logarithm applies only when the aircraft loses weight as it flies. For a battery aircraft use the constant-weight formula.
- Use the usable battery energy, not the label capacity, and include the losses in the speed controller, motor and propeller. Thrust power is typically only half of the battery power.
- $c_T$ must be in consistent units. A value quoted per hour must be divided by 3600 before use with speeds in m/s.
- Check that the $C_L$ for minimum sink is below $C_{L,max}$. If it is not, the aircraft stalls first.

## Check yourself

1. [mcq] At the speed for maximum lift-to-drag ratio,
   - ( ) induced drag is zero
   - ( ) parasite drag is three times induced drag
   - (x) induced drag equals parasite drag
   - ( ) the aircraft is at its stall speed
   > Minimising $C_D/C_L$ gives $KC_L^2 = C_{D0}$: the two parts of the drag are equal.
2. [mcq] Water ballast is added to a sailplane. In still air its best glide ratio
   - ( ) gets worse, because it is heavier
   - (x) is unchanged, but it is achieved at a higher speed
   - ( ) improves, because it flies faster
   - ( ) is unchanged, and so is the speed
   > $(L/D)_{max}$ depends only on $C_{D0}$ and $K$. The speed for it scales with $\sqrt{W}$.
3. [mcq] An aircraft flies level at a speed well below its minimum-drag speed. If it slows down further, the thrust needed
   - ( ) falls
   - ( ) stays the same
   - (x) rises
   - ( ) falls to zero at the stall
   > Below $V_{md}$ the induced drag, proportional to $1/V^2$, dominates and grows as speed falls.
4. [mcq] To stay in the air for as long as possible, a glider pilot in still air should fly at
   - ( ) the best glide speed
   - (x) the minimum-sink speed, which is slower than the best glide speed
   - ( ) the highest speed the glider can reach
   - ( ) exactly the stall speed
   > Time aloft is height divided by sink rate. Sink rate is least at $0.76V_{md}$.
5. [mcq] A jet airliner's fuel load for cruise is doubled, with the same landing weight. According to the Breguet equation its cruise range
   - ( ) doubles
   - ( ) more than doubles
   - (x) increases, but less than doubles
   - ( ) does not change
   > Range depends on $\ln(W_0/W_1)$. Extra fuel must itself be carried, so each added tonne gives less extra range than the one before.
6. [mcq] Which change gives the largest increase in the top speed of a propeller model that is limited by parasite drag?
   - ( ) increasing the wing span by 20%
   - ( ) reducing the mass by 20%
   - (x) reducing $C_{D0}$ by 20%
   - ( ) increasing the motor power by 20%
   > At top speed $P_A \approx \tfrac12\rho V^3 S C_{D0}$, so $V \propto (P/C_{D0})^{1/3}$. Cutting $C_{D0}$ by 20% gives $1.25^{1/3} = 1.077$; 20% more power gives $1.2^{1/3} = 1.063$. Span and mass affect only the small induced term.
7. [mcq] Dimples on a golf ball and trip strips on a model wing reduce drag mainly by
   - ( ) reducing skin friction
   - (x) making the boundary layer turbulent so that it separates later, reducing pressure drag
   - ( ) reducing induced drag
   - ( ) increasing the Reynolds number
   > A turbulent layer has more friction but resists separation, so the low-pressure wake shrinks.
8. [mcq] For a battery-powered aircraft with a fixed battery, the still-air range is greatest when it flies at
   - ( ) the minimum-power speed
   - (x) the minimum-drag speed
   - ( ) the maximum speed
   - ( ) 1.32 times the minimum-drag speed
   > $R = \eta (E/W)(L/D)$, so range is greatest at $(L/D)_{max}$, that is at $V_{md}$. The factor 1.32 applies to jets.
9. [num] An aircraft has $C_{D0} = 0.022$ and $K = 0.05$. Find its drag coefficient at $C_L = 0.6$.
   = 0.040 ± 0.0005 | calc: 0.022+0.05*0.6^2
   > $C_D = 0.022 + 0.05 \times 0.36 = 0.040$.
10. [num] A sailplane has $C_{D0} = 0.015$ and $K = 0.02$. Find its maximum lift-to-drag ratio.
   = 28.9 ± 0.3 | calc: 1/(2*sqrt(0.015*0.02))
   > $(L/D)_{max} = 1/(2\sqrt{0.02 \times 0.015}) = 28.9$.
11. [num] An aircraft with a glide ratio of 12 loses its engine 800 m above flat ground. How far can it glide in still air? Answer in km.
   = 9.6 ± 0.1 km | calc: 800*12/1000
   > $R = h \times L/D = 800 \times 12 = 9600\ \text{m}$.
12. [num] Find the glide angle, in degrees, of a sailplane with $L/D = 30$.
   = 1.91 ± 0.02 degrees | calc: deg(atan(1/30))
   > $\gamma = \arctan(1/30) = 1.91^\circ$.
13. [num] A glider flies at 25 m/s with $L/D = 35$. Find its sink rate in m/s.
   = 0.714 ± 0.008 m/s | calc: 25/35
   > For a shallow glide $V_v = V/(L/D) = 25/35 = 0.714\ \text{m/s}$.
14. [num] Use the laminar flat-plate formula to find the friction coefficient at $Re = 4\times10^5$. Give your answer multiplied by 1000 (so 0.0030 is entered as 3.0).
   = 2.10 ± 0.03 | calc: 1.328/sqrt(4e5)*1000
   > $C_f = 1.328/\sqrt{4\times10^5} = 1.328/632.5 = 0.002\,10$.
15. [num] A model has a drag of 3.2 N at 16 m/s. Its drivetrain converts battery power to thrust power with efficiency 0.55. Find the battery power in watts.
   = 93.1 ± 1 W | calc: 3.2*16/0.55
   > $P_R = DV = 51.2\ \text{W}$. Battery power $= 51.2/0.55 = 93.1\ \text{W}$.
16. [num] A model of mass 1.5 kg has 60 W of thrust power available and needs 22 W for level flight at its climb speed. Find its rate of climb in m/s ($g = 9.81\ \text{m/s}^2$).
   = 2.58 ± 0.03 m/s | calc: (60-22)/(1.5*9.81)
   > $\dot h = (P_A - P_R)/W = 38/14.72 = 2.58\ \text{m/s}$.
17. [num] A sailplane's best-glide speed is 28 m/s. Assuming a parabolic drag polar, find its minimum-sink speed in m/s.
   = 21.3 ± 0.2 m/s | calc: 28/3^0.25
   > $V_{ms} = V_{md}/3^{1/4} = 28/1.316 = 21.3\ \text{m/s}$.
18. [num] An aircraft of weight 15 N has wing area $0.30\ \text{m}^2$, $C_{D0} = 0.02$ and $K = 0.05$. Find its minimum-drag speed at sea level ($\rho = 1.225\ \text{kg/m}^3$) in m/s.
   = 11.36 ± 0.12 m/s | calc: sqrt(2*15/(1.225*0.3))*(0.05/0.02)^0.25
   > $V_{md} = \sqrt{2W/(\rho S)}\,(K/C_{D0})^{1/4} = \sqrt{81.63} \times 2.5^{0.25} = 9.035 \times 1.257 = 11.36\ \text{m/s}$.
19. [num] A jet cruises at 250 m/s with $L/D = 18$ and $c_T = 1.8\times10^{-4}\ \text{s}^{-1}$. Its weight at the start of cruise is 1.35 times its weight at the end. Find the cruise range in km.
   = 7500 ± 80 km | calc: 250/1.8e-4*18*ln(1.35)/1000
   > $R = (250/1.8\times10^{-4}) \times 18 \times \ln 1.35 = 1.389\times10^6 \times 18 \times 0.3001 = 7.50\times10^6\ \text{m}$.
20. [num] An electric aircraft of total mass 2.5 kg carries a 0.5 kg battery with a usable specific energy of 200 Wh/kg. The efficiency from battery to thrust power is 0.6 and it flies at $L/D = 12$. Find its still-air range in km ($g = 9.81\ \text{m/s}^2$).
   = 105.7 ± 1.1 km | calc: 0.6*(0.5*200*3600)*12/(2.5*9.81)/1000
   > $E = 0.5 \times 200 \times 3600 = 360\,000\ \text{J}$. $R = \eta (E/W)(L/D) = 0.6 \times (360\,000/24.53) \times 12 = 105\,700\ \text{m}$.
21. [num] In level flight at a certain speed an aircraft has 400 N of parasite drag and 150 N of induced drag. Find its total drag, in newtons, in a level turn at $60^\circ$ of bank at the same speed.
   = 1000 ± 5 N | calc: 400+150*4
   > $n = 1/\cos 60^\circ = 2$. Induced drag scales with $L^2$, so it becomes $150 \times 4 = 600\ \text{N}$. Parasite drag is unchanged. Total 1000 N.
22. [num] A long-range jet cruises at 250 m/s with $L/D = 19$ and $c_T = 1.6\times10^{-4}\ \text{s}^{-1}$. What fraction of its initial cruise weight must be fuel for a cruise range of 12 000 km?
   = 0.332 ± 0.004 | calc: 1-exp(-12e6*1.6e-4/(250*19))
   > $\ln(W_0/W_1) = R\,c_T/(V\,L/D) = 12\times10^6 \times 1.6\times10^{-4}/(250 \times 19) = 0.4042$. So $W_1/W_0 = e^{-0.4042} = 0.6675$ and the fuel fraction is $1 - 0.6675 = 0.332$. A third of the aircraft is fuel.
23. [num] A sailplane has mass 350 kg, wing area $10.5\ \text{m}^2$, aspect ratio 18, $e = 0.9$ and $C_{D0} = 0.011$. Find its minimum sink rate at sea level in m/s ($\rho = 1.225\ \text{kg/m}^3$, $g = 9.81\ \text{m/s}^2$). You may assume the required lift coefficient is below the stall.
   = 0.689 ± 0.008 m/s | calc: sqrt(2*350*9.81/(1.225*10.5))*4*0.011/(3*0.011*pi*0.9*18)^0.75
   > $K = 1/(\pi \times 0.9 \times 18) = 0.01965$. $C_L = \sqrt{3C_{D0}/K} = 1.296$ and $C_D = 4C_{D0} = 0.044$. $\sqrt{2W/(\rho S)} = \sqrt{6867/12.86} = 23.11\ \text{m/s}$. $V_v = 23.11 \times 0.044/1.296^{1.5} = 23.11 \times 0.02982 = 0.689\ \text{m/s}$.
24. [num] The endurance of a battery aircraft at its minimum-power speed is proportional to $m_b/(m_0 + m_b)^{3/2}$, where $m_b$ is the battery mass and $m_0$ the mass of everything else. With $m_0 = 1.5\ \text{kg}$, by what factor does the endurance change when the battery is increased from 0.5 kg to 1.0 kg?
   = 1.431 ± 0.015 | calc: (1.0/0.5)*(2.0/2.5)^1.5
   > Ratio $= (1.0/0.5) \times (2.0/2.5)^{3/2} = 2 \times 0.7155 = 1.431$. Doubling the battery gives 43% more endurance, not 100%, because the heavier aircraft needs more power.
25. [open] Starting from the drag polar $C_D = C_{D0} + KC_L^2$, derive the maximum lift-to-drag ratio and the lift coefficient at which it occurs. Explain in words what this result tells a designer.
   > Mark scheme: write $C_D/C_L = C_{D0}/C_L + KC_L$; differentiate with respect to $C_L$ and set to zero to get $C_L^{*} = \sqrt{C_{D0}/K}$; show induced drag equals parasite drag there, so $C_D = 2C_{D0}$; hence $(L/D)_{max} = 1/(2\sqrt{KC_{D0}}) = \tfrac12\sqrt{\pi e A\!R/C_{D0}}$. Interpretation: the best $L/D$ depends only on the shape (aspect ratio, efficiency, cleanliness), not on weight, wing area or altitude; it improves with the square root of aspect ratio and of $1/C_{D0}$, so halving parasite drag gives 41% more; weight and altitude change the speed at which it is reached.
26. [open] Airliners on long flights climb in steps as the flight goes on, for example from 35 000 ft to 39 000 ft. Use the ideas of this lesson to explain why.
   > Mark scheme: range is best when the aircraft flies at a fixed, favourable $C_L$ (near best $V \times L/D$) and at the cruise Mach number set by drag divergence. $C_L = W/(qS)$, and $q = \tfrac12\gamma p M^2$ depends only on static pressure at a fixed Mach number. As fuel burns, $W$ falls, so holding $C_L$ and $M$ requires lower pressure, that is a higher altitude. Staying low would mean flying at a $C_L$ below the optimum, with too much parasite drag. A continuous cruise climb is ideal; air traffic control requires fixed levels, so the climb is made in steps. Credit for noting the Breguet derivation assumes constant $V$ and $L/D$, and that engine thrust limits how early the climb can be made.
27. [open] A student's electric model has a flight time of 8 minutes and they want 20 minutes. List the changes they could make, using the equations of this lesson to rank them, and point out any side effects.
   > Mark scheme: endurance $t = \eta E/P_R$ with $P_R = \tfrac12\rho V^3 S C_{D0} + 2KW^2/(\rho V S)$. Options: fly slower, near the minimum-power speed $0.76V_{md}$ (often the largest and cheapest gain, since many models cruise far too fast); reduce $C_{D0}$ by cleaning up the airframe (fairing, retracting or removing wheels, smoother surface); increase span or aspect ratio to cut induced power; reduce mass (induced power goes as $W^2$, minimum power as $W^{3/2}$); raise drivetrain efficiency with a larger, slower propeller matched to the motor; add battery, noting endurance goes as $m_b/(m_0+m_b)^{3/2}$ so returns diminish and stall speed rises. Side effects: slower flight is closer to the stall and more affected by wind; more span needs a stronger spar; more battery raises wing loading and landing speed.

## Key terms

- **Parasite drag**: all drag that does not depend on lift, with coefficient $C_{D0}$; mostly skin friction and pressure drag.
- **Skin-friction drag**: drag from shear stress in the boundary layer over the wetted surface.
- **Pressure drag**: drag from the low-pressure wake left when the flow separates from a body; also called form drag.
- **Drag polar**: the relation between drag coefficient and lift coefficient, $C_D = C_{D0} + KC_L^2$.
- **Oswald efficiency factor**: the factor $e$ in $K = 1/(\pi e A\!R)$ for a whole aircraft.
- **Lift-to-drag ratio**: $L/D$, the aerodynamic efficiency of an aircraft and its glide ratio.
- **Minimum-drag speed**: the speed $V_{md}$ at which total drag in level flight is least; also the best-glide speed.
- **Glide angle**: the angle of a steady unpowered descent below the horizontal, with $\tan\gamma = D/L$.
- **Sink rate**: the vertical speed of descent in a glide.
- **Power required**: drag times speed, the thrust power needed for steady level flight.
- **Power available**: the thrust power the propulsion system can deliver at a given speed.
- **Thrust-specific fuel consumption**: the weight of fuel burned per unit time per unit thrust, $c_T$.
- **Breguet range equation**: the formula $R = (V/c_T)(L/D)\ln(W_0/W_1)$ for an aircraft that burns fuel.
- **Specific energy**: the energy stored per unit mass of fuel or battery.
- **Load factor**: lift divided by weight, $n$; equal to $1/\cos\phi$ in a level turn at bank angle $\phi$.
