---
id: fluid-mechanics
title: Fluid mechanics: pressure, flow, pipes and pumps
stage: Energy and fluids
minutes: 130
summary: Find pressures and forces in fluids at rest, apply continuity, Bernoulli and momentum to moving fluids, and size a pipe and pump using the Reynolds number and friction factor.
real: Why halving a pipe's diameter can cost thirty times the pumping head
keywords: fluid, pressure, hydrostatic, depth, manometer, buoyancy, will it float, archimedes, hydraulics, hydraulic jack, flow rate, continuity, bernoulli, venturi, pitot tube, nozzle, jet force, momentum, viscosity, laminar, turbulent, reynolds number, pipe friction, head loss, friction factor, moody chart, pressure drop, pump sizing, pump curve, what pump do i need, how big should my pipe be, cavitation, water rocket, siphon, drain time
builds: pump, water rocket, hydraulic arm, rov, boat, hovercraft, irrigation system, water wheel, pelton turbine, hydroponics, aquarium, fountain, cooling loop, 3d printer, hydraulic press, dam
prereq: thermodynamics
---

## First look

Turn on a tap and several kinds of physics happen at once. The pressure in the main, set by a reservoir on a hill or a pump miles away, pushes water through the pipe. Friction along the pipe wall uses up some of that pressure. At the tap the water speeds up through a narrow gap and its pressure falls to atmospheric. If you put your thumb over the end, the jet goes faster and pushes back on your thumb.

Fluid mechanics explains each of those steps with a small set of conservation laws: mass, energy and momentum. In this lesson you will calculate pressures and forces in fluids at rest, including the force on a submerged window and the buoyancy of a hull. You will follow moving fluid with the continuity equation, Bernoulli's equation and the momentum equation. Then you will meet viscosity and the Reynolds number, which decide whether a flow is smooth or turbulent, and use them to find the friction loss in a pipe and to choose a pump that will deliver the flow you need.

## Fluids and pressure

A **fluid** is a substance that deforms continuously under a shear stress, however small. A solid resists shear by deforming a fixed amount. A fluid cannot: it flows for as long as the shear is applied. Liquids and gases are both fluids. A liquid has a nearly fixed volume and forms a free surface. A gas expands to fill its container.

The **density** $\rho$ is mass per unit volume. Water has $\rho = 1000\ \text{kg/m}^3$ and air at sea level about $1.2\ \text{kg/m}^3$. Liquids are almost **incompressible**: their density hardly changes with pressure. Gases can also be treated as incompressible when the flow speed is well below the speed of sound, roughly below 100 m/s in air. This lesson assumes constant density throughout.

**Pressure** $p$ is normal force per unit area, in pascals. In a fluid at rest there is no shear stress at all, and it follows that the pressure at a point is the same in every direction. It acts at right angles to any surface it touches.

Pressure can be measured from two zeros. **Absolute pressure** is measured from a perfect vacuum. **Gauge pressure** is measured from the local atmosphere, about 101 kPa at sea level:

$$p_{abs} = p_{gauge} + p_{atm}$$

For forces on structures surrounded by the atmosphere, gauge pressure is what matters, because the atmosphere pushes equally on the other side.

Because pressure in a fluid at rest is transmitted undiminished to every part of it, a small force on a small piston can balance a large force on a large one: $F_2/F_1 = A_2/A_1$. This is **Pascal's principle**, the basis of all hydraulics.

> [!real] The hydraulic brakes in a car
> Press a brake pedal with 300 N. The pedal is a lever with a ratio of about 4 to 1, so it pushes roughly 1200 N on the piston of the master cylinder. If that piston is 20 mm in diameter, the fluid pressure is $1200/(\pi \times 0.010^2) = 3.8\ \text{MPa}$. The same pressure reaches a 50 mm piston in a brake caliper at each wheel, where it produces $3.8\times10^{6} \times \pi \times 0.025^2 = 7500\ \text{N}$ of clamping force. The fluid has multiplied the force by the ratio of the areas and delivered it round corners to four wheels at once. The price is distance: the caliper piston moves only a sixth as far as the master piston.

## Hydrostatics

Consider a small column of fluid at rest, with horizontal area $A$ and height $dz$, where $z$ is measured upwards. The pressure on its lower face is $p$ and on its upper face $p + dp$. Its weight is $\rho gA\,dz$. Vertical equilibrium gives $pA - (p + dp)A - \rho gA\,dz = 0$, so

$$\frac{dp}{dz} = -\rho g$$

Pressure falls as you go up and rises as you go down. For constant density, integrating downwards from a free surface where the gauge pressure is zero gives the pressure at depth $h$:

$$p = \rho gh$$

Three consequences follow. Pressure depends on depth only, not on the shape of the container or the amount of fluid above. Pressure is the same at all points at the same level in a connected body of the same fluid at rest. And a difference in liquid level measures a pressure difference: a **manometer** is a U-tube in which a pressure difference $\Delta p$ supports a column of height $\Delta h = \Delta p/(\rho g)$. In water, each 10 m of depth adds about one atmosphere.

> [!real] Eleven kilometres down
> On 23 January 1960 Jacques Piccard and Don Walsh took the bathyscaphe Trieste to the floor of the Challenger Deep in the Pacific, about 10 900 m below the surface. With sea water at about $1025\ \text{kg/m}^3$, the pressure there is $\rho gh = 1025 \times 9.81 \times 10\,900 \approx 110\ \text{MPa}$, nearly 1100 atmospheres, or the weight of eleven tonnes on every square centimetre. The crew sat inside a steel sphere with walls about 13 cm thick. A sphere was chosen because it carries external pressure as uniform compression in its wall, with no bending.

### Force on a submerged surface

The pressure on a flat surface under water grows with depth, so the total force is an integral. Take a vertical plane surface, and measure $y$ downwards from the free surface. On a strip of area $dA$ at depth $y$ the force is $\rho gy\,dA$. The total is

$$F = \rho g\int y\,dA = \rho g\,y_c A$$

since $\int y\,dA = y_cA$ defines the depth $y_c$ of the centroid of the area. In words: the force equals the pressure at the centroid times the area.

The force does not act *at* the centroid, because the pressure is larger lower down. Its line of action passes through the **centre of pressure**, at depth $y_{cp}$, found by matching moments about the surface line:

$$F\,y_{cp} = \rho g\int y^2\,dA$$

The integral is the second moment of area about the surface line, which by the parallel-axis theorem is $I_{xc} + y_c^2A$, where $I_{xc}$ is the second moment about the horizontal axis through the centroid. Dividing by $F = \rho gy_cA$:

$$y_{cp} = y_c + \frac{I_{xc}}{y_cA}$$

The centre of pressure is always below the centroid. For a rectangle of width $b$ and height $d$, $I_{xc} = bd^3/12$. For a rectangle whose top edge is at the surface, $y_{cp}$ is two thirds of the way down.

```figure
caption: Pressure on a submerged window grows with depth, so the resultant force acts through the centre of pressure, a little below the centroid of the window.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="60" y="60" width="340" height="260" fill="#2f6b54" opacity="0.45"/>
  <line x1="60" y1="60" x2="400" y2="60" stroke="#eef3e2" stroke-width="2"/>
  <line x1="60" y1="320" x2="412" y2="320" stroke="#a9bfb2" stroke-width="3"/>
  <rect x="400" y="40" width="12" height="280" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="398" y="210" width="16" height="80" fill="#e4eeb2"/>
  <line x1="400" y1="60" x2="296" y2="320" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="340" y1="210" x2="392" y2="210" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="332" y1="230" x2="392" y2="230" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="324" y1="250" x2="392" y2="250" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="316" y1="270" x2="392" y2="270" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="308" y1="290" x2="392" y2="290" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="150" y1="253" x2="290" y2="253" stroke="#e4eeb2" stroke-width="5" marker-end="url(#l)"/>
  <text x="210" y="238" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">F = 17.9 kN</text>
  <text x="120" y="50" fill="#eef3e2" font-size="14">free surface</text>
  <text x="300" y="150" fill="#f0a173" font-size="14" text-anchor="end">pressure = ρ g h</text>
  <line x1="470" y1="60" x2="470" y2="210" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="462" y1="60" x2="478" y2="60" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="462" y1="210" x2="478" y2="210" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="462" y1="290" x2="478" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="470" y1="210" x2="470" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <text x="486" y="140" fill="#a9bfb2" font-size="14">1.5 m</text>
  <text x="486" y="300" fill="#a9bfb2" font-size="14">window, 0.8 m high</text>
  <line x1="418" y1="250" x2="440" y2="236" stroke="#eef3e2" stroke-width="2"/>
  <text x="486" y="236" fill="#eef3e2" font-size="14">centroid at 1.90 m</text>
  <line x1="418" y1="253" x2="440" y2="262" stroke="#e4eeb2" stroke-width="2"/>
  <text x="486" y="266" fill="#e4eeb2" font-size="14" font-weight="600">centre of pressure at 1.93 m</text>
</svg>
```

