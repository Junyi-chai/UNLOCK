---
id: lift
title: Lift: aerofoils, circulation and finite wings
stage: Aerodynamics
minutes: 85
summary: Predict the lift of a wing section from its pressure distribution and circulation, then correct it for a real wing of finite span and find where it stalls.
real: Why a glider's wings are long and thin and a fighter's are short and stubby
keywords: lift, wing, aerofoil, airfoil, angle of attack, lift coefficient, pressure distribution, pressure coefficient, circulation, kutta condition, kutta-joukowski, camber, thin aerofoil theory, lift curve slope, aspect ratio, induced drag, wingtip vortex, downwash, winglet, stall, stall speed, flaps, centre of pressure, aerodynamic centre, how do planes fly, why does my plane drop a wing, my glider will not stay up, how big should my wing be
builds: glider, rc plane, drone, kite, wind turbine, hydrofoil, flying wing, paper aeroplane, sail boat, racing car wing, propeller
prereq: atmosphere
---

## First look

A wing holds an aircraft up by turning air downwards. That sentence is true, and it is where a school explanation stops. An engineer needs more: how much lift for a given shape and angle, where on the chord it acts, how the answer changes when the wing has ends, and at what angle the whole thing stops working. An Airbus A380 at take-off needs about 5.5 MN of lift from $845\ \text{m}^2$ of wing, an average pressure difference of only 6500 Pa, about 6% of atmospheric pressure. Everything depends on producing that small difference reliably.

In this lesson you will build lift up in three layers. First, the pressure distribution on a wing section and how to integrate it. Second, circulation and the Kutta-Joukowski theorem, which lead to the thin-aerofoil results: a lift slope of $2\pi$ per radian and an aerodynamic centre at the quarter chord. Third, the finite wing, where trailing vortices tilt the lift backwards and create induced drag, and where aspect ratio becomes the most important number in the design. You will finish able to size a wing and predict its angle of attack, its induced drag and its stall speed.

## Aerofoil geometry and the two sources of force

An **aerofoil** is the cross-section of a wing, blade or sail. Its vocabulary is used throughout this course:

- The **leading edge** and **trailing edge** are the front and rear extremes. The **chord line** joins them, and its length is the **chord** $c$.
- The **mean camber line** lies halfway between the upper and lower surfaces. The **camber** is its greatest distance from the chord line, quoted as a fraction of the chord. A symmetric section has zero camber.
- The **thickness** is the greatest distance between the surfaces, also as a fraction of chord.
- The **angle of attack** $\alpha$ is the angle between the chord line and the oncoming flow, whose speed far ahead is $V_\infty$.

The NACA four-digit series encodes these numbers. NACA 2412 has 2% camber, located 40% of the chord back from the leading edge, and 12% thickness. NACA 0012 is symmetric and 12% thick.

Air can act on a surface in only two ways. **Pressure** acts at right angles to the surface. **Shear stress**, from viscosity in the boundary layer, acts along it. Integrate both over the whole surface and you have the entire aerodynamic force. For an aerofoil below the stall, lift comes almost entirely from pressure. Shear matters for drag, which is the subject of [[aerospace/drag-performance]].

In this section we work in two dimensions: a wing of infinite span, so every section is the same and nothing flows sideways. Forces are per unit span, $L'$ in N/m, and the section lift coefficient is $c_l = L'/(q_\infty c)$, with $q_\infty = \tfrac12\rho V_\infty^2$ the dynamic pressure from [[aerospace/atmosphere]].

## The pressure distribution

Pressures on a wing are small differences from the ambient pressure $p_\infty$, so we work with a dimensionless **pressure coefficient**:

$$C_p = \frac{p - p_\infty}{q_\infty}$$

Below about Mach 0.3 the flow outside the boundary layer obeys Bernoulli's equation, $p + \tfrac12\rho V^2 = p_\infty + \tfrac12\rho V_\infty^2$. Substituting,

$$C_p = \frac{\tfrac12\rho V_\infty^2 - \tfrac12\rho V^2}{\tfrac12\rho V_\infty^2} = 1 - \left(\frac{V}{V_\infty}\right)^2$$

So the pressure coefficient is a map of local speed. At a stagnation point $V = 0$ and $C_p = +1$, the largest value possible in incompressible flow. Where the air moves faster than the free stream, $C_p$ is negative: **suction**. Where the local speed is $1.5V_\infty$, $C_p = 1 - 2.25 = -1.25$.

```figure
caption: Pressure coefficient around a cambered aerofoil at a few degrees angle of attack, plotted with suction upwards. The shaded area between the two curves is the lift coefficient, about 0.9 here. Most of it comes from suction on the front half of the upper surface.
<svg viewBox="0 0 720 440">
  <line x1="110" y1="386" x2="664" y2="386" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="110" y1="386" x2="110" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="110" y1="250" x2="664" y2="250" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="380" y="430" fill="#a9bfb2" font-size="15" text-anchor="middle">Distance along the chord, x / c</text>
  <text x="44" y="215" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 44 215)">− Cp (suction upwards)</text>
  <text x="110" y="408" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="245" y="408" fill="#a9bfb2" font-size="13" text-anchor="middle">0.25</text>
  <text x="380" y="408" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <text x="515" y="408" fill="#a9bfb2" font-size="13" text-anchor="middle">0.75</text>
  <text x="650" y="408" fill="#a9bfb2" font-size="13" text-anchor="middle">1.0</text>
  <text x="98" y="384" fill="#a9bfb2" font-size="13" text-anchor="end">−1.0</text>
  <text x="98" y="255" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="98" y="125" fill="#a9bfb2" font-size="13" text-anchor="end">1.0</text>
  <text x="98" y="60" fill="#a9bfb2" font-size="13" text-anchor="end">1.5</text>
  <line x1="104" y1="120" x2="110" y2="120" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="104" y1="55" x2="110" y2="55" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M110.0 380.0 L111.1 338.6 L112.7 287.4 L115.4 224.5 L118.1 181.2 L120.8 151.0 L126.2 114.6 L131.6 96.1 L142.4 82.1 L153.2 79.9 L164.0 81.7 L191.0 90.2 L218.0 99.7 L272.0 119.1 L326.0 138.8 L380.0 158.7 L434.0 179.1 L488.0 199.9 L542.0 221.3 L596.0 243.8 L650.0 269.5 L596.0 270.0 L542.0 271.3 L488.0 272.8 L434.0 274.7 L380.0 276.7 L326.0 278.9 L272.0 281.3 L218.0 283.9 L191.0 285.6 L164.0 289.6 L153.2 293.2 L142.4 299.7 L131.6 311.9 L126.2 321.7 L120.8 335.2 L118.1 343.8 L115.4 353.9 L112.7 365.9 L111.1 374.1 L110.0 380.0 Z" fill="#2f6b54" opacity="0.7"/>
  <path d="M110.0 380.0 L111.1 338.6 L112.7 287.4 L115.4 224.5 L118.1 181.2 L120.8 151.0 L126.2 114.6 L131.6 96.1 L142.4 82.1 L153.2 79.9 L164.0 81.7 L191.0 90.2 L218.0 99.7 L272.0 119.1 L326.0 138.8 L380.0 158.7 L434.0 179.1 L488.0 199.9 L542.0 221.3 L596.0 243.8 L650.0 269.5" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M110.0 380.0 L111.1 374.1 L112.7 365.9 L115.4 353.9 L118.1 343.8 L120.8 335.2 L126.2 321.7 L131.6 311.9 L142.4 299.7 L153.2 293.2 L164.0 289.6 L191.0 285.6 L218.0 283.9 L272.0 281.3 L326.0 278.9 L380.0 276.7 L434.0 274.7 L488.0 272.8 L542.0 271.3 L596.0 270.0 L650.0 269.5" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="110" cy="380" r="5" fill="#f0a173"/>
  <text x="124" y="372" fill="#f0a173" font-size="14" font-weight="600">Stagnation point, Cp = 1</text>
  <text x="172" y="62" fill="#e4eeb2" font-size="15" font-weight="600">Suction peak</text>
  <text x="372" y="128" fill="#e4eeb2" font-size="15" font-weight="600">Upper surface</text>
  <text x="372" y="308" fill="#eef3e2" font-size="15" font-weight="600">Lower surface</text>
  <text x="180" y="204" fill="#eef3e2" font-size="15">Area = lift coefficient</text>
  <text x="560" y="204" fill="#a9bfb2" font-size="14">pressure rising</text>
</svg>
```

