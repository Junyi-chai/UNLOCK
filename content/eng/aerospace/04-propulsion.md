---
id: propulsion
title: Propulsion: propellers, rotors and jets
stage: Propulsion
minutes: 75
summary: Use momentum theory to find the thrust and power of a propeller, a hovering rotor or a jet engine, and explain why moving a lot of air slowly is the efficient way to make thrust.
real: Why a helicopter rotor is huge and a jet engine's fan keeps getting bigger
keywords: thrust, propeller, prop, rotor, hover, hover power, flight time, disc loading, momentum theory, actuator disc, induced velocity, downwash, figure of merit, propeller pitch, advance ratio, thrust coefficient, blade element, motor, kv, ducted fan, edf, jet engine, turbofan, bypass ratio, propulsive efficiency, which propeller should I use, my drone will not lift off, how long will my quadcopter fly, bigger props or faster motor
builds: drone, quadcopter, rc plane, hovercraft, airboat, electric ducted fan, helicopter, multirotor, paramotor, wind turbine
prereq: atmosphere
---

## First look

A 1.5 kg quadcopter hangs motionless in the air. Nothing holds it up except the air it is throwing downwards. Each second its four propellers take about three kilograms of still air and send it down at about 11 m/s. Newton's third law does the rest. A helicopter, a propeller aircraft, a jet airliner and a rocket all work the same way. They differ only in what they throw backwards, and how fast.

This lesson turns that idea into numbers. You will derive the thrust equation from momentum, then build the actuator-disc model that gives the power needed to hover and the efficiency of a propeller in flight. You will see how a blade actually produces the thrust, why propeller blades are twisted, and how thrust and power scale with rotation speed. Finally you will apply the same momentum reasoning to jet engines and see why modern engines have such large fans. By the end you can size the propellers and battery of a multirotor and predict its flight time.

## Thrust is a rate of change of momentum

Draw a box, a **control volume**, around a propulsion device that is moving through still air at flight speed $V_0$. Work in the frame of the device. Air enters the front of the box at speed $V_0$ and leaves the back at a higher speed $V_e$, the exit speed. Let $\dot m$ be the **mass flow rate**, the mass of air passing through per second, in kg/s.

In each second a mass $\dot m$ has its rearward velocity raised from $V_0$ to $V_e$. Newton's second law in the form "force equals rate of change of momentum" (see [[foundations/newton]]) says the device must push backwards on the air with force $\dot m(V_e - V_0)$. The air pushes forwards on the device with an equal force. That is the **thrust**:

$$T = \dot m\,(V_e - V_0)$$

This assumes steady flow and that the pressure at the exit has returned to ambient. Two things follow at once.

**The same thrust can be made in two ways:** a large $\dot m$ with a small speed increase, or a small $\dot m$ with a large speed increase.

**The two ways do not cost the same.** The device must supply the gain in kinetic energy of the air. Per second that is

$$P_\text{jet} = \tfrac12\dot m\,(V_e^2 - V_0^2)$$

The useful power is thrust times flight speed, $TV_0$. Their ratio is the **propulsive efficiency**:

$$\eta_p = \frac{TV_0}{P_\text{jet}} = \frac{\dot m (V_e - V_0)V_0}{\tfrac12\dot m (V_e - V_0)(V_e + V_0)} = \frac{2}{1 + V_e/V_0}$$

This is the **Froude efficiency**. It approaches 1 only when $V_e$ is barely greater than $V_0$. The energy left behind in the wake, $\tfrac12\dot m(V_e - V_0)^2$ per second, is wasted. Thrust goes with the speed increase, waste goes with its square.

> [!key] The rule of efficient propulsion
> To make thrust efficiently, move a lot of air and speed it up only a little. Large rotors, large propellers and large fans all follow from this one rule.

### Worked example: a ducted fan and a propeller making the same thrust

An electric ducted fan of diameter 70 mm blows a jet at 60 m/s when held still at sea level ($\rho = 1.225\ \text{kg/m}^3$). Find its thrust and the power in its jet. A propeller of diameter 254 mm (10 inches) makes the same static thrust with a final wake speed of 23.4 m/s. Compare the powers.

Fan: duct area $A = \pi \times 0.070^2/4 = 0.003\,85\ \text{m}^2$. Mass flow $\dot m = \rho A V_e = 1.225 \times 0.003\,85 \times 60 = 0.283\ \text{kg/s}$.

Static means $V_0 = 0$, so $T = \dot m V_e = 0.283 \times 60 = 17.0\ \text{N}$ and $P_\text{jet} = \tfrac12 \times 0.283 \times 60^2 = 509\ \text{W}$.

Propeller: for the same thrust, $\dot m = T/V_e = 17.0/23.4 = 0.726\ \text{kg/s}$, and $P_\text{jet} = \tfrac12 \times 0.726 \times 23.4^2 = 198\ \text{W}$.

The propeller moves 2.6 times as much air at 39% of the speed and needs 39% of the power. Ducted fans are chosen for their compactness and their jet-like looks, not for efficiency at low speed.

## The actuator disc

The simplest model of a propeller or rotor replaces the blades by a thin, permeable **actuator disc** of area $A$. Air passes through it and receives a sudden rise in pressure, with no swirl and no friction. The air that passes through the disc forms a **streamtube**.

```figure
caption: The actuator-disc model. The streamtube narrows as the air speeds up. Half of the speed increase happens before the disc and half after it. The pressure dips ahead of the disc, jumps across it, and returns to ambient in the far wake.
<svg viewBox="0 0 720 410">
  <defs>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path d="M40 70 C200 70 260 80 340 84.7 C420 89 500 93.4 680 93.4" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M40 230 C200 230 260 220 340 215.3 C420 211 500 206.6 680 206.6" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M40 110 C200 110 260 115 340 117.4 C420 119.5 500 121.7 680 121.7" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M40 150 L680 150" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M40 190 C200 190 260 185 340 182.6 C420 180.5 500 178.3 680 178.3" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="340" y1="76" x2="340" y2="224" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <line x1="326" y1="42" x2="246" y2="42" stroke="#f0a173" stroke-width="4" marker-end="url(#o)"/>
  <text x="236" y="47" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">Thrust T</text>
  <text x="44" y="54" fill="#eef3e2" font-size="15" font-weight="600">Far ahead: V0</text>
  <text x="352" y="64" fill="#e4eeb2" font-size="15" font-weight="600">At the disc: V0 + v</text>
  <text x="676" y="76" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Far wake: V0 + 2v</text>
  <line x1="40" y1="330" x2="680" y2="330" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M40 330 C200 330 290 338 340 355 L340 295 C390 312 480 330 680 330" fill="none" stroke="#f0a173" stroke-width="3" stroke-linejoin="round"/>
  <text x="44" y="318" fill="#a9bfb2" font-size="14">ambient pressure</text>
  <text x="356" y="284" fill="#f0a173" font-size="15" font-weight="600">Pressure jump = T / A</text>
  <text x="44" y="392" fill="#a9bfb2" font-size="14">Pressure along the centre line</text>
</svg>
```