### Worked example: the window of a large aquarium

A flat viewing window in the vertical wall of an aquarium is 1.2 m wide and 0.8 m high. Its top edge is 1.5 m below the water surface. Find the force of the water on the window and the depth at which it acts.

**Centroid.** The centroid of the window is at depth $y_c = 1.5 + 0.4 = 1.9\ \text{m}$, and its area is $A = 1.2 \times 0.8 = 0.96\ \text{m}^2$.

**Force.** The gauge pressure at the centroid is $\rho gy_c = 1000 \times 9.81 \times 1.9 = 18\,640\ \text{Pa}$.

$$F = \rho gy_cA = 18\,640 \times 0.96 = 17\,900\ \text{N}$$

That is 17.9 kN, the weight of about 1.8 tonnes, on a window smaller than a door.

**Centre of pressure.** $I_{xc} = bd^3/12 = 1.2 \times 0.8^3/12 = 0.0512\ \text{m}^4$.

$$y_{cp} = 1.9 + \frac{0.0512}{1.9 \times 0.96} = 1.9 + 0.028 = 1.928\ \text{m}$$

The force acts 28 mm below the centre of the window. Atmospheric pressure acts on both the water surface and the dry side of the glass, so it cancels, which is why gauge pressure was used. The deeper a surface is compared with its own height, the closer the centre of pressure comes to the centroid.

### Buoyancy

A body immersed in a fluid feels a larger pressure on its underside than on its top. The net upward force is the **buoyancy** force. To find it, imagine the body replaced by fluid of the same shape. That parcel of fluid would be in equilibrium, so the surrounding fluid must push up on it with a force equal to its weight. The surrounding fluid cannot tell the difference, so it pushes on the body with the same force. This is **Archimedes' principle**:

$$F_B = \rho_{fluid}\,g\,V_{displaced}$$

acting upwards through the centroid of the displaced volume, the **centre of buoyancy**. A floating body sinks until the weight of fluid it displaces equals its own weight.

### Worked example: a raft on barrels

A raft is built from four sealed 200 litre barrels, each of mass 15 kg, and a platform of mass 40 kg. How much load can it carry in fresh water with the barrels half submerged?

**Displaced volume.** Four barrels half under water displace $4 \times 0.200 \times 0.5 = 0.40\ \text{m}^3$.

**Buoyancy.** This supports a total mass of $\rho V = 1000 \times 0.40 = 400\ \text{kg}$.

**Load.** The raft itself has mass $4 \times 15 + 40 = 100\ \text{kg}$, leaving 300 kg for the load.

With the barrels fully submerged the raft could carry 700 kg, but it would have no reserve at all. Keeping half the buoyancy in hand is a common rule for small craft. Whether the raft stays upright is a separate question about where the centre of buoyancy moves as it tilts.

## Continuity: conservation of mass

Now let the fluid move. A **streamline** is a line that is everywhere parallel to the velocity. In **steady flow** the pattern of streamlines does not change with time, and fluid does not cross them, so a bundle of streamlines behaves like a pipe with invisible walls.

In steady flow, mass cannot build up between two cross-sections, so the mass flow rate $\dot{m}$ is the same at both:

$$\dot{m} = \rho_1A_1V_1 = \rho_2A_2V_2$$

where $V$ is the mean velocity over the area $A$. For an incompressible fluid the density cancels and the **volume flow rate** $Q$ is conserved:

$$Q = A_1V_1 = A_2V_2$$

Where the passage narrows, the fluid speeds up. Halve the diameter of a pipe and the area falls to a quarter, so the velocity is four times as large. Flow rate is measured in m³/s, and $1\ \text{L/s} = 10^{-3}\ \text{m}^3\text{/s}$.

## Bernoulli's equation: conservation of energy

Follow a small element of fluid along a streamline. Let it have cross-sectional area $dA$ and length $ds$, and let the streamline rise at an angle such that the height changes by $dz$ over the length $ds$. Assume there is no friction. The forces along the streamline are the pressure difference between the two ends, $-dp\,dA$, and the component of weight, $-\rho g\,dA\,ds\,(dz/ds)$. In steady flow the acceleration along the streamline is $V\,dV/ds$, the same chain-rule result used in [[mechanical/dynamics]]. Newton's second law gives

$$-dp\,dA - \rho g\,dA\,dz = (\rho\,dA\,ds)\,V\frac{dV}{ds}$$

Divide by $\rho\,dA$:

$$\frac{dp}{\rho} + V\,dV + g\,dz = 0$$

For constant density this integrates to **Bernoulli's equation**:

$$p + \tfrac12\rho V^2 + \rho gz = \text{constant along a streamline}$$

Each term is an energy per unit volume: pressure energy, kinetic energy and potential energy. Dividing by $\rho g$ expresses each as a height of fluid, called a **head**:

$$\frac{p}{\rho g} + \frac{V^2}{2g} + z = H$$

The three terms are the pressure head, velocity head and elevation head, and $H$ is the total head. Engineers who work with pumps and pipes think in metres of head, because it is independent of the fluid's density.

The derivation shows exactly when the equation applies: steady flow, constant density, no friction, along one streamline, and no pump or turbine between the two points. It is a statement that mechanical energy is conserved. It fails wherever viscosity dissipates energy, which includes long pipes, sudden expansions and wakes.

> [!key] Fast means low pressure, on the same streamline
> Where a flow speeds up at constant height, its pressure must fall, because the pressure difference is what accelerates it. The pressure is not low *because* the fluid is fast. The fluid is fast because it moved from high pressure towards low pressure.

Three classic results come straight from the equation.

- **Torricelli's theorem.** For a tank with a free surface at height $h$ above a small outlet, both at atmospheric pressure, with the surface nearly at rest: $\rho gh = \tfrac12\rho V^2$, so $V = \sqrt{2gh}$. The jet leaves at the speed of an object that has fallen through $h$.
- **Stagnation pressure.** A streamline that ends on the nose of an obstacle is brought to rest there. The pressure rises to $p_0 = p + \tfrac12\rho V^2$. A **Pitot tube** measures $p_0$, and with a separate static tapping gives the speed: $V = \sqrt{2(p_0 - p)/\rho}$. This is how aircraft measure airspeed, as described in [[aerospace/atmosphere]].
- **The Venturi meter.** A smooth contraction speeds the flow up and lowers its pressure. The pressure drop measures the flow rate.

```figure
caption: A Venturi meter. The same flow rate passes every section, so the fluid is four times faster in the throat and its pressure is lower there, as the liquid levels in the two tappings show.
<svg viewBox="0 0 720 320">
  <path d="M60 130 L240 130 L330 160 L390 160 L560 130 L660 130" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
  <path d="M60 250 L240 250 L330 220 L390 220 L560 250 L660 250" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
  <path class="flow" d="M60 160 L240 160 C290 160 300 175 330 175 L390 175 C450 175 500 160 560 160 L660 160" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M60 190 L660 190" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M60 220 L240 220 C290 220 300 205 330 205 L390 205 C450 205 500 220 560 220 L660 220" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M142 130 L142 30 M158 130 L158 30" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <rect x="143" y="50" width="14" height="80" fill="#4f9a6e"/>
  <path d="M352 160 L352 30 M368 160 L368 30" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <rect x="353" y="120" width="14" height="40" fill="#4f9a6e"/>
  <line x1="170" y1="50" x2="344" y2="50" stroke="#f0a173" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="300" y1="54" x2="300" y2="116" stroke="#f0a173" stroke-width="2"/>
  <line x1="292" y1="120" x2="344" y2="120" stroke="#f0a173" stroke-width="2"/>
  <text x="288" y="92" fill="#f0a173" font-size="14" text-anchor="end">Δp / ρg</text>
  <text x="130" y="44" fill="#eef3e2" font-size="14" text-anchor="end">high pressure</text>
  <text x="380" y="44" fill="#eef3e2" font-size="14">low pressure</text>
  <text x="150" y="282" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">V1 = 2 m/s</text>
  <text x="360" y="282" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">V2 = 8 m/s</text>
  <text x="150" y="304" fill="#a9bfb2" font-size="14" text-anchor="middle">50 mm bore</text>
  <text x="360" y="304" fill="#a9bfb2" font-size="14" text-anchor="middle">25 mm throat</text>
  <text x="600" y="282" fill="#a9bfb2" font-size="14" text-anchor="middle">pressure recovers</text>
</svg>
```