To get lift from $C_p$, take a strip of the surface of width $\mathrm{d}x$ along the chord. The lower surface is pushed up by $p_l\,\mathrm{d}x$ per unit span and the upper surface is pushed down by $p_u\,\mathrm{d}x$. For small angles of attack the force normal to the chord is very nearly the lift, so

$$L' = \int_0^c (p_l - p_u)\,\mathrm{d}x \qquad\Longrightarrow\qquad c_l = \int_0^1 \left(C_{p,l} - C_{p,u}\right)\mathrm{d}\!\left(\frac{x}{c}\right)$$

The ambient pressure cancels in the difference. The lift coefficient is simply the area between the two curves of the figure. The same integral weighted by $x$ gives the moment about the leading edge, and dividing moment by force locates the **centre of pressure**, the point where the resultant force acts.

> [!watch] The equal transit time story is wrong
> You may have read that air over the top must speed up to "catch up" with air underneath. No law requires this, and measurements show the upper air reaches the trailing edge well before the lower air. The idea also predicts far too little lift, and none at all for a flat plate or an aircraft flying upside down. The correct statement is that the wing's shape and angle force the flow to curve, and curving a flow needs a pressure difference.

### Worked example: lift from a measured loading

Pressure taps on a model wing of chord 0.25 m show that the pressure-coefficient difference between lower and upper surfaces falls linearly from 1.6 at the leading edge to zero at the trailing edge. The tunnel speed is 15 m/s and $\rho = 1.225\ \text{kg/m}^3$. Find $c_l$, the lift per metre of span, and the centre of pressure.

Write $\xi = x/c$. The loading is $\Delta C_p = 1.6(1 - \xi)$.

$$c_l = \int_0^1 1.6(1-\xi)\,\mathrm{d}\xi = 1.6\left[\xi - \tfrac12\xi^2\right]_0^1 = 0.80$$

Dynamic pressure: $q_\infty = \tfrac12 \times 1.225 \times 15^2 = 137.8\ \text{Pa}$. Then $L' = q_\infty c\,c_l = 137.8 \times 0.25 \times 0.80 = 27.6\ \text{N/m}$.

Centre of pressure: the loading is a triangle with its peak at the leading edge, so its centroid lies one third of the way along (see [[foundations/integrals]]): $x_{cp} = c/3 = 0.083\ \text{m}$. Check by integration: $\int_0^1 1.6(1-\xi)\xi\,\mathrm{d}\xi = 1.6(\tfrac12 - \tfrac13) = 0.267$, and $0.267/0.80 = 0.333$.

## Circulation and the Kutta-Joukowski theorem

The pressure picture says the air above the wing is faster than the air below. There is a compact way to measure that difference. Draw any closed loop around the aerofoil and add up the component of velocity along the loop, all the way round. The result is the **circulation**:

$$\Gamma = \oint \mathbf{V}\cdot\mathrm{d}\mathbf{l}$$

It has units of $\text{m}^2/\text{s}$. We take it as positive clockwise when the flow is from left to right. If the flow were the same above and below, the contributions would cancel and $\Gamma$ would be zero. A lifting wing has $\Gamma > 0$: you can think of its flow field as a uniform stream plus a vortex-like swirl wrapped around the section.

```figure
caption: A lifting section speeds up the flow above it and slows the flow below. Adding up the velocity around the dashed loop gives a net circulation, and the lift per unit span is density times speed times circulation.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path class="flow" d="M30 74 C200 74 250 50 360 54 C470 58 560 70 690 92" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 276 C190 276 260 272 360 272 C470 272 580 284 690 304" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="206" y="84" width="352" height="162" rx="26" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="7 7"/>
  <line x1="250" y1="84" x2="286" y2="84" stroke="#f0a173" stroke-width="2.5" marker-end="url(#o)"/>
  <line x1="514" y1="246" x2="478" y2="246" stroke="#f0a173" stroke-width="2.5" marker-end="url(#o)"/>
  <line x1="558" y1="130" x2="558" y2="166" stroke="#f0a173" stroke-width="2.5" marker-end="url(#o)"/>
  <line x1="206" y1="200" x2="206" y2="164" stroke="#f0a173" stroke-width="2.5" marker-end="url(#o)"/>
  <path d="M236 176 C262 132 372 116 470 150 C500 160 520 168 528 174 C470 174 330 190 262 190 C244 190 232 186 236 176 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="300" y="110" fill="#eef3e2" font-size="15" font-weight="600">Faster: V + u</text>
  <text x="300" y="226" fill="#eef3e2" font-size="15" font-weight="600">Slower: V − u</text>
  <line x1="480" y1="150" x2="480" y2="34" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#l)"/>
  <text x="496" y="44" fill="#e4eeb2" font-size="16" font-weight="600">L′ = ρ V Γ</text>
  <text x="572" y="170" fill="#f0a173" font-size="15" font-weight="600">Circulation Γ</text>
  <text x="34" y="54" fill="#a9bfb2" font-size="14">Air arriving at V</text>
</svg>
```

### Lift from circulation

Take a thin, lightly loaded section in a stream of speed $V_\infty$. At a station $x$ along the chord let the speed just above the surface be $V_\infty + u$ and just below be $V_\infty - u$, where $u(x)$ is small compared with $V_\infty$. Bernoulli gives the pressure difference:

$$p_l - p_u = \tfrac12\rho\left[(V_\infty + u)^2 - (V_\infty - u)^2\right] = 2\rho V_\infty u$$

Integrate along the chord for the lift per unit span:

$$L' = \int_0^c 2\rho V_\infty u\,\mathrm{d}x = \rho V_\infty \int_0^c 2u\,\mathrm{d}x$$

Now evaluate the circulation on a loop that hugs the section. Going clockwise, the top contributes $\int_0^c (V_\infty + u)\,\mathrm{d}x$ and the bottom, traversed backwards, contributes $-\int_0^c (V_\infty - u)\,\mathrm{d}x$. The $V_\infty$ parts cancel:

$$\Gamma = \int_0^c 2u\,\mathrm{d}x$$

Comparing the two results gives the **Kutta-Joukowski theorem**:

$$L' = \rho V_\infty \Gamma$$

We derived it for a thin section, but it holds exactly for any two-dimensional body in steady, inviscid, incompressible flow, whatever its shape. Lift is circulation, scaled by density and speed.

### What sets the circulation: the Kutta condition

The equations of inviscid flow allow any value of $\Gamma$ around a given aerofoil, each with a different lift. Nature chooses one. With too little circulation, the air from the lower surface would have to whip around the sharp trailing edge at enormous speed to reach a stagnation point on the upper surface. A real, viscous fluid cannot do that. Instead the flow adjusts until it leaves the trailing edge smoothly, with the upper and lower streams meeting there at the same pressure. This is the **Kutta condition**, and it fixes $\Gamma$ uniquely for each angle of attack.

You can watch the adjustment happen. When a wing starts moving, the flow does briefly curl around the trailing edge. That curl rolls up into a **starting vortex** which is left behind on the runway. Total circulation in the fluid stays at zero, so the wing is left carrying an equal and opposite circulation, called the **bound vortex**. Viscosity is essential to starting lift, even though the steady lift can then be calculated without it.

> [!real] Ships driven by spinning cylinders
> Any body with circulation in a stream feels the Kutta-Joukowski force. A spinning cylinder drags air round with it and so has circulation (the Magnus effect). In 1924 Anton Flettner fitted the ship *Buckau* with two tall rotating cylinders in place of sails, and in 1926 it crossed the Atlantic. Modern cargo ships such as *E-Ship 1*, launched in 2008 with four rotors, use the same idea to save fuel. A spinning football or cricket ball swerves for the same reason.

### Worked example: the circulation around a light aircraft wing

A light aircraft of mass 1100 kg cruises at 55 m/s at sea level. Its wing has span 11.0 m and mean chord 1.47 m. Estimate the average circulation around the wing, and the average difference in speed between the upper and lower surfaces.

Lift equals weight: $L = 1100 \times 9.81 = 10\,790\ \text{N}$. Average lift per unit span: $L' = 10\,790/11.0 = 981\ \text{N/m}$.

