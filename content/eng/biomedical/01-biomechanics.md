---
id: biomechanics
title: Biomechanics: levers, muscles, gait and impact
stage: Mechanics of the body
minutes: 95
summary: Model bones, joints and muscles as levers and actuators, then calculate muscle forces, joint reaction forces, walking loads and impact forces for a real body or a device that attaches to one.
real: Why your biceps pulls ten times harder than the weight in your hand
keywords: biomechanics, lever, muscle force, biceps, joint reaction force, moment arm, torque at the elbow, how strong is a muscle, hill equation, gait, walking, running, ground reaction force, froude number, step counter, how to count steps with an accelerometer, jump height, impact force, landing force, helmet, why bend your knees when landing, prosthetic hand force, exoskeleton torque, posture, lifting with your back, inverse dynamics
builds: prosthetic hand, exoskeleton glove, step counter, robotic arm, posture sensor, jump height meter, bike helmet, knee brace, force plate, smart insole, pedometer, exoskeleton arm
prereq: none
---

## First look

Hold a full shopping bag with your forearm level. The bag weighs perhaps 50 N. Your biceps, the muscle that keeps the forearm from dropping, is pulling with nearly 500 N, and the bones of your elbow are being pressed together with more than 400 N. The body is built from levers that work at a mechanical disadvantage, so muscles and joints routinely carry forces several times body weight. That one fact shapes the design of every artificial joint, prosthetic limb, exoskeleton and running shoe.

Biomechanics applies Newton's laws to living things. In this lesson you will treat bones as rigid links, joints as pivots and muscles as actuators that can only pull. You will draw free-body diagrams of an arm, a shoulder, a hip and a foot, find the forces inside them, model how muscle force depends on speed, analyse walking and running, and calculate the forces in a landing or a helmet impact. By the end you will be able to size the actuator of a prosthetic hand, read the signal from a step counter, and judge whether an impact is likely to cause injury.

## The body as a machine of levers

A skeleton is a set of nearly rigid **links** (bones) joined at **pivots** (joints). A muscle crosses one or more joints and attaches to bone through a **tendon**. When a muscle is activated it develops tension along its length. It can pull its two attachments together but it cannot push them apart. To move a joint both ways the body needs at least two muscles, an **agonist** and an **antagonist**: the biceps bends the elbow and the triceps straightens it.

Each joint with its muscle is a lever. Three things define it:

- the **pivot** (the joint centre),
- the **effort** (the muscle force $F_m$) acting at a perpendicular distance $d_m$ from the pivot, called the muscle's **moment arm**,
- the **load** $W$ acting at a perpendicular distance $d_W$ from the pivot.

In static equilibrium the moments about the pivot balance (see [[foundations/rotation]]):

$$F_m\,d_m = W\,d_W \qquad\Rightarrow\qquad F_m = W\,\frac{d_W}{d_m}$$

The **mechanical advantage** is $\text{MA} = d_m/d_W$, the ratio of load to effort. Levers are sorted into three classes by the order of pivot, effort and load.

| Class | Order along the lever | Example in the body | Typical MA |
|---|---|---|---|
| First | effort, pivot, load | triceps straightening the elbow; neck muscles holding the head up | below or above 1 |
| Second | pivot, load, effort | calf muscles lifting the body onto the toes (pivot at the ball of the foot) | above 1 |
| Third | pivot, effort, load | biceps bending the elbow; most limb muscles | well below 1 |

Most of the levers in the limbs are third class, with a muscle attached close to the joint. The biceps attaches about 4 cm from the elbow, while the hand is about 35 cm away, so $\text{MA} \approx 0.11$. The muscle must pull about nine times harder than the load.

This is not bad design. A lever that loses force gains distance and speed by the same factor. If the biceps shortens by 1 cm, the hand moves about 9 cm, and it moves nine times as fast as the muscle shortens. Muscle can produce large forces but shortens slowly and only by a fraction of its length, so the body trades force for reach and speed. It also keeps the bulky muscles near the trunk, which lowers the moment of inertia of the limbs and makes them cheaper to swing.

> [!key] Force is cheap, speed is expensive
> Muscles and tendons carry forces several times larger than the loads you handle. Any implant, prosthesis or exoskeleton that replaces them must carry those internal forces, not the external load.

## Forces at a joint: the forearm

To find the forces inside a limb, cut it free at the joint and draw a free-body diagram of the part beyond the cut. The cut exposes two internal forces: the muscle force, which acts along the tendon, and the **joint reaction force**, the force that the other bone exerts through the joint surface.

The method is always the same.

1. Choose the body to isolate (here the forearm and hand).
2. Draw every external force on it: weights, loads, the muscle force along its line of action, and the unknown joint reaction force at the joint centre.
3. Take moments about the joint centre. The joint reaction force has no moment about that point, so this equation contains only the muscle force.
4. Use the force equations $\sum F_x = 0$ and $\sum F_y = 0$ to find the joint reaction force.

```figure
caption: Free-body diagram of the forearm holding 5 kg. The biceps acts only 4 cm from the elbow, so it must pull with 484 N, and the joint force of 421 N acts downwards on the forearm.
<svg viewBox="0 0 720 400">
  <defs>
    <marker id="fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="la" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="156" y="36" width="28" height="210" rx="14" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="156" y="236" width="452" height="28" rx="14" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M196 56 C230 80 236 140 218 172 C204 150 196 100 196 56 Z" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <line x1="218" y1="236" x2="218" y2="180" stroke="#e4eeb2" stroke-width="4" marker-end="url(#la)"/>
  <text x="234" y="206" fill="#e4eeb2" font-size="16" font-weight="600">Biceps pull 484 N</text>
  <circle cx="170" cy="250" r="7" fill="#eef3e2"/>
  <text x="142" y="255" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">Elbow</text>
  <text x="142" y="140" fill="#a9bfb2" font-size="14" text-anchor="end">Upper arm</text>
  <text x="440" y="226" fill="#a9bfb2" font-size="14" text-anchor="middle">Forearm and hand</text>
  <line x1="170" y1="266" x2="170" y2="318" stroke="#f0a173" stroke-width="4" marker-end="url(#fa)"/>
  <text x="182" y="312" fill="#f0a173" font-size="15" font-weight="600">Joint force 421 N</text>
  <line x1="350" y1="266" x2="350" y2="318" stroke="#f0a173" stroke-width="3" marker-end="url(#fa)"/>
  <text x="362" y="312" fill="#f0a173" font-size="15" font-weight="600">15 N</text>
  <circle cx="590" cy="250" r="20" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <text x="590" y="216" fill="#eef3e2" font-size="14" text-anchor="middle">5 kg</text>
  <line x1="590" y1="272" x2="590" y2="318" stroke="#f0a173" stroke-width="4" marker-end="url(#fa)"/>
  <text x="602" y="312" fill="#f0a173" font-size="15" font-weight="600">49 N</text>
  <path d="M170 334 V346 M218 334 V346 M170 340 H218" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="228" y="345" fill="#a9bfb2" font-size="13">0.04 m</text>
  <path d="M170 354 V366 M350 354 V366 M170 360 H350" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="360" y="365" fill="#a9bfb2" font-size="13">0.15 m</text>
  <path d="M170 374 V386 M590 374 V386 M170 380 H590" stroke="#a9bfb2" stroke-width="2" fill="none"/>
  <text x="600" y="385" fill="#a9bfb2" font-size="13">0.35 m</text>
</svg>
```

