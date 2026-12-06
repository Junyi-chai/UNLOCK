---
id: actuators
title: Actuators and drivetrains: choosing motors and gears
stage: Sensing and motion
minutes: 85
summary: Read a motor's torque-speed curve, choose a gear ratio, account for reflected inertia, and size a servo, stepper or brushless drive so that it does the job without stalling or overheating.
real: Why a tiny motor with the right gearbox can lift a robot arm
keywords: actuator, motor, dc motor, servo, stepper, brushless, bldc, gearbox, gear ratio, gear train, reduction, torque, stall torque, no-load speed, torque speed curve, power, efficiency, reflected inertia, inertia matching, kv rating, holding torque, microstepping, steps per mm, sizing a motor, which motor do i need, what gear ratio, my motor stalls, my robot is too slow, my robot cannot climb, my servo is too weak, servo gets hot, servo jitters, stepper skips steps, my arm droops, motor overheats, kg cm
builds: robot arm, rover, line follower, self-balancing robot, cnc plotter, 3d printer, drone, camera gimbal, robot gripper, automatic greenhouse, conveyor, pan-tilt camera, walking robot
prereq: modelling, kinematics
---

## First look

A robot's controller can be perfect and its sensors flawless, and it will still fail if its motors cannot deliver what the controller asks for. An arm that droops, a rover that stalls on a ramp, a plotter that loses its place and a servo that cooks itself are all the same mistake: the actuator was not matched to the load.

Matching is a calculation, not a guess. A motor is good at spinning fast with little torque, and most loads want the opposite, so a gearbox goes between them. This lesson shows you how to read a motor's torque-speed curve, how gears trade speed for torque and what they do to inertia, how to find the gear ratio that suits a load, and how servos, steppers and brushless motors differ. By the end you will be able to size the drive for a rover wheel or an arm joint and check it against the motor's limits.

## Torque, speed and power

An **actuator** turns a control signal into motion. For a rotary actuator three quantities matter. **Torque** $\tau$ (N m) is how hard it twists. **Angular speed** $\omega$ (rad/s) is how fast it turns. Their product is the mechanical **power** it delivers, as in [[foundations/rotation]]:

$$P = \tau\,\omega$$

Catalogues often quote speed $n$ in revolutions per minute: $\omega = 2\pi n/60$, so 1000 rev/min is 104.7 rad/s.

Every load can be described by the torque and speed it needs, its **operating point**. A motor is suitable only if every operating point the job requires lies inside the region of torque and speed that the motor can supply. That region has two boundaries: what the motor can do briefly (its **peak** capability, limited by voltage and current) and what it can do all day (its **continuous** rating, limited by heat).

## The DC motor's torque-speed line

The brushed DC motor is the reference case, and the other types are variations on it. [[robotics/modelling]] gave its two equations, with one motor constant $K$ appearing in both: torque $\tau = K i$, and back-EMF $= K\omega$. With supply voltage $V$ and winding resistance $R$, and the speed steady:

$$V = iR + K\omega \quad\Rightarrow\quad i = \frac{V - K\omega}{R} \quad\Rightarrow\quad \tau = \frac{K}{R}\,(V - K\omega)$$

Torque falls in a straight line as speed rises. The line is fixed by its two ends.

- **Stall** ($\omega = 0$): the torque is at its maximum, the **stall torque** $\tau_s = KV/R$, and so is the current, $i_s = V/R$.
- **No load** ($\tau = 0$): the motor runs at its **no-load speed** $\omega_0 = V/K$, where the back-EMF equals the supply and no current flows. (A real motor draws a small current to overcome its own friction.)

In terms of these two catalogue numbers the line is

$$\tau = \tau_s\left(1 - \frac{\omega}{\omega_0}\right)$$

Both $\tau_s$ and $\omega_0$ are proportional to the voltage. Halve the voltage, as a PWM driver at 50% duty effectively does, and the whole line moves inwards, parallel to itself.

**Power.** The mechanical power is $P = \tau\omega = \tau_s\,\omega\,(1 - \omega/\omega_0)$, a parabola that is zero at stall and zero at no load. Setting $dP/d\omega = 0$ gives $\omega = \omega_0/2$:

$$P_{max} = \frac{\tau_s\,\omega_0}{4} \quad\text{at half the no-load speed and half the stall torque}$$

**Heat.** The winding dissipates $i^2R$. At stall this is $V^2/R$, the entire electrical input, and a small motor held at stall will burn out in seconds to minutes. At the point of maximum power the efficiency is only 50%. Motors are efficient, and survive, when they run fast and lightly loaded, in the right-hand part of the line. A sound rule for continuous duty is to keep the torque below about a quarter to a third of stall torque.

```figure
caption: Torque-speed line and power curve of the 12 V motor in the worked example. Power peaks at half the no-load speed. The running point at a quarter of stall torque gives three-quarters of the no-load speed.
<svg viewBox="0 0 720 370">
  <line x1="80" y1="310" x2="660" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="310" x2="80" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="310" x2="660" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M80.0 310.0 L89.4 296.1 L98.8 282.7 L108.3 269.7 L117.7 257.2 L127.1 245.2 L136.5 233.7 L145.9 222.6 L155.4 212.0 L164.8 201.9 L174.2 192.3 L183.6 183.1 L193.0 174.4 L202.5 166.1 L211.9 158.3 L221.3 151.0 L230.7 144.2 L240.1 137.8 L249.6 132.0 L259.0 126.5 L268.4 121.6 L277.8 117.1 L287.2 113.1 L296.7 109.6 L306.1 106.5 L315.5 103.9 L324.9 101.8 L334.3 100.2 L343.8 99.0 L353.2 98.3 L362.6 98.1 L372.0 98.3 L381.4 99.0 L390.9 100.2 L400.3 101.8 L409.7 103.9 L419.1 106.5 L428.5 109.6 L438.0 113.1 L447.4 117.1 L456.8 121.6 L466.2 126.5 L475.6 132.0 L485.1 137.8 L494.5 144.2 L503.9 151.0 L513.3 158.3 L522.7 166.1 L532.2 174.4 L541.6 183.1 L551.0 192.3 L560.4 201.9 L569.8 212.0 L579.3 222.6 L588.7 233.7 L598.1 245.2 L607.5 257.2 L616.9 269.7 L626.4 282.7 L635.8 296.1 L645.2 310.0" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="80" y1="70" x2="645.2" y2="310" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="504" y1="250" x2="504" y2="310" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="80" y1="250" x2="504" y2="250" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <circle cx="504" cy="250" r="7" fill="#e4eeb2"/>
  <circle cx="362.6" cy="98" r="6" fill="#f0a173"/>
  <text x="96" y="62" fill="#e4eeb2" font-size="15" font-weight="600">Stall: 0.060 N m, 4.7 A</text>
  <text x="436" y="202" fill="#e4eeb2" font-size="15">Torque</text>
  <text x="362" y="84" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Peak power 14 W</text>
  <text x="492" y="276" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Running point</text>
  <text x="68" y="315" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="68" y="255" fill="#a9bfb2" font-size="14" text-anchor="end">0.015</text>
  <text x="68" y="195" fill="#a9bfb2" font-size="14" text-anchor="end">0.030</text>
  <text x="68" y="135" fill="#a9bfb2" font-size="14" text-anchor="end">0.045</text>
  <text x="68" y="75" fill="#a9bfb2" font-size="14" text-anchor="end">0.060</text>
  <text x="672" y="315" fill="#f0a173" font-size="14">0</text>
  <text x="672" y="240" fill="#f0a173" font-size="14">5</text>
  <text x="672" y="165" fill="#f0a173" font-size="14">10</text>
  <text x="672" y="90" fill="#f0a173" font-size="14">15</text>
  <text x="80" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="362.6" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">471</text>
  <text x="504" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">707</text>
  <text x="645" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">942</text>
  <text x="370" y="358" fill="#a9bfb2" font-size="15" text-anchor="middle">Speed (rad/s)</text>
  <text x="24" y="180" fill="#e4eeb2" font-size="15" text-anchor="middle" transform="rotate(-90 24 180)">Torque (N m)</text>
  <text x="702" y="180" fill="#f0a173" font-size="15" text-anchor="middle" transform="rotate(90 702 180)">Power (W)</text>
</svg>
```

