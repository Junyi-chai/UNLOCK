---
id: lift
title: Lift: how a wing holds an aircraft up
stage: Forces of flight
minutes: 35
summary: A wing makes lift by turning air downwards. The lift equation tells you how much, and what to change when it is not enough.
real: How a 560-tonne A380 stays in the air
keywords: lift, wing, airfoil, aerofoil, angle of attack, stall, lift coefficient, air density, wing area, bernoulli, glider, plane will not take off, how do planes fly
builds: glider, rc plane, drone, kite, wind turbine, hydrofoil
prereq: atmosphere
---

## First look

Hold your hand flat out of a car window and tilt the front edge up a little. Your hand is pushed up. Nothing magic has happened: your hand has pushed air downwards, and the air has pushed your hand upwards. A wing is a carefully shaped hand.

This lesson explains where that upward force comes from, gives you one equation that predicts its size, and shows you how engineers use that equation to size the wing of anything that flies, from a paper glider to an airliner. By the end you will be able to work out the speed your own model needs to take off.

## Lift is a push from the air

An aircraft in steady, level flight has four forces on it: weight pulling down, lift holding it up, thrust pushing it forwards and drag holding it back. Lift is the part of the force from the air that acts at right angles to the direction the air is arriving from.

Air has mass. Each cubic metre at sea level has a mass of about 1.2 kg, roughly the mass of a litre of milk. When a wing moves through that air it bends the flow downwards. To change the direction of moving air you need a force (Newton's second law), and the air pushes back on the wing with an equal force in the opposite direction (Newton's third law). The wing pushes air down, so the air pushes the wing up.

> [!key] The one idea to keep
> A wing makes lift by turning air downwards. Every other explanation is a different way of describing that same turning.

The air leaving the back of a wing really is moving downwards. Engineers call this the **downwash**. You can see it when a helicopter hovers over water or long grass.

```figure
caption: Air arrives level and leaves tilted downwards. The wing pushed it down, so the air pushes the wing up.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path class="flow" d="M30 95 C200 95 250 60 360 70 C470 80 560 120 690 150" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 135 C190 135 240 92 360 100 C480 108 570 160 690 195" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 215 C180 215 240 205 360 200 C470 198 580 228 690 262" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M30 255 C190 255 260 240 360 236 C470 234 580 262 690 300" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M236 176 C262 132 372 116 470 150 C500 160 520 168 528 174 C470 174 330 190 262 190 C244 190 232 186 236 176 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="370" y1="150" x2="370" y2="40" stroke="#e4eeb2" stroke-width="5" marker-end="url(#a)"/>
  <text x="384" y="52" fill="#e4eeb2" font-size="17" font-weight="600">Lift</text>
  <line x1="600" y1="232" x2="640" y2="300" stroke="#f0a173" stroke-width="4" marker-end="url(#b)"/>
  <text x="654" y="296" fill="#f0a173" font-size="15" font-weight="600">Downwash</text>
  <text x="30" y="72" fill="#a9bfb2" font-size="14">Air arriving</text>
  <text x="300" y="218" fill="#eef3e2" font-size="14">Wing section (aerofoil)</text>
</svg>
```

## Pressure: the same story told another way

How does air "push" on a wing? Only through pressure on its surface. As the flow curves over the top of the wing it speeds up and its pressure falls. Underneath, the flow is slowed a little and its pressure rises. Lower pressure above and higher pressure below add up to a net upward force.

You will often read that this is Bernoulli's principle: where a fluid speeds up, its pressure drops. That is true, and it is how engineers calculate the pressure at each point. It does not replace the downwash explanation. The pressure difference is *how* the wing pushes the air down, and the downwash is *what* that push does to the air. They are one event, not two theories.

> [!watch] The "equal transit time" story is wrong
> Many books say air going over the curved top must "catch up" with air going underneath, so it travels faster. It does not have to catch up, and in wind tunnels it arrives *earlier* than the air below. Flat plates and symmetrical wings also make lift, and aerobatic aircraft fly upside down. The shape helps, but the angle is what matters most.

