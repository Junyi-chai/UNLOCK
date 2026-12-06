---
id: biosensing
title: Optical biosensing and wearables: pulse, oxygen and glucose
stage: Signals from the body
minutes: 90
summary: Derive the Beer-Lambert law, use it to explain how a pulse sensor and a pulse oximeter work, design the optical front end and the signal processing for a wrist-worn heart-rate monitor, and judge what glucose sensors can and cannot do.
real: How two LEDs and a light sensor measure the oxygen in your blood
keywords: pulse sensor, how does a pulse sensor work, measure heart rate with arduino, ppg, photoplethysmography, pulse oximeter, spo2, oxygen saturation, beer-lambert law, absorbance, haemoglobin, red and infrared led, max30102, photodiode, transimpedance amplifier, smart watch heart rate, green light on my watch, motion artefact, heart rate algorithm, moving average filter, glucose sensor, continuous glucose monitor, why is my heart rate reading jumpy, ambient light, wearable battery life
builds: heart rate monitor, pulse oximeter, smart watch, fitness tracker, sleep tracker, smart ring, stress monitor, colorimeter, plant health sensor, glucose meter model, biofeedback game, heart rate controlled game
prereq: bioinstrumentation
---

## First look

Press a torch against your fingertip in a dark room and the finger glows red. Red light has passed right through a centimetre of living tissue. Look closely at the glow and you might convince yourself that it flickers slightly, once per heartbeat. It does. Each beat pushes a little extra blood into the arteries of the finger, the extra blood absorbs a little more light, and the glow dims by about one percent. A light sensor can see that flicker easily. With one LED it gives your heart rate. With two LEDs of different colours it gives the fraction of your blood that is carrying oxygen.

This lesson develops the physics and engineering of optical biosensing. You will derive the Beer-Lambert law of absorption, apply it to blood, and work through the argument that lets a pulse oximeter ignore skin, bone and finger thickness and respond only to arterial blood. You will design the LED and photodiode circuit, size the amplifier and converter, and choose the filters and algorithms that pull a heart rate out of a signal corrupted by movement. Finally you will look at glucose, where electrochemical sensors work well and optical ones, so far, do not. The amplifier and filter ideas build on [[biomedical/bioinstrumentation]].

## Light meets tissue

When light enters tissue two things happen to it. Some is **absorbed**: a molecule takes up the photon's energy and the photon is gone. Much more is **scattered**: the photon bounces off cells and fibres and changes direction, typically after travelling only about a tenth of a millimetre. Tissue is cloudy, like milk. Light does not go straight through a finger. It wanders along a zigzag path, and only a small fraction emerges on the far side or back at the surface.

The molecules that absorb visible and near-infrared light in tissue are few:

- **Haemoglobin**, the protein in red blood cells that carries oxygen. It absorbs blue and green light very strongly, which is why blood is red, and red and near-infrared light much less.
- **Melanin**, the pigment of skin, which absorbs most strongly at short wavelengths and less towards the infrared.
- **Water**, which is transparent in the visible but absorbs increasingly beyond about 950 nm.

Between about 650 nm and 950 nm all three absorb weakly. This is the **optical window** of tissue, and it is why red and near-infrared light can pass through a finger or an earlobe. Green light, by contrast, is absorbed within about a millimetre.

Haemoglobin exists in two forms. **Oxyhaemoglobin** ($\text{HbO}_2$) has oxygen bound to it; **deoxyhaemoglobin** (Hb) has given its oxygen up. The two have different colours. Oxygenated blood is bright red and deoxygenated blood is dark, because Hb absorbs red light about ten times more strongly than $\text{HbO}_2$ does. In the near infrared the order is reversed, and near 805 nm the two absorb equally. That difference in colour is all a pulse oximeter has to work with.

```figure
caption: How strongly the two forms of haemoglobin absorb light, on a logarithmic scale (approximate curves). At 660 nm deoxyhaemoglobin absorbs about ten times more than oxyhaemoglobin. At 940 nm oxyhaemoglobin absorbs more. A pulse oximeter compares these two wavelengths.
<svg viewBox="0 0 720 370">
  <line x1="90" y1="300" x2="665" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="56" stroke="#a9bfb2" stroke-width="2"/>
  <text x="375" y="350" fill="#a9bfb2" font-size="15" text-anchor="middle">Wavelength (nm)</text>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Extinction coefficient (L/mol/cm)</text>
  <text x="90" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">600</text>
  <text x="230" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">700</text>
  <text x="370" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">800</text>
  <text x="510" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">900</text>
  <text x="650" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">1000</text>
  <text x="80" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <text x="80" y="201" fill="#a9bfb2" font-size="13" text-anchor="end">1000</text>
  <text x="80" y="96" fill="#a9bfb2" font-size="13" text-anchor="end">10 000</text>
  <path d="M84 196 H90 M84 91 H90 M230 300 V306 M370 300 V306 M510 300 V306 M650 300 V306" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="174" y1="70" x2="174" y2="300" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="566" y1="70" x2="566" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M90 143 C95 152 109 183 118 198 C127 213 137 225 146 233 C155 241 165 244 174 247 C183 251 193 253 202 254 C211 255 221 253 230 252 C239 250 249 247 258 244 C267 240 277 236 286 232 C295 228 305 223 314 220 C323 216 333 214 342 211 C351 209 361 207 370 205 C379 203 389 201 398 200 C407 198 417 196 426 195 C435 193 445 191 454 190 C463 190 473 190 482 189 C491 189 501 188 510 188 C519 187 529 187 538 187 C547 186 557 186 566 187 C575 187 585 188 594 189 C603 190 613 192 622 193 C631 195 645 195 650 196" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round"/>
  <path d="M90 74 C95 80 109 102 118 111 C127 120 137 124 146 129 C155 134 165 138 174 143 C183 147 193 151 202 156 C211 160 221 165 230 169 C239 174 249 179 258 183 C267 187 277 192 286 191 C295 190 305 176 314 176 C323 176 333 187 342 192 C351 198 361 205 370 208 C379 211 389 212 398 212 C407 213 417 212 426 212 C435 212 445 213 454 212 C463 212 473 211 482 210 C491 209 501 208 510 208 C519 208 529 207 538 208 C547 209 557 209 566 212 C575 215 585 221 594 225 C603 230 613 233 622 240 C631 246 645 262 650 267" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <circle cx="174" cy="143" r="6" fill="#e4eeb2"/>
  <circle cx="174" cy="247" r="6" fill="#f0a173"/>
  <circle cx="566" cy="187" r="6" fill="#f0a173"/>
  <circle cx="566" cy="212" r="6" fill="#e4eeb2"/>
  <text x="174" y="58" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Red LED, 660 nm</text>
  <text x="566" y="58" fill="#a9bfb2" font-size="15" font-weight="600" text-anchor="middle">Infrared LED, 940 nm</text>
  <text x="250" y="126" fill="#e4eeb2" font-size="15" font-weight="600">Deoxyhaemoglobin (Hb)</text>
  <text x="240" y="282" fill="#f0a173" font-size="15" font-weight="600">Oxyhaemoglobin (HbO₂)</text>
  <text x="377" y="236" fill="#eef3e2" font-size="14" text-anchor="middle">Equal near 805 nm</text>
</svg>
```

## The Beer-Lambert law

To turn colour into a number we need a law that links the light absorbed to the amount of absorber. Begin with the simplest case: a clear solution, with no scattering, in a transparent container.

Light of intensity $I$ enters a thin layer of thickness $dx$ containing an absorbing substance at concentration $c$. Each photon has a small chance of meeting an absorbing molecule in the layer, and that chance is proportional to the number of molecules in its way, which is proportional to both $c$ and $dx$. So the fraction of the light absorbed in the layer is

$$\frac{dI}{I} = -\alpha\,c\,dx$$

