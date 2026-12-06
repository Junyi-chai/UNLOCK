---
id: communication
title: Communication links: serial buses, radio and error detection
stage: Connected systems
minutes: 80
summary: Choose and set up UART, I2C, SPI and CAN links from their timing and electrical limits, budget a radio link in decibels, and protect data with parity, CRCs and a simple protocol.
real: How a 23-watt transmitter is heard from beyond the planets
keywords: uart, serial, baud rate, rx tx, garbage characters on serial monitor, serial not working, i2c, sda scl, pull-up resistor, i2c address, sensor not detected, spi, mosi miso, chip select, can bus, bit rate, bus, radio, antenna, range, link budget, dbm, decibel, path loss, how far will my radio reach, lora, wifi, bluetooth, parity, checksum, crc, corrupted data, packet, protocol, error detection, noise on the wire, dropped packets
builds: weather station, remote control car, drone, robot, smart doorbell, gps tracker, telemetry link, game console, wireless sensor, model rocket, data logger, home automation, smart watch, rc plane
prereq: microcontrollers
---

## First look

Voyager 1 was launched in 1977 and is now more than 24 billion kilometres from Earth. Its radio transmitter has a power of about 23 W, roughly that of a refrigerator light bulb. By the time the signal reaches Earth it carries less than a billionth of a billionth of a watt, and yet engineers still read the spacecraft's data, bit by bit, every day. Nothing about this is luck. The link was designed with a budget in which every gain and every loss between transmitter and receiver is written down and added up.

Almost nothing you build will work alone. A microcontroller must talk to sensors, displays, motor drivers, other controllers and often a radio. This lesson covers the four wired links you will meet most (UART, I2C, SPI and CAN), then radio links, then the methods that catch the errors every real link makes. By the end you will be able to calculate baud rate errors and bus timing, choose pull-up resistors, estimate bus load, work out the range of a radio link in decibels, and compute a cyclic redundancy check by hand.

## Bits on a wire

A **serial** link sends bits one after another along a single signal path. Sending many bits side by side (a parallel link) looks faster, but it needs many wires, and at high speed the bits arrive at slightly different times. Nearly every modern link is serial.

Three numbers describe any serial link.

- The **bit rate** $R$ is the number of bits sent per second. Each bit lasts for the **bit time** $T_b = 1/R$.
- The **frame** is the group of bits sent as a unit: the data plus the extra bits that mark where it starts and ends, say who it is for, and check it.
- The **throughput** is the number of useful data bits delivered per second. It is always less than the bit rate, because of the extra bits.

The receiver has to know *when* to look at the wire. A **synchronous** link sends a clock on a second wire, and the receiver samples the data on each clock edge. An **asynchronous** link has no clock wire: both ends agree on the bit rate beforehand and the receiver times the bits itself.

All of these links carry voltages measured against a shared reference, so the two devices must have their grounds connected. The exception is a **differential** link, which sends a signal as the difference between two wires and so rejects noise that affects both wires equally.

| Link | Wires | Clock | Typical speed | Devices | Typical use |
|---|---|---|---|---|---|
| UART | 2 (TX, RX) | none | 9.6 to 115 kbit/s | 2 | GPS, debug console, radio modules |
| I2C | 2 (SDA, SCL) | shared | 100 or 400 kbit/s | many, by address | slow sensors, small displays |
| SPI | 4 or more | shared | 1 to 50 Mbit/s | one select wire each | fast sensors, memory, displays |
| CAN | 2 (differential) | none | up to 1 Mbit/s | many, by message priority | vehicles, robots, machines |

## UART: two wires and an agreement

A **UART** (universal asynchronous receiver-transmitter) is the oldest and simplest link. Each device has a transmit pin (TX) and a receive pin (RX), and the TX of one goes to the RX of the other. The line rests at the high level. To send a byte the transmitter sends:

1. one **start bit**, always low, to announce the byte
2. the eight data bits, least significant bit first
3. optionally a parity bit (covered later)
4. one **stop bit**, always high, which returns the line to rest

The common setting "8N1" means 8 data bits, no parity, 1 stop bit. Each byte therefore costs 10 bit times, and the throughput in bytes per second is the bit rate divided by 10. The bit rate of a UART is traditionally called the **baud rate**.

```figure
caption: The byte 0x4B (binary 0100 1011) on a UART line. The line idles high, the start bit pulls it low, and the data follows least significant bit first. Dots mark where the receiver samples, in the middle of each bit.
<svg viewBox="0 0 720 310">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <g stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6">
    <line x1="110" y1="90" x2="110" y2="216"/><line x1="160" y1="90" x2="160" y2="216"/><line x1="210" y1="90" x2="210" y2="216"/><line x1="260" y1="90" x2="260" y2="216"/>
    <line x1="310" y1="90" x2="310" y2="216"/><line x1="360" y1="90" x2="360" y2="216"/><line x1="410" y1="90" x2="410" y2="216"/><line x1="460" y1="90" x2="460" y2="216"/>
    <line x1="510" y1="90" x2="510" y2="216"/><line x1="560" y1="90" x2="560" y2="216"/><line x1="610" y1="90" x2="610" y2="216"/>
  </g>
  <rect x="110" y="96" width="50" height="114" fill="#f0a173" opacity="0.22"/>
  <rect x="560" y="96" width="50" height="114" fill="#4f9a6e" opacity="0.3"/>
  <path d="M40 120 H110 V190 H160 V120 H260 V190 H310 V120 H360 V190 H460 V120 H510 V190 H560 V120 H690" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <g fill="#f0a173" stroke="#1b3a2d" stroke-width="2">
    <circle cx="185" cy="120" r="6"/><circle cx="235" cy="120" r="6"/><circle cx="285" cy="190" r="6"/><circle cx="335" cy="120" r="6"/>
    <circle cx="385" cy="190" r="6"/><circle cx="435" cy="190" r="6"/><circle cx="485" cy="120" r="6"/><circle cx="535" cy="190" r="6"/>
  </g>
  <g fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">
    <text x="185" y="82">1</text><text x="235" y="82">1</text><text x="285" y="82">0</text><text x="335" y="82">1</text>
    <text x="385" y="82">0</text><text x="435" y="82">0</text><text x="485" y="82">1</text><text x="535" y="82">0</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="185" y="236">D0</text><text x="235" y="236">D1</text><text x="285" y="236">D2</text><text x="335" y="236">D3</text>
    <text x="385" y="236">D4</text><text x="435" y="236">D5</text><text x="485" y="236">D6</text><text x="535" y="236">D7</text>
    <text x="72" y="236">idle</text><text x="652" y="236">idle</text>
  </g>
  <text x="135" y="236" fill="#f0a173" font-size="13" font-weight="600" text-anchor="middle">start</text>
  <text x="585" y="236" fill="#4f9a6e" font-size="13" font-weight="600" text-anchor="middle">stop</text>
  <text x="28" y="125" fill="#a9bfb2" font-size="13" text-anchor="middle">1</text>
  <text x="28" y="195" fill="#a9bfb2" font-size="13" text-anchor="middle">0</text>
  <line x1="164" y1="268" x2="206" y2="268" stroke="#a9bfb2" stroke-width="2" marker-start="url(#a)" marker-end="url(#a)"/>
  <text x="220" y="273" fill="#a9bfb2" font-size="14">one bit time = 1 / baud rate</text>
  <text x="360" y="40" fill="#a9bfb2" font-size="14" text-anchor="middle">first bit sent is the least significant</text>
</svg>
```

