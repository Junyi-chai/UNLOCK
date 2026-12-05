---
id: digital-logic
title: Digital logic: bits, gates, adders and state machines
stage: Digital hardware
minutes: 75
summary: Represent numbers in binary and two's complement, simplify Boolean functions with Karnaugh maps, build adders, and design clocked state machines that meet their timing.
real: How a 16-bit overflow destroyed the first Ariane 5
keywords: binary, hexadecimal, hex, bits and bytes, two's complement, overflow, my counter goes negative, number wraps around, boolean algebra, logic gate, and or not, nand, xor, truth table, karnaugh map, k-map, simplify logic, adder, carry, flip-flop, latch, clock, setup time, hold time, state machine, fsm, debounce, sequence detector, bitmask, bit shift, what does 0x mean, why 255 plus 1 is 0
builds: calculator, digital clock, game console, traffic light controller, combination lock, vending machine, robot, fpga project, 8-bit computer, reaction timer, led cube, electronic dice
prereq: none
---

## First look

On 4 June 1996 the first Ariane 5 rocket turned sideways and broke apart about 37 seconds after lift-off. Nothing mechanical had failed. A number inside its guidance computer had grown too large for the 16 bits set aside to hold it. Every computer you will ever program, from an Arduino to a flight computer, stores numbers in a fixed number of bits, and every one of them can make the same mistake.

This lesson starts from a single bit and builds upwards. You will learn to read and write binary and hexadecimal, to store negative numbers in two's complement and predict when they overflow, to turn a truth table into the smallest circuit of gates, to build an adder and work out how fast it can run, and to design a clocked state machine from a written specification. These are the tools behind every microcontroller in [[computer/microcontrollers]] and every algorithm in [[computer/algorithms]].

## Why digital: two levels and noise margins

An analogue signal can take any voltage, so any noise added to it changes its meaning. A digital signal is only ever read as one of two values, 0 or 1. A **bit** is one such value. The circuit that receives the signal does not ask "what is the voltage?". It asks "is the voltage in the low band or the high band?". Small errors are thrown away at every stage, so a signal can pass through billions of gates and still be exactly right.

Each logic family publishes four voltages. For common 3.3 V CMOS logic they are:

| Symbol | Meaning | Typical limit |
|---|---|---|
| $V_{OH}$ | lowest voltage an output gives for a 1 | 2.4 V |
| $V_{IH}$ | lowest voltage an input accepts as a 1 | 2.0 V |
| $V_{IL}$ | highest voltage an input accepts as a 0 | 0.8 V |
| $V_{OL}$ | highest voltage an output gives for a 0 | 0.4 V |

The gap between what an output promises and what an input needs is the **noise margin**:

$$NM_H = V_{OH} - V_{IH}, \qquad NM_L = V_{IL} - V_{OL}$$

Here both are 0.4 V. Up to 0.4 V of noise can be added to a wire and the receiver still reads the correct bit. Between 0.8 V and 2.0 V the input is undefined. A signal must cross that band quickly and must not be sampled while it is inside it. That one rule is the source of all the timing constraints later in this lesson.

> [!key] Why digital wins
> Each gate restores its output to a clean high or low. Noise does not build up from stage to stage, so a digital system can be as large as you like and still be exact.

## Counting in binary and hexadecimal

Decimal is a positional system with base 10: the number 507 means $5\times10^{2} + 0\times10^{1} + 7\times10^{0}$. Binary is the same idea with base 2. An $n$-bit pattern $b_{n-1}\dots b_1 b_0$ read as an unsigned number has the value

$$N = \sum_{i=0}^{n-1} b_i\,2^{i}$$

Bit 0, on the right, is the **least significant bit** (LSB). Bit $n-1$ is the **most significant bit** (MSB). With $n$ bits there are $2^{n}$ different patterns, so an unsigned number runs from 0 to $2^{n}-1$. Eight bits (one **byte**) hold 0 to 255. Sixteen bits hold 0 to 65 535. Thirty-two bits hold 0 to 4 294 967 295.

To go the other way and find how many bits a quantity needs, ask for the smallest $n$ with $2^{n}$ greater than the largest value. A 10-bit analogue-to-digital converter gives readings from 0 to 1023. A counter that must reach 100 000 needs 17 bits, because $2^{16} = 65\,536$ is too small and $2^{17} = 131\,072$ is enough.

Long strings of bits are hard to read, so engineers write them in **hexadecimal**, base 16. The sixteen digits are 0 to 9 and then A to F for the values 10 to 15. Because $16 = 2^{4}$, each hex digit stands for exactly four bits. In C, a hex number starts with `0x` and a binary number with `0b`.

| Decimal | Binary | Hex | Decimal | Binary | Hex |
|---|---|---|---|---|---|
| 0 | 0000 | 0 | 8 | 1000 | 8 |
| 1 | 0001 | 1 | 9 | 1001 | 9 |
| 2 | 0010 | 2 | 10 | 1010 | A |
| 3 | 0011 | 3 | 11 | 1011 | B |
| 4 | 0100 | 4 | 12 | 1100 | C |
| 5 | 0101 | 5 | 13 | 1101 | D |
| 6 | 0110 | 6 | 14 | 1110 | E |
| 7 | 0111 | 7 | 15 | 1111 | F |

To convert decimal to binary, divide by 2 again and again and collect the remainders from last to first. To convert decimal to hex, do the same with 16. Fractions work too: bits to the right of the binary point have weights $2^{-1}, 2^{-2}, \dots$, so $1101.101_2 = 13.625$. You will use this for fixed-point arithmetic in [[computer/algorithms]].

### Worked example: reading a register in hex

A sensor's status register reads `0xB7`. Write it in binary and decimal. Then write the year 2026 in hex.

Each hex digit becomes four bits: B is 1011 and 7 is 0111, so `0xB7` is `1011 0111`.

For decimal use the positional weights: $11\times16 + 7 = 183$. Check with the binary weights: $128 + 32 + 16 + 4 + 2 + 1 = 183$.

For 2026, divide by 16 repeatedly. $2026 \div 16 = 126$ remainder 10 (A). $126 \div 16 = 7$ remainder 14 (E). $7 \div 16 = 0$ remainder 7. Reading the remainders from last to first gives `0x7EA`. Check: $7\times256 + 14\times16 + 10 = 1792 + 224 + 10 = 2026$.

## Negative numbers: two's complement

A register has no minus sign, so negative numbers need a convention. Almost every computer uses **two's complement**. The idea is to give the most significant bit a *negative* weight:

$$N = -b_{n-1}\,2^{\,n-1} + \sum_{i=0}^{n-2} b_i\,2^{i}$$

For 8 bits the MSB is worth $-128$ and the other seven bits are worth up to $+127$. So the range is $-128$ to $+127$, or in general

$$-2^{\,n-1} \le N \le 2^{\,n-1}-1$$

The MSB is 1 for every negative number, so it is often called the sign bit. But it is a weight, not a flag: `1000 0001` is $-128 + 1 = -127$, not $-1$.

