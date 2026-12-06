---
id: op-amps
title: Op-amps and signal conditioning: amplifiers, filters, comparators and real limits
stage: Electronics
minutes: 115
summary: Design amplifier, filter and comparator circuits around operational amplifiers using two simple rules, and check a design against the limits of a real device.
real: How a millivolt from a sensor becomes a number a microcontroller can trust
keywords: op-amp, operational amplifier, gain, negative feedback, virtual ground, virtual short, inverting amplifier, non-inverting amplifier, buffer, voltage follower, summing amplifier, difference amplifier, instrumentation amplifier, common-mode rejection, cmrr, integrator, active filter, sallen-key, anti-alias filter, comparator, schmitt trigger, hysteresis, offset voltage, gain-bandwidth product, slew rate, rail-to-rail, signal conditioning, how do i amplify a sensor, my sensor signal is too small, my signal is noisy, amplify a load cell, amplify a thermocouple, my amplifier output is clipping, my comparator chatters
builds: weather station, strain gauge scale, speaker amplifier, guitar pedal, ecg monitor, robot, drone, thermostat, light sensor, microphone preamp, audio mixer, battery monitor, function generator, line follower, arduino project, data logger, metal detector
prereq: ac-circuits, semiconductors
---

## First look

A thermocouple in a furnace produces about 41 microvolts for every degree. A strain gauge on a bathroom scale changes its bridge output by a couple of millivolts when you step on. A microphone gives a few millivolts. The analogue input of a microcontroller wants a clean signal spanning a few volts. Between every sensor and every computer sits **signal conditioning**: amplifying, shifting, filtering and comparing. Almost all of it is done with one building block, the operational amplifier.

An op-amp contains twenty or more transistors of the kind met in [[electrical/semiconductors]], but you rarely need to think about them. Used with negative feedback, an op-amp obeys two simple rules, and its behaviour is set by the resistors and capacitors you put around it. By the end of this lesson you will be able to design amplifiers of any gain, combine and subtract signals, build active filters, make a clean switching decision from a noisy signal, and check whether a real op-amp is good enough for the job.

## What an op-amp is

An op-amp is a differential amplifier with a very large gain. It has two inputs, the **non-inverting input** ($+$) at voltage $v_+$ and the **inverting input** ($-$) at voltage $v_-$, one output, and two power-supply pins. Its output is

$$v_{out} = A\,(v_+ - v_-)$$

where $A$ is the **open-loop gain**, typically $10^5$ to $10^6$ at low frequencies. In the language of [[electrical/dc-analysis]] it is a voltage-controlled dependent source. The ideal op-amp has

- infinite open-loop gain;
- infinite input resistance, so no current flows into either input;
- zero output resistance, so the output voltage does not depend on the load.

The output cannot go beyond the supply voltages. With supplies of $\pm 12$ V and $A = 10^5$, an input difference of only 120 µV drives the output to its limit, where it **saturates**. So on its own, "open loop", an op-amp is useless as a linear amplifier: its gain is far too large and poorly defined. Feedback is what tames it.

> [!real] Why "operational"?
> The name was coined in 1947 by John Ragazzini for the high-gain amplifiers used in analogue computers, which solved differential equations by performing mathematical operations on voltages: adding, scaling, integrating. The first op-amps were built from vacuum tubes. Bob Widlar designed the first widely used integrated op-amp, the µA709, at Fairchild in 1965, and Dave Fullagar's µA741 followed in 1968. The 741 needed no external components to keep it stable, and descendants of it are still sold today.

## Negative feedback and the two golden rules

Connect part of the output back to the inverting input. Take the non-inverting amplifier in the figure below: the input goes to the $+$ terminal, and a divider $R_1$, $R_2$ feeds a fraction

$$\beta = \frac{R_1}{R_1 + R_2}$$

of the output back to the $-$ terminal. No current flows into the op-amp input, so the divider is unloaded and $v_- = \beta v_{out}$. Then

$$v_{out} = A\,(v_{in} - \beta v_{out}) \qquad\Rightarrow\qquad \frac{v_{out}}{v_{in}} = \frac{A}{1 + A\beta}$$

The product $A\beta$ is the **loop gain**. When it is much larger than 1,

$$\frac{v_{out}}{v_{in}} \approx \frac{1}{\beta} = 1 + \frac{R_2}{R_1}$$

The huge, uncertain gain $A$ has disappeared from the answer. The **closed-loop gain** depends only on a ratio of two resistors, which can be accurate to 1% or 0.1% and does not drift. This is the central idea of feedback: give up surplus gain to buy accuracy.

Look also at the input difference: $v_+ - v_- = v_{out}/A$. With the output at a few volts and $A = 10^5$, the two inputs differ by tens of microvolts. To any practical accuracy they are equal. This gives the two **golden rules** for an ideal op-amp with negative feedback:

1. **No current flows into either input.**
2. **The output adjusts itself so that the two inputs are at the same voltage.**

Rule 2 is called the **virtual short**: the inputs are held at the same voltage, though no current flows between them. It holds only while the feedback is negative and the output is not saturated. With these two rules and Kirchhoff's current law you can analyse almost any op-amp circuit in a few lines.

```figure
caption: The two basic amplifiers. In each, feedback through R2 forces the inverting input to the same voltage as the non-inverting input, and the gain is set by the resistor ratio alone.
<svg viewBox="0 0 720 330">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <text x="180" y="30" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Non-inverting: gain = 1 + R2/R1</text>
  <text x="545" y="30" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Inverting: gain = −R2/R1</text>
  <path d="M60 118 L150 118" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(190 140)"><path d="M-40 -46L-40 46L48 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><path d="M-32 -22h10M-27 -27v10M-32 22h10" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/></g>
  <path d="M238 140 L310 140" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="270" cy="140" r="4.5" fill="#eef3e2"/>
  <path d="M270 140 L270 230 L240 230" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(210 230)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M180 230 L130 230 L130 162 L150 162" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="130" cy="230" r="4.5" fill="#eef3e2"/>
  <path d="M130 230 L130 240" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(130 270) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M130 300 L130 304" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M114 304h32M120 311h20M126 318h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <text x="56" y="104" fill="#e4eeb2" font-size="15" font-weight="600">vin</text>
  <text x="314" y="128" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">vout</text>
  <text x="210" y="212" fill="#eef3e2" font-size="15" text-anchor="middle">R2</text>
  <text x="108" y="275" fill="#eef3e2" font-size="15" text-anchor="end">R1</text>
  <text x="104" y="176" fill="#f0a173" font-size="13" text-anchor="end">same voltage</text>
  <text x="104" y="192" fill="#f0a173" font-size="13" text-anchor="end">as vin</text>
  <circle cx="130" cy="162" r="5" fill="#f0a173"/>
  <path d="M390 148 L410 148" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(440 148)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M470 148 L520 148" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(560 170)"><path d="M-40 -46L-40 46L48 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><path d="M-32 22h10M-27 17v10M-32 -22h10" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/></g>
  <path d="M608 170 L690 170" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M520 192 L500 192 L500 214" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M484 214h32M490 221h20M496 228h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M495 148 L495 90 L530 90" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(560 90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M590 90 L645 90 L645 170" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="645" cy="170" r="4.5" fill="#eef3e2"/>
  <circle cx="495" cy="148" r="5" fill="#f0a173"/>
  <text x="388" y="132" fill="#e4eeb2" font-size="15" font-weight="600">vin</text>
  <text x="694" y="156" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">vout</text>
  <text x="440" y="126" fill="#eef3e2" font-size="15" text-anchor="middle">R1</text>
  <text x="560" y="68" fill="#eef3e2" font-size="15" text-anchor="middle">R2</text>
  <text x="440" y="186" fill="#f0a173" font-size="13" text-anchor="middle">virtual ground:</text>
  <text x="440" y="202" fill="#f0a173" font-size="13" text-anchor="middle">held at 0 V</text>
  <line class="flow" x1="408" y1="262" x2="468" y2="262" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line class="flow" x1="530" y1="262" x2="590" y2="262" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <text x="500" y="292" fill="#a9bfb2" font-size="13" text-anchor="middle">the same current flows in R1 and R2</text>
</svg>
```

## The basic amplifier circuits

**Non-inverting amplifier.** By rule 2, $v_- = v_{in}$. By rule 1, $R_1$ and $R_2$ form an unloaded divider, so $v_- = v_{out}R_1/(R_1 + R_2)$. Equating:

$$G = \frac{v_{out}}{v_{in}} = 1 + \frac{R_2}{R_1}$$

The gain is at least 1 and the output has the same sign as the input. The source sees only the op-amp's input, so the input resistance is extremely high.

**Buffer (voltage follower).** Connect the output straight to the inverting input ($R_2 = 0$, $R_1$ removed). The gain is exactly 1. This seems pointless until you recall loading from [[electrical/dc-analysis]]: a buffer draws no current from the source yet can supply milliamperes to the load. It turns a source with a high Thévenin resistance into one with almost none.

**Inverting amplifier.** The $+$ input is grounded, so by rule 2 the $-$ input is also at 0 V: a **virtual ground**. The current through $R_1$ is therefore $v_{in}/R_1$. By rule 1 none of it enters the op-amp, so all of it flows on through $R_2$, and the output must be at $-R_2 \times v_{in}/R_1$:

$$G = \frac{v_{out}}{v_{in}} = -\frac{R_2}{R_1}$$

The output is inverted. The source sees $R_1$ connected to a virtual ground, so the input resistance is just $R_1$.

**Summing amplifier.** Bring several inputs to the virtual ground, each through its own resistor. Their currents add at the node and all flow through the feedback resistor $R_f$:

$$v_{out} = -R_f\left(\frac{v_1}{R_1} + \frac{v_2}{R_2} + \dots\right)$$

Because the summing node is held at 0 V, the inputs do not interact with one another. This is the circuit at the heart of an audio mixing desk, and with binary-weighted resistors it is a simple digital-to-analogue converter.

### Worked example: matching a sensor to an ADC

A pressure sensor gives 0 to 0.50 V. A microcontroller's analogue-to-digital converter (ADC) accepts 0 to 3.3 V. Design an amplifier that uses the full range, and find the output for a sensor reading of 0.32 V.

**Gain.** $G = 3.3/0.50 = 6.6$. The signal must not be inverted and the sensor should not be loaded, so use the non-inverting circuit.

**Resistors.** $1 + R_2/R_1 = 6.6$ gives $R_2/R_1 = 5.6$. Choose $R_1 = 10\ \text{k}\Omega$ and $R_2 = 56\ \text{k}\Omega$, both standard values.

**Check.** At 0.32 V in, $v_{out} = 6.6 \times 0.32 = 2.11\ \text{V}$. The current in the feedback divider at full scale is $3.3/66\ \text{k}\Omega = 50\ \mu\text{A}$, which the op-amp supplies easily.

Why not 10 Ω and 56 Ω, or 10 MΩ and 56 MΩ? Very small values make the op-amp supply a large current to its own feedback network. Very large values make the tiny real input currents and stray capacitance matter. Resistors between 1 kΩ and 1 MΩ are the usual range.

### Worked example: a two-channel mixer

A summing amplifier has $R_f = 100\ \text{k}\Omega$. A microphone signal $v_1$ enters through 10 kΩ and a music signal $v_2$ through 50 kΩ. Find the gain for each input, and the output when $v_1 = 20\ \text{mV}$ and $v_2 = 150\ \text{mV}$ at the same instant.

**Gains.** For the microphone, $-R_f/R_1 = -100/10 = -10$. For the music, $-100/50 = -2$.

**Output.** $v_{out} = -(10 \times 0.020 + 2 \times 0.150) = -(0.20 + 0.30) = -0.50\ \text{V}$.

Changing the 50 kΩ resistor alters the music level and nothing else, because the virtual ground isolates the two inputs. A second inverting stage would restore the original polarity if it mattered.

## Subtracting signals: difference and instrumentation amplifiers

Many sensors produce a small *difference* between two voltages that both sit on a large common level. The bridge of [[electrical/dc-analysis]] is the standard case: its two outputs are each near 2.5 V and differ by a few millivolts. The average of the two inputs is the **common-mode voltage** and their difference is the **differential voltage**. We want to amplify the second and ignore the first.

**The difference amplifier.** One op-amp and four resistors. Input $v_1$ goes through $R_1$ to the inverting input, with $R_2$ as feedback. Input $v_2$ goes through $R_3$ to the non-inverting input, with $R_4$ from there to ground. By superposition:

- With $v_2 = 0$, the circuit is an inverting amplifier: $v_{out} = -\dfrac{R_2}{R_1}v_1$.
- With $v_1 = 0$, the divider gives $v_+ = v_2\dfrac{R_4}{R_3 + R_4}$, which is then amplified by the non-inverting gain $1 + \dfrac{R_2}{R_1}$.

$$v_{out} = v_2\,\frac{R_4}{R_3 + R_4}\left(1 + \frac{R_2}{R_1}\right) - v_1\,\frac{R_2}{R_1}$$

If $R_3 = R_1$ and $R_4 = R_2$ this collapses to

$$v_{out} = \frac{R_2}{R_1}\,(v_2 - v_1)$$

The common-mode voltage cancels exactly, but only if the resistor ratios match exactly. The quality of the cancellation is measured by the **common-mode rejection ratio**:

$$\text{CMRR} = \frac{\text{differential gain}}{\text{common-mode gain}} \qquad\text{usually quoted in dB as } 20\log_{10}\text{CMRR}$$

### Worked example: what 1% resistors do to a difference amplifier

A unity-gain difference amplifier is built with four 10 kΩ resistors of 1% tolerance. Both inputs sit at a common-mode voltage of 2.5 V. In the worst case, how large is the error at the output, and what is the CMRR?

**Worst case.** The errors do most harm when they push the two ratios in opposite directions: $R_2$ high and $R_1$ low, $R_4$ low and $R_3$ high. Take $R_1 = 9.9$, $R_2 = 10.1$, $R_3 = 10.1$, $R_4 = 9.9\ \text{k}\Omega$.

**Common-mode gain.** Put $v_1 = v_2 = v_c$ in the general formula:

$$A_{cm} = \frac{R_4}{R_3 + R_4}\left(1 + \frac{R_2}{R_1}\right) - \frac{R_2}{R_1} = \frac{9.9}{20.0} \times 2.0202 - 1.0202 = -0.0202$$

**Output error.** $2.5\ \text{V} \times 0.0202 = 50\ \text{mV}$.

**CMRR.** The differential gain is very nearly 1, so $\text{CMRR} = 1/0.0202 = 50$, or 34 dB.

If the wanted signal is a 2.5 mV bridge output, the error is twenty times larger than the signal. With 0.1% resistors the error falls to 5 mV, which is still twice the signal. The simple difference amplifier also has a low input resistance ($R_1$ and $R_3$), which would load the bridge. Both problems are solved by the next circuit.

**The instrumentation amplifier.** Add a buffer stage of two op-amps in front, joined by three resistors $R$, $R_G$, $R$ as in the figure. Each input goes straight to a non-inverting input, so the source is not loaded. By the virtual short, the top of $R_G$ is at $v_1$ and the bottom at $v_2$, so the current through it is $i = (v_1 - v_2)/R_G$. No current enters the op-amp inputs, so the same current flows through both resistors $R$. The difference between the two first-stage outputs is therefore

$$v_{o1} - v_{o2} = i\,(R + R_G + R) = (v_1 - v_2)\left(1 + \frac{2R}{R_G}\right)$$

If instead both inputs move together, no current flows in $R_G$ and both outputs simply follow: the common-mode gain of the first stage is exactly 1, whatever the resistor values. So the first stage amplifies the difference by a large factor and the common-mode voltage by 1, *before* the signal reaches the difference stage with its imperfect resistors. The overall gain is

$$G = \left(1 + \frac{2R}{R_G}\right)\frac{R_2}{R_1}$$

set by the single resistor $R_G$. Integrated instrumentation amplifiers contain all of this with resistors trimmed by laser, and achieve CMRR of 100 dB or more.

