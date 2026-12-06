---
id: estimation
title: Sensors and state estimation: knowing where you are
stage: Sensing and motion
minutes: 85
summary: Model a sensor's errors, calibrate and filter it, get tilt from an IMU, and fuse a drifting sensor with a noisy one using a complementary filter or a Kalman filter.
real: How a drone knows which way is up
keywords: sensor, noise, bias, offset, drift, calibration, calibrate, standard deviation, variance, averaging, low-pass filter, moving average, imu, accelerometer, gyroscope, gyro, magnetometer, tilt, pitch, roll, yaw, complementary filter, kalman filter, sensor fusion, state estimation, dead reckoning, my gyro drifts, my angle reading is noisy, my robot thinks it is tilted, my drone drifts, heading drifts, mpu6050, jumpy sensor readings, which way is up, gps jumps around
builds: self-balancing robot, drone, camera gimbal, line follower, robot arm, rover, weather station, automatic greenhouse, model rocket, step counter, sun tracker, digital spirit level
prereq: modelling
---

## First look

A feedback loop drives the *measured* output to the setpoint. If the measurement is wrong, the loop will hold the machine precisely in the wrong place. A drone whose tilt estimate is two degrees out flies steadily sideways. A balancing robot whose angle reading lags by 50 ms falls over. In most real robots, the sensing is harder to get right than the control.

No sensor tells the truth. Each one reports something related to the quantity you want, shifted by an offset, scaled slightly wrongly, late, and with noise on top. This lesson shows you how to describe those errors with numbers, how to reduce them by calibration and filtering, and how to combine two flawed sensors into an estimate better than either. By the end you will be able to compute tilt from an inertial measurement unit, design a complementary filter and choose its time constant, and run a simple Kalman filter by hand.

## What a sensor really tells you

The quantity you want to know is the **state** of the system: an angle, a position, a speed, a temperature. A sensor gives a **measurement** $z$ that depends on the true value $x$. A useful model for most sensors is

$$z = s\,x + b + n$$

- $s$ is the **scale factor** (or sensitivity). Ideally it has exactly its nominal value; in practice it is a percent or so out.
- $b$ is the **bias** (or offset): the reading when the true value is zero. It is nearly constant over seconds, but it wanders slowly with temperature and age.
- $n$ is **noise**: a random part that changes from one reading to the next and averages to zero.

Four more properties complete the description. **Range**: outside it the sensor saturates. **Resolution**: the smallest change the reading can show, set for a digital sensor by the size of one count. **Bandwidth**: a sensor is itself a dynamic system, often first order as in [[robotics/modelling]], and cannot follow changes faster than its time constant. **Update rate and latency**: how often a new reading arrives, and how old it is when it does.

Two words are often confused. **Accuracy** is closeness to the truth: it is spoiled by bias and scale error. **Precision** is repeatability: it is spoiled by noise. A sensor can be precise and inaccurate (a steady reading that is wrong) or accurate and imprecise (a jumpy reading that is right on average). The two kinds of error need different cures.

```figure
caption: A sensor model. The ideal sensor lies on the dashed line. A real one has a bias (it does not pass through zero), a scale error (its slope is wrong) and noise (readings scatter about the line).
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="af" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path d="M90 276.4 L650 45.4 L650 79 L90 310 Z" fill="#2f6b54" opacity="0.55"/>
  <line x1="90" y1="310" x2="680" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="650" y2="100" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="7 6"/>
  <line x1="90" y1="293.2" x2="650" y2="62.2" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round"/>
  <circle cx="118.0" cy="297.9" r="3.5" fill="#e4eeb2"/>
  <circle cx="156.1" cy="258.9" r="3.5" fill="#e4eeb2"/>
  <circle cx="194.2" cy="252.5" r="3.5" fill="#e4eeb2"/>
  <circle cx="232.2" cy="227.1" r="3.5" fill="#e4eeb2"/>
  <circle cx="270.3" cy="198.4" r="3.5" fill="#e4eeb2"/>
  <circle cx="308.4" cy="202.1" r="3.5" fill="#e4eeb2"/>
  <circle cx="346.5" cy="184.3" r="3.5" fill="#e4eeb2"/>
  <circle cx="384.6" cy="138.9" r="3.5" fill="#e4eeb2"/>
  <circle cx="422.6" cy="158.4" r="3.5" fill="#e4eeb2"/>
  <circle cx="460.7" cy="149.2" r="3.5" fill="#e4eeb2"/>
  <circle cx="498.8" cy="125.5" r="3.5" fill="#e4eeb2"/>
  <circle cx="536.9" cy="112.9" r="3.5" fill="#e4eeb2"/>
  <circle cx="575.0" cy="100.4" r="3.5" fill="#e4eeb2"/>
  <circle cx="613.0" cy="89.1" r="3.5" fill="#e4eeb2"/>
  <line x1="80" y1="293" x2="80" y2="310" stroke="#f0a173" stroke-width="4"/>
  <line x1="140" y1="176" x2="86" y2="284" stroke="#f0a173" stroke-width="2" marker-end="url(#af)"/>
  <text x="112" y="166" fill="#f0a173" font-size="15" font-weight="600">Bias: the reading at zero</text>
  <text x="250" y="76" fill="#e4eeb2" font-size="15" font-weight="600">Scale error: slope 1.1, not 1</text>
  <text x="690" y="204" fill="#a9bfb2" font-size="15" text-anchor="end">Ideal: reading = true value</text>
  <text x="690" y="232" fill="#eef3e2" font-size="15" text-anchor="end">Noise: scatter about the line</text>
  <text x="90" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="370" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">5</text>
  <text x="650" y="332" fill="#a9bfb2" font-size="14" text-anchor="middle">10</text>
  <text x="70" y="210" fill="#a9bfb2" font-size="14" text-anchor="end">5</text>
  <text x="70" y="105" fill="#a9bfb2" font-size="14" text-anchor="end">10</text>
  <text x="380" y="354" fill="#a9bfb2" font-size="15" text-anchor="middle">True value</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Sensor reading</text>
</svg>
```

### Calibration

**Calibration** finds $s$ and $b$ by showing the sensor known values. With two known values $x_1$ and $x_2$ giving average readings $z_1$ and $z_2$:

$$s = \frac{z_2 - z_1}{x_2 - x_1}, \qquad b = z_1 - s\,x_1, \qquad\text{then}\qquad x = \frac{z - b}{s}$$

Average many readings at each point so that noise does not spoil the calibration. Bias and scale error are *systematic*: averaging does nothing to them, but calibration removes them. Noise is *random*: calibration does nothing to it, but averaging reduces it.

### Worked example: calibrating an accelerometer axis with gravity

An accelerometer's z axis should read $+9.81\ \text{m/s}^2$ when it points straight up and $-9.81\ \text{m/s}^2$ when it points straight down. Averaged over a few seconds, it reads $+10.05$ and $-9.61$. Find its bias and scale factor, and correct a raw reading of 5.00.

The two known values are symmetric, so the bias is the mid-point and the scale is half the span divided by $g$:

$$b = \frac{10.05 + (-9.61)}{2} = 0.22\ \text{m/s}^2, \qquad s = \frac{10.05 - (-9.61)}{2 \times 9.81} = 1.002$$

Corrected reading: $x = (5.00 - 0.22)/1.002 = 4.77\ \text{m/s}^2$.

The scale is good to 0.2%, but the bias is 2% of $g$. Left uncorrected, a level robot would believe it was tilted by $\sin^{-1}(0.22/9.81) = 1.3°$. Gravity is a free, accurate reference, which is why flight-controller software asks you to place a new drone on each of its six faces in turn.

## Noise, averaging and filtering

Noise is described statistically. Take many readings $z_i$ of a constant quantity. Their **mean** $\bar z$ estimates the true reading. Their spread is measured by the **variance** $\sigma^2$, the average of $(z_i - \bar z)^2$, and its square root $\sigma$, the **standard deviation**. For the bell-shaped (Gaussian) noise that most sensors show, about 68% of readings lie within $\pm\sigma$ of the mean and about 99.7% within $\pm3\sigma$.

One rule does most of the work in this lesson: **the variances of independent errors add.** If $a$ and $b$ are independent, $\sigma_{a+b}^2 = \sigma_a^2 + \sigma_b^2$. And if a quantity is multiplied by a constant $c$, its variance is multiplied by $c^2$.

**Averaging.** The mean of $N$ independent readings is $\tfrac1N\sum z_i$. The sum has variance $N\sigma^2$, and dividing by $N$ divides the variance by $N^2$:

$$\sigma_{\text{mean}}^2 = \frac{N\sigma^2}{N^2} = \frac{\sigma^2}{N} \quad\Rightarrow\quad \sigma_{\text{mean}} = \frac{\sigma}{\sqrt N}$$

Noise falls as the square root of the number of readings. Halving the noise costs four times as many samples, and so four times as long.

**The exponential filter.** Storing and averaging $N$ readings is wasteful. The usual low-pass filter in embedded code is one line:

$$y_k = y_{k-1} + \alpha\,(z_k - y_{k-1}), \qquad 0 < \alpha \le 1$$

Each step moves the output a fraction $\alpha$ of the way towards the new reading. It is a discrete first-order system. Away from a step, the gap to the input shrinks by the factor $(1 - \alpha)$ on each sample of period $h$, so its time constant is

$$\tau = \frac{(1 - \alpha)\,h}{\alpha} \approx \frac{h}{\alpha}\ \text{for small } \alpha$$

For its effect on noise, write $y_k = (1 - \alpha)y_{k-1} + \alpha z_k$ and apply the variance rules. In steady state the output variance $\sigma_y^2$ is the same on both sides:

$$\sigma_y^2 = (1 - \alpha)^2\sigma_y^2 + \alpha^2\sigma^2 \quad\Rightarrow\quad \sigma_y = \sigma\sqrt{\frac{\alpha}{2 - \alpha}}$$

Small $\alpha$ gives strong smoothing and a long time constant. This is the central trade-off of filtering: **every reduction in noise is paid for in lag**, and [[robotics/feedback]] showed what lag does to a control loop.

**Quantisation.** A digital reading can only take values one step $q$ apart. The rounding error is spread evenly over $\pm q/2$ and acts as noise of standard deviation $q/\sqrt{12}$. A 10-bit converter spanning 5 V has $q = 5/1024 = 4.9\ \text{mV}$ and quantisation noise of 1.4 mV.

### Worked example: smoothing an ultrasonic range sensor

An ultrasonic sensor gives 40 readings a second with noise $\sigma = 12\ \text{mm}$. A wall-following robot needs $\sigma \le 3\ \text{mm}$. (a) How many readings must be averaged, and how long does that take? (b) What noise and time constant does an exponential filter with $\alpha = 0.2$ give?

(a) $\sigma/\sqrt N = 3$ needs $\sqrt N = 4$, so $N = 16$ readings, which takes $16/40 = 0.40\ \text{s}$. The average describes where the wall was, on average, 0.2 s ago.

(b) $\sigma_y = 12\sqrt{0.2/1.8} = 4.0\ \text{mm}$, and $\tau = 0.8 \times 0.025/0.2 = 0.10\ \text{s}$.

Neither is free. At a speed of 0.5 m/s the robot moves 100 mm in 0.2 s, far more than the noise it was trying to remove. For a moving robot, filtering harder is often the wrong answer. A better sensor, or a second sensor of a different kind, is the right one.

## Bias, drift and dead reckoning

