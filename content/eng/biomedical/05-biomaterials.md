---
id: biomaterials
title: Biomaterials and implants: hips, knees, limbs and scaffolds
stage: Mechanics of the body
minutes: 90
summary: Choose materials for devices that live in or on the body, and calculate load sharing with bone, fatigue and wear of joint implants, the forces in prosthetic limbs and the stiffness of porous tissue scaffolds.
real: Why a hip implant that is too strong can make the bone around it waste away
keywords: biomaterial, biocompatible, implant, hip replacement, knee replacement, titanium, cobalt chromium, uhmwpe, polyethylene wear, stress shielding, young's modulus of bone, bone cement, osseointegration, fatigue, corrosion, prosthetic limb, prosthetic hand grip force, 3d printed hand, how strong does a prosthetic finger need to be, running blade, socket, tissue engineering, scaffold, porosity, biodegradable polymer, pla, what material is safe on skin
builds: prosthetic hand, prosthetic leg, exoskeleton glove, 3d printed splint, running blade model, knee brace, artificial joint model, bone scaffold, orthotic insole, wearable case, robotic gripper
prereq: biomechanics
---

## First look

More than a million hip joints are replaced around the world every year. The operation takes about an hour and can give decades of pain-free walking. The implant must carry three times body weight a million times a year, in warm salty water, without breaking, wearing out, corroding or provoking the body to attack it. The surprising part is that making it strong is not the hard problem. An implant that is too stiff takes the load away from the bone beside it, and bone that is not loaded dissolves.

This lesson is about choosing and shaping materials for the body. You will learn what "biocompatible" means, compare metals, polymers and ceramics with bone, derive how an implant and a bone share load, check a hip stem against fatigue, estimate how fast a plastic bearing wears, work out the grip of a tendon-driven prosthetic hand, and design the porosity of a scaffold on which new tissue can grow. The forces come from [[biomedical/biomechanics]], and the material science is developed further in [[materials/mechanical-properties]].

## What makes a material a biomaterial

A **biomaterial** is a material intended to work in contact with living tissue. There is no such thing as a material that the body ignores. Within seconds of implantation proteins coat the surface, and cells respond to that coating. What happens next sorts materials into three groups.

- **Bioinert** materials, such as titanium, alumina and polyethylene, provoke a minimal response. The body typically walls them off with a thin fibrous capsule.
- **Bioactive** materials bond to tissue. Hydroxyapatite, the calcium phosphate mineral that makes up most of the mass of bone, is sprayed on to implants so that bone grows on to it.
- **Bioresorbable** materials, such as the polymers used in dissolving stitches, are broken down and removed by the body once their job is done.

**Biocompatibility** is therefore not a property of a material alone. It is the ability of a material to perform with an appropriate response from the body *in a specific application*. Polyethylene is excellent as a bearing surface, but its wear particles, a thousandth of a millimetre across, trigger inflammation that destroys bone.

An implant material must satisfy a list of requirements at the same time:

1. No toxic, allergic or cancer-causing effect from the material or anything it releases.
2. Resistance to corrosion and degradation in body fluid, a warm solution of salt at 37 °C containing proteins and dissolved oxygen.
3. Enough strength, and above all enough fatigue strength, for the loads.
4. A suitable stiffness for the tissue it works with.
5. Resistance to wear where surfaces slide.
6. The ability to be made in the required shape and sterilised without damage.

Most implant metals survive body fluid because they protect themselves. Titanium, and the chromium in cobalt-chromium alloys and stainless steel, react with oxygen to form an oxide film a few nanometres thick that seals the surface. This is **passivation**. If the film is scratched it re-forms within milliseconds. Trouble arises where it cannot: in tight crevices starved of oxygen, and at joints between parts that rub with tiny movements (fretting). Two different metals in contact also form a small battery, and the less noble one corrodes faster. The electrochemistry is covered in [[materials/electrochemistry]].

The mechanical properties of the main implant materials are compared with bone below. The Young's modulus $E$ is the ratio of stress to strain in the elastic range: it measures stiffness.

| Material | Young's modulus (GPa) | Strength (MPa) | Typical use |
|---|---|---|---|
| Cortical (dense) bone | about 18 | about 130 in tension | |
| Cancellous (spongy) bone | 0.1 to 2 | 2 to 20 | |
| Titanium alloy Ti-6Al-4V | 110 | yield about 880 | stems, plates, screws |
| Cobalt-chromium alloy | 210 | yield 500 to 1000 | heads, knee components |
| Stainless steel 316L | 193 | yield 200 to 700 | temporary plates, screws |
| Alumina ceramic | 380 | brittle; very hard | heads, liners |
| UHMWPE (polyethylene) | about 0.8 | yield about 21 | bearing liners |
| PMMA bone cement | about 2.5 | about 35 in tension | fixing stems |
| PEEK | 3.6 | about 100 | spinal cages |

```figure
caption: Stiffness of implant materials compared with bone, on a logarithmic scale. Every structural metal is far stiffer than the bone it is fixed to, and titanium alloy is the least mismatched of them.
<svg viewBox="0 0 720 360">
  <line x1="250" y1="304" x2="660" y2="304" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M250 304 V310 M350 304 V310 M450 304 V310 M550 304 V310 M650 304 V310" stroke="#a9bfb2" stroke-width="2"/>
  <text x="250" y="326" fill="#a9bfb2" font-size="13" text-anchor="middle">0.1</text>
  <text x="350" y="326" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="450" y="326" fill="#a9bfb2" font-size="13" text-anchor="middle">10</text>
  <text x="550" y="326" fill="#a9bfb2" font-size="13" text-anchor="middle">100</text>
  <text x="650" y="326" fill="#a9bfb2" font-size="13" text-anchor="middle">1000</text>
  <text x="450" y="350" fill="#a9bfb2" font-size="15" text-anchor="middle">Young's modulus (GPa)</text>
  <line x1="475" y1="26" x2="475" y2="304" stroke="#e4eeb2" stroke-width="2" stroke-dasharray="5 6"/>
  <rect x="250" y="34" width="358" height="18" fill="#a9bfb2"/>
  <rect x="250" y="64" width="332" height="18" fill="#a9bfb2"/>
  <rect x="250" y="94" width="329" height="18" fill="#a9bfb2"/>
  <rect x="250" y="124" width="304" height="18" fill="#f0a173"/>
  <rect x="250" y="154" width="225" height="18" fill="#e4eeb2"/>
  <rect x="250" y="184" width="156" height="18" fill="#4f9a6e"/>
  <rect x="250" y="214" width="140" height="18" fill="#4f9a6e"/>
  <rect x="250" y="244" width="90" height="18" fill="#4f9a6e"/>
  <rect x="250" y="274" width="48" height="18" fill="#e4eeb2"/>
  <text x="238" y="48" fill="#eef3e2" font-size="14" text-anchor="end">Alumina ceramic</text>
  <text x="238" y="78" fill="#eef3e2" font-size="14" text-anchor="end">Cobalt-chromium</text>
  <text x="238" y="108" fill="#eef3e2" font-size="14" text-anchor="end">Stainless steel</text>
  <text x="238" y="138" fill="#f0a173" font-size="14" font-weight="600" text-anchor="end">Titanium alloy</text>
  <text x="238" y="168" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">Cortical bone</text>
  <text x="238" y="198" fill="#eef3e2" font-size="14" text-anchor="end">PEEK</text>
  <text x="238" y="228" fill="#eef3e2" font-size="14" text-anchor="end">Bone cement</text>
  <text x="238" y="258" fill="#eef3e2" font-size="14" text-anchor="end">Polyethylene</text>
  <text x="238" y="288" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">Spongy bone</text>
  <text x="616" y="48" fill="#a9bfb2" font-size="13">380</text>
  <text x="590" y="78" fill="#a9bfb2" font-size="13">210</text>
  <text x="587" y="108" fill="#a9bfb2" font-size="13">193</text>
  <text x="562" y="138" fill="#f0a173" font-size="13">110</text>
  <text x="483" y="168" fill="#e4eeb2" font-size="13">18</text>
  <text x="414" y="198" fill="#a9bfb2" font-size="13">3.6</text>
  <text x="398" y="228" fill="#a9bfb2" font-size="13">2.5</text>
  <text x="348" y="258" fill="#a9bfb2" font-size="13">0.8</text>
  <text x="306" y="288" fill="#e4eeb2" font-size="13">about 0.3</text>
</svg>
```

