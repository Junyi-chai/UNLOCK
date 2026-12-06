---
id: integrals
title: Accumulation: integrals and differential equations
stage: Mathematical tools
minutes: 90
summary: Add up a changing quantity to get distance, work, charge or force, find where a distributed load acts, solve the first-order equations behind charging, cooling and rocket flight, and integrate measured data numerically.
real: How a submarine knows where it is without GPS
keywords: integral, integrate, integration, area under a curve, antiderivative, definite integral, accumulation, distance from velocity, velocity from acceleration, work done by a changing force, total impulse, thrust curve, charge from current, battery gauge, centroid, centre of area, distributed load, water pressure on a wall, differential equation, ode, exponential decay, exponential growth, time constant, half life, rc circuit, how long to charge a capacitor, cooling curve, rocket equation, delta v, numerical integration, trapezium rule, simpson's rule, euler method, simulate motion, draining tank, sum up sensor readings, drift
builds: model rocket, drone, water rocket, rc car, robot, solar charger, battery pack, water tank, dam, bridge, timer circuit, weather station, 3d printer
prereq: derivatives
---

## First look

A submarine under the sea cannot receive GPS signals, because radio waves do not travel far through salt water. Yet it can cross an ocean and know where it is to within a few kilometres. It carries accelerometers that measure its acceleration many times a second, and a computer that adds those readings up. Adding up acceleration over time gives velocity. Adding up velocity gives position. The submarine navigates by keeping a running total.

Adding up a quantity that keeps changing is called **integration**, and it is the reverse of differentiation. In this lesson you will learn what an integral means, how to calculate one, and how to use integrals to find distances, work, forces on walls and the point where a spread-out load effectively acts. You will then solve the simple differential equations that govern a charging capacitor, a cooling part and a rocket burning its fuel, and learn how a computer integrates when there is no formula at all.

## Accumulation: adding up small pieces

If a go-kart travels at a constant 8 m/s for 5 s, it covers $8 \times 5 = 40\ \text{m}$. On a graph of speed against time that product is the area of a rectangle, 8 high and 5 wide.

Now take the hobby rocket from [[foundations/derivatives]]. During its 3 s burn its speed is $v = 24t + 4.5t^{2}$, so the speed changes at every instant and "speed times time" has no single meaning. The way round this is the central idea of the lesson. Cut the burn into short strips of time $\Delta t$. Within one short strip the speed hardly changes, so the distance covered in it is close to $v \times \Delta t$, the area of a thin rectangle. Add the strips:

$$\text{distance} \approx \sum v(t_i)\,\Delta t$$

```figure
caption: Speed of the rocket against time. Each strip has area speed × time, a small distance. Their total is the distance travelled. Six strips already give 148.2 m against the exact 148.5 m.
<svg viewBox="0 0 720 390">
  <line x1="90" y1="330" x2="680" y2="330" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="330" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="90" y="315.9" width="95" height="14.1" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="185" y="283.8" width="95" height="46.2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="280" y="246.7" width="95" height="83.3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="375" y="204.5" width="95" height="125.5" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="470" y="157.2" width="95" height="172.8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="565" y="104.9" width="95" height="225.1" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M90.0 330.0 L109.0 324.5 L128.0 318.8 L147.0 312.9 L166.0 306.8 L185.0 300.5 L204.0 294.0 L223.0 287.2 L242.0 280.3 L261.0 273.2 L280.0 265.9 L299.0 258.3 L318.0 250.6 L337.0 242.7 L356.0 234.6 L375.0 226.2 L394.0 217.7 L413.0 208.9 L432.0 200.0 L451.0 190.8 L470.0 181.5 L489.0 171.9 L508.0 162.2 L527.0 152.2 L546.0 142.1 L565.0 131.7 L584.0 121.2 L603.0 110.4 L622.0 99.4 L641.0 88.2 L660.0 76.9" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="84" y1="240" x2="90" y2="240" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="150" x2="90" y2="150" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="60" x2="90" y2="60" stroke="#a9bfb2" stroke-width="2"/>
  <text x="76" y="335" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="76" y="245" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <text x="76" y="155" fill="#a9bfb2" font-size="13" text-anchor="end">80</text>
  <text x="76" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">120</text>
  <text x="90" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="280" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="470" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="660" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <text x="375" y="380" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="30" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 190)">Speed (m/s)</text>
  <text x="112" y="74" fill="#eef3e2" font-size="15" font-weight="600">one strip: speed × Δt = a small distance</text>
  <text x="112" y="100" fill="#e4eeb2" font-size="15" font-weight="600">total area = 148.5 m, the height gained</text>
  <text x="352" y="196" fill="#e4eeb2" font-size="14" text-anchor="end">speed v(t)</text>
  <text x="612" y="250" fill="#eef3e2" font-size="14" text-anchor="middle">100 × 0.5</text>
  <text x="612" y="270" fill="#eef3e2" font-size="14" text-anchor="middle">= 50 m</text>
</svg>
```

With six strips of 0.5 s, each using the speed at its midpoint, the sum is 148.2 m. Use more, thinner strips and the sum settles on a definite value, 148.5 m. That limiting value is the **definite integral** of $v$ from $t = 0$ to $t = 3$:

$$\int_{0}^{3} v\,dt = \lim_{\Delta t \to 0}\sum v(t_i)\,\Delta t$$

The symbol $\int$ is a stretched letter S, for "sum". The $dt$ is the width of a vanishingly thin strip, and $v\,dt$ is the small distance covered in it. The numbers at the bottom and top are the **limits** of integration, where the adding-up starts and stops.

> [!key] An integral is a sum of small products
> Whenever a quantity is "rate times amount" and the rate keeps changing, slice the amount into pieces so thin that the rate is nearly constant in each, multiply, and add. The area under the graph is a picture of that sum.

Three points follow at once.

- **The unit of an integral is the product of the units of the two axes.** Speed (m/s) times time (s) gives metres. Force times distance gives joules. Current times time gives coulombs. Use this as a check.
- **Area below the axis counts as negative.** If the velocity is negative for a while, the object is going backwards and the integral, the net displacement, goes down.
- **Almost any total can be an integral.** Distance is the integral of speed. Work is the integral of force over distance. Charge is the integral of current. The mass of a tapered part is the integral of density times cross-section along its length.

## Integration reverses differentiation

Adding up thousands of strips would be hopeless by hand. The reason integration is practical is a remarkable link with the derivative.

Let $A(x)$ be the area under a curve $f$ from some fixed starting point up to $x$. Move the end from $x$ to $x + \Delta x$. The area grows by one thin strip of height $f(x)$ and width $\Delta x$:

$$A(x + \Delta x) - A(x) \approx f(x)\,\Delta x \quad\Rightarrow\quad \frac{dA}{dx} = f(x)$$

The rate at which the area grows is the height of the curve. So the area function is a function whose derivative is $f$. Such a function is called an **antiderivative** of $f$. This result is the **fundamental theorem of calculus**, and it gives the recipe for a definite integral. Find any antiderivative $F$, then subtract its values at the two limits:

$$\int_{a}^{b} f(x)\,dx = F(b) - F(a) \qquad\text{where}\qquad \frac{dF}{dx} = f$$

The right-hand side is often written $\big[F(x)\big]_{a}^{b}$. For the rocket, a function whose derivative is $24t + 4.5t^{2}$ is $12t^{2} + 1.5t^{3}$, so

$$\int_{0}^{3}(24t + 4.5t^{2})\,dt = \big[12t^{2} + 1.5t^{3}\big]_{0}^{3} = (108 + 40.5) - 0 = 148.5\ \text{m}$$

Finding antiderivatives means running the rules of differentiation backwards.

| Function $f(x)$ | Antiderivative $F(x)$ | Check by differentiating |
|---|---|---|
| $x^{n}$ ($n \neq -1$) | $\dfrac{x^{n+1}}{n+1}$ | the power comes down and cancels $n + 1$ |
| $\dfrac{1}{x}$ | $\ln x$ (for $x > 0$) | $\dfrac{d}{dx}\ln x = \dfrac1x$ |
| $e^{kx}$ | $\dfrac{1}{k}e^{kx}$ | the chain rule brings down $k$ |
| $\cos(\omega t)$ | $\dfrac{1}{\omega}\sin(\omega t)$ | the chain rule brings down $\omega$ |
| $\sin(\omega t)$ | $-\dfrac{1}{\omega}\cos(\omega t)$ | the same, with a sign change |

Constants pass through and sums integrate term by term, exactly as for derivatives.

### The constant of integration

