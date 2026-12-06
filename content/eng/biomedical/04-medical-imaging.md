---
id: medical-imaging
title: Medical imaging: X-rays, CT, ultrasound and MRI
stage: Signals from the body
minutes: 95
summary: Explain how X-ray, CT, ultrasound and MRI systems turn a physical property of tissue into a picture, and calculate attenuation, echo times, reflection, resolution and dose for each.
real: How an echo that returns in 65 millionths of a second becomes a picture of a liver
keywords: medical imaging, x-ray, ct scan, computed tomography, hounsfield unit, attenuation coefficient, half value layer, radiation dose, sievert, ultrasound, acoustic impedance, echo, pulse echo, ultrasonic distance sensor, hc-sr04, how does an ultrasound sensor measure distance, doppler, mri, larmor frequency, t1 and t2, resolution, signal to noise, why do you need gel for ultrasound, how does a ct scanner work, lead apron, sonar
builds: ultrasound distance sensor, parking sensor, sonar scanner, obstacle avoiding robot, x-ray light box model, ct scanner model, doppler speed sensor, tomography demo, echo locator, blind navigation aid, level sensor
prereq: bioinstrumentation
---

## First look

In November 1895 Wilhelm Röntgen noticed a screen glowing on the far side of his laboratory while he ran a discharge tube wrapped in black card. Within weeks he had made a picture of the bones of his wife's hand. For the first time a doctor could look inside a living person without cutting. Today a hospital has four main ways of doing so, and each is a different piece of physics: X-rays measure how strongly tissue absorbs radiation, ultrasound measures how strongly it reflects sound, and magnetic resonance imaging measures how hydrogen nuclei behave in a magnetic field.

In this lesson you will work through the physics that turns each of those into a picture. You will derive the exponential law of X-ray attenuation, see how a CT scanner solves for a slice of the body from its shadows, derive the reflection of sound at a boundary, choose an ultrasound frequency for a given depth, and calculate the radio frequency at which protons answer in an MRI magnet. Along the way you will meet the limits every imaging engineer trades against each other: contrast, resolution, noise and dose. The pulse-echo idea is the same one used by the ultrasonic distance sensor on a hobby robot.

## What an image is

A medical image is a map of some physical property of the body. The property differs from one method (or **modality**) to another, which is why the same patient looks different in each.

| Modality | What is sent in | Property mapped | Typical detail | Ionising radiation |
|---|---|---|---|---|
| X-ray radiograph | X-ray photons, 20 to 150 keV | attenuation, summed along each ray | 0.1 to 0.2 mm | yes, small |
| CT | X-ray photons from many angles | attenuation at each point of a slice | about 0.5 mm | yes, larger |
| Ultrasound | sound pulses, 2 to 15 MHz | changes in acoustic impedance | 0.2 to 1 mm | no |
| MRI | radio waves in a strong magnet | hydrogen density and relaxation times | about 1 mm | no |

Three measures describe the quality of any image.

- **Contrast** is the fractional difference in signal between a feature and its surroundings. Without contrast there is nothing to see, however sharp the image.
- **Spatial resolution** is the smallest separation at which two objects still appear as two. Every system blurs a point into a small patch, and that patch sets the resolution.
- **Noise** is random variation in the signal. A feature is visible only if its contrast stands clear of the noise, so what matters is the **contrast-to-noise ratio**.

For methods that use ionising radiation there is a fourth: **dose**, the energy the radiation deposits in the patient. As you will see, noise can always be reduced by using more radiation, so image quality and dose pull against each other.

## X-rays and attenuation

### Making X-rays

In an X-ray tube, electrons boil off a heated filament and are accelerated through a voltage of 50 to 150 kV on to a tungsten target. As they are stopped they radiate X-ray photons with a spread of energies up to the full energy of the electron, so a tube run at 100 kV produces photons up to 100 keV. Only about 1% of the electrical energy becomes X-rays. The rest heats the target, which is why the target of a hospital tube is a tungsten disc that spins at several thousand revolutions per minute to spread the heat.

A photon of energy $E$ has frequency $f = E/h$ and wavelength $\lambda = hc/E$, where $h = 6.63 \times 10^{-34}\ \text{J s}$ is the Planck constant and $c$ is the speed of light. A 60 keV photon has a wavelength of 0.021 nm, smaller than an atom. Its energy is thousands of times the energy of a chemical bond, so it can knock electrons out of atoms: it is **ionising radiation**.

### The exponential law

A photon passing through matter either goes straight on or is removed from the beam. At diagnostic energies there are two ways it can be removed. In the **photoelectric effect** the photon is absorbed by an inner electron of an atom. This is much more likely in atoms of high atomic number $Z$ (roughly as $Z^3$) and falls quickly as photon energy rises. In **Compton scattering** the photon bounces off an outer electron and leaves in a new direction. This depends mainly on the number of electrons per unit volume, and so on density.

Each photon has the same small chance of being removed in each thin layer it crosses, whatever happened before. Consider a beam of intensity $I$ (photons per second per unit area) entering a thin slab of thickness $dx$. The fraction removed is proportional to the thickness:

$$\frac{dI}{I} = -\mu\,dx$$

The constant $\mu$ is the **linear attenuation coefficient**, with unit $\text{m}^{-1}$ (in practice $\text{cm}^{-1}$). It depends on the material and on the photon energy. Separate the variables and integrate from the incident intensity $I_0$ at $x = 0$ to $I$ at depth $x$ (see [[foundations/integrals]]):

$$\int_{I_0}^{I}\frac{dI}{I} = -\mu\int_0^x dx \quad\Rightarrow\quad \ln\frac{I}{I_0} = -\mu x$$

$$I = I_0\,e^{-\mu x}$$

This is the **Beer-Lambert law**. You will meet it again for light in [[biomedical/biosensing]]. It assumes a narrow beam of a single photon energy, and that scattered photons do not reach the detector.

If the beam crosses several materials in turn, each multiplies the intensity by its own factor, so the exponents add:

$$I = I_0\,e^{-(\mu_1 x_1 + \mu_2 x_2 + \dots)} \qquad\text{or in general}\qquad \ln\frac{I_0}{I} = \int \mu\,dl$$

The thickness that halves the intensity is the **half-value layer**: setting $I/I_0 = \tfrac12$ gives $x_{1/2} = \ln 2/\mu$.

Approximate values at 60 keV are given below. Bone attenuates strongly because it contains calcium ($Z = 20$) and is dense. Lung attenuates weakly because it is mostly air.

| Material | $\mu$ at 60 keV ($\text{cm}^{-1}$) |
|---|---|
| Lung (inflated) | about 0.05 |
| Fat | about 0.19 |
| Water | 0.206 |
| Soft tissue | about 0.21 |
| Dense bone | about 0.60 |
| Lead | about 57 |

