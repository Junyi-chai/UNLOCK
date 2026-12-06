---
id: kinematics
title: Robot kinematics: frames, arms and wheels
stage: Sensing and motion
minutes: 85
summary: Use frames and rotation matrices to find where a robot arm's tip is, solve for the joint angles that put it where you want, relate joint speeds and torques with the Jacobian, and track a wheeled robot by odometry.
real: How a robot arm works out the joint angles to reach a point
keywords: kinematics, forward kinematics, inverse kinematics, ik, frame, coordinate frame, rotation matrix, transform, joint angle, link, workspace, reach, elbow up, elbow down, jacobian, singularity, joint torque, differential drive, wheel speed, turning radius, odometry, encoder, dead reckoning, pose, heading, my arm misses the target, how do i work out the servo angles, my arm cannot reach, robot does not drive straight, my robot veers, robot loses track of its position, plotter draws wrong shape, how far has my robot moved
builds: robot arm, cnc plotter, drawing robot, line follower, rover, robot vacuum, self-balancing robot, pick and place machine, pan-tilt camera, hexapod leg, robot lawnmower, drone
prereq: none
---

## First look

You want the gripper of a robot arm at a point on the table. The arm does not understand points on tables. It understands joint angles: the numbers you send to its motors. Somewhere, something has to turn "put the tip at $x = 0.35\ \text{m}$, $y = 0.20\ \text{m}$" into "shoulder to $68°$, elbow to $-86°$". A wheeled robot has the same problem in another form: it can measure only how far each wheel has turned, and it needs to know where it is in the room.

Kinematics is the geometry of motion: how the positions and speeds of a machine's parts are related, without asking what forces cause them. In this lesson you will describe positions in different frames, build and use rotation matrices, solve the forward and inverse kinematics of a two-link arm, use the Jacobian to relate joint speeds to tip speed and tip forces to joint torques, and derive the motion and odometry of a differential-drive robot. Matrices are introduced from the beginning; you need only the vectors and trigonometry of [[foundations/vectors]].

## Frames and rotation matrices

A **frame** is a set of axes with an origin, fixed to something. The **world frame** is fixed to the room or the table. A **body frame** is fixed to the robot and moves with it. The same point has different coordinates in different frames, and most mistakes in robotics come from mixing them up. A sensor reports what it sees in its own frame. A map is drawn in the world frame. Kinematics is the bookkeeping that connects them.

Work in two dimensions first. Let a body frame be rotated anticlockwise by an angle $\theta$ relative to the world frame, with the two origins at the same place. The body's $x$ axis, seen from the world, is the unit vector $(\cos\theta,\ \sin\theta)$. The body's $y$ axis, a quarter turn further round, is $(-\sin\theta,\ \cos\theta)$.

A point with body coordinates $(p_x, p_y)$ lies $p_x$ along the body $x$ axis and $p_y$ along the body $y$ axis. In world coordinates it is therefore

$$p_x\begin{pmatrix}\cos\theta\\ \sin\theta\end{pmatrix} + p_y\begin{pmatrix}-\sin\theta\\ \cos\theta\end{pmatrix} = \begin{pmatrix} p_x\cos\theta - p_y\sin\theta \\ p_x\sin\theta + p_y\cos\theta \end{pmatrix}$$

### Matrices in five lines

That calculation is so common that it has its own notation. A **matrix** is a rectangular table of numbers. A 2 by 2 matrix multiplies a vector by this rule, row by row:

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{pmatrix} p_x \\ p_y \end{pmatrix} = \begin{pmatrix} a\,p_x + b\,p_y \\ c\,p_x + d\,p_y \end{pmatrix}$$

So the change of coordinates above is multiplication by the **rotation matrix**

$$\mathbf R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}, \qquad \mathbf p_{world} = \mathbf R(\theta)\,\mathbf p_{body}$$

Its columns are the body axes written in world coordinates. That is the easiest way to remember it, and to check it. Three more facts about 2 by 2 matrices are all this lesson needs.

- **Product.** Applying matrix $\mathbf B$ and then matrix $\mathbf A$ is the same as applying the single matrix $\mathbf{AB}$, found by letting $\mathbf A$ multiply each column of $\mathbf B$. For rotations, $\mathbf R(\alpha)\mathbf R(\beta) = \mathbf R(\alpha + \beta)$: turning by $\beta$ and then by $\alpha$ is turning by the sum.
- **Transpose.** $\mathbf A^{T}$ is $\mathbf A$ with its rows and columns swapped.
- **Determinant and inverse.** The determinant of the matrix above is $ad - bc$. If it is not zero, the matrix has an inverse that undoes it:

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

For a rotation matrix the determinant is $\cos^2\theta + \sin^2\theta = 1$, and the inverse is simply the transpose, $\mathbf R(\theta)^{-1} = \mathbf R(\theta)^{T} = \mathbf R(-\theta)$. To go from world coordinates back to body coordinates, multiply by the transpose.

### Rotation and translation together

Usually the body frame's origin is somewhere else too, at a position $\mathbf d$ in the world. Then

$$\mathbf p_{world} = \mathbf R(\theta)\,\mathbf p_{body} + \mathbf d$$

Rotate first, then shift. The pair $(\mathbf d, \theta)$, where the body is and which way it faces, is called its **pose**.

### Worked example: where is the obstacle?

A rover is at $(2.0,\ 1.0)\ \text{m}$ in the world frame with heading $30°$ (the angle of its forward axis from the world $x$ axis). Its range sensor reports an obstacle at $(1.5,\ 0.4)\ \text{m}$ in the rover's own frame: 1.5 m ahead and 0.4 m to the left. Where is the obstacle in the world?

Rotate the body coordinates by $30°$, using $\cos 30° = 0.866$ and $\sin 30° = 0.5$:

$$\mathbf R\,\mathbf p_{body} = \begin{pmatrix} 1.5 \times 0.866 - 0.4 \times 0.5 \\ 1.5 \times 0.5 + 0.4 \times 0.866 \end{pmatrix} = \begin{pmatrix} 1.099 \\ 1.096 \end{pmatrix}$$

Add the rover's position: $\mathbf p_{world} = (2.0 + 1.099,\ 1.0 + 1.096) = (3.10,\ 2.10)\ \text{m}$.

Check with a sketch: the obstacle is mostly ahead of a rover that points up and to the right, so both world coordinates should be larger than the rover's own. They are.

## Forward kinematics of an arm

A robot arm is a chain of rigid **links** connected by **joints**. Each joint that can move independently is one **degree of freedom**. **Forward kinematics** answers the question: given the joint angles, where is the tip?

Take the simplest useful arm: two links in a plane, of lengths $l_1$ and $l_2$. The shoulder joint is at the origin. $\theta_1$ is the angle of link 1 from the world $x$ axis. $\theta_2$ is the angle of link 2 measured *from the direction of link 1*, because that is the angle the elbow motor actually sets.

Link 1 ends at the elbow, at $(l_1\cos\theta_1,\ l_1\sin\theta_1)$. Link 2 points in the direction $\theta_1 + \theta_2$ from the world $x$ axis, by the rule that rotations add. So the tip is at

$$x = l_1\cos\theta_1 + l_2\cos(\theta_1 + \theta_2)$$

$$y = l_1\sin\theta_1 + l_2\sin(\theta_1 + \theta_2)$$