**Why this convention?** Compare the signed and unsigned readings of the same pattern. They differ only when the MSB is 1, and then by exactly $2^{n}$ (the MSB is worth $+2^{n-1}$ in one and $-2^{n-1}$ in the other). An $n$-bit adder throws away the carry out of the top bit, which means it works modulo $2^{n}$. Two values that differ by $2^{n}$ are the same value modulo $2^{n}$. So the same adder circuit gives the correct result for unsigned and for two's complement numbers. No separate subtractor is needed.

**How to negate.** Invert every bit, then add 1. The proof takes two lines. A pattern $x$ plus its bitwise inverse $\bar{x}$ is all ones, which is $2^{n}-1$:

$$x + \bar{x} = 2^{n} - 1 \quad\Rightarrow\quad \bar{x} + 1 = 2^{n} - x$$

and $2^{n} - x$ is the same as $-x$ modulo $2^{n}$.

**Overflow.** If the true result of a signed sum lies outside the range, the stored result is wrong by $2^{n}$. This can only happen when both inputs have the same sign, and it shows as a result with the opposite sign. In hardware, overflow is detected when the carry into the MSB differs from the carry out of it.

**Sign extension.** To copy a signed number into a wider register, repeat the sign bit into the new upper bits. The 8-bit pattern `1010 0011` ($-93$) becomes the 16-bit pattern `1111 1111 1010 0011`, still $-93$.

In C the fixed-width types make the sizes explicit:

```c
uint8_t level = 255;   // unsigned, 8 bits: 0 to 255
level = level + 1;     // wraps round to 0

int8_t t = 127;        // two's complement, 8 bits: -128 to 127
t = t + 1;             // stored pattern is 1000 0000, which reads as -128

int16_t big = 40000;   // does not fit: 40000 - 65536 = -25536 is stored
```

### Worked example: storing and adding signed bytes

(a) Write $-93$ as an 8-bit two's complement number. (b) An 8-bit signed variable holds 100. Another holds 60. What does their 8-bit sum read as?

(a) Start with $+93 = 64 + 16 + 8 + 4 + 1$, which is `0101 1101`. Invert every bit: `1010 0010`. Add 1: `1010 0011`, or `0xA3`. Check with the weights: $-128 + 32 + 2 + 1 = -93$. As an unsigned byte the same pattern reads 163, and $163 - 256 = -93$.

(b) The true sum is 160, which is above the largest signed byte, 127. The stored pattern is 160 in binary, `1010 0000`. Read as two's complement it is $-128 + 32 = -96$. That is $160 - 256$: wrong by exactly $2^{8}$. Two positive numbers have produced a negative one, which is the signature of overflow.

> [!real] Ariane 5 flight 501: a 16-bit overflow
> The inertial reference system of Ariane 5 reused software from Ariane 4. One routine converted a 64-bit floating-point value, related to the rocket's horizontal velocity, into a 16-bit signed integer. On Ariane 4 that value always stayed below 32 767. Ariane 5 accelerated faster, the value went out of range about 37 seconds into the flight on 4 June 1996, and the conversion raised an error that shut down both the main and the backup unit. The rocket and its four Cluster science satellites were lost. The inquiry found that the conversion was not protected because the value had been assumed to be physically limited.

> [!real] Level 256 of Pac-Man
> The arcade game Pac-Man (1980) stores the level number in a single byte. On reaching level 256 the routine that draws the fruit symbols at the bottom of the screen works from a counter that has wrapped round past 255. It draws far too many symbols and covers half the maze with garbage, so the level cannot be finished. Players call it the kill screen.

## Boolean algebra and gates

Logic is done with three basic operations on bits. In the algebra invented by George Boole and applied to switching circuits by Claude Shannon in 1937, they are written as follows.

| Operation | Written | Output is 1 when | In C (bitwise) |
|---|---|---|---|
| NOT | $\overline{A}$ | $A$ is 0 | `~A` |
| AND | $A\cdot B$ or $AB$ | both inputs are 1 | `A & B` |
| OR | $A + B$ | at least one input is 1 | the vertical bar |
| XOR | $A \oplus B$ | the inputs differ | `A ^ B` |

A **truth table** lists the output for every combination of inputs. A function of $n$ inputs has $2^{n}$ rows. A **gate** is the circuit that performs one operation. NAND is AND followed by NOT, and NOR is OR followed by NOT. In plain text NOT A is often written A'.

The rules of the algebra let you rewrite an expression without changing its truth table:

| Law | AND form | OR form |
|---|---|---|
| Identity | $A\cdot 1 = A$ | $A + 0 = A$ |
| Null | $A\cdot 0 = 0$ | $A + 1 = 1$ |
| Idempotent | $A\cdot A = A$ | $A + A = A$ |
| Complement | $A\cdot\overline{A} = 0$ | $A + \overline{A} = 1$ |
| Distributive | $A(B + C) = AB + AC$ | $A + BC = (A+B)(A+C)$ |
| Absorption | $A(A + B) = A$ | $A + AB = A$ |
| De Morgan | $\overline{AB} = \overline{A} + \overline{B}$ | $\overline{A + B} = \overline{A}\cdot\overline{B}$ |

De Morgan's laws say that a NAND is the same as an OR with inverted inputs. That is why NAND is **universal**: tie its inputs together and you have NOT, follow it with a NOT and you have AND, and invert both inputs and you have OR. Any logic function at all can be built from NAND gates alone, or from NOR gates alone.

Any truth table can be written down directly as a **sum of products**. Take each row where the output is 1, write the AND of all the inputs (inverted where the input is 0 in that row), and OR these terms together. Each such term is called a **minterm**. The result is correct but usually much larger than it needs to be.

In software the same operations work on all the bits of a register at once. This is how individual pins and flags are controlled:

```c
PORTB |=  (1 << 5);     // set bit 5:    OR with  0010 0000
PORTB &= ~(1 << 5);     // clear bit 5:  AND with 1101 1111
PORTB ^=  (1 << 5);     // toggle bit 5: XOR with 0010 0000
if (PINB & (1 << 2)) {  // test bit 2:   AND with 0000 0100
  // the bit was 1
}
```

> [!real] The computer that landed on the Moon was made of one kind of gate
> The Block II Apollo Guidance Computer, the version that flew the crewed Moon missions, was built from about 2800 integrated circuits. Every one was the same part: a package of two 3-input NOR gates. Using a single universal gate made the chips easier to produce and test to the reliability that crewed flight needed.

### Worked example: a two-out-of-three voter

A safety system has three sensors $A$, $B$ and $C$. The output $F$ must be 1 when at least two sensors read 1, so that one faulty sensor cannot cause or block an alarm. Find the simplest expression.

The output is 1 in four rows of the truth table: 011, 101, 110 and 111. As a sum of products:

$$F = \overline{A}BC + A\overline{B}C + AB\overline{C} + ABC$$

Because $X + X = X$, the last term can be used three times. Pair it with each of the others:

$$F = (\overline{A}BC + ABC) + (A\overline{B}C + ABC) + (AB\overline{C} + ABC)$$

In each bracket take out the common factor and use $X + \overline{X} = 1$:

$$F = BC(\overline{A} + A) + AC(\overline{B} + B) + AB(\overline{C} + C) = BC + AC + AB$$

Four 3-input AND gates and one 4-input OR gate have become three 2-input ANDs and one 3-input OR. Voters like this are used in triple-redundant flight control computers.

## Simplifying logic with Karnaugh maps

Algebra works, but it is easy to miss a simplification. A **Karnaugh map** (K-map) makes the same simplifications visible. It is the truth table redrawn as a grid, with the rows and columns ordered 00, 01, 11, 10 so that neighbouring cells differ in exactly one variable. This ordering is a **Gray code**. The left and right edges are neighbours, and so are the top and bottom edges.

Two neighbouring 1s differ in one variable, so that variable drops out, exactly as $BC\overline{A} + BCA = BC$ did above. The method is:

1. Fill in a 1 for every input combination where the output is 1.
2. Circle rectangular groups of 1s. A group must contain 1, 2, 4 or 8 cells. Groups may wrap round the edges and may overlap.
3. Make each group as large as possible, and use as few groups as possible while covering every 1.
4. Each group gives one product term: keep only the variables that stay the same across the whole group.

A group of $2^{k}$ cells removes $k$ variables from its term. Input combinations that can never occur are **don't cares**, written X. You may circle them as 1s when that makes a group larger and ignore them otherwise.

### Worked example: a prime-number detector

A 4-bit input $ABCD$ (with $A$ the MSB) holds a number from 0 to 15. Design the logic for an output $F$ that is 1 when the number is prime.

The primes below 16 are 2, 3, 5, 7, 11 and 13. In binary: 0010, 0011, 0101, 0111, 1011, 1101. Place a 1 in each of these cells of the map (see the figure).

Now find the groups.

- 0010 and 0011 are neighbours in the top row. Only $D$ changes. Term: $\overline{A}\,\overline{B}C$.
- 0101 and 0111 are neighbours in the second row. Only $C$ changes. Term: $\overline{A}BD$.
- 0101 and 1101 are neighbours in a column. Only $A$ changes. Term: $B\overline{C}D$.
- 0011 and 1011 are in the same column, in the top and bottom rows. These are neighbours by wrap-round. Only $A$ changes. Term: $\overline{B}CD$.

No larger groups exist, and each group is needed to cover at least one 1 that no other group covers. So

$$F = \overline{A}\,\overline{B}C + \overline{A}BD + B\overline{C}D + \overline{B}CD$$

The unsimplified sum of products has six 4-input terms (24 literals). This has four 3-input terms (12 literals). Check one input: 13 is 1101, so $B\overline{C}D = 1\cdot1\cdot1 = 1$. Check a non-prime: 9 is 1001, and every term is 0.

```figure
caption: Karnaugh map for the prime detector. Each loop is one product term, and the dashed loop wraps from the top row to the bottom row. A' means NOT A.
<svg viewBox="0 0 720 340">
  <text x="374" y="48" fill="#a9bfb2" font-size="15" text-anchor="middle" font-weight="600">CD</text>
  <text x="158" y="205" fill="#a9bfb2" font-size="15" text-anchor="middle" font-weight="600">AB</text>
  <text x="266" y="82" fill="#a9bfb2" font-size="14" text-anchor="middle">00</text>
  <text x="338" y="82" fill="#a9bfb2" font-size="14" text-anchor="middle">01</text>
  <text x="410" y="82" fill="#a9bfb2" font-size="14" text-anchor="middle">11</text>
  <text x="482" y="82" fill="#a9bfb2" font-size="14" text-anchor="middle">10</text>
  <text x="212" y="127" fill="#a9bfb2" font-size="14" text-anchor="end">00</text>
  <text x="212" y="179" fill="#a9bfb2" font-size="14" text-anchor="end">01</text>
  <text x="212" y="231" fill="#a9bfb2" font-size="14" text-anchor="end">11</text>
  <text x="212" y="283" fill="#a9bfb2" font-size="14" text-anchor="end">10</text>
  <path d="M230 96 H518 V304 H230 Z M302 96 V304 M374 96 V304 M446 96 V304 M230 148 H518 M230 200 H518 M230 252 H518" fill="none" stroke="#a9bfb2" stroke-width="2"/>
  <g fill="#a9bfb2" font-size="16" text-anchor="middle">
    <text x="266" y="128">0</text><text x="338" y="128">0</text>
    <text x="266" y="180">0</text><text x="482" y="180">0</text>
    <text x="266" y="232">0</text><text x="410" y="232">0</text><text x="482" y="232">0</text>
    <text x="266" y="284">0</text><text x="338" y="284">0</text><text x="482" y="284">0</text>
  </g>
  <g fill="#eef3e2" font-size="18" text-anchor="middle" font-weight="600">
    <text x="410" y="128">1</text><text x="482" y="128">1</text>
    <text x="338" y="180">1</text><text x="410" y="180">1</text>
    <text x="338" y="232">1</text>
    <text x="410" y="284">1</text>
  </g>
  <rect x="381" y="103" width="130" height="38" rx="18" fill="none" stroke="#e4eeb2" stroke-width="3"/>
  <rect x="308" y="155" width="132" height="38" rx="18" fill="none" stroke="#f0a173" stroke-width="3"/>
  <rect x="316" y="162" width="44" height="84" rx="18" fill="none" stroke="#4f9a6e" stroke-width="3"/>
  <path d="M390 88 V118 a14 14 0 0 0 14 14 h12 a14 14 0 0 0 14 -14 V88" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round"/>
  <path d="M390 312 V276 a14 14 0 0 1 14 -14 h12 a14 14 0 0 1 14 14 V312" fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round"/>
  <text x="548" y="128" fill="#e4eeb2" font-size="16" font-weight="600">A'B'C</text>
  <text x="548" y="180" fill="#f0a173" font-size="16" font-weight="600">A'BD</text>
  <text x="548" y="232" fill="#4f9a6e" font-size="16" font-weight="600">BC'D</text>
  <text x="548" y="284" fill="#eef3e2" font-size="16" font-weight="600">B'CD (wraps)</text>
</svg>
```

## Adders: arithmetic from gates

Adding two bits $A$ and $B$ gives a sum bit and a carry bit. The sum is 1 when exactly one input is 1, which is XOR. The carry is 1 when both are 1, which is AND. This is a **half adder**: $S = A \oplus B$, $C = AB$.

To add multi-bit numbers each column must also accept a carry from the column to its right. A **full adder** has three inputs, $A$, $B$ and $C_{in}$, and two outputs:

| $A$ | $B$ | $C_{in}$ | $C_{out}$ | $S$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

The sum is 1 when an odd number of inputs are 1, so $S = A \oplus B \oplus C_{in}$. The carry is 1 when at least two inputs are 1. That is the voter from the earlier worked example: $C_{out} = AB + AC_{in} + BC_{in}$. Factorising the last two terms and noting that the case $A = B = 1$ is already covered by $AB$ gives the form usually built:

$$S = (A \oplus B) \oplus C_{in}, \qquad C_{out} = AB + C_{in}(A \oplus B)$$