where $\alpha$ is a constant of the substance at that wavelength. Integrate over a path of length $l$, from the incident intensity $I_0$ to the transmitted intensity $I$ (see [[foundations/integrals]]):

$$\int_{I_0}^{I}\frac{dI}{I} = -\alpha c\int_0^l dx \quad\Rightarrow\quad \ln\frac{I}{I_0} = -\alpha c\,l \quad\Rightarrow\quad I = I_0\,e^{-\alpha c l}$$

This is the same mathematics as X-ray attenuation in [[biomedical/medical-imaging]]. Chemists prefer logarithms to base 10 and define the **absorbance**

$$A = \log_{10}\frac{I_0}{I} = \varepsilon\,c\,l$$

where $\varepsilon = \alpha/\ln 10$ is the **molar extinction coefficient**, usually in $\text{L mol}^{-1}\,\text{cm}^{-1}$ with $c$ in mol/L and $l$ in cm. The transmitted fraction is $T = I/I_0 = 10^{-A}$. An absorbance of 1 means 10% of the light gets through, and an absorbance of 2 means 1%.

Absorbance is the useful quantity because it is *proportional* to concentration and to path length, and because absorbances add. If a solution contains several absorbers, each removes its own fraction of the light, the transmitted fractions multiply, and so

$$A = \left(\varepsilon_1 c_1 + \varepsilon_2 c_2 + \dots\right) l$$

The law assumes light of a single wavelength, absorbers that act independently, and no scattering. For haemoglobin (counting the whole four-part molecule, of molar mass 64 500 g/mol) the approximate values needed here are:

| Wavelength | $\varepsilon$ for $\text{HbO}_2$ ($\text{L mol}^{-1}\,\text{cm}^{-1}$) | $\varepsilon$ for Hb ($\text{L mol}^{-1}\,\text{cm}^{-1}$) |
|---|---|---|
| 660 nm (red) | 320 | 3230 |
| 940 nm (infrared) | 1210 | 690 |

### Worked example: why oxygenated blood is bright red

Blood contains about 150 g of haemoglobin per litre. Find its molar concentration. Then find the absorbance and the transmitted fraction for red light at 660 nm through a 1.0 mm layer of blood, first fully oxygenated and then fully deoxygenated. Ignore scattering.

$$c = \frac{150}{64\,500} = 2.33 \times 10^{-3}\ \text{mol/L}$$

Oxygenated: $A = 320 \times 2.33 \times 10^{-3} \times 0.10 = 0.074$, so $T = 10^{-0.074} = 0.84$.

Deoxygenated: $A = 3230 \times 2.33 \times 10^{-3} \times 0.10 = 0.75$, so $T = 10^{-0.75} = 0.18$.

A millimetre of oxygenated blood lets 84% of red light through. The same layer without oxygen lets through only 18%. Arterial blood therefore looks bright red and venous blood dark red. (Veins look blue through the skin for a different reason, to do with how deeply red and blue light penetrate and scatter.)

### Worked example: two colours, two unknowns

A sample of blood is diluted and placed in a cell with a 1.0 mm path. Its absorbance is 0.244 at 660 nm and 0.252 at 940 nm. Find the fraction $S$ of the haemoglobin that is oxygenated, and the total haemoglobin concentration.

Let the total concentration be $c$, with $Sc$ as $\text{HbO}_2$ and $(1 - S)c$ as Hb. The two absorbances are

$$A_{660} = \left[320\,S + 3230\,(1 - S)\right] c\,l, \qquad A_{940} = \left[1210\,S + 690\,(1 - S)\right] c\,l$$

Divide the first by the second. The unknown $c\,l$ cancels:

$$\frac{A_{660}}{A_{940}} = \frac{0.244}{0.252} = 0.968 = \frac{3230 - 2910\,S}{690 + 520\,S}$$

$$0.968\,(690 + 520\,S) = 3230 - 2910\,S \quad\Rightarrow\quad 668 + 503\,S = 3230 - 2910\,S \quad\Rightarrow\quad S = \frac{2562}{3413} = 0.75$$

Then from the 940 nm equation: $c = 0.252/\left[(1210 \times 0.75 + 690 \times 0.25) \times 0.10\right] = 0.252/108 = 2.33 \times 10^{-3}\ \text{mol/L}$.

Two wavelengths give two equations, enough to find two unknowns. Notice that the saturation came from the *ratio* of the absorbances and did not need the path length or the concentration. That is the idea at the heart of the pulse oximeter. Laboratory instruments called co-oximeters use more wavelengths to separate more forms of haemoglobin.

> [!real] The same law in the chemistry lab, the brewery and the river
> A spectrophotometer shines one wavelength through a sample and reports absorbance, and Beer-Lambert turns that into concentration. Hospital laboratories use it for dozens of blood tests in which a reagent turns a substance into a coloured product. Brewers use it to grade the colour of beer, water engineers to measure nitrate and phosphate in rivers, and biologists to count how much DNA is in a tube from its absorbance of ultraviolet light at 260 nm.

## Photoplethysmography: seeing the pulse with light

A finger is not a clear cell of known thickness. The light is scattered, the path is unknown, and skin, bone, fat and venous blood all absorb. A single absorbance measurement through a finger tells you almost nothing.

The escape is to look at what changes. Over one heartbeat the skin, bone, fat and venous blood do not change. The only thing that does is the volume of blood in the small arteries, which swell at each pulse (see [[biomedical/biofluids]]). The detected light therefore has two parts:

- a large steady level, called **DC**, set by everything in the path;
- a small ripple at the heart rate, called **AC**, caused by the pulsing arterial blood. It is typically 1 to 2% of the DC level through a fingertip, and often less than 0.5% at the wrist.

Recording this ripple is called **photoplethysmography** (PPG): measuring volume changes with light. There are two arrangements. In **transmission** mode the LED and the detector are on opposite sides of a thin part of the body, such as a fingertip or earlobe. In **reflectance** mode they sit side by side on the skin and the detector collects light scattered back, which works anywhere on the body, including the wrist.

```figure
caption: Transmission photoplethysmography. Light from the LEDs scatters through the fingertip to the photodiode. Tissue, bone and venous blood set the steady level. The arteries swell with each heartbeat and add a small ripple, which is the signal.
<svg viewBox="0 0 720 360">
  <ellipse cx="160" cy="190" rx="100" ry="82" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <ellipse cx="160" cy="174" rx="30" ry="24" fill="#eef3e2" opacity="0.9"/>
  <text x="160" y="179" fill="#1b3a2d" font-size="13" font-weight="600" text-anchor="middle">Bone</text>
  <circle class="pulse" cx="104" cy="216" r="11" fill="#f0a173"/>
  <circle class="pulse" cx="216" cy="216" r="11" fill="#f0a173"/>
  <rect x="134" y="88" width="20" height="14" fill="#f0a173"/>
  <rect x="166" y="88" width="20" height="14" fill="#eef3e2"/>
  <rect x="138" y="278" width="44" height="12" fill="#e4eeb2"/>
  <path class="flow" d="M144 104 C108 150 104 236 150 276" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <path class="flow" d="M176 104 C212 150 216 236 170 276" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <text x="160" y="72" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Red and infrared LEDs</text>
  <text x="160" y="314" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Photodiode</text>
  <path d="M228 222 L266 244" stroke="#f0a173" stroke-width="2" fill="none"/>
  <text x="258" y="262" fill="#f0a173" font-size="14" font-weight="600">Artery</text>
  <line x1="380" y1="300" x2="700" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="380" y1="300" x2="380" y2="84" stroke="#a9bfb2" stroke-width="2"/>
  <text x="540" y="326" fill="#a9bfb2" font-size="15" text-anchor="middle">Time</text>
  <text x="356" y="192" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 356 192)">Light absorbed</text>
  <path d="M390 160 c8 -2 12 -26 20 -26 c8 0 10 14 18 16 c5 1 7 -4 12 -4 c9 0 16 14 25 14 c8 -2 12 -26 20 -26 c8 0 10 14 18 16 c5 1 7 -4 12 -4 c9 0 16 14 25 14 c8 -2 12 -26 20 -26 c8 0 10 14 18 16 c5 1 7 -4 12 -4 c9 0 16 14 25 14 c8 -2 12 -26 20 -26 c8 0 10 14 18 16 c5 1 7 -4 12 -4 c9 0 16 14 25 14" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="390" y1="160" x2="690" y2="160" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M420 164 V296 M414 164 H426 M414 296 H426" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="434" y="226" fill="#eef3e2" font-size="14">DC: tissue, bone, venous blood</text>
  <text x="434" y="246" fill="#a9bfb2" font-size="14">and the arteries between beats</text>
  <text x="540" y="112" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">AC: the arterial pulse, 1 to 2%</text>
</svg>
```

