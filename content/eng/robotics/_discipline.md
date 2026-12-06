---
title: Robotics and control engineering
tagline: Machines that sense, decide and move on their own.
order: 5
requires: foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/rotation, foundations/circuits
builds: robot arm, line follower, self-balancing robot, drone, rover, camera gimbal, 3d printer, cnc plotter, cruise control, robot gripper, pan-tilt camera, walking robot, automatic greenhouse, rc car
---
Robotics and control engineers make machines that correct themselves. They write a model of how a system moves, measure what it is doing with noisy sensors, and use feedback to drive the error to zero without making the system shake. The flight controller that keeps a quadcopter level, the cruise control that holds a car's speed up a hill, and the factory arm that places a part within a tenth of a millimetre all work this way. This course takes you from a first model of a motor to a tuned controller, an estimator, the geometry of arms and wheels, and a drive sized for its load.

```cover
<svg viewBox="0 0 800 480">
  <line x1="80" y1="0" x2="80" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="160" y1="0" x2="160" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="240" y1="0" x2="240" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="320" y1="0" x2="320" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="400" y1="0" x2="400" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="480" y1="0" x2="480" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="560" y1="0" x2="560" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="640" y1="0" x2="640" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="720" y1="0" x2="720" y2="480" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="0" y1="60" x2="800" y2="60" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="0" y1="140" x2="800" y2="140" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="0" y1="220" x2="800" y2="220" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="0" y1="300" x2="800" y2="300" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="0" y1="380" x2="800" y2="380" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="0" y1="460" x2="800" y2="460" stroke="#1b3a2d" stroke-width="1.5"/>
  <line x1="70" y1="180" x2="230" y2="180" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="70" y1="180" x2="70" y2="70" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="70" y1="110" x2="230" y2="110" stroke="#f0a173" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M70.0 180.0 L72.2 178.7 L74.4 174.9 L76.6 169.1 L78.8 161.8 L81.0 153.3 L83.2 144.2 L85.4 134.8 L87.6 125.5 L89.8 116.7 L92.0 108.7 L94.2 101.6 L96.4 95.6 L98.6 90.9 L100.8 87.4 L103.0 85.1 L105.2 84.1 L107.4 84.1 L109.6 85.1 L111.8 86.9 L114.0 89.4 L116.2 92.4 L118.4 95.7 L120.6 99.1 L122.8 102.6 L125.0 106.0 L127.2 109.1 L129.4 111.9 L131.6 114.4 L133.8 116.4 L136.0 117.9 L138.2 118.9 L140.4 119.5 L142.6 119.7 L144.8 119.5 L147.0 118.9 L149.2 118.1 L151.4 117.1 L153.6 115.9 L155.8 114.6 L158.0 113.3 L160.2 112.1 L162.4 110.9 L164.6 109.7 L166.8 108.8 L169.0 108.0 L171.2 107.3 L173.4 106.8 L175.6 106.5 L177.8 106.4 L180.0 106.4 L182.2 106.6 L184.4 106.8 L186.6 107.2 L188.8 107.6 L191.0 108.0 L193.2 108.5 L195.4 109.0 L197.6 109.5 L199.8 109.9 L202.0 110.3 L204.2 110.6 L206.4 110.9 L208.6 111.1 L210.8 111.2 L213.0 111.3 L215.2 111.3 L217.4 111.3 L219.6 111.2 L221.8 111.1 L224.0 111.0" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="40" y1="420" x2="760" y2="420" stroke="#a9bfb2" stroke-width="2.5"/>
  <rect x="70" y="372" width="90" height="48" rx="6" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5"/>
  <circle cx="90" cy="390" r="5" fill="#e4eeb2"/>
  <circle cx="108" cy="390" r="5" fill="#4f9a6e"/>
  <line x1="86" y1="406" x2="144" y2="406" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M160 396 C186 396 182 404 206 404" fill="none" stroke="#a9bfb2" stroke-width="3"/>
  <rect x="560" y="350" width="170" height="12" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <line x1="582" y1="362" x2="582" y2="420" stroke="#a9bfb2" stroke-width="4"/>
  <line x1="708" y1="362" x2="708" y2="420" stroke="#a9bfb2" stroke-width="4"/>
  <rect x="620" y="320" width="40" height="30" rx="3" fill="none" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="5 5"/>
  <path class="flow" d="M540 244 Q640 232 640 312" fill="none" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <line x1="260" y1="300" x2="372" y2="300" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M322 300 A62 62 0 0 0 285.8 243.6" fill="none" stroke="#f0a173" stroke-width="3"/>
  <line x1="348.3" y1="106.6" x2="382.4" y2="32" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <path d="M372.4 53.8 A58 58 0 0 1 404.9 119.4" fill="none" stroke="#f0a173" stroke-width="3"/>
  <path d="M200 420 L216 372 L304 372 L320 420 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
  <rect x="236" y="300" width="48" height="72" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <line x1="260" y1="300" x2="348.3" y2="106.6" stroke="#eef3e2" stroke-width="38" stroke-linecap="round"/>
  <line x1="260" y1="300" x2="348.3" y2="106.6" stroke="#2f6b54" stroke-width="32" stroke-linecap="round"/>
  <line x1="260" y1="300" x2="348.3" y2="106.6" stroke="#4f9a6e" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
  <line x1="348.3" y1="106.6" x2="540" y2="150" stroke="#eef3e2" stroke-width="38" stroke-linecap="round"/>
  <line x1="348.3" y1="106.6" x2="540" y2="150" stroke="#2f6b54" stroke-width="32" stroke-linecap="round"/>
  <line x1="348.3" y1="106.6" x2="540" y2="150" stroke="#4f9a6e" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
  <circle cx="260" cy="300" r="26" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3"/>
  <circle cx="260" cy="300" r="9" fill="#e4eeb2"/>
  <circle cx="348.3" cy="106.6" r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3"/>
  <circle class="spin" cx="348.3" cy="106.6" r="14" fill="none" stroke="#f0a173" stroke-width="4" stroke-dasharray="11 11"/>
  <circle cx="348.3" cy="106.6" r="5" fill="#e4eeb2"/>
  <rect x="520" y="204" width="40" height="30" rx="3" fill="#f0a173"/>
  <rect x="522" y="164" width="36" height="16" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M526 180 L516 194 L516 232" fill="none" stroke="#eef3e2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M554 180 L564 194 L564 232" fill="none" stroke="#eef3e2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="540" cy="150" r="20" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3"/>
  <circle cx="540" cy="150" r="7" fill="#e4eeb2"/>
</svg>
```