> [!real] The pressure difference is tiny, and it is enough
> An Airbus A380 at take-off weighs about 5.5 million newtons and has 845 m² of wing. The average pressure difference it needs is $5\,500\,000 \div 845 \approx 6500\ \text{Pa}$. Normal air pressure is about 101 000 Pa, so the wing needs the top to be only about 6% lower in pressure than the bottom. A huge area times a small pressure difference gives a huge force.

## The lift equation

Wind-tunnel tests over more than a century show that lift depends on four things, and they combine in one equation:

$$L = \tfrac{1}{2}\,\rho\,v^{2}\,S\,C_L$$

| Symbol | Meaning | Unit | What changes it |
|---|---|---|---|
| $L$ | lift | N | everything below |
| $\rho$ | air density | kg/m³ | altitude, temperature |
| $v$ | speed of the air over the wing | m/s | throttle, diving, wind |
| $S$ | wing area seen from above | m² | the design |
| $C_L$ | lift coefficient | no unit | wing shape and angle of attack |

The part $\tfrac{1}{2}\rho v^{2}$ is called the **dynamic pressure**. It is the pressure you would feel on your palm facing the wind. Lift is that pressure, times the area, times a number $C_L$ that says how good this wing is, at this angle, at turning the flow.

Three things follow straight away:

- Lift is proportional to area. Double the wing area and you double the lift.
- Lift is proportional to density. Air at 3000 m is about 26% thinner, so the same wing at the same speed makes 26% less lift.
- Lift goes with the *square* of speed. Double the speed and you get four times the lift. This is why speed matters more than anything else, and why aircraft need runways.

### Worked example: lift on a model glider

A balsa glider has a wing area of 0.045 m². It is launched at 6 m/s with $C_L = 0.7$. Take $\rho = 1.225\ \text{kg/m}^3$. How much lift does the wing make?

Write the equation, then put the numbers in:

$$L = \tfrac{1}{2} \times 1.225 \times 6^{2} \times 0.045 \times 0.7$$

Work in steps so mistakes are easy to spot: $6^{2} = 36$, then $\tfrac{1}{2} \times 1.225 \times 36 = 22.05\ \text{Pa}$ of dynamic pressure, then $22.05 \times 0.045 \times 0.7 = 0.695\ \text{N}$.

A lift of 0.695 N supports a mass of $0.695 \div 9.81 = 0.071\ \text{kg}$, about 71 g. If your glider is heavier than that, it will sink at this speed.

## Angle of attack and the stall

The **angle of attack** is the angle between the wing's chord line (the straight line from its front edge to its back edge) and the direction the air is arriving from. It is written $\alpha$. It is not the angle between the wing and the ground: an aircraft climbing steeply can still have a small angle of attack.

Tilt a wing up and it turns the air through a bigger angle, so $C_L$ rises. For most wings the rise is close to a straight line: roughly 0.1 for every extra degree. A typical cambered wing gives $C_L \approx 0.3$ at $0^\circ$ and about 1.3 at $10^\circ$.

This cannot go on for ever. At around $12^\circ$ to $16^\circ$ the air can no longer follow the top surface. It breaks away into a turbulent wake, $C_L$ drops suddenly and drag jumps. This is the **stall**.

```figure
caption: Lift coefficient against angle of attack for a typical cambered wing. Lift rises steadily, peaks, then collapses at the stall.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="680" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="385" y="344" fill="#a9bfb2" font-size="15" text-anchor="middle">Angle of attack (degrees)</text>
  <text x="34" y="176" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 176)">Lift coefficient</text>
  <text x="90" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="237" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="385" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="532" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <text x="680" y="322" fill="#a9bfb2" font-size="13" text-anchor="middle">20</text>
  <text x="76" y="244" fill="#a9bfb2" font-size="13" text-anchor="end">0.3</text>
  <text x="76" y="144" fill="#a9bfb2" font-size="13" text-anchor="end">1.0</text>
  <text x="76" y="76" fill="#a9bfb2" font-size="13" text-anchor="end">1.5</text>
  <path d="M90 258 L385 115 C440 88 470 74 502 72 C540 72 560 110 600 150 C630 176 660 186 680 190" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <line x1="502" y1="72" x2="502" y2="300" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 6"/>
  <circle cx="502" cy="72" r="7" fill="#f0a173"/>
  <text x="514" y="58" fill="#f0a173" font-size="15" font-weight="600">Stall: about 14°</text>
  <text x="170" y="170" fill="#eef3e2" font-size="14">About 0.1 more for each degree</text>
  <text x="590" y="228" fill="#eef3e2" font-size="14">Flow has separated</text>
</svg>
```