### Worked example: reading a motor's data sheet

A small brushed motor is rated at 12 V with stall torque 0.060 N m and no-load speed 9000 rev/min. (a) Find its speed and output power when the load torque is 0.015 N m. (b) Find its maximum power. (c) Find the motor constant, the current and the efficiency at the running point in (a), and the heat produced at stall.

No-load speed: $\omega_0 = 2\pi \times 9000/60 = 942\ \text{rad/s}$.

(a) $\omega = \omega_0(1 - \tau/\tau_s) = 942 \times (1 - 0.25) = 707\ \text{rad/s}$. Power $= 0.015 \times 707 = 10.6\ \text{W}$.

(b) $P_{max} = \tau_s\omega_0/4 = 0.060 \times 942/4 = 14.1\ \text{W}$, at 471 rad/s and 0.030 N m.

(c) $K = V/\omega_0 = 12/942 = 0.0127\ \text{N m/A}$. Current at 0.015 N m: $i = \tau/K = 1.18\ \text{A}$. Electrical input: $12 \times 1.18 = 14.1\ \text{W}$. Efficiency: $10.6/14.1 = 75\%$. (For an ideal motor the efficiency equals $\omega/\omega_0$.)

Stall current: $i_s = \tau_s/K = 4.7\ \text{A}$, so $R = 12/4.7 = 2.5\ \Omega$. Heat at stall: $12 \times 4.7 = 57\ \text{W}$, in a motor the size of a thumb. At the running point the heat is $1.18^2 \times 2.5 = 3.5\ \text{W}$, sixteen times less. Your driver, wiring and battery must be rated for the stall current, because that is what flows every time the motor starts.

## Gear trains

The motor above makes 0.015 N m at 707 rad/s. A rover wheel wants something like 0.25 N m at 25 rad/s. The power is similar; the proportions are wrong by a factor of about 20. A **gear train** corrects the proportions.

Two meshing gears must move the same number of teeth past the contact point per second. If the driving gear (the **pinion**) has $z_1$ teeth and the driven gear has $z_2$, the **gear ratio** is

$$N = \frac{z_2}{z_1} = \frac{\omega_{in}}{\omega_{out}}$$

For $N > 1$ the output turns $N$ times slower. If the gears wasted no energy, power in would equal power out, $\tau_{in}\omega_{in} = \tau_{out}\omega_{out}$, so the torque would be multiplied by $N$. Real gears lose a few percent per stage to friction. With **efficiency** $\eta$:

$$\omega_{out} = \frac{\omega_{in}}{N}, \qquad \tau_{out} = \eta\,N\,\tau_{in}$$

Stages in series multiply: the overall ratio is the product of the stage ratios and the overall efficiency is the product of the stage efficiencies. A spur-gear stage is typically 90 to 95% efficient, so a three-stage gearbox may deliver only 70 to 80% of the ideal torque.

```figure
caption: A 12-tooth pinion driving a 36-tooth gear: a ratio of 3. The gear turns three times slower, in the opposite direction, with up to three times the torque. A load on the output shaft appears nine times lighter to the motor.
<svg viewBox="0 0 720 320">
  <defs>
    <marker id="af" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <circle cx="246" cy="170" r="69" fill="#2f6b54"/>
  <circle cx="246" cy="170" r="72" fill="none" stroke="#eef3e2" stroke-width="7" stroke-dasharray="6.283 6.283"/>
  <circle cx="246" cy="170" r="10" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="150" cy="170" r="21" fill="#4f9a6e"/>
  <circle cx="150" cy="170" r="24" fill="none" stroke="#e4eeb2" stroke-width="7" stroke-dasharray="6.283 6.283" stroke-dashoffset="6.283"/>
  <circle cx="150" cy="170" r="6" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M117 151 A38 38 0 0 1 174 141" fill="none" stroke="#f0a173" stroke-width="2.5" marker-end="url(#af)"/>
  <path class="flow" d="M318 119.5 A88 88 0 0 0 195.5 98" fill="none" stroke="#f0a173" stroke-width="2.5" marker-end="url(#af)"/>
  <text x="176" y="236" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">12 teeth</text>
  <text x="176" y="256" fill="#e4eeb2" font-size="14" text-anchor="end">fast, low torque</text>
  <text x="246" y="276" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">36 teeth</text>
  <text x="246" y="296" fill="#eef3e2" font-size="14" text-anchor="middle">slow, high torque</text>
  <text x="400" y="96" fill="#e4eeb2" font-size="16" font-weight="600">Ratio N = 36 / 12 = 3</text>
  <text x="400" y="136" fill="#eef3e2" font-size="15">Speed out = speed in / N</text>
  <text x="400" y="166" fill="#eef3e2" font-size="15">Torque out = η × N × torque in</text>
  <text x="400" y="196" fill="#eef3e2" font-size="15">Power out = η × power in</text>
  <text x="400" y="226" fill="#eef3e2" font-size="15">Load inertia seen by motor = J / N²</text>
</svg>
```

Seen from the output shaft, a geared motor still has a straight torque-speed line, with its stall torque multiplied by $\eta N$ and its no-load speed divided by $N$. The maximum power is the same, less the losses. A gearbox reshapes power. It does not create it.

Several mechanisms do the same job as a pair of spur gears.

- **Planetary gearboxes** put several stages in a compact cylinder in line with the motor.
- **Worm gears** give a large ratio in one stage and usually cannot be driven backwards, so they hold a load with the power off, but they are inefficient.
- **Strain-wave ("harmonic") gears** give ratios of 50 to 160 in one stage with almost no backlash, and are used in the joints of most industrial robot arms.
- **Belts and pulleys** work like gears with the ratio of the tooth counts, and can span a distance.
- **Leadscrews and belt drives** turn rotation into linear motion. A screw of **lead** $p$ (distance per revolution) gives speed $v = p\,\omega/2\pi$ and force $F = 2\pi\eta\tau/p$. A belt on a pulley of radius $r$ gives $v = r\omega$ and $F = \tau/r$.

All real gear trains have **backlash**, a small free movement when the direction of the torque reverses. In a position loop it appears as dead time and can cause a small sustained oscillation, in the way described in [[robotics/feedback]].

### Worked example: a three-stage gearbox

The motor of the last example drives a gearbox with three stages: 12 teeth driving 36, 12 driving 36, and 10 driving 40. Each stage is 90% efficient. Find the ratio, and the stall torque and no-load speed at the output.

$$N = \frac{36}{12} \times \frac{36}{12} \times \frac{40}{10} = 3 \times 3 \times 4 = 36, \qquad \eta = 0.9^3 = 0.73$$

Output stall torque: $0.73 \times 36 \times 0.060 = 1.57\ \text{N m}$. Output no-load speed: $942/36 = 26.2\ \text{rad/s}$, which is 250 rev/min.

The geared motor now has roughly the proportions a small rover wheel needs. Its peak power has fallen from 14.1 W to $0.73 \times 14.1 = 10.3\ \text{W}$. The missing 27% is heat in the gearbox.