```figure
caption: Fraction of a 60 keV X-ray beam that survives against thickness. Every equal step in thickness removes the same fraction, so each curve is an exponential. Soft tissue halves the beam every 3.3 cm and bone every 1.2 cm.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="665" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="46" stroke="#a9bfb2" stroke-width="2"/>
  <text x="375" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Thickness crossed (cm)</text>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Fraction transmitted</text>
  <text x="90" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="230" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">5</text>
  <text x="370" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="510" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">15</text>
  <text x="650" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">20</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <path d="M84 180 H90 M84 60 H90 M230 300 V306 M370 300 V306 M510 300 V306 M650 300 V306" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="180" x2="182" y2="180" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="182" y1="180" x2="182" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="122" y1="180" x2="122" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M90 60 L118 72 L146 83 L174 93 L202 104 L230 113 L258 122 L286 131 L314 139 L342 147 L370 154 L398 162 L426 168 L454 175 L482 181 L510 187 L538 192 L566 197 L594 202 L622 207 L650 212" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 60 L104 84 L118 105 L132 125 L146 142 L160 158 L174 172 L188 185 L202 196 L216 207 L230 216 L244 224 L258 232 L272 239 L286 245 L300 250 L314 255 L328 260 L342 264 L356 267 L370 271 L384 274 L398 276 L412 279 L426 281 L440 283 L454 284 L468 286 L482 287 L496 289 L510 290 L538 292 L566 293 L594 295 L622 296 L650 296" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 60 L104 122 L118 168 L132 202 L146 228 L160 246 L174 260 L188 271 L202 278 L216 284 L230 288 L244 291 L258 293 L272 295 L286 296 L300 297 L314 298 L342 299 L384 300" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="182" cy="180" r="5" fill="#e4eeb2"/>
  <circle cx="122" cy="180" r="5" fill="#f0a173"/>
  <text x="560" y="180" fill="#a9bfb2" font-size="15" font-weight="600">Lung</text>
  <text x="330" y="232" fill="#e4eeb2" font-size="15" font-weight="600">Soft tissue</text>
  <text x="128" y="286" fill="#f0a173" font-size="15" font-weight="600">Bone</text>
  <text x="262" y="84" fill="#eef3e2" font-size="14">Half-value layers: 1.2 cm (bone) and 3.3 cm (soft tissue)</text>
</svg>
```

### Worked example: why bones show up

A 60 keV beam passes through a 20 cm thick part of the body. (a) What fraction emerges if the path is all soft tissue? (b) What fraction emerges along a neighbouring path that contains 2.0 cm of dense bone in place of 2.0 cm of the soft tissue? (c) What is the contrast between the two?

(a) $I/I_0 = e^{-0.21 \times 20} = e^{-4.2} = 0.0150$. Only 1.5% of the photons get through.

(b) The exponent is $0.21 \times 18 + 0.60 \times 2.0 = 3.78 + 1.20 = 4.98$, so $I/I_0 = e^{-4.98} = 0.0069$.

(c) The ratio of the two is $e^{-(0.60 - 0.21) \times 2.0} = e^{-0.78} = 0.46$. The detector behind the bone receives 54% fewer photons: a contrast of 54%.

Notice that the contrast depends only on the difference in $\mu$ and the thickness of the feature, not on the rest of the path. A 2 cm lump of tissue that differed from its surroundings by 1% in $\mu$ would give a contrast of only $1 - e^{-0.0021 \times 2} = 0.4\%$. A plain radiograph is excellent for bone and air and poor at telling soft tissues apart. It also squashes the whole body thickness into one shadow, so structures hide behind each other.

### Worked example: shielding with lead

(a) Find the half-value layer of soft tissue and of lead at 60 keV. (b) What fraction of a 60 keV beam passes through a lead apron equivalent to 0.50 mm of lead? (c) What thickness of lead cuts the beam to 1%?

(a) Tissue: $x_{1/2} = \ln 2/0.21 = 3.3\ \text{cm}$. Lead: $x_{1/2} = \ln 2/57 = 0.0122\ \text{cm} = 0.12\ \text{mm}$.

(b) $I/I_0 = e^{-57 \times 0.050} = e^{-2.85} = 0.058$. The apron stops about 94% of the beam.

(c) $x = \ln(100)/57 = 0.081\ \text{cm} = 0.81\ \text{mm}$.

Lead works so well because the photoelectric effect rises steeply with atomic number, and lead has $Z = 82$. Staff who work near X-ray sets rely on three things: shielding, time, and distance. Radiation spreading from a small source obeys the inverse-square law, so stepping back from 0.5 m to 2 m cuts the dose rate to one sixteenth.

> [!real] X-rays far from the hospital
> The same attenuation law is used wherever people need to see inside something without opening it. Airport baggage scanners use X-rays at two energies to separate materials of high and low atomic number. Aircraft and car makers use industrial CT to look for pores and cracks inside castings, welds and 3D-printed metal parts, with far higher doses than a patient could tolerate.

## Computed tomography

A radiograph records, for each ray, one number: the line integral $\ln(I_0/I) = \int\mu\,dl$. **Computed tomography** (CT) asks a harder question: what is $\mu$ at every point of a slice through the body? One view cannot say. But if the X-ray tube and a row of detectors rotate around the patient and record a set of line integrals (a **projection**) at each of about a thousand angles, there is enough information to solve for the whole slice.

```figure
caption: A CT scanner in cross-section. The tube and the arc of detectors rotate together around the patient. Each position gives one projection, in which dense bone raises the signal and air-filled lung lowers it.
<svg viewBox="0 0 720 380">
  <g class="spin">
    <circle cx="210" cy="190" r="140" fill="none" stroke="#a9bfb2" stroke-width="3"/>
    <path d="M210 70 L120 290 Q210 340 300 290 Z" fill="#e4eeb2" opacity="0.14"/>
    <path d="M210 70 L120 290 M210 70 L300 290" fill="none" stroke="#e4eeb2" stroke-width="2"/>
    <path d="M112 286 Q210 344 308 286" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
    <rect x="198" y="56" width="24" height="14" fill="#f0a173"/>
  </g>
  <ellipse cx="210" cy="190" rx="78" ry="52" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <ellipse cx="176" cy="184" rx="24" ry="27" fill="#1b3a2d"/>
  <ellipse cx="244" cy="184" rx="24" ry="27" fill="#1b3a2d"/>
  <circle cx="210" cy="222" r="11" fill="#eef3e2"/>
  <rect x="404" y="50" width="20" height="12" fill="#f0a173"/>
  <text x="434" y="61" fill="#f0a173" font-size="15" font-weight="600">X-ray tube</text>
  <line x1="404" y1="84" x2="424" y2="84" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <text x="434" y="89" fill="#e4eeb2" font-size="15" font-weight="600">Arc of detectors</text>
  <text x="404" y="116" fill="#a9bfb2" font-size="14">Both rotate round the patient</text>
  <text x="555" y="166" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">One projection</text>
  <line x1="420" y1="320" x2="692" y2="320" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="420" y1="320" x2="420" y2="180" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M430 316 L450 316 C470 300 480 252 500 242 C515 238 520 264 535 264 C545 264 548 216 558 198 C568 216 571 264 581 264 C596 264 601 238 616 242 C636 252 646 300 666 316 L686 316" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="556" y="344" fill="#a9bfb2" font-size="14" text-anchor="middle">Position along the detectors</text>
  <text x="556" y="364" fill="#a9bfb2" font-size="14" text-anchor="middle">Height: the line integral of attenuation</text>
  <text x="596" y="200" fill="#eef3e2" font-size="14">spine</text>
  <text x="532" y="290" fill="#eef3e2" font-size="14" text-anchor="middle">lung</text>
  <text x="584" y="290" fill="#eef3e2" font-size="14" text-anchor="middle">lung</text>
</svg>
```

The slice is divided into small volume elements (**voxels**), each with an unknown $\mu$. Every measured ray gives one linear equation: the sum of $\mu \times$ path length over the voxels it crosses equals the measured $\ln(I_0/I)$. A slice of $512 \times 512$ voxels has 262 144 unknowns, and a scan supplies several hundred thousand equations. The computer solves them, in practice with a fast method called filtered back-projection (see Going deeper) or by iteration.

The result is reported on the **Hounsfield scale**, which compares each voxel with water:

$$HU = 1000 \times \frac{\mu - \mu_{water}}{\mu_{water}}$$