Which colour should a heart-rate sensor use? For transmission through a finger it must be red or infrared, because nothing else gets through. For reflectance at the wrist most watches use **green** light, at about 525 nm. Green is absorbed by haemoglobin tens of times more strongly than red, so each pulse of blood modulates it far more, and because it penetrates only about a millimetre it is less disturbed by the movement of deeper tissue. The price is that it reaches only the small vessels near the surface, and that melanin absorbs more of it.

> [!try] Build a pulse sensor
> Tape a red or infrared LED (with its series resistor) on one side of a fingertip and a photodiode or phototransistor on the other, or use a ready-made module such as the MAX30102. Read the detector with a microcontroller at 50 to 100 samples per second and plot the values. Shield the finger from room light with a dark cloth and keep still. You should see a ripple of about 1% riding on a large steady level. Count the peaks in 15 s and multiply by four. Use battery or USB power from a laptop running on its battery, and remember that a home-built sensor shows the principle only: it is not a medical device and must not be used to make decisions about anyone's health.

## Building the optical front end

**The light source** is an LED driven by a known current. Its light output is nearly proportional to current.

**The detector** is a **photodiode**, which produces a current proportional to the light power falling on it. The constant of proportionality is the **responsivity**, about 0.5 A/W for silicon in the red and near infrared. After passing through a finger only a few microwatts arrive, so the photocurrent is a few microamperes.

**The amplifier** converts that current into a voltage. An op-amp holds the photodiode at zero volts and forces the photocurrent $I_{pd}$ through a feedback resistor $R_f$:

$$V_{out} = I_{pd}\,R_f$$

This **transimpedance amplifier** is the standard photodiode circuit (see [[electrical/op-amps]]). A small capacitor across $R_f$ limits the bandwidth and keeps the circuit stable.

**Ambient light** is the main enemy. Sunlight and room lamps can deliver far more light to the photodiode than the LED does, and mains-powered lamps flicker at 100 or 120 Hz. The remedy is to switch the LED on only in short pulses, take one sample with the LED on and one just before with it off, and subtract. Whatever the room contributed is in both samples and cancels. Pulsing also saves power, because the LED is the hungriest part of a wearable sensor.

### Worked example: sizing the amplifier and the converter

Through a fingertip, a photodiode gives a steady current of 2.0 µA with a pulse ripple of 1% of that, peak to peak. The transimpedance amplifier uses $R_f = 500\ \text{k}\Omega$. (a) Find the DC and AC output voltages. (b) The output is read by a 12-bit converter with a 3.3 V range. How many steps does the pulse span? (c) Repeat for an 18-bit converter.

(a) $V_{DC} = 2.0 \times 10^{-6} \times 500 \times 10^{3} = 1.0\ \text{V}$. The ripple current is $0.01 \times 2.0\ \mu\text{A} = 20\ \text{nA}$, so $V_{AC} = 20 \times 10^{-9} \times 500 \times 10^{3} = 10\ \text{mV}$ peak to peak.

(b) A 12-bit step is $3.3/4096 = 0.81\ \text{mV}$, so the pulse spans $10/0.81 = 12$ steps. The waveform would be a staircase, and a pulse oximeter, which needs the ripple to better than 1%, could not work.

(c) An 18-bit step is $3.3/2^{18} = 12.6\ \mu\text{V}$, so the pulse spans $10\ \text{mV}/12.6\ \mu\text{V} = 790$ steps.

The difficulty in PPG is not a small signal but a small signal on top of a large one. There are two ways out. One is a converter with enough resolution to digitise DC and AC together, which is what integrated PPG chips do: the MAX30102 contains an 18-bit converter. The other is to remove the DC level in the analogue circuit, by subtracting a current equal to the DC photocurrent or by high-pass filtering, and then amplify the ripple about a hundred times before a 10- or 12-bit converter. The second way suits a heart-rate sensor. The first is better for oximetry, which needs the DC level too.

## Pulse oximetry

**Oxygen saturation** is the fraction of haemoglobin that is carrying oxygen:

$$S = \frac{c_{HbO_2}}{c_{HbO_2} + c_{Hb}}$$

In the arteries of a healthy person at sea level it is 95 to 100%. A reading from a pulse oximeter is written $\text{SpO}_2$. A fall in saturation is an early sign that the lungs are not delivering enough oxygen, and before pulse oximeters the only way to measure it was to take blood from an artery.

### The ratio of ratios

A pulse oximeter shines red (660 nm) and infrared (940 nm) light alternately through a fingertip and records a PPG at each. Here is why that is enough.

At one wavelength, write the absorbance of the whole path as a fixed part $A_{fixed}$, due to skin, bone, other tissue, venous blood and the arterial blood present between beats, plus a part due to the extra arterial blood at the peak of the pulse. If the pulse adds an effective path length $\Delta d$ of arterial blood, with total haemoglobin concentration $c$ and extinction coefficient $\varepsilon_a$,

$$\log_{10}\frac{I_0}{I_{max}} = A_{fixed}, \qquad \log_{10}\frac{I_0}{I_{min}} = A_{fixed} + \varepsilon_a\,c\,\Delta d$$

where $I_{max}$ is the detected light between beats and $I_{min}$ is the detected light at the peak of the pulse. Subtract:

$$\log_{10}\frac{I_{max}}{I_{min}} = \varepsilon_a\,c\,\Delta d$$

The unknown source intensity, the skin, the bone and the venous blood have all vanished. Because the ripple is small, the left-hand side is very nearly proportional to the ripple as a fraction of the steady level: $\log_{10}(I_{max}/I_{min}) \approx (\text{AC}/\text{DC})/\ln 10$.

Now form the same quantity at both wavelengths and divide. The unknown $c\,\Delta d$ cancels too:

$$R = \frac{(\text{AC}/\text{DC})_{red}}{(\text{AC}/\text{DC})_{IR}} = \frac{\varepsilon_a(660)}{\varepsilon_a(940)}$$

This **ratio of ratios** depends only on the colour of the arterial blood. Arterial blood is a mixture, so $\varepsilon_a = S\,\varepsilon_{HbO_2} + (1 - S)\,\varepsilon_{Hb}$ at each wavelength, and $R$ is a function of $S$ alone, exactly as in the two-colour worked example. When saturation falls, the blood absorbs more red, the red ripple grows relative to the infrared ripple, and $R$ rises.

In practice the Beer-Lambert relation between $R$ and $S$ is not accurate enough, because tissue scatters light (see Going deeper). Manufacturers calibrate their instruments on healthy volunteers who breathe air with reduced oxygen while arterial blood samples are analysed, and store the resulting curve. A straight line often quoted as a rough approximation to such curves is

$$\text{SpO}_2 \approx 110 - 25R \quad (\text{in percent})$$

### Worked example: from four voltages to a saturation