Many quantities cannot be measured directly, but their rate of change can. A gyroscope measures angular velocity, and the angle is its integral. An accelerometer measures acceleration, and position is its double integral. Wheel encoders measure distance rolled, and position is the sum of many small steps. Estimating a state by integrating its measured rate from a known start is called **dead reckoning**.

Integration is kind to noise and merciless to bias. Suppose a gyro reads $\omega + b + n$. Integrating for a time $t$ gives the true angle change plus two errors.

- The bias integrates to $b\,t$. The angle error grows steadily, without limit.
- The noise integrates to a **random walk**. Each sample adds an independent error $n_k h$ with variance $\sigma^2 h^2$. After $t/h$ samples the variances have added to $(t/h)\sigma^2h^2$, so the angle error has standard deviation $\sigma\sqrt{h\,t}$. It grows only as the square root of time.

For an accelerometer integrated twice, a bias $b$ gives a velocity error $b\,t$ and a position error

$$\Delta x = \tfrac12\,b\,t^2$$

### Worked example: how fast does dead reckoning go wrong?

A small IMU has a gyro bias of 0.5°/s, gyro noise of 0.05°/s per sample at 200 samples a second, and an accelerometer bias of $0.05\ \text{m/s}^2$. Find the errors after 60 s of pure integration.

Angle error from gyro bias: $0.5 \times 60 = 30°$.

Angle error from gyro noise: $\sigma\sqrt{ht} = 0.05\sqrt{0.005 \times 60} = 0.027°$. A thousand times smaller. Bias is the enemy, not noise.

Position error from accelerometer bias: $\tfrac12 \times 0.05 \times 60^2 = 90\ \text{m}$.

There is a second, larger effect on position. If the tilt estimate is wrong by a small angle $\epsilon$, a fraction $g\sin\epsilon$ of gravity is mistaken for horizontal acceleration. A tilt error of only 0.3° gives $9.81 \times \sin 0.3° = 0.051\ \text{m/s}^2$, the same as the accelerometer bias, and another 92 m in a minute. A cheap IMU can tell you your angle for seconds and your position for almost no time at all. Something that does not drift must correct it.

> [!real] Navigating without looking out
> Before satellite navigation, airliners and submarines found their way by inertial navigation: extremely good gyroscopes and accelerometers, integrated continuously from a known starting point. Even with instruments costing as much as a house, the position error of an aircraft inertial system grows by something of the order of a nautical mile for every hour of flight. The $t^2$ law is the reason. Modern aircraft blend the inertial system with satellite fixes, which are noisy from second to second but do not drift.

## The inertial measurement unit

An **inertial measurement unit** (IMU) is a chip containing a three-axis gyroscope and a three-axis accelerometer, often with a three-axis magnetometer. They are made by micro-machining silicon (MEMS). The accelerometer is a tiny mass on springs whose deflection is read as a change of capacitance. The gyroscope is a tiny vibrating mass: when the chip rotates, the Coriolis effect pushes the mass sideways in proportion to the rotation rate.

**The gyroscope** measures angular velocity about each of its axes. Integrated, it gives the change of angle. It is quiet and fast, and it is hardly affected by vibration or by the robot accelerating. Its weakness is bias, so its integral drifts.

**The accelerometer** does not measure acceleration. It measures the force per unit mass applied to it by its mounting, called **specific force**. Sitting still on a table it reads $9.81\ \text{m/s}^2$ *upwards*, because the table pushes up on it. In free fall it reads zero. This is exactly what makes it useful: when the robot is not accelerating, the accelerometer reading points straight up, and that reveals the tilt.

Take a robot that pitches about one axis. Let its body $x$ axis point forwards and its $z$ axis up through the body. Pitch the nose up by $\theta$. The upward reaction to gravity, of size $g$, now has components along the tilted body axes:

$$a_x = g\sin\theta, \qquad a_z = g\cos\theta \quad\Rightarrow\quad \theta_{acc} = \operatorname{atan2}(a_x,\ a_z)$$

Here $\operatorname{atan2}(p, q)$ is the angle whose tangent is $p/q$, placed in the correct quadrant. This estimate has no drift, because gravity does not drift. Its weaknesses are the opposite of the gyro's.

- **It is fooled by acceleration.** If a level robot accelerates forwards at $a$, the accelerometer reads $a_x = a$, $a_z = g$ and reports a tilt of $\tan^{-1}(a/g)$ that is not there.
- **It is noisy.** Motors and propellers shake the chip, and vibration is acceleration.
- **It says nothing about heading.** Rotating about the vertical does not change the direction of gravity in the body frame, so yaw is invisible to an accelerometer. A magnetometer, which senses the Earth's magnetic field, or a satellite receiver is needed for that.

| Sensor | Measures | Strength | Weakness |
|---|---|---|---|
| Gyroscope | angular rate | smooth, fast, immune to linear motion | bias: the integrated angle drifts |
| Accelerometer | specific force (gravity + motion) | absolute tilt, no drift | noisy; fooled by acceleration; blind to yaw |
| Magnetometer | magnetic field direction | absolute heading | disturbed by motors, currents and steel |
| Barometer | air pressure, so height | absolute height | slow; drifts with the weather |
| Satellite receiver | position and velocity | absolute, world-wide | a few metres of noise; slow; needs sky |
| Wheel encoder | wheel rotation | precise over short distances | slip; error accumulates |

Look down the last two columns. Sensors that measure a rate are smooth but drift. Sensors that measure the quantity itself are drift-free but noisy or slow. The rest of this lesson is about combining one of each.

### Worked example: tilt from an accelerometer, and how acceleration fools it

A balancing robot's calibrated accelerometer reads $a_x = 1.70\ \text{m/s}^2$ and $a_z = 9.66\ \text{m/s}^2$ while the robot is stationary. (a) Find the tilt. (b) Check that the readings are consistent with the robot being stationary. (c) Upright and level, the robot now accelerates forwards at $2.0\ \text{m/s}^2$. What tilt does the accelerometer report?

(a) $\theta_{acc} = \operatorname{atan2}(1.70,\ 9.66) = 10.0°$.

(b) The size of the measured vector is $\sqrt{1.70^2 + 9.66^2} = 9.81\ \text{m/s}^2$. It equals $g$, as it must if the only thing being measured is gravity. A size far from $g$ is a useful warning that the robot is accelerating and the tilt estimate should not be trusted.

(c) $a_x = 2.0$, $a_z = 9.81$: $\theta_{acc} = \tan^{-1}(2.0/9.81) = 11.5°$. The robot is perfectly upright, and the accelerometer says it is leaning by 11.5°. A controller that believed this would throw the robot over. Yet balancing robots accelerate constantly, because that is how they balance.

> [!try] See specific force on your phone
> Install a free sensor-logging app. Lay the phone flat: the accelerometer z axis reads about $+9.8\ \text{m/s}^2$, not zero. Toss the phone gently onto a bed and look at the record: during the flight all three axes read close to zero. Then hold it level and slide it quickly along a table. The x reading jumps although the tilt has not changed.

## The complementary filter

The gyro is right about fast changes and wrong in the long run. The accelerometer is right in the long run and wrong about fast changes. The **complementary filter** takes the fast part from one and the slow part from the other. Every sample period $h$:

$$\hat\theta_k = \alpha\left(\hat\theta_{k-1} + \omega_k h\right) + (1 - \alpha)\,\theta_{acc,k}$$

The hat on $\hat\theta$ means "estimate of". The bracket is the gyro's prediction: the previous estimate advanced by the measured rate. The filter takes a fraction $\alpha$, close to 1, of that prediction and a small fraction $(1 - \alpha)$ of the accelerometer's angle. Each step, the estimate is pulled a little towards the accelerometer.

```figure
caption: The complementary filter. The accelerometer's angle is low-pass filtered and the gyro's integrated angle is high-pass filtered with the same time constant, so the two parts add up to the whole signal.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="20" y="62" width="134" height="56" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M154 90 L190 90" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="192" y="62" width="144" height="56" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M336 90 L372 90" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="374" y="62" width="140" height="56" rx="6" fill="#2f6b54" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M514 90 L580 90 L580 136" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="20" y="192" width="134" height="56" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M154 220 L190 220" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="192" y="192" width="144" height="56" rx="6" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M336 220 L372 220" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <rect x="374" y="192" width="140" height="56" rx="6" fill="#2f6b54" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M514 220 L580 220 L580 174" fill="none" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ar)"/>
  <circle cx="580" cy="155" r="16" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M596 155 L704 155" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#al)"/>
  <text x="87" y="96" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Accelerometer</text>
  <text x="264" y="96" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Tilt from gravity</text>
  <text x="444" y="86" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Low-pass</text>
  <text x="444" y="106" fill="#a9bfb2" font-size="14" text-anchor="middle">keep the slow part</text>
  <text x="87" y="226" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Gyroscope</text>
  <text x="264" y="226" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Integrate the rate</text>
  <text x="444" y="216" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">High-pass</text>
  <text x="444" y="236" fill="#a9bfb2" font-size="14" text-anchor="middle">keep the fast part</text>
  <text x="20" y="44" fill="#a9bfb2" font-size="14">Right on average, but noisy and fooled by motion</text>
  <text x="20" y="274" fill="#a9bfb2" font-size="14">Smooth and quick, but drifts over minutes</text>
  <text x="652" y="138" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Angle estimate</text>
  <text x="556" y="134" fill="#eef3e2" font-size="15">+</text>
  <text x="556" y="186" fill="#eef3e2" font-size="15">+</text>
</svg>
```

### What the filter does to each error

Let the gyro read $\omega + b$ (true rate plus bias) and the accelerometer angle be $\theta + n$ (true angle plus an error $n$, which may be noise or a false tilt from acceleration). Over one step the true angle changes by $\omega h$, so $\theta_k = \theta_{k-1} + \omega_k h$, which can be written as $\theta_k = \alpha(\theta_{k-1} + \omega_k h) + (1 - \alpha)\theta_k$. Subtract this from the filter equation. The error of the estimate, $\epsilon_k = \hat\theta_k - \theta_k$, obeys

$$\epsilon_k = \alpha\,\epsilon_{k-1} + \alpha\,b\,h + (1 - \alpha)\,n_k$$

The true motion has cancelled completely. This is the point of the method: **the estimate follows real motion with no lag at all**, however heavily the accelerometer is filtered. Simply low-pass filtering the accelerometer would have given the same noise reduction, but with a lag that would wreck the control loop. Three results follow from the error equation.

**Time constant.** With no inputs the error shrinks by the factor $\alpha$ each step. The filter forgets with time constant

$$\tau = \frac{\alpha\,h}{1 - \alpha}$$

Changes faster than $\tau$ are taken from the gyro, and slower ones from the accelerometer.

**Gyro bias.** In steady state with $n = 0$, set $\epsilon_k = \epsilon_{k-1}$: $\epsilon(1 - \alpha) = \alpha b h$, so

$$\epsilon_{bias} = \frac{\alpha\,b\,h}{1 - \alpha} = \tau\,b$$

The unlimited drift $b\,t$ of the bare gyro has been replaced by a small constant error.

**Accelerometer errors.** Random noise of standard deviation $\sigma$ is reduced, by the same variance argument as before, to $\sigma\sqrt{(1 - \alpha)/(1 + \alpha)}$. A false tilt $A$ that lasts for a time $T$ pulls the estimate towards it along a first-order curve, reaching

$$\epsilon_{acc} = A\left(1 - e^{-T/\tau}\right)$$

