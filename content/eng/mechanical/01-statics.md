---
id: statics
title: Statics: equilibrium, supports, frames and friction
stage: Mechanics of machines
minutes: 120
summary: Draw a free-body diagram of any stationary structure or machine and solve for the unknown forces in its supports, pins, cables, wedges and belts.
real: Why a stepladder needs its rope and a ship can be held by one hand
keywords: statics, equilibrium, free body diagram, fbd, reaction force, support reaction, pin joint, roller, hinge force, moment, torque, couple, frame, machine, mechanical advantage, lever, friction, coefficient of friction, will it tip over, will it slip, wedge, screw jack, belt drive, belt slipping, capstan, ladder, tension in a cable, bracket, how strong does my bolt need to be, what force is on the pivot
builds: go-kart, trebuchet, robot arm, bike, crane, shelf bracket, 3d printer, drone frame, catapult, workbench, winch, scissor lift, belt drive, treehouse, engine hoist
prereq: none
---

## First look

A tower crane holds several tonnes at the end of a long jib and does not fall over. A stepladder carries a person on one side without doing the splits. A dock worker holds a ship against the quay with one hand on a rope. None of these things is moving, and that single fact is enough to work out every force inside them. If a body is at rest and stays at rest, the forces on it must add to zero and so must their turning effects.

Statics is the skill of turning that fact into numbers. In this lesson you will learn to isolate a body, draw every force on it, and write the equilibrium equations in two and three dimensions. You will find the reactions at supports, take frames and machines apart to find the forces in their pins, and handle friction in blocks, wedges, screws and belts. Every later mechanical lesson starts from a free-body diagram, so this is the one to get right.

## Forces, moments and couples

A **rigid body** is one whose shape does not change under load. No real body is perfectly rigid, but if the deflections are small compared with the dimensions, the forces come out the same as if it were. That is the working assumption of this whole lesson. We return to deformation in [[mechanical/solid-mechanics]].

On a rigid body a force can be slid along its own line of action without changing its external effect. This is the **principle of transmissibility**. What you may not do is move a force sideways to a different line, because that changes its turning effect.

The turning effect of a force $\mathbf{F}$ about a point $O$ is its **moment**

$$\mathbf{M}_O = \mathbf{r} \times \mathbf{F}$$

where $\mathbf{r}$ is the position vector from $O$ to any point on the line of action. Its magnitude is $M_O = Fd$, where $d$ is the perpendicular distance from $O$ to the line of action. In a plane problem every moment vector points along $z$, so we treat moments as signed numbers, anticlockwise positive:

$$M_O = xF_y - yF_x$$

This formula is also **Varignon's theorem** in action: the moment of a force equals the sum of the moments of its components. It saves you from hunting for perpendicular distances. Split the force into $x$ and $y$ parts and take each one times its own lever arm.

A **couple** is a pair of equal, opposite, parallel forces a distance $d$ apart. Its resultant force is zero but it has a moment $M = Fd$. Take moments about any point you like and you get the same answer, so a couple is a *free vector*: it can be moved anywhere on the body. The torque from a motor shaft and the twist you apply to a screwdriver are couples.

Two results follow that you will use constantly.

- **A force can be moved to a parallel line if you add a couple.** A force $\mathbf{F}$ acting at $B$ is equivalent to the same force at $A$ plus a couple $\mathbf{r}_{AB} \times \mathbf{F}$. This is how a load on the end of a bracket becomes "a force plus a moment" at the wall.
- **A distributed load can be replaced by one resultant.** A load of intensity $w(x)$ newtons per metre along a beam has resultant $R = \int w\,dx$, the area under the load diagram. It acts through the centroid of that area, at $\bar{x} = \dfrac{1}{R}\int x\,w\,dx$. A uniform load acts at the middle of its length. A triangular load acts one third of the way from its larger end.

> [!key] Equivalence is for the body as a whole
> Replacing a distributed load by its resultant gives the right support reactions. It does not give the right internal stresses. Use resultants to find reactions, then go back to the real load to study what happens inside the member.

## Equilibrium in two dimensions

A rigid body is in equilibrium when the resultant force and the resultant moment about any one point are both zero. In a plane that gives three independent scalar equations:

$$\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M_O = 0$$

Three equations solve for three unknowns. You may choose the moment point $O$ freely, and you should choose it cleverly: take moments about a point where two unknown forces cross and both drop out of the equation. You may also replace one or both force equations by moment equations about other points, as long as the three equations stay independent. A second moment equation makes an excellent check.

The method never changes.

1. **Isolate the body.** Decide exactly which object, or group of objects, you are studying. Draw its outline with everything else removed.
2. **Draw every external force.** Weight acts at the centre of mass. Each thing you cut away (a support, a cable, a pin, a neighbouring part) is replaced by the force it exerted.
3. **Label.** Give known forces their values. Give unknown forces a symbol and an assumed direction. A negative answer means the real direction is opposite.
4. **Write the equations** and solve.
5. **Check** with an equation you have not used, and ask whether the size and direction make sense.

This drawing is the **free-body diagram**, or FBD. Most wrong answers in statics come from a wrong or missing diagram, not from wrong algebra.

Two special cases let you fix the direction of a force by inspection.

- A **two-force member** has forces at only two points and no couples. Equilibrium then demands that the two forces are equal, opposite and directed along the line joining the two points. Cables, struts with pinned ends and hydraulic cylinders are two-force members when their own weight is negligible. The member need not be straight: the force still follows the line between the pins.
- A **three-force member** in equilibrium must have its three lines of action meeting at one point (or all parallel). If two lines are known, the third must pass through their intersection.

> [!real] Your elbow is a badly placed pivot
> Hold a 5 kg mass in your hand with your forearm horizontal. The weight, 49 N, acts about 35 cm from the elbow joint. The biceps tendon attaches only about 4 cm from the joint. Taking moments about the elbow and ignoring the weight of the forearm, the muscle must pull with about $49 \times 35 \div 4 \approx 430\ \text{N}$, roughly nine times the load. The body trades force for speed and range of movement. Biomechanics uses exactly the equilibrium equations of this lesson to estimate muscle and joint forces. See [[biomedical/biomechanics]].

## Supports and reactions

A support acts on a body with whatever force is needed to prevent the motion it blocks. This gives a simple rule: **each motion a support prevents is one unknown reaction**. If the support stops translation in a direction, there is a force in that direction. If it stops rotation, there is a couple.

| Support in a plane | Motion prevented | Unknowns |
|---|---|---|
| Cable, short link | movement along the cable (tension only) | 1 |
| Roller, rocker, smooth surface | movement perpendicular to the surface | 1 |
| Pin, hinge, rough surface | movement in any direction | 2 |
| Fixed (built-in, welded, clamped) | movement in any direction and rotation | 3 |