> [!real] The accident that made titanium the bone metal
> In 1952 the Swedish researcher Per-Ingvar Brånemark fixed small titanium chambers into rabbit bone to watch blood flow through a window. When he tried to take them out for re-use, he found the bone had grown on to the metal so firmly that they could not be removed. He called the effect **osseointegration** and in 1965 used it to anchor the first titanium dental implants in a patient. Most cementless hip stems and nearly all dental implants now rely on it.

## Sharing the load: stress shielding

Bone is alive. Cells in it constantly remove old bone and lay down new, and they are guided by strain. Where bone is loaded more than usual it thickens. Where it is loaded less it thins. This is **Wolff's law**, named after the nineteenth-century German surgeon who described it. A tennis player's racket arm has thicker bones than the other arm, and astronauts lose bone mass in orbit.

Now put a metal stem down the hollow centre of a thigh bone and bond the two together. Load that the bone used to carry alone is now shared. To find the shares, model the stem and the surrounding bone as two bars side by side, fixed together at both ends, carrying a total axial force $F$.

Because they are bonded, both shorten by the same amount, so both have the same strain $\varepsilon$. For each bar, stress is $\sigma = E\varepsilon$ and force is stress times area:

$$F_b = E_b A_b\,\varepsilon, \qquad F_s = E_s A_s\,\varepsilon$$

where the subscripts $b$ and $s$ stand for bone and stem. The forces add to the total, $F = F_b + F_s$, so

$$\varepsilon = \frac{F}{E_bA_b + E_sA_s}$$

$$\frac{F_b}{F} = \frac{E_bA_b}{E_bA_b + E_sA_s}$$

Load is shared in proportion to **axial stiffness** $EA$. The stiffer member takes more. The bone's share falls if the stem is made of a stiffer material or made thicker. The reduction of stress in bone by a stiffer implant is called **stress shielding**, and the bone responds to it by wasting away, which can loosen the implant years later.

### Worked example: a titanium stem and a cobalt-chromium stem

The shaft of a femur has an outer diameter of 27 mm and a central canal 13 mm in diameter. A solid stem fills the canal and is fully bonded. Take $E = 18\ \text{GPa}$ for bone, 110 GPa for titanium alloy and 210 GPa for cobalt-chromium. For an axial load of 2000 N, find the stress in the bone before the implant, and with each stem.

Areas:

$$A_b = \frac{\pi}{4}\left(27^2 - 13^2\right) = 440\ \text{mm}^2, \qquad A_s = \frac{\pi}{4}\,13^2 = 133\ \text{mm}^2$$

Before the implant the bone carries everything: $\sigma_b = 2000/440 = 4.5\ \text{MPa}$.

Axial stiffnesses, in units of GPa mm²: bone $18 \times 440 = 7920$; titanium stem $110 \times 133 = 14\,600$; cobalt-chromium stem $210 \times 133 = 27\,900$.

Titanium: $F_b/F = 7920/(7920 + 14\,600) = 0.35$, so $\sigma_b = 0.35 \times 4.5 = 1.6\ \text{MPa}$.

Cobalt-chromium: $F_b/F = 7920/(7920 + 27\,900) = 0.22$, so $\sigma_b = 1.0\ \text{MPa}$.

The bone alongside a titanium stem carries about a third of its former stress, and alongside a cobalt-chromium stem about a fifth. This is the main reason cementless stems are made of titanium alloy although cobalt-chromium is stronger and harder. The model is crude: real load transfers gradually along the stem, so the bone near the top is shielded most, and that is where bone loss is seen on X-rays.

## The hip implant

A total hip replacement has four parts. A **stem** sits in the canal of the femur. A polished ball, the **head**, is fitted on a tapered spigot on the stem's neck. It turns inside a **liner**, usually of polyethylene, held in a metal **cup** fixed in the socket of the pelvis.

```figure
caption: A total hip replacement in cross-section. The joint force acts on the head, to one side of the stem, so the neck and stem are bent as well as compressed at every step.
<svg viewBox="0 0 720 420">
  <defs>
    <marker id="ha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path d="M212 30 H430 V74 L352 86 A62 62 0 0 0 250 178 L212 196 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M336 214 L384 166 L408 190 L410 404 L338 404 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M358 232 L388 232 L386 404 L362 404 Z" fill="#1b3a2d"/>
  <path d="M335.4 94.6 A50 50 0 0 0 264.6 165.4" fill="none" stroke="#eef3e2" stroke-width="8"/>
  <path d="M329 101 A41 41 0 0 0 271 159" fill="none" stroke="#e4eeb2" stroke-width="7"/>
  <line x1="318" y1="148" x2="366" y2="196" stroke="#a9bfb2" stroke-width="16" stroke-linecap="round"/>
  <path d="M352 190 L392 198 L380 376 L367 376 Z" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="300" cy="130" r="34" fill="#eef3e2" stroke="#1b3a2d" stroke-width="2"/>
  <line x1="150" y1="70" x2="276" y2="118" stroke="#f0a173" stroke-width="5" marker-end="url(#ha)"/>
  <text x="24" y="34" fill="#f0a173" font-size="15" font-weight="600">Joint force in walking:</text>
  <text x="24" y="56" fill="#f0a173" font-size="15" font-weight="600">about 3 × body weight</text>
  <text x="222" y="54" fill="#eef3e2" font-size="14">Pelvis</text>
  <path d="M470 52 L340 90 M470 88 L333 104 M470 124 L336 130 M470 164 L350 176 M470 294 L384 294 M470 334 L404 334" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="478" y="57" fill="#eef3e2" font-size="15" font-weight="600">Metal cup</text>
  <text x="478" y="93" fill="#e4eeb2" font-size="15" font-weight="600">Polyethylene liner</text>
  <text x="478" y="129" fill="#eef3e2" font-size="15" font-weight="600">Head: ceramic or metal</text>
  <text x="478" y="169" fill="#eef3e2" font-size="15" font-weight="600">Neck</text>
  <text x="478" y="299" fill="#eef3e2" font-size="15" font-weight="600">Stem: titanium alloy</text>
  <text x="478" y="339" fill="#eef3e2" font-size="15" font-weight="600">Femur: cortical bone</text>
  <text x="478" y="361" fill="#a9bfb2" font-size="14">grows on to the stem surface</text>
</svg>
```