A long $\tau$ rejects accelerometer errors but lets gyro bias through. A short $\tau$ does the reverse. The designer chooses $\tau$ to balance the two, typically between 0.2 s and a few seconds.

### Worked example: choosing the filter constant

A balancing robot runs its estimator at 200 Hz. Its gyro bias after start-up calibration is up to 0.5°/s. Its accelerometer angle has vibration noise of $\sigma = 3°$, and when the robot corrects a push it accelerates at $2\ \text{m/s}^2$ for about 0.1 s. Compare $\alpha = 0.98$ and $\alpha = 0.995$.

$h = 0.005\ \text{s}$. The false tilt during the burst is $A = \tan^{-1}(2/9.81) = 11.5°$.

| | $\alpha = 0.98$ | $\alpha = 0.995$ |
|---|---|---|
| Time constant $\tau = \alpha h/(1 - \alpha)$ | 0.245 s | 0.995 s |
| Error from gyro bias, $\tau b$ | 0.12° | 0.50° |
| Error from the burst, $A(1 - e^{-0.1/\tau})$ | 3.9° | 1.1° |
| Vibration noise, $3°\sqrt{(1-\alpha)/(1+\alpha)}$ | 0.30° | 0.15° |

With $\alpha = 0.98$ the estimate is disturbed by nearly 4° every time the robot accelerates, and that false tilt feeds straight back into the balance loop. With $\alpha = 0.995$ the burst error falls to about 1° at the cost of a steady 0.5° from gyro bias. A constant half-degree error only makes the robot lean slightly, which an integral term in the controller will absorb. So $\alpha = 0.995$ is the better choice here, and the gyro bias should be measured at every start-up to keep $b$ small.

