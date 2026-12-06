---
id: algorithms
title: Algorithms and data structures for small computers
stage: Signals and data
minutes: 75
summary: Predict how the time and memory of a program grow with its data, choose and analyse searches, sorts and ring buffers, and do exact arithmetic in fixed point when there is no floating-point hardware.
real: How a rounding error of one part in ten million let a missile through
keywords: algorithm, big o, complexity, time complexity, my code is too slow, arduino too slow, loop takes too long, linear search, binary search, lookup table, interpolation, sorting, insertion sort, merge sort, bubble sort, median filter, queue, fifo, ring buffer, circular buffer, serial buffer overflow, losing serial data, dropped bytes, fixed point, q format, float is slow, no floating point, rounding error, integer overflow, scaling, out of memory
builds: data logger, game console, robot, drone, calculator, gps tracker, music player, weather station, smart watch, 3d printer, line follower, synthesiser, high score table, serial monitor
prereq: digital-logic
---

## First look

On 25 February 1991 a Patriot missile battery at Dhahran in Saudi Arabia failed to track an incoming Scud missile, which struck a barracks and killed 28 soldiers. The battery's hardware worked. Its software kept time by counting tenths of a second and multiplying by a constant that stood for 0.1. That constant was stored in 24 bits, and 0.1 cannot be written exactly in binary. The error was about one part in ten million. After 100 hours of running it had grown to a third of a second, and a Scud travels more than half a kilometre in that time.

A microcontroller has a slow processor, a few kilobytes of memory and often no hardware for decimal fractions. On such a machine the *method* you choose matters more than the code you write. This lesson gives you the tools to choose. You will learn to count the steps an algorithm takes and predict its running time, to search and sort efficiently, to pass data safely between an interrupt and a main loop with a ring buffer, and to do arithmetic with fractions using only integers, with a known bound on the error.

## Counting the cost of an algorithm

An **algorithm** is a precise method for solving a problem in a finite number of steps. Two algorithms that give the same answer can differ in cost by a factor of a million. To compare them we count basic steps (comparisons, additions, copying one item) as a function of the problem size $n$, usually the number of data items. Call this count $T(n)$.

Consider finding the largest of $n$ readings. The loop looks at each reading once, so $T(n) \approx n$. Now consider checking whether any two of $n$ readings are equal by comparing every pair. There are $n(n-1)/2$ pairs, so $T(n) = \tfrac{1}{2}n^{2} - \tfrac{1}{2}n$.

For large $n$, the term with the highest power dominates, and constant factors depend on the processor and compiler. **Big-O notation** keeps only what survives:

> [!def] Big-O
> $f(n)$ is $O(g(n))$ if there are positive constants $c$ and $n_0$ such that $f(n) \le c\,g(n)$ for every $n \ge n_0$. In words: beyond some size, $f$ grows no faster than a constant times $g$.

For example, $3n^{2} + 10n + 5$ is $O(n^{2})$: when $n \ge 10$ we have $10n \le n^{2}$ and $5 \le n^{2}$, so the whole expression is at most $5n^{2}$. The definition is satisfied with $c = 5$ and $n_0 = 10$.

The classes met most often are:

| Class | Name | Example | Steps for $n = 1000$ | Steps for $n = 10^{6}$ |
|---|---|---|---|---|
| $O(1)$ | constant | read one array element | 1 | 1 |
| $O(\log n)$ | logarithmic | binary search | 10 | 20 |
| $O(n)$ | linear | find the largest value | 1000 | $10^{6}$ |
| $O(n\log n)$ | linearithmic | merge sort | about $10^{4}$ | about $2\times10^{7}$ |
| $O(n^{2})$ | quadratic | compare every pair | $10^{6}$ | $10^{12}$ |

Logarithms in this subject are to base 2 unless stated, because the methods work by halving. The base only changes the constant factor.