A pulse oximeter records these signals. Red: DC level 1.50 V, ripple 15 mV peak to peak. Infrared: DC level 2.00 V, ripple 40 mV peak to peak. Estimate $\text{SpO}_2$ with the approximate calibration line. What would the reading be if the red ripple rose to 30 mV with everything else unchanged?

Red: $\text{AC}/\text{DC} = 0.015/1.50 = 0.010$. Infrared: $\text{AC}/\text{DC} = 0.040/2.00 = 0.020$.

$$R = \frac{0.010}{0.020} = 0.50, \qquad \text{SpO}_2 \approx 110 - 25 \times 0.50 = 97.5\%$$

With a red ripple of 30 mV, $R = 0.020/0.020 = 1.0$ and $\text{SpO}_2 \approx 85\%$, a seriously low value.

The DC levels differ between the two channels because the LEDs have different brightness and the tissue absorbs them differently. Dividing each ripple by its own DC level removes that. An $R$ of 1.0, where the two normalised ripples are equal, corresponds to about 85%.

> [!real] Takuo Aoyagi's idea
> The pulse oximeter was invented in the early 1970s by Takuo Aoyagi, an engineer at the Japanese company Nihon Kohden. He was trying to remove the pulse ripple from an optical measurement of dye in the blood, where it was a nuisance, and realised that the ripple itself came only from arterial blood and so could be used to measure arterial oxygen saturation. He reported the principle in 1974. By the late 1980s pulse oximeters were standard in operating theatres, where they made anaesthesia far safer by warning of falling oxygen within seconds.

A pulse oximeter is only as good as its assumptions. It assumes that only arterial blood pulses, that haemoglobin has just two forms, and that the calibration volunteers resemble the patient.

- **Movement and poor circulation.** Movement makes venous blood and tissue shift too, adding ripple that is not arterial. Cold fingers have a weak pulse, so the ripple sinks towards the noise.
- **Other forms of haemoglobin.** Carbon monoxide binds to haemoglobin and makes it nearly as bright red as $\text{HbO}_2$. A two-wavelength oximeter counts it as oxygenated and reads falsely high in carbon monoxide poisoning.
- **Skin pigment.** Melanin absorbs red light more than infrared. Dividing by DC should remove it, but in real, scattering tissue the cancellation is not perfect.

> [!real] A measurement bias found in hospital data
> In 2020 a study in the New England Journal of Medicine compared pulse oximeter readings with arterial blood samples taken at the same time in two large groups of hospital patients. Dangerously low saturation that the oximeter had failed to show was found nearly three times as often in Black patients as in White patients. The likely cause is calibration on volunteer groups with mostly light skin. The finding led regulators to review how these devices are tested. It is a reminder that an instrument calibrated on one population can be wrong for another, and that the test group is part of the design.

## Signal processing on the wrist

A watch must turn a weak, noisy reflectance PPG into a heart rate, using very little power, while its wearer walks, types and runs. The chain of operations is shown below. The methods are those of [[computer/signals-sampling]].

```figure
caption: The signal chain of a wrist heart-rate monitor. Pulsed light is detected, digitised and filtered to the band of possible heart rates, and an accelerometer supplies a measurement of movement so that its effect can be removed.
<svg viewBox="0 0 720 320">
  <defs>
    <marker id="sa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="24" y="50" width="112" height="50" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="80" y="80" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Pulsed LED</text>
  <rect x="166" y="50" width="124" height="50" rx="8" fill="#1b3a2d" stroke="#f0a173" stroke-width="2"/>
  <text x="228" y="80" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Skin and blood</text>
  <rect x="320" y="50" width="180" height="50" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="410" y="72" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Photodiode and</text>
  <text x="410" y="90" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">amplifier</text>
  <rect x="530" y="50" width="166" height="50" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="613" y="72" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Converter: on minus</text>
  <text x="613" y="90" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">off samples</text>
  <path class="flow" d="M136 75 H160" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#sa)"/>
  <path class="flow" d="M290 75 H314" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#sa)"/>
  <path class="flow" d="M500 75 H524" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#sa)"/>
  <path class="flow" d="M613 100 V134 H112 V164" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#sa)" stroke-linejoin="round"/>
  <rect x="24" y="170" width="176" height="50" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="112" y="192" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Band-pass filter</text>
  <text x="112" y="210" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5 to 4 Hz</text>
  <rect x="230" y="170" width="150" height="50" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="305" y="200" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Remove motion</text>
  <rect x="410" y="170" width="150" height="50" rx="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <text x="485" y="192" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="middle">Find the beat</text>
  <text x="485" y="210" fill="#a9bfb2" font-size="13" text-anchor="middle">peaks or spectrum</text>
  <rect x="590" y="170" width="106" height="50" rx="8" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2"/>
  <text x="643" y="200" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Heart rate</text>
  <path class="flow" d="M200 195 H224" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#sa)"/>
  <path class="flow" d="M380 195 H404" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#sa)"/>
  <path class="flow" d="M560 195 H584" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#sa)"/>
  <rect x="230" y="262" width="150" height="42" rx="8" fill="#1b3a2d" stroke="#f0a173" stroke-width="2"/>
  <text x="305" y="288" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">Accelerometer</text>
  <path class="flow" d="M305 262 V226" fill="none" stroke="#f0a173" stroke-width="3"/>
  <text x="396" y="288" fill="#a9bfb2" font-size="13">measures the movement to subtract</text>
</svg>
```

**Sampling.** Heart rates lie between about 30 and 240 beats per minute, which is 0.5 to 4 Hz. A sampling rate of 25 to 100 Hz is ample. Each sample is a pair, LED on and LED off, and the difference is kept.

**Filtering.** A band-pass filter from 0.5 to 4 Hz removes the DC level and slow drift below, and noise above. Two simple digital filters do most of the work.

The **moving average** of the last $M$ samples,

$$y[n] = \frac{1}{M}\sum_{k=0}^{M-1} x[n-k]$$

is a low-pass filter. It removes completely any frequency that fits a whole number of cycles into the window, the first being $f_s/M$, where $f_s$ is the sampling rate.

The **exponential average**,

$$y[n] = y[n-1] + \alpha\left(x[n] - y[n-1]\right)$$

is the digital form of the RC low-pass filter, with a cut-off frequency of approximately $\alpha f_s/(2\pi)$ when $\alpha$ is small. It needs only one stored value. Run with a small $\alpha$ it tracks the DC level, and subtracting its output from the input leaves the AC part: a high-pass filter.

**Finding the rate.** There are two approaches. In the time domain the software finds the peaks and measures the intervals between them, which gives a rate for every beat but is easily fooled by a noisy peak. In the frequency domain it takes a window of $T$ seconds of signal, computes its spectrum, and picks the strongest peak. Two frequencies can be separated in the spectrum only if they differ by at least about

$$\Delta f = \frac{1}{T}$$

so a longer window gives finer resolution but responds more slowly to change.

**Motion.** Arm movement shifts the sensor on the skin and sloshes venous blood, adding ripple many times larger than the pulse, and often rhythmic: the swing of a runner's arm falls squarely in the heart-rate band. The watch's accelerometer (see [[robotics/estimation]]) measures the movement directly. The software finds the frequencies present in the acceleration and removes or ignores the same frequencies in the PPG.

### Worked example: resolving heart rate from running cadence

A runner's heart rate is 150 beats per minute and their arms swing at 160 cycles per minute. (a) What window length is needed to separate the two in a spectrum? (b) What is the resolution, in beats per minute, of an 8 s window? (c) If instead peaks are timed at a sampling rate of 50 Hz, how large an error can one sample of timing error cause at 150 beats per minute?

(a) The frequencies are $150/60 = 2.50\ \text{Hz}$ and $160/60 = 2.67\ \text{Hz}$, a difference of 0.167 Hz. The window must be at least $T = 1/0.167 = 6.0\ \text{s}$.