```figure
caption: Simulated tilt estimates. The accelerometer alone is too noisy to use, and jumps when the robot accelerates (at 6 s). The gyro alone is smooth but drifts away. The complementary filter follows the true angle, with only a small bump at 6 s.
<svg viewBox="0 0 720 360">
  <line x1="80" y1="300" x2="694" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="300" x2="80" y2="36" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M80.0 254.9 L81.5 197.2 L83.0 225.0 L84.5 232.5 L86.0 206.9 L87.5 251.7 L89.0 245.3 L90.5 240.6 L92.0 200.6 L93.5 258.3 L95.0 244.3 L96.5 226.8 L98.0 244.8 L99.5 248.3 L101.0 259.5 L102.5 295.1 L104.0 248.9 L105.5 264.0 L107.0 213.4 L108.5 231.6 L110.0 226.4 L111.5 241.5 L113.0 231.4 L114.5 273.4 L116.0 283.5 L117.5 257.5 L119.0 244.6 L120.5 256.9 L122.0 243.6 L123.5 244.7 L125.0 234.6 L126.5 250.6 L128.0 232.0 L129.5 260.8 L131.0 283.4 L132.5 219.9 L134.0 254.6 L135.5 229.4 L137.0 242.0 L138.5 236.6 L140.0 239.7 L141.5 234.4 L143.0 226.4 L144.5 266.6 L146.0 233.5 L147.5 263.0 L149.0 246.7 L150.5 281.5 L152.0 267.4 L153.5 238.9 L155.0 259.1 L156.5 270.6 L158.0 219.0 L159.5 225.9 L161.0 249.4 L162.5 231.0 L164.0 230.4 L165.5 207.0 L167.0 224.3 L168.5 216.0 L170.0 226.7 L171.5 207.9 L173.0 185.6 L174.5 222.0 L176.0 230.0 L177.5 177.6 L179.0 230.9 L180.5 184.4 L182.0 188.3 L183.5 203.4 L185.0 159.7 L186.5 149.5 L188.0 171.4 L189.5 164.7 L191.0 199.8 L192.5 152.0 L194.0 157.0 L195.5 168.1 L197.0 173.3 L198.5 185.6 L200.0 145.3 L201.5 128.7 L203.0 164.9 L204.5 157.4 L206.0 172.3 L207.5 163.2 L209.0 192.9 L210.5 150.3 L212.0 158.8 L213.5 165.1 L215.0 125.8 L216.5 180.3 L218.0 154.4 L219.5 171.2 L221.0 157.1 L222.5 150.6 L224.0 156.1 L225.5 142.2 L227.0 152.0 L228.5 178.9 L230.0 161.3 L231.5 134.5 L233.0 122.8 L234.5 164.9 L236.0 154.3 L237.5 127.9 L239.0 150.1 L240.5 153.2 L242.0 148.2 L243.5 142.2 L245.0 142.6 L246.5 183.8 L248.0 122.7 L249.5 156.7 L251.0 156.6 L252.5 187.9 L254.0 157.6 L255.5 192.0 L257.0 144.3 L258.5 175.4 L260.0 195.1 L261.5 180.7 L263.0 162.3 L264.5 145.0 L266.0 163.9 L267.5 129.9 L269.0 144.0 L270.5 136.3 L272.0 156.0 L273.5 152.1 L275.0 162.1 L276.5 164.1 L278.0 159.0 L279.5 164.0 L281.0 167.9 L282.5 139.9 L284.0 146.9 L285.5 118.9 L287.0 148.9 L288.5 169.6 L290.0 134.2 L291.5 142.3 L293.0 133.7 L294.5 179.9 L296.0 164.8 L297.5 155.1 L299.0 124.3 L300.5 150.9 L302.0 144.9 L303.5 150.0 L305.0 129.6 L306.5 157.6 L308.0 144.2 L309.5 159.1 L311.0 149.4 L312.5 145.6 L314.0 188.0 L315.5 146.0 L317.0 145.1 L318.5 163.7 L320.0 142.7 L321.5 138.9 L323.0 132.6 L324.5 165.0 L326.0 182.7 L327.5 154.3 L329.0 117.7 L330.5 182.6 L332.0 161.1 L333.5 151.4 L335.0 153.2 L336.5 158.4 L338.0 164.4 L339.5 142.7 L341.0 171.3 L342.5 133.2 L344.0 146.6 L345.5 171.3 L347.0 155.1 L348.5 165.1 L350.0 140.2 L351.5 145.7 L353.0 135.8 L354.5 159.2 L356.0 128.0 L357.5 134.9 L359.0 126.6 L360.5 141.9 L362.0 159.6 L363.5 173.2 L365.0 152.9 L366.5 133.7 L368.0 130.5 L369.5 168.5 L371.0 110.5 L372.5 146.8 L374.0 147.4 L375.5 180.4 L377.0 149.7 L378.5 132.8 L380.0 142.6 L381.5 144.9 L383.0 197.0 L384.5 157.1 L386.0 163.5 L387.5 157.1 L389.0 161.4 L390.5 155.5 L392.0 137.1 L393.5 189.6 L395.0 124.6 L396.5 144.3 L398.0 129.1 L399.5 203.7 L401.0 163.6 L402.5 176.0 L404.0 153.7 L405.5 202.0 L407.0 181.4 L408.5 168.3 L410.0 190.9 L411.5 173.8 L413.0 178.1 L414.5 182.6 L416.0 189.7 L417.5 195.4 L419.0 169.1 L420.5 187.7 L422.0 211.4 L423.5 169.2 L425.0 200.2 L426.5 220.5 L428.0 184.0 L429.5 194.2 L431.0 214.4 L432.5 235.4 L434.0 210.8 L435.5 231.8 L437.0 169.5 L438.5 229.4 L440.0 227.6 L441.5 222.7 L443.0 188.4 L444.5 211.6 L446.0 199.2 L447.5 194.7 L449.0 217.9 L450.5 198.1 L452.0 215.7 L453.5 202.2 L455.0 231.8 L456.5 200.9 L458.0 235.6 L459.5 206.5 L461.0 216.7 L462.5 205.5 L464.0 197.8 L465.5 254.1 L467.0 195.7 L468.5 208.7 L470.0 223.3 L471.5 208.1 L473.0 198.9 L474.5 230.2 L476.0 229.1 L477.5 195.0 L479.0 224.4 L480.5 207.8 L482.0 202.4 L483.5 207.4 L485.0 202.8 L486.5 211.0 L488.0 201.9 L489.5 233.3 L491.0 185.3 L492.5 229.5 L494.0 193.9 L495.5 206.3 L497.0 203.7 L498.5 228.7 L500.0 237.6 L501.5 168.8 L503.0 221.9 L504.5 186.3 L506.0 195.9 L507.5 222.0 L509.0 229.6 L510.5 225.9 L512.0 185.5 L513.5 203.6 L515.0 232.1 L516.5 212.2 L518.0 228.1 L519.5 215.0 L521.0 220.7 L522.5 195.2 L524.0 235.7 L525.5 179.1 L527.0 217.2 L528.5 198.0 L530.0 150.6 L531.5 101.5 L533.0 125.0 L534.5 137.1 L536.0 149.1 L537.5 136.4 L539.0 157.3 L540.5 153.1 L542.0 155.7 L543.5 172.1 L545.0 200.6 L546.5 190.7 L548.0 200.6 L549.5 213.5 L551.0 221.7 L552.5 211.2 L554.0 198.8 L555.5 205.0 L557.0 217.7 L558.5 215.3 L560.0 216.4 L561.5 218.4 L563.0 231.9 L564.5 197.3 L566.0 202.3 L567.5 201.6 L569.0 242.9 L570.5 227.4 L572.0 223.1 L573.5 214.9 L575.0 186.2 L576.5 208.5 L578.0 238.3 L579.5 201.0 L581.0 231.6 L582.5 187.9 L584.0 189.2 L585.5 154.3 L587.0 187.4 L588.5 219.3 L590.0 214.6 L591.5 201.0 L593.0 217.6 L594.5 170.5 L596.0 224.4 L597.5 240.0 L599.0 217.2 L600.5 207.2 L602.0 220.8 L603.5 212.3 L605.0 210.7 L606.5 220.8 L608.0 213.9 L609.5 215.7 L611.0 200.7 L612.5 214.3 L614.0 190.9 L615.5 216.4 L617.0 210.8 L618.5 226.6 L620.0 225.9 L621.5 210.5 L623.0 222.2 L624.5 200.9 L626.0 203.7 L627.5 240.7 L629.0 200.9 L630.5 207.3 L632.0 210.4 L633.5 166.8 L635.0 175.3 L636.5 246.1 L638.0 221.0 L639.5 198.4 L641.0 182.8 L642.5 192.2 L644.0 185.3 L645.5 219.6 L647.0 208.8 L648.5 225.0 L650.0 221.2 L651.5 218.5 L653.0 224.5 L654.5 203.8 L656.0 207.1 L657.5 199.4 L659.0 232.1 L660.5 203.3 L662.0 212.7 L663.5 197.2 L665.0 211.1 L666.5 219.9 L668.0 194.2 L669.5 204.0 L671.0 202.7 L672.5 187.2 L674.0 210.2 L675.5 208.8 L677.0 193.7 L678.5 212.6 L680.0 216.7" fill="none" stroke="#4f9a6e" stroke-width="2" stroke-linejoin="round"/>
  <path d="M80.0 243.9 L83.0 243.5 L86.0 243.1 L89.0 242.7 L92.0 242.4 L95.0 242.0 L98.0 241.6 L101.0 241.2 L104.0 240.8 L107.0 240.4 L110.0 240.0 L113.0 239.7 L116.0 239.3 L119.0 238.9 L122.0 238.5 L125.0 238.2 L128.0 237.9 L131.0 237.6 L134.0 237.2 L137.0 236.8 L140.0 236.5 L143.0 236.2 L146.0 235.8 L149.0 235.4 L152.0 235.0 L155.0 234.7 L158.0 233.1 L161.0 229.5 L164.0 224.0 L167.0 217.1 L170.0 209.0 L173.0 200.1 L176.0 190.7 L179.0 181.2 L182.0 171.8 L185.0 162.9 L188.0 154.8 L191.0 147.9 L194.0 142.4 L197.0 138.8 L200.0 137.2 L203.0 136.8 L206.0 136.4 L209.0 136.1 L212.0 135.7 L215.0 135.3 L218.0 135.0 L221.0 134.6 L224.0 134.3 L227.0 133.9 L230.0 133.5 L233.0 133.2 L236.0 132.8 L239.0 132.4 L242.0 132.1 L245.0 131.7 L248.0 131.3 L251.0 130.9 L254.0 130.5 L257.0 130.2 L260.0 129.8 L263.0 129.5 L266.0 129.1 L269.0 128.7 L272.0 128.4 L275.0 128.0 L278.0 127.6 L281.0 127.3 L284.0 126.9 L287.0 126.5 L290.0 126.1 L293.0 125.7 L296.0 125.3 L299.0 124.9 L302.0 124.5 L305.0 124.2 L308.0 123.8 L311.0 123.5 L314.0 123.1 L317.0 122.7 L320.0 122.3 L323.0 122.0 L326.0 121.7 L329.0 121.3 L332.0 120.9 L335.0 120.5 L338.0 120.2 L341.0 119.8 L344.0 119.4 L347.0 119.1 L350.0 118.7 L353.0 118.3 L356.0 118.0 L359.0 117.6 L362.0 117.1 L365.0 116.8 L368.0 116.4 L371.0 116.0 L374.0 115.7 L377.0 115.4 L380.0 115.0 L383.0 115.0 L386.0 115.8 L389.0 117.2 L392.0 119.2 L395.0 121.7 L398.0 124.6 L401.0 127.9 L404.0 131.4 L407.0 135.1 L410.0 138.8 L413.0 142.6 L416.0 146.2 L419.0 149.8 L422.0 153.0 L425.0 156.0 L428.0 158.5 L431.0 160.5 L434.0 161.9 L437.0 162.7 L440.0 162.8 L443.0 162.4 L446.0 162.1 L449.0 161.7 L452.0 161.3 L455.0 161.0 L458.0 160.6 L461.0 160.3 L464.0 159.9 L467.0 159.5 L470.0 159.1 L473.0 158.7 L476.0 158.4 L479.0 158.1 L482.0 157.6 L485.0 157.2 L488.0 156.9 L491.0 156.6 L494.0 156.2 L497.0 155.8 L500.0 155.5 L503.0 155.0 L506.0 154.6 L509.0 154.3 L512.0 153.9 L515.0 153.6 L518.0 153.2 L521.0 152.8 L524.0 152.4 L527.0 152.0 L530.0 151.6 L533.0 151.3 L536.0 151.0 L539.0 150.7 L542.0 150.3 L545.0 150.0 L548.0 149.7 L551.0 149.3 L554.0 149.0 L557.0 148.6 L560.0 148.3 L563.0 147.9 L566.0 147.6 L569.0 147.2 L572.0 146.9 L575.0 146.5 L578.0 146.1 L581.0 145.8 L584.0 145.4 L587.0 145.1 L590.0 144.7 L593.0 144.3 L596.0 143.9 L599.0 143.5 L602.0 143.1 L605.0 142.8 L608.0 142.4 L611.0 142.1 L614.0 141.7 L617.0 141.4 L620.0 140.9 L623.0 140.6 L626.0 140.2 L629.0 139.9 L632.0 139.5 L635.0 139.1 L638.0 138.7 L641.0 138.4 L644.0 138.0 L647.0 137.6 L650.0 137.3 L653.0 137.0 L656.0 136.6 L659.0 136.2 L662.0 135.8 L665.0 135.5 L668.0 135.1 L671.0 134.7 L674.0 134.3 L677.0 134.0 L680.0 133.6" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 244.1 L81.5 243.4 L83.0 242.8 L84.5 243.2 L86.0 241.8 L87.5 241.7 L89.0 241.7 L90.5 240.9 L92.0 240.2 L93.5 240.9 L95.0 241.4 L96.5 240.2 L98.0 240.5 L99.5 240.5 L101.0 241.1 L102.5 242.5 L104.0 241.7 L105.5 242.3 L107.0 241.0 L108.5 241.1 L110.0 240.6 L111.5 240.2 L113.0 240.1 L114.5 240.3 L116.0 240.9 L117.5 241.3 L119.0 241.5 L120.5 241.9 L122.0 242.1 L123.5 242.4 L125.0 242.3 L126.5 242.0 L128.0 241.0 L129.5 241.2 L131.0 242.3 L132.5 241.3 L134.0 241.9 L135.5 241.7 L137.0 241.9 L138.5 242.0 L140.0 242.1 L141.5 241.5 L143.0 240.6 L144.5 241.4 L146.0 240.9 L147.5 240.9 L149.0 240.9 L150.5 242.0 L152.0 242.2 L153.5 242.4 L155.0 242.9 L156.5 243.1 L158.0 241.7 L159.5 240.6 L161.0 238.7 L162.5 235.7 L164.0 232.7 L165.5 228.8 L167.0 225.1 L168.5 221.0 L170.0 217.4 L171.5 212.8 L173.0 208.4 L174.5 204.1 L176.0 200.2 L177.5 195.0 L179.0 191.1 L180.5 186.3 L182.0 181.7 L183.5 177.9 L185.0 173.0 L186.5 168.9 L188.0 165.5 L189.5 161.7 L191.0 159.5 L192.5 156.7 L194.0 153.9 L195.5 152.8 L197.0 152.2 L198.5 152.4 L200.0 152.2 L201.5 151.2 L203.0 151.7 L204.5 152.2 L206.0 152.2 L207.5 152.1 L209.0 152.5 L210.5 152.4 L212.0 152.6 L213.5 153.1 L215.0 152.3 L216.5 152.0 L218.0 151.3 L219.5 151.6 L221.0 151.8 L222.5 152.1 L224.0 151.7 L225.5 151.6 L227.0 151.7 L228.5 152.8 L230.0 152.9 L231.5 152.3 L233.0 151.3 L234.5 151.5 L236.0 151.4 L237.5 150.9 L239.0 151.3 L240.5 150.6 L242.0 150.0 L243.5 149.9 L245.0 150.0 L246.5 150.5 L248.0 150.0 L249.5 150.1 L251.0 149.9 L252.5 150.6 L254.0 150.2 L255.5 150.8 L257.0 150.4 L258.5 150.3 L260.0 150.8 L261.5 151.2 L263.0 151.5 L264.5 151.0 L266.0 151.9 L267.5 150.5 L269.0 150.4 L270.5 150.0 L272.0 150.3 L273.5 150.2 L275.0 150.2 L276.5 150.5 L278.0 151.1 L279.5 151.2 L281.0 151.3 L282.5 150.7 L284.0 150.6 L285.5 149.7 L287.0 149.8 L288.5 150.8 L290.0 150.4 L291.5 149.9 L293.0 148.9 L294.5 149.3 L296.0 148.8 L297.5 148.6 L299.0 148.7 L300.5 148.8 L302.0 148.7 L303.5 148.5 L305.0 148.3 L306.5 148.3 L308.0 148.4 L309.5 149.2 L311.0 149.8 L312.5 150.0 L314.0 150.6 L315.5 150.0 L317.0 149.5 L318.5 150.2 L320.0 150.1 L321.5 150.4 L323.0 149.8 L324.5 150.2 L326.0 150.7 L327.5 149.7 L329.0 149.0 L330.5 149.7 L332.0 149.8 L333.5 149.4 L335.0 149.2 L336.5 149.3 L338.0 149.1 L339.5 149.1 L341.0 149.1 L342.5 148.5 L344.0 148.9 L345.5 149.0 L347.0 148.4 L348.5 148.8 L350.0 148.9 L351.5 149.2 L353.0 148.9 L354.5 149.3 L356.0 148.9 L357.5 149.2 L359.0 148.3 L360.5 148.7 L362.0 148.8 L363.5 149.1 L365.0 148.8 L366.5 148.4 L368.0 147.7 L369.5 147.8 L371.0 147.1 L372.5 146.6 L374.0 146.8 L375.5 148.4 L377.0 148.4 L378.5 148.2 L380.0 148.5 L381.5 148.9 L383.0 150.2 L384.5 150.9 L386.0 150.7 L387.5 151.6 L389.0 152.8 L390.5 154.3 L392.0 154.5 L393.5 156.4 L395.0 157.1 L396.5 158.5 L398.0 159.5 L399.5 162.0 L401.0 163.3 L402.5 165.0 L404.0 166.2 L405.5 168.6 L407.0 170.4 L408.5 172.6 L410.0 175.5 L411.5 177.8 L413.0 180.8 L414.5 183.0 L416.0 185.3 L417.5 186.6 L419.0 188.1 L420.5 190.0 L422.0 191.7 L423.5 192.7 L425.0 194.3 L426.5 195.9 L428.0 197.5 L429.5 198.8 L431.0 200.3 L432.5 201.5 L434.0 202.7 L435.5 203.9 L437.0 203.9 L438.5 204.5 L440.0 204.9 L441.5 205.1 L443.0 204.5 L444.5 204.4 L446.0 204.2 L447.5 204.5 L449.0 205.6 L450.5 204.9 L452.0 205.2 L453.5 204.4 L455.0 204.5 L456.5 204.2 L458.0 205.0 L459.5 205.6 L461.0 204.9 L462.5 204.7 L464.0 204.4 L465.5 205.2 L467.0 204.6 L468.5 205.3 L470.0 206.6 L471.5 206.2 L473.0 205.9 L474.5 205.8 L476.0 206.6 L477.5 206.5 L479.0 206.7 L480.5 206.7 L482.0 205.7 L483.5 205.5 L485.0 205.1 L486.5 204.4 L488.0 204.1 L489.5 204.5 L491.0 204.0 L492.5 204.9 L494.0 204.7 L495.5 204.8 L497.0 205.0 L498.5 204.9 L500.0 204.7 L501.5 204.3 L503.0 203.7 L504.5 203.2 L506.0 203.4 L507.5 203.8 L509.0 203.9 L510.5 204.1 L512.0 203.2 L513.5 203.3 L515.0 203.7 L516.5 203.4 L518.0 203.5 L519.5 204.1 L521.0 203.9 L522.5 203.8 L524.0 204.2 L525.5 202.8 L527.0 202.9 L528.5 202.8 L530.0 201.5 L531.5 197.9 L533.0 195.8 L534.5 193.3 L536.0 191.4 L537.5 189.1 L539.0 187.5 L540.5 185.7 L542.0 184.1 L543.5 182.5 L545.0 182.0 L546.5 182.5 L548.0 182.4 L549.5 183.5 L551.0 184.4 L552.5 185.5 L554.0 185.9 L555.5 186.2 L557.0 187.6 L558.5 188.1 L560.0 188.9 L561.5 189.5 L563.0 190.5 L564.5 190.9 L566.0 191.3 L567.5 191.4 L569.0 192.4 L570.5 193.4 L572.0 194.5 L573.5 195.8 L575.0 195.2 L576.5 194.8 L578.0 196.4 L579.5 196.1 L581.0 197.0 L582.5 196.7 L584.0 196.6 L585.5 196.2 L587.0 196.4 L588.5 197.0 L590.0 198.1 L591.5 198.0 L593.0 198.5 L594.5 198.0 L596.0 198.2 L597.5 198.8 L599.0 199.6 L600.5 199.2 L602.0 199.7 L603.5 200.0 L605.0 200.5 L606.5 200.7 L608.0 201.4 L609.5 202.0 L611.0 201.9 L612.5 202.1 L614.0 201.4 L615.5 201.8 L617.0 201.8 L618.5 202.0 L620.0 202.2 L621.5 201.7 L623.0 202.3 L624.5 201.4 L626.0 202.0 L627.5 202.2 L629.0 202.7 L630.5 202.7 L632.0 203.0 L633.5 202.0 L635.0 201.6 L636.5 202.5 L638.0 202.5 L639.5 201.9 L641.0 201.3 L642.5 200.6 L644.0 200.6 L645.5 200.9 L647.0 200.9 L648.5 201.7 L650.0 202.1 L651.5 202.6 L653.0 202.9 L654.5 202.3 L656.0 201.8 L657.5 201.2 L659.0 202.6 L660.5 202.9 L662.0 202.7 L663.5 203.0 L665.0 203.1 L666.5 203.5 L668.0 203.2 L669.5 203.1 L671.0 202.9 L672.5 203.1 L674.0 203.1 L675.5 203.1 L677.0 202.4 L678.5 202.5 L680.0 202.9" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 244.0 L83.0 244.0 L86.0 244.0 L89.0 244.0 L92.0 244.0 L95.0 244.0 L98.0 244.0 L101.0 244.0 L104.0 244.0 L107.0 244.0 L110.0 244.0 L113.0 244.0 L116.0 244.0 L119.0 244.0 L122.0 244.0 L125.0 244.0 L128.0 244.0 L131.0 244.0 L134.0 244.0 L137.0 244.0 L140.0 244.0 L143.0 244.0 L146.0 244.0 L149.0 244.0 L152.0 244.0 L155.0 244.0 L158.0 242.8 L161.0 239.5 L164.0 234.4 L167.0 227.9 L170.0 220.1 L173.0 211.6 L176.0 202.6 L179.0 193.4 L182.0 184.4 L185.0 175.9 L188.0 168.1 L191.0 161.6 L194.0 156.5 L197.0 153.2 L200.0 152.0 L203.0 152.0 L206.0 152.0 L209.0 152.0 L212.0 152.0 L215.0 152.0 L218.0 152.0 L221.0 152.0 L224.0 152.0 L227.0 152.0 L230.0 152.0 L233.0 152.0 L236.0 152.0 L239.0 152.0 L242.0 152.0 L245.0 152.0 L248.0 152.0 L251.0 152.0 L254.0 152.0 L257.0 152.0 L260.0 152.0 L263.0 152.0 L266.0 152.0 L269.0 152.0 L272.0 152.0 L275.0 152.0 L278.0 152.0 L281.0 152.0 L284.0 152.0 L287.0 152.0 L290.0 152.0 L293.0 152.0 L296.0 152.0 L299.0 152.0 L302.0 152.0 L305.0 152.0 L308.0 152.0 L311.0 152.0 L314.0 152.0 L317.0 152.0 L320.0 152.0 L323.0 152.0 L326.0 152.0 L329.0 152.0 L332.0 152.0 L335.0 152.0 L338.0 152.0 L341.0 152.0 L344.0 152.0 L347.0 152.0 L350.0 152.0 L353.0 152.0 L356.0 152.0 L359.0 152.0 L362.0 152.0 L365.0 152.0 L368.0 152.0 L371.0 152.0 L374.0 152.0 L377.0 152.0 L380.0 152.0 L383.0 152.4 L386.0 153.5 L389.0 155.4 L392.0 157.7 L395.0 160.6 L398.0 163.9 L401.0 167.6 L404.0 171.4 L407.0 175.5 L410.0 179.6 L413.0 183.7 L416.0 187.8 L419.0 191.6 L422.0 195.3 L425.0 198.6 L428.0 201.5 L431.0 203.8 L434.0 205.7 L437.0 206.8 L440.0 207.2 L443.0 207.2 L446.0 207.2 L449.0 207.2 L452.0 207.2 L455.0 207.2 L458.0 207.2 L461.0 207.2 L464.0 207.2 L467.0 207.2 L470.0 207.2 L473.0 207.2 L476.0 207.2 L479.0 207.2 L482.0 207.2 L485.0 207.2 L488.0 207.2 L491.0 207.2 L494.0 207.2 L497.0 207.2 L500.0 207.2 L503.0 207.2 L506.0 207.2 L509.0 207.2 L512.0 207.2 L515.0 207.2 L518.0 207.2 L521.0 207.2 L524.0 207.2 L527.0 207.2 L530.0 207.2 L533.0 207.2 L536.0 207.2 L539.0 207.2 L542.0 207.2 L545.0 207.2 L548.0 207.2 L551.0 207.2 L554.0 207.2 L557.0 207.2 L560.0 207.2 L563.0 207.2 L566.0 207.2 L569.0 207.2 L572.0 207.2 L575.0 207.2 L578.0 207.2 L581.0 207.2 L584.0 207.2 L587.0 207.2 L590.0 207.2 L593.0 207.2 L596.0 207.2 L599.0 207.2 L602.0 207.2 L605.0 207.2 L608.0 207.2 L611.0 207.2 L614.0 207.2 L617.0 207.2 L620.0 207.2 L623.0 207.2 L626.0 207.2 L629.0 207.2 L632.0 207.2 L635.0 207.2 L638.0 207.2 L641.0 207.2 L644.0 207.2 L647.0 207.2 L650.0 207.2 L653.0 207.2 L656.0 207.2 L659.0 207.2 L662.0 207.2 L665.0 207.2 L668.0 207.2 L671.0 207.2 L674.0 207.2 L677.0 207.2 L680.0 207.2" fill="none" stroke="#eef3e2" stroke-width="2" stroke-dasharray="7 5" stroke-linejoin="round"/>
  <line x1="100" y1="52" x2="132" y2="52" stroke="#eef3e2" stroke-width="2" stroke-dasharray="7 5"/>
  <text x="142" y="57" fill="#eef3e2" font-size="15">True angle</text>
  <line x1="100" y1="78" x2="132" y2="78" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <text x="142" y="83" fill="#f0a173" font-size="15">Gyro only: drifts</text>
  <line x1="340" y1="52" x2="372" y2="52" stroke="#4f9a6e" stroke-width="2"/>
  <text x="382" y="57" fill="#4f9a6e" font-size="15">Accelerometer only: noisy</text>
  <line x1="340" y1="78" x2="372" y2="78" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/>
  <text x="382" y="83" fill="#e4eeb2" font-size="15" font-weight="600">Complementary filter</text>
  <text x="68" y="249" fill="#a9bfb2" font-size="14" text-anchor="end">0</text>
  <text x="68" y="157" fill="#a9bfb2" font-size="14" text-anchor="end">20</text>
  <text x="80" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">0</text>
  <text x="230" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">2</text>
  <text x="380" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">4</text>
  <text x="530" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">6</text>
  <text x="680" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">8</text>
  <text x="380" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Tilt angle (degrees)</text>
</svg>
```