### Worked example: measuring flow with a Venturi

Water flows through a horizontal Venturi meter with a 50 mm inlet and a 25 mm throat. The pressure at the throat is 30 kPa below the pressure at the inlet. Find the flow rate, neglecting friction.

**Continuity.** $A_1 = \pi(0.025)^2 = 1.963\times10^{-3}\ \text{m}^2$ and $A_2 = \pi(0.0125)^2 = 4.909\times10^{-4}\ \text{m}^2$, so $V_1 = V_2(A_2/A_1) = V_2/4$.

**Bernoulli** at the same height:

$$p_1 - p_2 = \tfrac12\rho(V_2^2 - V_1^2) = \tfrac12\rho V_2^2\left[1 - \left(\frac{A_2}{A_1}\right)^2\right]$$

$$V_2 = \sqrt{\frac{2 \times 30\,000}{1000 \times (1 - 0.0625)}} = \sqrt{64} = 8.0\ \text{m/s}$$

**Flow rate.** $Q = A_2V_2 = 4.909\times10^{-4} \times 8.0 = 3.93\times10^{-3}\ \text{m}^3\text{/s}$, or 3.93 L/s. The inlet velocity is 2.0 m/s.

A real meter reads a few percent low because of friction, which is allowed for with a discharge coefficient of about 0.98. A sharp-edged orifice plate does the same job more cheaply but wastes far more pressure, because the flow separates downstream and the kinetic energy is never recovered.

### Worked example: how long does a tank take to drain?

A cylindrical tank 0.60 m in diameter holds water 1.2 m deep. A 15 mm hole is opened in its base. The jet contracts as it leaves a sharp-edged hole, which is allowed for with a discharge coefficient $C_d = 0.62$. Find the initial flow rate and the time to empty the tank.

**Initial flow.** $V = \sqrt{2gh} = \sqrt{2 \times 9.81 \times 1.2} = 4.85\ \text{m/s}$. The hole has area $A_o = \pi(0.0075)^2 = 1.767\times10^{-4}\ \text{m}^2$.

$$Q = C_dA_oV = 0.62 \times 1.767\times10^{-4} \times 4.85 = 5.32\times10^{-4}\ \text{m}^3\text{/s}$$

**Draining.** The flow slows as the level falls, so we must integrate. The tank has area $A_t = \pi(0.30)^2 = 0.2827\ \text{m}^2$. Continuity between the surface and the hole, with $h$ the depth at time $t$:

$$-A_t\frac{dh}{dt} = C_dA_o\sqrt{2gh}$$

Separate the variables and integrate from $h_0$ to zero:

$$\int_0^{t}dt = -\frac{A_t}{C_dA_o\sqrt{2g}}\int_{h_0}^{0}h^{-1/2}\,dh \quad\Rightarrow\quad t = \frac{A_t}{C_dA_o}\sqrt{\frac{2h_0}{g}}$$

$$t = \frac{0.2827}{0.62 \times 1.767\times10^{-4}}\sqrt{\frac{2 \times 1.2}{9.81}} = 2581 \times 0.4946 = 1276\ \text{s}$$

About 21 minutes. At the initial flow rate the tank would have emptied in 638 s. The true time is exactly twice that, because the average outflow speed over the draining is half the initial speed. Treating the flow as steady at each instant is an approximation, but a very good one when the hole is small compared with the tank.

## The momentum equation: forces from moving fluid

Bernoulli's equation says nothing about the force a flow exerts on a pipe bend, a nozzle or a turbine blade. For that we need Newton's second law applied to a control volume. In steady flow, the net force on the fluid inside the control volume equals the rate at which momentum leaves minus the rate at which it enters:

$$\sum\mathbf{F} = \dot{m}(\mathbf{V}_{out} - \mathbf{V}_{in})$$

This is a vector equation. $\sum\mathbf{F}$ includes pressure forces on the inlet and outlet sections, the weight of the fluid, and the force from the walls. The force of the fluid *on* the walls is equal and opposite to the last of these. The equation holds whatever happens inside the control volume, friction and turbulence included, which makes it useful where Bernoulli fails.

A jet of area $A$ and speed $V$ that strikes a flat plate at right angles and spreads out sideways loses all its forward momentum. The plate must supply a force $\dot{m}V = \rho AV^2$. If the jet is turned back on itself, its momentum changes by nearly $2\dot{m}V$ and the force nearly doubles.

### Worked example: a jet on a plate and on a Pelton bucket

A water jet 30 mm in diameter moves at 20 m/s. (a) Find the force on a fixed flat plate normal to the jet. (b) Find the force on a fixed curved bucket that turns the jet through $165^\circ$. (c) The bucket is one of many on the rim of a wheel, moving in the direction of the jet at speed $u$. Find the speed that gives the most power, and the efficiency there.

**Jet.** $A = \pi(0.015)^2 = 7.07\times10^{-4}\ \text{m}^2$ and $\dot{m} = \rho AV = 1000 \times 7.07\times10^{-4} \times 20 = 14.1\ \text{kg/s}$.

**(a) Flat plate.** The jet's velocity along its original direction goes from 20 m/s to zero:

$$F = \dot{m}V = 14.1 \times 20 = 283\ \text{N}$$

**(b) Fixed bucket.** With no friction the water leaves at the same speed, 20 m/s, but turned through $165^\circ$, so its velocity component along the original direction is $-20\cos 15^\circ$. The change is $20(1 + \cos 15^\circ)$:

$$F = \dot{m}V(1 + \cos 15^\circ) = 283 \times 1.966 = 556\ \text{N}$$

**(c) Moving buckets.** Relative to a bucket moving at $u$, the water arrives at $V - u$ and leaves at the same relative speed, turned through $165^\circ$. With many buckets on a wheel, all of the jet's mass flow is intercepted, so

$$F = \dot{m}(V - u)(1 + \cos 15^\circ) \qquad P = Fu = \dot{m}(1 + \cos 15^\circ)(V - u)u$$

The product $(V - u)u$ is greatest when $u = V/2$. Then

$$P_{max} = 14.1 \times 1.966 \times 10 \times 10 = 2780\ \text{W}$$

The jet carries kinetic energy at the rate $\tfrac12\dot{m}V^2 = \tfrac12 \times 14.1 \times 400 = 2830\ \text{W}$, so the ideal efficiency is $2780/2830 = 98$ percent. At $u = V/2$ the water leaves the bucket with almost no velocity relative to the ground: it has given up nearly all its kinetic energy.

> [!real] The Pelton wheel
> In the 1870s Lester Pelton, working in the gold-mining country of California, improved the water wheels used to drive mine machinery by splitting each bucket into two cups with a ridge between them. The jet strikes the ridge, divides, and is turned back through almost $180^\circ$ by each cup, clear of the incoming jet. The buckets run at close to half the jet speed, exactly as the momentum analysis says they should. Modern Pelton turbines, fed through nozzles from reservoirs hundreds of metres above, convert more than 90 percent of the water's energy to shaft power. See [[energy/wind-hydro]].

## Viscosity and the Reynolds number

Real fluids resist shearing. Picture fluid between a fixed plate and a parallel plate moving at speed $U$ a distance $h$ away. The fluid sticks to each plate (the **no-slip condition**), so its velocity varies from zero to $U$ across the gap. Dragging the top plate needs a shear stress proportional to the velocity gradient:

$$\tau = \mu\frac{du}{dy}$$

The constant $\mu$ is the **dynamic viscosity**, in Pa s. Fluids that obey this law are called Newtonian. The ratio $\nu = \mu/\rho$ is the **kinematic viscosity**, in m²/s.

| Fluid at about $20^\circ\text{C}$ | $\mu$ (Pa s) | $\nu$ (m²/s) |
|---|---|---|
| Air | $1.8\times10^{-5}$ | $1.5\times10^{-5}$ |
| Water | $1.0\times10^{-3}$ | $1.0\times10^{-6}$ |
| Engine oil | about 0.1 to 0.3 | about $10^{-4}$ |
| Honey | about 10 | about $10^{-2}$ |

Viscosity falls steeply with temperature in liquids, which is why a cold engine is hard to turn.

Whether viscosity matters in a particular flow depends on how viscous forces compare with the inertia of the fluid. Their ratio is the **Reynolds number**:

$$Re = \frac{\rho VD}{\mu} = \frac{VD}{\nu}$$

where $D$ is a characteristic length, the diameter for a pipe. It has no units. It is the single most important number in fluid mechanics, because flows with the same shape and the same Reynolds number behave in the same way, whatever the fluid, size or speed. That is what makes model testing possible, as explained in [[foundations/units]].

In a pipe the Reynolds number decides the character of the flow.

- **Laminar flow**, for $Re$ below about 2300. The fluid moves in smooth layers. Viscosity damps out any disturbance. The velocity profile is a parabola, with the maximum on the axis equal to twice the mean.
- **Turbulent flow**, for $Re$ above about 4000. The motion is unsteady and full of eddies that mix fast fluid from the centre with slow fluid near the wall. The profile is much flatter, with a thin layer of steep velocity gradient at the wall, so wall friction is much higher.
- **Transition**, in between, where the flow may switch back and forth.

```figure
caption: Velocity profiles in a pipe at the same mean velocity. Laminar flow is a parabola peaking at twice the mean. Turbulent mixing flattens the profile and steepens the gradient at the wall.
<svg viewBox="0 0 720 320">
  <defs>
    <marker id="l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="200" y="34" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Laminar, Re below 2300</text>
  <line x1="60" y1="70" x2="340" y2="70" stroke="#eef3e2" stroke-width="4"/>
  <line x1="60" y1="230" x2="340" y2="230" stroke="#eef3e2" stroke-width="4"/>
  <line x1="100" y1="72" x2="100" y2="228" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M100 72 Q460 150 100 228" fill="none" stroke="#e4eeb2" stroke-width="3"/>
  <line x1="100" y1="90" x2="133" y2="90" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="100" y1="120" x2="198" y2="120" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="100" y1="150" x2="272" y2="150" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="100" y1="180" x2="198" y2="180" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="100" y1="210" x2="133" y2="210" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <text x="200" y="262" fill="#a9bfb2" font-size="14" text-anchor="middle">maximum = 2 × mean</text>
  <text x="200" y="284" fill="#a9bfb2" font-size="14" text-anchor="middle">friction factor = 64 / Re</text>
  <text x="540" y="34" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Turbulent, Re above 4000</text>
  <line x1="400" y1="70" x2="680" y2="70" stroke="#eef3e2" stroke-width="4"/>
  <line x1="400" y1="230" x2="680" y2="230" stroke="#eef3e2" stroke-width="4"/>
  <line x1="440" y1="72" x2="440" y2="228" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M440 72 L505 74 L514 77 L522 82 L530 92 L543 120 L550 150 L543 180 L530 208 L522 218 L514 223 L505 226 L440 228" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <line x1="440" y1="90" x2="520" y2="90" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="440" y1="120" x2="535" y2="120" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="440" y1="150" x2="542" y2="150" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="440" y1="180" x2="535" y2="180" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <line x1="440" y1="210" x2="520" y2="210" stroke="#e4eeb2" stroke-width="3" marker-end="url(#l)"/>
  <text x="540" y="262" fill="#a9bfb2" font-size="14" text-anchor="middle">maximum ≈ 1.2 × mean</text>
  <text x="540" y="284" fill="#a9bfb2" font-size="14" text-anchor="middle">friction depends on Re and roughness</text>
</svg>
```

> [!real] Reynolds and his streak of dye
> In 1883 Osborne Reynolds, professor of engineering in Manchester, ran water through a glass pipe from a still tank and injected a thin filament of dye at the entrance. At low speeds the filament ran straight down the pipe as a clean line. As he raised the speed, a point came where the line suddenly broke up and the colour filled the whole pipe. By repeating the experiment with different pipe diameters and with water at different temperatures, he showed that the change always happened at about the same value of $\rho VD/\mu$. The number has carried his name ever since.

Most flows of water and air at engineering sizes are turbulent. Water at only 0.5 m/s in a 20 mm pipe has $Re = 0.5 \times 0.020/10^{-6} = 10\,000$. Laminar flow belongs to small passages, slow speeds and viscous fluids: oil films in bearings, blood in capillaries, molten plastic in a printer nozzle.

## Friction in pipes

In a long straight pipe of constant diameter, continuity keeps the velocity constant, so Bernoulli's equation would predict no change of pressure. In reality the pressure falls steadily along the pipe, because wall friction turns mechanical energy into heat. The drop is expressed as a **head loss** $h_f$, and found from the **Darcy-Weisbach equation**:

$$h_f = f\,\frac{L}{D}\,\frac{V^2}{2g} \qquad\text{equivalently}\qquad \Delta p = f\,\frac{L}{D}\,\tfrac12\rho V^2$$

Here $L$ is the pipe length, $D$ its inside diameter, and $f$ the dimensionless **friction factor**. The form makes sense: the loss is proportional to the velocity head, and to the number of diameters the fluid has to travel.

Everything now depends on $f$.

- **Laminar flow:** $f = 64/Re$ exactly, whatever the roughness of the wall. This is derived in *Going deeper*.
- **Turbulent flow:** $f$ depends on the Reynolds number and on the **relative roughness** $\varepsilon/D$, where $\varepsilon$ is the typical height of the bumps on the wall. The measured values are plotted on the **Moody chart** and fitted by the Colebrook equation, which has to be solved by iteration. A direct formula that agrees with it to within about 2 percent is the **Haaland equation**:

$$\frac{1}{\sqrt{f}} = -1.8\log_{10}\left[\left(\frac{\varepsilon/D}{3.7}\right)^{1.11} + \frac{6.9}{Re}\right]$$

| Pipe material | Roughness $\varepsilon$ (mm) |
|---|---|
| Drawn tubing, plastic | 0.0015 |
| Commercial steel | 0.045 |
| Galvanised iron | 0.15 |
| Cast iron | 0.26 |
| Concrete | 0.3 to 3 |

Turbulent friction factors mostly lie between 0.015 and 0.04. If you need a first estimate before doing anything else, 0.02 is rarely far wrong.

Bends, valves, tees, entrances and exits cause extra **minor losses**, each expressed as a multiple of the velocity head:

$$h_m = K\frac{V^2}{2g}$$

Typical loss coefficients are $K \approx 0.5$ for a sharp pipe entrance, 1.0 for an exit into a tank, 0.3 to 0.9 for a $90^\circ$ elbow, about 0.2 for a fully open gate valve and about 10 for a fully open globe valve. In a short, twisty system the "minor" losses can exceed the pipe friction.

### Worked example: head loss in a plastic pipe

Water at $20^\circ\text{C}$ ($\nu = 1.0\times10^{-6}\ \text{m}^2\text{/s}$) flows at 0.60 L/s through 40 m of plastic pipe with an inside diameter of 25 mm. (a) Find the head loss and pressure drop. (b) What happens if the flow is doubled? (c) What if a 32 mm pipe is used for the original flow?

**(a) Velocity and Reynolds number.** $A = \pi(0.0125)^2 = 4.909\times10^{-4}\ \text{m}^2$.

$$V = \frac{0.60\times10^{-3}}{4.909\times10^{-4}} = 1.22\ \text{m/s} \qquad Re = \frac{1.22 \times 0.025}{1.0\times10^{-6}} = 30\,600$$

The flow is turbulent. The relative roughness is $\varepsilon/D = 0.0015/25 = 0.00006$.

**Friction factor** from Haaland:

$$\frac{1}{\sqrt{f}} = -1.8\log_{10}\left[\left(\frac{0.00006}{3.7}\right)^{1.11} + \frac{6.9}{30\,600}\right] = 6.547 \quad\Rightarrow\quad f = 0.0233$$

**Head loss.** The velocity head is $V^2/2g = 1.22^2/19.62 = 0.0761\ \text{m}$.

$$h_f = 0.0233 \times \frac{40}{0.025} \times 0.0761 = 2.84\ \text{m} \qquad \Delta p = \rho gh_f = 27.9\ \text{kPa}$$

**(b) Double the flow.** Now $V = 2.44\ \text{m/s}$ and $Re = 61\,100$, giving $f = 0.0200$. The head loss is $0.0200 \times 1600 \times 0.3046 = 9.74\ \text{m}$. Doubling the flow multiplied the loss by 3.4: nearly the factor of four from $V^2$, softened slightly by the fall in $f$.

**(c) A 32 mm pipe.** $V = 0.746\ \text{m/s}$, $Re = 23\,900$, $f = 0.0247$, and

$$h_f = 0.0247 \times \frac{40}{0.032} \times \frac{0.746^2}{19.62} = 0.88\ \text{m}$$