Water is 0 and air is $-1000$ by definition. Fat is about $-100$, most soft tissues lie between about $+20$ and $+80$, and dense bone is $+1000$ or more. Because CT measures $\mu$ voxel by voxel, with nothing in front or behind, it can separate soft tissues that differ by less than 1%, which a radiograph cannot.

### Worked example: solving a four-voxel slice

A tiny "slice" has four square voxels of side 1.0 cm with unknown attenuation coefficients:

| | left | right |
|---|---|---|
| top | $a$ | $b$ |
| bottom | $c$ | $d$ |

Horizontal rays give $\ln(I_0/I) = 0.40$ through the top row and $0.80$ through the bottom row. Vertical rays give $0.40$ through the left column and $0.80$ through the right column. Find the four values, then give the bottom-right voxel in Hounsfield units ($\mu_{water} = 0.206\ \text{cm}^{-1}$).

The four equations are $a + b = 0.40$, $c + d = 0.80$, $a + c = 0.40$ and $b + d = 0.80$ (all in $\text{cm}^{-1}$, since each path is 1.0 cm per voxel). They are not independent: the two row sums and the two column sums both add up to the same total, so there are only three independent equations for four unknowns. Two views are not enough.

Add a diagonal ray through $a$ and $d$. It crosses each voxel along its diagonal, a path of $\sqrt 2$ cm, and measures $\ln(I_0/I) = 1.131$, so $a + d = 1.131/\sqrt 2 = 0.80$.

From $a + b = 0.40$ and $b + d = 0.80$: $d - a = 0.40$. With $a + d = 0.80$: $d = 0.60$ and $a = 0.20$. Then $b = 0.20$ and $c = 0.20$.

Three voxels are soft tissue and one is bone:

$$HU_d = 1000 \times \frac{0.60 - 0.206}{0.206} = +1910, \qquad HU_a = 1000 \times \frac{0.20 - 0.206}{0.206} = -29$$

A real scanner does the same thing with a quarter of a million unknowns, which is why CT had to wait for computers.

> [!real] The first CT scanner
> Godfrey Hounsfield, an engineer at the British company EMI, built the first clinical CT scanner. On 1 October 1971 at Atkinson Morley Hospital in London it produced the first scan of a patient's brain. Each slice took several minutes to scan and was reconstructed as a grid of 80 by 80 points. Hounsfield shared the 1979 Nobel Prize with Allan Cormack, who had worked out the mathematics of reconstruction independently. A modern scanner rotates several times a second and images the whole chest in one held breath.

## Noise and dose

X-ray photons arrive at random, like raindrops on a paving stone. If a detector element expects $N$ photons, the number it actually counts varies from one exposure to the next with a standard deviation of $\sqrt N$ (Poisson statistics). The signal-to-noise ratio of that measurement is therefore

$$\text{SNR} = \frac{N}{\sqrt N} = \sqrt N$$

To double the SNR you need four times as many photons, and so four times the dose to the patient. To see a feature whose contrast is $C$, the difference it makes to the count, $CN$, must stand well clear of the noise $\sqrt N$. A widely used rule, the **Rose criterion**, asks for a ratio of at least 5:

$$C\sqrt N \ge 5 \qquad\Rightarrow\qquad N \ge \frac{25}{C^2}$$

Here $N$ is the number of photons collected over the area of the feature.

Dose is measured in two steps. The **absorbed dose** is the energy deposited per kilogram of tissue, in grays: $1\ \text{Gy} = 1\ \text{J/kg}$. The **effective dose**, in sieverts (Sv), weights the absorbed dose by the type of radiation and by the sensitivity of the organs exposed, so that different examinations can be compared by their long-term risk. For X-rays, 1 Gy to the whole body corresponds to 1 Sv.

| Source | Typical effective dose |
|---|---|
| Chest radiograph | about 0.02 mSv |
| CT of the head | about 2 mSv |
| CT of the abdomen | about 8 mSv |
| Natural background, world average | about 2.4 mSv per year |

### Worked example: the price of seeing a faint feature

(a) How many photons must be collected over a feature to detect it reliably if its contrast is 1%? What if its contrast is 0.5%? (b) A CT scan gives an effective dose of 8 mSv. If that dose were spread over a 70 kg body, how much energy would be absorbed, and by how much would it warm the body? Take the specific heat capacity of tissue as $4190\ \text{J/(kg K)}$.

(a) $N \ge 25/C^2 = 25/0.01^2 = 250\,000$ photons. For $C = 0.005$: $N \ge 25/0.005^2 = 1\,000\,000$. Halving the contrast you want to see costs four times the dose. Halving the width of the smallest feature you want to see also costs four times, because the same number of photons must now land on a quarter of the area.

(b) Energy $= 0.008\ \text{J/kg} \times 70\ \text{kg} = 0.56\ \text{J}$. Temperature rise $= 0.008/4190 = 1.9 \times 10^{-6}\ \text{K}$.

The energy is tiny, less than a sip of warm tea delivers. Ionising radiation is harmful not because of heat but because each photon deposits its energy in a few atoms, breaking chemical bonds, including those of DNA. The risk at these doses is small but not zero, so every exposure must be justified and kept as low as reasonably achievable. An abdominal CT scan corresponds to about three years of natural background, and a chest radiograph to about three days.

## Ultrasound: imaging with echoes

Ultrasound is sound at frequencies above human hearing. Medical systems use 2 to 15 MHz. The probe contains a **piezoelectric** crystal, a material that changes thickness when a voltage is applied and produces a voltage when squeezed, so the same element acts as loudspeaker and microphone. It sends a pulse a few cycles long into the body and then listens.

Sound travels through soft tissue at close to $c = 1540\ \text{m/s}$, whatever the frequency. Whenever the pulse meets a boundary between two tissues, part of it is reflected. An echo that returns after a time $t$ has travelled to the boundary and back, so the boundary lies at depth

$$d = \frac{c\,t}{2}$$

One pulse gives the echoes along one line. Sweeping the beam across the body, mechanically or by firing an array of small elements with tiny time delays, builds a two-dimensional picture in which brightness shows echo strength. This is the familiar **B-mode** image.