```figure
caption: A full adder from two XOR gates, two AND gates and an OR gate. Dots mark joined wires. The moving dashes follow the carry, which is the slow path when adders are chained.
<svg viewBox="0 0 720 330">
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M64 72 H217"/>
    <path d="M64 96 H217"/>
    <path d="M120 72 V262 H440"/>
    <path d="M160 96 V286 H440"/>
    <path d="M280 84 H437"/>
    <path d="M340 84 V216 H440"/>
    <path d="M500 96 H636"/>
    <path d="M500 274 H532 V251 H575"/>
  </g>
  <g fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M400 44 V108"/>
    <path d="M400 108 H437"/>
    <path class="flow" d="M400 108 V192 H440"/>
    <path class="flow" d="M500 204 H532 V227 H575"/>
    <path class="flow" d="M630 239 H662"/>
  </g>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round">
    <path d="M220 60 q36 0 60 24 q-24 24 -60 24 q14 -24 0 -48 z"/>
    <path d="M440 72 q36 0 60 24 q-24 24 -60 24 q14 -24 0 -48 z"/>
    <path d="M440 180 h36 a24 24 0 0 1 0 48 h-36 z"/>
    <path d="M440 250 h36 a24 24 0 0 1 0 48 h-36 z"/>
    <path d="M570 215 q36 0 60 24 q-24 24 -60 24 q14 -24 0 -48 z"/>
  </g>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round">
    <path d="M212 60 q14 24 0 48"/>
    <path d="M432 72 q14 24 0 48"/>
  </g>
  <g fill="#eef3e2">
    <circle cx="120" cy="72" r="4.5"/><circle cx="160" cy="96" r="4.5"/><circle cx="340" cy="84" r="4.5"/>
  </g>
  <circle cx="400" cy="108" r="4.5" fill="#e4eeb2"/>
  <g fill="#eef3e2" font-size="13" text-anchor="middle">
    <text x="252" y="89">XOR</text><text x="472" y="101">XOR</text>
    <text x="466" y="209">AND</text><text x="466" y="279">AND</text><text x="600" y="244">OR</text>
  </g>
  <g font-size="16" font-weight="600">
    <text x="40" y="77" fill="#eef3e2">A</text>
    <text x="40" y="101" fill="#eef3e2">B</text>
    <text x="400" y="34" fill="#e4eeb2" text-anchor="middle">Carry in</text>
    <text x="646" y="101" fill="#eef3e2">Sum</text>
    <text x="646" y="218" fill="#e4eeb2">Carry</text>
    <text x="646" y="270" fill="#e4eeb2">out</text>
  </g>
  <text x="300" y="72" fill="#a9bfb2" font-size="14">A xor B</text>
</svg>
```

Chain $n$ full adders, with each carry out feeding the next carry in, and you have an $n$-bit **ripple-carry adder**. It is simple, but the top bit cannot settle until the carry has rippled through every stage below it.

Let every gate have a propagation delay $t_g$. The first XOR in each stage settles after $t_g$. In the first stage the carry then passes through an AND and an OR, another $2t_g$. Every later stage adds $2t_g$ more. The worst-case delay to the final carry out is

$$t_{ripple} = (2n + 1)\,t_g$$

The delay grows in proportion to the word length. Faster adders work out the carries in parallel (see Going deeper).

**Subtraction** needs no new circuit. Because $-B = \overline{B} + 1$, compute $A - B$ as $A + \overline{B} + 1$: put an XOR gate on each $B$ input to invert it when a control line is 1, and feed the same control line into the first carry in.

### Worked example: how fast can a 32-bit adder be clocked?

A 32-bit ripple-carry adder is built from gates with $t_g = 0.10\ \text{ns}$. Its inputs come from a register and its result goes to a register. The registers add 0.5 ns in total (clock-to-output delay plus setup time, explained in the next section). Find the highest clock frequency.

Adder delay: $t_{ripple} = (2\times32 + 1)\times0.10 = 6.5\ \text{ns}$.

Shortest clock period: $T = 6.5 + 0.5 = 7.0\ \text{ns}$.

Highest frequency: $f = 1/T = 1/(7.0\times10^{-9}) = 143\ \text{MHz}$.

A 64-bit version would need $(129\times0.10) + 0.5 = 13.4\ \text{ns}$, or 75 MHz. Doubling the word length nearly halves the speed, which is why processors do not use plain ripple-carry adders.

## Flip-flops, clocks and timing

Gates alone have no memory: their outputs depend only on their present inputs. This is **combinational logic**. To remember anything a circuit needs feedback. Two cross-coupled NOR gates form a **latch** that holds a bit, but its output can change whenever its inputs do, which makes large designs unpredictable.

The standard memory element is the edge-triggered **D flip-flop**. It has a data input $D$, a clock input and an output $Q$. At each rising edge of the clock it copies $D$ to $Q$. At all other times $Q$ holds its value. A row of flip-flops sharing one clock is a **register**. If every flip-flop in a system shares the same clock, the design is **synchronous**: all state changes happen at clock edges, and between edges the combinational logic has time to settle.

A real flip-flop needs time to capture its input:

- **Setup time** $t_{su}$: $D$ must be steady for this long *before* the clock edge.
- **Hold time** $t_h$: $D$ must stay steady for this long *after* the clock edge.
- **Clock-to-Q delay** $t_{cq}$: $Q$ changes this long after the clock edge.

```figure
caption: D changes well before the rising clock edge, so the flip-flop captures it cleanly. D must not change inside the shaded setup and hold window.
<svg viewBox="0 0 720 350">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <rect x="404" y="158" width="36" height="64" fill="#f0a173" opacity="0.3"/>
  <rect x="440" y="158" width="18" height="64" fill="#f0a173" opacity="0.55"/>
  <line x1="440" y1="52" x2="440" y2="318" stroke="#a9bfb2" stroke-width="2" stroke-dasharray="5 6"/>
  <line x1="160" y1="66" x2="160" y2="78" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="164" y1="60" x2="436" y2="60" stroke="#a9bfb2" stroke-width="2" marker-start="url(#a)" marker-end="url(#a)"/>
  <text x="300" y="50" fill="#a9bfb2" font-size="14" text-anchor="middle">one clock period T</text>
  <text x="440" y="40" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">sampling edge</text>
  <path d="M90 120 H160 V80 H300 V120 H440 V80 H580 V120 H690" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M90 210 H380 L388 170 H690" fill="none" stroke="#e4eeb2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M90 300 H470 L478 260 H690" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="34" y="106" fill="#eef3e2" font-size="16" font-weight="600">CLK</text>
  <text x="34" y="196" fill="#e4eeb2" font-size="16" font-weight="600">D</text>
  <text x="34" y="286" fill="#eef3e2" font-size="16" font-weight="600">Q</text>
  <text x="396" y="244" fill="#f0a173" font-size="14" text-anchor="end">setup time</text>
  <text x="466" y="244" fill="#f0a173" font-size="14">hold time</text>
  <line x1="444" y1="324" x2="474" y2="324" stroke="#a9bfb2" stroke-width="2" marker-start="url(#a)" marker-end="url(#a)"/>
  <text x="488" y="329" fill="#a9bfb2" font-size="14">clock-to-Q delay</text>
</svg>
```