**Fixation.** The stem and cup must be locked to bone. One method fills the gap with PMMA **bone cement**, a cold-curing acrylic that acts as a grout, not a glue: it locks into the pores of the bone. The other leaves a rough or porous metal surface, often coated with hydroxyapatite, pressed tightly into the bone so that bone grows into it over the following months.

**Loads.** You showed in [[biomedical/biomechanics]] that standing on one leg puts about 2.5 times body weight through the hip. Instrumented implants have measured about 2.5 to 3 times body weight in walking and several times more in a stumble. The head is offset from the line of the stem by about 40 mm, so this force bends the neck and the upper stem.

For a round bar of diameter $d$ carrying a bending moment $M$, the largest stress is at the surface (see [[civil/bending]]):

$$\sigma_{max} = \frac{M\,y}{I} = \frac{M\,(d/2)}{\pi d^4/64} = \frac{32M}{\pi d^3}$$

where $I$ is the second moment of area of the cross-section and $y$ is the distance from the neutral axis.

**Fatigue.** A person takes about a million steps a year with each leg. A stress well below the yield stress, applied millions of times, can start a crack that grows a little with every cycle until the part breaks. The stress amplitude a material can survive for a very large number of cycles is its **fatigue strength** or endurance limit. For polished Ti-6Al-4V it is about 500 MPa. For annealed 316L stainless steel it is only about 270 MPa, and it falls in salt water and at scratches and sharp corners.

### Worked example: will the neck survive twenty years?

A patient weighs 750 N. In walking the joint force is 3 times body weight, and its line of action passes 30 mm from the centre of the narrowest section of the implant's neck, which is round with a diameter of 14 mm. Find the peak stress there, the safety factor against fatigue for titanium alloy and for annealed stainless steel, and the stress in a stumble at 8 times body weight.

Force: $F = 3 \times 750 = 2250\ \text{N}$. Bending moment: $M = 2250 \times 0.030 = 67.5\ \text{N m}$.

$$\sigma_{max} = \frac{32 \times 67.5}{\pi \times 0.014^3} = 2.51 \times 10^{8}\ \text{Pa} = 251\ \text{MPa}$$

The direct compressive stress, $2250/(\pi \times 7^2) = 15\ \text{MPa}$, is small by comparison. Bending dominates.

Safety factor on fatigue: titanium alloy $500/251 = 2.0$; stainless steel $270/251 = 1.1$.

In a stumble the stress is $251 \times 8/3 = 668\ \text{MPa}$. This is above the fatigue strength of both, but below the 880 MPa yield stress of titanium alloy, so a rare stumble does no damage. It would permanently bend annealed stainless steel.

Over twenty years the neck sees about 20 million cycles. A safety factor of 2 is comfortable. A factor of 1.1, before allowing for corrosion and surface damage, is not, and early stainless steel stems did suffer fatigue fractures. Notice the $d^3$: a 12 mm neck would carry $(14/12)^3 = 1.6$ times the stress.

> [!real] John Charnley and the low-friction hip
> The modern hip replacement was developed by the surgeon John Charnley at Wrightington Hospital in Lancashire. His first design used a liner of PTFE, the non-stick polymer, chosen for its low friction. It wore out within a few years and the debris caused severe reactions, so hundreds of hips had to be replaced. In November 1962 he changed to ultra-high-molecular-weight polyethylene (UHMWPE), with a small steel head and acrylic cement to fix the parts. That combination worked for decades, and its descendants are still implanted today. The lesson he drew, that wear and not friction or strength decides the life of a joint, shapes the next section.

## Wear and the bearing surfaces

Each step slides the head a couple of centimetres inside the liner under a load of more than a kilonewton. The volume of material worn away is described well by **Archard's law**:

$$V = k\,F\,s$$

where $F$ is the load, $s$ the sliding distance and $k$ the **wear factor** of the pair of materials, usually quoted in $\text{mm}^3\,\text{N}^{-1}\,\text{m}^{-1}$. For a polished metal head on conventional polyethylene, $k$ is about $10^{-6}\ \text{mm}^3\,\text{N}^{-1}\,\text{m}^{-1}$.

### Worked example: how fast does a liner wear?

A 28 mm diameter head swings through a total of $45^\circ$ forwards and the same back in each step, under an average load of 1500 N, for a million steps a year. Take $k = 1.0 \times 10^{-6}\ \text{mm}^3\,\text{N}^{-1}\,\text{m}^{-1}$. Find the volume worn per year, and the depth the head sinks into the liner per year. Repeat for a 36 mm head.

Sliding distance per step, with the angle in radians: $s = 2r\theta = 2 \times 0.014 \times (\pi/4) = 0.022\ \text{m}$.

$$V = 1.0 \times 10^{-6} \times 1500 \times 0.022 \times 10^{6} = 33\ \text{mm}^3\ \text{per year}$$

Spread over the projected area of the head, $\pi \times 14^2 = 616\ \text{mm}^2$, this is a depth of $33/616 = 0.054\ \text{mm}$ per year, about a millimetre in twenty years.

For the 36 mm head the sliding distance rises in proportion to radius, so $V = 33 \times 18/14 = 42\ \text{mm}^3$ per year. The area rises faster, to $1018\ \text{mm}^2$, so the depth falls to 0.042 mm per year.

The liner does not wear through quickly. The harm is done by the debris. If the particles were spheres half a micrometre across, 33 mm³ would make about $5 \times 10^{11}$ of them every year. Cells of the immune system swallow the particles, cannot digest them, and release signals that switch on bone-removing cells. The bone around the implant is eaten away (**osteolysis**) and the implant loosens. A larger head is more stable against dislocation but produces more debris: a direct engineering trade-off.

Engineers have attacked $k$ itself. Exposing polyethylene to radiation links its long molecules together, and this **cross-linked** polyethylene has a wear factor about ten times lower. Ceramic heads are harder and smoother than metal ones and wet better, lowering wear again.

> [!real] When a new bearing went wrong
> In the 2000s hip implants with a large metal head running directly in a metal cup became popular, because they promised very low volumetric wear and few dislocations. In some designs the tiny cobalt and chromium particles and dissolved ions caused damaging tissue reactions, and failure rates were far higher than expected. One widely used design, the DePuy ASR, was withdrawn worldwide in 2010. The episode changed how new implants are introduced: in small numbers, with registries tracking every patient.

## The knee: a harder bearing problem

The hip is a ball in a socket, and the two surfaces fit closely. The knee is different. The rounded ends of the femur roll and slide on the nearly flat top of the tibia, and the joint is held together by ligaments, not by its shape. A total knee replacement copies this: a polished cobalt-chromium cap on the femur runs on a polyethylene insert held in a titanium alloy tray on the tibia.