$$\Gamma = \frac{L'}{\rho V_\infty} = \frac{981}{1.225 \times 55} = 14.6\ \text{m}^2/\text{s}$$

Since $\Gamma = \int_0^c 2u\,\mathrm{d}x$, the average speed difference between the surfaces is $\Gamma/c = 14.6/1.47 = 9.9\ \text{m/s}$. The upper surface averages about 5 m/s faster than the free stream and the lower about 5 m/s slower: 18% of the flight speed in total. A modest change in speed, acting over a large area, carries more than a tonne.

## Thin-aerofoil theory: the results

In the 1920s Max Munk and Hermann Glauert solved the problem of a thin aerofoil at a small angle exactly. The idea is to replace the aerofoil by its camber line, lay a sheet of vortices along it, and choose the strength of the sheet so that the flow does not pass through the camber line and the Kutta condition holds at the trailing edge. The derivation for a flat plate is in *Going deeper*. Here are the results, which every aerodynamicist carries in their head.

**Symmetric section.** With $\alpha$ in radians,

$$c_l = 2\pi\alpha$$

The lift curve is a straight line through the origin with slope $a_0 = 2\pi$ per radian, which is 0.110 per degree. The centre of pressure is at the quarter-chord point, $x = c/4$, at every angle.

**Cambered section.** Camber shifts the whole line sideways without changing its slope:

$$c_l = 2\pi(\alpha - \alpha_{L0})$$

where $\alpha_{L0}$ is the **zero-lift angle**, negative for positive camber. For a circular-arc or parabolic camber line with maximum camber $h$ (as a fraction of chord), theory gives $\alpha_{L0} = -2h$ radians. A 4% camber gives $-0.08\ \text{rad} = -4.6^\circ$: the section already makes $c_l = 0.50$ at zero angle of attack.

**Pitching moment and the aerodynamic centre.** Camber also adds a nose-down pitching moment. Taking moments about the quarter-chord point, theory shows that the moment coefficient $c_{m,c/4}$ does not change with angle of attack. A point with that property is called the **aerodynamic centre**. For the parabolic camber line $c_{m,c/4} = -\pi h$; for a symmetric section it is zero.

> [!key] Two points, and why the second is more useful
> The centre of pressure is where the resultant force acts, and it moves as the angle of attack changes. The aerodynamic centre is fixed at the quarter chord. Engineers describe a section by a lift acting at the aerodynamic centre plus a constant moment. This is the starting point for [[aerospace/stability-control]].

The two descriptions are linked by taking moments. A lift $c_l$ acting at $x_{cp}$ must give the same moment about the quarter chord as $c_{m,c/4}$:

$$\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}$$

How good is the theory? Real sections of ordinary thickness have measured slopes of about 0.105 to 0.11 per degree at Reynolds numbers of a few million. Thickness raises the slope slightly and the boundary layer lowers it, and the two effects nearly cancel. NACA 4412, a 4% cambered section, has a measured zero-lift angle of about $-4^\circ$ against the simple estimate of $-4.6^\circ$. At model Reynolds numbers below about 100 000 the agreement is worse, because the boundary layer is much thicker.

### Worked example: a symmetric and a cambered section

(a) Find $c_l$ for a symmetric section at $\alpha = 5^\circ$. (b) A section has a parabolic camber line with 4% camber. Find its zero-lift angle, its lift coefficient at $\alpha = 3^\circ$, and the angle of attack at which $c_l = 0.50$.

**(a)** $\alpha = 5 \times \pi/180 = 0.0873\ \text{rad}$, so $c_l = 2\pi \times 0.0873 = 0.548$.

**(b)** $\alpha_{L0} = -2 \times 0.04 = -0.080\ \text{rad} = -4.58^\circ$.

At $\alpha = 3^\circ$ the angle measured from zero lift is $3 + 4.58 = 7.58^\circ = 0.1323\ \text{rad}$, so $c_l = 2\pi \times 0.1323 = 0.832$.

For $c_l = 0.50$: $\alpha - \alpha_{L0} = 0.50/(2\pi) = 0.0796\ \text{rad} = 4.56^\circ$, so $\alpha = 4.56 - 4.58 = -0.02^\circ$. The cambered section delivers its cruise lift with the chord line level. That is the purpose of camber: the designer chooses it so that the section meets the flow smoothly at the lift coefficient it will use most.

### Worked example: where the lift acts

For the 4% cambered section above, find the centre of pressure at $c_l = 0.4$ and at $c_l = 1.2$.

$c_{m,c/4} = -\pi \times 0.04 = -0.1257$.

$$\frac{x_{cp}}{c} = 0.25 + \frac{0.1257}{0.4} = 0.564 \qquad\qquad \frac{x_{cp}}{c} = 0.25 + \frac{0.1257}{1.2} = 0.355$$

As the aircraft slows down and $c_l$ rises, the centre of pressure moves forward from 56% to 35% of the chord. At low lift it moves aft without limit, because the moment stays constant while the force shrinks. A designer who tried to balance the aircraft about the centre of pressure would be chasing a moving target. Balancing about the fixed aerodynamic centre, with a known constant moment for the tail to trim out, is far easier.

## Finite wings: trailing vortices and downwash

A real wing has tips. The pressure below it is higher than the pressure above, and at the tips nothing separates the two regions. Air spills outwards under the wing, around the tip and inwards over the top. This sideways motion, added to the forward motion, makes the flow leaving each tip roll up into a **trailing vortex** that stretches far behind the aircraft.

In vortex language, the bound vortex cannot simply end at the wing tip. A theorem due to Helmholtz says a vortex line cannot end in a fluid. It turns through a right angle at each tip and trails downstream, closing eventually on the starting vortex. The wing, the two trailing vortices and the starting vortex form a closed loop. The simplest model of a wing is this **horseshoe vortex**.

Between the tips, both trailing vortices push air downwards. This is the **downwash**, with speed $w$ at the wing. It has two consequences.

```figure
caption: Left: seen from behind, air spills around each tip and rolls up into a trailing vortex, and the pair drive a downwash between them. Right: the downwash tilts the local airflow down by the induced angle, so the force on the wing tilts back by the same angle. Its rearward part is the induced drag.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
    <marker id="w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <line x1="90" y1="120" x2="330" y2="120" stroke="#eef3e2" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="210" cy="120" rx="13" ry="16" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="210" y="92" fill="#a9bfb2" font-size="14" text-anchor="middle">low pressure</text>
  <text x="210" y="158" fill="#a9bfb2" font-size="14" text-anchor="middle">high pressure</text>
  <path d="M90 152 A32 32 0 1 1 112.6 97.4" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <path d="M330 152 A32 32 0 1 0 307.4 97.4" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <text x="26" y="72" fill="#e4eeb2" font-size="15" font-weight="600">Tip vortex</text>
  <path class="flow" d="M150 178 L150 236" fill="none" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <path class="flow" d="M210 178 L210 236" fill="none" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <path class="flow" d="M270 178 L270 236" fill="none" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <text x="210" y="264" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Downwash w</text>
  <text x="210" y="318" fill="#a9bfb2" font-size="14" text-anchor="middle">Seen from behind</text>
  <line x1="400" y1="30" x2="400" y2="310" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 8"/>
  <line x1="424" y1="150" x2="545" y2="150" stroke="#a9bfb2" stroke-width="3" marker-end="url(#q)"/>
  <line x1="548" y1="153" x2="548" y2="197" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <line x1="424" y1="150" x2="544" y2="199" stroke="#eef3e2" stroke-width="3" marker-end="url(#w)"/>
  <text x="486" y="138" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">V</text>
  <text x="558" y="180" fill="#f0a173" font-size="15" font-weight="600">w</text>
  <text x="424" y="226" fill="#eef3e2" font-size="14">local airflow</text>
  <path d="M572 216 C580 204 620 202 672 216 C640 220 600 224 580 222 C574 222 570 220 572 216 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="597" y1="206" x2="597" y2="62" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="597" y1="206" x2="644" y2="77" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#l)"/>
  <line x1="599" y1="70" x2="641" y2="70" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <text x="622" y="52" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Induced drag</text>
  <text x="646" y="150" fill="#e4eeb2" font-size="15" font-weight="600">Force</text>
  <text x="602" y="116" fill="#eef3e2" font-size="14">αi</text>
  <text x="560" y="318" fill="#a9bfb2" font-size="14" text-anchor="middle">At one wing section</text>
</svg>
```

**First, the effective angle of attack is reduced.** Each wing section meets air that is already moving downwards at speed $w$. The local flow direction is tilted down by the **induced angle** $\alpha_i \approx w/V_\infty$ (small angle). The section behaves as if its angle of attack were only $\alpha - \alpha_i$, so a finite wing makes less lift than the same section in two dimensions.