```figure
caption: Pulse-echo imaging along one line. Each boundary sends back an echo, and its arrival time gives its depth. The echo from bone is far stronger than those between soft tissues because the change in acoustic impedance is much larger.
<svg viewBox="0 0 720 400">
  <defs>
    <marker id="ua" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="ub" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="90" y="60" width="104" height="110" fill="#2f6b54" opacity="0.45"/>
  <rect x="194" y="60" width="156" height="110" fill="#4f9a6e" opacity="0.45"/>
  <rect x="350" y="60" width="208" height="110" fill="#2f6b54" opacity="0.8"/>
  <rect x="558" y="60" width="92" height="110" fill="#eef3e2" opacity="0.8"/>
  <rect x="40" y="76" width="44" height="78" rx="6" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <rect x="84" y="76" width="6" height="78" fill="#e4eeb2"/>
  <text x="62" y="50" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Probe</text>
  <text x="142" y="50" fill="#a9bfb2" font-size="14" text-anchor="middle">Fat</text>
  <text x="272" y="50" fill="#a9bfb2" font-size="14" text-anchor="middle">Muscle</text>
  <text x="454" y="50" fill="#a9bfb2" font-size="14" text-anchor="middle">Liver</text>
  <text x="604" y="50" fill="#a9bfb2" font-size="14" text-anchor="middle">Bone</text>
  <path class="flow" d="M94 88 H548" fill="none" stroke="#e4eeb2" stroke-width="3" marker-end="url(#ua)"/>
  <text x="372" y="80" fill="#e4eeb2" font-size="14" font-weight="600">Pulse going in</text>
  <line x1="190" y1="112" x2="98" y2="112" stroke="#f0a173" stroke-width="2" marker-end="url(#ub)"/>
  <line x1="346" y1="130" x2="98" y2="130" stroke="#f0a173" stroke-width="2" marker-end="url(#ub)"/>
  <line x1="554" y1="152" x2="98" y2="152" stroke="#f0a173" stroke-width="5" marker-end="url(#ub)"/>
  <text x="372" y="122" fill="#f0a173" font-size="14" font-weight="600">Echoes coming back</text>
  <path d="M194 170 V330 M350 170 V330 M558 170 V330" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7" fill="none"/>
  <line x1="90" y1="330" x2="670" y2="330" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M90 330 L90 236 L96 330 H188 L191 300 L194 330 L197 310 L200 330 H345 L348 312 L351 330 L354 318 L357 330 H552 L555 232 L558 330 L561 258 L564 330 L567 300 L570 330 H664" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round"/>
  <text x="90" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="194" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">26</text>
  <text x="350" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">65</text>
  <text x="558" y="350" fill="#a9bfb2" font-size="13" text-anchor="middle">117</text>
  <text x="380" y="386" fill="#a9bfb2" font-size="15" text-anchor="middle">Time after the pulse (µs)</text>
  <text x="106" y="232" fill="#eef3e2" font-size="14">Pulse sent</text>
  <text x="206" y="290" fill="#eef3e2" font-size="14">2 cm: 1% echo</text>
  <text x="362" y="290" fill="#eef3e2" font-size="14">5 cm: weak echo</text>
  <text x="546" y="222" fill="#eef3e2" font-size="14" text-anchor="end">9 cm: 43% echo</text>
</svg>
```

### Worked example: echo timing and frame rate

(a) An echo returns 65 µs after the pulse was sent. How deep is the reflector? (b) A scanner images to a depth of 15 cm. How long must it wait before sending the next pulse, and how many complete images of 128 lines can it make each second?

(a) $d = ct/2 = 1540 \times 65 \times 10^{-6}/2 = 0.050\ \text{m} = 5.0\ \text{cm}$.

(b) The echo from the deepest point returns after $t = 2d/c = 2 \times 0.15/1540 = 195\ \mu\text{s}$. Sending the next pulse sooner would mix up late echoes from one line with early echoes from the next. The largest pulse rate is $1/195\ \mu\text{s} = 5130$ per second, and with 128 lines per image the frame rate is $5130/128 = 40$ images per second.

That is fast enough to watch heart valves open and close. The speed of sound sets a hard limit: more depth, or more lines, means fewer frames.

> [!try] The same physics on your robot
> An HC-SR04 ultrasonic distance sensor sends a short burst of 40 kHz sound into the air and times the echo. Sound in air travels at about 343 m/s, so the round trip takes about 58 µs for each centimetre of range: `distance_cm = echo_time_us / 58`. Measure a wall 1 m away and you should see an echo time near 5.8 ms. Then point it at a cushion and at a hard book at the same distance. The soft, rough surface returns a much weaker echo. Car parking sensors work the same way.

### Acoustic impedance and reflection

How much of the pulse is reflected at a boundary? The answer depends on a property of each tissue called its **acoustic impedance**:

$$Z = \rho c$$

where $\rho$ is the density and $c$ the speed of sound. Its unit is $\text{kg m}^{-2}\,\text{s}^{-1}$, also called the rayl, and tissues have values of about a million rayl (1 MRayl). In a travelling sound wave the pressure $p$ and the velocity $u$ of the vibrating particles are related by $p = Zu$, in the same way that voltage and current are related by electrical impedance.

Let a wave of pressure amplitude $p_i$ in medium 1 strike, at right angles, a boundary with medium 2. A reflected wave $p_r$ returns and a transmitted wave $p_t$ goes on. Two conditions must hold at the boundary.

**Pressure is continuous**, or there would be a net force on a layer of zero mass:

$$p_i + p_r = p_t$$

**Particle velocity is continuous**, or the two media would separate or overlap. The reflected wave travels backwards, so its velocity has the opposite sign:

$$\frac{p_i - p_r}{Z_1} = \frac{p_t}{Z_2}$$

Substitute the first into the second: $Z_2(p_i - p_r) = Z_1(p_i + p_r)$, so

$$\frac{p_r}{p_i} = \frac{Z_2 - Z_1}{Z_2 + Z_1}$$

The intensity of a wave (power per unit area) is proportional to $p^2/Z$. Both the incident and reflected waves are in medium 1, so the fraction of the incident intensity that is reflected is

