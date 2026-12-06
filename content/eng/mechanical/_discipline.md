---
title: Mechanical engineering
tagline: Machines that move, carry load and turn heat into work.
order: 1
requires: foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/energy, foundations/rotation
builds: go-kart, trebuchet, robot arm, bike, engine, gearbox, 3d printer, drone frame, crane, water pump, catapult, steam engine, wind turbine, car suspension, cnc machine
---
Mechanical engineers design things that move and things that carry load. They work out the forces in a frame, size the shafts, bearings and gears that transmit power, choose sections that will not yield or crack, and manage heat and fluid flow in engines, pumps and turbines. The jet engine that pushes an airliner, the gearbox and suspension of a car, and the robot arm on a production line all come from this field. This course takes you from a free-body diagram to a machine that runs smoothly and lasts.

```cover
<svg viewBox="0 0 800 480">
  <rect x="56" y="206" width="188" height="68" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5"/>
  <rect x="556" y="206" width="188" height="68" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="150" y1="166" x2="150" y2="206" stroke="#a9bfb2" stroke-width="6"/>
  <circle cx="150" cy="132" r="36" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3"/>
  <line x1="134.4" y1="147.6" x2="129.5" y2="152.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="128" y1="132" x2="121" y2="132" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="134.4" y1="116.4" x2="129.5" y2="111.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="150" y1="110" x2="150" y2="103" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="165.6" y1="116.4" x2="170.5" y2="111.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="172" y1="132" x2="179" y2="132" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="165.6" y1="147.6" x2="170.5" y2="152.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="150" y1="132" x2="127.4" y2="140.2" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="150" cy="132" r="4.5" fill="#f0a173"/>
  <line x1="650" y1="166" x2="650" y2="206" stroke="#a9bfb2" stroke-width="6"/>
  <circle cx="650" cy="132" r="36" fill="#1b3a2d" stroke="#eef3e2" stroke-width="3"/>
  <line x1="634.4" y1="147.6" x2="629.5" y2="152.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="628" y1="132" x2="621" y2="132" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="634.4" y1="116.4" x2="629.5" y2="111.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="650" y1="110" x2="650" y2="103" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="665.6" y1="116.4" x2="670.5" y2="111.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="672" y1="132" x2="679" y2="132" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="665.6" y1="147.6" x2="670.5" y2="152.5" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="650" y1="132" x2="670.8" y2="120" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="650" cy="132" r="4.5" fill="#f0a173"/>
  <rect x="262" y="18" width="276" height="444" rx="46" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="3"/>
  <rect x="40" y="194" width="16" height="92" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="744" y="194" width="16" height="92" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="244" y="194" width="18" height="92" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="538" y="194" width="18" height="92" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M40 216 L313 216 A108 108 0 1 1 487 216 L760 216 L760 264 L487 264 A108 108 0 1 1 313 264 L40 264 Z" fill="#12291f"/>
  <path d="M56 216 L244 216 M262 216 L313 216 A108 108 0 1 1 487 216 L538 216 M556 216 L744 216" fill="none" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M744 264 L556 264 M538 264 L487 264 A108 108 0 1 1 313 264 L262 264 M244 264 L56 264" fill="none" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round"/>
  <g fill="#12291f" stroke="#a9bfb2" stroke-width="2.5">
    <circle cx="290" cy="46" r="9"/><circle cx="510" cy="46" r="9"/><circle cx="290" cy="434" r="9"/><circle cx="510" cy="434" r="9"/>
  </g>
  <g stroke="#4f9a6e" stroke-width="1.5" stroke-dasharray="16 5 3 5" fill="none">
    <line x1="400" y1="6" x2="400" y2="474"/><line x1="236" y1="150" x2="564" y2="150"/><line x1="236" y1="330" x2="564" y2="330"/>
  </g>
  <path class="flow" d="M24 240 L300 240" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/>
  <path class="flow" d="M500 240 L776 240" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/>
  <g>
    <g class="spin">
      <path d="M471.2 139.1 L503.7 142.4 L503.7 157.6 L471.2 160.9 L467.1 176.2 L493.6 195.3 L486 208.5 L456.2 195 L445 206.2 L458.5 236 L445.3 243.6 L426.2 217.1 L410.9 221.2 L407.6 253.7 L392.4 253.7 L389.1 221.2 L373.8 217.1 L354.7 243.6 L341.5 236 L355 206.2 L343.8 195 L314 208.5 L306.4 195.3 L332.9 176.2 L328.8 160.9 L296.3 157.6 L296.3 142.4 L328.8 139.1 L332.9 123.8 L306.4 104.7 L314 91.5 L343.8 105 L355 93.8 L341.5 64 L354.7 56.4 L373.8 82.9 L389.1 78.8 L392.4 46.3 L407.6 46.3 L410.9 78.8 L426.2 82.9 L445.3 56.4 L458.5 64 L445 93.8 L456.2 105 L486 91.5 L493.6 104.7 L467.1 123.8 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="400" cy="150" r="58" fill="none" stroke="#4f9a6e" stroke-width="2"/>
      <circle cx="429.7" cy="179.7" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="370.3" cy="179.7" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="370.3" cy="120.3" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="429.7" cy="120.3" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="400" cy="150" r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
      <circle cx="400" cy="150" r="13" fill="#e4eeb2"/>
      <rect x="396" y="131" width="8" height="9" fill="#f0a173"/>
      <rect x="396" y="160" width="8" height="9" fill="#e4eeb2"/>
    </g>
  </g>
  <g transform="translate(800 0) scale(-1 1)">
    <g class="spin">
      <path d="M471.6 337.9 L502.2 349.5 L498.2 364.2 L465.9 358.9 L458 372.6 L478.7 398 L468 408.7 L442.6 388 L428.9 395.9 L434.2 428.2 L419.5 432.2 L407.9 401.6 L392.1 401.6 L380.5 432.2 L365.8 428.2 L371.1 395.9 L357.4 388 L332 408.7 L321.3 398 L342 372.6 L334.1 358.9 L301.8 364.2 L297.8 349.5 L328.4 337.9 L328.4 322.1 L297.8 310.5 L301.8 295.8 L334.1 301.1 L342 287.4 L321.3 262 L332 251.3 L357.4 272 L371.1 264.1 L365.8 231.8 L380.5 227.8 L392.1 258.4 L407.9 258.4 L419.5 227.8 L434.2 231.8 L428.9 264.1 L442.6 272 L468 251.3 L478.7 262 L458 287.4 L465.9 301.1 L498.2 295.8 L502.2 310.5 L471.6 322.1 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="400" cy="330" r="58" fill="none" stroke="#4f9a6e" stroke-width="2"/>
      <circle cx="429.7" cy="359.7" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="370.3" cy="359.7" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="370.3" cy="300.3" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="429.7" cy="300.3" r="11" fill="#12291f" stroke="#eef3e2" stroke-width="2"/>
      <circle cx="400" cy="330" r="24" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
      <circle cx="400" cy="330" r="13" fill="#a9bfb2"/>
      <rect x="396" y="311" width="8" height="9" fill="#a9bfb2"/>
      <rect x="396" y="340" width="8" height="9" fill="#a9bfb2"/>
    </g>
  </g>
</svg>
```