```figure
caption: Steps against problem size for four growth rates. By 100 items the quadratic curve is far off the top of the graph (it would reach 10 000), while the logarithmic curve has barely left the axis.
<svg viewBox="0 0 720 360">
  <line x1="90" y1="300" x2="690" y2="300" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="90" y1="300" x2="90" y2="40" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="206" y1="300" x2="206" y2="307"/><line x1="322" y1="300" x2="322" y2="307"/><line x1="438" y1="300" x2="438" y2="307"/><line x1="554" y1="300" x2="554" y2="307"/><line x1="670" y1="300" x2="670" y2="307"/>
    <line x1="83" y1="228.6" x2="90" y2="228.6"/><line x1="83" y1="157.1" x2="90" y2="157.1"/><line x1="83" y1="85.7" x2="90" y2="85.7"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="90" y="322">0</text><text x="206" y="322">20</text><text x="322" y="322">40</text><text x="438" y="322">60</text><text x="554" y="322">80</text><text x="670" y="322">100</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="76" y="304">0</text><text x="76" y="233">200</text><text x="76" y="161">400</text><text x="76" y="90">600</text>
  </g>
  <text x="380" y="348" fill="#a9bfb2" font-size="15" text-anchor="middle">Number of items, n</text>
  <text x="30" y="172" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 172)">Steps</text>
  <path d="M95.8 300L101.6 299.6L107.4 299.4L113.2 299.3L119 299.2L124.8 299.1L130.6 299L136.4 298.9L142.2 298.9L148 298.8L153.8 298.8L159.6 298.7L165.4 298.7L171.2 298.6L177 298.6L182.8 298.6L188.6 298.5L194.4 298.5L200.2 298.5L206 298.5L211.8 298.4L217.6 298.4L223.4 298.4L229.2 298.4L235 298.3L240.8 298.3L246.6 298.3L252.4 298.3L258.2 298.3L264 298.2L269.8 298.2L275.6 298.2L281.4 298.2L287.2 298.2L293 298.2L298.8 298.2L304.6 298.1L310.4 298.1L316.2 298.1L322 298.1L327.8 298.1L333.6 298.1L339.4 298.1L345.2 298.1L351 298L356.8 298L362.6 298L368.4 298L374.2 298L380 298L385.8 298L391.6 298L397.4 298L403.2 297.9L409 297.9L414.8 297.9L420.6 297.9L426.4 297.9L432.2 297.9L438 297.9L443.8 297.9L449.6 297.9L455.4 297.9L461.2 297.9L467 297.8L472.8 297.8L478.6 297.8L484.4 297.8L490.2 297.8L496 297.8L501.8 297.8L507.6 297.8L513.4 297.8L519.2 297.8L525 297.8L530.8 297.8L536.6 297.8L542.4 297.8L548.2 297.7L554 297.7L559.8 297.7L565.6 297.7L571.4 297.7L577.2 297.7L583 297.7L588.8 297.7L594.6 297.7L600.4 297.7L606.2 297.7L612 297.7L617.8 297.7L623.6 297.7L629.4 297.7L635.2 297.7L641 297.7L646.8 297.6L652.6 297.6L658.4 297.6L664.2 297.6L670 297.6" fill="none" stroke="#4f9a6e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M95.8 299.6L101.6 299.3L107.4 298.9L113.2 298.6L119 298.2L124.8 297.9L130.6 297.5L136.4 297.1L142.2 296.8L148 296.4L153.8 296.1L159.6 295.7L165.4 295.4L171.2 295L177 294.6L182.8 294.3L188.6 293.9L194.4 293.6L200.2 293.2L206 292.9L211.8 292.5L217.6 292.1L223.4 291.8L229.2 291.4L235 291.1L240.8 290.7L246.6 290.4L252.4 290L258.2 289.6L264 289.3L269.8 288.9L275.6 288.6L281.4 288.2L287.2 287.9L293 287.5L298.8 287.1L304.6 286.8L310.4 286.4L316.2 286.1L322 285.7L327.8 285.4L333.6 285L339.4 284.6L345.2 284.3L351 283.9L356.8 283.6L362.6 283.2L368.4 282.9L374.2 282.5L380 282.1L385.8 281.8L391.6 281.4L397.4 281.1L403.2 280.7L409 280.4L414.8 280L420.6 279.6L426.4 279.3L432.2 278.9L438 278.6L443.8 278.2L449.6 277.9L455.4 277.5L461.2 277.1L467 276.8L472.8 276.4L478.6 276.1L484.4 275.7L490.2 275.4L496 275L501.8 274.6L507.6 274.3L513.4 273.9L519.2 273.6L525 273.2L530.8 272.9L536.6 272.5L542.4 272.1L548.2 271.8L554 271.4L559.8 271.1L565.6 270.7L571.4 270.4L577.2 270L583 269.6L588.8 269.3L594.6 268.9L600.4 268.6L606.2 268.2L612 267.9L617.8 267.5L623.6 267.1L629.4 266.8L635.2 266.4L641 266.1L646.8 265.7L652.6 265.4L658.4 265L664.2 264.6L670 264.3" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M95.8 300L101.6 299.3L107.4 298.3L113.2 297.1L119 295.9L124.8 294.5L130.6 293L136.4 291.4L142.2 289.8L148 288.1L153.8 286.4L159.6 284.6L165.4 282.8L171.2 281L177 279.1L182.8 277.1L188.6 275.2L194.4 273.2L200.2 271.2L206 269.1L211.8 267.1L217.6 265L223.4 262.8L229.2 260.7L235 258.5L240.8 256.4L246.6 254.1L252.4 251.9L258.2 249.7L264 247.4L269.8 245.1L275.6 242.9L281.4 240.5L287.2 238.2L293 235.9L298.8 233.5L304.6 231.2L310.4 228.8L316.2 226.4L322 224L327.8 221.6L333.6 219.1L339.4 216.7L345.2 214.2L351 211.7L356.8 209.3L362.6 206.8L368.4 204.3L374.2 201.7L380 199.2L385.8 196.7L391.6 194.1L397.4 191.6L403.2 189L409 186.4L414.8 183.9L420.6 181.3L426.4 178.7L432.2 176L438 173.4L443.8 170.8L449.6 168.2L455.4 165.5L461.2 162.9L467 160.2L472.8 157.5L478.6 154.8L484.4 152.2L490.2 149.5L496 146.8L501.8 144.1L507.6 141.3L513.4 138.6L519.2 135.9L525 133.2L530.8 130.4L536.6 127.7L542.4 124.9L548.2 122.1L554 119.4L559.8 116.6L565.6 113.8L571.4 111L577.2 108.2L583 105.4L588.8 102.6L594.6 99.8L600.4 97L606.2 94.2L612 91.3L617.8 88.5L623.6 85.7L629.4 82.8L635.2 80L641 77.1L646.8 74.2L652.6 71.4L658.4 68.5L664.2 65.6L670 62.7" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M90 300L93.5 299.9L97 299.5L100.4 298.8L103.9 297.9L107.4 296.8L110.9 295.4L114.4 293.7L117.8 291.8L121.3 289.6L124.8 287.1L128.3 284.4L131.8 281.5L135.2 278.3L138.7 274.8L142.2 271.1L145.7 267.1L149.2 262.8L152.6 258.3L156.1 253.6L159.6 248.6L163.1 243.3L166.6 237.8L170 232L173.5 225.9L177 219.6L180.5 213.1L184 206.3L187.4 199.2L190.9 191.9L194.4 184.3L197.9 176.4L201.4 168.3L204.8 160L208.3 151.4L211.8 142.5L215.3 133.4L218.8 124L222.2 114.3L225.7 104.4L229.2 94.3L232.7 83.9L236.2 73.2L239.6 62.3L243.5 50" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="256" y="62" fill="#f0a173" font-size="15" font-weight="600">n squared</text>
  <text x="520" y="92" fill="#e4eeb2" font-size="15" font-weight="600">n log n</text>
  <text x="600" y="246" fill="#eef3e2" font-size="15" font-weight="600">n</text>
  <text x="600" y="286" fill="#4f9a6e" font-size="15" font-weight="600">log n</text>
</svg>
```

Three cautions apply on small machines.

- **Constants matter when $n$ is small.** An $O(n^{2})$ method with a tiny inner loop can beat an $O(n\log n)$ method with a large one for a few dozen items.
- **Worst case matters most.** A real-time system, as in [[computer/microcontrollers]], must meet its deadline every time, so the worst-case count is the one to design for, not the average.
- **Memory is a cost too.** An algorithm that needs a second copy of the data may simply not fit in 2 KB of RAM. The memory an algorithm needs beyond its input is its **space complexity**.

### Worked example: how long will the sort take?

A 16 MHz microcontroller must sort $n = 1000$ readings. Insertion sort (analysed below) takes about $n^{2}/4$ inner steps on average and $n(n-1)/2$ at worst, each costing about 20 clock cycles. Merge sort takes about $n\log_2 n$ steps of about 40 cycles each. (a) Estimate each running time. (b) Repeat for $n = 10\,000$.

(a) Insertion sort, average: $1000^{2}/4 = 250\,000$ steps, which is $250\,000\times20 = 5\times10^{6}$ cycles, or $5\times10^{6}/(16\times10^{6}) = 0.31\ \text{s}$. Worst case: $1000\times999/2 = 499\,500$ steps, 0.62 s.

Merge sort: $1000\times\log_2 1000 = 1000\times9.97 = 9966$ steps, which is $9966\times40 = 398\,600$ cycles, or 0.025 s. Merge sort is 12 times faster on average although each of its steps costs twice as much.

(b) Insertion sort: the count grows by $10^{2} = 100$, to 31 s. Merge sort: $10\,000\times13.29 = 132\,900$ steps, 0.33 s. The gap has grown from 12 times to 94 times. A slower algorithm can be rescued by a faster processor only until the data grows.

## Searching

**Linear search** looks at each item in turn until it finds the target. If the target is equally likely to be anywhere among $n$ items, the average number of comparisons is $(n+1)/2$ and the worst case is $n$. It is $O(n)$. It works on any data and needs no preparation.

**Binary search** needs the data to be sorted, and repays it handsomely. Compare the target with the middle item. If they match, stop. If the target is smaller, it can only be in the lower half, so throw the upper half away. Otherwise throw the lower half away. Repeat on what is left.

How many comparisons can this take? Each one at least halves the number of candidates. Starting from $n$, after $k$ comparisons at most $n/2^{k}$ candidates remain. The search must end by the time fewer than one remains, so the worst case is the smallest $k$ with $n/2^{k} < 1$, which is

$$k_{max} = \lfloor \log_2 n \rfloor + 1$$

A thousand items need at most 10 comparisons. A million need 20. Doubling the data adds one step.