> [!real] The gear that drove on the Moon
> The strain-wave gear was invented by the American engineer Walton Musser in the 1950s. A thin, flexible steel cup with teeth on the outside is pressed by an elliptical plug into a rigid ring that has two more teeth than the cup. Each turn of the plug moves the cup round by just two teeth. One stage gives a large ratio in a flat, light package with almost no backlash. Each wheel of the Apollo Lunar Roving Vehicle was driven by its own electric motor through a strain-wave gear with a ratio of 80 to 1, and the same kind of gear is in the joints of most factory robot arms today.

## Reflected inertia and the best gear ratio

Torque at steady speed is half the story. Robots spend most of their time accelerating and braking, and then the motor must also turn its own rotor and the load's inertia. A gearbox changes how heavy the load feels.

Let the load have moment of inertia $J_L$ and be driven through a ratio $N$, so $\omega_L = \omega_m/N$. Its kinetic energy is

$$\tfrac12 J_L\,\omega_L^2 = \tfrac12\,\frac{J_L}{N^2}\,\omega_m^2$$

To the motor, the load is indistinguishable from an inertia $J_L/N^2$ fixed directly to its shaft. This is the **reflected inertia**. The square is powerful: through a 36 to 1 gearbox a load looks 1296 times lighter.

The rotor has its own inertia $J_m$. For a motor torque $\tau_m$, with gear losses and friction ignored, the motor's angular acceleration is $\tau_m/(J_m + J_L/N^2)$ and the load's is $1/N$ of that:

$$\alpha_L = \frac{N\,\tau_m}{J_m N^2 + J_L}$$

A small ratio leaves the motor struggling against the load's inertia. A large ratio wastes the torque on spinning the rotor, which must now turn very fast for a little motion of the load. Between them is a best value. Differentiate with respect to $N$ and set the result to zero:

$$\frac{d\alpha_L}{dN} = \tau_m\,\frac{(J_m N^2 + J_L) - N \cdot 2J_m N}{(J_m N^2 + J_L)^2} = 0 \quad\Rightarrow\quad J_L = J_m N^2$$

$$N^{*} = \sqrt{\frac{J_L}{J_m}}$$

The load accelerates fastest when its reflected inertia equals the rotor's inertia. This is **inertia matching**. At $N^{*}$, exactly half the motor's torque goes to accelerating its own rotor. The optimum is broad, so a ratio within a factor of two of $N^{*}$ loses little. Inertia matching matters for machines that are always starting and stopping, such as pick-and-place arms. When steady loads such as gravity or friction dominate, the torque and speed requirements decide the ratio, as in the next section.

The reflected inertia also explains why the mechanical time constant found in [[robotics/modelling]], $\tau_{mech} = JR/K^2$, must use the total $J = J_m + J_L/N^2$, and why a high ratio makes a joint hard to push backwards: a force at the output must accelerate the rotor's inertia multiplied by $N^2$.

### Worked example: reflected inertia and acceleration

The motor of the earlier examples has rotor inertia $J_m = 1.2 \times 10^{-6}\ \text{kg m}^2$. It swings an arm link of inertia $J_L = 0.012\ \text{kg m}^2$. With the motor producing 0.030 N m, find the reflected inertia and the load's acceleration for $N = 36$, for the matched ratio, and for $N = 300$. Ignore losses.

Matched ratio: $N^{*} = \sqrt{0.012/1.2 \times 10^{-6}} = \sqrt{10\,000} = 100$.

| $N$ | Reflected inertia $J_L/N^2$ | $J_m N^2 + J_L$ | $\alpha_L = N\tau_m/(J_mN^2 + J_L)$ |
|---|---|---|---|
| 36 | $9.3 \times 10^{-6}\ \text{kg m}^2$ | $0.0136\ \text{kg m}^2$ | $80\ \text{rad/s}^2$ |
| 100 | $1.2 \times 10^{-6}\ \text{kg m}^2$ | $0.0240\ \text{kg m}^2$ | $125\ \text{rad/s}^2$ |
| 300 | $1.3 \times 10^{-7}\ \text{kg m}^2$ | $0.1200\ \text{kg m}^2$ | $75\ \text{rad/s}^2$ |

At $N = 36$ the load, reflected, is nearly eight times the rotor's inertia and dominates. At $N = 300$ the rotor's own inertia is nine-tenths of the total, and the high ratio also limits the top speed of the link to $942/300 = 3.1\ \text{rad/s}$. The matched ratio gives the best acceleration, 125 rad/s².

## Matching a drive to a load

For a wheeled robot the load is set by the forces of [[foundations/newton]]. To move a robot of mass $m$ at acceleration $a$ up a slope of angle $\beta$, the wheels must together supply a traction force

$$F = m a + m g\sin\beta + C_{rr}\,m g\cos\beta$$

where $C_{rr}$ is the **rolling resistance coefficient**, about 0.01 to 0.02 for hard wheels on a hard floor and 0.05 or more on carpet or grass. With wheel radius $r$ and $n$ driven wheels, each wheel needs

$$\tau_w = \frac{F\,r}{n}, \qquad \omega_w = \frac{v}{r}$$

Each requirement, such as cruising, climbing or accelerating, is a point on a graph of wheel torque against wheel speed. The gear ratio must be chosen so that every point lies under the geared motor's line, with margin.

```figure
caption: Output torque-speed lines of the same motor with three gear ratios, and the three requirements of the rover in the worked example. A ratio of 100 cannot reach the cruising speed. A ratio of 10 reaches every point but climbs at more than half of stall torque. A ratio of 30 covers all three with margin.
<svg viewBox="0 0 720 370">
  <line x1="80" y1="310" x2="690" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="310" x2="80" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="128.8" y1="70" x2="136.5" y2="310" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <line x1="182.4" y1="70" x2="268.4" y2="310" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="80" y1="134.8" x2="645.2" y2="310" stroke="#eef3e2" stroke-width="3" stroke-linecap="round"/>
  <circle cx="125" cy="213.6" r="7" fill="#e4eeb2" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="230" cy="246.3" r="7" fill="#e4eeb2" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="230" cy="294.3" r="7" fill="#e4eeb2" stroke="#1b3a2d" stroke-width="2"/>
  <text x="108" y="219" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">A</text>
  <text x="214" y="251" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">B</text>
  <text x="214" y="299" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">C</text>
  <text x="120" y="58" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">N = 100</text>
  <text x="176" y="58" fill="#e4eeb2" font-size="15" font-weight="600">N = 30</text>
  <text x="500" y="250" fill="#eef3e2" font-size="15" font-weight="600">N = 10</text>
  <text x="420" y="100" fill="#e4eeb2" font-size="15">A  climb a 15° slope at 0.3 m/s</text>
  <text x="420" y="128" fill="#e4eeb2" font-size="15">B  accelerate at 1.5 m/s²</text>
  <text x="420" y="156" fill="#e4eeb2" font-size="15">C  cruise at 1 m/s on the flat</text>
  <text x="68" y="315" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="68" y="235" fill="#a9bfb2" font-size="14" text-anchor="end">0.2</text>
  <text x="68" y="155" fill="#a9bfb2" font-size="14" text-anchor="end">0.4</text>
  <text x="68" y="75" fill="#a9bfb2" font-size="14" text-anchor="end">0.6</text>
  <text x="80" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="230" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">25</text>
  <text x="380" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">50</text>
  <text x="530" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">75</text>
  <text x="680" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">100</text>
  <text x="380" y="358" fill="#a9bfb2" font-size="15" text-anchor="middle">Wheel speed (rad/s)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Torque at each wheel (N m)</text>
</svg>
```