(b) $\Delta f = 1/8 = 0.125\ \text{Hz}$, which is $0.125 \times 60 = 7.5$ beats per minute.

(c) At 150 beats per minute the interval is 0.400 s. One sample at 50 Hz is 0.020 s. An interval measured as 0.380 s gives $60/0.380 = 157.9$ beats per minute, an error of about 8.

Both methods have limits of several beats per minute over a few seconds. Watches therefore combine them: a spectrum over several seconds to find the rate and reject the cadence, tracking from one window to the next so that the estimate cannot jump, and averaging over many beats. This is why a watch takes a few seconds to respond when you start to run, and why it sometimes locks on to your step rate.

### Worked example: the power budget of a heart-rate watch

A watch has a 250 mA h battery. Its heart-rate sensor drives two green LEDs at 20 mA each in pulses 400 µs long, 25 times a second. The sensor's amplifier and converter draw 0.35 mA and the processor averages 0.45 mA. Find the average LED current, the total current and the battery life. Compare with leaving the LEDs on all the time.

The LEDs are on for a fraction $400 \times 10^{-6} \times 25 = 0.010$ of the time. Average LED current: $2 \times 20 \times 0.010 = 0.40\ \text{mA}$.

Total: $0.40 + 0.35 + 0.45 = 1.20\ \text{mA}$. Battery life: $250/1.20 = 208\ \text{h}$, about 8.7 days.

With the LEDs on continuously the total would be $40 + 0.80 = 40.8\ \text{mA}$ and the battery would last $250/40.8 = 6.1\ \text{h}$.

Pulsing the LEDs at 1% duty extends the life by a factor of 34 and, as a bonus, provides the LED-off samples that cancel ambient light. Power, more than accuracy, sets the design of most wearable sensors. Budgets like this are treated in [[computer/microcontrollers]].

> [!real] What else the pulse wave carries
> The time between successive beats is never perfectly regular, and its variation, called heart rate variability, is used by watches to estimate stress and sleep stages. The delay between the heart's electrical signal and the arrival of the pulse at the wrist depends on the pulse wave velocity and so on arterial stiffness and blood pressure, as shown in [[biomedical/biofluids]]. Since 2020 several watches have added red and infrared LEDs to estimate oxygen saturation by reflectance at the wrist, a much harder measurement than at the fingertip because the ripple is so small.

## Glucose sensing

People with diabetes must keep the concentration of glucose in their blood within a narrow range, roughly 4 to 10 mmol/L, by adjusting food and insulin, and to do that they must measure it many times a day. Glucose monitoring is the largest application of biosensors, and it shows the limits of optical methods as clearly as oximetry shows their strength.

### Electrochemical sensors: what works

A glucose test strip uses an **enzyme**, usually glucose oxidase or glucose dehydrogenase, which reacts with glucose and almost nothing else. The reaction strips two electrons from each glucose molecule. A second chemical, the mediator, carries those electrons to an electrode, where they are counted as an electric current. By Faraday's law (see [[materials/electrochemistry]]), reacting $N$ moles of glucose delivers a charge

$$Q = n\,F\,N$$

where $n = 2$ electrons per molecule and $F = 96\,485\ \text{C/mol}$ is the Faraday constant. The enzyme supplies the selectivity; the electrode supplies a signal that is easy to measure. This is a **biosensor** in the strict sense: a biological recognition element coupled to a transducer.

A **continuous glucose monitor** uses the same chemistry on a fine filament that sits a few millimetres under the skin for one to two weeks, in the fluid between cells. It reports a value every few minutes to a phone or an insulin pump. Glucose takes time to pass from blood into that fluid, so the sensor reading lags behind the blood value by about 5 to 15 minutes.

### Worked example: the charge from a drop of blood

A test strip draws in 0.50 µL of blood with a glucose concentration of 5.0 mmol/L and reacts all of the glucose. (a) How much charge is collected? (b) If it is collected over 5.0 s, what is the average current? (c) A continuous monitor behaves as a first-order lag with a time constant of 10 minutes. If blood glucose has been rising steadily at 0.10 mmol/L per minute for a long time, by how much does the sensor under-read?

(a) Moles of glucose: $N = 0.50 \times 10^{-6}\ \text{L} \times 5.0 \times 10^{-3}\ \text{mol/L} = 2.5 \times 10^{-9}\ \text{mol}$.

$$Q = 2 \times 96\,485 \times 2.5 \times 10^{-9} = 4.8 \times 10^{-4}\ \text{C} = 0.48\ \text{mC}$$

(b) $I = Q/t = 4.8 \times 10^{-4}/5.0 = 96\ \mu\text{A}$, a current that an inexpensive circuit can measure to better than 1%.

(c) A first-order system with time constant $\tau$ follows a steady ramp with a constant delay of $\tau$ (see [[robotics/modelling]]). The sensor reads the value the blood had 10 minutes earlier, so it under-reads by $0.10 \times 10 = 1.0\ \text{mmol/L}$.

Half a microlitre of blood, a drop too small to see clearly, yields nearly a hundred microamperes. The lag in part (c) matters most when glucose is changing fast, after a meal or during exercise, which is exactly when the user most needs to know.

### Optical glucose sensing: why it is hard

A sensor that read glucose through the skin with light, as an oximeter reads oxygen, would spare millions of people from needles. Many groups have tried, using near-infrared absorption, mid-infrared absorption, Raman scattering and other effects. The physics is against them, and the comparison with oximetry shows why.

- **The absorber is weak and scarce.** Haemoglobin is present at about 150 g/L and is intensely coloured. Glucose is present at about 0.9 g/L (5 mmol/L $\times$ 180 g/mol) and is colourless. Its absorption bands in the near infrared are faint and overlap the much stronger bands of water, fat and protein.
- **There is no pulse to isolate it.** Oximetry works because arterial blood alone pulses. Glucose is spread through blood and tissue fluid and changes over minutes, so there is no ripple to lift its signal clear of the background.
- **The background moves more than the signal.** A change of 1 mmol/L in glucose alters the absorbance by less than a change of 0.1 °C in skin temperature or a small change in skin water content or pressure on the sensor.

At the time of writing, no smartwatch or ring has been shown to measure blood glucose through the skin with clinically useful accuracy, and in February 2024 the United States Food and Drug Administration warned people not to rely on watches or rings that claim to. It is a valuable example for an engineer: a measurement can be simple to describe, enormously useful, well funded for decades, and still not achieved, because the signal is too small compared with everything that interferes with it.

## Going deeper

### Where Beer-Lambert fails in tissue

The Beer-Lambert law assumes that light travels a known straight path and is lost only by absorption. In tissue it is scattered many times. Three consequences follow.

First, the real path is longer than the straight-line distance. In a fingertip the mean path is several times the thickness. The **modified Beer-Lambert law** allows for this with a factor $B$, the differential path length factor, and a term $G$ for light lost by scattering out of the detector's view:

$$A = \varepsilon\,c\,l\,B + G$$

Second, $B$ depends on wavelength, because scattering and absorption differ between red and infrared. In the ratio of ratios, the path lengths at the two wavelengths therefore do not cancel exactly.

Third, the relation between $R$ and $S$ shifts away from the simple prediction. The next example shows by how much.

### Worked example: testing the simple model against calibration

(a) Use the Beer-Lambert model and the extinction coefficients in the table to predict $R$ for a saturation of 97%. (b) Real oximeters read 97% when $R$ is about 0.52. What saturation would the uncorrected Beer-Lambert model give for $R = 0.52$?

(a) At 660 nm: $\varepsilon_a = 0.97 \times 320 + 0.03 \times 3230 = 407$. At 940 nm: $\varepsilon_a = 0.97 \times 1210 + 0.03 \times 690 = 1194$.

$$R = \frac{407}{1194} = 0.34$$

