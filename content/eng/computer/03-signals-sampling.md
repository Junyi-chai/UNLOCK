---
id: signals-sampling
title: Sampling and digital signals: ADCs, aliasing and filters
stage: Signals and data
minutes: 75
summary: Turn a sensor voltage into trustworthy numbers by choosing the ADC resolution, sample rate and anti-alias filter, then clean the data with moving-average and IIR filters you can design by calculation.
real: Why wagon wheels spin backwards in films
keywords: adc, analogue to digital, analog read, analogread, resolution, bits, quantisation, lsb, sample rate, sampling frequency, nyquist, aliasing, anti-alias filter, low-pass filter, moving average, smoothing, exponential filter, iir, noise, my sensor readings jump around, noisy sensor, readings flicker, how fast should i sample, mains hum, 50 hz hum, oversampling, signal to noise ratio, how to smooth data, strange slow wave in my data
builds: weather station, data logger, digital scale, heart rate monitor, smart watch, audio recorder, guitar tuner, oscilloscope, drone, robot, seismograph, step counter, thermometer, voice recorder
prereq: microcontrollers
---

## First look

In old westerns the wheels of a speeding stagecoach often seem to turn slowly backwards. The wheels are fine. The camera takes 24 pictures a second, and between one picture and the next each spoke moves almost exactly into the place of the spoke ahead. The film has *sampled* the wheel too slowly, and the result is a false motion that was never there. Every microcontroller that reads a sensor is doing what the camera does, and it can be fooled in the same way.

This lesson follows a signal from a sensor's voltage to a clean stream of numbers. You will work out what one step of an analogue-to-digital converter is worth, how much noise the conversion itself adds, how fast you must sample, what happens when you do not, and how to design the analogue filter that protects the converter. Then you will design two digital filters, the moving average and the exponential filter, and predict exactly how much noise they remove and how much delay they cost. If your sensor readings jump around, this is the lesson that fixes it.

## From a voltage to a number

The physical world is analogue: a temperature or a sound pressure can take any value at any instant. A processor works with numbers that have a fixed number of bits and arrive at fixed moments. Getting from one to the other involves two separate acts.

- **Sampling** chops time into steps. The signal is measured every $T_s$ seconds. The **sample rate** is $f_s = 1/T_s$.
- **Quantisation** chops the voltage into steps. Each measurement is rounded to one of a fixed set of levels.

Each act loses information in its own way, and the next four sections deal with them in turn. The whole chain usually looks like this:

```figure
caption: The signal chain. Everything to the left of the converter is a voltage and must be handled with analogue circuits. Everything to the right is numbers.
<svg viewBox="0 0 720 300">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round">
    <rect x="20" y="120" width="110" height="70" rx="8"/>
    <rect x="160" y="120" width="110" height="70" rx="8"/>
    <rect x="300" y="120" width="110" height="70" rx="8"/>
    <rect x="440" y="120" width="110" height="70" rx="8"/>
    <rect x="580" y="120" width="120" height="70" rx="8"/>
  </g>
  <g fill="none" stroke="#e4eeb2" stroke-width="3">
    <path class="flow" d="M130 155 H156" marker-end="url(#a)"/>
    <path class="flow" d="M270 155 H296" marker-end="url(#a)"/>
    <path class="flow" d="M410 155 H436" marker-end="url(#a)"/>
    <path class="flow" d="M550 155 H576" marker-end="url(#a)"/>
  </g>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="75" y="160">Sensor</text>
    <text x="215" y="150">Anti-alias</text><text x="215" y="170">filter</text>
    <text x="355" y="150">Sample</text><text x="355" y="170">and hold</text>
    <text x="495" y="160">ADC</text>
    <text x="640" y="150">Digital</text><text x="640" y="170">filter</text>
  </g>
  <line x1="425" y1="50" x2="425" y2="260" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <text x="215" y="76" fill="#a9bfb2" font-size="15" text-anchor="middle">analogue: any voltage, any time</text>
  <text x="575" y="76" fill="#a9bfb2" font-size="15" text-anchor="middle">digital: n bits, every Ts</text>
  <path d="M40 240 C60 200 80 270 100 232 C114 208 124 250 140 236 C160 216 176 262 200 234 C220 212 240 250 260 236 C290 214 320 250 400 232" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M450 244 h30 v-18 h30 v10 h30 v-22 h30 v14 h30 v-8 h30 v16 h30 v-12 h30" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
</svg>
```

### The ADC

An **analogue-to-digital converter** (ADC) compares its input voltage $V_{in}$ with a **reference voltage** $V_{ref}$ and gives an $n$-bit unsigned number. The input range from 0 to $V_{ref}$ is divided into $2^{n}$ equal steps. The size of one step is called one **least significant bit** (LSB) and is written $\Delta$:

$$\Delta = \frac{V_{ref}}{2^{\,n}}$$

The output code is the number of whole steps that fit into the input:

$$\text{code} = \left\lfloor \frac{V_{in}}{V_{ref}}\,2^{\,n} \right\rfloor, \qquad 0 \le \text{code} \le 2^{\,n} - 1$$

The brackets mean "round down". To turn a code back into a voltage, multiply by $\Delta$. Notice that the ADC measures a *ratio* to $V_{ref}$. If the reference is noisy or drifts, every reading is wrong in proportion, however many bits the converter has.

```figure
caption: The transfer curve of a 3-bit ADC. Every input voltage within one step gives the same code, so up to one LSB of detail is lost. The apricot gap is the quantisation error.
<svg viewBox="0 0 720 360">
  <line x1="110" y1="300" x2="620" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="110" y1="300" x2="110" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="98" y="294">000</text><text x="98" y="264">001</text><text x="98" y="234">010</text><text x="98" y="204">011</text>
    <text x="98" y="174">100</text><text x="98" y="144">101</text><text x="98" y="114">110</text><text x="98" y="84">111</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="110" y="322">0</text><text x="350" y="322">half of Vref</text><text x="590" y="322">Vref</text>
  </g>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="350" y1="300" x2="350" y2="307"/><line x1="590" y1="300" x2="590" y2="307"/>
  </g>
  <text x="350" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Input voltage</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Output code</text>
  <path d="M230 230 L290 200 V230 Z" fill="#f0a173" opacity="0.6"/>
  <path d="M290 200 L350 170 V200 Z" fill="#f0a173" opacity="0.6"/>
  <line x1="110" y1="290" x2="590" y2="50" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M110 290 H170 V260 H230 V230 H290 V200 H350 V170 H410 V140 H470 V110 H530 V80 H590" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="410" y1="212" x2="470" y2="212" stroke="#eef3e2" stroke-width="2"/>
  <line x1="410" y1="204" x2="410" y2="220" stroke="#eef3e2" stroke-width="2"/>
  <line x1="470" y1="204" x2="470" y2="220" stroke="#eef3e2" stroke-width="2"/>
  <text x="440" y="238" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">1 LSB</text>
  <text x="440" y="256" fill="#a9bfb2" font-size="13" text-anchor="middle">Vref / 8</text>
  <text x="222" y="150" fill="#a9bfb2" font-size="14" text-anchor="middle">ideal straight line</text>
  <text x="560" y="150" fill="#e4eeb2" font-size="14" font-weight="600">what the ADC gives</text>
</svg>
```

Most microcontroller ADCs are of the **successive-approximation** type. A capacitor first samples the input and holds it steady (the sample-and-hold). The converter then finds the code by binary search, the method analysed in [[computer/algorithms]]: it tests the most significant bit first, asking "is the input above half of $V_{ref}$?", and then settles one more bit with each clock cycle. An $n$-bit conversion therefore takes about $n$ clock cycles plus the sampling time. On an Arduino Uno a conversion takes 13 cycles of a 125 kHz ADC clock, which is 104 μs, so `analogRead` cannot exceed about 9600 samples per second.

### Worked example: what is one step worth?

A TMP36 temperature sensor gives 0.50 V at 0 °C and rises by 10 mV per degree. (a) It is read by a 10-bit ADC with a 5.0 V reference. What temperature change does one LSB represent? (b) The ADC returns the code 153. What is the temperature? (c) What does one LSB represent with a 12-bit ADC and a 3.3 V reference?