Now consider one register feeding another through combinational logic with worst-case delay $t_{pd}$. After a clock edge the first register's outputs change after $t_{cq}$. The new values pass through the logic in $t_{pd}$. They must then be steady for $t_{su}$ before the *next* edge. So the clock period $T$ must satisfy

$$T \ge t_{cq} + t_{pd} + t_{su}$$

The slowest register-to-register path in the whole design is the **critical path**, and it sets the highest clock frequency $f_{max} = 1/T_{min}$.

There is a second condition. The new data must not arrive at the second register so quickly that it changes $D$ during the hold window of the *same* edge:

$$t_{cq,min} + t_{pd,min} \ge t_h$$

A setup failure can be cured by slowing the clock. A hold failure cannot, because the clock period does not appear in it.

If $D$ changes inside the setup and hold window, the flip-flop may become **metastable**: its output sits between 0 and 1 for an unpredictable time before falling one way. This is unavoidable for signals that are not synchronised to the clock, such as a push-button or data from another board. Going deeper shows how to make the risk negligible.

> [!real] A counter that could shut down an airliner
> In 2015 the US Federal Aviation Administration ordered operators of the Boeing 787 to switch the aircraft's electrical power off and on again at regular intervals. A counter in the generator control units would overflow after 248 days of continuous power, and the units would then go into a fail-safe mode. A signed 32-bit counter of hundredths of a second overflows after $2^{31}\times0.01\ \text{s}$, which is 248.6 days.

## State machines

A **finite state machine** (FSM) is a circuit that steps through a fixed set of states. It has a state register of flip-flops, combinational logic that works out the next state from the present state and the inputs, and combinational logic that produces the outputs. In a **Moore machine** the outputs depend only on the present state. In a **Mealy machine** they depend on the present state and the present inputs, which can save a state but lets input glitches reach the output.

A machine with $S$ states needs at least $\lceil \log_2 S \rceil$ flip-flops with binary encoding. One-hot encoding uses $S$ flip-flops, one per state, and simpler logic.

The design procedure is always the same:

1. Draw the state diagram from the specification.
2. Give each state a binary code.
3. Write the state transition table: next state and outputs for every present state and input.
4. Find the next-state and output equations, with Karnaugh maps if needed.
5. Check the timing of the critical path.

The same structure appears in software. Most embedded programs are state machines written as a `switch` statement that runs once per timer tick:

```c
enum { IDLE, GOT1, GOT10, FOUND } state = IDLE;

void tick(int x) {            // call once per clock tick with the new input bit
  switch (state) {
    case IDLE:  state = x ? GOT1  : IDLE;  break;
    case GOT1:  state = x ? GOT1  : GOT10; break;
    case GOT10: state = x ? FOUND : IDLE;  break;
    case FOUND: state = x ? GOT1  : GOT10; break;
  }
}
```

### Worked example: designing a 101 sequence detector

Design a Moore machine with one input $x$, sampled on each clock edge, and one output $z$. The output must be 1 for one clock period whenever the last three inputs were 1, 0, 1. Overlapping sequences count, so the input 10101 gives two detections. Gates have $t_g = 0.2\ \text{ns}$ and the flip-flops have $t_{cq} = 0.4\ \text{ns}$ and $t_{su} = 0.3\ \text{ns}$. Find the logic and the highest clock frequency.

**Step 1: states.** The machine must remember how much of the pattern has been seen. S0: nothing useful. S1: the last input was 1. S2: the last two were 1, 0. S3: the last three were 1, 0, 1 (output 1).

**Step 2: transitions.** From S0, a 1 moves to S1 and a 0 stays. From S1, a 0 moves to S2 and a 1 stays in S1 (it could start a new pattern). From S2, a 1 completes the pattern (S3) and a 0 returns to S0. From S3, the final 1 can begin a new pattern: a 0 moves to S2 and a 1 moves to S1. The figure shows the diagram.

```figure
caption: State diagram of the 101 detector. Each arrow is labelled with the input bit that causes it. Only S3 gives output 1.
<svg viewBox="0 0 720 340">
  <defs>
    <marker id="m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round">
    <path d="M154 159 L292 113" marker-end="url(#m)"/>
    <path d="M330 136 L330 229" marker-end="url(#m)"/>
    <path d="M297 254 L157 188" marker-end="url(#m)"/>
    <path d="M365 276 Q500 300 553 210" marker-end="url(#m)"/>
    <path d="M526 182 L364 246" marker-end="url(#m)"/>
    <path d="M526 160 L369 112" marker-end="url(#m)"/>
    <path d="M318 66 C296 14 364 14 343 64" marker-end="url(#m)"/>
    <path d="M86 158 C34 136 34 204 85 183" marker-end="url(#m)"/>
  </g>
  <circle cx="120" cy="170" r="36" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="330" cy="100" r="36" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle cx="330" cy="270" r="36" fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5"/>
  <circle class="pulse" cx="560" cy="170" r="36" fill="#4f9a6e" stroke="#e4eeb2" stroke-width="4"/>
  <g fill="#eef3e2" font-size="17" font-weight="600" text-anchor="middle">
    <text x="120" y="176">S0</text><text x="330" y="106">S1</text><text x="330" y="276">S2</text><text x="560" y="176">S3</text>
  </g>
  <g fill="#e4eeb2" font-size="16" font-weight="600" text-anchor="middle">
    <text x="214" y="122">1</text>
    <text x="344" y="188">0</text>
    <text x="214" y="240">0</text>
    <text x="494" y="304">1</text>
    <text x="436" y="204">0</text>
    <text x="452" y="124">1</text>
    <text x="330" y="18">1</text>
    <text x="30" y="176">0</text>
  </g>
  <g fill="#a9bfb2" font-size="14">
    <text x="120" y="232" text-anchor="middle">nothing yet</text>
    <text x="380" y="78">seen 1</text>
    <text x="330" y="328" text-anchor="middle">seen 10</text>
    <text x="608" y="164">seen 101</text>
  </g>
  <text x="608" y="188" fill="#e4eeb2" font-size="15" font-weight="600">z = 1</text>
</svg>
```

**Step 3: encoding and table.** Four states need two flip-flops, $Q_1Q_0$. Use S0 = 00, S1 = 01, S2 = 10, S3 = 11. Their inputs are $D_1D_0$, which equal the next state.

| $Q_1Q_0$ | $x$ | Next state | $D_1$ | $D_0$ |
|---|---|---|---|---|
| 00 | 0 | 00 | 0 | 0 |
| 00 | 1 | 01 | 0 | 1 |
| 01 | 0 | 10 | 1 | 0 |
| 01 | 1 | 01 | 0 | 1 |
| 10 | 0 | 00 | 0 | 0 |
| 10 | 1 | 11 | 1 | 1 |
| 11 | 0 | 10 | 1 | 0 |
| 11 | 1 | 01 | 0 | 1 |