(b) Solve $R = \dfrac{3230 - 2910\,S}{690 + 520\,S}$ for $S$:

$$S = \frac{3230 - 690R}{2910 + 520R} = \frac{3230 - 359}{2910 + 270} = \frac{2871}{3180} = 0.90$$

The simple model would report 90% for a healthy person whose true saturation is 97%: an error of seven points, enough to trigger an alarm. The model gets the principle right, that $R$ rises as $S$ falls and that nothing else matters much, but not the numbers. Scattering changes the effective path at each wavelength, the LEDs are not single wavelengths, and blood is a suspension of cells, not a clear solution. This is why every pulse oximeter depends on an empirical calibration, and why that calibration is valid only for the conditions and the people it was made on.

```figure
caption: Oxygen saturation against the measured ratio R. The Beer-Lambert model has the right trend but reads several points too low at normal saturations. Real instruments use a calibration curve measured on volunteers, approximated here by a straight line.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="665" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="46" stroke="#a9bfb2" stroke-width="2"/>
  <text x="375" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Ratio of ratios, R</text>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Oxygen saturation (%)</text>
  <text x="183" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0.4</text>
  <text x="370" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0.8</text>
  <text x="557" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">1.2</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">60</text>
  <text x="78" y="245" fill="#a9bfb2" font-size="13" text-anchor="end">70</text>
  <text x="78" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">80</text>
  <text x="78" y="125" fill="#a9bfb2" font-size="13" text-anchor="end">90</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">100</text>
  <path d="M84 240 H90 M84 180 H90 M84 120 H90 M84 60 H90 M183 300 V306 M370 300 V306 M557 300 V306" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="183" y1="60" x2="650" y2="210" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <path d="M120 60 L138 69 L155 78 L173 87 L191 95 L208 104 L226 112 L244 120 L261 129 L279 137 L297 145 L314 153 L332 160 L350 168 L367 176 L385 183 L403 191 L420 198 L438 205 L456 213 L473 220 L491 227 L509 234 L526 241 L544 247 L562 254 L579 261 L597 267 L615 274 L632 280 L650 287" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 6"/>
  <line x1="239" y1="78" x2="239" y2="118" stroke="#a9bfb2" stroke-width="2"/>
  <circle cx="239" cy="78" r="6" fill="#e4eeb2"/>
  <circle cx="239" cy="118" r="6" fill="#f0a173"/>
  <text x="404" y="100" fill="#e4eeb2" font-size="15" font-weight="600">Calibration line: 110 − 25R</text>
  <text x="250" y="238" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Beer-Lambert model</text>
  <text x="252" y="54" fill="#eef3e2" font-size="14">At R = 0.52: 97% against 90%</text>
</svg>
```

### How small a ripple can be seen?

Even with perfect electronics, light arrives as separate photons and a photodiode current is a stream of separate electrons. The count in any interval fluctuates, as with X-ray photons in [[biomedical/medical-imaging]]. This **shot noise** has a root-mean-square current

$$i_n = \sqrt{2\,q\,I\,B}$$

where $q = 1.60 \times 10^{-19}\ \text{C}$ is the charge of an electron, $I$ is the steady photocurrent and $B$ is the bandwidth. For $I = 2.0\ \mu\text{A}$ and $B = 10\ \text{Hz}$, $i_n = \sqrt{2 \times 1.60 \times 10^{-19} \times 2.0 \times 10^{-6} \times 10} = 2.5\ \text{pA}$. The 20 nA pulse ripple of the earlier example is 8000 times larger, so a fingertip sensor is nowhere near this limit. But the noise grows only as the square root of the light while the signal grows in proportion to it, so halving the LED current to save power lowers the signal-to-noise ratio by a factor of $\sqrt 2$. At the wrist, with dark skin, a weak pulse and a ripple of 0.1% on a photocurrent of 0.1 µA, the margin falls to under two hundred, and the designer is trading milliamperes of battery current directly against noise.

### More wavelengths, more unknowns

Two wavelengths resolve two absorbers. Each additional absorber needs another wavelength and another equation, exactly as each unknown voxel in CT needed another ray. Hospital "pulse co-oximeters" use eight or more wavelengths to measure the carbon monoxide form of haemoglobin and others non-invasively. Near-infrared spectroscopy applies the modified Beer-Lambert law at several wavelengths through the forehead to follow changes in oxygenation of the brain. The same linear algebra, applied to hundreds of wavelengths, is what the unsuccessful optical glucose sensors attempt: the mathematics works, but the glucose column of the matrix is too small compared with the noise.

## Explore it

```lab
title: Inside a pulse oximeter
intro: Set the blood's oxygen saturation and see how the red and infrared pulse ripples respond.
var S = 97 | 50..100 step 1 | True arterial oxygen saturation | %
var cHb = 150 | 60..180 step 5 | Haemoglobin in the blood | g/L
var dd = 0.05 | 0.01..0.15 step 0.005 | Extra arterial path at each pulse | mm
out er = S/100*320 + (1 - S/100)*3230 | Extinction of arterial blood at 660 nm | L/mol/cm
out ei = S/100*1210 + (1 - S/100)*690 | Extinction of arterial blood at 940 nm | L/mol/cm
out acr = (1 - 10^(-er*cHb/64500*dd/10))*100 | Red ripple, AC as a share of DC | %
out aci = (1 - 10^(-ei*cHb/64500*dd/10))*100 | Infrared ripple, AC as a share of DC | %
out R = er/ei | Ratio of ratios predicted by Beer-Lambert |
plot acr, aci vs S | Red and infrared ripple against saturation
try: Lower the saturation from 100% to 70% and describe what happens to each ripple and to R. Now return to 97% and halve the haemoglobin (anaemia), then halve the pulse path (cold fingers). Predict first: does R change? Explain from the derivation why the instrument still reads correctly, and what gets worse instead.
```

## Formulas to know

- $A = \log_{10}\dfrac{I_0}{I} = \varepsilon\,c\,l$ :: Beer-Lambert law: absorbance is proportional to concentration and path length
- $T = \dfrac{I}{I_0} = 10^{-A}$ :: fraction of light transmitted for absorbance $A$
- $A = (\varepsilon_1c_1 + \varepsilon_2c_2)\,l$ :: absorbances of different absorbers add
- $S = \dfrac{c_{HbO_2}}{c_{HbO_2} + c_{Hb}}$ :: oxygen saturation of haemoglobin
- $R = \dfrac{(\text{AC}/\text{DC})_{red}}{(\text{AC}/\text{DC})_{IR}}$ :: ratio of ratios measured by a pulse oximeter; it rises as saturation falls
- $\text{SpO}_2 \approx 110 - 25R$ :: rough empirical calibration of a pulse oximeter, in percent
- $V_{out} = I_{pd}\,R_f$ :: output of a transimpedance amplifier for photodiode current $I_{pd}$
- $\Delta f = \dfrac{1}{T}$ :: frequency resolution of a spectrum computed from a window of $T$ seconds
- $y[n] = y[n-1] + \alpha\,(x[n] - y[n-1])$ :: exponential averaging filter, a one-line digital low-pass filter
- $Q = n\,F\,N$ :: charge delivered when $N$ moles react with $n$ electrons each, the basis of the glucose strip
- $i_n = \sqrt{2qIB}$ :: shot noise current on a photocurrent $I$ in bandwidth $B$

## Watch out