> [!real] Why pilots fear the stall, not the engine failing
> An aircraft does not stall because it is slow or because the engine stops. It stalls because the angle of attack is too high. In 2009 Air France flight 447 was lost over the Atlantic when iced-up speed sensors confused the crew and the nose was held up until the wings stalled at 38 000 ft. The engines were working the whole time. Modern airliners have stick shakers and computers that will not let the wing reach the stall angle.

> [!try] Feel a stall with a sheet of card
> Hold a stiff A5 card flat in front of a desk fan. Tilt the front edge up slowly. You will feel the upward push grow, then at a steep angle it turns into a shaky backward pull. That change is the stall.

## How engineers use the equation

In steady level flight the aircraft is not accelerating up or down, so lift equals weight:

$$L = W = mg$$

Put the lift equation on the left and rearrange for speed:

$$v = \sqrt{\frac{2mg}{\rho\,S\,C_L}}$$

The slowest speed an aircraft can fly is when $C_L$ is at its maximum, just before the stall. That is the **stall speed**. Everything about take-off and landing is built around it.

The fraction $\dfrac{mg}{S}$ is called **wing loading**: the weight each square metre of wing has to carry. Low wing loading means slow, gentle flight. High wing loading means the aircraft must fly fast.

| Flyer | Wing loading (N/m²) | Typical slowest speed |
|---|---|---|
| Paper glider | about 3 | 2 m/s |
| Albatross | about 140 | 11 m/s |
| Trainer RC plane | about 60 | 8 m/s |
| Cessna 172 light aircraft | about 660 | 25 m/s |
| Airbus A380 at take-off | about 6500 | 75 m/s |

### Worked example: the stall speed of an RC trainer

An RC plane has mass 1.4 kg and wing area 0.32 m². Its wing reaches $C_{L\,max} = 1.2$. Find its stall speed at sea level.

Weight: $W = 1.4 \times 9.81 = 13.73\ \text{N}$.

$$v = \sqrt{\frac{2 \times 13.73}{1.225 \times 0.32 \times 1.2}} = \sqrt{\frac{27.47}{0.4704}} = \sqrt{58.4} = 7.64\ \text{m/s}$$

So the plane must be moving through the air at more than about 7.6 m/s (27 km/h) before it will fly. A sensible take-off speed is 20% above this, about 9.2 m/s.

### Worked example: carrying a camera

You add a 300 g camera to the same RC plane. By what percentage does the stall speed rise?

Look at the equation before reaching for a calculator. Speed depends on $\sqrt{m}$, and nothing else has changed, so

$$\frac{v_{new}}{v_{old}} = \sqrt{\frac{1.7}{1.4}} = \sqrt{1.214} = 1.102$$

The stall speed rises by about 10%, to $7.64 \times 1.102 = 8.42\ \text{m/s}$. A 21% increase in mass gave only a 10% increase in speed, because of the square root. But landing 10% faster means 21% more energy to lose on the ground, so heavier models need longer landing runs.

### Worked example: flying from a mountain airfield

The same plane (without the camera) is flown at a field 2500 m above sea level on a hot day, where $\rho = 0.90\ \text{kg/m}^3$. What is its stall speed there?

$$v = \sqrt{\frac{27.47}{0.90 \times 0.32 \times 1.2}} = \sqrt{79.5} = 8.92\ \text{m/s}$$

That is 17% faster than at sea level. The pilot sees the same reading on a pressure-based airspeed indicator, but the plane is covering the ground faster and needs a longer runway. Full-size pilots call this "hot and high" and it is a real cause of accidents.

## Getting more lift when you need it

The equation shows the only ways to get more lift: more density (you cannot control that), more speed, more area, or a higher $C_L$.