Increasing the diameter by 28 percent cut the loss to less than a third. For a fixed flow rate, $V$ goes as $1/D^2$, so $h_f$ goes as $1/D^5$ if $f$ is constant. Pipe diameter is by far the most powerful variable a designer controls.

## Sizing a pump

Add a pump and friction to Bernoulli's equation and it becomes the **energy equation** between any two points 1 and 2 in a pipe system:

$$\frac{p_1}{\rho g} + \frac{V_1^2}{2g} + z_1 + h_p = \frac{p_2}{\rho g} + \frac{V_2^2}{2g} + z_2 + h_L$$

Here $h_p$ is the **pump head**, the mechanical energy the pump adds to each unit weight of fluid, and $h_L = \sum h_f + \sum h_m$ is the total head lost. It is the steady-flow energy equation of [[mechanical/thermodynamics]] written for an incompressible fluid, with the heating due to friction collected into $h_L$.

Choose points 1 and 2 on the free surfaces of the supply and delivery tanks, where the pressures are atmospheric and the velocities negligible. Then

$$h_p = (z_2 - z_1) + h_L$$

The pump must supply the **static lift** plus the losses. Since the losses grow roughly as $Q^2$, this is a rising curve of required head against flow rate: the **system curve**.

A pump, for its part, cannot deliver any head at any flow. A centrifugal pump running at a fixed speed has a **pump curve**, supplied by the maker, on which the head falls as the flow increases. The pump and the system must agree, so the flow settles at the **operating point** where the two curves cross.

The power the pump gives to the fluid, and the power needed to drive it, are

$$P_{fluid} = \rho gQh_p \qquad P_{shaft} = \frac{\rho gQh_p}{\eta}$$

where $\eta$ is the pump efficiency, typically 50 to 85 percent and highest near the middle of the pump's range.

One more check is essential. On the suction side of a pump the pressure falls below atmospheric. If the absolute pressure anywhere drops to the vapour pressure of the liquid, the liquid boils locally and forms bubbles, which collapse violently when they reach a region of higher pressure. This is **cavitation**. It sounds like gravel passing through the pump, cuts the performance and erodes the impeller. To avoid it, keep the pump low, the suction pipe short and wide, and the liquid cool. Pump makers quote a required net positive suction head for this purpose.

```figure
caption: The system curve and pump curve of the worked example. The flow settles where they cross: 2.3 L/s at 19 m of head, a little more than the 2.0 L/s that was asked for.
<svg viewBox="0 0 720 380">
  <line x1="100" y1="320" x2="660" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="320" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="380" y="368" fill="#a9bfb2" font-size="15" text-anchor="middle">Flow rate (L/s)</text>
  <text x="40" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 180)">Head (m)</text>
  <text x="100" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="250" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="400" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="550" y="342" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <line x1="250" y1="320" x2="250" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="400" y1="320" x2="400" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="550" y1="320" x2="550" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="88" y="245" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="88" y="165" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="88" y="85" fill="#a9bfb2" font-size="13" text-anchor="end">30</text>
  <line x1="94" y1="240" x2="100" y2="240" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="160" x2="100" y2="160" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="94" y1="80" x2="100" y2="80" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="224" x2="640" y2="224" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M100 224 L137.5 223.3 L175 221.3 L212.5 218 L250 213.2 L287.5 207.2 L325 199.8 L362.5 191.1 L400 181 L437.5 169.6 L475 156.8 L512.5 142.7 L550 127.2 L587.5 110.4 L625 92.3" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100 80 L137.5 81 L175 84 L212.5 89 L250 96 L287.5 105 L325 116 L362.5 129 L400 144 L437.5 161 L475 180 L512.5 201 L550 224 L587.5 249 L625 276" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="448" y1="166" x2="448" y2="320" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5"/>
  <circle cx="448" cy="166" r="7" fill="#eef3e2"/>
  <text x="120" y="64" fill="#e4eeb2" font-size="15" font-weight="600">Pump curve</text>
  <text x="640" y="76" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">System curve</text>
  <text x="472" y="172" fill="#eef3e2" font-size="15" font-weight="600">operating point</text>
  <text x="112" y="244" fill="#a9bfb2" font-size="14">static lift, 12 m</text>
  <text x="300" y="286" fill="#a9bfb2" font-size="14" text-anchor="middle">friction adds head in proportion to Q²</text>
</svg>
```

### Worked example: pumping to a header tank

Water is to be pumped at 2.0 L/s from a ground tank to a header tank whose surface is 12 m higher. The pipe is 60 m of commercial steel with a 40 mm bore ($\varepsilon = 0.05\ \text{mm}$), and the fittings, entrance and exit have loss coefficients adding up to $\sum K = 6$. Take $\nu = 1.0\times10^{-6}\ \text{m}^2\text{/s}$. (a) Find the pump head and the shaft power at a pump efficiency of 60 percent. (b) A pump is offered with the curve $h_p = 30 - 2.0\times10^{6}Q^2$, with $h_p$ in metres and $Q$ in m³/s. Where will it operate?

**(a) Velocity and Reynolds number.** $A = \pi(0.020)^2 = 1.257\times10^{-3}\ \text{m}^2$.

$$V = \frac{2.0\times10^{-3}}{1.257\times10^{-3}} = 1.59\ \text{m/s} \qquad Re = \frac{1.59 \times 0.040}{1.0\times10^{-6}} = 63\,700$$

**Friction factor.** $\varepsilon/D = 0.05/40 = 0.00125$, and Haaland gives $f = 0.0238$.

**Losses.** The velocity head is $1.59^2/19.62 = 0.129\ \text{m}$.

$$h_f = 0.0238 \times \frac{60}{0.040} \times 0.129 = 4.60\ \text{m} \qquad h_m = 6 \times 0.129 = 0.77\ \text{m}$$

**Pump head.** $h_p = 12 + 4.60 + 0.77 = 17.4\ \text{m}$.

**Power.**

$$P_{fluid} = 1000 \times 9.81 \times 2.0\times10^{-3} \times 17.4 = 341\ \text{W} \qquad P_{shaft} = \frac{341}{0.60} = 568\ \text{W}$$

**(b) Operating point.** Treat $f$ as constant near this flow. The losses are $5.37\ \text{m}$ at $Q = 2.0\times10^{-3}\ \text{m}^3\text{/s}$, so the system curve is

$$h_{sys} = 12 + kQ^2 \qquad k = \frac{5.37}{(2.0\times10^{-3})^2} = 1.34\times10^{6}\ \text{s}^2\text{/m}^5$$

Set the pump head equal to the system head:

$$30 - 2.0\times10^{6}Q^2 = 12 + 1.34\times10^{6}Q^2 \quad\Rightarrow\quad Q = \sqrt{\frac{18}{3.34\times10^{6}}} = 2.32\times10^{-3}\ \text{m}^3\text{/s}$$

The pump will deliver 2.32 L/s at a head of $12 + 1.34\times10^{6} \times (2.32\times10^{-3})^2 = 19.2\ \text{m}$. That is 16 percent more flow than required, which is a sensible margin. A valve can trim it, at the cost of wasted energy, or a slightly smaller impeller can be fitted. Had the pump curve crossed the system curve below 2.0 L/s, the pump would simply have been too small, whatever its rated power.

## Going deeper

### Laminar pipe flow from first principles

The result $f = 64/Re$ can be derived exactly, which is rare in fluid mechanics. Consider steady, fully developed laminar flow in a horizontal pipe of radius $R$, and isolate a cylinder of fluid of radius $r$ and length $L$ on the axis. It is not accelerating, so the forces on it balance. The pressure difference $\Delta p$ between its ends pushes it forwards with force $\Delta p\,\pi r^2$. The shear stress $\tau$ on its curved surface, of area $2\pi rL$, holds it back:

$$\Delta p\,\pi r^2 = \tau\,2\pi rL \quad\Rightarrow\quad \tau = \frac{\Delta p\,r}{2L}$$

The shear stress grows linearly from zero on the axis to a maximum at the wall. This much is true for turbulent flow too. For laminar flow, Newton's law of viscosity gives $\tau = -\mu\,du/dr$, with the minus sign because the velocity $u$ falls as $r$ increases:

$$\frac{du}{dr} = -\frac{\Delta p}{2\mu L}\,r$$

Integrate, and use the no-slip condition $u = 0$ at $r = R$ to fix the constant:

$$u(r) = \frac{\Delta p}{4\mu L}(R^2 - r^2)$$

The profile is a parabola. The flow rate is the integral of $u$ over the cross-section, using rings of area $2\pi r\,dr$:

$$Q = \int_0^R\frac{\Delta p}{4\mu L}(R^2 - r^2)\,2\pi r\,dr = \frac{\pi\,\Delta p}{2\mu L}\left[\frac{R^2r^2}{2} - \frac{r^4}{4}\right]_0^R = \frac{\pi\,\Delta p\,R^4}{8\mu L}$$

In terms of the diameter this is the **Hagen-Poiseuille equation**:

$$Q = \frac{\pi\,\Delta p\,D^4}{128\mu L}$$

The mean velocity is $V = Q/(\pi R^2) = \Delta p\,D^2/(32\mu L)$, which is half the velocity on the axis. Rearranged for the pressure drop and compared with the Darcy-Weisbach form:

$$\Delta p = \frac{32\mu LV}{D^2} = \left(\frac{64\mu}{\rho VD}\right)\frac{L}{D}\,\tfrac12\rho V^2 \quad\Rightarrow\quad f = \frac{64}{Re}$$

Two things stand out. In laminar flow the pressure drop is proportional to $V$, not $V^2$, and roughness does not appear at all. And the flow rate for a given pressure difference goes with the *fourth power* of the diameter.

### Worked example: oil through a small tube

Oil with $\mu = 0.10\ \text{Pa s}$ and $\rho = 880\ \text{kg/m}^3$ is to be delivered at 10 mL/s through a tube 2.0 m long with a 4.0 mm bore. Find the pressure needed, and the effect of using a 5.0 mm bore.

**Check the flow regime.** $A = \pi(0.002)^2 = 1.257\times10^{-5}\ \text{m}^2$, so $V = 10\times10^{-6}/1.257\times10^{-5} = 0.796\ \text{m/s}$.

$$Re = \frac{880 \times 0.796 \times 0.004}{0.10} = 28$$

Far below 2300: the flow is laminar and Hagen-Poiseuille applies.

**Pressure drop.**

$$\Delta p = \frac{128\mu LQ}{\pi D^4} = \frac{128 \times 0.10 \times 2.0 \times 10\times10^{-6}}{\pi \times (0.004)^4} = 318\ \text{kPa}$$

**With a 5.0 mm bore.** The pressure drop scales as $1/D^4$: $318/(5/4)^4 = 318/2.44 = 130\ \text{kPa}$.

One extra millimetre of bore cuts the pressure by nearly 60 percent. Lubrication lines, hydraulic pilot lines, syringe needles and printer nozzles are all governed by this fourth-power law.

> [!real] Why arteries only need to change a little
> Jean Poiseuille was a French physician. In the 1840s he measured the flow of water through fine glass capillaries with great care because he wanted to understand how blood moves through the smallest vessels. The fourth-power law he found is how the body controls its circulation. Small arteries have muscle in their walls, and narrowing a vessel's diameter by only 16 percent halves the flow through it at the same pressure, since $0.84^4 \approx 0.5$. It is also why a modest build-up of deposit inside an artery has a large effect. Blood is not quite a Newtonian fluid and arteries are elastic, which [[biomedical/biofluids]] takes into account.

### What lies beyond

Three assumptions ran through this lesson. The flow was **incompressible**: in gases above about a third of the speed of sound, density changes matter and the thermodynamics of the previous lesson must be combined with the flow equations. The flow was **internal**, bounded by pipe walls: for flow round bodies, friction is confined to a thin boundary layer and the forces are expressed by lift and drag coefficients, as in [[aerospace/atmosphere]]. And turbulent friction came from a chart, not a derivation: turbulence still has no complete theory, and the friction factor remains an empirical quantity. The full equations of viscous flow, the Navier-Stokes equations, are Newton's second law for a fluid element with pressure and viscous forces. The laminar pipe flow above is one of their few exact solutions. Most others are found by computer.

## Explore it

```lab
title: Size a pipe and pump
intro: Water is pumped through a steel pipe to a higher tank. Change the flow, the pipe and the lift, and watch the head the pump must supply.
var Q = 2 | 0.2..10 step 0.1 | Flow rate | L/s
var D = 40 | 15..100 step 1 | Pipe inside diameter | mm
var L = 60 | 5..500 step 5 | Pipe length | m
var z = 12 | 0..50 step 1 | Static lift | m
const eps = 0.05
const nu = 1e-6
out V = (Q/1000)/(pi*(D/1000)^2/4) | Mean velocity | m/s
out Re = V*(D/1000)/nu | Reynolds number |
out f = (-1.8*log((eps/D/3.7)^1.11 + 6.9/Re))^(-2) | Friction factor (Haaland) |
out hf = f*L/(D/1000)*V^2/(2*9.81) | Friction head loss | m
out H = z + hf | Pump head needed | m
out P = 1000*9.81*(Q/1000)*H/0.6 | Shaft power at 60% pump efficiency | W
plot H vs Q | System curve: head needed against flow rate
line zl = z | Static lift
try: At the starting values, note the friction head loss. Predict what it becomes if you halve the pipe diameter to 20 mm at the same flow, then check. Was your prediction close to a factor of 32? Now find the smallest standard diameter (25, 32, 40, 50 or 65 mm) that keeps the friction loss below 2 m at 3 L/s over 100 m. Use the Darcy-Weisbach equation to explain why a slightly bigger pipe can halve the running cost of a pump.
```

## Formulas to know