- Absorbance, not transmitted intensity, is proportional to concentration. Doubling the concentration squares the transmitted fraction.
- A pulse oximeter does not use the brightness of the light. It uses the ripple divided by the steady level at two colours. Do not compare raw AC amplitudes without dividing by DC.
- A higher ratio $R$ means a lower saturation, because deoxygenated blood absorbs more red.
- The Beer-Lambert law gives the principle of pulse oximetry but not its calibration. Real tissue scatters, and instruments rely on measured calibration curves.
- A PPG ripple of 1% on a 1 V level is only 10 mV. Check that the converter can resolve it before blaming the software.
- A heart rate found from a spectrum cannot be finer than 60 divided by the window length in seconds. A short window gives a fast but coarse answer.
- Extinction coefficients are usually tabulated per centimetre. Convert the path length to centimetres.
- A hobby sensor or a watch is not a medical instrument. A normal reading does not prove health, and an abnormal one needs checking with proper equipment.

## Check yourself

1. [mcq] Red light passes through a fingertip while green light does not, mainly because
   - ( ) red light has more energy per photon
   - ( ) green light is reflected by the fingernail
   - (x) haemoglobin absorbs green light far more strongly than red
   - ( ) bone is transparent to red light only
   > Haemoglobin's absorption is very strong in the blue and green and much weaker beyond about 650 nm, the start of the optical window.
2. [mcq] A solution has an absorbance of 1.0. Its concentration is doubled. The fraction of light transmitted changes from 10% to
   - ( ) 5%
   - ( ) 20%
   - (x) 1%
   - ( ) 0%
   > Absorbance doubles to 2.0, and $T = 10^{-2} = 1\%$. Transmission falls exponentially with concentration.
3. [mcq] The AC component of a photoplethysmogram is caused by
   - ( ) the LED flickering
   - ( ) breathing only
   - (x) the change in arterial blood volume in the light path at each heartbeat
   - ( ) electrical signals from the heart reaching the photodiode
   > Arteries swell with each pulse, briefly adding absorbing blood to the path. PPG is optical, not electrical.
4. [mcq] A pulse oximeter uses two wavelengths because
   - ( ) one LED is a spare in case the other fails
   - ( ) red light measures heart rate and infrared measures temperature
   - (x) there are two forms of haemoglobin with different colours, and two measurements are needed to find the proportion of each
   - ( ) two LEDs give twice the signal
   > Two absorbers, two unknowns, two equations. Taking the ratio removes the unknown concentration and path length.
5. [mcq] In the ratio-of-ratios method, dividing each AC signal by its DC level removes the effect of
   - ( ) the oxygen saturation
   - (x) LED brightness and the steady absorption of skin, bone and other tissue
   - ( ) the heart rate
   - ( ) carbon monoxide
   > Everything constant during a beat multiplies AC and DC equally and cancels. The saturation remains, which is the point.
6. [mcq] Why do most wrist-worn heart-rate sensors use green light instead of infrared?
   - ( ) Green LEDs use less power
   - ( ) Green light passes right through the wrist
   - (x) Blood absorbs green strongly, giving a larger pulse signal in reflectance, and green's shallow penetration makes it less sensitive to movement of deeper tissue
   - ( ) Green light is not affected by skin pigment
   > Strong absorption gives strong modulation near the surface. The drawback is that melanin also absorbs green, so green is more affected by skin pigment, not less.
7. [mcq] The main reason optical glucose sensing through the skin has not succeeded, while pulse oximetry has, is that
   - ( ) glucose cannot absorb light at all
   - ( ) the LEDs needed are too expensive
   - (x) glucose's optical signal is tiny and has no pulsatile part to separate it from much larger, drifting background signals
   - ( ) glucose is present only in the veins
   > Haemoglobin is concentrated, strongly coloured and isolated by the arterial pulse. Glucose is dilute, weakly absorbing in bands shared with water, and does not pulse.
8. [num] A sample has an absorbance of 0.30. What percentage of the light is transmitted?
   = 50.1 ± 0.5 % | calc: 10^(-0.30)*100
   > $T = 10^{-A} = 10^{-0.30} = 0.501$, or 50.1%.
9. [num] A person's blood contains 135 g of haemoglobin per litre. Taking the molar mass as 64 500 g/mol, find the concentration in mmol/L.
   = 2.09 ± 0.02 mmol/L | calc: 135/64500*1000
   > $c = 135/64\,500 = 2.09 \times 10^{-3}\ \text{mol/L} = 2.09\ \text{mmol/L}$.
10. [num] A PPG record shows that 12 beat-to-beat intervals take 9.0 s. Find the heart rate in beats per minute.
   = 80 ± 0.5 beats/min | calc: 12/9.0*60
   > Mean interval $= 9.0/12 = 0.75\ \text{s}$, so the rate is $60/0.75 = 80$ beats per minute.
11. [num] A photodiode current of 1.6 µA flows through a transimpedance amplifier with a 680 kΩ feedback resistor. Find the output voltage in volts.
   = 1.09 ± 0.01 V | calc: 1.6e-6*680e3
   > $V = I_{pd}R_f = 1.6 \times 10^{-6} \times 6.8 \times 10^{5} = 1.09\ \text{V}$.
12. [num] A pulse oximeter measures a red signal with DC 1.5 V and AC 12 mV, and an infrared signal with DC 2.0 V and AC 30 mV. Using $\text{SpO}_2 \approx 110 - 25R$, find the reading in percent.
   = 96.7 ± 0.3 % | calc: 110 - 25*(0.012/1.5)/(0.030/2.0)
   > Red: $0.012/1.5 = 0.0080$. Infrared: $0.030/2.0 = 0.0150$. $R = 0.533$, so $\text{SpO}_2 \approx 110 - 13.3 = 96.7\%$.
13. [num] A glucose meter reads 126 mg/dL. Convert this to mmol/L, taking the molar mass of glucose as 180 g/mol.
   = 7.0 ± 0.05 mmol/L | calc: 126/18
   > 126 mg/dL is 1.26 g/L. Dividing by 180 g/mol gives $7.0 \times 10^{-3}\ \text{mol/L} = 7.0\ \text{mmol/L}$. The shortcut is to divide mg/dL by 18.
14. [num] A watch computes the spectrum of a 10 s window of PPG data. What is the frequency resolution, expressed in beats per minute?
   = 6 ± 0.1 beats/min | calc: 60/10
   > $\Delta f = 1/T = 0.10\ \text{Hz}$, which is $0.10 \times 60 = 6$ beats per minute.
15. [num] An LED is driven at 15 mA in pulses 300 µs long, 50 times a second. Find its average current in mA.
   = 0.225 ± 0.003 mA | calc: 15*300e-6*50
   > Duty cycle $= 300 \times 10^{-6} \times 50 = 0.015$. Average current $= 15 \times 0.015 = 0.225\ \text{mA}$.
16. [num] A PPG is sampled at 100 Hz and smoothed with a moving average of 20 samples. What is the lowest frequency, in Hz, that this filter removes completely?
   = 5 ± 0.05 Hz | calc: 100/20
   > The window lasts $20/100 = 0.20\ \text{s}$. A sine wave with exactly one cycle in the window averages to zero: $f = f_s/M = 5\ \text{Hz}$. A heart rate of 300 beats per minute would vanish, and rates above about 150 would be noticeably reduced, so 20 samples is too long a window.
17. [num] A diluted blood sample in a 1.0 mm cell has absorbance 0.150 at 660 nm and 0.240 at 940 nm. Using $\varepsilon$ of 320 and 3230 at 660 nm and 1210 and 690 at 940 nm for $\text{HbO}_2$ and Hb, find the oxygen saturation as a fraction.
   = 0.865 ± 0.009 | calc: (3230 - (0.150/0.240)*690)/((3230 - 320) + (0.150/0.240)*(1210 - 690))
   > The ratio of absorbances is $\rho = 0.625 = (3230 - 2910S)/(690 + 520S)$. Rearranging, $S = (3230 - 690\rho)/(2910 + 520\rho) = (3230 - 431)/(2910 + 325) = 2799/3235 = 0.865$.
