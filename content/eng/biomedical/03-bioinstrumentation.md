---
id: bioinstrumentation
title: Bioinstrumentation: measuring the body's electrical signals
stage: Signals from the body
minutes: 95
summary: Explain where biopotentials come from, read an ECG, and design the electrodes, instrumentation amplifier, filters and isolation needed to record a one-millivolt signal safely from a person.
real: How a 1 mV heartbeat is picked out from volts of mains interference
keywords: ecg, ekg, electrocardiogram, biopotential, electrode, heart rate monitor, how to measure heart rate with arduino, ecg circuit, ad8232, instrumentation amplifier, common mode rejection, cmrr, mains hum, 50 hz noise, my ecg signal is noisy, emg, muscle sensor, eeg, driven right leg, notch filter, high pass filter, low pass filter, electrical safety, leakage current, isolation, nernst equation, action potential, qrs, einthoven
builds: heart rate monitor, ecg monitor, muscle sensor, emg controlled prosthetic hand, smart watch, eeg headband, biofeedback game, exoskeleton glove, reaction timer, sleep tracker, lie detector
prereq: none
---

## First look

Every heartbeat begins as an electrical event. A wave of voltage change sweeps through the heart muscle and, a fraction of a second later, the muscle contracts. A tiny part of that voltage reaches the skin, where it measures about one thousandth of a volt. The same skin carries several volts of interference picked up from the mains wiring in the walls, an electrode offset of hundreds of millivolts, and noise from every other muscle. Recording the heart's signal is a problem of finding one millivolt in a storm.

This lesson shows how engineers solve it. You will see where the body's electrical signals come from and how to read the electrocardiogram (ECG). You will model the electrode as a circuit element, work out how interference gets in, derive the gain of the instrumentation amplifier that rejects it, design the filters, and calculate the leakage currents that decide whether a device is safe to connect to a person. The same chain, with different numbers, records muscle signals to control a prosthetic hand and brain signals for a sleep tracker. The circuit ideas build on [[foundations/circuits]] and are taken further in [[electrical/op-amps]].

## Where biopotentials come from

Every living cell keeps a voltage across its outer membrane. Pumps in the membrane move ions so that the fluid inside the cell is rich in potassium ions ($\text{K}^+$) and the fluid outside is rich in sodium ions ($\text{Na}^+$). The resting membrane lets potassium leak through but hardly any sodium. Potassium diffuses outwards down its concentration gradient, carrying positive charge out and leaving the inside negative. The voltage grows until its electrical pull on the ions balances diffusion. That balance point is given by the **Nernst equation**:

$$E = \frac{RT}{zF}\,\ln\frac{c_{out}}{c_{in}}$$

Here $E$ is the potential of the inside relative to the outside, $R = 8.314\ \text{J/(mol K)}$ is the gas constant, $T$ is the absolute temperature, $z$ is the charge number of the ion, $F = 96\,485\ \text{C/mol}$ is the Faraday constant, and $c_{out}$ and $c_{in}$ are the ion concentrations outside and inside. The same equation governs batteries, as you can see in [[materials/electrochemistry]].

### Worked example: the resting potential of a heart muscle cell

A heart muscle cell has a potassium concentration of 140 mmol/L inside and 4 mmol/L outside. Body temperature is 310 K. Find the Nernst potential for potassium.

First the thermal voltage:

$$\frac{RT}{F} = \frac{8.314 \times 310}{96\,485} = 0.0267\ \text{V} = 26.7\ \text{mV}$$

With $z = +1$:

$$E_K = 26.7 \times \ln\frac{4}{140} = 26.7 \times (-3.555) = -95\ \text{mV}$$

The measured resting potential of heart muscle is about $-90\ \text{mV}$, close to this value because the resting membrane is permeable mainly to potassium. A small sodium leak makes it slightly less negative. The same sum for sodium (145 mmol/L outside, 12 mmol/L inside) gives $+67\ \text{mV}$, which is where the voltage heads when sodium channels open.

Nerve and muscle cells are **excitable**. If the membrane voltage is pushed past a threshold, sodium channels snap open, sodium rushes in and the inside swings positive within a millisecond: this is **depolarisation**. Potassium channels then restore the resting voltage: **repolarisation**. The whole event is an **action potential**, and it spreads to neighbouring membrane like a flame along a fuse. In heart muscle the action potential lasts about 0.3 s, far longer than in nerve.

While one region of tissue is depolarised and the next is still at rest, current flows between them through the surrounding salty fluid. The body is a conductor, so these currents set up small voltage differences everywhere, including on the skin. A **biopotential** is such a voltage, recorded between two points on the body.

| Signal | Source | Amplitude at the skin | Useful frequencies |
|---|---|---|---|
| ECG (electrocardiogram) | heart muscle | about 1 mV | 0.05 to 150 Hz |
| EMG (electromyogram) | skeletal muscle | 0.05 to 5 mV | 20 to 500 Hz |
| EEG (electroencephalogram) | brain | 10 to 100 µV | 0.5 to 50 Hz |
| EOG (electro-oculogram) | movement of the eye | 0.05 to 3 mV | 0 to 30 Hz |

All are small, all are slow by electronic standards, and all come from a source with a high and variable impedance: the skin.

## The electrocardiogram

At each instant the heart's electrical activity can be summarised, to a good approximation, by a single vector: an electric dipole that points from depolarised tissue towards resting tissue. As the wave of activity sweeps through the heart, this **heart vector** grows, swings round and shrinks. Each pair of electrodes sees the component of the vector along the line that joins them.

The trace has a standard shape, and each part has a mechanical meaning.

- The **P wave** is depolarisation of the atria, the two small upper chambers. It is about 0.1 to 0.2 mV high.
- The **QRS complex** is depolarisation of the ventricles, the main pumping chambers. Its sharp peak, the R wave, is about 1 mV, and the whole complex lasts 0.06 to 0.10 s.
- The **T wave** is repolarisation of the ventricles.

The gap between P and QRS, the **PR interval** (normally 0.12 to 0.20 s), is the delay introduced by the conduction tissue between atria and ventricles, which gives the ventricles time to fill. The **QT interval**, about 0.35 to 0.44 s at resting rates, spans the electrical activity of the ventricles. The heart rate follows from the time $T_{RR}$ between successive R waves:

$$HR = \frac{60}{T_{RR}}\ \text{beats per minute}$$