(a) $\Delta = 5.0/2^{10} = 5.0/1024 = 4.88\ \text{mV}$. At 10 mV per degree, one step is $4.88/10 = 0.49\ ^\circ\text{C}$. The reading cannot show a change smaller than about half a degree.

(b) $V = 153\times4.88\ \text{mV} = 0.747\ \text{V}$. The temperature is $(0.747 - 0.50)/0.010 = 24.7\ ^\circ\text{C}$.

(c) $\Delta = 3.3/4096 = 0.806\ \text{mV}$, which is $0.081\ ^\circ\text{C}$ per step. Two more bits and a smaller reference have made each step six times finer. The sensor's whole output range of 0.1 V to 1.75 V still fits below 3.3 V. Matching the reference to the signal range is as useful as adding bits.

## Quantisation error and noise

Rounding to the nearest level changes every sample by a small amount $e$, the **quantisation error**. With rounding, $e$ lies between $-\Delta/2$ and $+\Delta/2$. If the signal moves across many levels, the error is equally likely to be anywhere in that range and looks like random noise added to the signal.

How large is this noise? Treat $e$ as a random variable spread evenly over a width $\Delta$, so its probability density is $1/\Delta$. Its mean is zero. Its mean square value is

$$\overline{e^{2}} = \int_{-\Delta/2}^{\Delta/2} e^{2}\,\frac{1}{\Delta}\,de = \frac{1}{\Delta}\left[\frac{e^{3}}{3}\right]_{-\Delta/2}^{\Delta/2} = \frac{1}{\Delta}\cdot\frac{2}{3}\cdot\frac{\Delta^{3}}{8} = \frac{\Delta^{2}}{12}$$

So the root-mean-square (RMS) quantisation noise is

$$e_{rms} = \frac{\Delta}{\sqrt{12}} \approx 0.29\,\Delta$$

Now compare this with the largest signal the converter can take. A sine wave that just fills the range has a peak-to-peak size of $2^{n}\Delta$, so its amplitude is $2^{n}\Delta/2$ and its RMS value is $2^{n}\Delta/(2\sqrt{2})$. The **signal-to-noise ratio** (SNR) is the ratio of the two RMS values:

$$SNR = \frac{2^{n}\Delta/(2\sqrt{2})}{\Delta/\sqrt{12}} = 2^{n}\,\frac{\sqrt{12}}{2\sqrt{2}} = 2^{n}\sqrt{\tfrac{3}{2}}$$

Ratios like this are quoted in **decibels** (dB). For a ratio of voltages, the value in decibels is $20\log_{10}$ of the ratio. So

$$SNR_{dB} = 20\log_{10}\!\left(2^{n}\right) + 20\log_{10}\sqrt{1.5} = 6.02\,n + 1.76\ \text{dB}$$

Each extra bit halves the step and adds 6 dB. A perfect 10-bit converter has an SNR of 62 dB, and a perfect 16-bit converter 98 dB.

Real converters also add thermal noise and distortion, so they do worse. Turning the formula round gives the **effective number of bits** (ENOB) of a real converter from its measured signal-to-noise-and-distortion ratio:

$$ENOB = \frac{SNR_{measured} - 1.76}{6.02}$$

A microcontroller's "12-bit" ADC often measures at about 10 effective bits. The bottom two bits are noise.

> [!real] Why a compact disc has 16 bits and 44 100 samples a second
> The compact disc standard of 1980 stores each audio channel as 16-bit samples at 44.1 kHz. Sixteen bits give an ideal signal-to-noise ratio of $6.02\times16 + 1.76 = 98\ \text{dB}$, enough to cover the range from a quiet room to a loud concert. The sample rate was chosen to be a little more than twice 20 kHz, the upper limit of human hearing, leaving a small gap for the anti-alias filter to work in.

### Worked example: noise from a 10-bit converter

For the 10-bit, 5.0 V converter of the last example, find (a) the RMS quantisation noise in millivolts and as a temperature, and (b) the effective number of bits if a test measures a signal-to-noise ratio of 56 dB.

(a) $e_{rms} = \Delta/\sqrt{12} = 4.88/3.464 = 1.41\ \text{mV}$. For the TMP36 at 10 mV per degree this is $0.14\ ^\circ\text{C}$ RMS.

(b) $ENOB = (56 - 1.76)/6.02 = 9.0$ bits. The converter behaves like a perfect 9-bit converter. Its last bit carries no information.

## Sampling and the Nyquist limit

How often must a signal be measured so that nothing is lost? The answer is one of the most important results in engineering. It was set out by Harry Nyquist in 1928 and proved by Claude Shannon in 1949.

> [!key] The sampling theorem
> A signal that contains no frequencies at or above $f_{max}$ can be rebuilt exactly from its samples if the sample rate is more than twice $f_{max}$: $f_s > 2 f_{max}$.

Half the sample rate, $f_s/2$, is called the **Nyquist frequency**. Frequencies below it are captured correctly. Frequencies above it are not simply lost. They do something worse.

Take a sine wave of frequency $f$ and sample it at times $t = k/f_s$, where $k = 0, 1, 2, \dots$ is the sample number. The samples are

$$x[k] = \sin\!\left(2\pi f\,\frac{k}{f_s}\right)$$

Now take a second sine wave whose frequency is higher by a whole multiple of the sample rate, $f + m f_s$, where $m$ is an integer. Its samples are

$$\sin\!\left(2\pi (f + m f_s)\frac{k}{f_s}\right) = \sin\!\left(2\pi f\,\frac{k}{f_s} + 2\pi m k\right) = \sin\!\left(2\pi f\,\frac{k}{f_s}\right)$$

because adding a whole number of turns, $2\pi m k$, does not change a sine. The two waves give *exactly the same samples*. Once sampled, there is no way to tell them apart. A high frequency has put on the disguise of a low one. This is **aliasing**.

Because $\sin(-\theta) = -\sin\theta$, a frequency of $m f_s - f$ also gives the same samples apart from a sign. Putting both facts together: a sampled sine of frequency $f$ appears at the **alias frequency**

$$f_{alias} = \left|\,f - m f_s\,\right|, \quad \text{with the integer } m \text{ chosen to bring the result into } 0 \text{ to } f_s/2$$

In other words, find the distance from $f$ to the nearest whole multiple of $f_s$.

