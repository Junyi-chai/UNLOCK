---
title: Civil and structural engineering
tagline: Bridges, buildings, dams and foundations that stand for a century.
order: 4
requires: foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/rotation
builds: paper bridge, popsicle-stick bridge, truss bridge, tower, spaghetti tower, treehouse, shed, shelf, loft bed, deck, skate ramp, dam model, retaining wall, garden wall, pergola
---
Civil and structural engineers make the things a society stands on and shelters in. They work out the loads a structure must carry, trace each one to the ground, choose members that will not break, bend too far or buckle, and check that the soil underneath can take what arrives. The Millau Viaduct in France, whose tallest mast rises 343 m above its valley, the Channel Tunnel, 50 km long beneath the sea, and the Hoover Dam all came from these calculations. This course takes you from a single load to a structure that is safe on real ground.

```cover
<svg viewBox="0 0 800 480">
  <path d="M0 330 L70 330 L150 400 L650 400 L730 330 L800 330 L800 480 L0 480 Z" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M0 372 L100 372 M700 372 L800 372 M0 420 L800 420 M0 452 L800 452" fill="none" stroke="#2f6b54" stroke-width="2" stroke-dasharray="14 8"/>
  <path d="M112 366 L688 366 L650 400 L150 400 Z" fill="#2f6b54" opacity="0.55"/>
  <path class="flow" d="M112 366 L688 366" fill="none" stroke="#e4eeb2" stroke-width="2.5"/>
  <path class="flow" d="M140 384 L660 384" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#4f9a6e" stroke-width="1.5" stroke-dasharray="16 5 3 5" fill="none">
    <line x1="250" y1="40" x2="250" y2="470"/><line x1="550" y1="40" x2="550" y2="470"/><line x1="400" y1="200" x2="400" y2="470"/>
  </g>
  <rect x="222" y="396" width="56" height="60" fill="#12291f" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="522" y="396" width="56" height="60" fill="#12291f" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M232 456 L232 476 M250 456 L250 476 M268 456 L268 476 M532 456 L532 476 M550 456 L550 476 M568 456 L568 476" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round"/>
  <path d="M240 396 L244 84 L256 84 L260 396 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M540 396 L544 84 L556 84 L560 396 Z" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M243 150 L257 150 M242 220 L258 220 M543 150 L557 150 M542 220 L558 220" stroke="#eef3e2" stroke-width="2"/>
  <rect x="238" y="74" width="24" height="12" rx="3" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="538" y="74" width="24" height="12" rx="3" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M20 300 L20 268 L64 268 L92 300 L92 330 L20 330 Z" fill="#12291f" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M780 300 L780 268 L736 268 L708 300 L708 330 L780 330 Z" fill="#12291f" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M270 121.3 L270 284 M290 156.7 L290 284 M310 186.2 L310 284 M330 209.8 L330 284 M350 227.6 L350 284 M370 239.4 L370 284 M390 245.3 L390 284 M410 245.3 L410 284 M430 239.4 L430 284 M450 227.6 L450 284 M470 209.8 L470 284 M490 186.2 L490 284 M510 156.7 L510 284 M530 121.3 L530 284 M70 247.8 L70 284 M90 229.1 L90 284 M110 210.5 L110 284 M130 191.8 L130 284 M150 173.2 L150 284 M170 154.6 L170 284 M190 135.9 L190 284 M210 117.3 L210 284 M230 98.6 L230 284 M570 98.6 L570 284 M590 117.3 L590 284 M610 135.9 L610 284 M630 154.6 L630 284 M650 173.2 L650 284 M670 191.8 L670 284 M690 210.5 L690 284 M710 229.1 L710 284 M730 247.8 L730 284" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M44 272 L250 80 Q400 412 550 80 L756 272" fill="none" stroke="#e4eeb2" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M44 304 L56 284 L68 304 M68 304 L80 284 L92 304 M92 304 L104 284 L116 304 M116 304 L128 284 L140 304 M140 304 L152 284 L164 304 M164 304 L176 284 L188 304 M188 304 L200 284 L212 304 M212 304 L224 284 L236 304 M236 304 L248 284 L260 304 M260 304 L272 284 L284 304 M284 304 L296 284 L308 304 M308 304 L320 284 L332 304 M332 304 L344 284 L356 304 M356 304 L368 284 L380 304 M380 304 L392 284 L404 304 M404 304 L416 284 L428 304 M428 304 L440 284 L452 304 M452 304 L464 284 L476 304 M476 304 L488 284 L500 304 M500 304 L512 284 L524 304 M524 304 L536 284 L548 304 M548 304 L560 284 L572 304 M572 304 L584 284 L596 304 M596 304 L608 284 L620 304 M620 304 L632 284 L644 304 M644 304 L656 284 L668 304 M668 304 L680 284 L692 304 M692 304 L704 284 L716 304 M716 304 L728 284 L740 304 M740 304 L752 284 L756 304" fill="none" stroke="#a9bfb2" stroke-width="2" stroke-linejoin="round"/>
  <path d="M44 284 L756 284 M44 304 L756 304" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <g class="pulse">
    <path d="M400 196 L400 262" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round"/>
    <path d="M390 250 L400 270 L410 250 Z" fill="#f0a173"/>
  </g>
  <path d="M250 28 L550 28 M250 20 L250 36 M550 20 L550 36" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M250 28 l12 -5 v10 Z M550 28 l-12 -5 v10 Z" fill="#a9bfb2"/>
</svg>
```