**Second, the lift vector is tilted back.** The force on the section is perpendicular to the local flow, so it leans back by $\alpha_i$. Its component along the flight direction is a drag:

$$D_i = L\sin\alpha_i \approx L\,\alpha_i$$

This is **induced drag**. It has nothing to do with viscosity. It is the unavoidable price of producing lift with a wing of finite span.

### Finding the induced angle

A momentum argument gives $\alpha_i$. A wing of span $b$ takes hold of a stream of air and pushes it down. Let the mass of air it deflects each second be $\dot m$, and let that air end up, far behind the wing, moving down at speed $w_\infty$. Three statements connect the quantities:

1. Momentum: the lift is the rate at which downward momentum is created, $L = \dot m\,w_\infty$.
2. Tilt: from the figure, $D_i = L\,w/V_\infty$, where $w$ is the downwash at the wing itself.
3. Energy: the aircraft does work against induced drag at a rate $D_i V_\infty$. In inviscid flow that work appears as kinetic energy of the downwash, $\tfrac12\dot m\,w_\infty^2$ per second.

Put statements 1 and 2 into 3: $L\,w = \tfrac12 (L/w_\infty)\,w_\infty^2 = \tfrac12 L\,w_\infty$. So

$$w = \tfrac12 w_\infty$$

The downwash at the wing is half its final value. The air is already descending when it reaches the wing and continues to accelerate downward behind it. You will meet exactly the same factor of two for a propeller in [[aerospace/propulsion]].

How much air does the wing deflect? Lifting-line theory, due to Ludwig Prandtl, shows that the best possible wing, one whose lift is distributed along the span in the shape of a half ellipse, behaves as if it deflected all the air passing through a circle whose diameter is the span:

$$\dot m = \rho V_\infty\,\frac{\pi b^2}{4}$$

Then $L = \dot m \times 2w$ gives $w = 2L/(\pi\rho V_\infty b^2)$. Substitute $L = \tfrac12\rho V_\infty^2 S C_L$, where $S$ is the wing area and $C_L$ the lift coefficient of the whole wing:

$$\alpha_i = \frac{w}{V_\infty} = \frac{C_L\,S}{\pi b^2} = \frac{C_L}{\pi A\!R}$$

The group $b^2/S$ is the **aspect ratio**, written $A\!R$. For a rectangular wing it is simply span divided by chord. The induced drag coefficient follows from $D_i = L\alpha_i$:

$$C_{D_i} = \frac{C_L^2}{\pi A\!R}$$

Real wings do not have perfectly elliptic loading, so they deflect the air a little less evenly. This is handled by a **span efficiency factor** $e$, typically 0.75 to 0.95:

$$C_{D_i} = \frac{C_L^2}{\pi e A\!R}$$

### The lift slope of a finite wing

Each section works at the effective angle $\alpha - \alpha_i$, so

$$C_L = a_0\left(\alpha - \alpha_{L0} - \frac{C_L}{\pi e A\!R}\right)$$

Solve for $C_L$:

$$C_L = a\,(\alpha - \alpha_{L0}) \qquad\text{with}\qquad a = \frac{a_0}{1 + \dfrac{a_0}{\pi e A\!R}}$$

The finite wing still has a straight lift curve through the same zero-lift angle, but its slope $a$ is lower than the section's slope $a_0$. As $A\!R \to \infty$ the wing recovers the two-dimensional value. The formula is accurate for straight wings with aspect ratio above about 4.

### Worked example: a wing of aspect ratio 8

A straight wing has $A\!R = 8$ and $e = 0.9$, with sections whose slope is $2\pi$ per radian. Find its lift slope. Then, for an angle of attack $6^\circ$ above the zero-lift angle, find $C_L$, the induced angle and the induced drag coefficient. Compare the lift with the two-dimensional value.

$$a = \frac{2\pi}{1 + \dfrac{2\pi}{\pi \times 0.9 \times 8}} = \frac{6.283}{1.2778} = 4.917\ \text{per rad} = 0.0858\ \text{per degree}$$

$C_L = 4.917 \times (6 \times \pi/180) = 0.515$. The section alone would give $2\pi \times 0.1047 = 0.658$, so the finite wing produces 78% of the two-dimensional lift.

Induced angle: $\alpha_i = C_L/(\pi e A\!R) = 0.515/22.62 = 0.0228\ \text{rad} = 1.30^\circ$. Of the $6^\circ$, only $4.70^\circ$ is felt by the sections.

Induced drag: $C_{D_i} = 0.515^2/22.62 = 0.0117$. This is as large as the entire friction and pressure drag of a clean wing at this condition.

## Aspect ratio in design

Write the induced drag as a force rather than a coefficient. With $C_L = L/(q_\infty S)$,

$$D_i = q_\infty S\,\frac{C_L^2}{\pi e A\!R} = \frac{L^2}{\pi e\,q_\infty\,b^2}$$

The wing area has cancelled. For a given lift and dynamic pressure, **induced drag depends on the span**, not on the area or the chord. The quantity that matters is the span loading $L/b$. Three lessons follow:

- Induced drag is proportional to lift squared. It doubles in a turn that needs 41% more lift.
- Induced drag is proportional to $1/q_\infty$, so to $1/V^2$. It is largest when flying slowly: in the climb, in a glide, on the approach.
- Doubling the span quarters the induced drag at the same weight and speed.

| Aircraft | Aspect ratio | Why |
|---|---|---|
| Competition sailplane | 25 to 35 or more | flies slowly at high $C_L$; induced drag dominates |
| Wandering albatross | about 15 | soars for days over the ocean |
| Jet airliner | about 9 to 10 | compromise between drag, structural weight and airport gate width |
| Light aircraft, RC trainer | 6 to 8 | simple, stiff, cheap |
| Jet fighter | 2 to 3.5 | supersonic drag and roll rate matter more |

Why not make every wing very slender? Because the wing is also a beam. Lift acting far out on a long span creates a large bending moment at the root, which needs a deeper, heavier spar (see [[civil/bending]]). A long thin wing also twists more easily. Designers push aspect ratio up until the extra structural weight costs more than the drag saved.

> [!real] Wake turbulence behind heavy aircraft
> The trailing vortices behind a large airliner are strong enough to roll a small aircraft upside down. Their circulation is proportional to the aircraft's weight divided by its span and speed, so they are strongest behind heavy aircraft flying slowly on approach. Air traffic controllers therefore keep a set distance, typically several nautical miles, between a "heavy" aircraft and a lighter one following it. The Airbus A380 was given its own "super" category with larger separations.

> [!real] Winglets
> A winglet is a near-vertical extension of the wing tip. It makes the wing behave as though its span were longer, which reduces induced drag without a matching increase in the root bending moment or in the width of the aircraft at the gate. Blended winglets retrofitted to Boeing 737 airliners reduce cruise fuel burn by a few percent. On a very long flight that is worth more than the weight of the winglets many times over.

## Stall

The straight-line lift curve cannot go on for ever. Look back at the pressure figure. Over the rear two-thirds of the upper surface the pressure is *rising* in the direction of flow. This is an **adverse pressure gradient**. Air in the boundary layer has already lost momentum to friction, and now it must push uphill against increasing pressure. As the angle of attack grows, the suction peak grows, the uphill climb steepens, and eventually the slowest air near the surface stops and reverses. The flow **separates** from the surface.

Once separation covers much of the upper surface, the suction there collapses. Lift stops rising and falls, drag rises sharply, and the wing is **stalled**. The lift coefficient at the top of the curve is $c_{l,max}$ and the angle there is the stall angle.