### How accurate must the two clocks be?

The receiver waits for the falling edge of the start bit. It then samples the line in the middle of each bit: at 0.5, 1.5, 2.5 bit times and so on, measured with its own clock. The last thing it samples is the stop bit, at 9.5 of its own bit times after the edge. For a correct reading that instant must fall inside the transmitter's stop bit, which runs from 9 to 10 of the transmitter's bit times.

Suppose the receiver's bit time is longer than the transmitter's by a fraction $\epsilon$. Then the receiver samples at $9.5(1+\epsilon)$ transmitter bit times, and the condition is

$$9 < 9.5\,(1 + \epsilon) < 10 \quad\Rightarrow\quad |\epsilon| < \frac{0.5}{9.5} = 5.3\%$$

That is the total mismatch between the two ends, with nothing left over for slow edges or noise. In practice each end should be within about 2% of the nominal rate. Because the timing restarts at every start bit, the error never builds up beyond one frame. This is why a UART works with cheap oscillators, and also why a wrong baud setting produces garbage characters instead of nothing.

A microcontroller makes its baud rate by dividing its clock by a whole number, so not every rate can be hit exactly. On an ATmega328P, with a register value $UBRR$ and a clock $f_{clk}$:

$$\text{baud} = \frac{f_{clk}}{16\,(UBRR + 1)} \quad\text{or, in double-speed mode,}\quad \frac{f_{clk}}{8\,(UBRR + 1)}$$

### Worked example: can an Arduino Uno do 115 200 baud?

An Arduino Uno has a 16 MHz clock. (a) Find the best $UBRR$ for 115 200 baud in normal mode and the resulting error. (b) Repeat for double-speed mode. (c) How long does it take to send a 1 MB ($2^{20}$ byte) file at this rate with 8N1 framing?

(a) $UBRR + 1 = 16\times10^{6}/(16\times115\,200) = 8.68$. The nearest whole number is 9, giving $16\times10^{6}/(16\times9) = 111\,111$ baud. The error is $(111\,111 - 115\,200)/115\,200 = -3.5\%$. That is outside the 2% guideline and close to the limit: the link would be unreliable.

(b) $UBRR + 1 = 16\times10^{6}/(8\times115\,200) = 17.36$. The nearest whole number is 17, giving $16\times10^{6}/(8\times17) = 117\,647$ baud, an error of $+2.1\%$. This is just usable, and it is what the Arduino software selects.

(c) Each byte needs 10 bits, so the throughput is $115\,200/10 = 11\,520$ bytes per second. The file takes $1\,048\,576/11\,520 = 91\ \text{s}$. A fifth of the link's capacity goes on start and stop bits.

> [!real] MIDI is a UART
> The MIDI standard of 1983, which lets electronic musical instruments from different makers play each other, is a UART running at 31 250 baud with 8 data bits and no parity. The odd-looking rate was chosen because it is exactly 1 MHz divided by 32, which the simple chips of the time could produce with no error. A "note on" message is three bytes, so it takes 30 bit times, just under a millisecond.

## SPI: fast and simple

The **Serial Peripheral Interface** (SPI) is a synchronous link with one controller and one or more peripherals. It uses four signals:

- **SCK**, the clock, driven by the controller
- **MOSI**, data from controller to peripheral
- **MISO**, data from peripheral to controller
- **CS**, chip select, one per peripheral, pulled low to choose which peripheral is active

Inside each device is a shift register, a row of flip-flops from [[computer/digital-logic]]. On every clock pulse the controller shifts one bit out on MOSI and one bit in from MISO, and the peripheral does the same in the other direction. After eight pulses the two devices have swapped a byte. Data flows in both directions at once (full duplex).

Because the clock travels with the data, there is no baud rate to match and no start or stop bits: every clock pulse carries a data bit. Speeds of tens of megabits per second are normal. The costs are extra wires (one more select line for every peripheral), short range, and no built-in way for the peripheral to confirm that it received anything. The two ends must also agree on the clock's resting level and on which edge samples the data. These choices give four SPI **modes**, numbered 0 to 3, and the mode is stated in each chip's datasheet.

### Worked example: how fast can a display be redrawn?

A colour display of $240\times240$ pixels takes 16 bits per pixel over SPI at 20 MHz. A small monochrome display of $128\times64$ pixels takes 1 bit per pixel over I2C at 400 kbit/s, where each byte costs 9 bit times. Find the longest possible frame rate of each.

Colour display: $240\times240\times16 = 921\,600$ bits per frame. At 20 Mbit/s this takes $921\,600/(20\times10^{6}) = 46\ \text{ms}$, so at most 21.7 frames per second.

Monochrome display: $128\times64 = 8192$ bits is 1024 bytes, or $1024\times9 = 9216$ bit times. At 400 kbit/s this takes 23 ms, so at most 43 frames per second.

The colour display carries 112 times as much data per frame, and only SPI's speed makes it usable at all. A game console would redraw only the parts of the screen that changed.

## I2C: two wires, many devices

**I2C** (inter-integrated circuit, said "I squared C") connects many devices with just two wires: **SDA** for data and **SCL** for the clock. Every device has a 7-bit **address**, so up to about 112 devices can share the pair after reserved addresses are set aside.

The electrical trick is that both wires are **open-drain**, as described in [[computer/microcontrollers]]. A device can pull a wire low or let go of it. It never drives the wire high. A **pull-up resistor** $R_p$ on each wire brings it high when every device has let go. Two devices can therefore never fight over the bus, and the bus reads low if *any* device pulls it low.

```figure
caption: An I2C bus. Both wires are pulled up to the supply by resistors, and every device connects to both. Devices only ever pull a wire low, so they cannot damage each other.
<svg viewBox="0 0 720 330">
  <line x1="80" y1="50" x2="260" y2="50" stroke="#f0a173" stroke-width="3" stroke-linecap="round"/>
  <text x="272" y="55" fill="#f0a173" font-size="15" font-weight="600">3.3 V</text>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M120 50 V70 l8 5 l-16 10 l16 10 l-16 10 l16 10 l-8 5 V150"/>
    <path d="M190 50 V70 l8 5 l-16 10 l16 10 l-16 10 l16 10 l-8 5 V190"/>
  </g>
  <path class="flow" d="M100 150 H640" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linecap="round"/>
  <path class="flow" d="M100 190 H640" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linecap="round"/>
  <text x="652" y="155" fill="#e4eeb2" font-size="15" font-weight="600">SDA</text>
  <text x="652" y="195" fill="#eef3e2" font-size="15" font-weight="600">SCL</text>
  <text x="88" y="100" fill="#a9bfb2" font-size="14" text-anchor="end">Rp</text>
  <text x="212" y="100" fill="#a9bfb2" font-size="14">Rp</text>
  <g fill="none" stroke-width="2.5" stroke-linecap="round">
    <path d="M290 150 V236" stroke="#e4eeb2"/><path d="M330 190 V236" stroke="#eef3e2"/>
    <path d="M430 150 V236" stroke="#e4eeb2"/><path d="M470 190 V236" stroke="#eef3e2"/>
    <path d="M570 150 V236" stroke="#e4eeb2"/><path d="M610 190 V236" stroke="#eef3e2"/>
  </g>
  <g fill="#e4eeb2">
    <circle cx="120" cy="150" r="4.5"/><circle cx="290" cy="150" r="4.5"/><circle cx="430" cy="150" r="4.5"/><circle cx="570" cy="150" r="4.5"/>
  </g>
  <g fill="#eef3e2">
    <circle cx="190" cy="190" r="4.5"/><circle cx="330" cy="190" r="4.5"/><circle cx="470" cy="190" r="4.5"/><circle cx="610" cy="190" r="4.5"/>
  </g>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round">
    <rect x="254" y="238" width="112" height="60" rx="8"/><rect x="394" y="238" width="112" height="60" rx="8"/><rect x="534" y="238" width="112" height="60" rx="8"/>
  </g>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="310" y="264">Controller</text><text x="450" y="264">Sensor</text><text x="590" y="264">Display</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="310" y="284">microcontroller</text><text x="450" y="284">address 0x48</text><text x="590" y="284">address 0x3C</text>
  </g>
</svg>
```