This is frame bookkeeping in disguise: the tip is at $(l_2, 0)$ in a frame fixed to link 2, that frame is rotated by $\theta_2$ and shifted by $l_1$ relative to link 1's frame, which is rotated by $\theta_1$ relative to the world. For longer chains the pattern continues. A third link of length $l_3$ adds $l_3\cos(\theta_1 + \theta_2 + \theta_3)$ and $l_3\sin(\theta_1 + \theta_2 + \theta_3)$, and the tool then points in the direction $\theta_1 + \theta_2 + \theta_3$.

```figure
caption: A two-link planar arm at $\theta_1 = 40°$, $\theta_2 = 35°$. The elbow angle is measured from the line of link 1, so link 2 points at $\theta_1 + \theta_2 = 75°$ from the x axis.
<svg viewBox="0 0 720 390">
  <defs>
    <marker id="ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <line x1="160" y1="340" x2="640" y2="340" stroke="#a9bfb2" stroke-width="2" marker-end="url(#ax)"/>
  <line x1="160" y1="340" x2="160" y2="40" stroke="#a9bfb2" stroke-width="2" marker-end="url(#ax)"/>
  <line x1="336.7" y1="79.4" x2="336.7" y2="340" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="336.7" y1="79.4" x2="160" y2="79.4" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <line x1="297.9" y1="224.3" x2="365.3" y2="167.7" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="7 6"/>
  <path d="M214 340 A54 54 0 0 0 201.4 305.3" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <path d="M331.6 196 A44 44 0 0 0 309.3 181.8" fill="none" stroke="#f0a173" stroke-width="2.5"/>
  <line x1="160" y1="340" x2="297.9" y2="224.3" stroke="#eef3e2" stroke-width="5" stroke-linecap="round"/>
  <line x1="297.9" y1="224.3" x2="336.7" y2="79.4" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <circle cx="160" cy="340" r="9" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="297.9" cy="224.3" r="9" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="336.7" cy="79.4" r="7" fill="#e4eeb2"/>
  <text x="226" y="326" fill="#f0a173" font-size="16" font-weight="600">θ₁</text>
  <text x="319" y="170" fill="#f0a173" font-size="16" font-weight="600">θ₂</text>
  <text x="246" y="298" fill="#eef3e2" font-size="16" font-weight="600">l₁</text>
  <text x="286" y="150" fill="#e4eeb2" font-size="16" font-weight="600">l₂</text>
  <text x="350" y="76" fill="#e4eeb2" font-size="16" font-weight="600">Tip (x, y)</text>
  <text x="142" y="368" fill="#a9bfb2" font-size="14" text-anchor="end">Shoulder</text>
  <text x="258" y="216" fill="#a9bfb2" font-size="14" text-anchor="end">Elbow</text>
  <text x="336.7" y="362" fill="#a9bfb2" font-size="15" text-anchor="middle">x</text>
  <text x="142" y="84" fill="#a9bfb2" font-size="15" text-anchor="middle">y</text>
  <text x="430" y="150" fill="#eef3e2" font-size="15">x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂)</text>
  <text x="430" y="180" fill="#eef3e2" font-size="15">y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂)</text>
  <text x="430" y="226" fill="#a9bfb2" font-size="14">The elbow angle is measured</text>
  <text x="430" y="246" fill="#a9bfb2" font-size="14">from the line of link 1 (dashed).</text>
</svg>
```

The set of points the tip can reach is the **workspace**. With no limits on the joints, the tip of a two-link arm can be anywhere between a distance $l_1 + l_2$ from the shoulder (arm straight) and $|l_1 - l_2|$ (arm folded back). The workspace is a ring.

### Worked example: forward kinematics

An arm has $l_1 = 0.30\ \text{m}$ and $l_2 = 0.25\ \text{m}$. Find the tip position for $\theta_1 = 40°$, $\theta_2 = 35°$.

Elbow: $(0.30\cos 40°,\ 0.30\sin 40°) = (0.230,\ 0.193)\ \text{m}$.

Link 2 points at $40° + 35° = 75°$:

$$x = 0.230 + 0.25\cos 75° = 0.230 + 0.065 = 0.295\ \text{m}$$

$$y = 0.193 + 0.25\sin 75° = 0.193 + 0.241 = 0.434\ \text{m}$$

The tip is $\sqrt{0.295^2 + 0.434^2} = 0.525\ \text{m}$ from the shoulder, a little less than the full reach of 0.55 m, as expected for an arm that is nearly straight.

> [!real] The arm that assembles electronics
> The SCARA robot, developed in Japan in the late 1970s by Hiroshi Makino's group at Yamanashi University, is the two-link planar arm of this lesson with a vertical slide at its tip. Its two rotary joints have vertical axes, so the arm is stiff vertically and free to move horizontally, which is exactly what is needed to press components straight down into a circuit board. Its controller solves the two-link kinematics you are about to derive, over and over as the arm moves.

## Inverse kinematics

**Inverse kinematics** asks the practical question: given where the tip should be, what joint angles put it there? It is harder than forward kinematics, because the equations are nonlinear, there may be several answers, and there may be none.

For the two-link arm there is a neat solution. Let the target be $(x, y)$, at distance $r = \sqrt{x^2 + y^2}$ from the shoulder.

**The elbow angle.** Square the two forward-kinematics equations and add them. Using $\cos^2 + \sin^2 = 1$ and $\cos A\cos B + \sin A\sin B = \cos(A - B)$:

$$x^2 + y^2 = l_1^2 + l_2^2 + 2\,l_1 l_2\cos\theta_2$$

This is the cosine rule for the triangle formed by the two links and the line from shoulder to tip. It contains only $\theta_2$:

$$\cos\theta_2 = \frac{x^2 + y^2 - l_1^2 - l_2^2}{2\,l_1 l_2}$$

**The shoulder angle.** The line from the shoulder to the tip is at angle $\operatorname{atan2}(y, x)$ from the $x$ axis. Link 1 lies off that line by the angle $\beta$ of the triangle at the shoulder. Seen from link 1's frame the tip is at $(l_1 + l_2\cos\theta_2,\ l_2\sin\theta_2)$, so $\beta = \operatorname{atan2}(l_2\sin\theta_2,\ l_1 + l_2\cos\theta_2)$ and

$$\theta_1 = \operatorname{atan2}(y,\ x) - \operatorname{atan2}(l_2\sin\theta_2,\ l_1 + l_2\cos\theta_2)$$

The function $\operatorname{atan2}(p, q)$ gives the angle whose tangent is $p/q$ in the correct quadrant. Three cases arise from the value of $\cos\theta_2$.

- **Between −1 and 1:** there are two solutions, $\theta_2 = +\cos^{-1}(\ldots)$ and $\theta_2 = -\cos^{-1}(\ldots)$, each with its own $\theta_1$. They are mirror images in the line from shoulder to tip, called **elbow-down** and **elbow-up**. The controller must choose, usually the one nearer the present pose or the one that avoids an obstacle.
- **Exactly 1 or −1:** the target is on the edge of the workspace. The arm is fully straight or fully folded and there is one solution.
- **Outside that range:** the target is out of reach. Code must test for this, or the inverse cosine will fail.