```figure
caption: Each motion that a support prevents becomes one unknown reaction: one for a roller, two for a pin, three for a fixed end.
<svg viewBox="0 0 720 280">
  <defs>
    <marker id="r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="50" y="90" width="140" height="20" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M120 110 L102 138 L138 138 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="109" cy="145" r="6" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="131" cy="145" r="6" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <line x1="70" y1="152" x2="170" y2="152" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <line x1="120" y1="84" x2="120" y2="34" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="132" y="46" fill="#e4eeb2" font-size="16" font-weight="600">N</text>
  <text x="120" y="204" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">Roller</text>
  <text x="120" y="230" fill="#a9bfb2" font-size="14" text-anchor="middle">1 unknown</text>
  <rect x="290" y="90" width="140" height="20" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M360 110 L340 150 L380 150 Z" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="360" cy="110" r="5" fill="#eef3e2"/>
  <line x1="320" y1="152" x2="400" y2="152" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <line x1="360" y1="84" x2="360" y2="34" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="372" y="46" fill="#e4eeb2" font-size="16" font-weight="600">Ay</text>
  <line x1="236" y1="100" x2="284" y2="100" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="238" y="84" fill="#e4eeb2" font-size="16" font-weight="600">Ax</text>
  <text x="360" y="204" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">Pin</text>
  <text x="360" y="230" fill="#a9bfb2" font-size="14" text-anchor="middle">2 unknowns</text>
  <rect x="540" y="56" width="16" height="96" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <rect x="556" y="90" width="134" height="20" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <line x1="580" y1="84" x2="580" y2="34" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="592" y="46" fill="#e4eeb2" font-size="16" font-weight="600">Ay</text>
  <line x1="486" y1="100" x2="534" y2="100" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="488" y="84" fill="#e4eeb2" font-size="16" font-weight="600">Ax</text>
  <path d="M650 134 A36 36 0 0 0 650 66" fill="none" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="664" y="58" fill="#e4eeb2" font-size="16" font-weight="600">M</text>
  <text x="610" y="204" fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">Fixed end</text>
  <text x="610" y="230" fill="#a9bfb2" font-size="14" text-anchor="middle">3 unknowns</text>
  <text x="360" y="266" fill="#a9bfb2" font-size="14" text-anchor="middle">Lime arrows are the reactions the support can supply</text>
</svg>
```

Count the unknown reactions before you start. In a plane, a single rigid body gives three equations.

- **Three unknowns, properly arranged:** the body is **statically determinate**. Statics alone finds every reaction.
- **More than three:** the body is **statically indeterminate**. It has more supports than it needs, and the extra reactions depend on how the body and its supports deform. A beam with a pin at each end has four unknowns, so its horizontal reactions cannot be found from statics.
- **Fewer than three, or three badly arranged:** the body is not fully constrained and can move. Three reactions that are all parallel, or that all pass through one point, cannot resist every load. This is **improper constraint**.

### Worked example: reactions on a beam with an overhang

A beam $ABC$ is 8 m long. It has a pin at $A$ (the left end) and a roller at $B$, 6 m from $A$, and overhangs to $C$. A uniform load of 3 kN/m covers the first 4 m. At $C$ a 10 kN force acts downwards and to the right, at $60^\circ$ below the horizontal. Find the reactions.

```figure
caption: Free-body diagram of the beam. The distributed load is replaced by 12 kN at its mid-length only when writing the equilibrium equations.
<svg viewBox="0 0 720 320">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <rect x="80" y="170" width="560" height="16" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <path d="M80 124 L360 124" fill="none" stroke="#f0a173" stroke-width="2"/>
  <line x1="80" y1="124" x2="80" y2="164" stroke="#f0a173" stroke-width="2" marker-end="url(#f)"/>
  <line x1="150" y1="124" x2="150" y2="164" stroke="#f0a173" stroke-width="2" marker-end="url(#f)"/>
  <line x1="220" y1="124" x2="220" y2="164" stroke="#f0a173" stroke-width="2" marker-end="url(#f)"/>
  <line x1="290" y1="124" x2="290" y2="164" stroke="#f0a173" stroke-width="2" marker-end="url(#f)"/>
  <line x1="360" y1="124" x2="360" y2="164" stroke="#f0a173" stroke-width="2" marker-end="url(#f)"/>
  <text x="220" y="108" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">3 kN/m</text>
  <line x1="594" y1="90" x2="636" y2="163" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="600" y="76" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">10 kN</text>
  <path d="M606 170 A34 34 0 0 1 623 141" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <text x="574" y="158" fill="#a9bfb2" font-size="14">60°</text>
  <line x1="80" y1="256" x2="80" y2="194" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="92" y="254" fill="#e4eeb2" font-size="16" font-weight="600">Ay</text>
  <line x1="20" y1="178" x2="72" y2="178" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="22" y="162" fill="#e4eeb2" font-size="16" font-weight="600">Ax</text>
  <line x1="500" y1="256" x2="500" y2="194" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="512" y="254" fill="#e4eeb2" font-size="16" font-weight="600">By</text>
  <text x="60" y="214" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">A</text>
  <text x="480" y="214" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">B</text>
  <text x="656" y="204" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">C</text>
  <line x1="80" y1="290" x2="640" y2="290" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="80" y1="282" x2="80" y2="298" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="360" y1="282" x2="360" y2="298" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="500" y1="282" x2="500" y2="298" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="640" y1="282" x2="640" y2="298" stroke="#a9bfb2" stroke-width="2"/>
  <text x="220" y="312" fill="#a9bfb2" font-size="14" text-anchor="middle">4 m</text>
  <text x="430" y="312" fill="#a9bfb2" font-size="14" text-anchor="middle">2 m</text>
  <text x="570" y="312" fill="#a9bfb2" font-size="14" text-anchor="middle">2 m</text>
</svg>
```

**Unknowns.** The pin gives $A_x$ and $A_y$, the roller gives $B_y$. Three unknowns, three equations: determinate.

**Resultants.** The distributed load is equivalent to $3 \times 4 = 12\ \text{kN}$ acting 2 m from $A$. The inclined force has components $10\cos 60^\circ = 5.00\ \text{kN}$ to the right and $10\sin 60^\circ = 8.66\ \text{kN}$ downwards.

**Moments about $A$** remove both pin forces. The horizontal component at $C$ acts along the beam axis, through $A$, so it has no moment:

$$\sum M_A = 0:\quad 6B_y - 12(2) - 8.66(8) = 0 \quad\Rightarrow\quad B_y = \frac{24 + 69.28}{6} = 15.55\ \text{kN}$$

**Vertical forces:**

$$A_y + 15.55 - 12 - 8.66 = 0 \quad\Rightarrow\quad A_y = 5.11\ \text{kN}$$

**Horizontal forces:**

$$A_x + 5.00 = 0 \quad\Rightarrow\quad A_x = -5.00\ \text{kN}$$

The minus sign says the pin pushes the beam to the left, opposite to the arrow we drew.

**Check** with moments about $B$: $-6A_y + 12(4) - 8.66(2) = -30.68 + 48 - 17.32 = 0$. The answer holds. Notice that the overhanging load makes the roller carry 15.55 kN, more than half of the total downward load of 20.66 kN, and the pin correspondingly less.

## Equilibrium in three dimensions

In space, force and moment are full vectors and equilibrium gives two vector equations, which are six scalar ones:

$$\sum \mathbf{F} = \mathbf{0} \qquad \sum \mathbf{M}_O = \sum \mathbf{r} \times \mathbf{F} = \mathbf{0}$$

A single rigid body in three dimensions can therefore be solved for six unknowns. The rule for supports is unchanged: one unknown for each motion prevented.

| Support in space | Reactions |
|---|---|
| Cable | 1 force along the cable |
| Smooth surface, ball on a surface | 1 force normal to the surface |
| Ball-and-socket joint | 3 force components |
| Journal bearing or hinge (one of an aligned pair) | 2 force components perpendicular to the shaft |
| Fixed end | 3 force components and 3 couple components |

A single hinge can also supply couples, but when two aligned hinges or bearings share the load they are designed so that forces alone do the work, and the couples are taken as zero.

The practical method is to write each force as a magnitude times a unit vector along its line of action. For a cable from $B$ to $C$,

$$\mathbf{T} = T\,\hat{\mathbf{u}}_{BC} = T\,\frac{\mathbf{r}_C - \mathbf{r}_B}{\lvert \mathbf{r}_C - \mathbf{r}_B \rvert}$$

Then take moments about a point that removes as many unknowns as possible, usually a ball joint. If you need only one unknown, take moments about an *axis*: the moment of $\mathbf{F}$ about an axis with unit vector $\hat{\mathbf{u}}$ through $O$ is the scalar $\hat{\mathbf{u}} \cdot (\mathbf{r} \times \mathbf{F})$, and every force that crosses the axis or is parallel to it drops out.