### Worked example: holding a 5 kg mass

The forearm is horizontal and the upper arm vertical. The forearm and hand have a mass of 1.5 kg with their centre of mass 0.15 m from the elbow. A 5 kg mass is held in the hand, 0.35 m from the elbow. The biceps tendon attaches 0.04 m from the elbow and pulls vertically. Find the biceps force $F_B$ and the joint reaction force $R$.

Weights: $W_f = 1.5 \times 9.81 = 14.7\ \text{N}$ and $W_L = 5 \times 9.81 = 49.05\ \text{N}$.

Moments about the elbow, anticlockwise positive:

$$F_B(0.04) - 14.7(0.15) - 49.05(0.35) = 0$$

$$F_B = \frac{2.21 + 17.17}{0.04} = \frac{19.38}{0.04} = 484\ \text{N}$$

Vertical forces on the forearm, taking $R$ as the downward force from the upper arm bone:

$$F_B - R - W_f - W_L = 0 \quad\Rightarrow\quad R = 484 - 14.7 - 49.05 = 421\ \text{N}$$

The biceps pulls with 9.9 times the weight of the load, and the elbow joint is compressed with 421 N. The joint force is not a small correction. It is nearly as large as the muscle force, because the muscle pulls the forearm hard against the end of the upper arm bone.

## When the muscle pulls at an angle

A muscle rarely pulls at right angles to the bone. What matters for the moment is the perpendicular distance from the joint centre to the muscle's line of action. If the tendon attaches at a distance $r$ along the bone and makes an angle $\theta$ with the bone, the moment arm is

$$d_m = r\sin\theta$$

Only the component $F_m\sin\theta$ turns the bone. The other component, $F_m\cos\theta$, pushes the bone along its length into the joint. It produces no rotation, but it adds to the joint reaction force and helps to hold the joint together. A muscle with a small angle of pull is a poor rotator and a strong compressor of its joint.

Moment arms also change as a joint moves, because the tendon's angle changes and tendons wrap around bony pulleys such as the kneecap. This is one reason a lift feels harder at some joint angles than others.

### Worked example: the shoulder with the arm held out

The arm is held out horizontally. It weighs 35 N and its centre of mass is 0.30 m from the shoulder joint. The deltoid muscle attaches 0.15 m from the joint and pulls at $15^\circ$ above the line of the arm, back towards the shoulder. Find the deltoid force and the joint reaction force on the arm.

Moments about the shoulder:

$$F_D \sin 15^\circ \times 0.15 = 35 \times 0.30 \quad\Rightarrow\quad F_D = \frac{10.5}{0.15 \times 0.2588} = 270\ \text{N}$$

Forces along the arm: the deltoid pulls the arm towards the joint with $F_D\cos 15^\circ = 261\ \text{N}$, so the joint must push back along the arm with $R_x = 261\ \text{N}$.

Vertical forces: the deltoid lifts with $F_D \sin 15^\circ = 70\ \text{N}$, the weight is 35 N down, so the joint must supply $R_y = 35\ \text{N}$ downwards.

$$R = \sqrt{261^2 + 35^2} = 264\ \text{N}$$

at $\tan^{-1}(35/261) = 7.6^\circ$ below the line of the arm. Just holding the bare arm out needs a muscle force of nearly eight times the arm's weight. Add a 2 kg mass in the hand at 0.60 m and the deltoid force rises to $(10.5 + 2 \times 9.81 \times 0.60)/(0.15 \times 0.2588) = 574\ \text{N}$.

## The hip and the spine

The same method explains two of the most heavily loaded places in the body.

### The hip in single-leg stance

In each walking step there is a moment when one foot carries the whole body. Isolate everything except the standing leg: the trunk, head, arms and the swinging leg. This part weighs about five sixths of body weight $W$, because one leg is roughly one sixth of body mass. Its centre of mass lies near the body's centre line, about 0.10 m to the inside of the hip joint. To stop the pelvis dropping on the unsupported side, the **hip abductor** muscles on the outside of the hip pull the pelvis down towards the thigh bone. Their moment arm is only about 0.05 m.

### Worked example: the hip joint force when standing on one leg

A person of mass 70 kg stands on one leg. Use the distances above, and take the abductor force to act at $70^\circ$ to the horizontal. Find the abductor force and the hip joint force.

Body weight is $W = 70 \times 9.81 = 687\ \text{N}$. The isolated part weighs $\tfrac{5}{6}W = 572\ \text{N}$.

Moments about the hip joint centre:

$$F_A(0.05) = 572(0.10) \quad\Rightarrow\quad F_A = 1145\ \text{N}$$

The joint force $R$ on the pelvis must balance the abductor pull and the weight:

$$R_x = F_A\cos 70^\circ = 391\ \text{N}, \qquad R_y = F_A \sin 70^\circ + 572 = 1075 + 572 = 1648\ \text{N}$$

$$R = \sqrt{391^2 + 1648^2} = 1694\ \text{N} = 2.47\,W$$

Standing still on one leg puts about two and a half times body weight through the hip. Instruments built into hip implants have measured peak forces of about 2.5 to 3 times body weight in normal walking, in good agreement with this simple model.