### Worked example: gearing a rover

A 4.0 kg rover has two driven wheels of radius 40 mm, each with the 12 V motor of the earlier examples (stall 0.060 N m, no-load 942 rad/s) and a gearbox of efficiency 0.73. On its test surface $C_{rr} = 0.05$. It must (A) climb a 15° slope at 0.3 m/s or faster, (B) accelerate at 1.5 m/s² on the flat and (C) cruise at 1.0 m/s on the flat. Find the acceptable range of gear ratio and check a choice of 30.

*Wheel torques.* Weight $mg = 39.2\ \text{N}$.

(A) $F = 39.2\sin 15° + 0.05 \times 39.2\cos 15° = 10.16 + 1.90 = 12.05\ \text{N}$, so $\tau_w = 12.05 \times 0.040/2 = 0.241\ \text{N m}$.

(B) $F = 4.0 \times 1.5 + 0.05 \times 39.2 = 7.96\ \text{N}$, so $\tau_w = 0.159\ \text{N m}$.

(C) $F = 0.05 \times 39.2 = 1.96\ \text{N}$, so $\tau_w = 0.039\ \text{N m}$ at $\omega_w = 1.0/0.040 = 25\ \text{rad/s}$.

*Lower limit on $N$, from torque.* The climb is the largest and may last a long time, so keep the motor at no more than half of stall, 0.030 N m: $0.73\,N \times 0.030 \ge 0.241$, so $N \ge 11$.

*Upper limit on $N$, from speed.* At the cruise the motor torque is $0.039/(0.73N)$ and the motor must turn at $25N$. On the motor's line:

$$942\left(1 - \frac{0.039}{0.73 \times 0.060\,N}\right) \ge 25N \quad\Rightarrow\quad 25N^2 - 942N + 844 \le 0$$

The larger root of the quadratic is $N = 36.8$. So $11 \le N \le 36.8$.

*Check $N = 30$.* Climbing: motor torque $0.241/(0.73 \times 30) = 0.0110\ \text{N m}$, 18% of stall, comfortable for continuous running. Motor speed $942 \times (1 - 0.183) = 769\ \text{rad/s}$, so the rover climbs at $769/30 \times 0.040 = 1.03\ \text{m/s}$, drawing $0.011/0.0127 = 0.86\ \text{A}$ per motor. On the flat the motor torque is 0.0018 N m and the speed is $914/30 \times 0.040 = 1.22\ \text{m/s}$, above the target.

*One more check.* At stall each wheel could produce $0.73 \times 30 \times 0.060 = 1.31\ \text{N m}$, a total traction force of $2 \times 1.31/0.040 = 66\ \text{N}$. The rover weighs 39 N, and with a friction coefficient of about 0.8 its tyres can transmit only about 31 N. The wheels will spin before the motors stall. That is a good property: slipping wheels protect the motors.

> [!real] Why most electric cars have one gear
> A petrol engine produces useful torque only over a band of speeds, so it needs a gearbox with many ratios. An electric motor produces its greatest torque from rest and keeps working to well over 10 000 rev/min. Most electric cars therefore use a single fixed reduction, of roughly 8 to 10 to 1, between motor and wheels, chosen exactly as in the rover example: large enough for hill starts and acceleration, small enough to reach top speed within the motor's speed limit.

## Servo, stepper and brushless motors

Three packaged forms of electric actuator cover most small robots.

### Hobby servos

A hobby **servo** is a complete position-control system in a box: a small DC motor, a gearbox of ratio about 100 to 300, a potentiometer on the output shaft and a controller that runs a feedback loop of the kind in [[robotics/pid]]. You send it a pulse 1 to 2 ms wide, about 50 times a second, and the pulse width sets the target angle, usually over a range of 120° to 180°.

Servos are specified by stall torque, often in the old unit kilogram-centimetre ($1\ \text{kg cm} = 0.0981\ \text{N m}$), and by speed as the time to turn 60° with no load. A servo rated 0.16 s per 60° has a no-load speed of $(\pi/3)/0.16 = 6.5\ \text{rad/s}$. Its torque-speed line is the geared DC motor's line. A servo holding a load is a motor at stall carrying current continuously, so plan to use no more than a third to a half of the stall torque. A servo that buzzes and gets hot is overloaded, or is fighting a load it cannot quite hold.

### Stepper motors

A **stepper motor** has a toothed rotor and windings that are energised in sequence. Each change of the winding pattern moves the rotor by one fixed **step**, most commonly 1.8°, which is 200 steps per revolution. The controller commands position simply by counting the steps it has sent. There is no sensor and no feedback loop: the stepper is an open-loop position actuator, in the sense of [[robotics/feedback]].

- **Microstepping** drivers divide each step into, say, 16 smaller ones by setting intermediate currents in the windings. This gives smoother, quieter motion and finer resolution, though the accuracy of each microstep is poor under load.
- **Holding torque** is the largest torque the energised motor can resist at standstill. The torque available falls steadily as speed rises, because the winding inductance and the back-EMF leave less and less time to build up current during each step. A stepper has its best torque at low speed and little above about 1000 rev/min.
- If the load ever demands more torque than is available, the rotor falls out of step with the field and **loses steps**. The controller does not know. Every later position is wrong by the same amount until the machine is re-homed against a switch.

For a linear axis the resolution follows from the mechanics: (steps per revolution × microsteps) divided by the travel per revolution gives **steps per millimetre**.

### Brushless motors

A **brushless DC motor** has permanent magnets on the rotor and three windings on the stator. There are no brushes: an electronic controller (an ESC, see [[electrical/electric-machines]]) switches current through the windings in step with the rotor's position. Electrically it behaves like the DC motor above, with the same straight torque-speed line, but with no brush friction or wear, better cooling of the windings and far higher power for its mass.

Hobby brushless motors are rated by $K_v$, the no-load speed in rev/min per volt. This is the motor constant upside down. In SI units $K = V/\omega_0$, so

$$K_t = \frac{60}{2\pi K_v} = \frac{9.55}{K_v}\ \text{N m/A}$$

A 920 rev/min per volt drone motor on an 11.1 V battery has a no-load speed of about 10 200 rev/min and $K_t = 0.0104\ \text{N m/A}$: at 10 A it makes 0.10 N m. A low $K_v$ means more torque per amp and less speed per volt, which suits large propellers and direct-drive joints. With a rotor-angle sensor and a controller that regulates the winding currents, a brushless motor becomes a precise torque source, and this is what drives camera gimbals and modern legged robots.

| | Hobby servo | Stepper | Brushless with controller |
|---|---|---|---|
| Control | built-in position loop | open-loop step counting | external loop, needs a sensor |
| Best at | holding angles over a limited range | accurate positioning at low speed | high speed, high power for its mass |
| Weakness | limited range, modest accuracy, overheats near stall | loses steps if overloaded; draws full current at rest | more complex electronics and tuning |
| Typical uses | small arms, steering, grippers | 3D printers, plotters, CNC machines | drones, gimbals, e-bikes, legged robots |

### Worked example: choosing servos for an arm

The two-link arm of [[robotics/kinematics]] has an upper link 0.30 m long of mass 0.10 kg, a forearm 0.25 m long of mass 0.08 kg, an elbow servo of mass 0.06 kg at the elbow and a 0.20 kg payload at the tip. Each link's mass acts at its mid-point. Find the worst-case holding torque at each joint and choose servo ratings.

The worst case is the arm stretched out horizontally, where every weight has its greatest moment arm.

Shoulder: the moment arms are 0.15 m (upper link), 0.30 m (elbow servo), $0.30 + 0.125 = 0.425\ \text{m}$ (forearm) and 0.55 m (payload).