```figure
caption: Two sets of joint angles put the tip of the same arm on the same target. The elbow-up and elbow-down solutions are mirror images in the line from shoulder to target.
<svg viewBox="0 0 720 420">
  <path d="M478.4 394.1 A275 275 0 0 0 82.5 61.8" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="220" y1="300" x2="560" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="220" y1="300" x2="220" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="220" y1="300" x2="395" y2="200" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="7 6"/>
  <line x1="220" y1="300" x2="276.3" y2="160.9" stroke="#eef3e2" stroke-width="5" stroke-linecap="round"/>
  <line x1="276.3" y1="160.9" x2="395" y2="200" stroke="#eef3e2" stroke-width="5" stroke-linecap="round"/>
  <line x1="220" y1="300" x2="368.4" y2="322.1" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <line x1="368.4" y1="322.1" x2="395" y2="200" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <circle cx="276.3" cy="160.9" r="8" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="368.4" cy="322.1" r="8" fill="#2f6b54" stroke="#e4eeb2" stroke-width="2.5"/>
  <circle cx="220" cy="300" r="9" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="395" cy="200" r="8" fill="#f0a173"/>
  <text x="292" y="118" fill="#eef3e2" font-size="15" font-weight="600">Elbow up</text>
  <text x="292" y="138" fill="#eef3e2" font-size="14">θ₁ = 68°, θ₂ = −86°</text>
  <text x="252" y="352" fill="#e4eeb2" font-size="15" font-weight="600">Elbow down</text>
  <text x="252" y="372" fill="#e4eeb2" font-size="14">θ₁ = −8°, θ₂ = +86°</text>
  <text x="410" y="196" fill="#f0a173" font-size="15" font-weight="600">Target (0.35, 0.20) m</text>
  <text x="440" y="100" fill="#a9bfb2" font-size="14">Edge of reach: r = l₁ + l₂</text>
  <text x="204" y="322" fill="#a9bfb2" font-size="14" text-anchor="end">Shoulder</text>
  <text x="560" y="322" fill="#a9bfb2" font-size="15" text-anchor="end">x</text>
  <text x="204" y="50" fill="#a9bfb2" font-size="15" text-anchor="end">y</text>
</svg>
```

### Worked example: inverse kinematics

The same arm ($l_1 = 0.30\ \text{m}$, $l_2 = 0.25\ \text{m}$) must reach $(0.35,\ 0.20)\ \text{m}$. Find both solutions and check one.

$r^2 = 0.35^2 + 0.20^2 = 0.1625\ \text{m}^2$, so $r = 0.403\ \text{m}$, which is between 0.05 m and 0.55 m. The target is reachable.

$$\cos\theta_2 = \frac{0.1625 - 0.09 - 0.0625}{2 \times 0.30 \times 0.25} = \frac{0.0100}{0.150} = 0.0667 \quad\Rightarrow\quad \theta_2 = \pm 86.2°$$

The direction to the target is $\operatorname{atan2}(0.20,\ 0.35) = 29.7°$.

*Elbow down* ($\theta_2 = +86.2°$): $\beta = \operatorname{atan2}(0.25\sin 86.2°,\ 0.30 + 0.25\cos 86.2°) = \operatorname{atan2}(0.2494,\ 0.3167) = 38.2°$, so $\theta_1 = 29.7° - 38.2° = -8.5°$.

*Elbow up* ($\theta_2 = -86.2°$): $\beta = -38.2°$, so $\theta_1 = 29.7° + 38.2° = 68.0°$.

Check the elbow-up solution with forward kinematics. Link 2 points at $68.0° - 86.2° = -18.2°$:

$$x = 0.30\cos 68.0° + 0.25\cos(-18.2°) = 0.1125 + 0.2375 = 0.350\ \text{m}$$

$$y = 0.30\sin 68.0° + 0.25\sin(-18.2°) = 0.2781 - 0.0781 = 0.200\ \text{m}$$

Always run the forward kinematics on an inverse-kinematics answer. It takes two lines and catches sign errors before the arm does.

> [!watch] Servo angles are not model angles
> A hobby servo commanded to "90°" is at the middle of its travel, wherever you happened to bolt the horn on. Your model's $\theta = 0$ is along the $x$ axis or along the previous link. Every joint needs an offset and a direction sign between the model angle and the command, found by calibration. An arm that "misses by the same amount everywhere" usually has a wrong offset; one that is right in the middle and wrong at the edges has a wrong link length or scale.

## Velocities and the Jacobian

Positions are not enough. To draw a straight line at constant speed, the controller must know how fast to turn each joint. Differentiate the forward kinematics with respect to time, using the chain rule. Write $s_1 = \sin\theta_1$, $c_{12} = \cos(\theta_1 + \theta_2)$ and so on:

$$\dot x = -l_1 s_1\,\dot\theta_1 - l_2 s_{12}\,(\dot\theta_1 + \dot\theta_2)$$

$$\dot y = \phantom{-}l_1 c_1\,\dot\theta_1 + l_2 c_{12}\,(\dot\theta_1 + \dot\theta_2)$$

Collect the terms in each joint rate. In matrix form:

$$\begin{pmatrix}\dot x \\ \dot y\end{pmatrix} = \underbrace{\begin{bmatrix} -l_1 s_1 - l_2 s_{12} & -l_2 s_{12} \\ l_1 c_1 + l_2 c_{12} & l_2 c_{12} \end{bmatrix}}_{\mathbf J}\begin{pmatrix}\dot\theta_1 \\ \dot\theta_2\end{pmatrix}$$

The matrix $\mathbf J$ is the **Jacobian** of the arm. Each entry is a partial derivative, in the sense of [[foundations/derivatives]]: how fast one tip coordinate changes per unit change of one joint angle. Its first column is the velocity of the tip when only the shoulder turns at 1 rad/s, and its second column when only the elbow does. Notice that the first column is $(-y,\ x)$: the tip moves at right angles to the line from the shoulder, as it must when the whole arm swings about the shoulder.

The Jacobian depends on the pose. It is the linearisation of the arm's geometry about the current joint angles, the same idea as in [[robotics/modelling]], and it also converts small errors: a small error $\delta\theta$ in the joints produces a tip error $\mathbf J\,\delta\boldsymbol\theta$.

### Singularities

To move the tip with a chosen velocity, the controller needs the joint rates: $\dot{\boldsymbol\theta} = \mathbf J^{-1}\dot{\mathbf x}$. That needs the inverse of $\mathbf J$, which exists only if its determinant is not zero. Multiply out $ad - bc$ and simplify with $\sin(A - B) = \sin A\cos B - \cos A\sin B$:

$$\det\mathbf J = l_1 l_2\sin\theta_2$$

The determinant is zero when $\theta_2 = 0°$ or $180°$: the arm is fully straight or fully folded. These poses are **singularities**. There, both columns of $\mathbf J$ point in the same direction, at right angles to the arm, so no combination of joint rates can move the tip along the line of the arm. The arm has lost a direction of motion. Near a singularity the inverse contains $1/\sin\theta_2$, so modest tip speeds demand enormous joint speeds. Good path planning keeps the elbow bent.

### Forces: the Jacobian again

The same matrix relates forces. Suppose the tip pushes on something with force $\mathbf F = (F_x, F_y)$ while the joints apply torques $\boldsymbol\tau = (\tau_1, \tau_2)$, and nothing accelerates. Let the joints move through small angles $\delta\boldsymbol\theta$, so the tip moves $\delta\mathbf x = \mathbf J\,\delta\boldsymbol\theta$. The work done by the joints must equal the work done at the tip:

$$\tau_1\,\delta\theta_1 + \tau_2\,\delta\theta_2 = F_x\,\delta x + F_y\,\delta y$$

For this to hold for every possible small movement, the torques must be

