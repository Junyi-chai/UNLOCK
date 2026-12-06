---
id: derivatives
title: Rates of change: derivatives
stage: Mathematical tools
minutes: 85
summary: Turn any formula into a rate, find the best value of a design variable, predict the effect of a small change, and link the rates of quantities that change together.
real: How a rocket knows its speed from its height
keywords: derivative, differentiate, differentiation, rate of change, gradient, slope, tangent, dy/dx, velocity from position, acceleration, how fast is it changing, chain rule, product rule, quotient rule, power rule, exponential decay rate, maximum, minimum, optimise, optimisation, best size, most efficient speed, stationary point, turning point, second derivative, linear approximation, small change, sensitivity, small angle approximation, related rates, partial derivative, newton's method, maximum power transfer, best range speed, how do I find the peak
builds: model rocket, drone, rc plane, solar charger, speaker, robot arm, go-kart, water tank, bridge, battery pack, line follower, wind turbine
prereq: units
---

## First look

In its first two and a half minutes of flight the Saturn V moon rocket burned about 13 tonnes of propellant every second. That figure is not an amount of fuel. It is a **rate**: how fast the mass of the rocket was changing. Engineering is full of rates. Velocity is the rate of change of position. Current is the rate of flow of charge. Power is the rate of doing work. A design that is safe when a load is applied slowly can fail when the same load arrives quickly.

The **derivative** is the mathematical tool that turns a formula for a quantity into a formula for its rate of change. In this lesson you will learn what a derivative means, how to calculate one for any function you are likely to meet, and four things engineers do with them: find velocities and accelerations, find the best value of a design variable, predict the effect of a small change, and connect the rates of quantities that are tied together.

## Average and instantaneous rates

A flight computer in a hobby rocket records its altitude $h$ from a pressure sensor every half second during the motor burn:

| Time $t$ (s) | 0 | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|---|---|
| Altitude $h$ (m) | 0 | 3.2 | 13.5 | 32.1 | 60.0 | 98.4 | 148.5 |

How fast is the rocket climbing? Over the whole burn it rises 148.5 m in 3.0 s, an **average rate** of $148.5/3.0 = 49.5\ \text{m/s}$. But the rocket is plainly speeding up, so that number describes no particular moment. In general the average rate of change of $h$ between two times is

$$\frac{\Delta h}{\Delta t} = \frac{h(t_2) - h(t_1)}{t_2 - t_1}$$

On a graph of $h$ against $t$ this is the slope of the straight line joining the two points, called a **secant**. Between $t = 2$ and $t = 3$ it is $(148.5 - 60.0)/1 = 88.5\ \text{m/s}$.

To find the rate *at* $t = 2\ \text{s}$, shrink the interval. As the second point slides towards the first, the secant swings round and settles on the **tangent**, the line that just touches the curve at that point. The slope of the tangent is the **instantaneous rate of change**, and it is what a speedometer shows.

```figure
caption: Altitude of the rocket against time. The secant from 2 s to 3 s gives the average climb rate over that second, 88.5 m/s. The tangent at 2 s gives the speed at that instant, 66 m/s.
<svg viewBox="0 0 720 390">
  <line x1="90" y1="330" x2="680" y2="330" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="330" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="280" y1="330" x2="280" y2="336" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="470" y1="330" x2="470" y2="336" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="330" x2="660" y2="336" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="240" x2="90" y2="240" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="150" x2="90" y2="150" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="60" x2="90" y2="60" stroke="#a9bfb2" stroke-width="2"/>
  <text x="90" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="280" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="470" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="660" y="354" fill="#a9bfb2" font-size="13" text-anchor="middle">3</text>
  <text x="76" y="335" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="76" y="245" fill="#a9bfb2" font-size="13" text-anchor="end">50</text>
  <text x="76" y="155" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <text x="76" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">150</text>
  <text x="375" y="380" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="30" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 190)">Altitude (m)</text>
  <line x1="470" y1="222" x2="660" y2="222" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="660" y1="222" x2="660" y2="62.7" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="318" y1="317" x2="660" y2="103.2" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round"/>
  <line x1="470" y1="222" x2="660" y2="62.7" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <path d="M90.0 330.0 L109.0 329.8 L128.0 329.1 L147.0 328.0 L166.0 326.4 L185.0 324.3 L204.0 321.6 L223.0 318.5 L242.0 314.8 L261.0 310.5 L280.0 305.7 L299.0 300.3 L318.0 294.2 L337.0 287.6 L356.0 280.3 L375.0 272.3 L394.0 263.6 L413.0 254.3 L432.0 244.3 L451.0 233.5 L470.0 222.0 L489.0 209.7 L508.0 196.7 L527.0 182.9 L546.0 168.3 L565.0 152.8 L584.0 136.5 L603.0 119.4 L622.0 101.4 L641.0 82.5 L660.0 62.7" fill="none" stroke="#eef3e2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="470" cy="222" r="7" fill="#e4eeb2" stroke="#1b3a2d" stroke-width="2"/>
  <circle cx="660" cy="62.7" r="7" fill="#f0a173" stroke="#1b3a2d" stroke-width="2"/>
  <text x="565" y="244" fill="#a9bfb2" font-size="14" text-anchor="middle">Δt = 1 s</text>
  <text x="686" y="146" fill="#a9bfb2" font-size="14" transform="rotate(-90 686 146)" text-anchor="middle">Δh = 88.5 m</text>
  <text x="500" y="110" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">secant: 88.5 m/s</text>
  <text x="330" y="262" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">tangent at 2 s: 66 m/s</text>
  <text x="200" y="300" fill="#eef3e2" font-size="14" text-anchor="middle">altitude h(t)</text>
</svg>
```

> [!def] The derivative
> The derivative of a function $f$ at $x$ is the limit of the average rate of change as the interval shrinks to zero:
> $$\frac{df}{dx} = \lim_{\Delta x \to 0}\frac{f(x + \Delta x) - f(x)}{\Delta x}$$

Several notations mean the same thing. Leibniz's $\dfrac{df}{dx}$ shows what is changing with respect to what. Lagrange's $f'(x)$ is compact. For rates with respect to time, engineers often use Newton's dot: $\dot{h}$ means $dh/dt$. Finding a derivative is called **differentiation**.

Three things are worth fixing in your mind now.

- **A derivative has units.** They are the units of the quantity divided by the units of the variable. $dh/dt$ is in m/s. The rate of change of a beam's deflection along its length, $dy/dx$, is in metres per metre, so it is dimensionless: it is a slope.
- **The sign tells you the direction of change.** A positive derivative means the quantity is rising, a negative one that it is falling.
- **Not every rate is with respect to time.** $dP/dR$ tells you how the power in a circuit changes as you change a resistor. $dp/dz$ tells you how pressure changes with depth.

### Worked example: speed from altitude data

Using the table above, estimate the rocket's speed and acceleration at $t = 2.0\ \text{s}$.

With data instead of a formula you cannot take a limit. You can only use nearby points, and there are three ways to do it.

Forward difference, using the next point: $\dfrac{98.4 - 60.0}{0.5} = 76.8\ \text{m/s}$.

Backward difference, using the previous point: $\dfrac{60.0 - 32.1}{0.5} = 55.8\ \text{m/s}$.

Central difference, using the points on either side: $\dfrac{98.4 - 32.1}{1.0} = 66.3\ \text{m/s}$.

These data were generated from $h = 12t^{2} + 1.5t^{3}$, whose exact derivative at $t = 2$ (found with the rules in the next section) is $66.0\ \text{m/s}$. The central difference is within 0.5%. The one-sided estimates are off by 16%, because the curve bends: one overshoots and the other undershoots, and the central difference averages them.

Acceleration is the rate of change of velocity. Apply the same idea to the two one-sided velocities, which are best thought of as the speeds at $t = 1.75$ and $t = 2.25\ \text{s}$:

$$a \approx \frac{76.8 - 55.8}{0.5} = 42\ \text{m/s}^2$$

That is 4.3 times the acceleration of free fall. This is how a flight computer with only a pressure sensor works out when the motor has burned out: it watches for the acceleration to turn negative.