```figure
caption: A 9 Hz sine wave (thin line) sampled 10 times a second. The samples (dots) lie exactly on a 1 Hz wave (dashed). After sampling, the two cannot be told apart.
<svg viewBox="0 0 720 340">
  <line x1="70" y1="170" x2="680" y2="170" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="70" y1="50" x2="70" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="370" y1="170" x2="370" y2="178"/><line x1="670" y1="170" x2="670" y2="178"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="58" y="186">0</text><text x="370" y="310">0.5</text><text x="670" y="310">1.0</text>
  </g>
  <text x="520" y="330" fill="#a9bfb2" font-size="14" text-anchor="middle">Time (s)</text>
  <path d="M70 170L72.2 150.2L74.4 131.4L76.7 114.2L78.9 99.4L81.1 87.7L83.3 79.6L85.6 75.5L87.8 75.5L90 79.6L92.2 87.7L94.4 99.4L96.7 114.2L98.9 131.4L101.1 150.2L103.3 170L105.6 189.8L107.8 208.6L110 225.8L112.2 240.6L114.4 252.3L116.7 260.4L118.9 264.5L121.1 264.5L123.3 260.4L125.6 252.3L127.8 240.6L130 225.8L132.2 208.6L134.4 189.8L136.7 170L138.9 150.2L141.1 131.4L143.3 114.2L145.6 99.4L147.8 87.7L150 79.6L152.2 75.5L154.4 75.5L156.7 79.6L158.9 87.7L161.1 99.4L163.3 114.2L165.6 131.4L167.8 150.2L170 170L172.2 189.8L174.4 208.6L176.7 225.8L178.9 240.6L181.1 252.3L183.3 260.4L185.6 264.5L187.8 264.5L190 260.4L192.2 252.3L194.4 240.6L196.7 225.8L198.9 208.6L201.1 189.8L203.3 170L205.6 150.2L207.8 131.4L210 114.2L212.2 99.4L214.4 87.7L216.7 79.6L218.9 75.5L221.1 75.5L223.3 79.6L225.6 87.7L227.8 99.4L230 114.2L232.2 131.4L234.4 150.2L236.7 170L238.9 189.8L241.1 208.6L243.3 225.8L245.6 240.6L247.8 252.3L250 260.4L252.2 264.5L254.4 264.5L256.7 260.4L258.9 252.3L261.1 240.6L263.3 225.8L265.6 208.6L267.8 189.8L270 170L272.2 150.2L274.4 131.4L276.7 114.2L278.9 99.4L281.1 87.7L283.3 79.6L285.6 75.5L287.8 75.5L290 79.6L292.2 87.7L294.4 99.4L296.7 114.2L298.9 131.4L301.1 150.2L303.3 170L305.6 189.8L307.8 208.6L310 225.8L312.2 240.6L314.4 252.3L316.7 260.4L318.9 264.5L321.1 264.5L323.3 260.4L325.6 252.3L327.8 240.6L330 225.8L332.2 208.6L334.4 189.8L336.7 170L338.9 150.2L341.1 131.4L343.3 114.2L345.6 99.4L347.8 87.7L350 79.6L352.2 75.5L354.4 75.5L356.7 79.6L358.9 87.7L361.1 99.4L363.3 114.2L365.6 131.4L367.8 150.2L370 170L372.2 189.8L374.4 208.6L376.7 225.8L378.9 240.6L381.1 252.3L383.3 260.4L385.6 264.5L387.8 264.5L390 260.4L392.2 252.3L394.4 240.6L396.7 225.8L398.9 208.6L401.1 189.8L403.3 170L405.6 150.2L407.8 131.4L410 114.2L412.2 99.4L414.4 87.7L416.7 79.6L418.9 75.5L421.1 75.5L423.3 79.6L425.6 87.7L427.8 99.4L430 114.2L432.2 131.4L434.4 150.2L436.7 170L438.9 189.8L441.1 208.6L443.3 225.8L445.6 240.6L447.8 252.3L450 260.4L452.2 264.5L454.4 264.5L456.7 260.4L458.9 252.3L461.1 240.6L463.3 225.8L465.6 208.6L467.8 189.8L470 170L472.2 150.2L474.4 131.4L476.7 114.2L478.9 99.4L481.1 87.7L483.3 79.6L485.6 75.5L487.8 75.5L490 79.6L492.2 87.7L494.4 99.4L496.7 114.2L498.9 131.4L501.1 150.2L503.3 170L505.6 189.8L507.8 208.6L510 225.8L512.2 240.6L514.4 252.3L516.7 260.4L518.9 264.5L521.1 264.5L523.3 260.4L525.6 252.3L527.8 240.6L530 225.8L532.2 208.6L534.4 189.8L536.7 170L538.9 150.2L541.1 131.4L543.3 114.2L545.6 99.4L547.8 87.7L550 79.6L552.2 75.5L554.4 75.5L556.7 79.6L558.9 87.7L561.1 99.4L563.3 114.2L565.6 131.4L567.8 150.2L570 170L572.2 189.8L574.4 208.6L576.7 225.8L578.9 240.6L581.1 252.3L583.3 260.4L585.6 264.5L587.8 264.5L590 260.4L592.2 252.3L594.4 240.6L596.7 225.8L598.9 208.6L601.1 189.8L603.3 170L605.6 150.2L607.8 131.4L610 114.2L612.2 99.4L614.4 87.7L616.7 79.6L618.9 75.5L621.1 75.5L623.3 79.6L625.6 87.7L627.8 99.4L630 114.2L632.2 131.4L634.4 150.2L636.7 170L638.9 189.8L641.1 208.6L643.3 225.8L645.6 240.6L647.8 252.3L650 260.4L652.2 264.5L654.4 264.5L656.7 260.4L658.9 252.3L661.1 240.6L663.3 225.8L665.6 208.6L667.8 189.8L670 170" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M70 170L82 181.9L94 193.6L106 205L118 215.8L130 225.8L142 235L154 243.2L166 250.2L178 256L190 260.4L202 263.3L214 264.8L226 264.8L238 263.3L250 260.4L262 256L274 250.2L286 243.2L298 235L310 225.8L322 215.8L334 205L346 193.6L358 181.9L370 170L382 158.1L394 146.4L406 135L418 124.2L430 114.2L442 105L454 96.8L466 89.8L478 84L490 79.6L502 76.7L514 75.2L526 75.2L538 76.7L550 79.6L562 84L574 89.8L586 96.8L598 105L610 114.2L622 124.2L634 135L646 146.4L658 158.1L670 170" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-dasharray="9 7" stroke-linecap="round"/>
  <g fill="#f0a173" stroke="#1b3a2d" stroke-width="2"><circle cx="70" cy="170" r="6"/><circle cx="130" cy="225.8" r="6"/><circle cx="190" cy="260.4" r="6"/><circle cx="250" cy="260.4" r="6"/><circle cx="310" cy="225.8" r="6"/><circle cx="370" cy="170" r="6"/><circle cx="430" cy="114.2" r="6"/><circle cx="490" cy="79.6" r="6"/><circle cx="550" cy="79.6" r="6"/><circle cx="610" cy="114.2" r="6"/><circle cx="670" cy="170" r="6"/></g>
  <text x="90" y="36" fill="#a9bfb2" font-size="14">real signal: 9 Hz</text>
  <text x="300" y="36" fill="#f0a173" font-size="14" font-weight="600">samples: 10 per second</text>
  <text x="530" y="36" fill="#e4eeb2" font-size="14" font-weight="600">what you see: 1 Hz</text>
</svg>
```

> [!real] Wagon wheels and helicopter blades on film
> A cinema camera takes 24 frames per second. A wheel with 12 identical spokes that turns 1.9 times a second passes $12\times1.9 = 22.8$ spokes past a fixed point each second. The nearest multiple of 24 is 24 itself, so the film shows a spoke pattern moving at $|22.8 - 24| = 1.2$ per second, and because the true frequency is below the frame rate, the motion appears reversed. Phone videos of helicopter rotors that seem to hang still in the air are the same effect with $f$ exactly equal to a multiple of the frame rate.

### Worked example: where does the hum go?

A weighing scale's sensor picks up 50 Hz interference from mains wiring. Find the frequency at which this hum appears in the data when the signal is sampled at (a) 60 Hz, (b) 100 Hz, (c) 1000 Hz.

(a) The nearest multiple of 60 to 50 is 60. $f_{alias} = |50 - 60| = 10\ \text{Hz}$. The hum appears as a slow 10 Hz wobble, in the middle of the frequencies the scale cares about. No digital filter can now separate it from a real 10 Hz change in weight.

(b) The nearest multiple of 100 to 50 is either 0 or 100: 50 Hz is exactly the Nyquist frequency. The samples land at the same point on every half cycle, so the result depends on the timing: it might be a full-size alternating pattern or nothing at all. Sampling at exactly twice a frequency is not enough, which is why the theorem says "more than".

(c) 50 Hz is well below the Nyquist frequency of 500 Hz. It is captured correctly as 50 Hz and can be removed later by a digital filter.

## Anti-alias filters

Aliasing must be prevented *before* sampling, because afterwards the damage cannot be undone. The tool is an analogue low-pass filter placed in front of the ADC: the **anti-alias filter**. It must pass the frequencies you want and reduce everything above the Nyquist frequency to a level too small to matter.

The simplest is one resistor $R$ and one capacitor $C$. From [[electrical/ac-circuits]], its gain at frequency $f$ (output amplitude divided by input amplitude) is

$$|H(f)| = \frac{1}{\sqrt{1 + (f/f_c)^{2}}}, \qquad f_c = \frac{1}{2\pi R C}$$

