---
id: rockets-orbits
title: Rockets and orbits: the rocket equation, staging and transfers
stage: Spaceflight
minutes: 85
summary: Derive rocket thrust and the Tsiolkovsky equation, see why launchers need stages, then find the speed of any orbit with the vis-viva equation and plan a Hohmann transfer between two orbits.
real: Why a rocket that puts one tonne in orbit must weigh thirty tonnes or more on the pad
keywords: rocket, rocket equation, tsiolkovsky, delta-v, delta v, specific impulse, isp, thrust, exhaust velocity, nozzle, total impulse, staging, multistage, mass ratio, payload fraction, structural fraction, orbit, orbital speed, orbital velocity, orbital period, escape velocity, satellite, geostationary, low earth orbit, leo, iss, kepler, vis-viva, hohmann transfer, apogee, perigee, how do rockets work in space, why do satellites not fall down, how fast to reach orbit, how high will my rocket go, model rocket motor, water rocket
builds: model rocket, water rocket, cubesat, satellite, rocket motor test stand, thrust stand, launch pad, flight computer, altimeter, high-altitude balloon, space probe
prereq: propulsion
---

## First look

A model rocket leaves the pad with a thrust nearly five times its weight, burns for two seconds and coasts to a few hundred metres. A satellite launcher burns for about nine minutes and ends up travelling at nearly 8 km/s, sideways. The same three equations describe both.

The first surprise is how little of the job is height. The International Space Station flies only 400 km up. Lifting one kilogram to that height takes 3.7 MJ. Giving it the speed it needs to stay there takes 29 MJ, eight times as much. Reaching orbit is mostly a problem of speed.

The second surprise is how badly the mass grows. A rocket must carry its own reaction mass, and it must accelerate the propellant it has not yet burned. The result is a logarithm: each extra kilometre per second multiplies the lift-off mass by a fixed factor. That is why a launcher is nine-tenths propellant, and why it drops empty tanks on the way up.

In this lesson you will derive the thrust of a rocket engine, define specific impulse, and derive the **Tsiolkovsky rocket equation**. You will see why staging is needed. Then you will work out how fast a satellite moves in a circular orbit, extend that to ellipses with the **vis-viva equation**, and plan the standard two-burn move between orbits, the **Hohmann transfer**. You need the momentum ideas from [[aerospace/propulsion]], Newton's laws from [[foundations/newton]], energy from [[foundations/energy]] and integration from [[foundations/integrals]].

## Rocket thrust

In [[aerospace/propulsion]] the thrust of a propeller or jet was the rate at which it adds momentum to air passing through it: $T = \dot m\,(V_e - V_0)$. A rocket is different in one way. It takes in nothing. All the mass it throws backwards was on board from the start. That is why it works in a vacuum, and also why it is so heavy.

Hold a rocket engine still on a test stand. Each second it expels a mass $\dot m$ (kg/s) of hot gas. The gas leaves through the exit plane of the nozzle at speed $v_e$ relative to the engine. Before combustion the propellant was at rest, so the engine gives the gas momentum at the rate $\dot m v_e$. By Newton's second and third laws the gas pushes forward on the engine with a force of the same size. This is the **momentum thrust**.

There is a second, smaller term. The surrounding air, at ambient pressure $p_a$, presses on every outside surface of the engine. If the engine were a closed body those forces would cancel exactly. It is not closed. Across the exit plane, of area $A_e$, the outside air is replaced by exhaust gas at pressure $p_e$. The pressure forces no longer cancel, and the difference is $(p_e - p_a)A_e$, acting forwards if $p_e > p_a$. This is the **pressure thrust**.

$$T = \dot m\,v_e + (p_e - p_a)\,A_e$$

```figure
caption: A rocket engine on a test stand. Thrust is the momentum carried away by the exhaust each second, plus a correction because the pressure at the exit plane is not the same as the ambient pressure pressing on the rest of the engine.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <path class="flow" d="M456 118 L690 104" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <path class="flow" d="M456 139 L690 132" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <path class="flow" d="M456 160 L690 160" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <path class="flow" d="M456 181 L690 188" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <path class="flow" d="M456 202 L690 216" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <rect x="150" y="110" width="152" height="100" rx="14" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M300 125 L340 148 C380 140 420 115 450 95 L450 225 C420 205 380 180 340 172 L300 195 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="225" y="165" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">chamber</text>
  <line x1="450" y1="84" x2="450" y2="238" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="696" y="64" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Exhaust: mass flow ṁ at speed ve</text>
  <text x="456" y="266" fill="#a9bfb2" font-size="14">Exit plane: area Ae, gas pressure pe</text>
  <line x1="340" y1="236" x2="340" y2="180" stroke="#a9bfb2" stroke-width="2"/>
  <text x="340" y="254" fill="#a9bfb2" font-size="14" text-anchor="middle">throat</text>
  <line x1="200" y1="62" x2="200" y2="102" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#q)"/>
  <line x1="250" y1="62" x2="250" y2="102" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#q)"/>
  <line x1="200" y1="258" x2="200" y2="218" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#q)"/>
  <line x1="250" y1="258" x2="250" y2="218" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#q)"/>
  <text x="225" y="48" fill="#a9bfb2" font-size="14" text-anchor="middle">ambient pressure pa on the outside</text>
  <line x1="140" y1="160" x2="44" y2="160" stroke="#e4eeb2" stroke-width="5" marker-end="url(#l)"/>
  <text x="40" y="138" fill="#e4eeb2" font-size="16" font-weight="600">Thrust T</text>
</svg>
```

Three consequences follow.

- Thrust does not depend on the rocket's speed. A propeller's thrust falls as the aircraft speeds up, because the incoming air already carries momentum. A rocket has no incoming air.
- Thrust rises as the rocket climbs. As $p_a$ falls to zero the pressure term grows by $p_aA_e$. Engines are quoted with a sea-level thrust and a larger vacuum thrust.
- The nozzle matters. A longer nozzle expands the gas more, which raises $v_e$ and lowers $p_e$. The best thrust at a given altitude comes when $p_e = p_a$, an **ideally expanded** nozzle. First-stage engines have short nozzles matched to thick air. Upper-stage engines have very large ones.

It is awkward to carry two terms through every calculation, so define the **effective exhaust velocity** $c$ as thrust per unit mass flow:

$$c = \frac{T}{\dot m} = v_e + \frac{(p_e - p_a)A_e}{\dot m}$$

Then simply $T = \dot m\,c$. For a well-matched nozzle $c$ and $v_e$ differ by a few percent.

### Worked example: thrust at sea level and in vacuum

An engine burns 250 kg/s of propellant. The gas leaves at $v_e = 3000\ \text{m/s}$ and pressure $p_e = 70\ \text{kPa}$ through an exit of area $0.90\ \text{m}^2$. Find the thrust and the effective exhaust velocity at sea level ($p_a = 101.3\ \text{kPa}$) and in vacuum.

Momentum thrust: $\dot m v_e = 250 \times 3000 = 750\,000\ \text{N}$ in both cases.

Sea level: pressure thrust $= (70\,000 - 101\,325) \times 0.90 = -28\,200\ \text{N}$. The exit pressure is below ambient, so the term is negative.

$$T_\text{sl} = 750.0 - 28.2 = 721.8\ \text{kN}, \qquad c_\text{sl} = \frac{721\,800}{250} = 2887\ \text{m/s}$$

Vacuum: pressure thrust $= 70\,000 \times 0.90 = +63\,000\ \text{N}$.

$$T_\text{vac} = 813.0\ \text{kN}, \qquad c_\text{vac} = 3252\ \text{m/s}$$

The same engine with the same propellant flow gives 13% more thrust in vacuum. The difference is exactly $p_aA_e = 91.2\ \text{kN}$.

## Specific impulse

Engineers compare engines by how much thrust they get from each kilogram of propellant per second. The traditional measure is the **specific impulse**:

$$I_{sp} = \frac{T}{\dot m\,g_0} = \frac{c}{g_0}$$

Here $g_0 = 9.806\,65\ \text{m/s}^2$ is standard gravity. It is only a conversion factor; it does not mean the engine is on Earth. Dividing by it gives $I_{sp}$ the unit of seconds, which is the same in every system of units. You can read it as the time for which one kilogram of propellant can produce a thrust equal to its own sea-level weight. To use it in a calculation, convert straight back: $c = I_{sp}\,g_0$.

Specific impulse is the rocket's version of fuel economy. It is set mainly by the propellant chemistry and the nozzle. A hot gas made of light molecules leaves fastest, which is why hydrogen and oxygen do so well.

| Propulsion | Typical $I_{sp}$ (s) | Effective exhaust velocity (km/s) |
|---|---|---|
| Water rocket | about 3 | about 0.03 |
| Black-powder model motor | about 80 | about 0.8 |
| Large solid motor | 250 to 290 | 2.5 to 2.8 |
| Kerosene and liquid oxygen | 280 to 350 | 2.7 to 3.4 |
| Liquid hydrogen and liquid oxygen | 360 to 460 | 3.5 to 4.5 |
| Ion thruster | 1500 to 4000 | 15 to 40 |

The ranges run from sea level to vacuum. An ion thruster looks like the clear winner, but its thrust is a fraction of a newton. It can only be used once a spacecraft is already in orbit, where a small push applied for months adds up.

The **total impulse** of a motor is the integral of its thrust over the burn, $I_t = \int T\,\mathrm{d}t$, in newton seconds. It measures the total momentum the motor can deliver. Dividing by the propellant mass $m_p$ gives the average effective exhaust velocity: $c = I_t/m_p$.

> [!real] Reading a model rocket motor
> Hobby motors are labelled with a code such as C6-5. The letter is the total-impulse class, and each letter doubles the one before: an A motor delivers up to 2.5 N s, a B up to 5 N s, a C up to 10 N s. The first number is the average thrust in newtons. The last is the delay in seconds between burnout and the charge that pushes out the parachute. From the code alone you can estimate the burn time: about 10 N s at 6 N is under two seconds.

### Worked example: specific impulse of a model motor

A typical C-class black-powder motor delivers a total impulse of 9.0 N s from 12 g of propellant in a burn of 1.9 s. Find its effective exhaust velocity, specific impulse, average thrust and mass flow.

$$c = \frac{I_t}{m_p} = \frac{9.0}{0.012} = 750\ \text{m/s}, \qquad I_{sp} = \frac{750}{9.807} = 76\ \text{s}$$

Average thrust: $9.0/1.9 = 4.7\ \text{N}$. Mass flow: $0.012/1.9 = 6.3\ \text{g/s}$.

Check: $T = \dot m c = 0.006\,32 \times 750 = 4.7\ \text{N}$. A large liquid engine gets about four times as much impulse from each kilogram.

## The rocket equation

How much speed does a rocket gain from a given amount of propellant? Take the simplest case first: a rocket in empty space, with no gravity and no drag.

At some instant the rocket has mass $m$ and velocity $v$. In a short time it expels a small mass of gas. Write the change in the rocket's mass as $\mathrm{d}m$, which is negative, so the expelled mass is $-\mathrm{d}m$. The gas leaves at speed $c$ backwards relative to the rocket, so its velocity seen from outside is $v - c$. The rocket's velocity becomes $v + \mathrm{d}v$.

No external force acts, so total momentum is conserved:

$$m\,v = (m + \mathrm{d}m)(v + \mathrm{d}v) + (-\mathrm{d}m)(v - c)$$

Expand the right-hand side:

$$m\,v = m\,v + m\,\mathrm{d}v + v\,\mathrm{d}m + \mathrm{d}m\,\mathrm{d}v - v\,\mathrm{d}m + c\,\mathrm{d}m$$

The terms $v\,\mathrm{d}m$ cancel. The product $\mathrm{d}m\,\mathrm{d}v$ of two small quantities is negligible. What remains is

$$m\,\mathrm{d}v = -c\,\mathrm{d}m \qquad\Rightarrow\qquad \mathrm{d}v = -c\,\frac{\mathrm{d}m}{m}$$

Each small gain in speed costs a fixed *fraction* of the current mass. Integrate from the initial mass $m_0$ to the final mass $m_f$, with $c$ constant:

$$\Delta v = -c\int_{m_0}^{m_f}\frac{\mathrm{d}m}{m} = -c\,\ln\frac{m_f}{m_0} = c\,\ln\frac{m_0}{m_f}$$

> [!key] The Tsiolkovsky rocket equation
> $\Delta v = c\,\ln R = I_{sp}\,g_0\,\ln\dfrac{m_0}{m_f}$, where $R = m_0/m_f$ is the **mass ratio**: the mass at ignition divided by the mass at burnout. The result does not depend on the thrust, the burn time or the size of the rocket. Konstantin Tsiolkovsky published it in 1903.

The quantity $\Delta v$, said "delta-v", is the currency of spaceflight. Every manoeuvre has a price in metres per second, and a mission is planned by adding the prices up.

Turn the equation round to see the cost:

$$R = \frac{m_0}{m_f} = e^{\Delta v/c}, \qquad \frac{m_p}{m_0} = 1 - e^{-\Delta v/c}$$

The second expression is the **propellant fraction**, the share of the initial mass that must be propellant. The exponential is the whole difficulty of rocketry.

| $\Delta v / c$ | Mass ratio $R$ | Propellant fraction |
|---|---|---|
| 0.5 | 1.65 | 39% |
| 1 | 2.72 | 63% |
| 2 | 7.39 | 86% |
| 3 | 20.1 | 95% |

To gain a speed equal to its own exhaust velocity, a rocket must be 63% propellant. To gain three times its exhaust velocity it must be 95% propellant, leaving 5% for tanks, engines, structure and payload together.

### Gravity and drag losses

A rocket climbing from the ground also has to fight gravity and drag. For a vertical climb, Newton's second law reads $m\,\mathrm{d}v/\mathrm{d}t = T - mg - D$. With $T = -c\,\mathrm{d}m/\mathrm{d}t$ and no drag, dividing by $m$ and integrating over a burn of duration $t_b$ gives

$$\Delta v = c\,\ln\frac{m_0}{m_f} - g\,t_b$$

The term $g\,t_b$ is the **gravity loss**. It is the speed gravity removes while the engine burns, and it shrinks if the burn is short, which means high thrust. Launchers also reduce it by tilting towards the horizontal as early as the air allows, because gravity only slows the vertical part of the motion. Drag, from [[aerospace/atmosphere]], takes a further small amount, mostly in the first minute or two. Designers treat both as extra $\Delta v$ that the rocket must be able to supply.

### Worked example: a model rocket

A model rocket has a lift-off mass of 100 g including the motor of the previous example (12 g of propellant, $c = 750\ \text{m/s}$, burn time 1.9 s). It flies straight up. Ignoring drag, estimate its speed at burnout and the height it reaches.

Mass ratio: $R = 100/88 = 1.136$.

$$\Delta v_\text{ideal} = 750 \times \ln 1.136 = 750 \times 0.1278 = 95.9\ \text{m/s}$$

Gravity loss: $g\,t_b = 9.81 \times 1.9 = 18.6\ \text{m/s}$.

Burnout speed: $95.9 - 18.6 = 77.2\ \text{m/s}$.

During the burn the acceleration is nearly constant, so the average speed is about half the final speed, and the height at burnout is about $\tfrac12 \times 77.2 \times 1.9 = 73\ \text{m}$.

After burnout the rocket coasts. With no drag, $v^2 = 2gh$ from [[foundations/energy]] gives a further $77.2^2/(2 \times 9.81) = 304\ \text{m}$.

The estimate is a peak height near 380 m. A real flight reaches much less, because at 77 m/s the drag on a light rocket is comparable to its weight. The method of [[aerospace/drag-performance]] would let you include it.