> [!watch] Differentiating noisy data
> A difference divides a small change by a small interval. If each altitude reading has a random error of 0.5 m, a difference over 0.5 s can be wrong by 2 m/s, and the acceleration by far more. Differentiation amplifies noise. Real systems smooth the data first, or use a longer interval. The same problem appears in the derivative term of a controller; see [[robotics/pid]].

## From first principles to rules

Take $f(x) = x^{2}$ and apply the definition:

$$\frac{f(x + \Delta x) - f(x)}{\Delta x} = \frac{x^{2} + 2x\,\Delta x + \Delta x^{2} - x^{2}}{\Delta x} = 2x + \Delta x$$

As $\Delta x \to 0$ this becomes $2x$. So $\dfrac{d}{dx}(x^{2}) = 2x$. The same expansion for $x^{3}$ gives $3x^{2}$, and the pattern holds for every power, whole or fractional, positive or negative:

$$\frac{d}{dx}\left(x^{n}\right) = n\,x^{n-1}$$

This is the **power rule**. It covers roots and reciprocals too, since $\sqrt{x} = x^{1/2}$ and $1/x^{2} = x^{-2}$.

Two more rules follow directly from the definition. A constant factor passes straight through, and a sum is differentiated term by term:

$$\frac{d}{dx}\big(c\,f\big) = c\,\frac{df}{dx} \qquad\qquad \frac{d}{dx}\big(f + g\big) = \frac{df}{dx} + \frac{dg}{dx}$$

The derivative of a constant is zero, because a constant does not change. With these you can differentiate any polynomial. For the rocket, $h = 12t^{2} + 1.5t^{3}$ gives

$$v = \frac{dh}{dt} = 24t + 4.5t^{2} \qquad\qquad a = \frac{dv}{dt} = 24 + 9t$$

At $t = 2$: $v = 48 + 18 = 66\ \text{m/s}$ and $a = 42\ \text{m/s}^2$, as the data suggested.

A few other functions appear constantly in engineering. Their derivatives are worth knowing by heart.

| Function $f(x)$ | Derivative $df/dx$ | Where it appears |
|---|---|---|
| $x^{n}$ | $n x^{n-1}$ | areas, volumes, drag, beam formulas |
| $\sin x$ | $\cos x$ | vibration, alternating current, rotation |
| $\cos x$ | $-\sin x$ | the same |
| $e^{x}$ | $e^{x}$ | growth, decay, charging and cooling |
| $\ln x$ | $1/x$ | rocket equation, decibels, entropy |

The results for sine and cosine are only true when $x$ is in **radians**. This is the real reason engineers use radians. The exponential function $e^{x}$ is the one function that equals its own derivative. That property is why it describes every process whose rate of change is proportional to its present size.

### The second derivative

The derivative of a derivative is the **second derivative**, written $\dfrac{d^{2}f}{dx^{2}}$ or $f''(x)$. For motion along a line with position $s$:

$$v = \frac{ds}{dt} \qquad\qquad a = \frac{dv}{dt} = \frac{d^{2}s}{dt^{2}}$$

Geometrically, the second derivative measures how the slope is changing, which is how the curve bends. Where $f'' > 0$ the curve bends upwards like a bowl. Where $f'' < 0$ it bends downwards like a dome. In structures this has a direct physical meaning: the bending moment in a beam is proportional to the second derivative of its deflected shape, as you will see in [[civil/bending]].

> [!real] Thirteen tonnes a second
> The five F-1 engines of the Saturn V first stage together consumed about 13 tonnes of kerosene and liquid oxygen each second, and ejected it at about 2.6 km/s. The thrust of a rocket is the mass flow rate times the exhaust speed: $13\,000\ \text{kg/s} \times 2600\ \text{m/s} \approx 34\ \text{MN}$, enough to lift a vehicle of nearly 3000 tonnes. The mass flow rate $dm/dt$ is a derivative, and because the mass fell every second while the thrust did not, the acceleration climbed throughout the burn. Rockets are treated in [[aerospace/rockets-orbits]].

## The chain, product and quotient rules

Real formulas are built by combining simple functions. Three rules handle every combination.

### The chain rule

A function inside another function is called a composite function. If $y$ depends on $u$, and $u$ depends on $x$, then

$$\frac{dy}{dx} = \frac{dy}{du}\times\frac{du}{dx}$$

Rates multiply. Think of a gear train: if gear A turns 3 times for each turn of B, and B turns 2 times for each turn of C, then A turns 6 times for each turn of C.

In practice: differentiate the outer function, leaving the inside alone, then multiply by the derivative of the inside. The cases you will use most are

$$\frac{d}{dt}\sin(\omega t) = \omega\cos(\omega t) \qquad \frac{d}{dt}e^{kt} = k\,e^{kt} \qquad \frac{d}{dx}(ax + b)^{n} = n\,a\,(ax + b)^{n-1}$$

### Worked example: the current from a discharging capacitor

A $470\ \mu\text{F}$ capacitor charged to 9.0 V is discharged through a $10\ \text{k}\Omega$ resistor. Its voltage follows $V = V_0e^{-t/\tau}$, where the time constant is $\tau = RC$. Find the rate of change of voltage at $t = 0$ and at $t = 3.0\ \text{s}$, and the current at $t = 3.0\ \text{s}$. A capacitor's current is $I = C\,dV/dt$.

Time constant: $\tau = 10\,000 \times 470 \times 10^{-6} = 4.7\ \text{s}$.

The exponent is $-t/\tau$, a constant $-1/\tau$ times $t$. By the chain rule:

$$\frac{dV}{dt} = V_0 \times \left(-\frac{1}{\tau}\right)e^{-t/\tau} = -\frac{V}{\tau}$$

The rate of fall is the present voltage divided by the time constant. This is the signature of exponential decay: the rate is proportional to what is left.

At $t = 0$: $\dfrac{dV}{dt} = -\dfrac{9.0}{4.7} = -1.91\ \text{V/s}$.

At $t = 3.0\ \text{s}$: $V = 9.0\,e^{-3.0/4.7} = 9.0 \times 0.5282 = 4.75\ \text{V}$, so $\dfrac{dV}{dt} = -\dfrac{4.75}{4.7} = -1.01\ \text{V/s}$.

The current leaving the capacitor has magnitude

$$I = C\left|\frac{dV}{dt}\right| = 470 \times 10^{-6} \times 1.01 = 4.75 \times 10^{-4}\ \text{A} = 0.475\ \text{mA}$$

Check with Ohm's law for the resistor: $I = V/R = 4.75/10\,000 = 0.475\ \text{mA}$. The two agree, as they must, because the same current flows through both. Notice also that if the voltage kept falling at its initial rate of 1.91 V/s it would reach zero after exactly $9.0/1.91 = 4.7\ \text{s}$, one time constant. That gives a quick way to read $\tau$ from a graph: draw the tangent at the start. Capacitor circuits continue in [[electrical/transients]].

### Worked example: how hard does a speaker cone accelerate?

A loudspeaker cone playing a 100 Hz tone moves as $x = A\sin(\omega t)$ with amplitude $A = 2.0\ \text{mm}$. Find its greatest speed and greatest acceleration. The moving parts have mass 15 g. What peak force must the voice coil supply?

The angular frequency is $\omega = 2\pi f = 2\pi \times 100 = 628.3\ \text{rad/s}$. Differentiate twice, using the chain rule each time:

$$v = \frac{dx}{dt} = A\omega\cos(\omega t) \qquad\qquad a = \frac{dv}{dt} = -A\omega^{2}\sin(\omega t)$$

Sine and cosine never exceed 1, so the peak values are

$$v_{\max} = A\omega = 0.0020 \times 628.3 = 1.26\ \text{m/s}$$

$$a_{\max} = A\omega^{2} = 0.0020 \times 628.3^{2} = 790\ \text{m/s}^2$$

That is about 80 times the acceleration of free fall, from a movement of 2 mm. The peak force is $F = ma = 0.015 \times 790 = 11.8\ \text{N}$.

Each differentiation multiplied the amplitude by $\omega$. So at ten times the frequency, the same 2 mm movement would need 100 times the acceleration and force. This is why a tweeter, which handles high frequencies, is small and light and moves only a fraction of a millimetre, and why a woofer needs a large cone to move enough air at low frequency. Notice too that $a = -\omega^{2}x$: the acceleration is always proportional to the displacement and opposite to it. That is the defining equation of simple harmonic motion, studied in [[mechanical/vibrations]].