Because the surfaces do not match, the load passes through a small contact patch, and the **contact stress** is high:

$$p_{avg} = \frac{F}{A_{contact}}$$

Polyethylene yields at about 21 MPa, and stresses near that level, repeated millions of times as the contact patch moves back and forth, cause fatigue damage below the surface: pitting and flaking, which is a different failure from the smooth polishing wear of a hip.

### Worked example: contact stress in a knee insert

One side of a knee replacement carries 2000 N in walking. Compare the average contact stress with the yield stress of polyethylene for (a) a well-matched design with a contact area of 200 mm² and (b) a flat insert that gives a contact area of only 80 mm².

(a) $p = 2000/200 = 10\ \text{MPa}$, about half the yield stress.

(b) $p = 2000/80 = 25\ \text{MPa}$, above the yield stress of about 21 MPa.

The peak stress in a contact patch is higher than the average, about 1.5 times for a rounded contact, so even design (a) is working close to the material's limit and design (b) will be damaged quickly. Designers curve the insert to match the femoral part more closely, which enlarges the contact area, but a perfect match would stop the knee rolling and twisting as it must. Knee design is a compromise between low contact stress and natural motion.

## Prosthetic limbs

A prosthetic limb replaces a missing one from outside the body. It contacts skin, not bone and blood, so the materials problem is easier, but the mechanical problem of connecting a machine to soft tissue is hard.

**The socket** is the interface between the residual limb and the prosthesis. Soft tissue is not built to carry body weight, and skin is damaged by sustained pressure and by rubbing. The average pressure is $p = F/A$: a body weight of 800 N spread over 250 cm² gives 32 kPa. A good socket spreads load over as large an area as possible, puts more on tissues that tolerate pressure (such as the tendon below the kneecap) and relieves bony points. Sockets are moulded individually from carbon-fibre or glass-fibre composite or thermoplastic over a cast or a 3D scan, with a soft liner of silicone or gel.

**The foot** has to do the job of the ankle and Achilles tendon. In [[biomedical/biomechanics]] you found that the tendon stores about 29 J at each running step and hands most of it back. An energy-storing prosthetic foot does the same with a leaf spring of carbon-fibre composite. Treat the spring as a cantilever of length $L$, width $b$ and thickness $t$, loaded at its tip by a force $F$. Beam theory (see [[civil/bending]]) gives the tip deflection, the stiffness and the largest stress:

$$\delta = \frac{FL^3}{3EI}, \qquad k = \frac{3EI}{L^3}, \qquad \sigma_{max} = \frac{6FL}{bt^2}, \qquad I = \frac{bt^3}{12}$$

The energy stored is $U = \tfrac12 F\delta = F^2/(2k)$.

### Worked example: a carbon-fibre foot spring

A leaf spring in a prosthetic foot is 60 mm wide, 8.0 mm thick and has a free length of 150 mm. The laminate has $E = 70\ \text{GPa}$. For a tip load of 2000 N, find the deflection, the energy stored, and the largest stress.

$$I = \frac{60 \times 8.0^3}{12} = 2560\ \text{mm}^4 = 2.56 \times 10^{-9}\ \text{m}^4$$

$$k = \frac{3 \times 70 \times 10^{9} \times 2.56 \times 10^{-9}}{0.150^3} = 1.59 \times 10^{5}\ \text{N/m}$$

$$\delta = \frac{2000}{1.59 \times 10^{5}} = 12.6\ \text{mm}, \qquad U = \tfrac12 \times 2000 \times 0.0126 = 12.6\ \text{J}$$

$$\sigma_{max} = \frac{6 \times 2000 \times 0.150}{0.060 \times 0.0080^2} = 469\ \text{MPa}$$

The stress is within the strength of a good carbon-fibre laminate, and the spring stores 12.6 J, less than half of what the natural tendon stores. To store more at the same load the spring must deflect further, which means a longer or thinner leaf. Since $\delta \propto L^3/t^3$ but $\sigma \propto L/t^2$, a long, gently curved blade gives large deflection without excessive stress. That is exactly the shape of a sprinter's running blade.

> [!real] Running blades
> The J-shaped carbon-fibre sprint foot was developed in the 1980s by Van Phillips, an American inventor who had lost a leg below the knee, and versions made by the Icelandic company Össur are used by most Paralympic sprinters. A blade returns roughly 90% of the energy stored in it. A natural ankle can do better than 100%, because the calf muscles add energy at push-off, which a passive spring cannot do.

**The hand.** Many low-cost and 3D-printed prosthetic hands are driven by cords that act like tendons. A servo motor or the wearer's own wrist pulls a cord that runs through the palm and along the underside of each finger. The mechanics are those of the forearm in reverse. If a servo of torque $T$ winds the cord on a pulley of radius $r$, the cord tension is $T/r$. At a finger joint the cord passes at a perpendicular distance $a$ from the pivot, giving a moment of (tension) $\times a$. That moment is balanced by the force $F$ at the fingertip, a distance $L$ from the pivot:

$$F = \eta\,\frac{T}{r}\cdot\frac{a}{L}$$

where $\eta$ is the fraction of the tension that survives friction in the cord guides.

```figure
caption: A tendon-driven prosthetic finger. The cord passes close to the joint, so, like the biceps, it must pull many times harder than the force delivered at the fingertip.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="pa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <rect x="290" y="140" width="92" height="96" rx="10" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <rect x="396" y="160" width="244" height="40" rx="20" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="400" cy="180" r="8" fill="#eef3e2"/>
  <circle cx="110" cy="190" r="30" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path class="spin" d="M110 164 V216 M84 190 H136" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <circle cx="110" cy="190" r="5" fill="#eef3e2"/>
  <path class="flow" d="M480 220 H110" fill="none" stroke="#e4eeb2" stroke-width="3"/>
  <line x1="480" y1="220" x2="480" y2="200" stroke="#e4eeb2" stroke-width="3"/>
  <text x="110" y="136" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">Servo pulley</text>
  <text x="110" y="252" fill="#a9bfb2" font-size="14" text-anchor="middle">torque T, radius r</text>
  <text x="220" y="208" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Cord tension T / r</text>
  <text x="336" y="128" fill="#a9bfb2" font-size="14" text-anchor="middle">Palm</text>
  <text x="400" y="150" fill="#eef3e2" font-size="14" text-anchor="middle">Joint</text>
  <path d="M430 182 V218 M424 182 H436 M424 218 H436" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="444" y="214" fill="#a9bfb2" font-size="15">a</text>
  <path d="M400 108 V120 M630 108 V120 M400 114 H630" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="515" y="100" fill="#a9bfb2" font-size="15" text-anchor="middle">L</text>
  <line x1="630" y1="204" x2="630" y2="262" stroke="#f0a173" stroke-width="5" marker-end="url(#pa)"/>
  <text x="694" y="290" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">Fingertip force F</text>
  <text x="360" y="316" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">F = (T / r) × (a / L), less friction</text>
</svg>
```

### Worked example: the grip of a 3D-printed hand