$$\boldsymbol\tau = \mathbf J^{T}\mathbf F \qquad\text{that is}\qquad \tau_1 = J_{11}F_x + J_{21}F_y, \quad \tau_2 = J_{12}F_x + J_{22}F_y$$

This energy argument, an extension of the work ideas in [[foundations/energy]], is called the principle of virtual work. It tells you the motor torque needed for a given load at the tip, in any pose, with no free-body diagrams.

### Worked example: tip velocity from joint rates

The arm of the earlier examples is at $\theta_1 = 40°$, $\theta_2 = 35°$. The shoulder turns at $+0.5\ \text{rad/s}$ and the elbow at $-0.8\ \text{rad/s}$. Find the velocity of the tip.

From the forward-kinematics example the tip is at $(0.2945,\ 0.4343)$ and link 2 points at $75°$.

$$J_{11} = -y = -0.4343, \qquad J_{21} = x = 0.2945$$

$$J_{12} = -0.25\sin 75° = -0.2415, \qquad J_{22} = 0.25\cos 75° = 0.0647$$

Check the determinant: $(-0.4343)(0.0647) - (-0.2415)(0.2945) = 0.0430$, and $l_1l_2\sin\theta_2 = 0.075\sin 35° = 0.0430$. They agree.

$$\dot x = (-0.4343)(0.5) + (-0.2415)(-0.8) = -0.024\ \text{m/s}$$

$$\dot y = (0.2945)(0.5) + (0.0647)(-0.8) = 0.095\ \text{m/s}$$

The tip moves almost straight up at about 0.098 m/s. The two joints, turning in opposite senses, have nearly cancelled each other's sideways motion.

### Worked example: holding a load, and moving near a singularity

(a) The arm holds a 0.5 kg payload at the pose of the last example, in a vertical plane with $y$ upwards. Find the joint torques. (b) With $\theta_1 = 0$, find the joint rates needed to move the tip at 0.10 m/s in the $+x$ direction when $\theta_2 = 60°$, and again when $\theta_2 = 5°$.

(a) The arm must push up on the payload with $\mathbf F = (0,\ 0.5 \times 9.81) = (0,\ 4.905)\ \text{N}$.

$$\tau_1 = J_{21}F_y = 0.2945 \times 4.905 = 1.44\ \text{N m}, \qquad \tau_2 = J_{22}F_y = 0.0647 \times 4.905 = 0.32\ \text{N m}$$

These are exactly "weight times horizontal distance from the joint": 0.2945 m from the shoulder and 0.0647 m from the elbow. The Jacobian has done the moment arms for you. The weight of the links themselves must be added in the same way.

(b) With $\theta_1 = 0$ the Jacobian is

$$\mathbf J = \begin{bmatrix} -l_2 s_2 & -l_2 s_2 \\ l_1 + l_2 c_2 & l_2 c_2 \end{bmatrix}, \qquad \mathbf J^{-1} = \frac{1}{l_1 l_2 s_2}\begin{bmatrix} l_2 c_2 & l_2 s_2 \\ -(l_1 + l_2 c_2) & -l_2 s_2 \end{bmatrix}$$

For $\dot{\mathbf x} = (0.10,\ 0)$: $\dot\theta_1 = 0.10\,l_2 c_2/(l_1 l_2 s_2)$ and $\dot\theta_2 = -0.10\,(l_1 + l_2 c_2)/(l_1 l_2 s_2)$.

At $\theta_2 = 60°$: $l_1 l_2 s_2 = 0.0650$. $\dot\theta_1 = 0.10 \times 0.125/0.0650 = 0.19\ \text{rad/s}$ and $\dot\theta_2 = -0.10 \times 0.425/0.0650 = -0.65\ \text{rad/s}$.

At $\theta_2 = 5°$: $l_1 l_2 s_2 = 0.00654$. $\dot\theta_1 = 0.10 \times 0.249/0.00654 = 3.8\ \text{rad/s}$ and $\dot\theta_2 = -0.10 \times 0.549/0.00654 = -8.4\ \text{rad/s}$.

The same gentle tip motion needs the elbow to turn 13 times faster when the arm is nearly straight. A servo with a top speed of about 6 rad/s could not do it, and the tip would leave its path. This is why an arm drawing a line that passes near the edge of its reach slows down or wobbles there.

> [!real] Seven joints on the Space Station
> Canadarm2, the 17-metre robot arm on the International Space Station, has seven joints. Six are enough to place a tool at any position and orientation, so the seventh is spare: for one position of the hand there is a whole family of arm shapes. The controllers use that freedom to keep the arm away from singularities and from the station's structure. The price is that inverse kinematics no longer has two answers but infinitely many, and it is solved numerically using the Jacobian.

## Differential-drive robots

Most small mobile robots have two driven wheels on a common axis and a castor or skid for balance. This is a **differential drive**. It steers by turning its wheels at different speeds.

Let the wheels have radius $r$ and be a distance $W$ apart (the **track**). If the wheels turn at angular speeds $\omega_L$ and $\omega_R$ without slipping, their centres move at $v_L = r\omega_L$ and $v_R = r\omega_R$. The robot's body is rigid, so at any instant it is rotating about some point on the line of the axle, the **instantaneous centre of rotation**, with a turn rate $\omega$ (anticlockwise positive). Let the mid-point between the wheels be a distance $R$ from that centre. The left wheel is at radius $R - W/2$ and the right at $R + W/2$:

$$v_L = \omega\left(R - \tfrac{W}{2}\right), \qquad v_R = \omega\left(R + \tfrac{W}{2}\right)$$

Add and subtract these to get the forward speed $v = \omega R$ of the mid-point and the turn rate:

$$v = \frac{v_R + v_L}{2}, \qquad \omega = \frac{v_R - v_L}{W}, \qquad R = \frac{v}{\omega} = \frac{W}{2}\,\frac{v_R + v_L}{v_R - v_L}$$

Going the other way, for a wanted $v$ and $\omega$: $v_R = v + \omega W/2$ and $v_L = v - \omega W/2$.

- Equal speeds: $\omega = 0$, a straight line ($R$ is infinite).
- Equal and opposite speeds: $v = 0$, the robot spins on the spot ($R = 0$).
- One wheel stopped: the robot pivots about that wheel ($R = W/2$).

```figure
caption: A differential-drive robot turning left. Both wheels move on circles about the same centre, so the outer wheel must go faster. The dashes show the paths of the wheels and of the mid-point.
<svg viewBox="0 0 720 430">
  <defs>
    <marker id="af" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
    <marker id="al" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <line x1="120" y1="300" x2="420" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6"/>
  <circle cx="420" cy="300" r="78" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path class="flow" d="M360 300 A240 240 0 0 0 316.6 162.3" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path class="flow" d="M420 300 A300 300 0 0 0 365.7 127.9" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  <path class="flow" d="M480 300 A360 360 0 0 0 414.9 93.5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="352" y="274" width="16" height="52" rx="4" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <rect x="472" y="274" width="16" height="52" rx="4" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <line x1="336" y1="300" x2="336" y2="262" stroke="#f0a173" stroke-width="3.5" marker-end="url(#af)"/>
  <line x1="504" y1="300" x2="504" y2="243" stroke="#f0a173" stroke-width="3.5" marker-end="url(#af)"/>
  <line x1="420" y1="300" x2="420" y2="252" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#al)"/>
  <circle cx="420" cy="300" r="5" fill="#e4eeb2"/>
  <circle cx="120" cy="300" r="7" fill="#f0a173"/>
  <line x1="360" y1="396" x2="480" y2="396" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="360" y1="388" x2="360" y2="404" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="480" y1="388" x2="480" y2="404" stroke="#a9bfb2" stroke-width="2"/>
  <text x="420" y="418" fill="#a9bfb2" font-size="15" text-anchor="middle">W</text>
  <text x="324" y="258" fill="#f0a173" font-size="16" font-weight="600" text-anchor="end">vL</text>
  <text x="516" y="246" fill="#f0a173" font-size="16" font-weight="600">vR</text>
  <text x="432" y="270" fill="#e4eeb2" font-size="16" font-weight="600">v</text>
  <text x="120" y="330" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">Centre of the turn</text>
  <text x="236" y="290" fill="#a9bfb2" font-size="15" text-anchor="middle">R</text>
  <text x="548" y="330" fill="#eef3e2" font-size="15">v = (vR + vL) / 2</text>
  <text x="548" y="358" fill="#eef3e2" font-size="15">ω = (vR − vL) / W</text>
  <text x="548" y="386" fill="#eef3e2" font-size="15">R = v / ω</text>
</svg>
```