### Worked example: a boom held by two cables

A light boom $AB$, 3 m long, sticks out horizontally from a wall along the $x$ axis. End $A$ is a ball-and-socket joint at the origin. Take $z$ upwards, so the wall is the $y$-$z$ plane. A 1.5 kN load hangs from the boom 2 m from the wall. Cables run from the tip $B(3, 0, 0)$ to wall points $C(0, 2, 2)$ and $D(0, -1, 2)$, in metres. Find both cable tensions and the reaction at $A$.

**Unit vectors.** $\mathbf{r}_{BC} = (-3, 2, 2)$ with length $\sqrt{17} = 4.123\ \text{m}$, and $\mathbf{r}_{BD} = (-3, -1, 2)$ with length $\sqrt{14} = 3.742\ \text{m}$. So

$$\mathbf{T}_C = \frac{T_C}{\sqrt{17}}(-3, 2, 2) \qquad \mathbf{T}_D = \frac{T_D}{\sqrt{14}}(-3, -1, 2)$$

**Moments about $A$** eliminate the three joint reactions. For any force $(F_x, F_y, F_z)$ applied at a point $(x, 0, 0)$ on the boom, $\mathbf{r} \times \mathbf{F} = (0,\ -xF_z,\ xF_y)$. The load is $(0, 0, -1.5)$ kN at $x = 2$, and the cables act at $x = 3$.

The $z$ component of the moment equation:

$$3\left(\frac{2T_C}{\sqrt{17}} - \frac{T_D}{\sqrt{14}}\right) = 0 \quad\Rightarrow\quad \frac{T_D}{\sqrt{14}} = \frac{2T_C}{\sqrt{17}}$$

The $y$ component:

$$-3\left(\frac{2T_C}{\sqrt{17}} + \frac{2T_D}{\sqrt{14}}\right) + 2(1.5) = 0$$

Substitute the first result into the second: $-3\left(\dfrac{6T_C}{\sqrt{17}}\right) + 3 = 0$, so

$$T_C = \frac{3\sqrt{17}}{18} = 0.687\ \text{kN} \qquad T_D = \frac{2\sqrt{14}}{\sqrt{17}}\,T_C = 1.247\ \text{kN}$$

**Force balance** gives the joint reaction:

$$A_x = \frac{3T_C}{\sqrt{17}} + \frac{3T_D}{\sqrt{14}} = 0.500 + 1.000 = 1.50\ \text{kN}$$

$$A_y = -\frac{2T_C}{\sqrt{17}} + \frac{T_D}{\sqrt{14}} = 0 \qquad A_z = 1.5 - \frac{2T_C}{\sqrt{17}} - \frac{2T_D}{\sqrt{14}} = 1.5 - 0.333 - 0.667 = 0.50\ \text{kN}$$

**Sense check.** Cable $BD$ is closer to the plane of the boom, so it carries more. The wall pushes the boom outwards with 1.5 kN because both cables pull it inwards. The $x$ component of the moment equation read $0 = 0$: nothing here tries to spin the boom about its own axis, and nothing could resist it if it did. We had five unknowns and five useful equations.

## Frames and machines

Real mechanical structures are assemblies of members joined by pins. Three types are worth telling apart.

- A **truss** is built entirely of two-force members, loaded only at its joints. Trusses are treated in [[civil/trusses]].
- A **frame** is a stationary structure with at least one **multi-force member**: a member with forces at three or more points, or with a couple on it. Multi-force members bend, so the force in them is not along the member.
- A **machine** has moving parts and is designed to transmit and change forces: pliers, a brake lever, an excavator arm, a bolt cutter.

The analysis is the same for frames and machines.

1. **Treat the whole assembly as one body** and find as many external reactions as you can.
2. **Dismember it.** Draw a separate free-body diagram of each member. At every pin you cut, show the pin force on each member, and obey Newton's third law: the force on one member is equal and opposite to the force on its neighbour.
3. **Spot the two-force members first.** The direction of their force is known, which removes an unknown at each end.
4. **Write three equations per member** and solve. The equations for the whole assembly are not extra information: they are the sum of the member equations, so use them as a check.

The **mechanical advantage** of a machine is the ratio of the output force to the input force. For a simple lever it is the ratio of the lever arms. A bicycle brake lever with the hand force acting 75 mm from the pivot and the cable 25 mm from it multiplies the pull by three.

> [!watch] Internal forces do not belong on the whole-body diagram
> When the whole frame is your free body, the pin forces between its members are internal. They cancel in pairs and must not appear. They only show up when you cut the frame apart at that pin.

### Worked example: the rope on a stepladder

A stepladder stands on a smooth floor. Its feet are $A$ and $B$, 1.6 m apart, and the legs are hinged at the top $C$, 2.4 m above the floor. A horizontal rope $DE$ joins the legs 0.6 m above the floor. An 80 kg person stands on leg $AC$ at a step 1.5 m above the floor. Ignore the weight of the ladder. Find the tension in the rope and the force on the hinge.

```figure
caption: The whole ladder gives the floor reactions. Cutting it apart and taking moments about the hinge C for leg BC gives the rope tension in one line.
<svg viewBox="0 0 720 400">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <text x="250" y="30" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Whole ladder</text>
  <line x1="40" y1="320" x2="300" y2="320" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <path d="M90 320 L170 80 L250 320" fill="none" stroke="#eef3e2" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="110" y1="260" x2="230" y2="260" stroke="#a9bfb2" stroke-width="3"/>
  <text x="170" y="246" fill="#a9bfb2" font-size="14" text-anchor="middle">rope</text>
  <circle cx="170" cy="80" r="5" fill="#eef3e2"/>
  <line x1="140" y1="170" x2="140" y2="226" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="122" y="166" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">W = 785 N</text>
  <line x1="90" y1="380" x2="90" y2="328" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="102" y="378" fill="#e4eeb2" font-size="15" font-weight="600">NA = 540 N</text>
  <line x1="250" y1="380" x2="250" y2="328" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="262" y="378" fill="#e4eeb2" font-size="15" font-weight="600">NB</text>
  <text x="72" y="312" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">A</text>
  <text x="268" y="312" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">B</text>
  <text x="170" y="62" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">C</text>
  <text x="96" y="264" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="end">D</text>
  <text x="244" y="264" fill="#eef3e2" font-size="15" font-weight="600">E</text>
  <text x="600" y="30" fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">Leg BC alone</text>
  <path d="M500 80 L580 320" fill="none" stroke="#eef3e2" stroke-width="5" stroke-linecap="round"/>
  <circle cx="500" cy="80" r="5" fill="#eef3e2"/>
  <line x1="580" y1="380" x2="580" y2="328" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="592" y="378" fill="#e4eeb2" font-size="15" font-weight="600">NB = 245 N</text>
  <line x1="560" y1="260" x2="496" y2="260" stroke="#f0a173" stroke-width="4" marker-end="url(#f)"/>
  <text x="486" y="265" fill="#f0a173" font-size="15" font-weight="600" text-anchor="end">T = 109 N</text>
  <line x1="500" y1="80" x2="556" y2="80" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="566" y="85" fill="#e4eeb2" font-size="15" font-weight="600">Cx</text>
  <line x1="500" y1="80" x2="500" y2="134" stroke="#e4eeb2" stroke-width="4" marker-end="url(#r)"/>
  <text x="488" y="130" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">Cy</text>
  <text x="484" y="72" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">C</text>
  <text x="598" y="312" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">B</text>
  <text x="574" y="250" fill="#eef3e2" font-size="15" font-weight="600">E</text>
  <line x1="620" y1="80" x2="620" y2="260" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="612" y1="80" x2="628" y2="80" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="612" y1="260" x2="628" y2="260" stroke="#a9bfb2" stroke-width="2"/>
  <text x="636" y="176" fill="#a9bfb2" font-size="14">1.8 m</text>
</svg>
```