A transfer goes like this. The controller makes a **start condition** (SDA falls while SCL is high). It sends the 7-bit address and one bit saying whether it wants to read or write. The addressed device answers by pulling SDA low for one clock: an **acknowledge** (ACK). Data bytes follow, each with its own ACK bit, so every byte costs 9 clock periods. A **stop condition** ends the transfer. If no device answers the address, the controller sees no ACK and knows at once. That is the "sensor not detected" error.

### Choosing the pull-up resistor

The pull-up cannot be chosen freely. Two limits squeeze it from either side.

**Too large, and the bus is too slow.** The wires and the pins have capacitance, $C_b$ in total. When a device releases a wire, the resistor charges this capacitance, and from [[electrical/transients]] the voltage rises as

$$v(t) = V_{DD}\left(1 - e^{-t/R_p C_b}\right)$$

The I2C standard defines the rise time $t_r$ as the time to go from 30% to 70% of $V_{DD}$. Solving for each: $v = 0.3V_{DD}$ at $t = -R_pC_b\ln 0.7$ and $v = 0.7V_{DD}$ at $t = -R_pC_b\ln 0.3$. The difference is

$$t_r = R_p C_b \ln\!\frac{0.7}{0.3} = 0.847\,R_p C_b$$

The standard allows at most 1000 ns at 100 kbit/s and 300 ns at 400 kbit/s.

**Too small, and devices cannot pull the wire low.** A device is only guaranteed to sink 3 mA while holding the wire at or below 0.4 V. So

$$R_p \ge \frac{V_{DD} - 0.4\ \text{V}}{3\ \text{mA}}$$

### Worked example: pull-ups for a 400 kbit/s bus

A 3.3 V I2C bus with three devices and 20 cm of wiring has a total capacitance of 150 pF. It must run at 400 kbit/s. (a) Find the allowed range of $R_p$. (b) A student fits 4.7 kΩ. What happens? (c) How long does it take to read a 2-byte value from a register in a sensor?

(a) Upper limit: $R_p \le t_r/(0.847\,C_b) = 300\times10^{-9}/(0.847\times150\times10^{-12}) = 2360\ \Omega$. Lower limit: $R_p \ge (3.3 - 0.4)/0.003 = 967\ \Omega$. A standard 2.2 kΩ resistor sits safely inside, giving $t_r = 0.847\times2200\times150\times10^{-12} = 280\ \text{ns}$.

(b) With 4.7 kΩ, $t_r = 0.847\times4700\times150\times10^{-12} = 597\ \text{ns}$. That is twice the limit for 400 kbit/s, so edges are slow and bits may be misread, especially when the bus is extended. It is within the 1000 ns allowed at 100 kbit/s, which is why 4.7 kΩ works on slow buses and is often seen on breakout boards.

(c) The transfer is: address and write bit (9 clocks), register number (9), a repeated start, address and read bit (9), two data bytes (18). That is 45 clocks, plus about one each for the start and stop conditions: 47 bit times. At 400 kbit/s this takes $47/400\,000 = 118\ \mu\text{s}$. Only 16 of the 47 bit times carry the data.

> [!real] I2C began in television sets
> Philips introduced I2C in 1982 so that the many chips inside a television could be controlled by one microcontroller over two shared wires instead of a bundle of separate ones. The same bus now connects the sensors in nearly every phone, and the small connector that lets a monitor tell a computer its resolution uses it too.

## CAN: a bus built for noise

A car is a hostile place for signals: ignition sparks, motors and long wires. The **Controller Area Network** (CAN) was designed for it.

- **Differential signalling.** The bus is a twisted pair, CAN-H and CAN-L. A bit is read from the difference between them, so interference that shifts both wires together cancels.
- **Termination.** A 120 Ω resistor at each end of the bus matches the cable so that signals do not reflect back from the ends.
- **Dominant and recessive bits.** A 0 is **dominant**: a node actively drives the wires apart. A 1 is **recessive**: nobody drives, and the resistors pull the wires together. If any node sends a 0, the bus reads 0. This is the same wired-AND idea as I2C.
- **Messages, not addresses.** A frame carries an identifier (11 bits in the standard format) that says what the data *is*, such as "engine speed", not who it is for. Every node hears every frame and keeps the ones it cares about.

The identifier also settles who may speak. Any node may start sending when the bus is idle. If two start together, each sends its identifier bit by bit, most significant bit first, and reads the bus back after each bit. A node that sends a recessive 1 but reads a dominant 0 knows that another node is sending a lower identifier. It stops at once and tries again later. The other node never notices. This **arbitration** loses no time and destroys no data, and it means that the frame with the lowest identifier always goes first. Identifiers are therefore priorities, and the analysis of [[computer/microcontrollers]] for task deadlines carries straight over to messages.

```figure
caption: CAN arbitration. Nodes A and B start together. At the fourth bit B sends 1 (recessive) but reads 0 (dominant) on the bus, so it stops. A carries on, unaware that B ever tried.
<svg viewBox="0 0 720 340">
  <rect x="390" y="44" width="80" height="252" fill="#f0a173" opacity="0.22"/>
  <g stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6">
    <line x1="150" y1="50" x2="150" y2="290"/><line x1="230" y1="50" x2="230" y2="290"/><line x1="310" y1="50" x2="310" y2="290"/>
    <line x1="390" y1="50" x2="390" y2="290"/><line x1="470" y1="50" x2="470" y2="290"/><line x1="550" y1="50" x2="550" y2="290"/><line x1="630" y1="50" x2="630" y2="290"/>
  </g>
  <path d="M150 100 H230 V70 H310 V100 H470 V70 H550 V100 H630" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M150 180 H230 V150 H310 V180 H390 V150 H470" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M470 150 H630" fill="none" stroke="#a9bfb2" stroke-width="2.5" stroke-dasharray="8 7" stroke-linecap="round"/>
  <path class="flow" d="M150 270 H230 V240 H310 V270 H470 V240 H550 V270 H630" fill="none" stroke="#4f9a6e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <g fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="190" y="62">0</text><text x="270" y="62">1</text><text x="350" y="62">0</text><text x="430" y="62">0</text><text x="510" y="62">1</text><text x="590" y="62">0</text>
  </g>
  <g fill="#eef3e2" font-size="15" font-weight="600" text-anchor="middle">
    <text x="190" y="142">0</text><text x="270" y="142">1</text><text x="350" y="142">0</text><text x="430" y="142">1</text>
  </g>
  <text x="550" y="140" fill="#a9bfb2" font-size="14" text-anchor="middle">B has stopped</text>
  <g font-size="15" font-weight="600">
    <text x="20" y="90" fill="#e4eeb2">Node A sends</text>
    <text x="20" y="170" fill="#eef3e2">Node B sends</text>
    <text x="20" y="260" fill="#4f9a6e">Bus carries</text>
  </g>
  <text x="430" y="320" fill="#f0a173" font-size="14" font-weight="600" text-anchor="middle">B sends 1, reads 0: B loses</text>
  <text x="150" y="320" fill="#a9bfb2" font-size="13">low = 0 = dominant</text>
  <text x="430" y="34" fill="#a9bfb2" font-size="14" text-anchor="middle">identifier bits, most significant first</text>
</svg>
```