The simulation in the figure uses a gyro bias of 2°/s, accelerometer noise of 4° and $\tau = 0.49\ \text{s}$. After 8 s the bare gyro is 16° out. The filter's steady error is $\tau b \approx 1°$.

## The Kalman filter idea

The complementary filter uses a fixed weighting chosen by the designer. The **Kalman filter** works out the best weighting for itself, from how uncertain each piece of information is. It rests on one small result.

### The best way to combine two estimates

Suppose you have two independent estimates of the same quantity: $x_1$ with variance $\sigma_1^2$ and $x_2$ with variance $\sigma_2^2$. Combine them as a weighted average, written as a correction to the first:

$$\hat x = x_1 + K\,(x_2 - x_1) = (1 - K)\,x_1 + K\,x_2$$

By the variance rules, the variance of $\hat x$ is

$$\sigma^2 = (1 - K)^2\sigma_1^2 + K^2\sigma_2^2$$

Choose $K$ to make this as small as possible. Differentiate with respect to $K$ and set the result to zero:

$$-2(1 - K)\,\sigma_1^2 + 2K\sigma_2^2 = 0 \quad\Rightarrow\quad K = \frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2}$$

Substituting back gives the variance of the best combination:

$$\sigma^2 = \frac{\sigma_1^2\,\sigma_2^2}{\sigma_1^2 + \sigma_2^2} = (1 - K)\,\sigma_1^2$$

Read these formulas carefully. The weight $K$ given to the second estimate is large when the *first* is uncertain. If the two are equally good, $K = \tfrac12$ and you average them. And the combined variance is always smaller than either one alone: even a poor second sensor improves the estimate, provided it is weighted correctly.

### Worked example: fusing two range sensors

A robot measures the distance to a wall with an ultrasonic sensor, $2.00\ \text{m}$ with $\sigma = 0.04\ \text{m}$, and with an infrared sensor, $2.10\ \text{m}$ with $\sigma = 0.02\ \text{m}$. Find the best estimate and its uncertainty.

Take the ultrasonic reading as $x_1$.

$$K = \frac{0.04^2}{0.04^2 + 0.02^2} = \frac{0.0016}{0.0020} = 0.80$$

$$\hat x = 2.00 + 0.80 \times (2.10 - 2.00) = 2.08\ \text{m}$$

$$\sigma = \sqrt{(1 - 0.80) \times 0.0016} = 0.018\ \text{m}$$

The estimate lies four-fifths of the way towards the better sensor, and its uncertainty, 18 mm, is smaller than the better sensor's 20 mm. A plain average would give 2.05 m with $\sigma = \tfrac12\sqrt{0.04^2 + 0.02^2} = 22\ \text{mm}$, worse than using the infrared sensor alone.