where $f_c$ is the **cut-off frequency**, at which the gain has fallen to $1/\sqrt{2}$ ($-3$ dB). Far above $f_c$ the gain is close to $f_c/f$: it falls by a factor of 10 (20 dB) for each factor of 10 in frequency. That is a gentle slope. A filter of order $N$, built with op-amps as in [[electrical/op-amps]], falls $N$ times faster in decibels: $20N$ dB per decade.

How much attenuation is enough? A sensible aim is to push any aliased signal below one LSB. For an $n$-bit converter and an interfering signal that could be as large as full scale, that needs a gain of $1/2^{n}$, which is $-6.02n$ dB: 60 dB for 10 bits. And which frequency matters most? If the wanted signal occupies 0 to $f_b$, the lowest frequency that can alias into that band is $f_s - f_b$. The filter has the space between $f_b$ and $f_s - f_b$ in which to do its work.

This shows why **oversampling**, sampling much faster than twice $f_b$, is so useful. It widens that space, so a cheap and gentle analogue filter is enough. The sharp filtering is then done digitally, where it is free.

### Worked example: designing the front end

A 10-bit ADC must record a signal with useful content up to $f_b = 100\ \text{Hz}$. Interference at higher frequencies may be as large as the full range. (a) With $f_s = 1\ \text{kHz}$ and a single RC filter with $f_c = 200\ \text{Hz}$, how much is an alias attenuated? (b) What filter order would be needed? (c) Instead the designer keeps the single RC filter and samples at 20 kHz. What attenuation does that give? (d) Choose $R$ for (c) if $C = 100\ \text{nF}$.

(a) The lowest frequency that aliases into the band is $f_s - f_b = 900\ \text{Hz}$. The gain there is $1/\sqrt{1 + (900/200)^{2}} = 1/\sqrt{21.25} = 0.217$, which is $20\log_{10}0.217 = -13.3\ \text{dB}$. The target is $-60$ dB. An interferer at 900 Hz would arrive at 22% of its size and appear at 100 Hz. This is nowhere near good enough.

(b) From 200 Hz to 900 Hz is $\log_{10}(900/200) = 0.653$ decades. A filter of order $N$ gives about $20N\times0.653 = 13.1N$ dB there. For 60 dB, $N = 60.2/13.1 = 4.6$, so a fifth-order filter: at least two op-amps and ten precision parts.

(c) Now the lowest aliasing frequency is $20\,000 - 100 = 19\,900\ \text{Hz}$. The gain is $1/\sqrt{1 + (19\,900/200)^{2}} = 1/99.5 = 0.0100$, or $-40\ \text{dB}$. One resistor and one capacitor now give 40 dB. A second RC stage, or moving $f_c$ down a little, reaches 60 dB. The extra samples are averaged away in software.

(d) $R = 1/(2\pi f_c C) = 1/(2\pi\times200\times100\times10^{-9}) = 7960\ \Omega$. Use 8.2 kΩ, which gives $f_c = 194\ \text{Hz}$.

> [!real] Sampling the heart
> A diagnostic electrocardiogram contains useful detail up to about 150 Hz, and the signal at the skin is only about a millivolt, sitting among mains interference many times larger. ECG machines therefore typically sample at 500 samples per second or more, with an analogue anti-alias filter ahead of the converter and digital filters afterwards to remove mains hum and slow baseline drift. [[biomedical/bioinstrumentation]] follows this chain in detail.

## Averaging and the moving-average filter

Once the samples are safely inside the processor, digital filters can clean them. The commonest problem is random noise: readings that jump around a steady value.

Suppose each sample is the true value plus noise with RMS value $\sigma$, and that the noise in one sample is independent of the noise in the next. Add $N$ samples. The true values add directly, giving $N$ times the signal. Independent random errors add as squares: the variance of the sum is $N\sigma^{2}$, so its RMS value is $\sqrt{N}\,\sigma$. Dividing the sum by $N$ to get the mean gives

$$\sigma_{mean} = \frac{\sqrt{N}\,\sigma}{N} = \frac{\sigma}{\sqrt{N}}$$

Averaging $N$ samples reduces random noise by $\sqrt{N}$. Four samples halve it. To gain one bit of resolution (half the noise) you need 4 times as many samples, so oversampling by $4^{b}$ and averaging gains about $b$ extra bits, as long as there is at least an LSB or so of noise to stir the readings.

A **moving-average filter** applies this to a stream. Each output is the mean of the most recent $N$ inputs:

$$y[k] = \frac{1}{N}\sum_{i=0}^{N-1} x[k - i]$$

Three properties decide how to use it.

- **Noise.** Random noise falls by $\sqrt{N}$.
- **Delay.** The output lags the input by $(N-1)/2$ samples, and after a sudden step it takes exactly $N$ samples to reach the new value.
- **Notches.** A sine wave that fits a whole number of cycles into the $N$-sample window averages to exactly zero. This happens at $f = f_s/N$ and all its multiples. Choosing $N$ so that $f_s/N$ equals the mains frequency removes hum completely.

An efficient version keeps a running total: add the new sample, subtract the oldest. The cost is two additions per sample whatever the value of $N$, but the last $N$ samples must be stored in a ring buffer, a structure built in [[computer/algorithms]].

```c
#define N 10
int16_t  buf[N];           // the last N samples
uint8_t  head = 0;
int32_t  total = 0;        // wide enough for N samples with no overflow

int16_t moving_average(int16_t x) {
  total -= buf[head];      // remove the oldest sample
  buf[head] = x;           // store the newest in its place
  total += x;
  head = (head + 1) % N;
  return total / N;
}
```

### Worked example: a moving average that removes mains hum

A sensor is sampled at $f_s = 500\ \text{Hz}$. The data carries random noise of 6.0 LSB RMS and 50 Hz hum. (a) Choose the shortest moving average that removes the hum completely. (b) What is the random noise afterwards? (c) What delay does the filter add? (d) What is the largest total the running sum must hold if samples are 12-bit?

(a) The first notch is at $f_s/N$. Setting $500/N = 50$ gives $N = 10$. The window is 20 ms, exactly one cycle of the hum.

(b) $6.0/\sqrt{10} = 1.9$ LSB RMS.

(c) $(N - 1)/2 = 4.5$ samples, which is $4.5/500 = 9\ \text{ms}$. A step in the input is fully followed after 10 samples, or 20 ms.

(d) $10\times4095 = 40\,950$. This is above 32 767, so a signed 16-bit total would overflow, exactly as warned in [[computer/digital-logic]]. Use 32 bits.

## The exponential (IIR) filter

The moving average needs $N$ stored samples. There is a filter that needs only one stored number. Start from the analogue RC low-pass filter, with input $x$, output $y$ and time constant $\tau = RC$. From [[electrical/transients]] it obeys

$$\tau\frac{dy}{dt} + y = x$$

Replace the derivative with the change over one sample period, $dy/dt \approx (y[k] - y[k-1])/T_s$:

$$\tau\,\frac{y[k] - y[k-1]}{T_s} + y[k] = x[k]$$

Collect the $y[k]$ terms and divide through:

$$y[k] = y[k-1] + \alpha\,\big(x[k] - y[k-1]\big), \qquad \alpha = \frac{T_s}{\tau + T_s}$$

This is the **exponential filter**, also called a first-order **IIR** (infinite impulse response) filter or an exponentially weighted moving average. In words: move the output a fraction $\alpha$ of the way towards the new sample. With $\alpha = 1$ there is no filtering. With a small $\alpha$ the output moves slowly and smoothly. The name IIR comes from the feedback: because each output depends on the previous output, a single input sample affects every later output, by an amount that shrinks but never quite reaches zero. A moving average is a **FIR** (finite impulse response) filter: an input is forgotten completely after $N$ samples.

**Step response.** Let the output start at 0 and the input jump to 1. The gap between them, $1 - y$, is multiplied by $(1 - \alpha)$ at every sample, so

$$y[k] = 1 - (1 - \alpha)^{k}$$