```figure
caption: Lift curves for a 2%-cambered section and for a wing of aspect ratio 6 built from it. Both pass through the same zero-lift angle. The finite wing has a lower slope, so it needs a larger angle of attack to reach its maximum lift.
<svg viewBox="0 0 720 400">
  <line x1="100" y1="336" x2="672" y2="336" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="336" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="279.1" x2="672" y2="279.1" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="386" y="384" fill="#a9bfb2" font-size="15" text-anchor="middle">Angle of attack (degrees)</text>
  <text x="40" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 190)">Lift coefficient</text>
  <text x="100" y="358" fill="#a9bfb2" font-size="13" text-anchor="middle">−5</text>
  <text x="193.3" y="358" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="286.7" y="358" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="380" y="358" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="473.3" y="358" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <text x="566.7" y="358" fill="#a9bfb2" font-size="13" text-anchor="middle">20</text>
  <text x="660" y="358" fill="#a9bfb2" font-size="13" text-anchor="middle">25</text>
  <text x="88" y="284" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="88" y="220" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <text x="88" y="157" fill="#a9bfb2" font-size="13" text-anchor="end">1.0</text>
  <text x="88" y="93" fill="#a9bfb2" font-size="13" text-anchor="end">1.5</text>
  <line x1="94" y1="215.5" x2="100" y2="215.5" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="151.8" x2="100" y2="151.8" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="88.2" x2="100" y2="88.2" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M100.0 321.1 L380.0 111.1 L389.3 104.4 L398.7 98.5 L408.0 93.2 L417.3 88.7 L426.7 84.8 L436.0 81.7 L445.3 79.2 L454.7 77.5 L464.0 76.4 L473.3 76.1 L482.7 79.1 L492.0 87.3 L501.3 99.0 L510.7 111.9 L520.0 124.0 L529.3 133.9 L538.7 141.2 L548.0 146.0 L557.3 148.9 L566.7 150.4 L585.3 151.6 L660.0 151.8" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M100.0 309.7 L436.0 126.0 L445.3 121.1 L454.7 116.6 L464.0 112.6 L473.3 109.0 L482.7 105.8 L492.0 103.0 L501.3 100.7 L510.7 98.8 L520.0 97.3 L529.3 96.2 L538.7 95.6 L548.0 95.4 L557.3 96.9 L566.7 101.3 L576.0 107.9 L585.3 115.6 L594.7 123.6 L604.0 131.1 L613.3 137.3 L622.7 142.3 L632.0 145.9 L641.3 148.3 L650.7 149.9 L660.0 150.8" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="156" cy="279.1" r="6" fill="#f0a173"/>
  <text x="168" y="302" fill="#f0a173" font-size="14" font-weight="600">Zero lift</text>
  <circle cx="473.3" cy="76.1" r="6" fill="#f0a173"/>
  <circle cx="548" cy="95.4" r="6" fill="#f0a173"/>
  <text x="440" y="58" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Section: 0.110 per degree</text>
  <text x="400" y="218" fill="#e4eeb2" font-size="15" font-weight="600">Wing, AR 6: 0.080 per degree</text>
  <text x="560" y="78" fill="#f0a173" font-size="14" font-weight="600">Stall</text>
  <text x="560" y="186" fill="#a9bfb2" font-size="14">separated flow</text>
</svg>
```

Three facts about stall matter in practice.

**Stall is set by angle of attack, not speed.** A wing stalls whenever its angle exceeds the stall angle, at any airspeed and any attitude. Speed enters only because, in steady flight, a slower aircraft needs a higher $C_L$ and so a higher angle.

**Maximum lift depends on Reynolds number.** A typical 12% thick section reaches $c_{l,max} \approx 1.5$ to 1.6 at $Re$ of several million, but only about 1.0 to 1.2 at $Re = 100\,000$, where the laminar boundary layer separates early. Model aircraft cannot use full-size values.

**The stall speed follows from $C_{L,max}$.** In steady level flight $L = W$, so the lowest possible speed is

$$V_s = \sqrt{\frac{2W}{\rho S\,C_{L,max}}}$$

In a manoeuvre the wing must supply $L = nW$, where $n$ is the **load factor**. A level turn at bank angle $\phi$ needs $n = 1/\cos\phi$, because only the vertical component of lift supports the weight. The stall speed rises to $V_s\sqrt{n}$.

Designers raise $C_{L,max}$ for take-off and landing with **high-lift devices**. A trailing-edge flap increases camber, shifting the lift curve to the left and raising its peak. A slotted or Fowler flap also adds area and feeds fresh air through a gap to re-energise the boundary layer. A leading-edge slat does the same at the front and delays stall to a higher angle. A clean airliner wing reaches a $C_{L,max}$ of about 1.5; with slats and flaps fully out it reaches about 2.5 to 3.

Where a wing stalls first along its span matters as much as when. If the tips stall first, the ailerons lose their grip and the aircraft rolls sharply: it "drops a wing". Strongly tapered and swept wings tend to do this. Designers cure it with **washout**, a twist that sets the tips at a lower angle than the root, so the root stalls first and the pilot gets a warning buffet while the ailerons still work.

> [!real] Air France 447
> On 1 June 2009 an Airbus A330 flying from Rio de Janeiro to Paris was lost over the Atlantic with 228 people on board. Ice crystals blocked its pitot probes, the airspeed readings became unreliable and the autopilot disconnected. The nose was held up, the aircraft climbed, lost speed and stalled at about 38 000 ft. It then descended for more than three minutes with the angle of attack above $35^\circ$, far beyond the stall angle, while the engines were delivering thrust. The investigation led to changes in pilot training for high-altitude stalls.

> [!try] Feel the stall with a sheet of card
> Hold a stiff A5 card flat in the stream of a desk fan and tilt its front edge up slowly. The upward push grows steadily, then at a steep angle changes to a shaky rearward pull. That change is separation. Tape a few short threads to the top surface and you will see them reverse direction just as the force collapses.

### Worked example: stall speed, flaps and a steep turn

The light aircraft of the earlier example has mass 1100 kg and wing area $16.2\ \text{m}^2$. Its $C_{L,max}$ is 1.5 clean and 2.1 with flaps down. Find its sea-level stall speed in each configuration, and the clean stall speed in a level turn at $60^\circ$ of bank.

$W = 10\,790\ \text{N}$.

$$V_s = \sqrt{\frac{2 \times 10\,790}{1.225 \times 16.2 \times 1.5}} = 26.9\ \text{m/s} \qquad V_{s,\text{flaps}} = \sqrt{\frac{2 \times 10\,790}{1.225 \times 16.2 \times 2.1}} = 22.8\ \text{m/s}$$

In the turn, $n = 1/\cos 60^\circ = 2$, so $V_s = 26.9 \times \sqrt2 = 38.1\ \text{m/s}$.

The flaps buy a 15% lower landing speed, which means 28% less kinetic energy to remove on the runway. The turn raises the stall speed by 41%. A pilot who tightens a turn at low speed near the ground can stall at a speed that would be perfectly safe in straight flight. This is a classic cause of accidents in the turn onto final approach.

### Worked example: designing the wing of an RC aircraft

An electric RC aircraft has mass 2.2 kg and a rectangular wing of span 2.0 m and chord 0.22 m. Its section has a zero-lift angle of $-3^\circ$, and assume a section slope of $2\pi$ per radian, $e = 0.85$ and a wing $C_{L,max}$ of 1.15. It cruises at 14 m/s at sea level. Find (a) the cruise $C_L$, (b) the angle of attack of the wing in cruise, (c) the induced drag and the power needed to overcome it, (d) the stall speed and the angle of attack at the stall. (e) A builder shortens the span to 1.4 m and widens the chord to keep the same area. Repeat (b) and (c) and comment.

**(a)** $S = 2.0 \times 0.22 = 0.44\ \text{m}^2$ and $A\!R = 2.0^2/0.44 = 9.09$. $W = 2.2 \times 9.81 = 21.58\ \text{N}$. $q_\infty = \tfrac12 \times 1.225 \times 14^2 = 120.05\ \text{Pa}$.

$$C_L = \frac{W}{q_\infty S} = \frac{21.58}{120.05 \times 0.44} = 0.409$$

**(b)** Lift slope:

$$a = \frac{2\pi}{1 + \dfrac{2\pi}{\pi \times 0.85 \times 9.09}} = \frac{6.283}{1.2588} = 4.991\ \text{per rad}$$

$\alpha - \alpha_{L0} = 0.409/4.991 = 0.0819\ \text{rad} = 4.69^\circ$, so $\alpha = 4.69 - 3 = 1.69^\circ$.

**(c)** $C_{D_i} = 0.409^2/(\pi \times 0.85 \times 9.09) = 0.006\,88$.

$D_i = 120.05 \times 0.44 \times 0.006\,88 = 0.363\ \text{N}$, and the power is $D_i V = 0.363 \times 14 = 5.1\ \text{W}$.

**(d)** $V_s = \sqrt{2 \times 21.58/(1.225 \times 0.44 \times 1.15)} = 8.34\ \text{m/s}$. At the stall, $\alpha - \alpha_{L0} = 1.15/4.991 = 0.2304\ \text{rad} = 13.2^\circ$, so $\alpha = 10.2^\circ$. (The real curve rounds off near the top, so the true angle is a degree or two higher.)

**(e)** Now $b = 1.4\ \text{m}$, chord $0.314\ \text{m}$, $A\!R = 1.4^2/0.44 = 4.45$. $C_L$ is unchanged, because weight, speed and area are unchanged.