### The product rule

If $u$ and $v$ both depend on $x$:

$$\frac{d}{dx}(uv) = u\,\frac{dv}{dx} + v\,\frac{du}{dx}$$

To see why, picture a rectangle with sides $u$ and $v$. When $x$ changes a little, the sides grow by $\Delta u$ and $\Delta v$, and the area grows by two thin strips, $u\,\Delta v$ and $v\,\Delta u$, plus a tiny corner $\Delta u\,\Delta v$ that vanishes in the limit. (You met this picture in [[foundations/units]], where it explained why relative uncertainties add.)

For example, the electrical power from a battery is $P = VI$. If the voltage is sagging at $0.5\ \text{V/s}$ while the current rises at $0.3\ \text{A/s}$, then at a moment when $V = 10\ \text{V}$ and $I = 3.2\ \text{A}$ the power is changing at

$$\frac{dP}{dt} = V\frac{dI}{dt} + I\frac{dV}{dt} = 10 \times 0.3 + 3.2 \times (-0.5) = 1.4\ \text{W/s}$$

### The quotient rule

For one function divided by another:

$$\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\,\dfrac{du}{dx} - u\,\dfrac{dv}{dx}}{v^{2}}$$

It is the product rule applied to $u \times v^{-1}$, with the chain rule for $v^{-1}$. The order matters in the numerator: "bottom times derivative of top, minus top times derivative of bottom".

## Optimisation: finding the best design

Design is a search for the best value of something: the lightest beam, the longest flight, the most power. If the quantity you care about is a smooth function of a design variable, the derivative finds the best value for you.

At the top of a hill or the bottom of a valley the tangent is horizontal. So at a maximum or a minimum inside the range of the variable,

$$\frac{df}{dx} = 0$$

Points where this holds are called **stationary points**. The second derivative tells you which kind you have found:

- $f'' < 0$: the curve bends downwards, so it is a **maximum**;
- $f'' > 0$: the curve bends upwards, so it is a **minimum**;
- $f'' = 0$: the test is inconclusive, and you must look at the sign of $f'$ on each side.

The method for an engineering problem is:

1. Write the quantity to be optimised as a function of one variable. If there are two variables, use a **constraint** (a fixed volume, a fixed budget, the geometry) to eliminate one.
2. Differentiate and set the derivative to zero. Solve.
3. Check that it is the kind of stationary point you want.
4. Check the ends of the allowed range. The best design may sit on a limit, where the derivative is not zero.
5. Substitute back to find the optimum value, and ask whether it makes physical sense.

### Worked example: maximum power transfer

A battery has an electromotive force (EMF) $\mathcal{E} = 12\ \text{V}$ and an internal resistance $r = 2.0\ \Omega$. It is connected to a load resistor $R$. What value of $R$ receives the most power, and how much?

The current is $I = \mathcal{E}/(R + r)$, and the power in the load is $P = I^{2}R$:

$$P(R) = \frac{\mathcal{E}^{2}R}{(R + r)^{2}}$$

Use the quotient rule with $u = \mathcal{E}^{2}R$ and $v = (R + r)^{2}$, so $du/dR = \mathcal{E}^{2}$ and $dv/dR = 2(R + r)$:

$$\frac{dP}{dR} = \frac{(R + r)^{2}\,\mathcal{E}^{2} - \mathcal{E}^{2}R \times 2(R + r)}{(R + r)^{4}} = \frac{\mathcal{E}^{2}\,\big[(R + r) - 2R\big]}{(R + r)^{3}} = \frac{\mathcal{E}^{2}(r - R)}{(R + r)^{3}}$$

This is zero when $R = r$. For $R < r$ the derivative is positive (power rising) and for $R > r$ it is negative (power falling), so it is a maximum. The load gets the most power when its resistance equals the internal resistance of the source:

$$P_{\max} = \frac{\mathcal{E}^{2}r}{(2r)^{2}} = \frac{\mathcal{E}^{2}}{4r} = \frac{12^{2}}{4 \times 2.0} = 18\ \text{W}$$

Check the ends of the range. At $R = 0$ (a short circuit) the current is large but the load has no voltage across it, so $P = 0$. As $R \to \infty$ the current falls to zero, so again $P \to 0$. The maximum is inside the range.

Now ask whether it makes sense. At $R = r$ the same current flows through both resistances, so the battery wastes as much power heating itself as it delivers: the efficiency is only 50%. You match resistances to extract the most signal from a weak source such as an antenna or a sensor. You do *not* do it with a battery pack, where efficiency matters more and loads are kept much larger than $r$. This result is proved for general circuits in [[electrical/dc-analysis]].

```figure
caption: Power delivered to the load against load resistance, for a 12 V source with 2 Ω internal resistance. The tangent is horizontal at the maximum, where the load equals the internal resistance.
<svg viewBox="0 0 720 380">
  <line x1="90" y1="320" x2="680" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="320" x2="90" y2="30" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="204" y1="320" x2="204" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="318" y1="320" x2="318" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="432" y1="320" x2="432" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="546" y1="320" x2="546" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="660" y1="320" x2="660" y2="326" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="250" x2="90" y2="250" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="180" x2="90" y2="180" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="110" x2="90" y2="110" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="84" y1="40" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="90" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="204" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">2</text>
  <text x="318" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">4</text>
  <text x="432" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">6</text>
  <text x="546" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">8</text>
  <text x="660" y="344" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="76" y="255" fill="#a9bfb2" font-size="13" text-anchor="end">5</text>
  <text x="76" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">10</text>
  <text x="76" y="115" fill="#a9bfb2" font-size="13" text-anchor="end">15</text>
  <text x="76" y="45" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <text x="375" y="372" fill="#a9bfb2" font-size="15" text-anchor="middle">Load resistance R (Ω)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Power in load (W)</text>
  <line x1="204" y1="68" x2="204" y2="320" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="124" y1="68" x2="300" y2="68" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <path d="M90.0 320.0 L101.4 236.7 L112.8 180.0 L124.2 141.1 L135.6 114.3 L147.0 96.0 L158.4 83.8 L169.8 75.8 L181.2 71.1 L192.6 68.7 L204.0 68.0 L215.4 68.6 L226.8 70.1 L238.2 72.3 L249.6 75.0 L261.0 78.1 L272.4 81.4 L283.8 84.9 L295.2 88.6 L306.6 92.3 L318.0 96.0 L329.4 99.7 L340.8 103.4 L352.2 107.1 L363.6 110.7 L375.0 114.3 L386.4 117.8 L397.8 121.2 L409.2 124.5 L420.6 127.8 L432.0 131.0 L443.4 134.1 L454.8 137.1 L466.2 140.1 L477.6 143.0 L489.0 145.8 L500.4 148.5 L511.8 151.2 L523.2 153.8 L534.6 156.3 L546.0 158.7 L557.4 161.1 L568.8 163.4 L580.2 165.7 L591.6 167.9 L603.0 170.0 L614.4 172.1 L625.8 174.2 L637.2 176.2 L648.6 178.1 L660.0 180.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="204" cy="68" r="7" fill="#f0a173" stroke="#1b3a2d" stroke-width="2"/>
  <text x="318" y="56" fill="#f0a173" font-size="15" font-weight="600">maximum 18 W: slope is zero</text>
  <text x="216" y="300" fill="#a9bfb2" font-size="14">R = r = 2 Ω</text>
  <text x="128" y="210" fill="#eef3e2" font-size="14">slope</text>
  <text x="128" y="230" fill="#eef3e2" font-size="14">positive</text>
  <text x="470" y="120" fill="#eef3e2" font-size="14">slope negative</text>
</svg>
```

> [!real] A solar charger that hunts for a zero slope
> The power from a solar panel depends on the voltage it is operated at. At too low a voltage the panel gives plenty of current but little power, and at too high a voltage the current collapses. In between there is one maximum power point, and it moves as clouds pass and the panel warms. A maximum power point tracking (MPPT) charge controller finds it without any formula. In the common "perturb and observe" method it nudges the operating voltage a little, measures whether the power rose or fell, and keeps stepping in the direction that raises the power. It is hunting, many times a second, for the point where $dP/dV = 0$. See [[energy/solar-pv]].