The output approaches the input exponentially, like a charging capacitor. The number of samples to get within a fraction $\epsilon$ of the final value is $k = \ln\epsilon/\ln(1 - \alpha)$.

**Noise reduction.** Unrolling the recurrence shows that the output is a weighted sum of all past inputs, with weights $\alpha,\ \alpha(1-\alpha),\ \alpha(1-\alpha)^{2},\dots$ Independent noise adds as squares of the weights, and the squares form a geometric series:

$$\frac{\sigma_y^{2}}{\sigma_x^{2}} = \sum_{i=0}^{\infty} \alpha^{2}(1-\alpha)^{2i} = \frac{\alpha^{2}}{1 - (1-\alpha)^{2}} = \frac{\alpha}{2 - \alpha}$$

Setting this equal to the moving average's $1/N$ shows that an exponential filter removes as much random noise as a moving average of length $N = (2 - \alpha)/\alpha$.

On a microcontroller, choose $\alpha = 1/2^{s}$ so that the multiplication becomes a right shift by $s$ bits:

```c
int32_t acc = 0;                 // holds the output scaled up by 2^s

int16_t exp_filter(int16_t x) {  // alpha = 1/16
  acc += x - (acc >> 4);         // acc = acc + x - acc/16
  return acc >> 4;
}
```

Keeping the scaled-up value in `acc` stops the small corrections from being rounded away, a fixed-point technique explained in [[computer/algorithms]].

> [!try] Smooth a real sensor
> Read a light sensor or a potentiometer 100 times a second and plot the raw values and the output of the filter above. Try shifts of 2, 4 and 6. Wave your hand over the sensor. You will see the trade directly: more smoothing, more lag.

### Worked example: choosing the filter constant

A pressure sensor is sampled at 100 Hz. Its readings have random noise of 8.0 LSB RMS, and the display needs 2.0 LSB or less. (a) Find $\alpha$ for an exponential filter. (b) How long does the output take to get within 5% of a sudden change? (c) Compare with a moving average that gives the same noise reduction.

(a) The noise must fall by a factor of 4, so the variance must fall by 16: $\alpha/(2 - \alpha) = 1/16$. Then $16\alpha = 2 - \alpha$ and $\alpha = 2/17 = 0.118$.

(b) $k = \ln(0.05)/\ln(1 - 0.118) = (-2.996)/(-0.1252) = 23.9$, so 24 samples, or 0.24 s.

(c) A moving average needs $N = 16$. It reaches the new value exactly after 16 samples, 0.16 s, but must store 16 samples instead of one. The exponential filter is cheaper. The moving average settles faster and completely.

> [!real] Eight thousand samples a second: the telephone
> Digital telephone networks, from the 1960s onwards, carry speech as 8-bit samples taken 8000 times a second, which is 64 000 bits per second per call. Speech is understandable using only the band from about 300 Hz to 3400 Hz, so a filter removes everything above that before sampling, safely under the Nyquist frequency of 4000 Hz. The missing high frequencies are why "s" and "f" are hard to tell apart on an ordinary phone line.

## Going deeper

### The frequency response of a digital filter

To find what a filter does to each frequency, feed it a sine wave and see what comes out. The algebra is shortest using the complex exponential $e^{j\theta} = \cos\theta + j\sin\theta$, where $j^{2} = -1$, as with the phasors of [[electrical/ac-circuits]]. Let the input be $x[k] = e^{j\omega k}$, where $\omega = 2\pi f/f_s$ is the phase advance per sample in radians. For any filter of the kinds above, the output is the same exponential multiplied by a complex number $H(\omega)$. Its size $|H|$ is the gain at that frequency.

**Moving average.** Substituting the input into the definition:

$$y[k] = \frac{1}{N}\sum_{i=0}^{N-1} e^{j\omega(k-i)} = e^{j\omega k}\cdot\frac{1}{N}\sum_{i=0}^{N-1} e^{-j\omega i}$$

The sum is a geometric series with ratio $e^{-j\omega}$, so

$$H(\omega) = \frac{1}{N}\cdot\frac{1 - e^{-j\omega N}}{1 - e^{-j\omega}}$$

Take out a factor $e^{-j\omega N/2}$ from the top and $e^{-j\omega/2}$ from the bottom, and use $e^{j\theta} - e^{-j\theta} = 2j\sin\theta$:

$$H(\omega) = e^{-j\omega(N-1)/2}\,\frac{\sin(\omega N/2)}{N\sin(\omega/2)} \quad\Rightarrow\quad |H(f)| = \left|\frac{\sin(\pi f N/f_s)}{N\sin(\pi f/f_s)}\right|$$

The gain is zero whenever $\pi f N/f_s$ is a multiple of $\pi$, which is at $f = f_s/N,\ 2f_s/N,\dots$: the notches found earlier. The factor $e^{-j\omega(N-1)/2}$ is a pure delay of $(N-1)/2$ samples, the same for every frequency. Between the notches the gain rises again in side lobes, the first reaching about 22% of the input. The moving average is the best filter for removing random noise while keeping a sharp step, but a poor one for separating one band of frequencies from another.

**Exponential filter.** Substitute $x[k] = e^{j\omega k}$ and $y[k] = H e^{j\omega k}$ into $y[k] = (1-\alpha)\,y[k-1] + \alpha\,x[k]$:

$$H e^{j\omega k} = (1-\alpha) H e^{j\omega(k-1)} + \alpha e^{j\omega k} \quad\Rightarrow\quad H(\omega) = \frac{\alpha}{1 - (1-\alpha)e^{-j\omega}}$$

The squared size of the denominator is $(1 - (1-\alpha)\cos\omega)^{2} + ((1-\alpha)\sin\omega)^{2}$, which simplifies to give

$$|H(f)| = \frac{\alpha}{\sqrt{1 - 2(1-\alpha)\cos(2\pi f/f_s) + (1-\alpha)^{2}}}$$

At $f = 0$ this is $\alpha/(1 - (1-\alpha)) = 1$, as it should be. It falls smoothly as $f$ rises, with no notches, and at the Nyquist frequency it reaches $\alpha/(2 - \alpha)$.