To follow the robot's pose $(x, y, \theta)$ in the world, where $\theta$ is its heading, note that it can only move in the direction it is facing:

$$\dot x = v\cos\theta, \qquad \dot y = v\sin\theta, \qquad \dot\theta = \omega$$

There is no term that lets it slide sideways. A constraint like this, on velocities and not on positions, is called **nonholonomic**. The robot can still reach any pose, as a car can be parked in any space, but only by a sequence of turns and straight moves. It has three pose coordinates and only two controls.

### Worked example: wheel speeds for a curve

A robot with track $W = 0.20\ \text{m}$ and wheels of radius 30 mm must follow a left-hand curve of radius 0.50 m at 0.40 m/s. Find the wheel speeds.

Turn rate: $\omega = v/R = 0.40/0.50 = 0.80\ \text{rad/s}$.

$$v_R = 0.40 + 0.80 \times 0.10 = 0.48\ \text{m/s}, \qquad v_L = 0.40 - 0.80 \times 0.10 = 0.32\ \text{m/s}$$

Wheel angular speeds: $\omega_R = 0.48/0.030 = 16\ \text{rad/s}$ (153 rev/min) and $\omega_L = 0.32/0.030 = 10.7\ \text{rad/s}$. The outer wheel turns 50% faster than the inner one. On a tighter curve at the same speed, the outer wheel may need more speed than its motor has, and the robot must slow down. That is a kinematic limit on a line follower, before any question of control gains.

## Odometry

**Odometry** is the estimation of a robot's pose from the rotation of its wheels. Each wheel carries an **encoder** that produces $N$ counts ("ticks") per revolution. If a wheel's encoder advances by $n$ ticks, the wheel has rolled

$$d = \frac{2\pi r\,n}{N}$$

Over a short interval let the left and right wheels roll $d_L$ and $d_R$. Integrating the differential-drive equations over the interval, the mid-point has moved a distance $\Delta s$ and the heading has changed by $\Delta\theta$:

$$\Delta s = \frac{d_R + d_L}{2}, \qquad \Delta\theta = \frac{d_R - d_L}{W}$$

During the interval the heading went from $\theta$ to $\theta + \Delta\theta$. Using the heading at the middle of the interval gives an accurate update:

$$x \leftarrow x + \Delta s\cos\!\left(\theta + \tfrac{\Delta\theta}{2}\right), \qquad y \leftarrow y + \Delta s\sin\!\left(\theta + \tfrac{\Delta\theta}{2}\right), \qquad \theta \leftarrow \theta + \Delta\theta$$

Repeat this every few milliseconds and the robot tracks its own pose from nothing but two encoders. It is dead reckoning, in the sense of [[robotics/estimation]], and it has the same weakness: errors accumulate and nothing inside the method corrects them.

The worst errors are in heading, because a heading error turns all later distance into position error. If the heading is wrong by a small angle $\delta\theta$ (in radians), then after driving a further distance $s$ the position is wrong by about $s\,\delta\theta$ sideways. Errors come from two kinds of source.

- **Systematic**: wheel radii that differ slightly from each other or from the assumed value, and a wrong value of $W$. These repeat every run, so they can be measured and calibrated out.
- **Random**: wheel slip, bumps, carpet pile and the finite resolution of the encoders. These can only be reduced by gentler driving and corrected by another sensor.

### Worked example: odometry from encoder counts

A robot has wheels of radius 30 mm, 360 ticks per wheel revolution and track $W = 0.20\ \text{m}$. It starts at $(0, 0)$ with heading 0. In the first interval both encoders advance 400 ticks. In the second the left advances 300 and the right 420. (a) Find its pose. (b) In fact the right wheel is 1% larger than assumed. On a 5 m run with equal tick counts, where does the robot really end up, and what does odometry report?

(a) One tick is $2\pi \times 0.030/360 = 0.5236\ \text{mm}$.

*Interval 1.* $d_L = d_R = 400 \times 0.5236\ \text{mm} = 0.2094\ \text{m}$. $\Delta s = 0.2094\ \text{m}$, $\Delta\theta = 0$. Pose: $(0.2094,\ 0,\ 0)$.

*Interval 2.* $d_L = 300 \times 0.5236\ \text{mm} = 0.1571\ \text{m}$ and $d_R = 420 \times 0.5236\ \text{mm} = 0.2199\ \text{m}$.

$$\Delta s = \frac{0.2199 + 0.1571}{2} = 0.1885\ \text{m}, \qquad \Delta\theta = \frac{0.2199 - 0.1571}{0.20} = 0.314\ \text{rad} = 18°$$

Mid-interval heading: $0 + 0.157\ \text{rad}$.

$$x = 0.2094 + 0.1885\cos(0.157) = 0.3956\ \text{m}, \qquad y = 0 + 0.1885\sin(0.157) = 0.0295\ \text{m}$$

Pose: $(0.396\ \text{m},\ 0.029\ \text{m},\ 18°)$.

(b) With equal tick counts, odometry computes $d_L = d_R$ and reports a perfectly straight 5 m run. In reality the right wheel rolls 1% further than the left: $d_R - d_L = 0.01 \times 5 = 0.05\ \text{m}$. The true heading change is

$$\Delta\theta = \frac{0.05}{0.20} = 0.25\ \text{rad} = 14.3°$$

The robot has really driven an arc of length 5 m and radius $5/0.25 = 20\ \text{m}$. Its sideways displacement is $R(1 - \cos\Delta\theta) = 20\,(1 - \cos 0.25) = 0.62\ \text{m}$. A 1% error in one wheel, 0.3 mm on the radius, has produced an error of more than half a metre and 14° after only 5 m. Odometry is extremely sensitive to the difference between the wheels, and to $W$, which appears in every heading update.

> [!real] Calibrating odometry with a square
> In the mid-1990s Johann Borenstein and Liqiang Feng at the University of Michigan published a test, known as UMBmark, that is still the standard way to calibrate a differential-drive robot. The robot drives a square several metres on a side, several times clockwise and several times anticlockwise, and its real stopping position is compared with its starting position. The two directions separate the effect of unequal wheel diameters from the effect of a wrong track width, and two correction factors come out. They reported that the systematic error could be cut by a factor of ten or more this way.