$$\tau_{sh} = 9.81 \times (0.10 \times 0.15 + 0.06 \times 0.30 + 0.08 \times 0.425 + 0.20 \times 0.55) = 9.81 \times 0.177 = 1.74\ \text{N m}$$

Elbow: $\tau_{el} = 9.81 \times (0.08 \times 0.125 + 0.20 \times 0.25) = 0.59\ \text{N m}$.

In catalogue units these are $1.74/0.0981 = 17.7\ \text{kg cm}$ and $6.0\ \text{kg cm}$. Using no more than half of stall torque, choose a shoulder servo rated at 35 kg cm or more and an elbow servo of 12 kg cm or more. A "20 kg cm" servo at the shoulder would lift the arm, but it would be working at 89% of stall, with almost no torque left to accelerate and a short life. Note how much of the shoulder's load is the arm itself: the payload accounts for 1.08 N m of the 1.74 N m. Making the arm lighter, or moving the elbow servo back to the shoulder and driving the elbow by a belt, is often better than buying a bigger servo.

### Worked example: a stepper axis for a plotter

A pen plotter's carriage of mass 0.60 kg is moved by a toothed belt on a 20-tooth pulley with 2 mm tooth pitch. The stepper has 200 steps per revolution, 1/16 microstepping and rotor inertia $5.4 \times 10^{-6}\ \text{kg m}^2$. At the speeds used, the motor's available torque is 0.25 N m. (a) Find the resolution. (b) Find the step rate at 150 mm/s. (c) Using half the available torque, find the acceleration the axis can be given.

(a) One revolution moves the belt $20 \times 2 = 40\ \text{mm}$ and takes $200 \times 16 = 3200$ microsteps: 80 steps per millimetre, a resolution of 12.5 µm.

(b) $150 \times 80 = 12\,000$ microsteps per second, which is 3.75 rev/s or 225 rev/min.

(c) Pulley radius: $r = 40/(2\pi) = 6.37\ \text{mm}$. The carriage, moving in a straight line, reflects to the motor as an inertia $m r^2 = 0.60 \times 0.00637^2 = 2.4 \times 10^{-5}\ \text{kg m}^2$, since its kinetic energy is $\tfrac12 m(r\omega)^2$. With 0.125 N m:

$$\alpha = \frac{0.125}{5.4 \times 10^{-6} + 2.4 \times 10^{-5}} = 4200\ \text{rad/s}^2, \qquad a = \alpha\,r = 27\ \text{m/s}^2$$

That is far more than a plotter needs, so a limit of about 5 m/s² in the firmware leaves a margin of five against lost steps. The margin matters because nothing would tell the controller if a step were lost.

> [!real] Open loop, a million times a day
> Almost every desktop 3D printer positions its head with stepper motors of the common NEMA 17 size and has no position sensor on any axis. The firmware counts steps and trusts them. This works because the designers keep the demanded torque well inside the motor's capability by limiting speed and acceleration, and because each axis is driven against a limit switch at the start of every print to fix its zero. A print whose layers suddenly shift sideways is the signature of lost steps: for an instant the load exceeded the available torque.

## Sizing a drive

Putting the pieces together gives a procedure that works for any axis.

1. **Describe the motion.** How far, how fast, how often, against what loads? A common model for a point-to-point move is the **trapezoidal profile**: accelerate for a third of the time, cruise for a third, brake for a third. For a move through angle $\theta$ in time $T$ the area under the speed graph must be $\theta$, which gives a peak speed and acceleration of
$$\omega_{pk} = \frac{1.5\,\theta}{T}, \qquad \alpha = \frac{\omega_{pk}}{T/3} = \frac{4.5\,\theta}{T^2}$$
2. **Find the load torque and speed at the output**: steady loads (gravity, friction) plus $J_L\alpha$ during acceleration.
3. **Choose a ratio and reflect to the motor.** The motor must supply
$$\tau_m = \frac{\tau_L + J_L\,\alpha}{\eta N} + J_m N\,\alpha \qquad\text{at speed}\qquad \omega_m = N\,\omega_{pk}$$
The second term is the torque that accelerates the rotor itself.
4. **Check the peak point against the torque-speed line**, with a margin of at least 20 to 50%.
5. **Check the continuous load against the thermal limit.** The torque the motor carries on average, including while holding, should be below about a quarter to a third of stall.
6. **Check the rest**: supply current, the stiffness and backlash of the gearbox, the resolution of the sensor, and whether the ratio $J_L/(N^2 J_m)$ is below about 5 to 10, beyond which the loop becomes hard to tune.

```figure
caption: A trapezoidal speed profile. The area under the graph is the angle moved, which fixes the peak speed at 1.5 times the average. The motor needs its greatest torque at the end of the first third, where full acceleration meets full speed.
<svg viewBox="0 0 720 340">
  <line x1="80" y1="290" x2="700" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="290" x2="80" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M80 290 L280 100 L480 100 L680 290 Z" fill="#2f6b54" opacity="0.5"/>
  <path d="M80 290 L280 100 L480 100 L680 290" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="280" y1="100" x2="280" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="480" y1="100" x2="480" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="80" y1="163.3" x2="680" y2="163.3" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="2 7"/>
  <circle cx="280" cy="100" r="7" fill="#f0a173"/>
  <text x="180" y="270" fill="#eef3e2" font-size="15" text-anchor="middle">accelerate</text>
  <text x="380" y="270" fill="#eef3e2" font-size="15" text-anchor="middle">cruise</text>
  <text x="580" y="270" fill="#eef3e2" font-size="15" text-anchor="middle">brake</text>
  <text x="380" y="210" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Area = angle moved θ</text>
  <text x="266" y="84" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Hardest point</text>
  <text x="494" y="88" fill="#e4eeb2" font-size="15" font-weight="600">Peak speed = 1.5 θ / T</text>
  <text x="694" y="154" fill="#a9bfb2" font-size="14" text-anchor="end">average θ / T</text>
  <text x="80" y="312" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="280" y="312" fill="#a9bfb2" font-size="14" text-anchor="middle">T/3</text>
  <text x="480" y="312" fill="#a9bfb2" font-size="14" text-anchor="middle">2T/3</text>
  <text x="680" y="312" fill="#a9bfb2" font-size="14" text-anchor="middle">T</text>
  <text x="380" y="334" fill="#a9bfb2" font-size="15" text-anchor="middle">Time</text>
  <text x="40" y="170" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 170)">Speed</text>
</svg>
```

### Worked example: sizing an arm joint

A robot arm's shoulder must swing through 90° in 0.60 s with a trapezoidal profile. The arm and payload have inertia $J_L = 0.020\ \text{kg m}^2$ about the joint and a worst-case gravity torque of 1.5 N m. The candidate motor is the 12 V motor of the earlier examples ($\tau_s = 0.060\ \text{N m}$, $\omega_0 = 942\ \text{rad/s}$, $J_m = 1.2 \times 10^{-6}\ \text{kg m}^2$, $K = 0.0127\ \text{N m/A}$, $R = 2.5\ \Omega$) with a gearbox of efficiency 0.70. Is there a gear ratio that works?

*Motion.* $\theta = \pi/2 = 1.571\ \text{rad}$.

$$\omega_{pk} = \frac{1.5 \times 1.571}{0.60} = 3.93\ \text{rad/s}, \qquad \alpha = \frac{4.5 \times 1.571}{0.60^2} = 19.6\ \text{rad/s}^2$$

*Load.* Inertial torque $J_L\alpha = 0.020 \times 19.6 = 0.39\ \text{N m}$. Peak output torque $= 1.5 + 0.39 = 1.89\ \text{N m}$. Gravity is four-fifths of it.