Arbitration needs every node to see the same bit before the bit ends. A signal travels along cable at about 5 ns per metre, and it must go to the far end and back within a fraction of a bit time. So the longer the bus, the lower the bit rate: about 1 Mbit/s up to 40 m, and about 125 kbit/s up to 500 m.

A standard frame carries 0 to 8 data bytes. With 8 bytes it has 108 bits, and 3 more bit times must pass before the next frame: 111 in all. CAN has no clock wire, so receivers stay in step using the edges in the data. To guarantee edges, the transmitter inserts an opposite bit after any five equal bits in a row (**bit stuffing**). In the worst case this adds 24 bits to an 8-byte frame, making 135.

> [!real] From one luxury car to every car
> Bosch began developing CAN in 1983 and presented it publicly in 1986. The first production car to use it was the Mercedes-Benz S-Class of 1991. It replaced thick bundles of point-to-point wiring with one twisted pair shared by the engine, gearbox, brakes and instruments. The diagnostic socket fitted to modern cars carries CAN, which is how a garage's tester reads fault codes.

### Worked example: how busy is the bus?

A robot's CAN bus runs at 500 kbit/s. Twenty different messages, each with 8 data bytes, are each sent every 10 ms. (a) How long does one frame occupy the bus, in the best and worst case? (b) What is the worst-case bus load? (c) What is the longest time the highest-priority message can be kept waiting?

(a) One bit lasts $1/500\,000 = 2\ \mu\text{s}$. Best case: $111\times2 = 222\ \mu\text{s}$. Worst case with stuffing: $135\times2 = 270\ \mu\text{s}$.

(b) Each message is sent 100 times a second, so there are $20\times100 = 2000$ frames per second. Worst case: $2000\times135 = 270\,000$ bits per second, which is $270\,000/500\,000 = 54\%$ of the bus.

(c) A frame that has started cannot be interrupted. The highest-priority message may arrive just after a lower-priority frame has begun, and must wait for it to finish: up to 270 μs. After that it wins arbitration against everything else. Lower-priority messages can wait far longer, and their delay is found with the same response-time analysis used for tasks.

## Detecting errors

Every real link sometimes flips a bit. The fraction of bits received wrongly is the **bit error rate** (BER), written $p$. If errors strike independently, a frame of $n$ bits arrives with no errors with probability $(1-p)^{n}$, so the chance that a frame is damaged is

$$P_{frame} = 1 - (1 - p)^{n} \approx n\,p \quad \text{when } np \ll 1$$

Long frames are hit more often. The receiver cannot know the correct data, but it can be given the means to notice damage: the transmitter adds extra bits computed from the data, and the receiver repeats the calculation and compares.

**Parity.** One extra bit is added so that the total number of 1s is even (even parity) or odd (odd parity). It is the XOR of all the data bits. Any single flipped bit changes the count from even to odd and is detected. Two flipped bits cancel and pass unnoticed. Parity detects every error pattern with an odd number of flipped bits and none with an even number.

**Checksum.** The bytes of a message are added together and the sum is sent. It is cheap, but weak: swapping two bytes, or adding 1 to one byte and subtracting 1 from another, leaves the sum unchanged.

**Cyclic redundancy check (CRC).** A CRC treats the whole message as one long binary number and sends the remainder after dividing it by an agreed constant, the **generator**. The division uses arithmetic without carries, in which both addition and subtraction are XOR. The steps for a generator of $r + 1$ bits are:

1. Append $r$ zeros to the message.
2. Divide by the generator, working from the left: wherever the leading bit is 1, XOR the generator into the number at that position.
3. The $r$-bit remainder is the CRC. Send the message followed by the CRC.

The receiver divides the whole received frame, message and CRC together, by the same generator. If the remainder is zero the frame is accepted.

An $r$-bit CRC with a well-chosen generator detects every single-bit error, every double-bit error within its design length, and every **burst** of errors confined to $r$ bits or fewer. Of all other random corruptions, only a fraction $2^{-r}$ slip through. In hardware a CRC is a shift register and a few XOR gates. In software it is a short loop:

```c
// CRC-8 with generator 1 0000 0111 (written 0x07), one bit at a time
uint8_t crc8(const uint8_t *data, int len) {
  uint8_t crc = 0;
  for (int i = 0; i < len; i++) {
    crc ^= data[i];
    for (int b = 0; b < 8; b++) {
      if (crc & 0x80) crc = (crc << 1) ^ 0x07;   // top bit set: subtract generator
      else            crc = (crc << 1);
    }
  }
  return crc;
}
```

### Worked example: a CRC by hand

Compute the 3-bit CRC of the message 110101 with the generator 1011. Then show that the receiver detects an error in the fifth bit.

Append three zeros: 110101000. Work from the left, XORing 1011 under each leading 1.

| Step | Working value | Action |
|---|---|---|
| 1 | 110101000 | leading 1 at position 1: XOR 1011 there |
| 2 | 011001000 | leading 1 at position 2: XOR 1011 there |
| 3 | 001111000 | leading 1 at position 3: XOR 1011 there |
| 4 | 000100000 | leading 1 at position 4: XOR 1011 there |
| 5 | 000001100 | position 5 is 0: skip. Leading 1 at position 6: XOR 1011 there |
| 6 | 000000111 | fewer than four bits remain: stop |

The remainder is 111, so the transmitted frame is 110101111.

Check at the receiver: dividing 110101111 by 1011 in the same way gives a remainder of 000, so the frame is accepted. Now flip the fifth bit, so that 110111111 is received. The same division leaves the remainder 110. It is not zero, so the frame is rejected.

### Worked example: how often does bad data get through?

A link has a bit error rate of $10^{-5}$. (a) What fraction of 10-bit UART frames are damaged? (b) What fraction of 1000-byte packets are damaged? (c) If each packet carries a 16-bit CRC, roughly what fraction of all packets are both damaged and accepted?

(a) $1 - (1 - 10^{-5})^{10} = 1.0\times10^{-4}$. One byte in ten thousand.

(b) A packet has 8000 bits. $1 - (1 - 10^{-5})^{8000} = 0.077$. Nearly 8% of packets are damaged. The approximation $np = 0.08$ is close.

(c) A 16-bit CRC misses at most about $2^{-16} = 1.5\times10^{-5}$ of damaged packets (and none of those with short bursts or few errors). So about $0.077\times1.5\times10^{-5} = 1.2\times10^{-6}$ of packets, about one in a million, could be wrong and accepted. Without the CRC it would be one in thirteen.

> [!real] The same CRC protects Ethernet, ZIP files and PNG images
> Every Ethernet frame ends with a 32-bit CRC, and a network card silently discards any frame whose check fails. The same 32-bit generator is used inside ZIP archives and PNG images to detect damaged files. A 32-bit CRC lets through only about one random corruption in four billion.