**Step 4: equations.** $D_0$ is 1 in exactly the rows where $x = 1$, so $D_0 = x$. $D_1$ is 1 in three rows: $(01, 0)$, $(11, 0)$ and $(10, 1)$. The first two differ only in $Q_1$ and combine to $Q_0\overline{x}$. The third stands alone. So

$$D_0 = x, \qquad D_1 = Q_0\,\overline{x} + Q_1\,\overline{Q_0}\,x, \qquad z = Q_1 Q_0$$

**Step 5: check.** Feed in 1, 0, 1, 0, 1 from S0. The states visited are S1, S2, S3, S2, S3, so $z$ is 1 after the third and fifth bits. Both overlapping patterns are found.

**Step 6: timing.** The longest path is in $D_1$: an inverter, an AND gate and an OR gate, so $t_{pd} = 3\times0.2 = 0.6\ \text{ns}$. Then $T \ge 0.4 + 0.6 + 0.3 = 1.3\ \text{ns}$ and $f_{max} = 1/1.3\ \text{ns} = 769\ \text{MHz}$.

> [!try] Build it on a breadboard
> Two D flip-flops (one 74HC74 chip), a few NAND gates and a push-button clock are enough to build this detector. Debounce the button first: a bare switch bounces for a few milliseconds and the circuit will see dozens of clock edges per press.

## Going deeper

### Faster carries: lookahead

The ripple-carry delay comes from waiting for each carry in turn. A **carry-lookahead adder** computes the carries directly from the inputs. For each bit define a generate signal $g_i = a_i b_i$ (this column makes a carry by itself) and a propagate signal $p_i = a_i \oplus b_i$ (this column passes an incoming carry on). Then $c_{i+1} = g_i + p_i c_i$. Substituting repeatedly:

$$c_4 = g_3 + p_3 g_2 + p_3 p_2 g_1 + p_3 p_2 p_1 g_0 + p_3 p_2 p_1 p_0 c_0$$

Every term depends only on the inputs, so $c_4$ is ready after a fixed number of gate delays instead of eight. Arranging this as a tree gives a delay of about $(2\log_2 n + 2)\,t_g$. For 32 bits that is 12 gate delays instead of 65. The price is many more gates and wires. This trade of area for speed runs through all of digital design.

### Where the power goes

In CMOS logic almost no current flows while signals are steady. Power is used when a node changes. Each output drives a capacitance $C$ (the wire plus the gates it feeds). Charging it from 0 to the supply voltage $V$ draws a charge $Q = CV$ from the supply, so the supply delivers energy $QV = CV^{2}$. Half of this, $\tfrac{1}{2}CV^{2}$, ends up stored on the capacitor. The other half is turned into heat in the transistor that did the charging. When the node later switches back to 0, the stored half is turned into heat in the other transistor. So each full cycle of a node costs $CV^{2}$. If a fraction $\alpha$ of the nodes switch in each clock cycle at clock frequency $f$:

$$P_{dyn} = \alpha\,C\,V^{2} f$$

Power is proportional to frequency and to the *square* of the supply voltage. This is why microcontrollers slow their clocks and lower their core voltage to save battery, as you will see in [[computer/microcontrollers]]. A core with $\alpha C = 200\ \text{pF}$ at 3.3 V and 48 MHz uses $200\times10^{-12}\times3.3^{2}\times48\times10^{6} = 105\ \text{mW}$. At 1.8 V the same core uses 31 mW, because $(1.8/3.3)^{2} = 0.30$.

### Metastability and synchronisers

A flip-flop that samples a changing input is like a ball balanced on a hill. It will roll off, but the time it takes has no upper limit. The chance that it is still undecided after a time $t_r$ falls exponentially. For an input that changes $f_d$ times per second, sampled by a clock of frequency $f_c$, the mean time between failures is modelled by

$$MTBF = \frac{e^{\,t_r/\tau}}{T_0\,f_c\,f_d}$$

where $\tau$ and $T_0$ are constants of the flip-flop, both well under a nanosecond in modern parts. The cure is a **synchroniser**: pass the signal through two flip-flops in a row. The first may go metastable, but it has almost a whole clock period to recover before the second samples it.

### Worked example: is one flip-flop enough?

An asynchronous signal changing at $f_d = 1\ \text{MHz}$ enters a system clocked at $f_c = 100\ \text{MHz}$. The flip-flops have $\tau = 0.2\ \text{ns}$ and $T_0 = 0.1\ \text{ns}$. Find the MTBF (a) if the signal is used with no time to resolve, and (b) after a two-flip-flop synchroniser that gives $t_r = 9\ \text{ns}$.

(a) With $t_r = 0$ the exponential is 1:

$$MTBF = \frac{1}{(0.1\times10^{-9})(100\times10^{6})(1\times10^{6})} = \frac{1}{10^{4}} = 10^{-4}\ \text{s}$$

A failure about every 100 microseconds. The design would not work at all.

(b) The exponent is $t_r/\tau = 9/0.2 = 45$, and $e^{45} = 3.5\times10^{19}$.

$$MTBF = \frac{3.5\times10^{19}}{10^{4}} = 3.5\times10^{15}\ \text{s}$$

A year is about $3.16\times10^{7}\ \text{s}$, so this is about 110 million years. One extra flip-flop has turned certain failure into a negligible risk, at the cost of one clock period of delay. Because the improvement is exponential in $t_r$, a slower clock or a third flip-flop gives enormous further gains.

### From gates to chips

Nobody draws a million gates by hand. Engineers describe hardware in a hardware description language such as Verilog or VHDL, and software does the minimisation, using algorithms that extend the Karnaugh map idea to many variables. The result can be loaded into a field-programmable gate array (FPGA), whose basic cell is a small look-up table that stores the truth table of any function of four to six inputs, followed by a flip-flop. Everything in this lesson, from truth tables to setup time, applies there without change.

## Explore it

```lab
title: How fast can an adder be clocked?
intro: Change the word length and gate delay, and compare a ripple-carry adder with a tree lookahead adder between two registers.
var n = 32 | 4..64 step 4 | Word length | bits
var tg = 0.1 | 0.02..0.5 step 0.01 | Gate delay | ns
var tff = 0.5 | 0.1..2 step 0.1 | Register overhead (clock-to-Q plus setup) | ns
out Trip = tff + (2*n+1)*tg | Shortest clock period, ripple-carry | ns
out frip = 1000/Trip | Highest clock frequency, ripple-carry | MHz
out Ttree = tff + (2*log(n)/log(2)+2)*tg | Shortest clock period, lookahead tree | ns
out ftree = 1000/Ttree | Highest clock frequency, lookahead tree | MHz
plot frip, ftree vs n | Highest clock frequency against word length
try: Predict what happens to each curve when the word length doubles from 32 to 64 bits, then check. Why does the ripple-carry frequency nearly halve while the tree adder hardly changes? Now make the register overhead large. Which term limits the tree adder?
```

## Formulas to know