Far ahead, the air in the tube moves at $V_0$ at ambient pressure $p_\infty$. At the disc its speed is $V_0 + v$, where $v$ is the **induced velocity**. Far behind, the pressure is ambient again and the speed is $V_e$. We want to know how $v$ is related to $V_e$.

**Momentum.** The mass flow through the disc is $\dot m = \rho A(V_0 + v)$, so

$$T = \rho A (V_0 + v)(V_e - V_0)$$

**Pressure.** The thrust is also the pressure jump across the disc times its area. Apply Bernoulli's equation (from [[aerospace/atmosphere]]) separately ahead of and behind the disc, because the disc adds energy in between. With $p_1$ just ahead of the disc and $p_2$ just behind:

$$p_\infty + \tfrac12\rho V_0^2 = p_1 + \tfrac12\rho (V_0 + v)^2 \qquad\qquad p_2 + \tfrac12\rho (V_0 + v)^2 = p_\infty + \tfrac12\rho V_e^2$$

Add the two equations:

$$p_2 - p_1 = \tfrac12\rho\,(V_e^2 - V_0^2) \qquad\Longrightarrow\qquad T = \tfrac12\rho A (V_e - V_0)(V_e + V_0)$$

**Compare.** Equating the two expressions for $T$ and cancelling $\rho A(V_e - V_0)$:

$$V_0 + v = \tfrac12 (V_e + V_0) \qquad\Longrightarrow\qquad V_e = V_0 + 2v$$

The speed at the disc is the average of the speeds far ahead and far behind. Half of the acceleration happens before the air reaches the disc, and half afterwards. This is the same factor of two that appeared for the downwash of a wing in [[aerospace/lift]]. The results are

$$T = 2\rho A\,(V_0 + v)\,v \qquad\qquad P_\text{ideal} = T\,(V_0 + v)$$

The ideal power is thrust times the speed of the air through the disc. Of it, $TV_0$ is useful work and $Tv$ is the **induced power** left in the wake. The ideal efficiency is $V_0/(V_0 + v)$, which is the Froude efficiency again.

## Hover

In hover $V_0 = 0$ and the thrust equals the weight. The disc equation becomes $T = 2\rho A v_h^2$, so the induced velocity in hover is

$$v_h = \sqrt{\frac{T}{2\rho A}}$$

and the ideal hover power is

$$P_\text{ideal} = T v_h = \frac{T^{3/2}}{\sqrt{2\rho A}}$$

The quantity $T/A$ is the **disc loading**. Everything about hover efficiency follows from it. The thrust obtained per watt, $T/P = 1/v_h$, is high only when the disc loading is low.

| Aircraft | Disc loading (N/m²) | $v_h$ (m/s) | Ideal power per kg lifted (W) |
|---|---|---|---|
| Small quadcopter | about 70 | 5.3 | 52 |
| Light helicopter | about 130 | 7.3 | 71 |
| Tiltrotor | about 1000 | 20 | 200 |
| Jet-lift aircraft | 20 000 or more | 90 or more | 890 or more |

Three scaling laws are worth remembering:

- $P \propto T^{3/2}$. A vehicle 30% heavier needs 48% more hover power.
- $P \propto 1/\sqrt{A} \propto 1/D$. Doubling the rotor diameter halves the hover power.
- $P \propto 1/\sqrt{\rho}$. Thin air at altitude or on a hot day costs power.

Real rotors need more than the ideal power. The blades have profile drag, the inflow is not uniform, the wake swirls and air leaks around the blade tips. The **figure of merit** compares the ideal with the real:

$$FM = \frac{P_\text{ideal}}{P_\text{shaft}}$$

A good helicopter rotor reaches 0.7 to 0.8. Small drone propellers, working at low Reynolds number, reach about 0.5 to 0.7. The electric motor and speed controller add their own losses (see [[electrical/electric-machines]]).

> [!real] Flying on Mars
> NASA's *Ingenuity* helicopter made the first powered flight on another planet on 19 April 2021. The Martian atmosphere at the surface has a density of only about $0.017\ \text{kg/m}^3$, less than 2% of Earth's. Gravity is weaker too, $3.71\ \text{m/s}^2$, but that does not make up the difference. *Ingenuity* had a mass of 1.8 kg, yet needed two rotors 1.2 m across turning at about 2400 to 2700 rev/min. The hover formula shows why: with so little density, the only way to keep the power affordable is a very large disc and a very fast wake.

### Worked example: hover power and flight time of a quadcopter

A quadcopter has mass 1.5 kg and four propellers of diameter 254 mm. Its propellers have a figure of merit of 0.60, and its motors and speed controllers together are 80% efficient. Its battery is a four-cell pack of 14.8 V and 5.0 Ah, of which 80% is usable. Find the induced velocity, the electrical power in hover and the hover time at sea level.

Each rotor carries $T = 1.5 \times 9.81/4 = 3.679\ \text{N}$ on a disc of area $A = \pi \times 0.254^2/4 = 0.0507\ \text{m}^2$. The disc loading is $72.6\ \text{N/m}^2$.

$$v_h = \sqrt{\frac{3.679}{2 \times 1.225 \times 0.0507}} = 5.44\ \text{m/s}$$

Ideal power per rotor: $T v_h = 3.679 \times 5.44 = 20.0\ \text{W}$; for four rotors, 80.1 W.

Electrical power: $80.1/(0.60 \times 0.80) = 167\ \text{W}$, which is 111 W per kilogram.

Usable energy: $0.80 \times 14.8 \times 5.0 = 59.2\ \text{Wh}$. Hover time: $59.2/167 = 0.355\ \text{h} = 21\ \text{min}$.

The far wake moves at $2v_h = 10.9\ \text{m/s}$, and the four rotors together pump $4\rho A v_h = 1.35\ \text{kg/s}$ of air through their discs.

### Worked example: thin air, bigger propellers and a payload

For the same quadcopter, find the electrical hover power (a) at 3000 m in the standard atmosphere, where $\rho = 0.909\ \text{kg/m}^3$, (b) at sea level with 305 mm (12 inch) propellers, (c) at sea level with a 0.5 kg payload. Assume the efficiencies are unchanged.

**(a)** $P \propto 1/\sqrt\rho$: factor $\sqrt{1.225/0.909} = 1.161$, so $P = 167 \times 1.161 = 194\ \text{W}$. The propellers must also spin 16% faster, since thrust goes with $\rho \times$ (tip speed)$^2$.

**(b)** $P \propto 1/D$: factor $10/12 = 0.833$, so $P = 139\ \text{W}$ and the hover time rises to $59.2/139 = 25.5\ \text{min}$.

**(c)** $P \propto T^{3/2}$: factor $(2.0/1.5)^{1.5} = 1.540$, so $P = 257\ \text{W}$ and the hover time falls to 13.8 min. A payload of one third of the mass has cost more than one third of the flight time.

## Propellers in forward flight

In forward flight at speed $V_0$ the disc equation $T = 2\rho A(V_0 + v)v$ is a quadratic in $v$:

$$v = \frac{-V_0 + \sqrt{V_0^2 + \dfrac{2T}{\rho A}}}{2}$$

