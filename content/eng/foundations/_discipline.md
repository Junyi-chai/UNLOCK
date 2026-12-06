---
title: Foundations
tagline: The maths and physics behind everything engineers build.
order: 0
requires: none
builds: drone, model rocket, bridge, robot arm, go-kart, solar charger, speaker, water rocket, rc plane, weather station
---
Every engineer, whatever they build, works with the same small set of tools: units that keep numbers honest, vectors for forces and motion, calculus for anything that changes, and the laws of mechanics and electricity. This course builds those tools from strong school level to first-year university level, always through real problems. You will size a beam, find the tension in the stays of a bridge, follow a rocket as it burns its fuel and time a capacitor as it charges. Every other engineering course here starts from these eight lessons.

```cover
<svg viewBox="0 0 800 480">
  <defs>
    <marker id="ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
    <marker id="vec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <path d="M100 60V400M180 60V400M260 60V400M340 60V400M420 60V400M500 60V400M580 60V400M660 60V400M740 60V400M100 80H740M100 160H740M100 240H740M100 320H740M100 400H740" fill="none" stroke="#2f6b54" stroke-width="2" opacity="0.45"/>
  <rect x="440" y="278.9" width="40" height="121.1" fill="#2f6b54" stroke="#4f9a6e" stroke-width="2"/>
  <rect x="480" y="255.1" width="40" height="144.9" fill="#2f6b54" stroke="#4f9a6e" stroke-width="2"/>
  <rect x="520" y="228.9" width="40" height="171.1" fill="#2f6b54" stroke="#4f9a6e" stroke-width="2"/>
  <rect x="560" y="200.2" width="40" height="199.8" fill="#2f6b54" stroke="#4f9a6e" stroke-width="2"/>
  <rect x="600" y="169.0" width="40" height="231.0" fill="#2f6b54" stroke="#4f9a6e" stroke-width="2"/>
  <rect x="640" y="135.3" width="40" height="264.7" fill="#2f6b54" stroke="#4f9a6e" stroke-width="2"/>
  <line x1="100" y1="400" x2="752" y2="400" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ax)"/>
  <line x1="100" y1="400" x2="100" y2="48" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#ax)"/>
  <path d="M140 400v8M180 400v8M220 400v8M260 400v14M300 400v8M340 400v8M380 400v8M420 400v14M460 400v8M500 400v8M540 400v8M580 400v14M620 400v8M660 400v8M700 400v8M100 360h-8M100 320h-8M100 280h-8M100 240h-14M100 200h-8M100 160h-8M100 120h-8M100 80h-14" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M100 380.0 L120 379.7 L140 378.8 L160 377.2 L180 375.0 L200 372.2 L220 368.8 L240 364.7 L260 360.0 L280 354.7 L300 348.8 L320 342.2 L340 335.0 L360 327.2 L380 318.8 L400 309.8 L420 300.1 L440 289.8 L460 278.9 L480 267.3 L500 255.1 L520 242.3 L540 228.9 L560 214.9 L580 200.2 L600 184.9 L620 169.0 L640 152.4 L660 135.3 L680 117.5 L700 99.0 L720 80.0" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path class="flow" d="M100 380.0 L120 379.7 L140 378.8 L160 377.2 L180 375.0 L200 372.2 L220 368.8 L240 364.7 L260 360.0 L280 354.7 L300 348.8 L320 342.2 L340 335.0 L360 327.2 L380 318.8 L400 309.8 L420 300.1 L440 289.8 L460 278.9 L480 267.3 L500 255.1 L520 242.3 L540 228.9 L560 214.9 L580 200.2 L600 184.9 L620 169.0 L640 152.4 L660 135.3 L680 117.5 L700 99.0 L720 80.0" fill="none" stroke="#1b3a2d" stroke-width="2" stroke-linecap="round"/>
  <line x1="170" y1="389.4" x2="470" y2="295.7" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <line x1="300" y1="348.8" x2="300" y2="400" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 7"/>
  <circle class="pulse" cx="300" cy="348.8" r="9" fill="#f0a173" stroke="#1b3a2d" stroke-width="2.5"/>
  <line x1="170" y1="250" x2="350" y2="250" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="7 6"/>
  <line x1="350" y1="250" x2="350" y2="115" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="7 6"/>
  <path d="M334 250V234H350" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M222 250A52 52 0 0 0 211.6 218.8" fill="none" stroke="#a9bfb2" stroke-width="2.5"/>
  <line x1="170" y1="250" x2="344" y2="119.5" stroke="#eef3e2" stroke-width="5" stroke-linecap="round" marker-end="url(#vec)"/>
  <circle cx="170" cy="250" r="7" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/>
</svg>
```