$$a = \frac{6.283}{1 + \dfrac{2}{0.85 \times 4.45}} = 4.111\ \text{per rad}$$

$\alpha - \alpha_{L0} = 0.409/4.111 = 0.0994\ \text{rad} = 5.69^\circ$, so $\alpha = 2.69^\circ$.

$C_{D_i} = 0.409^2/(\pi \times 0.85 \times 4.45) = 0.0140$, $D_i = 0.741\ \text{N}$ and the power is 10.4 W.

The induced drag has risen by the factor $(2.0/1.4)^2 = 2.04$, exactly as $D_i \propto 1/b^2$ predicts, and the short wing must fly a degree more nose-up. The stall speed is the same, since it depends on area. The short wing is stiffer and rolls faster. The long wing glides further and uses less battery. That trade is the whole story of aspect ratio.

## Going deeper

### Thin-aerofoil theory for a flat plate

Here is the derivation behind $c_l = 2\pi\alpha$. Replace a flat plate at angle of attack $\alpha$ by a **vortex sheet** along the chord, with strength $\gamma(x)$: the circulation per unit length. A point vortex of circulation $\Gamma$ induces a speed $\Gamma/(2\pi r)$ at distance $r$, so the sheet element at $\xi$ induces a velocity normal to the chord at $x$ of magnitude $\gamma(\xi)\,\mathrm{d}\xi/[2\pi(x - \xi)]$.

The plate is solid, so the total velocity normal to it must be zero. The free stream contributes a normal component $V_\infty\sin\alpha \approx V_\infty\alpha$. The sheet must cancel it:

$$\frac{1}{2\pi}\int_0^c \frac{\gamma(\xi)\,\mathrm{d}\xi}{x - \xi} = V_\infty\alpha \qquad\text{for every } x \text{ on the chord}$$

together with the Kutta condition $\gamma(c) = 0$. Change variables with $\xi = \tfrac{c}{2}(1 - \cos\theta)$ and $x = \tfrac{c}{2}(1 - \cos\theta_0)$, so the leading edge is $\theta = 0$ and the trailing edge is $\theta = \pi$. The solution is

$$\gamma(\theta) = 2\alpha V_\infty\,\frac{1 + \cos\theta}{\sin\theta}$$

You can check it. It vanishes at the trailing edge (apply l'Hôpital's rule at $\theta = \pi$). Substituting it into the integral and using the standard result $\int_0^\pi \dfrac{\cos n\theta\,\mathrm{d}\theta}{\cos\theta - \cos\theta_0} = \dfrac{\pi\sin n\theta_0}{\sin\theta_0}$ with $n = 0$ and $n = 1$ gives exactly $V_\infty\alpha$.

The total circulation is the integral of the sheet strength. With $\mathrm{d}\xi = \tfrac{c}{2}\sin\theta\,\mathrm{d}\theta$,

$$\Gamma = \int_0^c \gamma\,\mathrm{d}\xi = \alpha V_\infty c\int_0^\pi (1 + \cos\theta)\,\mathrm{d}\theta = \pi\alpha c V_\infty$$

Kutta-Joukowski then gives $L' = \rho V_\infty\Gamma = \pi\alpha\rho V_\infty^2 c$, and dividing by $\tfrac12\rho V_\infty^2 c$,

$$c_l = 2\pi\alpha$$

In terms of $x$ the loading is $\Delta C_p = 2\gamma/V_\infty = 4\alpha\sqrt{(c - x)/x}$. It is infinite at the leading edge and zero at the trailing edge, and its centroid is at $x = c/4$. Real sections have a rounded nose, which turns the infinity into the finite suction peak seen in the pressure figure.

For a cambered section the right-hand side becomes $V_\infty(\alpha - \mathrm{d}z/\mathrm{d}x)$, where $z(x)$ is the camber line, and the solution gains a Fourier sine series. The lift slope stays $2\pi$, and the zero-lift angle is

$$\alpha_{L0} = -\frac{1}{\pi}\int_0^\pi \frac{\mathrm{d}z}{\mathrm{d}x}(\cos\theta - 1)\,\mathrm{d}\theta$$

For the parabolic arc $z = 4h\,x(1 - x/c)$, the slope is $\mathrm{d}z/\mathrm{d}x = 4h\cos\theta$ and the integral gives $\alpha_{L0} = -2h$, the result quoted earlier. The factor $(\cos\theta - 1)$ is largest near the trailing edge. That is why a small flap at the back of a wing changes its lift so effectively.

### Lifting-line theory and the elliptic wing

Prandtl's lifting-line theory replaces the wing by a bound vortex whose circulation $\Gamma(y)$ varies along the span, shedding a trailing vortex sheet of strength $-\mathrm{d}\Gamma/\mathrm{d}y$. For the elliptic distribution $\Gamma = \Gamma_0\sqrt{1 - (2y/b)^2}$ the downwash is the same at every spanwise station, $w = \Gamma_0/(2b)$, and the induced drag is the minimum possible for a given lift and span. That is the case $e = 1$ which the stream-tube argument reproduced. An untwisted elliptic planform achieves it; the Supermarine Spitfire's wing is the famous example. A straight taper with a tip chord about 40% of the root chord comes within a few percent and is much easier to build.

### Compressibility

As the Mach number rises above 0.3, density changes amplify the pressure differences. The **Prandtl-Glauert rule** corrects the incompressible value $c_{l,0}$ at the same angle:

$$c_l = \frac{c_{l,0}}{\sqrt{1 - M_\infty^2}}$$

At $M_\infty = 0.7$ the factor is 1.40. The rule fails near Mach 1, where shock waves form on the upper surface. Swept wings and supercritical sections, used on every modern airliner, exist to delay that.

## Explore it

```lab
title: From wing section to finite wing
intro: Set the angle of attack, camber and aspect ratio, and compare the lift of the real wing with the lift its section would make in two dimensions. The model is valid below the stall.
var alpha = 4 | -4..14 step 0.5 | Angle of attack | degrees
var AR = 8 | 2..30 step 0.5 | Aspect ratio |
var camber = 2 | 0..6 step 0.5 | Camber | % of chord
var V = 14 | 5..40 step 0.5 | Airspeed | m/s
var S = 0.44 | 0.1..2 step 0.01 | Wing area | m²
const ef = 0.9
const rho = 1.225
out aL0 = -deg(2*camber/100) | Zero-lift angle | degrees
out cl2d = 2*pi*rad(alpha - aL0) | Section lift coefficient (infinite span) |
out a = 2*pi/(1 + 2/(ef*AR))*pi/180 | Wing lift slope | per degree
out CL = a*(alpha - aL0) | Wing lift coefficient |
out L = 0.5*rho*V^2*S*CL | Lift | N
out ai = deg(CL/(pi*ef*AR)) | Induced angle | degrees
out CDi = CL^2/(pi*ef*AR) | Induced drag coefficient |
out Di = 0.5*rho*V^2*S*CDi | Induced drag | N
plot CL, cl2d vs alpha | Lift coefficient against angle of attack: wing and section
try: Set the aspect ratio to 30, then to 3, and watch the gap between the two lines. Predict the wing slope at AR = 4 from the formula before you set it. Then hold the lift at about 20 N while you halve the airspeed by raising the angle of attack. By what factor does the induced drag change, and why?
```

## Formulas to know

- $C_p = \dfrac{p - p_\infty}{q_\infty} = 1 - \left(\dfrac{V}{V_\infty}\right)^2$ :: pressure coefficient, and its link to local speed in incompressible flow
- $c_l = \displaystyle\int_0^1 (C_{p,l} - C_{p,u})\,\mathrm{d}(x/c)$ :: section lift coefficient as the area between the lower and upper pressure curves
- $L' = \rho V_\infty \Gamma$ :: Kutta-Joukowski theorem: lift per unit span from circulation
- $c_l = 2\pi(\alpha - \alpha_{L0})$ :: thin-aerofoil lift, with angles in radians; slope 0.110 per degree
- $\dfrac{x_{cp}}{c} = \dfrac14 - \dfrac{c_{m,c/4}}{c_l}$ :: centre of pressure from the constant quarter-chord moment
- $A\!R = \dfrac{b^2}{S}$ :: aspect ratio: span squared over wing area
- $\alpha_i = \dfrac{C_L}{\pi e A\!R}$ :: induced angle of attack caused by downwash
- $C_{D_i} = \dfrac{C_L^2}{\pi e A\!R}$ :: induced drag coefficient
- $D_i = \dfrac{L^2}{\pi e\,q_\infty b^2}$ :: induced drag as a force: set by span loading, not by area
- $a = \dfrac{a_0}{1 + a_0/(\pi e A\!R)}$ :: lift slope of a finite wing from the section slope $a_0$, per radian
- $V_s = \sqrt{\dfrac{2nW}{\rho S C_{L,max}}}$ :: stall speed at load factor $n$; $n = 1/\cos\phi$ in a level turn