Check the launch: thrust-to-weight ratio $= 4.74/(0.100 \times 9.81) = 4.8$. A rocket must leave its launch rod fast enough for its fins to work, so a ratio of 5 or so is a common target.

## Why launchers have stages

To reach a low orbit a launcher must gain an orbital speed of about 7.8 km/s. Gravity loss and drag add roughly 1.5 km/s more. A common planning figure is a total of about 9.4 km/s.

Take a good kerosene engine with $c = 3300\ \text{m/s}$. Then $\Delta v/c = 2.85$ and the mass ratio is $R = e^{2.85} = 17.3$. Only 5.8% of the lift-off mass may remain at burnout. That 5.8% must include the tanks, engines, pipes and guidance, and whatever is left over is payload.

To see what is left, define two fractions. A rocket stage has propellant mass $m_p$, structural (dry) mass $m_s$ and carries a payload $m_L$, so $m_0 = m_p + m_s + m_L$.

- The **structural fraction** is $\varepsilon = \dfrac{m_s}{m_s + m_p}$: the share of the loaded stage, without payload, that is not propellant. Good liquid stages achieve 0.05 to 0.10.
- The **payload fraction** is $\lambda = m_L/m_0$.

At burnout the mass is $m_f = m_s + m_L = m_0/R$, and the propellant burned is $m_p = m_0(1 - 1/R)$. From the definition of $\varepsilon$, $m_s = \dfrac{\varepsilon}{1-\varepsilon}\,m_p$. So

$$\lambda = \frac{m_L}{m_0} = \frac{1}{R} - \frac{\varepsilon}{1-\varepsilon}\left(1 - \frac{1}{R}\right)$$

The first term is what the rocket equation allows to arrive. The second is the dead weight of the tanks and engines that arrives with it.

**Staging** escapes the trap. Build the rocket as two or more rockets stacked together. When the first has emptied its tanks, drop it and light the next. The second stage does not have to accelerate the first stage's empty tanks and heavy engines. Each stage needs only a modest mass ratio, and the payload fractions multiply.

### Worked example: one stage or two

A launcher must deliver $\Delta v = 9400\ \text{m/s}$ with engines of $c = 3300\ \text{m/s}$ and stages of structural fraction $\varepsilon = 0.08$. Find the payload fraction (a) with a single stage, (b) with two stages that each supply half the $\Delta v$.

**(a)** $R = e^{9400/3300} = 17.26$, so $1/R = 0.0579$.

$$\lambda = 0.0579 - \frac{0.08}{0.92}(1 - 0.0579) = 0.0579 - 0.0819 = -0.024$$

The payload is negative. The empty stage alone is heavier than the rocket equation allows. Even a remarkable $\varepsilon = 0.05$ gives $\lambda = 0.008$: under 1%, with no margin.

**(b)** Each stage supplies 4700 m/s: $R = e^{4700/3300} = 4.155$ and $1/R = 0.2407$.

$$\lambda_\text{stage} = 0.2407 - \frac{0.08}{0.92}(1 - 0.2407) = 0.2407 - 0.0660 = 0.1747$$

The "payload" of the first stage is the whole loaded second stage with its payload. So the overall payload fraction is the product:

$$\lambda = 0.1747^2 = 0.0305$$

About 3% of the lift-off mass reaches orbit as payload: 33 kg on the pad for every kilogram delivered. Three stages would give 3.7%. The gain from each added stage shrinks, while the cost and the number of things that can fail grow, so most launchers use two or three.

> [!real] Saturn V
> The Saturn V that sent Apollo crews to the Moon between 1968 and 1972 had three stages and weighed nearly 3000 tonnes at lift-off. Roughly 90% of that was propellant. It could place about 130 tonnes in low Earth orbit, under 5% of its lift-off mass, and send about 45 tonnes towards the Moon. The first stage burned kerosene; the upper two burned liquid hydrogen, whose high specific impulse matters most on the stages that are themselves carried furthest.

## Circular orbits

Now turn to where the rocket is going. An orbit is not a place where gravity stops. It is a state of continuous free fall, with enough sideways speed that the ground curves away as fast as the satellite falls.

Consider a satellite of mass $m$ on a circular orbit of radius $r$, measured from the centre of the Earth, of mass $M$. The only force on it is gravity, $GMm/r^2$, directed at the centre. From [[foundations/rotation]], motion in a circle at speed $v$ needs a centripetal force $mv^2/r$. Setting them equal:

$$\frac{GMm}{r^2} = \frac{m v^2}{r} \qquad\Rightarrow\qquad v_c = \sqrt{\frac{\mu}{r}}$$

Here $\mu = GM$ is the **gravitational parameter** of the body being orbited. For the Earth $\mu = 3.986 \times 10^{14}\ \text{m}^3/\text{s}^2$. It is known far more accurately than $G$ or $M$ separately, so orbit work always uses the product. The satellite's own mass has cancelled: a spanner and a space station at the same radius move at the same speed.

The **period** is the circumference divided by the speed:

$$T = \frac{2\pi r}{v_c} = 2\pi\sqrt{\frac{r^3}{\mu}}$$

This is Kepler's third law: the square of the period is proportional to the cube of the radius. Higher orbits are slower and take longer.

Take care with $r$. It is the distance from the centre of the Earth, not the altitude. Use the mean radius $R_E = 6371\ \text{km}$ and add the altitude $h$: $r = R_E + h$.

The **escape speed** is the speed at which a body's kinetic energy equals the energy needed to climb out of the gravity field completely. Setting $\tfrac12 v^2 = \mu/r$:

$$v_\text{esc} = \sqrt{\frac{2\mu}{r}} = \sqrt2\;v_c$$

At any radius, escape speed is 41% above the circular speed there. From the Earth's surface it is 11.2 km/s.