```figure
caption: Binary search for 63 in a sorted array of 15 values. Each probe (dot) halves the range still in play (bar). The value is found on the fourth probe.
<svg viewBox="0 0 720 330">
  <g fill="#1b3a2d" stroke="#a9bfb2" stroke-width="2">
    <path d="M60 70 H660 V110 H60 Z"/>
  </g>
  <path d="M100 70 V110 M140 70 V110 M180 70 V110 M220 70 V110 M260 70 V110 M300 70 V110 M340 70 V110 M380 70 V110 M420 70 V110 M460 70 V110 M500 70 V110 M540 70 V110 M580 70 V110 M620 70 V110" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <rect x="540" y="70" width="40" height="40" fill="#2f6b54" stroke="#e4eeb2" stroke-width="3"/>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle"><text x="80" y="96">3</text><text x="120" y="96">8</text><text x="160" y="96">12</text><text x="200" y="96">17</text><text x="240" y="96">21</text><text x="280" y="96">26</text><text x="320" y="96">30</text><text x="360" y="96">35</text><text x="400" y="96">41</text><text x="440" y="96">47</text><text x="480" y="96">52</text><text x="520" y="96">58</text><text x="560" y="96">63</text><text x="600" y="96">69</text><text x="640" y="96">74</text></g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle"><text x="80" y="58">0</text><text x="120" y="58">1</text><text x="160" y="58">2</text><text x="200" y="58">3</text><text x="240" y="58">4</text><text x="280" y="58">5</text><text x="320" y="58">6</text><text x="360" y="58">7</text><text x="400" y="58">8</text><text x="440" y="58">9</text><text x="480" y="58">10</text><text x="520" y="58">11</text><text x="560" y="58">12</text><text x="600" y="58">13</text><text x="640" y="58">14</text></g>
  <text x="60" y="34" fill="#a9bfb2" font-size="14">index</text>
  <g fill="none" stroke="#eef3e2" stroke-width="3" stroke-linecap="round">
    <path d="M62 156 H658 M62 148 V164 M658 148 V164"/>
    <path d="M382 204 H658 M382 196 V212 M658 196 V212"/>
    <path d="M542 252 H658 M542 244 V260 M658 244 V260"/>
    <path d="M542 300 H578 M542 292 V308 M578 292 V308"/>
  </g>
  <g fill="#f0a173">
    <circle cx="360" cy="156" r="8"/><circle cx="520" cy="204" r="8"/><circle cx="600" cy="252" r="8"/>
  </g>
  <circle class="pulse" cx="560" cy="300" r="9" fill="#e4eeb2"/>
  <g fill="#a9bfb2" font-size="14">
    <text x="62" y="140">Probe 1: 35 is too small, keep the upper half</text>
  </g>
  <g fill="#a9bfb2" font-size="14" text-anchor="end">
    <text x="366" y="209">Probe 2: 58 is too small</text>
    <text x="526" y="257">Probe 3: 69 is too big</text>
  </g>
  <text x="526" y="305" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">Probe 4: found 63</text>
</svg>
```

```c
// Returns the index of key in the sorted array a[0..n-1], or -1 if it is absent
int binary_search(const int16_t *a, int n, int16_t key) {
  int lo = 0, hi = n - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;    // not (lo + hi) / 2, which can overflow
    if (a[mid] == key) return mid;
    if (a[mid] < key)  lo = mid + 1;
    else               hi = mid - 1;
  }
  return -1;
}
```

> [!real] The bug that hid in binary search for decades
> In 2006 the software engineer Joshua Bloch reported that the binary search in the Java standard library, which he had written, contained a bug that had gone unnoticed for about nine years. The line `mid = (low + high) / 2` overflows when the array has more than about a billion elements, because the sum exceeds the largest 32-bit signed integer and becomes negative. The same line appears in many textbooks. The fix is the one in the code above. On a microcontroller with 16-bit integers the same mistake bites at just 16 384 elements.

Embedded systems use search constantly through **lookup tables**. Instead of evaluating a slow formula, such as the logarithm that turns a thermistor reading into a temperature, the program stores precomputed pairs of input and output in flash memory, finds the two entries on either side of the input by binary search, and joins them with a straight line. For an input $x$ between table points $(x_i, y_i)$ and $(x_{i+1}, y_{i+1})$, **linear interpolation** gives

$$y = y_i + (x - x_i)\,\frac{y_{i+1} - y_i}{x_{i+1} - x_i}$$

This trades memory for time, one of the standard bargains in engineering. The successive-approximation ADC in [[computer/signals-sampling]] is binary search built in hardware: it finds an $n$-bit code in $n$ steps.

### Worked example: searching a calibration table

A thermistor calibration table has 256 entries sorted by ADC code. Each probe of the table takes 3 μs. (a) Compare the worst-case binary search time with the average linear search time. (b) The sensor is read 1000 times a second. What fraction of the processor does each search use? (c) An ADC reading of 613 falls between the entries (600, 24.0 °C) and (620, 22.5 °C). Find the temperature.

(a) Binary search: $\lfloor \log_2 256 \rfloor + 1 = 9$ probes at most, so $9\times3 = 27\ \mu\text{s}$. Linear search: $(256 + 1)/2 = 128.5$ probes on average, so 386 μs.

(b) At 1000 searches a second, binary search uses $1000\times27\times10^{-6} = 2.7\%$ of the processor and linear search uses 38.6%.

(c) $y = 24.0 + (613 - 600)\times\dfrac{22.5 - 24.0}{620 - 600} = 24.0 + 13\times(-0.075) = 23.0\ ^\circ\text{C}$.

## Sorting

Sorting puts data in order so that it can be searched by halving, so that the median or the largest few values can be read off directly, or so that duplicates sit side by side.

### Insertion sort

**Insertion sort** works the way most people sort a hand of cards. Keep the left part of the array sorted. Take the next item, slide larger items one place to the right, and drop it into the gap.

```c
void insertion_sort(int16_t *a, int n) {
  for (int i = 1; i < n; i++) {
    int16_t x = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > x) {    // slide larger items one place right
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = x;
  }
}
```

Count the comparisons. Item $i$ is compared with at most $i$ items to its left. In the worst case, when the input is in reverse order, every comparison happens:

$$T_{worst}(n) = \sum_{i=1}^{n-1} i = \frac{n(n-1)}{2}$$

On random data each item slides, on average, half-way, giving about $n(n-1)/4$. If the data is already sorted, each item needs one comparison and nothing moves, so the cost is only $n - 1$. Insertion sort is $O(n^{2})$ in general but $O(n)$ on nearly sorted data. It sorts **in place**, needing no extra memory, and it is **stable**: equal items keep their original order. For a few dozen items it is usually the fastest method there is.

### Merge sort

**Merge sort** uses a different idea, divide and conquer. Split the array in half, sort each half (by the same method), then merge the two sorted halves by repeatedly taking the smaller of the two front items. Merging two halves with $n$ items in total takes at most $n$ steps.

Let $T(n)$ be the cost of sorting $n$ items. Sorting two halves and merging gives the recurrence

$$T(n) = 2\,T(n/2) + n, \qquad T(1) = 0$$

Unroll it by substituting the formula into itself:

$$T(n) = 2\big[2T(n/4) + n/2\big] + n = 4T(n/4) + 2n = 8T(n/8) + 3n = \dots = 2^{k}\,T(n/2^{k}) + kn$$