```figure
caption: Fusing the two range readings of the worked example. Each bell curve shows what one sensor believes. The fused estimate lies nearer the more certain sensor, and is narrower than either.
<svg viewBox="0 0 720 360">
  <line x1="80" y1="300" x2="694" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="300" x2="80" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M80.0 299.9 L85.0 299.9 L90.0 299.8 L95.0 299.8 L100.0 299.7 L105.0 299.6 L110.0 299.5 L115.0 299.3 L120.0 299.1 L125.0 298.9 L130.0 298.6 L135.0 298.2 L140.0 297.7 L145.0 297.2 L150.0 296.5 L155.0 295.6 L160.0 294.6 L165.0 293.4 L170.0 292.1 L175.0 290.5 L180.0 288.6 L185.0 286.5 L190.0 284.1 L195.0 281.4 L200.0 278.4 L205.0 275.1 L210.0 271.5 L215.0 267.6 L220.0 263.4 L225.0 259.0 L230.0 254.3 L235.0 249.5 L240.0 244.5 L245.0 239.5 L250.0 234.5 L255.0 229.5 L260.0 224.7 L265.0 220.1 L270.0 215.9 L275.0 212.0 L280.0 208.6 L285.0 205.7 L290.0 203.3 L295.0 201.6 L300.0 200.6 L305.0 200.3 L310.0 200.6 L315.0 201.6 L320.0 203.3 L325.0 205.7 L330.0 208.6 L335.0 212.0 L340.0 215.9 L345.0 220.1 L350.0 224.7 L355.0 229.5 L360.0 234.5 L365.0 239.5 L370.0 244.5 L375.0 249.5 L380.0 254.3 L385.0 259.0 L390.0 263.4 L395.0 267.6 L400.0 271.5 L405.0 275.1 L410.0 278.4 L415.0 281.4 L420.0 284.1 L425.0 286.5 L430.0 288.6 L435.0 290.5 L440.0 292.1 L445.0 293.4 L450.0 294.6 L455.0 295.6 L460.0 296.5 L465.0 297.2 L470.0 297.7 L475.0 298.2 L480.0 298.6 L485.0 298.9 L490.0 299.1 L495.0 299.3 L500.0 299.5 L505.0 299.6 L510.0 299.7 L515.0 299.8 L520.0 299.8 L525.0 299.9 L530.0 299.9 L535.0 299.9 L540.0 300.0 L545.0 300.0 L550.0 300.0 L555.0 300.0 L560.0 300.0 L565.0 300.0 L570.0 300.0 L575.0 300.0 L580.0 300.0 L585.0 300.0 L590.0 300.0 L595.0 300.0 L600.0 300.0 L605.0 300.0 L610.0 300.0 L615.0 300.0 L620.0 300.0 L625.0 300.0 L630.0 300.0 L635.0 300.0 L640.0 300.0 L645.0 300.0 L650.0 300.0 L655.0 300.0 L660.0 300.0 L665.0 300.0 L670.0 300.0 L675.0 300.0 L680.0 300.0" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 300.0 L85.0 300.0 L90.0 300.0 L95.0 300.0 L100.0 300.0 L105.0 300.0 L110.0 300.0 L115.0 300.0 L120.0 300.0 L125.0 300.0 L130.0 300.0 L135.0 300.0 L140.0 300.0 L145.0 300.0 L150.0 300.0 L155.0 300.0 L160.0 300.0 L165.0 300.0 L170.0 300.0 L175.0 300.0 L180.0 300.0 L185.0 300.0 L190.0 300.0 L195.0 300.0 L200.0 300.0 L205.0 300.0 L210.0 300.0 L215.0 300.0 L220.0 300.0 L225.0 300.0 L230.0 300.0 L235.0 300.0 L240.0 300.0 L245.0 300.0 L250.0 300.0 L255.0 300.0 L260.0 300.0 L265.0 300.0 L270.0 300.0 L275.0 300.0 L280.0 300.0 L285.0 300.0 L290.0 300.0 L295.0 300.0 L300.0 300.0 L305.0 300.0 L310.0 300.0 L315.0 300.0 L320.0 300.0 L325.0 300.0 L330.0 300.0 L335.0 299.9 L340.0 299.9 L345.0 299.8 L350.0 299.6 L355.0 299.2 L360.0 298.7 L365.0 297.8 L370.0 296.4 L375.0 294.3 L380.0 291.2 L385.0 286.9 L390.0 280.9 L395.0 273.0 L400.0 262.8 L405.0 250.3 L410.0 235.2 L415.0 218.0 L420.0 199.0 L425.0 179.0 L430.0 159.0 L435.0 140.3 L440.0 124.0 L445.0 111.3 L450.0 103.3 L455.0 100.5 L460.0 103.3 L465.0 111.3 L470.0 124.0 L475.0 140.3 L480.0 159.0 L485.0 179.0 L490.0 199.0 L495.0 218.0 L500.0 235.2 L505.0 250.3 L510.0 262.8 L515.0 273.0 L520.0 280.9 L525.0 286.9 L530.0 291.2 L535.0 294.3 L540.0 296.4 L545.0 297.8 L550.0 298.7 L555.0 299.2 L560.0 299.6 L565.0 299.8 L570.0 299.9 L575.0 299.9 L580.0 300.0 L585.0 300.0 L590.0 300.0 L595.0 300.0 L600.0 300.0 L605.0 300.0 L610.0 300.0 L615.0 300.0 L620.0 300.0 L625.0 300.0 L630.0 300.0 L635.0 300.0 L640.0 300.0 L645.0 300.0 L650.0 300.0 L655.0 300.0 L660.0 300.0 L665.0 300.0 L670.0 300.0 L675.0 300.0 L680.0 300.0" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80.0 300.0 L85.0 300.0 L90.0 300.0 L95.0 300.0 L100.0 300.0 L105.0 300.0 L110.0 300.0 L115.0 300.0 L120.0 300.0 L125.0 300.0 L130.0 300.0 L135.0 300.0 L140.0 300.0 L145.0 300.0 L150.0 300.0 L155.0 300.0 L160.0 300.0 L165.0 300.0 L170.0 300.0 L175.0 300.0 L180.0 300.0 L185.0 300.0 L190.0 300.0 L195.0 300.0 L200.0 300.0 L205.0 300.0 L210.0 300.0 L215.0 300.0 L220.0 300.0 L225.0 300.0 L230.0 300.0 L235.0 300.0 L240.0 300.0 L245.0 300.0 L250.0 300.0 L255.0 300.0 L260.0 300.0 L265.0 300.0 L270.0 300.0 L275.0 300.0 L280.0 300.0 L285.0 300.0 L290.0 300.0 L295.0 300.0 L300.0 300.0 L305.0 300.0 L310.0 300.0 L315.0 299.9 L320.0 299.9 L325.0 299.8 L330.0 299.6 L335.0 299.2 L340.0 298.5 L345.0 297.4 L350.0 295.5 L355.0 292.6 L360.0 288.1 L365.0 281.7 L370.0 272.7 L375.0 260.7 L380.0 245.3 L385.0 226.6 L390.0 204.7 L395.0 180.6 L400.0 155.5 L405.0 131.1 L410.0 109.2 L415.0 92.0 L420.0 80.8 L425.0 77.0 L430.0 80.8 L435.0 92.0 L440.0 109.2 L445.0 131.1 L450.0 155.5 L455.0 180.6 L460.0 204.7 L465.0 226.6 L470.0 245.3 L475.0 260.7 L480.0 272.7 L485.0 281.7 L490.0 288.1 L495.0 292.6 L500.0 295.5 L505.0 297.4 L510.0 298.5 L515.0 299.2 L520.0 299.6 L525.0 299.8 L530.0 299.9 L535.0 299.9 L540.0 300.0 L545.0 300.0 L550.0 300.0 L555.0 300.0 L560.0 300.0 L565.0 300.0 L570.0 300.0 L575.0 300.0 L580.0 300.0 L585.0 300.0 L590.0 300.0 L595.0 300.0 L600.0 300.0 L605.0 300.0 L610.0 300.0 L615.0 300.0 L620.0 300.0 L625.0 300.0 L630.0 300.0 L635.0 300.0 L640.0 300.0 L645.0 300.0 L650.0 300.0 L655.0 300.0 L660.0 300.0 L665.0 300.0 L670.0 300.0 L675.0 300.0 L680.0 300.0" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="425" y1="300" x2="425" y2="77" stroke="#e4eeb2" stroke-width="2" stroke-dasharray="4 6"/>
  <text x="104" y="160" fill="#f0a173" font-size="15" font-weight="600">Ultrasonic</text>
  <text x="104" y="180" fill="#f0a173" font-size="15">2.00 ± 0.04 m</text>
  <text x="528" y="120" fill="#eef3e2" font-size="15" font-weight="600">Infrared</text>
  <text x="528" y="140" fill="#eef3e2" font-size="15">2.10 ± 0.02 m</text>
  <text x="404" y="56" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Fused: 2.08 ± 0.018 m</text>
  <text x="155" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">1.90</text>
  <text x="305" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">2.00</text>
  <text x="455" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">2.10</text>
  <text x="605" y="322" fill="#a9bfb2" font-size="14" text-anchor="middle">2.20</text>
  <text x="380" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Distance to the wall (m)</text>
  <text x="40" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 40 180)">Belief</text>
</svg>
```

### Predict, then update

A Kalman filter applies that result over and over. It keeps two numbers for each state: the estimate $\hat x$ and its variance $P$, which says how much the estimate can be trusted. Each time step has two stages.

**Predict.** Use a model to move the estimate forward: for a robot that odometry says has moved by $u$, $\hat x \leftarrow \hat x + u$. The model is not perfect, so the uncertainty grows. If each step's motion has an error of variance $Q$ (the **process noise**), the variances add:

$$\hat x^- = \hat x + u, \qquad P^- = P + Q$$

The superscript minus marks values after prediction but before the new measurement is used.

**Update.** A measurement $z$ arrives with noise variance $R$. Now there are two estimates of the same thing, the prediction (variance $P^-$) and the measurement (variance $R$). Combine them with the optimal weight:

$$K = \frac{P^-}{P^- + R}, \qquad \hat x = \hat x^- + K\,(z - \hat x^-), \qquad P = (1 - K)\,P^-$$

$K$ is the **Kalman gain**. The difference $z - \hat x^-$ between what was measured and what was expected is called the **innovation**. In code:

```
every step:
    x = x + u                # predict with the model
    P = P + Q                # uncertainty grows
    K = P / (P + R)          # how much to trust the measurement
    x = x + K * (z - x)      # correct by a fraction of the surprise
    P = (1 - K) * P          # uncertainty shrinks
```

Prediction makes $P$ larger and each measurement makes it smaller. After a few steps the two effects balance and $K$ settles to a constant. Setting the prediction variance $M = P^-$ equal from one step to the next gives $M^2 - QM - QR = 0$, so

$$M = \frac{Q + \sqrt{Q^2 + 4QR}}{2}, \qquad K_\infty = \frac{M}{M + R}$$

The steady gain depends only on the ratio $Q/R$. If the model is poor compared with the sensor ($Q \gg R$), $K \to 1$ and the filter follows the measurements. If the sensor is poor ($R \gg Q$), $K \to 0$ and the filter coasts on its model. Compare the update line with the complementary filter: they have the same form, with $K$ in place of $1 - \alpha$. A complementary filter is a Kalman filter whose gain has been fixed in advance. What the Kalman filter adds is that it computes the gain, uses a large gain at start-up when it knows little, and carries on sensibly when a measurement is missing: skip the update, and $P$ simply grows until the next one arrives.

### Worked example: a Kalman filter by hand

A rover drives along a corridor. Each step, odometry reports a move of 0.50 m with an error of standard deviation 0.10 m ($Q = 0.01\ \text{m}^2$). After each move a range beacon measures position with $\sigma = 0.20\ \text{m}$ ($R = 0.04\ \text{m}^2$). The rover starts at $\hat x = 0$ with $P = 0.04\ \text{m}^2$. The first two beacon readings are 0.62 m and 1.01 m. Run the filter for two steps, then find the steady-state gain and accuracy.

**Step 1.** Predict: $\hat x^- = 0 + 0.50 = 0.50\ \text{m}$, $P^- = 0.04 + 0.01 = 0.05\ \text{m}^2$.

Update: $K = 0.05/(0.05 + 0.04) = 0.556$. Innovation $= 0.62 - 0.50 = 0.12\ \text{m}$.

$\hat x = 0.50 + 0.556 \times 0.12 = 0.567\ \text{m}$, $P = (1 - 0.556) \times 0.05 = 0.0222\ \text{m}^2$.

**Step 2.** Predict: $\hat x^- = 0.567 + 0.50 = 1.067\ \text{m}$, $P^- = 0.0222 + 0.01 = 0.0322\ \text{m}^2$.