- $N = \sum_{i=0}^{n-1} b_i 2^{i}$ :: value of an unsigned $n$-bit number; the range is 0 to $2^{n}-1$
- $-2^{n-1} \le N \le 2^{n-1}-1$ :: range of an $n$-bit two's complement number; the MSB has weight $-2^{n-1}$
- $-x = \bar{x} + 1$ :: negate a two's complement number by inverting every bit and adding 1
- $\overline{AB} = \overline{A} + \overline{B}, \quad \overline{A+B} = \overline{A}\,\overline{B}$ :: De Morgan's laws, which turn ANDs into ORs and make NAND and NOR universal
- $S = A \oplus B \oplus C_{in}, \quad C_{out} = AB + C_{in}(A \oplus B)$ :: the full adder
- $t_{ripple} = (2n+1)\,t_g$ :: worst-case delay of an $n$-bit ripple-carry adder built from gates of delay $t_g$
- $T \ge t_{cq} + t_{pd} + t_{su}$ :: the clock period must cover the flip-flop delay, the logic delay and the setup time
- $P_{dyn} = \alpha C V^{2} f$ :: dynamic power of CMOS logic; halving the voltage quarters the power
- $MTBF = \dfrac{e^{t_r/\tau}}{T_0 f_c f_d}$ :: mean time between synchroniser failures; it grows exponentially with the resolving time $t_r$

## Watch out

- The top bit of a two's complement number is not a separate sign flag. `1000 0001` in 8 bits is $-127$, not $-1$. Use the weight $-2^{n-1}$.
- Overflow is silent. An `int16_t` that passes 32 767 wraps to $-32\,768$ with no warning. Work out the largest value a variable can reach before you choose its type.
- In Boolean algebra $+$ means OR, so $1 + 1 = 1$. In an adder the same inputs give sum 0 and carry 1. Do not mix the two meanings.
- Karnaugh map groups must be rectangles of 1, 2, 4 or 8 cells. A group of three or six is not allowed, and diagonal cells are not neighbours.
- The rows and columns of a K-map run 00, 01, 11, 10, not 00, 01, 10, 11. With the wrong order, neighbouring cells differ in two variables and the method fails.
- Slowing the clock fixes a setup-time failure but never a hold-time failure.
- A signal from a button, a sensor or another board is not synchronised to your clock. Pass it through two flip-flops before any logic uses it.

## Check yourself

1. [mcq] How many bits does one hexadecimal digit stand for?
   - ( ) 2
   - (x) 4
   - ( ) 8
   - ( ) 16
   > There are 16 hex digits and $16 = 2^{4}$, so one hex digit is exactly four bits. A byte is two hex digits.
2. [mcq] What range of values can an 8-bit two's complement number hold?
   - ( ) 0 to 255
   - ( ) $-127$ to $+127$
   - (x) $-128$ to $+127$
   - ( ) $-255$ to $+255$
   > The MSB has weight $-128$ and the other seven bits add up to at most $+127$. There is one more negative value than positive because zero uses one of the patterns with MSB 0.
3. [num] Convert the hexadecimal number `0x3F` to decimal.
   = 63 ± 0 | calc: 3*16+15
   > $3\times16 + 15 = 63$. In binary it is 0011 1111.
4. [num] A 12-bit analogue-to-digital converter gives an unsigned reading. What is the largest reading it can give?
   = 4095 ± 0 | calc: 2^12-1
   > $2^{12} - 1 = 4095$. There are 4096 codes, from 0 to 4095.
5. [mcq] By De Morgan's law, $\overline{A\cdot B}$ equals
   - ( ) $\overline{A}\cdot\overline{B}$
   - (x) $\overline{A} + \overline{B}$
   - ( ) $A + B$
   - ( ) $\overline{A + B}$
   > Break the bar and change the operation: NOT (A AND B) is (NOT A) OR (NOT B). Check with $A = 1, B = 0$: the left side is 1 and so is the right.
6. [mcq] Which single type of gate is enough to build any logic function?
   - ( ) AND
   - ( ) OR
   - ( ) XOR
   - (x) NAND
   > NAND with its inputs tied together is NOT. NAND then NOT is AND. By De Morgan, NAND with inverted inputs is OR. AND and OR alone cannot invert a signal.
7. [num] An 8-bit register holds the pattern `1101 0110`. What decimal value is this as a two's complement number?
   = -42 ± 0 | calc: -128+64+16+4+2
   > Use the weights: $-128 + 64 + 16 + 4 + 2 = -42$. As an unsigned number it would be 214, and $214 - 256 = -42$.
8. [num] A logic family guarantees $V_{OH} = 4.4\ \text{V}$ and needs $V_{IH} = 3.15\ \text{V}$. Find the high-level noise margin in volts.
   = 1.25 ± 0.01 V | calc: 4.4-3.15
   > $NM_H = V_{OH} - V_{IH} = 4.4 - 3.15 = 1.25\ \text{V}$.
9. [mcq] In a four-variable Karnaugh map, a group of four 1s gives a product term with how many variables?
   - ( ) 4
   - ( ) 3
   - (x) 2
   - ( ) 1
   > A group of $2^{k}$ cells removes $k$ variables. Four cells is $2^{2}$, so two of the four variables drop out and two remain.
10. [mcq] The setup time of a flip-flop is
   - ( ) the delay from the clock edge to the output changing
   - (x) the time the data input must be steady before the clock edge
   - ( ) the time the data input must be steady after the clock edge
   - ( ) the time for the power supply to settle
   > Setup is before the edge, hold is after it, and clock-to-Q is the output delay.
11. [mcq] An 8-bit signed variable holds `0x7F`. One is added to it. The result is
   - ( ) 128
   - (x) $-128$, because the sum has overflowed
   - ( ) 0
   - ( ) $-127$
   > `0x7F` is 127, the largest signed byte. Adding 1 gives the pattern `0x80`, whose only set bit is the MSB with weight $-128$.
12. [num] The Arduino function `millis()` counts milliseconds in an unsigned 32-bit variable. After how many days does it wrap back to zero? Take a day as 86 400 s.
   = 49.7 ± 0.1 days | calc: 2^32/1000/86400
   > The counter holds $2^{32} = 4\,294\,967\,296$ ms, which is 4 294 967 s. Dividing by 86 400 gives 49.7 days. Code that subtracts two readings as unsigned numbers still works across the wrap.
13. [num] A counter must count events from 0 up to 100 000. What is the smallest number of bits it needs?
   = 17 ± 0 bits | calc: round(log(100000)/log(2)+0.5)
   > $\log_2 100\,000 = 16.6$, so 16 bits are not enough ($2^{16} = 65\,536$) and 17 bits are ($2^{17} = 131\,072$).
14. [mcq] In a Moore state machine the outputs depend on
   - (x) the present state only
   - ( ) the present inputs only
   - ( ) the present state and the present inputs
   - ( ) the previous outputs
   > Moore outputs come from the state register alone, so they change only at clock edges. Mealy outputs also depend on the inputs.
15. [num] A 16-bit ripple-carry adder is built from gates with a delay of 0.15 ns each. Using $t_{ripple} = (2n+1)t_g$, find its worst-case delay in nanoseconds.
   = 4.95 ± 0.05 ns | calc: (2*16+1)*0.15
   > $(2\times16 + 1)\times0.15 = 33\times0.15 = 4.95\ \text{ns}$.