```figure
caption: The three-op-amp instrumentation amplifier. The input pair amplifies only the difference between v1 and v2, and one resistor, RG, sets the gain.
<svg viewBox="0 0 720 390">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M80 78 L190 78" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M80 322 L190 322" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(230 100)"><path d="M-40 -46L-40 46L48 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><path d="M-32 -22h10M-27 -27v10M-32 22h10" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="translate(230 300)"><path d="M-40 -46L-40 46L48 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><path d="M-32 22h10M-27 17v10M-32 -22h10" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/></g>
  <path d="M278 100 L390 100" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M278 300 L390 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="330" cy="100" r="4.5" fill="#eef3e2"/>
  <circle cx="330" cy="300" r="4.5" fill="#eef3e2"/>
  <path d="M330 100 L330 110" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(330 140) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <g transform="translate(330 200) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/></g>
  <g transform="translate(330 260) rotate(90)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M330 290 L330 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M330 170 L170 170 L170 122 L190 122" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M330 230 L170 230 L170 278 L190 278" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="330" cy="170" r="4.5" fill="#eef3e2"/>
  <circle cx="330" cy="230" r="4.5" fill="#eef3e2"/>
  <text x="352" y="145" fill="#eef3e2" font-size="15">R</text>
  <text x="352" y="205" fill="#e4eeb2" font-size="15" font-weight="600">RG</text>
  <text x="352" y="265" fill="#eef3e2" font-size="15">R</text>
  <g transform="translate(420 100)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M450 100 L490 100 L490 178 L520 178" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="490" cy="100" r="4.5" fill="#eef3e2"/>
  <path d="M490 100 L530 100" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(560 100)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M590 100 L645 100 L645 200" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(420 300)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M450 300 L490 300 L490 222 L520 222" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="490" cy="300" r="4.5" fill="#eef3e2"/>
  <path d="M490 300 L530 300" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(560 300)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M590 300 L630 300 L630 320" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M614 320h32M620 327h20M626 334h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <g transform="translate(560 200)"><path d="M-40 -46L-40 46L48 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><path d="M-32 22h10M-27 17v10M-32 -22h10" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/></g>
  <path d="M608 200 L690 200" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="645" cy="200" r="4.5" fill="#eef3e2"/>
  <text x="420" y="78" fill="#eef3e2" font-size="15" text-anchor="middle">R1</text>
  <text x="560" y="78" fill="#eef3e2" font-size="15" text-anchor="middle">R2</text>
  <text x="420" y="332" fill="#eef3e2" font-size="15" text-anchor="middle">R1</text>
  <text x="560" y="332" fill="#eef3e2" font-size="15" text-anchor="middle">R2</text>
  <text x="76" y="72" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">v1</text>
  <text x="76" y="328" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">v2</text>
  <text x="694" y="190" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">vout</text>
  <text x="230" y="376" fill="#a9bfb2" font-size="14" text-anchor="middle">Input buffers: gain 1 + 2R/RG</text>
  <text x="540" y="376" fill="#a9bfb2" font-size="14" text-anchor="middle">Difference stage: gain R2/R1</text>
</svg>
```

### Worked example: amplifying a strain-gauge bridge

The bridge analysed in [[electrical/dc-analysis]] gives a differential output of 2.50 mV on a common-mode level of 2.5 V. An integrated instrumentation amplifier has $R = 25\ \text{k}\Omega$ internally and a unity-gain difference stage, so $G = 1 + 50\ \text{k}\Omega/R_G$. (a) Choose $R_G$ for a gain of about 1000. (b) Find the output. (c) If the CMRR is 100 dB, how large is the common-mode error compared with the signal?

**(a)** $R_G = \dfrac{50\,000}{1000 - 1} = 50.05\ \Omega$. The nearest 0.1% standard value is 49.9 Ω, giving $G = 1 + 50\,000/49.9 = 1003$.

**(b)** $v_{out} = 1003 \times 2.50\ \text{mV} = 2.51\ \text{V}$.

**(c)** 100 dB is a ratio of $10^5$. The 2.5 V common-mode voltage acts like an unwanted differential input of $2.5/10^5 = 25\ \mu\text{V}$, which is 1% of the 2.5 mV signal. And because the common-mode level of a bridge is constant, this error is a fixed offset that can be removed by calibration.

Compare this with the 50 mV error of the simple difference amplifier: an improvement of two thousand times.

> [!real] Finding a heartbeat under a volt of hum
> The electrical signal of the heart at the skin is about 1 mV. The body also acts as an antenna for the mains wiring around it, and can carry a volt or more of 50 or 60 Hz interference. That interference is almost identical at both recording electrodes, so it is common-mode, while the heartbeat appears as a difference between them. An instrumentation amplifier with a CMRR of 100 dB reduces 1 V of hum to the equivalent of 10 µV, a hundredth of the signal. Every ECG machine, and every wearable that records one, begins with this circuit. See [[biomedical/bioinstrumentation]].

## Integrators and active filters

Replace the feedback resistor of an inverting amplifier with a capacitor $C$. The input current $v_{in}/R$ now flows into the capacitor, and since $i = C\,dv/dt$ with the capacitor voltage equal to $-v_{out}$:

$$\frac{v_{in}}{R} = -C\,\frac{dv_{out}}{dt} \qquad\Rightarrow\qquad v_{out}(t) = -\frac{1}{RC}\int_0^t v_{in}\,dt + v_{out}(0)$$

This is an **integrator**. A constant input makes the output ramp at $-v_{in}/(RC)$ volts per second. It is the circuit that gave the op-amp its name, and it remains the basis of many analogue-to-digital converters and of the integral term in analogue controllers ([[robotics/pid]]).

**A first-order active low-pass filter.** All the amplifier results above hold for impedances. Put a capacitor $C$ in parallel with $R_2$ in the inverting amplifier. The feedback impedance is $Z_2 = \dfrac{R_2}{1 + j\omega R_2 C}$ and

$$H(j\omega) = -\frac{Z_2}{R_1} = -\frac{R_2}{R_1}\cdot\frac{1}{1 + j\omega R_2 C}$$

This is the RC low-pass response of [[electrical/ac-circuits]] with corner frequency $f_c = 1/(2\pi R_2 C)$, but now with gain $R_2/R_1$ in the passband and a low output resistance, so the next stage does not disturb it. That is the advantage of an **active filter** over a passive one: stages can be cascaded without interacting, and no inductors are needed.

**A second-order filter: the Sallen-Key circuit.** One op-amp, two resistors and two capacitors give a second-order low-pass response. The op-amp is a buffer, so $v_{out}$ equals the voltage at its $+$ input. Call the node between the resistors X.

KCL at the $+$ input (current through $R_2$ equals current into $C_2$): $\dfrac{v_X - v_{out}}{R_2} = j\omega C_2\,v_{out}$, so $v_X - v_{out} = j\omega R_2 C_2\,v_{out}$.

KCL at X (current in through $R_1$ equals current out through $R_2$ and through $C_1$ to the output):

$$\frac{v_{in} - v_X}{R_1} = \frac{v_X - v_{out}}{R_2} + j\omega C_1(v_X - v_{out}) = j\omega C_2\,v_{out} + (j\omega)^2 R_2 C_1 C_2\,v_{out}$$

Multiply by $R_1$ and substitute $v_X = v_{out}(1 + j\omega R_2 C_2)$:

$$H = \frac{v_{out}}{v_{in}} = \frac{1}{1 + j\omega C_2(R_1 + R_2) - \omega^2 R_1 R_2 C_1 C_2}$$

This has the standard second-order form $\dfrac{1}{1 - (\omega/\omega_0)^2 + (j/Q)(\omega/\omega_0)}$ with

$$\omega_0 = \frac{1}{\sqrt{R_1 R_2 C_1 C_2}} \qquad Q = \frac{\sqrt{R_1 R_2 C_1 C_2}}{C_2(R_1 + R_2)}$$

With equal resistors $R$ these simplify to $f_0 = \dfrac{1}{2\pi R\sqrt{C_1 C_2}}$ and $Q = \tfrac12\sqrt{C_1/C_2}$. The capacitor ratio sets $Q$ and the resistor sets the frequency, with no inductor anywhere.