**Whole ladder.** A smooth floor can only push vertically, so the reactions are $N_A$ and $N_B$. The rope and hinge forces are internal. The person's weight is $W = 80 \times 9.81 = 784.8\ \text{N}$. Leg $AC$ rises 2.4 m over a horizontal run of 0.8 m, so a step 1.5 m high is $1.5 \times 0.8 \div 2.4 = 0.5\ \text{m}$ horizontally from $A$.

$$\sum M_A = 0:\quad 1.6N_B - 0.5(784.8) = 0 \quad\Rightarrow\quad N_B = 245.3\ \text{N}$$

$$N_A = 784.8 - 245.3 = 539.6\ \text{N}$$

**Leg $BC$ alone.** Three forces act on it: $N_B$ at the foot, the rope tension $T$ at $E$ pulling towards the other leg, and the hinge force at $C$. Take moments about $C$ to remove the hinge force. $B$ is 0.8 m horizontally from $C$, and $E$ is $2.4 - 0.6 = 1.8\ \text{m}$ below it:

$$\sum M_C = 0:\quad 0.8N_B - 1.8T = 0 \quad\Rightarrow\quad T = \frac{0.8 \times 245.3}{1.8} = 109\ \text{N}$$

**Hinge force on $BC$.** Horizontally, $C_x - T = 0$, so $C_x = 109\ \text{N}$. Vertically, $C_y + N_B = 0$, so $C_y = -245.3\ \text{N}$: the hinge pushes leg $BC$ downwards. Its magnitude is $\sqrt{109^2 + 245.3^2} = 268\ \text{N}$.

**Check on leg $AC$**, taking moments about $C$ with anticlockwise positive: $-0.8(539.6) + 0.3(784.8) + 1.8(109.0) = -431.6 + 235.4 + 196.2 = 0$.

Without the rope, on a smooth floor, nothing could supply that 109 N and the legs would slide apart. On a real floor friction helps, but the rope or the locking stays are what you rely on.

> [!real] The Hyatt Regency walkways, Kansas City, 1981
> Two suspended walkways in a hotel atrium collapsed on 17 July 1981, killing 114 people. In the original design each hanger rod ran continuously from the roof through the fourth-floor walkway down to the second-floor walkway, so the nut under each fourth-floor beam carried only the fourth-floor load. During construction this was changed to two shorter rods: one from the roof to the fourth-floor beam, and a second hanging from that beam to the walkway below. A free-body diagram of the fourth-floor beam shows the result. The connection to the upper rod now had to carry both walkways, twice the load. Nobody drew that diagram and checked it.

## Dry friction

When two dry surfaces are pressed together with normal force $N$, the surface can supply a tangential friction force $F$ that opposes sliding. The **Coulomb model** describes it with two numbers.

- While there is no sliding, friction takes whatever value equilibrium demands, up to a limit: $F \le \mu_s N$, where $\mu_s$ is the **coefficient of static friction**.
- Once sliding, friction is roughly constant: $F = \mu_k N$, where $\mu_k$ is the **coefficient of kinetic friction**, usually a little smaller than $\mu_s$.

Both coefficients depend on the pair of materials and the state of the surfaces, and hardly at all on the apparent contact area. Typical values are rough guides only.

| Surfaces | Approximate $\mu_s$ |
|---|---|
| Rubber tyre on dry tarmac | 0.7 to 1.0 |
| Steel on steel, dry | 0.5 to 0.8 |
| Brake pad on cast iron | 0.3 to 0.5 |
| Wood on wood | 0.25 to 0.5 |
| Steel on steel, oiled | 0.1 to 0.2 |
| PTFE on steel | about 0.05 |

> [!watch] Friction is not always $\mu N$
> $F = \mu_s N$ is true only at the point of slipping. A parked car on a gentle slope has a friction force equal to the downslope part of its weight, which may be far below $\mu_s N$. Find $F$ from equilibrium, then compare it with the limit.

It is often neater to combine $N$ and $F$ into one reaction $R$. At the point of slipping, $R$ leans away from the normal by the **angle of friction** $\phi_s$:

$$\tan\phi_s = \frac{F_{max}}{N} = \mu_s$$

A block on a ramp of angle $\theta$ needs $F = mg\sin\theta$ and has $N = mg\cos\theta$, so it stays put while $\tan\theta \le \mu_s$. The steepest angle, $\theta = \phi_s$, is the **angle of repose**. You can measure $\mu_s$ with a plank and a protractor.

A friction problem always falls into one of three types, and you must decide which before writing equations.

1. **Is it in equilibrium?** Assume it is, solve for $F$ and $N$, then check that $F \le \mu_s N$.
2. **Slip is about to happen** at known surfaces. Set $F = \mu_s N$ there, with the friction direction opposing the impending motion.
3. **It is sliding.** Set $F = \mu_k N$.

There is a second way to fail: the body may tip before it slides. The normal force is really a distributed pressure, and its resultant moves towards the edge the body is about to rotate about. Tipping begins when the resultant reaches that edge.

### Worked example: slide or tip?

A 60 kg cabinet is 0.60 m wide and 1.50 m tall, with its centre of mass at its geometric centre. You push it horizontally at a height of 1.20 m. The coefficient of static friction with the floor is 0.35. Does it slide or tip, and at what push?

**To slide:** the floor supplies its maximum friction, with $N = mg = 60 \times 9.81 = 588.6\ \text{N}$:

$$P_{slide} = \mu_s N = 0.35 \times 588.6 = 206\ \text{N}$$

**To tip:** the normal force has moved to the far bottom edge. Take moments about that edge. The weight acts 0.30 m from it and the push acts 1.20 m above it:

$$P_{tip}(1.20) = 588.6(0.30) \quad\Rightarrow\quad P_{tip} = 147\ \text{N}$$

Tipping needs less force, so the cabinet tips first, at 147 N. To make it slide instead, push lower. The two forces are equal at height $h$ where $\mu_s mg\,h = mg\,(b/2)$, giving

$$h = \frac{b}{2\mu_s} = \frac{0.60}{2 \times 0.35} = 0.857\ \text{m}$$

Push below 0.86 m and it slides. The mass has cancelled: the rule depends only on the shape and the friction.

## Wedges and screws

A **wedge** is a machine that uses a small angle to turn a modest force into a very large one, and friction to hold the gain. Analyse it like any other machine: one free-body diagram per part, with each contact reaction tilted by the friction angle $\phi$ away from the normal, in the direction that opposes the sliding.

### Worked example: lifting a machine with a wedge

One corner of a machine presses down with 4.0 kN on a block. A steel wedge with an $8^\circ$ taper is driven horizontally between the floor and the block to raise it. The block is kept from moving sideways by a smooth guide. The coefficient of friction is 0.25 on both faces of the wedge. Find the force needed to drive the wedge in, and the force needed to pull it out again.

**Friction angle.** $\phi = \arctan 0.25 = 14.04^\circ$.

**Block.** Three forces act: the 4.0 kN load down, the horizontal guide force, and the reaction $R_2$ from the sloping wedge face. The normal to that face is $8^\circ$ from vertical, and friction tilts $R_2$ a further $\phi$, so $R_2$ is at $8^\circ + 14.04^\circ = 22.04^\circ$ to the vertical. Vertical equilibrium:

$$R_2\cos 22.04^\circ = 4.0 \quad\Rightarrow\quad R_2 = 4.315\ \text{kN}$$

**Wedge.** The floor reaction $R_1$ is tilted at $\phi$ to the vertical. Vertically, $R_1\cos\phi = R_2\cos 22.04^\circ = 4.0\ \text{kN}$. Horizontally, the driving force balances the horizontal parts of both reactions:

$$P = R_1\sin\phi + R_2\sin 22.04^\circ = 4.0\,(\tan 14.04^\circ + \tan 22.04^\circ) = 4.0\,(0.250 + 0.405) = 2.62\ \text{kN}$$