```figure
caption: Gain against frequency for two filters at a sample rate of 500 Hz with equal noise reduction. The 10-sample moving average has exact notches at 50 Hz and its multiples. The exponential filter falls smoothly and never reaches zero.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="290" x2="680" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="290" x2="90" y2="48" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="206" y1="290" x2="206" y2="297"/><line x1="322" y1="290" x2="322" y2="297"/><line x1="438" y1="290" x2="438" y2="297"/><line x1="554" y1="290" x2="554" y2="297"/><line x1="670" y1="290" x2="670" y2="297"/>
    <line x1="83" y1="60" x2="90" y2="60"/><line x1="83" y1="175" x2="90" y2="175"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="90" y="312">0</text><text x="206" y="312">50</text><text x="322" y="312">100</text><text x="438" y="312">150</text><text x="554" y="312">200</text><text x="670" y="312">250</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="76" y="64">1.0</text><text x="76" y="179">0.5</text><text x="76" y="294">0</text>
  </g>
  <text x="385" y="342" fill="#a9bfb2" font-size="15" text-anchor="middle">Frequency (Hz), up to the Nyquist frequency</text>
  <text x="30" y="172" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 172)">Gain</text>
  <path d="M90 60L94.6 61.8L99.3 66.9L103.9 74.6L108.6 84.3L113.2 94.9L117.8 106L122.5 116.8L127.1 127.3L131.8 137L136.4 146.1L141 154.5L145.7 162.1L150.3 169.1L155 175.5L159.6 181.3L164.2 186.6L168.9 191.5L173.5 195.9L178.2 200L182.8 203.8L187.4 207.3L192.1 210.5L196.7 213.5L201.4 216.3L206 218.9L210.6 221.3L215.3 223.5L219.9 225.6L224.6 227.6L229.2 229.4L233.8 231.2L238.5 232.8L243.1 234.3L247.8 235.8L252.4 237.2L257 238.5L261.7 239.7L266.3 240.9L271 242L275.6 243L280.2 244L284.9 245L289.5 245.9L294.2 246.8L298.8 247.6L303.4 248.4L308.1 249.2L312.7 249.9L317.4 250.6L322 251.2L326.6 251.9L331.3 252.5L335.9 253.1L340.6 253.6L345.2 254.2L349.8 254.7L354.5 255.2L359.1 255.7L363.8 256.1L368.4 256.6L373 257L377.7 257.4L382.3 257.8L387 258.2L391.6 258.6L396.2 258.9L400.9 259.3L405.5 259.6L410.2 259.9L414.8 260.3L419.4 260.6L424.1 260.8L428.7 261.1L433.4 261.4L438 261.6L442.6 261.9L447.3 262.1L451.9 262.4L456.6 262.6L461.2 262.8L465.8 263L470.5 263.2L475.1 263.4L479.8 263.6L484.4 263.8L489 264L493.7 264.1L498.3 264.3L503 264.5L507.6 264.6L512.2 264.8L516.9 264.9L521.5 265L526.2 265.2L530.8 265.3L535.4 265.4L540.1 265.5L544.7 265.6L549.4 265.7L554 265.8L558.6 265.9L563.3 266L567.9 266.1L572.6 266.2L577.2 266.3L581.8 266.3L586.5 266.4L591.1 266.5L595.8 266.5L600.4 266.6L605 266.6L609.7 266.7L614.3 266.7L619 266.8L623.6 266.8L628.2 266.9L632.9 266.9L637.5 266.9L642.2 266.9L646.8 267L651.4 267L656.1 267L660.7 267L665.4 267L670 267" fill="none" stroke="#f0a173" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M90 60L94.6 60.6L99.3 62.4L103.9 65.4L108.6 69.5L113.2 74.7L117.8 81L122.5 88.3L127.1 96.5L131.8 105.6L136.4 115.5L141 126L145.7 137.2L150.3 148.9L155 160.9L159.6 173.3L164.2 185.8L168.9 198.4L173.5 211L178.2 223.4L182.8 235.6L187.4 247.5L192.1 259L196.7 269.9L201.4 280.3L206 290L210.6 281L215.3 272.8L219.9 265.4L224.6 258.9L229.2 253.3L233.8 248.5L238.5 244.7L243.1 241.8L247.8 239.8L252.4 238.6L257 238.3L261.7 238.8L266.3 240.1L271 242L275.6 244.6L280.2 247.8L284.9 251.4L289.5 255.6L294.2 260L298.8 264.8L303.4 269.7L308.1 274.8L312.7 279.9L317.4 285L322 290L326.6 285.2L331.3 280.6L335.9 276.3L340.6 272.3L345.2 268.8L349.8 265.7L354.5 263L359.1 260.8L363.8 259.2L368.4 258L373 257.4L377.7 257.3L382.3 257.7L387 258.6L391.6 260L396.2 261.8L400.9 264L405.5 266.5L410.2 269.3L414.8 272.5L419.4 275.8L424.1 279.2L428.7 282.8L433.4 286.4L438 290L442.6 286.5L447.3 283.1L451.9 279.8L456.6 276.8L461.2 274L465.8 271.5L470.5 269.3L475.1 267.5L479.8 266.1L484.4 265L489 264.4L493.7 264.2L498.3 264.3L503 264.9L507.6 265.8L512.2 267.1L516.9 268.8L521.5 270.7L526.2 273L530.8 275.5L535.4 278.1L540.1 281L544.7 283.9L549.4 287L554 290L558.6 287L563.3 284L567.9 281.2L572.6 278.5L577.2 276L581.8 273.8L586.5 271.8L591.1 270.1L595.8 268.8L600.4 267.7L605 267.1L609.7 266.7L614.3 266.8L619 267.2L623.6 268L628.2 269.1L632.9 270.5L637.5 272.2L642.2 274.2L646.8 276.5L651.4 278.9L656.1 281.5L660.7 284.3L665.4 287.1L670 290" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="206" cy="290" r="6" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="209" y1="281" x2="236" y2="160" stroke="#a9bfb2" stroke-width="2"/>
  <text x="244" y="154" fill="#eef3e2" font-size="14">notch at 50 Hz</text>
  <text x="160" y="96" fill="#e4eeb2" font-size="15" font-weight="600">moving average, N = 10</text>
  <text x="400" y="238" fill="#f0a173" font-size="15" font-weight="600">exponential filter</text>
</svg>
```

### Worked example: two ways to remove hum from a scale

A digital scale samples its load cell at 1000 Hz. Mains hum at 50 Hz has an amplitude of 30 LSB. It must be reduced below 1 LSB, and the display should settle quickly when a weight is put on. Compare (a) an exponential filter with $\alpha = 1/2^{s}$ and (b) a moving average. For each, find the hum that remains, the time to settle within 1 LSB after a 1000 LSB step, and the reduction in random noise. (c) The mains frequency drifts to 50.5 Hz. Does the moving average still work?

(a) The gain needed is at most $1/30 = 0.0333$. Here $2\pi f/f_s = 2\pi\times50/1000 = 0.314\ \text{rad}$ and $\cos 0.314 = 0.9511$.

Try $\alpha = 1/64$: $|H| = 0.0503$, leaving $30\times0.0503 = 1.5$ LSB. Not enough.

Try $\alpha = 1/128$: the denominator is $\sqrt{1 - 2\times0.99219\times0.9511 + 0.99219^{2}} = \sqrt{0.09718} = 0.3117$, so $|H| = 0.0078125/0.3117 = 0.0251$. The hum left is $30\times0.0251 = 0.75$ LSB. This meets the target.

Settling: the gap must shrink from 1000 LSB to 1 LSB, a factor $\epsilon = 0.001$. $k = \ln(0.001)/\ln(1 - 1/128) = 881$ samples, which is 0.88 s. Noise: $\sqrt{\alpha/(2-\alpha)} = \sqrt{0.003922} = 0.0626$, a reduction by a factor of 16.

(b) Choose $N = f_s/50 = 20$. The gain at 50 Hz is exactly zero, so no hum remains. Settling takes exactly 20 samples: 0.020 s. Random noise falls by $\sqrt{20} = 4.5$.

(c) At 50.5 Hz: $|H| = \left|\sin(\pi\times50.5\times20/1000)\right| / \left(20\sin(\pi\times50.5/1000)\right) = 0.0314/(20\times0.1580) = 0.0099$. The hum left is $30\times0.0099 = 0.30$ LSB, still inside the target.

The moving average settles 44 times faster and removes the hum better, because its notch sits exactly where the interference is. The exponential filter gives more smoothing of random noise and uses one stored value instead of twenty. A good design could use both: the 20-sample average to kill the hum, then a light exponential filter for the display. The right filter depends on what the unwanted signal *is*, which is why you should look at your data before choosing.

### Beyond first order

Higher-order digital filters follow the same pattern: each output is a weighted sum of recent inputs (FIR) and, optionally, recent outputs (IIR). The weights are designed with the z-transform, the discrete-time partner of the Laplace transform used in [[robotics/modelling]]. An IIR filter is stable only if its feedback dies away. For the exponential filter that means $0 < \alpha < 2$, so that $|1 - \alpha| < 1$. Feedback makes IIR filters efficient, but rounding errors circulate in the loop, so their arithmetic needs care. The same ideas lead on to the state estimators of [[robotics/estimation]], where a filter's constant is chosen from a model of the noise instead of by trial.

## Explore it

```lab
title: Catch an alias
intro: Slide the signal frequency past the Nyquist frequency and watch the frequency that appears in the samples fold back down.
var f = 900 | 5..2000 step 5 | Signal frequency | Hz
var fs = 1000 | 100..2000 step 50 | Sample rate | Hz
var n = 10 | 6..16 step 1 | ADC resolution | bits
const Vref = 3.3
out fa = (fs/pi)*abs(asin(sin(pi*f/fs))) | Frequency seen in the samples | Hz
out fn = fs/2 | Nyquist frequency | Hz
out lsb = 1000*Vref/2^n | One LSB (3.3 V reference) | mV
out snr = 6.02*n + 1.76 | Ideal signal-to-noise ratio | dB
plot fa vs f | Apparent frequency against true frequency
line Ny = fs/2 | Nyquist frequency
try: With the sample rate at 1000 Hz, predict the apparent frequency for signals at 400, 600, 900, 1000 and 1100 Hz, then check each. Which true frequencies would all look like 100 Hz? Now find the lowest sample rate at which a 900 Hz signal is seen correctly, and explain the shape of the graph.
```

