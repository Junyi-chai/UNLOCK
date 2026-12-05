# Engineering syllabus

The ids, order and prerequisites below are fixed: other lessons link to them. Titles may be polished.
File name = `NN-<id>.md` inside `content/eng/<course>/`.

## foundations (order 0, requires: none) — "Foundations"
The maths and physics every engineering course here assumes. Start from strong secondary-school level and end at
first-year university level. Each lesson must use engineering examples, not abstract ones.
1. `units` — Units, dimensions and estimation: SI, dimensional analysis, Buckingham-pi idea, significant figures, uncertainty, Fermi estimates. prereq: none
2. `vectors` — Vectors: components, dot and cross products, resolving forces, moments as cross products, relative velocity. prereq: units
3. `derivatives` — Rates of change: derivatives as rates, rules, optimisation, linear approximation, related rates, partial derivatives idea. prereq: units
4. `integrals` — Accumulation and differential equations: integrals as sums, areas and work, centroids, first-order ODEs (exponential decay/growth), numerical integration. prereq: derivatives
5. `newton` — Newton's laws and free-body diagrams: kinematics with calculus, FBDs, friction, drag, circular motion, momentum and impulse. prereq: vectors, derivatives
6. `energy` — Work, energy and power: work as an integral, kinetic and potential energy, conservation, power, efficiency, energy methods versus force methods. prereq: newton, integrals
7. `rotation` — Torque, rotation and equilibrium: moments, centre of mass, static equilibrium, moment of inertia, rotational dynamics, angular momentum. prereq: newton, integrals
8. `circuits` — Charge, current, voltage and resistance: fields and potential, Ohm's law, resistivity, power, series and parallel, internal resistance, measurement. prereq: units, energy

## mechanical (order 1) — "Mechanical engineering"
requires: foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/energy, foundations/rotation
1. `statics` — Statics of rigid bodies: equilibrium in 2D and 3D, supports and reactions, frames and machines, friction, wedges and belts. prereq: none
2. `dynamics` — Dynamics: particle and rigid-body motion, polar coordinates, moment of inertia, work-energy and impulse-momentum methods, gyroscopic effects idea. prereq: statics
3. `solid-mechanics` — Mechanics of materials: stress and strain, axial members, torsion of shafts, combined loading, safety factors, stress concentration, fatigue. prereq: statics
4. `thermodynamics` — Thermodynamics: properties, first law for closed and open systems, second law and entropy, Carnot, Otto and Brayton cycles. prereq: dynamics
5. `fluid-mechanics` — Fluid mechanics: hydrostatics, continuity, Bernoulli, momentum, viscosity, Reynolds number, pipe friction and pump sizing. prereq: thermodynamics
6. `vibrations` — Mechanical vibrations: mass-spring-damper, free and forced response, resonance, isolation, vibration absorbers. prereq: dynamics

## electrical (order 2) — "Electrical and electronic engineering"
requires: foundations/units, foundations/derivatives, foundations/integrals, foundations/circuits
1. `dc-analysis` — DC circuit analysis: Kirchhoff's laws, nodal and mesh analysis, superposition, Thévenin and Norton, maximum power transfer. prereq: none
2. `transients` — Capacitors, inductors and transients: energy storage, RC and RL step response, time constants, second-order RLC. prereq: dc-analysis
3. `ac-circuits` — AC circuits: phasors, impedance, power factor, resonance, filters and Bode plots, three-phase idea. prereq: transients
4. `semiconductors` — Semiconductor devices: pn junction, diodes and rectifiers, BJT and MOSFET as switches and amplifiers, thermal limits. prereq: dc-analysis
5. `op-amps` — Op-amps and signal conditioning: ideal op-amp rules, amplifiers, active filters, instrumentation amplifiers, comparators, real limits. prereq: ac-circuits, semiconductors
6. `electric-machines` — Electric machines and drives: magnetic circuits, DC and brushless motors, back-EMF, torque-speed curves, PWM, H-bridges and ESCs. prereq: transients, semiconductors