## Watch out

- Use radians in $c_l = 2\pi\alpha$ and in the induced-angle formula. If you prefer degrees, use the slope 0.110 per degree.
- Measure angle of attack from the oncoming air, not from the horizon. A cambered section also makes lift at zero angle, so the angle that matters is $\alpha - \alpha_{L0}$.
- The centre of pressure moves with angle of attack. The aerodynamic centre, at the quarter chord, does not.
- Induced drag is not friction. It exists in a perfectly inviscid fluid and comes from the trailing vortices of a finite wing.
- Induced drag falls as speed rises ($D_i \propto 1/V^2$ at fixed weight). Friction and pressure drag rise. Do not assume all drag grows with speed.
- A wing stalls at an angle, not at a speed. The published stall speed applies only to level flight at one weight; in a turn or a pull-up it is higher by $\sqrt{n}$.
- Section data ($c_l$, lower case) are two-dimensional. Correct them for aspect ratio before using them for a whole wing ($C_L$, upper case).
- Maximum lift coefficients measured at full-size Reynolds numbers are too optimistic for small models.

## Check yourself

1. [mcq] At a point on the upper surface of a wing the local flow speed is 1.4 times the free-stream speed. The pressure coefficient there is
   - ( ) $+0.96$
   - ( ) $-0.40$
   - (x) $-0.96$
   - ( ) $-1.96$
   > $C_p = 1 - (V/V_\infty)^2 = 1 - 1.96 = -0.96$. Faster than the free stream means suction.
2. [mcq] The Kutta condition states that
   - ( ) air above and below a wing must take the same time to reach the trailing edge
   - (x) the flow leaves a sharp trailing edge smoothly, which fixes the circulation
   - ( ) the circulation around any aerofoil is zero
   - ( ) lift is proportional to the square of the speed
   > Viscosity prevents flow around the sharp trailing edge. The circulation takes the one value that lets the upper and lower streams leave smoothly.
3. [mcq] According to thin-aerofoil theory, adding camber to a section
   - ( ) increases the slope of the lift curve
   - (x) shifts the lift curve so that the zero-lift angle becomes negative, with the same slope
   - ( ) moves the aerodynamic centre to mid-chord
   - ( ) has no effect on lift
   > $c_l = 2\pi(\alpha - \alpha_{L0})$: the slope stays $2\pi$ and $\alpha_{L0}$ becomes negative for positive camber.
4. [mcq] The aerodynamic centre of a thin aerofoil is the point
   - ( ) where the resultant aerodynamic force acts
   - ( ) of maximum thickness
   - (x) about which the pitching moment does not change with angle of attack
   - ( ) where the flow separates at the stall
   > It is at the quarter chord. The point where the resultant acts is the centre of pressure, which moves.
5. [mcq] Induced drag is caused by
   - ( ) friction in the boundary layer
   - ( ) flow separation at the stall
   - (x) downwash from the trailing vortices, which tilts the lift vector backwards
   - ( ) shock waves
   > It is a consequence of finite span and exists even with no viscosity.
6. [mcq] Two aircraft have the same weight, speed, altitude and span efficiency. Aircraft B has twice the wing span of aircraft A. The induced drag of B is
   - ( ) twice that of A
   - ( ) the same as that of A
   - ( ) half that of A
   - (x) a quarter of that of A
   > $D_i = L^2/(\pi e q b^2)$, so doubling $b$ divides $D_i$ by 4, whatever the wing areas are.
7. [mcq] Compared with a section tested in two dimensions, a finite wing built from that section
   - ( ) has a steeper lift curve
   - (x) has a shallower lift curve and reaches maximum lift at a larger angle of attack
   - ( ) has a different zero-lift angle
   - ( ) cannot stall
   > Downwash reduces the effective angle, so the slope falls to $a_0/(1 + a_0/\pi e A\!R)$ and the stall is reached at a higher geometric angle.
8. [mcq] An aircraft slows down in level flight. Its induced drag
   - ( ) falls, because all drag is proportional to $V^2$
   - ( ) stays the same
   - (x) rises, because a higher lift coefficient is needed
   - ( ) becomes zero
   > At fixed weight $D_i \propto 1/q \propto 1/V^2$. Induced drag dominates at low speed.
9. [num] Pressure taps show an average $C_p$ of $-0.62$ on the upper surface and $+0.18$ on the lower surface of a section. Estimate the section lift coefficient.
   = 0.80 ± 0.01 | calc: 0.18+0.62
   > $c_l = \int (C_{p,l} - C_{p,u})\,\mathrm{d}(x/c) = 0.18 - (-0.62) = 0.80$.
10. [num] The circulation around a wing section is $3.2\ \text{m}^2/\text{s}$ in a stream of 18 m/s and density $1.225\ \text{kg/m}^3$. Find the lift per metre of span, in N/m.
   = 70.6 ± 0.7 N/m | calc: 1.225*18*3.2
   > $L' = \rho V\Gamma = 1.225 \times 18 \times 3.2 = 70.6\ \text{N/m}$.
11. [num] Use thin-aerofoil theory to find the lift coefficient of a symmetric section at an angle of attack of $4^\circ$.
   = 0.439 ± 0.005 | calc: 2*pi*rad(4)
   > $\alpha = 0.0698\ \text{rad}$, so $c_l = 2\pi \times 0.0698 = 0.439$.
12. [num] A cambered section has a zero-lift angle of $-2.5^\circ$. Find its lift coefficient at $\alpha = 5^\circ$ using thin-aerofoil theory.
   = 0.822 ± 0.009 | calc: 2*pi*rad(7.5)
   > The angle from zero lift is $7.5^\circ = 0.1309\ \text{rad}$. $c_l = 2\pi \times 0.1309 = 0.822$.
13. [num] A glider wing has span 2.4 m and area $0.48\ \text{m}^2$. Find its aspect ratio.
   = 12 ± 0.1 | calc: 2.4^2/0.48
   > $A\!R = b^2/S = 5.76/0.48 = 12$.
14. [num] A wing with $A\!R = 7$ and $e = 0.85$ flies at $C_L = 0.8$. Find its induced drag coefficient.
   = 0.0342 ± 0.0005 | calc: 0.8^2/(pi*0.85*7)
   > $C_{D_i} = 0.64/(\pi \times 0.85 \times 7) = 0.0342$.
15. [num] A model has mass 1.8 kg, wing area $0.36\ \text{m}^2$ and $C_{L,max} = 1.25$. Find its stall speed in m/s at sea level ($\rho = 1.225\ \text{kg/m}^3$, $g = 9.81\ \text{m/s}^2$).
   = 8.00 ± 0.08 m/s | calc: sqrt(2*1.8*9.81/(1.225*0.36*1.25))
   > $V_s = \sqrt{2 \times 17.66/(1.225 \times 0.36 \times 1.25)} = 8.00\ \text{m/s}$.
16. [num] A section has $c_{m,c/4} = -0.09$. Find the position of its centre of pressure, as a fraction of chord from the leading edge, when $c_l = 0.6$.
   = 0.40 ± 0.005 | calc: 0.25+0.09/0.6
   > $x_{cp}/c = 0.25 - (-0.09)/0.6 = 0.25 + 0.15 = 0.40$.
17. [num] An aircraft stalls at 24 m/s in straight and level flight. Find its stall speed, in m/s, in a level turn at $60^\circ$ of bank.
   = 33.9 ± 0.3 m/s | calc: 24*sqrt(2)
   > $n = 1/\cos 60^\circ = 2$, so $V_s = 24\sqrt2 = 33.9\ \text{m/s}$.
18. [num] Find the lift slope, per degree, of a wing with $A\!R = 6$ and $e = 0.9$ whose sections have a slope of $2\pi$ per radian.
   = 0.0800 ± 0.001 per degree | calc: 2*pi/(1+2/(0.9*6))*pi/180
   > $a = 2\pi/(1 + 2\pi/(\pi \times 0.9 \times 6)) = 6.283/1.370 = 4.585$ per rad. Multiply by $\pi/180$: 0.0800 per degree.