The halving stops when $n/2^{k} = 1$, that is $k = \log_2 n$. Then $T(1) = 0$ and

$$T(n) = n\log_2 n$$

There are $\log_2 n$ levels of splitting and each level costs $n$. This is true for every input: merge sort has no bad cases. Its price is memory, because merging needs a second array of $n$ items.

**Quicksort**, the usual library sort, also averages $O(n\log n)$ and needs little extra memory, but in its simple form it degrades to $O(n^{2})$ on unlucky input. For a hard deadline that worst case is what counts.

> [!real] The sort inside Python and Android
> The built-in sort in Python, and the sort used for objects in Java and Android, is Timsort, written by Tim Peters in 2002. It is a merge sort that looks for stretches of the input that are already in order and uses insertion sort on short pieces. Real data is often partly sorted, and on such data Timsort approaches $n$ steps instead of $n\log_2 n$.

### Worked example: a median filter that ignores spikes

A distance sensor occasionally returns a wild reading. The last five readings are 512, 498, 1023, 505 and 509. (a) Compare their mean and median. (b) Count the comparisons insertion sort makes on this input. (c) What is the worst-case count for 5 items, and the time if each comparison-and-shift costs 1.5 μs?

(a) The mean is $(512 + 498 + 1023 + 505 + 509)/5 = 609.4$, dragged far from the true value by one spike. Sorted, the readings are 498, 505, 509, 512, 1023, and the median (the middle one) is 509. The spike has no effect on it. A moving average, as in [[computer/signals-sampling]], reduces random noise. A **median filter** removes outliers.

(b) Trace the sort. Insert 498: compared with 512 (1 comparison), which slides right. Insert 1023: compared with 512 (1), stays. Insert 505: compared with 1023, 512 and 498 (3). Insert 509: compared with 1023, 512 and 505 (3). Total: $1 + 1 + 3 + 3 = 8$.

(c) Worst case: $5\times4/2 = 10$ comparisons, 15 μs. For so few items no cleverer algorithm is worth its complexity.

## Queues and ring buffers

Data often arrives at one rate and is used at another. Bytes come in from a serial port whenever the sender likes, but the main loop may be busy writing to a memory card. A **queue** sits between the two. The producer adds items at the back and the consumer takes them from the front, so items leave in the order they arrived: first in, first out, or **FIFO**. (A **stack** is the opposite, last in first out, and is what the processor uses for function calls.)

On a microcontroller a queue is built as a **ring buffer**, also called a circular buffer: a fixed array with two indices.

- `head` is where the next item will be written.
- `tail` is where the next item will be read.

Each index moves forward by one after use, and when it passes the end of the array it wraps round to zero. No data is ever moved, so adding and removing are both $O(1)$ and take the same short time on every call. That predictability is why ring buffers suit interrupt service routines.

```figure
caption: A ring buffer of 8 slots holding four items. Writing advances the head and reading advances the tail. Both wrap from slot 7 back to slot 0, so the array behaves like a loop.
<svg viewBox="0 0 720 330">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
    <marker id="h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
    <marker id="t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0a173"/></marker>
  </defs>
  <path class="flow" d="M634 150 C700 150 700 56 600 56 H120 C20 56 20 150 84 150" fill="none" stroke="#a9bfb2" stroke-width="2.5" marker-end="url(#a)"/>
  <text x="360" y="42" fill="#a9bfb2" font-size="14" text-anchor="middle">after slot 7, wrap to slot 0</text>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5">
    <rect x="104" y="120" width="64" height="60"/><rect x="168" y="120" width="64" height="60"/>
    <rect x="488" y="120" width="64" height="60"/><rect x="552" y="120" width="64" height="60"/>
  </g>
  <g fill="#1b3a2d" stroke="#eef3e2" stroke-width="2.5">
    <rect x="232" y="120" width="64" height="60"/><rect x="296" y="120" width="64" height="60"/>
    <rect x="360" y="120" width="64" height="60"/><rect x="424" y="120" width="64" height="60"/>
  </g>
  <g fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">
    <text x="136" y="156">C</text><text x="200" y="156">D</text><text x="520" y="156">A</text><text x="584" y="156">B</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="136" y="200">0</text><text x="200" y="200">1</text><text x="264" y="200">2</text><text x="328" y="200">3</text>
    <text x="392" y="200">4</text><text x="456" y="200">5</text><text x="520" y="200">6</text><text x="584" y="200">7</text>
    <text x="264" y="156">empty</text><text x="328" y="156">empty</text><text x="392" y="156">empty</text><text x="456" y="156">empty</text>
  </g>
  <line x1="264" y1="262" x2="264" y2="212" stroke="#e4eeb2" stroke-width="3.5" marker-end="url(#h)"/>
  <text x="264" y="284" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">head = 2</text>
  <text x="264" y="304" fill="#a9bfb2" font-size="13" text-anchor="middle">next write goes here</text>
  <line x1="520" y1="262" x2="520" y2="212" stroke="#f0a173" stroke-width="3.5" marker-end="url(#t)"/>
  <text x="520" y="284" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">tail = 6</text>
  <text x="520" y="304" fill="#a9bfb2" font-size="13" text-anchor="middle">next read: A, the oldest</text>
</svg>
```

Two details need care.

**Wrapping.** With an array of $N$ slots the next index is $(i + 1) \bmod N$. Division is slow on small processors. If $N$ is a power of two, the remainder is just the bottom bits, so the wrap becomes one AND operation: `(i + 1) & (N - 1)`. This uses the bit masks of [[computer/digital-logic]].

**Full or empty?** When `head == tail` the buffer is empty. If the buffer were allowed to fill completely, `head` would catch up with `tail` and the full state would look the same as the empty state. The simplest cure is to treat the buffer as full when one slot is still free. An array of $N$ slots therefore holds at most $N - 1$ items, and the number stored is

$$\text{count} = (\text{head} - \text{tail}) \bmod N$$

```c
#define SIZE 64                       // must be a power of two
volatile uint8_t buf[SIZE];
volatile uint8_t head = 0, tail = 0;

bool put(uint8_t b) {                 // called from the receive interrupt
  uint8_t next = (head + 1) & (SIZE - 1);
  if (next == tail) return false;     // full: this byte is lost
  buf[head] = b;
  head = next;
  return true;
}

bool get(uint8_t *b) {                // called from the main loop
  if (head == tail) return false;     // empty
  *b = buf[tail];
  tail = (tail + 1) & (SIZE - 1);
  return true;
}
```

Only the interrupt changes `head` and only the main loop changes `tail`. Each is a single byte, written in one instruction. With this discipline, one producer and one consumer can share the buffer without switching interrupts off.

**How big?** If the consumer stops for a time $t_{block}$ while data arrives at a rate $r_{in}$ items per second, the queue grows by $r_{in}\,t_{block}$. If instead the consumer keeps working at a rate $r_{out}$ that is lower than $r_{in}$ during a burst lasting $t_{burst}$, the backlog peaks at

$$\text{backlog} = (r_{in} - r_{out})\,t_{burst}$$

The buffer must hold the larger of these, plus the one spare slot. Over the long run the average $r_{out}$ must exceed the average $r_{in}$, or no buffer is big enough.

### Worked example: sizing a serial buffer for a GPS receiver