The faster the aircraft flies, the more air passes through the disc each second, and the smaller the induced velocity needed for a given thrust. The ideal efficiency $V_0/(V_0 + v)$ therefore rises with speed. Real propellers reach 0.75 to 0.88 at their design point, with blade drag and swirl accounting for the rest.

There is a price. For a fixed shaft power, $P \approx T(V_0 + v)$, so the available thrust falls as speed rises. A propeller gives its greatest thrust standing still and progressively less as the aircraft accelerates.

### Propeller coefficients

Dimensional analysis, as in [[aerospace/atmosphere]], organises propeller data. A propeller of diameter $D$ turning at $n$ revolutions per second has a tip speed of $\pi n D$, so forces scale with $\rho (nD)^2 D^2$ and powers with $\rho (nD)^3 D^2$:

$$T = C_T\,\rho\,n^2 D^4 \qquad\qquad P = C_P\,\rho\,n^3 D^5 \qquad\qquad J = \frac{V_0}{nD}$$

$C_T$ and $C_P$ are the thrust and power coefficients, and $J$ is the **advance ratio**: the distance moved forward per revolution, in diameters. For a given propeller shape, $C_T$ and $C_P$ depend mainly on $J$. The efficiency is

$$\eta = \frac{TV_0}{P} = J\,\frac{C_T}{C_P}$$

At a fixed advance ratio, and in particular in static or hover conditions, the coefficients are constant, so

$$T \propto n^2 \qquad\qquad P \propto n^3$$

> [!real] Why airliner propellers and wind turbines change pitch
> A fixed-pitch propeller has a good angle of attack at only one advance ratio. A variable-pitch (constant-speed) propeller turns its blades about their long axes so that the engine can stay at its best speed from take-off to cruise. The same mechanism lets the pilot of a multi-engine aircraft "feather" the blades of a failed engine edge-on to the flow to cut their drag. Large wind turbines pitch their blades for the reverse reason: to hold the power constant as the wind rises.

### Worked example: a light aircraft propeller in cruise

A light aircraft cruises at 55 m/s at sea level and needs 1181 N of thrust. Its propeller has diameter 1.9 m. Find the induced velocity, the ideal efficiency and the ideal power. With the same ideal power, what static thrust would momentum theory predict?

Disc area: $A = \pi \times 1.9^2/4 = 2.835\ \text{m}^2$. Then $2T/(\rho A) = 2 \times 1181/(1.225 \times 2.835) = 680.1\ \text{m}^2/\text{s}^2$.

$$v = \frac{-55 + \sqrt{55^2 + 680.1}}{2} = \frac{-55 + 60.87}{2} = 2.93\ \text{m/s}$$

Ideal efficiency: $55/(55 + 2.93) = 0.949$. Ideal power: $1181 \times 57.93 = 68.4\ \text{kW}$. A real propeller with $\eta \approx 0.80$ would need about 81 kW at the shaft.

Static case: $P = T^{3/2}/\sqrt{2\rho A}$, so $T = \left(P\sqrt{2\rho A}\right)^{2/3} = (68\,400 \times 2.636)^{2/3} = 3190\ \text{N}$.

The same power gives 2.7 times the thrust at rest. In cruise the wake is only $2 \times 2.93 = 5.9\ \text{m/s}$ faster than the flight speed: a large mass flow, gently accelerated.

## How a blade makes the thrust

Momentum theory says what the air must do. It does not say how the blades make it happen. **Blade-element theory** does. Cut a blade into thin strips, each at radius $r$ and of width $\mathrm{d}r$. Each strip is a small wing section, and the methods of [[aerospace/lift]] apply to it.

A strip moves in the plane of rotation at speed $\Omega r$, where $\Omega$ is the angular velocity in rad/s. Air also flows through the disc along the axis at $V_0 + v$. The strip therefore meets a relative wind of speed $W = \sqrt{(\Omega r)^2 + (V_0 + v)^2}$, arriving at the **inflow angle** $\phi$ to the plane of rotation:

$$\tan\phi = \frac{V_0 + v}{\Omega r}$$

The strip's chord is set at the **pitch angle** $\theta$ to the plane of rotation, so its angle of attack is

$$\alpha = \theta - \phi$$

```figure
caption: One strip of a propeller blade. The strip meets air coming at the inflow angle φ, the sum of its own rotation and the flow through the disc. Its lift is tilted back by φ, so part of the lift resists rotation: that part is the cost of the induced velocity.
<svg viewBox="0 0 720 390">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
    <marker id="w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <line x1="340" y1="210" x2="696" y2="210" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="694" y="200" fill="#a9bfb2" font-size="14" text-anchor="end">plane of rotation</text>
  <g transform="rotate(32 470 210)">
    <path d="M400 210 C410 190 470 184 560 210 C500 216 430 222 410 218 C402 216 398 214 400 210 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  </g>
  <line x1="196" y1="95.2" x2="393" y2="95.2" stroke="#a9bfb2" stroke-width="3" marker-end="url(#q)"/>
  <line x1="396" y1="97" x2="396" y2="165" stroke="#a9bfb2" stroke-width="3" marker-end="url(#q)"/>
  <line x1="196" y1="95.2" x2="393" y2="167" stroke="#eef3e2" stroke-width="3.5" marker-end="url(#w)"/>
  <text x="296" y="82" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">Ω r (from rotation)</text>
  <text x="406" y="130" fill="#a9bfb2" font-size="15" font-weight="600">V0 + v</text>
  <text x="196" y="156" fill="#eef3e2" font-size="15" font-weight="600">relative wind W</text>
  <text x="266" y="113" fill="#eef3e2" font-size="14">φ</text>
  <text x="372" y="202" fill="#eef3e2" font-size="15" font-weight="600">θ</text>
  <line x1="470" y1="210" x2="470" y2="80" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="470" y1="210" x2="517" y2="81" stroke="#e4eeb2" stroke-width="4.5" marker-end="url(#l)"/>
  <line x1="472" y1="72" x2="516" y2="72" stroke="#f0a173" stroke-width="3" marker-end="url(#o)"/>
  <line x1="470" y1="210" x2="534" y2="233.3" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <text x="528" y="120" fill="#e4eeb2" font-size="16" font-weight="600">Lift dL</text>
  <text x="464" y="62" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="end">thrust part</text>
  <text x="526" y="77" fill="#f0a173" font-size="14" font-weight="600">resists rotation</text>
  <text x="548" y="236" fill="#f0a173" font-size="15" font-weight="600">Drag dD</text>
  <line x1="560" y1="318" x2="440" y2="318" stroke="#eef3e2" stroke-width="3" marker-end="url(#w)"/>
  <text x="500" y="342" fill="#eef3e2" font-size="14" text-anchor="middle">blade strip moves this way</text>
  <text x="60" y="318" fill="#e4eeb2" font-size="16" font-weight="600">Angle of attack α = θ − φ</text>
  <text x="60" y="342" fill="#a9bfb2" font-size="14">θ: pitch angle, φ: inflow angle</text>
</svg>
```

With chord $c$ and section coefficients $c_l$ and $c_d$, the strip's lift and drag are $\mathrm{d}L = \tfrac12\rho W^2 c\,c_l\,\mathrm{d}r$ and $\mathrm{d}D = \tfrac12\rho W^2 c\,c_d\,\mathrm{d}r$. Lift is perpendicular to the relative wind and drag is along it. Resolving along the axis and in the plane of rotation:

$$\mathrm{d}T = \mathrm{d}L\cos\phi - \mathrm{d}D\sin\phi \qquad\qquad \mathrm{d}Q = r\,(\mathrm{d}L\sin\phi + \mathrm{d}D\cos\phi)$$

where $Q$ is the shaft torque. Sum over all strips and all $N$ blades, and the shaft power is $P = \Omega Q$. Three practical facts follow from the picture.

**Blades are twisted.** Near the hub $\Omega r$ is small, so $\phi$ is large; near the tip it is small. To keep a sensible angle of attack everywhere, $\theta$ must decrease from root to tip. A propeller's quoted **pitch** is the distance it would advance in one revolution if it screwed through the air with no slip: $p = 2\pi r\tan\theta$. A "10 × 4.7" propeller has a diameter of 10 inches and a pitch of 4.7 inches, the same at every radius, which fixes the twist.

**Thrust comes from the outer part of the blade.** Dynamic pressure goes as $(\Omega r)^2$, so the outer half of the blade produces most of the thrust. The tip speed $\Omega R$ is the key design number. It is limited by noise and by compressibility: efficiency falls once the tip Mach number passes about 0.8.

**Pitch must suit the flight speed.** A low-pitch propeller has good angles of attack when $V_0$ is small: strong static thrust, but it runs out of pitch at speed. A high-pitch propeller is partly stalled at rest and efficient when flying fast.

A useful estimate for hover comes from a blade of constant chord working at a mean lift coefficient $\bar c_l$. With $\phi$ small, $\mathrm{d}T \approx \mathrm{d}L$ and $W \approx \Omega r$:

$$T = N\int_0^R \tfrac12\rho\,(\Omega r)^2\,c\,\bar c_l\,\mathrm{d}r = \frac{N\rho\,\Omega^2 c\,\bar c_l\,R^3}{6}$$

It shows the $\Omega^2$ scaling directly and the strong dependence on radius.

### Worked example: speed, power and blade loading of a drone propeller

A two-bladed 254 mm propeller has static coefficients $C_T = 0.11$ and $C_P = 0.045$, and a mean blade chord of 22 mm. It must supply 3.679 N at sea level. Find (a) its rotation speed and tip Mach number, (b) the shaft power and figure of merit, (c) the mean lift coefficient of the blades, (d) the speed and power needed to double the thrust.

**(a)** $n = \sqrt{T/(C_T\rho D^4)} = \sqrt{3.679/(0.11 \times 1.225 \times 0.254^4)} = 81.0\ \text{rev/s}$, or 4860 rev/min. Tip speed: $\pi n D = \pi \times 81.0 \times 0.254 = 64.6\ \text{m/s}$, Mach 0.19.

**(b)** $P = C_P\rho n^3 D^5 = 0.045 \times 1.225 \times 81.0^3 \times 0.254^5 = 31.0\ \text{W}$. The ideal power from the earlier example is 20.0 W, so $FM = 20.0/31.0 = 0.65$.

**(c)** $\Omega = 2\pi n = 509\ \text{rad/s}$ and $R = 0.127\ \text{m}$. Rearranging the hover estimate:

$$\bar c_l = \frac{6T}{N\rho\,\Omega^2 c R^3} = \frac{6 \times 3.679}{2 \times 1.225 \times 509^2 \times 0.022 \times 0.127^3} = 0.77$$

That is a sensible working value for a cambered section, with margin before the stall. At three-quarters radius the blade speed is 48.5 m/s and the inflow angle is $\arctan(5.44/48.5) = 6.4^\circ$.

**(d)** $T \propto n^2$, so $n$ rises by $\sqrt2$ to 6870 rev/min. $P \propto n^3$, so the power rises by $2^{3/2} = 2.83$ to 87.6 W. A flight controller that asks one motor for double thrust is asking for nearly three times the power.

## Jet engines

A jet engine applies the same momentum principle with a different way of adding energy. Air is compressed, fuel is burned in it at roughly constant pressure, and the hot gas expands through a turbine, which drives the compressor, and then through a nozzle. This is the Brayton cycle of [[mechanical/thermodynamics]]. Including the fuel mass flow $\dot m_f$ and the possibility that the exit pressure $p_e$ differs from ambient, the thrust is

$$T = (\dot m_a + \dot m_f)V_e - \dot m_a V_0 + (p_e - p_\infty)A_e$$

where $\dot m_a$ is the air mass flow and $A_e$ the nozzle exit area. For an air-breathing engine $\dot m_f$ is only about 2% of $\dot m_a$, and the pressure term is usually small, so $T \approx \dot m_a(V_e - V_0)$ is a good approximation. For a rocket, which carries everything it throws, $\dot m_a = 0$ and only the first and last terms remain. That case is the subject of [[aerospace/rockets-orbits]].

A pure **turbojet** sends all its air through the core and expels it very fast. Its Froude efficiency at airliner speeds is poor. A **turbofan** uses a larger turbine to drive a big fan at the front. Most of the fan's air goes around the core through a bypass duct and is accelerated only slightly. The **bypass ratio** is the mass flow through the bypass duct divided by the mass flow through the core.

```figure
caption: A turbofan in cross-section. The core burns fuel and drives the fan through a shaft. Most of the thrust comes from the large, gently accelerated bypass stream, not from the hot core jet.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path class="flow" d="M24 110 L150 110" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M24 230 L150 230" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M184 104 L696 104" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M184 236 L696 236" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M536 170 L696 170" fill="none" stroke="#f0a173" stroke-width="3.5"/>
  <path d="M110 78 C150 56 380 56 450 86 L450 94 C380 80 160 80 118 92 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M110 262 C150 284 380 284 450 254 L450 246 C380 260 160 260 118 248 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="170" y1="86" x2="170" y2="254" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <path d="M146 170 L170 156 L170 184 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M222 142 C240 126 260 122 300 122 L430 122 C470 124 500 140 530 152" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M222 198 C240 214 260 218 300 218 L430 218 C470 216 500 200 530 188" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="172" y1="170" x2="440" y2="170" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M240 138 L320 148 L320 192 L240 202 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <rect x="328" y="148" width="56" height="44" rx="6" fill="#1b3a2d" stroke="#f0a173" stroke-width="2.5"/>
  <path d="M392 148 L440 138 L440 202 L392 192 Z" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <text x="170" y="40" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Fan</text>
  <text x="280" y="40" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Compressor</text>
  <text x="420" y="40" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Turbine</text>
  <text x="356" y="312" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Combustor</text>
  <line x1="280" y1="48" x2="280" y2="136" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 5"/>
  <line x1="420" y1="48" x2="420" y2="138" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 5"/>
  <line x1="356" y1="194" x2="356" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 5"/>
  <text x="696" y="92" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Bypass stream</text>
  <text x="696" y="158" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Hot core jet</text>
  <text x="28" y="96" fill="#a9bfb2" font-size="14">Air in</text>
  <line x1="210" y1="308" x2="120" y2="308" stroke="#f0a173" stroke-width="4" marker-end="url(#o)"/>
  <text x="222" y="313" fill="#f0a173" font-size="15" font-weight="600">Thrust</text>
</svg>
```