```figure
caption: The Sallen-Key low-pass filter. Feedback through C1 sharpens the corner that two plain RC sections would give, producing a second-order response that falls at 40 dB per decade.
<svg viewBox="0 0 720 300">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <path d="M60 150 L100 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(130 150)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M160 150 L240 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(270 150)"><rect x="-30" y="-11" width="60" height="22" rx="2" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/></g>
  <path d="M300 150 L390 150" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="200" cy="150" r="4.5" fill="#eef3e2"/>
  <circle cx="340" cy="150" r="4.5" fill="#eef3e2"/>
  <g transform="translate(430 172)"><path d="M-40 -46L-40 46L48 0Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/><path d="M-32 -22h10M-27 -27v10M-32 22h10" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round"/></g>
  <path d="M478 172 L640 172" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="520" cy="172" r="4.5" fill="#eef3e2"/>
  <circle cx="580" cy="172" r="4.5" fill="#eef3e2"/>
  <path d="M390 194 L372 194 L372 250 L520 250 L520 172" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M340 150 L340 194" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(340 200) rotate(90)"><line x1="-6" y1="-18" x2="-6" y2="18" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/><line x1="6" y1="-18" x2="6" y2="18" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/></g>
  <path d="M340 206 L340 236" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M324 236h32M330 243h20M336 250h8" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M200 150 L200 70 L354 70" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(360 70)"><line x1="-6" y1="-18" x2="-6" y2="18" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/><line x1="6" y1="-18" x2="6" y2="18" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/></g>
  <path d="M366 70 L580 70 L580 172" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="130" y="128" fill="#eef3e2" font-size="15" text-anchor="middle">R1</text>
  <text x="270" y="128" fill="#eef3e2" font-size="15" text-anchor="middle">R2</text>
  <text x="360" y="40" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">C1</text>
  <text x="318" y="206" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">C2</text>
  <text x="56" y="140" fill="#e4eeb2" font-size="15" font-weight="600">vin</text>
  <text x="644" y="162" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">vout</text>
  <text x="470" y="276" fill="#a9bfb2" font-size="13" text-anchor="middle">op-amp wired as a unity-gain buffer</text>
</svg>
```

### Worked example: an anti-alias filter

Before an ADC that samples at 20 kHz, a designer wants a second-order Butterworth low-pass filter with a corner at 1.0 kHz ([[computer/signals-sampling]] explains why). Design it with $R_1 = R_2 = 10\ \text{k}\Omega$ and find its attenuation at 10 kHz.

**Capacitor ratio.** Butterworth means $Q = 1/\sqrt2$. From $Q = \tfrac12\sqrt{C_1/C_2}$, $C_1/C_2 = 4Q^2 = 2$.

**Capacitor values.** $\omega_0 = \dfrac{1}{R\sqrt{C_1 C_2}} = \dfrac{1}{RC_2\sqrt2}$, so

$$C_2 = \frac{1}{2\pi f_0 R\sqrt2} = \frac{1}{2\pi \times 1000 \times 10^4 \times 1.414} = 11.3\ \text{nF} \qquad C_1 = 2C_2 = 22.5\ \text{nF}$$

**Practical values.** Use 22 nF for $C_1$ and two 22 nF capacitors in series (11 nF) for $C_2$. The ratio is then exactly 2, so $Q = 0.707$, and $f_0 = \dfrac{1}{2\pi \times 10^4 \times \sqrt{22 \times 11} \times 10^{-9}} = 1023\ \text{Hz}$.

**Attenuation at 10 kHz.** For a Butterworth response $|H| = 1/\sqrt{1 + (f/f_0)^4}$. With $f/f_0 = 9.77$, $|H| = 1/\sqrt{1 + 9120} = 0.0105$, which is $-39.6\ \text{dB}$. A first-order filter with the same corner would manage only $-20\ \text{dB}$.

## Comparators and hysteresis

Remove the feedback and an op-amp becomes a **comparator**: its output sits at the positive limit if $v_+ > v_-$ and at the negative limit if $v_+ < v_-$. It converts an analogue question (is the temperature above the set point?) into a digital answer. Purpose-built comparator chips are faster than op-amps and have outputs designed to drive logic.

A plain comparator has a weakness. When the input passes slowly through the threshold, any noise on it makes the comparison flip back and forth many times, and the output **chatters**. A relay driven from it would buzz and a counter would count several events instead of one.

The cure is **positive feedback**. Feed a fraction of the output back to the *non-inverting* input, so that when the output switches, it moves the threshold away from the input. The input must then travel back by a definite amount before the output can switch again. The circuit has two thresholds, and the gap between them is the **hysteresis**. It is called a **Schmitt trigger**. Note that the golden rule of equal input voltages does not apply here: the feedback is positive and the output is always saturated.

Take the inverting form: the signal goes to the $-$ input. The $+$ input is fed from a reference $V_{ref}$ through $R_1$ and from the output through $R_2$. Its voltage, by superposition, is

$$v_+ = \frac{V_{ref}R_2 + v_{out}R_1}{R_1 + R_2}$$

That is the threshold, and it takes two values because $v_{out}$ has two states, $V_{OH}$ and $V_{OL}$. The width of the hysteresis is

$$\Delta V = (V_{OH} - V_{OL})\,\frac{R_1}{R_1 + R_2}$$

```figure
caption: The transfer characteristic of the thermostat in the worked example. Once the heater has switched off at 22 °C it stays off until the temperature has fallen to 20 °C, so noise near either threshold cannot make it chatter.
<svg viewBox="0 0 720 340">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="110" y1="270" x2="660" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="110" y1="270" x2="110" y2="60" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="110" y1="270" x2="110" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="110" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">18</text>
  <line x1="201.7" y1="270" x2="201.7" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="201.7" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">19</text>
  <line x1="293.3" y1="270" x2="293.3" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="293.3" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">20</text>
  <line x1="385" y1="270" x2="385" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="385" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">21</text>
  <line x1="476.7" y1="270" x2="476.7" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="476.7" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">22</text>
  <line x1="568.3" y1="270" x2="568.3" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="568.3" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">23</text>
  <line x1="660" y1="270" x2="660" y2="276" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="660" y="293" fill="#a9bfb2" font-size="13" text-anchor="middle">24</text>
  <line x1="104" y1="270" x2="110" y2="270" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="98" y="275" fill="#a9bfb2" font-size="13" text-anchor="end">0 V</text>
  <line x1="104" y1="82.5" x2="110" y2="82.5" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="98" y="87.5" fill="#a9bfb2" font-size="13" text-anchor="end">5 V</text>
  <text x="385" y="318" fill="#a9bfb2" font-size="15" text-anchor="middle">Sensor voltage, shown as temperature (°C)</text>
  <text x="44" y="165" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 44 165)">Comparator output</text>
  <path d="M110 82.5H476.66666666666663V270H660" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M660 270H293.3333333333333V82.5" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="357.5" y1="70.5" x2="430.8" y2="70.5" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <line x1="488.7" y1="142.5" x2="488.7" y2="210" stroke="#e4eeb2" stroke-width="2.5" marker-end="url(#al)"/>
  <line x1="412.5" y1="258" x2="339.2" y2="258" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <line x1="281.3" y1="210" x2="281.3" y2="142.5" stroke="#f0a173" stroke-width="2.5" marker-end="url(#aa)"/>
  <text x="119.2" y="70.5" fill="#eef3e2" font-size="15" font-weight="600">heater on</text>
  <text x="650.8" y="258" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">heater off</text>
  <text x="502.7" y="181.3" fill="#e4eeb2" font-size="14">switches off at 22 °C</text>
  <text x="267.3" y="181.3" fill="#f0a173" font-size="14" text-anchor="end">on at 20 °C</text>
  <text x="385" y="181.3" fill="#a9bfb2" font-size="14" text-anchor="middle">hysteresis</text>
</svg>
```

### Worked example: a thermostat that does not chatter

A temperature sensor circuit gives 0.10 V per °C (2.0 V at 20 °C). A comparator running from 5 V, with an output that swings from 0 V to 5.0 V, must switch a heater on below 20 °C and off above 22 °C. Design the inverting Schmitt trigger.

**Thresholds.** 2.0 V and 2.2 V. The sensor goes to the $-$ input, so the output is high (heater on) when the sensor voltage is below the threshold.

**Hysteresis.** $\Delta V = 0.20 = 5.0 \times \dfrac{R_1}{R_1 + R_2}$, so $\dfrac{R_1}{R_1 + R_2} = 0.040$ and $R_2 = 24R_1$. Choose $R_1 = 10\ \text{k}\Omega$ and $R_2 = 240\ \text{k}\Omega$.

**Reference.** The lower threshold applies when the output is at 0 V: $V_{ref}\dfrac{R_2}{R_1 + R_2} = 2.0$, so $V_{ref} = 2.0 \times \dfrac{250}{240} = 2.083\ \text{V}$.

**Check the upper threshold** (output at 5 V): $\dfrac{2.083 \times 240 + 5.0 \times 10}{250} = 2.20\ \text{V}$. Correct.

**Making the reference.** $V_{ref}$ with its 10 kΩ can be a single divider from the 5 V supply whose Thévenin equivalent is 2.083 V and 10 kΩ. That needs $R_{top} = 10 \times 5/2.083 = 24\ \text{k}\Omega$ and $R_{bottom} = 17.1\ \text{k}\Omega$. Three resistors in total do the whole job.