$$R = \left(\frac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2$$

and the fraction transmitted is $1 - R$. Reflection depends on the *mismatch* in impedance. If $Z_1 = Z_2$ nothing is reflected, even if the densities and sound speeds differ individually.

| Material | $Z$ (MRayl) |
|---|---|
| Air | 0.0004 |
| Fat | 1.38 |
| Water | 1.48 |
| Soft tissue (average) | 1.63 |
| Muscle | 1.70 |
| Bone | about 7.8 |
| Piezoelectric ceramic | about 30 |

### Worked example: three boundaries and a tube of gel

Find the fraction of intensity reflected at a boundary between (a) fat and muscle, (b) soft tissue and bone, and (c) soft tissue and air. (d) What does this mean for a probe held against dry skin?

(a) $R = \left(\dfrac{1.70 - 1.38}{1.70 + 1.38}\right)^2 = (0.104)^2 = 0.011$. About 1% is reflected and 99% carries on to image deeper structures.

(b) $R = \left(\dfrac{7.8 - 1.63}{7.8 + 1.63}\right)^2 = (0.654)^2 = 0.43$. Nearly half is reflected, and bone also absorbs sound strongly, so ultrasound cannot see behind bone. Structures behind it lie in an acoustic shadow.

(c) $R = \left(\dfrac{1.63 - 0.0004}{1.63 + 0.0004}\right)^2 = 0.999$. Essentially everything is reflected.

(d) Even a thin film of air between probe and skin reflects 99.9% of the pulse before it enters the body, and the same again on the way back. The water-based gel squeezed on to the skin has an impedance close to that of tissue and pushes the air out. For the same reason ultrasound cannot image through the air-filled lungs or bowel gas.

The crystal itself is badly mismatched to tissue: $R = ((30 - 1.63)/(30 + 1.63))^2 = 0.80$. Probe makers bond a **matching layer** to its face, a quarter of a wavelength thick and with an impedance near the geometric mean $\sqrt{Z_1 Z_2} = \sqrt{30 \times 1.63} = 7.0\ \text{MRayl}$. Reflections from the two faces of the layer cancel, and most of the energy gets through. Anti-reflection coatings on camera lenses use exactly the same idea for light.

## Choosing the frequency

Two things depend on frequency, and they pull in opposite directions.

**Resolution.** The wavelength is $\lambda = c/f$. Along the beam, two reflectors can be separated only if their echoes do not overlap. A pulse of $n$ cycles is $n\lambda$ long, and because the sound travels out and back, reflectors closer than half that length merge. The **axial resolution** is

$$\Delta z = \frac{n\lambda}{2} = \frac{n\,c}{2f}$$

Higher frequency gives a shorter wavelength and finer detail.

**Attenuation.** Tissue absorbs and scatters ultrasound, and the loss rises in proportion to frequency. In soft tissue it is about 0.5 dB per centimetre per megahertz. For a reflector at depth $d$ the pulse travels $2d$, so the round-trip loss in decibels is

$$L = 2\,\alpha\,f\,d$$

with $\alpha \approx 0.5\ \text{dB cm}^{-1}\,\text{MHz}^{-1}$. A decibel is a logarithmic measure of an intensity ratio: $L = 10\log_{10}(I_1/I_2)$, so 10 dB is a factor of 10 and 60 dB is a factor of a million. Once echoes fall below the electronic noise of the receiver they are lost.

### Worked example: frequency for a deep organ and for a shallow one

A scanner can still detect echoes that have lost 60 dB to attenuation. Take $\alpha = 0.5\ \text{dB cm}^{-1}\,\text{MHz}^{-1}$ and pulses of 3 cycles. Find the highest usable frequency, and the axial resolution at that frequency, for (a) a kidney at a depth of 12 cm and (b) a tendon at 3 cm.

(a) $2 \times 0.5 \times f \times 12 \le 60$ gives $f \le 5.0\ \text{MHz}$. Then $\lambda = 1540/(5.0 \times 10^{6}) = 0.308\ \text{mm}$ and

$$\Delta z = \frac{3 \times 0.308}{2} = 0.46\ \text{mm}$$

(b) $2 \times 0.5 \times f \times 3 \le 60$ gives $f \le 20\ \text{MHz}$. Then $\lambda = 0.077\ \text{mm}$ and $\Delta z = 0.12\ \text{mm}$.

The deep organ must be imaged at low frequency with half-millimetre detail. The shallow tendon can be imaged four times more sharply. This is why a sonographer keeps several probes: low-frequency ones for the abdomen, high-frequency ones for the neck, wrist and eye. The limit is set by physics, not by the electronics.

### Measuring blood speed: the Doppler effect

Sound scattered from moving blood cells returns with its frequency shifted. If the blood moves at speed $v$ at an angle $\theta$ to the beam, the cells receive a shifted frequency and then re-radiate as moving sources, so the shift is applied twice:

$$\Delta f = \frac{2 f v\cos\theta}{c}$$

For $f = 5\ \text{MHz}$, $v = 0.5\ \text{m/s}$ and $\theta = 60^\circ$, $\Delta f = 2 \times 5 \times 10^{6} \times 0.5 \times 0.5/1540 = 1620\ \text{Hz}$, which happens to fall in the range of human hearing. Scanners play it through a loudspeaker and colour the image by speed. This is how the valve jet speeds in [[biomedical/biofluids]] are measured.

> [!real] Sonar, bats and cracked rails
> Pulse-echo ranging was developed for finding submarines, and ships still map the sea bed with it. Bats and dolphins navigate by timing echoes of their own calls. Engineers test welds, aircraft parts and railway rails for hidden cracks with ultrasonic probes: a crack is a thin layer of air inside steel, an enormous impedance mismatch, so it returns a strong echo from a depth where there should be none.

## Magnetic resonance imaging

MRI uses no X-rays and no sound. It listens to the nuclei of hydrogen atoms, which are single protons. The body is about 60% water and each water molecule has two.

**Precession.** A proton has spin and behaves like a tiny bar magnet. In a strong magnetic field $B_0$ the protons line up slightly more often with the field than against it, giving the tissue a small net magnetisation along the field. If that magnetisation is tipped away from the field direction it does not swing straight back. Like a tilted spinning top in gravity (see [[foundations/rotation]]), it **precesses** around the field direction at the **Larmor frequency**:

$$f = \bar\gamma\,B_0, \qquad \bar\gamma = 42.58\ \text{MHz/T for hydrogen}$$

In a 1.5 T magnet this is 63.9 MHz, and at 3 T it is 127.7 MHz. Both are in the radio band.

**Excitation and signal.** A coil around the patient transmits a short pulse of radio waves at exactly the Larmor frequency. Because it is in step with the precession, it tips the magnetisation over, typically by $90^\circ$. This is the resonance of the name. The tipped magnetisation is a rotating magnet, and a rotating magnet induces an alternating voltage in a nearby coil. That voltage, at the Larmor frequency, is the MRI signal.

**Relaxation.** After the pulse the magnetisation returns to equilibrium in two ways, each exponential. The component along the field recovers with time constant $T_1$, and the rotating component that gives the signal decays with a shorter time constant $T_2$:

$$M_z(t) = M_0\left(1 - e^{-t/T_1}\right), \qquad M_{xy}(t) = M_0\,e^{-t/T_2}$$

These times depend on how freely water molecules tumble in each tissue. At 1.5 T, fat has $T_1$ of about 260 ms, white matter of the brain about 800 ms and the watery fluid around the brain about 4000 ms. By choosing how long to wait between pulses (the repetition time $T_R$) and how long to wait before listening (the echo time $T_E$), the operator makes the brightness depend mainly on $T_1$, on $T_2$ or on the density of protons. This freedom gives MRI by far the best soft-tissue contrast of any method.

```figure
caption: Recovery of magnetisation along the field after a 90 degree pulse, for three tissues at 1.5 T. If the next pulse comes after 500 ms, fat has recovered 85%, white matter 46% and fluid only 12%, so they appear bright, grey and dark.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="672" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="50" stroke="#a9bfb2" stroke-width="2"/>
  <text x="375" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Time after the pulse (ms)</text>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Recovered fraction</text>
  <text x="90" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="280" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">1000</text>
  <text x="470" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">2000</text>
  <text x="660" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">3000</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="190" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <text x="78" y="75" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <path d="M84 185 H90 M84 70 H90 M280 300 V306 M470 300 V306 M660 300 V306" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="185" y1="60" x2="185" y2="300" stroke="#f0a173" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M90 300 L104 242 L119 199 L133 167 L147 143 L161 124 L176 111 L190 101 L204 93 L218 87 L233 83 L247 80 L261 77 L290 74 L318 72 L361 71 L432 70 L660 70" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 300 L104 279 L119 261 L133 244 L147 228 L161 214 L176 201 L190 189 L204 179 L218 169 L233 160 L247 152 L261 145 L275 138 L290 132 L304 126 L318 121 L332 117 L347 113 L361 109 L375 105 L389 102 L404 99 L418 97 L432 94 L446 92 L461 90 L475 88 L489 87 L503 85 L518 84 L532 83 L546 81 L560 80 L589 79 L617 77 L646 76 L660 75" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 300 L119 292 L147 283 L176 276 L204 268 L233 261 L261 254 L290 247 L318 240 L347 234 L375 228 L404 222 L432 217 L461 211 L489 206 L518 201 L546 196 L575 192 L603 187 L632 183 L660 179" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="185" cy="104" r="5" fill="#eef3e2"/>
  <circle cx="185" cy="193" r="5" fill="#e4eeb2"/>
  <circle cx="185" cy="273" r="5" fill="#a9bfb2"/>
  <text x="196" y="56" fill="#f0a173" font-size="14" font-weight="600">Next pulse at 500 ms</text>
  <text x="396" y="58" fill="#eef3e2" font-size="15" font-weight="600">Fat</text>
  <text x="330" y="150" fill="#e4eeb2" font-size="15" font-weight="600">White matter</text>
  <text x="500" y="232" fill="#a9bfb2" font-size="15" font-weight="600">Fluid</text>
</svg>
```

**Finding where the signal came from.** A uniform field makes every proton answer at the same frequency. To make an image, extra coils add a small **gradient**, so that the field varies linearly with position, $B = B_0 + G_x x$. The Larmor frequency then labels position:

$$f(x) = \bar\gamma\left(B_0 + G_x x\right)$$

The received signal is a mixture of frequencies, and a Fourier transform sorts it into the amount of signal from each position. Gradients along the other axes select the slice and encode the second direction. The loud knocking of a scanner is the gradient coils flexing as their currents are switched.

### Worked example: frequencies and contrast in a 1.5 T scanner

(a) Find the Larmor frequency at 1.5 T. (b) A gradient of 10 mT/m is applied across a 25 cm field of view. What range of frequencies does the signal contain, and what frequency difference corresponds to 1 mm? (c) With a repetition time of 500 ms, what fraction of the magnetisation has recovered in white matter ($T_1 = 800\ \text{ms}$) and in fluid ($T_1 = 4000\ \text{ms}$)?

(a) $f = 42.58 \times 1.5 = 63.87\ \text{MHz}$.

(b) Across 0.25 m the field changes by $0.010 \times 0.25 = 2.5\ \text{mT}$, so the frequency changes by $42.58 \times 10^{6} \times 0.0025 = 106\ \text{kHz}$. One millimetre corresponds to $42.58 \times 10^{6} \times 0.010 \times 0.001 = 426\ \text{Hz}$. The receiver must resolve 426 Hz in a signal at 63.87 MHz, about 7 parts in a million, which is why the main field must be uniform to a few parts per million.

(c) White matter: $1 - e^{-500/800} = 0.46$. Fluid: $1 - e^{-500/4000} = 0.12$. White matter gives nearly four times the signal of fluid in this image, although both contain plenty of water.

> [!real] A magnet colder than outer space
> The field of a clinical MRI magnet, 1.5 or 3 T, is about 30 000 to 60 000 times the Earth's field. It is made by a coil of niobium-titanium wire carrying several hundred amperes. Bathed in liquid helium at about 4 K the wire is a superconductor with no resistance, so once the current has been started it flows for years with no power supply. The field is therefore always on. Loose steel objects such as scissors, gas cylinders and floor polishers are pulled towards the magnet with great force, so everything and everyone entering the room is screened first. Some implants and pacemakers are unsafe in the field.

## Going deeper

### How a CT image is really reconstructed

The simplest reconstruction is **back-projection**. Take each projection and smear its values back across the slice along the rays that produced them, then add the smears from all angles. Where a dense object lies, every smear passes through it and the sum is large. The result does show the object, but blurred: a point becomes a star, and with many angles a haze that falls off as one over the distance from the point.

The cure comes from a remarkable result called the **central slice theorem**. Take the one-dimensional Fourier transform of a projection, which describes it as a sum of ripples of different spatial frequency. That transform is exactly one line, through the centre, of the two-dimensional Fourier transform of the slice, at the angle of the projection. Projections at all angles fill in the whole two-dimensional transform, line by line like the spokes of a wheel, and an inverse transform gives the slice. Spokes crowd together near the centre and spread apart further out, so low spatial frequencies are over-counted. **Filtered back-projection** corrects this by multiplying each projection's transform by a ramp proportional to spatial frequency before smearing it back. This is the mathematics Cormack worked out, and it reduces the job to a few fast operations per projection.

Two practical limits remain. The Beer-Lambert law assumes one photon energy, but a tube emits a spectrum. Low-energy photons are absorbed first, so the beam that emerges from a thick body is "harder" than the one that went in, and $\mu$ appears to fall with depth. Uncorrected, this **beam hardening** makes the centre of a uniform object look less dense than its edge. And metal implants absorb almost everything, leaving rays with no usable signal and streaks across the image.

### Why the MRI signal is so weak

The two orientations of a proton in a field differ in energy by $\Delta E = hf$, where $f$ is the Larmor frequency. Thermal agitation, with energy of order $kT$, almost completely scrambles the alignment. The excess fraction of protons aligned with the field is approximately

$$\frac{\Delta N}{N} \approx \frac{hf}{2kT}$$

At 1.5 T and body temperature, $hf = 6.63 \times 10^{-34} \times 63.87 \times 10^{6} = 4.2 \times 10^{-26}\ \text{J}$ and $kT = 1.38 \times 10^{-23} \times 310 = 4.3 \times 10^{-21}\ \text{J}$, so

$$\frac{\Delta N}{N} \approx \frac{4.2 \times 10^{-26}}{2 \times 4.3 \times 10^{-21}} = 4.9 \times 10^{-6}$$

Only about five protons in a million contribute. MRI works at all because there are so many: a cubic millimetre of water holds about $6.7 \times 10^{19}$ hydrogen nuclei, leaving an excess of about $3 \times 10^{14}$. The excess is proportional to $B_0$, which is the main reason for building stronger magnets. It also explains the trade that every MRI protocol makes. Halving the voxel side divides the number of protons, and the signal, by eight, and the only ways to win it back are a stronger field or a longer scan. Averaging $n$ repeats improves the signal-to-noise ratio by only $\sqrt n$.

### One set of trade-offs

Across all four methods the same pattern appears. Signal-to-noise ratio grows only as the square root of the number of photons, pulses or averages collected. Finer resolution means fewer photons or protons in each element, so more dose or more time. X-rays buy contrast for bone at the cost of dose. Ultrasound buys resolution with frequency at the cost of depth. MRI buys soft-tissue contrast at the cost of time, money and a very large magnet. Choosing a modality is an engineering decision about which property of tissue answers the clinical question at the lowest cost to the patient.

## Explore it

```lab
title: Choose an ultrasound frequency
intro: Trade detail against depth, and see when the echo is lost in the noise.
var f = 5 | 1..20 step 0.5 | Frequency | MHz
var d = 10 | 1..25 step 0.5 | Depth of the target | cm
var n = 3 | 1..8 step 1 | Cycles in each pulse |
var a = 0.5 | 0.3..1 step 0.05 | Attenuation | dB/cm/MHz
out lam = 1.54/f | Wavelength in tissue | mm
out res = n*lam/2 | Axial resolution | mm
out loss = 2*a*f*d | Round-trip attenuation | dB
out t = 2*d/100/1540*1e6 | Echo return time | µs
out fps = 1e6/t/128 | Frame rate with 128 lines | per second
plot loss vs f | Round-trip loss against frequency
line lim = 60 | Weakest echo the receiver can detect (60 dB)
try: Set the depth to 15 cm. Predict the highest frequency that keeps the loss under 60 dB, then find it. What axial resolution does that give? Now set the depth to 2 cm and repeat. Explain why a probe for scanning the eye and a probe for scanning the liver cannot be the same design.
```

## Formulas to know

- $I = I_0\,e^{-\mu x}$ :: Beer-Lambert law: intensity of a narrow X-ray beam after a thickness $x$ of material
- $x_{1/2} = \dfrac{\ln 2}{\mu}$ :: half-value layer, the thickness that halves the beam
- $HU = 1000\,\dfrac{\mu - \mu_{water}}{\mu_{water}}$ :: Hounsfield unit, the CT scale on which water is 0 and air is $-1000$
- $\text{SNR} = \sqrt{N}$ :: signal-to-noise ratio when $N$ photons are counted; doubling it costs four times the dose
- $d = \dfrac{c\,t}{2}$ :: depth of a reflector from the echo return time, with $c = 1540\ \text{m/s}$ in soft tissue
- $Z = \rho c$ :: acoustic impedance of a material
- $R = \left(\dfrac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2$ :: fraction of ultrasound intensity reflected at a boundary at normal incidence
- $\Delta z = \dfrac{n\,c}{2f}$ :: axial resolution of a pulse of $n$ cycles
- $L = 2\,\alpha f d$ :: round-trip attenuation in decibels for a target at depth $d$
- $\Delta f = \dfrac{2 f v\cos\theta}{c}$ :: Doppler shift from blood moving at speed $v$ at angle $\theta$ to the beam
- $f = \bar\gamma B_0$ :: Larmor frequency; $\bar\gamma = 42.58\ \text{MHz/T}$ for hydrogen
- $M_z = M_0\left(1 - e^{-t/T_1}\right)$ :: recovery of magnetisation along the field after a 90 degree pulse

## Watch out

- Attenuation is exponential, not linear. Doubling the thickness squares the transmitted fraction; it does not halve it.
- The echo travels there and back. Forgetting the factor of 2 in $d = ct/2$ doubles every depth.
- Reflection depends on the difference in acoustic impedance between two materials, not on how dense either one is. Two dense materials with equal $Z$ reflect nothing.
- A radiograph shows a sum along each ray. A CT image shows the value at each point. They are not the same picture at different sharpness.
- Higher ultrasound frequency gives better resolution but less depth. There is no single best frequency.
- MRI and ultrasound do not use ionising radiation. "Magnetic resonance" involves radio waves and the nucleus, but nothing radioactive.
- Sieverts and grays both equal joules per kilogram, but the sievert includes weighting for biological effect. Do not add doses to different organs as if they were the same.
- Use consistent units for $\mu$ and thickness. A coefficient in $\text{cm}^{-1}$ needs a thickness in cm.

## Check yourself

1. [mcq] Bone appears white on an X-ray film mainly because
   - ( ) bone emits X-rays of its own
   - (x) bone has a higher attenuation coefficient than soft tissue, so fewer photons reach the detector behind it
   - ( ) X-rays travel more slowly in bone
   - ( ) bone reflects X-rays back to the tube
   > Calcium's higher atomic number and bone's higher density give a larger $\mu$. Fewer photons arrive, and on a traditional film less exposure looks white.
2. [mcq] A beam passes through one half-value layer and then a second identical layer. The fraction transmitted through both is
   - ( ) zero
   - ( ) one half
   - (x) one quarter
   - ( ) one third
   > Each layer halves what reaches it: $\tfrac12 \times \tfrac12 = \tfrac14$. Exponential attenuation never reaches zero.
3. [mcq] The key advantage of CT over a plain radiograph is that CT
   - ( ) uses a lower radiation dose
   - ( ) uses sound instead of X-rays
   - (x) finds the attenuation at each point of a slice, so overlying structures no longer hide each other
   - ( ) does not need a computer
   > CT solves for $\mu$ voxel by voxel from many projections. It generally uses more dose than a radiograph, not less.
4. [mcq] To halve the random noise in an X-ray image without changing anything else, the dose must be
   - ( ) halved
   - ( ) doubled
   - (x) multiplied by four
   - ( ) multiplied by sixteen
   > SNR $= \sqrt N$, so doubling the SNR needs four times as many photons.
5. [mcq] Gel is put between an ultrasound probe and the skin in order to
   - ( ) cool the probe
   - ( ) make the probe slide more easily, and nothing else
   - (x) remove the air layer, whose very low acoustic impedance would reflect almost all the sound
   - ( ) increase the frequency of the sound
   > Air has $Z \approx 0.0004\ \text{MRayl}$ against about 1.6 for tissue, giving a reflection of 99.9%. Gel matches tissue closely.
6. [mcq] A sonographer changes from a 3 MHz probe to a 10 MHz probe. Compared with before, the image will
   - ( ) show more depth and finer detail
   - ( ) show more depth and coarser detail
   - (x) show finer detail but less depth
   - ( ) be unchanged, because the speed of sound is the same
   > Shorter wavelength improves resolution, but attenuation rises in proportion to frequency, so deep echoes are lost.
7. [mcq] In MRI, gradient coils are used to
   - ( ) produce the main magnetic field
   - ( ) cool the magnet
   - (x) make the Larmor frequency depend on position, so that the origin of each part of the signal can be found
   - ( ) shield the patient from radio waves
   > With $B = B_0 + G_x x$ the frequency $f = \bar\gamma B$ becomes a label for position, decoded by a Fourier transform.
8. [num] Find the wavelength in soft tissue of 3.5 MHz ultrasound, in mm. Take $c = 1540\ \text{m/s}$.
   = 0.44 ± 0.005 mm | calc: 1540/3.5e6*1000
   > $\lambda = c/f = 1540/(3.5 \times 10^{6}) = 4.4 \times 10^{-4}\ \text{m} = 0.44\ \text{mm}$.
9. [num] What percentage of a narrow X-ray beam passes through 10 cm of tissue with $\mu = 0.20\ \text{cm}^{-1}$?
   = 13.5 ± 0.2 % | calc: exp(-0.20*10)*100
   > $I/I_0 = e^{-0.20 \times 10} = e^{-2} = 0.135$, or 13.5%.
10. [num] A material has $\mu = 0.35\ \text{cm}^{-1}$ for a certain X-ray beam. Find its half-value layer in cm.
   = 1.98 ± 0.02 cm | calc: ln(2)/0.35
   > $x_{1/2} = \ln 2/\mu = 0.693/0.35 = 1.98\ \text{cm}$.
11. [num] A CT voxel has $\mu = 0.230\ \text{cm}^{-1}$ at the scanner's effective energy, where $\mu_{water} = 0.206\ \text{cm}^{-1}$. Find its value in Hounsfield units.
   = 116.5 ± 1.5 HU | calc: 1000*(0.230 - 0.206)/0.206
   > $HU = 1000 \times 0.024/0.206 = 116.5$. This is denser than ordinary soft tissue.
12. [num] An ultrasound echo returns 91 µs after the pulse. Find the depth of the reflector in cm ($c = 1540\ \text{m/s}$).
   = 7.01 ± 0.07 cm | calc: 1540*91e-6/2*100
   > $d = ct/2 = 1540 \times 91 \times 10^{-6}/2 = 0.0701\ \text{m} = 7.01\ \text{cm}$.
13. [num] Find the percentage of ultrasound intensity reflected at a boundary between liver ($Z = 1.65\ \text{MRayl}$) and fat ($Z = 1.38\ \text{MRayl}$).
   = 0.794 ± 0.01 % | calc: ((1.65 - 1.38)/(1.65 + 1.38))^2*100
   > $R = (0.27/3.03)^2 = (0.0891)^2 = 0.00794$, or 0.79%.
14. [num] Find the Larmor frequency of hydrogen in a 3.0 T scanner, in MHz.
   = 127.7 ± 0.2 MHz | calc: 42.58*3
   > $f = \bar\gamma B_0 = 42.58 \times 3.0 = 127.7\ \text{MHz}$.
15. [num] A detector element collects 2500 X-ray photons on average. Find the random noise as a percentage of the signal.
   = 2 ± 0.03 % | calc: 1/sqrt(2500)*100
   > Noise $= \sqrt{2500} = 50$ photons, which is $50/2500 = 2\%$ of the signal.
16. [num] What thickness of lead, in mm, reduces a 60 keV beam to 5% of its intensity? Take $\mu = 57\ \text{cm}^{-1}$.
   = 0.526 ± 0.006 mm | calc: ln(20)/57*10
   > $e^{-\mu x} = 0.05$ gives $x = \ln 20/57 = 0.0526\ \text{cm} = 0.526\ \text{mm}$.
17. [num] A 60 keV ray crosses 3.0 cm of fat ($\mu = 0.19\ \text{cm}^{-1}$), 12 cm of soft tissue ($0.21\ \text{cm}^{-1}$) and 1.5 cm of bone ($0.60\ \text{cm}^{-1}$). What percentage of the photons emerge?
   = 1.85 ± 0.03 % | calc: exp(-(3*0.19 + 12*0.21 + 1.5*0.60))*100
   > The exponents add: $0.57 + 2.52 + 0.90 = 3.99$. $I/I_0 = e^{-3.99} = 0.0185$, or 1.85%.
18. [num] An ultrasound scanner images to a depth of 20 cm with 192 lines per image. Find the greatest possible frame rate, in images per second ($c = 1540\ \text{m/s}$).
   = 20.1 ± 0.2 per second | calc: 1540/(2*0.20)/192
   > Each line needs $2 \times 0.20/1540 = 260\ \mu\text{s}$, so 3850 lines per second, and $3850/192 = 20.1$ images per second.
19. [num] A 4.0 MHz Doppler probe pointed at $45^\circ$ to an artery records a frequency shift of 2.0 kHz. Find the blood speed in m/s ($c = 1540\ \text{m/s}$).
   = 0.544 ± 0.006 m/s | calc: 2000*1540/(2*4e6*cos(rad(45)))
   > $v = \Delta f\,c/(2f\cos\theta) = 2000 \times 1540/(2 \times 4.0 \times 10^{6} \times 0.7071) = 0.544\ \text{m/s}$.
20. [num] A probe must image a target 8.0 cm deep in tissue with attenuation $0.60\ \text{dB cm}^{-1}\,\text{MHz}^{-1}$. The receiver can accept a round-trip loss of 70 dB. Using the highest frequency this allows and pulses of 2 cycles, find the axial resolution in mm ($c = 1540\ \text{m/s}$).
   = 0.211 ± 0.003 mm | calc: 2*1540/(70/(2*0.6*8)*1e6)/2*1000
   > $2\alpha f d \le 70$ gives $f \le 70/(2 \times 0.60 \times 8.0) = 7.29\ \text{MHz}$. Then $\lambda = 1540/(7.29 \times 10^{6}) = 0.211\ \text{mm}$ and $\Delta z = n\lambda/2 = 2 \times 0.211/2 = 0.211\ \text{mm}$.
21. [num] A soft-tissue feature 1.5 cm thick has an attenuation coefficient $0.004\ \text{cm}^{-1}$ higher than its surroundings. Taking the contrast as $C \approx \Delta\mu \times$ thickness and using the Rose criterion $C\sqrt N \ge 5$, find the smallest number of photons that must be collected over the feature to detect it.
   = 694000 ± 7000 photons | calc: (5/(0.004*1.5))^2
   > $C = 0.004 \times 1.5 = 0.006$. $N \ge (5/0.006)^2 = 833^2 = 694\,000$ photons. Low-contrast soft-tissue detail is expensive in dose.
22. [num] For slice selection an MRI scanner applies a gradient of 12 mT/m and transmits a radio pulse with a bandwidth of 1.5 kHz. Only protons whose Larmor frequency lies within the bandwidth are excited. Find the slice thickness in mm ($\bar\gamma = 42.58\ \text{MHz/T}$).
   = 2.94 ± 0.03 mm | calc: 1500/(42.58e6*0.012)*1000
   > Along the gradient the frequency changes by $\bar\gamma G = 42.58 \times 10^{6} \times 0.012 = 5.11 \times 10^{5}\ \text{Hz/m}$. A bandwidth of 1500 Hz covers $1500/5.11 \times 10^{5} = 2.94 \times 10^{-3}\ \text{m} = 2.94\ \text{mm}$.
23. [num] Two tissues have the same proton density but $T_1$ values of 900 ms and 1400 ms. After a 90 degree pulse the recovered fractions are $1 - e^{-t/T_1}$. Find the waiting time, in ms, at which the difference between the two recovered fractions is greatest.
   = 1113 ± 12 ms | calc: ln(1400/900)/(1/900 - 1/1400)
   > The difference is $D(t) = e^{-t/1400} - e^{-t/900}$. Setting $dD/dt = 0$: $\tfrac{1}{900}e^{-t/900} = \tfrac{1}{1400}e^{-t/1400}$, so $e^{t(1/900 - 1/1400)} = 1400/900$ and $t = \ln(1.556)/(3.968 \times 10^{-4}) = 1113\ \text{ms}$. There the fractions are 0.71 and 0.55, a difference of 0.16.
24. [open] Derive the Beer-Lambert law for a narrow X-ray beam from the statement that each thin layer removes the same fraction of the photons that reach it. State two assumptions, and explain one way in which a real CT scanner violates them and what artefact results.
   > Mark scheme. For a thin slab $dx$, the fraction removed is $\mu\,dx$, so $dI = -\mu I\,dx$. Separate variables: $dI/I = -\mu\,dx$. Integrate from $I_0$ at $x = 0$: $\ln(I/I_0) = -\mu x$, so $I = I_0 e^{-\mu x}$. Assumptions: a single photon energy (so $\mu$ is constant with depth); a narrow beam with scattered photons not reaching the detector; uniform material along the path, or else the integral of $\mu$ replaces $\mu x$. Violation: the tube emits a spectrum, low-energy photons are removed preferentially, and the effective $\mu$ falls with depth (beam hardening), which makes the centre of a uniform object appear less dense (cupping) and causes dark streaks between dense objects. Alternatively: scatter reaching the detectors reduces contrast; metal blocks the beam almost completely and causes streaks.
25. [open] A patient has a suspected problem in each of these: (i) a broken wrist, (ii) a torn knee ligament, (iii) blood flow through a heart valve, (iv) bleeding inside the skull after an accident. For each, choose an imaging method and justify the choice from the physics.
   > Mark scheme. (i) Plain radiograph: bone has a much higher attenuation coefficient than soft tissue, so contrast is high, resolution is about 0.1 mm, and the dose (hundredths of a millisievert) and cost are very low. (ii) MRI: ligaments, cartilage and fluid differ little in X-ray attenuation but differ in $T_1$, $T_2$ and proton density, so MRI gives the soft-tissue contrast, with no ionising radiation. High-frequency ultrasound is a reasonable alternative for superficial tendons. (iii) Ultrasound with Doppler: real-time imaging at tens of frames per second shows the valve moving, and the Doppler shift gives the jet speed and hence the pressure drop; no ionising radiation, and the scanner comes to the bedside. A window between the ribs avoids bone and lung. (iv) CT: fast (seconds), widely available in emergency departments, shows fresh blood and skull fractures clearly through bone, and is compatible with life-support equipment that could not enter an MRI room; ultrasound cannot pass through the adult skull. The dose of about 2 mSv is justified by the urgency.

## Key terms

- **Attenuation coefficient**: the fraction of photons removed from a narrow beam per unit thickness of material, written $\mu$.
- **Half-value layer**: the thickness of a material that reduces the beam intensity by half.
- **Projection**: the set of line integrals of attenuation measured across the detectors at one angle.
- **Hounsfield unit**: the CT scale that expresses attenuation relative to water, with water at 0 and air at $-1000$.
- **Effective dose**: absorbed radiation energy per kilogram, weighted for radiation type and organ sensitivity, measured in sieverts.
- **Acoustic impedance**: the product of density and sound speed, which governs reflection at a boundary.
- **Piezoelectric**: describing a material that produces a voltage when deformed and deforms when a voltage is applied.
- **Axial resolution**: the smallest separation along the beam at which two reflectors give separate echoes.
- **Doppler shift**: the change in frequency of a wave reflected from a moving target.
- **Larmor frequency**: the frequency at which nuclear magnetisation precesses in a magnetic field, proportional to the field.
- **Relaxation times**: the time constants $T_1$ and $T_2$ with which magnetisation recovers along the field and decays across it.
- **Gradient**: a deliberate linear variation of magnetic field with position, used in MRI to encode where the signal comes from.
- **Voxel**: one volume element of a three-dimensional image.
- **Contrast-to-noise ratio**: the difference in signal between a feature and its background divided by the noise.