In symbols, $P = W[\tan\phi + \tan(\alpha + \phi)]$ for load $W$ and wedge angle $\alpha$. A 2.62 kN push lifts 4.0 kN. With no friction the push would be only $4.0\tan 8^\circ = 0.56\ \text{kN}$, so most of the effort goes into friction.

**Pulling it out.** The sliding reverses, so both friction forces reverse and the reaction on the sloping face is now at $\phi - \alpha$ on the other side of the normal:

$$P' = W[\tan\phi + \tan(\phi - \alpha)] = 4.0\,(0.250 + \tan 6.04^\circ) = 4.0\,(0.250 + 0.106) = 1.42\ \text{kN}$$

$P'$ is positive: you have to pull to remove the wedge. It will not squeeze out by itself. The wedge is **self-locking**. From the formula, $P' > 0$ as long as $\alpha < 2\phi$ when both faces have friction. That is the price of the wasted effort on the way in: the same friction holds the load for nothing.

A **screw thread** is a wedge wrapped round a cylinder. If the thread advances a distance $L$ (the lead) per turn at mean radius $r$, the wedge angle is the **lead angle** $\alpha$ with $\tan\alpha = L/(2\pi r)$. The same force triangle gives the torque needed to raise an axial load $W$ with a square thread:

$$M = W r \tan(\alpha + \phi)$$

and to lower it, $M = W r\tan(\phi - \alpha)$. The screw is self-locking when $\phi > \alpha$. Car jacks, vices and clamps are designed to be self-locking. The lead screws of a 3D printer often are not, which is why a heavy bed can sink when the motors are switched off.

> [!real] The taper that holds a drill
> Drill chucks and lathe centres are held in machine spindles by a Morse taper, a shallow cone with an included angle of about $3^\circ$. No key, screw or pin is needed. The half-angle is far smaller than the friction angle of steel on steel, so the taper is self-locking: once pushed home, friction alone holds the tool and carries the drilling torque. A gentle tap with a drift is needed to release it.

## Belts, ropes and capstans

Wrap a rope round a fixed post and friction lets a small force on one end hold a much larger force on the other. To find how much larger, look at a short piece of rope that subtends a small angle $d\theta$ on a drum.

```figure
caption: A rope on a drum. Each small element is pressed against the drum by the tension turning the corner, and friction on it lets the tension grow by μT dθ.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <circle cx="230" cy="170" r="86" fill="#2f6b54" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M140 260 L140 170 A90 90 0 0 1 320 170 L320 260" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <line x1="140" y1="262" x2="140" y2="296" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <line x1="320" y1="262" x2="320" y2="330" stroke="#f0a173" stroke-width="5" marker-end="url(#f)"/>
  <text x="126" y="296" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">T2 (hold)</text>
  <text x="346" y="316" fill="#f0a173" font-size="16" font-weight="600">T1 (load)</text>
  <text x="230" y="60" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">wrap angle β</text>
  <text x="230" y="176" fill="#a9bfb2" font-size="14" text-anchor="middle">fixed drum</text>
  <path d="M485 180 A160 160 0 0 1 595 180" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <line x1="540" y1="330" x2="485" y2="180" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="540" y1="330" x2="595" y2="180" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="540" y="292" fill="#a9bfb2" font-size="15" text-anchor="middle">dθ</text>
  <line x1="485" y1="180" x2="424" y2="202" stroke="#f0a173" stroke-width="3" marker-end="url(#f)"/>
  <text x="420" y="228" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">T</text>
  <line x1="595" y1="180" x2="664" y2="205" stroke="#f0a173" stroke-width="5" marker-end="url(#f)"/>
  <text x="656" y="234" fill="#f0a173" font-size="16" font-weight="600" text-anchor="middle">T + dT</text>
  <line x1="540" y1="166" x2="540" y2="106" stroke="#e4eeb2" stroke-width="3" marker-end="url(#r)"/>
  <text x="552" y="112" fill="#e4eeb2" font-size="16" font-weight="600">dN</text>
  <line x1="528" y1="152" x2="474" y2="152" stroke="#e4eeb2" stroke-width="3" marker-end="url(#r)"/>
  <text x="466" y="144" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="end">μ dN</text>
  <text x="540" y="60" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">One small element</text>
</svg>
```

Let the tension be $T$ at one end of the element and $T + dT$ at the other, with the rope about to slip towards the larger tension. The drum pushes outwards on the element with a normal force $dN$, and friction $\mu\,dN$ acts along the surface against the slip.

**Radial direction.** Each tension is tilted inwards by $d\theta/2$:

$$dN = T\sin\frac{d\theta}{2} + (T + dT)\sin\frac{d\theta}{2}$$

For a small angle $\sin(d\theta/2) \approx d\theta/2$, and the product $dT\,d\theta$ is negligible, so $dN = T\,d\theta$.

**Tangential direction.** With $\cos(d\theta/2) \approx 1$:

$$(T + dT) - T = \mu\,dN \quad\Rightarrow\quad dT = \mu T\,d\theta$$

Separate the variables and integrate from the slack side, tension $T_2$, round the whole wrap angle $\beta$ to the tight side, tension $T_1$:

$$\int_{T_2}^{T_1}\frac{dT}{T} = \mu\int_0^{\beta} d\theta \quad\Rightarrow\quad \ln\frac{T_1}{T_2} = \mu\beta$$

$$\frac{T_1}{T_2} = e^{\mu\beta}$$

This is the **capstan equation**, also called the belt friction equation. The angle $\beta$ must be in radians. The drum radius has cancelled: a thick bollard and a thin one hold equally well. The growth is exponential, so each extra turn multiplies the holding power by the same factor.

For a **belt drive** the same equation gives the largest tension ratio the pulley can support before the belt slips. The torque transmitted by a pulley of radius $r$ is

$$M = (T_1 - T_2)\,r$$

and the power is $M\omega$, where $\omega$ is the angular speed. The pulley with the smaller wrap angle, usually the smaller pulley, slips first. A **V-belt** wedges into its groove, which raises the normal force for a given tension. For a groove of total angle $\gamma$, the effective coefficient becomes $\mu/\sin(\gamma/2)$, about three times larger for a typical $40^\circ$ groove.

### Worked example: holding a ship and driving a lathe

**(a)** A mooring rope is wrapped three full turns round a steel bollard, with $\mu = 0.30$. A dock worker holds the free end with 150 N. What pull from the ship can the rope resist?

Three turns is $\beta = 3 \times 2\pi = 18.85\ \text{rad}$, so

$$T_1 = T_2\,e^{\mu\beta} = 150\,e^{0.30 \times 18.85} = 150 \times 285.7 = 42\,900\ \text{N}$$

About 43 kN, the weight of more than four tonnes, held by the force needed to lift a 15 kg bag.

**(b)** A flat belt drives a 100 mm diameter pulley on a small lathe at 1450 rev/min. The belt wraps $160^\circ$ of the pulley, $\mu = 0.30$, and the belt is rated for a maximum tension of 600 N. What is the largest power it can transmit without slipping?

The wrap angle is $\beta = 160 \times \pi/180 = 2.793\ \text{rad}$, so $e^{\mu\beta} = e^{0.838} = 2.311$. With the tight side at its limit:

$$T_2 = \frac{600}{2.311} = 259.6\ \text{N}$$

$$M = (600 - 259.6)(0.050) = 17.0\ \text{N m}$$

The angular speed is $\omega = 1450 \times 2\pi/60 = 151.8\ \text{rad/s}$, so

$$P = M\omega = 17.0 \times 151.8 = 2580\ \text{W}$$

About 2.6 kW. If the motor tries to deliver more, the belt slips. That slip is often deliberate: a belt is a cheap overload protector.