19. [num] A Flettner rotor is a cylinder of radius 2.0 m and height 20 m, spun so that its surface moves at 30 m/s. Take the circulation as the surface speed times the circumference. In a 12 m/s wind with $\rho = 1.225\ \text{kg/m}^3$, find the ideal Kutta-Joukowski force on the rotor in kN.
   = 110.8 ± 1.2 kN | calc: 1.225*12*(2*pi*2*30)*20/1000
   > $\Gamma = 2\pi R \times v_s = 2\pi \times 2 \times 30 = 377\ \text{m}^2/\text{s}$. Force per metre: $\rho V\Gamma = 1.225 \times 12 \times 377 = 5542\ \text{N/m}$. Times 20 m: 110.8 kN. Real rotors achieve less, because the air does not follow the surface perfectly and the ends leak.
20. [num] A glider of mass 0.45 kg has span 1.5 m and $e = 0.9$. It flies at 9 m/s at sea level ($\rho = 1.225\ \text{kg/m}^3$, $g = 9.81\ \text{m/s}^2$). Find its induced drag in newtons.
   = 0.0617 ± 0.001 N | calc: (0.45*9.81)^2/(0.5*1.225*9^2*pi*0.9*1.5^2)
   > $L = W = 4.415\ \text{N}$ and $q = \tfrac12 \times 1.225 \times 81 = 49.6\ \text{Pa}$. $D_i = L^2/(\pi e q b^2) = 19.49/(\pi \times 0.9 \times 49.6 \times 2.25) = 0.0617\ \text{N}$. The wing area is not needed.
21. [num] A designer wants the ratio of lift to induced drag to be at least 40 when flying at $C_L = 0.6$ with $e = 0.9$. Find the smallest aspect ratio that achieves this.
   = 8.49 ± 0.09 | calc: 40*0.6/(pi*0.9)
   > $L/D_i = C_L/C_{D_i} = \pi e A\!R/C_L$. Setting this to 40: $A\!R = 40 \times 0.6/(\pi \times 0.9) = 8.49$.
22. [num] An aircraft has mass 1.5 kg, wing area $0.30\ \text{m}^2$, $A\!R = 6$, $e = 0.85$, section slope $2\pi$ per radian and zero-lift angle $-2^\circ$. Find the wing angle of attack, in degrees, needed for level flight at 13 m/s at sea level ($\rho = 1.225\ \text{kg/m}^3$, $g = 9.81\ \text{m/s}^2$).
   = 4.02 ± 0.08 degrees | calc: deg(1.5*9.81/(0.5*1.225*13^2*0.30)/(2*pi/(1+2/(0.85*6))))-2
   > $q = 103.5\ \text{Pa}$, so $C_L = 14.715/(103.5 \times 0.30) = 0.474$. Slope: $a = 2\pi/(1 + 2/(0.85 \times 6)) = 4.513$ per rad. $\alpha - \alpha_{L0} = 0.474/4.513 = 0.1050\ \text{rad} = 6.02^\circ$. So $\alpha = 6.02 - 2 = 4.02^\circ$.
23. [num] An airliner of mass 64 000 kg and span 34.1 m cruises at 230 m/s where $\rho = 0.3639\ \text{kg/m}^3$. Assume elliptic loading, for which the lift per unit span at the centre is $4W/(\pi b)$. Find the circulation at the centre of the wing in $\text{m}^2/\text{s}$. Use $g = 9.81\ \text{m/s}^2$.
   = 280 ± 3 m²/s | calc: 4*64000*9.81/(pi*34.1*0.3639*230)
   > $W = 627\,800\ \text{N}$. $L'_0 = 4W/(\pi b) = 23\,440\ \text{N/m}$. $\Gamma_0 = L'_0/(\rho V) = 23\,440/(0.3639 \times 230) = 280\ \text{m}^2/\text{s}$. Each trailing vortex carries this circulation, which is why wake turbulence is dangerous.
24. [open] Derive the formula $C_{D_i} = C_L^2/(\pi A\!R)$ for a wing with elliptic loading, starting from the idea that the wing deflects downward the air passing through a circle of diameter equal to its span.
   > Mark scheme: mass flow $\dot m = \rho V \pi b^2/4$. Momentum: $L = \dot m w_\infty$. Tilt of the force vector: $D_i = L w/V$ with $w$ the downwash at the wing. Energy: $D_i V = \tfrac12 \dot m w_\infty^2$, which with the first two gives $w = w_\infty/2$. Hence $w = L/(2\dot m) = 2L/(\pi\rho V b^2)$, and $\alpha_i = w/V = C_L S/(\pi b^2) = C_L/(\pi A\!R)$ using $L = \tfrac12\rho V^2 S C_L$. Finally $C_{D_i} = C_L\alpha_i = C_L^2/(\pi A\!R)$. Credit for stating the small-angle assumption and that $e = 1$ for elliptic loading.
25. [open] A friend says: "The air over the top of a wing has further to go, so it speeds up to meet the air from underneath, and Bernoulli then gives the lift." Explain what is wrong with this, and give a correct account that links pressure, circulation and downwash.
   > Mark scheme: no physical law makes the two streams meet again, and in reality the upper stream arrives first; the idea cannot explain lift from flat plates, symmetric sections at an angle, or inverted flight, and it greatly under-predicts the speed difference. Correct account: the wing's angle and camber make the flow curve; the Kutta condition (smooth flow off the sharp trailing edge, enforced by viscosity) fixes a circulation $\Gamma$; that circulation means faster flow above and slower below; Bernoulli converts the speed difference into suction above and pressure below, whose integral is the lift, $L' = \rho V\Gamma$; by Newton's third law the same force appears as downward momentum given to the air (downwash). These are three descriptions of one flow, not competing theories.
26. [open] You are designing a hand-launched electric glider for long flights and a small aerobatic model for fast rolls. Both have the same mass and wing area. Explain how and why their aspect ratios should differ, and describe one thing you would do to make each one stall gently.
   > Mark scheme: the glider flies slowly at high $C_L$, where induced drag $C_L^2/(\pi e A\!R)$ dominates, so it wants a high aspect ratio (long span, low span loading), limited by spar bending strength, stiffness and low chord Reynolds number at the tips. The aerobatic model wants a short span for low roll inertia, high roll rate and stiffness, and it flies fast at low $C_L$ where induced drag is small, so a low aspect ratio costs little. Gentle stall: washout so the root stalls before the tips and the ailerons keep working; avoid strong taper or use a thicker, more cambered section at the tip; keep tip chord large enough for a reasonable Reynolds number; add a stall strip at the root. Credit for noting that both have the same stall speed because area and mass are equal.

## Key terms

- **Aerofoil**: the cross-section shape of a wing, blade or sail (American spelling: airfoil).
- **Camber**: the greatest distance between the mean camber line and the chord line, as a fraction of chord.
- **Pressure coefficient**: $C_p = (p - p_\infty)/q_\infty$, the local pressure difference in units of dynamic pressure.
- **Centre of pressure**: the point on the chord where the resultant aerodynamic force acts.
- **Aerodynamic centre**: the point about which the pitching moment does not change with angle of attack; the quarter chord for a thin aerofoil.
- **Circulation**: the line integral of velocity around a closed loop, $\Gamma$, measuring the net swirl of the flow around a section.
- **Kutta condition**: the requirement that the flow leaves a sharp trailing edge smoothly, which fixes the circulation.
- **Bound vortex**: the circulation carried by the wing itself, equal and opposite to the starting vortex left behind.
- **Zero-lift angle**: the angle of attack $\alpha_{L0}$ at which a section produces no lift; negative for positive camber.
- **Trailing vortex**: the vortex shed from each wing tip of a lifting wing, which trails downstream.
- **Downwash**: the downward velocity induced at and behind a wing by its trailing vortices.
- **Induced drag**: the drag that arises because downwash tilts the lift vector backwards on a finite wing.
- **Aspect ratio**: span squared divided by wing area, $b^2/S$.
- **Span efficiency factor**: the number $e \le 1$ that compares a wing's induced drag with that of an elliptically loaded wing.
- **Adverse pressure gradient**: pressure that rises in the direction of flow, which slows the boundary layer and can make it separate.
- **Stall**: the loss of lift that occurs when the flow separates from the upper surface beyond the stall angle.
- **Load factor**: the ratio of lift to weight, $n$.
- **Washout**: wing twist that sets the tips at a lower angle than the root so that the root stalls first.