> [!real] Why a walking stick goes in the opposite hand
> A stick held on the side opposite a painful hip pushes up on the body about 0.4 m from that hip. A push of only 100 N gives a moment of 40 N m, which replaces $40/0.05 = 800\ \text{N}$ of abductor force and cuts the joint force by a similar amount. The lever arithmetic, not the 100 N of support, is what gives the relief.

### The lower back

When you bend forwards, the weight of your upper body and anything in your hands acts well in front of the spine. The back muscles (the erector spinae) that hold you up run close behind the spine, with a moment arm of only about 5 cm. Suppose the upper body weighs 450 N with its centre of mass 0.25 m in front of a disc in the lower back, and you hold a 20 kg box 0.40 m in front of it. The back muscles must supply

$$F = \frac{450(0.25) + 20(9.81)(0.40)}{0.05} = \frac{112.5 + 78.5}{0.05} = 3820\ \text{N}$$

Almost all of this compresses the disc. The United States safety body NIOSH uses 3.4 kN of disc compression as the level above which the risk of back injury rises, so this ordinary-looking lift is over the limit. Holding the box close to the body shortens its moment arm and is the single most effective change.

> [!try] Build a posture sensor
> Tape an accelerometer to the upper back, between the shoulder blades, with one axis along the spine. When you stand upright that axis reads $g$. When you lean forward by an angle $\theta$ from the vertical it reads $g\cos\theta$, so $\theta = \cos^{-1}(a/g)$. If the upper body weighs 450 N and its centre of mass is 0.25 m up the trunk from the lower back, its moment about the lower back is about $450 \times 0.25\sin\theta$ N m: zero when upright and 112 N m when the trunk is horizontal. A buzzer above a set angle makes a simple lifting trainer. Use battery power only, and treat it as a learning device, not a medical one.

## How muscle makes force

A muscle is a bundle of fibres. Each fibre contains chains of tiny force generators (sarcomeres) in which protein filaments slide past each other. Three facts are enough for engineering.

**Force scales with cross-section.** Fibres side by side add their forces, so the maximum force is proportional to the muscle's **physiological cross-sectional area** $A$ (the area cut at right angles to the fibres):

$$F_0 = \sigma_0 A$$

The **specific tension** $\sigma_0$ is about 30 N per cm² (0.3 MPa) for skeletal muscle, with reported values from roughly 20 to 40 N per cm². The 484 N biceps force in the first example needs about $484/30 = 16\ \text{cm}^2$ of muscle. Fibres end to end do not add force. They add shortening distance and speed, so long muscles are fast and thick muscles are strong.

**Force depends on length.** A muscle develops its greatest active force near its resting length, where the filaments overlap best, and less when much shorter or much longer.

**Force falls as shortening speed rises.** In 1938 A. V. Hill measured this for frog muscle and found a hyperbola:

$$(F + a)(v + b) = (F_0 + a)\,b$$

Here $F$ is the muscle force, $v$ is the shortening speed, $F_0$ is the isometric force (the force at $v = 0$), and $a$ and $b$ are constants of the muscle. Setting $F = 0$ gives the greatest shortening speed, $v_{max} = bF_0/a$. For many muscles $a/F_0 \approx 0.25$.

Solve for the force:

$$F = \frac{F_0\,b - a\,v}{v + b}$$

The mechanical power output is $P = Fv$. It is zero when the muscle is isometric ($v = 0$) and zero again when it is unloaded ($F = 0$), so there is a best speed in between.

```figure
caption: Hill's force-velocity curve for a muscle with a/F₀ = 0.25, and the power it delivers. Power peaks at about 31% of the maximum shortening speed, where the force has fallen to 31% of the isometric force.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="660" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="370" y="346" fill="#a9bfb2" font-size="15" text-anchor="middle">Shortening speed as a fraction of the maximum</text>
  <text x="34" y="175" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 175)">Force as a fraction of isometric</text>
  <text x="90" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="230" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0.25</text>
  <text x="370" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0.5</text>
  <text x="510" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">0.75</text>
  <text x="650" y="320" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="78" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="78" y="180" fill="#a9bfb2" font-size="13" text-anchor="end">0.5</text>
  <path d="M84 175 H90 M230 300 V306 M370 300 V306 M510 300 V306 M650 300 V306" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M90 50 L104 78 L118 102 L132 122 L146 139 L160 154 L174 167 L188 179 L202 189 L216 198 L230 206 L244 214 L258 220 L272 227 L286 232 L300 238 L314 242 L328 247 L342 251 L356 255 L370 258 L384 262 L398 265 L412 268 L426 271 L440 273 L454 276 L468 278 L482 280 L496 282 L510 284 L524 286 L538 288 L552 290 L566 291 L580 293 L594 295 L608 296 L622 297 L636 299 L650 300" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 300 L104 245 L118 201 L132 167 L146 139 L160 118 L174 101 L188 88 L202 78 L216 71 L230 66 L244 63 L258 61 L272 62 L286 63 L300 66 L314 69 L328 74 L342 79 L356 85 L370 92 L384 99 L398 107 L412 115 L426 124 L440 133 L454 142 L468 152 L482 162 L496 172 L510 183 L524 194 L538 205 L552 216 L566 228 L580 239 L594 251 L608 263 L622 275 L636 288 L650 300" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8 6"/>
  <line x1="263" y1="61" x2="263" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <circle cx="263" cy="223" r="6" fill="#e4eeb2"/>
  <circle cx="263" cy="61" r="6" fill="#f0a173"/>
  <text x="278" y="52" fill="#f0a173" font-size="15" font-weight="600">Power (peak at 0.31)</text>
  <text x="116" y="64" fill="#e4eeb2" font-size="15" font-weight="600">Force</text>
  <text x="420" y="250" fill="#eef3e2" font-size="14">Fast shortening, little force</text>
  <text x="282" y="182" fill="#eef3e2" font-size="14">Power, scaled to its peak</text>
</svg>
```

### Worked example: the speed that gives a muscle its greatest power

A muscle has $F_0 = 1200\ \text{N}$, $v_{max} = 0.80\ \text{m/s}$ and $a/F_0 = 0.25$. Find the speed for maximum power, the force at that speed and the power.

Write $k = a/F_0 = b/v_{max}$ and $u = v/v_{max}$. Dividing Hill's force equation by $F_0$ gives