The **overall efficiency** of an engine, from fuel energy to useful thrust work, is the product of two factors:

$$\eta_o = \frac{TV_0}{\dot m_f h_f} = \eta_{th}\times\eta_p$$

The **thermal efficiency** $\eta_{th}$ is the fraction of the fuel's heating value $h_f$ that becomes kinetic energy of the jets. It is set by the thermodynamic cycle: the pressure ratio and the turbine temperature. The propulsive efficiency $\eta_p$ is the fraction of that kinetic energy which becomes thrust work, and it is set by how gently the air is accelerated. The thrust-specific fuel consumption used in the Breguet range equation of [[aerospace/drag-performance]] is $c_T = \dot m_f g/T = V_0 g/(\eta_o h_f)$.

> [!real] Sixty years of growing fans
> The first jet airliners of the 1950s used turbojets or engines with very low bypass ratios. Bypass ratios reached about 5 in the 1970s and about 10 to 12 in the newest engines. The General Electric GE9X, which powers the Boeing 777X, has a fan about 3.4 m in diameter, wider than the cabin of a Boeing 737. Each increase raised the propulsive efficiency and cut both fuel burn and noise, since jet noise rises very steeply with jet speed. The limit is now the weight and drag of the enormous nacelle.

### Worked example: thrust and efficiency of a turbofan in cruise

In cruise at 230 m/s a turbofan passes 200 kg/s through its bypass duct, leaving at 300 m/s, and 20 kg/s through its core, leaving at 480 m/s. Neglect the fuel mass and pressure thrust. Find (a) the thrust, (b) the propulsive efficiency, (c) the fuel flow and $c_T$ if the thermal efficiency is 0.40 and $h_f = 43\ \text{MJ/kg}$. (d) What propulsive efficiency would a turbojet have if it made the same thrust with 30 kg/s?

**(a)** $T = 200 \times (300 - 230) + 20 \times (480 - 230) = 14\,000 + 5000 = 19\,000\ \text{N}$. The bypass stream makes 74% of the thrust.

**(b)** Thrust power: $TV_0 = 19\,000 \times 230 = 4.37\ \text{MW}$. Kinetic power added to the two streams:

$$\tfrac12 \times 200 \times (300^2 - 230^2) + \tfrac12 \times 20 \times (480^2 - 230^2) = 3.71 + 1.775 = 5.485\ \text{MW}$$

$\eta_p = 4.37/5.485 = 0.797$.

**(c)** $\eta_o = 0.40 \times 0.797 = 0.319$. Fuel flow: $\dot m_f = TV_0/(\eta_o h_f) = 4.37\times10^6/(0.319 \times 43\times10^6) = 0.319\ \text{kg/s}$.

$c_T = \dot m_f g/T = 0.319 \times 9.81/19\,000 = 1.65\times10^{-4}\ \text{s}^{-1}$, which is 0.59 per hour. This matches the value used for the airliner in the range calculation of the previous lesson.

**(d)** $V_e = 230 + 19\,000/30 = 863\ \text{m/s}$, so $\eta_p = 2/(1 + 863/230) = 0.42$. For the same thermal efficiency the turbojet would burn nearly twice the fuel.

## Going deeper

### Climb, descent and the limits of momentum theory

For a rotor climbing vertically at speed $V_c$, the disc equation $T = 2\rho A(V_c + v)v$ with $T = 2\rho A v_h^2$ gives

$$v = -\frac{V_c}{2} + \sqrt{\left(\frac{V_c}{2}\right)^2 + v_h^2}$$

and the ideal power is $T(V_c + v)$. The induced velocity falls as the climb speed rises, so climbing costs less extra power than the naive estimate $TV_c$.

In descent the model breaks down. When the descent speed is between zero and about $2v_h$, the rotor is sinking into its own wake. No clean streamtube exists, the air recirculates around the disc in a doughnut-shaped vortex, and thrust fluctuates and collapses. This is the **vortex ring state**. Helicopter pilots avoid steep, slow, powered descents because of it, and multirotor pilots meet it as a sudden wobble and loss of lift when descending straight down quickly. The cure is to descend with some forward speed, so the rotor moves into clean air.

### Wake contraction, ducts and ground effect

Continuity through the streamtube gives $A(V_0 + v) = A_e(V_0 + 2v)$. In hover the far wake has exactly half the area of the disc. A duct around a rotor can prevent this contraction. With the wake held at the disc area, the same thrust needs a slower wake, and the ideal power falls by a factor of $\sqrt2$ for the same diameter. The duct lip also carries part of the thrust and removes tip losses. Against this must be set the duct's weight and its drag in forward flight.

Close to the ground the wake cannot reach its full speed, because the ground blocks it. The induced velocity at the disc falls, and so does the power for a given thrust. Within about one rotor radius of the surface, hover power drops noticeably. A hovercraft takes the idea to its limit: it traps a cushion of slightly pressurised air beneath a skirt and needs only enough fan power to replace the air that leaks out at the edge.

### The same disc, run backwards

A wind turbine is an actuator disc that slows the air instead of speeding it up. The same three steps of momentum, Bernoulli and comparison show that the speed at the disc is again the average of the speeds far upstream and far downstream. Maximising the extracted power with respect to how much the air is slowed gives the **Betz limit**: no turbine can extract more than $16/27 = 59.3\%$ of the kinetic energy flux through its disc. That derivation is in [[energy/wind-hydro]].

### Worked example: choosing the propellers of a camera quadcopter

A camera quadcopter has an all-up mass of 2.4 kg, including a 0.6 kg battery that stores 150 Wh/kg, of which 80% is usable. Its propellers have a figure of merit of 0.62 and static $C_T = 0.11$; the motors and speed controllers are 82% efficient; the avionics and camera draw 6 W. Work at sea level. (a) Find the hover time with 254 mm (10 inch) propellers. (b) Find the propeller diameter needed for a 20-minute hover. (c) With 406 mm (16 inch) propellers, find the hover time, the hover speed of the propellers, and the total electrical power when each rotor produces twice its hover thrust. (d) Find the hover time with the 16 inch propellers and an extra 0.5 kg payload.

Usable energy: $0.80 \times 150 \times 0.6 = 72\ \text{Wh}$. Thrust per rotor: $2.4 \times 9.81/4 = 5.886\ \text{N}$. Drive efficiency: $0.62 \times 0.82 = 0.508$.

**(a)** $A = 0.0507\ \text{m}^2$, so $v_h = \sqrt{5.886/(2 \times 1.225 \times 0.0507)} = 6.89\ \text{m/s}$. Ideal power: $4 \times 5.886 \times 6.89 = 162.1\ \text{W}$. Electrical power: $162.1/0.508 + 6 = 324.9\ \text{W}$. Hover time: $72/324.9 = 0.222\ \text{h} = 13.3\ \text{min}$.