A GPS module sends a 480-byte burst once a second at 9600 baud, which is 960 bytes per second (each byte takes 10 bit times, as [[computer/communication]] explains). (a) How long is the burst? (b) Once per second the main loop stops for up to 80 ms to write to a memory card. What power-of-two buffer survives that? (c) A slow parser can only remove 600 bytes per second. What buffer is needed now?

(a) $480/960 = 0.50\ \text{s}$.

(b) In 80 ms, $960\times0.080 = 76.8$, so up to 77 bytes arrive unread. With one slot kept free the buffer needs at least 78 slots. The next power of two is 128.

(c) During the burst the backlog grows at $960 - 600 = 360$ bytes per second for 0.50 s, reaching 180 bytes. If the 80 ms pause also falls inside the burst, the parser removes $600\times0.08 = 48$ fewer bytes, so the peak is $180 + 48 = 228$. That needs 229 slots: use 256. In the half second between bursts the parser clears the backlog ($228/600 = 0.38\ \text{s}$), so the average rates balance.

## Fixed-point arithmetic

Many microcontrollers have no floating-point hardware. A `float` calculation is then done by a software routine that takes tens to hundreds of times longer than an integer operation. The alternative is **fixed-point arithmetic**: store a fraction as an integer by agreeing, in advance, where the binary point sits.

In the format written **Qm.f** a signed number has $m$ integer bits (including the sign) and $f$ fraction bits, in a word of $m + f$ bits. The stored integer $X$ stands for the real value

$$x = \frac{X}{2^{f}}$$

So the **resolution**, the smallest step, is $2^{-f}$, and the range is $-2^{m-1}$ to $2^{m-1} - 2^{-f}$. In Q8.8 a 16-bit word covers $-128$ to $+127.996$ in steps of $1/256$. To convert a real value, multiply by $2^{f}$ and round to the nearest integer. The rounding error is at most half a step.

```figure
caption: The number 3.75 in Q8.8 format. The bits to the right of the binary point have weights one half, one quarter and so on. The stored integer is 960, and 960 divided by 256 is 3.75.
<svg viewBox="0 0 720 300">
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2">
    <rect x="56" y="112" width="304" height="40"/>
  </g>
  <g fill="#1b3a2d" stroke="#eef3e2" stroke-width="2">
    <rect x="360" y="112" width="304" height="40"/>
  </g>
  <path d="M94 112 V152 M132 112 V152 M170 112 V152 M208 112 V152 M246 112 V152 M284 112 V152 M322 112 V152 M398 112 V152 M436 112 V152 M474 112 V152 M512 112 V152 M550 112 V152 M588 112 V152 M626 112 V152" fill="none" stroke="#eef3e2" stroke-width="2"/>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle"><text x="75" y="100">-128</text><text x="113" y="100">64</text><text x="151" y="100">32</text><text x="189" y="100">16</text><text x="227" y="100">8</text><text x="265" y="100">4</text><text x="303" y="100">2</text><text x="341" y="100">1</text><text x="379" y="100">1/2</text><text x="417" y="80">1/4</text><text x="455" y="100">1/8</text><text x="493" y="80">1/16</text><text x="531" y="100">1/32</text><text x="569" y="80">1/64</text><text x="607" y="100">1/128</text><text x="645" y="80">1/256</text></g>
  <g fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle"><text x="75" y="138">0</text><text x="113" y="138">0</text><text x="151" y="138">0</text><text x="189" y="138">0</text><text x="227" y="138">0</text><text x="265" y="138">0</text><text x="303" y="138">1</text><text x="341" y="138">1</text><text x="379" y="138">1</text><text x="417" y="138">1</text><text x="455" y="138">0</text><text x="493" y="138">0</text><text x="531" y="138">0</text><text x="569" y="138">0</text><text x="607" y="138">0</text><text x="645" y="138">0</text></g>
  <line x1="360" y1="60" x2="360" y2="196" stroke="#f0a173" stroke-width="3" stroke-dasharray="6 5"/>
  <text x="360" y="48" fill="#f0a173" font-size="15" font-weight="600" text-anchor="middle">binary point</text>
  <text x="208" y="184" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">8 integer bits: 2 + 1 = 3</text>
  <text x="512" y="184" fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">8 fraction bits: 0.5 + 0.25</text>
  <text x="360" y="236" fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">stored integer 960, value 960 / 256 = 3.75</text>
  <text x="360" y="266" fill="#a9bfb2" font-size="14" text-anchor="middle">the binary point is not stored: it is an agreement in the code</text>
</svg>
```

The rules of arithmetic follow from $x = X/2^{f}$.

- **Addition and subtraction.** If both numbers use the same format, add the stored integers: $X/2^{f} + Y/2^{f} = (X + Y)/2^{f}$. Nothing else is needed. Numbers in different formats must be shifted to line up their binary points first.
- **Multiplication.** $\dfrac{X}{2^{f}}\times\dfrac{Y}{2^{f}} = \dfrac{XY}{2^{2f}}$. The raw product has $2f$ fraction bits, so shift it right by $f$ to return to the format. The raw product is also twice as wide as the inputs, so it must be computed in a double-width variable.
- **Division.** $\dfrac{X/2^{f}}{Y/2^{f}} = \dfrac{X}{Y}$ has lost its scaling, so shift the top left by $f$ first: $(X \ll f)/Y$, again in double width.
- **Rounding.** A right shift throws away the low bits, which always rounds downwards. Adding half a step ($2^{f-1}$) before the shift rounds to nearest and removes the bias.

```c
typedef int16_t q8_8;                   // 8 integer bits, 8 fraction bits

q8_8 q_mul(q8_8 a, q8_8 b) {
  int32_t p = (int32_t)a * b;           // 32-bit product with 16 fraction bits
  return (q8_8)((p + 128) >> 8);        // add half a step, then drop 8 bits
}
```

The designer's job is to choose $m$ and $f$. Too few integer bits and the value overflows, as in [[computer/digital-logic]]. Too few fraction bits and rounding errors are large. The procedure is: find the largest magnitude each variable can reach, give it enough integer bits for that, and spend all the remaining bits on the fraction.

> [!real] Doom ran on fixed point
> The 1993 game Doom did its three-dimensional geometry in 16.16 fixed point: 32-bit integers with 16 fraction bits. Many of the 386 and 486 computers it was written for had no floating-point hardware, or a slow one, and integer arithmetic let the game draw its world fast enough to play.

### Worked example: multiplying in Q8.8

(a) Convert 3.75 and $-1.5$ to Q8.8 and multiply them. (b) Compute $0.1\times0.1$ in Q8.8 and find the percentage error. (c) Repeat (b) in a format with 16 fraction bits.

(a) $3.75\times256 = 960$ and $-1.5\times256 = -384$. The raw product is $960\times(-384) = -368\,640$. Shifting right by 8 divides by 256: $-1440$. As a real value this is $-1440/256 = -5.625$, which is exactly $3.75\times(-1.5)$. Both inputs happened to be exact in binary.

(b) $0.1\times256 = 25.6$, which rounds to 26. Already the stored value is $26/256 = 0.1016$, an error of 1.6%. The raw product is $26\times26 = 676$. Rounding: $(676 + 128) \gg 8 = 3$, which stands for $3/256 = 0.0117$. The true answer is 0.01, so the error is 17%. Without rounding the result would be 2, standing for 0.0078, an error of 22%. The result is only about 2.6 steps in size, so the format is far too coarse for it.