$$\frac{F}{F_0} = \frac{1 - u}{1 + u/k}$$

The power, as a fraction of $F_0 v_{max}$, is $p(u) = u(1-u)/(1 + u/k)$. Differentiate with the quotient rule and set the numerator to zero:

$$(1 - 2u)\left(1 + \frac{u}{k}\right) - \frac{u(1-u)}{k} = 0 \quad\Rightarrow\quad u^2 + 2ku - k = 0$$

$$u = -k + \sqrt{k^2 + k} = -0.25 + \sqrt{0.3125} = 0.309$$

So $v = 0.309 \times 0.80 = 0.247\ \text{m/s}$. The force there is $F/F_0 = (1 - 0.309)/(1 + 0.309/0.25) = 0.309$, so $F = 371\ \text{N}$, and

$$P_{max} = 371 \times 0.247 = 91.7\ \text{W}$$

That is only $0.0955\,F_0 v_{max}$. A muscle delivers its best power at about a third of its top speed and a third of its top force. Cyclists choose gears, and engineers choose the gear ratio of an exoskeleton motor, by the same logic: match the load so the actuator works near its power peak.

## Walking and running

In walking, at least one foot is always on the ground and the stance leg stays nearly straight. The body's centre of mass vaults over the foot like an **inverted pendulum**: it rises to its highest point at mid-stance and falls again. Kinetic energy is traded for potential energy and back, which is why walking is cheap.

At mid-stance the centre of mass moves at speed $v$ on a circular arc of radius $L$, the leg length. Newton's second law towards the centre of the arc (downwards) gives

$$mg - N = \frac{mv^2}{L}$$

where $N$ is the upward force from the ground. The ground can push but not pull, so $N \ge 0$ and

$$v \le \sqrt{gL}$$

The dimensionless group

$$Fr = \frac{v^2}{gL}$$

is the **Froude number**. Pure inverted-pendulum walking is impossible above $Fr = 1$. People and other animals change from a walk to a run at about $Fr = 0.5$, well before that limit.

### Worked example: walking speed limits on Earth and on the Moon

A person has leg length 0.90 m. (a) Find the ground force at mid-stance when walking at 1.4 m/s, as a fraction of body weight. (b) Find the theoretical top walking speed and the speed at $Fr = 0.5$. (c) Repeat (b) on the Moon, where $g = 1.62\ \text{m/s}^2$.

(a) $Fr = 1.4^2/(9.81 \times 0.90) = 0.222$, so $N = mg(1 - Fr) = 0.78\,mg$. The ground force dips to about 78% of body weight in the middle of each step.

(b) $v_{max} = \sqrt{9.81 \times 0.90} = 2.97\ \text{m/s}$, and $Fr = 0.5$ at $v = \sqrt{0.5 \times 9.81 \times 0.90} = 2.10\ \text{m/s}$. People do break into a run at about 2 m/s.

(c) On the Moon $v_{max} = \sqrt{1.62 \times 0.90} = 1.21\ \text{m/s}$ and the transition speed is $0.85\ \text{m/s}$, slower than a stroll on Earth.

> [!real] Why Apollo astronauts hopped
> With lunar gravity one sixth of Earth's, the Froude number reaches 0.5 at well under 1 m/s. Film of the Apollo moonwalks from 1969 to 1972 shows the crews moving in loping hops and skips instead of walking. Their suits were stiff, but the pendulum model shows that ordinary walking at a useful speed was not available to them in any case.

The vertical **ground reaction force** (GRF) recorded by a force plate shows this motion directly. In walking it has two humps of about 1.1 to 1.2 times body weight, one as the leg takes up the load and one at push-off, with a dip to about 0.75 between them. In running the leg behaves like a spring, there is a flight phase, and a single hump reaches about 2 to 3 times body weight in a contact lasting about a quarter of a second.

```figure
caption: Vertical ground reaction force for one foot. Walking gives a double hump either side of body weight. Running gives a single, much larger peak in a shorter contact.
<svg viewBox="0 0 720 370">
  <line x1="90" y1="310" x2="660" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="310" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <text x="370" y="356" fill="#a9bfb2" font-size="15" text-anchor="middle">Time since foot strike (s)</text>
  <text x="34" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 34 180)">Force (body weights)</text>
  <text x="90" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <text x="250" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">0.2</text>
  <text x="410" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">0.4</text>
  <text x="570" y="330" fill="#a9bfb2" font-size="13" text-anchor="middle">0.6</text>
  <text x="78" y="228" fill="#a9bfb2" font-size="13" text-anchor="end">1</text>
  <text x="78" y="141" fill="#a9bfb2" font-size="13" text-anchor="end">2</text>
  <text x="78" y="55" fill="#a9bfb2" font-size="13" text-anchor="end">3</text>
  <path d="M84 223 H90 M84 137 H90 M84 50 H90 M250 310 V316 M410 310 V316 M570 310 V316" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="223" x2="660" y2="223" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 8"/>
  <text x="652" y="214" fill="#a9bfb2" font-size="13" text-anchor="end">Body weight</text>
  <path d="M90 310 L102 293 L115 277 L127 262 L140 249 L152 237 L164 227 L177 220 L189 215 L202 212 L214 212 L226 213 L239 216 L251 220 L264 225 L276 230 L288 235 L301 239 L313 242 L326 244 L338 245 L350 244 L363 242 L375 239 L388 235 L400 230 L412 225 L425 220 L437 216 L450 213 L462 212 L474 212 L487 215 L499 220 L512 227 L524 237 L536 249 L549 262 L561 277 L574 293 L586 310" fill="none" stroke="#e4eeb2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M90 310 L98 282 L107 254 L115 227 L123 202 L132 178 L140 157 L148 138 L157 122 L165 110 L173 101 L182 95 L190 93 L198 95 L207 101 L215 110 L223 122 L232 138 L240 157 L248 178 L257 202 L265 227 L273 254 L282 282 L290 310" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="230" y="84" fill="#f0a173" font-size="15" font-weight="600">Running: about 2.5</text>
  <text x="474" y="196" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">Walking: about 1.1</text>
  <text x="338" y="270" fill="#eef3e2" font-size="14" text-anchor="middle">Mid-stance dip</text>
</svg>
```

