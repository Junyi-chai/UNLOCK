---
title: Biomedical engineering
tagline: Engineering for the human body, from implants to scanners and sensors.
order: 9
requires: foundations/units, foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/circuits
builds: heart rate monitor, pulse oximeter, ecg monitor, prosthetic hand, muscle sensor, step counter, exoskeleton glove, posture sensor, fitness tracker, prosthetic leg, blood pressure monitor, ultrasound distance sensor, smartwatch, stethoscope
---
Biomedical engineers apply mechanics, electronics and materials science to the human body. They work out the forces in joints and the flow of blood, design amplifiers that pick a millivolt heartbeat out of mains hum, and choose materials that can live inside a person for decades. The artificial hip, the CT and MRI scanners in every large hospital, and the pulse oximeter clipped to a fingertip all come from this field. This course takes you from a free-body diagram of the forearm to the signal chain inside a smartwatch.

```cover
<svg viewBox="0 0 800 480">
  <defs><clipPath id="det"><circle cx="690" cy="120" r="66"/></clipPath></defs>
  <g stroke="#2f6b54" stroke-width="2" stroke-linecap="round"><line x1="40" y1="412" x2="40" y2="424"/><line x1="80" y1="412" x2="80" y2="424"/><line x1="120" y1="412" x2="120" y2="424"/><line x1="160" y1="412" x2="160" y2="424"/><line x1="200" y1="408" x2="200" y2="424"/><line x1="240" y1="412" x2="240" y2="424"/><line x1="280" y1="412" x2="280" y2="424"/><line x1="320" y1="412" x2="320" y2="424"/><line x1="360" y1="412" x2="360" y2="424"/><line x1="400" y1="408" x2="400" y2="424"/><line x1="440" y1="412" x2="440" y2="424"/><line x1="480" y1="412" x2="480" y2="424"/><line x1="520" y1="412" x2="520" y2="424"/><line x1="560" y1="412" x2="560" y2="424"/><line x1="600" y1="408" x2="600" y2="424"/><line x1="640" y1="412" x2="640" y2="424"/><line x1="680" y1="412" x2="680" y2="424"/><line x1="720" y1="412" x2="720" y2="424"/><line x1="760" y1="412" x2="760" y2="424"/></g>
  <line x1="10" y1="360" x2="790" y2="360" stroke="#2f6b54" stroke-width="1.5" stroke-dasharray="3 7"/>
  <path d="M10 360 L20 360 Q35 334 50 360 L148 360 Q158 346 168 360 L178 360 L183 368 L192 270 L201 382 L206 360 L220 360 Q235 334 250 360 L348 360 Q358 346 368 360 L378 360 L383 368 L392 270 L401 382 L406 360 L420 360 Q435 334 450 360 L548 360 Q558 346 568 360 L578 360 L583 368 L592 270 L601 382 L606 360 L620 360 Q635 334 650 360 L748 360 Q758 346 768 360 L790 360" fill="none" stroke="#4f9a6e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
  <path class="flow" d="M10 360 L20 360 Q35 334 50 360 L148 360 Q158 346 168 360 L178 360 L183 368 L192 270 L201 382 L206 360 L220 360 Q235 334 250 360 L348 360 Q358 346 368 360 L378 360 L383 368 L392 270 L401 382 L406 360 L420 360 Q435 334 450 360 L548 360 Q558 346 568 360 L578 360 L583 368 L592 270 L601 382 L606 360 L620 360 Q635 334 650 360 L748 360 Q758 346 768 360 L790 360" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <g transform="translate(50 0)">
    <path d="M388 94 C404 66 380 30 310 24 C250 20 200 50 192 110 C186 170 240 240 296 232 C312 228 318 205 312 186 Z" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="3" stroke-linejoin="round"/>
    <g fill="#12291f" stroke="#4f9a6e" stroke-width="1.5">
      <circle cx="262" cy="74" r="7"/><circle cx="302" cy="54" r="5"/><circle cx="232" cy="112" r="6"/><circle cx="246" cy="160" r="7"/><circle cx="340" cy="60" r="6"/><circle cx="272" cy="196" r="5"/><circle cx="268" cy="118" r="4"/>
    </g>
    <path d="M378 218 L432 154 C446 138 466 126 482 130 C504 136 514 156 512 180 C510 220 504 260 500 300 L494 456 L476 448 L458 460 L438 448 L418 458 L414 350 C412 310 404 270 378 218 Z" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="3" stroke-linejoin="round"/>
    <path d="M398 226 L436 180 C452 162 474 152 486 162 C496 172 496 200 494 230 L484 320 L480 436 L430 436 L430 350 C428 310 420 272 398 226 Z" fill="#12291f" stroke="#4f9a6e" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M395 198 C410 230 432 262 438 300 L450 414 Q456 426 462 414 L472 300 C476 250 462 200 415 174 Z" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M366.6 166.7 L379.4 151.3 L414.6 174.5 L395.4 197.5 Z" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="385.7" y1="209" x2="424.3" y2="163" stroke="#eef3e2" stroke-width="7" stroke-linecap="round"/>
    <path d="M386 97.1 A56 56 0 0 0 314 182.9 Z" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M380.9 103.2 A48 48 0 0 0 319.1 176.8 Z" fill="#4f9a6e" stroke="#eef3e2" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="350" cy="140" r="40" fill="#e4eeb2" stroke="#eef3e2" stroke-width="2.5"/>
    <g stroke="#4f9a6e" stroke-width="1.5" stroke-dasharray="16 5 3 5" fill="none">
      <line x1="285" y1="85.4" x2="446" y2="220.6"/><line x1="456" y1="112" x2="456" y2="474"/>
    </g>
    <circle cx="350" cy="140" r="5" fill="#f0a173"/>
    <circle cx="341" cy="89" r="14" fill="none" stroke="#e4eeb2" stroke-width="2"/>
  </g>
  <path d="M401 79 L440 44 L614 44 L643 73" fill="none" stroke="#e4eeb2" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="690" cy="120" r="66" fill="#1b3a2d"/>
  <g clip-path="url(#det)">
    <g fill="#12291f" stroke="#4f9a6e" stroke-width="1.5"><circle cx="650" cy="84" r="7"/><circle cx="676" cy="66" r="5"/><circle cx="636" cy="116" r="5"/></g>
    <circle cx="790" cy="220" r="160" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2.5"/>
    <circle cx="790" cy="220" r="143" fill="#4f9a6e" stroke="#eef3e2" stroke-width="1.5"/>
    <circle cx="790" cy="220" r="118" fill="#e4eeb2"/>
    <circle class="pulse" cx="790" cy="220" r="120" fill="none" stroke="#f0a173" stroke-width="5"/>
  </g>
  <circle cx="690" cy="120" r="66" fill="none" stroke="#e4eeb2" stroke-width="3"/>
</svg>
```