## Radio links and the link budget

A wire keeps a signal's energy together. A radio spreads it over all of space, and the receiver catches a tiny share. Because the numbers span so many powers of ten, radio engineers work in decibels.

### Decibels and dBm

A power ratio in **decibels** is

$$G_{dB} = 10\log_{10}\frac{P_2}{P_1}$$

A factor of 10 is 10 dB, a factor of 2 is 3 dB, and a factor of one thousandth is $-30$ dB. Multiplying ratios becomes adding decibels. (For voltage ratios the factor is 20, as in [[computer/signals-sampling]], because power goes with voltage squared.) An absolute power is written in **dBm**, decibels relative to one milliwatt:

$$P_{dBm} = 10\log_{10}\frac{P}{1\ \text{mW}}$$

So 1 mW is 0 dBm, 100 mW is 20 dBm, and 1 pW is $-90$ dBm.

### The Friis equation

Suppose a transmitter radiates a power $P_t$ equally in all directions. At a distance $d$ the power is spread over a sphere of area $4\pi d^{2}$, so the power per unit area is $P_t/(4\pi d^{2})$. A real antenna concentrates the power in some directions. Its **gain** $G_t$ is the factor by which the power density in its best direction exceeds that of the all-directions case:

$$S = \frac{P_t\,G_t}{4\pi d^{2}}$$

The receiving antenna collects power from an **effective area** $A_e$. Antenna theory gives a general link between an antenna's gain and its effective area at wavelength $\lambda$: $A_e = G_r\lambda^{2}/(4\pi)$. The received power is $P_r = S A_e$, so

$$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^{2}$$

This is the **Friis transmission equation**. The wavelength is $\lambda = c/f$, where $c = 3.00\times10^{8}\ \text{m/s}$ is the speed of light and $f$ is the frequency. The last factor is the **free-space path loss**. Written as a positive number of decibels, with $d$ in kilometres and $f$ in megahertz:

$$L_{fs} = 20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right) = 20\log_{10} d_{km} + 20\log_{10} f_{MHz} + 32.44\ \text{dB}$$

Doubling the distance quarters the power: a loss of 6 dB. The equation assumes a clear line of sight. Walls, trees, the ground and the curve of the Earth all add loss.

### The budget

In decibels the Friis equation is a simple sum, the **link budget**:

$$P_r = P_t + G_t + G_r - L_{fs} - L_{other}$$

with powers in dBm and gains in dBi (decibels relative to an antenna that radiates equally in all directions). The receiver's **sensitivity** is the weakest signal it can decode at an acceptable error rate. The **link margin** is what is left over:

$$M = P_r - P_{sens}$$

A design needs a positive margin with something in hand, typically 10 to 20 dB, for fading, rain, cable losses and antennas pointing the wrong way.

```figure
caption: The link budget for the worked example. Power falls by 105 dB across 5 km of free space, yet arrives 33 dB above the weakest signal the receiver can decode. That gap is the link margin.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#e4eeb2"/></marker>
  </defs>
  <line x1="100" y1="40" x2="100" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="93" y1="83.3" x2="100" y2="83.3"/><line x1="93" y1="150" x2="100" y2="150"/><line x1="93" y1="216.7" x2="100" y2="216.7"/><line x1="93" y1="283.3" x2="100" y2="283.3"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="end">
    <text x="86" y="88">0</text><text x="86" y="155">-40</text><text x="86" y="221">-80</text><text x="86" y="288">-120</text>
  </g>
  <text x="30" y="180" fill="#a9bfb2" font-size="15" text-anchor="middle" transform="rotate(-90 30 180)">Power (dBm)</text>
  <line x1="100" y1="283.3" x2="690" y2="283.3" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="8 6"/>
  <text x="112" y="304" fill="#f0a173" font-size="14" font-weight="600">receiver sensitivity, -120 dBm</text>
  <path d="M110 60 H220 V56.7 H300 L500 232 H570 V228.7 H680" fill="none" stroke="#eef3e2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <path class="flow" d="M300 56.7 L500 232" fill="none" stroke="#f0a173" stroke-width="3.5" stroke-linecap="round"/>
  <text x="112" y="44" fill="#eef3e2" font-size="14" font-weight="600">transmitter, +14 dBm</text>
  <text x="308" y="50" fill="#a9bfb2" font-size="14">antenna, +2 dB</text>
  <text x="420" y="130" fill="#f0a173" font-size="15" font-weight="600">path loss, 105 dB</text>
  <text x="500" y="254" fill="#a9bfb2" font-size="14" text-anchor="middle">antenna, +2 dB</text>
  <text x="682" y="214" fill="#eef3e2" font-size="14" font-weight="600" text-anchor="end">received, -87 dBm</text>
  <line x1="630" y1="234" x2="630" y2="278" stroke="#e4eeb2" stroke-width="2.5" marker-start="url(#a)" marker-end="url(#a)"/>
  <text x="618" y="262" fill="#e4eeb2" font-size="15" font-weight="600" text-anchor="end">margin, 33 dB</text>
</svg>
```

### Worked example: will the sensor reach the base station?

A remote sensor transmits 14 dBm (25 mW) at 868 MHz. Both antennas have a gain of 2 dBi. The receiver's sensitivity is $-120$ dBm. (a) Find the received power and link margin over 5.0 km of free space. (b) What is the greatest free-space range that keeps a 10 dB margin? (c) Why will the real range be less?

(a) Path loss: $20\log_{10}5.0 + 20\log_{10}868 + 32.44 = 13.98 + 58.77 + 32.44 = 105.2\ \text{dB}$.

Received power: $P_r = 14 + 2 + 2 - 105.2 = -87.2\ \text{dBm}$.

Margin: $M = -87.2 - (-120) = 32.8\ \text{dB}$.

(b) The margin may shrink by $32.8 - 10 = 22.8\ \text{dB}$. Path loss rises by $20\log_{10}$ of the distance ratio, so the ratio is $10^{22.8/20} = 13.8$. The range is $5.0\times13.8 = 69\ \text{km}$.

(c) That figure needs an unobstructed line of sight, which over 69 km means antennas on high masts or hills because of the Earth's curvature. Near the ground, reflections and obstacles make the loss grow faster than $d^{2}$, and each wall or stretch of woodland costs further decibels. A few kilometres is realistic in a town. The budget tells you what is possible. A field test tells you what you have.

> [!try] Measure your own path loss
> Most radio modules report the received signal strength (RSSI) in dBm. Walk away from the transmitter and note the reading at 10 m, 20 m, 40 m and 80 m in an open field. In free space each doubling should cost 6 dB. Repeat indoors and see how much more each doubling costs.

## Protocols: agreeing what the bits mean

A link delivers bits. A **protocol** is the agreement that turns them into messages. Even the smallest protocol must answer the same questions.

- **Where does a message start?** A stream of bytes has no gaps the receiver can rely on. A frame usually begins with a fixed marker byte, and a length field says how many bytes follow.
- **Who is it for, and what is it?** An address and a message type.
- **Is it intact?** A CRC over everything before it.
- **Did it arrive?** The receiver replies with an acknowledgement. If none arrives within a set time, the sender transmits again. This is **automatic repeat request** (ARQ).

A typical small packet looks like this:

| Field | Bytes | Purpose |
|---|---|---|
| Start marker | 1 | lets the receiver find the beginning |
| Length | 1 | number of payload bytes |
| Type or address | 1 | what the payload means |
| Payload | 0 to 255 | the data |
| CRC-16 | 2 | detects damage to any of the above |

Every field except the payload is **overhead**. With $H$ overhead bits and $D$ payload bits per packet, only the fraction $D/(D+H)$ of the link's capacity carries data. And if a damaged packet must be sent again, each packet needs on average $1/(1 - P_{frame})$ transmissions. Combining the two, the useful throughput on a link of bit rate $R$ is

$$R_{useful} = R\cdot\frac{D}{D + H}\cdot(1 - p)^{D + H}$$

Short packets waste the link on overhead. Long packets are damaged more often. Between the two lies an optimum packet length, which depends on the bit error rate.

The receiver's parser is a state machine of the kind designed in [[computer/digital-logic]]: waiting for the marker, reading the length, collecting the payload, checking the CRC. Bytes arrive through the ring buffer of [[computer/algorithms]]. Two devices must also agree on the order of the bytes in a multi-byte number. **Little-endian** sends the least significant byte first and **big-endian** the most significant. A mismatch turns 0x1234 into 0x3412.

Larger systems stack protocols in **layers**, each using the one below and hiding its details: a physical layer (voltages or radio waves), a link layer (frames and error checks), and above them layers for routing, reliability and the application. The internet's layers follow the same pattern.

## Going deeper

### Noise sets the limit

Why does a receiver have a sensitivity at all? Why not amplify a weak signal as much as needed? Because the receiver also amplifies **noise**. Every resistor, antenna and amplifier at a temperature $T$ produces random electrical noise from the thermal motion of its electrons. The noise power in a bandwidth $B$ is

$$N = k\,T\,B$$

where $k = 1.38\times10^{-23}\ \text{J/K}$ is Boltzmann's constant. At room temperature (290 K) this is $4.0\times10^{-21}\ \text{W}$ in each hertz of bandwidth, or $-174$ dBm per hertz. A real receiver adds some noise of its own, measured by its **noise figure** $NF$ in decibels, and needs the signal to exceed the noise by some ratio $SNR_{min}$ to decode it. So

$$P_{sens} = -174 + 10\log_{10}B + NF + SNR_{min}\quad\text{(dBm, with } B \text{ in Hz)}$$

A narrower bandwidth lets in less noise and so gives better sensitivity, but a narrower bandwidth also carries fewer bits per second. Long-range, low-power radio systems trade data rate for range in exactly this way.

### Shannon's limit

In 1948 Claude Shannon proved that a channel of bandwidth $B$ with signal power $S$ and noise power $N$ can carry information with as few errors as you like, provided the bit rate stays below the **channel capacity**

$$C = B\log_2\!\left(1 + \frac{S}{N}\right)$$

and that no scheme at all can do better. Capacity grows in proportion to bandwidth but only as the logarithm of power. If the signal is much weaker than the noise, then $\log_2(1 + x) \approx x/\ln 2$, and with $N = N_0 B$, where $N_0 = kT$ is the noise power per hertz, the bandwidth cancels:

$$C \approx \frac{S}{N_0\ln 2}$$

However much bandwidth is used, the bit rate cannot exceed this. A given received power buys a certain number of bits per second and no more. Error-correcting codes, which add carefully designed redundancy so that the receiver can repair errors instead of only detecting them, are how real systems approach the limit.

> [!real] Listening to Voyager
> NASA's Deep Space Network receives Voyager 1 with dish antennas 70 m across, at sites in California, Spain and Australia. The spacecraft's own dish is 3.7 m across and its transmitter radiates about 23 W near 8.4 GHz. The signal takes over 22 hours to arrive, and science data is sent at 160 bits per second. Receivers cooled to within a few tens of degrees of absolute zero keep the noise low enough to pick it out.

### Worked example: the Voyager 1 downlink

Estimate the power received from Voyager 1 and compare the data rate with Shannon's limit. Take: transmitter power 23 W at 8.4 GHz, distance $2.4\times10^{13}\ \text{m}$, a 3.7 m transmitting dish and a 70 m receiving dish. The gain of a dish of diameter $D$ is $G = \eta(\pi D/\lambda)^{2}$, where $\eta$ is its efficiency. Assume $\eta = 0.6$ for the spacecraft and 0.7 for the ground dish, and a receiving system noise temperature of 20 K.

**Wavelength.** $\lambda = c/f = 3.00\times10^{8}/(8.4\times10^{9}) = 0.0357\ \text{m}$.

**Transmitter power.** $10\log_{10}(23\,000\ \text{mW}) = 43.6\ \text{dBm}$.

**Antenna gains.** Spacecraft: $0.6\times(\pi\times3.7/0.0357)^{2} = 6.36\times10^{4}$, which is 48.0 dBi. Ground: $0.7\times(\pi\times70/0.0357)^{2} = 2.66\times10^{7}$, which is 74.2 dBi.

**Path loss.** $20\log_{10}(4\pi\times2.4\times10^{13}/0.0357) = 20\log_{10}(8.45\times10^{15}) = 318.5\ \text{dB}$.

**Received power.** $P_r = 43.6 + 48.0 + 74.2 - 318.5 = -152.6\ \text{dBm}$, which is $5.4\times10^{-19}\ \text{W}$.

**Noise.** $N_0 = kT = 1.38\times10^{-23}\times20 = 2.76\times10^{-22}\ \text{W/Hz}$, or $-185.6$ dBm per hertz.

**Signal to noise.** $P_r/N_0 = -152.6 - (-185.6) = 33.0\ \text{dB}$ in a 1 Hz bandwidth, a ratio of about 1970.

**Shannon's limit.** $C \approx (P_r/N_0)/\ln 2 = 1970/0.693 = 2850$ bits per second.

**The actual rate.** At 160 bits per second, the energy per bit divided by $N_0$ is $1970/160 = 12.3$, or 10.9 dB. Shannon's limit corresponds to $\ln 2 = 0.69$, which is $-1.6$ dB.

So the link runs about 12 dB inside the theoretical limit. That margin covers real losses the model ignores (pointing errors, the atmosphere, the part of the power left in the carrier) and the imperfection of practical codes. The two antenna gains contribute 122 dB between them, a factor of more than $10^{12}$. Without large dishes at both ends there would be no link at all.

## Explore it

```lab
title: Will the link close?
intro: Build a radio link budget and watch the received power fall with distance until it meets the receiver's sensitivity.
var d = 5 | 0.1..100 step 0.1 | Distance | km
var f = 868 | 100..6000 step 10 | Frequency | MHz
var Pt = 14 | 0..30 step 1 | Transmit power | dBm
var G = 4 | 0..40 step 1 | Antenna gains, both ends together | dBi
var sens = -120 | -140..-60 step 1 | Receiver sensitivity | dBm
out Lfs = 20*log(d) + 20*log(f) + 32.44 | Free-space path loss | dB
out Pr = Pt + G - Lfs | Received power | dBm
out M = Pr - sens | Link margin | dB
out dmax = d*10^(M/20) | Free-space range at zero margin | km
plot Pr vs d | Received power against distance
line S = sens | Receiver sensitivity
try: Predict how much the received power changes when the distance doubles, then check. Switch from 868 MHz to 2400 MHz and explain the change in range. A faster data rate needs a wider bandwidth and worsens the sensitivity to about -95 dBm: what does that do to the range, and how much antenna gain would win it back?
```

## Formulas to know