## Formulas to know

- $\Delta = \dfrac{V_{ref}}{2^{n}}$ :: the size of one ADC step (one LSB) for an $n$-bit converter
- $e_{rms} = \dfrac{\Delta}{\sqrt{12}}$ :: RMS quantisation noise
- $SNR_{dB} = 6.02\,n + 1.76$ :: best possible signal-to-noise ratio of an $n$-bit converter with a full-scale sine wave
- $f_s > 2 f_{max}$ :: the sampling theorem; $f_s/2$ is the Nyquist frequency
- $f_{alias} = |f - m f_s|$ :: where a frequency above Nyquist appears, with $m$ the nearest whole number to $f/f_s$
- $|H(f)| = \dfrac{1}{\sqrt{1 + (f/f_c)^{2}}}, \quad f_c = \dfrac{1}{2\pi RC}$ :: gain of an RC anti-alias filter
- $\sigma_{mean} = \dfrac{\sigma}{\sqrt{N}}$ :: averaging $N$ independent samples reduces random noise by $\sqrt{N}$
- $y[k] = y[k-1] + \alpha\,(x[k] - y[k-1])$ :: the exponential (first-order IIR) filter
- $\dfrac{\sigma_y^{2}}{\sigma_x^{2}} = \dfrac{\alpha}{2 - \alpha}$ :: noise variance gain of the exponential filter, equal to a moving average of length $(2-\alpha)/\alpha$
- $|H(f)| = \left|\dfrac{\sin(\pi f N/f_s)}{N\sin(\pi f/f_s)}\right|$ :: gain of an $N$-sample moving average, with notches at multiples of $f_s/N$

## Watch out

- Aliasing cannot be repaired after sampling. The anti-alias filter must be an analogue circuit in front of the ADC. A digital filter afterwards is too late.
- Sampling at exactly twice the highest frequency is not enough. Leave room: in practice sample at 5 to 10 times the highest frequency of interest unless you have a sharp filter.
- More ADC bits do not help if the noise is larger than one LSB. Check the effective number of bits, the reference voltage and the wiring first.
- A 10-bit converter has 1024 codes, from 0 to 1023. The step is $V_{ref}/1024$, not $V_{ref}/1023$, and the top code means "just under $V_{ref}$".
- Averaging removes random noise by $\sqrt{N}$, not by $N$. Sixteen samples give a factor of 4, not 16. It does nothing for a constant offset.
- Every filter adds delay. Heavy smoothing inside a control loop can make the loop unstable, as [[robotics/pid]] shows.
- A running total for a moving average can overflow a 16-bit variable. Work out $N$ times the largest sample before choosing its type.

## Check yourself

1. [mcq] A signal contains frequencies up to 4 kHz. To capture it without aliasing, the sample rate must be
   - ( ) at least 4 kHz
   - (x) more than 8 kHz
   - ( ) exactly 6 kHz
   - ( ) at least 40 kHz
   > The sampling theorem needs $f_s > 2 f_{max} = 8\ \text{kHz}$. This is why telephone speech, filtered to below 4 kHz, is sampled at 8 kHz.
2. [mcq] One LSB of an ADC is
   - ( ) the largest voltage it can measure
   - ( ) the noise on its reference
   - (x) the voltage change that moves the output by one code
   - ( ) the lowest bit of the sample rate
   > $\Delta = V_{ref}/2^{n}$ is the width of one step of the transfer curve.
3. [num] Find the size of one LSB, in millivolts, for a 12-bit ADC with a 3.3 V reference.
   = 0.806 ± 0.005 mV | calc: 3.3/2^12*1000
   > $\Delta = 3.3/4096 = 0.000806\ \text{V} = 0.806\ \text{mV}$.
4. [mcq] Adding one bit to an ideal ADC improves its signal-to-noise ratio by about
   - ( ) 1 dB
   - ( ) 3 dB
   - (x) 6 dB
   - ( ) 20 dB
   > $SNR = 6.02n + 1.76$ dB. Each bit halves the step, and halving a voltage ratio is 6.02 dB.
5. [num] A 10-bit ADC with a 5.0 V reference measures an input of 1.20 V. What code does it return?
   = 245 ± 0 | calc: round(1.2/5*1024-0.5)
   > $1.20/5.0\times1024 = 245.76$. The converter rounds down, so the code is 245.
6. [num] A 70 Hz sine wave is sampled at 100 Hz. At what frequency, in hertz, does it appear in the samples?
   = 30 ± 0 Hz | calc: abs(70-100)
   > The Nyquist frequency is 50 Hz, so 70 Hz aliases. The nearest multiple of $f_s$ is 100: $|70 - 100| = 30\ \text{Hz}$.
7. [mcq] Where must an anti-alias filter be placed?
   - ( ) In software, after the ADC
   - (x) In the analogue circuit, before the ADC
   - ( ) Between the ADC and its reference
   - ( ) Anywhere, as long as its cut-off is below the Nyquist frequency
   > Once sampled, an aliased component has the same samples as a genuine low frequency. Only an analogue filter before sampling can remove it.
8. [num] What is the ideal signal-to-noise ratio, in decibels, of a 16-bit converter?
   = 98.1 ± 0.2 dB | calc: 6.02*16+1.76
   > $6.02\times16 + 1.76 = 98.1\ \text{dB}$.
9. [mcq] Averaging 100 samples of a steady signal with independent random noise reduces the RMS noise by a factor of
   - ( ) 100
   - ( ) 50
   - (x) 10
   - ( ) 2
   > Independent noise adds as squares, so the mean of $N$ samples has noise $\sigma/\sqrt{N}$. $\sqrt{100} = 10$.
10. [num] An RC low-pass filter uses $R = 10\ \text{k}\Omega$ and $C = 100\ \text{nF}$. Find its cut-off frequency in hertz.
   = 159 ± 2 Hz | calc: 1/(2*pi*10e3*100e-9)
   > $f_c = 1/(2\pi RC) = 1/(2\pi\times10^{4}\times10^{-7}) = 159\ \text{Hz}$.
11. [mcq] Compared with a moving average, a first-order exponential (IIR) filter
   - ( ) has exact notches at multiples of $f_s/N$
   - ( ) forgets an input completely after $N$ samples
   - (x) needs only one stored value, however heavy the smoothing
   - ( ) adds no delay
   > The exponential filter stores only its previous output. It has no notches, never completely forgets an input, and does add delay.
12. [mcq] A data logger samples at 10 Hz with no anti-alias filter. A slow 1 Hz ripple appears in the data that is not present in the thing being measured. The most likely cause is
   - ( ) quantisation noise
   - (x) interference near 9 Hz, 11 Hz or another frequency close to a multiple of 10 Hz, aliased down to 1 Hz
   - ( ) the ADC reference being too large
   - ( ) the moving average being too short
   > Quantisation noise is random, not a steady ripple. A component at $m f_s \pm 1$ Hz appears at 1 Hz after sampling.
13. [num] A noisy sensor reading has RMS noise of 8 mV. How many independent samples must be averaged to bring the noise down to 1 mV?
   = 64 ± 0 | calc: (8/1)^2
   > $\sigma/\sqrt{N} = 1$ gives $\sqrt{N} = 8$, so $N = 64$.
14. [num] A signal is sampled at 1000 Hz. What is the shortest moving average, in samples, that has a notch at 50 Hz?
   = 20 ± 0 | calc: 1000/50
   > The first notch is at $f_s/N$, so $N = 1000/50 = 20$. The window is then exactly one mains cycle long.