> [!real] Belaying a falling climber
> A climber's rope runs through a belay device and over a metal carabiner at the top of the route. Both act as capstans. The friction where the rope bends sharply through the device lets a belayer hold a falling partner with one gloved hand, and the bend over the top carabiner means the belayer feels noticeably less than the climber's weight. The same effect is a nuisance on a long wandering route: every bend multiplies the tension, and the climber has to drag the rope up against it.

> [!try] Measure a friction coefficient with a mug
> Hang a known weight (a full mug) from a string that passes over a horizontal broom handle held still. Pull down on the other end with a kitchen or luggage scale until the mug just starts to rise. The ratio of the two forces is $e^{\mu\pi}$ for a half turn, so $\mu = \ln(T_1/T_2)/\pi$. Add a full extra turn and predict the new reading before you pull.

## Going deeper

### Virtual work: equilibrium without the reactions

For machines with many members, taking everything apart is slow. There is a faster route when you only want the relation between input and output forces.

Imagine a mechanism in equilibrium, and give it a tiny imaginary displacement consistent with its constraints: a **virtual displacement**. In an ideal machine the pins are frictionless and the members rigid, so reactions and internal forces do no net work. The **principle of virtual work** states that the body is in equilibrium if and only if the total work done by the applied forces in any virtual displacement is zero:

$$\delta U = \sum \mathbf{F}_i \cdot \delta\mathbf{r}_i = 0$$

The method is to write the position of each loaded point in terms of one coordinate, differentiate, and set the total work to zero. No pin force ever appears.

### Worked example: the force in a scissor jack screw

A car jack is a rhombus of four equal links, each of length $L$, pinned at the corners. The car's weight $W = 4.0\ \text{kN}$ rests on the top corner and the bottom corner sits on the ground. A horizontal screw joins the two side corners and pulls them together with tension $F$. Each link makes an angle $\theta$ with the horizontal. Find $F$ as a function of $\theta$, and evaluate it at $15^\circ$ and $60^\circ$.

**Geometry.** The height of the load above the ground is $h = 2L\sin\theta$. The distance between the side corners is $w = 2L\cos\theta$.

**Virtual displacement.** Increase $\theta$ by $\delta\theta$:

$$\delta h = 2L\cos\theta\,\delta\theta \qquad \delta w = -2L\sin\theta\,\delta\theta$$

**Virtual work.** The weight acts downwards while its point of application rises, so it does work $-W\,\delta h$. The screw pulls the side corners together, so it does positive work when $w$ shrinks: $-F\,\delta w$.

$$\delta U = -W(2L\cos\theta\,\delta\theta) - F(-2L\sin\theta\,\delta\theta) = 0$$

$$F = \frac{W\cos\theta}{\sin\theta} = \frac{W}{\tan\theta}$$

The link length has cancelled.

**Numbers.** At $\theta = 15^\circ$, $F = 4.0/\tan 15^\circ = 14.9\ \text{kN}$. At $\theta = 60^\circ$, $F = 4.0/\tan 60^\circ = 2.31\ \text{kN}$.

**Check by ordinary statics.** At the top pin, two links each carry a compressive force $C$, and $2C\sin\theta = W$. At a side pin, the two links each push outwards with $C\cos\theta$, so $F = 2C\cos\theta = W\cos\theta/\sin\theta$. The same result, with more work.

The jack is hardest to turn when it is nearly flat, exactly when you start lifting. The screw tension is then almost four times the load, and the links carry $C = W/(2\sin 15^\circ) = 7.73\ \text{kN}$ each. A designer sizes the screw and pins for the lowest position, not the highest.

### Where rigid-body statics stops

Two limits are worth knowing now.

**Indeterminate structures.** A four-legged table has four unknown leg forces but only three useful equations (vertical force and two moments). Statics cannot share the load between the legs. The answer depends on how stiff the legs and floor are, which is why a table on an uneven floor rocks on two legs. To solve such problems you add **compatibility** equations describing how the parts deform together. That is the subject of [[mechanical/solid-mechanics]].

**Friction is a model.** The Coulomb law is an empirical fit. Real coefficients vary with surface finish, contamination, temperature and sliding speed, often by a factor of two. In design you assume a low value when friction is helping you (brakes, belts, clamps, ladders) and a high value when it is working against you (screws you must turn, mechanisms that must release).

## Explore it

```lab
title: Will the ladder slip?
intro: A 4 m, 12 kg ladder leans on a smooth wall. Move the climber up the ladder and watch the friction the floor must supply.
var x = 0.5 | 0..1 step 0.01 | Climber's position, as a fraction of the ladder length |
var theta = 65 | 30..85 step 1 | Ladder angle to the floor | °
var mu = 0.4 | 0.1..1 step 0.01 | Floor friction coefficient |
var m = 75 | 20..120 step 1 | Climber's mass | kg
const mL = 12
const g = 9.81
out Nw = (mL/2 + m*x)*g/tan(rad(theta)) | Friction needed (equals the wall force) | N
out Fmax = mu*(mL + m)*g | Friction available | N
out SF = Fmax/Nw | Margin: available divided by needed |
out xmax = (mu*(mL + m)*tan(rad(theta)) - mL/2)/m | Highest safe position, as a fraction |
plot Nw vs x | Friction needed against the climber's position
line Fl = mu*(mL + m)*9.81 | Friction available
try: Before you move anything, predict whether the ladder is more likely to slip when the climber is near the bottom or near the top. Find the position where the curve crosses the line. Then make the climber heavier. Does a heavier climber slip sooner? Take moments about the foot of the ladder to explain why the climber's mass matters much less than the angle.
```

## Formulas to know

- $\sum F_x = 0,\quad \sum F_y = 0,\quad \sum M_O = 0$ :: equilibrium of a rigid body in a plane: three equations, three unknowns
- $\sum \mathbf{F} = \mathbf{0},\quad \sum \mathbf{r}\times\mathbf{F} = \mathbf{0}$ :: equilibrium in three dimensions: six scalar equations
- $M_O = xF_y - yF_x = Fd$ :: moment of a force about a point, anticlockwise positive
- $R = \int w\,dx,\quad \bar{x} = \dfrac{1}{R}\int x\,w\,dx$ :: resultant of a distributed load and where it acts
- $F \le \mu_s N,\quad \tan\phi_s = \mu_s$ :: the limit of static friction, and the angle of friction
- $P = W[\tan\phi + \tan(\alpha + \phi)]$ :: force to drive a wedge of angle $\alpha$ under a load $W$ with friction on both faces
- $M = Wr\tan(\alpha + \phi)$ :: torque to raise a load with a square-threaded screw of lead angle $\alpha$
- $\dfrac{T_1}{T_2} = e^{\mu\beta}$ :: capstan equation: tension ratio for a rope or belt about to slip, wrap angle in radians
- $M = (T_1 - T_2)\,r$ :: torque carried by a belt on a pulley of radius $r$
- $\delta U = \sum \mathbf{F}_i\cdot\delta\mathbf{r}_i = 0$ :: principle of virtual work for an ideal machine in equilibrium

## Watch out

- Friction equals $\mu_s N$ only when slip is about to happen. Otherwise find it from equilibrium and check it against the limit.
- The normal force is not always equal to the weight. On a slope, with an inclined push, or with a wedge, find $N$ from the equations.
- Pin forces between members of a frame are internal to the whole frame. Leave them off the whole-body diagram, and show them equal and opposite when you separate the members.
- The force in a member acts along the member only if it is a two-force member. A beam or bracket with a load part-way along it bends, and its pin forces are not along its axis.
- The wrap angle in the capstan equation is in radians, and the equation gives the ratio at the point of slipping, not the actual tensions in a belt running below its limit.
- A distributed load may be replaced by its resultant for finding reactions only. Never do it before cutting a member to find internal forces.
- Check for tipping as well as sliding. A tall body pushed high up will tip at a smaller force than the one needed to slide it.