- $T_b = \dfrac{1}{R}$ :: the duration of one bit at a bit rate $R$; a UART byte with 8N1 framing takes 10 of these
- $|\epsilon| < \dfrac{0.5}{9.5} \approx 5\%$ :: the largest total mismatch in baud rate between two UARTs; aim for 2% at each end
- $t_r = 0.847\,R_p C_b$ :: rise time (30% to 70%) of an I2C line with pull-up $R_p$ and bus capacitance $C_b$
- $R_p \ge \dfrac{V_{DD} - 0.4}{0.003}$ :: the smallest I2C pull-up, set by the 3 mA a device can sink
- $P_{frame} = 1 - (1-p)^{n} \approx np$ :: probability that an $n$-bit frame is damaged at bit error rate $p$
- $P_{dBm} = 10\log_{10}(P/1\ \text{mW})$ :: absolute power in decibels relative to one milliwatt
- $P_r = P_t G_t G_r \left(\dfrac{\lambda}{4\pi d}\right)^{2}$ :: the Friis equation for received power in free space
- $L_{fs} = 20\log_{10}d_{km} + 20\log_{10}f_{MHz} + 32.44$ :: free-space path loss in decibels
- $M = P_t + G_t + G_r - L_{fs} - P_{sens}$ :: link margin in decibels, with powers in dBm
- $N = kTB$ :: thermal noise power in a bandwidth $B$; at 290 K it is $-174$ dBm per hertz
- $C = B\log_2(1 + S/N)$ :: Shannon's channel capacity, the highest bit rate a channel can carry reliably

## Watch out

- UART TX connects to the other device's RX, and the two devices must share a ground. Both ends must use the same baud rate and frame format, or the output is garbage.
- A baud rate that the clock cannot divide into exactly has an error. Calculate it. Above about 2% the link fails some of the time, which is harder to diagnose than failing always.
- I2C will not work without pull-up resistors, and a pull-up that suits 100 kbit/s may be too large for 400 kbit/s.
- Decibels are ratios. Add decibels to dBm to get dBm. Never add two dBm values: 10 dBm plus 10 dBm of power is 13 dBm, not 20.
- Doubling the distance of a radio link costs 6 dB, which is a factor of 4 in power, not 2.
- Parity misses any even number of bit errors. Use a CRC wherever corrupted data would matter.
- A CRC detects errors. It does not correct them, and it does not protect against a deliberate change, because anyone can recompute it.
- A CAN bus needs a 120 Ω resistor at each end and nowhere else. A bus with one or three terminators may work on the bench and fail in the vehicle.

## Check yourself

1. [mcq] What is the job of the start bit in a UART frame?
   - ( ) It carries the first data bit
   - (x) Its falling edge tells the receiver when the frame begins, so it can time the remaining bits
   - ( ) It checks the frame for errors
   - ( ) It sets the baud rate
   > The line idles high. The high-to-low edge of the start bit is the receiver's timing reference for the whole frame.
2. [num] A UART runs at 9600 baud with 8 data bits, no parity and 1 stop bit. How many bytes per second can it carry?
   = 960 ± 0 | calc: 9600/10
   > Each byte needs a start bit, 8 data bits and a stop bit: 10 bit times. $9600/10 = 960$ bytes per second.
3. [mcq] Which link uses two open-drain wires with pull-up resistors and gives each device an address?
   - ( ) UART
   - ( ) SPI
   - (x) I2C
   - ( ) CAN
   > I2C uses SDA and SCL, both open-drain, and selects a device by sending its 7-bit address. SPI uses a separate select wire per device. CAN identifies messages, not devices.
4. [num] How long is one bit at 115 200 baud? Answer in microseconds.
   = 8.68 ± 0.05 µs | calc: 1/115200*1e6
   > $T_b = 1/R = 1/115\,200 = 8.68\ \mu\text{s}$.
5. [mcq] On an SPI bus with three peripherals, the chip select (CS) lines are used to
   - ( ) set the clock speed
   - ( ) carry data back to the controller
   - (x) choose which one peripheral takes part in the transfer
   - ( ) detect errors
   > Each peripheral has its own CS line. Only the one whose line is low listens to the clock and drives MISO.
6. [num] Express a transmit power of 100 mW in dBm.
   = 20 ± 0.1 dBm | calc: 10*log(100)
   > $10\log_{10}(100\ \text{mW}/1\ \text{mW}) = 20\ \text{dBm}$.
7. [mcq] Two CAN nodes start sending at the same instant. Which frame gets through?
   - ( ) Neither: both are destroyed and resent after a random delay
   - ( ) The one from the node nearer the middle of the bus
   - (x) The one with the lower identifier, because a dominant 0 overrides a recessive 1
   - ( ) The longer one
   > Each node reads the bus as it sends. The first node to send a 1 while the bus shows 0 withdraws. The lower identifier has the earlier 0, so it wins without being disturbed.
8. [mcq] A single even-parity bit will detect
   - ( ) every possible error
   - (x) any odd number of flipped bits
   - ( ) any two flipped bits
   - ( ) only errors in the parity bit itself
   > Each flipped bit changes the count of 1s between even and odd. An odd number of flips leaves it odd (detected). An even number restores it (missed).
9. [num] How long does it take to send 2000 bytes at 57 600 baud with 8N1 framing? Answer in seconds.
   = 0.347 ± 0.004 s | calc: 2000*10/57600
   > $2000\times10 = 20\,000$ bits, and $20\,000/57\,600 = 0.347\ \text{s}$.
10. [mcq] In free space, doubling the distance between two radios changes the received power by
   - ( ) $-2$ dB
   - ( ) $-3$ dB
   - (x) $-6$ dB
   - ( ) $-10$ dB
   > Received power goes as $1/d^{2}$. Doubling $d$ divides the power by 4, and $10\log_{10}(1/4) = -6.0\ \text{dB}$.
11. [num] An I2C bus has a total capacitance of 400 pF and runs in standard mode, where the rise time may be up to 1000 ns. What is the largest pull-up resistance allowed, in ohms? Use $t_r = 0.8473\,R_pC_b$.
   = 2950 ± 30 ohm | calc: 1000e-9/(0.8473*400e-12)
   > $R_p = t_r/(0.8473\,C_b) = 10^{-6}/(0.8473\times4\times10^{-10}) = 2950\ \Omega$.
12. [mcq] Why can many I2C devices share the same two wires without damaging each other?
   - ( ) Only one device is powered at a time
   - (x) Devices only pull the wires low or release them, and resistors pull them high
   - ( ) Each device uses a different voltage
   - ( ) The clock is too slow for conflicts to matter
   > With open-drain outputs no device ever drives a wire high, so one device pulling low while another releases causes no short circuit.
13. [num] Find the free-space path loss, in decibels, over 100 m at 2400 MHz.
   = 80 ± 0.3 dB | calc: 20*log(0.1)+20*log(2400)+32.44
   > $20\log_{10}0.1 + 20\log_{10}2400 + 32.44 = -20 + 67.60 + 32.44 = 80.0\ \text{dB}$.
14. [num] A radio link has transmit power 20 dBm, antenna gains of 3 dBi at each end, a path loss of 110 dB and a receiver sensitivity of $-95$ dBm. Find the link margin in decibels.
   = 11 ± 0.1 dB | calc: 20+3+3-110-(-95)
   > $P_r = 20 + 3 + 3 - 110 = -84\ \text{dBm}$. Margin: $-84 - (-95) = 11\ \text{dB}$.