15. [num] A test of a "12-bit" ADC measures a signal-to-noise-and-distortion ratio of 62 dB. Find its effective number of bits.
   = 10 ± 0.1 bits | calc: (62-1.76)/6.02
   > $ENOB = (62 - 1.76)/6.02 = 10.0$. The bottom two bits are noise.
16. [num] An anti-alias RC filter has a cut-off frequency of 500 Hz. What is its gain, in decibels, at 4.5 kHz? Give a negative number.
   = -19.1 ± 0.3 dB | calc: 20*log(1/sqrt(1+(4500/500)^2))
   > $|H| = 1/\sqrt{1 + 9^{2}} = 1/\sqrt{82} = 0.110$, and $20\log_{10}0.110 = -19.1\ \text{dB}$.
17. [num] An exponential filter with $\alpha = 0.05$ runs at 200 samples per second. Its step response is $1 - (1-\alpha)^{k}$. Find the time, in milliseconds, for the output to reach 63.2% of a step (that is, for $(1-\alpha)^{k} = e^{-1}$).
   = 97.5 ± 1.5 ms | calc: -1/ln(1-0.05)/200*1000
   > $(0.95)^{k} = e^{-1}$ gives $k = -1/\ln 0.95 = 19.5$ samples. At 5 ms per sample that is 97.5 ms. This is the filter's time constant.
18. [open] A student samples a sensor at 100 Hz and sees a strong 10 Hz wave in the data. A 50 Hz mains transformer is nearby. They add a digital low-pass filter at 5 Hz, which removes the wave, and conclude that the problem is solved. Explain what was really happening, why the fix is not a complete answer, and what they should do.
   > 50 Hz is exactly the Nyquist frequency for 100 Hz sampling, so that alone would not give 10 Hz. Mains interference is rich in harmonics, and so is anything rectified from it: 90 Hz and 110 Hz both alias to $|90 - 100| = |110 - 100| = 10\ \text{Hz}$ (or the interferer may be another source near those frequencies). The digital filter hides this particular alias, but any real 10 Hz content is removed with it, and other interference can still alias to below 5 Hz where the digital filter passes it. The proper fix is in the analogue front end: an RC or active low-pass filter before the ADC with enough attenuation above $f_s/2$, and usually a higher sample rate to make that filter easy, followed by digital filtering and, if wanted, reducing the rate afterwards. Shielding and moving the wiring away from the transformer also help. A full answer names the alias arithmetic and states that aliasing cannot be undone after sampling.
19. [num] A 12-bit ADC is to be oversampled and averaged to give about 16 bits of resolution at an output rate of 100 readings per second. Using the rule that each extra bit needs 4 times as many samples, find the sample rate needed in kHz.
   = 25.6 ± 0.1 kHz | calc: 4^4*100/1000
   > Four extra bits need $4^{4} = 256$ samples per reading. $256\times100 = 25\,600$ samples per second.
20. [num] An exponential filter must reduce the RMS value of random noise by a factor of 5. What value of $\alpha$ is needed?
   = 0.0769 ± 0.001 | calc: 2/26
   > The variance must fall by 25: $\alpha/(2 - \alpha) = 1/25$, so $25\alpha = 2 - \alpha$ and $\alpha = 2/26 = 0.0769$. This matches a moving average of 25 samples.
21. [num] An exponential filter with $\alpha = 0.1$ runs at 1000 samples per second. Find its gain at 50 Hz, using $|H| = \alpha/\sqrt{1 - 2(1-\alpha)\cos(2\pi f/f_s) + (1-\alpha)^{2}}$.
   = 0.319 ± 0.004 | calc: 0.1/sqrt(1-2*0.9*cos(2*pi*50/1000)+0.9^2)
   > $\cos(0.3142) = 0.9511$. The denominator is $\sqrt{1 - 1.8\times0.9511 + 0.81} = \sqrt{0.0981} = 0.3132$. $|H| = 0.1/0.3132 = 0.319$. Hum is reduced to about a third: this filter is too light to remove it.
22. [num] An 8-sample moving average runs at 400 samples per second. Find its gain at 30 Hz, using $|H| = \left|\sin(\pi f N/f_s)/(N\sin(\pi f/f_s))\right|$.
   = 0.509 ± 0.006 | calc: abs(sin(pi*30*8/400)/(8*sin(pi*30/400)))
   > $\pi f N/f_s = 0.6\pi$, and $\sin(0.6\pi) = 0.9511$. $\pi f/f_s = 0.075\pi$, and $\sin(0.075\pi) = 0.2334$. $|H| = 0.9511/(8\times0.2334) = 0.509$. The first notch is at $400/8 = 50\ \text{Hz}$.
23. [num] A 12-bit ADC samples at 8 kHz. The wanted signal extends to 500 Hz and the anti-alias filter is a single RC stage with a cut-off of 500 Hz. An interferer at full-scale amplitude sits at the lowest frequency that can alias into the wanted band. How large is its alias, in LSB of amplitude? Take the full-scale amplitude as 2048 LSB.
   = 136 ± 3 LSB | calc: 2048/sqrt(1+((8000-500)/500)^2)
   > The lowest aliasing frequency is $f_s - f_b = 7500\ \text{Hz}$. The filter gain there is $1/\sqrt{1 + 15^{2}} = 1/15.03 = 0.0665$. The alias amplitude is $2048\times0.0665 = 136$ LSB. A single RC stage is far from enough for 12 bits: a higher-order filter or much more oversampling is needed.
24. [open] You are building a heart-rate monitor that reads a light sensor on a fingertip. The pulse signal is a small ripple between about 0.7 Hz and 3.5 Hz, on top of a large steady level, with room lighting flickering at 100 Hz. Design the sampling and filtering: sample rate, anti-alias filter, and digital filters. Justify each number.
   > A good answer includes: the band of interest reaches about 3.5 Hz (210 beats per minute), with useful pulse shape up to perhaps 10 Hz. The 100 Hz flicker must not alias into that band, so either sample well above 200 Hz or filter it out first. A sensible choice is $f_s = 100$ to 500 Hz with an RC anti-alias filter at roughly 15 to 30 Hz, and the attenuation at 100 Hz should be calculated (for $f_c = 20\ \text{Hz}$, gain $= 1/\sqrt{1 + 25} = 0.2$, so a second stage or a digital notch is wanted). Choosing a moving average whose length puts a notch at 100 Hz (and 50 Hz) removes what is left: for example at $f_s = 500\ \text{Hz}$, $N = 10$ gives notches at 50 Hz and 100 Hz. The large steady level is removed by subtracting a very slow exponential filter's output (a high-pass filter), with a time constant of a few seconds. The ADC resolution must be enough that the small ripple spans many LSB, or the signal should be amplified after removing the steady level. Delay of a few tens of milliseconds does not matter here.

## Key terms

- **Sampling**: measuring a signal at regular instants, $f_s$ times a second.
- **Quantisation**: rounding each sample to one of a fixed set of levels.
- **LSB**: the least significant bit, and the voltage step it stands for, $V_{ref}/2^{n}$.
- **Reference voltage**: the voltage an ADC compares its input against, which sets its full-scale range.
- **Quantisation noise**: the error added by rounding, with RMS value $\Delta/\sqrt{12}$.
- **Signal-to-noise ratio**: the RMS signal divided by the RMS noise, usually given in decibels.
- **Nyquist frequency**: half the sample rate, the highest frequency that can be captured correctly.
- **Aliasing**: a frequency above the Nyquist frequency appearing in the samples as a false lower frequency.
- **Anti-alias filter**: an analogue low-pass filter before the ADC that removes frequencies above the Nyquist frequency.
- **Oversampling**: sampling much faster than the sampling theorem requires, to ease the analogue filter and allow averaging.
- **Moving average**: a filter whose output is the mean of the last $N$ samples (a FIR filter).
- **Exponential filter**: a first-order IIR filter that moves its output a fraction $\alpha$ of the way towards each new sample.
- **Cut-off frequency**: the frequency at which a filter's gain has fallen to $1/\sqrt{2}$ of its low-frequency value.