> [!real] When the wheels lie
> NASA's Mars rovers Spirit and Opportunity counted wheel rotations, but on loose slopes their wheels slipped badly, on some drives turning far more than the rover actually moved. So the rovers also used visual odometry: taking pairs of camera images between short steps, matching features in the terrain, and computing how far they had really travelled. Wheel odometry predicted, the camera corrected. It is the predict-and-update pattern of [[robotics/estimation]].

> [!try] Measure your robot's odometry error
> Mark a start line on a hard floor. Command your robot to drive 3 m straight using equal encoder counts, and measure how far to one side it ends up. Divide by 3 m for the heading drift per metre in radians. Then adjust the assumed radius of one wheel in the code until the robot runs straight. You have just done half of the UMBmark calibration.

## Going deeper

**Three dimensions.** In 3D a frame has three axes and a rotation matrix is 3 by 3, but the idea is unchanged: its columns are the body's axes written in world coordinates, its inverse is its transpose, and $\mathbf p_{world} = \mathbf R\,\mathbf p_{body} + \mathbf d$. A rotation by $\theta$ about the $z$ axis is

$$\mathbf R_z(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

with the 2D matrix in its corner. The important new fact is that 3D rotations about different axes do not commute: $\mathbf R_x\mathbf R_y \ne \mathbf R_y\mathbf R_x$. Turn a book 90° about one axis and then another, then repeat in the other order, and it ends up facing a different way. This is why orientation in 3D cannot be handled as three independent angles.

**Homogeneous transforms.** The rotate-then-shift rule can be packed into a single matrix by adding a 1 to each position vector. In 2D:

$$\begin{pmatrix} \mathbf p_{world} \\ 1 \end{pmatrix} = \begin{bmatrix} \mathbf R & \mathbf d \\ 0\ \ 0 & 1 \end{bmatrix}\begin{pmatrix} \mathbf p_{body} \\ 1 \end{pmatrix}$$

The forward kinematics of an arm with any number of joints is then one product of such matrices, one per joint, each depending on one joint angle. Industrial robot software is built on this, usually with the Denavit-Hartenberg convention for attaching a frame to each link.

**Numerical inverse kinematics.** Only simple arms have a formula for their inverse kinematics. For the rest, the Jacobian provides an iterative method. From the current joint angles compute the tip position and its error $\Delta\mathbf x$ from the target, then correct the joints by

$$\Delta\boldsymbol\theta = \mathbf J^{-1}\Delta\mathbf x$$

and repeat. This is Newton's method for several unknowns. Each step uses the linear approximation, so it converges quickly near the answer. Near a singularity $\mathbf J^{-1}$ blows up and the steps must be limited, which is done by damping the inverse.

**How far from singular?** The size of $\det\mathbf J$ measures how freely the tip can move in all directions. For the two-link arm $|\det\mathbf J| = l_1l_2|\sin\theta_2|$ is largest at $\theta_2 = \pm90°$. Designers place the work so that the elbow operates near a right angle, where the arm is fastest and most accurate in every direction. For the worked arm reaching $(0.35, 0.20)$, $\theta_2 = 86°$: a well-placed target.

## Explore it

```lab
title: Pose and holding torque of a two-link arm
intro: Set the joint angles and link lengths of a planar arm in a vertical plane. Watch the tip position, how close the arm is to a singularity, and the motor torques needed to hold a payload at the tip.
var th1 = 40 | -90..180 step 1 | Shoulder angle | degrees
var th2 = 35 | -170..170 step 1 | Elbow angle | degrees
var l1 = 0.30 | 0.1..0.5 step 0.01 | Link 1 length | m
var l2 = 0.25 | 0.1..0.5 step 0.01 | Link 2 length | m
var m = 0.5 | 0..2 step 0.05 | Payload mass | kg
out x = l1*cos(rad(th1)) + l2*cos(rad(th1+th2)) | Tip x | m
out y = l1*sin(rad(th1)) + l2*sin(rad(th1+th2)) | Tip y | m
out r = sqrt(x^2 + y^2) | Distance from shoulder | m
out detJ = l1*l2*sin(rad(th2)) | Jacobian determinant (zero at a singularity) | m²
out tau1 = m*9.81*x | Shoulder holding torque | N m
out tau2 = m*9.81*l2*cos(rad(th1+th2)) | Elbow holding torque | N m
plot tau1, tau2 vs th1 | Holding torques against shoulder angle
try: Set both angles to zero: the arm is straight out. Note the shoulder torque and the determinant. Now find a pose with the same tip distance from the shoulder but the elbow bent the other way. Which torques change? Then sweep the shoulder angle and explain, using torque = force times horizontal distance, why each curve crosses zero where it does. Finally, find the pose where the shoulder torque is largest. Is that pose a singularity?
```

## Formulas to know

- $\mathbf R(\theta) = \begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix},\quad \mathbf p_{world} = \mathbf R\,\mathbf p_{body} + \mathbf d$ :: rotation matrix and the change from body to world coordinates
- $x = l_1\cos\theta_1 + l_2\cos(\theta_1 + \theta_2),\quad y = l_1\sin\theta_1 + l_2\sin(\theta_1 + \theta_2)$ :: forward kinematics of a two-link planar arm
- $\cos\theta_2 = \dfrac{x^2 + y^2 - l_1^2 - l_2^2}{2 l_1 l_2}$ :: inverse kinematics: the elbow angle, with two signs for elbow-up and elbow-down
- $\theta_1 = \operatorname{atan2}(y, x) - \operatorname{atan2}(l_2\sin\theta_2,\ l_1 + l_2\cos\theta_2)$ :: inverse kinematics: the shoulder angle that goes with each elbow angle
- $\dot{\mathbf x} = \mathbf J\,\dot{\boldsymbol\theta},\quad \boldsymbol\tau = \mathbf J^{T}\mathbf F$ :: the Jacobian maps joint rates to tip velocity, and its transpose maps tip force to joint torques
- $\det\mathbf J = l_1 l_2\sin\theta_2$ :: zero when the arm is straight or folded: a singularity
- $v = \dfrac{v_R + v_L}{2},\quad \omega = \dfrac{v_R - v_L}{W}$ :: forward speed and turn rate of a differential-drive robot
- $\Delta s = \dfrac{d_R + d_L}{2},\quad \Delta\theta = \dfrac{d_R - d_L}{W}$ :: odometry: distance moved and heading change from the distances rolled by the wheels
- $x \leftarrow x + \Delta s\cos\!\left(\theta + \tfrac{\Delta\theta}{2}\right),\quad y \leftarrow y + \Delta s\sin\!\left(\theta + \tfrac{\Delta\theta}{2}\right)$ :: odometry position update using the mid-interval heading

## Watch out

- Always say which frame a coordinate is in. A sensor reading is in the sensor's frame, not the world's.
- Rotate first, then translate: $\mathbf p_{world} = \mathbf R\,\mathbf p_{body} + \mathbf d$. Doing it in the other order gives a different, wrong answer.
- The elbow angle $\theta_2$ is measured from link 1, not from the $x$ axis. Link 2 points at $\theta_1 + \theta_2$.
- Use `atan2(y, x)`, not `atan(y/x)`. The plain arctangent cannot tell opposite quadrants apart and fails when $x = 0$.
- Test whether a target is reachable before taking the inverse cosine, and decide which of the two solutions you want.
- Trigonometric functions in code take radians. Convert degrees first.
- Odometry errors accumulate. A small heading error becomes a large position error after a long drive.
- The Jacobian changes with the pose. Recompute it whenever the joints move.