## Check yourself

1. [mcq] How many independent equilibrium equations can be written for one rigid body loaded in a plane?
   - ( ) Two
   - (x) Three
   - ( ) Four
   - ( ) Six
   > Two force equations and one moment equation. Extra moment equations about other points are not independent of these three. Six is the number for a body in three dimensions.
2. [mcq] A curved link is pinned at each end, carries no other load and has negligible weight. The force it carries acts
   - ( ) along the curve of the link
   - ( ) perpendicular to the link at each pin
   - (x) along the straight line joining the two pins
   - ( ) in a direction that cannot be known without more information
   > It is a two-force member. Two forces can balance only if they are equal, opposite and share a line of action, and that line must pass through both pins, whatever the shape of the member.
3. [mcq] A beam rests on a roller on a horizontal floor. The reaction from the roller is
   - ( ) a force in any direction
   - (x) a single force perpendicular to the floor
   - ( ) a force along the floor
   - ( ) a force and a couple
   > A roller prevents motion into the surface only, so it supplies one force normal to the surface.
4. [mcq] A 10 kg box rests on a ramp inclined at $15^\circ$. The coefficient of static friction is 0.5. The friction force on the box is closest to
   - ( ) 47 N
   - (x) 25 N
   - ( ) 49 N
   - ( ) 0 N
   > The box is in equilibrium, so friction equals the downslope component of weight: $10 \times 9.81 \times \sin 15^\circ = 25.4\ \text{N}$. The limit $\mu_s N = 0.5 \times 98.1\cos 15^\circ = 47.4\ \text{N}$ is not reached.
5. [mcq] A horizontal beam has a pin support at each end and carries inclined loads. The structure is
   - ( ) statically determinate
   - (x) statically indeterminate, because there are four unknown reactions and three equations
   - ( ) improperly constrained and free to move
   - ( ) a two-force member
   > Each pin gives two unknowns. The vertical reactions can be found from moments, but statics cannot split the horizontal load between the two pins.
6. [mcq] A rope wrapped one full turn round a post gives a tension ratio of 6 at the point of slipping. With two full turns the ratio is
   - ( ) 12
   - ( ) 8
   - (x) 36
   - ( ) 6
   > $T_1/T_2 = e^{\mu\beta}$. Doubling $\beta$ squares the ratio: $6^2 = 36$.
7. [mcq] A couple of 20 N·m acts on a bracket. Its moment about a point 0.5 m away from the bracket is
   - ( ) 10 N·m
   - ( ) 40 N·m
   - (x) 20 N·m
   - ( ) impossible to state without knowing where the forces act
   > A couple is a free vector. Its moment is the same about every point.
8. [num] A force $\mathbf{F} = (120\mathbf{i} + 50\mathbf{j})\ \text{N}$ acts at the point $(0.30, 0.40)\ \text{m}$. Find its moment about the origin in N·m, taking anticlockwise as positive.
   = -33 ± 0.3 N·m | calc: 0.3*50-0.4*120
   > $M_O = xF_y - yF_x = 0.30(50) - 0.40(120) = 15 - 48 = -33\ \text{N m}$. The negative sign means clockwise.
9. [num] A 6 m beam has a pin at its left end and a roller at its right end. A 9 kN downward load acts 2 m from the left end. Find the roller reaction in kN.
   = 3 ± 0.03 kN | calc: 9*2/6
   > Moments about the pin: $6R = 9 \times 2$, so $R = 3\ \text{kN}$. The pin carries the other 6 kN.
10. [num] A cantilever 4 m long is built into a wall and carries a uniform load of 2 kN/m along its whole length. Find the magnitude of the fixing moment at the wall in kN·m.
   = 16 ± 0.2 kN·m | calc: 2*4*4/2
   > The resultant is $2 \times 4 = 8\ \text{kN}$ acting at mid-length, 2 m from the wall. The wall must supply a moment of $8 \times 2 = 16\ \text{kN m}$.
11. [num] The coefficient of static friction between a box and a plank is 0.40. Find the steepest angle of the plank, in degrees, at which the box stays at rest.
   = 21.8 ± 0.2 ° | calc: deg(atan(0.4))
   > Slip is impending when $\tan\theta = \mu_s$, so $\theta = \arctan 0.40 = 21.8^\circ$.
12. [num] A light horizontal boom 2 m long is pinned to a wall. A cable runs from its tip back to the wall, making $35^\circ$ with the boom. A 500 N load hangs from the tip. Find the cable tension in newtons.
   = 872 ± 5 N | calc: 500/sin(rad(35))
   > Moments about the wall pin: $T\sin 35^\circ \times 2 = 500 \times 2$, so $T = 500/\sin 35^\circ = 872\ \text{N}$.
13. [num] A hand squeezes a pair of pliers with 80 N on each handle, 140 mm from the pivot. The jaws grip a wire 30 mm from the pivot. Find the gripping force on the wire in newtons.
   = 373 ± 3 N | calc: 80*140/30
   > Moments about the pivot for one handle: $80 \times 140 = F \times 30$, so $F = 373\ \text{N}$. The mechanical advantage is $140/30 = 4.67$.
14. [num] A belt wraps $180^\circ$ round a pulley with $\mu = 0.25$. The slack-side tension is 200 N. Find the largest tight-side tension, in newtons, before the belt slips.
   = 439 ± 3 N | calc: 200*exp(0.25*pi)
   > $T_1 = T_2 e^{\mu\beta} = 200\,e^{0.25\pi} = 200 \times 2.193 = 439\ \text{N}$.
15. [num] A horizontal rectangular platform, 1.2 m by 0.8 m, hangs from three vertical cables attached at $A(0, 0)$, $B(1.2, 0)$ and $C(0.6, 0.8)$, in metres. Its weight of 300 N acts at its centre $(0.6, 0.4)$, and a 100 N toolbox sits at $(0.9, 0.2)$. Find the tension in cable $B$ in newtons.
   = 137.5 ± 1.5 N | calc: (300*0.6+100*0.9-(300*0.4+100*0.2)/0.8*0.6)/1.2
   > Moments about the line $AB$ (the $x$ axis): $0.8T_C = 300(0.4) + 100(0.2)$, so $T_C = 175\ \text{N}$. Moments about the $y$ axis through $A$: $1.2T_B + 0.6T_C = 300(0.6) + 100(0.9) = 270$, so $T_B = (270 - 105)/1.2 = 137.5\ \text{N}$. Then $T_A = 400 - 175 - 137.5 = 87.5\ \text{N}$.
16. [num] A uniform ladder leans against a smooth wall on a rough floor with $\mu_s = 0.40$. Nobody is on it. Find the smallest angle to the floor, in degrees, at which it will stay in place.
   = 51.3 ± 0.4 ° | calc: deg(atan(1/(2*0.4)))
   > Moments about the foot: the wall force is $N_w = \dfrac{mg}{2\tan\theta}$. The floor must supply friction equal to $N_w$, and its limit is $\mu_s mg$. So $\dfrac{1}{2\tan\theta} = \mu_s$, giving $\tan\theta = \dfrac{1}{2\mu_s} = 1.25$ and $\theta = 51.3^\circ$.
17. [num] A crate 0.80 m wide with its centre of mass at its centre stands on a floor with $\mu_s = 0.50$. Find the greatest height, in metres, at which a horizontal push will make it slide and not tip.
   = 0.8 ± 0.01 m | calc: 0.8/(2*0.5)
   > Sliding needs $P = \mu_s mg$. Tipping about the far edge needs $Ph = mg(b/2)$. They are equal when $h = b/(2\mu_s) = 0.80/1.0 = 0.80\ \text{m}$.