15. [num] A link has a bit error rate of $10^{-4}$. What is the probability that a 1200-bit frame contains at least one error?
   = 0.113 ± 0.002 | calc: 1-(1-1e-4)^1200
   > $1 - (1 - 10^{-4})^{1200} = 1 - 0.8869 = 0.113$. The quick estimate $np = 0.12$ is a little high because it counts frames with two errors twice.
16. [num] A CAN bus runs at 250 kbit/s. Thirty different messages of 125 bits each (including stuffing) are each sent every 20 ms. What is the bus load as a percentage?
   = 75 ± 0.5 % | calc: 30*(1/0.02)*125/250e3*100
   > Each message is sent 50 times a second: $30\times50 = 1500$ frames per second, or $1500\times125 = 187\,500$ bits per second. $187\,500/250\,000 = 75\%$. That is too high to guarantee the deadlines of low-priority messages.
17. [num] A microcontroller with an 8 MHz clock sets its UART rate as $f_{clk}/(16(UBRR+1))$ with a whole-number $UBRR$. Using the best setting for 57 600 baud, what is the size of the baud rate error, as a percentage?
   = 3.55 ± 0.05 % | calc: abs(8e6/(16*9)-57600)/57600*100
   > $8\times10^{6}/(16\times57\,600) = 8.68$, so $UBRR + 1 = 9$. The actual rate is $8\times10^{6}/144 = 55\,556$ baud, which is 3.55% low. That is too much: choose a lower baud rate, the double-speed mode, or a crystal such as 7.3728 MHz that divides exactly.
18. [open] A robot needs: an inertial sensor read 2000 times a second, three slow temperature sensors, a GPS receiver, and four motor controllers spread around the chassis next to the motors. Choose a link for each and justify your choices.
   > Inertial sensor: SPI. At 2000 readings a second with several bytes each, the megabit speeds and low overhead of SPI are needed, and the sensor sits on the same board. Temperature sensors: I2C. They are slow, and three devices share two wires by address (check the addresses differ, and choose pull-ups from the bus capacitance). GPS: UART, because GPS modules send text sentences at 9600 baud or similar and need only one receive pin and a ring buffer. Motor controllers: CAN. The wiring is long and runs beside motors that generate electrical noise, so differential signalling and built-in CRC matter; one twisted pair visits all four controllers; identifiers give the control messages priority; 120 Ω terminators go at the two ends. A full answer also notes the shared ground for UART, I2C and SPI and estimates at least one data rate (for example 2000 readings of 12 bytes is 192 kbit/s, far beyond 400 kbit/s I2C once overhead is counted).
19. [num] At a distance of 1.0 km a radio link has a margin of 26 dB. Assuming free-space loss, at what distance in kilometres does the margin fall to 6 dB?
   = 10 ± 0.1 km | calc: 1*10^((26-6)/20)
   > The path loss may rise by 20 dB. Loss rises by $20\log_{10}$ of the distance ratio, so the ratio is $10^{20/20} = 10$. The distance is 10 km.
20. [num] A receiver has a bandwidth of 125 kHz and a noise figure of 6 dB, and needs a signal-to-noise ratio of 10 dB. Estimate its sensitivity in dBm, using a noise density of $-174$ dBm per hertz. Give a negative number.
   = -107 ± 0.3 dBm | calc: -174+10*log(125e3)+6+10
   > $10\log_{10}(125\,000) = 51.0\ \text{dB}$. $P_{sens} = -174 + 51.0 + 6 + 10 = -107.0\ \text{dBm}$.
21. [num] A channel has a bandwidth of 125 kHz, and the signal power is one tenth of the noise power ($S/N = 0.1$). Find the Shannon capacity in kbit/s.
   = 17.2 ± 0.2 kbit/s | calc: 125e3*ln(1.1)/ln(2)/1000
   > $C = B\log_2(1 + 0.1) = 125\,000\times0.1375 = 17\,190$ bits per second. Communication is possible even with the signal below the noise, at a reduced rate.
22. [num] A 50 kbit/s link carries packets with 2000 payload bits and 80 overhead bits. The bit error rate is $2\times10^{-4}$ and damaged packets are sent again. Ignoring the time for acknowledgements, find the useful throughput in kbit/s.
   = 31.7 ± 0.4 kbit/s | calc: 50*(2000/2080)*(1-2e-4)^2080
   > A packet has 2080 bits and survives with probability $(1 - 2\times10^{-4})^{2080} = 0.660$. The payload fraction is $2000/2080 = 0.962$. $R_{useful} = 50\times0.962\times0.660 = 31.7$ kbit/s. A third of the link is lost to retransmission, so shorter packets would do better here.
23. [open] Compute the 3-bit CRC of the message 10011 using the generator 1011. Show the division, give the transmitted frame, and explain how the receiver checks it.
   > Append three zeros: 10011000. XOR 1011 under the leading 1 at position 1: 00101000. The next leading 1 is at position 3: XOR 1011 there: 00000100. Fewer than four significant bits remain, so the remainder is 100. The transmitted frame is 10011100. The receiver divides all eight received bits by 1011 in the same way: 10011100 becomes 00101100, then 00000000. A zero remainder means the frame is accepted. Any single-bit error, and any burst of up to three bits, gives a non-zero remainder. A full answer shows each XOR step and states that subtraction is XOR with no carries.
24. [num] A dish antenna of diameter 1.2 m with efficiency 0.6 is used at 10 GHz. Using $G = \eta(\pi D/\lambda)^{2}$ and $c = 3.00\times10^{8}\ \text{m/s}$, find its gain in dBi.
   = 39.8 ± 0.2 dBi | calc: 10*log(0.6*(pi*1.2/(3e8/10e9))^2)
   > $\lambda = 3\times10^{8}/10^{10} = 0.030\ \text{m}$. $\pi D/\lambda = 125.7$, squared is 15 791, times 0.6 is 9475. $10\log_{10}9475 = 39.8\ \text{dBi}$. The dish concentrates power nearly ten thousand times compared with radiating equally in all directions.

## Key terms

- **Bit rate**: the number of bits sent per second; for a UART it is called the baud rate.
- **Frame**: a group of bits sent as a unit, with the extra bits that mark, address and check the data.
- **UART**: an asynchronous serial link with separate transmit and receive wires and no clock wire.
- **SPI**: a fast synchronous link with a clock, two data wires and one select wire for each peripheral.
- **I2C**: a two-wire, open-drain bus on which devices are selected by address.
- **CAN**: a differential bus for noisy environments in which message identifiers set priority.
- **Arbitration**: the process that decides which node may use a shared bus when several want it.
- **Bit error rate**: the fraction of bits received incorrectly.
- **Parity bit**: one extra bit that makes the number of 1s even or odd, detecting single-bit errors.
- **CRC**: a cyclic redundancy check, the remainder of dividing the message by a generator, sent with it to detect errors.
- **dBm**: power in decibels relative to one milliwatt.
- **Free-space path loss**: the fall in power between two antennas caused by the signal spreading out.
- **Link margin**: the amount by which the received power exceeds the receiver's sensitivity.
- **Sensitivity**: the weakest signal a receiver can decode with an acceptable error rate.
- **Protocol**: an agreed set of rules for framing, addressing, checking and acknowledging messages.
- **Channel capacity**: the highest rate at which a channel can carry information reliably, given by Shannon's formula.