*Try ratios.* For each $N$ the motor needs $\tau_m = 1.89/(0.70N) + J_mN\alpha$ at $\omega_m = 3.93N$, and has available $0.060\,(1 - \omega_m/942)$.

| $N$ | Needed $\tau_m$ | Motor speed | Available | Margin | Holding torque $1.5/(0.70N)$ |
|---|---|---|---|---|---|
| 50 | 0.0553 N m | 196 rad/s | 0.0475 N m | fails | 0.0429 N m (71% of stall) |
| 80 | 0.0357 N m | 314 rad/s | 0.0400 N m | 12% | 0.0268 N m (45%) |
| 100 | 0.0294 N m | 393 rad/s | 0.0350 N m | 19% | 0.0214 N m (36%) |
| 120 | 0.0254 N m | 471 rad/s | 0.0300 N m | 18% | 0.0179 N m (30%) |
| 150 | 0.0216 N m | 589 rad/s | 0.0225 N m | 4% | 0.0143 N m (24%) |

The margin is best between about 100 and 120, where the peak point sits near half the no-load speed, the motor's point of maximum power. That is no accident: the job needs $1.89 \times 3.93 = 7.4\ \text{W}$ at the output, or about 10.6 W from the motor after gearbox losses, and the motor's maximum is 14.1 W. There is not much to spare at any ratio.

*Thermal check.* At $N = 100$ the arm, held out horizontally, needs 0.0214 N m from the motor continuously: 36% of stall. The current is $0.0214/0.0127 = 1.7\ \text{A}$ and the heating $1.7^2 \times 2.5 = 7.2\ \text{W}$, twice the heating at the efficient running point found in the first example, and with the motor stationary so that it gets no cooling from its own motion.

*Verdict.* The motor can just make the move, with a margin under 20%, and will overheat if the arm is held out for long. The inertia ratio is fine: $J_L/(N^2J_m) = 0.020/(10^4 \times 1.2 \times 10^{-6}) = 1.7$. The honest conclusions are the ones an engineer would reach: choose a motor with about twice the power, or reduce the load that dominates, which is gravity. A spring or counterweight that balances the arm would remove most of the 1.5 N m, cutting the peak torque by well over half and the holding current to almost nothing.

> [!real] Low gearing for legs
> In 2018 Benjamin Katz at MIT built the Mini Cheetah, a 9 kg four-legged robot that could trot, recover from shoves and do backflips. Its twelve joints each use a flat, large-diameter brushless motor with a single planetary stage of only 6 to 1. A conventional robot joint would use 100 to 1. The low ratio keeps the reflected rotor inertia small, so a leg hitting the ground can push the motor backwards without breaking the gears, and the motor current becomes a good measure of the force at the foot. The price is a larger motor to produce the torque directly.

> [!try] Measure a torque-speed line
> Clamp a small geared motor to a table and fix a 10 cm arm to its shaft. Run it from a bench supply and time ten revolutions with no load to find $\omega_0$. Then let the arm press down on a kitchen scale and read the stall force briefly (a second or two, to avoid overheating). Stall torque is force times 0.10 m. Draw the line between the two points, then hang a known weight from a string wound on the shaft and check that the measured speed falls on your line.

## Going deeper

**Heat is a first-order system.** A motor's winding temperature rises above ambient according to the model of [[robotics/modelling]]: $C\,\dot T = i^2R - G\,(T - T_a)$, with a thermal time constant that ranges from tens of seconds for a small motor to many minutes for a large one. A motor can therefore be overloaded briefly, for a time short compared with that time constant, and this is exactly what the gap between its peak and continuous ratings means. Because heating goes as $i^2$, and torque is proportional to current, what matters over a repeating cycle is the root-mean-square torque, $\tau_{rms} = \sqrt{\tfrac1T\int_0^T\tau^2\,dt}$, which must stay below the continuous rating.

**The motor constant.** Two motors with the same $K$ can differ greatly in quality. The torque a motor produces per square root of watt of heat, $K_m = K/\sqrt R$, depends only on its size, magnets and copper, and not on how it is wound. Rewinding a motor for a different voltage changes $K$ and $R$ together and leaves $K_m$ the same. It is the fair figure for comparing motors.

**Transparency and compliance.** A high gear ratio gives large torque from a small motor, but it multiplies friction and rotor inertia as seen from the output, so the joint cannot feel or yield to outside forces. Two designs avoid this. One, as in the Mini Cheetah, uses a large motor with a low ratio. The other puts a spring deliberately between gearbox and load and measures its deflection: a **series elastic actuator**, introduced by Gill Pratt and Matthew Williamson at MIT in 1995. The spring turns force control into position control of the spring's deflection, and protects the gears from shocks.

**Beyond the straight line.** The straight torque-speed line assumes a fixed supply voltage and nothing else. Real drives add a current limit, which cuts the line off flat at a maximum torque below stall and protects both motor and electronics. A drive's capability is then a region with a flat top (the current limit), a sloping right-hand side (the voltage limit) and, for continuous duty, a lower thermal ceiling. Sizing a drive is checking that the whole duty cycle fits inside that region.

## Explore it

```lab
title: Choose a rover's gear ratio
intro: A two-wheel-drive rover uses two small 12 V motors (stall 0.060 N m, no-load 942 rad/s) through gearboxes of efficiency 0.73. Set the ratio, mass, slope and wheel radius and see how fast it climbs and how hard the motors work.
var N = 30 | 5..150 step 1 | Gear ratio |
var m = 4 | 1..12 step 0.5 | Rover mass | kg
var slope = 15 | 0..30 step 1 | Slope | degrees
var r = 40 | 20..80 step 1 | Wheel radius | mm
const ts = 0.06
const w0 = 942
const eta = 0.73
const crr = 0.05
out F = m*9.81*(sin(rad(slope)) + crr*cos(rad(slope))) | Traction force needed | N
out tw = F*(r/1000)/2 | Torque needed at each wheel | N m
out tm = tw/(eta*N) | Torque needed from each motor | N m
out load = 100*tm/ts | Motor load as a share of stall | %
out v = max(0, w0*(1 - tm/ts))/N*(r/1000) | Climbing speed | m/s
out vflat = max(0, w0*(1 - m*9.81*crr*(r/1000)/2/(eta*N)/ts))/N*(r/1000) | Speed on the flat | m/s
out P = F*v | Power delivered to the climb | W
plot v, vflat vs N | Climbing speed and flat speed against gear ratio
try: Predict the shape of the climbing-speed curve before you look: what happens at very low and very high ratios, and why? Find the ratio that gives the fastest climb and read the motor load there. Why is it close to 50%? Now choose a ratio that keeps the motor load under 30% on the slope and still gives 1 m/s on the flat. Finally double the mass and find out whether any ratio still satisfies both.
```

## Formulas to know