**(b)** Twenty minutes needs an electrical power of $72/(20/60) = 216\ \text{W}$, so the ideal rotor power may be at most $(216 - 6) \times 0.508 = 106.8\ \text{W}$. Since $P_\text{ideal} = Wv_h$, the induced velocity must be $106.8/23.54 = 4.535\ \text{m/s}$. Each disc then needs

$$A = \frac{T}{2\rho v_h^2} = \frac{5.886}{2 \times 1.225 \times 4.535^2} = 0.1168\ \text{m}^2 \qquad D = \sqrt{\frac{4A}{\pi}} = 0.386\ \text{m}$$

That is 15.2 inches. The next standard size up is 16 inches.

**(c)** With $D = 0.4064\ \text{m}$: $A = 0.1297\ \text{m}^2$, $v_h = 4.30\ \text{m/s}$, ideal power 101.3 W, electrical power $101.3/0.508 + 6 = 205.3\ \text{W}$, hover time $72/205.3 = 21.0\ \text{min}$.

Hover speed: $n = \sqrt{5.886/(0.11 \times 1.225 \times 0.4064^4)} = 40.0\ \text{rev/s}$, or 2400 rev/min, with a tip speed of 51 m/s.

At twice the hover thrust the rotor power rises by $2^{3/2}$: $101.3 \times 2.83 = 286.6\ \text{W}$ ideal, or $286.6/0.508 + 6 = 570\ \text{W}$ electrical, about 38 A from a 14.8 V battery. The propellers turn at $2400 \times \sqrt2 = 3400\ \text{rev/min}$ with a tip Mach number of 0.21. The motors, speed controllers and battery must all be rated for this peak, not for the hover.

**(d)** Mass 2.9 kg. Rotor power scales as $(2.9/2.4)^{3/2} = 1.328$: ideal 134.6 W, electrical $134.6/0.508 + 6 = 270.7\ \text{W}$, hover time 16.0 min.

The larger propellers bought 58% more flight time from the same battery. They also need motors that deliver their torque at 2400 rev/min instead of 6150 rev/min, a larger frame, and they respond more slowly to control commands because of their greater inertia. That last point returns in [[aerospace/stability-control]].

## Explore it

```lab
title: Hover power of a multirotor
intro: Choose the mass, the propellers and the altitude, and see what hovering costs.
var m = 1.5 | 0.2..25 step 0.1 | All-up mass | kg
var D = 0.254 | 0.05..0.8 step 0.002 | Propeller diameter | m
var N = 4 | 3..8 step 1 | Number of rotors |
var h = 0 | 0..5000 step 100 | Altitude (standard atmosphere) | m
var FM = 0.6 | 0.4..0.8 step 0.01 | Figure of merit |
const etam = 0.8
out rho = 1.225*((288.15 - 0.0065*h)/288.15)^4.256 | Air density | kg/m³
out T = m*9.81/N | Thrust per rotor | N
out DL = T/(pi*D^2/4) | Disc loading | N/m²
out vh = sqrt(DL/(2*rho)) | Induced velocity | m/s
out Pi = N*T*vh | Ideal hover power | W
out Pe = Pi/(FM*etam) | Electrical hover power | W
out Pkg = Pe/m | Electrical power per kilogram | W/kg
plot Pe vs D | Electrical hover power against propeller diameter
line ref = 9.81*m*10 | Power to lift the same weight at 10 m/s
try: Predict what happens to the hover power when you double the propeller diameter, then check. Next double the mass: does the power double? Finally climb to 4000 m. Use the formula for ideal hover power to explain all three results.
```

## Formulas to know

- $T = \dot m\,(V_e - V_0)$ :: thrust as the rate of change of momentum of the air passing through the device
- $\eta_p = \dfrac{2}{1 + V_e/V_0}$ :: Froude (propulsive) efficiency: high only when the exit speed is close to the flight speed
- $T = 2\rho A\,(V_0 + v)\,v$ :: actuator-disc thrust in terms of the induced velocity $v$ at the disc; the far wake gains $2v$
- $v_h = \sqrt{\dfrac{T}{2\rho A}}$ :: induced velocity in hover
- $P_\text{ideal} = \dfrac{T^{3/2}}{\sqrt{2\rho A}}$ :: ideal hover power; real shaft power is this divided by the figure of merit
- $T = C_T\rho n^2 D^4,\quad P = C_P\rho n^3 D^5$ :: propeller thrust and power from coefficients, with $n$ in revolutions per second
- $J = \dfrac{V_0}{nD},\quad \eta = J\,\dfrac{C_T}{C_P}$ :: advance ratio and propeller efficiency
- $\tan\phi = \dfrac{V_0 + v}{\Omega r},\quad \alpha = \theta - \phi$ :: inflow angle and angle of attack of a blade strip at radius $r$
- $\eta_o = \dfrac{TV_0}{\dot m_f h_f} = \eta_{th}\,\eta_p$ :: overall efficiency of an engine as thermal times propulsive efficiency

## Watch out

- Hover power does not scale with weight. It scales with weight to the power 1.5, so a small payload costs a lot of flight time.
- In propeller coefficients $n$ is in revolutions per second, not rev/min and not rad/s.
- Thrust scales with rotation speed squared and power with rotation speed cubed. Doubling thrust needs 2.83 times the power.
- The induced velocity at the disc is half the final wake speed. Using the wake speed in $P = Tv$ doubles the answer.
- A propeller's static thrust says little about its thrust at flight speed. A high-pitch propeller can have poor static thrust and good cruise thrust.
- The ideal power from momentum theory is a lower bound. Always divide by a figure of merit or efficiency, and then by the motor and controller efficiency.
- Propulsive efficiency and thermal efficiency are different things. A turbojet can have an excellent cycle and still waste most of its jet energy in the wake.
- Use the density where the vehicle flies. A drone tuned at sea level has less thrust margin in the mountains.

## Check yourself

1. [mcq] Two devices produce the same static thrust. Device A moves twice the mass of air per second that device B does. Compared with B, the power in A's jet is
   - ( ) the same
   - (x) half
   - ( ) double
   - ( ) a quarter
   > Same $T = \dot m V_e$ with twice the $\dot m$ means half the $V_e$. Power $= \tfrac12\dot m V_e^2 = \tfrac12 T V_e$, so it halves.
2. [mcq] In actuator-disc theory the air speed at the disc is
   - ( ) equal to the flight speed
   - ( ) equal to the far-wake speed
   - (x) the average of the flight speed and the far-wake speed
   - ( ) twice the flight speed
   > Combining momentum and Bernoulli gives $V_0 + v = \tfrac12(V_0 + V_e)$.
3. [mcq] The rotor diameter of a hovering drone is doubled, with the same weight and figure of merit. The hover power
   - ( ) is unchanged
   - (x) halves
   - ( ) falls to a quarter
   - ( ) doubles
   > $P \propto 1/\sqrt{A} \propto 1/D$.
4. [mcq] Propeller blades are twisted, with a larger pitch angle near the hub, because
   - ( ) it makes them stronger
   - ( ) it reduces noise only
   - (x) the inflow angle is larger near the hub, where the blade speed is lower
   - ( ) the air is denser near the hub
   > $\tan\phi = (V_0 + v)/(\Omega r)$ is large at small $r$. To keep a good angle of attack $\alpha = \theta - \phi$, $\theta$ must be larger there.