18. [num] A horizontal beam $ABC$ is 3 m long. It is pinned to a wall at $A$ and carries 4 kN downwards at its free end $C$. A strut $BD$ supports it: $B$ is on the beam 2 m from $A$, and $D$ is pinned to the wall 1.5 m directly below $A$. Ignore the weights of the members. Find the magnitude of the force on the pin at $A$ in kN.
   = 8.25 ± 0.08 kN | calc: sqrt((4*3/(2*0.6)*0.8)^2 + (4-4*3/(2*0.6)*0.6)^2)
   > $BD$ is a two-force member at $\arctan(1.5/2) = 36.87^\circ$ to the beam, so $\sin = 0.6$ and $\cos = 0.8$. Moments about $A$ for the beam: $F_{BD}(0.6)(2) = 4(3)$, so $F_{BD} = 10\ \text{kN}$ (compression, pushing up and away from the wall on the beam). Then $A_x = -10(0.8) = -8\ \text{kN}$ and $A_y = 4 - 10(0.6) = -2\ \text{kN}$. The magnitude is $\sqrt{8^2 + 2^2} = 8.25\ \text{kN}$. The pin at $A$ pulls the beam towards the wall and holds it down.
19. [num] A block carrying a load of 10 kN is raised by driving a $6^\circ$ wedge horizontally beneath it. The block is held sideways by a smooth guide, and $\mu = 0.20$ on both faces of the wedge. Find the driving force in kN.
   = 5.12 ± 0.05 kN | calc: 10*(0.2 + tan(rad(6) + atan(0.2)))
   > $\phi = \arctan 0.20 = 11.31^\circ$. $P = W[\tan\phi + \tan(\alpha + \phi)] = 10\,(0.200 + \tan 17.31^\circ) = 10\,(0.200 + 0.312) = 5.12\ \text{kN}$.
20. [num] A flat belt drives a 150 mm diameter pulley at 1200 rev/min. The wrap angle is $170^\circ$, $\mu = 0.35$ and the largest safe belt tension is 800 N. Find the greatest power, in watts, that can be transmitted without slip.
   = 4870 ± 50 W | calc: (800 - 800/exp(0.35*rad(170)))*pi*0.15*1200/60
   > $\beta = 2.967\ \text{rad}$ and $e^{\mu\beta} = e^{1.038} = 2.825$, so $T_2 = 800/2.825 = 283.2\ \text{N}$. Belt speed is $v = \pi \times 0.15 \times 1200/60 = 9.42\ \text{m/s}$. Power is $(T_1 - T_2)v = 516.8 \times 9.42 = 4870\ \text{W}$.
21. [num] A uniform 4 m ladder of mass 10 kg leans at $65^\circ$ to a rough floor ($\mu_s = 0.30$) against a smooth wall. A 75 kg person climbs it slowly. Find the distance along the ladder, in metres, that the person reaches when the ladder is about to slip.
   = 2.65 ± 0.03 m | calc: (0.3*85*tan(rad(65)) - 5)/75*4
   > Let the person be a fraction $x$ of the way up. Moments about the foot give the wall force: $N_w L\sin\theta = (m_L g\,\tfrac{L}{2} + m g\,xL)\cos\theta$, so $N_w = (m_L/2 + mx)g/\tan\theta$. Horizontal equilibrium makes the floor friction equal to $N_w$, and its limit is $\mu_s(m_L + m)g$. Setting them equal: $5 + 75x = 0.30 \times 85 \times \tan 65^\circ = 54.69$, so $x = 0.662$ and the distance is $0.662 \times 4 = 2.65\ \text{m}$.
22. [num] A sailor can pull on a rope with 120 N and must hold a load of 20 kN using a capstan with $\mu = 0.35$. Find the least number of turns of rope needed (give a decimal answer, not rounded up).
   = 2.33 ± 0.03 turns | calc: ln(20000/120)/(2*pi*0.35)
   > $\beta = \dfrac{1}{\mu}\ln\dfrac{T_1}{T_2} = \dfrac{\ln 166.7}{0.35} = 14.62\ \text{rad}$, which is $14.62/2\pi = 2.33$ turns. In practice the sailor takes three full turns.
23. [open] Starting from the equilibrium of a small element of rope on a drum, derive the capstan equation $T_1/T_2 = e^{\mu\beta}$. State each approximation you make.
   > Mark scheme: element subtending $d\theta$ with tensions $T$ and $T + dT$, normal force $dN$ and friction $\mu\,dN$ opposing impending slip. Radial balance gives $dN = (2T + dT)\sin(d\theta/2) \approx T\,d\theta$, using the small-angle approximation and dropping the second-order term. Tangential balance with $\cos(d\theta/2) \approx 1$ gives $dT = \mu\,dN = \mu T\,d\theta$. Separate and integrate from $T_2$ to $T_1$ over the angle $\beta$ to get $\ln(T_1/T_2) = \mu\beta$. Notes that $\beta$ is in radians, that the radius cancels, and that the result holds only at impending slip.
24. [open] A four-legged table stands on a rigid floor with a heavy box placed off-centre on it. Explain why statics alone cannot give the force in each leg, what extra information is needed, and why a three-legged stool has no such difficulty.
   > Mark scheme: for parallel vertical forces there are only three independent equations (sum of vertical forces, and moments about two horizontal axes). Four legs give four unknowns, so the problem is statically indeterminate to the first degree. The extra equation comes from compatibility of deformation: the table top is nearly rigid, so the four leg shortenings must lie in a plane, and each leg force is its stiffness times its shortening. Real tables on uneven floors rock because one leg carries nothing. Three legs give three unknowns and three equations, so the stool is determinate and always sits firmly.
25. [open] A scissor jack has four equal links at angle $\theta$ to the horizontal and a horizontal screw joining the side pins. Use the principle of virtual work to show that the screw tension is $F = W/\tan\theta$, and explain what this means for the design of the screw and for the person turning the handle.
   > Mark scheme: writes $h = 2L\sin\theta$ and $w = 2L\cos\theta$, differentiates to get $\delta h = 2L\cos\theta\,\delta\theta$ and $\delta w = -2L\sin\theta\,\delta\theta$. Work of the weight is $-W\,\delta h$, work of the screw tension is $-F\,\delta w$, total set to zero, giving $F = W\cot\theta$. Notes that reactions and pin forces do no work so they never appear. Interprets: $F$ is largest when the jack is nearly flat, so the screw, nut and pins must be sized for the lowest position, and the handle torque is greatest at the start of the lift. A full answer may add that thread friction increases the torque further and makes the screw self-locking.

## Key terms

- **Rigid body**: an idealised body whose shape does not change under load, so that only the lines of action of forces matter.
- **Free-body diagram**: a drawing of one isolated body showing every external force and couple that acts on it.
- **Moment**: the turning effect of a force about a point, $\mathbf{r}\times\mathbf{F}$, with magnitude force times perpendicular distance.
- **Couple**: two equal, opposite, parallel forces; it has no resultant force and the same moment about every point.
- **Reaction**: the force or couple that a support exerts on a body to prevent a motion.
- **Statically determinate**: having exactly as many unknown reactions as independent equilibrium equations, so statics alone gives the answer.
- **Two-force member**: a member loaded at only two points, whose forces must be equal, opposite and along the line joining those points.
- **Frame**: a stationary structure containing at least one member that carries forces at three or more points.
- **Mechanical advantage**: the ratio of the output force of a machine to its input force.
- **Coefficient of static friction**: the ratio $\mu_s$ of the largest possible friction force to the normal force before sliding begins.
- **Angle of friction**: the angle $\phi$ between the total contact reaction and the normal at the point of slipping, with $\tan\phi = \mu$.
- **Self-locking**: describes a wedge or screw that friction holds in place under load when the driving force is removed.
- **Capstan equation**: $T_1/T_2 = e^{\mu\beta}$, the largest tension ratio a wrapped rope or belt can support without slipping.
- **Virtual work**: the work done by forces in an imagined small displacement; it is zero in total for a body in equilibrium.