## aerospace (order 3) — "Aerospace engineering"
requires: foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/energy, foundations/rotation
1. `atmosphere` — The atmosphere and aerodynamic forces: standard atmosphere, dynamic pressure, dimensional analysis, Reynolds and Mach numbers, force coefficients. prereq: none
2. `lift` — Lift: aerofoils, pressure distribution, circulation, thin-aerofoil results, finite wings, aspect ratio, stall. prereq: atmosphere
3. `drag-performance` — Drag and performance: drag polar, lift-to-drag ratio, glide, power required, range and endurance (Breguet). prereq: lift
4. `propulsion` — Propulsion: momentum theory for propellers and rotors, hover power, blade-element idea, jet thrust and efficiency. prereq: atmosphere
5. `stability-control` — Stability and control: trim, static margin, neutral point, control surfaces, quadcopter dynamics and motor mixing. prereq: lift, propulsion
6. `rockets-orbits` — Rockets and orbits: thrust and specific impulse, Tsiolkovsky equation, staging, orbital speed, vis-viva, Hohmann transfer. prereq: propulsion

## civil (order 4) — "Civil and structural engineering"
requires: foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/rotation
1. `loads` — Loads, supports and load paths: dead, live, wind and seismic loads, distributed loads, reactions, determinacy and stability, load factors. prereq: none
2. `trusses` — Trusses: method of joints, method of sections, zero-force members, real bridges and roofs. prereq: loads
3. `beams` — Beams: shear force and bending moment diagrams, relations between load, shear and moment, influence of supports. prereq: loads
4. `bending` — Bending stress and deflection: second moment of area, flexure formula, shear stress, Euler-Bernoulli deflection, why I-beams work. prereq: beams
5. `buckling` — Columns and buckling: Euler load, effective length, slenderness, imperfections, real collapses and design curves. prereq: bending
6. `geotechnics` — Soil, water and foundations: hydrostatic and earth pressure, effective stress, bearing capacity, retaining walls, dams, settlement. prereq: loads

## robotics (order 5) — "Robotics and control engineering"
requires: foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/rotation, foundations/circuits
1. `modelling` — Modelling dynamic systems: first- and second-order models, time constant, damping ratio, step response, block diagrams, linearisation. prereq: none
2. `feedback` — Feedback and stability: open and closed loop, sensitivity, steady-state error, poles and stability, why feedback can oscillate. prereq: modelling
3. `pid` — PID control: the three terms, tuning methods, integral wind-up, derivative noise, discrete implementation, drone and line-follower loops. prereq: feedback
4. `estimation` — Sensors and state estimation: sensor models, noise and bias, IMUs, complementary filter, the Kalman filter idea, sensor fusion. prereq: modelling
5. `kinematics` — Robot kinematics: frames and rotation matrices, forward and inverse kinematics of arms, Jacobians, differential-drive robots, odometry. prereq: none
6. `actuators` — Actuators and drivetrains: servo, stepper and brushless motors, gear trains, torque-speed matching, reflected inertia, sizing a drive. prereq: modelling, kinematics

## computer (order 6) — "Computer and embedded systems engineering"
requires: foundations/units, foundations/derivatives, foundations/circuits
1. `digital-logic` — Digital logic: number systems, two's complement, Boolean algebra, Karnaugh maps, adders, flip-flops, state machines. prereq: none
2. `microcontrollers` — Microcontrollers: architecture, GPIO, timers, interrupts, PWM, power budgets, real-time constraints. prereq: digital-logic
3. `signals-sampling` — Sampling and digital signals: ADCs, quantisation, Nyquist and aliasing, anti-alias filters, moving-average and IIR filters. prereq: microcontrollers
4. `algorithms` — Algorithms and data structures for embedded systems: complexity, searching and sorting, queues and ring buffers, fixed-point arithmetic. prereq: digital-logic
5. `communication` — Communication links: UART, I2C, SPI, CAN, radio link budgets, error detection with parity and CRC, protocols. prereq: microcontrollers
6. `machine-learning` — Machine learning at the edge: linear regression, gradient descent, logistic classifiers, small neural networks, overfitting, running models on microcontrollers. prereq: algorithms, signals-sampling