- $p = \rho gh$ :: gauge pressure at depth $h$ below the free surface of a liquid at rest
- $F = \rho g\,y_cA,\quad y_{cp} = y_c + \dfrac{I_{xc}}{y_cA}$ :: force on a vertical submerged plane surface, and the depth at which it acts
- $F_B = \rho_{fluid}\,g\,V_{displaced}$ :: buoyancy force (Archimedes' principle)
- $Q = A_1V_1 = A_2V_2$ :: continuity for incompressible flow
- $p + \tfrac12\rho V^2 + \rho gz = \text{constant}$ :: Bernoulli's equation along a streamline in steady, frictionless, incompressible flow
- $\sum\mathbf{F} = \dot{m}(\mathbf{V}_{out} - \mathbf{V}_{in})$ :: momentum equation for steady flow through a control volume
- $\tau = \mu\dfrac{du}{dy},\quad Re = \dfrac{\rho VD}{\mu}$ :: Newton's law of viscosity, and the Reynolds number
- $h_f = f\,\dfrac{L}{D}\,\dfrac{V^2}{2g},\quad h_m = K\dfrac{V^2}{2g}$ :: Darcy-Weisbach friction loss in a pipe, and minor loss in a fitting
- $f = \dfrac{64}{Re}$ :: friction factor for laminar pipe flow; for turbulent flow use the Moody chart or the Haaland equation
- $h_p = (z_2 - z_1) + h_L,\quad P_{shaft} = \dfrac{\rho gQh_p}{\eta}$ :: pump head between two open tanks, and the power to drive the pump
- $Q = \dfrac{\pi\,\Delta p\,D^4}{128\mu L}$ :: Hagen-Poiseuille equation for laminar flow in a round tube

## Watch out

- Hydrostatic pressure depends on depth, not on the amount of water. A narrow standpipe 10 m tall puts the same pressure on its base as a lake 10 m deep.
- The force on a submerged surface acts at the centre of pressure, below the centroid. Using the centroid gives the right force but the wrong moment.
- Bernoulli's equation needs steady, frictionless, incompressible flow along one streamline with no pump between the points. Do not apply it along a long pipe or across a pump without adding the loss and pump terms.
- Low pressure does not cause high speed by magic. The two are linked by Newton's second law along a streamline. Bernoulli does not compare two unrelated streams.
- Use the mean velocity and the inside diameter in the Reynolds number and in Darcy-Weisbach. Nominal pipe sizes are not inside diameters.
- Check the Reynolds number before choosing a friction formula. $f = 64/Re$ is for laminar flow only.
- Convert litres per second to m³/s (divide by 1000) and millimetres to metres before calculating a velocity.
- A pump does not deliver its rated flow regardless of the system. It delivers whatever flow puts it at the crossing of the pump curve and the system curve.
- The momentum equation is a vector equation. A pipe bend feels a force even when the speed of the fluid does not change, because its direction does.

## Check yourself

1. [mcq] Three open containers of different shapes are filled with water to the same depth. The gauge pressure on the base is
   - ( ) greatest in the widest container
   - ( ) greatest in the container holding the most water
   - (x) the same in all three
   - ( ) greatest in the narrowest container
   > $p = \rho gh$ depends only on depth and density. The shape of the container and the quantity of water do not enter.
2. [mcq] A tyre gauge reads 220 kPa. The absolute pressure in the tyre is about
   - ( ) 220 kPa
   - ( ) 119 kPa
   - (x) 321 kPa
   - ( ) 2200 kPa
   > Absolute pressure is gauge pressure plus atmospheric pressure, about 101 kPa: $220 + 101 = 321\ \text{kPa}$.
3. [mcq] Water flows steadily through a pipe that narrows to half its diameter. The mean velocity in the narrow part is
   - ( ) the same
   - ( ) twice as large
   - (x) four times as large
   - ( ) half as large
   > $Q = AV$ is constant and the area goes with the diameter squared, so a quarter of the area means four times the velocity.
4. [mcq] In a horizontal Venturi meter with frictionless flow, the pressure at the throat is
   - ( ) higher than upstream, because the fluid is squeezed
   - (x) lower than upstream, because the fluid has accelerated
   - ( ) the same as upstream
   - ( ) zero
   > The fluid speeds up into the throat, which needs a net force in the flow direction, so the pressure must fall. Bernoulli gives $p_1 - p_2 = \tfrac12\rho(V_2^2 - V_1^2)$.
5. [mcq] Bernoulli's equation in its simple form can be applied between
   - ( ) the inlet and outlet of a pump
   - ( ) the two ends of a 2 km pipeline
   - (x) the surface of a tank and the jet leaving a short smooth nozzle in its side
   - ( ) points upstream and downstream of a nearly closed valve
   > Only the last case is nearly frictionless with no machine in between. A pump adds energy, and a long pipe or a throttling valve dissipates it.
6. [mcq] The Reynolds number is the ratio of
   - ( ) pressure forces to gravity forces
   - (x) inertia forces to viscous forces
   - ( ) viscous forces to pressure forces
   - ( ) flow speed to the speed of sound
   > $Re = \rho VD/\mu$. When it is small, viscosity dominates and the flow is laminar. When it is large, inertia dominates and the flow becomes turbulent.
7. [mcq] A fixed flow rate of water is sent through a pipe of twice the diameter. Taking the turbulent friction factor as unchanged, the friction head loss becomes
   - ( ) one quarter
   - ( ) one eighth
   - ( ) one sixteenth
   - (x) one thirty-second
   > $h_f = f(L/D)(V^2/2g)$ and $V$ goes as $1/D^2$ at fixed $Q$, so $h_f$ goes as $1/D^5$. Doubling $D$ divides the loss by $2^5 = 32$.
8. [mcq] A centrifugal pump is connected to a pipe system. The flow rate it delivers is set by
   - ( ) the rated flow on its nameplate
   - ( ) the power of its motor alone
   - (x) the point where the pump curve crosses the system curve
   - ( ) the diameter of its outlet alone
   > The pump's head must equal the head the system requires at the same flow. That happens only at the intersection of the two curves.
9. [num] Find the gauge pressure, in kPa, at a depth of 25 m in sea water of density 1025 kg/m³.
   = 251 ± 3 kPa | calc: 1025*9.81*25/1000
   > $p = \rho gh = 1025 \times 9.81 \times 25 = 251\,400\ \text{Pa} = 251\ \text{kPa}$.
10. [num] In a hydraulic jack a force of 150 N is applied to a piston of diameter 20 mm. The lifting ram has diameter 100 mm. Find the force on the ram in newtons, ignoring friction.
   = 3750 ± 40 N | calc: 150*(100/20)^2
   > The pressure is the same on both pistons, so the forces are in the ratio of the areas: $150 \times (100/20)^2 = 3750\ \text{N}$.
11. [num] A solid block of volume 0.020 m³ is held fully submerged in fresh water. Find the buoyancy force on it in newtons.
   = 196 ± 2 N | calc: 1000*9.81*0.02
   > $F_B = \rho gV = 1000 \times 9.81 \times 0.020 = 196\ \text{N}$, whatever the block is made of.
12. [num] A cube of wood with side 0.30 m and density 650 kg/m³ floats upright in fresh water. Find the depth of the cube below the waterline in metres.
   = 0.195 ± 0.002 m | calc: 0.3*650/1000
   > Weight equals the weight of water displaced: $\rho_w gA\,d = \rho_{wood}gA\,(0.30)$, so $d = 0.30 \times 650/1000 = 0.195\ \text{m}$.
13. [num] Water flows at 2.5 L/s through a pipe of inside diameter 40 mm. Find the mean velocity in m/s.
   = 1.99 ± 0.02 m/s | calc: 0.0025/(pi*0.02^2)
   > $V = Q/A = 2.5\times10^{-3}/(\pi \times 0.020^2) = 1.99\ \text{m/s}$.
14. [num] Water leaves a small smooth outlet 3.0 m below the surface of an open tank. Find the speed of the jet in m/s, ignoring losses.
   = 7.67 ± 0.08 m/s | calc: sqrt(2*9.81*3)
   > Torricelli: $V = \sqrt{2gh} = \sqrt{58.86} = 7.67\ \text{m/s}$.
15. [num] A Pitot-static tube in an air stream of density 1.2 kg/m³ shows a difference of 800 Pa between stagnation and static pressure. Find the air speed in m/s.
   = 36.5 ± 0.4 m/s | calc: sqrt(2*800/1.2)
   > $V = \sqrt{2(p_0 - p)/\rho} = \sqrt{1600/1.2} = 36.5\ \text{m/s}$.
16. [num] Water at 1.5 m/s flows in a pipe of inside diameter 20 mm. Take $\nu = 1.0\times10^{-6}\ \text{m}^2\text{/s}$. Find the Reynolds number.
   = 30000 ± 300 | calc: 1.5*0.02/1e-6
   > $Re = VD/\nu = 1.5 \times 0.020/10^{-6} = 30\,000$, well into the turbulent range.
17. [num] The vertical face of a dam is 20 m wide and holds back water 6.0 m deep. Find the total force of the water on the face in MN.
   = 3.53 ± 0.04 MN | calc: 1000*9.81*3*(6*20)/1e6
   > The centroid of the wetted area is at 3.0 m depth. $F = \rho gy_cA = 1000 \times 9.81 \times 3.0 \times 120 = 3.53\times10^{6}\ \text{N}$.
18. [num] A water jet of diameter 20 mm and speed 15 m/s strikes a fixed flat plate at right angles. Find the force on the plate in newtons.
   = 70.7 ± 0.7 N | calc: 1000*pi*0.01^2*15^2
   > $F = \rho AV^2 = 1000 \times \pi(0.010)^2 \times 225 = 70.7\ \text{N}$.
19. [num] A pipe 100 m long with inside diameter 50 mm carries water at 2.0 m/s. The friction factor is 0.020. Find the friction head loss in metres.
   = 8.15 ± 0.08 m | calc: 0.02*100/0.05*2^2/(2*9.81)
   > $h_f = f(L/D)(V^2/2g) = 0.020 \times 2000 \times 0.2039 = 8.15\ \text{m}$.
20. [num] A pump delivers 5.0 L/s of water against a total head of 25 m with an efficiency of 65 percent. Find the shaft power in watts.
   = 1887 ± 20 W | calc: 1000*9.81*0.005*25/0.65
   > $P = \rho gQh_p/\eta = 1000 \times 9.81 \times 0.005 \times 25/0.65 = 1887\ \text{W}$.
21. [num] Oil of viscosity 0.050 Pa s flows in laminar flow at $2.0\times10^{-5}\ \text{m}^3\text{/s}$ through a tube 5.0 m long with a 10 mm bore. Find the pressure drop in kPa.
   = 20.4 ± 0.2 kPa | calc: 128*0.05*5*2e-5/(pi*0.01^4)/1000
   > $\Delta p = 128\mu LQ/(\pi D^4) = 128 \times 0.050 \times 5.0 \times 2.0\times10^{-5}/(\pi \times 10^{-8}) = 20\,400\ \text{Pa}$. With $\rho = 900\ \text{kg/m}^3$ the Reynolds number is about 46, so the flow is indeed laminar.
22. [num] Water flows through a horizontal Venturi meter with an 80 mm inlet and a 40 mm throat. The pressure difference between inlet and throat is 20 kPa. Find the flow rate in L/s, neglecting friction.
   = 8.21 ± 0.08 L/s | calc: pi*0.02^2*sqrt(2*20000/(1000*(1 - (40/80)^4)))*1000
   > $V_2 = \sqrt{2\Delta p/[\rho(1 - (A_2/A_1)^2)]}$ with $(A_2/A_1)^2 = (40/80)^4 = 0.0625$: $V_2 = \sqrt{40/0.9375} = 6.53\ \text{m/s}$. $Q = \pi(0.020)^2 \times 6.53 = 8.21\times10^{-3}\ \text{m}^3\text{/s}$.
23. [num] A rectangular sluice gate 3.0 m wide and 2.0 m high stands vertically with its top edge at the water surface. It is hinged along its top edge. Find the horizontal force, in kN, that must be applied at its bottom edge to hold it shut.
   = 39.2 ± 0.4 kN | calc: 1000*9.81*1*6*(2*2/3)/2/1000
   > Force of the water: $\rho gy_cA = 1000 \times 9.81 \times 1.0 \times 6.0 = 58.86\ \text{kN}$. With the top edge at the surface it acts two thirds of the way down, 1.333 m below the hinge. Moments about the hinge: $P \times 2.0 = 58.86 \times 1.333$, so $P = 39.2\ \text{kN}$.
24. [num] Water flows at 3.0 m/s through a $90^\circ$ bend in a horizontal pipe of inside diameter 100 mm. The gauge pressure is 200 kPa at both ends of the bend. Find the magnitude of the force of the water on the bend in newtons.
   = 2321 ± 25 N | calc: (200000*pi*0.05^2 + 1000*pi*0.05^2*3^2)*sqrt(2)
   > $A = 7.854\times10^{-3}\ \text{m}^2$ and $\dot{m} = 23.56\ \text{kg/s}$. Along the inlet direction the fluid loses momentum $\dot{m}V = 70.7\ \text{N}$ and the pressure force is $pA = 1570.8\ \text{N}$, so the bend must push back with $1641.5\ \text{N}$. The same applies along the outlet direction. The resultant is $1641.5\sqrt{2} = 2321\ \text{N}$, directed outwards from the corner. Most of it comes from pressure, not momentum.
25. [num] A pump has the curve $h_p = 20 - 0.5\times10^{5}Q^2$ and the pipe system needs $h = 8 + 1.5\times10^{5}Q^2$, with heads in metres and $Q$ in m³/s. Find the flow rate at the operating point in L/s.
   = 7.75 ± 0.08 L/s | calc: sqrt((20 - 8)/(0.5e5 + 1.5e5))*1000
   > Equate the heads: $20 - 0.5\times10^{5}Q^2 = 8 + 1.5\times10^{5}Q^2$, so $Q^2 = 12/(2.0\times10^{5})$ and $Q = 7.75\times10^{-3}\ \text{m}^3\text{/s}$. The head there is $8 + 1.5\times10^{5} \times 6.0\times10^{-5} = 17\ \text{m}$.
26. [num] Water ($\nu = 1.0\times10^{-6}\ \text{m}^2\text{/s}$) flows at 3.0 L/s through 150 m of pipe with inside diameter 50 mm and roughness 0.05 mm. Use the Haaland equation to find the friction head loss in metres.
   = 8.05 ± 0.12 m | calc: (-1.8*log((0.001/3.7)^1.11 + 6.9/(0.003/(pi*0.025^2)*0.05/1e-6)))^(-2)*150/0.05*(0.003/(pi*0.025^2))^2/(2*9.81)
   > $V = 0.003/(\pi \times 0.025^2) = 1.528\ \text{m/s}$ and $Re = 76\,400$. $\varepsilon/D = 0.001$. Haaland: $1/\sqrt{f} = -1.8\log_{10}[(0.001/3.7)^{1.11} + 6.9/76\,400] = 6.659$, so $f = 0.0226$. $h_f = 0.0226 \times 3000 \times 1.528^2/19.62 = 8.05\ \text{m}$.
27. [num] A cylindrical tank 1.0 m in diameter holds water 2.0 m deep. A 25 mm hole with discharge coefficient 0.60 is opened in its base. Find the time to empty the tank, in minutes.
   = 28.4 ± 0.3 min | calc: (0.5^2/(0.6*0.0125^2))*sqrt(2*2/9.81)/60
   > $t = \dfrac{A_t}{C_dA_o}\sqrt{\dfrac{2h_0}{g}}$. The area ratio is $0.5^2/0.0125^2 = 1600$, so $A_t/(C_dA_o) = 2667$. $\sqrt{4/9.81} = 0.6386\ \text{s}$. $t = 2667 \times 0.6386 = 1703\ \text{s} = 28.4$ minutes.
28. [open] Derive Bernoulli's equation by applying Newton's second law to a small element of fluid moving along a streamline. List the assumptions, and give two practical situations in which the equation must not be used without modification.
   > Mark scheme: element of area $dA$ and length $ds$; forces along the streamline are the net pressure force $-dp\,dA$ and the weight component $-\rho g\,dA\,dz$; acceleration in steady flow is $V\,dV/ds$; Newton's law gives $dp/\rho + V\,dV + g\,dz = 0$; integrating at constant density gives $p + \tfrac12\rho V^2 + \rho gz = \text{constant}$. Assumptions: steady flow, incompressible, no viscous forces, along a single streamline, no shaft work. Must not be used unmodified along long pipes or through valves and sudden expansions (friction loss), across pumps or turbines (shaft work), in high-speed gas flow (compressibility), or between different streamlines in rotating or sheared flow. The energy equation with $h_p$ and $h_L$ is the fix for the first two.
29. [open] A student plans to pump water 80 m across a garden through 15 mm hose and finds that the pump delivers a third of its rated flow. Explain what has happened, using the system curve and the Darcy-Weisbach equation, and recommend what to change.
   > Mark scheme: the rated flow applies only at low head. The system needs head equal to the static lift plus friction, and friction grows as $Q^2$ and, at fixed flow, as $1/D^5$. A long, narrow hose gives a steep system curve that crosses the falling pump curve at a low flow. Recommendations in order of effect: use a larger bore (going from 15 mm to 25 mm cuts friction by about $(25/15)^5 \approx 13$ times), shorten the run, remove restrictive fittings and kinks, and only then consider a pump with a higher head. A full answer notes that a more powerful pump on the same hose wastes most of its energy in friction, and may sketch the two curves.
30. [open] Explain what the Reynolds number tells you and why it lets a small model in a water tunnel predict the behaviour of a large object in air. Then explain why the friction factor in laminar pipe flow does not depend on wall roughness but in turbulent flow it does.
   > Mark scheme: $Re = \rho VD/\mu$ is the ratio of inertia to viscous forces and is dimensionless. Two geometrically similar flows with the same $Re$ have the same pattern of streamlines and the same force coefficients, so a model test at matched $Re$ (smaller size, compensated by higher speed or a fluid of lower kinematic viscosity such as water) gives coefficients valid at full scale. In laminar flow the fluid moves in orderly layers, the velocity near the wall is very low and viscous shear across the whole section sets the loss, so small bumps are buried and $f = 64/Re$. In turbulent flow the steep gradient is confined to a thin layer at the wall; when roughness elements poke through it they shed eddies and add form drag, so $f$ rises with $\varepsilon/D$, and at high $Re$ depends on roughness alone.

## Key terms

- **Fluid**: a substance that deforms continuously under any shear stress; liquids and gases.
- **Gauge pressure**: pressure measured relative to the local atmosphere; absolute pressure is measured from a vacuum.
- **Centre of pressure**: the point on a submerged surface through which the resultant pressure force acts.
- **Buoyancy**: the upward force on an immersed body, equal to the weight of fluid it displaces.
- **Streamline**: a line that is everywhere parallel to the fluid velocity.
- **Volume flow rate**: the volume of fluid passing a section per second, $Q = AV$.
- **Head**: energy per unit weight of fluid, expressed as a height in metres.
- **Stagnation pressure**: the pressure where a flow is brought to rest, $p + \tfrac12\rho V^2$.
- **Viscosity**: the property of a fluid that relates shear stress to velocity gradient, $\tau = \mu\,du/dy$.
- **Reynolds number**: the dimensionless ratio $\rho VD/\mu$ of inertia to viscous forces, which sets the flow regime.
- **Laminar flow**: smooth flow in layers, found at low Reynolds number; the opposite is turbulent flow, with eddies and mixing.
- **Friction factor**: the dimensionless number $f$ in the Darcy-Weisbach equation that gives the head loss in a pipe.
- **Minor loss**: head lost in a fitting, valve, bend, entrance or exit, written as $K V^2/2g$.
- **System curve**: the head a pipe system requires as a function of flow rate: static lift plus losses.
- **Operating point**: the flow and head at which a pump's curve meets the system curve.
- **Cavitation**: the formation and violent collapse of vapour bubbles where the liquid pressure falls to its vapour pressure.