### Worked example: the strongest beam from a log

A rectangular beam is to be sawn from a round log of diameter $D = 300\ \text{mm}$. The bending strength of a rectangular beam of width $b$ and depth $h$ is proportional to $bh^{2}$. Find the dimensions of the strongest beam. How much stronger is it than the largest square beam?

```figure
caption: A rectangular beam cut from a round log. The corners must lie on the circle, so the width b and depth h are tied together by Pythagoras: b² + h² = D².
<svg viewBox="0 0 720 380">
  <circle cx="250" cy="190" r="150" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5"/>
  <circle cx="250" cy="190" r="104" fill="none" stroke="#2f6b54" stroke-width="2"/>
  <circle cx="250" cy="190" r="58" fill="none" stroke="#2f6b54" stroke-width="2"/>
  <rect x="163.4" y="67.5" width="173.2" height="245" fill="#2f6b54" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round"/>
  <line x1="163.4" y1="312.5" x2="336.6" y2="67.5" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="7 6"/>
  <text x="270" y="214" fill="#f0a173" font-size="16" font-weight="600">D</text>
  <line x1="163.4" y1="350" x2="336.6" y2="350" stroke="#eef3e2" stroke-width="2"/>
  <line x1="163.4" y1="342" x2="163.4" y2="358" stroke="#eef3e2" stroke-width="2"/>
  <line x1="336.6" y1="342" x2="336.6" y2="358" stroke="#eef3e2" stroke-width="2"/>
  <text x="250" y="372" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">b</text>
  <line x1="60" y1="67.5" x2="60" y2="312.5" stroke="#eef3e2" stroke-width="2"/>
  <line x1="52" y1="67.5" x2="68" y2="67.5" stroke="#eef3e2" stroke-width="2"/>
  <line x1="52" y1="312.5" x2="68" y2="312.5" stroke="#eef3e2" stroke-width="2"/>
  <text x="40" y="196" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">h</text>
  <text x="450" y="90" fill="#a9bfb2" font-size="15">constraint</text>
  <text x="450" y="116" fill="#eef3e2" font-size="17" font-weight="600">b² + h² = D²</text>
  <text x="450" y="166" fill="#a9bfb2" font-size="15">strength goes with</text>
  <text x="450" y="192" fill="#eef3e2" font-size="17" font-weight="600">b h² = b (D² − b²)</text>
  <text x="450" y="242" fill="#a9bfb2" font-size="15">strongest when</text>
  <text x="450" y="268" fill="#e4eeb2" font-size="17" font-weight="600">b = D/√3,  h = √2 b</text>
  <text x="450" y="304" fill="#a9bfb2" font-size="14">for D = 300 mm:</text>
  <text x="450" y="326" fill="#a9bfb2" font-size="14">173 mm wide, 245 mm deep</text>
</svg>
```

There are two variables, $b$ and $h$, and one constraint. The diagonal of the rectangle is a diameter of the log, so $b^{2} + h^{2} = D^{2}$. Use it to eliminate $h$:

$$S(b) = b\,h^{2} = b\,(D^{2} - b^{2}) = D^{2}b - b^{3}$$

Differentiate with respect to $b$ and set to zero:

$$\frac{dS}{db} = D^{2} - 3b^{2} = 0 \quad\Rightarrow\quad b = \frac{D}{\sqrt{3}}$$

The second derivative is $-6b$, which is negative, so this is a maximum. Then

$$h^{2} = D^{2} - \frac{D^{2}}{3} = \frac{2D^{2}}{3} \quad\Rightarrow\quad h = D\sqrt{\tfrac{2}{3}} = \sqrt{2}\,b$$

For $D = 300\ \text{mm}$: $b = 173\ \text{mm}$ and $h = 245\ \text{mm}$. The strongest beam is about 1.4 times as deep as it is wide.

The largest square has side $D/\sqrt{2} = 212\ \text{mm}$, giving $bh^{2} = 212.1^{3} = 9.55 \times 10^{6}\ \text{mm}^3$. The optimum gives $173.2 \times 244.9^{2} = 1.039 \times 10^{7}\ \text{mm}^3$. The ratio is 1.089: the optimised beam is 9% stronger and uses 6% less timber. Depth matters more than width because strength goes with $h^{2}$. That idea, pushed further, leads to the I-beam.

> [!real] Why drinks cans are not the "best" shape
> A closed cylinder that holds a fixed volume $V$ with the least surface area has its height equal to its diameter. For 330 ml that is 75 mm across and 75 mm tall. A real 330 ml can is about 66 mm across and 115 mm tall. The simple calculation assumes that metal costs the same everywhere, but the ends of a can are two to three times thicker than the wall, because the ends must resist the internal pressure by bending while the thin wall is simply held in tension. When the ends cost more per unit area the optimum shifts to a taller, narrower shape. The lesson is general: the answer to an optimisation is only as good as the function you chose to optimise.

## Linear approximation: the effect of a small change

Zoom in far enough on any smooth curve and it looks like a straight line: its tangent. So for a small change $\Delta x$, the function changes by about the slope times the change:

$$f(x + \Delta x) \approx f(x) + \frac{df}{dx}\,\Delta x$$

This is the **linear approximation**. It is one of the most used ideas in engineering, for three reasons.

**It gives sensitivities.** The derivative $df/dx$ is exactly "how much the output changes per unit change of input". For a power law $f = kx^{n}$, dividing $\Delta f \approx knx^{n-1}\Delta x$ by $f$ gives

$$\frac{\Delta f}{f} \approx n\,\frac{\Delta x}{x}$$

A 1% change in $x$ gives an $n$% change in $f$. This is the rule for uncertainty in powers from [[foundations/units]], now derived. The period of a pendulum goes as $\sqrt{\ell}$, so a brass rod that lengthens by 0.02% on a warm day slows a clock by 0.01%, about 9 seconds a day.

**It simplifies awkward functions.** Near $x = 0$:

$$\sin x \approx x \qquad \cos x \approx 1 \qquad \tan x \approx x \qquad e^{x} \approx 1 + x \qquad (1 + x)^{n} \approx 1 + nx$$

with $x$ in radians for the first three. The small-angle forms are behind much of structural and control engineering, where deflections and tilt angles are small. At $x = 0.1\ \text{rad}$ (5.7°) the error in $\sin x \approx x$ is only 0.17%.

**It turns non-linear problems into linear ones**, which are far easier to solve. This is called linearisation; see [[robotics/modelling]].

As an example, the acceleration of free fall at a height $h$ above the Earth's surface is $g(h) = g_0R^{2}/(R + h)^{2}$, where $R = 6371\ \text{km}$ is the Earth's radius and $g_0 = 9.81\ \text{m/s}^2$. Write it as $g_0(1 + h/R)^{-2}$ and apply $(1 + x)^{n} \approx 1 + nx$ with $n = -2$:

$$g(h) \approx g_0\left(1 - \frac{2h}{R}\right)$$

| Height | Exact $g$ ($\text{m/s}^2$) | Linear approximation | Error |
|---|---|---|---|
| 10 km (airliner) | 9.7793 | 9.7792 | 0.001% |
| 100 km | 9.509 | 9.502 | 0.07% |
| 400 km (space station) | 8.685 | 8.578 | 1.2% |
| 2000 km | 5.68 | 3.65 | 36% |

The approximation is superb for small changes and useless for large ones. Always ask whether your change is small compared with the scale over which the function bends.

> [!key] The tangent is the best straight-line model
> Near a chosen point, a smooth function behaves like its tangent line. The derivative is the one number that captures that local behaviour.

## Related rates

When two quantities are linked by an equation, their rates of change are linked too. Differentiate the equation with respect to time, using the chain rule, and you get a relation between the rates.

The standard example is a tank. For an upright cylinder of radius $r$ filled to depth $h$, the volume is $V = \pi r^{2}h$. Differentiate with respect to time, with $r$ constant:

$$\frac{dV}{dt} = \pi r^{2}\,\frac{dh}{dt}$$

So a pump delivering 2.0 litres per second ($0.0020\ \text{m}^3\text{/s}$) into a tank of radius 0.40 m raises the level at $0.0020/(\pi \times 0.40^{2}) = 0.0040\ \text{m/s}$, or 4 mm each second. For a shape whose cross-section changes with depth, such as a conical hopper, the same flow raises the level quickly when the level is low and slowly when it is high.