**Operation.** Starting cold, the heater is on and the threshold is 2.2 V. When the room reaches 22 °C the output goes low and the threshold drops to 2.0 V. The room must now cool by 2 °C before the heater comes back on.

> [!real] From squid nerves to every logic chip
> The Schmitt trigger was devised in the 1930s by Otto Schmitt, an American biophysicist, while he was a student modelling how nerve impulses travel along the giant nerve fibres of squid. A nerve either fires or does not, and once it has fired a small fluctuation cannot un-fire it: that is hysteresis. His circuit is now built into the inputs of microcontrollers and logic chips to clean up slow or noisy signals. The same idea in mechanical form is the snap action of a thermostat switch, which clicks on and off at two slightly different temperatures.

## Real op-amps: the limits that matter

The ideal model fails in specific, predictable ways. A datasheet lists dozens of parameters. These are the ones that most often decide whether a design works.

| Limit | What it is | Typical values | Effect |
|---|---|---|---|
| Input offset voltage $V_{OS}$ | the small input difference needed to make the output zero | 1 µV to 5 mV | appears at the output multiplied by the gain: a DC error |
| Input bias current $I_B$ | small current into each input | 1 pA to 100 nA | flows in the source and feedback resistors and makes a voltage error |
| Gain-bandwidth product (GBW) | open-loop gain falls with frequency, at 20 dB per decade | 1 to 100 MHz | closed-loop bandwidth $=$ GBW $\div$ gain |
| Slew rate (SR) | the fastest the output voltage can change | 0.5 to 50 V/µs | large, fast signals are distorted into triangles |
| Output swing | how close the output can get to the supply rails | within 1.5 V, or "rail-to-rail" | clipping |
| Input common-mode range | the range of input voltages that works | may not include either rail | wrong or reversed output if exceeded |
| Output current | the most the output can supply | 10 to 40 mA | cannot drive low-resistance loads directly |

Two of these deserve a closer look.

**Gain-bandwidth product.** To keep them stable, most op-amps are made so that their open-loop gain falls in inverse proportion to frequency over nearly the whole useful range. The product of gain and frequency is therefore a constant, the GBW. A closed-loop amplifier can only maintain its gain while the op-amp has gain to spare, so its bandwidth is

$$f_{-3\,\text{dB}} = \frac{\text{GBW}}{G}$$

where $G$ is the non-inverting gain $1 + R_2/R_1$. An op-amp with a GBW of 1 MHz gives 100 kHz of bandwidth at a gain of 10 and only 10 kHz at a gain of 100.

**Slew rate.** A sine wave $V_p\sin(2\pi f t)$ has a maximum rate of change of $2\pi f V_p$. The output can follow only if this is less than the slew rate, so the highest frequency at which the full amplitude $V_p$ is available is

$$f_{max} = \frac{SR}{2\pi V_p}$$

GBW limits small signals. Slew rate limits large ones. Both must be checked.

```figure
caption: The open-loop gain of a typical op-amp falls at 20 dB per decade. A closed-loop amplifier holds its set gain only up to the frequency where that line meets the open-loop curve, so gain multiplied by bandwidth is constant.
<svg viewBox="0 0 720 350">
  <defs><marker id="am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker><marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker><marker id="aq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker></defs>
  <line x1="100" y1="290" x2="670" y2="290" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="100" y1="290" x2="100" y2="40" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <line x1="100" y1="290" x2="100" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="100" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <line x1="181.4" y1="290" x2="181.4" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="181.4" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <line x1="262.9" y1="290" x2="262.9" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="262.9" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">100</text>
  <line x1="344.3" y1="290" x2="344.3" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="344.3" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1 k</text>
  <line x1="425.7" y1="290" x2="425.7" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="425.7" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">10 k</text>
  <line x1="507.1" y1="290" x2="507.1" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="507.1" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">100 k</text>
  <line x1="588.6" y1="290" x2="588.6" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="588.6" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">1 M</text>
  <line x1="670" y1="290" x2="670" y2="296" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="670" y="313" fill="#a9bfb2" font-size="13" text-anchor="middle">10 M</text>
  <line x1="94" y1="269.2" x2="100" y2="269.2" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="88" y="274.2" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <line x1="94" y1="227.5" x2="100" y2="227.5" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="88" y="232.5" fill="#a9bfb2" font-size="13" text-anchor="end">20</text>
  <line x1="94" y1="185.8" x2="100" y2="185.8" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="88" y="190.8" fill="#a9bfb2" font-size="13" text-anchor="end">40</text>
  <line x1="94" y1="144.2" x2="100" y2="144.2" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="88" y="149.2" fill="#a9bfb2" font-size="13" text-anchor="end">60</text>
  <line x1="94" y1="102.5" x2="100" y2="102.5" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="88" y="107.5" fill="#a9bfb2" font-size="13" text-anchor="end">80</text>
  <line x1="94" y1="60.8" x2="100" y2="60.8" stroke="#a9bfb2" stroke-width="2" stroke-linecap="round"/>
  <text x="88" y="65.8" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <text x="385" y="338" fill="#a9bfb2" font-size="15" text-anchor="middle">Frequency (Hz, log scale)</text>
  <text x="44" y="165" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 44 165)">Gain (dB)</text>
  <path d="M100 60.83333333333334H181.42857142857144L629.2857142857143 290" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100 185.83333333333331H425.7142857142857L629.2857142857143 290" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100 227.5H507.14285714285717" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="425.7" cy="185.8" r="6" fill="#e4eeb2"/>
  <circle cx="507.1" cy="227.5" r="6" fill="#f0a173"/>
  <circle cx="588.6" cy="269.2" r="5" fill="#eef3e2"/>
  <text x="205.9" y="58.8" fill="#eef3e2" font-size="14" font-weight="600">open-loop gain of the op-amp</text>
  <text x="112.2" y="175.8" fill="#e4eeb2" font-size="14" font-weight="600">gain 100: bandwidth 10 kHz</text>
  <text x="112.2" y="217.5" fill="#f0a173" font-size="14" font-weight="600">gain 10: bandwidth 100 kHz</text>
  <text x="598.6" y="257.2" fill="#eef3e2" font-size="14">GBW = 1 MHz</text>
  <line x1="344.3" y1="165" x2="344.3" y2="179.6" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <line x1="344.3" y1="165" x2="344.3" y2="150.4" stroke="#a9bfb2" stroke-width="2" marker-end="url(#aq)"/>
  <text x="356.5" y="127.5" fill="#a9bfb2" font-size="14">loop gain</text>
</svg>
```

### Worked example: is this op-amp fast enough?

An audio preamplifier needs a gain of 100 for signals up to 20 kHz, with an output of up to 10 V peak. The op-amp on hand has a GBW of 1.0 MHz and a slew rate of 0.5 V/µs. (a) Check the bandwidth. (b) Check the slew rate. (c) Does splitting the gain between two stages help?

**(a)** $f_{-3\,\text{dB}} = 10^6/100 = 10\ \text{kHz}$. At 20 kHz the gain is $100/\sqrt{1 + (20/10)^2} = 44.7$, less than half what is wanted. It fails.

**(b)** A 10 V peak sine at 20 kHz needs $2\pi f V_p = 2\pi \times 20\,000 \times 10 = 1.26 \times 10^6\ \text{V/s} = 1.26\ \text{V/}\mu\text{s}$. The op-amp can manage 0.5 V/µs. It fails again: the full output is available only up to $f_{max} = \dfrac{0.5 \times 10^6}{2\pi \times 10} = 8.0\ \text{kHz}$.

**(c)** Two stages of gain 10 each have a bandwidth of 100 kHz apiece. At 20 kHz each stage has gain $10/\sqrt{1 + 0.2^2} = 9.81$, so the pair gives 96.2, only 4% low. (The overall $-3\ \text{dB}$ point of two identical stages is $100\ \text{kHz} \times \sqrt{\sqrt2 - 1} = 64\ \text{kHz}$.) The bandwidth problem is solved. The slew-rate problem is not: the second stage must still swing 10 V at 20 kHz. The design needs a faster op-amp, with a slew rate of at least 1.3 V/µs and preferably several times that.