16. [num] A register-to-register path has $t_{cq} = 0.4\ \text{ns}$, logic delay $t_{pd} = 3.1\ \text{ns}$ and $t_{su} = 0.3\ \text{ns}$. Find the highest clock frequency in MHz.
   = 263 ± 2 MHz | calc: 1000/(0.4+3.1+0.3)
   > $T_{min} = 0.4 + 3.1 + 0.3 = 3.8\ \text{ns}$, so $f_{max} = 1/3.8\ \text{ns} = 263\ \text{MHz}$.
17. [num] A 16-bit signed accumulator adds up readings from a 10-bit converter. Each reading can be as large as 1023. What is the largest number of readings that can be added with no possibility of overflow?
   = 32 ± 0 | calc: round(32767/1023-0.5)
   > The largest signed 16-bit value is 32 767. $32\,767 \div 1023 = 32.03$, so 32 readings ($32\times1023 = 32\,736$) always fit and 33 readings ($33\,759$) might not.
18. [num] A microcontroller core switches an effective capacitance $\alpha C = 150\ \text{pF}$ every clock cycle. It runs from 3.3 V at 16 MHz. Find its dynamic power in milliwatts.
   = 26.1 ± 0.3 mW | calc: 150e-12*3.3^2*16e6*1000
   > $P = \alpha C V^{2} f = 150\times10^{-12}\times10.89\times16\times10^{6} = 0.0261\ \text{W} = 26.1\ \text{mW}$.
19. [open] Explain why two's complement lets a computer subtract using only an adder. Show the method by working out $5 - 3$ with 4-bit numbers.
   > A full answer makes these points. An $n$-bit adder discards the carry out of the top bit, so it works modulo $2^{n}$. $-B$ is the same as $2^{n} - B$ modulo $2^{n}$, and $2^{n} - B = \overline{B} + 1$. So $A - B = A + \overline{B} + 1$: invert the bits of $B$ (XOR gates with a control line) and set the first carry in to 1. Example: $5 = 0101$, $3 = 0011$, $\overline{3} = 1100$. $0101 + 1100 + 1 = 1\,0010$. Discard the fifth bit to get $0010 = 2$.
20. [num] A block of combinational logic has a delay of 12 ns and sits between two registers with a total overhead ($t_{cq} + t_{su}$) of 1 ns. The designer splits the logic into three equal stages by adding two more registers with the same overhead (pipelining). By what factor does the highest clock frequency increase?
   = 2.6 ± 0.03 | calc: (12+1)/(12/3+1)
   > Before: $T = 12 + 1 = 13\ \text{ns}$ (76.9 MHz). After: each stage has 4 ns of logic, so $T = 4 + 1 = 5\ \text{ns}$ (200 MHz). The ratio is $13/5 = 2.6$, not 3, because the register overhead is paid in every stage.
21. [num] A system has a 100 MHz clock. Registers have $t_{cq} + t_{su} = 0.8\ \text{ns}$ and gates have $t_g = 0.12\ \text{ns}$. What is the widest ripple-carry adder, in bits, that can sit between two registers and still meet timing? Use $t_{ripple} = (2n+1)t_g$.
   = 37 ± 0 bits | calc: round(((10-0.8)/0.12-1)/2-0.5)
   > The period is 10 ns, leaving $10 - 0.8 = 9.2\ \text{ns}$ for the adder. $(2n+1)\times0.12 \le 9.2$ gives $2n + 1 \le 76.7$, so $n \le 37.8$. The widest adder is 37 bits (delay 9.0 ns, total 9.8 ns). A 38-bit adder needs 10.04 ns and fails.
22. [num] An asynchronous input changes at 100 kHz and is sampled by a 50 MHz clock. The flip-flop has $\tau = 0.25\ \text{ns}$ and $T_0 = 0.1\ \text{ns}$, and the design allows $t_r = 5\ \text{ns}$ for it to resolve. Find the mean time between failures in days (1 day = 86 400 s).
   = 11.2 ± 0.2 days | calc: exp(5/0.25)/(0.1e-9*50e6*100e3)/86400
   > $t_r/\tau = 20$ and $e^{20} = 4.85\times10^{8}$. The denominator is $0.1\times10^{-9}\times50\times10^{6}\times10^{5} = 500\ \text{s}^{-1}$. $MTBF = 4.85\times10^{8}/500 = 9.7\times10^{5}\ \text{s} = 11.2$ days. That is far too often for a product, so the designer must allow more resolving time, for example a full 20 ns clock period.
23. [open] A function of three inputs $A$, $B$, $C$ is 1 for the input combinations 001, 011, 101, 110 and 111. Use a Karnaugh map to find the simplest sum-of-products expression, and say how many gates it needs.
   > The 1s at 001, 011, 101 and 111 all have $C = 1$ and form a group of four, giving the term $C$. The 1 at 110 pairs with 111 (only $C$ changes), giving $AB$. So $F = C + AB$: one 2-input AND and one 2-input OR. A full answer shows the map with rows or columns in Gray-code order, both groups, and notes that the groups overlap at 111, which is allowed. The unsimplified form needs five 3-input ANDs and a 5-input OR.
24. [open] A push-button is wired straight to the clock input of a counter, and the count jumps by several on each press. Explain two separate problems with this design and describe a synchronous fix.
   > Problem 1: contact bounce. The switch makes and breaks several times over a few milliseconds, and each bounce is a real clock edge. Problem 2: the button is asynchronous, so if it were sampled by flip-flops it could violate setup and hold times and cause metastability. Fix: clock everything from the system clock. Pass the button through a two-flip-flop synchroniser, then through a debounce state machine that accepts a change only after the input has been steady for, say, 10 ms of clock ticks. Use the debounced signal to generate a one-clock-period enable pulse for the counter, instead of using the button as a clock.

## Key terms

- **Bit**: one binary digit, 0 or 1.
- **Byte**: a group of eight bits.
- **Hexadecimal**: base 16, in which each digit stands for four bits.
- **Two's complement**: the usual way to store signed integers, in which the most significant bit has a negative weight.
- **Overflow**: a result that does not fit in the bits available, so the stored value is wrong.
- **Noise margin**: the amount of noise a logic signal can pick up and still be read correctly.
- **Truth table**: a list of a logic function's output for every combination of inputs.
- **Minterm**: a product term that contains every input once, true for exactly one row of the truth table.
- **Karnaugh map**: a truth table drawn as a grid in Gray-code order so that simplifications show up as groups of neighbouring 1s.
- **Full adder**: a circuit that adds two bits and a carry in, giving a sum bit and a carry out.
- **Combinational logic**: logic whose outputs depend only on its present inputs.
- **Flip-flop**: a one-bit memory that copies its input to its output at a clock edge.
- **Setup and hold times**: how long the data input must be steady before and after the clock edge.
- **Critical path**: the slowest register-to-register path, which sets the highest clock frequency.
- **State machine**: a clocked circuit or program that moves between a fixed set of states according to its inputs.
- **Metastability**: an undecided flip-flop output caused by an input that changed too close to the clock edge.