The method:

1. Write the equation that links the quantities at every instant. Do not put in the numbers for a particular moment yet.
2. Differentiate both sides with respect to time. Every variable that changes gets a rate attached by the chain rule.
3. Now substitute the values at the moment of interest and solve for the unknown rate.

### Worked example: tracking a rocket with a camera

A tracking camera stands 500 m from a launch pad. A rocket climbs vertically. At the moment it is 1200 m high it is moving at 150 m/s. (a) How fast must the camera tilt to follow it? (b) How fast is the distance from camera to rocket increasing? (c) For a rocket climbing at this constant speed, when is the tilt rate greatest?

```figure
caption: The camera, the pad and the rocket form a right-angled triangle whose base d is fixed. As the height h grows, the elevation angle θ and the line-of-sight distance s both change, at rates tied to the rocket's speed.
<svg viewBox="0 0 720 370">
  <defs>
    <marker id="apr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="40" y1="310" x2="690" y2="310" stroke="#a9bfb2" stroke-width="2.5"/>
  <path d="M100 310L112 286H132L144 310Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="122" cy="280" r="9" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="122" y1="280" x2="572" y2="110" stroke="#e4eeb2" stroke-width="2.5" stroke-dasharray="8 7"/>
  <line x1="122" y1="280" x2="580" y2="280" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 6"/>
  <line x1="580" y1="280" x2="580" y2="140" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 6"/>
  <path d="M202 280A80 80 0 0 0 196.8 251.7" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <text x="214" y="270" fill="#eef3e2" font-size="16" font-weight="600">θ</text>
  <g class="bob">
    <path d="M580 70C592 86 594 104 594 138H566C566 104 568 86 580 70Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M566 124L554 142H566ZM594 124L606 142H594Z" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
    <path class="pulse" d="M572 142L580 168L588 142Z" fill="#f0a173"/>
  </g>
  <line x1="622" y1="130" x2="622" y2="62" stroke="#f0a173" stroke-width="4" marker-end="url(#apr)"/>
  <text x="634" y="92" fill="#f0a173" font-size="15" font-weight="600">dh/dt</text>
  <rect x="556" y="296" width="48" height="14" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="122" y="340" fill="#eef3e2" font-size="14" text-anchor="middle">camera</text>
  <text x="580" y="340" fill="#eef3e2" font-size="14" text-anchor="middle">launch pad</text>
  <text x="350" y="340" fill="#a9bfb2" font-size="15" text-anchor="middle">d = 500 m (fixed)</text>
  <text x="600" y="226" fill="#a9bfb2" font-size="15">h</text>
  <text x="330" y="176" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle" transform="rotate(-20.7 330 176)">line of sight, s</text>
</svg>
```

(a) The link between the angle and the height is $\tan\theta = h/d$, so $\theta = \tan^{-1}(h/d)$. The derivative of $\tan^{-1}u$ is $1/(1 + u^{2})$, and by the chain rule with $u = h/d$:

$$\frac{d\theta}{dt} = \frac{1}{1 + (h/d)^{2}} \times \frac{1}{d}\,\frac{dh}{dt} = \frac{d}{d^{2} + h^{2}}\,\frac{dh}{dt}$$

Only now substitute:

$$\frac{d\theta}{dt} = \frac{500}{500^{2} + 1200^{2}} \times 150 = \frac{75\,000}{1\,690\,000} = 0.0444\ \text{rad/s}$$

That is $0.0444 \times 180/\pi = 2.5^\circ$ per second.

(b) The distance is tied to the height by Pythagoras: $s^{2} = d^{2} + h^{2}$. Differentiate both sides with respect to time. The left side is $2s\,ds/dt$ by the chain rule, the constant $d^{2}$ gives zero, and the right side gives $2h\,dh/dt$:

$$2s\frac{ds}{dt} = 2h\frac{dh}{dt} \quad\Rightarrow\quad \frac{ds}{dt} = \frac{h}{s}\,\frac{dh}{dt}$$

At this moment $s = \sqrt{500^{2} + 1200^{2}} = 1300\ \text{m}$, so $ds/dt = (1200/1300) \times 150 = 138\ \text{m/s}$. This is the quantity a radar measures directly from the Doppler shift.

(c) In $d\theta/dt = d\,v/(d^{2} + h^{2})$ the denominator is smallest when $h = 0$. So the camera must turn fastest at lift-off, at $v/d = 150/500 = 0.30\ \text{rad/s}$ ($17^\circ$ per second) for this speed, and more and more slowly as the rocket climbs. Standing further back makes tracking easier: the peak rate falls as $1/d$.

## Functions of several variables: partial derivatives

Almost nothing in engineering depends on just one thing. The lift on a wing depends on air density, speed, area and the lift coefficient:

$$L = \tfrac12\rho v^{2}SC_L$$

To ask "how does lift change with speed?" you must say what happens to the other variables. The natural answer is: hold them fixed. The rate of change of a function with respect to one variable, with all the others held constant, is a **partial derivative**, written with a curly $\partial$:

$$\frac{\partial L}{\partial v} = \rho v S C_L \qquad\qquad \frac{\partial L}{\partial C_L} = \tfrac12\rho v^{2}S$$

To calculate one, treat every other variable as a constant and differentiate as usual. Nothing else is new.

For a model aircraft with $\rho = 1.225\ \text{kg/m}^3$, $v = 15\ \text{m/s}$, $S = 0.30\ \text{m}^2$ and $C_L = 0.50$, the lift is $20.7\ \text{N}$ and

$$\frac{\partial L}{\partial v} = 1.225 \times 15 \times 0.30 \times 0.50 = 2.76\ \text{N per m/s} \qquad \frac{\partial L}{\partial C_L} = 41.3\ \text{N per unit of } C_L$$

If several inputs change by small amounts at once, the changes in the output add. This is the linear approximation in several variables, called the **total differential**:

$$\Delta L \approx \frac{\partial L}{\partial v}\,\Delta v + \frac{\partial L}{\partial C_L}\,\Delta C_L$$

A gust that raises the airspeed by 1 m/s and, by tilting the airflow, raises $C_L$ by 0.05 changes the lift by about $2.76 \times 1 + 41.3 \times 0.05 = 4.8\ \text{N}$, a jump of 23%. (The exact figure is 5.2 N. The difference is the "corner" term, the product of the two changes.)

For a formula that is a product of powers there is a neat shortcut. Take logarithms, $\ln L = \ln\tfrac12 + \ln\rho + 2\ln v + \ln S + \ln C_L$, and differentiate, remembering that the derivative of $\ln x$ is $1/x$:

$$\frac{\Delta L}{L} \approx \frac{\Delta\rho}{\rho} + 2\,\frac{\Delta v}{v} + \frac{\Delta S}{S} + \frac{\Delta C_L}{C_L}$$

Each relative change is multiplied by its power. This is exactly the rule for propagating uncertainty that you used in [[foundations/units]]. It was calculus all along.

> [!try] Find a sensitivity by experiment
> Time ten swings of a pendulum made from a weight on a string about 1 m long. Shorten the string by 10% and time it again. The theory says the period goes as $\sqrt{\ell}$, so the linear approximation predicts a 5% drop. Then halve the length. The linear prediction is 25%. What do you measure, and why is the approximation worse this time?

## Going deeper

### Beyond the tangent: Taylor series

The linear approximation uses the value and the slope at a point. You can do better by also matching the second derivative, which captures the bend:

$$f(x + \Delta x) \approx f(x) + f'(x)\,\Delta x + \tfrac12 f''(x)\,\Delta x^{2}$$

Carrying on with third and higher derivatives gives the **Taylor series**, which represents a smooth function as a polynomial. Two consequences matter straight away. First, the error of the linear approximation is about $\tfrac12 f''\Delta x^{2}$: halve the step and the error falls by four. Second, near a minimum, where $f' = 0$, the function is approximately $f(x_0) + \tfrac12 f''\Delta x^{2}$, a parabola. So near its best point a design is forgiving: a small miss in the design variable costs very little. You can see this in the flat top of the power curve above.

### Newton's method