(c) With $f = 16$: $0.1\times65\,536 = 6553.6$, stored as 6554. The raw product is $6554^{2} = 42\,954\,916$. Dividing by 65 536 and rounding gives 655, which stands for $655/65\,536 = 0.009995$. The error is 0.05%. The same calculation, with eight more fraction bits, is 300 times more accurate.

## When small errors grow

A single rounding error in fixed point is at most half a step, which is usually far smaller than the noise on any sensor. The danger lies in what happens next. Some calculations shrink an error or leave it alone. Others repeat it, or multiply it by a number that keeps increasing, until it is large enough to matter. Two questions should be asked of every rounded constant: what is its *relative* error, and what is the largest number it will ever multiply?

The relative error of a constant $c$ stored with $f$ fraction bits is at most half a step divided by the value, $2^{-(f+1)}/c$. Small constants are therefore the worst: 0.1 stored with 8 fraction bits is wrong by up to 2%, while 100.1 in the same format is wrong by at most 0.002%. If that constant then multiplies a count $n$ that grows without limit, the absolute error is $n$ times the error in the constant, and it grows without limit too.

> [!real] The Patriot failure at Dhahran
> The Patriot system's clock counted tenths of a second as an integer. To get seconds, the software multiplied the count by 0.1 held in a 24-bit fixed-point register. In binary, 0.1 is the endlessly repeating pattern 0.000110011001100..., so the register held a slightly smaller number. The report of the US General Accounting Office found that after about 100 hours of continuous running the computed time was wrong by about 0.34 s, enough to move the predicted position of the Scud outside the region the radar was searching. Updated software reached the site the day after the attack.

### Worked example: the Patriot clock error

Model the stored constant as 0.1 truncated to 23 binary fraction bits. (a) Find the error in the constant. (b) Find the time error after 100 hours. (c) A Scud travels at about 1676 m/s. How far does it move in that time?

(a) $0.1\times2^{23} = 838\,860.8$, truncated to 838 860. The stored value is $838\,860/2^{23} = 0.099\,999\,905$. The error is $0.8/2^{23} = 9.54\times10^{-8}$ per tick, a relative error of about 1 part in a million.

(b) 100 hours is $100\times3600\times10 = 3.6\times10^{6}$ ticks. The accumulated error is $3.6\times10^{6}\times9.54\times10^{-8} = 0.343\ \text{s}$.

(c) $1676\times0.343 = 575\ \text{m}$.

The lesson is not that fixed point is dangerous. An error of one part in a million is harmless if it does not grow. It grew because the system ran for far longer than anyone had assumed, and a tiny *relative* error in time became a large *absolute* one. Whenever a rounded constant multiplies a number that keeps increasing, work out the error at the largest value the number will ever reach.

## Going deeper

### No comparison sort can beat n log n

Merge sort takes about $n\log_2 n$ comparisons. Could a cleverer method do fundamentally better? For any method that works by comparing pairs of items, the answer is no, and the proof is short.

There are $n!$ possible orders in which $n$ different items could arrive, and the algorithm must tell them all apart, because each needs a different rearrangement. Every comparison has two outcomes, so $k$ comparisons can distinguish at most $2^{k}$ cases. Therefore

$$2^{k} \ge n! \quad\Rightarrow\quad k \ge \log_2(n!)$$

To estimate $\log_2(n!)$, write it as a sum and compare the sum with an integral, the technique of [[foundations/integrals]]:

$$\ln(n!) = \sum_{i=1}^{n} \ln i \approx \int_{1}^{n} \ln x\,dx = n\ln n - n + 1$$

Dividing by $\ln 2$ gives $\log_2(n!) \approx n\log_2 n - 1.44\,n$. For 10 items the exact value is $\log_2(3\,628\,800) = 21.8$, so at least 22 comparisons are needed in the worst case. Merge sort is within a small factor of the best that any comparison sort can ever do. This kind of argument, a limit that applies to every possible algorithm, is what makes the study of algorithms a science.

### Rounding bias and accumulating error

Each time a fixed-point result is truncated, the error lies between 0 and 1 step and averages half a step, always in the same direction. In a calculation that feeds back on itself, such as the exponential filter of [[computer/signals-sampling]] or the integral term of a [[robotics/pid|PID controller]], this bias accumulates as a steady drift. Rounding to nearest makes the average error zero, so that errors partly cancel instead of adding. When a product of a constant and a growing count is needed, keep the count as an exact integer and apply the constant once, at the end, instead of adding a rounded increment on every tick.

### Worked example: designing a fixed-point odometer

A robot has wheels of diameter 65 mm with encoders giving 360 ticks per revolution. Its 32-bit microcontroller must report the distance travelled in millimetres, up to 10 km, without floating point. The plan is to keep an exact tick count and compute $d = (\text{ticks}\times K) \gg s$, where $K = \text{round}(d_{tick}\times2^{s})$ and $d_{tick}$ is the distance per tick. Choose $s$ and find the worst error.

**Step 1: the constant.** $d_{tick} = \pi\times65/360 = 0.567\,232\ \text{mm}$.

**Step 2: the range.** 10 km is $10^{7}\ \text{mm}$, so the count reaches $10^{7}/0.567\,232 = 1.763\times10^{7}$ ticks. That needs 25 bits, so a 32-bit count is safe.

**Step 3: try a 32-bit product.** The product $\text{ticks}\times K$ must stay below $2^{32}$, so $K < 2^{32}/(1.763\times10^{7}) = 243.6$. Then $2^{s} < 243.6/0.567 = 429$, so the largest shift is $s = 8$. That gives $K = \text{round}(0.567\,232\times256) = \text{round}(145.21) = 145$.

The constant actually used is $145/256 = 0.566\,406$. Its relative error is $(0.566\,406 - 0.567\,232)/0.567\,232 = -0.146\%$. Over 10 km the reading is short by $0.00146\times10\,000 = 14.6\ \text{m}$. That is poor.

**Step 4: use a 64-bit product.** With $s = 24$, $K = \text{round}(0.567\,232\times2^{24}) = 9\,516\,574$. The product reaches $1.763\times10^{7}\times9.52\times10^{6} = 1.68\times10^{14}$, which needs 48 bits and fits easily in 64. The rounding error in $K$ is at most half a unit in 9.5 million, and here it is about 1 part in $10^{8}$. Over 10 km the error is about 0.1 mm.

**Step 5: check the cost.** One 32-bit by 32-bit multiplication giving a 64-bit result, and one shift. Many 32-bit microcontrollers do this multiplication in a single instruction. The result is exact to well below the mechanical errors of the wheel, such as tyre wear, which [[robotics/kinematics]] discusses under odometry.

The 32-bit attempt failed because range and resolution compete for the same bits. Widening the intermediate result, for one operation only, removed the conflict.

## Explore it