18. [num] Arterial blood with 140 g/L of haemoglobin is 90% saturated. Each pulse adds 0.040 mm of arterial blood to the light path. Using the Beer-Lambert law at 660 nm ($\varepsilon$ of 320 for $\text{HbO}_2$ and 3230 for Hb, molar mass 64 500 g/mol), find the red ripple as a percentage of the steady level.
   = 1.21 ± 0.02 % | calc: (1 - 10^(-(0.9*320 + 0.1*3230)*(140/64500)*0.004))*100
   > $\varepsilon_a = 0.9 \times 320 + 0.1 \times 3230 = 611$. $c = 140/64\,500 = 2.17 \times 10^{-3}\ \text{mol/L}$. $\Delta A = 611 \times 2.17 \times 10^{-3} \times 0.0040\ \text{cm} = 0.00530$. The light falls by a fraction $1 - 10^{-0.00530} = 0.0121$, so the ripple is 1.21%.
19. [num] A PPG front end gives a DC level of 1.2 V with a pulse ripple of 0.8% of DC. The converter has a 2.4 V range and digitises DC and AC together. What is the smallest whole number of bits for which the ripple spans at least 500 steps?
   = 17 ± 0.4 bits | calc: 17
   > Ripple $= 0.008 \times 1.2 = 9.6\ \text{mV}$. Step needed $\le 9.6\ \text{mV}/500 = 19.2\ \mu\text{V}$. Number of steps in the range: $2.4/19.2 \times 10^{-6} = 125\,000$. $\log_2 125\,000 = 16.9$, so 17 bits are needed ($2^{17} = 131\,072$).
20. [num] A fitness band has a 180 mA h battery. Its sensor drives one LED at 25 mA in 250 µs pulses, 50 times a second. The rest of the electronics averages 0.60 mA. Find the battery life in days.
   = 8.21 ± 0.1 days | calc: 180/(25*250e-6*50 + 0.60)/24
   > Duty $= 250 \times 10^{-6} \times 50 = 0.0125$; LED average $= 25 \times 0.0125 = 0.3125\ \text{mA}$. Total $= 0.9125\ \text{mA}$. Life $= 180/0.9125 = 197\ \text{h} = 8.2$ days.
21. [num] A test strip takes in 0.60 µL of blood with a glucose concentration of 7.5 mmol/L and reacts all of it, with two electrons per glucose molecule. Find the charge collected in microcoulombs ($F = 96\,485\ \text{C/mol}$).
   = 868 ± 9 µC | calc: 2*96485*0.6e-6*7.5e-3*1e6
   > $N = 0.60 \times 10^{-6} \times 7.5 \times 10^{-3} = 4.5 \times 10^{-9}\ \text{mol}$. $Q = nFN = 2 \times 96\,485 \times 4.5 \times 10^{-9} = 8.68 \times 10^{-4}\ \text{C} = 868\ \mu\text{C}$.
22. [num] A continuous glucose monitor behaves as a first-order lag with a time constant of 8.0 minutes. A user's blood glucose has been falling steadily at 0.15 mmol/L per minute for half an hour. What does the sensor read at the moment the blood value reaches 4.0 mmol/L?
   = 5.2 ± 0.05 mmol/L | calc: 4.0 + 0.15*8.0
   > After several time constants a first-order lag follows a ramp with a delay of $\tau$. The sensor shows the blood value of 8.0 minutes earlier, which was $4.0 + 0.15 \times 8.0 = 5.2\ \text{mmol/L}$. The user is told 5.2 while the true value is already 4.0 and falling, which is why monitors also display the trend.
23. [open] Derive the ratio-of-ratios result for a pulse oximeter, starting from the Beer-Lambert law. State clearly which unknown quantities cancel and why, and give two reasons why real instruments use an empirical calibration instead of the formula you obtain.
   > Mark scheme. At one wavelength write the total absorbance as a fixed part (skin, bone, tissue, venous blood, non-pulsing arterial blood) plus $\varepsilon_a c\,\Delta d$ from the extra arterial blood at the pulse peak. Taking $\log_{10}(I_{max}/I_{min})$ cancels the source intensity and the whole fixed part, leaving $\varepsilon_a c\,\Delta d$; for a small ripple this is proportional to AC/DC. Dividing the red result by the infrared result cancels $c$ and $\Delta d$ (the same blood and the same pulse at both wavelengths), leaving $R = \varepsilon_a(660)/\varepsilon_a(940)$ with $\varepsilon_a = S\varepsilon_{HbO_2} + (1 - S)\varepsilon_{Hb}$, so $S = (\varepsilon_{Hb,r} - R\,\varepsilon_{Hb,ir})/[(\varepsilon_{Hb,r} - \varepsilon_{HbO_2,r}) + R(\varepsilon_{HbO_2,ir} - \varepsilon_{Hb,ir})]$. Reasons for calibration: scattering makes the path longer than the geometric one and differently so at the two wavelengths, so path lengths do not cancel exactly; LEDs emit a band of wavelengths, not one; blood is a suspension of cells, not a clear solution; venous blood and tissue also move slightly; the simple model reads about seven points low at normal saturation.
24. [open] Design a wrist-worn heart-rate monitor for runners. Specify the light source and why, how you would reject ambient light, the sampling rate, the filtering, how you would deal with arm swing, and how you would keep the average current below 1 mA. State one group of users for whom your design might perform worse and what you would do to check.
   > Mark scheme. Green LEDs (about 525 nm) in reflectance with a photodiode a few millimetres away: strong haemoglobin absorption gives the largest pulse signal at shallow depth. Pulse the LEDs and subtract an LED-off sample from each LED-on sample; add a light-blocking housing and good skin contact. Sample at 25 to 100 Hz. Remove DC with an exponential average or high-pass at about 0.5 Hz; low-pass at about 4 Hz; a moving average short enough not to attenuate 4 Hz. Use the accelerometer: find the cadence frequency and its harmonics and suppress or ignore those peaks in the PPG spectrum, or use an adaptive filter with acceleration as the reference; track the heart-rate peak from window to window with limits on how fast it may change; windows of about 6 to 8 s to resolve heart rate from cadence. Power: 1% duty on the LEDs (for example 20 mA for 400 µs at 25 Hz gives 0.2 mA per LED), adapt LED current to signal quality, sleep the processor between samples. Possible weaker performance: darker skin (melanin absorbs green), tattoos, cold or poorly perfused skin, loose straps, very hairy wrists. Check by testing against a chest-strap ECG on a deliberately diverse group of volunteers at rest and during exercise, and report accuracy for each subgroup.

## Key terms

- **Absorbance**: the base-10 logarithm of incident intensity divided by transmitted intensity, proportional to concentration and path length.
- **Molar extinction coefficient**: the absorbance per unit concentration and per unit path length of a substance at a given wavelength.
- **Optical window**: the range of red and near-infrared wavelengths, about 650 to 950 nm, in which tissue absorbs light only weakly.
- **Photoplethysmography**: measurement of the changing volume of blood in tissue from the light it absorbs.
- **AC and DC components**: the small pulsing part and the large steady part of the detected light in a PPG.
- **Oxygen saturation**: the fraction of haemoglobin in the blood that is carrying oxygen.
- **Ratio of ratios**: the red AC/DC divided by the infrared AC/DC, from which a pulse oximeter finds saturation.
- **Photodiode**: a semiconductor device that produces a current proportional to the light power falling on it.
- **Transimpedance amplifier**: an amplifier that converts a small current into a voltage through a feedback resistor.
- **Motion artefact**: a false signal caused by movement of the sensor or the tissue beneath it.
- **Biosensor**: a device that couples a biological recognition element, such as an enzyme, to a transducer that gives an electrical signal.
- **Continuous glucose monitor**: a wearable electrochemical sensor that measures glucose in the fluid under the skin every few minutes.
- **Shot noise**: the random fluctuation in a current or light signal caused by the arrival of discrete electrons or photons.