```figure
caption: Two beats of a normal ECG. The P wave, QRS complex and T wave mark the electrical events of each beat, and the time between R peaks gives the heart rate.
<svg viewBox="0 0 720 400">
  <line x1="80" y1="344" x2="670" y2="344" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="344" x2="80" y2="60" stroke="#a9bfb2" stroke-width="2"/>
  <text x="375" y="390" fill="#a9bfb2" font-size="15" text-anchor="middle">Time (s)</text>
  <text x="28" y="200" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 28 200)">Voltage (mV)</text>
  <text x="80" y="364" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="250" y="364" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <text x="420" y="364" fill="#a9bfb2" font-size="13" text-anchor="middle">1.0</text>
  <text x="590" y="364" fill="#a9bfb2" font-size="13" text-anchor="middle">1.5</text>
  <text x="68" y="255" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="68" y="170" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <text x="68" y="85" fill="#a9bfb2" font-size="13" text-anchor="end">1.0</text>
  <path d="M74 250 H80 M74 165 H80 M74 80 H80 M250 344 V350 M420 344 V350 M590 344 V350" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M80 250 L116.7 250 L129 249.5 L133 247.9 L135.8 245.5 L138.5 241.7 L141.2 236.6 L143.9 231.1 L146.6 226.5 L148 225.2 L150.7 225 L153.4 227.5 L156.2 232.4 L158.9 238 L161.6 242.8 L164.3 246.2 L167 248.3 L171.1 249.6 L183.4 250 L194.2 252.2 L195.6 255.1 L197 258.9 L198.3 260.6 L199.7 254.9 L201 237 L202.4 205.1 L203.8 162.7 L205.1 119.4 L206.5 88.8 L207.5 81.7 L209.2 105.1 L210.6 147.8 L211.9 197.1 L213.3 239.9 L214.6 267.7 L216 279 L217.4 277.4 L218.7 269.4 L220.1 260.9 L221.4 255 L222.8 251.8 L224.2 250.5 L235 249.2 L241.8 247.6 L245.9 245.9 L251.4 241.9 L255.4 237.6 L259.5 231.9 L263.6 225.2 L267.7 217.8 L271.8 210.6 L275.8 204.5 L278.6 201.5 L281.3 199.6 L284 199 L286.7 199.6 L289.4 201.5 L293.5 206.4 L297.6 213 L301.7 220.3 L305.8 227.5 L309.8 233.9 L313.9 239.2 L319.4 244.1 L324.8 247.1 L328.9 248.4 L338.4 249.7 L350.6 250 L387.4 250 L399.6 249.7 L405 247.9 L407.8 245.5 L410.5 241.7 L413.2 236.6 L415.9 231.1 L418.6 226.5 L420 225.2 L422.7 225 L425.4 227.5 L428.2 232.4 L430.9 238 L433.6 242.8 L436.3 246.2 L439 248.3 L443.1 249.6 L455.4 250 L466.2 252.2 L467.6 255.1 L469 258.9 L470.3 260.6 L471.7 254.9 L473 237 L474.4 205.1 L475.8 162.7 L477.1 119.4 L478.5 88.8 L479.5 81.7 L481.2 105.1 L482.6 147.8 L483.9 197.1 L485.3 239.9 L486.6 267.7 L488 279 L489.4 277.4 L490.7 269.4 L492.1 260.9 L493.4 255 L494.8 251.8 L496.2 250.5 L507 249.2 L513.8 247.6 L517.9 245.9 L523.4 241.9 L527.4 237.6 L531.5 231.9 L535.6 225.2 L539.7 217.8 L543.8 210.6 L547.8 204.5 L550.6 201.5 L553.3 199.6 L556 199 L558.7 199.6 L561.4 201.5 L565.5 206.4 L569.6 213 L573.7 220.3 L577.8 227.5 L581.8 233.9 L585.9 239.2 L591.4 244.1 L596.8 247.1 L600.9 248.4 L610.4 249.7 L622.6 250 L658 250" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="149" y="210" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">P</text>
  <text x="186" y="278" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Q</text>
  <text x="188" y="92" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">R</text>
  <text x="230" y="296" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">S</text>
  <text x="284" y="184" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">T</text>
  <path d="M207.5 50 V62 M479.5 50 V62 M207.5 56 H479.5" stroke="#f0a173" stroke-width="2" fill="none"/>
  <text x="343" y="42" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">R to R: 0.80 s, so 75 beats per minute</text>
  <path d="M406 292 V304 M464 292 V304 M406 298 H464" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="398" y="303" fill="#a9bfb2" font-size="14" text-anchor="end">PR 0.17 s</text>
  <path d="M495 292 V304 M464 298 H495" stroke="#eef3e2" stroke-width="2" fill="none"/>
  <text x="504" y="303" fill="#eef3e2" font-size="14">QRS 0.09 s</text>
  <path d="M464 314 V326 M597 314 V326 M464 320 H597" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="606" y="325" fill="#a9bfb2" font-size="14">QT 0.39 s</text>
</svg>
```

### Leads

A **lead** is one voltage difference between electrode positions. The three classic limb leads use electrodes on the right arm (RA), left arm (LA) and left leg (LL):

$$V_I = V_{LA} - V_{RA}, \qquad V_{II} = V_{LL} - V_{RA}, \qquad V_{III} = V_{LL} - V_{LA}$$