> [!real] Slew rate you can hear
> When early integrated op-amps were first used in audio equipment in the 1970s, some amplifiers measured well on steady test tones and still sounded harsh on music. One cause was slew-rate limiting: loud, high-frequency transients asked the output to move faster than it could, producing brief bursts of gross distortion. Audio designers responded by choosing op-amps with slew rates of 10 V/µs or more, which is one reason parts such as the TL072 and NE5532 became standard in mixing desks and guitar pedals.

> [!try] Find the limits on a breadboard
> Build a non-inverting amplifier with a gain of 11 from a general-purpose op-amp, and feed it a small sine wave from a phone's headphone output using a free signal-generator app. Watch the output on an oscilloscope or a sound-card scope. Raise the amplitude until the tops flatten: that is the output swing limit. Then raise the frequency towards 20 kHz at a large amplitude and look for the sine turning into a triangle: that is slew-rate limiting.

## Going deeper

### Where the gain-bandwidth rule comes from

Model the op-amp's open-loop gain as a first-order low-pass response with DC gain $A_0$ and corner frequency $f_p$:

$$A(jf) = \frac{A_0}{1 + jf/f_p}$$

For a typical op-amp $A_0 = 10^5$ and $f_p = 10$ Hz. Above the corner, $|A| \approx A_0 f_p/f$, so $|A| \times f = A_0 f_p$, a constant: the gain-bandwidth product. The gain falls to 1 at $f = \text{GBW}$.

Put this into the feedback formula $G = \dfrac{A}{1 + A\beta}$. Multiply top and bottom by $(1 + jf/f_p)$:

$$G = \frac{A_0}{1 + A_0\beta + jf/f_p} = \frac{A_0}{1 + A_0\beta}\cdot\frac{1}{1 + \dfrac{jf}{f_p(1 + A_0\beta)}}$$

The closed-loop amplifier is itself a first-order low-pass system. Its DC gain is $\dfrac{A_0}{1 + A_0\beta} \approx \dfrac1\beta$ and its corner frequency is $f_p(1 + A_0\beta) \approx A_0 f_p\,\beta$. So

$$\text{gain} \times \text{bandwidth} \approx \frac{1}{\beta} \times A_0 f_p\,\beta = A_0 f_p = \text{GBW}$$

Feedback has traded gain for bandwidth, one for one. The same formula gives the accuracy of the gain. Writing the loop gain as $T = A\beta$,

$$G = \frac{1}{\beta}\cdot\frac{1}{1 + 1/T} \approx \frac{1}{\beta}\left(1 - \frac{1}{T}\right)$$

The fractional gain error is $1/T$. A loop gain of 1000 gives an error of 0.1%. At the closed-loop corner frequency the loop gain has fallen to 1, and the feedback no longer controls anything.

For the inverting amplifier the feedback fraction is still $\beta = R_1/(R_1 + R_2)$, so its bandwidth is GBW divided by $1 + R_2/R_1$, called the **noise gain**, and not by its signal gain $R_2/R_1$.

### Why feedback amplifiers can oscillate

Negative feedback works because the signal fed back opposes the input. But every real amplifier delays its output, and the delay grows with frequency as a phase lag. If, at some frequency, the total lag round the loop reaches $180^\circ$ while the loop gain is still 1 or more, the feedback has become positive: the returning signal reinforces the input and the circuit oscillates on its own. The 20 dB per decade roll-off described above is put there deliberately, because a first-order response never lags by more than $90^\circ$, leaving a safety margin (the **phase margin**) of about $90^\circ$. Capacitive loads and long cables add extra lag and erode that margin, which is why an op-amp driving a long cable may ring or oscillate until a small resistor is put in series with its output. The general theory belongs to control engineering: see [[robotics/feedback]].

### Worked example: a thermocouple amplifier and its error budget

A type K thermocouple produces about 41 µV per °C of temperature difference between its two ends. Design a non-inverting amplifier giving 10 mV/°C for a 3.3 V ADC, and work out how good the op-amp must be. Consider two op-amps: a general-purpose part with $V_{OS} = 2\ \text{mV}$, $A_0 = 10^5$ and GBW = 1 MHz, and a precision part with $V_{OS} = 10\ \mu\text{V}$, $A_0 = 10^6$ and the same GBW.

**(a) Gain and resistors.** $G = \dfrac{10\ \text{mV}}{41\ \mu\text{V}} = 244$. With $R_1 = 1.00\ \text{k}\Omega$, $R_2 = 243\ \text{k}\Omega$ (a standard 1% value) gives exactly $G = 244$ and $244 \times 41\ \mu\text{V} = 10.0\ \text{mV/°C}$.

**(b) Range.** The output reaches 3.3 V at $3.3/0.0100 = 330\ \text{°C}$.

**(c) Offset error.** The offset voltage is in series with the input and is amplified with it. Expressed as temperature it is $V_{OS}/41\ \mu\text{V}$:

- general-purpose: $2000/41 = 49\ \text{°C}$;
- precision: $10/41 = 0.24\ \text{°C}$.

The general-purpose op-amp is useless here without calibration, and its offset would also drift with temperature.

**(d) Gain error.** The loop gain at DC is $T = A_0\beta = A_0/G$. For the general-purpose part $T = 10^5/244 = 410$, an error of $1/410 = 0.24\%$, which is 0.73 °C at 300 °C. For the precision part $T = 4100$ and the error is 0.024%, or 0.07 °C.

**(e) Bandwidth and filtering.** $f_{-3\,\text{dB}} = 10^6/244 = 4.1\ \text{kHz}$, far more than a temperature measurement needs, and every hertz of unnecessary bandwidth lets in noise. Put a capacitor across $R_2$ to make a 10 Hz low-pass filter:

$$C = \frac{1}{2\pi R_2 f_c} = \frac{1}{2\pi \times 243 \times 10^3 \times 10} = 65\ \text{nF} \quad\rightarrow\quad 68\ \text{nF, giving } f_c = 9.6\ \text{Hz}$$

Mains hum at 50 Hz picked up on the thermocouple leads is then reduced to $1/\sqrt{1 + (50/9.6)^2} = 0.19$ of its unfiltered value, about $-14\ \text{dB}$.

**(f) Verdict.** With the precision op-amp the total error from the amplifier is about a third of a degree, dominated by offset. The lesson is general: for small DC signals, offset voltage decides the choice of op-amp. For fast or large signals, GBW and slew rate decide it. A real thermocouple instrument must also measure the temperature of the cold end of the thermocouple and add it on, since the thermocouple responds only to the difference.

## Explore it

```lab
title: Will the op-amp keep up?
intro: Set the gain you want and the op-amp's two speed limits, then sweep the signal frequency to see where the amplifier runs out.
var f = 5 | 0.1..100 step 0.1 | Signal frequency | kHz
var G = 100 | 1..1000 step 1 | Closed-loop gain wanted |
var gbw = 1 | 0.1..50 step 0.1 | Gain-bandwidth product | MHz
var sr = 0.5 | 0.1..50 step 0.1 | Slew rate | V/µs
var Vp = 10 | 0.1..12 step 0.1 | Output amplitude wanted (peak) | V
out bw = gbw*1000/G | Small-signal bandwidth | kHz
out Ga = G/sqrt(1 + (f/bw)^2) | Actual gain at this frequency |
out err = 100*(1 - Ga/G) | Gain shortfall | %
out fmax = sr*1000/(2*pi*Vp) | Highest frequency at full amplitude | kHz
out Vmax = min(Vp, sr*1000/(2*pi*f)) | Largest undistorted output at this frequency | V
out srn = 2*pi*f*Vp/1000 | Slew rate this signal needs | V/µs
plot Ga vs f | Actual gain against frequency
line Gt = G*0.7071 | 3 dB below the gain wanted
try: The starting values are the audio preamplifier from the worked example. Find the frequency where the gain curve crosses the line, and compare with GBW divided by gain. Now set the frequency to 20 kHz and find the smallest GBW and the smallest slew rate that make the amplifier meet its specification with less than 5% gain shortfall. Which of the two limits depends on the output amplitude, and why?
```

## Formulas to know

