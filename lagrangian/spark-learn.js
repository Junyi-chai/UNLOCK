/* Games tab: study tools around the Spark games. This file adds to the games without changing them:
   a warm-up guess before play, a mistake log with the rule after play, a quick check, spaced replays,
   a mixed review across subjects, a pause button, and a summary Hamilton can read (window.LgGames).
   Research behind each part is listed in the "How the games help you learn" section it renders. */
(() => {
  const SP = window.SPARK; if (!SP || typeof document === 'undefined') return;
  const U = window.U, $ = s => document.querySelector(s), esc = U.esc;
  const KEY = 'lg-spark-learn-v1', DAY = 864e5, GAP = [1, 3, 7, 14, 30, 60], QN = 8;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let D; try { D = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { D = {}; } D.g = D.g || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const rec = id => D.g[id] || (D.g[id] = { plays: 0, right: 0, wrong: 0, step: 0, due: 0, last: 0, hist: [], mist: [], qr: 0, qn: 0 });
  const played = () => SP.games.filter(g => D.g[g.id] && (D.g[g.id].plays || D.g[g.id].qn));
  const acc = r => { const n = r.right + r.wrong; return n ? Math.round(100 * r.right / n) : null; };
  const isDue = r => r && r.due && r.due <= today();
  const whenDay = t => { const n = Math.round((t - today()) / DAY); return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : new Date(t).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }); };
  const game = id => SP.games.find(g => g.id === id);
  const subj = g => SP.SUBJECTS[g.subject][0];

  /* ---------- question bank: a rule and a question maker for every game ---------- */
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), P = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const m = n => n < 0 ? '−' + (-n) : String(n), pt = (x, y) => `(${m(x)}, ${m(y)})`, nz = () => P([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  // a question: the right answer, wrong answers (duplicates and copies of the answer are dropped), and why
  const Q = (q, right, wrong, why) => { right = String(right); const w = [...new Set(wrong.map(String))].filter(x => x !== right).slice(0, 3); const o = shuffle([right, ...w]); return { q, o, a: o.indexOf(right), why }; };
  const ELS = [['lithium', 3, 7], ['carbon', 6, 12], ['nitrogen', 7, 14], ['oxygen', 8, 16], ['fluorine', 9, 19], ['sodium', 11, 23], ['magnesium', 12, 24], ['aluminium', 13, 27], ['chlorine', 17, 35], ['potassium', 19, 39], ['calcium', 20, 40]];
  const IONS = [['magnesium ion, Mg²⁺', 12, 2], ['sodium ion, Na⁺', 11, 1], ['chloride ion, Cl⁻', 17, -1], ['oxide ion, O²⁻', 8, -2], ['aluminium ion, Al³⁺', 13, 3], ['calcium ion, Ca²⁺', 20, 2], ['fluoride ion, F⁻', 9, -1], ['potassium ion, K⁺', 19, 1], ['sulfide ion, S²⁻', 16, -2]];
  const SUBS = [['Water', 0, 100], ['Ethanol', -114, 78], ['Mercury', -39, 357], ['Iron', 1538, 2862], ['Oxygen', -219, -183], ['Bromine', -7, 59], ['Nitrogen', -210, -196], ['Copper', 1085, 2562], ['Sulfur', 115, 445], ['Lead', 327, 1749]];
  const PH = [['Lemon juice', 2], ['Vinegar', 3], ['Stomach acid', 1], ['Cola', 2.5], ['Black coffee', 5], ['Pure water', 7], ['Salt solution', 7], ['Baking soda solution', 9], ['Soap', 10], ['Toothpaste', 9], ['Bleach', 12.5], ['Oven cleaner', 14], ['Ammonia solution', 11]];
  const EQ = [['H₂ + O₂ → H₂O', '2, 1, 2', ['1, 1, 1', '2, 2, 2', '1, 2, 1'], '2H₂ + O₂ → 2H₂O has 4 H and 2 O on each side.'],
    ['Mg + O₂ → MgO', '2, 1, 2', ['1, 1, 1', '1, 2, 2', '2, 2, 2'], '2Mg + O₂ → 2MgO has 2 Mg and 2 O on each side.'],
    ['N₂ + H₂ → NH₃', '1, 3, 2', ['1, 1, 2', '2, 3, 2', '1, 3, 1'], 'N₂ + 3H₂ → 2NH₃ has 2 N and 6 H on each side.'],
    ['CH₄ + O₂ → CO₂ + H₂O', '1, 2, 1, 2', ['1, 1, 1, 2', '1, 2, 1, 1', '2, 2, 1, 2'], 'CH₄ + 2O₂ → CO₂ + 2H₂O has 1 C, 4 H and 4 O on each side.'],
    ['Na + Cl₂ → NaCl', '2, 1, 2', ['1, 1, 1', '1, 1, 2', '2, 2, 2'], '2Na + Cl₂ → 2NaCl has 2 Na and 2 Cl on each side.'],
    ['Al + O₂ → Al₂O₃', '4, 3, 2', ['2, 3, 1', '4, 3, 4', '2, 3, 2'], '4Al + 3O₂ → 2Al₂O₃ has 4 Al and 6 O on each side.'],
    ['Fe + Cl₂ → FeCl₃', '2, 3, 2', ['1, 3, 1', '2, 2, 2', '1, 1, 1'], '2Fe + 3Cl₂ → 2FeCl₃ has 2 Fe and 6 Cl on each side.']];
  const SEP = [['sand and water', 'the sand', 0], ['muddy water', 'clear water without the mud', 0], ['salt water', 'the salt', 1], ['copper sulfate solution', 'copper sulfate crystals', 1], ['sea water', 'pure drinking water', 2], ['ethanol and water', 'the ethanol', 2], ['the inks in a black pen', 'the separate colours', 3], ['food colouring', 'the separate dyes', 3], ['iron filings and sulfur', 'the iron', 4], ['rice and flour', 'the rice', 5], ['gravel and sand', 'the gravel', 5]];
  const SEPN = ['Filtration', 'Evaporation', 'Distillation', 'Chromatography', 'A magnet', 'Sieving'];
  const SEPW = ['The solid does not dissolve, so filter paper catches it while the liquid runs through.', 'The solid is dissolved. Heating drives the water off and leaves the solid behind.', 'The liquid boils, the vapour cools in the condenser, and pure liquid is collected.', 'The dyes travel up the paper at different speeds, so they spread apart.', 'Iron is magnetic and the other substance is not.', 'The pieces are different sizes: the big ones stay in the sieve and the small ones fall through.'];
  const CHAINS = [['Grass', 'Rabbit', 'Fox'], ['Pondweed', 'Tadpole', 'Diving beetle', 'Perch'], ['Phytoplankton', 'Zooplankton', 'Herring', 'Seal'], ['Oak leaves', 'Caterpillar', 'Blue tit', 'Sparrowhawk'], ['Grass', 'Zebra', 'Lion'], ['Algae', 'Water flea', 'Stickleback', 'Pike']];
  const ROLE = ['the producer', 'the primary consumer', 'the secondary consumer', 'the tertiary consumer'];
  const ORG = [['heart', 'Circulatory', 'pumps blood around the body'], ['lungs', 'Respiratory', 'swap oxygen and carbon dioxide with the blood'], ['brain', 'Nervous', 'controls the body using nerve signals'], ['stomach', 'Digestive', 'churns food with acid'], ['small intestine', 'Digestive', 'absorbs most of the nutrients from digested food'], ['large intestine', 'Digestive', 'absorbs water from what is left'], ['liver', 'Digestive', 'makes bile'], ['kidneys', 'Excretory', 'filter the blood to make urine'], ['bladder', 'Excretory', 'stores urine'], ['thigh bone', 'Skeletal', 'supports the body']];
  const SYS = ['Circulatory', 'Respiratory', 'Nervous', 'Digestive', 'Excretory', 'Skeletal'];
  const PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };

  const BANK = {
    'multiple-meteor': { rule: 'A multiple of n is in the n times table: it divides by n with no remainder.', q() {
      const n = R(3, 9), k = R(3, 12), v = n * k;
      if (Math.random() < .5) return Q(`Which number is a multiple of ${n}?`, v, [v + 1, v - 1, v + R(2, n - 1)].filter(x => x % n), `${n} × ${k} = ${v}. The others leave a remainder when you divide by ${n}.`);
      const odd = P([v + 1, v - 1, v + 2].filter(x => x % n));
      return Q(`Which number is NOT a multiple of ${n}?`, odd, [n * R(2, 4), n * R(5, 8), n * R(9, 12)], `${odd} ÷ ${n} leaves a remainder of ${odd % n}. The others are in the ${n} times table.`); } },
    'fraction-pizza': { rule: 'a/b of a pizza cut into N slices is a × (N ÷ b) slices. Equivalent fractions multiply the top and bottom by the same number.', q() {
      if (Math.random() < .6) { const N = P([6, 8, 10, 12]), b = P([2, 3, 4, 5, 6].filter(d => N % d === 0 && d < N)), a = R(1, b - 1), k = N / b * a;
        return Q(`A pizza is cut into ${N} equal slices. How many slices make ${a}/${b} of it?`, k, [a, b, N - k, k + 1].filter(x => x > 0), `Each 1/${b} is ${N} ÷ ${b} = ${N / b} slices, so ${a}/${b} is ${a} × ${N / b} = ${k} slices.`); }
      const b = P([3, 4, 5]), a = R(1, b - 1), k = R(2, 4);
      return Q(`Which fraction is equal to ${a}/${b}?`, `${a * k}/${b * k}`, [`${a + k}/${b + k}`, `${a * k}/${b}`, `${b}/${a}`], `Multiply the top and the bottom by the same number: ${a} × ${k} = ${a * k} and ${b} × ${k} = ${b * k}.`); } },
    'equation-racer': { rule: 'Do the same to both sides: undo adding and subtracting first, then multiplying and dividing, until x is on its own.', q() {
      const a = R(2, 9), x = P([-4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), b = R(1, 15), c = a * x + b;
      return Q(`Solve ${a}x + ${b} = ${m(c)}`, m(x), [(c + b) / a, c / a - b, c - b, x + 1, -x].filter(Number.isInteger).map(m), `Subtract ${b} from both sides: ${a}x = ${m(c - b)}. Then divide by ${a}: x = ${m(x)}.`); } },
    'angle-cannon': { rule: 'Angles on a straight line add to 180°, around a point to 360°, in a triangle to 180°. Vertically opposite angles are equal.', q() {
      const t = R(0, 3);
      if (t === 0) { const x = R(25, 155); return Q(`Two angles sit on a straight line. One is ${x}°. What is the other?`, 180 - x + '°', [x + '°', 360 - x + '°', Math.abs(90 - x) + '°'], `Angles on a straight line add up to 180°: 180 − ${x} = ${180 - x}°.`); }
      if (t === 1) { const p = R(30, 80); let q = R(30, 80); if (p + q === 90) q++; return Q(`A triangle has angles of ${p}° and ${q}°. What is the third angle?`, 180 - p - q + '°', [360 - p - q + '°', p + q + '°', 180 - p + '°'], `The angles in a triangle add up to 180°: 180 − ${p} − ${q} = ${180 - p - q}°.`); }
      if (t === 2) { const x = R(25, 80); return Q(`Two straight lines cross. One of the angles is ${x}°. What is the angle vertically opposite it?`, x + '°', [180 - x + '°', 360 - x + '°', 90 - x + '°'], `Vertically opposite angles are equal, so it is also ${x}°.`); }
      const top = 10 * R(2, 14); return Q(`An isosceles triangle has a top angle of ${top}°. What is each base angle?`, (180 - top) / 2 + '°', [top + '°', 180 - top + '°', (360 - top) / 2 + '°'], `The two base angles are equal and all three add to 180°: (180 − ${top}) ÷ 2 = ${(180 - top) / 2}°.`); } },
    'coordinate-dig': { rule: 'In (x, y), go along the x-axis first, then up or down. Reflecting in the x-axis changes the sign of y; reflecting in the y-axis changes the sign of x.', q() {
      const x = nz(), y = nz(), t = R(0, 3);
      if (t === 0) return Q(`Reflect ${pt(x, y)} in the x-axis. Where does it land?`, pt(x, -y), [pt(-x, y), pt(-x, -y), pt(y, x)], 'Reflecting in the x-axis keeps x the same and changes the sign of y.');
      if (t === 1) return Q(`Reflect ${pt(x, y)} in the y-axis. Where does it land?`, pt(-x, y), [pt(x, -y), pt(-x, -y), pt(y, x)], 'Reflecting in the y-axis keeps y the same and changes the sign of x.');
      if (t === 2) { const dx = R(1, 4), dy = R(1, 4); return Q(`Translate ${pt(x, y)} by ${dx} right and ${dy} up. Where does it land?`, pt(x + dx, y + dy), [pt(x + dy, y + dx), pt(x - dx, y - dy), pt(x + dx, y - dy)], `Right adds to x and up adds to y: ${pt(x + dx, y + dy)}.`); }
      const a = R(1, 5), b = R(1, 5) * -1; return Q(`Which point is ${a} along to the right and ${-b} down from (0, 0)?`, pt(a, b), [pt(b, a), pt(-b, -a), pt(a, -b)], `Along first gives x = ${a}; down gives a negative y = ${m(b)}. So ${pt(a, b)}.`); } },
    'gravity-lander': { rule: 'Weight = mass × g. When thrust equals weight the forces are balanced and the speed stays the same; more thrust than weight slows a fall.', q() {
      const t = R(0, 2);
      if (t === 0) { const w = P([['the Moon', 1.6], ['Mars', 3.7], ['Venus', 8.9], ['Earth', 10]]), ms = P([50, 60, 80, 100, 120]), W = Math.round(ms * w[1] * 10) / 10;
        return Q(`An astronaut has a mass of ${ms} kg and stands on ${w[0]}, where g = ${w[1]} N/kg. What is their weight?`, W + ' N', [ms + ' N', Math.round(ms / w[1] * 10) / 10 + ' N', W * 2 + ' N'], `Weight = mass × g = ${ms} × ${w[1]} = ${W} N.`); }
      if (t === 1) return Q('A lander is moving down. Its thrust becomes exactly equal to its weight. What happens next?', 'It keeps moving down at a steady speed', ['It stops at once', 'It speeds up as it falls', 'It starts to rise'], 'Balanced forces mean no change in speed. The lander keeps the speed it already has, so it carries on down at that speed.');
      return Q('An astronaut travels from Earth to the Moon. What happens to their mass and their weight?', 'Mass stays the same, weight goes down', ['Both go down', 'Mass goes down, weight stays the same', 'Both stay the same'], 'Mass is the amount of matter, so it does not change. Weight is the pull of gravity, and g on the Moon is about 1.6 N/kg instead of 10 N/kg.'); } },
    'mirror-maze': { rule: 'The angle of incidence equals the angle of reflection, both measured from the normal: the line at 90° to the mirror.', q() {
      const t = R(0, 2), x = 5 * R(3, 15);
      if (t === 0) return Q(`A ray hits a mirror with an angle of incidence of ${x}°, measured from the normal. What is the angle of reflection?`, x + '°', [90 - x + '°', 180 - x + '°', 2 * x + '°'], `The angle of reflection equals the angle of incidence: ${x}°.`);
      if (t === 1) return Q(`A ray meets a mirror at ${x}° to the mirror's surface. What is the angle of reflection, measured from the normal?`, 90 - x + '°', [x + '°', 180 - x + '°', 2 * x + '°'], `The normal is at 90° to the surface, so the ray is 90 − ${x} = ${90 - x}° from the normal, and it leaves at that angle too.`);
      return Q('In a ray diagram, what is the normal?', 'A line at 90° to the mirror where the ray hits it', ['The surface of the mirror', 'The path of the reflected ray', 'Any line drawn along the floor'], 'Angles of incidence and reflection are always measured from the normal, not from the mirror.'); } },
    'circuit-fixer': { rule: 'Current only flows round a complete loop. Metals and graphite conduct; plastic, rubber, wood and glass insulate. In a series circuit one break stops everything.', q() {
      const t = R(0, 2);
      if (t === 0) { const c = P(['A copper coin', 'An iron nail', 'Graphite pencil lead', 'Aluminium foil']); return Q('Which of these would let the bulb light if you used it to bridge a gap in a circuit?', c, shuffle(['A plastic ruler', 'A rubber', 'A wooden stick', 'A glass rod']), `${c.replace(/^An? /, '')} is a conductor, so charge can flow through it. Plastic, rubber, wood and glass are insulators.`); }
      if (t === 1) return Q('Three bulbs are in series. One bulb breaks. What happens?', 'All the bulbs go out', ['Only the broken bulb goes out', 'The other two get brighter', 'Nothing changes'], 'A series circuit has only one path, so a break anywhere stops the current everywhere.');
      return Q('A wire joins the + end of the battery straight to the − end, with no bulb on that path. What happens to the bulbs?', 'They go out: it is a short circuit', ['They get brighter', 'Nothing changes', 'Only the nearest bulb lights'], 'Current takes the easy path with no bulb on it, so almost none goes through the bulbs.'); } },
    'float-or-sink': { rule: 'Density = mass ÷ volume. An object less dense than the liquid floats; one more dense sinks.', q() {
      if (Math.random() < .6) { const d = P([.5, .8, 1.5, 2, 2.5, 4, 8]), V = P([20, 40, 50, 100]), ms = Math.round(d * V), fl = d < 1, inv = Math.round(V / ms * 100) / 100;
        return Q(`An object has a mass of ${ms} g and a volume of ${V} cm³. Does it float or sink in water (1 g/cm³)?`, `${d} g/cm³, so it ${fl ? 'floats' : 'sinks'}`, [`${d} g/cm³, so it ${fl ? 'sinks' : 'floats'}`, `${inv} g/cm³, so it ${inv < 1 ? 'floats' : 'sinks'}`], `Density = mass ÷ volume = ${ms} ÷ ${V} = ${d} g/cm³. That is ${fl ? 'less' : 'more'} than water's 1 g/cm³, so it ${fl ? 'floats' : 'sinks'}.`); }
      const c = P([['Iron (7.9 g/cm³)', 'mercury (13.6 g/cm³)', 1], ['Ice (0.92 g/cm³)', 'water (1 g/cm³)', 1], ['Glass (2.5 g/cm³)', 'salt water (1.2 g/cm³)', 0], ['Cork (0.2 g/cm³)', 'cooking oil (0.9 g/cm³)', 1], ['Gold (19.3 g/cm³)', 'mercury (13.6 g/cm³)', 0]]);
      return Q(`${c[0]} is dropped into ${c[1]}. What happens?`, c[2] ? 'It floats' : 'It sinks', [c[2] ? 'It sinks' : 'It floats'], `Compare the densities: the object is ${c[2] ? 'less' : 'more'} dense than the liquid, so it ${c[2] ? 'floats' : 'sinks'}. Even a metal floats on a denser liquid.`); } },
    'energy-coaster': { rule: 'GPE = m × g × h. Energy is conserved: GPE turns into KE and back again, minus what friction turns into heat.', q() {
      const t = R(0, 2);
      if (t === 0) { const ms = P([100, 200, 500]), h = P([10, 15, 20, 30]), E = ms * 10 * h / 1000; return Q(`A ${ms} kg cart sits at the top of a ${h} m drop (g = 10 N/kg). How much GPE does it have?`, E + ' kJ', [ms * h / 1000 + ' kJ', E * 10 + ' kJ', E / 2 + ' kJ'], `GPE = m × g × h = ${ms} × 10 × ${h} = ${ms * 10 * h} J = ${E} kJ.`); }
      if (t === 1) return Q('A cart starts at rest 30 m up a track with no friction. How high can it climb on the far side?', 'Back up to 30 m', ['Higher than 30 m', 'About 15 m', 'It cannot climb at all'], 'With no friction no energy is lost: the KE at the bottom turns back into the same GPE, so it reaches the same height.');
      return Q('On a real track the cart cannot climb back to its starting height. Where did the missing energy go?', 'It heated the track and the air', ['It was destroyed', 'It is still stored as GPE', 'It turned into mass'], 'Energy is never destroyed. Friction and air resistance move some of it into the thermal store of the track and the air, where it spreads out.'); } },
    'atom-builder': { rule: 'Protons = atomic number. Neutrons = mass number − atomic number. A neutral atom has as many electrons as protons; a + ion has lost electrons and a − ion has gained them.', q() {
      const t = R(0, 2);
      if (t === 2) { const [n, z, q] = P(IONS); return Q(`How many electrons does a ${n} have? (Its atomic number is ${z}.)`, z - q, [z, z + q, z + 2 * q].filter(x => x > 0), `The atom has ${z} electrons. A ${q > 0 ? q + '+' : -q + '−'} charge means ${Math.abs(q)} ${Math.abs(q) > 1 ? 'electrons were' : 'electron was'} ${q > 0 ? 'lost' : 'gained'}: ${z} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = ${z - q}.`); }
      const [n, z, A] = P(ELS);
      if (t === 0) return Q(`An atom of ${n} has atomic number ${z} and mass number ${A}. How many neutrons does it have?`, A - z, [z, A, A + z], `Neutrons = mass number − atomic number = ${A} − ${z} = ${A - z}.`);
      return Q(`An atom of ${n} has atomic number ${z} and mass number ${A}. How many protons does it have?`, z, [A, A - z, z + 1], `The atomic number is the number of protons: ${z}.`); } },
    'state-shifter': { rule: 'Below its melting point a substance is solid, between the melting and boiling points it is liquid, and above its boiling point it is gas.', q() {
      const t = R(0, 2);
      if (t === 0) { const [n, mp, bp] = P(SUBS), r = R(0, 2), T = r === 0 ? mp - 5 * R(2, 10) : r === 1 ? Math.round((mp + (bp - mp) * (.25 + Math.random() * .5)) / 5) * 5 : bp + 5 * R(2, 10), st = ['Solid', 'Liquid', 'Gas'];
        return Q(`${n} melts at ${m(mp)} °C and boils at ${m(bp)} °C. What state is it in at ${m(T)} °C?`, st[r], st.filter((_, i) => i !== r), `${m(T)} °C is ${r === 0 ? 'below the melting point, so it is solid' : r === 1 ? 'between the melting and boiling points, so it is liquid' : 'above the boiling point, so it is gas'}.`); }
      if (t === 1) { const c = P([['vibrate about fixed positions', 'Solid'], ['are close together but can slide past each other', 'Liquid'], ['are far apart and move fast in all directions', 'Gas']]);
        return Q(`In which state do the particles ${c[0]}?`, c[1], ['Solid', 'Liquid', 'Gas'].filter(x => x !== c[1]), 'Solid: fixed positions, vibrating. Liquid: touching but moving past each other. Gas: far apart, moving fast.'); }
      const c = P([['a gas turns into a liquid', 'Condensing'], ['a liquid turns into a solid', 'Freezing'], ['a solid turns into a liquid', 'Melting'], ['a liquid turns into a gas at its boiling point', 'Boiling']]);
      return Q(`What is it called when ${c[0]}?`, c[1], ['Condensing', 'Freezing', 'Melting', 'Boiling'].filter(x => x !== c[1]), `${c[1]} is when ${c[0]}.`); } },
    'ph-sorter': { rule: 'pH below 7 is an acid, exactly 7 is neutral and above 7 is an alkali. Universal indicator goes red for a strong acid, green for neutral and purple for a strong alkali.', q() {
      const t = R(0, 2);
      if (t === 0) { const [n, p] = P(PH), c = p < 7 ? 'An acid' : p > 7 ? 'An alkali' : 'Neutral'; return Q(`${n} has a pH of ${p}. What is it?`, c, ['An acid', 'Neutral', 'An alkali'].filter(x => x !== c), `pH ${p} is ${p < 7 ? 'below' : p > 7 ? 'above' : 'exactly'} 7, so it is ${c.toLowerCase()}.`); }
      if (t === 1) { const c = P([['purple', 'A strong alkali, pH 12 to 14'], ['red', 'A strong acid, pH 0 to 2'], ['green', 'Neutral, pH 7']]);
        return Q(`Universal indicator turns ${c[0]} in a solution. What does that tell you?`, c[1], ['A strong alkali, pH 12 to 14', 'A strong acid, pH 0 to 2', 'Neutral, pH 7', 'A weak acid, pH 5 to 6'].filter(x => x !== c[1]), 'Universal indicator runs red (strong acid), orange and yellow (weak acid), green (neutral), blue (weak alkali) and purple (strong alkali).'); }
      return Q('What do you get when an acid reacts with an alkali?', 'A salt and water', ['A stronger acid', 'Only hydrogen gas', 'An alkali and oxygen'], 'This is neutralisation: acid + alkali → salt + water.'); } },
    'equation-balancer': { rule: 'Atoms are conserved. Change only the big numbers in front of each formula, never the small ones inside it, until every element matches on both sides.', q() {
      const t = R(0, 3);
      if (t < 2) { const e = P(EQ); return Q(`Which numbers balance ${e[0]}? (They go in front of each substance, in order.)`, e[1], e[2], e[3]); }
      if (t === 2) return Q('Why must a chemical equation be balanced?', 'Atoms are not made or destroyed in a reaction', ['So that the reaction goes faster', 'Because the products always weigh more', 'To keep the numbers small'], 'Every atom at the start is still there at the end, just joined up differently, so each element must match on both sides.');
      const k = R(2, 4); return Q(`How many hydrogen atoms are there in ${k}H₂O?`, 2 * k, [k, 2 * k + 2, 2 * k - 1], `The big ${k} multiplies the whole formula: ${k} × 2 = ${2 * k} hydrogen atoms.`); } },
    'mixture-master': { rule: 'Insoluble solid from a liquid: filter. Dissolved solid: evaporate. Pure liquid: distil. Dyes: chromatography. Iron: magnet. Different sizes: sieve.', q() {
      const [mix, want, k] = P(SEP); return Q(`How would you get ${want} from ${mix}?`, SEPN[k], shuffle(SEPN.filter((_, i) => i !== k)), SEPW[k]); } },
    'cell-defender': { rule: 'Pathogens (bacteria, viruses, fungi and protists) cause disease. White blood cells engulf them or make antibodies. Antibiotics kill bacteria but not viruses.', q() {
      const t = R(0, 3);
      if (t === 0) { const c = P(['A bacterium', 'A virus', 'A fungus']); return Q('Which of these is a pathogen?', c, ['A red blood cell', 'A platelet', 'A nerve cell'], 'Pathogens are microbes that cause disease: bacteria, viruses, fungi and protists. The others are the body’s own cells.'); }
      if (t === 1) return Q('What can antibiotics treat?', 'Infections caused by bacteria', ['Infections caused by viruses, such as a cold', 'Any infection at all', 'Allergies'], 'Antibiotics kill bacteria or stop them growing. They do not work on viruses, so they will not cure a cold or flu.');
      if (t === 2) return Q('How do some white blood cells get rid of pathogens?', 'They engulf and digest them', ['They carry oxygen to them', 'They make the blood clot around them', 'They send nerve signals to them'], 'Engulfing and digesting a pathogen is called phagocytosis. Other white blood cells make antibodies.');
      return Q('What does an antibody do?', 'It sticks to one particular kind of pathogen so it can be destroyed', ['It kills every kind of microbe it meets', 'It carries oxygen around the body', 'It digests food'], 'Each antibody fits the antigens on one kind of pathogen, which marks it for white blood cells to destroy.'); } },
    'food-chain': { rule: 'Arrows show the way energy flows ("is eaten by"). A chain starts with a producer, then the primary, secondary and tertiary consumers.', q() {
      const t = R(0, 3);
      if (t === 0) { const c = P(CHAINS), i = R(0, c.length - 1); return Q(`In the food chain ${c.join(' → ')}, which organism is ${i === c.length - 1 && i > 1 ? 'the top predator' : ROLE[i]}?`, c[i], c.filter((_, j) => j !== i), `The producer is the plant or alga (${c[0]}). Each arrow points to what eats it, so ${c[i]} is ${i === 0 ? 'the producer' : 'number ' + (i + 1) + ' along the chain'}.`); }
      if (t === 1) return Q('What does an arrow in a food chain show?', 'The way energy flows: "is eaten by"', ['"Eats": the arrow points to the food', 'Which animal is bigger', 'Where each organism lives'], 'Arrows point from the food to the feeder, the way the energy moves.');
      if (t === 2) return Q('Where does the energy in almost every food chain first come from?', 'Light from the Sun', ['The soil', 'Water', 'The top predator'], 'Producers use light energy to make glucose by photosynthesis, and that energy passes along the chain.');
      return Q('In Grass → Rabbit → Fox, all the foxes disappear. What happens to the rabbits at first?', 'There are more of them', ['There are fewer of them', 'Nothing changes', 'They start eating foxes'], 'With fewer predators, fewer rabbits are eaten, so their numbers rise until the grass starts to run short.'); } },
    'organ-sort': { rule: 'Organs work together in systems: the heart pumps blood, the lungs exchange gases, the gut digests and absorbs, the kidneys filter the blood and the brain controls the body.', q() {
      const [n, sys, f] = P(ORG);
      const pl = /s$/.test(n);
      if (Math.random() < .5) return Q(`Which organ system ${pl ? 'are' : 'is'} the ${n} part of?`, sys, shuffle(SYS.filter(x => x !== sys)), `The ${n} ${f}, so ${pl ? 'they belong' : 'it belongs'} to the ${sys.toLowerCase()} system.`);
      return Q(`Which of these ${f}?`, 'The ' + n, shuffle(ORG.filter(o => o[0] !== n).map(o => 'The ' + o[0])), `The ${n} ${f}.`); } },
    'photo-garden': { rule: 'Photosynthesis: carbon dioxide + water → glucose + oxygen, using light absorbed by chlorophyll in the chloroplasts.', q() {
      const t = R(0, 3);
      if (t === 0) return Q('Which word equation shows photosynthesis?', 'carbon dioxide + water → glucose + oxygen', ['glucose + oxygen → carbon dioxide + water', 'oxygen + water → glucose + carbon dioxide', 'carbon dioxide + oxygen → glucose + water'], 'Plants take in carbon dioxide and water and, using light, make glucose and give out oxygen. The reverse is respiration.');
      if (t === 1) return Q('Which of these does a plant NOT take in for photosynthesis?', 'Oxygen', ['Light', 'Carbon dioxide', 'Water'], 'Oxygen is a product of photosynthesis, not something it uses.');
      if (t === 2) return Q('Where in a plant cell does photosynthesis happen?', 'In the chloroplasts', ['In the nucleus', 'In the cell wall', 'In the vacuole'], 'Chloroplasts hold chlorophyll, the green pigment that absorbs light.');
      return Q('What does a plant do at night?', 'It respires, but it cannot photosynthesise', ['It photosynthesises faster', 'It stops respiring', 'It gives out extra oxygen'], 'With no light there is no photosynthesis, but respiration goes on all the time, day and night.'); } },
    'dna-zipper': { rule: 'In DNA, A pairs with T and C pairs with G. In RNA, U takes the place of T, so A pairs with U.', q() {
      const t = R(0, 2);
      if (t === 0) { const s = Array.from({ length: 5 }, () => P('ATCG')).join(''), c = [...s].map(b => PAIR[b]).join(''), wrong = [...s].map(b => ({ A: 'G', G: 'A', T: 'C', C: 'T' })[b]).join(''), i = R(0, 4), slip = c.slice(0, i) + P([...'ATCG'].filter(b => b !== c[i])) + c.slice(i + 1);
        return Q(`Which strand pairs with ${s}?`, c, [s, wrong, slip], `Swap each base for its partner: A↔T and C↔G gives ${c}.`); }
      if (t === 1) return Q('When mRNA is made from DNA, which base pairs with A on the DNA?', 'U', ['T', 'C', 'G'], 'RNA has uracil (U) instead of thymine (T), so A pairs with U.');
      const a = 5 * R(2, 8); return Q(`${a}% of the bases in a DNA sample are A. What percentage are T?`, a + '%', [100 - a + '%', (100 - 2 * a) / 2 + '%', 2 * a + '%'], `Every A is paired with a T, so there is the same amount of each: ${a}%.`); } }
  };
  const ask = id => { const b = BANK[id]; if (!b) return null; for (let i = 0; i < 6; i++) { try { const q = b.q(); if (q.o.length >= 2 && q.a >= 0) return { ...q, id }; } catch (e) { console.error('Games question', id, e); } } return null; };

  /* ---------- watching play: right answers, mistakes and what the game said about each mistake ---------- */
  // extra detail for games whose own message after a mistake does not say what the rule was
  const DETAIL = {
    'multiple-meteor': G => 'The sign said: shoot multiples of ' + G.s.n,
    'equation-racer': G => G.s.g ? G.s.g.t + ', so x = ' + m(G.s.g.ans) : '',
    'float-or-sink': G => G.s.o ? G.s.o.why + ' against ' + G.s.liq[0] + ' at ' + G.s.liq[1] + ' g/cm³' : '',
    'equation-balancer': G => { const e = G.s.eq; return e ? 'Balanced: ' + e.f.map((f, i) => (e.ans[i] > 1 ? e.ans[i] : '') + f).reduce((s, f, i) => i ? s + (i === e.nl ? ' → ' : ' + ') + f : f, '') : ''; },
    'mixture-master': G => { const o = G.s.orders.find(o => o.id === G.s.sel); return o ? o.job[0] + ' (' + o.job[1].toLowerCase() + ') needs ' + SEPN[o.job[2]].toLowerCase() : ''; },
    'food-chain': G => G.s.chain ? 'The chain: ' + G.s.chain.org.map(o => o.n).join(' → ') : '',
    'dna-zipper': (G, k) => { const b = k === 'miss' ? [...G.s.bases].reverse().find(b => b.slow) : G.s.bases.find(b => !b.p); return b ? b.b + ' pairs with ' + (G.s.rna && b.b === 'A' ? 'U' : PAIR[b.b]) : ''; }
  };
  let armed = false, sess = null;
  document.addEventListener('click', e => { if (e.target.closest('#spOver [data-sp=start]')) armed = true; }, true);
  const hook = (G, s) => {
    const good = G.good, bad = G.bad, miss = G.miss, fl = G.float, end = G.end;
    const note = k => { s.on = true; let d = ''; try { d = DETAIL[s.id] ? DETAIL[s.id](G, k) : ''; } catch (e) { } if (d) s.cur.push(d); };
    G.good = function (...a) { s.right++; return good.apply(this, a); };
    G.bad = function (...a) { s.wrong++; note('bad'); return bad.apply(this, a); };
    G.miss = function (...a) { s.miss++; note('miss'); return miss.apply(this, a); };
    G.float = function (t, ...a) { if (s.on && !/^(Oops|Miss|\+\d.*)$/.test(String(t))) s.cur.push(String(t)); return fl.call(this, t, ...a); };
    G.end = function (...a) { const r = end.apply(this, a); queueMicrotask(() => finish(s)); return r; };   // after this frame, so the game's message about the last mistake is caught
  };
  const flush = s => { if (!s.on) return; const parts = [...new Set(s.cur)], t = parts.filter(p => !parts.some(q => q !== p && q.includes(p))).join(': '); const n = s.notes.find(x => x.t === t); if (n) n.n++; else s.notes.push({ t, n: 1 }); s.on = false; s.cur = []; };
  SP.games.forEach(g => {
    const init = g.init, upd = g.update;
    g.init = function (G) {
      if (armed && location.hash === '#games/' + g.id) { armed = false; if (sess && !sess.done) finish(sess, true); sess = { id: g.id, G, right: 0, wrong: 0, miss: 0, notes: [], cur: [], on: false, paused: false, done: false }; hook(G, sess); hideDebrief(); }
      if (RM) G.shake = () => { };
      return init.call(this, G);
    };
    g.update = function (G, dt) {
      const s = sess && sess.G === G ? sess : null;
      if (s && s.paused) { if (G.time != null) G.time += dt; return; }   // the engine takes dt off the clock after update, so this keeps it still
      const r = upd.call(this, G, dt); if (s) flush(s); return r;
    };
  });

  /* ---------- after a game: record it and schedule the next review ---------- */
  function finish(s, quiet) {
    if (s.done) return; s.done = true; flush(s);
    const n = s.right + s.wrong + s.miss; if (!n) return;
    const r = rec(s.id), t = today(), a = s.right / n; s.acc = a;
    r.plays++; r.right += s.right; r.wrong += s.wrong + s.miss; r.hist = [...(r.hist || []), Math.round(100 * a)].slice(-5);
    // move further apart only when the game was due (or new) and went well; a weak game comes back tomorrow
    if (a < .6) r.step = 0; else if (a >= .85 && (!r.due || r.due <= t)) r.step = r.due ? Math.min(GAP.length - 1, r.step + 1) : 1;
    r.due = t + GAP[r.step] * DAY; r.last = t;
    const seen = new Set(); r.mist = [...s.notes.filter(x => x.t).map(x => ({ t: x.t, d: t })), ...(r.mist || [])].filter(x => !seen.has(x.t) && seen.add(x.t)).slice(0, 6);
    save();
    if (!quiet) setTimeout(() => debrief(s), 760);
  }

  /* ---------- the debrief under the game ---------- */
  const deb = () => { let el = $('#slDebrief'); if (!el) { el = document.createElement('section'); el.id = 'slDebrief'; el.className = 'sl-deb'; el.setAttribute('aria-label', 'What to take from this game'); el.hidden = true; $('#spPlay .sp-stage')?.after(el); } return el; };
  const hideDebrief = () => { const el = $('#slDebrief'); if (el) { el.hidden = true; el.innerHTML = ''; } };
  function debrief(s) {
    if (!sess || sess !== s || location.hash !== '#games/' + s.id) return;
    const g = game(s.id), r = rec(s.id), b = BANK[s.id], n = s.right + s.wrong + s.miss, pc = Math.round(100 * s.acc), el = deb();
    const notes = s.notes.filter(x => x.t).sort((a, b) => b.n - a.n).slice(0, 4), blank = s.notes.filter(x => !x.t).reduce((a, x) => a + x.n, 0);
    const trend = r.hist.length > 1 ? ` Your last ${r.hist.length} games: ${r.hist.join('%, ')}%.` : '';
    el.innerHTML = `<div class="sl-dhead"><div><h2>What to take from this game</h2><p class="sl-score"><b>${pc}%</b> right: ${s.right} right, ${s.wrong + s.miss} wrong.${trend}</p></div>
      <p class="sl-next">${esc(g.title)} comes back for review <b>${whenDay(r.due)}</b>. ${s.acc < .6 ? 'Soon, because it was hard this time.' : 'Spacing practice out like this helps it last.'}</p></div>
      <div class="sl-grid"><div class="sl-box"><h3>Your mistakes</h3>${notes.length || blank ? `<ul class="sl-mist">${notes.map(x => `<li>${esc(x.t)}${x.n > 1 ? ` <span class="sl-n">×${x.n}</span>` : ''}</li>`).join('')}${blank ? `<li class="sl-quiet">${blank} more ${blank > 1 ? 'were' : 'was'} a slip or ran out of time.</li>` : ''}</ul>` : '<p>No mistakes this time.</p>'}</div>
      <div class="sl-box"><h3>The rule</h3><p class="sl-hint">Try saying it in your own words before you look. Explaining it yourself helps it stick.</p><textarea id="slMine" rows="2" placeholder="The rule is…" aria-label="The rule in your own words"></textarea><button class="btn ghost small" id="slShow">Show the rule</button><p class="sl-rule" id="slRule" hidden>${esc(b.rule)}</p></div></div>
      <div class="sl-acts"><button class="btn" id="slCheck">Quick check: 3 questions</button>${hasHam() ? '<button class="btn ghost" id="slHam">Ask Hamilton about my mistakes</button>' : ''}</div><div id="slQuiz"></div>`;
    el.hidden = false;
    $('#slShow').onclick = () => { $('#slRule').hidden = false; $('#slShow').hidden = true; };
    $('#slCheck').onclick = () => { $('#slCheck').hidden = true; quiz($('#slQuiz'), [ask(s.id), ask(s.id), ask(s.id)].filter(Boolean), { title: g.title, after: () => { } }); };
    const hb = $('#slHam'); if (hb) hb.onclick = () => askHam(`I just played ${g.title} (${g.skill}) and got ${pc}% right.${notes.length ? ' My mistakes: ' + notes.map(x => x.t).join('; ') + '.' : ''} Explain the idea I keep getting wrong, then give me one question to try. Do not give the answer straight away.`);
  }
  // a button on the game's own end screen that leads down to the debrief
  new MutationObserver(() => {
    const o = $('#spOver'), p = o && o.querySelector('.sp-panel'); if (!p || p.querySelector('.sl-x')) return;
    if (p.querySelector('.sp-score')) { if (!sess || !sess.done) return; const b = document.createElement('button'); b.className = 'btn ghost sl-x'; b.textContent = 'See your mistakes and the rule'; b.onclick = () => { const d = $('#slDebrief'); if (d && !d.hidden) d.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }; p.querySelector('.row')?.after(b); }
    else if (p.querySelector('[data-sp=start]')) warmup(p);
  }).observe($('#spOver'), { childList: true });

  /* ---------- warm-up guess on the start screen ---------- */
  function warmup(p) {
    const id = (location.hash.match(/^#games\/(.+)/) || [])[1], q = id && ask(id); if (!q) return;
    hideDebrief();
    const w = document.createElement('div'); w.className = 'sl-warm sl-x';
    w.innerHTML = `<p class="sl-wl">Warm-up: have a guess before you play</p><p class="sl-wq">${esc(q.q)}</p><div class="sl-wo">${q.o.map((o, i) => `<button class="sl-opt" data-i="${i}">${esc(o)}</button>`).join('')}</div><p class="sl-wf" aria-live="polite"></p>`;
    w.querySelector('.sl-wo').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || w.dataset.done) return; w.dataset.done = 1; const i = +b.dataset.i;
      w.querySelectorAll('[data-i]').forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      w.querySelector('.sl-wf').textContent = (i === q.a ? 'Right. ' : 'Not quite, and that is fine: guessing first helps you notice the answer as you play. ') + q.why; };
    p.querySelector('[data-sp=start]').before(w);
  }

  /* ---------- a short quiz: pick an answer, then say how sure you are as you check it ---------- */
  function quiz(el, items, o) {
    let i = 0; const res = [];
    const show = () => {
      const q = items[i], g = game(q.id);
      el.innerHTML = `<div class="sl-quiz"><p class="sl-qn">Question ${i + 1} of ${items.length}</p><p class="sl-qt">${esc(q.q)}</p>
        <div class="sl-opts" role="group" aria-label="Answers">${q.o.map((x, j) => `<button class="sl-opt" data-i="${j}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>
        <div class="sl-check" hidden><button class="btn" data-c="1">Check: I'm sure</button><button class="btn ghost" data-c="0">Check: I'm guessing</button></div>
        <div class="sl-fb" aria-live="polite"></div></div>`;
      let pick = -1;
      el.querySelector('.sl-opts').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; pick = +b.dataset.i; el.querySelectorAll('.sl-opt').forEach(x => x.setAttribute('aria-pressed', x === b)); el.querySelector('.sl-check').hidden = false; };
      el.querySelector('.sl-check').onclick = e => {
        const c = e.target.closest('[data-c]'); if (!c || pick < 0) return; const sure = c.dataset.c === '1', ok = pick === q.a;
        el.querySelectorAll('.sl-opt').forEach(x => { x.disabled = true; const j = +x.dataset.i; if (j === q.a) x.classList.add('ok'); else if (j === pick) x.classList.add('no'); });
        el.querySelector('.sl-check').hidden = true; res.push({ id: q.id, ok, sure, q: q.q }); mark(q.id, ok, sure, q);
        el.querySelector('.sl-fb').innerHTML = `<p class="sl-res ${ok ? 'ok' : 'no'}">${ok ? (sure ? 'Right.' : 'Right, even though you were guessing. It will come back so you can be sure next time.') : 'Not this time.'}</p><p>${esc(q.why)}</p>${o.mixed ? `<p class="sl-from">From <a href="#games/${q.id}">${esc(g.title)}</a>, ${esc(subj(g))}</p>` : ''}${!ok && sure ? '<p class="sl-hyper">You were sure, so this is the kind of mistake that is easiest to fix: read the reason once more. Mistakes you were confident about are often the ones people remember best afterwards.</p>' : ''}<button class="btn" data-next>${i + 1 < items.length ? 'Next question' : 'See how you did'}</button>`;
        el.querySelector('[data-next]').onclick = () => { i++; i < items.length ? show() : done(); }; el.querySelector('[data-next]').focus();
      };
    };
    const done = () => {
      const right = res.filter(r => r.ok).length, wrong = [...new Set(res.filter(r => !r.ok).map(r => r.id))];
      el.innerHTML = `<div class="sl-quiz sl-end"><p class="sl-qt">${right} of ${res.length} right.</p>${wrong.length ? `<p>Coming back tomorrow: ${wrong.map(id => `<a href="#games/${id}">${esc(game(id).title)}</a>`).join(', ')}. Playing the game again is a good way to practise it.</p>` : '<p>All right. These games will come back later, spaced further apart.</p>'}<button class="btn ghost" data-done>Done</button></div>`;
      el.querySelector('[data-done]').onclick = () => { el.innerHTML = ''; o.after(); };
      save(); o.end && o.end();
    };
    if (!items.length) { el.innerHTML = ''; return; }
    show();
  }
  function mark(id, ok, sure, q) {
    const r = rec(id), t = today(); r.qn++; if (ok) r.qr++;
    if (!ok) { r.step = 0; r.due = t + DAY; r.mist = [{ t: q.q + (/[?.]$/.test(q.q) ? ' ' : '. ') + 'Answer: ' + q.o[q.a] + '.', d: t }, ...(r.mist || [])].slice(0, 6); }
    else if (sure && (!r.due || r.due <= t)) { r.step = r.due ? Math.min(GAP.length - 1, r.step + 1) : 1; r.due = t + GAP[r.step] * DAY; }
    else if (!r.due) r.due = t + GAP[r.step] * DAY;
    save();
  }

  /* ---------- the hub: today's practice, card notes, and how the games teach ---------- */
  // one game from each subject in turn, so a review mixes topics rather than running one game's questions in a row
  const mix = (ids, n, first = []) => {
    const by = {}; ids.forEach(id => { const s = game(id).subject; (by[s] = by[s] || []).push(id); }); Object.values(by).forEach(a => { const f = shuffle(a.filter(id => first.includes(id))), r = shuffle(a.filter(id => !first.includes(id))); a.splice(0, a.length, ...f, ...r); });
    const out = [], keys = shuffle(Object.keys(by)); let k = 0;
    while (out.length < n && keys.some(s => by[s].length)) { const s = keys[k++ % keys.length]; if (by[s].length) out.push(by[s].shift()); if (keys.every(s => !by[s].length)) Object.keys(by).forEach(s => by[s] = shuffle(ids.filter(id => game(id).subject === s))); }
    return out.slice(0, n);
  };
  const dueIds = () => played().filter(g => isDue(D.g[g.id])).map(g => g.id);
  function reviewSet() {
    const due = dueIds(), pl = played().map(g => g.id), weak = pl.filter(id => (acc(D.g[id]) ?? 100) < 75);
    const base = pl.length >= 3 ? pl : SP.games.map(g => g.id);
    return mix([...due, ...weak, ...base], QN, [...due, ...weak]).map(ask).filter(Boolean);
  }
  let mixing = false;
  function plan() {
    const el = $('#slPlan'); if (!el || mixing) return;
    const due = dueIds(), pl = played(), next = pl.map(g => D.g[g.id]).filter(r => r.due > today()).sort((a, b) => a.due - b.due)[0];
    const nextG = next && pl.find(g => D.g[g.id] === next);
    const tot = pl.reduce((a, g) => { const r = D.g[g.id]; a.r += r.right; a.n += r.right + r.wrong; return a; }, { r: 0, n: 0 });
    el.innerHTML = `<div class="sl-plan"><div class="sl-pt"><h2>Today's practice</h2>${pl.length ? `<p class="sl-stat">${pl.length} of ${SP.games.length} games tried${tot.n ? `, ${Math.round(100 * tot.r / tot.n)}% right overall` : ''}</p>` : ''}</div>
      ${due.length ? `<p>Due for review: ${due.map(id => `<a class="sl-due" href="#games/${id}">${esc(game(id).title)}</a>`).join(' ')}</p><p class="sl-hint">Play one again, or answer ${QN} quick questions that mix them with other subjects.</p>`
        : pl.length ? `<p>Nothing is due today.${nextG ? ` Next up: <a href="#games/${nextG.id}">${esc(nextG.title)}</a>, ${whenDay(next.due)}.` : ''}</p><p class="sl-hint">A mixed review now still helps: recalling something just as you start to forget it is what makes it last.</p>`
        : `<p>Play any game. Afterwards you get the rule and a list of your mistakes, and each game comes back here when it is time to practise it again.</p>`}
      <div class="sl-acts"><button class="btn" id="slMix">${due.length ? 'Start the mixed review' : 'Try a mixed review'}: ${QN} questions</button></div><div id="slMixQ"></div></div>`;
    $('#slMix').onclick = () => { $('#slMix').closest('.sl-acts').hidden = true; mixing = true; quiz($('#slMixQ'), reviewSet(), { mixed: true, after: () => { mixing = false; plan(); cards(); }, end: () => cards() }); };
  }
  function cards() {
    document.querySelectorAll('#spGrid .sp-card').forEach(a => {
      const id = a.getAttribute('href').split('/')[1], r = D.g[id], meta = a.querySelector('.sp-meta'); if (!meta) return;
      meta.querySelector('.sl-card')?.remove(); if (!r || !(r.plays || r.qn)) return;
      const pc = acc(r), s = document.createElement('span'); s.className = 'sl-card' + (isDue(r) ? ' due' : '');
      const t = [pc != null ? pc + '% right' : '', isDue(r) ? 'review due' : r.due ? 'review ' + whenDay(r.due) : ''].filter(Boolean).join(', '); s.textContent = t.charAt(0).toUpperCase() + t.slice(1);
      meta.appendChild(s);
    });
  }
  const HOW = [
    ['The game is the topic', 'You steer by the rule itself (angle in = angle out, density against the liquid) instead of answering a quiz to earn a turn. Children learned more, and chose to play longer, when the maths was the game mechanic rather than a quiz between turns.', 'Habgood & Ainsworth, 2011'],
    ['Feedback that says why', 'A mistake shows the reason, during play and again in the list afterwards. Feedback that explains is more useful than right or wrong alone.', 'Hattie & Timperley, 2007; Shute, 2008'],
    ['Guess first, then play', 'The start screen asks one question before you play. Trying to answer before you are taught makes the answer easier to learn afterwards, even when the guess is wrong.', 'Richland, Kornell & Kao, 2009'],
    ['Recall after play', 'Each game ends with a quick check. Recalling an idea fixes it better than seeing it again.', 'Roediger & Karpicke, 2006'],
    ['Say the rule yourself', 'You put the rule in your own words before you see it. Explaining to yourself builds understanding.', 'Chi et al., 1994'],
    ['Spaced and mixed', 'Games come back after 1, 3, 7, 14, 30 and 60 days, sooner when they went badly, and the review mixes subjects. Spacing and mixing both beat practising one thing in a block.', 'Cepeda et al., 2006; Rohrer & Taylor, 2007'],
    ['Several short sessions', 'Learning games work better over several sessions and alongside teaching, which is why each game links to the rule, a review and Hamilton.', 'Wouters et al., 2013']
  ];
  const CMP = [['Lagrangian Games', 'Prodigy', 'Blooket', 'PhET'],
    ['You win by using the idea, not by answering a quiz between turns', 'Yes', 'No: questions unlock moves', 'No: questions between turns', 'Simulations, not scored games'],
    ['Free, with nothing behind a paywall', 'Yes', 'Paid membership adds extras', 'Paid plan adds extras', 'Yes'],
    ['Maths, physics, chemistry and biology', 'Yes', 'Maths and English', 'Any subject, sets made by users', 'Yes'],
    ['The reason shown after each mistake', 'Yes', 'Varies', 'Depends on the set', 'Not scored'],
    ['Games you got wrong come back on a schedule', 'Yes', 'Not a main feature', 'Not a main feature', 'Not a main feature'],
    ['An AI tutor that can see your mistakes', 'Yes, Hamilton', 'No', 'No', 'No']];
  function how() {
    if ($('#slHow')) return;
    const el = document.createElement('section'); el.id = 'slHow'; el.className = 'sl-how';
    el.innerHTML = `<h2>How the games help you learn</h2><p class="sl-lead">Arcade games build speed. These additions turn that speed into understanding that lasts, each one based on research into how people learn.</p>
      <div class="sl-hgrid">${HOW.map(([h, p, c]) => `<div><h3>${h}</h3><p>${p}</p><p class="sl-cite">${c}</p></div>`).join('')}</div>
      <h2 class="sl-h2b">How this compares</h2><div class="sl-twrap"><table class="sl-cmp"><thead><tr><th></th>${CMP[0].map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${CMP.slice(1).map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-l="${CMP[0][i]}" class="${c.startsWith('Yes') ? 'y' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="sl-note">Where the others lead: Blooket runs live class games, Prodigy has a large world and adapts its maths questions as you go, and PhET's simulations go much deeper, with activities for teachers. Lagrangian has twenty games, so a topic may have only one. "Varies" and "not a main feature" describe each site's main use, not every corner of it.</p>`;
    $('#spGrid').after(el);
  }

  /* ---------- pause ---------- */
  const playing = () => sess && !sess.done && sess.G && !sess.G.done && $('#spOver').hidden && !$('#spPlay').hidden;
  function pause(on) {
    if (on && !playing()) return; if (!sess) return; sess.paused = !!on;
    let ov = $('#slPauseOv'); const st = $('#spPlay .sp-stage');
    if (on && !ov) { ov = document.createElement('div'); ov.id = 'slPauseOv'; ov.className = 'sl-pause'; ov.innerHTML = '<div><p>Paused</p><button class="btn" id="slResume">Resume</button></div>'; st.appendChild(ov); ov.querySelector('#slResume').onclick = () => pause(false); }
    if (ov) ov.hidden = !on; const b = $('#slPauseBtn'); if (b) { b.textContent = on ? 'Resume' : 'Pause'; b.setAttribute('aria-pressed', !!on); }
    if (on) $('#slResume')?.focus(); else $('#spCv')?.focus?.();
  }
  function bar() {
    if ($('#slPauseBtn')) return; const m = $('#spMute'); if (!m) return;
    const b = document.createElement('button'); b.className = 'btn ghost small'; b.id = 'slPauseBtn'; b.textContent = 'Pause'; b.setAttribute('aria-pressed', 'false'); b.title = 'Pause (P or Esc)';
    b.onclick = () => pause(!(sess && sess.paused)); const w = document.createElement('div'); w.className = 'sl-barr'; m.before(w); w.append(b, m);
  }
  addEventListener('keydown', e => { if ($('#v-games').hidden || e.target.closest('input,textarea')) return; if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && sess && (sess.paused || playing())) { pause(!sess.paused); e.preventDefault(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing()) pause(true); });

  /* ---------- wiring ---------- */
  function hasHam() { return !!document.getElementById('hamBtn'); }
  function askHam(text) {
    const b = document.getElementById('hamBtn'), inp = document.getElementById('hamIn');
    if (!b || !inp) { U.toast('Hamilton is not available on this screen.'); return; }
    if (b.getAttribute('aria-expanded') !== 'true') b.click();
    setTimeout(() => { inp.value = text; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); try { inp.setSelectionRange(text.length, text.length); } catch (e) { } }, 120);
  }
  function hub() {
    if (sess && !sess.done) finish(sess, true); if (sess && sess.paused) pause(false);
    if (!$('#slPlan')) { const p = document.createElement('section'); p.id = 'slPlan'; p.setAttribute('aria-label', "Today's practice"); $('#spTabs').before(p); }
    how(); plan(); cards();
  }
  new MutationObserver(() => { if (!$('#spHub').hidden) hub(); }).observe($('#spGrid'), { childList: true });
  bar();

  window.LgGames = {
    context() {
      const pl = played();
      return {
        about: 'Twenty short games in the Games tab, five each in maths, physics, chemistry and biology. After each game the student sees their mistakes and the rule, can take a quick check, and the game comes back for spaced review. Link a game as [Title](#games/id) and the review as [today\'s practice](#games).',
        list: SP.games.map(g => `${g.id} | ${subj(g)} | ${g.title} | ${g.skill}`),
        onScreen: (id => game(id) ? id : null)((location.hash.match(/^#games\/(.+)/) || [])[1]),   // only a real game id, never raw text from the link
        played: pl.map(g => { const r = D.g[g.id]; return { id: g.id, title: g.title, plays: r.plays, percentRight: acc(r), recent: r.hist, quizRight: r.qn ? `${r.qr}/${r.qn}` : null, nextReview: r.due ? whenDay(r.due) : null, recentMistakes: (r.mist || []).slice(0, 3).map(x => x.t) }; }),
        dueToday: dueIds().map(id => game(id).title)
      };
    },
    rule: id => BANK[id]?.rule || null, ask, _data: () => D
  };
})();