The derivative of a constant is zero, so $12t^{2} + 1.5t^{3} + 7$ has the same derivative as $12t^{2} + 1.5t^{3}$. An antiderivative is only fixed up to an added constant. When no limits are given, the result is called an **indefinite integral** and the constant is written in:

$$\int (24t + 4.5t^{2})\,dt = 12t^{2} + 1.5t^{3} + C$$

In a definite integral the constant cancels in the subtraction. In an indefinite one it carries real information: it is fixed by an **initial condition**, something you know about the system at the start. Knowing the acceleration of a rocket tells you how its velocity changes, but not what its velocity was to begin with.

### Worked example: from acceleration to apogee

The rocket leaves the pad from rest at $t = 0$. During the 3.0 s burn its acceleration is $a = 24 + 9t\ \text{m/s}^2$. After burnout it coasts upwards with acceleration $-g = -9.81\ \text{m/s}^2$. Ignore air resistance. Find its speed and height at burnout, and the greatest height it reaches.

Burn phase. Velocity is the integral of acceleration:

$$v = \int (24 + 9t)\,dt = 24t + 4.5t^{2} + C_1$$

The initial condition $v = 0$ at $t = 0$ gives $C_1 = 0$. Height is the integral of velocity:

$$h = \int (24t + 4.5t^{2})\,dt = 12t^{2} + 1.5t^{3} + C_2$$

and $h = 0$ at $t = 0$ gives $C_2 = 0$. At burnout, $t = 3.0\ \text{s}$:

$$v = 72 + 40.5 = 112.5\ \text{m/s} \qquad h = 108 + 40.5 = 148.5\ \text{m}$$

Coast phase. Restart the clock at burnout with a new time $t'$. Now the constants are not zero, because the rocket starts this phase moving and already high:

$$v = \int (-9.81)\,dt' = -9.81t' + 112.5$$