Update: $K = 0.0322/0.0722 = 0.446$. Innovation $= 1.01 - 1.067 = -0.057\ \text{m}$.

$\hat x = 1.067 - 0.446 \times 0.057 = 1.041\ \text{m}$, $P = 0.554 \times 0.0322 = 0.0178\ \text{m}^2$.

The gain is falling as the filter becomes surer of itself: 0.556, then 0.446.

**Steady state.** $M = \bigl(0.01 + \sqrt{0.01^2 + 4 \times 0.01 \times 0.04}\bigr)/2 = (0.01 + 0.0412)/2 = 0.0256\ \text{m}^2$.

$K_\infty = 0.0256/(0.0256 + 0.04) = 0.390$, and $P = (1 - 0.390) \times 0.0256 = 0.0156\ \text{m}^2$, so $\sigma = 0.125\ \text{m}$.

The beacon alone gives 0.20 m. Odometry alone gets worse without limit: after 25 steps its variance is $25 \times 0.01$, so $\sigma = 0.5\ \text{m}$. Fused, the rover knows its position to 0.125 m for ever.

> [!real] The filter that went to the Moon
> Rudolf Kalman published his filter in 1960. Soon afterwards Stanley Schmidt, at NASA's Ames Research Center, saw that it solved a pressing problem for the Apollo programme: how to combine an inertial platform that drifted with occasional star sightings and radar ranges, on a computer with only a few thousand words of memory. A version of the Kalman filter ran in the Apollo guidance computer. Today the same algorithm runs in every satellite-navigation receiver and in almost every drone autopilot.

## Sensor fusion in practice

**Sensor fusion** means combining sensors so that the weaknesses of one are covered by the strengths of another. The pattern is nearly always the one you have just seen: a rate sensor that is smooth but drifts, corrected slowly by an absolute sensor that is noisy but does not drift.

| To estimate | Predict with (fast, drifts) | Correct with (slow, absolute) |
|---|---|---|
| Pitch and roll | gyroscope | accelerometer (gravity) |
| Heading (yaw) | gyroscope | magnetometer, or satellite course |
| Height | accelerometer (vertical) | barometer, or range to ground |
| Position of a rover | wheel odometry | satellite fix, beacons, camera landmarks |
| Position of a drone | IMU | satellite fix, optical flow camera |

Four practical rules matter as much as the mathematics.

1. **Calibrate first.** Fusion assumes the errors are random. Remove the systematic ones (bias, scale, misalignment) before filtering.
2. **Know what is observable.** No amount of filtering can extract information that no sensor provides. An IMU with no magnetometer cannot hold a true heading: its yaw estimate must drift.
3. **Check every measurement before believing it.** The innovation tells you how surprising a reading is. Its expected variance is $P^- + R$. A reading more than about three standard deviations from the prediction is far more likely to be a fault than the truth, and should be rejected. A check on the size of the accelerometer vector, as in the tilt example, is the same idea.
4. **Remember that the estimator is inside the control loop.** Any lag in the estimate is phase lag in the loop. The gyro path of a complementary filter has none, which is why it is so widely used for balancing and flight.

> [!real] One sensor, no cross-check
> The Boeing 737 MAX was fitted with software called MCAS that pushed the aircraft's nose down when an angle-of-attack sensor indicated that the wing was close to stalling. As originally designed it acted on the reading of a single sensor, although the aircraft carried two. On Lion Air flight 610 in October 2018 and Ethiopian Airlines flight 302 in March 2019, that one sensor gave a false high reading, the system repeatedly trimmed the nose down, and both aircraft were lost with everyone on board. The redesigned system compares both sensors and does not act if they disagree. An estimator must never trust a single measurement that it could have checked.

> [!note] Why a drone asks you to keep it still
> When a flight controller powers up it averages the gyro readings for a second or two and stores the result as the bias. This only works if the drone is not moving. Pick it up during those seconds and the stored bias is wrong, and the drone will slowly rotate when you fly it.

## Going deeper

**More than one state.** A real estimator tracks several quantities at once: angle and gyro bias, or position and velocity. The estimate becomes a list of numbers, a **vector** $\hat{\mathbf x}$, and the single variance $P$ becomes a square table of numbers, a **matrix** $\mathbf P$, whose diagonal entries are the variances of each state and whose other entries record how the errors of different states are linked. The predict and update steps keep exactly the same form, with matrix multiplication in place of ordinary multiplication and a matrix inverse in place of division. The gain $K$ becomes a table too, and this is where the method shows its power. A filter with the two states "angle" and "gyro bias" that only ever measures angle will still work out the bias, because a persistent innovation of one sign can only be explained by a wrong bias. It then removes the steady error $\tau b$ that the complementary filter was left with.

**Nonlinear systems.** The Kalman filter is the best possible estimator when the model is linear and the noise is Gaussian. Real robots are nonlinear: the tilt formula contains $\operatorname{atan2}$, and a rover's motion depends on the sine and cosine of its heading. The **extended Kalman filter** deals with this by linearising the model about the current estimate at every step, exactly as in [[robotics/modelling]]. It is the standard method in drone autopilots and in the localisation of mobile robots, where it fuses the odometry of [[robotics/kinematics]] with absolute position fixes.

**Orientation in three dimensions.** A single tilt angle is enough for a balancing robot. A drone can rotate about three axes at once, and three separate angle filters do not work, because rotations about different axes do not simply add. Flight controllers represent orientation with a rotation matrix or with a four-number object called a quaternion, and apply the complementary idea to that. The widely used Mahony and Madgwick filters are both of this kind.

**Choosing Q and R.** $R$ can be measured: record the sensor while nothing moves and compute the variance. $Q$ describes how wrong the model is, and usually has to be tuned. Since only the ratio matters to the gain, the practical procedure is to fix $R$ from data and adjust $Q$ until the innovations look like random noise with no trend. A trend in the innovations means the filter is lagging behind reality and $Q$ is too small.

## Explore it

```lab
title: Tune a complementary filter
intro: Choose the filter constant and loop period, then see how much error comes from gyro bias and how much from a burst of acceleration. The plot shows both against the filter constant.
var alpha = 0.98 | 0.9..0.999 step 0.001 | Filter constant |
var hms = 5 | 1..20 step 1 | Loop period | ms
var bias = 0.5 | 0..3 step 0.1 | Gyro bias | degrees/s
var acc = 2 | 0..5 step 0.1 | Burst of acceleration | m/s²
var Tb = 0.1 | 0.02..1 step 0.02 | Length of the burst | s
out tau = alpha*(hms/1000)/(1-alpha) | Filter time constant | s
out ebias = tau*bias | Steady error from gyro bias | degrees
out A = deg(atan(acc/9.81)) | False tilt the accelerometer reports | degrees
out eacc = A*(1-exp(-Tb/tau)) | Error at the end of the burst | degrees
out noise = sqrt((1-alpha)/(1+alpha)) | Accelerometer noise passed on (fraction) |
plot ebias, eacc vs alpha | Bias error and burst error against the filter constant
try: Predict which way each curve moves as the filter constant approaches 1, then check. Find the constant where the two errors are equal for the starting values. Now halve the loop period: why does the time constant change, and what must you do to the filter constant to get the old behaviour back? Finally, make the burst last a full second. Why can no setting of this filter cope with a long, steady acceleration?
```

## Formulas to know

- $z = s\,x + b + n$ :: sensor model: scale factor, bias and noise
- $\sigma_{\text{mean}} = \dfrac{\sigma}{\sqrt N}$ :: averaging $N$ independent readings reduces noise by $\sqrt N$, but does nothing to bias
- $y_k = y_{k-1} + \alpha(z_k - y_{k-1}),\quad \sigma_y = \sigma\sqrt{\dfrac{\alpha}{2 - \alpha}}$ :: the exponential low-pass filter and the noise it lets through
- $\Delta\theta = b\,t,\quad \Delta x = \tfrac12 b\,t^2$ :: error from integrating a biased gyro once, and a biased accelerometer twice
- $\theta_{acc} = \operatorname{atan2}(a_x, a_z)$ :: tilt from an accelerometer, valid only when the robot is not accelerating
- $\hat\theta_k = \alpha(\hat\theta_{k-1} + \omega_k h) + (1 - \alpha)\theta_{acc,k}$ :: the complementary filter
- $\tau = \dfrac{\alpha h}{1 - \alpha},\quad \epsilon_{bias} = \tau\,b$ :: time constant of the complementary filter, and its steady error for a gyro bias $b$
- $K = \dfrac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2},\quad \sigma^2 = \dfrac{\sigma_1^2\sigma_2^2}{\sigma_1^2 + \sigma_2^2}$ :: the best weight for fusing two estimates, and the variance of the result
- $K = \dfrac{P^-}{P^- + R},\quad \hat x = \hat x^- + K(z - \hat x^-),\quad P = (1 - K)P^-$ :: the Kalman update, after the prediction $P^- = P + Q$

## Watch out

- An accelerometer at rest does not read zero. It reads $g$ upwards, and it cannot tell gravity from acceleration.
- Averaging and filtering reduce noise only. Bias and scale error need calibration.
- Filtering always adds lag. Before filtering harder, ask what the lag will do to the control loop.
- Never integrate a gyro or an accelerometer on its own for long. Bias makes the error grow as $t$ or $t^2$.
- Variances add, not standard deviations. Combine independent errors as $\sqrt{\sigma_1^2 + \sigma_2^2}$.
- The filter constant $\alpha$ means nothing without the loop period. The time constant $\tau = \alpha h/(1 - \alpha)$ is the real design quantity.
- Yaw cannot be corrected by an accelerometer. Gravity carries no information about heading.
- A plain average of a good sensor and a poor one can be worse than the good sensor alone. Weight by inverse variance.

## Check yourself

1. [mcq] A sensor's bias is
   - ( ) the random scatter of its readings
   - (x) a nearly constant offset added to every reading
   - ( ) the smallest change it can detect
   - ( ) the delay before a reading is available
   > Bias is the systematic offset $b$ in $z = sx + b + n$. Scatter is noise, the smallest change is resolution, and delay is latency.
2. [mcq] An accelerometer lies still on a level table. Its vertical axis reads
   - ( ) zero, because it is not accelerating
   - ( ) $9.81\ \text{m/s}^2$ downwards, because gravity pulls it down
   - (x) $9.81\ \text{m/s}^2$ upwards, because the table pushes up on it
   - ( ) a value that depends on its mass
   > An accelerometer measures specific force, the push of its support. At rest that is the upward reaction to gravity. In free fall it reads zero.
3. [mcq] The angle from a gyroscope with a constant bias is found by integration. The angle error
   - ( ) stays constant
   - (x) grows in proportion to time
   - ( ) grows in proportion to the square root of time
   - ( ) averages out to zero
   > A constant bias $b$ integrates to $bt$. It is the random noise that grows as $\sqrt t$, and that is usually much smaller.
4. [mcq] In a complementary filter for tilt, $\alpha$ is raised from 0.98 to 0.998 with the same loop period. The estimate now
   - ( ) responds more slowly to real rotation
   - ( ) contains more accelerometer noise and less gyro drift
   - (x) contains less accelerometer noise but a larger steady error from gyro bias
   - ( ) is unchanged, because the two weights still add to 1
   > $\tau = \alpha h/(1 - \alpha)$ becomes about ten times longer. Accelerometer errors are averaged over a longer time, but the bias error $\tau b$ grows tenfold. Real rotation is still followed with no lag in either case.