- $\dfrac{v_{out}}{v_{in}} = \dfrac{A}{1 + A\beta} \approx \dfrac{1}{\beta}$ :: closed-loop gain with negative feedback: set by the feedback fraction, not the op-amp
- $G = 1 + \dfrac{R_2}{R_1}$ :: gain of the non-inverting amplifier
- $G = -\dfrac{R_2}{R_1}$ :: gain of the inverting amplifier; its input resistance is $R_1$
- $v_{out} = -R_f\left(\dfrac{v_1}{R_1} + \dfrac{v_2}{R_2}\right)$ :: summing amplifier: each input has its own independent gain
- $G = \left(1 + \dfrac{2R}{R_G}\right)\dfrac{R_2}{R_1}$ :: gain of the three-op-amp instrumentation amplifier
- $v_{out} = -\dfrac{1}{RC}\displaystyle\int v_{in}\,dt$ :: the op-amp integrator
- $f_0 = \dfrac{1}{2\pi R\sqrt{C_1 C_2}} \qquad Q = \tfrac12\sqrt{\dfrac{C_1}{C_2}}$ :: Sallen-Key low-pass filter with equal resistors
- $\Delta V = (V_{OH} - V_{OL})\,\dfrac{R_1}{R_1 + R_2}$ :: hysteresis width of a Schmitt trigger
- $f_{-3\,\text{dB}} = \dfrac{\text{GBW}}{1 + R_2/R_1}$ :: closed-loop bandwidth from the gain-bandwidth product
- $f_{max} = \dfrac{SR}{2\pi V_p}$ :: highest frequency at which a sine of peak amplitude $V_p$ escapes slew-rate distortion

## Watch out

- The golden rules apply only with negative feedback and an unsaturated output. In a comparator or Schmitt trigger the two inputs are not at the same voltage.
- An op-amp cannot produce an output beyond its supply rails, and many cannot get within a volt or more of them. An amplifier asked for 6 V from a 5 V supply clips.
- The input resistance of an inverting amplifier is $R_1$, not infinity. It loads the source.
- Offset voltage is multiplied by the non-inverting (noise) gain, even in an inverting amplifier.
- A difference amplifier rejects common-mode voltage only as well as its resistors are matched. For bridge sensors use an instrumentation amplifier.
- Bandwidth is GBW divided by gain. A high-gain stage is a slow stage. Split large gains between two stages.
- Check slew rate separately from bandwidth. A signal can be inside the bandwidth and still too large and fast for the output to follow.
- On a single supply the signal must be biased between the rails. An op-amp powered from 0 V and 5 V cannot output a negative voltage.

## Check yourself

1. [mcq] In an ideal op-amp circuit with negative feedback, the voltage between the two input terminals is
   - ( ) equal to the input signal
   - ( ) equal to the output divided by the closed-loop gain
   - (x) practically zero
   - ( ) equal to the supply voltage
   > The output adjusts until $v_+ - v_- = v_{out}/A$, which is negligible because $A$ is enormous. This is the virtual short.
2. [mcq] A buffer (voltage follower) has a gain of 1. Its purpose is to
   - ( ) invert the signal
   - ( ) filter out noise
   - (x) present a very high resistance to the source and a very low resistance to the load
   - ( ) increase the signal voltage
   > It prevents loading: it draws almost no current from the source but can supply current to the load.
3. [mcq] In an inverting amplifier, the inverting input is called a virtual ground because
   - ( ) it is connected to ground by a wire
   - (x) feedback holds it at 0 V although it is not connected to ground
   - ( ) no signal ever reaches it
   - ( ) the op-amp output is at ground
   > The non-inverting input is grounded and feedback forces the inverting input to the same voltage, but no current flows from that node to ground.
4. [mcq] Why is an instrumentation amplifier preferred to a single-op-amp difference amplifier for a bridge sensor?
   - ( ) It uses fewer components
   - ( ) It has a lower gain
   - (x) It has very high input resistance and much better common-mode rejection
   - ( ) It does not need a power supply
   > Its input buffers do not load the bridge, and they amplify the difference before the resistor-matched stage, so resistor mismatch matters far less.
5. [mcq] Positive feedback is added to a comparator to
   - ( ) increase its gain
   - ( ) make its output linear
   - (x) give it two thresholds, so noise near the switching point cannot cause chatter
   - ( ) reduce its power consumption
   > Hysteresis moves the threshold away from the input when the output switches, so the input must move back by a definite amount to switch it again.
6. [mcq] An op-amp has a gain-bandwidth product of 5 MHz. Used as a non-inverting amplifier with a gain of 50, its bandwidth is about
   - ( ) 5 MHz
   - ( ) 250 MHz
   - (x) 100 kHz
   - ( ) 50 kHz
   > Bandwidth $= \text{GBW}/G = 5\ \text{MHz}/50 = 100\ \text{kHz}$.
7. [mcq] A large sine wave at the output of an amplifier looks more and more like a triangle wave as its frequency is raised. The cause is
   - ( ) input offset voltage
   - ( ) insufficient common-mode rejection
   - (x) slew-rate limiting
   - ( ) input bias current
   > The output cannot change faster than the slew rate, so the steep parts of the sine are replaced by straight ramps.
8. [num] A non-inverting amplifier has $R_1 = 3.3\ \text{k}\Omega$ (to ground) and $R_2 = 47\ \text{k}\Omega$ (feedback). Find its gain.
   = 15.2 ± 0.2 | calc: 1+47/3.3
   > $G = 1 + R_2/R_1 = 1 + 47/3.3 = 15.2$.
9. [num] An inverting amplifier has $R_1 = 4.7\ \text{k}\Omega$ and $R_2 = 22\ \text{k}\Omega$. Find the output voltage, in volts, for an input of 0.30 V.
   = -1.4 ± 0.02 V | calc: -22/4.7*0.3
   > $v_{out} = -\dfrac{R_2}{R_1}v_{in} = -4.68 \times 0.30 = -1.40\ \text{V}$.
10. [num] An op-amp integrator has $R = 100\ \text{k}\Omega$ and $C = 1.0\ \mu\text{F}$ and starts at 0 V. A constant input of 0.50 V is applied. Find the output after 2.0 s, in volts.
   = -10 ± 0.1 V | calc: -0.5*2/(100e3*1e-6)
   > $v_{out} = -\dfrac{1}{RC}\int v_{in}\,dt = -\dfrac{0.50 \times 2.0}{0.10} = -10\ \text{V}$. It ramps at $-5$ V/s.
11. [num] An inverting amplifier has $R_1 = 10\ \text{k}\Omega$, with $R_2 = 100\ \text{k}\Omega$ in parallel with 1.5 nF as feedback. Find the corner frequency of this low-pass filter in hertz.
   = 1061 ± 12 Hz | calc: 1/(2*pi*100e3*1.5e-9)
   > $f_c = \dfrac{1}{2\pi R_2 C} = \dfrac{1}{2\pi \times 10^5 \times 1.5 \times 10^{-9}} = 1061\ \text{Hz}$. The passband gain is $-10$.
12. [num] An op-amp with an offset voltage of 2.0 mV is used in a non-inverting amplifier with a gain of 200. Find the DC error at the output in volts.
   = 0.4 ± 0.005 V | calc: 0.002*200
   > Offset is amplified like a signal at the input: $2.0\ \text{mV} \times 200 = 0.40\ \text{V}$.
13. [num] An op-amp has a slew rate of 13 V/µs. Find the highest frequency, in kilohertz, at which it can deliver an undistorted sine wave of 10 V peak.
   = 207 ± 3 kHz | calc: 13e6/(2*pi*10)/1000
   > $f_{max} = \dfrac{SR}{2\pi V_p} = \dfrac{13 \times 10^6}{2\pi \times 10} = 207\ \text{kHz}$.
14. [num] A photodiode sends 2.0 µA into the virtual ground of an op-amp whose feedback resistor is 470 kΩ. Find the magnitude of the output voltage in volts.
   = 0.94 ± 0.01 V | calc: 2e-6*470e3
   > All the photocurrent flows through the feedback resistor: $|v_{out}| = iR_f = 2.0 \times 10^{-6} \times 470 \times 10^3 = 0.94\ \text{V}$. This current-to-voltage converter is called a transimpedance amplifier.
15. [num] An instrumentation amplifier has $R = 25\ \text{k}\Omega$, $R_G = 100\ \Omega$ and a difference stage with $R_2/R_1 = 2$. Find its overall gain.
   = 1002 ± 5 | calc: (1+2*25e3/100)*2
   > $G = \left(1 + \dfrac{2 \times 25\,000}{100}\right) \times 2 = 501 \times 2 = 1002$.