5. [mcq] A motor speeds up its propeller by 10% in hover. The thrust rises by about
   - ( ) 10%
   - (x) 21%
   - ( ) 33%
   - ( ) 5%
   > $T \propto n^2$ and $1.1^2 = 1.21$. The power rises by 33%.
6. [mcq] High-bypass turbofans are more fuel-efficient than turbojets at airliner speeds mainly because
   - ( ) they burn fuel at a higher temperature
   - (x) they accelerate a larger mass of air by a smaller amount, raising propulsive efficiency
   - ( ) their fans compress the air more than a compressor can
   - ( ) they have fewer moving parts
   > $\eta_p = 2/(1 + V_e/V_0)$ rises as the jet speed approaches the flight speed.
7. [mcq] A quadcopter is taken from sea level to a high mountain. To hover there, its propellers must
   - ( ) spin more slowly, because there is less drag
   - ( ) spin at the same speed
   - (x) spin faster and use more power
   - ( ) spin faster but use less power
   > Thrust goes as $\rho n^2$, so $n \propto 1/\sqrt\rho$, and $P \propto 1/\sqrt\rho$.
8. [mcq] A multirotor descends vertically and quickly through its own wake and suddenly wobbles and loses lift. This is called
   - ( ) blade stall
   - ( ) ground effect
   - (x) vortex ring state
   - ( ) the Betz limit
   > At descent speeds between zero and about $2v_h$ the wake recirculates through the disc and momentum theory fails.
9. [num] A fan takes in still air and blows 2.5 kg/s of it out at 12 m/s. Find the thrust in newtons.
   = 30 ± 0.3 N | calc: 2.5*12
   > $T = \dot m(V_e - V_0) = 2.5 \times 12 = 30\ \text{N}$.
10. [num] A rotor of disc area $0.20\ \text{m}^2$ produces 20 N of thrust in hover at sea level ($\rho = 1.225\ \text{kg/m}^3$). Find the induced velocity in m/s.
   = 6.39 ± 0.07 m/s | calc: sqrt(20/(2*1.225*0.2))
   > $v_h = \sqrt{T/(2\rho A)} = \sqrt{20/0.49} = 6.39\ \text{m/s}$.
11. [num] Find the ideal hover power, in watts, of the rotor in the previous question.
   = 127.8 ± 1.5 W | calc: 20*sqrt(20/(2*1.225*0.2))
   > $P = Tv_h = 20 \times 6.39 = 127.8\ \text{W}$.
12. [num] A propeller aircraft flies at 60 m/s and the far wake of its propeller moves at 75 m/s relative to the aircraft. Find the Froude efficiency.
   = 0.889 ± 0.009 | calc: 2/(1+75/60)
   > $\eta_p = 2/(1 + 75/60) = 0.889$.
13. [num] A hexacopter of mass 5.0 kg has six propellers of diameter 0.38 m. Find its disc loading in N/m² ($g = 9.81\ \text{m/s}^2$).
   = 72.1 ± 0.8 N/m² | calc: 5*9.81/(6*pi*0.38^2/4)
   > Total disc area $= 6 \times \pi \times 0.38^2/4 = 0.680\ \text{m}^2$. Disc loading $= 49.05/0.680 = 72.1\ \text{N/m}^2$.
14. [num] A propeller of diameter 0.20 m has $C_T = 0.10$ and turns at 100 rev/s in air of density $1.225\ \text{kg/m}^3$. Find its thrust in newtons.
   = 1.96 ± 0.02 N | calc: 0.10*1.225*100^2*0.2^4
   > $T = C_T\rho n^2 D^4 = 0.10 \times 1.225 \times 10^4 \times 0.0016 = 1.96\ \text{N}$.
15. [num] Find the tip speed, in m/s, of a 0.30 m diameter propeller turning at 9000 rev/min.
   = 141.4 ± 1.5 m/s | calc: pi*0.3*9000/60
   > $n = 150\ \text{rev/s}$. Tip speed $= \pi n D = \pi \times 150 \times 0.30 = 141.4\ \text{m/s}$, about Mach 0.42.
16. [num] A jet engine in flight at 200 m/s takes in 50 kg/s of air and expels it at 600 m/s. Neglecting fuel mass and pressure thrust, find the thrust in kN.
   = 20 ± 0.2 kN | calc: 50*(600-200)/1000
   > $T = 50 \times (600 - 200) = 20\,000\ \text{N}$.
17. [num] A drone's hover power is measured with no payload. A payload is added that increases the all-up mass by 30%. By what percentage does the hover power rise?
   = 48.2 ± 0.6 % | calc: (1.3^1.5-1)*100
   > $P \propto T^{3/2}$, and $1.3^{1.5} = 1.482$.
18. [num] An engine produces 25 kN of thrust at 240 m/s with an overall efficiency of 0.33, burning fuel with a heating value of 43 MJ/kg. Find the fuel flow in kg/s.
   = 0.423 ± 0.005 kg/s | calc: 25000*240/(0.33*43e6)
   > $\dot m_f = TV_0/(\eta_o h_f) = 6.0\times10^6/(0.33 \times 43\times10^6) = 0.423\ \text{kg/s}$.
19. [num] A two-bladed rotor has blade radius 0.12 m and constant chord 0.020 m, and turns at 600 rad/s in air of density $1.225\ \text{kg/m}^3$ with a mean lift coefficient of 0.7. Use $T = N\rho\Omega^2 c\,\bar c_l R^3/6$ to estimate the hover thrust in newtons.
   = 3.56 ± 0.04 N | calc: 2*1.225*600^2*0.02*0.7*0.12^3/6
   > $T = 2 \times 1.225 \times 360\,000 \times 0.020 \times 0.7 \times 0.001\,728/6 = 3.56\ \text{N}$.
20. [num] A propeller of diameter 1.5 m produces 400 N of thrust at a flight speed of 30 m/s at sea level ($\rho = 1.225\ \text{kg/m}^3$). Use actuator-disc theory to find its ideal efficiency.
   = 0.914 ± 0.006 | calc: 30/(30+(-30+sqrt(900+2*400/(1.225*pi*1.5^2/4)))/2)
   > $A = 1.767\ \text{m}^2$, $2T/(\rho A) = 369.6$. $v = (-30 + \sqrt{900 + 369.6})/2 = 2.82\ \text{m/s}$. $\eta = 30/32.82 = 0.914$.
21. [num] A quadcopter of mass 1.2 kg has four propellers of diameter 0.2032 m, a figure of merit of 0.60 and a motor and controller efficiency of 0.80. Its battery is 11.1 V, 3.0 Ah, 80% usable. Find the hover time in minutes at sea level ($\rho = 1.225\ \text{kg/m}^3$, $g = 9.81\ \text{m/s}^2$).
   = 10.7 ± 0.2 min | calc: 0.8*11.1*3/((1.2*9.81)^1.5/sqrt(2*1.225*4*pi*0.2032^2/4)/(0.6*0.8))*60
   > Total disc area $= 4 \times \pi \times 0.2032^2/4 = 0.1297\ \text{m}^2$. Ideal power $= W^{3/2}/\sqrt{2\rho A} = 11.77^{1.5}/\sqrt{0.3178} = 71.6\ \text{W}$ (treating the four discs as one area is exact when each carries a quarter of the weight). Electrical power $= 71.6/0.48 = 149.3\ \text{W}$. Usable energy $= 0.8 \times 33.3 = 26.6\ \text{Wh}$. Time $= 26.6/149.3 = 0.178\ \text{h} = 10.7\ \text{min}$.