5. [mcq] In a Kalman filter the measurement is much noisier than the prediction ($R \gg P^-$). The gain $K$ is
   - (x) close to 0, so the measurement is almost ignored
   - ( ) close to 0.5
   - ( ) close to 1, so the prediction is almost ignored
   - ( ) greater than 1
   > $K = P^-/(P^- + R) \to 0$ when $R$ is large. The filter trusts whichever source has the smaller variance.
6. [mcq] A drone has a gyroscope and an accelerometer but no magnetometer or satellite receiver. Which estimate must drift?
   - ( ) Roll
   - ( ) Pitch
   - (x) Yaw (heading)
   - ( ) None, if the filter is tuned well
   > Gravity fixes roll and pitch. Rotating about the vertical does not change the direction of gravity in the body frame, so nothing corrects the integrated yaw rate.
7. [mcq] Two independent sensors measure the same distance, one with $\sigma = 1\ \text{cm}$ and one with $\sigma = 5\ \text{cm}$. Compared with using the better sensor alone, the optimally fused estimate is
   - ( ) worse, because the poor sensor contaminates it
   - ( ) exactly the same
   - (x) slightly better
   - ( ) five times better
   > $\sigma^2 = \sigma_1^2\sigma_2^2/(\sigma_1^2 + \sigma_2^2) = 25/26\ \text{cm}^2$, so $\sigma = 0.98\ \text{cm}$. The optimal combination is never worse than its best input, though a poor sensor adds little.
8. [num] A pressure sensor reads 0.52 V at 0 kPa and 4.12 V at 100 kPa. Assuming it is linear, what pressure in kPa corresponds to a reading of 2.50 V?
   = 55 ± 0.5 kPa | calc: (2.50-0.52)/((4.12-0.52)/100)
   > $s = 3.60/100 = 0.036\ \text{V/kPa}$ and $b = 0.52\ \text{V}$. $x = (2.50 - 0.52)/0.036 = 55\ \text{kPa}$.
9. [num] A range sensor has noise of standard deviation 8 mm. How many independent readings must be averaged to bring this down to 2 mm?
   = 16 ± 0.1 | calc: (8/2)^2
   > $\sigma/\sqrt N = 2$ gives $\sqrt N = 4$, so $N = 16$.
10. [num] A 12-bit converter spans 3.3 V. Find the standard deviation of its quantisation noise in millivolts.
   = 0.233 ± 0.004 mV | calc: 3300/4096/sqrt(12)
   > One step is $q = 3300/4096 = 0.806\ \text{mV}$. Quantisation noise is $q/\sqrt{12} = 0.233\ \text{mV}$.
11. [num] A gyroscope has a bias of 0.2°/s. Its output is integrated for 90 s with no correction. Find the angle error in degrees.
   = 18 ± 0.2 degrees | calc: 0.2*90
   > $\Delta\theta = bt = 0.2 \times 90 = 18°$.
12. [num] An accelerometer with a bias of $0.02\ \text{m/s}^2$ is integrated twice to find position. Find the position error after 30 s in metres.
   = 9 ± 0.1 m | calc: 0.5*0.02*30^2
   > $\Delta x = \tfrac12 bt^2 = 0.5 \times 0.02 \times 900 = 9\ \text{m}$.
13. [num] A stationary robot's accelerometer reads $a_x = 2.54\ \text{m/s}^2$ and $a_z = 9.48\ \text{m/s}^2$. Find its tilt in degrees.
   = 15 ± 0.2 degrees | calc: deg(atan(2.54/9.48))
   > $\theta = \operatorname{atan2}(2.54,\ 9.48) = 15.0°$. Check: $\sqrt{2.54^2 + 9.48^2} = 9.81$, so the robot really is stationary.
14. [num] A level rover accelerates forwards at $1.5\ \text{m/s}^2$. What false tilt, in degrees, does its accelerometer report? Take $g = 9.81\ \text{m/s}^2$.
   = 8.69 ± 0.1 degrees | calc: deg(atan(1.5/9.81))
   > $\tan^{-1}(1.5/9.81) = 8.69°$.
15. [num] A complementary filter uses $\alpha = 0.99$ and runs every 4 ms. Find its time constant in seconds.
   = 0.396 ± 0.004 s | calc: 0.99*0.004/(1-0.99)
   > $\tau = \alpha h/(1 - \alpha) = 0.99 \times 0.004/0.01 = 0.396\ \text{s}$.
16. [num] A complementary filter with $\alpha = 0.98$ and $h = 0.01\ \text{s}$ has a previous estimate of 10.0°. The gyro reads 20°/s and the accelerometer angle is 12.0°. Find the new estimate in degrees.
   = 10.236 ± 0.005 degrees | calc: 0.98*(10.0+20*0.01)+0.02*12.0
   > Gyro prediction: $10.0 + 20 \times 0.01 = 10.2°$. New estimate: $0.98 \times 10.2 + 0.02 \times 12.0 = 9.996 + 0.240 = 10.236°$.
17. [num] The filter of question 15 is used with a gyro whose bias is 1.5°/s. Find the steady error of the angle estimate in degrees.
   = 0.594 ± 0.006 degrees | calc: 0.99*0.004/(1-0.99)*1.5
   > $\epsilon = \tau b = 0.396 \times 1.5 = 0.594°$.
18. [num] Readings with noise $\sigma = 5$ units pass through the filter $y_k = y_{k-1} + 0.1(z_k - y_{k-1})$. Find the standard deviation of the output noise.
   = 1.147 ± 0.012 | calc: 5*sqrt(0.1/(2-0.1))
   > $\sigma_y = \sigma\sqrt{\alpha/(2 - \alpha)} = 5\sqrt{0.1/1.9} = 1.147$.
19. [num] Odometry puts a rover at 5.0 m with $\sigma = 0.3\ \text{m}$. A beacon puts it at 5.6 m with $\sigma = 0.6\ \text{m}$. Find the best combined estimate of its position in metres.
   = 5.12 ± 0.01 m | calc: 5.0+0.3^2/(0.3^2+0.6^2)*(5.6-5.0)
   > $K = 0.09/(0.09 + 0.36) = 0.2$. $\hat x = 5.0 + 0.2 \times 0.6 = 5.12\ \text{m}$. The estimate moves only a fifth of the way towards the poorer source.
20. [num] Find the standard deviation of the combined estimate in the previous question, in metres.
   = 0.268 ± 0.003 m | calc: sqrt(0.3^2*0.6^2/(0.3^2+0.6^2))
   > $\sigma^2 = (0.09 \times 0.36)/0.45 = 0.072\ \text{m}^2$, so $\sigma = 0.268\ \text{m}$, better than the 0.3 m of odometry alone.
21. [num] A Kalman filter has $\hat x = 3.0$ and $P = 0.5$. The model predicts a move of $+1.0$ with process noise $Q = 0.3$. A measurement $z = 4.4$ then arrives with $R = 0.2$. Find the updated estimate.
   = 4.32 ± 0.01 | calc: (3.0+1.0)+(0.5+0.3)/(0.5+0.3+0.2)*(4.4-(3.0+1.0))
   > Predict: $\hat x^- = 4.0$, $P^- = 0.8$. Gain: $K = 0.8/1.0 = 0.8$. Update: $\hat x = 4.0 + 0.8 \times 0.4 = 4.32$, and $P = 0.2 \times 0.8 = 0.16$.
22. [num] A scalar Kalman filter runs with $Q = 0.01$ and $R = 0.09$ (same units). Find its steady-state gain.
   = 0.282 ± 0.003 | calc: ((0.01+sqrt(0.01^2+4*0.01*0.09))/2)/((0.01+sqrt(0.01^2+4*0.01*0.09))/2+0.09)
   > $M = (Q + \sqrt{Q^2 + 4QR})/2 = (0.01 + \sqrt{0.0037})/2 = (0.01 + 0.0608)/2 = 0.0354$. $K = M/(M + R) = 0.0354/0.1254 = 0.282$.
23. [open] Explain why a gyroscope and an accelerometer make a good pair for estimating tilt. Then show, from the complementary filter equation, that real motion of the robot produces no error in the estimate if both sensors are perfect.
   > The gyro measures rate: smooth, fast, unaffected by linear acceleration, but its bias makes the integrated angle drift. The accelerometer gives absolute tilt from gravity: no drift, but noisy and fooled by acceleration. Their errors lie in different frequency ranges (slow for the gyro, fast for the accelerometer), so taking the fast part of one and the slow part of the other removes most of both. Proof: with perfect sensors $\omega_k h = \theta_k - \theta_{k-1}$ and $\theta_{acc,k} = \theta_k$. Suppose $\hat\theta_{k-1} = \theta_{k-1}$. Then $\hat\theta_k = \alpha(\theta_{k-1} + \theta_k - \theta_{k-1}) + (1 - \alpha)\theta_k = \theta_k$. More generally the error obeys $\epsilon_k = \alpha\epsilon_{k-1}$, with no term in the true motion, so any initial error decays and motion never creates one.
24. [open] You are designing the sensing for a small rover that must know its position in a field to within half a metre for an hour. It has wheel encoders, an IMU and a satellite receiver that gives a fix once a second with about 3 m of noise. Describe how you would combine them, what each contributes, and two checks you would add to guard against bad data.
   > Predict with the fast, smooth sensors: wheel encoders for distance travelled and the gyro (corrected by a magnetometer or by satellite course) for heading, giving dead-reckoned position many times a second. This drifts (slip, heading error), so correct it with the satellite fixes, which are noisy but do not drift. A Kalman filter does this: predict with odometry (growing $P$ by $Q$ each step), update with each fix using $K = P^-/(P^- + R)$ with $R \approx 9\ \text{m}^2$. Because odometry is good over a second, $Q \ll R$ and $K$ is small: each fix nudges the estimate slightly, and the 3 m noise is averaged down over many fixes to well under half a metre, while the estimate stays smooth between fixes. Checks (any two): reject a fix whose innovation exceeds about three standard deviations $\sqrt{P^- + R}$; ignore fixes when the receiver reports few satellites; compare wheel speeds with IMU acceleration to detect wheel slip; check the accelerometer magnitude before using it for tilt; calibrate gyro bias at rest. A good answer notes that heading must be observable (from magnetometer or from satellite course while moving).

## Key terms

- **State**: the set of quantities, such as angle, position and speed, that describes what the system is doing.
- **Bias**: a nearly constant offset added to every reading of a sensor.
- **Scale factor**: the ratio of a sensor's reading to the true quantity; an error in it is a scale error.
- **Noise**: the random part of a reading, described by its standard deviation $\sigma$ or variance $\sigma^2$.
- **Calibration**: finding a sensor's bias and scale factor by showing it known values.
- **Drift**: an error that grows with time, as when a biased rate sensor is integrated.
- **Dead reckoning**: estimating a state by integrating measured rates from a known starting point.
- **Inertial measurement unit**: a chip containing gyroscopes and accelerometers, and often a magnetometer.
- **Specific force**: what an accelerometer measures: the force per unit mass from its support, equal to acceleration minus gravity.
- **Complementary filter**: an estimator that takes fast changes from a rate sensor and the slow average from an absolute sensor.
- **Kalman filter**: an estimator that predicts with a model, then corrects with each measurement using a gain computed from their variances.
- **Kalman gain**: the fraction $K$ of the innovation that is added to the prediction.
- **Innovation**: the difference between a measurement and what the filter predicted it would be.
- **Sensor fusion**: combining several sensors so that each covers the weaknesses of the others.
