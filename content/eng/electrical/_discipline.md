---
title: Electrical and electronic engineering
tagline: Circuits, chips and machines that move energy and information.
order: 2
requires: foundations/units, foundations/derivatives, foundations/integrals, foundations/circuits
builds: robot, drone, e-bike, phone charger, power supply, audio amplifier, guitar pedal, radio, weather station, motor controller, battery pack, solar charger, led lamp, electric car, sensor circuit, arduino project
---
Electrical and electronic engineers make electric charge do useful work. At one end of the scale they design the generators, transformers and power lines that carry gigawatts across a country. At the other they place billions of transistors on a chip the size of a fingernail. In between are the charger that turns mains voltage into five volts for a phone, the amplifier that lifts a heartbeat signal out of the noise, and the inverter that drives the motor of an electric car. This course takes you from Kirchhoff's laws to a spinning motor under your control.

```cover
<svg viewBox="0 0 800 480">
  <rect x="44" y="70" width="432" height="340" rx="14" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2.5"/>
  <circle cx="62" cy="88" r="5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <circle cx="62" cy="392" r="5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <circle cx="458" cy="392" r="5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <circle cx="458" cy="84" r="5" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <path d="M188 191H180L170 181V137" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 205H155L135 185V137" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 219H134L100 185V137" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100 103V92H235L255 112H270" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M135 103V92" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M170 103V92" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M225 168V142" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M225 114V92" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M309 168V141" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 261H165L132 294" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 289H176L164 301V378H150" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M239 312V337" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M253 312V337" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M267 312V337" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M281 312V337" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M239 389V398H205" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M281 389V398H330L342 386V369" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M332 289H336L342 295V351" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M332 205H350L370 185V160H388" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M332 233H360L367 240H388" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M332 261H350L370 281V320H388" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M432 160H455" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M432 240H455" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M432 320H455" fill="none" stroke="#a9bfb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M330 112H414" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M405 112V140" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M405 180V220" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M405 260V300" fill="none" stroke="#f0a173" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="225" cy="92" r="4" fill="#a9bfb2" stroke="none" stroke-width="0"/>
  <circle cx="135" cy="92" r="4" fill="#a9bfb2" stroke="none" stroke-width="0"/>
  <circle cx="170" cy="92" r="4" fill="#a9bfb2" stroke="none" stroke-width="0"/>
  <circle cx="205" cy="398" r="4" fill="#a9bfb2" stroke="none" stroke-width="0"/>
  <circle cx="405" cy="112" r="4" fill="#f0a173" stroke="none" stroke-width="0"/>
  <rect x="91" y="103" width="18" height="34" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="91" y="103" width="18" height="7" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="91" y="130" width="18" height="7" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="126" y="103" width="18" height="34" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="126" y="103" width="18" height="7" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="126" y="130" width="18" height="7" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="161" y="103" width="18" height="34" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/>
  <rect x="161" y="103" width="18" height="7" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="161" y="130" width="18" height="7" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="217" y="114" width="16" height="28" rx="2" fill="#4f9a6e" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="300" cy="112" r="30" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="300" cy="112" r="11" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <line x1="312" y1="112" x2="328.4" y2="117.8" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="310.4" y1="118" x2="321.7" y2="131.2" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="306" y1="122.4" x2="309.2" y2="139.5" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="300" y1="124" x2="294.2" y2="140.4" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="294" y1="122.4" x2="280.8" y2="133.7" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="289.6" y1="118" x2="272.5" y2="121.2" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="288" y1="112" x2="271.6" y2="106.2" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="289.6" y1="106" x2="278.3" y2="92.8" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="294" y1="101.6" x2="290.8" y2="84.5" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="300" y1="100" x2="305.8" y2="83.6" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="306" y1="101.6" x2="319.2" y2="90.3" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="310.4" y1="106" x2="327.5" y2="102.8" stroke="#f0a173" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="110" cy="320" r="32" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <path d="M90.1 294.9A32 32 0 0 0 90.1 345.1Z" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="110" cy="320" r="13" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="84" y="372" width="12" height="12" fill="#e4eeb2" stroke="#eef3e2" stroke-width="1.5"/>
  <rect x="102" y="372" width="12" height="12" fill="#e4eeb2" stroke="#eef3e2" stroke-width="1.5"/>
  <rect x="120" y="372" width="12" height="12" fill="#e4eeb2" stroke="#eef3e2" stroke-width="1.5"/>
  <rect x="138" y="372" width="12" height="12" fill="#e4eeb2" stroke="#eef3e2" stroke-width="1.5"/>
  <rect x="414" y="94" width="36" height="42" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="432" cy="107" r="7" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="432" cy="124" r="7" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2"/>
  <path d="M427 102L437 112" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M427 119L437 129" fill="none" stroke="#eef3e2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 191H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 191H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M211 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M211 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 205H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 205H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M225 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M225 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 219H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 219H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M239 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M239 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 233H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 233H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M253 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M253 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 247H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 247H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M267 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M267 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 261H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 261H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M281 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M281 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 275H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 275H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M295 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M295 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M188 289H200" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M320 289H332" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M309 168V180" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M309 300V312" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="200" y="180" width="120" height="120" rx="5" fill="#2f6b54" stroke="#eef3e2" stroke-width="3"/>
  <rect x="228" y="208" width="64" height="64" rx="3" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <circle cx="216" cy="196" r="4" fill="#e4eeb2" stroke="none" stroke-width="0"/>
  <path d="M240 232H280M240 248H280M252 220V260M268 220V260" fill="none" stroke="#4f9a6e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M239 337V345" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M239 381V389" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M253 337V345" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M253 381V389" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M267 337V345" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M267 381V389" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M281 337V345" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M281 381V389" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="230" y="345" width="60" height="36" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="239" cy="372" r="3" fill="#e4eeb2" stroke="none" stroke-width="0"/>
  <circle cx="342" cy="360" r="9" fill="#e4eeb2" stroke="#eef3e2" stroke-width="2"/>
  <rect x="388" y="140" width="34" height="40" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="422" y="146" width="10" height="28" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="405" cy="160" r="6" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="388" y="220" width="34" height="40" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="422" y="226" width="10" height="28" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="405" cy="240" r="6" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="388" y="300" width="34" height="40" rx="3" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <rect x="422" y="306" width="10" height="28" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/>
  <circle cx="405" cy="320" r="6" fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2"/>
  <circle cx="459" cy="160" r="7" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <circle cx="459" cy="240" r="7" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <circle cx="459" cy="320" r="7" fill="#1b3a2d" stroke="#e4eeb2" stroke-width="2.5"/>
  <path d="M466 160C506 160 506 181 538 181" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="flow"/>
  <path d="M466 240H522" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="flow"/>
  <path d="M466 320C506 320 506 299 538 299" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="flow"/>
  <circle cx="640" cy="240" r="111" fill="none" stroke="#2f6b54" stroke-width="14"/>
  <circle cx="640" cy="240" r="118" fill="none" stroke="#eef3e2" stroke-width="3"/>
  <circle cx="640" cy="240" r="104" fill="none" stroke="#eef3e2" stroke-width="2.5"/>
  <g transform="translate(640 240) rotate(0)"><rect x="70" y="-23" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="70" y="10" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="64" y="-9" width="41" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/><rect x="59" y="-21" width="7" height="42" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/></g>
  <g transform="translate(640 240) rotate(60)"><rect x="70" y="-23" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="70" y="10" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="64" y="-9" width="41" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/><rect x="59" y="-21" width="7" height="42" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/></g>
  <g transform="translate(640 240) rotate(120)"><rect x="70" y="-23" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="70" y="10" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="64" y="-9" width="41" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/><rect x="59" y="-21" width="7" height="42" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/></g>
  <g transform="translate(640 240) rotate(180)"><rect x="70" y="-23" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="70" y="10" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="64" y="-9" width="41" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/><rect x="59" y="-21" width="7" height="42" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/></g>
  <g transform="translate(640 240) rotate(240)"><rect x="70" y="-23" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="70" y="10" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="64" y="-9" width="41" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/><rect x="59" y="-21" width="7" height="42" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/></g>
  <g transform="translate(640 240) rotate(300)"><rect x="70" y="-23" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="70" y="10" width="30" height="13" rx="2" fill="#f0a173" stroke="#eef3e2" stroke-width="1.5"/><rect x="64" y="-9" width="41" height="18" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/><rect x="59" y="-21" width="7" height="42" rx="2" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/></g>
  <g class="spin"><circle cx="640" cy="240" r="53" fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5"/><path d="M691.7 245.4A52 52 0 0 1 645.4 291.7L644 277.8A38 38 0 0 0 677.8 244Z" fill="#e4eeb2" stroke="#eef3e2" stroke-width="1.5"/><path d="M634.6 291.7A52 52 0 0 1 588.3 245.4L602.2 244A38 38 0 0 0 636 277.8Z" fill="#4f9a6e" stroke="#eef3e2" stroke-width="1.5"/><path d="M588.3 234.6A52 52 0 0 1 634.6 188.3L636 202.2A38 38 0 0 0 602.2 236Z" fill="#e4eeb2" stroke="#eef3e2" stroke-width="1.5"/><path d="M645.4 188.3A52 52 0 0 1 691.7 234.6L677.8 236A38 38 0 0 0 644 202.2Z" fill="#4f9a6e" stroke="#eef3e2" stroke-width="1.5"/><circle cx="640" cy="240" r="36" fill="#2f6b54" stroke="#eef3e2" stroke-width="2"/><circle cx="640" cy="240" r="12" fill="#a9bfb2" stroke="#eef3e2" stroke-width="2"/></g>
</svg>
```