Many engineering equations cannot be rearranged to give the unknown. The linear approximation gives a way to solve them by repeated guessing. To solve $f(x) = 0$, start from a guess $x_n$, replace the curve by its tangent, and find where the tangent crosses zero: $0 = f(x_n) + f'(x_n)(x_{n+1} - x_n)$. Rearranged:

$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$

Repeat until the answer stops changing. This is **Newton's method** (or the Newton-Raphson method). It usually doubles the number of correct digits at each step.

A real example is finding where a satellite is on an elliptical orbit. Its position at a given time follows from Kepler's equation, $M = E - e\sin E$, where $e$ is the eccentricity of the orbit, $M$ is an angle that increases steadily with time, and $E$ is the angle that fixes the position. No algebra will solve this for $E$. With $e = 0.30$ and $M = 1.200\ \text{rad}$, set $f(E) = E - 0.30\sin E - 1.200$, so $f'(E) = 1 - 0.30\cos E$, and start from $E_0 = M$:

| Step | $E_n$ | $f(E_n)$ | $f'(E_n)$ | $E_{n+1}$ |
|---|---|---|---|---|
| 0 | 1.200 000 | $-0.279\,612$ | 0.891 293 | 1.513 715 |
| 1 | 1.513 715 | 0.014 203 | 0.982 885 | 1.499 264 |
| 2 | 1.499 264 | 0.000 031 | 0.978 559 | 1.499 232 |

Three steps give $E = 1.4992\ \text{rad}$ to five significant figures. Orbit software does exactly this; see [[aerospace/rockets-orbits]].

### Worked example: how fast should a drone fly?

A fixed-wing survey drone of mass 2.5 kg has a drag force that depends on its airspeed $v$ as

$$D(v) = k_1v^{2} + \frac{k_2}{v^{2}}$$

with $k_1 = 0.0092\ \text{N s}^2\text{/m}^2$ and $k_2 = 97.7\ \text{N m}^2\text{/s}^2$. The first term is the drag of pushing the airframe through the air. The second is the drag that comes with making lift, which is largest at low speed. The battery can deliver 48 W h of useful work to the air after motor and propeller losses. (a) Find the speed for the greatest range, and that range. (b) Find the speed for the longest time in the air, and that time. (c) Show that the two speeds are always in the ratio $3^{1/4}$.

(a) In steady level flight, thrust equals drag. The work done over a distance $x$ is $Dx$, so the range on a fixed energy $E$ is $x = E/D$. The greatest range needs the *least drag*.

$$\frac{dD}{dv} = 2k_1v - \frac{2k_2}{v^{3}} = 0 \quad\Rightarrow\quad v^{4} = \frac{k_2}{k_1} \quad\Rightarrow\quad v_R = \left(\frac{k_2}{k_1}\right)^{1/4}$$

The second derivative, $2k_1 + 6k_2/v^{4}$, is positive for every speed, so this is a minimum.

$$v_R = \left(\frac{97.7}{0.0092}\right)^{1/4} = (10\,620)^{1/4} = 10.15\ \text{m/s}$$

At this speed the two terms are equal: $k_1v^{2} = k_2/v^{2} = \sqrt{k_1k_2} = 0.948\ \text{N}$. So $D_{\min} = 2\sqrt{k_1k_2} = 1.896\ \text{N}$. The energy is $48\ \text{W h} = 48 \times 3600 = 172\,800\ \text{J}$, so

$$x_{\max} = \frac{172\,800}{1.896} = 91\,100\ \text{m} \approx 91\ \text{km}$$

(b) The time in the air on a fixed energy is $t = E/P$, where $P$ is the power. The longest endurance needs the *least power*, and power is force times speed:

$$P(v) = D\,v = k_1v^{3} + \frac{k_2}{v}$$

$$\frac{dP}{dv} = 3k_1v^{2} - \frac{k_2}{v^{2}} = 0 \quad\Rightarrow\quad v_E = \left(\frac{k_2}{3k_1}\right)^{1/4} = (3540)^{1/4} = 7.71\ \text{m/s}$$

$$P_{\min} = 0.0092 \times 7.71^{3} + \frac{97.7}{7.71} = 4.22 + 12.67 = 16.9\ \text{W}$$

$$t_{\max} = \frac{48\ \text{W h}}{16.9\ \text{W}} = 2.84\ \text{h}$$

(c) Divide the two results:

$$\frac{v_R}{v_E} = \left(\frac{k_2/k_1}{k_2/(3k_1)}\right)^{1/4} = 3^{1/4} = 1.316$$

The constants cancel. For any aircraft with this form of drag law, the best-range speed is 32% higher than the best-endurance speed. Check the trade: flying at $v_E$ for 2.84 h covers only $7.71 \times 2.84 \times 3.6 = 79\ \text{km}$, and flying at $v_R$ lasts only $91.1/(10.15 \times 3.6) = 2.49\ \text{h}$. You cannot have both. A drone searching an area should fly slowly. A drone delivering a parcel should fly faster. The weight of the aircraft divided by its minimum drag, $24.5/1.896 = 12.9$, is its best lift-to-drag ratio, the subject of [[aerospace/drag-performance]].

### Many variables at once: the gradient

For a function of several variables, the partial derivatives can be collected into a vector called the **gradient**. It points in the direction in which the function rises fastest. To minimise a function of many variables you can repeatedly step a little way against the gradient. That method, gradient descent, is how the weights of a neural network are trained; see [[computer/machine-learning]]. At an optimum of a function of several variables, every partial derivative is zero.

## Explore it

```lab
title: The speed of least drag
intro: Drag has one part that grows with speed and one that falls. Move the airspeed to find where the total is smallest, then change the aircraft and see the best speed move.
var v = 14 | 4..30 step 0.25 | Airspeed | m/s
var m = 2.5 | 0.5..8 step 0.1 | Mass | kg
var b = 2 | 0.8..4 step 0.1 | Wingspan | m
var CdA = 0.015 | 0.005..0.06 step 0.001 | Drag area | m²
const rho = 1.225
out Dp = 0.5*rho*v^2*CdA | Airframe drag | N
out Di = 2*(m*9.81)^2/(rho*pi*b^2*0.8*v^2) | Drag due to lift | N
out D = Dp + Di | Total drag | N
out slope = rho*v*CdA - 4*(m*9.81)^2/(rho*pi*b^2*0.8*v^3) | Slope dD/dv | N per m/s
out P = D*v | Power needed | W
plot D, Dp vs v | Total drag and airframe drag against airspeed
try: Move the airspeed until the slope reads zero. What do you notice about the two parts of the drag there? Now double the mass and predict the new best speed before you find it (hint: the lift term goes with mass squared, and the best speed with the fourth root). Then find the speed where the power is least. Is it about 1.32 times lower?
```

## Formulas to know

- $\dfrac{df}{dx} = \lim_{\Delta x\to 0}\dfrac{f(x+\Delta x) - f(x)}{\Delta x}$ :: definition of the derivative: the slope of the tangent, the instantaneous rate of change
- $\dfrac{d}{dx}x^{n} = nx^{n-1}$ :: power rule, for any constant power $n$
- $\dfrac{d}{dt}e^{kt} = ke^{kt}$ :: an exponential changes at a rate proportional to itself
- $\dfrac{d}{dt}\sin\omega t = \omega\cos\omega t$ :: each differentiation of a sinusoid multiplies its size by $\omega$ (angles in radians)
- $\dfrac{dy}{dx} = \dfrac{dy}{du}\,\dfrac{du}{dx}$ :: chain rule: rates multiply
- $\dfrac{d}{dx}(uv) = u\dfrac{dv}{dx} + v\dfrac{du}{dx}$ :: product rule
- $\dfrac{d}{dx}\left(\dfrac{u}{v}\right) = \dfrac{v\,u' - u\,v'}{v^{2}}$ :: quotient rule
- $v = \dfrac{ds}{dt},\quad a = \dfrac{dv}{dt} = \dfrac{d^{2}s}{dt^{2}}$ :: velocity and acceleration as derivatives of position
- $f'(x) = 0$ :: condition for a maximum or minimum inside the range; $f'' < 0$ for a maximum, $f'' > 0$ for a minimum
- $f(x + \Delta x) \approx f(x) + f'(x)\,\Delta x$ :: linear approximation for a small change
- $\dfrac{\Delta f}{f} \approx n\,\dfrac{\Delta x}{x}$ :: sensitivity of a power law $f = kx^{n}$
- $\Delta f \approx \dfrac{\partial f}{\partial x}\Delta x + \dfrac{\partial f}{\partial y}\Delta y$ :: total differential: small changes in several inputs add
- $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$ :: Newton's method for solving $f(x) = 0$