```lab
title: Which sort wins?
intro: Compare the running time of insertion sort and merge sort as the number of items grows, and find where they cross over.
var n = 64 | 2..2000 step 2 | Number of items |
var tins = 1.25 | 0.25..5 step 0.25 | Time per insertion-sort step | µs
var tmer = 2.5 | 0.5..20 step 0.5 | Time per merge-sort step | µs
out Tins = n^2/4*tins/1000 | Insertion sort, average | ms
out Tmer = n*(ln(n)/ln(2))*tmer/1000 | Merge sort | ms
out ratio = Tins/Tmer | Insertion time divided by merge time |
out bins = ln(n)/ln(2) + 1 | Binary search probes, worst case |
plot Tins, Tmer vs n | Sorting time against number of items
try: With the starting values, predict which sort is faster for 20 items and for 500 items, then check. Find the crossover size. Now make each merge step 8 times as costly as an insertion step. Where is the crossover? Why do library sorts switch to insertion sort for small pieces?
```

## Formulas to know

- $f(n) \le c\,g(n)\ \text{for all } n \ge n_0$ :: the meaning of $f(n) = O(g(n))$: beyond some size, $f$ grows no faster than a multiple of $g$
- $k_{max} = \lfloor \log_2 n \rfloor + 1$ :: the most comparisons binary search can need on $n$ sorted items
- $T_{worst}(n) = \dfrac{n(n-1)}{2}$ :: worst-case comparisons for insertion sort; the average is about half of this
- $T(n) = 2T(n/2) + n \;\Rightarrow\; T(n) = n\log_2 n$ :: the merge sort recurrence and its solution
- $y = y_i + (x - x_i)\dfrac{y_{i+1} - y_i}{x_{i+1} - x_i}$ :: linear interpolation between two entries of a lookup table
- $\text{count} = (\text{head} - \text{tail}) \bmod N$ :: items held in a ring buffer of $N$ slots, which is full at $N - 1$
- $\text{backlog} = (r_{in} - r_{out})\,t_{burst}$ :: how far a queue grows during a burst when data arrives faster than it is removed
- $x = \dfrac{X}{2^{f}}$ :: the real value of a fixed-point number stored as the integer $X$ with $f$ fraction bits; the resolution is $2^{-f}$
- $x\,y \;\rightarrow\; (X\,Y + 2^{f-1}) \gg f$ :: fixed-point multiplication with rounding, using a double-width product
- $k \ge \log_2(n!) \approx n\log_2 n - 1.44n$ :: the least number of comparisons any comparison sort needs in the worst case

## Watch out

- Big-O hides constants. For small $n$ an $O(n^{2})$ method can be the fastest. Measure or count before replacing simple code with clever code.
- Binary search only works on sorted data. Searching an unsorted array by halving gives wrong answers with no warning.
- A ring buffer of $N$ slots that uses the one-free-slot rule holds $N - 1$ items, not $N$.
- A full buffer loses data silently unless the code checks for it. Count the overruns and size the buffer from the worst-case burst, not the average rate.
- After a fixed-point multiplication you must shift right by $f$, and the product must be formed in a wider type. Forgetting either gives results that are wildly wrong or that overflow.
- Adding or comparing two fixed-point numbers in different Q formats is meaningless until their binary points are lined up.
- Decimal fractions such as 0.1 are not exact in binary, in fixed point or in floating point. Never test two computed fractions for exact equality, and check how errors accumulate over the longest running time.

## Check yourself

1. [mcq] Binary search on a sorted array of $n$ items has time complexity
   - ( ) $O(1)$
   - (x) $O(\log n)$
   - ( ) $O(n)$
   - ( ) $O(n^{2})$
   > Each comparison halves the range still to be searched, so the number of steps grows as $\log_2 n$.
2. [mcq] What must be true of the data before binary search can be used?
   - ( ) It must contain no duplicates
   - ( ) Its length must be a power of two
   - (x) It must be sorted
   - ( ) It must be stored in a ring buffer
   > The method discards half the data on the strength of one comparison, which is only valid if the data is in order.
3. [num] What is the largest number of comparisons binary search needs to find an item among 1000 sorted items?
   = 10 ± 0 | calc: round(log(1000)/log(2)-0.5)+1
   > $\lfloor \log_2 1000 \rfloor + 1 = 9 + 1 = 10$, since $2^{9} = 512 \le 1000 < 1024 = 2^{10}$.
4. [mcq] A ring buffer is used between a receive interrupt and the main loop mainly because
   - ( ) it sorts the incoming data
   - ( ) it compresses the data
   - (x) it stores data in arrival order while the main loop is busy, with fast constant-time operations
   - ( ) it makes the serial port faster
   > A ring buffer is a first-in, first-out queue whose put and get operations take the same short time on every call, which suits an interrupt routine.
5. [num] How many comparisons does insertion sort make, in the worst case, on 50 items?
   = 1225 ± 0 | calc: 50*49/2
   > $n(n-1)/2 = 50\times49/2 = 1225$.
6. [mcq] In Q8.8 fixed-point format the smallest step between two values is
   - ( ) 1/8
   - ( ) 1/16
   - (x) 1/256
   - ( ) 1/65 536
   > There are 8 fraction bits, so the resolution is $2^{-8} = 1/256 \approx 0.0039$.
7. [num] What integer is stored for the value 2.5 in Q8.8 format?
   = 640 ± 0 | calc: 2.5*2^8
   > $X = x\times2^{f} = 2.5\times256 = 640$.
8. [mcq] Why is insertion sort often chosen for sorting 10 items on a microcontroller, even though it is $O(n^{2})$?
   - ( ) It is the only sort that works on integers
   - (x) For small $n$ its simple inner loop makes it fast, and it needs no extra memory
   - ( ) $O(n^{2})$ is faster than $O(n\log n)$
   - ( ) It never needs more than $n$ comparisons
   > Big-O describes growth for large $n$. For a handful of items the small constant factor and in-place operation of insertion sort win.
9. [num] An algorithm takes $n^{2}$ steps of 0.5 μs each. How long does it take, in seconds, for $n = 2000$?
   = 2 ± 0.02 s | calc: 2000^2*0.5e-6
   > $2000^{2} = 4\times10^{6}$ steps, and $4\times10^{6}\times0.5\times10^{-6} = 2.0\ \text{s}$.
10. [num] A ring buffer has 64 slots. Its head index is 10 and its tail index is 50. How many items does it hold?
   = 24 ± 0 | calc: 10-50+64
   > $(\text{head} - \text{tail}) \bmod 64 = (10 - 50) \bmod 64 = -40 + 64 = 24$. The data occupies slots 50 to 63 (14 items) and 0 to 9 (10 items).
11. [mcq] A hard real-time task must sort its data before a deadline. Which property of the sorting algorithm matters most?
   - ( ) Its best-case time
   - ( ) Its average time
   - (x) Its worst-case time
   - ( ) The length of its source code
   > A deadline must be met every time, so the design must be based on the worst case. This is why simple quicksort, with an $O(n^{2})$ worst case, is avoided in such tasks.
12. [num] What is the resolution of the Q4.12 format, as a decimal?
   = 0.000244 ± 0.000003 | calc: 1/2^12
   > $2^{-12} = 1/4096 = 0.000244$.
13. [mcq] Two Q8.8 numbers are multiplied as 16-bit integers and the result is used directly, with no shift. The result is
   - ( ) correct
   - ( ) too small by a factor of 256
   - (x) too large by a factor of 256, and likely to overflow
   - ( ) negative
   > The raw product has 16 fraction bits. Read as Q8.8 it is $2^{8}$ times too big, and it needs up to 32 bits, so a 16-bit variable usually overflows.