## Check yourself

1. [mcq] The columns of the rotation matrix $\mathbf R(\theta)$ are
   - ( ) the world axes written in body coordinates
   - (x) the body axes written in world coordinates
   - ( ) the position of the body's origin
   - ( ) the sine and cosine of half the angle
   > $\mathbf R$ takes body coordinates to world coordinates, so it sends the body's unit vectors $(1, 0)$ and $(0, 1)$ to its columns, which are those axes as seen from the world.
2. [mcq] The inverse of a rotation matrix is
   - ( ) the same matrix
   - ( ) the matrix with every entry negated
   - (x) its transpose
   - ( ) not defined
   > $\mathbf R(\theta)^{-1} = \mathbf R(-\theta)$, and changing the sign of $\theta$ swaps the two off-diagonal entries, which is the transpose.
3. [mcq] "Given the joint angles, find the position of the tip" is
   - (x) forward kinematics
   - ( ) inverse kinematics
   - ( ) odometry
   - ( ) dynamics
   > Forward kinematics goes from joints to tip and always has one answer. Inverse kinematics goes from tip to joints.
4. [mcq] A two-link planar arm with no joint limits is asked to reach a point strictly inside its workspace. The number of solutions for the joint angles is
   - ( ) one
   - (x) two
   - ( ) four
   - ( ) infinitely many
   > $\cos\theta_2$ lies strictly between −1 and 1, so $\theta_2$ can be positive or negative: elbow-down and elbow-up.
5. [mcq] A two-link arm is fully stretched out ($\theta_2 = 0$). At that instant its tip cannot be given a velocity
   - ( ) at right angles to the arm
   - (x) along the line of the arm
   - ( ) in any direction
   - ( ) faster than the shoulder speed times $l_1$
   > At this singularity both columns of the Jacobian are at right angles to the arm, so no combination of joint rates moves the tip along it.
6. [mcq] The two wheels of a differential-drive robot turn at equal speeds in opposite directions. The robot
   - ( ) drives in a straight line
   - ( ) drives in a circle of radius $W/2$
   - (x) spins on the spot about the mid-point of its axle
   - ( ) does not move
   > $v = (v_R + v_L)/2 = 0$ and $\omega = (v_R - v_L)/W \ne 0$, so $R = v/\omega = 0$.
7. [mcq] A robot navigates by wheel odometry alone. As it drives further, the uncertainty in its position
   - ( ) stays constant
   - ( ) falls, because more encoder counts are averaged
   - (x) grows without limit
   - ( ) grows at first and then levels off
   > Odometry is dead reckoning: every step adds a little error and nothing removes it. Heading errors make it worse, since they convert later distance into position error.
8. [num] The vector $(2,\ 1)$ in a body frame is rotated into a world frame that the body is turned $90°$ anticlockwise from. Find its world $x$ component.
   = -1 ± 0.02 | calc: 2*cos(rad(90))-1*sin(rad(90))
   > $x = 2\cos 90° - 1\sin 90° = 0 - 1 = -1$. (And $y = 2\sin 90° + 1\cos 90° = 2$.)
9. [num] A robot is at $(3.0,\ 2.0)\ \text{m}$ with heading $60°$. It sees a ball at $(1.0,\ 0.5)\ \text{m}$ in its own frame. Find the ball's world $x$ coordinate in metres.
   = 3.067 ± 0.01 m | calc: 3.0+1.0*cos(rad(60))-0.5*sin(rad(60))
   > $x = 3.0 + 1.0\cos 60° - 0.5\sin 60° = 3.0 + 0.5 - 0.433 = 3.067\ \text{m}$.
10. [num] A two-link arm has $l_1 = 0.40\ \text{m}$, $l_2 = 0.30\ \text{m}$, $\theta_1 = 30°$ and $\theta_2 = 45°$. Find the $x$ coordinate of its tip in metres.
   = 0.424 ± 0.004 m | calc: 0.40*cos(rad(30))+0.30*cos(rad(75))
   > $x = 0.40\cos 30° + 0.30\cos 75° = 0.3464 + 0.0776 = 0.424\ \text{m}$.
11. [num] An arm with $l_1 = l_2 = 0.20\ \text{m}$ must reach $(0.10,\ 0.30)\ \text{m}$. Find the positive solution for the elbow angle $\theta_2$ in degrees.
   = 75.5 ± 0.5 degrees | calc: deg(acos((0.1^2+0.3^2-0.2^2-0.2^2)/(2*0.2*0.2)))
   > $\cos\theta_2 = (0.10 - 0.08)/0.08 = 0.25$, so $\theta_2 = 75.5°$.
12. [num] For the arm and target of the previous question, find the shoulder angle $\theta_1$ that goes with the positive elbow angle, in degrees.
   = 33.8 ± 0.5 degrees | calc: deg(atan(0.3/0.1))-deg(atan(0.2*sqrt(1-0.25^2)/(0.2+0.2*0.25)))
   > $\operatorname{atan2}(0.30,\ 0.10) = 71.57°$. $\beta = \operatorname{atan2}(0.20\sin 75.5°,\ 0.20 + 0.20 \times 0.25) = \operatorname{atan2}(0.1936,\ 0.25) = 37.76°$. $\theta_1 = 71.57° - 37.76° = 33.8°$.
13. [num] Find the determinant of the Jacobian of a two-link arm with $l_1 = 0.30\ \text{m}$, $l_2 = 0.25\ \text{m}$ at $\theta_2 = 30°$, in $\text{m}^2$.
   = 0.0375 ± 0.0005 m² | calc: 0.30*0.25*sin(rad(30))
   > $\det\mathbf J = l_1l_2\sin\theta_2 = 0.075 \times 0.5 = 0.0375\ \text{m}^2$.
14. [num] An arm with $l_1 = 0.40\ \text{m}$ and $l_2 = 0.30\ \text{m}$ is at $\theta_1 = 0°$, $\theta_2 = 90°$. The shoulder turns at 1.0 rad/s and the elbow at 2.0 rad/s. Find the speed of the tip in m/s.
   = 0.985 ± 0.01 m/s | calc: sqrt((0.30*3)^2+(0.40*1)^2)
   > $s_1 = 0$, $c_1 = 1$, $s_{12} = 1$, $c_{12} = 0$. $\dot x = -l_2 s_{12}(\dot\theta_1 + \dot\theta_2) = -0.30 \times 3.0 = -0.90\ \text{m/s}$. $\dot y = l_1c_1\dot\theta_1 = 0.40\ \text{m/s}$. Speed $= \sqrt{0.81 + 0.16} = 0.985\ \text{m/s}$.
15. [num] An arm holds a 1.5 kg payload with its tip 0.45 m horizontally from the shoulder. Ignoring the weight of the links, find the shoulder torque in N m. Take $g = 9.81\ \text{m/s}^2$.
   = 6.62 ± 0.07 N m | calc: 1.5*9.81*0.45
   > $\tau_1 = J_{21}F_y = x\,mg = 0.45 \times 1.5 \times 9.81 = 6.62\ \text{N m}$.
16. [num] A differential-drive robot has track 0.16 m. Its left wheel moves at 0.20 m/s and its right wheel at 0.36 m/s. Find its turn rate in rad/s.
   = 1 ± 0.01 rad/s | calc: (0.36-0.20)/0.16
   > $\omega = (v_R - v_L)/W = 0.16/0.16 = 1.0\ \text{rad/s}$.