A hobby servo gives a torque of 1.0 N m and winds a cord on a pulley of radius 10 mm. Friction in the cord guides loses 30% of the tension. At the finger's base joint the cord passes 8.0 mm from the pivot, and the fingertip is 80 mm from the pivot. Find the fingertip force.

Cord tension at the servo: $T/r = 1.0/0.010 = 100\ \text{N}$. At the finger: $0.70 \times 100 = 70\ \text{N}$.

Moments about the joint: $F \times 80 = 70 \times 8.0$, so

$$F = 70 \times \frac{8.0}{80} = 7.0\ \text{N}$$

A 100 N pull produces 7 N at the fingertip, the weight of a 0.7 kg mass, shared across however many fingers the servo drives. A human pinch can exceed 50 N. The arithmetic shows the options: a larger moment arm $a$ (a bulkier finger), a smaller pulley (slower closing), a stronger actuator, or less friction. It also shows that the cord and its anchor must carry 100 N, and the printed joint pin a similar force, although the user only ever feels 7 N.

> [!try] Build and test a tendon finger
> Print or cut a single hinged finger, run a braided fishing line along its underside through small guides, and pull the line with a spring balance while the fingertip presses on a kitchen scale. Measure $a$ and $L$ and compare the measured force ratio with $a/L$. The shortfall is friction. Then try PLA, PETG and a flexible filament for the hinge and see which survives a thousand cycles. Volunteers in the e-NABLE community have shared printable hand designs since 2013. A home-built device is a learning project: anything that someone will rely on every day should be fitted with advice from a qualified prosthetist, and plastics against skin should be smooth, clean and checked for rubbing.

## Tissue scaffolds

The most ambitious biomaterials are meant to disappear. In **tissue engineering** a porous **scaffold** is placed in a defect, with or without cells added. Cells move in, multiply and lay down new tissue, while the scaffold slowly dissolves and hands the load over.

A scaffold has to meet demands that conflict.

- **High porosity with connected pores.** Cells and blood vessels must be able to grow in, and nutrients must reach them. For bone, pores of about 100 to 500 µm work well. Oxygen diffuses only about 0.1 to 0.2 mm from the nearest blood vessel before cells have used it up, so thick constructs need vessels to grow in quickly.
- **Enough stiffness and strength** to carry load while the tissue forms, but not so much that it shields the new tissue.
- **Controlled degradation**, at about the rate the tissue grows, into products the body can clear.

The common resorbable polymers are polyesters that are split by water (hydrolysis): polyglycolic acid (PGA), which loses its strength in weeks and its mass in months; polylactic acid (PLA), which lasts a year or more; and polycaprolactone (PCL), which lasts two to four years. PLA is also the most common 3D-printing filament. Calcium phosphate ceramics are used for bone, alone or mixed with polymer.

Porosity is costly in stiffness. For an open-cell foam or lattice whose struts bend under load, the **Gibson-Ashby** relations give the modulus $E^*$ and strength $\sigma^*$ of the porous material in terms of those of the solid, $E_s$ and $\sigma_s$:

$$\frac{E^*}{E_s} \approx \left(\frac{\rho^*}{\rho_s}\right)^2, \qquad \frac{\sigma^*}{\sigma_s} \approx 0.3\left(\frac{\rho^*}{\rho_s}\right)^{3/2}$$

The **relative density** $\rho^*/\rho_s$ is the fraction of the volume that is solid, so it equals $1 - \phi$, where $\phi$ is the **porosity**. Stiffness falls with the *square* of the solid fraction, because slender struts bend easily.

```figure
caption: Stiffness of an open-cell scaffold against porosity, from the Gibson-Ashby relation. Stiffness falls much faster than the solid fraction: at 70% porosity only 9% of the solid's stiffness remains.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="665" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="46" stroke="#a9bfb2" stroke-width="2"/>
  <text x="375" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Porosity (%)</text>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Stiffness relative to solid</text>
  <text x="90" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="230" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">25</text>
  <text x="370" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">50</text>
  <text x="510" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">75</text>
  <text x="650" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">100</text>
  <text x="78" y="305" fill="#a9bfb2" font-size="13" text-anchor="end">0</text>
  <text x="78" y="185" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <text x="78" y="65" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <path d="M84 180 H90 M84 60 H90 M230 300 V306 M370 300 V306 M510 300 V306 M650 300 V306" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="60" x2="650" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M90 60 Q370 300 650 300" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round"/>
  <circle cx="423" cy="261" r="6" fill="#f0a173"/>
  <circle cx="486" cy="279" r="6" fill="#eef3e2"/>
  <text x="300" y="118" fill="#a9bfb2" font-size="14">If stiffness simply followed the solid fraction</text>
  <text x="140" y="250" fill="#e4eeb2" font-size="15" font-weight="600">Open-cell scaffold</text>
  <path d="M423 252 L470 170" stroke="#f0a173" stroke-width="2" fill="none"/>
  <text x="446" y="160" fill="#f0a173" font-size="14" font-weight="600">Titanium lattice, 60%: matches bone</text>
  <path d="M486 270 L548 206" stroke="#eef3e2" stroke-width="2" fill="none"/>
  <text x="540" y="198" fill="#eef3e2" font-size="14" font-weight="600">PLA scaffold, 71%</text>
</svg>
```

### Worked example: designing porosity for a bone scaffold

(a) A PLA scaffold is to match the stiffness of spongy bone, 0.30 GPa. Solid PLA has $E_s = 3.5\ \text{GPa}$ and a strength of 60 MPa. What porosity is needed, and what strength results? (b) A 3D-printed titanium alloy lattice ($E_s = 110\ \text{GPa}$) is to match cortical bone at 18 GPa. What porosity is needed? (c) The PLA scaffold loses mass by a first-order process, $m = m_0e^{-kt}$, with $k = 0.030$ per week. How much remains after 12 weeks, and what is the half-life?

(a) $\left(\rho^*/\rho_s\right)^2 = 0.30/3.5 = 0.0857$, so $\rho^*/\rho_s = 0.293$ and the porosity is $\phi = 1 - 0.293 = 71\%$.

Strength: $\sigma^* = 0.3 \times 60 \times 0.293^{1.5} = 2.9\ \text{MPa}$, at the lower end of the range for spongy bone.

(b) $\rho^*/\rho_s = \sqrt{18/110} = 0.404$, so $\phi = 60\%$.

(c) $m/m_0 = e^{-0.030 \times 12} = 0.70$, so 70% remains. Half-life: $\ln 2/0.030 = 23$ weeks.

Porosity solves two problems at once for metal implants. A titanium lattice of 60% porosity has the stiffness of the bone it replaces, which removes stress shielding, and bone can grow through it. Printed porous titanium is now used for cups, spinal cages and custom parts that replace bone removed with a tumour. For the polymer scaffold the challenge is timing: the scaffold weakens as it dissolves, and the new tissue must be ready to take the load.

## Going deeper

### Stress shielding in bending

The femur is loaded mostly in bending, not pure compression. Repeat the load-sharing argument for a bone tube and a stem bonded together and bent as one beam. Both have the same curvature $\kappa$, and for each the bending moment is $M = EI\kappa$. So moment is shared in proportion to **bending stiffness** $EI$:

$$\frac{M_b}{M} = \frac{E_bI_b}{E_bI_b + E_sI_s}$$

For a tube of outer diameter $D$ and inner diameter $d$, $I_b = \pi(D^4 - d^4)/64$; for the solid stem, $I_s = \pi d^4/64$.

### Worked example: why a thicker stem shields far more

Use the femur of the earlier example ($D = 27\ \text{mm}$, canal 13 mm) with a bonded titanium alloy stem. (a) Find the bone's share of a bending moment. (b) The surgeon reams the canal to 16 mm and fits a 16 mm stem. Find the bone's share in bending and in axial load.

(a) $I_b = \pi(27^4 - 13^4)/64 = 24\,700\ \text{mm}^4$ and $I_s = \pi \times 13^4/64 = 1400\ \text{mm}^4$.

$$\frac{M_b}{M} = \frac{18 \times 24\,700}{18 \times 24\,700 + 110 \times 1400} = \frac{444\,000}{444\,000 + 154\,000} = 0.74$$

In bending the bone keeps 74% of the load, compared with 35% in compression. Material far from the axis dominates $I$, and the bone is on the outside.

(b) Now $I_b = \pi(27^4 - 16^4)/64 = 22\,900\ \text{mm}^4$ and $I_s = \pi \times 16^4/64 = 3220\ \text{mm}^4$.

$$\frac{M_b}{M} = \frac{18 \times 22\,900}{18 \times 22\,900 + 110 \times 3220} = \frac{412\,000}{412\,000 + 354\,000} = 0.54$$

For axial load, $A_b = \pi(27^2 - 16^2)/4 = 371\ \text{mm}^2$ and $A_s = 201\ \text{mm}^2$, giving a bone share of $18 \times 371/(18 \times 371 + 110 \times 201) = 0.23$.

Increasing the stem diameter by 23% raised its bending stiffness by $(16/13)^4 = 2.3$ times and cut the bone's share of bending from 74% to 54%. Stem stiffness goes with the fourth power of diameter, so thick stems in large canals shield severely. This is why designers taper stems, hollow or slot them, or make them from lower-modulus titanium alloys.

### Why not make the stem as flexible as bone?

It seems the answer to stress shielding is an "isoelastic" stem with the modulus of bone. Such stems were tried, in polymer and composite, and many failed early. A flexible stem shares load well along its length, but it sheds its load into the bone near the top through shear at the interface, and it deforms more than the bone beside it at each step. The resulting relative movement of tens of micrometres stops bone growing on and breaks the bond. A stiff stem moves less at the interface but shields the bone. Both effects come from the same mismatch, so the designer cannot remove one without feeding the other. The practical answer has been a compromise: titanium alloy, a tapered shape, and a porous coating only on the upper part so that load enters the bone there.

### Choosing by ratio, not by single property

Good material choices usually come from combining properties. For a prosthetic pylon or running blade the aim is stiffness or stored energy for the least mass. A tie of minimum mass for a given stiffness needs a high $E/\rho$; a beam needs a high $E^{1/2}/\rho$; a spring that stores the most energy per kilogram needs a high $\sigma_f^2/(E\rho)$, where $\sigma_f$ is the failure stress. Carbon-fibre composite scores well on all three, which is why it has replaced wood, steel and aluminium in limbs. For a bearing the figure of merit is the wear factor; for a stem it is fatigue strength divided by modulus, which favours titanium. These selection methods are developed in [[materials/mechanical-properties]] and [[materials/polymers-composites]].

## Explore it

```lab
title: Who carries the load: the stem or the bone?
intro: Change the stem's material and size and watch how much of the load is left for the bone.
var Es = 110 | 3..230 step 1 | Young's modulus of the stem | GPa
var d = 13 | 8..18 step 0.5 | Stem diameter (fills the canal) | mm
var D = 27 | 24..34 step 0.5 | Outer diameter of the bone | mm
var F = 2000 | 500..4000 step 100 | Axial load | N
out Ab = pi/4*(D^2 - d^2) | Bone cross-section | mm²
out ax = 18*Ab/(18*Ab + Es*pi/4*d^2)*100 | Bone's share of axial load | %
out bend = 18*(D^4 - d^4)/(18*(D^4 - d^4) + Es*d^4)*100 | Bone's share of bending | %
out s0 = F/Ab | Bone stress with no stem bonded | MPa
out sb = F*ax/100/Ab | Bone stress with the stem | MPa
plot ax, bend vs Es | Bone's share of load against stem stiffness
try: Set the stem to cobalt-chromium (210 GPa), then titanium alloy (110 GPa), then a polymer composite (18 GPa). Predict the bone's share of axial load each time before you look. Then keep titanium and raise the stem diameter from 13 mm to 17 mm. Which share falls faster, axial or bending, and why does the fourth power appear?
```

## Formulas to know

- $\dfrac{F_b}{F} = \dfrac{E_bA_b}{E_bA_b + E_sA_s}$ :: share of an axial load carried by bone when bonded to a stem; load follows axial stiffness
- $\dfrac{M_b}{M} = \dfrac{E_bI_b}{E_bI_b + E_sI_s}$ :: share of a bending moment carried by bone; load follows bending stiffness
- $\sigma_{max} = \dfrac{32M}{\pi d^3}$ :: largest bending stress in a solid round bar of diameter $d$
- $V = k\,F\,s$ :: Archard's law for the volume worn from a bearing under load $F$ over sliding distance $s$
- $p_{avg} = \dfrac{F}{A}$ :: average contact stress in a bearing, or pressure in a prosthetic socket
- $k = \dfrac{3EI}{L^3}$ :: stiffness of a cantilever leaf spring loaded at its tip, with $I = bt^3/12$
- $U = \dfrac{F^2}{2k}$ :: elastic energy stored in a spring of stiffness $k$ under load $F$
- $F = \eta\,\dfrac{T}{r}\cdot\dfrac{a}{L}$ :: fingertip force of a tendon-driven finger
- $\dfrac{E^*}{E_s} \approx \left(1 - \phi\right)^2$ :: Gibson-Ashby stiffness of an open-cell scaffold of porosity $\phi$
- $m = m_0\,e^{-kt}$ :: first-order loss of mass from a degrading polymer; half-life is $\ln 2/k$

## Watch out