14. [num] In Q8.8, 1.5 is stored as 384 and 2.25 as 576. What integer is stored for their product after the correct shift?
   = 864 ± 0 | calc: 384*576/256
   > $384\times576 = 221\,184$. Shifting right by 8 divides by 256: 864. Check: $864/256 = 3.375 = 1.5\times2.25$.
15. [num] A sorted table holds 1 000 000 entries. How many times fewer comparisons does binary search need in the worst case (20) than linear search needs on average?
   = 25000 ± 50 | calc: (1e6/2)/20
   > Linear search averages about $n/2 = 500\,000$ comparisons. $500\,000/20 = 25\,000$.
16. [num] Bytes arrive at 11 520 per second. The main loop can be blocked for up to 25 ms. A ring buffer keeps one slot free and its size must be a power of two. What is the smallest size, in slots, that never loses data?
   = 512 ± 0 | calc: 2^9
   > $11\,520\times0.025 = 288$ bytes can arrive while the loop is blocked, so 289 slots are needed. $2^{8} = 256$ is too small. The next power of two is 512.
17. [num] For 1024 items, how many times more steps does insertion sort need on average ($n^{2}/4$) than merge sort ($n\log_2 n$)?
   = 25.6 ± 0.3 | calc: (1024^2/4)/(1024*10)
   > Insertion: $1024^{2}/4 = 262\,144$. Merge: $1024\times10 = 10\,240$. Ratio: 25.6.
18. [open] Explain why a ring buffer of $N$ slots normally stores at most $N - 1$ items, and describe one other way to tell a full buffer from an empty one. Then explain why the version in this lesson is safe to share between one interrupt and the main loop without disabling interrupts.
   > With only a head and a tail index, an empty buffer has head equal to tail. If all $N$ slots were filled, the head would wrap round to equal the tail again, and the two states could not be told apart. Keeping one slot free means "full" is the state where advancing the head would make it equal the tail. Alternatives: keep a separate count of items, or keep a flag, or let the indices run freely over a larger range and compare their difference with $N$. Safety: only the interrupt writes the head and only the main loop writes the tail; each is one byte, so each update is a single indivisible write; each side reads the other's index only to decide whether to proceed, and a slightly out-of-date value only makes it act cautiously (it may see "full" or "empty" a moment longer than true). A separate shared count would be modified by both sides and would need protection.
19. [num] The value 0.3 is stored in Q0.15 format (15 fraction bits) by rounding to the nearest integer. Find the size of the relative error of the stored value, in parts per million.
   = 40.7 ± 0.5 ppm | calc: abs(9830/32768-0.3)/0.3*1e6
   > $0.3\times32\,768 = 9830.4$, stored as 9830. The stored value is $9830/32\,768 = 0.299\,988$. The relative error is $(0.3 - 0.299\,988)/0.3 = 4.07\times10^{-5}$, or 40.7 parts per million.
20. [num] A clock adds a constant to a Q0.16 seconds counter every millisecond. The constant should be 0.001 s, but 0.001 is truncated to 16 fraction bits. How many seconds slow is the clock after one hour?
   = 29.4 ± 0.3 s | calc: 3.6e6*(0.001-65/65536)
   > $0.001\times65\,536 = 65.536$, truncated to 65. Each tick adds $65/65\,536 = 0.000\,991\,8\ \text{s}$, short by $8.18\times10^{-6}\ \text{s}$. After $3.6\times10^{6}$ ticks the clock is $29.4\ \text{s}$ slow. Counting whole milliseconds in an integer and converting once at the end avoids the error completely.
21. [num] Insertion sort takes $n^{2}/4$ steps on average and a particular merge sort takes $8n\log_2 n$ equivalent steps. Above what number of items (a power of two) does the merge sort become faster? Give the value of $n$ at which the two are equal.
   = 256 ± 0 | calc: 32*8
   > Set $n^{2}/4 = 8n\log_2 n$, so $n = 32\log_2 n$. Trying powers of two: $n = 128$ gives $32\times7 = 224 \ne 128$; $n = 256$ gives $32\times8 = 256$. Both take 16 384 steps at $n = 256$. Below that, insertion sort is faster.
22. [num] A robot stores its position in metres in a signed 32-bit Q16.16 variable and moves steadily at 50 m/s in one direction from zero. After how many seconds does the position overflow?
   = 655 ± 1 s | calc: 2^15/50
   > Q16.16 has 16 integer bits including the sign, so its largest value is just under $2^{15} = 32\,768\ \text{m}$. At 50 m/s this is reached after $32\,768/50 = 655\ \text{s}$, about 11 minutes.
23. [num] What is the smallest number of comparisons with which any comparison sort can be sure of sorting 8 different items? Use $k \ge \log_2(n!)$.
   = 16 ± 0 | calc: round(log(40320)/log(2)+0.5)
   > $8! = 40\,320$ and $\log_2 40\,320 = 15.3$, so at least 16 comparisons are needed. Merge sort on 8 items uses at most 17.
24. [open] You are writing the firmware for a data logger that reads a noisy distance sensor 200 times a second, must reject occasional wild readings, converts each reading to millimetres using a calibration curve, and sends results over a slow serial link. Choose the algorithms and data structures, and justify each choice with a cost estimate.
   > A full answer covers four parts. Outlier rejection: a median filter over the last 5 (or 7) readings, sorted by insertion sort, at most 10 (or 21) comparisons per reading, in place; a ring buffer holds the recent readings. Calibration: a lookup table in flash, sorted by ADC code, searched by binary search ($\lfloor\log_2 n\rfloor + 1$ probes, for example 9 for 256 entries) with linear interpolation between entries, instead of evaluating a formula in floating point. Arithmetic: fixed point, with the format chosen from the largest value (for example millimetres up to 4000 in Q13.3 or a 32-bit Q16.16) and a double-width product in the interpolation; state the resolution. Output: a ring buffer between the main loop and the transmit interrupt, sized from the burst (bytes per result times results per second compared with the link's bytes per second), with a power-of-two size and an overrun counter. The answer should check that the per-sample cost fits in the 5 ms sample period with a wide margin, and that worst-case counts, not averages, are used.

## Key terms

- **Algorithm**: a precise, finite method for solving a problem.
- **Time complexity**: how the number of steps an algorithm takes grows with the size of its input.
- **Big-O notation**: a way of stating an upper bound on growth, ignoring constant factors and smaller terms.
- **Linear search**: checking items one by one, taking up to $n$ steps.
- **Binary search**: finding an item in sorted data by repeatedly halving the range, taking about $\log_2 n$ steps.
- **Lookup table**: precomputed results stored in memory to replace a slow calculation.
- **Insertion sort**: a simple in-place sort that inserts each item into the sorted part to its left.
- **Merge sort**: a divide-and-conquer sort that always takes about $n\log_2 n$ steps but needs a second array.
- **Queue (FIFO)**: a store from which items are removed in the order they were added.
- **Ring buffer**: a queue built from a fixed array with head and tail indices that wrap round.
- **Fixed-point arithmetic**: representing fractions as integers scaled by a fixed power of two.
- **Q format**: the notation Qm.f for a fixed-point number with $m$ integer bits and $f$ fraction bits.
- **Resolution**: the smallest difference a number format can represent, $2^{-f}$ in fixed point.
- **Median filter**: a filter that outputs the middle value of the most recent samples, which removes isolated spikes.