17. [num] Find the radius of the path of the robot's mid-point in the previous question, in metres.
   = 0.28 ± 0.003 m | calc: ((0.36+0.20)/2)/((0.36-0.20)/0.16)
   > $v = (0.36 + 0.20)/2 = 0.28\ \text{m/s}$, so $R = v/\omega = 0.28\ \text{m}$.
18. [num] A wheel of radius 35 mm has an encoder with 1200 ticks per revolution. How far has it rolled after 3000 ticks? Answer in metres.
   = 0.55 ± 0.005 m | calc: 2*pi*0.035*3000/1200
   > $d = 2\pi r n/N = 2\pi \times 0.035 \times 2.5 = 0.550\ \text{m}$.
19. [num] A robot with track 0.20 m is at $(1.0,\ 2.0)\ \text{m}$ with heading $30°$. In the next interval its left wheel rolls 0.10 m and its right wheel 0.14 m. Find its new $x$ coordinate in metres.
   = 1.097 ± 0.003 m | calc: 1.0+0.12*cos(rad(30)+0.1)
   > $\Delta s = 0.12\ \text{m}$ and $\Delta\theta = 0.04/0.20 = 0.20\ \text{rad}$. Mid-interval heading $= 0.5236 + 0.10 = 0.6236\ \text{rad}$. $x = 1.0 + 0.12\cos(0.6236) = 1.097\ \text{m}$. (Also $y = 2.070\ \text{m}$ and the new heading is $41.5°$.)
20. [num] One wheel of a robot with track 0.25 m is 0.5% larger than the software assumes. The robot is driven 8 m with equal encoder counts on both wheels. Find its true change of heading in degrees.
   = 9.17 ± 0.1 degrees | calc: deg(0.005*8/0.25)
   > The larger wheel rolls $0.005 \times 8 = 0.04\ \text{m}$ further. $\Delta\theta = 0.04/0.25 = 0.16\ \text{rad} = 9.17°$. Odometry reports no turn at all.
21. [num] An arm with $l_1 = 0.30\ \text{m}$ and $l_2 = 0.25\ \text{m}$ is at $\theta_1 = 0°$, $\theta_2 = 10°$. Its tip must move at 0.05 m/s in the $+x$ direction. Find the magnitude of the elbow rate needed, in rad/s.
   = 2.10 ± 0.03 rad/s | calc: 0.05*(0.30+0.25*cos(rad(10)))/(0.30*0.25*sin(rad(10)))
   > From $\dot{\boldsymbol\theta} = \mathbf J^{-1}\dot{\mathbf x}$ with $\theta_1 = 0$: $\dot\theta_2 = -\dot x\,(l_1 + l_2c_2)/(l_1l_2s_2) = -0.05 \times 0.5462/0.01302 = -2.10\ \text{rad/s}$. So close to the singularity, a tip speed of only 5 cm/s needs a fast elbow.
22. [open] Derive the inverse kinematics of a two-link planar arm: obtain the formula for $\cos\theta_2$ from the forward-kinematics equations, explain why there are usually two solutions, and say what your code should do if the target is out of reach.
   > Square and add $x = l_1c_1 + l_2c_{12}$ and $y = l_1s_1 + l_2s_{12}$: $x^2 + y^2 = l_1^2 + l_2^2 + 2l_1l_2(c_1c_{12} + s_1s_{12}) = l_1^2 + l_2^2 + 2l_1l_2\cos\theta_2$, so $\cos\theta_2 = (x^2 + y^2 - l_1^2 - l_2^2)/(2l_1l_2)$ (the cosine rule). $\cos\theta_2 = c$ has solutions $\pm\cos^{-1}c$: the triangle of links can lie on either side of the shoulder-to-tip line (elbow up, elbow down), each with its own $\theta_1 = \operatorname{atan2}(y, x) - \operatorname{atan2}(l_2s_2, l_1 + l_2c_2)$. If $|c| > 1$ the target is further than $l_1 + l_2$ or nearer than $|l_1 - l_2|$: the code should detect this before calling the inverse cosine and either refuse the move or go to the nearest reachable point (arm straight, pointing at the target). A full answer mentions choosing between solutions by nearness to the current pose or joint limits.
23. [open] Explain what a singularity of a robot arm is, using the two-link arm as the example. Describe what a user would see if an arm were asked to draw a straight line that passes close to a singular pose, and why.
   > The tip velocity is $\dot{\mathbf x} = \mathbf J\dot{\boldsymbol\theta}$. At a singularity $\det\mathbf J = l_1l_2\sin\theta_2 = 0$ (arm straight or folded): the two columns of $\mathbf J$ are parallel, so the tip can move only in one direction (at right angles to the arm) and $\mathbf J$ has no inverse. Near it, $\mathbf J^{-1}$ contains $1/\sin\theta_2$, so a modest tip velocity along the arm needs very large joint rates. The joint motors have speed limits, so the arm cannot keep up: the tip slows, deviates from the line or jerks, and motors may saturate. Also small joint errors or backlash make large changes in which direction the tip can be controlled. Cures: plan paths that keep the elbow bent, slow down near the edge of reach, or limit (damp) the inverse.
24. [open] A student's differential-drive robot is told to drive a 2 m square and return to its start. It ends up 30 cm from where it began, and the error is nearly the same every run. List the likely causes, explain how to tell them apart, and say what else would be needed to remove the errors that remain after calibration.
   > A repeatable error is systematic. Causes: (1) unequal wheel diameters, which make the robot curve on the straights; (2) a wrong track width $W$ (or effective track, since the contact points are not at the wheel centres), which makes every 90° turn too large or too small; (3) a wrong average wheel radius or ticks-per-revolution, which scales all distances. To separate them: drive a long straight and measure sideways drift (wheel difference); spin on the spot through ten full turns by odometry and measure the actual angle (track width); drive a measured straight distance (scale). Or run the square both clockwise and anticlockwise (UMBmark): diameter error gives errors of the same rotational sense in both, track error gives opposite senses. After calibration, the remaining errors are random (slip, bumps, encoder resolution) and still accumulate, so an absolute reference is needed: a gyro or compass for heading, and beacons, a camera, line markings or a satellite fix for position, fused with odometry by a complementary or Kalman filter.

## Key terms

- **Frame**: a set of axes with an origin, fixed to the world or to a body, in which positions are expressed.
- **Pose**: the position and orientation of a body.
- **Rotation matrix**: the matrix that converts coordinates from a rotated frame to the reference frame; its columns are the rotated axes.
- **Degree of freedom**: one independent way a mechanism can move, usually one joint.
- **Forward kinematics**: finding the pose of the tip from the joint angles.
- **Inverse kinematics**: finding joint angles that put the tip at a wanted pose.
- **Workspace**: the set of points the tip of an arm can reach.
- **Jacobian**: the matrix of partial derivatives that maps joint rates to tip velocity, and whose transpose maps tip force to joint torques.
- **Singularity**: a pose where the Jacobian's determinant is zero and the tip loses a direction of motion.
- **Differential drive**: a vehicle steered by driving two wheels on a common axis at different speeds.
- **Instantaneous centre of rotation**: the point about which a rigid body is turning at a given instant.
- **Nonholonomic**: describes a constraint on velocity, such as wheels that cannot slide sideways, that does not reduce the poses that can be reached.
- **Odometry**: estimating a vehicle's pose by adding up the measured rotation of its wheels.
- **Encoder**: a sensor that reports rotation as a count of ticks.