> [!real] How a step counter works
> A phone or wristband has a three-axis accelerometer. Each step produces one cycle of the double-hump force pattern, so the acceleration of the body rises and falls about twice a second. The software combines the three axes into a magnitude, filters it to the band of walking rhythms (about 0.5 to 3 Hz) and counts peaks that pass a threshold. The sampling and filtering are covered in [[computer/signals-sampling]] and the sensor itself in [[robotics/estimation]].

## Impact and injury

An impact brings a mass to rest in a short distance. Two equivalent statements of Newton's second law give the average force. From impulse and momentum, over a stopping time $\Delta t$,

$$F_{avg}\,\Delta t = m\,\Delta v$$

From work and energy (see [[foundations/energy]]), over a stopping distance $d$,

$$F_{net}\,d = \tfrac{1}{2}mv^2$$

For a vertical landing after a fall from height $h$, the speed at contact is $v = \sqrt{2gh}$ and the average ground force is the net stopping force plus the weight:

$$F_{avg} = mg\left(\frac{h}{d} + 1\right)$$

Everything in injury protection follows from this: for a given energy, force is inversely proportional to stopping distance. Bent knees, crumple zones, airbags, helmet foam and playground bark all work by making $d$ larger.

### Worked example: landing stiff-legged and landing with bent knees

A 70 kg person steps off a 1.0 m wall. (a) Find the landing speed. (b) Find the average ground force if the legs are kept stiff and the body stops in 0.02 m, and if the knees bend so the centre of mass stops over 0.40 m.

(a) $v = \sqrt{2 \times 9.81 \times 1.0} = 4.43\ \text{m/s}$.

(b) Stiff: $F_{avg} = 687(1.0/0.02 + 1) = 687 \times 51 = 35\,000\ \text{N}$, which is 51 times body weight.

Bent knees: $F_{avg} = 687(1.0/0.40 + 1) = 687 \times 3.5 = 2400\ \text{N}$, or 3.5 times body weight.

If the stiff landing is shared by two shin bones, each with about 3 cm² of dense bone in cross-section, the average compressive stress is $35\,000/(2 \times 3 \times 10^{-4}) = 58\ \text{MPa}$. Dense (cortical) bone fails at about 170 MPa in compression, so the margin is less than a factor of three, and peak forces exceed average ones. Bending the knees cuts the force by a factor of 15.

Whether tissue is damaged depends on **stress** (force per area), on how fast it is applied, and for the brain on **acceleration**. Dense bone is strongest in compression (about 170 MPa), weaker in tension (about 130 MPa) and weakest in shear, which is why twisting falls break legs. Helmet standards limit the peak acceleration of an instrumented headform: the European cycle helmet standard EN 1078 allows no more than 250 g when the helmet strikes a flat anvil at about 5.4 m/s, the speed after a 1.5 m drop.

### Worked example: choosing helmet foam

A helmet must stop a 5.0 kg headform from 5.42 m/s. The liner foam crushes at a roughly constant stress $\sigma_c$ (its plateau stress) over a contact area of 60 cm², and 20 mm of crush is available before the foam becomes solid. Find the range of $\sigma_c$ that keeps the peak acceleration below 250 g without using up the foam. Then find the acceleration, crush distance and stopping time for $\sigma_c = 0.80\ \text{MPa}$.

While the foam crushes, the force on the head is constant: $F = \sigma_c A$, so the deceleration is $a = \sigma_c A/m$.

Upper limit on stress (too stiff): $a \le 250 \times 9.81 = 2450\ \text{m/s}^2$, so

$$\sigma_c \le \frac{ma}{A} = \frac{5.0 \times 2450}{0.0060} = 2.04\ \text{MPa}$$

Lower limit (too soft, the foam bottoms out): the stopping distance is $d = v^2/(2a)$, and $d \le 0.020\ \text{m}$ needs

$$a \ge \frac{5.42^2}{2 \times 0.020} = 735\ \text{m/s}^2 \quad\Rightarrow\quad \sigma_c \ge \frac{5.0 \times 735}{0.0060} = 0.61\ \text{MPa}$$

So $0.61 \le \sigma_c \le 2.04\ \text{MPa}$. For $\sigma_c = 0.80\ \text{MPa}$: $F = 4800\ \text{N}$, $a = 960\ \text{m/s}^2 = 98\,g$, $d = 5.42^2/(2 \times 960) = 15.3\ \text{mm}$ and $t = v/a = 5.6\ \text{ms}$.

The best foam is the softest one that does not bottom out, because it gives the lowest acceleration. A foam that is too soft is as dangerous as one that is too hard: once it is fully crushed the head meets the hard shell with speed left over. Note that the lowest possible stopping distance for 250 g at this speed is $5.42^2/(2 \times 2450) = 6.0\ \text{mm}$, so no thinner liner can pass, whatever it is made of.

> [!real] One impact only
> Cycle helmet liners are usually expanded polystyrene. The foam absorbs energy by crushing permanently, which is why the force stays nearly constant instead of bouncing the head back. It is also why a helmet must be replaced after one hard impact even if the shell looks undamaged: the crushed region has no stopping distance left.

## Going deeper

### Inverse dynamics: forces in a moving limb

So far every limb has been at rest. When a limb accelerates, the moment equation becomes the rotational form of Newton's second law (see [[foundations/rotation]]):

$$\sum M_O = I_O\,\alpha$$

where $I_O$ is the moment of inertia of the segment about the joint $O$ and $\alpha$ is its angular acceleration. In a gait laboratory, cameras record the positions of markers on the body, the positions are differentiated twice to give accelerations, and a force plate records the ground reaction. Working upwards from the foot, segment by segment, the equations of motion give the net force and moment at the ankle, knee and hip. This is called **inverse dynamics**: motion in, forces out. It is how joint loads are estimated without cutting anyone open, and how the controller of a powered exoskeleton decides what torque to add.

Two cautions apply. Differentiating measured positions twice amplifies noise, so the data must be low-pass filtered first. And inverse dynamics gives only the net moment at a joint. When opposing muscles pull at the same time (co-contraction), each muscle force and the joint force are larger than the net moment suggests. There are more muscles than equations, so finding individual muscle forces needs extra assumptions, such as minimising total muscle stress.

### Worked example: a fast curl