- **Flaps** hinge down from the back of the wing. They add camber and sometimes area, raising $C_{L\,max}$ from about 1.5 to 2.5 or more. Airliners use them to land slowly.
- **Slats** open a slot at the front edge that feeds fast air over the top surface, delaying the stall to a higher angle.
- **A bigger wing** helps lift but adds weight and drag, so designers choose the smallest wing that still lands safely.
- **Rotating the wing** is the helicopter's and the drone's answer: if the aircraft cannot go fast, make the blades go fast instead. A drone's propeller blade is a small wing, and the same equation gives its thrust. See [[aerospace/propulsion]].

> [!real] Your drone hovers on four small wings
> Each blade of a quadcopter propeller is an aerofoil moving at up to 100 m/s at its tip. The lift on the blades points along the motor shaft, and we call it thrust. When the flight controller wants to climb it spins the motors faster. Because lift goes with $v^2$, a 10% rise in motor speed gives about 21% more thrust.

## Explore it

```lab
title: Will it fly?
intro: Set up a wing, then find the speed where lift becomes bigger than weight.
var v = 8 | 2..40 step 0.5 | Airspeed | m/s
var S = 0.32 | 0.05..1.5 step 0.01 | Wing area | m²
var CL = 0.8 | 0.2..1.6 step 0.05 | Lift coefficient |
var m = 1.4 | 0.1..6 step 0.1 | Mass | kg
const rho = 1.225
out q = 0.5*rho*v^2 | Dynamic pressure | Pa
out L = q*S*CL | Lift | N
out W = m*9.81 | Weight | N
out vs = sqrt(2*m*9.81/(rho*S*1.4)) | Stall speed if the wing reaches 1.4 | m/s
plot L vs v | Lift against airspeed
line Wt = m*9.81 | Weight
try: Find the speed where the lift curve crosses the weight line. Now double the mass. Does the speed double? Use the equation to explain what you see.
```

## Formulas to know

- $L = \tfrac{1}{2}\rho v^{2} S C_L$ :: lift on a wing, or on one propeller blade
- $q = \tfrac{1}{2}\rho v^{2}$ :: dynamic pressure, the push of moving air on each square metre
- $v_{stall} = \sqrt{\dfrac{2mg}{\rho S C_{L\,max}}}$ :: the slowest speed at which the wing can hold the aircraft up
- $\dfrac{W}{S} = \dfrac{mg}{S}$ :: wing loading; higher means the aircraft must fly faster
- $C_L \approx C_{L0} + 0.1\,\alpha$ :: rough rise of lift coefficient with angle of attack in degrees, before the stall

## Watch out

- Lift acts at right angles to the oncoming air, not straight up. In a banked turn only part of the lift holds the aircraft up, so it must make more.
- Speed in the lift equation is speed through the air, not over the ground. A plane taking off into a 5 m/s headwind already has 5 m/s of airspeed.
- Angle of attack is measured from the oncoming air, not from the horizon.
- Doubling speed gives four times the lift, not twice. Do not forget the square.
- A wing does not need a curved top to make lift. A flat plate at an angle works, just less efficiently.

## Check yourself

1. [mcq] What is the best short explanation of where lift comes from?
   - ( ) Air over the top has further to go, so it must catch up with the air below
   - (x) The wing turns air downwards, and the air pushes the wing upwards
   - ( ) The engine pushes the wing up
   - ( ) Air is lighter above the wing than below it
   > A wing changes the direction of the air's motion. By Newton's third law the air pushes back on the wing. The "catch up" idea is a common mistake.
2. [mcq] A wing's speed through the air doubles and nothing else changes. The lift becomes
   - ( ) twice as large
   - ( ) three times as large
   - (x) four times as large
   - ( ) half as large
   > Lift is proportional to $v^2$, and $2^2 = 4$.
3. [mcq] An aircraft stalls when
   - ( ) the engine stops
   - ( ) it flies too high
   - (x) the angle of attack becomes too large for the air to follow the top of the wing
   - ( ) it flies into a headwind
   > Stall is about angle of attack. It can happen at any speed and with the engine running.