Adding the first and third gives $V_I + V_{III} = V_{LL} - V_{RA} = V_{II}$. This is Kirchhoff's voltage law round the triangle of electrodes, known as **Einthoven's law**. The limbs act as wires to the corners of the trunk, so the three leads behave as the sides of an equilateral triangle with the heart at its centre. Lead I looks along the horizontal, lead II along a line $60^\circ$ below it, and lead III along a line $120^\circ$ below it. If the heart vector has magnitude $M$ and points at an angle $\theta$ below the horizontal (towards the patient's left), each lead sees its projection, a dot product (see [[foundations/vectors]]):

$$V_I = M\cos\theta, \qquad V_{II} = M\cos(\theta - 60^\circ), \qquad V_{III} = M\cos(\theta - 120^\circ)$$

A full clinical ECG adds more leads, including six electrodes across the chest, to view the heart from twelve directions.

```figure
caption: Einthoven's triangle, seen from the front. Each lead measures the component of the heart vector along one side. A vector at 60 degrees lies along lead II, so lead II sees all of it and leads I and III see half each.
<svg viewBox="0 0 720 350">
  <defs>
    <marker id="ea" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
    <marker id="eh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <line x1="244" y1="70" x2="474" y2="70" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ea)"/>
  <line x1="237" y1="82" x2="352" y2="281" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ea)"/>
  <line x1="483" y1="82" x2="368" y2="281" stroke="#eef3e2" stroke-width="2.5" marker-end="url(#ea)"/>
  <circle cx="230" cy="70" r="11" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="490" cy="70" r="11" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="360" cy="295" r="11" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="208" y="75" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">RA</text>
  <text x="512" y="75" fill="#eef3e2" font-size="15" font-weight="600">LA</text>
  <text x="360" y="332" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">LL</text>
  <path d="M360 145 V72 M395 205.6 V72" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 5" fill="none"/>
  <line x1="360" y1="70" x2="395" y2="70" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <line x1="360" y1="145" x2="395" y2="205.6" stroke="#f0a173" stroke-width="4" marker-end="url(#eh)"/>
  <circle cx="360" cy="145" r="5" fill="#f0a173"/>
  <text x="360" y="46" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Lead I sees 0.6 mV</text>
  <text x="270" y="186" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Lead II</text>
  <text x="280" y="208" fill="#a9bfb2" font-size="14" text-anchor="end">sees 1.2 mV</text>
  <text x="450" y="186" fill="#eef3e2" font-size="15" font-weight="600">Lead III</text>
  <text x="440" y="208" fill="#a9bfb2" font-size="14">sees 0.6 mV</text>
  <text x="30" y="140" fill="#f0a173" font-size="15" font-weight="600">Heart vector</text>
  <text x="30" y="162" fill="#f0a173" font-size="14">1.2 mV at 60°</text>
  <text x="570" y="150" fill="#eef3e2" font-size="14">I = LA − RA</text>
  <text x="570" y="176" fill="#eef3e2" font-size="14">II = LL − RA</text>
  <text x="570" y="202" fill="#eef3e2" font-size="14">III = LL − LA</text>
  <text x="570" y="236" fill="#e4eeb2" font-size="15" font-weight="600">I + III = II</text>
  <text x="30" y="332" fill="#a9bfb2" font-size="13">Arrows point to the positive electrode</text>
</svg>
```

### Worked example: finding the heart's electrical axis

At the peak of the R wave a recording shows 0.60 mV in lead I and 1.20 mV in lead II. Find lead III, and the magnitude and direction of the heart vector.

Einthoven's law gives $V_{III} = V_{II} - V_I = 0.60\ \text{mV}$.

Expand the lead II projection: $V_{II} = M\cos\theta\cos 60^\circ + M\sin\theta\sin 60^\circ$. Since $M\cos\theta = V_I$,

$$M\sin\theta = \frac{V_{II} - 0.5\,V_I}{\sin 60^\circ} = \frac{1.20 - 0.30}{0.866} = 1.039\ \text{mV}$$

$$\tan\theta = \frac{1.039}{0.60} \quad\Rightarrow\quad \theta = 60^\circ, \qquad M = \sqrt{0.60^2 + 1.039^2} = 1.20\ \text{mV}$$

The vector points $60^\circ$ below the horizontal, towards the left leg. This direction is the heart's **electrical axis**, and values between about $-30^\circ$ and $+90^\circ$ are regarded as normal. It also explains why lead II is the usual choice for a single-lead monitor: it lies closest to the normal axis and so shows the tallest R wave.

> [!real] From buckets of salt water to a watch
> The Dutch physiologist Willem Einthoven recorded the first practical ECGs in the early 1900s with a string galvanometer: a silver-coated quartz fibre in a strong magnetic field, which moved when the heart's current passed through it. Patients sat with both hands and one foot in buckets of salt solution, which served as electrodes. He named the P, Q, R, S and T waves and received the Nobel Prize in 1924. In 2018 the Apple Watch Series 4 put a single-lead ECG on the wrist: one electrode is the back of the watch on one arm, the other is the crown touched by a finger of the opposite hand, which gives lead I.

## Electrodes: where ions meet electrons

Inside the body, current is carried by ions. In a wire it is carried by electrons. An **electrode** is the place where one changes into the other, by a chemical reaction at the surface of a metal in contact with an electrolyte (a conducting gel, or sweat).

The standard is the **silver/silver chloride** (Ag/AgCl) electrode: silver coated with silver chloride, in a gel containing chloride ions. Its reaction passes current easily in both directions, so its voltage stays steady when small currents flow. It is cheap enough to be disposable.

Three features of any electrode matter to the circuit designer.

1. **Half-cell potential.** A metal in an electrolyte develops a contact voltage, as in a battery. Two identical electrodes should cancel, but in practice a pair shows a DC offset that can reach tens or hundreds of millivolts and drifts slowly. Performance standards for ECG equipment require the amplifier to tolerate $\pm 300\ \text{mV}$. The offset is hundreds of times larger than the signal.
2. **Impedance.** The interface behaves like a resistance $R_d$ in parallel with a capacitance $C_d$, in series with the resistance $R_s$ of the gel and skin. At low frequencies the capacitor is an open circuit and the impedance is about $R_s + R_d$. At high frequencies it short-circuits $R_d$ and the impedance falls towards $R_s$. Through prepared skin with gel the impedance at 10 Hz is a few kilohms to a few tens of kilohms. Through dry skin it can be hundreds of kilohms or more, and it differs from one electrode to the next.
3. **Motion artefact.** If the electrode slides or the skin stretches, the charge distribution at the interface is disturbed and the offset voltage changes. The result is a slow, large swing in the baseline, mostly below 1 Hz but reaching into the ECG band.

Gelled electrodes give low impedance and good signals but dry out after a day or so. **Dry electrodes** (metal pads, conductive fabric or rubber) are convenient for wearables but have high and uneven impedance. As you will now see, that places demands on the amplifier.

## Why the measurement is hard: interference

Your body is a conductor surrounded by mains wiring. Between the body and the nearby live conductors there is a small stray capacitance, of the order of a few picofarads. An alternating voltage across a capacitor drives a current, so a small **displacement current** flows into the body at mains frequency:

$$i_d = 2\pi f\,C_b\,V_{mains}$$

This current finds its way to the circuit's common terminal through whichever electrode connects the body to it. If that connection has impedance $Z_G$, the whole body sits at a voltage

$$V_{cm} = i_d\,Z_G$$

above the circuit's common. This voltage appears equally at both measuring electrodes, so it is called the **common-mode voltage**. The wanted signal is the **differential voltage** $V_d = V_2 - V_1$ between them.

An ideal difference amplifier responds only to $V_d$. A real one has a differential gain $G_d$ and a small unwanted common-mode gain $G_{cm}$. Their ratio is the **common-mode rejection ratio**:

$$\text{CMRR} = \frac{G_d}{G_{cm}}, \qquad \text{CMRR in dB} = 20\log_{10}\frac{G_d}{G_{cm}}$$

A common-mode voltage $V_{cm}$ has the same effect on the output as a differential input of $V_{cm}/\text{CMRR}$.

There is a second and often larger route. Each electrode impedance, $Z_1$ or $Z_2$, forms a potential divider with the amplifier's input impedance $Z_{in}$. If the electrode impedances differ, the two inputs receive slightly different fractions of $V_{cm}$. For $Z_{in}$ much larger than $Z_1$ and $Z_2$, input 1 receives $V_{cm}(1 - Z_1/Z_{in})$ and input 2 receives $V_{cm}(1 - Z_2/Z_{in})$, so the difference is

$$V_{err} = V_{cm}\,\frac{Z_1 - Z_2}{Z_{in}}$$

Unequal electrodes turn common-mode voltage into a false differential signal before the amplifier can reject it. The only defences are a very high input impedance, well-matched electrodes, and a small $V_{cm}$ in the first place.

### Worked example: how much mains hum reaches the ECG

A person is connected to a battery-powered ECG amplifier. The stray capacitance between the body and the 230 V, 50 Hz mains wiring is 2 pF. The reference electrode has an impedance of 50 kΩ. The two measuring electrodes have impedances of 30 kΩ and 10 kΩ. The amplifier has an input impedance of 5 MΩ and a CMRR of 80 dB. Find the hum, referred to the input, by each route.

Displacement current:

$$i_d = 2\pi \times 50 \times 2 \times 10^{-12} \times 230 = 1.45 \times 10^{-7}\ \text{A} = 0.145\ \mu\text{A}$$

Common-mode voltage: $V_{cm} = 0.145 \times 10^{-6} \times 50 \times 10^{3} = 7.2\ \text{mV}$.

Through the amplifier's finite CMRR (80 dB is a ratio of $10^4$): $7.2\ \text{mV}/10^4 = 0.72\ \mu\text{V}$.

Through the electrode imbalance:

$$V_{err} = 7.2\ \text{mV} \times \frac{20\ \text{k}\Omega}{5\ \text{M}\Omega} = 29\ \mu\text{V}$$

The imbalance route is 40 times worse than the amplifier itself, and 29 µV is about 3% of a 1 mV R wave, a clearly visible ripple. Now replace the gel electrodes with dry ones that differ by 200 kΩ: the error becomes $7.2\ \text{mV} \times 200/5000 = 290\ \mu\text{V}$, which would bury the P wave. To bring that back to 10 µV the input impedance must be at least $7.2\ \text{mV} \times 200\ \text{k}\Omega/10\ \mu\text{V} = 145\ \text{M}\Omega$. Front ends designed for dry electrodes have input impedances of gigaohms.

> [!try] See your own common-mode voltage
> Touch the tip of an oscilloscope probe, or the input of a battery-powered audio amplifier, with one finger. The large 50 Hz wave you see is your body's mains pick-up, often a volt or more because the only path to ground is through the probe's own impedance. Now touch the ground clip with your other hand and watch it collapse. That is the effect of a low-impedance reference electrode. Only do this with battery-powered or properly earthed test equipment, and never touch mains wiring.

## The instrumentation amplifier

The amplifier needs three things at once: very high input impedance on both inputs, high and stable differential gain, and very low common-mode gain. The circuit that provides them is the three-op-amp **instrumentation amplifier**.

Recall the two rules for an ideal op-amp with negative feedback: no current flows into its inputs, and the output adjusts until the two inputs are at the same voltage.

```figure
caption: The three-op-amp instrumentation amplifier. The input stage amplifies only the difference between the electrodes, because a common-mode voltage puts no voltage across the gain resistor. The second stage subtracts.
<svg viewBox="0 0 720 400">
  <path d="M200 60 V140 L280 100 Z M200 260 V340 L280 300 Z M520 160 V240 L600 200 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="208" y="86" fill="#eef3e2" font-size="16">+</text>
  <text x="208" y="126" fill="#eef3e2" font-size="16">−</text>
  <text x="208" y="286" fill="#eef3e2" font-size="16">−</text>
  <text x="208" y="326" fill="#eef3e2" font-size="16">+</text>
  <text x="528" y="186" fill="#eef3e2" font-size="16">−</text>
  <text x="528" y="226" fill="#eef3e2" font-size="16">+</text>
  <path d="M110 80 H200 M110 320 H200" stroke="#e4eeb2" stroke-width="3" fill="none" stroke-linecap="round"/>
  <text x="98" y="85" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">v₁</text>
  <text x="98" y="325" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">v₂</text>
  <text x="20" y="56" fill="#a9bfb2" font-size="14">Electrode 1</text>
  <text x="20" y="352" fill="#a9bfb2" font-size="14">Electrode 2</text>
  <path d="M280 100 H360 M320 170 H180 V120 H200 M320 230 H180 V280 H200 M280 300 H360" stroke="#eef3e2" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <path d="M320 100 l-8 6 l16 12 l-16 12 l16 12 l-16 12 l16 10 l-8 6" stroke="#eef3e2" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <path d="M320 170 l-8 6 l16 12 l-16 12 l16 12 l-16 12 l8 6" stroke="#e4eeb2" stroke-width="3" fill="none" stroke-linejoin="round"/>
  <path d="M320 230 l-8 6 l16 12 l-16 12 l16 12 l-16 12 l16 10 l-8 6" stroke="#eef3e2" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <text x="340" y="141" fill="#eef3e2" font-size="15">R₁</text>
  <text x="340" y="206" fill="#e4eeb2" font-size="16" font-weight="600">R<tspan dy="5" font-size="13">G</tspan></text>
  <text x="340" y="271" fill="#eef3e2" font-size="15">R₁</text>
  <path d="M360 100 l6 -8 l12 16 l12 -16 l12 16 l12 -16 l10 16 l6 -8 H470 V180 H520" stroke="#eef3e2" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <path d="M360 300 l6 -8 l12 16 l12 -16 l12 16 l12 -16 l10 16 l6 -8 H470 V220 H520" stroke="#eef3e2" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <path d="M470 100 H500 l6 -8 l12 16 l12 -16 l12 16 l12 -16 l10 16 l6 -8 H640 V200" stroke="#eef3e2" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <path d="M470 300 H500 l6 -8 l12 16 l12 -16 l12 16 l12 -16 l10 16 l6 -8 H620 V326 M606 326 H634 M611 333 H629 M616 340 H624" stroke="#eef3e2" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <text x="395" y="80" fill="#eef3e2" font-size="15" text-anchor="middle">R₂</text>
  <text x="395" y="282" fill="#eef3e2" font-size="15" text-anchor="middle">R₂</text>
  <text x="535" y="80" fill="#eef3e2" font-size="15" text-anchor="middle">R₃</text>
  <text x="535" y="282" fill="#eef3e2" font-size="15" text-anchor="middle">R₃</text>
  <text x="650" y="338" fill="#a9bfb2" font-size="14">0 V</text>
  <line x1="600" y1="200" x2="694" y2="200" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round"/>
  <text x="672" y="186" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">Out</text>
  <circle cx="320" cy="100" r="4" fill="#eef3e2"/>
  <circle cx="320" cy="170" r="4" fill="#eef3e2"/>
  <circle cx="320" cy="230" r="4" fill="#eef3e2"/>
  <circle cx="320" cy="300" r="4" fill="#eef3e2"/>
  <circle cx="470" cy="100" r="4" fill="#eef3e2"/>
  <circle cx="470" cy="300" r="4" fill="#eef3e2"/>
  <circle cx="640" cy="200" r="4" fill="#eef3e2"/>
  <text x="250" y="386" fill="#a9bfb2" font-size="14" text-anchor="middle">Stage 1: high-impedance inputs, gain</text>
  <text x="560" y="386" fill="#a9bfb2" font-size="14" text-anchor="middle">Stage 2: subtracts</text>
</svg>
```

**Stage 1.** Each electrode drives the non-inverting input of its own op-amp, so the electrodes see only the op-amps' very high input impedance. Feedback forces the inverting inputs to follow, so the top of the gain resistor $R_G$ is at $v_1$ and the bottom is at $v_2$. The current through $R_G$ is

$$i = \frac{v_1 - v_2}{R_G}$$

No current enters the op-amp inputs, so this same current flows through both resistors $R_1$. The op-amp outputs are therefore

$$v_{o1} = v_1 + iR_1, \qquad v_{o2} = v_2 - iR_1$$

$$v_{o2} - v_{o1} = (v_2 - v_1) - 2iR_1 = (v_2 - v_1)\left(1 + \frac{2R_1}{R_G}\right)$$

Now apply a pure common-mode input, $v_1 = v_2 = V_{cm}$. Then $i = 0$ and both outputs equal $V_{cm}$. The first stage amplifies the difference by $1 + 2R_1/R_G$ but passes the common-mode voltage with a gain of exactly one, whatever the resistor values. This is the key property.

**Stage 2.** The third op-amp is a difference amplifier. With matched resistor pairs its output is $(R_3/R_2)(v_{o2} - v_{o1})$, and it rejects the common-mode voltage that stage 1 passed on. Overall,

$$v_{out} = \left(1 + \frac{2R_1}{R_G}\right)\frac{R_3}{R_2}\,(v_2 - v_1)$$

A single resistor $R_G$ sets the gain without disturbing the matching. Integrated instrumentation amplifiers put the three op-amps and laser-trimmed resistors on one chip and leave $R_G$ to the user. For the widely used INA128, for example, $G = 1 + 50\ \text{k}\Omega/R_G$.

### Worked example: choosing the gains

An ECG amplifier runs from a single 3.3 V supply with its reference at mid-supply, 1.65 V. The instrumentation amplifier's output can swing 1.5 V either side of the reference. Its gain is $G = 1 + 50\ \text{k}\Omega/R_G$. The electrode offset may reach $\pm 300\ \text{mV}$. The system needs an overall gain of 1000 so that a 1 mV R wave becomes 1 V. Choose the first-stage gain, $R_G$, and the gain of the stage that follows.

The first stage amplifies the electrode offset along with the signal. To keep the output within its swing:

$$G_1 \times 0.300\ \text{V} \le 1.5\ \text{V} \quad\Rightarrow\quad G_1 \le 5$$

For $G_1 = 5$: $R_G = 50\ \text{k}\Omega/(5 - 1) = 12.5\ \text{k}\Omega$.

After the first stage a high-pass filter removes the amplified offset, which is DC. The remaining gain, $1000/5 = 200$, can then be applied safely by an ordinary op-amp stage.

This is the standard architecture: modest gain first, where the common-mode rejection is won; remove the offset; then apply the bulk of the gain. Trying to take a gain of 1000 in one step would need the offset to be below 1.5 mV, which no electrode pair can guarantee.

> [!real] Muscle signals that drive a prosthetic hand
> A myoelectric prosthetic hand is controlled by the EMG of the muscles that remain in the forearm. Two electrode pairs sit inside the socket against the skin, one over the muscles that used to close the hand and one over those that opened it. Each signal passes through an instrumentation amplifier and a band-pass filter of about 20 to 500 Hz, is rectified and smoothed to give its envelope, and is compared with a threshold. Tensing one muscle group closes the hand; tensing the other opens it. Hobby muscle-sensor boards do the same and output the envelope for a microcontroller to read. The mechanics of the hand itself are in [[biomedical/biomaterials]].

## Filtering and digitising

The amplified signal still contains things that are not ECG. Each occupies a different part of the frequency range, so filters can separate them.

| Unwanted component | Frequency | Remedy |
|---|---|---|
| Electrode offset | DC | high-pass filter |
| Baseline wander from breathing and movement | below about 0.5 Hz | high-pass filter |
| Mains interference | 50 or 60 Hz | CMRR, shielding, notch filter |
| Muscle (EMG) noise | 20 to 500 Hz | low-pass filter; ask the person to relax |

The simplest filters are a resistor and a capacitor. Both kinds have the **cut-off frequency**

$$f_c = \frac{1}{2\pi RC}$$

at which the gain has fallen to $1/\sqrt{2} = 0.707$. For a sine wave of frequency $f$ the gains are (see [[electrical/ac-circuits]]):

$$|H_{LP}| = \frac{1}{\sqrt{1 + (f/f_c)^2}}, \qquad |H_{HP}| = \frac{f/f_c}{\sqrt{1 + (f/f_c)^2}}$$

The choice of cut-off frequencies is a trade between removing interference and preserving the shape of the waveform. A **diagnostic** ECG, used to measure the shape of the trace, keeps 0.05 to 150 Hz. A **monitoring** ECG, used to watch rhythm and rate, keeps about 0.5 to 40 Hz: it loses fine detail but is far more robust against movement and mains. A heart-rate detector can use an even narrower band around the QRS complex, about 5 to 15 Hz.

```figure
caption: The gain of a monitoring ECG channel made from a first-order high-pass filter at 0.5 Hz and a first-order low-pass filter at 40 Hz. Drift is removed well, but the gain at 50 Hz is still 0.62, so a gentle low-pass filter alone cannot remove mains hum.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="290" x2="660" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="290" x2="90" y2="84" stroke="#a9bfb2" stroke-width="2"/>
  <text x="375" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Frequency (Hz, logarithmic scale)</text>
  <text x="36" y="190" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 36 190)">Gain</text>
  <text x="90" y="310" fill="#a9bfb2" font-size="13" text-anchor="middle">0.01</text>
  <text x="202" y="310" fill="#a9bfb2" font-size="13" text-anchor="middle">0.1</text>
  <text x="314" y="310" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="426" y="310" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="538" y="310" fill="#a9bfb2" font-size="13" text-anchor="middle">100</text>
  <text x="650" y="310" fill="#a9bfb2" font-size="13" text-anchor="middle">1000</text>
  <text x="78" y="295" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="195" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <text x="78" y="95" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <path d="M84 190 H90 M84 90 H90 M202 290 V296 M314 290 V296 M426 290 V296 M538 290 V296 M650 290 V296" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="280" y="90" width="213" height="200" fill="#2f6b54" opacity="0.5"/>
  <path d="M90 286 L101 285 L112 284 L124 282 L135 280 L146 277 L157 274 L168 270 L180 265 L191 259 L202 251 L213 241 L224 230 L236 216 L247 200 L258 183 L269 165 L280 148 L292 133 L303 121 L314 111 L325 104 L336 99 L348 96 L359 94 L370 93 L387 92 L404 93 L415 94 L426 96 L437 99 L448 104 L460 111 L471 121 L482 133 L493 148 L504 165 L516 183 L527 200 L538 216 L549 229 L560 241 L572 251 L583 259 L594 265 L605 270 L616 274 L628 277 L639 280 L650 282" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="504" y1="96" x2="504" y2="290" stroke="#f0a173" stroke-width="3" stroke-dasharray="6 5"/>
  <circle cx="504" cy="166" r="6" fill="#f0a173"/>
  <text x="516" y="124" fill="#f0a173" font-size="15" font-weight="600">Mains 50 Hz</text>
  <text x="516" y="146" fill="#f0a173" font-size="14">gain still 0.62</text>
  <path d="M280 56 V68 M493 56 V68 M280 62 H493" stroke="#e4eeb2" stroke-width="2" fill="none"/>
  <text x="386" y="48" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">ECG kept: 0.5 to 40 Hz</text>
  <path d="M100 56 V68 M270 56 V68 M100 62 H270" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="185" y="48" fill="#a9bfb2" font-size="14" text-anchor="middle">Offset and drift</text>
  <path d="M514 56 V68 M650 56 V68 M514 62 H650" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="582" y="48" fill="#a9bfb2" font-size="14" text-anchor="middle">Muscle noise</text>
</svg>
```

### Worked example: designing the filters

Design first-order filters for a monitoring ECG: a high-pass at 0.5 Hz using a 1.0 µF capacitor, and a low-pass at 40 Hz using a 10 kΩ resistor. Then find how well they remove baseline wander at 0.2 Hz and mains hum at 50 Hz.

High-pass: $R = 1/(2\pi f_c C) = 1/(2\pi \times 0.5 \times 1.0 \times 10^{-6}) = 318\ \text{k}\Omega$. Use 330 kΩ.

Low-pass: $C = 1/(2\pi f_c R) = 1/(2\pi \times 40 \times 10^{4}) = 0.40\ \mu\text{F}$. Use 390 nF.

Baseline wander at 0.2 Hz: $f/f_c = 0.4$, so

$$|H_{HP}| = \frac{0.4}{\sqrt{1 + 0.4^2}} = 0.37$$

Mains at 50 Hz: $f/f_c = 1.25$, so

$$|H_{LP}| = \frac{1}{\sqrt{1 + 1.25^2}} = 0.62$$

The high-pass filter does a fair job. The low-pass filter barely touches the hum, because a first-order filter rolls off slowly and 50 Hz is just above the cut-off. This is why hum is fought mainly at the input, with common-mode rejection, and then with a sharp **notch filter** that removes a narrow band at the mains frequency, or with a higher-order low-pass filter. Today both are usually done in software after sampling.

The high-pass filter also has a time constant $RC = 1/(2\pi f_c) = 0.32\ \text{s}$. After a large disturbance, such as an electrode being bumped, the trace takes several time constants to return to the baseline. At the diagnostic cut-off of 0.05 Hz the time constant is 3.2 s, which is why diagnostic recordings need the patient to lie still.

### From volts to numbers

A microcontroller's analogue-to-digital converter (ADC) turns the filtered voltage into numbers (see [[computer/signals-sampling]]). Two choices matter.

**Sampling rate.** The sampling rate must be more than twice the highest frequency present, and a low-pass filter ahead of the ADC must remove anything above half the sampling rate, or it will fold back into the signal band as aliasing. Monitoring ECGs are typically sampled at 250 Hz and diagnostic ones at 500 Hz or more.

**Resolution.** An $N$-bit converter with full-scale range $V_{FS}$ has steps of $V_{FS}/2^N$. Dividing by the gain gives the smallest change at the electrodes that the system can represent.

### Worked example: is a 10-bit converter good enough?

An amplifier with a gain of 1000 feeds a 10-bit ADC with a 5.0 V range. Find the step size referred to the electrodes, and the number of steps spanned by a 1 mV R wave and by a 0.1 mV P wave. Compare the step with the thermal noise of a 100 kΩ electrode resistance over a 150 Hz bandwidth at 310 K.

Step at the ADC: $5.0/2^{10} = 4.88\ \text{mV}$. Referred to the input: $4.88\ \text{mV}/1000 = 4.9\ \mu\text{V}$.

R wave: $1\ \text{mV}/4.9\ \mu\text{V} = 205$ steps. P wave: 20 steps.

Any resistance $R$ at temperature $T$ generates a random noise voltage with root-mean-square value $v_n = \sqrt{4kTRB}$ in a bandwidth $B$, where $k = 1.38 \times 10^{-23}\ \text{J/K}$ is the Boltzmann constant:

$$v_n = \sqrt{4 \times 1.38 \times 10^{-23} \times 310 \times 10^{5} \times 150} = 0.51\ \mu\text{V}$$

A 10-bit converter is adequate for finding heartbeats and measuring intervals, but a P wave drawn with only 20 levels looks stepped. The quantisation step is ten times the thermal noise, so the converter, not physics, limits the detail. A 12-bit converter with a 3.3 V range gives 0.81 µV steps and is a better match.

## Electrical safety

Electricity harms by passing current through tissue. For current at mains frequency flowing from hand to hand for about a second, the typical effects are as follows.

| Current | Effect |
|---|---|
| about 1 mA | threshold of perception |
| about 10 mA | "let-go" current: the hand muscles contract and the person cannot release the conductor |
| about 100 mA | ventricular fibrillation: the heart's rhythm breaks down and it stops pumping |

These are currents, not voltages. The current that flows depends on the resistance of the path. The inside of the body is a good conductor, a few hundred ohms from limb to limb. Dry, intact skin is the main barrier, typically tens to hundreds of kilohms at a small contact. Wet skin, or skin that has been cleaned, abraded and gelled for an electrode, has a much lower resistance: preparing someone for an ECG deliberately removes the body's best protection. The body is also most sensitive to currents at about 50 to 60 Hz, the mains frequencies.

Shock through the skin is called **macroshock**. If a conductor leads directly to the heart, as a catheter or a pacing wire does, the whole current is concentrated in the heart muscle and currents a thousand times smaller are dangerous. This is **microshock**, and it is why the medical equipment standard IEC 60601-1 limits the leakage current through a patient connection of the highest class (type CF, for direct cardiac use) to 10 µA in normal operation. For equipment that connects only to the body surface (type BF) the limit is 100 µA.

**Leakage current** flows even through good insulation, because any two conductors separated by insulation form a capacitor. Engineers control it in three ways.

- **Isolation.** The part connected to the patient has no conducting path to mains or to earth. It is powered by a battery or through an isolating transformer, and signals cross the barrier by light (optocouplers), by radio, or by magnetic or capacitive couplers designed for the purpose.
- **Current limiting.** Resistors in series with each electrode lead limit the current that can flow under any fault.
- **Protective earthing and insulation** of all mains parts, with two independent layers of protection so that no single fault makes the device dangerous.

> [!watch] Safety rules for any build that touches a person
> Power the whole circuit from batteries. Never attach electrodes to a person while any part of the system is connected to the mains, and that includes a laptop on its charger connected by USB, a bench power supply or a mains-powered oscilloscope. Use a battery-powered laptop or a wireless link to view the signal. Put a resistor of 100 kΩ or more in series with each electrode lead. Never place electrodes so that a fault current could pass across the chest of someone with an implanted device. Circuits like these are for learning. They are not medical devices and must not be used to diagnose or monitor anyone's health.

### Worked example: leakage through a stray capacitance

A mains-powered instrument has 200 pF of stray capacitance between its 230 V, 50 Hz supply wiring and a patient lead. (a) Find the leakage current if the patient is earthed elsewhere. (b) Find the largest stray capacitance that keeps the leakage below 10 µA. (c) A person touches a 230 V conductor with one hand while the other hand rests on an earthed pipe. Estimate the current for a total path resistance of 100 kΩ (dry skin) and of 1 kΩ (wet skin).

(a) The capacitor is the only significant impedance in the path:

$$i = 2\pi f C V = 2\pi \times 50 \times 200 \times 10^{-12} \times 230 = 14.5\ \mu\text{A}$$

This exceeds the 10 µA limit for cardiac connections, though the capacitance is only that of a few centimetres of cable.

(b) $C_{max} = \dfrac{10 \times 10^{-6}}{2\pi \times 50 \times 230} = 138\ \text{pF}$.

(c) Dry: $230/10^{5} = 2.3\ \text{mA}$, a painful shock above the perception threshold. Wet: $230/10^{3} = 230\ \text{mA}$, well into the fibrillation range. The same voltage is a nuisance or a killer depending on the skin.

For comparison, a battery-powered hobby circuit with a 9 V supply and 470 kΩ in series with each of two electrodes can pass at most $9/(940 \times 10^{3}) = 9.6\ \mu\text{A}$ even if everything else fails.

> [!real] Why hospital equipment carries a heart symbol
> Medical devices are marked with a symbol for the class of their patient connections: a figure of a person in a box for type BF, and a heart in a box for type CF. Equipment that may stay connected during defibrillation, such as an ECG monitor, carries extra paddle marks, and its inputs are built to survive the several thousand volts of a defibrillator pulse without passing the energy on to the electronics or stealing it from the patient.

## Going deeper

### How good can the subtraction be?

The second stage rejects common-mode voltage only if its resistor ratios match exactly. Suppose each of its four resistors has a fractional tolerance $\delta$. In the worst case the two ratios differ by $4\delta$, and analysis of the difference amplifier gives

$$\text{CMRR}_{diff} \approx \frac{1 + G_2}{4\delta}$$

where $G_2 = R_3/R_2$ is its gain. The first stage has differential gain $G_1$ and common-mode gain 1, so it improves the ratio by a factor $G_1$:

$$\text{CMRR}_{total} \approx G_1\,\frac{1 + G_2}{4\delta}$$

### Worked example: rejection with real resistors

An instrumentation amplifier is built from separate parts with 1% resistors. The second stage has unity gain. Find the worst-case CMRR, in dB, of the second stage alone, of the whole amplifier with a first-stage gain of 5, and with a first-stage gain of 100. What changes with 0.1% resistors?

Second stage alone: $\text{CMRR} = (1 + 1)/(4 \times 0.01) = 50$, which is $20\log_{10}50 = 34\ \text{dB}$. A 10 mV common-mode hum would appear as 200 µV. This is useless for ECG.

With $G_1 = 5$: $\text{CMRR} = 5 \times 50 = 250$, or 48 dB.

With $G_1 = 100$: $\text{CMRR} = 5000$, or 74 dB.

With 0.1% resistors each figure improves by a factor of ten, 20 dB: 54 dB, 68 dB and 94 dB.

Two lessons follow. The gain of the first stage buys rejection directly, which pulls against the limit that electrode offset places on that gain. And discrete resistors cannot match the laser-trimmed networks inside an integrated instrumentation amplifier, which reach 100 dB or more. This is why ECG front ends use a purpose-made chip, often with the offset removed by a feedback loop so that the first-stage gain can be as high as 100.

### The driven right leg

Instead of connecting the reference electrode straight to the circuit common, most ECG amplifiers drive it. The common-mode voltage is sensed, for example at the midpoint of two equal resistors $R_a$ placed between the outputs of the first stage. An inverting amplifier with feedback resistor $R_f$ produces $v_o = -(2R_f/R_a)\,V_{cm}$, and this output is connected to the body through the right-leg electrode, whose impedance is $R_{RL}$. The displacement current $i_d$ must flow through that electrode, so

$$V_{cm} = i_d R_{RL} + v_o = i_d R_{RL} - \frac{2R_f}{R_a}V_{cm}$$

$$V_{cm} = \frac{i_d\,R_{RL}}{1 + 2R_f/R_a}$$

Negative feedback has divided the common-mode voltage by $1 + 2R_f/R_a$. With $i_d = 0.145\ \mu\text{A}$ and $R_{RL} = 100\ \text{k}\Omega$ the undriven voltage would be 14.5 mV. With $R_f = 5\ \text{M}\Omega$ and $R_a = 25\ \text{k}\Omega$ the factor is 401 and $V_{cm}$ falls to 36 µV. The circuit also improves safety: the body is connected to the electronics through a resistance, not directly, and the amplifier saturates and limits the current if a fault raises the body's voltage. Like any feedback loop it can oscillate if the gain is too high, a topic taken up in [[robotics/feedback]].

### Finding heartbeats in software

A heart-rate monitor must turn a noisy trace into a list of beat times. The classic method, published by Pan and Tompkins in 1985, shows how much a chain of simple operations can do. Band-pass the signal at about 5 to 15 Hz, where the QRS complex has most of its energy and the P wave, T wave and baseline wander have little. Differentiate, to emphasise steep slopes. Square each sample, to make everything positive and exaggerate large values. Average over a moving window of about 150 ms, roughly the width of a QRS complex. Then compare with a threshold that adapts to recent peaks, and ignore anything within 200 ms of the last beat, because the heart cannot respond again that quickly. Every step runs comfortably on a small microcontroller, using the filters described in [[computer/signals-sampling]].

## Explore it

```lab
title: How much mains hum gets in?
intro: Set up the electrodes and the amplifier, and see which route lets the most 50 Hz interference reach the signal.
var logZ = 7 | 6..10 step 0.1 | Amplifier input impedance, as a power of ten | log₁₀ Ω
var dZ = 20 | 0..300 step 5 | Difference between the two electrode impedances | kΩ
var Rg = 50 | 5..500 step 5 | Reference electrode impedance | kΩ
var Cb = 2 | 0.5..10 step 0.5 | Stray capacitance from body to mains | pF
var CMRR = 80 | 40..120 step 2 | Amplifier CMRR | dB
out id = 2*pi*50*Cb*230e-6 | Displacement current into the body | µA
out Vcm = id*Rg | Common-mode voltage | mV
out Vdiv = Vcm*1e6*dZ/10^logZ | Hum from electrode imbalance | µV
out Vamp = Vcm*1000/10^(CMRR/20) | Hum from finite CMRR | µV
out hum = Vdiv + Vamp | Total hum at the input | µV
out pct = hum/10 | Hum as a percentage of a 1 mV R wave | %
plot Vdiv, Vamp vs logZ | Hum by each route against input impedance
try: With the starting values, which route dominates? Predict the input impedance at which the two routes are equal, then find it on the plot. Now model dry electrodes by setting the imbalance to 200 kΩ and the reference impedance to 300 kΩ. What input impedance and CMRR do you need to keep the hum below 1% of the R wave?
```

## Formulas to know

- $E = \dfrac{RT}{zF}\ln\dfrac{c_{out}}{c_{in}}$ :: Nernst potential of an ion across a membrane; $RT/F$ is 26.7 mV at body temperature
- $HR = \dfrac{60}{T_{RR}}$ :: heart rate in beats per minute from the R to R interval in seconds
- $V_I + V_{III} = V_{II}$ :: Einthoven's law for the three limb leads
- $i_d = 2\pi f\,C_b\,V_{mains}$ :: displacement current coupled into the body, and leakage current through any stray capacitance
- $\text{CMRR} = \dfrac{G_d}{G_{cm}}$ :: common-mode rejection ratio; in decibels it is $20\log_{10}$ of this
- $V_{err} = V_{cm}\,\dfrac{Z_1 - Z_2}{Z_{in}}$ :: common-mode voltage turned into a false signal by unequal electrode impedances
- $G = \left(1 + \dfrac{2R_1}{R_G}\right)\dfrac{R_3}{R_2}$ :: gain of the three-op-amp instrumentation amplifier
- $f_c = \dfrac{1}{2\pi RC}$ :: cut-off frequency of a first-order RC filter
- $|H_{LP}| = \dfrac{1}{\sqrt{1 + (f/f_c)^2}}$ :: gain of a first-order low-pass filter at frequency $f$
- $v_n = \sqrt{4kTRB}$ :: thermal noise voltage of a resistance $R$ in bandwidth $B$
- $V_{cm} = \dfrac{i_d R_{RL}}{1 + 2R_f/R_a}$ :: common-mode voltage with a driven right leg circuit

## Watch out

- Electric shock is about current, not voltage alone. The same voltage gives a hundred times more current through wet or prepared skin than through dry skin.
- A battery-powered circuit stops being isolated the moment it is connected by cable to anything mains-powered, including a laptop on charge.
- High CMRR in the amplifier does not help if the electrode impedances are unequal and the input impedance is too low. The imbalance turns common-mode voltage into a real differential signal.
- Do not put all the gain in the first stage. The electrode offset is hundreds of times larger than the signal and will saturate the amplifier.
- A decibel figure for CMRR is 20 times the logarithm of a voltage ratio: 80 dB is a factor of 10 000, not 80.
- A filter's cut-off frequency is not a wall. A first-order low-pass filter at 40 Hz still passes 62% of a 50 Hz signal.
- The ECG shows the heart's electrical activity, not its pumping. A normal-looking trace does not prove that the heart is moving blood.

## Check yourself

1. [mcq] The inside of a resting heart muscle cell is at about $-90\ \text{mV}$ relative to the outside mainly because
   - ( ) the cell contains more negative ions than positive ions in total
   - (x) the resting membrane is permeable mostly to potassium, which diffuses outwards and leaves the inside negative
   - ( ) sodium ions rush in when the cell is at rest
   - ( ) the cell is connected to the nervous system
   > Potassium leaks out down its concentration gradient until the voltage it leaves behind balances diffusion, close to the potassium Nernst potential.
2. [mcq] The QRS complex of the ECG corresponds to
   - ( ) contraction of the atria
   - ( ) repolarisation of the ventricles
   - (x) depolarisation of the ventricles
   - ( ) the closing of the heart valves
   > The P wave is atrial depolarisation, QRS is ventricular depolarisation and T is ventricular repolarisation. The ECG records electrical events, not valve motion.
3. [mcq] Why is silver/silver chloride the usual electrode material?
   - ( ) It has zero half-cell potential
   - ( ) It is the best electronic conductor
   - (x) Its surface reaction passes current easily in both directions, so its potential is stable and low in noise
   - ( ) It needs no gel
   > Ag/AgCl is a nearly non-polarisable electrode. It still has a half-cell potential, but a steady one.
4. [mcq] Mains interference appears as a common-mode voltage because
   - ( ) it has a higher frequency than the ECG
   - (x) it raises the voltage of the whole body, and so of both measuring electrodes, by nearly the same amount
   - ( ) it enters through only one electrode
   - ( ) it is generated by the heart
   > Displacement current flowing to the circuit common through the reference electrode lifts the whole body's potential. Both inputs see it equally.
5. [mcq] In the three-op-amp instrumentation amplifier, the first stage improves common-mode rejection because
   - ( ) it filters out 50 Hz
   - ( ) its resistors are perfectly matched
   - (x) it amplifies the differential signal by $1 + 2R_1/R_G$ but passes the common-mode voltage with a gain of one
   - ( ) it has a low input impedance
   > With equal inputs there is no voltage across $R_G$, so no current flows in the $R_1$ resistors and both outputs simply equal the input.
6. [mcq] A student moves the high-pass cut-off of an ECG amplifier from 0.05 Hz to 5 Hz to get rid of baseline wander. The most likely side effect is
   - ( ) more mains hum
   - (x) distortion of the slow parts of the waveform, such as the T wave
   - ( ) a higher heart rate reading
   - ( ) a larger R wave
   > The T wave and the level between S and T contain low frequencies. A 5 Hz cut-off removes them, though the QRS complex and the heart rate survive.
7. [mcq] Which arrangement is acceptable for a student-built ECG circuit attached to a person?
   - ( ) Circuit powered from a USB port of a desktop computer
   - ( ) Circuit powered by battery, with its output cabled to a mains-powered oscilloscope
   - (x) Circuit powered by battery, sending data by Bluetooth to a phone
   - ( ) Circuit powered from a bench supply with the current limit set to 10 mA
   > Only the wireless, battery-powered arrangement has no conducting path to the mains. A cable to any mains-powered instrument defeats the isolation.
8. [num] An ECG shows 0.72 s between successive R waves. Find the heart rate in beats per minute.
   = 83.3 ± 0.5 beats/min | calc: 60/0.72
   > $HR = 60/T_{RR} = 60/0.72 = 83.3$ beats per minute.
9. [num] A cell has a sodium concentration of 145 mmol/L outside and 12 mmol/L inside. Taking $RT/F = 26.71\ \text{mV}$ at body temperature, find the Nernst potential for sodium in mV.
   = 66.6 ± 0.7 mV | calc: 26.71*ln(145/12)
   > $E_{Na} = 26.71 \times \ln(145/12) = 26.71 \times 2.492 = +66.6\ \text{mV}$. The inside would be positive, which is the direction the membrane voltage moves during depolarisation.
10. [num] At one instant lead I reads 0.40 mV and lead II reads 1.10 mV. What does lead III read, in mV?
   = 0.70 ± 0.01 mV | calc: 1.10 - 0.40
   > Einthoven's law: $V_{III} = V_{II} - V_I = 0.70\ \text{mV}$.
11. [num] A three-op-amp instrumentation amplifier has $R_1 = 25\ \text{k}\Omega$, $R_G = 1.0\ \text{k}\Omega$ and $R_3/R_2 = 2$. Find its differential gain.
   = 102 ± 1 | calc: (1 + 2*25/1)*2
   > $G = (1 + 2R_1/R_G)(R_3/R_2) = (1 + 50) \times 2 = 102$.
12. [num] An integrated instrumentation amplifier has gain $G = 1 + 49.4\ \text{k}\Omega/R_G$. What value of $R_G$, in kΩ, gives a gain of 8?
   = 7.06 ± 0.07 kΩ | calc: 49.4/(8 - 1)
   > $R_G = 49.4/(G - 1) = 49.4/7 = 7.06\ \text{k}\Omega$.
13. [num] A high-pass filter uses a 1.0 µF capacitor and a 330 kΩ resistor. Find its cut-off frequency in Hz.
   = 0.482 ± 0.005 Hz | calc: 1/(2*pi*330e3*1e-6)
   > $f_c = 1/(2\pi RC) = 1/(2\pi \times 0.33) = 0.482\ \text{Hz}$.
14. [num] A diagnostic ECG channel has a first-order low-pass filter with a cut-off of 100 Hz. What fraction of a 50 Hz interference voltage passes through it?
   = 0.894 ± 0.009 | calc: 1/sqrt(1 + (50/100)^2)
   > $|H| = 1/\sqrt{1 + 0.5^2} = 0.894$. A filter wide enough for diagnostic work gives almost no protection against mains hum.
15. [num] A 12-bit ADC with a 3.3 V range follows an amplifier with a gain of 500. What is the smallest voltage step at the electrodes that it can resolve, in µV?
   = 1.61 ± 0.02 µV | calc: 3.3/4096/500*1e6
   > Step at the ADC $= 3.3/4096 = 0.806\ \text{mV}$. Referred to the input: $0.806\ \text{mV}/500 = 1.61\ \mu\text{V}$.
16. [num] The stray capacitance between a person and 230 V, 50 Hz wiring is 3.0 pF. The person's only connection to the circuit common is a reference electrode of impedance 80 kΩ. Find the common-mode voltage in mV.
   = 17.3 ± 0.2 mV | calc: 2*pi*50*3e-12*230*80e3*1000
   > $i_d = 2\pi \times 50 \times 3.0 \times 10^{-12} \times 230 = 0.217\ \mu\text{A}$. $V_{cm} = 0.217\ \mu\text{A} \times 80\ \text{k}\Omega = 17.3\ \text{mV}$.
17. [num] The common-mode voltage on a person is 12 mV. The two measuring electrodes have impedances of 45 kΩ and 15 kΩ, and the amplifier input impedance is 10 MΩ. Find the false differential voltage produced, in µV.
   = 36 ± 0.4 µV | calc: 12e-3*(45e3 - 15e3)/10e6*1e6
   > $V_{err} = V_{cm}(Z_1 - Z_2)/Z_{in} = 12\ \text{mV} \times 30\ \text{k}\Omega/10\ \text{M}\Omega = 36\ \mu\text{V}$.
18. [num] An ECG front end runs from a single 5.0 V supply with its reference at 2.5 V. The first-stage output can swing between 0.2 V and 4.8 V. The input may carry an electrode offset of up to 300 mV plus a signal of up to 2.5 mV, of either sign. Find the largest first-stage gain that avoids saturation.
   = 7.60 ± 0.08 | calc: (4.8 - 2.5)/(0.300 + 0.0025)
   > The output may move 2.3 V either side of the reference. The largest input is 302.5 mV, so $G \le 2.3/0.3025 = 7.60$.
19. [num] A resistance of 50 kΩ at 310 K is the dominant noise source in a recording with a bandwidth of 100 Hz. Find the root-mean-square thermal noise voltage in µV. Take $k = 1.38 \times 10^{-23}\ \text{J/K}$.
   = 0.293 ± 0.004 µV | calc: sqrt(4*1.38e-23*310*50e3*100)*1e6
   > $v_n = \sqrt{4kTRB} = \sqrt{4 \times 1.38 \times 10^{-23} \times 310 \times 5 \times 10^{4} \times 100} = 2.93 \times 10^{-7}\ \text{V} = 0.293\ \mu\text{V}$.
20. [num] The insulation between the 230 V, 50 Hz mains and a patient lead behaves as a 150 pF capacitance in parallel with a 50 MΩ resistance. Find the magnitude of the total leakage current in µA. (The two currents are a quarter of a cycle out of phase.)
   = 11.8 ± 0.2 µA | calc: sqrt((2*pi*50*150e-12*230)^2 + (230/50e6)^2)*1e6
   > Capacitive current: $2\pi \times 50 \times 150 \times 10^{-12} \times 230 = 10.84\ \mu\text{A}$. Resistive current: $230/(50 \times 10^{6}) = 4.60\ \mu\text{A}$. They are $90^\circ$ apart, so they add as the sides of a right-angled triangle: $\sqrt{10.84^2 + 4.60^2} = 11.8\ \mu\text{A}$. This is over the 10 µA limit.
21. [num] A person carries a common-mode voltage of 10 mV at 50 Hz. The electrode impedances differ by 50 kΩ, the amplifier input impedance is 100 MΩ and its CMRR is 86 dB. The signal then passes through a first-order low-pass filter with a 40 Hz cut-off, and the total gain is 1000. Assuming the two hum contributions add in phase, find the hum amplitude at the output in mV.
   = 3.44 ± 0.05 mV | calc: (10e-3*50e3/100e6 + 10e-3/10^(86/20))*(1/sqrt(1 + (50/40)^2))*1000*1000
   > Imbalance route: $10\ \text{mV} \times 50\ \text{k}\Omega/100\ \text{M}\Omega = 5.0\ \mu\text{V}$. CMRR route: $10\ \text{mV}/10^{4.3} = 0.50\ \mu\text{V}$. Total at the input: 5.5 µV. Filter gain at 50 Hz: $1/\sqrt{1 + 1.25^2} = 0.625$. Output: $5.5\ \mu\text{V} \times 0.625 \times 1000 = 3.44\ \text{mV}$, against a 1 V R wave.
22. [num] A driven right leg circuit has $R_f = 2.2\ \text{M}\Omega$ and $R_a = 22\ \text{k}\Omega$. The right-leg electrode has an impedance of 120 kΩ and the displacement current into the body is 0.20 µA. Find the common-mode voltage in µV.
   = 119 ± 2 µV | calc: 0.2e-6*120e3/(1 + 2*2.2e6/22e3)*1e6
   > Without the drive, $V_{cm} = 0.20\ \mu\text{A} \times 120\ \text{k}\Omega = 24\ \text{mV}$. The loop divides this by $1 + 2R_f/R_a = 201$, giving $119\ \mu\text{V}$.
23. [open] A classmate has built an ECG amplifier with dry metal electrodes. The trace is dominated by 50 Hz hum and wanders up and down whenever they move. Explain the physical cause of each problem and give at least two engineering remedies for each.
   > Mark scheme. Hum: displacement current from mains wiring through stray capacitance raises the whole body to a common-mode voltage; dry electrodes have high and unequal impedances, so the potential-divider effect with the amplifier's input impedance converts common-mode voltage into a differential signal, and finite CMRR adds more. Remedies: use gel or wet the skin to lower and equalise impedance; use an amplifier with very high input impedance or buffer amplifiers at the electrodes; add a low-impedance reference or a driven right leg circuit to reduce the common-mode voltage; twist or shield the leads and move away from mains cables; add a notch filter in software. Wander: movement disturbs the charge layer at the electrode and stretches the skin, changing the half-cell potential (motion artefact), and breathing adds slow drift. Remedies: fix the electrodes firmly and strain-relieve the leads; use Ag/AgCl gel electrodes; raise the high-pass cut-off to about 0.5 Hz; keep first-stage gain low enough that offsets do not saturate it; ask the person to stay still.
24. [open] Design the signal chain for a battery-powered wearable that reports heart rate from a single ECG lead. Give the blocks in order, with a suitable gain or cut-off frequency for each, the sampling rate and ADC resolution, and the measures you would take for electrical safety.
   > Mark scheme. Two measuring electrodes plus a reference (or driven) electrode, lead I or II. Series protection resistors of the order of 100 kΩ in each lead. Instrumentation amplifier with high input impedance (well above 100 MΩ for dry electrodes) and first-stage gain of about 5 to 10, limited by the 300 mV electrode offset. High-pass filter at about 0.5 Hz to remove offset and drift. Second gain stage to bring the total to about 500 to 1000. Low-pass anti-alias filter at about 40 Hz (heart rate needs only the QRS band). ADC sampling at 250 Hz with 10 to 12 bits, giving a few microvolts per step referred to the input. Software: 50 Hz notch if needed, band-pass about 5 to 15 Hz, derivative, squaring, moving-window integration and adaptive threshold to find R peaks, then $HR = 60/T_{RR}$ averaged over several beats. Safety: battery power only, wireless data link, no connection to mains-powered equipment while worn, current-limiting resistors, enclosure that prevents contact with other conductors, and a clear statement that it is not a medical device.

## Key terms

- **Biopotential**: a voltage produced by living tissue and measured between two points on or in the body.
- **Action potential**: the brief, self-propagating reversal of a cell's membrane voltage that carries signals in nerve and muscle.
- **Nernst potential**: the membrane voltage at which diffusion of one ion is exactly balanced by the electric field.
- **Electrocardiogram**: a recording of the voltage produced at the body surface by the heart's electrical activity.
- **Lead**: one voltage difference between defined electrode positions, giving one view of the heart vector.
- **Half-cell potential**: the contact voltage between an electrode metal and the electrolyte it touches.
- **Motion artefact**: an unwanted change in the recorded voltage caused by movement of an electrode or the skin beneath it.
- **Common-mode voltage**: the voltage that is the same on both inputs of a differential amplifier.
- **Common-mode rejection ratio**: the ratio of an amplifier's differential gain to its common-mode gain.
- **Instrumentation amplifier**: a differential amplifier with very high input impedance on both inputs, a gain set by one resistor and high common-mode rejection.
- **Driven right leg**: a feedback circuit that senses the common-mode voltage and drives the body through the reference electrode to reduce it.
- **Leakage current**: unintended current that flows through insulation or stray capacitance to a patient or to earth.
- **Microshock**: a dangerous effect of very small currents applied directly to the heart.
- **Isolation**: the absence of any conducting path between the patient-connected circuit and the mains or earth.