Take the forearm of the first example, horizontal again, but now starting to curl upwards with angular acceleration $\alpha = 10\ \text{rad/s}^2$. The forearm and hand (1.5 kg) have a radius of gyration of 0.20 m about the elbow. Find the biceps force.

Moment of inertia about the elbow, treating the 5 kg load as a point mass at 0.35 m:

$$I = 1.5(0.20)^2 + 5(0.35)^2 = 0.060 + 0.6125 = 0.6725\ \text{kg m}^2$$

Moment equation about the elbow:

$$F_B(0.04) - 19.38 = I\alpha = 0.6725 \times 10 = 6.73\ \text{N m}$$

$$F_B = \frac{19.38 + 6.73}{0.04} = 652\ \text{N}$$

A modest acceleration raises the muscle force by 35% above the static value of 484 N. Fast movements with heavy loads are where muscles and tendons are most at risk.

### Tendons as springs

A tendon is not a rigid cable. It stretches by several percent under load and returns about 93% of the work done on it, so it is a good spring. In running, the ground force acts under the ball of the foot, about 0.12 m in front of the ankle, while the Achilles tendon acts about 0.05 m behind it. For a 70 kg runner with a peak ground force of 2.5 times body weight the tendon force is

$$F_T = \frac{2.5 \times 687 \times 0.12}{0.05} = 4120\ \text{N}$$

With a tendon cross-section of about 60 mm² the stress is $4120/(60 \times 10^{-6}) = 69\ \text{MPa}$, not far below the roughly 100 MPa at which tendon breaks. With a Young's modulus of about 1.2 GPa the strain is $69/1200 = 5.7\%$, a stretch of 14 mm in a 0.25 m tendon, and the elastic energy stored is

$$U = \tfrac{1}{2}F_T x = \tfrac{1}{2} \times 4120 \times 0.0143 = 29\ \text{J}$$

That energy is handed back at push-off. Carbon-fibre running blades copy the idea, as you will see in [[biomedical/biomaterials]]. The low safety factor explains why the Achilles tendon is a common sports injury.

### Scaling: why big animals are not just scaled-up small ones

Muscle force scales with area, so with length squared. Weight scales with volume, so with length cubed. Double every dimension of an animal and its weight rises eightfold while its muscle force and bone strength rise only fourfold. Stress in bones and tendons would double. Large animals cope by standing on straighter legs, which shortens the moment arms of their weight, and by having relatively thicker bones. The same square-cube law limits how far a hobby exoskeleton or a walking robot can be scaled up with the same motors.

## Explore it

```lab
title: The forearm as a lever
intro: Hold a load in a level forearm and see what the biceps and the elbow joint must supply.
var m = 5 | 0.5..30 step 0.5 | Load in the hand | kg
var d = 4 | 2..8 step 0.1 | Biceps attachment from the elbow | cm
var L = 35 | 25..45 step 1 | Elbow to hand | cm
var mf = 1.5 | 0.8..2.5 step 0.1 | Mass of forearm and hand | kg
out Fb = (m*9.81*L + mf*9.81*0.43*L)/d | Biceps force | N
out R = Fb - m*9.81 - mf*9.81 | Elbow joint force | N
out ratio = Fb/(m*9.81) | Biceps force divided by load weight |
out area = Fb/30 | Muscle cross-section needed at 30 N per cm² | cm²
plot Fb, R vs m | Biceps force and joint force against load
try: Predict the biceps force for a 10 kg load before you move the slider. Then move the attachment point from 4 cm to 5 cm. By what percentage does the muscle force fall, and what would the body lose in exchange? Explain with the moment equation and the idea of mechanical advantage.
```

## Formulas to know

- $F_m\,d_m = W\,d_W$ :: moment balance at a joint in static equilibrium; the muscle force is the load times the ratio of moment arms
- $d_m = r\sin\theta$ :: moment arm of a muscle attached at distance $r$ and pulling at angle $\theta$ to the bone
- $F_0 = \sigma_0 A$ :: maximum isometric muscle force from specific tension (about 30 N per cm²) and physiological cross-sectional area
- $(F + a)(v + b) = (F_0 + a)\,b$ :: Hill's force-velocity relation for a shortening muscle
- $Fr = \dfrac{v^2}{gL}$ :: Froude number for walking; the walk to run change happens near 0.5 and walking is impossible above 1
- $N = mg\left(1 - \dfrac{v^2}{gL}\right)$ :: ground force at mid-stance for inverted-pendulum walking
- $F_{avg} = mg\left(\dfrac{h}{d} + 1\right)$ :: average ground force when a fall from height $h$ is stopped over distance $d$
- $\sum M_O = I_O\,\alpha$ :: moment equation for an accelerating limb segment, the basis of inverse dynamics
- $h = \dfrac{g\,t_f^{2}}{8}$ :: jump height from the flight time $t_f$ between take-off and landing

## Watch out

- The joint reaction force is not the weight of the load. It includes the muscle force, which is usually many times larger, so joints carry several times body weight.
- The moment arm is the perpendicular distance from the joint centre to the line of action of the force, not the distance along the bone to the attachment point.
- A muscle can only pull. If your calculation gives a negative muscle force, the muscle you chose cannot hold that position and its antagonist must be acting instead.
- Average impact force is not peak force. Real force-time curves have peaks well above the average, so leave a margin.
- Stopping distance in a landing is the distance the centre of mass travels after first contact, not the height of the fall.
- Inverse dynamics gives the net joint moment. With co-contraction of opposing muscles the real muscle and joint forces are higher.

## Check yourself

1. [mcq] Why does every joint need at least two muscles?
   - ( ) One muscle would be too weak
   - (x) A muscle can only pull, so a second is needed to move the joint back the other way
   - ( ) Muscles tire quickly and must take turns
   - ( ) Each muscle can only work at one speed
   > Muscle develops tension only. An antagonist on the other side of the joint provides the opposite moment.
2. [mcq] The biceps holding a weight in the hand is which class of lever?
   - ( ) First class, with the pivot between effort and load
   - ( ) Second class, with the load between pivot and effort
   - (x) Third class, with the effort between pivot and load
   - ( ) It is not a lever
   > The elbow is the pivot, the biceps attaches a few centimetres from it, and the load is further out in the hand.