16. [num] A three-input summing amplifier is used as a digital-to-analogue converter. $R_f = 10\ \text{k}\Omega$ and the input resistors are 10 kΩ, 20 kΩ and 40 kΩ. The first and third inputs are at 3.3 V and the second at 0 V. Find the output in volts.
   = -4.13 ± 0.05 V | calc: -(3.3*10/10+0*10/20+3.3*10/40)
   > $v_{out} = -R_f\left(\dfrac{3.3}{10} + \dfrac{0}{20} + \dfrac{3.3}{40}\right)$ with resistances in kΩ $= -(3.30 + 0.825) = -4.13\ \text{V}$. The op-amp needs a negative supply to produce this.
17. [num] An inverting Schmitt trigger has $R_1 = 10\ \text{k}\Omega$ from a 2.5 V reference and $R_2 = 100\ \text{k}\Omega$ from the output, which swings between 0 V and 5.0 V. Find the upper threshold in volts.
   = 2.73 ± 0.03 V | calc: (2.5*100+5*10)/110
   > $v_+ = \dfrac{V_{ref}R_2 + v_{out}R_1}{R_1 + R_2} = \dfrac{250 + 50}{110} = 2.73\ \text{V}$ with the output high. The lower threshold is $250/110 = 2.27\ \text{V}$, so the hysteresis is 0.45 V.
18. [num] An op-amp has an open-loop gain of $2.0 \times 10^4$ at the signal frequency. It is used in a non-inverting amplifier designed for a gain of 100. Find the actual gain.
   = 99.5 ± 0.2 | calc: 100/(1+100/2e4)
   > $G = \dfrac{A}{1 + A\beta}$ with $\beta = 0.01$: $G = \dfrac{20\,000}{1 + 200} = 99.5$. The loop gain is 200, so the error is about $1/200 = 0.5\%$.
19. [num] A Sallen-Key low-pass filter has $R_1 = R_2 = 4.7\ \text{k}\Omega$, $C_1 = 47\ \text{nF}$ and $C_2 = 22\ \text{nF}$. Find $f_0$ in hertz.
   = 1053 ± 12 Hz | calc: 1/(2*pi*4.7e3*sqrt(47e-9*22e-9))
   > $f_0 = \dfrac{1}{2\pi R\sqrt{C_1C_2}} = \dfrac{1}{2\pi \times 4700 \times \sqrt{47 \times 22} \times 10^{-9}} = 1053\ \text{Hz}$, with $Q = \tfrac12\sqrt{47/22} = 0.73$, close to Butterworth.
20. [num] A difference amplifier is built with four nominally equal 100 kΩ resistors, but $R_4$ (from the non-inverting input to ground) is actually 101 kΩ. Both inputs are at 5.0 V. Find the output voltage in millivolts.
   = 24.9 ± 0.5 mV | calc: (101/(100+101)*(1+100/100)-100/100)*5*1000
   > $A_{cm} = \dfrac{R_4}{R_3 + R_4}\left(1 + \dfrac{R_2}{R_1}\right) - \dfrac{R_2}{R_1} = \dfrac{101}{201} \times 2 - 1 = 0.00498$. Output $= 5.0 \times 0.00498 = 24.9\ \text{mV}$. A 1% error in one resistor gives a CMRR of only about 200 (46 dB).
21. [num] A gain of 1000 is needed with as much bandwidth as possible, using op-amps with a GBW of 10 MHz. Three identical non-inverting stages of gain 10 are cascaded. Find the overall $-3\ \text{dB}$ bandwidth in kilohertz. (For $n$ identical first-order stages, the overall bandwidth is the single-stage bandwidth multiplied by $\sqrt{2^{1/n} - 1}$.)
   = 510 ± 6 kHz | calc: 10e6/10*sqrt(2^(1/3)-1)/1000
   > Each stage: $10\ \text{MHz}/10 = 1.0\ \text{MHz}$. Three stages: $1.0\ \text{MHz} \times \sqrt{2^{1/3} - 1} = 1.0 \times 0.510 = 510\ \text{kHz}$. A single stage of gain 1000 would have only 10 kHz.
22. [num] A type K thermocouple (41 µV/°C) is amplified by a precision op-amp circuit with a gain of 244. The op-amp's offset voltage is 25 µV and its open-loop DC gain is $5.0 \times 10^5$. Find the total worst-case error, in °C, at a reading of 250 °C, adding the offset error and the gain error.
   = 0.73 ± 0.02 °C | calc: 25/41+250*244/5e5
   > Offset: $25/41 = 0.61\ \text{°C}$. Gain error: loop gain $T = 5 \times 10^5/244 = 2049$, so the error is $1/2049 = 0.049\%$ of 250 °C $= 0.12\ \text{°C}$. Total 0.73 °C.
23. [open] Using the two golden rules, derive the gain of the inverting amplifier and explain why its input resistance is $R_1$ while that of the non-inverting amplifier is practically infinite.
   > Mark scheme: non-inverting input grounded, so by the virtual short the inverting input is at 0 V; current in $R_1$ is $v_{in}/R_1$; no current enters the op-amp, so the same current flows in $R_2$; hence $v_{out} = 0 - (v_{in}/R_1)R_2$, gain $-R_2/R_1$. The source drives $R_1$ whose other end is at virtual ground, so it supplies $v_{in}/R_1$: input resistance $R_1$. In the non-inverting amplifier the source connects only to the op-amp's input, which draws no current, so the input resistance is that of the op-amp input itself (megohms to gigaohms or more).
24. [open] A student builds a light-activated switch with a comparator, a light sensor and a relay. At dusk the relay buzzes for several minutes. Explain why, and describe how to fix it, including how you would choose the size of the fix.
   > Mark scheme: at dusk the sensor voltage crosses the threshold very slowly; noise and flicker on the signal (and supply disturbance when the relay switches) take it back and forth across the single threshold many times, so the output chatters. Fix: add positive feedback (a resistor from output to the non-inverting input) to make a Schmitt trigger with two thresholds. Choose the hysteresis $\Delta V = (V_{OH} - V_{OL})R_1/(R_1 + R_2)$ to be comfortably larger than the peak-to-peak noise on the sensor signal, but small compared with the day-to-night signal change so the switching levels remain close to the intended one. A low-pass filter on the sensor signal also helps, and a flyback diode and supply decoupling reduce disturbance from the relay.
25. [open] Explain why a feedback amplifier's gain multiplied by its bandwidth is constant, and state one consequence for the design of a high-gain amplifier.
   > Mark scheme: the op-amp's open-loop gain falls in inverse proportion to frequency, $|A| \approx \text{GBW}/f$; feedback fixes the closed-loop gain at $1/\beta$ only while the loop gain $A\beta$ is much greater than 1; the closed-loop response turns over where $|A| = 1/\beta$, i.e. at $f = \beta \times \text{GBW}$; so gain × bandwidth $= (1/\beta)(\beta\,\text{GBW}) = \text{GBW}$. A full answer derives the closed-loop pole from $A = A_0/(1 + jf/f_p)$. Consequence: a single stage of gain 1000 from a 1 MHz op-amp has only 1 kHz bandwidth, and its gain accuracy degrades as loop gain falls; so divide the gain among several stages, or choose a faster op-amp.

## Key terms

- **Operational amplifier**: a high-gain differential amplifier intended to be used with feedback.
- **Open-loop gain**: the gain of the op-amp alone, from the difference between its inputs to its output.
- **Closed-loop gain**: the gain of the complete circuit with feedback applied, set by external components.
- **Negative feedback**: returning part of the output to the inverting input so that it opposes the input.
- **Loop gain**: the product $A\beta$; the larger it is, the more accurately feedback controls the circuit.
- **Virtual ground**: a node held at 0 V by feedback without being connected to ground.
- **Common-mode voltage**: the average of the two input voltages of a differential amplifier.
- **Common-mode rejection ratio**: the ratio of differential gain to common-mode gain, usually in decibels.
- **Instrumentation amplifier**: a differential amplifier with buffered inputs, gain set by one resistor, and high common-mode rejection.
- **Active filter**: a filter built from resistors, capacitors and an amplifier, needing no inductors.
- **Comparator**: a circuit whose output is high or low according to which of its two inputs is larger.
- **Hysteresis**: the separation between the switch-on and switch-off thresholds of a Schmitt trigger.
- **Input offset voltage**: the small voltage that must be applied between the inputs to bring the output to zero.
- **Gain-bandwidth product**: the constant product of an op-amp's gain and the frequency at which that gain is available.
- **Slew rate**: the maximum rate of change of an op-amp's output voltage.