4. [mcq] Two gliders are identical except that B has twice the wing area of A. At the same speed and angle of attack, B makes
   - ( ) the same lift
   - (x) twice the lift
   - ( ) four times the lift
   - ( ) half the lift
   > Lift is directly proportional to wing area $S$.
5. [mcq] Why does an aircraft need a longer runway at a high-altitude airport?
   - ( ) Gravity is stronger there
   - ( ) The runway surface is rougher
   - (x) The air is less dense, so it must go faster to make the same lift
   - ( ) The wings shrink in the cold
   > Lower $\rho$ means a higher $v$ is needed for the same $L$.
6. [num] A kite has area 0.6 m² and $C_L = 0.9$ in a 7 m/s wind. Take $\rho = 1.2\ \text{kg/m}^3$. Find the lift in newtons.
   = 15.9 ± 0.2 N | calc: 0.5*1.2*7^2*0.6*0.9
   > $L = \tfrac12 \times 1.2 \times 49 \times 0.6 \times 0.9 = 15.9\ \text{N}$.
7. [num] A model plane of mass 0.9 kg flies level at 12 m/s with wing area 0.25 m². Take $\rho = 1.225\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$. What lift coefficient is it using?
   = 0.40 ± 0.01 | calc: 0.9*9.81/(0.5*1.225*12^2*0.25)
   > Level flight means $L = mg = 8.83\ \text{N}$. Then $C_L = \dfrac{L}{\tfrac12 \rho v^2 S} = \dfrac{8.83}{22.05} = 0.40$.
8. [num] A glider has mass 0.5 kg, wing area 0.2 m² and $C_{L\,max} = 1.1$. Find its stall speed in m/s at sea level ($\rho = 1.225\ \text{kg/m}^3$, $g = 9.81\ \text{m/s}^2$).
   = 6.03 ± 0.05 m/s | calc: sqrt(2*0.5*9.81/(1.225*0.2*1.1))
   > $v = \sqrt{\dfrac{2 \times 4.905}{1.225 \times 0.2 \times 1.1}} = \sqrt{36.4} = 6.03\ \text{m/s}$.
9. [num] A wing makes 40 N of lift at 10 m/s. With the same angle of attack, how much lift does it make at 15 m/s? Answer in newtons.
   = 90 ± 0.5 N | calc: 40*(15/10)^2
   > Lift scales with $v^2$: $40 \times 1.5^2 = 90\ \text{N}$.
10. [num] An aircraft has a weight of 12 000 N and a wing area of 16 m². What is its wing loading in N/m²?
   = 750 ± 1 N/m² | calc: 12000/16
   > Wing loading is weight divided by wing area: $12\,000 \div 16 = 750\ \text{N/m}^2$.
11. [open] Your friend's RC plane flies well in winter but struggles to take off on the hottest day of summer from the same field. Use the lift equation to explain why, and suggest two things they could change.
   > Hot air is less dense, so $\rho$ is smaller and the same speed gives less lift. The plane must reach a higher speed before lift equals weight, which takes more runway. They could reduce mass (remove payload, smaller battery), use flaps or a little more up-elevator to raise $C_L$ (not past the stall), take off into the wind, or fly in the cooler morning.
12. [open] Explain why an aircraft can stall while diving at high speed.
   > Stall depends on angle of attack, not speed. If the pilot pulls up sharply, the wing meets the air at a large angle even though the aircraft is fast. Once the angle passes the stall angle the flow separates and lift collapses.

## Key terms

- **Lift**: the force from the air at right angles to the oncoming flow.
- **Aerofoil**: the cross-section shape of a wing or blade (American spelling: airfoil).
- **Chord line**: the straight line from the front edge of an aerofoil to its back edge.
- **Angle of attack**: the angle between the chord line and the oncoming air, written $\alpha$.
- **Lift coefficient**: a number with no unit, $C_L$, that says how strongly a wing at a given angle turns the flow.
- **Dynamic pressure**: $\tfrac12 \rho v^2$, the pressure of moving air brought to rest.
- **Stall**: the sudden loss of lift when the flow separates from the top of the wing at too high an angle of attack.
- **Wing loading**: weight divided by wing area.
- **Downwash**: the downward-moving air behind a wing that is making lift.