3. [mcq] Most limb muscles attach close to the joint, giving a mechanical advantage well below 1. What does the body gain?
   - ( ) Lower joint forces
   - ( ) Lower muscle forces
   - (x) A large, fast movement of the hand or foot from a small, slow shortening of the muscle
   - ( ) Less energy use when holding still
   > A lever that loses force gains distance and speed by the same ratio. Muscle and joint forces are higher, not lower.
4. [mcq] In the forearm example the elbow joint force is 421 N while the load weighs only 49 N. The main reason is that
   - ( ) the forearm is heavy
   - (x) the large biceps force pulls the forearm against the upper arm bone
   - ( ) the load is accelerating
   - ( ) friction in the joint is high
   > The joint force must balance the muscle force less the weights. The muscle force is large because of its short moment arm.
5. [mcq] According to Hill's relation, as a muscle shortens faster the force it can produce
   - ( ) rises in proportion to speed
   - ( ) stays constant
   - (x) falls, reaching zero at the maximum shortening speed
   - ( ) falls to zero at one third of the maximum speed
   > Force falls along a hyperbola from $F_0$ at zero speed to zero at $v_{max}$. One third of $v_{max}$ is where power peaks, not where force vanishes.
6. [mcq] At mid-stance in walking the vertical ground force is less than body weight because
   - ( ) the other foot is carrying some weight
   - ( ) the leg muscles are relaxed
   - (x) the centre of mass is moving on an arc and has a downward (centripetal) acceleration
   - ( ) air resistance supports part of the weight
   > $mg - N = mv^2/L$. The net downward force supplies the centripetal acceleration of the vaulting body.
7. [mcq] A helmet liner foam that is much too soft is dangerous because
   - ( ) it makes the helmet heavy
   - ( ) it gives too high a deceleration from the start
   - (x) it crushes fully before the head has stopped, and the remaining speed is lost in a very short distance
   - ( ) it stores the energy and bounces the head back
   > Soft foam gives low force but needs a long crush distance. If the distance runs out, the rest of the stop is nearly rigid.
8. [num] A forearm is held level. The forearm and hand weigh 13.7 N with centre of mass 0.14 m from the elbow. A load of 78.5 N is held 0.32 m from the elbow. The biceps attaches 0.045 m from the elbow and pulls vertically. Find the biceps force in newtons.
   = 601 ± 6 N | calc: (13.7*0.14 + 78.5*0.32)/0.045
   > Moments about the elbow: $F_B \times 0.045 = 13.7 \times 0.14 + 78.5 \times 0.32 = 1.918 + 25.12 = 27.04\ \text{N m}$, so $F_B = 601\ \text{N}$.
9. [num] For the forearm in the previous question, find the size of the joint reaction force at the elbow in newtons.
   = 509 ± 6 N | calc: (13.7*0.14 + 78.5*0.32)/0.045 - 13.7 - 78.5
   > Vertical equilibrium: $R = F_B - W_f - W_L = 601 - 13.7 - 78.5 = 509\ \text{N}$, acting downwards on the forearm.
10. [num] A muscle must produce 900 N. Taking a specific tension of 30 N per cm², what physiological cross-sectional area does it need, in cm²?
   = 30 ± 0.3 cm² | calc: 900/30
   > $A = F_0/\sigma_0 = 900/30 = 30\ \text{cm}^2$.
11. [num] A jump mat records a flight time of 0.56 s between take-off and landing. Taking $g = 9.81\ \text{m/s}^2$, find the height the centre of mass rose, in metres.
   = 0.385 ± 0.005 m | calc: 9.81*0.56^2/8
   > The rise takes half the flight time: $h = \tfrac12 g (t_f/2)^2 = g t_f^2/8 = 9.81 \times 0.3136/8 = 0.385\ \text{m}$.
12. [num] Find the Froude number for a child with leg length 0.60 m walking at 1.5 m/s ($g = 9.81\ \text{m/s}^2$).
   = 0.382 ± 0.005 | calc: 1.5^2/(9.81*0.60)
   > $Fr = v^2/(gL) = 2.25/5.886 = 0.382$. This is closer to the walk to run change than an adult at the same speed, which is why children trot to keep up.
13. [num] A 60 kg gymnast drops from 0.60 m and stops her centre of mass over 0.25 m by bending her knees. Find the average ground force during the landing, in newtons ($g = 9.81\ \text{m/s}^2$).
   = 2001 ± 20 N | calc: 60*9.81*(0.60/0.25 + 1)
   > $F_{avg} = mg(h/d + 1) = 588.6 \times 3.4 = 2001\ \text{N}$, which is 3.4 times body weight.
14. [num] An arm weighing 40 N is held out level, with its centre of mass 0.28 m from the shoulder. The deltoid attaches 0.12 m from the joint and pulls at $18^\circ$ to the arm. Find the deltoid force in newtons.
   = 302 ± 3 N | calc: 40*0.28/(0.12*sin(rad(18)))
   > $F_D \sin 18^\circ \times 0.12 = 40 \times 0.28$, so $F_D = 11.2/(0.12 \times 0.3090) = 302\ \text{N}$.
15. [num] For the arm in the previous question, find the magnitude of the joint reaction force at the shoulder, in newtons.
   = 293 ± 3 N | calc: sqrt((40*0.28/(0.12*sin(rad(18)))*cos(rad(18)))^2 + (40 - 40*0.28/(0.12*sin(rad(18)))*sin(rad(18)))^2)
   > Along the arm $R_x = F_D\cos 18^\circ = 287.2\ \text{N}$. Vertically the deltoid lifts with $F_D \sin 18^\circ = 93.3\ \text{N}$ against a weight of 40 N, so $R_y = 53.3\ \text{N}$ downwards. $R = \sqrt{287.2^2 + 53.3^2} = 292\ \text{N}$ (293 N without rounding).
16. [num] A person weighing 800 N stands on one leg. The part of the body above the hip joint of the standing leg weighs five sixths of body weight and acts 0.11 m from the joint centre. The abductor muscles have a moment arm of 0.055 m and pull at $70^\circ$ to the horizontal. Find the hip joint force in newtons.
   = 1973 ± 20 N | calc: sqrt((800*5/6*0.11/0.055*cos(rad(70)))^2 + (800*5/6*0.11/0.055*sin(rad(70)) + 800*5/6)^2)
   > Supported weight $= 666.7\ \text{N}$. Abductor force $F_A = 666.7 \times 0.11/0.055 = 1333\ \text{N}$. $R_x = 1333\cos 70^\circ = 456\ \text{N}$, $R_y = 1333 \sin 70^\circ + 666.7 = 1920\ \text{N}$, so $R = \sqrt{456^2 + 1920^2} = 1973\ \text{N}$, about 2.5 times body weight.