## materials (order 7) — "Materials and chemical engineering"
requires: foundations/units, foundations/derivatives, foundations/integrals, foundations/energy
1. `structure-bonding` — Structure and bonding: atomic bonding, crystals and defects, microstructure, the families of materials and why they behave as they do. prereq: none
2. `mechanical-properties` — Mechanical properties and failure: stress-strain curves, yield, hardness, fracture toughness, fatigue, creep, material selection charts. prereq: structure-bonding
3. `polymers-composites` — Polymers and composites: chains and glass transition, viscoelasticity, rule of mixtures, laminates, 3D printing materials. prereq: mechanical-properties
4. `balances` — Mass and energy balances: process flow diagrams, stoichiometry, conversion and yield, recycle, energy balances with reaction. prereq: none
5. `heat-transfer` — Heat transfer: conduction, convection and radiation, thermal resistance, fins, transient cooling, heat exchangers. prereq: balances
6. `electrochemistry` — Electrochemistry, batteries and corrosion: cell potentials, Nernst equation, lithium-ion cells, capacity and C-rate, corrosion and protection. prereq: balances

## energy (order 8) — "Energy and environmental engineering"
requires: foundations/units, foundations/derivatives, foundations/integrals, foundations/energy, foundations/circuits
1. `energy-systems` — Energy systems: energy and power accounting, efficiency chains, capacity factor, load curves, levelised cost. prereq: none
2. `solar-pv` — Solar photovoltaics: solar geometry and irradiance, the cell I-V curve, maximum power point, array and battery sizing. prereq: energy-systems
3. `wind-hydro` — Wind and hydro power: power in a moving fluid, Betz limit, tip-speed ratio, power curves, hydro head and turbines. prereq: energy-systems
4. `storage-grids` — Storage and grids: battery, pumped-hydro and thermal storage, round-trip efficiency, inverters, balancing a grid. prereq: solar-pv
5. `heat-pumps-buildings` — Heat engines, heat pumps and buildings: Carnot limits, COP, heat loss, U-values, degree-days, passive design. prereq: energy-systems
6. `climate-lca` — Climate and life-cycle assessment: Earth's energy balance, radiative forcing, emission factors, life-cycle analysis of a product. prereq: energy-systems

## biomedical (order 9) — "Biomedical engineering"
requires: foundations/units, foundations/vectors, foundations/derivatives, foundations/integrals, foundations/newton, foundations/circuits
1. `biomechanics` — Biomechanics: the musculoskeletal system as levers, joint reaction forces, muscle mechanics, gait, impact and injury. prereq: none
2. `biofluids` — Blood flow: pressure and flow, Poiseuille's law, vessel compliance, the Windkessel model, pulsatile flow, artificial hearts and stents. prereq: biomechanics
3. `bioinstrumentation` — Bioinstrumentation: biopotentials, electrodes, the ECG, instrumentation amplifiers, filtering, electrical safety. prereq: none
4. `medical-imaging` — Medical imaging: X-ray attenuation and CT, ultrasound and acoustic impedance, MRI basics, resolution and dose. prereq: bioinstrumentation
5. `biomaterials` — Biomaterials and implants: biocompatibility, stress shielding, hip and knee implants, prosthetic limbs, tissue scaffolds. prereq: biomechanics
6. `biosensing` — Optical biosensing and wearables: Beer-Lambert law, pulse oximetry, photoplethysmography, glucose sensing, signal processing on the wrist. prereq: bioinstrumentation