- $P = \tau\,\omega,\quad \omega = \dfrac{2\pi n}{60}$ :: mechanical power, and conversion from rev/min to rad/s
- $\tau = \tau_s\left(1 - \dfrac{\omega}{\omega_0}\right)$ :: torque-speed line of a DC motor at fixed voltage, from stall torque $\tau_s$ to no-load speed $\omega_0$
- $\tau_s = \dfrac{KV}{R},\quad \omega_0 = \dfrac{V}{K},\quad P_{max} = \dfrac{\tau_s\omega_0}{4}$ :: the ends of the line in terms of the motor constant, and the peak power at half the no-load speed
- $\omega_{out} = \dfrac{\omega_{in}}{N},\quad \tau_{out} = \eta N\,\tau_{in}$ :: a gear train of ratio $N$ and efficiency $\eta$ trades speed for torque
- $J_{reflected} = \dfrac{J_L}{N^2}$ :: a load's inertia as felt by the motor through a ratio $N$
- $N^{*} = \sqrt{\dfrac{J_L}{J_m}}$ :: the ratio that gives the greatest acceleration of an inertial load
- $\tau_w = \dfrac{\left(ma + mg\sin\beta + C_{rr}mg\cos\beta\right) r}{n}$ :: torque needed at each of $n$ driven wheels of radius $r$
- $K_t = \dfrac{60}{2\pi K_v}$ :: torque constant in N m/A of a brushless motor rated $K_v$ in rev/min per volt
- $\omega_{pk} = \dfrac{1.5\,\theta}{T},\quad \alpha = \dfrac{4.5\,\theta}{T^2}$ :: peak speed and acceleration of a trapezoidal move through $\theta$ in time $T$
- $\tau_m = \dfrac{\tau_L + J_L\alpha}{\eta N} + J_m N\alpha$ :: motor torque needed to drive a load through a gearbox, including the rotor's own inertia

## Watch out

- Stall torque is a limit, not a working point. A motor held near stall overheats; plan for a quarter to a half of it.
- A gearbox multiplies torque and divides speed. It never increases power, and it loses some.
- Reflected inertia goes with the square of the ratio, not the ratio.
- Do not forget the rotor. At high ratios most of the motor's torque can go into accelerating itself.
- Convert units before calculating: rev/min to rad/s, kg cm to N m, millimetres to metres.
- A stepper that is overloaded loses steps silently. Leave a large torque margin and home the axis.
- The arm's own weight and the next joint's motor are part of the load. They are often larger than the payload.
- Power supplies, drivers and wiring must carry the stall current, not the running current.

## Check yourself

1. [mcq] A DC motor at stall, connected to its rated voltage, has
   - ( ) maximum speed and maximum power
   - (x) maximum torque, zero speed and zero mechanical power
   - ( ) zero torque and zero current
   - ( ) maximum efficiency
   > At $\omega = 0$ there is no back-EMF, so the current and torque are at their greatest, but $P = \tau\omega = 0$. All the electrical input becomes heat.
2. [mcq] A DC motor on a fixed voltage delivers its maximum mechanical power when it runs at
   - ( ) its no-load speed
   - ( ) a speed just above stall
   - (x) half its no-load speed
   - ( ) three-quarters of its no-load speed
   > $P = \tau_s\omega(1 - \omega/\omega_0)$ is a parabola with its peak at $\omega_0/2$, where $P = \tau_s\omega_0/4$.
3. [mcq] An ideal gearbox with ratio 20 to 1 is fitted to a motor. Compared with the bare motor, the output shaft has
   - ( ) 20 times the speed and 20 times the torque
   - ( ) 20 times the speed and one-twentieth of the torque
   - (x) one-twentieth of the speed and 20 times the torque
   - ( ) the same speed and 20 times the power
   > Power is conserved in an ideal gearbox, so dividing the speed by 20 multiplies the torque by 20.
4. [mcq] A load of inertia $J_L$ is driven through a gear ratio of 10. The inertia the motor feels because of the load is
   - ( ) $10\,J_L$
   - ( ) $J_L/10$
   - (x) $J_L/100$
   - ( ) $100\,J_L$
   > The load turns 10 times slower than the motor, so its kinetic energy is $\tfrac12(J_L/N^2)\omega_m^2$. Reflected inertia is $J_L/N^2$.
5. [mcq] A stepper-driven axis meets a load larger than the motor's available torque for a moment. Afterwards
   - ( ) the controller detects the error and corrects it
   - ( ) the motor catches up automatically
   - (x) the axis is out of position by a fixed amount and the controller does not know
   - ( ) the motor is damaged
   > A stepper is open loop: the controller only counts the steps it sent. Lost steps stay lost until the axis is homed again.
6. [mcq] Two brushless motors are the same size, but one has twice the $K_v$ of the other. The higher-$K_v$ motor produces
   - ( ) twice the torque per amp
   - (x) half the torque per amp
   - ( ) the same torque per amp
   - ( ) four times the torque per amp
   > $K_t = 60/(2\pi K_v)$. More speed per volt means less torque per amp.
7. [mcq] A hobby servo differs from a plain geared DC motor because it also contains
   - ( ) a second motor for braking
   - ( ) a stepper driver
   - (x) a position sensor and a feedback controller
   - ( ) a battery
   > The potentiometer on the output shaft and the control circuit close a position loop inside the case, so a pulse width commands an angle.
8. [num] A motor has stall torque 0.20 N m and no-load speed 500 rad/s. Find its speed in rad/s when the load torque is 0.05 N m.
   = 375 ± 3 rad/s | calc: 500*(1-0.05/0.20)
   > $\omega = \omega_0(1 - \tau/\tau_s) = 500 \times 0.75 = 375\ \text{rad/s}$.
9. [num] Find the maximum mechanical power of the motor in the previous question, in watts.
   = 25 ± 0.3 W | calc: 0.20*500/4
   > $P_{max} = \tau_s\omega_0/4 = 0.20 \times 500/4 = 25\ \text{W}$, at 250 rad/s and 0.10 N m.
10. [num] A motor runs at 400 rad/s with no load on 24 V. Find the torque it produces at a current of 3.0 A, in N m.
   = 0.18 ± 0.002 N m | calc: 24/400*3
   > $K = V/\omega_0 = 24/400 = 0.060\ \text{N m/A}$. $\tau = Ki = 0.060 \times 3.0 = 0.18\ \text{N m}$.
11. [num] A two-stage gearbox has a 10-tooth gear driving a 50-tooth gear, then a 12-tooth gear driving a 48-tooth gear. Find the overall ratio.
   = 20 ± 0.1 | calc: (50/10)*(48/12)
   > $N = 5 \times 4 = 20$.
12. [num] A load of inertia $0.050\ \text{kg m}^2$ is driven through a 25 to 1 gearbox. Find the reflected inertia at the motor in $\text{kg m}^2$.
   = 8e-5 ± 1e-6 kg m² | calc: 0.050/25^2
   > $J_L/N^2 = 0.050/625 = 8.0 \times 10^{-5}\ \text{kg m}^2$.
13. [num] A motor with rotor inertia $2.0 \times 10^{-6}\ \text{kg m}^2$ drives a load of inertia $0.0080\ \text{kg m}^2$. Find the gear ratio that gives the greatest acceleration of the load.
   = 63.2 ± 0.7 | calc: sqrt(0.0080/2.0e-6)
   > $N^{*} = \sqrt{J_L/J_m} = \sqrt{4000} = 63.2$.
14. [num] A servo is rated at 15 kg cm. Express this stall torque in N m.
   = 1.47 ± 0.02 N m | calc: 15*9.81*0.01
   > $15\ \text{kg} \times 9.81\ \text{m/s}^2 \times 0.01\ \text{m} = 1.47\ \text{N m}$.
15. [num] A servo arm holds a 0.30 kg mass at a horizontal distance of 0.20 m from the shaft. Find the holding torque in N m. Take $g = 9.81\ \text{m/s}^2$.
   = 0.589 ± 0.006 N m | calc: 0.30*9.81*0.20
   > $\tau = mgd = 0.30 \times 9.81 \times 0.20 = 0.589\ \text{N m}$, which is 6.0 kg cm. Choose a servo of at least 12 kg cm.