## Watch out

- The derivatives of $\sin$ and $\cos$ are only $\cos$ and $-\sin$ when the angle is in radians. With $\omega$ in rad/s, $\omega t$ is in radians.
- Do not forget the inner derivative in the chain rule. The derivative of $e^{-t/\tau}$ is $-\tfrac{1}{\tau}e^{-t/\tau}$, not $e^{-t/\tau}$.
- The derivative of a product is not the product of the derivatives. Use the product rule.
- A zero derivative marks a maximum, a minimum or neither. Test it, and always check the ends of the allowed range.
- In related rates, differentiate first and substitute numbers afterwards. A number substituted too early is treated as a constant and its rate is lost.
- A linear approximation is only good for small changes. Check the size of the change against the scale on which the function curves.
- Differencing measured data amplifies noise. Use central differences and smooth the data.
- A derivative has units: those of the quantity divided by those of the variable. Use them as a check.

## Check yourself

1. [mcq] The charge stored in a battery, in coulombs, is plotted against time in seconds. What does the slope of the graph represent, and in what unit?
   - ( ) energy, in joules
   - (x) current, in amperes
   - ( ) voltage, in volts
   - ( ) power, in watts
   > The slope is $dQ/dt$, in coulombs per second, which is the ampere. Current is the rate of flow of charge.
2. [mcq] What is the derivative of $e^{-t/\tau}$ with respect to $t$?
   - ( ) $e^{-t/\tau}$
   - ( ) $-\tau e^{-t/\tau}$
   - (x) $-\dfrac{1}{\tau}e^{-t/\tau}$
   - ( ) $-\dfrac{t}{\tau}e^{-t/\tau - 1}$
   > By the chain rule the derivative of the exponent, $-1/\tau$, multiplies the exponential. The last option wrongly applies the power rule.
3. [mcq] At a stationary point of a function, $f'(x) = 0$ and $f''(x) > 0$. The point is
   - ( ) a maximum
   - (x) a minimum
   - ( ) a point where the function is zero
   - ( ) impossible to classify
   > A positive second derivative means the curve bends upwards like a bowl, so the stationary point is at the bottom.
4. [mcq] A component vibrates as $x = A\sin(\omega t)$. If the frequency is doubled and the amplitude kept the same, the peak acceleration
   - ( ) stays the same
   - ( ) doubles
   - (x) becomes four times as large
   - ( ) halves
   > $a_{\max} = A\omega^{2}$. Doubling $\omega$ multiplies it by four.
5. [mcq] The velocity of a train is positive and its acceleration is negative. The train is
   - ( ) moving backwards and speeding up
   - ( ) moving backwards and slowing down
   - (x) moving forwards and slowing down
   - ( ) at rest
   > Positive velocity means forwards. A negative rate of change of a positive velocity means it is decreasing.
6. [mcq] Which statement about the linear approximation $f(x + \Delta x) \approx f(x) + f'(x)\Delta x$ is correct?
   - ( ) It is exact for every function
   - ( ) It gets more accurate as $\Delta x$ grows
   - (x) Its error shrinks roughly with the square of $\Delta x$
   - ( ) It only works at maxima and minima
   > The neglected term is about $\tfrac12 f''\Delta x^{2}$, so halving the step cuts the error by about four. It is exact only for straight lines.
7. [mcq] The pressure of a gas is $p = nRT/V$. The partial derivative $\partial p/\partial T$ describes how the pressure changes with temperature when
   - ( ) the volume changes to keep the pressure constant
   - (x) the volume and the amount of gas are held constant
   - ( ) everything changes at once
   - ( ) the temperature is held constant
   > A partial derivative holds all the other variables fixed. Here $\partial p/\partial T = nR/V$.
8. [mcq] A battery with internal resistance $r$ delivers maximum power to a load $R = r$. What is the efficiency (load power divided by total power) at that point?
   - ( ) 100%
   - ( ) 75%
   - (x) 50%
   - ( ) 25%
   > The same current flows through equal resistances, so as much power is lost inside the battery as reaches the load.
9. [num] A sensor package dropped from a drone falls a distance $s = 4.9t^{2}$ metres in $t$ seconds. Find its speed at $t = 2.5\ \text{s}$, in m/s.
   = 24.5 ± 0.2 m/s | calc: 2*4.9*2.5
   > $v = ds/dt = 9.8t = 9.8 \times 2.5 = 24.5\ \text{m/s}$.
10. [num] The position of a machine slide is $s = 3t^{3} - 2t^{2}$ millimetres, with $t$ in seconds. Find its acceleration at $t = 2\ \text{s}$, in $\text{mm/s}^2$.
   = 32 ± 0.3 mm/s² | calc: 18*2-4
   > $v = 9t^{2} - 4t$ and $a = 18t - 4$. At $t = 2$: $a = 36 - 4 = 32\ \text{mm/s}^2$.
11. [num] A logger records a tank level of 1.42 m at 10.0 s, 1.50 m at 12.0 s and 1.62 m at 14.0 s. Use a central difference to estimate the rate of rise at 12.0 s, in mm/s.
   = 50 ± 1 mm/s | calc: (1.62-1.42)/4*1000
   > Central difference: $(1.62 - 1.42)/(14.0 - 10.0) = 0.050\ \text{m/s} = 50\ \text{mm/s}$.
12. [num] A capacitor's voltage is $V = 5.0\,e^{-t/0.20}$ volts, with $t$ in seconds. Find $dV/dt$ at $t = 0.10\ \text{s}$, in V/s. Give the sign.
   = -15.2 ± 0.2 V/s | calc: -5/0.2*exp(-0.1/0.2)
   > $dV/dt = -(5.0/0.20)e^{-t/0.20} = -25\,e^{-0.5} = -25 \times 0.6065 = -15.2\ \text{V/s}$.
13. [num] A phone's vibration motor shakes the case as $x = A\sin(2\pi ft)$ with $A = 0.50\ \text{mm}$ and $f = 50\ \text{Hz}$. Find the peak acceleration in $\text{m/s}^2$.
   = 49.3 ± 0.5 m/s² | calc: 0.0005*(2*pi*50)^2
   > $\omega = 2\pi \times 50 = 314.2\ \text{rad/s}$ and $a_{\max} = A\omega^{2} = 0.00050 \times 314.2^{2} = 49.3\ \text{m/s}^2$, about five times free fall.
14. [num] A gutter is made by folding up a strip of width $x$ on each side of a sheet 30 cm wide, giving a rectangular channel. Find the largest cross-sectional area, in $\text{cm}^2$.
   = 112.5 ± 1 cm² | calc: 7.5*(30-2*7.5)
   > Area $A = x(30 - 2x) = 30x - 2x^{2}$. $dA/dx = 30 - 4x = 0$ gives $x = 7.5\ \text{cm}$; $A'' = -4 < 0$ so it is a maximum. $A = 7.5 \times 15 = 112.5\ \text{cm}^2$.
15. [num] A spherical gas tank has radius $2.000\ \text{m}$, known to within 5 mm. Use the linear approximation to find the uncertainty in its volume, in $\text{m}^3$.
   = 0.251 ± 0.003 m³ | calc: 4*pi*2^2*0.005
   > $V = \tfrac43\pi r^{3}$, so $dV/dr = 4\pi r^{2}$ and $\Delta V \approx 4\pi r^{2}\Delta r = 4\pi \times 4.000 \times 0.005 = 0.251\ \text{m}^3$.
16. [num] A weather balloon is a sphere of radius 1.5 m. Helium flows in at $0.050\ \text{m}^3\text{/s}$. How fast is the radius growing, in mm/s?
   = 1.77 ± 0.02 mm/s | calc: 0.05/(4*pi*1.5^2)*1000
   > $dV/dt = 4\pi r^{2}\,dr/dt$, so $dr/dt = 0.050/(4\pi \times 2.25) = 1.77 \times 10^{-3}\ \text{m/s}$.