17. [num] A muscle has $F_0 = 2000\ \text{N}$, $v_{max} = 1.2\ \text{m/s}$ and $a/F_0 = 0.25$ (so $a = 500\ \text{N}$ and $b = 0.30\ \text{m/s}$). Use Hill's relation to find the power it delivers when shortening at 0.40 m/s, in watts.
   = 229 ± 3 W | calc: (2000*0.30 - 500*0.40)/(0.40 + 0.30)*0.40
   > $F = (F_0 b - av)/(v + b) = (600 - 200)/0.70 = 571\ \text{N}$, so $P = Fv = 571 \times 0.40 = 229\ \text{W}$.
18. [num] A runner of mass 80 kg has a peak ground force of 2.8 times body weight acting 0.13 m in front of the ankle joint. The Achilles tendon acts 0.048 m behind the joint and has a cross-section of 65 mm². Find the peak stress in the tendon in MPa ($g = 9.81\ \text{m/s}^2$).
   = 91.6 ± 1 MPa | calc: 2.8*80*9.81*0.13/0.048/65
   > Ground force $= 2.8 \times 784.8 = 2197\ \text{N}$. Moments about the ankle: $F_T = 2197 \times 0.13/0.048 = 5951\ \text{N}$. Stress $= 5951/65\ \text{N/mm}^2 = 91.6\ \text{MPa}$, close to the breaking stress of tendon.
19. [num] A helmet standard drops a headform from 2.0 m and limits peak deceleration to 300 g. For a real foam the average deceleration is only 60% of the peak, and only 80% of the liner thickness can be crushed. Find the smallest liner thickness that can pass, in millimetres.
   = 13.9 ± 0.2 mm | calc: 2.0/(0.6*300)/0.8*1000
   > Energy gives $d = v^2/(2a_{avg}) = 2gh/(2 a_{avg}) = h/(a_{avg}/g) = 2.0/(0.6 \times 300) = 11.1\ \text{mm}$ of crush. With 80% usable, thickness $= 11.1/0.8 = 13.9\ \text{mm}$.
20. [num] A level forearm (forearm and hand 1.6 kg, centre of mass 0.15 m from the elbow, radius of gyration 0.20 m about the elbow) holds a 4.0 kg mass 0.34 m from the elbow. The biceps attaches 0.040 m from the elbow and pulls vertically. Find the biceps force in newtons at the instant the forearm starts to rotate upwards at $15\ \text{rad/s}^2$ ($g = 9.81\ \text{m/s}^2$).
   = 590 ± 6 N | calc: (1.6*9.81*0.15 + 4.0*9.81*0.34 + (1.6*0.20^2 + 4.0*0.34^2)*15)/0.040
   > Static moment $= 1.6 \times 9.81 \times 0.15 + 4.0 \times 9.81 \times 0.34 = 2.354 + 13.342 = 15.70\ \text{N m}$. $I = 1.6 \times 0.04 + 4.0 \times 0.1156 = 0.5264\ \text{kg m}^2$, so $I\alpha = 7.896\ \text{N m}$. $F_B = (15.70 + 7.90)/0.040 = 590\ \text{N}$.
21. [open] A warehouse worker lifts a 15 kg box from the floor with a bent back and straight legs. Using a lever model of the lower back, explain why this loads the spine heavily, estimate the disc compression with sensible numbers, and give two changes that reduce it.
   > A full answer: isolates the upper body above a lower-back disc; identifies the weight of the upper body (about 450 N) and the box acting well in front of the disc (roughly 0.25 m and 0.4 m), and the back muscles acting only about 0.05 m behind it; takes moments to get a muscle force of about $(450 \times 0.25 + 147 \times 0.4)/0.05 \approx 3400\ \text{N}$, most of which compresses the disc, comparable with the 3.4 kN guideline; notes that acceleration at the start of the lift adds more. Changes: hold the box close to the body to shorten its moment arm; keep the trunk upright and bend the knees so the upper body weight has a smaller moment arm; reduce the load or use a hoist; lift slowly.
22. [open] You are designing a jump height meter using a microcontroller and either a contact mat or an accelerometer worn at the waist. Explain the physics used to turn the measurement into a height, state the assumptions, and identify the two largest sources of error.
   > A full answer: with a mat, measure flight time $t_f$ between take-off and landing and use $h = g t_f^2/8$, derived from constant acceleration with equal rise and fall times; assumes the centre of mass is at the same height at take-off and landing (the jumper lands with legs as straight as at take-off) and neglects air resistance. Errors: bending the knees before landing lengthens the flight time and overstates height (a 5% timing error gives about 10% height error because $h \propto t_f^2$); timing resolution of the switch or loop. With an accelerometer, detect free fall (reading near zero) to get flight time, or integrate acceleration during the push to get take-off speed and use $h = v^2/(2g)$; integration drift and sensor tilt are then the main errors.

## Key terms

- **Moment arm**: the perpendicular distance from a joint centre to the line of action of a force.
- **Mechanical advantage**: the ratio of load to effort for a lever, equal to the effort's moment arm divided by the load's moment arm.
- **Joint reaction force**: the force one bone exerts on another through a joint, found from the force balance once the muscle force is known.
- **Agonist and antagonist**: a pair of muscles on opposite sides of a joint that produce opposite moments.
- **Physiological cross-sectional area**: the area of a muscle cut at right angles to its fibres, which sets its maximum force.
- **Specific tension**: the maximum force per unit cross-sectional area of muscle, about 30 N per cm².
- **Isometric force**: the force a muscle produces when held at constant length, written $F_0$.
- **Hill's relation**: the hyperbolic link between a muscle's force and its shortening speed.
- **Ground reaction force**: the force the ground exerts on the foot, measured by a force plate.
- **Froude number**: the dimensionless ratio $v^2/(gL)$ that compares centripetal and gravitational effects in walking.
- **Inverse dynamics**: calculating joint forces and moments from measured motion and external forces.
- **Plateau stress**: the nearly constant stress at which a foam crushes, which sets the force in a helmet impact.