22. [num] A turbofan in cruise at 240 m/s passes 150 kg/s through its bypass duct, leaving at 310 m/s, and 15 kg/s through its core, leaving at 500 m/s. Neglecting fuel mass, find its propulsive efficiency.
   = 0.798 ± 0.006 | calc: (150*70+15*260)*240/(75*(310^2-240^2)+7.5*(500^2-240^2))
   > $T = 150 \times 70 + 15 \times 260 = 14\,400\ \text{N}$; thrust power $= 3.456\ \text{MW}$. Kinetic power $= 75 \times 38\,500 + 7.5 \times 192\,400 = 2.888 + 1.443 = 4.331\ \text{MW}$. $\eta_p = 3.456/4.331 = 0.798$.
23. [num] A Mars helicopter has mass 1.8 kg and a rotor system of diameter 1.2 m (treat it as a single disc). Mars gravity is $3.71\ \text{m/s}^2$ and the air density is $0.017\ \text{kg/m}^3$. Find the ideal hover power in watts.
   = 88.0 ± 1 W | calc: (1.8*3.71)^1.5/sqrt(2*0.017*pi*0.6^2)
   > $T = 6.678\ \text{N}$, $A = \pi \times 0.6^2 = 1.131\ \text{m}^2$. $v_h = \sqrt{6.678/(2 \times 0.017 \times 1.131)} = 13.18\ \text{m/s}$. $P = Tv_h = 88.0\ \text{W}$. On Earth the same rotor would need only about 45 W to lift the same mass, despite the weight being 2.6 times greater.
24. [num] Each rotor of a multirotor produces 6.0 N on a disc of area $0.070\ \text{m}^2$ at sea level ($\rho = 1.225\ \text{kg/m}^3$). Find the ideal power per rotor, in watts, in a steady vertical climb at 4.0 m/s, assuming the thrust is unchanged.
   = 49.5 ± 0.6 W | calc: 6*(4+(-2+sqrt(4+6/(2*1.225*0.07))))
   > $v_h^2 = T/(2\rho A) = 34.99\ \text{m}^2/\text{s}^2$. $v = -V_c/2 + \sqrt{(V_c/2)^2 + v_h^2} = -2 + \sqrt{38.99} = 4.24\ \text{m/s}$. $P = T(V_c + v) = 6.0 \times 8.24 = 49.5\ \text{W}$. In hover it is $6.0 \times 5.92 = 35.5\ \text{W}$, so the climb adds 14 W, less than $TV_c = 24\ \text{W}$.
25. [open] Derive the result that the induced velocity at an actuator disc is half the velocity increase in the far wake. State the assumptions of the model.
   > Mark scheme: streamtube through a disc of area $A$; speeds $V_0$ far ahead, $V_0 + v$ at the disc, $V_e$ far behind. Momentum: $T = \rho A(V_0 + v)(V_e - V_0)$. Bernoulli applied separately upstream and downstream of the disc (not across it, since the disc adds energy), with ambient pressure far ahead and far behind, gives $\Delta p = \tfrac12\rho(V_e^2 - V_0^2)$ and $T = \Delta p\,A$. Equating: $V_0 + v = \tfrac12(V_0 + V_e)$, so $V_e - V_0 = 2v$. Assumptions: steady, incompressible, inviscid flow; uniform velocity and pressure jump over the disc; no swirl; an infinitely thin disc; a well-defined streamtube (fails in vortex ring state).
26. [open] Explain why a helicopter has one large rotor rather than several small high-speed fans of the same total thrust, and why a jet-lift aircraft such as the Harrier can hover only briefly.
   > Mark scheme: ideal hover power $P = T^{3/2}/\sqrt{2\rho A}$, so for a given weight power falls as disc area rises; equivalently thrust per watt is $1/v_h$ and low disc loading gives low induced velocity. A large rotor moves a large mass of air slowly; small fans or jets move a small mass fast and waste kinetic energy ($\tfrac12\dot m V_e^2$) in the wake. Jet lift has a disc loading hundreds of times higher, so the power, and therefore the fuel flow, per newton of lift is far greater; fuel and engine temperature limits restrict hover to a short time. Credit for mentioning the trade-offs: large rotors are heavy, limited by tip Mach number and bad for high-speed flight; credit for the scaling with $\sqrt{\text{disc loading}}$.
27. [open] A student's quadcopter hovers at 70% throttle and feels sluggish. They can fit larger propellers, higher-speed motors, or a higher-voltage battery. Using the scaling laws of this lesson, discuss what each change would do and what could go wrong.
   > Mark scheme: hover at 70% throttle means little thrust margin (ideally hover near 50% or below, thrust-to-weight of 2 or more). Larger propellers: more thrust at the same speed ($T \propto D^4$) and lower hover power ($\propto 1/D$), but torque demand rises steeply ($P \propto D^5 n^3$), so motor current may exceed limits, motors may overheat, and the propellers must clear the frame and each other; more inertia slows response. Faster motors or higher voltage: $T \propto n^2$ but $P \propto n^3$, so current and heat rise quickly, tip speed and noise rise, and efficiency in hover usually falls; the speed controllers and battery must be rated for the new peak. Reducing mass helps everything: power $\propto W^{3/2}$. A complete answer checks peak power at maximum thrust, not hover power, against motor, controller and battery limits.

## Key terms

- **Thrust**: the forward force on a propulsion device, equal to the rate at which it adds rearward momentum to the fluid passing through it.
- **Mass flow rate**: the mass of fluid passing through a device per second, $\dot m$.
- **Propulsive efficiency**: the fraction of the kinetic energy added to the jet that becomes useful thrust work; also called Froude efficiency.
- **Actuator disc**: an idealised propeller or rotor, modelled as a thin disc that raises the pressure of the air passing through it.
- **Induced velocity**: the extra speed $v$ given to the air at the disc; the far wake gains twice this.
- **Disc loading**: thrust divided by disc area, $T/A$.
- **Figure of merit**: ideal hover power divided by actual shaft power.
- **Advance ratio**: $J = V_0/(nD)$, the forward distance per revolution in propeller diameters.
- **Pitch**: the distance a propeller would advance in one revolution with no slip, set by the blade angle.
- **Inflow angle**: the angle $\phi$ between the relative wind at a blade strip and the plane of rotation.
- **Bypass ratio**: the mass flow through a turbofan's bypass duct divided by the mass flow through its core.
- **Thermal efficiency**: the fraction of the fuel's heating value converted to kinetic energy of the jet.
- **Overall efficiency**: thrust power divided by the rate of fuel energy use; the product of thermal and propulsive efficiency.
- **Vortex ring state**: the unstable condition of a rotor descending into its own wake, in which thrust collapses.