16. [num] A stepper with 200 steps per revolution and 1/8 microstepping drives a leadscrew with a lead of 8 mm. Find the number of microsteps per millimetre of travel.
   = 200 ± 1 | calc: 200*8/8
   > $200 \times 8 = 1600$ microsteps per revolution, and one revolution is 8 mm: 200 steps/mm, a resolution of 5 µm.
17. [num] A brushless motor is rated at 1400 rev/min per volt. Find its torque constant in N m/A.
   = 0.00682 ± 0.0001 N m/A | calc: 60/(2*pi*1400)
   > $K_t = 60/(2\pi K_v) = 60/8796 = 0.00682\ \text{N m/A}$.
18. [num] A 6.0 kg rover with two driven wheels of radius 50 mm climbs a 20° slope at steady speed. $C_{rr} = 0.04$. Find the torque needed at each wheel in N m. Take $g = 9.81\ \text{m/s}^2$.
   = 0.559 ± 0.006 N m | calc: 6.0*9.81*(sin(rad(20))+0.04*cos(rad(20)))*0.050/2
   > $F = 58.86 \times (0.3420 + 0.0376) = 22.34\ \text{N}$. $\tau_w = 22.34 \times 0.050/2 = 0.559\ \text{N m}$.
19. [num] A joint must move through 2.0 rad in 0.50 s with a trapezoidal profile of equal thirds. Find the peak speed in rad/s.
   = 6 ± 0.05 rad/s | calc: 1.5*2.0/0.50
   > $\omega_{pk} = 1.5\theta/T = 1.5 \times 2.0/0.50 = 6.0\ \text{rad/s}$. The acceleration is $4.5\theta/T^2 = 36\ \text{rad/s}^2$.
20. [num] A motor with stall torque 0.10 N m and no-load speed 800 rad/s drives a load through a gearbox of ratio 40 and efficiency 0.75. The load needs 1.2 N m. Find the steady speed of the output shaft in rad/s.
   = 12 ± 0.15 rad/s | calc: 800*(1-1.2/(0.75*40)/0.10)/40
   > Motor torque: $1.2/(0.75 \times 40) = 0.040\ \text{N m}$, 40% of stall. Motor speed: $800 \times (1 - 0.40) = 480\ \text{rad/s}$. Output speed: $480/40 = 12\ \text{rad/s}$.
21. [num] A motor with rotor inertia $1.0 \times 10^{-6}\ \text{kg m}^2$ drives a load of inertia $0.010\ \text{kg m}^2$ through a ratio of 50. The motor torque is 0.020 N m. Ignoring losses, find the angular acceleration of the load in $\text{rad/s}^2$.
   = 80 ± 1 rad/s² | calc: 50*0.020/(1.0e-6*50^2+0.010)
   > $\alpha_L = N\tau_m/(J_mN^2 + J_L) = 1.0/(0.0025 + 0.010) = 80\ \text{rad/s}^2$. One-fifth of the motor's torque is spent on its own rotor.
22. [open] Starting from the two equations of a DC motor, derive its torque-speed line and show that the mechanical power is greatest at half the no-load speed. Explain why a motor should not be run continuously at that point.
   > $\tau = Ki$ and $V = iR + K\omega$ give $\tau = (K/R)(V - K\omega)$: a straight line from $\tau_s = KV/R$ at $\omega = 0$ to $\omega_0 = V/K$ at $\tau = 0$, i.e. $\tau = \tau_s(1 - \omega/\omega_0)$. Power $P = \tau\omega = \tau_s(\omega - \omega^2/\omega_0)$; $dP/d\omega = \tau_s(1 - 2\omega/\omega_0) = 0$ at $\omega = \omega_0/2$, giving $P_{max} = \tau_s\omega_0/4$. At that point the back-EMF is half the supply, so half the electrical input is dissipated as $i^2R$ heat: the efficiency is 50% and the current is half the stall current, which most small motors cannot sustain thermally. Continuous operation belongs at higher speed and lower torque (roughly a quarter to a third of stall), where the efficiency is about $\omega/\omega_0$.
23. [open] For each of these, say whether you would choose a hobby servo, a stepper motor or a brushless motor with a controller, and justify the choice: (a) the X axis of a pen plotter, (b) a propeller on a quadcopter, (c) the steering of a small radio-controlled car, (d) a leg joint of a robot that must absorb landings.
   > (a) Stepper: accurate open-loop positioning at low speed, simple electronics, resolution set by steps per mm; loads are predictable so lost steps can be avoided with margin and homing. (b) Brushless with ESC: very high speed and power for its mass, no brush wear, efficient; position control is not needed, only speed/thrust. (c) Hobby servo: a limited angle range, built-in position loop, one signal wire, adequate accuracy, compact. (d) Brushless with a rotor sensor and current control through a low gear ratio (or a series elastic actuator): torque can be controlled, reflected inertia is low so the joint can be driven backwards by impacts without damage; a high-ratio servo or a stepper would be rigid, could not sense force and would break teeth or lose steps. Good answers mention the main weakness of each choice.
24. [open] Describe, step by step, how you would size the motor and gearbox for the drive wheels of a robot that must carry a 10 kg load up a ramp. State the quantities you would need to know or measure, the checks you would make, and what you would change if no ratio satisfied all the requirements.
   > (1) Requirements: total mass, steepest slope, top speed on the flat, required acceleration, wheel radius, number of driven wheels, surface (rolling resistance and friction), duty (how long on the ramp). (2) Forces: $F = ma + mg\sin\beta + C_{rr}mg\cos\beta$ for each case; wheel torque $Fr/n$ and wheel speed $v/r$: a set of operating points. (3) Candidate motor: stall torque and no-load speed at the supply voltage, rotor inertia, continuous rating; gearbox efficiency. (4) Ratio limits: lower limit from keeping motor torque on the ramp below about a third to a half of stall (continuous duty); upper limit from reaching top speed on the motor's line. (5) Check each point against $\tau = \tau_s(1 - \omega/\omega_0)$ reflected through $N$ and $\eta$, with margin; check power needed against $\tau_s\omega_0/4$. (6) Check current (stall current for driver and battery), heating on the long climb, traction (wheels should slip before the motor stalls), and reflected inertia for acceleration. (7) If no ratio works the motor lacks power: choose a more powerful motor or higher voltage, add driven wheels, reduce mass or the speed requirement, use smaller wheels (which acts like more gearing), or accept a lower climbing speed.

## Key terms

- **Actuator**: a device that turns a control signal into force or motion.
- **Stall torque**: the torque a motor produces at zero speed and full voltage; its maximum.
- **No-load speed**: the speed a motor reaches at full voltage with no load torque.
- **Torque-speed line**: the straight-line relation between a DC motor's torque and speed at a fixed voltage.
- **Gear ratio**: the factor $N$ by which a gear train divides speed and, ideally, multiplies torque.
- **Efficiency**: the fraction of input power that a gearbox or motor delivers as output power.
- **Backlash**: the free movement in a gear train when the direction of the torque reverses.
- **Reflected inertia**: a load's inertia as felt at the motor shaft, $J_L/N^2$.
- **Inertia matching**: choosing $N = \sqrt{J_L/J_m}$ so that the reflected load inertia equals the rotor inertia, for the greatest acceleration.
- **Servo**: an actuator with a built-in position sensor and feedback controller.
- **Stepper motor**: a motor that moves in fixed angular steps and is positioned open loop by counting steps.
- **Holding torque**: the largest torque an energised stepper can resist at standstill.
- **Brushless motor**: a permanent-magnet motor whose windings are switched electronically instead of by brushes.
- **Kv rating**: a brushless motor's no-load speed in rev/min per volt; the inverse of its torque constant.
- **Trapezoidal profile**: a move made by accelerating at a constant rate, cruising, then braking at a constant rate.