- Stronger and stiffer is not better for an implant. A stem that is too stiff takes load from the bone, and unloaded bone is removed by the body.
- Stiffness (Young's modulus) and strength are different properties. Titanium alloy is about as strong as cobalt-chromium but only half as stiff.
- Biocompatibility depends on form and place. A material that is harmless in bulk can be harmful as fine wear particles.
- A part that never sees its yield stress can still break by fatigue after millions of cycles. Compare the working stress with the fatigue strength, not the yield stress.
- Use radians for the angle when working out a sliding distance from $s = r\theta$.
- In a tendon-driven finger the cord tension is many times the fingertip force. Size the cord, its anchor and the joint pin for the tension.
- Porosity reduces stiffness with the square of the solid fraction, not in proportion. Half the material gives a quarter of the stiffness.

## Check yourself

1. [mcq] Which statement best describes biocompatibility?
   - ( ) A fixed property of a material, like its density
   - ( ) The absence of any response from the body
   - (x) The ability of a material to do its job with an appropriate response from the body in a particular application
   - ( ) Having the same stiffness as the tissue it replaces
   > The body always responds. Whether the response is acceptable depends on the material's form, location and job.
2. [mcq] Titanium does not corrode away in the body mainly because
   - ( ) it is a noble metal that does not react with oxygen
   - (x) it reacts instantly with oxygen to form a thin, stable oxide film that seals the surface
   - ( ) body fluid contains no salt
   - ( ) it is coated with polyethylene
   > Titanium is very reactive. Its protection is the passive oxide film, which re-forms within milliseconds if scratched.
3. [mcq] Stress shielding around a hip stem leads to bone loss because
   - ( ) the metal poisons the bone cells
   - ( ) the bone is overloaded and cracks
   - (x) the stiff stem carries most of the load, and bone that is under-loaded is removed by the body's remodelling
   - ( ) the stem blocks the blood supply
   > By Wolff's law bone adapts to the load it carries. Load follows stiffness, so a stiff stem leaves the bone beside it under-stressed.
4. [mcq] Two stems have the same shape. One is titanium alloy, the other cobalt-chromium. Compared with the titanium stem, the cobalt-chromium stem will
   - ( ) leave more load in the bone, because it is stronger
   - (x) leave less load in the bone, because it is about twice as stiff
   - ( ) leave the same load in the bone, because the shape is the same
   - ( ) carry no load
   > Load share depends on $EA$ and $EI$. With $E$ of 210 GPa against 110 GPa, the cobalt-chromium stem takes a larger share.
5. [mcq] The main long-term problem caused by wear of a polyethylene hip liner is
   - ( ) the head falling through the liner within a few years
   - ( ) the joint becoming too loose to bear weight
   - (x) the body's reaction to billions of tiny wear particles, which removes bone and loosens the implant
   - ( ) the liner melting from friction
   > Linear wear is under a tenth of a millimetre a year. The damage is done by the biological response to debris (osteolysis).
6. [mcq] Why is contact stress a bigger problem in a knee replacement than in a hip replacement?
   - ( ) The knee carries far more load than the hip
   - ( ) Knee implants use a weaker polyethylene
   - (x) The knee's surfaces do not fit each other closely, so the load passes through a small contact area
   - ( ) The knee does not move as much
   > The hip is a conforming ball and socket. The knee must roll and slide, so its surfaces cannot match, and the same load acts on a much smaller area.
7. [mcq] A scaffold's porosity is raised from 50% to 75%. According to the Gibson-Ashby relation its stiffness becomes
   - ( ) one half of its previous value
   - (x) one quarter of its previous value
   - ( ) two thirds of its previous value
   - ( ) one sixteenth of its previous value
   > The solid fraction falls from 0.5 to 0.25, a factor of 2, and stiffness goes with its square: a factor of 4.
8. [num] A bone shaft with a cross-sectional area of 420 mm² carries an axial load of 1800 N. Find the stress in MPa.
   = 4.29 ± 0.05 MPa | calc: 1800/420
   > $\sigma = F/A = 1800/420 = 4.29\ \text{N/mm}^2 = 4.29\ \text{MPa}$.
9. [num] A bone of cross-section 400 mm² ($E = 17\ \text{GPa}$) is bonded to a cobalt-chromium stem of cross-section 150 mm² ($E = 210\ \text{GPa}$). What percentage of an axial load does the bone carry?
   = 17.8 ± 0.2 % | calc: 17*400/(17*400 + 210*150)*100
   > $F_b/F = E_bA_b/(E_bA_b + E_sA_s) = 6800/(6800 + 31\,500) = 0.178$.
10. [num] A solid round implant neck of diameter 12 mm carries a bending moment of 50 N m. Find the largest bending stress in MPa.
   = 295 ± 3 MPa | calc: 32*50/(pi*0.012^3)/1e6
   > $\sigma = 32M/(\pi d^3) = 1600/(\pi \times 1.728 \times 10^{-6}) = 2.95 \times 10^{8}\ \text{Pa} = 295\ \text{MPa}$.
11. [num] A cross-linked polyethylene liner has a wear factor of $2.0 \times 10^{-7}\ \text{mm}^3\,\text{N}^{-1}\,\text{m}^{-1}$. The average load is 1200 N, the sliding distance is 0.025 m per step, and the patient takes 1.5 million steps a year. Find the volume worn per year in mm³.
   = 9.0 ± 0.1 mm³ | calc: 2e-7*1200*0.025*1.5e6
   > $V = kFs = 2.0 \times 10^{-7} \times 1200 \times (0.025 \times 1.5 \times 10^{6}) = 9.0\ \text{mm}^3$.
12. [num] One side of a knee insert carries 2400 N over a contact area of 150 mm². Find the average contact stress in MPa.
   = 16 ± 0.2 MPa | calc: 2400/150
   > $p = F/A = 2400/150 = 16\ \text{MPa}$, uncomfortably close to the 21 MPa yield stress of polyethylene once the peak is considered.
13. [num] A person weighing 700 N stands on one prosthetic leg. The socket spreads the load evenly over 220 cm² of skin. Find the average pressure in kPa.
   = 31.8 ± 0.4 kPa | calc: 700/220e-4/1000
   > $p = F/A = 700/0.0220 = 31\,800\ \text{Pa} = 31.8\ \text{kPa}$.
14. [num] A scaffold is printed from a polymer with $E_s = 3.0\ \text{GPa}$ at 80% porosity. Using the Gibson-Ashby relation, estimate its Young's modulus in MPa.
   = 120 ± 2 MPa | calc: 3.0*(1 - 0.8)^2*1000
   > $E^* = E_s(1 - \phi)^2 = 3.0 \times 0.2^2 = 0.12\ \text{GPa} = 120\ \text{MPa}$.
15. [num] A resorbable implant loses mass as $m = m_0e^{-kt}$ with $k = 0.012$ per day. After how many days has it lost 60% of its mass?
   = 76.4 ± 0.8 days | calc: ln(1/0.4)/0.012
   > 40% remains: $e^{-0.012t} = 0.40$, so $t = \ln(2.5)/0.012 = 76.4$ days.
16. [num] A servo with a torque of 1.5 N m winds a cord on a pulley of radius 12 mm. 65% of the tension reaches the finger. The cord passes 7.0 mm from the joint and the fingertip is 85 mm from the joint. Find the fingertip force in newtons.
   = 6.69 ± 0.07 N | calc: 1.5/0.012*0.65*7/85
   > Tension at the servo $= 1.5/0.012 = 125\ \text{N}$; at the finger $0.65 \times 125 = 81.3\ \text{N}$. Moments about the joint: $F = 81.3 \times 7.0/85 = 6.69\ \text{N}$.
17. [num] The joint force on a hip implant is 2400 N and its line of action passes 32 mm from the centre of a round neck section of diameter 13 mm. The alloy has a fatigue strength of 550 MPa. Find the safety factor against fatigue in bending.
   = 1.54 ± 0.02 | calc: 550/(32*2400*0.032/(pi*0.013^3)/1e6)
   > $M = 2400 \times 0.032 = 76.8\ \text{N m}$. $\sigma = 32 \times 76.8/(\pi \times 0.013^3) = 356\ \text{MPa}$. Safety factor $= 550/356 = 1.54$.
18. [num] A carbon-fibre leaf spring ($E = 65\ \text{GPa}$) is 50 mm wide and 7.0 mm thick, with a free length of 180 mm. Treating it as a cantilever, find the energy it stores under a tip load of 1500 N, in joules.
   = 23.5 ± 0.3 J | calc: 1500^2/(2*(3*65e9*(0.05*0.007^3/12)/0.18^3))
   > $I = 0.050 \times 0.0070^3/12 = 1.43 \times 10^{-9}\ \text{m}^4$. $k = 3EI/L^3 = 3 \times 65 \times 10^{9} \times 1.43 \times 10^{-9}/0.18^3 = 4.78 \times 10^{4}\ \text{N/m}$. $U = F^2/(2k) = 1500^2/(2 \times 4.78 \times 10^{4}) = 23.5\ \text{J}$, with a deflection of 31 mm.
19. [num] What porosity, in percent, must a titanium alloy lattice ($E_s = 110\ \text{GPa}$) have for its Young's modulus to equal that of cortical bone, 18 GPa? Use the Gibson-Ashby relation.
   = 59.5 ± 0.6 % | calc: (1 - sqrt(18/110))*100
   > $(1 - \phi)^2 = 18/110 = 0.1636$, so $1 - \phi = 0.4045$ and $\phi = 59.5\%$.
20. [num] A bone tube of outer diameter 30 mm and inner diameter 15 mm ($E = 18\ \text{GPa}$) is bonded to a solid cobalt-chromium stem of diameter 15 mm ($E = 210\ \text{GPa}$). What percentage of a bending moment does the bone carry?
   = 56.3 ± 0.6 % | calc: 18*(30^4 - 15^4)/(18*(30^4 - 15^4) + 210*15^4)*100
   > The factor $\pi/64$ cancels. $D^4 - d^4 = 810\,000 - 50\,625 = 759\,375$ and $d^4 = 50\,625$. Share $= 18 \times 759\,375/(18 \times 759\,375 + 210 \times 50\,625) = 13.67/(13.67 + 10.63) = 0.563$.
21. [num] A 32 mm diameter head runs in a conventional polyethylene liner with wear factor $1.2 \times 10^{-6}\ \text{mm}^3\,\text{N}^{-1}\,\text{m}^{-1}$. In each step the head turns through 0.80 rad and back under an average load of 1400 N, and the patient takes 1.2 million steps a year. Taking the wear to be spread over the projected area of the head, find how many years it takes for the head to sink 2.0 mm into the liner.
   = 31.2 ± 0.4 years | calc: 2.0/(1.2e-6*1400*(2*0.016*0.8)*1.2e6/(pi*16^2))
   > Sliding per step $= 2r\theta = 2 \times 0.016 \times 0.80 = 0.0256\ \text{m}$. $V = 1.2 \times 10^{-6} \times 1400 \times 0.0256 \times 1.2 \times 10^{6} = 51.6\ \text{mm}^3$ per year. Projected area $= \pi \times 16^2 = 804\ \text{mm}^2$, so the depth rate is $0.0642\ \text{mm}$ per year and 2.0 mm takes 31.2 years. The debris, 51.6 mm³ every year, is the real problem.
22. [open] A company proposes a hip stem made of a carbon-fibre and polymer composite with the same Young's modulus as bone, "to eliminate stress shielding". Explain what stress shielding is and why the proposal seems attractive, then explain why such stems have had problems and what compromises real designs use instead.
   > Mark scheme. Stress shielding: bonded stem and bone share load in proportion to stiffness ($EA$, $EI$); a stiff metal stem takes most of the load; under-loaded bone is resorbed (Wolff's law), risking loosening and fracture. Attraction: matching $E$ raises the bone's share (for equal $E$ the share is just the area or $I$ ratio). Problems: a flexible stem transfers load to the bone near the top through high interface shear and deforms more than the bone, giving relative micromotion of tens of micrometres that prevents bone ingrowth and breaks the bond; composites may also degrade, release debris, and have uncertain fatigue life. Compromises: titanium alloy (half the modulus of cobalt-chromium) with good fatigue strength; tapered, slimmer or hollow stems since stiffness goes with $d^4$; porous or hydroxyapatite coating on the upper part only, so that load enters the bone near the top; porous printed titanium to lower the modulus.
23. [open] You are designing a 3D-printed, servo-driven hand for a child. List the mechanical and material requirements, show with estimates how you would choose the servo and the cord path to reach a fingertip force of 5 N per finger with four fingers on one servo, and give two safety points.
   > Mark scheme. Requirements: low mass (a few hundred grams) to suit the socket and the child's arm; adequate grip force and speed; joints and cord that survive many thousands of cycles; skin-contact parts smooth, cleanable and not irritating; no pinch points; easy repair and resizing as the child grows. Estimate: fingertip force $F = \eta (T/r)(a/L)$ per finger. For 5 N with $a/L = 8/80 = 0.1$ the cord tension at each finger is 50 N; four fingers need 200 N, and with $\eta = 0.7$ the servo must pull 286 N; on a 10 mm pulley that is a torque of 2.9 N m, or use a larger moment arm, a whiffle-tree to share tension, or a smaller pulley at the cost of closing speed. Check the cord and anchor for at least twice the tension, and the printed pin in bearing and shear. Material: PLA is stiff but brittle and softens in a hot car; PETG or nylon is tougher for hinges; flexible filament for grips. Safety: battery power at low voltage with a current limit or slip clutch so the hand cannot crush a finger; a release if the battery fails; padding and ventilation at the socket and regular skin checks; fitting with advice from a prosthetist; it is not a certified medical device.

## Key terms

- **Biomaterial**: a material designed to work in contact with living tissue.
- **Biocompatibility**: the ability of a material to perform its function with an appropriate response from the body in a given application.
- **Passivation**: the formation of a thin, protective oxide film on a metal surface that stops further corrosion.
- **Osseointegration**: direct structural bonding between living bone and the surface of an implant.
- **Wolff's law**: the observation that bone gains mass where it is loaded and loses it where it is not.
- **Stress shielding**: the reduction of stress in bone caused by a stiffer implant carrying the load.
- **Fatigue strength**: the stress amplitude a material can withstand for a very large number of cycles without breaking.
- **Wear factor**: the volume worn away per unit load and per unit sliding distance for a pair of materials.
- **Osteolysis**: loss of bone around an implant caused by the body's reaction to wear particles.
- **Socket**: the part of a prosthetic limb that fits over the residual limb and transfers load to it.
- **Scaffold**: a porous structure that supports cells while new tissue forms.
- **Porosity**: the fraction of a material's volume that is empty space.
- **Bioresorbable**: describing a material that the body gradually breaks down and removes.