$$h = \int (112.5 - 9.81t')\,dt' = 112.5t' - 4.905t'^{2} + 148.5$$

The highest point (apogee) is where $v = 0$: $t' = 112.5/9.81 = 11.47\ \text{s}$. Then

$$h_{\max} = 112.5 \times 11.47 - 4.905 \times 11.47^{2} + 148.5 = 1290 - 645 + 148.5 = 794\ \text{m}$$

Most of the height is gained while coasting. A real rocket of this size would reach rather less, because drag acts throughout. Notice the pattern: each integration needed one initial condition. Two integrations, from acceleration to position, need two. This is the calculation an inertial navigation system performs, and it is developed in [[foundations/newton]].

## Work, charge, impulse and force on a wall

The same slicing argument turns many physical definitions into integrals.

**Work.** A constant force $F$ moving an object a distance $x$ along its line does work $Fx$. If the force changes with position, slice the path: the work in a short step is $F\,dx$, and

$$W = \int_{x_1}^{x_2} F\,dx$$

For a spring of stiffness $k$, the force needed to hold it stretched by $x$ is $F = kx$, so the work to stretch it from zero is $\int_0^x kx\,dx = \tfrac12kx^{2}$. That is the energy stored in the spring.

**Charge.** Current is the rate of flow of charge, $I = dQ/dt$, so the charge that has passed is $Q = \int I\,dt$.

**Impulse.** The change of momentum produced by a force is $\int F\,dt$, the area under a force-time graph. For a rocket motor this area is called the **total impulse** and it is the best single measure of what the motor can do.

> [!real] The fuel gauge in your phone
> A phone cannot see how much charge is left in its battery. It contains a fuel-gauge chip that measures the current flowing in or out many times a second and keeps a running total, $Q = \int I\,dt$, a method called coulomb counting. Subtracting from the known capacity gives the percentage on the screen. Because small measurement errors also add up, the estimate drifts, so the chip corrects itself from the battery voltage whenever the phone is at rest or fully charged. Battery behaviour is covered in [[materials/electrochemistry]].

### Worked example: the work to lift a satellite

How much work is needed to raise 1.0 kg from the Earth's surface to the height of the International Space Station, 400 km? The Earth's radius is $R = 6371\ \text{km}$ and $g_0 = 9.81\ \text{m/s}^2$ at the surface. Compare with $mgh$.

The pull of gravity weakens with distance $r$ from the Earth's centre. On a mass $m$ it is

$$F(r) = mg_0\frac{R^{2}}{r^{2}}$$

which equals $mg_0$ at $r = R$. The force is not constant over the climb, so integrate from $r = R$ to $r = R + h$:

$$W = \int_{R}^{R+h} mg_0R^{2}\,r^{-2}\,dr = mg_0R^{2}\left[-\frac{1}{r}\right]_{R}^{R+h} = mg_0R^{2}\left(\frac1R - \frac1{R+h}\right) = mg_0h\,\frac{R}{R+h}$$

Put in the numbers, in metres:

$$W = 1.0 \times 9.81 \times 4.0 \times 10^{5} \times \frac{6.371 \times 10^{6}}{6.771 \times 10^{6}} = 3.924 \times 10^{6} \times 0.9409 = 3.69 \times 10^{6}\ \text{J}$$

The work is 3.69 MJ. The school formula $mgh$ gives 3.92 MJ, 6% too much, because it assumes the surface value of gravity all the way up. The exact result shows how the simple one arises: for $h$ much smaller than $R$ the factor $R/(R + h)$ is close to 1.

Now compare this with the kinetic energy the same kilogram needs to stay in orbit at 7.67 km/s: $\tfrac12 \times 7670^{2} = 29.4\ \text{MJ}$, eight times as much. Getting up is the cheap part of reaching orbit. Going sideways fast enough is the expensive part; see [[aerospace/rockets-orbits]].

### Worked example: the force of water on a lock gate

A vertical lock gate 6.0 m wide holds back water 4.0 m deep on one side. Find the total force of the water on the gate and the height at which it effectively acts. Take the density of water as $\rho = 1000\ \text{kg/m}^3$.

The pressure in water at rest increases with depth $z$ below the surface as $p = \rho gz$. (Atmospheric pressure acts on both sides of the gate and cancels.) Because the pressure varies, slice the gate into thin horizontal strips. A strip at depth $z$, of height $dz$ and width $w$, has area $w\,dz$ and feels a force $dF = p \times \text{area} = \rho gz\,w\,dz$. Add the strips from the surface to the bed at depth $H$:

$$F = \int_{0}^{H}\rho g w\,z\,dz = \rho g w\left[\frac{z^{2}}{2}\right]_{0}^{H} = \tfrac12\rho g wH^{2}$$

$$F = \tfrac12 \times 1000 \times 9.81 \times 6.0 \times 4.0^{2} = 470\,900\ \text{N} \approx 471\ \text{kN}$$

That is the weight of about 48 tonnes. To find where it acts, calculate the moment of the water force about the base of the gate. A strip at depth $z$ is a height $H - z$ above the base:

$$M = \int_{0}^{H}\rho g w\,z\,(H - z)\,dz = \rho g w\left[\frac{Hz^{2}}{2} - \frac{z^{3}}{3}\right]_{0}^{H} = \rho g w\,\frac{H^{3}}{6}$$

$$M = 1000 \times 9.81 \times 6.0 \times \frac{4.0^{3}}{6} = 627\,800\ \text{N m} \approx 628\ \text{kN m}$$

A single force $F$ gives the same moment if it acts at a height $M/F = 627.8/470.9 = 1.33\ \text{m}$ above the base. In symbols, $\dfrac{\rho gwH^{3}/6}{\rho gwH^{2}/2} = \dfrac{H}{3}$: the resultant acts one third of the way up, not halfway, because the pressure is greatest at the bottom.

Read the formulas as a designer. The force goes with $H^{2}$ and the overturning moment with $H^{3}$. Doubling the depth of water gives four times the force and eight times the moment. That is why the height of a flood wall matters so much.

```figure
caption: Water pressure on a wall grows in proportion to depth, so the pressure diagram is a triangle. The total force is the area of that triangle times the width of the wall, and it acts through the triangle's centroid, one third of the depth above the base.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="apr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="lime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="60" y="80" width="370" height="240" fill="#2f6b54" opacity="0.55"/>
  <path class="flow" d="M60 80H430" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M430 56H474L590 320H430Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <line x1="30" y1="320" x2="690" y2="320" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="430" y1="80" x2="286" y2="320" stroke="#f0a173" stroke-width="2"/>
  <line x1="394" y1="140" x2="425" y2="140" stroke="#f0a173" stroke-width="2.5" marker-end="url(#apr)"/>
  <line x1="370" y1="180" x2="425" y2="180" stroke="#f0a173" stroke-width="2.5" marker-end="url(#apr)"/>
  <line x1="346" y1="220" x2="425" y2="220" stroke="#f0a173" stroke-width="2.5" marker-end="url(#apr)"/>
  <line x1="322" y1="260" x2="425" y2="260" stroke="#f0a173" stroke-width="2.5" marker-end="url(#apr)"/>
  <line x1="298" y1="300" x2="425" y2="300" stroke="#f0a173" stroke-width="2.5" marker-end="url(#apr)"/>
  <line x1="84" y1="240" x2="418" y2="240" stroke="#e4eeb2" stroke-width="5" marker-end="url(#lime)"/>
  <line x1="430" y1="240" x2="640" y2="240" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <text x="84" y="224" fill="#e4eeb2" font-size="15" font-weight="600">resultant F = ½ ρ g w H²</text>
  <text x="84" y="124" fill="#eef3e2" font-size="15">water</text>
  <text x="250" y="150" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">pressure p = ρ g z</text>
  <text x="482" y="296" fill="#eef3e2" font-size="15" text-anchor="middle">wall</text>
  <line x1="40" y1="80" x2="40" y2="320" stroke="#eef3e2" stroke-width="2"/>
  <line x1="32" y1="80" x2="48" y2="80" stroke="#eef3e2" stroke-width="2"/>
  <line x1="32" y1="320" x2="48" y2="320" stroke="#eef3e2" stroke-width="2"/>
  <text x="20" y="206" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">H</text>
  <line x1="640" y1="240" x2="640" y2="320" stroke="#eef3e2" stroke-width="2"/>
  <line x1="632" y1="240" x2="648" y2="240" stroke="#eef3e2" stroke-width="2"/>
  <line x1="632" y1="320" x2="648" y2="320" stroke="#eef3e2" stroke-width="2"/>
  <text x="676" y="286" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">H/3</text>
  <text x="250" y="56" fill="#a9bfb2" font-size="14" text-anchor="middle">water surface</text>
</svg>
```

> [!real] Why dams are thick at the bottom
> The Hoover Dam on the Colorado River is 221 m high. It is 14 m thick at the top and 201 m thick at the base. The shape follows the pressure diagram: water pressure rises in proportion to depth, so the lower parts of the wall must resist far more load than the upper parts, and the overturning moment about the base rises with the cube of the depth. The same triangle of pressure sets the thickness of a swimming-pool wall, the glass of an aquarium and the hull plating of a ship. Earth and water pressure on walls is treated in [[civil/geotechnics]].

## Averages and centroids

### The mean value of a function

The average of a quantity that varies continuously is its integral divided by the length of the interval:

$$\bar{f} = \frac{1}{b - a}\int_{a}^{b} f(x)\,dx$$

It is the height of the rectangle with the same area as the curve. The rocket's average speed during the burn is $148.5/3.0 = 49.5\ \text{m/s}$. A motor's average thrust is its total impulse divided by its burn time. The mean of one half-cycle of a sine wave of peak value 1 is $\tfrac{1}{\pi}\int_0^{\pi}\sin\theta\,d\theta = \tfrac{1}{\pi}\big[-\cos\theta\big]_0^{\pi} = \tfrac{2}{\pi} = 0.637$, which is why a rectified sine wave of peak 10 V averages 6.4 V.

### Where does a spread-out load act?

In the lock-gate example a force spread over a surface was replaced by one force at one point. The general idea is the **centroid**. For a flat shape, the centroid is the average position of its area. Slice the shape into strips of area $dA$ at position $x$, and take the area-weighted mean of $x$:

$$\bar{x} = \frac{\int x\,dA}{\int dA}$$

The top integral is called the **first moment of area**. A shape cut from uniform sheet balances on a pin placed at its centroid, so for a uniform body the centroid is also the centre of mass (see [[foundations/rotation]]). Anything with a line of symmetry has its centroid on that line.

Take a right-angled triangle of length $L$ that tapers from height $w_0$ at one end to zero at the other. Measure $x$ from the pointed end, so the height at $x$ is $w_0x/L$ and a strip has area $dA = (w_0x/L)\,dx$:

$$\int dA = \int_0^L \frac{w_0x}{L}\,dx = \tfrac12w_0L \qquad\qquad \int x\,dA = \int_0^L \frac{w_0x^{2}}{L}\,dx = \tfrac13w_0L^{2}$$

$$\bar{x} = \frac{\tfrac13w_0L^{2}}{\tfrac12w_0L} = \tfrac23L$$

The centroid of a triangle is two thirds of the way from the point, one third of the way from the wide end. That is the $H/3$ of the lock gate, found once and for all.

| Shape | Area | Centroid |
|---|---|---|
| Rectangle, $b \times h$ | $bh$ | at the centre, $h/2$ from either edge |
| Triangle, base $b$, height $h$ | $\tfrac12bh$ | $h/3$ above the base |
| Semicircle, radius $r$ | $\tfrac12\pi r^{2}$ | $\dfrac{4r}{3\pi} \approx 0.424r$ from the straight edge |

This matters constantly in structures, because real loads are spread out: the weight of a floor, snow on a roof, wind on a wall, water on a dam. Such a **distributed load** on a beam is described by its intensity $w(x)$ in newtons per metre. Two facts, both from the integrals above, let you replace it with a single force when finding support reactions:

- the size of the resultant is the area under the load diagram, $\int w\,dx$;
- it acts through the centroid of the load diagram.

A uniform load of $2\ \text{kN/m}$ over a 6 m beam is equivalent to 12 kN at the middle. A load rising linearly from zero to $3\ \text{kN/m}$ over 6 m is equivalent to $\tfrac12 \times 3 \times 6 = 9\ \text{kN}$ acting 4 m from the unloaded end.

For shapes built from simple pieces you do not integrate again. Treat each piece as its area concentrated at its own centroid and take the weighted mean:

$$\bar{y} = \frac{\sum A_i\,y_i}{\sum A_i}$$

For example, a T-shaped beam section has a top flange 120 mm wide and 20 mm deep on a web 20 mm wide and 100 mm tall. Measuring from the bottom, the web (area $2000\ \text{mm}^2$) has its centroid at 50 mm and the flange (area $2400\ \text{mm}^2$) at 110 mm:

$$\bar{y} = \frac{2000 \times 50 + 2400 \times 110}{2000 + 2400} = \frac{364\,000}{4400} = 82.7\ \text{mm}$$

The centroid sits high, pulled towards the flange. A beam bends about an axis through this point, which is why the calculation is the first step in every beam design; see [[civil/bending]].

## First-order differential equations: decay and growth

So far the rate has been given as a function of time or position, and integrating was a single step. Often, though, physics gives the rate in terms of the quantity itself. A hot part loses heat faster the hotter it is. A capacitor discharges faster the higher its voltage. An equation that links a quantity to its own rate of change is a **differential equation**. It is called **first-order** when only the first derivative appears.

The most important one in engineering says that a quantity $y$ falls at a rate proportional to its present value:

$$\frac{dy}{dt} = -\frac{y}{\tau}$$

The constant $\tau$ (tau) has the units of time and is called the **time constant**. To solve the equation, **separate the variables**: put everything involving $y$ on one side and everything involving $t$ on the other, then integrate both sides.

$$\frac{dy}{y} = -\frac{dt}{\tau} \quad\Rightarrow\quad \int\frac{dy}{y} = -\int\frac{dt}{\tau} \quad\Rightarrow\quad \ln y = -\frac{t}{\tau} + C$$

Take the exponential of both sides, and write the constant $e^{C}$ as $y_0$:

$$y = y_0\,e^{-t/\tau}$$

Setting $t = 0$ shows that $y_0$ is the starting value, the initial condition. This is **exponential decay**. You can check the solution in one line by differentiating it, using the chain rule from [[foundations/derivatives]].

Every exponential decay has the same shape, set by one number, $\tau$.

- After one time constant the quantity has fallen to $e^{-1} = 36.8\%$ of its starting value. After $2\tau$ it is at 13.5%, after $3\tau$ at 5.0% and after $5\tau$ at 0.7%. Engineers treat $5\tau$ as "finished".
- The fall in any fixed interval is always the same *fraction*, never the same amount.
- The **half-life**, the time to fall to half, comes from $e^{-t/\tau} = \tfrac12$, so $t_{1/2} = \tau\ln 2 = 0.693\tau$.

If the sign is positive, $dy/dt = +ky$, the same steps give **exponential growth**, $y = y_0e^{kt}$, with a doubling time of $\ln 2/k$. Growth of this kind cannot continue for long in a real system. Something always runs out.

```figure
caption: The two standard first-order responses, plotted against time in units of the time constant τ. A decay falls to 37% after one time constant. An approach to a steady value covers 63% of the gap in the same time. The tangent at the start reaches the final value at exactly t = τ.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="60" x2="660" y2="60" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="204" y1="320" x2="204" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="318" y1="320" x2="318" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="432" y1="320" x2="432" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="546" y1="320" x2="546" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="320" x2="660" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="90" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="204" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">τ</text>
  <text x="318" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">2τ</text>
  <text x="432" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">3τ</text>
  <text x="546" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">4τ</text>
  <text x="660" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">5τ</text>
  <text x="76" y="325" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="76" y="229" fill="#a9bfb2" font-size="13" text-anchor="end">37%</text>
  <text x="76" y="161" fill="#a9bfb2" font-size="13" text-anchor="end">63%</text>
  <text x="76" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">100%</text>
  <text x="375" y="372" fill="#a9bfb2" font-size="15" text-anchor="middle">Time</text>
  <line x1="90" y1="224.3" x2="204" y2="224.3" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="90" y1="155.7" x2="204" y2="155.7" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="204" y1="60" x2="204" y2="320" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="90" y1="60" x2="204" y2="320" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="8 6"/>
  <path d="M90.0 60.0 L101.4 84.7 L112.8 107.1 L124.2 127.4 L135.6 145.7 L147.0 162.3 L158.4 177.3 L169.8 190.9 L181.2 203.2 L192.6 214.3 L204.0 224.4 L215.4 233.5 L226.8 241.7 L238.2 249.1 L249.6 255.9 L261.0 262.0 L272.4 267.5 L283.8 272.5 L295.2 277.0 L306.6 281.1 L318.0 284.8 L329.4 288.2 L340.8 291.2 L352.2 293.9 L363.6 296.4 L375.0 298.7 L386.4 300.7 L397.8 302.5 L409.2 304.2 L420.6 305.7 L432.0 307.1 L443.4 308.3 L454.8 309.4 L466.2 310.4 L477.6 311.3 L489.0 312.1 L500.4 312.9 L511.8 313.6 L523.2 314.2 L534.6 314.7 L546.0 315.2 L557.4 315.7 L568.8 316.1 L580.2 316.5 L591.6 316.8 L603.0 317.1 L614.4 317.4 L625.8 317.6 L637.2 317.9 L648.6 318.1 L660.0 318.2" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90.0 320.0 L101.4 295.3 L112.8 272.9 L124.2 252.6 L135.6 234.3 L147.0 217.7 L158.4 202.7 L169.8 189.1 L181.2 176.8 L192.6 165.7 L204.0 155.6 L215.4 146.5 L226.8 138.3 L238.2 130.9 L249.6 124.1 L261.0 118.0 L272.4 112.5 L283.8 107.5 L295.2 103.0 L306.6 98.9 L318.0 95.2 L329.4 91.8 L340.8 88.8 L352.2 86.1 L363.6 83.6 L375.0 81.3 L386.4 79.3 L397.8 77.5 L409.2 75.8 L420.6 74.3 L432.0 72.9 L443.4 71.7 L454.8 70.6 L466.2 69.6 L477.6 68.7 L489.0 67.9 L500.4 67.1 L511.8 66.4 L523.2 65.8 L534.6 65.3 L546.0 64.8 L557.4 64.3 L568.8 63.9 L580.2 63.5 L591.6 63.2 L603.0 62.9 L614.4 62.6 L625.8 62.4 L637.2 62.1 L648.6 61.9 L660.0 61.8" fill="none" stroke="#eef3e2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="204" cy="224.3" r="6" fill="#e4eeb2" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="204" cy="155.7" r="6" fill="#eef3e2" stroke="#1b3a2d" stroke-width="2"/>
  <text x="352" y="126" fill="#eef3e2" font-size="15" font-weight="600">approach to a steady value: 1 − e^(−t/τ)</text>
  <text x="352" y="262" fill="#e4eeb2" font-size="15" font-weight="600">decay: e^(−t/τ)</text>
  <text x="560" y="296" fill="#a9bfb2" font-size="14" text-anchor="middle">after 5τ: under 1% left</text>
  <text x="216" y="308" fill="#f0a173" font-size="14">starting tangent</text>
</svg>
```

### Approach to a steady value

A slightly more general equation covers most first-order systems. The quantity heads towards a final value $y_\infty$ at a rate proportional to how far it still has to go:

$$\frac{dy}{dt} = \frac{y_\infty - y}{\tau}$$

Let $u = y - y_\infty$ be the remaining gap. Then $du/dt = dy/dt = -u/\tau$, which is the decay equation again, so the gap decays exponentially: $u = u_0e^{-t/\tau}$. In terms of $y$:

$$y(t) = y_\infty + (y_0 - y_\infty)\,e^{-t/\tau}$$

"Final value, plus the initial gap dying away." With this one formula you can write down the response of any first-order system by inspection.

| System | Quantity | Time constant |
|---|---|---|
| Capacitor charging or discharging through a resistor | voltage | $RC$ |
| Hot object cooling in air | temperature above the surroundings | heat capacity divided by the heat loss per kelvin |
| Object falling through a thick fluid, drag proportional to speed | speed | mass divided by the drag constant |
| Motor spinning up under a fixed voltage | speed | set by the rotor's inertia and the motor constants |
| Radioactive sample | number of nuclei left | half-life divided by $\ln 2$ |

The last row is the basis of carbon dating: carbon-14 has a half-life of 5730 years, so the fraction left in a piece of old wood tells you its age.

### Worked example: a power-on delay

A microcontroller's reset pin is held low while a $47\ \mu\text{F}$ capacitor charges from 0 V towards a 5.0 V supply through a $100\ \text{k}\Omega$ resistor. The chip starts running when the pin reaches 3.0 V. Find the delay. How long until the capacitor is within 1% of the supply?

Set up the equation. The current through the resistor is $(V_s - V)/R$, and it all flows into the capacitor, where $I = C\,dV/dt$:

$$C\frac{dV}{dt} = \frac{V_s - V}{R} \quad\Rightarrow\quad \frac{dV}{dt} = \frac{V_s - V}{RC}$$

This is the approach-to-steady-value equation with $y_\infty = V_s$ and $\tau = RC$:

$$\tau = 100 \times 10^{3} \times 47 \times 10^{-6} = 4.7\ \text{s}$$

With $V_0 = 0$ the solution is $V = V_s(1 - e^{-t/\tau})$. Solve for the time at which $V = 3.0\ \text{V}$:

$$1 - e^{-t/\tau} = \frac{3.0}{5.0} \quad\Rightarrow\quad e^{-t/\tau} = 0.40 \quad\Rightarrow\quad t = -\tau\ln 0.40 = 4.7 \times 0.916 = 4.31\ \text{s}$$

For 1%: $e^{-t/\tau} = 0.01$ gives $t = \tau\ln 100 = 4.61\tau = 21.6\ \text{s}$.

Notice that the delay depends on a ratio of voltages and on $\tau$, nothing else. To halve the delay, halve either $R$ or $C$. Circuits of this kind are analysed in [[electrical/transients]].

### Worked example: the rocket equation

A rocket in space, far from gravity and drag, burns propellant and ejects it backwards at a constant speed $v_e$ relative to the rocket. Its mass falls from $m_0$ to $m_1$. Find its gain in speed. Then find the fraction of a rocket that must be propellant to reach low Earth orbit, which needs a total speed change of about $9400\ \text{m/s}$ once gravity and drag losses are included, with $v_e = 3000\ \text{m/s}$.

The thrust of a rocket is the exhaust speed times the rate at which mass is ejected. The rocket's own mass $m$ is *falling*, so the ejection rate is $-dm/dt$ and the thrust is $-v_e\,dm/dt$. Newton's second law for the rocket is

$$m\frac{dv}{dt} = -v_e\frac{dm}{dt}$$

Multiply through by $dt$ and divide by $m$. Time drops out, and the variables are separated:

$$dv = -v_e\,\frac{dm}{m}$$

Integrate, with the speed going from $v_0$ to $v_1$ as the mass goes from $m_0$ to $m_1$:

$$\int_{v_0}^{v_1}dv = -v_e\int_{m_0}^{m_1}\frac{dm}{m} \quad\Rightarrow\quad v_1 - v_0 = -v_e\big[\ln m\big]_{m_0}^{m_1} = v_e\ln\frac{m_0}{m_1}$$

$$\Delta v = v_e\ln\frac{m_0}{m_1}$$

This is the **Tsiolkovsky rocket equation**. The speed gained depends only on the exhaust speed and the *ratio* of starting mass to final mass. It does not matter how quickly the propellant is burned.

For orbit: $\ln(m_0/m_1) = 9400/3000 = 3.133$, so $m_0/m_1 = e^{3.133} = 22.95$. The final mass is $1/22.95 = 4.4\%$ of the starting mass, so 95.6% of the rocket on the pad must be propellant. Tanks, engines, structure and payload must all fit in the remaining 4.4%. That is barely possible with real materials, and it is the reason launch vehicles drop empty stages on the way up. The logarithm is the cruel part: to double $\Delta v$ you must *square* the mass ratio. Staging is worked through in [[aerospace/rockets-orbits]].

## Numerical integration

Formulas are the exception. A thrust curve from a test stand, the current drawn by a drone during a flight and the readings of an accelerometer are lists of numbers, with no function to antidifferentiate. Even when there is a formula it may have no antiderivative in terms of standard functions. Then you go back to the definition and add up strips, by computer.

### The trapezium rule

Join neighbouring data points with straight lines. Each strip is then a trapezium, whose area is its width times the average of its two sides. For $n$ strips of equal width $h$ with values $f_0, f_1, \dots, f_n$:

$$\int_a^b f\,dx \approx h\left(\tfrac12f_0 + f_1 + f_2 + \dots + f_{n-1} + \tfrac12f_n\right)$$

The error comes from the curve bending between points. Halving the strip width cuts the error by about four.

### Simpson's rule

Fit a parabola through each group of three points instead of straight lines through two. For an *even* number of strips this gives

$$\int_a^b f\,dx \approx \frac{h}{3}\left(f_0 + 4f_1 + 2f_2 + 4f_3 + \dots + 4f_{n-1} + f_n\right)$$

The weights run 1, 4, 2, 4, …, 2, 4, 1. For a smooth function it is far more accurate: halving the strip width cuts the error by about sixteen, and the rule is exact for any polynomial up to a cubic.

Test both on the rocket's speed, $v = 24t + 4.5t^{2}$, using six strips of 0.5 s. The values are 0, 13.125, 28.5, 46.125, 66, 88.125 and 112.5 m/s.

| Method | Result (m) | Error |
|---|---|---|
| Left-hand rectangles | 120.9 | $-19\%$ |
| Trapezium rule | 149.06 | $+0.38\%$ |
| Simpson's rule | 148.50 | 0 |
| Exact | 148.50 | |

Rectangles that use the value at the start of each strip are poor. The trapezium rule is good. Simpson's rule is exact here, because the function is a quadratic.

### Worked example: the total impulse of a rocket motor

A small solid rocket motor is fired on a test stand. The thrust is logged every 0.2 s:

| $t$ (s) | 0 | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 | 1.2 | 1.4 | 1.6 | 1.8 | 2.0 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $F$ (N) | 0 | 13.0 | 5.5 | 4.4 | 4.3 | 4.3 | 4.2 | 4.2 | 4.1 | 2.5 | 0 |

Estimate the total impulse and the average thrust. Estimate the speed it would give a 120 g rocket, ignoring gravity, drag and the change of mass.

Trapezium rule, with $h = 0.2\ \text{s}$. The end values are zero and the nine interior values add to 46.5 N:

$$J \approx 0.2 \times \left(0 + 46.5 + 0\right) = 9.30\ \text{N s}$$

Simpson's rule, with ten strips. The odd-numbered values (13.0, 4.4, 4.3, 4.2, 2.5) add to 28.4 and the even-numbered interior values (5.5, 4.3, 4.2, 4.1) add to 18.1:

$$J \approx \frac{0.2}{3}\left(0 + 4 \times 28.4 + 2 \times 18.1 + 0\right) = \frac{0.2}{3} \times 149.8 = 9.99\ \text{N s}$$

The two estimates differ by 7%. Which is right? Neither can be trusted to better than that, and the reason is visible in the data. The thrust jumps from 0 to 13 N and back to 5.5 N in three samples. Whatever really happened in that spike took place between the readings. Simpson's rule gives the peak sample a weight of 4/3 and the trapezium rule gives it 1, and nothing in the data says which is closer. Simpson's advantage holds for smooth functions sampled finely. For a spike it does not. The honest conclusion is "about 9.3 to 10 N s", and the engineering response is to log faster, say every 0.02 s, around ignition.

Taking the trapezium value, the average thrust is $9.30/2.0 = 4.65\ \text{N}$. Impulse equals change of momentum, so $\Delta v \approx J/m = 9.30/0.120 = 78\ \text{m/s}$.

```figure
caption: The logged thrust of the motor. Joining the readings with straight lines makes ten trapezia, and their total area is the total impulse. The sharp spike at ignition is covered by only three readings, so that part of the area is the least certain.
<svg viewBox="0 0 720 380">
  <path d="M90 320 L147 86 L204 221 L261 240.8 L318 242.6 L375 242.6 L432 244.4 L489 244.4 L546 246.2 L603 275 L660 320 Z" fill="#2f6b54" stroke="none"/>
  <path d="M147 86V320M204 221V320M261 240.8V320M318 242.6V320M375 242.6V320M432 244.4V320M489 244.4V320M546 246.2V320M603 275V320" stroke="#1b3a2d" stroke-width="2" fill="none"/>
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="236.3" x2="660" y2="236.3" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="8 6"/>
  <path d="M90 320 L147 86 L204 221 L261 240.8 L318 242.6 L375 242.6 L432 244.4 L489 244.4 L546 246.2 L603 275 L660 320" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="147" cy="86" r="5" fill="#eef3e2"/>
  <circle cx="204" cy="221" r="5" fill="#eef3e2"/>
  <circle cx="261" cy="240.8" r="5" fill="#eef3e2"/>
  <circle cx="318" cy="242.6" r="5" fill="#eef3e2"/>
  <circle cx="375" cy="242.6" r="5" fill="#eef3e2"/>
  <circle cx="432" cy="244.4" r="5" fill="#eef3e2"/>
  <circle cx="489" cy="244.4" r="5" fill="#eef3e2"/>
  <circle cx="546" cy="246.2" r="5" fill="#eef3e2"/>
  <circle cx="603" cy="275" r="5" fill="#eef3e2"/>
  <line x1="84" y1="230" x2="90" y2="230" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="140" x2="90" y2="140" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="50" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="232.5" y1="320" x2="232.5" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="375" y1="320" x2="375" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="517.5" y1="320" x2="517.5" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="320" x2="660" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <text x="76" y="325" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="76" y="235" fill="#a9bfb2" font-size="13" text-anchor="end">5</text>
  <text x="76" y="145" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="76" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">15</text>
  <text x="90" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="232.5" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <text x="375" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">1.0</text>
  <text x="517.5" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">1.5</text>
  <text x="660" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">2.0</text>
  <text x="375" y="372" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Thrust (N)</text>
  <text x="166" y="84" fill="#eef3e2" font-size="14">ignition spike: 13 N</text>
  <text x="375" y="290" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">area = total impulse, about 9.3 N s</text>
  <text x="560" y="222" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">average thrust 4.65 N</text>
</svg>
```

> [!real] The letter on a model rocket motor
> Hobby rocket motors are sold by total impulse, and the letter in the name is the class. An A motor delivers up to 2.5 N s, a B motor up to 5 N s, a C motor up to 10 N s, and each further letter doubles the upper limit. The motor in the example, at a little under 10 N s, is a C. The number after the letter is the average thrust in newtons. Two motors of the same class can feel completely different: one gives a short hard kick and the other a long gentle push, but the area under their thrust curves is the same.

> [!real] Why inertial navigation drifts
> Integration smooths out random noise, because positive and negative errors partly cancel. But it does the opposite to a steady error. If an accelerometer reads high by a tiny constant amount $b$, integrating once gives a velocity error $bt$ that grows with time, and integrating twice gives a position error $\tfrac12bt^{2}$. A bias of only $0.001\ \text{m/s}^2$, one ten-thousandth of $g$, becomes a position error of 180 m after ten minutes and 6.5 km after an hour. This is why the sensors in a submarine or airliner are extraordinarily precise, and why a phone or a drone, with cheap sensors, must keep correcting its inertial estimate with GPS or a camera. Sensor fusion is the subject of [[robotics/estimation]].

## Going deeper

### Second moments: integrals with a square in them

The centroid used the integral of $x\,dA$. Many engineering properties need the integral of $x^{2}$ instead, which weights material by the *square* of its distance from an axis. For a beam cross-section the **second moment of area** about the horizontal axis through the centroid is

$$I = \int y^{2}\,dA$$

For a rectangle of width $b$ and depth $h$, slice it into horizontal strips of area $b\,dy$, with $y$ running from $-h/2$ to $h/2$:

$$I = \int_{-h/2}^{h/2} y^{2}\,b\,dy = b\left[\frac{y^{3}}{3}\right]_{-h/2}^{h/2} = \frac{b}{3}\left(\frac{h^{3}}{8} + \frac{h^{3}}{8}\right) = \frac{bh^{3}}{12}$$

This is the formula you were handed in [[foundations/units]] for the stiffness of a strip. The cube explains why a ruler is easy to bend flat and almost impossible to bend on edge, and why material far from the centre does the most good, which is the idea behind the I-beam. The same integral with mass in place of area, $\int r^{2}\,dm$, is the moment of inertia that governs how hard a body is to spin; see [[foundations/rotation]].

### Euler's method: integrating a differential equation step by step

Numerical integration also solves differential equations that have no tidy solution. Suppose $dy/dt = f(t, y)$ and you know $y$ now. The linear approximation says that a short time $\Delta t$ later

$$y_{n+1} = y_n + f(t_n, y_n)\,\Delta t$$

Take that step, recompute the rate at the new point, and step again. This is **Euler's method**. It is how a game engine moves objects and how a flight simulator flies: compute the forces, find the acceleration, step the velocity, step the position, repeat. Its error is proportional to the step size, so practical codes use improved versions that sample the rate more than once per step, but the idea is the same.

### Worked example: how long does a tank take to drain?

A rain barrel has a constant cross-sectional area $A = 0.25\ \text{m}^2$. Water drains through a hole of diameter 15 mm at its base. Water leaves a hole at depth $h$ below the surface with speed $v = \sqrt{2gh}$ (Torricelli's law). The barrel starts with water 0.90 m deep. (a) Find the depth as a function of time and the time to empty. (b) How long does the first half of the depth take? (c) Check the first minute with one Euler step.

(a) In a short time $dt$ the volume leaving through the hole, of area $a$, is $a\,v\,dt$. The volume in the barrel changes by $A\,dh$. So

$$A\frac{dh}{dt} = -a\sqrt{2gh} \quad\Rightarrow\quad \frac{dh}{dt} = -k\sqrt{h} \qquad\text{with}\qquad k = \frac{a}{A}\sqrt{2g}$$

This is a first-order differential equation, but not the decay equation: the rate goes with the square root of $h$, not with $h$ itself. It is still separable.

$$h^{-1/2}\,dh = -k\,dt \quad\Rightarrow\quad \int_{H}^{h} h^{-1/2}\,dh = -k\int_0^t dt \quad\Rightarrow\quad 2\sqrt{h} - 2\sqrt{H} = -kt$$

$$h(t) = \left(\sqrt{H} - \tfrac12kt\right)^{2}$$

The barrel is empty when the bracket reaches zero:

$$T = \frac{2\sqrt{H}}{k} = \frac{A}{a}\sqrt{\frac{2H}{g}}$$

Numbers: $a = \pi \times 0.0075^{2} = 1.767 \times 10^{-4}\ \text{m}^2$, so $A/a = 1415$ and $k = \sqrt{2 \times 9.81}/1415 = 3.131 \times 10^{-3}\ \text{m}^{1/2}\text{/s}$.

$$T = 1415 \times \sqrt{\frac{2 \times 0.90}{9.81}} = 1415 \times 0.4284 = 606\ \text{s}$$

About ten minutes. Unlike an exponential decay, which never quite finishes, this tank empties in a finite time.

(b) Half depth means $\sqrt{h} = \sqrt{H}/\sqrt{2}$, so $\tfrac12kt = \sqrt{H}\,(1 - 1/\sqrt2)$ and

$$t = T\left(1 - \frac{1}{\sqrt2}\right) = 606 \times 0.2929 = 177\ \text{s}$$

The first half of the depth goes in 177 s and the second half takes the remaining 429 s, because the falling level drives the flow more and more weakly. At the initial outflow rate, $a\sqrt{2gH} = 0.743$ litres per second, the 225 litres would have gone in 303 s, exactly half the true time.

(c) Euler step with $\Delta t = 60\ \text{s}$: the initial rate is $-k\sqrt{H} = -3.131 \times 10^{-3} \times 0.9487 = -2.970 \times 10^{-3}\ \text{m/s}$, so

$$h_1 = 0.90 - 2.970 \times 10^{-3} \times 60 = 0.722\ \text{m}$$

The exact solution gives $h(60) = (0.9487 - 0.0939)^{2} = 0.731\ \text{m}$. One coarse step is 1.2% low, because it uses the starting rate for the whole minute while the true rate falls. With 10 s steps the error after five minutes is still only about 2% of the depth at that moment. Real orifices pass about 60% of the ideal flow, since the jet narrows as it leaves, so a real barrel would take correspondingly longer; see [[mechanical/fluid-mechanics]].

### What comes next

When a system stores energy in two ways, as a mass on a spring does, its equation contains a second derivative and its solutions can oscillate. Those second-order equations are met in [[mechanical/vibrations]] and [[electrical/transients]]. Integrals over areas and volumes, taken in two or three directions at once, give the centre of mass and moment of inertia of solid bodies and the flow through a pipe. The slicing idea never changes.

## Explore it

```lab
title: Charging towards a steady value
intro: A capacitor is connected through a resistor to a supply. Set the parts and the voltages, then move the time slider and watch the voltage, the current and the charge that has flowed.
var t = 2 | 0..20 step 0.1 | Time | s
var R = 10 | 1..100 step 1 | Resistance | kΩ
var C = 470 | 10..2200 step 10 | Capacitance | µF
var Vs = 9 | 0..12 step 0.5 | Supply voltage | V
var V0 = 0 | 0..12 step 0.5 | Starting voltage | V
out tau = R*1000*C*1e-6 | Time constant | s
out V = Vs + (V0 - Vs)*exp(-t/tau) | Capacitor voltage | V
out I = (Vs - V)/R | Current into the capacitor | mA
out Q = C*(V - V0)/1000 | Charge moved so far, the area under the current curve | mC
plot V vs t | Capacitor voltage against time
line target = Vs + (V0 - Vs)*0.368 | 63% of the way
try: Find the time at which the curve crosses the 63% line and compare it with the time constant. Double the resistance and predict the new crossing time before you look. Then set the starting voltage above the supply voltage: what happens to the sign of the current and of the charge moved? Finally, check with the numbers on screen that the charge moved equals the capacitance times the change in voltage.
```

## Formulas to know

- $\int_a^b f(x)\,dx = F(b) - F(a),\quad \dfrac{dF}{dx} = f$ :: the fundamental theorem: a definite integral is the change in an antiderivative
- $\int x^{n}\,dx = \dfrac{x^{n+1}}{n+1} + C$ :: power rule for integration, for $n \neq -1$
- $\int \dfrac{1}{x}\,dx = \ln x + C$ :: the missing case of the power rule; it produces the logarithm in the rocket equation
- $W = \int F\,dx$ :: work done by a force that varies with position
- $\bar{f} = \dfrac{1}{b-a}\int_a^b f\,dx$ :: mean value of a varying quantity
- $\bar{x} = \dfrac{\int x\,dA}{\int dA}$ :: centroid of an area; a distributed load acts through the centroid of its load diagram
- $F = \tfrac12\rho g wH^{2}$ :: force of water of depth $H$ on a vertical wall of width $w$, acting $H/3$ above the base
- $y = y_0e^{-t/\tau}$ :: solution of $dy/dt = -y/\tau$: exponential decay with time constant $\tau$
- $y = y_\infty + (y_0 - y_\infty)e^{-t/\tau}$ :: first-order approach from $y_0$ to a steady value $y_\infty$
- $t_{1/2} = \tau\ln 2$ :: half-life of an exponential decay
- $\Delta v = v_e\ln\dfrac{m_0}{m_1}$ :: Tsiolkovsky rocket equation
- $\int_a^b f\,dx \approx h\left(\tfrac12f_0 + f_1 + \dots + f_{n-1} + \tfrac12f_n\right)$ :: trapezium rule for equally spaced data
- $I = \int y^{2}\,dA = \dfrac{bh^{3}}{12}$ :: second moment of area of a rectangle about its centroid
- $y_{n+1} = y_n + f(t_n, y_n)\,\Delta t$ :: Euler's method for stepping a differential equation forward in time

## Watch out

- An indefinite integral needs a constant, and the constant is fixed by an initial condition. Starting a new phase of motion means new constants.
- The unit of an integral is the unit of the function times the unit of the variable. The area under a force-time graph is in N s, not N.
- Area below the axis is negative. The integral of velocity is displacement, not total distance travelled.
- $\int x^{-1}dx$ is $\ln x$, not $x^{0}/0$. The power rule fails for $n = -1$.
- The resultant of a triangular load or pressure acts at one third of the length from the large end, not at the middle.
- After one time constant a decay has fallen *to* 37%, which means it has fallen *by* 63%. Read which is asked.
- A time constant is not a half-life. The half-life is shorter: $0.693\tau$.
- Simpson's rule needs an even number of strips, and it is only better than the trapezium rule when the data are smooth.
- Integrating a sensor with a constant bias gives an error that grows without limit. Integrating twice makes it grow with the square of time.

## Check yourself

1. [mcq] The area under a graph of current (in amperes) against time (in seconds) represents
   - ( ) energy, in joules
   - (x) charge, in coulombs
   - ( ) power, in watts
   - ( ) voltage, in volts
   > $\int I\,dt$ has units of ampere seconds, which are coulombs. Current is the rate of flow of charge, so adding it up gives the charge.
2. [mcq] A robot's velocity is positive for 4 s and then negative for 2 s. The integral of its velocity over the 6 s gives
   - ( ) the total distance it travelled
   - (x) its net change in position
   - ( ) its average acceleration
   - ( ) its final speed
   > Area below the axis counts as negative, so the integral is the displacement. The total distance would need the integral of the speed, the magnitude of the velocity.
3. [mcq] What is $\int \dfrac{1}{m}\,dm$?
   - ( ) $-\dfrac{1}{m^{2}} + C$
   - ( ) $\dfrac{m^{0}}{0} + C$
   - (x) $\ln m + C$
   - ( ) $e^{m} + C$
   > The power rule fails for the power $-1$. The function whose derivative is $1/m$ is the natural logarithm. The first option is the derivative, not the integral.
4. [mcq] Water stands against a vertical wall. If the depth of water doubles, the total force on the wall becomes
   - ( ) twice as large
   - (x) four times as large
   - ( ) eight times as large
   - ( ) sixteen times as large
   > $F = \tfrac12\rho gwH^{2}$. The average pressure doubles and so does the wetted area. (The overturning moment, which goes with $H^{3}$, becomes eight times as large.)
5. [mcq] A beam carries a load that increases linearly from zero at the left end to a maximum at the right end. Where does the equivalent single force act?
   - ( ) at the middle
   - ( ) one third of the length from the left end
   - (x) two thirds of the length from the left end
   - ( ) at the right end
   > It acts through the centroid of the triangular load diagram, which is one third of the length from the large end, so two thirds from the pointed (left) end.
6. [mcq] A capacitor discharges through a resistor with time constant $\tau$. After a time $2\tau$, what fraction of its initial voltage remains?
   - ( ) 50%
   - ( ) 37%
   - (x) about 14%
   - ( ) zero
   > $e^{-2} = 0.135$. Each time constant multiplies the voltage by 0.368, and $0.368^{2} = 0.135$.
7. [mcq] Which equation describes a quantity that approaches a steady value $y_\infty$ exponentially?
   - ( ) $dy/dt = y_\infty$
   - ( ) $dy/dt = -t/\tau$
   - (x) $dy/dt = (y_\infty - y)/\tau$
   - ( ) $dy/dt = y\,y_\infty$
   > The rate is proportional to the remaining gap, so it shrinks as the quantity nears its final value. The first option gives a straight line that never levels off.
8. [mcq] An accelerometer has a small constant bias. After integrating twice to get position, the position error
   - ( ) stays constant
   - ( ) grows in proportion to time
   - (x) grows with the square of time
   - ( ) averages to zero
   > A constant acceleration error $b$ integrates to a velocity error $bt$ and then a position error $\tfrac12bt^{2}$.
9. [num] A go-kart starts from rest and its speed is $v = 3t$ m/s for the first 4 s. How far does it travel in that time, in metres?
   = 24 ± 0.2 m | calc: 0.5*3*4^2
   > $s = \int_0^4 3t\,dt = \big[1.5t^{2}\big]_0^4 = 24\ \text{m}$. It is also the area of a triangle of base 4 s and height 12 m/s.
10. [num] A spring has stiffness $800\ \text{N/m}$. How much work is needed to stretch it from an extension of 0.05 m to an extension of 0.15 m? Answer in joules.
   = 8 ± 0.1 J | calc: 0.5*800*(0.15^2-0.05^2)
   > $W = \int_{0.05}^{0.15}kx\,dx = \tfrac12k\,(0.15^{2} - 0.05^{2}) = 400 \times 0.020 = 8.0\ \text{J}$. It is not $\tfrac12k(0.10)^{2}$: the force is larger over this part of the stretch.
11. [num] The current drawn by a motor rises as $I = 2 + 0.5t$ amperes for 10 s. How much charge flows in that time, in coulombs?
   = 45 ± 0.5 C | calc: 2*10+0.25*10^2
   > $Q = \int_0^{10}(2 + 0.5t)\,dt = \big[2t + 0.25t^{2}\big]_0^{10} = 20 + 25 = 45\ \text{C}$.
12. [num] A sluice gate 3.0 m wide holds back water 2.5 m deep. Find the total force of the water on the gate, in kN. Take $\rho = 1000\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$.
   = 92 ± 1 kN | calc: 0.5*1000*9.81*3*2.5^2/1000
   > $F = \tfrac12\rho gwH^{2} = 0.5 \times 1000 \times 9.81 \times 3.0 \times 6.25 = 91\,970\ \text{N} \approx 92\ \text{kN}$, acting $2.5/3 = 0.83\ \text{m}$ above the base.
13. [num] A capacitor charged to 12 V discharges through a resistor with a time constant of 0.50 s. Find its voltage after 1.2 s, in volts.
   = 1.09 ± 0.02 V | calc: 12*exp(-1.2/0.5)
   > $V = 12\,e^{-1.2/0.50} = 12\,e^{-2.4} = 12 \times 0.0907 = 1.09\ \text{V}$.
14. [num] A temperature sensor responds to a sudden change with a time constant of 3.0 s. How long does it take to register 90% of the change, in seconds?
   = 6.91 ± 0.07 s | calc: 3*ln(10)
   > The remaining gap must fall to 10%: $e^{-t/\tau} = 0.10$, so $t = \tau\ln 10 = 3.0 \times 2.303 = 6.91\ \text{s}$.
15. [num] A rocket stage has an exhaust speed of 2500 m/s. Its mass falls from 500 kg to 150 kg as it burns. Find the speed it gains, in m/s, ignoring gravity and drag.
   = 3010 ± 30 m/s | calc: 2500*ln(500/150)
   > $\Delta v = v_e\ln(m_0/m_1) = 2500 \times \ln 3.333 = 2500 \times 1.204 = 3010\ \text{m/s}$.
16. [num] A go-kart's speed is logged every second: 0, 2.1, 3.9, 5.2 and 6.0 m/s at $t = 0, 1, 2, 3, 4\ \text{s}$. Use the trapezium rule to estimate the distance travelled, in metres.
   = 14.2 ± 0.1 m | calc: 1*(0/2+2.1+3.9+5.2+6.0/2)
   > $s \approx h(\tfrac12f_0 + f_1 + f_2 + f_3 + \tfrac12f_4) = 1 \times (0 + 2.1 + 3.9 + 5.2 + 3.0) = 14.2\ \text{m}$.
17. [num] Use Simpson's rule on the data of question 16 to estimate the distance, in metres.
   = 14.33 ± 0.1 m | calc: (1/3)*(0+4*2.1+2*3.9+4*5.2+6.0)
   > $s \approx \tfrac{h}{3}(f_0 + 4f_1 + 2f_2 + 4f_3 + f_4) = \tfrac13(0 + 8.4 + 7.8 + 20.8 + 6.0) = 14.33\ \text{m}$. The curve bends downwards, so the trapezium rule, which cuts the corners, reads slightly low.
18. [num] A T-shaped section has a flange 150 mm wide and 30 mm deep on top of a web 30 mm wide and 120 mm tall. Find the height of its centroid above the bottom of the web, in mm.
   = 101.7 ± 1 mm | calc: (30*120*60+150*30*135)/(30*120+150*30)
   > Web: area $3600\ \text{mm}^2$, centroid at 60 mm. Flange: area $4500\ \text{mm}^2$, centroid at $120 + 15 = 135\ \text{mm}$. $\bar{y} = (3600 \times 60 + 4500 \times 135)/8100 = (216\,000 + 607\,500)/8100 = 101.7\ \text{mm}$. The centroid lies in the web, just below the flange.
19. [num] An upright cylindrical tank of radius 1.0 m is full of water to a depth of 2.0 m. How much work is needed to pump all the water out over the top rim? Answer in kJ. Take $\rho = 1000\ \text{kg/m}^3$ and $g = 9.81\ \text{m/s}^2$.
   = 61.6 ± 0.6 kJ | calc: 1000*9.81*pi*1^2*2^2/2/1000
   > A thin layer at depth $z$ below the rim has mass $\rho\pi r^{2}dz$ and must be lifted a height $z$. $W = \int_0^{2}\rho g\pi r^{2}z\,dz = \rho g\pi r^{2}\,[z^{2}/2]_0^{2} = 1000 \times 9.81 \times \pi \times 1.0 \times 2.0 = 61\,600\ \text{J}$. Equivalently, the whole mass (6283 kg) is lifted through the depth of its centroid, 1.0 m.
20. [num] A 3D-printer nozzle at 210 °C is switched off in a room at 20 °C. Its temperature approaches room temperature with a time constant of 90 s. How long until it reaches 50 °C, in seconds?
   = 166 ± 2 s | calc: 90*ln((210-20)/(50-20))
   > The gap above room temperature decays: $T - 20 = 190\,e^{-t/90}$. Setting $T = 50$: $e^{-t/90} = 30/190$, so $t = 90\ln(190/30) = 90 \times 1.846 = 166\ \text{s}$.
21. [num] A drone's accelerometer has an uncorrected bias of $0.020\ \text{m/s}^2$ along one axis. If the flight controller relied on it alone, how large would the position error be after 60 s? Answer in metres.
   = 36 ± 0.4 m | calc: 0.5*0.02*60^2
   > Integrating twice: position error $= \tfrac12bt^{2} = 0.5 \times 0.020 \times 3600 = 36\ \text{m}$.
22. [num] A spacecraft with a final (dry) mass of 1200 kg must make a speed change of 4000 m/s using an engine with an exhaust speed of 3200 m/s. What mass of propellant does it need, in kg?
   = 2990 ± 30 kg | calc: 1200*(exp(4000/3200)-1)
   > $m_0/m_1 = e^{\Delta v/v_e} = e^{1.25} = 3.490$, so $m_0 = 4188\ \text{kg}$ and the propellant is $m_0 - m_1 = 4188 - 1200 = 2990\ \text{kg}$, two and a half times the dry mass.
23. [num] A $1000\ \mu\text{F}$ capacitor charged to 12 V discharges through a resistor. The power in the resistor is $V^{2}/R$. How much energy is dissipated in the resistor during the first time constant? Answer in mJ.
   = 62.3 ± 0.6 mJ | calc: 0.5*1000e-6*12^2*(1-exp(-2))*1000
   > With $V = V_0e^{-t/\tau}$ and $\tau = RC$: $E = \int_0^{\tau}\dfrac{V_0^{2}}{R}e^{-2t/\tau}dt = \dfrac{V_0^{2}}{R}\cdot\dfrac{\tau}{2}\left(1 - e^{-2}\right) = \tfrac12CV_0^{2}\,(1 - e^{-2})$. The resistance cancels. $\tfrac12 \times 10^{-3} \times 144 = 72\ \text{mJ}$, times $0.8647$, gives $62.3\ \text{mJ}$. Over all time the integral gives the full stored energy, $\tfrac12CV_0^{2}$.
24. [num] A water tank with a cross-sectional area of $1.2\ \text{m}^2$ drains through a hole of area $5.0\ \text{cm}^2$ in its base. The water is initially 1.5 m deep. Using Torricelli's law, find the time to empty, in seconds. Take $g = 9.81\ \text{m/s}^2$.
   = 1327 ± 15 s | calc: 1.2/5e-4*sqrt(2*1.5/9.81)
   > $T = \dfrac{A}{a}\sqrt{\dfrac{2H}{g}}$ with $a = 5.0 \times 10^{-4}\ \text{m}^2$: $A/a = 2400$ and $\sqrt{3.0/9.81} = 0.5530$, so $T = 1327\ \text{s}$, about 22 minutes.
25. [num] A steel ball of mass 10 g sinks from rest through thick oil. The drag force is $bv$ with $b = 0.50\ \text{kg/s}$, and buoyancy may be ignored. Its speed follows $v = v_t(1 - e^{-t/\tau})$ with $v_t = mg/b$ and $\tau = m/b$. How far does it fall in the first 0.10 s? Answer in mm. Take $g = 9.81\ \text{m/s}^2$.
   = 15.7 ± 0.2 mm | calc: 0.01*9.81/0.5*(0.1-0.02*(1-exp(-0.1/0.02)))*1000
   > $v_t = 0.010 \times 9.81/0.50 = 0.1962\ \text{m/s}$ and $\tau = 0.010/0.50 = 0.020\ \text{s}$. Distance $= \int_0^{t}v\,dt = v_t\big[t + \tau e^{-t/\tau}\big]_0^{t} = v_t\big(t - \tau(1 - e^{-t/\tau})\big) = 0.1962 \times (0.10 - 0.020 \times 0.9933) = 0.0157\ \text{m}$. The ball "loses" almost exactly one time constant's worth of travel, $v_t\tau$, while it gets up to speed.
26. [open] A student logs the acceleration of a model rocket at 100 readings per second and wants its height. Describe how to compute it, say what must be known besides the readings, and explain two reasons why the answer will be less accurate late in the flight than early.
   > Integrate numerically twice: use the trapezium rule on the acceleration samples to build up the velocity, then on the velocity to build up the height, adding one strip per reading. Each integration needs an initial condition: zero velocity and zero height on the pad. The sensor measures the force per unit mass it feels, so gravity must be accounted for (the reading on the pad is 1 g upwards and must be subtracted along the vertical), and the rocket's direction must be known if it does not fly straight up. Accuracy falls with time because (1) any constant bias in the sensor integrates to a velocity error growing with $t$ and a height error growing with $t^{2}$; (2) errors in orientation mean the wrong component of gravity is subtracted, and that error also accumulates; also random noise accumulates as a random walk, and saturation of the sensor during the burn loses area under the curve permanently. A good answer suggests correcting with a pressure altimeter, which does not drift.
27. [open] Explain why the total force of water on a dam wall acts one third of the way up from the base, and why doubling the height of water multiplies the overturning moment about the base by eight. Give the integrals.
   > Pressure at depth $z$ is $\rho gz$, so the load per unit height on a wall of width $w$ is $\rho gwz$, a triangle that is zero at the surface and greatest at the base. The total force is its area, $\int_0^H\rho gwz\,dz = \tfrac12\rho gwH^{2}$. It acts through the centroid of the triangle, which is one third of the height from the wide end, so $H/3$ above the base. This can be confirmed by the moment about the base: $\int_0^H\rho gwz(H - z)\,dz = \rho gwH^{3}/6$, and dividing by the force gives $H/3$. The moment is proportional to $H^{3}$ because doubling $H$ doubles the average pressure, doubles the area it acts on and doubles the lever arm: $2 \times 2 \times 2 = 8$.

## Key terms

- **Integral**: the limit of a sum of many small products; the accumulated total of a varying quantity, pictured as the area under its graph.
- **Definite integral**: an integral between two stated limits, giving a number.
- **Antiderivative**: a function whose derivative is the given function.
- **Constant of integration**: the undetermined constant in an indefinite integral, fixed by an initial condition.
- **Initial condition**: the known value of a quantity at the start, needed to pick out one solution.
- **Total impulse**: the integral of a force over time; the area under a thrust curve, in N s.
- **Centroid**: the average position of an area; the point through which the resultant of a uniform load on that area acts.
- **Distributed load**: a load spread along a length or over an area, described by its intensity at each point.
- **Differential equation**: an equation linking a quantity to its own rate of change.
- **Separation of variables**: solving a differential equation by gathering each variable on its own side and integrating both sides.
- **Time constant**: the time $\tau$ in which an exponential decay falls to 36.8% of its starting value.
- **Half-life**: the time for an exponentially decaying quantity to halve, $\tau\ln 2$.
- **Trapezium rule**: numerical integration that joins data points with straight lines.
- **Simpson's rule**: numerical integration that fits parabolas through groups of three points.
- **Euler's method**: solving a differential equation numerically by taking small steps along the current rate of change.
- **Second moment of area**: the integral of the square of distance from an axis over an area, which sets a beam's stiffness in bending.