17. [num] The power dissipated in a heater is $P = V^{2}/R$. Find $\partial P/\partial V$ at $V = 12\ \text{V}$ and $R = 8.0\ \Omega$, in watts per volt.
   = 3 ± 0.03 W/V | calc: 2*12/8
   > Holding $R$ constant, $\partial P/\partial V = 2V/R = 24/8.0 = 3.0\ \text{W/V}$. A 1 V rise adds about 3 W to the 18 W dissipated.
18. [num] The hover power of a drone goes as its mass to the power 1.5. A camera adds 4% to the mass. Use the linear approximation to estimate the percentage rise in hover power.
   = 6 ± 0.1 % | calc: 1.5*4
   > $\Delta P/P \approx 1.5 \times \Delta m/m = 1.5 \times 4 = 6\%$. (The exact value is $1.04^{1.5} - 1 = 6.06\%$.)
19. [num] A conical grain hopper stands point down, shaped so that the radius of the grain surface is half the depth $h$ of grain. Grain flows in at $0.010\ \text{m}^3\text{/s}$. How fast is the depth rising when $h = 1.2\ \text{m}$? Answer in mm/s.
   = 8.84 ± 0.1 mm/s | calc: 0.01*4/(pi*1.2^2)*1000
   > $V = \tfrac13\pi r^{2}h$ with $r = h/2$ gives $V = \pi h^{3}/12$. Differentiate: $dV/dt = (\pi h^{2}/4)\,dh/dt$. So $dh/dt = 4 \times 0.010/(\pi \times 1.44) = 8.84 \times 10^{-3}\ \text{m/s}$.
20. [num] A closed cylindrical can must hold 330 ml ($330\ \text{cm}^3$). Find the radius, in mm, that minimises its total surface area.
   = 37.4 ± 0.4 mm | calc: (330/(2*pi))^(1/3)*10
   > $V = \pi r^{2}h$ gives $h = V/(\pi r^{2})$. Area $A = 2\pi r^{2} + 2\pi rh = 2\pi r^{2} + 2V/r$. $dA/dr = 4\pi r - 2V/r^{2} = 0$ gives $r^{3} = V/(2\pi)$, so $r = (330/2\pi)^{1/3} = 3.745\ \text{cm} = 37.4\ \text{mm}$. $A'' = 4\pi + 4V/r^{3} > 0$, a minimum. Then $h = 2r$.
21. [num] The stiffness of a rectangular beam is proportional to $bh^{3}$. Find the depth $h$, in mm, of the stiffest beam that can be cut from a round log of diameter 300 mm.
   = 260 ± 3 mm | calc: 300*sqrt(3)/2
   > With $b^{2} + h^{2} = D^{2}$ it is easiest to maximise the square, $b^{2}h^{6} = (D^{2} - h^{2})h^{6}$. Differentiating with respect to $h$: $6D^{2}h^{5} - 8h^{7} = 0$, so $h^{2} = \tfrac34D^{2}$ and $h = \tfrac{\sqrt3}{2}D = 260\ \text{mm}$, with $b = D/2 = 150\ \text{mm}$. The stiffest beam is deeper and narrower than the strongest one.
22. [num] A tracking camera is 600 m from a launch pad. A rocket rising vertically is 800 m high and moving at 200 m/s. Find the rate at which the camera's elevation angle is changing, in degrees per second.
   = 6.88 ± 0.07 °/s | calc: deg(600*200/(600^2+800^2))
   > $d\theta/dt = d\,v/(d^{2} + h^{2}) = 600 \times 200/(360\,000 + 640\,000) = 0.120\ \text{rad/s} = 6.88^\circ\text{/s}$.
23. [num] The inrush current in a circuit follows $i = 40\,t\,e^{-t/0.050}$ amperes, with $t$ in seconds. Find the peak current in amperes.
   = 0.736 ± 0.008 A | calc: 40*0.05/exp(1)
   > Product rule with the chain rule: $di/dt = 40e^{-t/0.050} - 40t\,e^{-t/0.050}/0.050 = 40e^{-t/0.050}(1 - t/0.050)$. This is zero at $t = 0.050\ \text{s}$. The current rises before and falls after, so it is a maximum: $i = 40 \times 0.050 \times e^{-1} = 0.736\ \text{A}$.
24. [num] A glider's drag is $D = 0.020v^{2} + 180/v^{2}$ newtons with $v$ in m/s. Find its minimum drag in newtons.
   = 3.79 ± 0.04 N | calc: 2*sqrt(0.02*180)
   > $dD/dv = 0.040v - 360/v^{3} = 0$ gives $v^{4} = 9000$, $v = 9.74\ \text{m/s}$. There the two terms are equal, each $\sqrt{0.020 \times 180} = 1.897\ \text{N}$, so $D_{\min} = 3.79\ \text{N}$.
25. [num] The depth $x$ of water in a channel, in metres, satisfies $x^{3} + 2x - 20 = 0$. Starting from $x_0 = 2.5$, apply one step of Newton's method and give $x_1$.
   = 2.470 ± 0.002 m | calc: 2.5-(2.5^3+2*2.5-20)/(3*2.5^2+2)
   > $f(2.5) = 15.625 + 5 - 20 = 0.625$ and $f'(2.5) = 3 \times 6.25 + 2 = 20.75$. $x_1 = 2.5 - 0.625/20.75 = 2.470$. A second step changes the answer by less than a millimetre.
26. [open] A robot must travel between two points in the shortest time. Explain, using derivatives, how the graphs of its position, velocity and acceleration against time are related, and why a real controller limits the acceleration and the rate of change of acceleration.
   > Velocity is the slope of the position graph and acceleration is the slope of the velocity graph. Where the position graph is steepest the velocity is greatest; where the velocity graph peaks the acceleration is zero. Acceleration is limited because force is mass times acceleration: the motors have a maximum torque and the wheels a maximum grip, so position cannot change its slope instantly. The rate of change of acceleration (jerk) is limited because a sudden change in force excites vibration in the structure, shocks the gears and demands an instant change of motor current, which the electrical circuit cannot give. A good answer sketches a trapezoidal velocity profile (constant acceleration, cruise, constant deceleration) and notes that its acceleration graph has steps, then explains that an S-curve profile ramps the acceleration to remove them.
27. [open] A student optimises the range of a model aircraft with the drag law $D = k_1v^{2} + k_2/v^{2}$ and finds a best speed of 6 m/s, but the aircraft stalls below 8 m/s. What is the best speed to fly, and what general lesson about optimisation does this show?
   > The mathematical minimum of drag lies outside the range of speeds the aircraft can actually fly. For speeds above the minimum-drag speed, $dD/dv > 0$, so drag rises with speed everywhere in the allowed range (8 m/s and above). The least drag available is therefore at the lower limit, 8 m/s, and in practice a little above it to keep a safety margin from the stall. The general lesson is that setting the derivative to zero finds only interior optima. Every real design variable has limits, and the best design is often on a limit (a constraint), where the derivative is not zero. Always check the ends of the allowed range, and check that the model is valid there.

## Key terms

- **Derivative**: the instantaneous rate of change of one quantity with respect to another; the slope of the tangent to its graph.
- **Secant**: the straight line through two points on a curve; its slope is the average rate of change between them.
- **Tangent**: the straight line that touches a curve at one point and has the same slope there.
- **Second derivative**: the derivative of the derivative; it measures how the slope changes, which is how the curve bends.
- **Chain rule**: the rule that the rate of a composite function is the product of the rates of its parts.
- **Stationary point**: a point where the derivative is zero; it may be a maximum, a minimum or neither.
- **Constraint**: a condition linking the design variables, used to reduce an optimisation to one variable.
- **Linear approximation**: replacing a function near a point by its tangent line.
- **Sensitivity**: the change in an output per unit change in an input, given by a derivative.
- **Related rates**: rates of change linked by differentiating an equation that connects the quantities.
- **Partial derivative**: the rate of change of a function of several variables with respect to one of them, the others held constant.
- **Total differential**: the sum of each partial derivative times the small change in its variable; the linear approximation in several variables.
- **Newton's method**: an iterative way to solve $f(x) = 0$ by following tangents to the axis.
- **Central difference**: an estimate of a derivative from data, using the points on either side.