| Orbit | Altitude (km) | Speed (km/s) | Period |
|---|---|---|---|
| International Space Station | 400 | 7.67 | 92 min |
| Navigation satellites (GPS) | 20 200 | 3.87 | 12 h |
| Geostationary | 35 790 | 3.07 | 23 h 56 min |
| The Moon | 384 400 (from Earth's centre) | 1.02 | about 27 days |

### Worked example: the space station and the geostationary orbit

**(a)** Find the speed and period of the International Space Station at 400 km altitude, and the acceleration of gravity there. **(b)** Find the altitude at which a satellite's period matches one rotation of the Earth, 86 164 s.

**(a)** $r = 6371 + 400 = 6771\ \text{km} = 6.771 \times 10^6\ \text{m}$.

$$v_c = \sqrt{\frac{3.986 \times 10^{14}}{6.771 \times 10^6}} = 7673\ \text{m/s}$$

$$T = \frac{2\pi \times 6.771 \times 10^6}{7673} = 5545\ \text{s} = 92.4\ \text{min}$$

That is 15.6 orbits a day. Gravity at that height: $g = \mu/r^2 = 3.986 \times 10^{14}/(6.771 \times 10^6)^2 = 8.69\ \text{m/s}^2$, which is 89% of its surface value.

**(b)** Rearrange the period formula for $r$:

$$r = \left(\frac{\mu T^2}{4\pi^2}\right)^{1/3} = \left(\frac{3.986 \times 10^{14} \times 86\,164^2}{4\pi^2}\right)^{1/3} = 4.216 \times 10^7\ \text{m}$$

Altitude: $42\,164 - 6371 = 35\,790\ \text{km}$. Speed there: $\sqrt{\mu/r} = 3075\ \text{m/s}$.

The Earth turns once relative to the stars in 86 164 s, four minutes less than a solar day, because it also moves round the Sun.

> [!watch] Astronauts are not weightless because gravity is absent
> At the height of the space station gravity is still 89% as strong as on the ground. The crew float because they and the station are falling together. Nothing presses them against the floor, so they feel no weight. If the station stopped moving sideways it would fall straight down.

> [!real] The orbit that made satellite dishes possible
> A satellite in a circular orbit above the equator with a period of one sidereal day stays above the same point on the ground. Arthur C. Clarke described using this orbit for worldwide radio relays in 1945, and Syncom 3 became the first geostationary satellite in 1964. Because the satellite appears fixed in the sky, a dish on a house can be bolted in place and never needs to track. The price is distance: a radio signal takes about a quarter of a second to go up and come back.

## Elliptical orbits and the vis-viva equation

A circle is a special case. In general a closed orbit is an **ellipse** with the centre of the Earth at one focus. This is Kepler's first law. The point nearest the Earth is the **perigee**, at radius $r_p$. The farthest point is the **apogee**, at radius $r_a$. The long axis of the ellipse has length $r_p + r_a = 2a$, where $a$ is the **semi-major axis**. The **eccentricity** $e = (r_a - r_p)/(r_a + r_p)$ measures how stretched the ellipse is: zero for a circle, approaching one for a long thin orbit.

Two quantities stay constant round the orbit, because gravity is the only force and it always points at the centre.

- **Specific energy** (energy per kilogram of satellite), kinetic plus potential: $E = \tfrac12 v^2 - \dfrac{\mu}{r}$. The potential energy is zero at infinite distance and negative closer in.
- **Angular momentum** per kilogram. At perigee and apogee the velocity is at right angles to the radius, so there $r_pv_p = r_av_a$.

Use both to find the speed at perigee. From angular momentum, $v_a = v_p\,r_p/r_a$. Put this into the energy balance $\tfrac12 v_p^2 - \mu/r_p = \tfrac12 v_a^2 - \mu/r_a$:

$$\tfrac12 v_p^2\left(1 - \frac{r_p^2}{r_a^2}\right) = \mu\left(\frac{1}{r_p} - \frac{1}{r_a}\right)$$

Factorise the left-hand bracket as $(r_a - r_p)(r_a + r_p)/r_a^2$ and write the right-hand side as $\mu\,(r_a - r_p)/(r_pr_a)$. Cancel $(r_a - r_p)$ and use $r_a + r_p = 2a$:

$$v_p^2 = \frac{\mu\,r_a}{a\,r_p}$$

Now evaluate the energy at perigee:

$$E = \frac{\mu\,r_a}{2a\,r_p} - \frac{\mu}{r_p} = \frac{\mu\,(r_a - 2a)}{2a\,r_p} = -\frac{\mu}{2a}$$

since $r_a - 2a = -r_p$. The energy of an orbit depends only on its semi-major axis. A bigger orbit has more energy (less negative). Setting this equal to the energy at any point gives the equation that the rest of this lesson rests on.

> [!key] The vis-viva equation
> $v^2 = \mu\left(\dfrac{2}{r} - \dfrac{1}{a}\right)$ gives the speed at any radius $r$ on an orbit of semi-major axis $a$. Put $a = r$ and you recover the circular speed. Let $a \to \infty$ and you recover the escape speed.

```figure
caption: An elliptical orbit with the Earth at one focus. The arrows are drawn to scale for this ellipse: the satellite is fastest at perigee and slowest at apogee. The speed at any point depends only on its distance r from the Earth's centre and the semi-major axis a.
<svg viewBox="0 0 720 430">
  <defs>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="140" y1="200" x2="580" y2="200" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path class="flow" d="M580 200 A220 170 0 0 0 140 200 A220 170 0 0 0 580 200" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="499.6" cy="200" r="26" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="499.6" y="250" fill="#a9bfb2" font-size="14" text-anchor="middle">Earth at one focus</text>
  <circle cx="220.4" cy="200" r="4" fill="#a9bfb2"/>
  <text x="220.4" y="226" fill="#a9bfb2" font-size="14" text-anchor="middle">empty focus</text>
  <line x1="499.6" y1="200" x2="250" y2="52.8" stroke="#e4eeb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="368" y="106" fill="#e4eeb2" font-size="17" font-weight="600">r</text>
  <circle cx="580" cy="200" r="6" fill="#f0a173"/>
  <circle cx="140" cy="200" r="6" fill="#f0a173"/>
  <circle cx="250" cy="52.8" r="6" fill="#f0a173"/>
  <line x1="580" y1="200" x2="580" y2="86" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <line x1="140" y1="200" x2="140" y2="224" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <line x1="250" y1="52.8" x2="215" y2="68.4" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <text x="592" y="130" fill="#f0a173" font-size="16" font-weight="600">v</text>
  <text x="196" y="58" fill="#f0a173" font-size="16" font-weight="600">v</text>
  <text x="594" y="222" fill="#eef3e2" font-size="15" font-weight="600">perigee</text>
  <text x="594" y="241" fill="#a9bfb2" font-size="14">fastest</text>
  <text x="124" y="190" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">apogee</text>
  <text x="124" y="252" fill="#a9bfb2" font-size="14" text-anchor="end">slowest</text>
  <text x="360" y="306" fill="#e4eeb2" font-size="19" font-weight="600" text-anchor="middle">v² = μ (2/r − 1/a)</text>
  <line x1="140" y1="394" x2="580" y2="394" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="140" y1="384" x2="140" y2="404" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="580" y1="384" x2="580" y2="404" stroke="#a9bfb2" stroke-width="2"/>
  <text x="360" y="418" fill="#a9bfb2" font-size="14" text-anchor="middle">major axis = 2a</text>
</svg>
```

The period of an elliptical orbit is given by the same formula as for a circle, with $a$ in place of $r$: $T = 2\pi\sqrt{a^3/\mu}$. Two orbits with the same semi-major axis have the same period and the same energy, whatever their shapes.

### Worked example: speeds round an ellipse

A satellite has its perigee at 300 km altitude and its apogee at 3000 km. Find its speeds at perigee and apogee, its period, and its eccentricity.

Radii: $r_p = 6671\ \text{km}$, $r_a = 9371\ \text{km}$. Semi-major axis: $a = (6671 + 9371)/2 = 8021\ \text{km}$.

Perigee:

$$v_p = \sqrt{3.986 \times 10^{14}\left(\frac{2}{6.671 \times 10^6} - \frac{1}{8.021 \times 10^6}\right)} = 8355\ \text{m/s}$$

Apogee, by the same formula with $r = r_a$: $v_a = 5948\ \text{m/s}$.

Check with angular momentum: $v_p/v_a = 1.405$ and $r_a/r_p = 9371/6671 = 1.405$. They agree.

Period: $T = 2\pi\sqrt{(8.021 \times 10^6)^3/3.986 \times 10^{14}} = 7149\ \text{s} = 119\ \text{min}$.

Eccentricity: $e = (9371 - 6671)/(9371 + 6671) = 0.168$.

A circular orbit at the perigee radius would need only 7730 m/s. The satellite passes perigee 625 m/s too fast to stay at that height, so it climbs. At apogee it is moving more slowly than the circular speed at that radius (6522 m/s), so it falls back.

## Changing orbit: the Hohmann transfer

A satellite is usually released in a low orbit and must then move to its working orbit. In space there is nothing to push against and almost nothing to slow you down, so an orbit is changed by short engine burns that change the velocity. Between burns the spacecraft coasts.

The classic way to move between two circular orbits in the same plane was published by Walter Hohmann in 1925. It uses an ellipse that just touches both circles.

1. In the low orbit, of radius $r_1$, fire the engine forwards along the direction of motion. The speed rises from the circular speed to the perigee speed of the **transfer ellipse**, whose semi-major axis is $a_t = (r_1 + r_2)/2$.
2. Coast half way round the ellipse, climbing and slowing, to its apogee at radius $r_2$.
3. At apogee the spacecraft is moving too slowly to stay at that height. Fire forwards again to reach the circular speed of the high orbit.

```figure
caption: A Hohmann transfer from a low orbit to a high one. The spacecraft follows the flowing half of the ellipse. Both burns speed it up, yet it ends up moving more slowly than it began, because it trades speed for height on the way.
<svg viewBox="0 0 720 440">
  <defs>
    <marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <circle cx="360" cy="220" r="190" fill="none" stroke="#4f9a6e" stroke-width="3"/>
  <circle cx="360" cy="220" r="70" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M170 220 A130 115.33 0 0 0 430 220" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path class="flow" d="M430 220 A130 115.33 0 0 0 170 220" fill="none" stroke="#e4eeb2" stroke-width="3.5"/>
  <circle cx="360" cy="220" r="30" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="360" y="225" fill="#eef3e2" font-size="13" text-anchor="middle">Earth</text>
  <circle class="pulse" cx="430" cy="220" r="6" fill="#f0a173"/>
  <circle class="pulse" cx="170" cy="220" r="6" fill="#f0a173"/>
  <line x1="444" y1="220" x2="444" y2="156" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <line x1="156" y1="220" x2="156" y2="284" stroke="#f0a173" stroke-width="3.5" marker-end="url(#o)"/>
  <text x="454" y="184" fill="#f0a173" font-size="16" font-weight="600">Δv1</text>
  <text x="146" y="262" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">Δv2</text>
  <text x="404" y="213" fill="#eef3e2" font-size="15" font-weight="600">1</text>
  <text x="184" y="210" fill="#eef3e2" font-size="15" font-weight="600">2</text>
  <line x1="16" y1="26" x2="42" y2="26" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="50" y="31" fill="#eef3e2" font-size="14">low orbit, radius r1</text>
  <line x1="16" y1="50" x2="42" y2="50" stroke="#e4eeb2" stroke-width="3.5"/>
  <text x="50" y="55" fill="#e4eeb2" font-size="14">transfer ellipse</text>
  <line x1="16" y1="74" x2="42" y2="74" stroke="#4f9a6e" stroke-width="3"/>
  <text x="50" y="79" fill="#eef3e2" font-size="14">high orbit, radius r2</text>
  <text x="704" y="30" fill="#f0a173" font-size="14" text-anchor="end">At 1: burn forwards to enter the ellipse</text>
  <text x="16" y="418" fill="#f0a173" font-size="14">At 2: burn forwards to stay up</text>
</svg>
```

The two burns follow directly from the vis-viva equation.

$$\Delta v_1 = \sqrt{\mu\left(\frac{2}{r_1} - \frac{1}{a_t}\right)} - \sqrt{\frac{\mu}{r_1}}, \qquad \Delta v_2 = \sqrt{\frac{\mu}{r_2}} - \sqrt{\mu\left(\frac{2}{r_2} - \frac{1}{a_t}\right)}$$

The coast takes half the period of the transfer ellipse:

$$t_\text{transfer} = \pi\sqrt{\frac{a_t^3}{\mu}}$$

To come down, run the sequence backwards: fire against the direction of motion at the high orbit to drop the perigee, then again at perigee to circularise. The sizes of the burns are the same.

Of all two-burn routes between two circular orbits in the same plane, the Hohmann transfer uses the least $\Delta v$. It is also slow. Crewed spacecraft and urgent cargo sometimes fly faster, more costly paths.

### Worked example: from a parking orbit to geostationary orbit

A satellite is in a circular orbit at 300 km altitude, in the plane of the equator. Find the two burns needed to place it in geostationary orbit ($r_2 = 42\,164\ \text{km}$), and the time the transfer takes.

$r_1 = 6671\ \text{km}$. Transfer semi-major axis: $a_t = (6671 + 42\,164)/2 = 24\,418\ \text{km}$.

Speeds in the low orbit and at the perigee of the transfer:

$$v_1 = \sqrt{\frac{\mu}{r_1}} = 7730\ \text{m/s}, \qquad v_p = \sqrt{\mu\left(\frac{2}{r_1} - \frac{1}{a_t}\right)} = 10\,158\ \text{m/s}$$

$$\Delta v_1 = 10\,158 - 7730 = 2428\ \text{m/s}$$

Speeds at the apogee of the transfer and in the final orbit:

$$v_a = \sqrt{\mu\left(\frac{2}{r_2} - \frac{1}{a_t}\right)} = 1607\ \text{m/s}, \qquad v_2 = \sqrt{\frac{\mu}{r_2}} = 3075\ \text{m/s}$$

$$\Delta v_2 = 3075 - 1607 = 1468\ \text{m/s}$$

Total: $2428 + 1468 = 3896\ \text{m/s}$.

Time: $t = \pi\sqrt{(2.4418 \times 10^7)^3/3.986 \times 10^{14}} = 18\,990\ \text{s} = 5.3\ \text{h}$.

Check with energy. The specific energies $-\mu/(2a)$ of the three orbits are $-29.9$, $-8.2$ and $-4.7\ \text{MJ/kg}$. Each burn raises the energy, as it should. The satellite speeds up twice and still ends at 3075 m/s, well below the 7730 m/s it started with. The energy went into height.

Getting from low orbit to geostationary orbit costs nearly 3.9 km/s, over 40% of the cost of reaching low orbit in the first place.

> [!real] Satellite navigation
> The satellites of the Global Positioning System fly at about 20 200 km altitude. The height was chosen for its period: half a sidereal day, just under 12 hours, so each satellite repeats its track over the ground every day. At that height a satellite sees over a third of the Earth's surface, and about thirty satellites spread over six orbital planes are enough to keep at least four in view from almost anywhere. A receiver finds its position by timing the signals from them.

## Going deeper

### Where to split the delta-v between stages

In the staging example the two stages shared the $\Delta v$ equally. That was not an arbitrary choice. If every stage has the same exhaust velocity and the same structural fraction, the overall payload fraction is greatest when every stage supplies the same $\Delta v$, and so has the same mass ratio. You can test this with the formula for $\lambda$: with $c = 3300\ \text{m/s}$ and $\varepsilon = 0.08$, a 4700/4700 split gives 3.05%, while a 3700/5700 split gives 2.84%.

Real launchers depart from the equal split for good reasons. Upper stages often use hydrogen, with a higher $c$, and should then take a larger share. First stages do their work in thick air at low specific impulse, and a stage that is to be recovered and reused must separate early and keep some propellant back.

### The Oberth effect: burn where you are fastest

A burn of a given $\Delta v$ changes the specific energy by

$$\Delta E = \tfrac12 (v + \Delta v)^2 - \tfrac12 v^2 = v\,\Delta v + \tfrac12 \Delta v^2$$

The potential energy does not change during a short burn, because the position hardly changes. The gain is larger when the speed $v$ is already large. For the ellipse of the earlier example, a 100 m/s burn at perigee (8355 m/s) adds 0.84 MJ/kg. The same burn at apogee (5948 m/s) adds 0.60 MJ/kg. Propellant is best spent deep in a gravity well, where the spacecraft is moving fastest. This is why the first burn of a Hohmann transfer is the large one, and why probes leaving for other planets fire their engines close to the Earth.

### Changing the plane of an orbit

The direction of an orbit is as expensive to change as its size. To tilt the plane of a circular orbit by an angle $\Delta i$ without changing the speed, the velocity vector of length $v$ must be rotated through $\Delta i$. The change in velocity is the third side of an isosceles triangle:

$$\Delta v = 2\,v\,\sin\frac{\Delta i}{2}$$

A launch due east from latitude 28.5° gives an orbit tilted at 28.5° to the equator. Removing that tilt in low orbit, at 7730 m/s, would cost 3805 m/s. At geostationary height, where the speed is 3075 m/s, it costs 1514 m/s. Plane changes are made where the spacecraft is slow. Better still, combine the plane change with the apogee burn. The single burn needed is the vector difference between the transfer velocity (1607 m/s, tilted at 28.5°) and the final velocity (3075 m/s), found with the cosine rule from [[foundations/vectors]]:

$$\Delta v = \sqrt{1607^2 + 3075^2 - 2 \times 1607 \times 3075 \times \cos 28.5^\circ} = 1831\ \text{m/s}$$

That is only 363 m/s more than the apogee burn alone. It is also why launch sites near the equator are valued. From there the tilt to remove is small, and the ground itself is already moving east at up to 465 m/s.

### Other worlds

Nothing in these equations is special to the Earth. Replace $\mu$ by that of the Sun, $1.327 \times 10^{20}\ \text{m}^3/\text{s}^2$, and a Hohmann transfer from the Earth's orbit (radius $1.496 \times 10^{11}\ \text{m}$) to that of Mars ($2.279 \times 10^{11}\ \text{m}$) takes

$$t = \pi\sqrt{\frac{(1.8875 \times 10^{11})^3}{1.327 \times 10^{20}}} = 2.24 \times 10^7\ \text{s} = 259\ \text{days}$$

The spacecraft must leave when Mars is in the right place to be met at the far end. That alignment recurs about every 26 months, which is why Mars missions are launched in batches.

### Worked example: sizing a launch to geostationary orbit

A 1000 kg satellite, dry, is to be placed in geostationary orbit. It carries its own apogee engine of $I_{sp} = 320\ \text{s}$ for the second Hohmann burn. An upper stage with a hydrogen engine ($I_{sp} = 450\ \text{s}$, structural fraction 0.10) performs the first Hohmann burn from a 300 km equatorial parking orbit. A two-stage launcher carries all of this to the parking orbit: its first stage supplies 3400 m/s with $c = 3000\ \text{m/s}$ and $\varepsilon = 0.06$, and its second stage supplies 6000 m/s with $c = 3400\ \text{m/s}$ and $\varepsilon = 0.08$. Use the burns of the previous example. Estimate the lift-off mass.

Work backwards from the destination, because each step's initial mass is the payload of the step before.

**Step 1: the apogee burn.** $c = 320 \times 9.807 = 3138\ \text{m/s}$ and $\Delta v_2 = 1468\ \text{m/s}$. The satellite itself is the stage, so use the rocket equation directly:

$$m_0 = m_f\,e^{\Delta v/c} = 1000 \times e^{1468/3138} = 1000 \times 1.596 = 1596\ \text{kg}$$

The satellite must leave the ground carrying 596 kg of propellant for this burn.

**Step 2: the perigee burn by the upper stage.** $c = 450 \times 9.807 = 4413\ \text{m/s}$ and $\Delta v_1 = 2428\ \text{m/s}$, so $R = e^{2428/4413} = 1.733$ and $1/R = 0.577$.

$$\lambda = 0.577 - \frac{0.10}{0.90}(1 - 0.577) = 0.577 - 0.047 = 0.530$$

Mass in the parking orbit: $1596/0.530 = 3013\ \text{kg}$.

**Step 3: the launcher's second stage.** $R = e^{6000/3400} = 5.840$, $1/R = 0.1712$.

$$\lambda_2 = 0.1712 - \frac{0.08}{0.92}(1 - 0.1712) = 0.0992$$

Mass at second-stage ignition: $3013/0.0992 = 30\,400\ \text{kg}$.

**Step 4: the launcher's first stage.** $R = e^{3400/3000} = 3.106$, $1/R = 0.3219$.

$$\lambda_1 = 0.3219 - \frac{0.06}{0.94}(1 - 0.3219) = 0.2787$$

Lift-off mass: $30\,400/0.2787 = 109\,000\ \text{kg}$.

**Result.** About 109 tonnes on the pad deliver one tonne of working satellite: 0.92%. Of the rest, 3.0 tonnes reach the parking orbit and 1.6 tonnes reach the transfer orbit. Each kilogram added to the satellite adds 109 kg at lift-off, which is why spacecraft designers count grams.

**Check.** The launcher supplies $3400 + 6000 = 9400\ \text{m/s}$, the usual budget for low orbit. The total for the mission is $9400 + 3896 = 13\,300\ \text{m/s}$, about four times a typical exhaust velocity, and $e^4 = 55$. Structure accounts for the remaining factor of two.

## Explore it

```lab
title: Rocket equation and orbit explorer
intro: Choose an engine and a mass ratio to see the speed a stage can gain and the payload it can carry. Then choose an altitude to see the speed an orbit there demands.
var Isp = 320 | 80..460 step 5 | Specific impulse | s
var R = 5 | 1.2..25 step 0.1 | Mass ratio (ignition mass / burnout mass) |
var eps = 0.08 | 0.03..0.20 step 0.01 | Structural fraction of the stage |
var h = 400 | 200..36000 step 100 | Orbit altitude | km
const g0 = 9.80665
const mu = 398600
const RE = 6371
out c = Isp*g0 | Effective exhaust velocity | m/s
out dv = c*ln(R) | Ideal velocity change | m/s
out prop = 100*(1 - 1/R) | Propellant share of ignition mass | %
out pay = 100*(1/R - eps/(1 - eps)*(1 - 1/R)) | Payload share of ignition mass | %
out vc = 1000*sqrt(mu/(RE + h)) | Circular orbit speed at this altitude | m/s
out T = 2*pi*sqrt((RE + h)^3/mu)/60 | Orbit period | min
plot dv, vc vs R | Velocity change against mass ratio, with the orbit speed for comparison
line orbit = 9400 | Needed to reach low orbit, with losses
try: Before you move anything, predict the mass ratio at which a 320 s engine reaches the 9400 m/s line, then check. At that mass ratio, what is the payload share, and what structural fraction would make it positive? Now set the mass ratio to 4.2 and note the payload share: square it to get the payload of a two-stage rocket. Finally, raise the altitude from 400 km to 35 800 km and explain why the orbit speed falls while the cost of getting there rises.
```

## Formulas to know

- $T = \dot m\,v_e + (p_e - p_a)A_e = \dot m\,c$ :: rocket thrust: momentum thrust plus pressure thrust, or mass flow times effective exhaust velocity
- $I_{sp} = \dfrac{T}{\dot m\,g_0} = \dfrac{c}{g_0}$ :: specific impulse in seconds, with $g_0 = 9.806\,65\ \text{m/s}^2$
- $\Delta v = c\,\ln\dfrac{m_0}{m_f}$ :: Tsiolkovsky rocket equation for a burn with no gravity or drag
- $\dfrac{m_p}{m_0} = 1 - e^{-\Delta v/c}$ :: propellant fraction needed for a given velocity change
- $\Delta v = c\,\ln\dfrac{m_0}{m_f} - g\,t_b$ :: vertical climb with gravity loss over a burn time $t_b$
- $\lambda = \dfrac{1}{R} - \dfrac{\varepsilon}{1-\varepsilon}\left(1 - \dfrac{1}{R}\right)$ :: payload fraction of a stage with mass ratio $R$ and structural fraction $\varepsilon$; multiply the fractions of successive stages
- $v_c = \sqrt{\dfrac{\mu}{r}},\quad v_\text{esc} = \sqrt{\dfrac{2\mu}{r}}$ :: circular orbit speed and escape speed at radius $r$ from the centre
- $T = 2\pi\sqrt{\dfrac{a^3}{\mu}}$ :: orbital period (Kepler's third law); for a circle $a = r$
- $E = \tfrac12 v^2 - \dfrac{\mu}{r} = -\dfrac{\mu}{2a}$ :: specific orbital energy, fixed by the semi-major axis
- $v^2 = \mu\left(\dfrac{2}{r} - \dfrac{1}{a}\right)$ :: vis-viva equation: speed at any point of any orbit
- $a_t = \dfrac{r_1 + r_2}{2},\quad t = \pi\sqrt{\dfrac{a_t^3}{\mu}}$ :: Hohmann transfer ellipse and the time it takes
- $\Delta v = 2\,v\,\sin\dfrac{\Delta i}{2}$ :: velocity change to tilt a circular orbit's plane by $\Delta i$

## Watch out

- The radius $r$ in every orbit formula is measured from the centre of the Earth. Add 6371 km to the altitude first.
- Keep the units consistent. With $\mu = 3.986 \times 10^{14}\ \text{m}^3/\text{s}^2$ the radius must be in metres. With $\mu = 398\,600\ \text{km}^3/\text{s}^2$ it must be in kilometres, and the speed comes out in km/s.
- Specific impulse in seconds is not a burn time. Multiply by $g_0$ to get the exhaust velocity before using the rocket equation.
- The rocket equation takes the natural logarithm of the mass ratio, not the ratio itself. Doubling the propellant does not double $\Delta v$.
- The mass ratio uses the whole mass at ignition and at burnout, including the payload and any upper stages, not the mass of the stage alone.
- The $\Delta v$ of successive stages add. Their payload fractions multiply.
- A rocket does not push against the air or the ground. It pushes against its own exhaust, so it works best in vacuum.
- Thrusting forwards in orbit does not simply make you go faster. It raises the far side of the orbit, and on average you end up slower. To catch something ahead of you in the same orbit, you slow down, drop lower and overtake it from below.
- Orbital speed does not depend on the mass of the satellite, but the propellant needed to reach that speed does.

## Check yourself

1. [mcq] The specific impulse of a rocket engine is a measure of
   - ( ) its thrust
   - ( ) how long it can burn
   - (x) the thrust it produces per unit weight of propellant used each second
   - ( ) the pressure in its combustion chamber
   > $I_{sp} = T/(\dot m g_0) = c/g_0$. It is the engine's fuel economy, not its size or burn time.
2. [mcq] A rocket engine gives more thrust in vacuum than at sea level, for the same propellant flow, because
   - ( ) the exhaust has nothing to slow it down behind the rocket
   - (x) the ambient pressure that opposed the exit pressure in the term $(p_e - p_a)A_e$ has gone
   - ( ) the propellant burns hotter without air
   - ( ) gravity is weaker
   > The momentum thrust is unchanged. The pressure thrust rises by $p_aA_e$.
3. [mcq] A stage has a mass ratio of 3. Redesigning it to a mass ratio of 9 with the same engine would
   - ( ) triple its $\Delta v$
   - (x) double its $\Delta v$
   - ( ) raise its $\Delta v$ by a factor of 9
   - ( ) leave its $\Delta v$ unchanged
   > $\ln 9 = 2\ln 3$. The velocity change goes with the logarithm of the mass ratio.
4. [mcq] The main reason launchers are built in stages is that
   - ( ) upper stages can use smaller engines
   - ( ) it shortens the burn time
   - (x) dropping empty tanks and engines means later propellant does not have to accelerate them
   - ( ) a single stage cannot carry enough oxygen
   > The dead mass of a single stage arrives in orbit with the payload. With realistic structural fractions it uses up the whole allowance.
5. [mcq] Compared with a satellite in a low circular orbit, a satellite in a higher circular orbit has
   - ( ) a higher speed and a longer period
   - ( ) a higher speed and a shorter period
   - (x) a lower speed and a longer period
   - ( ) the same speed, because speed does not depend on mass
   > $v_c = \sqrt{\mu/r}$ falls with radius and $T = 2\pi\sqrt{r^3/\mu}$ rises.
6. [mcq] Astronauts float inside the space station because
   - ( ) there is no gravity at 400 km
   - ( ) the station is beyond the atmosphere
   - (x) they and the station are in free fall together
   - ( ) the Earth's and the Moon's gravity cancel there
   > Gravity at 400 km is 89% of its surface value. Nothing presses the crew against the station, so they feel no weight.
7. [mcq] On an elliptical orbit round the Earth, the satellite moves fastest
   - ( ) at apogee
   - (x) at perigee
   - ( ) half way between perigee and apogee
   - ( ) nowhere: the speed is constant
   > Vis-viva: $v^2 = \mu(2/r - 1/a)$ is largest where $r$ is smallest. Angular momentum says the same: $r_pv_p = r_av_a$.
8. [mcq] In a Hohmann transfer from a low circular orbit to a higher one
   - ( ) the first burn is forwards and the second is backwards
   - ( ) both burns are backwards
   - (x) both burns are forwards, and the final speed is lower than the starting speed
   - ( ) both burns are forwards, and the final speed is higher than the starting speed
   > Each burn adds energy. The energy goes into height: the circular speed of the higher orbit is lower.
9. [num] An engine produces a thrust of 30 kN while burning 10 kg/s of propellant. Find its specific impulse.
   = 306 ± 2 s | calc: 30000/(10*9.80665)
   > $I_{sp} = T/(\dot m g_0) = 30\,000/98.07 = 306\ \text{s}$.
10. [num] A hydrogen engine has a vacuum specific impulse of 450 s. Find its effective exhaust velocity.
   = 4413 ± 10 m/s | calc: 450*9.80665
   > $c = I_{sp}g_0 = 450 \times 9.807 = 4413\ \text{m/s}$.
11. [num] A small engine expels 0.50 kg/s of gas at 2000 m/s. The pressure at the exit plane is 20 kPa above ambient and the exit area is $0.010\ \text{m}^2$. Find the thrust.
   = 1200 ± 10 N | calc: 0.5*2000+20000*0.01
   > Momentum thrust $1000\ \text{N}$ plus pressure thrust $20\,000 \times 0.010 = 200\ \text{N}$.
12. [num] A stage has an effective exhaust velocity of 2500 m/s and a mass ratio of 4. Find its ideal velocity change.
   = 3466 ± 10 m/s | calc: 2500*ln(4)
   > $\Delta v = c\ln R = 2500 \times 1.386 = 3466\ \text{m/s}$.
13. [num] What fraction of a spacecraft's initial mass must be propellant for a velocity change of 3000 m/s with an effective exhaust velocity of 3200 m/s?
   = 0.608 ± 0.005 | calc: 1-exp(-3000/3200)
   > $m_p/m_0 = 1 - e^{-\Delta v/c} = 1 - e^{-0.9375} = 0.608$.
14. [num] Find the speed of a satellite in a circular orbit at an altitude of 800 km. Use $\mu = 3.986 \times 10^{14}\ \text{m}^3/\text{s}^2$ and $R_E = 6371\ \text{km}$.
   = 7456 ± 15 m/s | calc: sqrt(3.986e14/7.171e6)
   > $r = 7171\ \text{km}$, and $v_c = \sqrt{\mu/r} = 7456\ \text{m/s}$.
15. [num] Find the period, in minutes, of the orbit in the previous question.
   = 100.7 ± 0.5 min | calc: 2*pi*sqrt(7.171e6^3/3.986e14)/60
   > $T = 2\pi\sqrt{r^3/\mu} = 6043\ \text{s} = 100.7\ \text{min}$.
16. [num] The Moon has $\mu = 4.90 \times 10^{12}\ \text{m}^3/\text{s}^2$ and a radius of 1737 km. Find the escape speed from its surface.
   = 2375 ± 10 m/s | calc: sqrt(2*4.90e12/1.737e6)
   > $v_\text{esc} = \sqrt{2\mu/r} = 2375\ \text{m/s}$, about a fifth of the Earth's.
17. [num] A sounding rocket climbs vertically. Its engine has $c = 2000\ \text{m/s}$, its mass ratio is 3 and its burn lasts 40 s. Ignoring drag and taking $g = 9.81\ \text{m/s}^2$, find its speed at burnout.
   = 1805 ± 10 m/s | calc: 2000*ln(3)-9.81*40
   > $\Delta v = c\ln R - gt_b = 2197 - 392 = 1805\ \text{m/s}$.
18. [num] A stage must supply a velocity change equal to 1.5 times its exhaust velocity. Its structural fraction is 0.10. Find its payload fraction.
   = 0.137 ± 0.003 | calc: exp(-1.5)-(0.1/0.9)*(1-exp(-1.5))
   > $1/R = e^{-1.5} = 0.2231$, so $\lambda = 0.2231 - 0.1111 \times 0.7769 = 0.137$.
19. [num] A satellite's orbit has its perigee at a radius of 7000 km and its apogee at a radius of 10 000 km, both from the Earth's centre. Find its speed at perigee.
   = 8185 ± 15 m/s | calc: sqrt(3.986e14*(2/7e6-1/8.5e6))
   > $a = 8500\ \text{km}$, and $v_p = \sqrt{\mu(2/r_p - 1/a)} = 8185\ \text{m/s}$.
20. [num] Find the total velocity change for a Hohmann transfer from a circular orbit of radius 7000 km to a circular orbit of radius 10 000 km.
   = 1223 ± 10 m/s | calc: sqrt(3.986e14*(2/7e6-1/8.5e6))-sqrt(3.986e14/7e6)+sqrt(3.986e14/1e7)-sqrt(3.986e14*(2/1e7-1/8.5e6))
   > First burn: $8185 - 7546 = 639\ \text{m/s}$. Second burn: $6313 - 5729 = 584\ \text{m/s}$. Total $1223\ \text{m/s}$.
21. [num] How long, in minutes, does the transfer in the previous question take?
   = 65.0 ± 0.5 min | calc: pi*sqrt(8.5e6^3/3.986e14)/60
   > Half the period of the transfer ellipse: $\pi\sqrt{a_t^3/\mu} = 3900\ \text{s} = 65.0\ \text{min}$.
22. [num] A two-stage rocket has a mass of 100 t at lift-off. Its first stage ($c = 2800\ \text{m/s}$) burns until the mass is 30 t. The empty first stage, 6 t, is dropped. The second stage ($c = 3400\ \text{m/s}$) then burns until the mass is 6 t. Find the total ideal velocity change.
   = 8085 ± 20 m/s | calc: 2800*ln(100/30)+3400*ln(24/6)
   > Stage 1: $2800\ln(100/30) = 3371\ \text{m/s}$. Stage 2 starts at 24 t: $3400\ln(24/6) = 4713\ \text{m/s}$. The sum is $8085\ \text{m/s}$.
23. [num] Navigation satellites are to orbit with a period of 43 082 s, half a sidereal day. Find the radius of the circular orbit, in kilometres.
   = 26562 ± 30 km | calc: (3.986e14*(43082/(2*pi))^2)^(1/3)/1000
   > $r = (\mu T^2/4\pi^2)^{1/3} = 2.656 \times 10^7\ \text{m}$, an altitude of about 20 200 km.
24. [num] A 2000 kg spacecraft, including propellant, must make a velocity change of 1500 m/s using an engine of specific impulse 320 s. Find the mass of propellant it burns.
   = 760 ± 5 kg | calc: 2000*(1-exp(-1500/(320*9.80665)))
   > $c = 3138\ \text{m/s}$, so $m_p = m_0(1 - e^{-\Delta v/c}) = 2000 \times 0.380 = 760\ \text{kg}$.
25. [open] Starting from conservation of momentum for a rocket in empty space, derive the Tsiolkovsky rocket equation. State your assumptions, and explain in words why the result contains a logarithm.
   > Mark scheme: rocket of mass $m$ at velocity $v$ expels mass $-\mathrm{d}m$ at velocity $v - c$; momentum before equals momentum after, $mv = (m + \mathrm{d}m)(v + \mathrm{d}v) - \mathrm{d}m\,(v - c)$; expand, cancel, neglect $\mathrm{d}m\,\mathrm{d}v$ to get $m\,\mathrm{d}v = -c\,\mathrm{d}m$; integrate from $m_0$ to $m_f$ to get $\Delta v = c\ln(m_0/m_f)$. Assumptions: no external forces (no gravity, no drag), constant effective exhaust velocity, thrust along the direction of motion. The logarithm arises because each small gain in speed costs a fixed fraction of the current mass, not a fixed amount: propellant burned early must accelerate all the propellant still on board.
26. [open] It takes about 3.7 MJ to lift one kilogram to 400 km, yet launchers supply far more energy than that. Explain, with numbers, why reaching orbit is mainly about speed and not height, and why a rocket that only went straight up to 400 km would fall back.
   > Mark scheme: circular speed at 400 km is $\sqrt{\mu/r} = 7.67\ \text{km/s}$, a kinetic energy of $\tfrac12 v^2 = 29\ \text{MJ/kg}$, about eight times the 3.7 MJ/kg of potential energy; gravity at 400 km is still 89% of surface gravity, so an object at rest there simply falls; an orbit is free fall with enough sideways speed that the surface curves away as fast as the object falls, so gravity supplies exactly the centripetal force $mv^2/r$; hence launchers pitch over early and spend most of their $\Delta v$ horizontally; credit for noting the additional gravity and drag losses of about 1.5 km/s.
27. [open] A design team proposes a single-stage launcher with hydrogen engines ($I_{sp} = 450\ \text{s}$ in vacuum) to avoid the complexity of staging. Assess the idea. Use the rocket equation and the payload-fraction formula with a $\Delta v$ of 9400 m/s, and discuss what would decide whether it could work.
   > Mark scheme: $c = 4413\ \text{m/s}$, $R = e^{9400/4413} = 8.4$, so 11.9% of lift-off mass may remain; payload fraction $\lambda = 1/R - \varepsilon/(1-\varepsilon)\,(1 - 1/R)$ is positive only if $\varepsilon$ is below about 0.119, e.g. $\varepsilon = 0.10$ gives $\lambda \approx 0.02$ and $\varepsilon = 0.08$ gives about 0.04; so it is possible on paper but marginal; practical objections: the sea-level specific impulse is well below 450 s, so the average $c$ is lower; liquid hydrogen has a very low density, so tanks are large and heavy and low structural fractions are hard to reach; engines sized for lift-off thrust are dead weight later; small growth in dry mass removes the whole payload; a two-stage design gives a comparable or better payload fraction with far more margin. A good answer reaches a reasoned conclusion.

## Key terms

- **Thrust**: the forward force on a rocket, equal to the momentum carried away by the exhaust each second plus the pressure difference across the exit plane times the exit area.
- **Effective exhaust velocity**: thrust divided by propellant mass flow, $c = T/\dot m$; it folds the pressure thrust into a single speed.
- **Specific impulse**: thrust divided by the weight flow of propellant, $I_{sp} = c/g_0$, in seconds; the measure of an engine's propellant economy.
- **Total impulse**: the integral of thrust over the burn, in newton seconds.
- **Delta-v**: the change in velocity a manoeuvre needs or a rocket can supply; the budget in which missions are planned.
- **Mass ratio**: the mass at ignition divided by the mass at burnout, $R = m_0/m_f$.
- **Rocket equation**: Tsiolkovsky's result $\Delta v = c\ln R$ for a rocket free of external forces.
- **Gravity loss**: the velocity lost to gravity while the engine burns during a climb, $g\,t_b$ for a vertical ascent.
- **Structural fraction**: the dry mass of a stage divided by its dry mass plus propellant.
- **Payload fraction**: payload mass divided by the total mass at ignition.
- **Staging**: building a rocket as several rockets in sequence and discarding each when its propellant is spent.
- **Gravitational parameter**: the product $\mu = GM$ for the body being orbited; $3.986 \times 10^{14}\ \text{m}^3/\text{s}^2$ for the Earth.
- **Circular orbit speed**: the speed $\sqrt{\mu/r}$ at which gravity supplies exactly the centripetal force at radius $r$.
- **Escape speed**: the speed $\sqrt{2\mu/r}$ at which a body has just enough energy never to return.
- **Perigee and apogee**: the points of an orbit round the Earth that are nearest to and farthest from its centre.
- **Semi-major axis**: half the long axis of an elliptical orbit; it fixes the orbit's energy and period.
- **Vis-viva equation**: $v^2 = \mu(2/r - 1/a)$, the speed at any point of an orbit.
- **Hohmann transfer**: a two-burn move between circular orbits along half an ellipse that touches both.
- **Geostationary orbit**: the circular equatorial orbit at about 35 790 km altitude whose period equals one rotation of the Earth.
