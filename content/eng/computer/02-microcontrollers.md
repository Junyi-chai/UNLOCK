---
id: microcontrollers
title: Microcontrollers: pins, timers, interrupts and power
stage: Embedded systems
minutes: 75
summary: Read a microcontroller's architecture, drive its pins safely, set up timers, PWM and interrupts from the clock frequency, and prove that a design meets its battery-life and real-time deadlines.
real: How a priority bug kept resetting a lander on Mars
keywords: microcontroller, mcu, arduino, esp32, raspberry pi pico, stm32, gpio, pin, pull-up resistor, floating input, led resistor, timer, prescaler, pwm, duty cycle, servo jitter, interrupt, isr, volatile, millis, delay blocks my code, arduino too slow, my button reads random values, my board keeps resetting, out of memory, ram full, battery life, deep sleep, low power, battery runs out too fast, real time, rtos, watchdog, deadline
builds: weather station, data logger, smart watch, robot, line follower, drone, game console, smart doorbell, plant waterer, bike computer, reaction timer, servo arm, wearable, remote control car
prereq: digital-logic
---

## First look

In July 1997 the Mars Pathfinder lander began resetting itself on the surface of Mars. Its hardware was healthy. The fault lay in how three software tasks shared one processor: a low-priority task was holding up a high-priority one, a watchdog timer noticed that a deadline had been missed, and it restarted the computer. Engineers on Earth reproduced the fault, found it, and uploaded a fix across interplanetary space.

A microcontroller is a whole computer on one chip: processor, memory, timers and input and output pins. It costs about as much as a chocolate bar and sits inside almost every product with a battery or a plug. This lesson shows how one works and how to do the engineering sums around it. By the end you will be able to budget memory, choose resistors for pins, calculate timer and PWM settings from the clock frequency, work out the processor load of an interrupt, predict battery life, and test whether a set of tasks will always meet their deadlines.

## What is inside a microcontroller

A **microcontroller** (MCU) puts four things on one piece of silicon:

- a **central processing unit** (CPU) that fetches instructions and carries them out
- **flash memory** that holds the program and keeps it when the power is off
- **random-access memory** (RAM) that holds variables while the program runs
- **peripherals**: hardware blocks such as timers, analogue-to-digital converters and serial ports that connect the CPU to the pins

A desktop processor has none of the last three on the chip, and it needs an operating system to do anything. A microcontroller starts running your program a few milliseconds after power is applied.

The CPU repeats one cycle for ever: **fetch** the next instruction from flash, **decode** it, **execute** it. A register called the program counter holds the address of the next instruction. The arithmetic is done by adders and logic of the kind built in [[computer/digital-logic]], and everything is stepped by the **clock**, a square wave from a crystal or an internal oscillator. A simple 8-bit CPU with a 16 MHz clock has a clock period of 62.5 ns and takes one or two periods for most instructions.

```figure
caption: The parts of a microcontroller. The CPU reaches memory and every peripheral over one shared bus, and the peripherals connect to the pins.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#eef3e2"/></marker>
  </defs>
  <g fill="none" stroke="#eef3e2" stroke-width="2.5" stroke-linecap="round">
    <path d="M236 110 V176"/><path d="M410 110 V176"/><path d="M584 110 V176"/>
    <path d="M124 184 V226"/><path d="M280 184 V226"/><path d="M440 184 V226"/><path d="M596 184 V226"/>
    <path d="M126 78 H160" marker-end="url(#a)"/>
  </g>
  <path class="flow" d="M56 180 H664" fill="none" stroke="#e4eeb2" stroke-width="5" stroke-linecap="round"/>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2.5" stroke-linejoin="round">
    <rect x="36" y="52" width="90" height="52" rx="8"/>
    <rect x="166" y="46" width="140" height="64" rx="8"/>
    <rect x="340" y="46" width="140" height="64" rx="8"/>
    <rect x="514" y="46" width="140" height="64" rx="8"/>
    <rect x="56" y="230" width="136" height="64" rx="8"/>
    <rect x="212" y="230" width="136" height="64" rx="8"/>
    <rect x="372" y="230" width="136" height="64" rx="8"/>
    <rect x="528" y="230" width="136" height="64" rx="8"/>
  </g>
  <path d="M52 88 h12 v-18 h14 v18 h14 v-18 h14 v18" fill="none" stroke="#e4eeb2" stroke-width="2.5" stroke-linejoin="round"/>
  <g fill="#eef3e2" font-size="16" font-weight="600" text-anchor="middle">
    <text x="236" y="74">CPU</text><text x="410" y="74">Flash</text><text x="584" y="74">RAM</text>
    <text x="124" y="258">GPIO</text><text x="280" y="258">Timers</text><text x="440" y="258">ADC</text><text x="596" y="258">Serial ports</text>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="236" y="96">fetch, decode, execute</text><text x="410" y="96">the program</text><text x="584" y="96">the variables</text>
    <text x="124" y="280">LEDs, buttons</text><text x="280" y="280">PWM, timing</text><text x="440" y="280">analogue sensors</text><text x="596" y="280">UART, I2C, SPI</text>
    <text x="81" y="40">Clock</text>
  </g>
  <text x="664" y="164" fill="#e4eeb2" font-size="14" font-weight="600" text-anchor="end">bus: address and data</text>
  <g fill="none" stroke="#a9bfb2" stroke-width="2.5" stroke-linecap="round">
    <path d="M94 294 V318 M124 294 V318 M154 294 V318"/>
    <path d="M250 294 V318 M280 294 V318 M310 294 V318"/>
    <path d="M410 294 V318 M440 294 V318 M470 294 V318"/>
    <path d="M566 294 V318 M596 294 V318 M626 294 V318"/>
  </g>
  <text x="360" y="346" fill="#a9bfb2" font-size="14" text-anchor="middle">pins to the outside world</text>
</svg>
```

The CPU controls a peripheral by reading and writing **registers** that appear at fixed addresses, exactly like memory. This is called memory-mapped input and output. Writing a 1 to one bit of one address turns a pin on. Every library function, such as Arduino's `digitalWrite`, ends up as a register write. Knowing this lets you read a datasheet and use features that no library offers.

Some common microcontrollers, to give a sense of scale:

| Chip | Found on | CPU | Clock | Flash | RAM |
|---|---|---|---|---|---|
| ATmega328P | Arduino Uno | 8-bit AVR | 16 MHz | 32 KB | 2 KB |
| RP2040 | Raspberry Pi Pico | two 32-bit ARM Cortex-M0+ cores | up to 133 MHz | 2 MB (separate chip on the Pico) | 264 KB |
| ESP32 | many Wi-Fi boards | two 32-bit cores | up to 240 MHz | usually 4 MB (separate chip) | 520 KB |

Notice how small the numbers are. A phone has about a million times more RAM than an Arduino Uno. Embedded engineering is largely the skill of doing a job well inside tight limits on memory, time and energy.

### Memory is a budget

RAM holds three things: global variables, the **stack** (local variables and return addresses, which grows with each nested function call) and sometimes a heap for memory requested while running. If the stack grows into the globals the program fails in strange ways, usually by resetting. There is no operating system to stop it.

### Worked example: will the buffer fit?

A data logger built on an ATmega328P (2048 bytes of RAM) must hold the last 600 temperature readings before writing them to a memory card. (a) Do they fit as `float`? (b) As 16-bit integers in hundredths of a degree? (c) The card interface is replaced by a 4 MB flash chip ($4\times2^{20}$ bytes). Each record is 6 bytes and one is stored every second. How long until the chip is full?

(a) A `float` is 4 bytes. $600\times4 = 2400$ bytes. This is more than the whole RAM, so it cannot fit.

(b) An `int16_t` is 2 bytes and holds $-32\,768$ to $32\,767$. In hundredths of a degree that is $-327.68$ to $+327.67\ ^\circ\text{C}$, which is plenty. $600\times2 = 1200$ bytes, leaving $2048 - 1200 = 848$ bytes for the stack and every other variable. That is workable but tight.

(c) The chip holds $4\times1\,048\,576 \div 6 = 699\,050$ records. At one per second that is 699 050 s, or $699\,050 \div 86\,400 = 8.1$ days.

Choosing the 2-byte type, as in [[computer/algorithms|fixed-point arithmetic]], is what made the design possible.

## GPIO: talking to the outside world

A **general-purpose input/output** (GPIO) pin can be set by software to be an output or an input. On an AVR chip three registers control each group of eight pins: `DDRx` sets the direction, `PORTx` sets the output level and `PINx` reads the input level. The bit operations from the last lesson do the work:

```c
DDRB  |=  (1 << 5);    // make pin PB5 an output (the LED on an Arduino Uno)
PORTB |=  (1 << 5);    // drive it high
PORTB &= ~(1 << 5);    // drive it low

DDRD  &= ~(1 << 2);    // make pin PD2 an input
PORTD |=  (1 << 2);    // switch on its internal pull-up resistor
if (!(PIND & (1 << 2))) {
  // the button is pressed: it connects the pin to ground
}
```

**As an output**, a pin is a pair of transistor switches: one connects it to the supply and one to ground. It can supply only a small current. An ATmega328P pin has an absolute maximum of 40 mA and should be kept to 20 mA or less. Many 3.3 V chips allow far less. An LED therefore needs a series resistor. If the supply is $V_{CC}$, the LED's forward voltage is $V_f$ and the wanted current is $I$, Kirchhoff's voltage law from [[foundations/circuits]] gives

$$R = \frac{V_{CC} - V_f}{I}$$

Anything that needs more current than a pin can give (a motor, a relay, a strip of LEDs) must be switched by a transistor, as covered in [[electrical/semiconductors]].

**As an input**, a pin has a very high resistance and draws almost no current. This has a consequence that catches every beginner. If nothing drives the pin, its voltage is set by stray charge and nearby electric fields. It is **floating**, and it reads as a random mix of 0 and 1. A button that connects the pin to ground when pressed leaves it floating when released. The cure is a **pull-up resistor** from the pin to the supply (or a pull-down to ground). With the button open, no current flows, so there is no voltage across the resistor and the pin sits at the supply voltage: a clean 1. With the button closed, the pin is at ground: a clean 0, and a current $V_{CC}/R$ flows through the resistor. Most microcontrollers have pull-ups of roughly 20 to 50 kΩ built in.

An **open-drain** output has only the switch to ground. It can pull a wire low but relies on a pull-up resistor to bring it high. Several open-drain outputs can share one wire without ever fighting each other, which is how the I2C bus in [[computer/communication]] works.

### Worked example: an LED and a button

A 3.3 V microcontroller drives a red LED ($V_f = 2.0\ \text{V}$) at about 5 mA, and reads a button through a 10 kΩ pull-up. (a) Choose the LED resistor from the standard values 220, 270 and 330 Ω. (b) Eight such LEDs are lit at once. The chip's total current limit for the port is 50 mA. Is the design safe? (c) How much current does the pressed button waste? (d) The pin and its wiring have a capacitance of 50 pF. What is the time constant of the pin's voltage rising when the button is released?

(a) $R = (3.3 - 2.0)/0.005 = 260\ \Omega$. The nearest value that does not exceed the target current is 270 Ω, which gives $I = 1.3/270 = 4.8\ \text{mA}$.

(b) $8\times4.8 = 38.5\ \text{mA}$. This is below 50 mA, so it is safe, with about 23% in hand.

(c) $I = 3.3/10\,000 = 0.33\ \text{mA}$ while the button is held. In a battery product this matters. A larger pull-up wastes less.

(d) From [[electrical/transients]], $\tau = RC = 10\,000\times50\times10^{-12} = 0.5\ \mu\text{s}$. The pin recovers in a few microseconds, which is fast enough for a button. A 1 MΩ pull-up would save current but give $\tau = 50\ \mu\text{s}$ and pick up more noise. Choosing a pull-up is a trade between power, speed and noise.

## Timers and counters

Software loops are a poor way to measure time, because their duration changes whenever the code changes. Every microcontroller has hardware **timers** instead. A timer is a counter register (8, 16 or 32 bits) that counts clock pulses. A **prescaler** divides the clock by a factor $N$ first, so that slow events can be timed. With clock frequency $f_{clk}$, one count lasts

$$t_{tick} = \frac{N}{f_{clk}}$$

An $n$-bit timer overflows back to zero after $2^{n}$ counts, so it can time intervals up to $2^{n} N / f_{clk}$.

Timers are used in three ways.

**Compare match.** A compare register holds a number, written here as $OCR$. When the counter reaches it, the hardware can raise an interrupt, toggle a pin and reset the counter to zero. The counter then runs through $OCR + 1$ values (0 up to $OCR$), so the event repeats at

$$f = \frac{f_{clk}}{N\,(OCR + 1)}$$

This gives the regular **tick** on which most embedded programs are built.

**Input capture.** When an edge arrives on a pin, the hardware copies the counter into a capture register. Subtracting two captures gives the time between edges to within one tick, however busy the CPU is. This is how a bike computer times a wheel and how an ultrasonic sensor measures distance.

**Pulse-width modulation**, covered in the next section.

```c
// Timer0 of an ATmega328P: an interrupt 1000 times a second from a 16 MHz clock
TCCR0A = (1 << WGM01);               // reset the counter on compare match
TCCR0B = (1 << CS01) | (1 << CS00);  // prescaler N = 64
OCR0A  = 249;                        // 250 counts per interrupt
TIMSK0 = (1 << OCIE0A);              // enable the compare interrupt
```

### Worked example: a one-millisecond tick

An 8-bit timer runs from a 16 MHz clock. The prescaler can be 1, 8, 64, 256 or 1024. (a) Find settings for an interrupt at exactly 1 kHz. (b) A student uses $N = 256$ instead. How wrong is the clock they build after one day?

(a) The clock gives $16\times10^{6}/1000 = 16\,000$ clock periods per millisecond. An 8-bit timer can count at most 256, so the prescaler must bring 16 000 down to 256 or less, and the result should be a whole number.

- $N = 8$: $16\,000/8 = 2000$ counts. Too many.
- $N = 64$: $16\,000/64 = 250$ counts. This fits and is exact.

So $N = 64$ and $OCR = 250 - 1 = 249$. Check: $f = 16\times10^{6}/(64\times250) = 1000\ \text{Hz}$.

(b) With $N = 256$: $16\,000/256 = 62.5$ counts, which is not a whole number. The nearest setting is 63 counts ($OCR = 62$), giving $f = 16\times10^{6}/(256\times63) = 992.06\ \text{Hz}$. The tick is 0.79% slow. Over a day of 86 400 s the clock loses $86\,400\times0.00794 = 686\ \text{s}$, more than 11 minutes. Always check that the division is exact.

## Pulse-width modulation

A digital pin can only be fully on or fully off. **Pulse-width modulation** (PWM) fakes an in-between level by switching quickly and controlling the fraction of time spent on. That fraction is the **duty cycle** $D$. If the pin is high (voltage $V_{CC}$) for a time $t_{on}$ in each period $T$, then $D = t_{on}/T$ and the average voltage over a period is

$$V_{avg} = \frac{1}{T}\int_0^{T} v(t)\,dt = \frac{V_{CC}\,t_{on}}{T} = D\,V_{CC}$$

An LED switched faster than about 100 Hz looks steadily dimmed, because the eye averages the light. A motor's inductance and inertia average the current, as explained in [[electrical/electric-machines]]. A resistor and capacitor can average the voltage to make a rough analogue output.

A timer makes PWM with no help from the CPU. The counter runs from 0 up to a value $TOP$ and repeats. The pin is high while the counter is below the compare value and low for the rest of the period.

```figure
caption: How a timer makes PWM. The pin is high while the counter is below the compare value. Here the compare value is 40% of the way up, so the duty cycle is 40%.
<svg viewBox="0 0 720 360">
  <defs>
    <marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#a9bfb2"/></marker>
  </defs>
  <line x1="100" y1="40" x2="100" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="180" x2="690" y2="180" stroke="#a9bfb2" stroke-width="2"/>
  <line x1="100" y1="310" x2="690" y2="310" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2" stroke-dasharray="4 6">
    <line x1="176" y1="132" x2="176" y2="310"/><line x1="366" y1="132" x2="366" y2="310"/><line x1="556" y1="132" x2="556" y2="310"/>
    <line x1="290" y1="60" x2="290" y2="310"/><line x1="480" y1="60" x2="480" y2="310"/>
  </g>
  <line x1="100" y1="132" x2="690" y2="132" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="8 6"/>
  <path d="M100 180 L290 60 V180 L480 60 V180 L670 60 V180" fill="none" stroke="#eef3e2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M100 310 V240 H176 V310 H290 V240 H366 V310 H480 V240 H556 V310 H670 V240 H690" fill="none" stroke="#e4eeb2" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
  <g fill="#a9bfb2" font-size="14" text-anchor="end">
    <text x="90" y="65">TOP</text><text x="90" y="185">0</text>
    <text x="90" y="245">high</text><text x="90" y="315">low</text>
  </g>
  <text x="90" y="137" fill="#f0a173" font-size="14" font-weight="600" text-anchor="end">compare</text>
  <text x="120" y="52" fill="#eef3e2" font-size="15" font-weight="600">Timer counter</text>
  <text x="600" y="228" fill="#e4eeb2" font-size="15" font-weight="600">Output pin</text>
  <line x1="104" y1="330" x2="286" y2="330" stroke="#a9bfb2" stroke-width="2" marker-start="url(#a)" marker-end="url(#a)"/>
  <text x="195" y="350" fill="#a9bfb2" font-size="14" text-anchor="middle">one period, T</text>
  <line x1="294" y1="226" x2="362" y2="226" stroke="#a9bfb2" stroke-width="2" marker-start="url(#a)" marker-end="url(#a)"/>
  <text x="328" y="214" fill="#a9bfb2" font-size="14" text-anchor="middle">on time</text>
</svg>
```

The counter takes $TOP + 1$ ticks per period, so

$$f_{PWM} = \frac{f_{clk}}{N\,(TOP + 1)}$$

The duty cycle can only be set in steps of one count, so there are $TOP + 1$ possible levels. The **resolution** in bits is $\log_2(TOP + 1)$. Rearranging the equation shows a hard trade-off:

$$f_{PWM}\times(\text{number of levels}) = \frac{f_{clk}}{N}$$

For a given clock, a higher PWM frequency means fewer duty-cycle steps. An Arduino Uno's `analogWrite` uses 8 bits (256 levels) at about 490 Hz on most pins. That is fine for an LED, but a motor driven at 490 Hz whines audibly, which is why motor drivers usually switch at around 20 kHz, above the range of hearing.

### Worked example: PWM for a servo and for a motor

A 16 MHz microcontroller has a 16-bit timer. (a) A hobby servo expects a pulse every 20 ms (50 Hz) whose width sets its angle: 1.0 ms at one end of its travel and 2.0 ms at the other. Choose a prescaler and $TOP$, and find the compare values for the two ends. If the travel is 120°, what is the angular resolution? (b) A motor is to be driven at exactly 20 kHz with $N = 1$. How many bits of duty-cycle resolution are available?

(a) One period is $16\times10^{6}\times0.020 = 320\,000$ clock periods. A 16-bit timer counts to 65 536, so the smallest usable prescaler is $N = 8$: $320\,000/8 = 40\,000$ counts, so $TOP = 39\,999$. Each tick is $8/(16\times10^{6}) = 0.5\ \mu\text{s}$.

A 1.0 ms pulse is $1000/0.5 = 2000$ ticks and a 2.0 ms pulse is 4000 ticks. The 120° of travel is spread over 2000 steps, so the resolution is $120/2000 = 0.06^\circ$ per step. Only 5% of the timer's range is used, yet the resolution is still better than the servo's own gears.

(b) $TOP + 1 = 16\times10^{6}/20\,000 = 800$, so $TOP = 799$. The resolution is $\log_2 800 = 9.6$ bits. An 8-bit timer could not do this at all with a full 256 levels: its fastest PWM is $16\times10^{6}/256 = 62.5\ \text{kHz}$ and the next prescaler gives only 7.8 kHz.

> [!try] Hear the PWM frequency
> Drive a small DC motor or a piezo sounder from a PWM pin through a transistor. At 490 Hz you hear a clear tone. Raise the PWM frequency in steps and note when the sound disappears. That is the upper limit of your hearing, usually between 15 and 20 kHz.

## Interrupts

A program can find out that something has happened in two ways. **Polling** means checking again and again in a loop. It is simple, but an event can be missed if the loop is busy elsewhere, and checking wastes time and energy when nothing is happening. An **interrupt** is a hardware signal that makes the CPU stop what it is doing, run a short function called an **interrupt service routine** (ISR), and then carry on exactly where it left off.

When an interrupt arrives the CPU finishes the current instruction, saves the program counter (and on some CPUs other registers) on the stack, looks up the address of the ISR in a table called the **vector table**, and jumps to it. The time from the event to the first instruction of the ISR is the **interrupt latency**. It is about 12 clock cycles on an ARM Cortex-M3 or M4, which is 0.17 μs at 72 MHz. It becomes much longer if interrupts are switched off or another ISR is already running, so the worst-case latency is set by the longest ISR and the longest stretch of code that disables interrupts.

Rules for writing ISRs:

1. **Keep them short.** While an ISR runs, the main program and (on simple chips) all other interrupts wait. Read the hardware, store a value or set a flag, and return. Do the slow work in the main loop.
2. **Mark shared variables `volatile`.** This tells the compiler that the variable can change at any moment, so it must be read from memory every time.
3. **Protect multi-byte variables.** An 8-bit CPU reads a 32-bit variable one byte at a time. If the interrupt fires between two of those reads, the main program gets half of the old value and half of the new one. Switch interrupts off for the few instructions of the copy.

```c
volatile uint32_t ticks = 0;          // shared between the ISR and the main loop

ISR(TIMER0_COMPA_vect) {              // runs 1000 times a second
  ticks++;
}

uint32_t now(void) {
  uint32_t t;
  noInterrupts();                     // the four bytes must be copied as one
  t = ticks;
  interrupts();
  return t;
}
```

If an ISR takes a time $t_{ISR}$ (including entry and exit) and fires at a rate $f_{int}$, it uses a fraction of the CPU

$$U_{ISR} = f_{int}\,t_{ISR}$$

As this approaches 1 the main program stops running altogether.

> [!real] The 1202 alarm during the first Moon landing
> As Apollo 11's lunar module descended on 20 July 1969, the guidance computer flashed alarms 1202 and 1201. A radar that was not needed for landing had been left switched on in a setting that flooded the computer with interrupts, taking up roughly 15% of its time. The computer could not finish all its tasks in each cycle. Its software had been designed for exactly this case: it restarted, dropped the low-priority jobs and kept the guidance and steering tasks running. The landing went ahead.

### Worked example: a wheel encoder

A robot's wheel encoder gives 360 pulses per revolution. Each rising edge triggers an ISR that takes 4 μs in total. The wheel turns at up to 3000 revolutions per minute. (a) What fraction of the CPU does the ISR use? (b) The design is changed to count all four edges of a two-channel (quadrature) encoder, giving 4 times as many interrupts. What is the load now? (c) With the faster count, how long until a signed 16-bit counter overflows at top speed?

(a) The wheel turns at $3000/60 = 50$ revolutions per second, so $f_{int} = 360\times50 = 18\,000$ interrupts per second. $U = 18\,000\times4\times10^{-6} = 0.072$, or 7.2%.

(b) $f_{int} = 72\,000$ per second and $U = 72\,000\times4\times10^{-6} = 0.288$. Nearly 29% of the processor now goes on counting. That may be acceptable, but many microcontrollers have a hardware quadrature decoder in a timer that counts with no CPU load at all.

(c) A signed 16-bit counter holds up to 32 767. At 72 000 counts per second it overflows after $32\,767/72\,000 = 0.46\ \text{s}$. The count must be a 32-bit variable, which lasts $2^{31}/72\,000 = 29\,826\ \text{s}$, about 8.3 hours of top speed in one direction.

## Power budgets

A mains-powered product can ignore a few milliamps. A battery product cannot. The energy sums use $P = VI$ from [[foundations/circuits]]. Battery capacity is quoted as a charge $Q$ in milliamp-hours (mAh), so at a steady average current the life is

$$t_{life} = \frac{Q}{I_{avg}}$$

A microcontroller running flat out draws from a few milliamps to over 100 mA with a radio on. The dynamic power of its logic is $P = \alpha C V^{2} f$ from [[computer/digital-logic]], so it rises with clock frequency and with the square of the supply voltage. In a **sleep mode** the clock is stopped and almost nothing switches. A sleeping microcontroller draws microamps or less: the ATmega328P datasheet gives 0.1 μA in power-down mode, and an ESP32 in deep sleep with its timer running draws about 10 μA.

The standard technique is **duty cycling**: sleep, wake briefly on a timer or a pin interrupt, do the work, sleep again. If the system draws $I_a$ for a time $t_a$ in every period $T$ and $I_s$ for the rest, the charge used per period is $I_a t_a + I_s (T - t_a)$, and the average current is that charge divided by $T$:

$$I_{avg} = \frac{I_a t_a + I_s\,(T - t_a)}{T}$$

Everything on the board counts, not just the microcontroller. A voltage regulator's own quiescent current, a power LED, a sensor left switched on and a pull-up resistor with a closed switch all flow for 24 hours a day.

### Worked example: a weather station on batteries

A Wi-Fi weather station wakes every 10 minutes, takes readings and transmits for 2.0 s at an average of 120 mA, then sleeps. Its battery holds 2000 mAh. (a) Find the battery life if the whole board draws 10 μA asleep. (b) The real board's regulator and sensors add 55 μA at all times. Find the new life. (c) Which is the better improvement to the board in (b): halving the active time to 1.0 s, or transmitting once an hour instead?

(a) $T = 600\ \text{s}$. Charge per period: active $120\times2.0 = 240\ \text{mA s}$, sleep $0.010\times598 = 5.98\ \text{mA s}$.

$$I_{avg} = \frac{240 + 5.98}{600} = 0.410\ \text{mA}$$

Life: $2000/0.410 = 4878\ \text{h}$, which is 203 days. The active burst is 0.33% of the time but 98% of the charge.

(b) The sleep current becomes 65 μA, and 55 μA is added during the active time too:

$$I_{avg} = \frac{240 + 0.065\times600}{600} = \frac{240 + 39}{600} = 0.465\ \text{mA}$$

Life: $2000/0.465 = 4301\ \text{h}$, or 179 days. A current too small to see on a cheap multimeter has cost 24 days.

(c) Halving the active time: $I_{avg} = (120 + 39)/600 = 0.265\ \text{mA}$, giving 314 days. Transmitting hourly: $I_{avg} = (240 + 0.065\times3600)/3600 = 0.132\ \text{mA}$, giving 633 days. Reporting less often is better. Notice that once the period is an hour, the sleep charge ($0.065\times3600 = 234\ \text{mA s}$) is about equal to the active charge (240 mA s). Beyond that point the sleep current dominates and further gains must come from the regulator and sensors.

> [!real] A pacemaker runs for years on one small cell
> An implanted cardiac pacemaker is a microcontroller system that cannot be recharged or easily replaced: changing the battery means surgery. Typical devices last between about 5 and 15 years. To do this the electronics spend nearly all their time in very low power states, and the average current is only a few microamps to a few tens of microamps.

## Real-time constraints

A **real-time system** is one where a correct answer delivered late is a wrong answer. A flight controller that takes too long to respond will crash the drone. Real time does not mean fast. It means *predictable*: the response always arrives before its **deadline**.

In a **hard** real-time system a missed deadline is a failure (an airbag, an engine controller, a drone's stabilisation loop). In a **soft** real-time system a missed deadline lowers quality but can be tolerated (a dropped video frame). Variation in timing from one cycle to the next is called **jitter**, and control loops such as those in [[robotics/pid]] are sensitive to it.

There are three common ways to organise the software.

- **Superloop.** One endless loop calls each job in turn. It is simple, but the worst-case delay before a job is serviced is the time for all the *other* jobs to run, and one slow job delays everything. A call such as `delay(1000)` stops the whole system for a second.
- **Interrupts plus a loop.** Urgent work is done in ISRs and the rest in the loop. This is how most small projects should be built.
- **A real-time operating system** (RTOS). Each job is a **task** with a priority. The scheduler always runs the highest-priority task that is ready, and will interrupt (pre-empt) a lower-priority task to do so.

To prove deadlines are met you need each task's **worst-case execution time** $C_i$ and its period $T_i$. The fraction of the processor a task needs is $C_i/T_i$, and the total **utilisation** is

$$U = \sum_{i=1}^{n} \frac{C_i}{T_i}$$

If $U > 1$ the processor cannot possibly keep up. But $U \le 1$ is not enough to guarantee every deadline when priorities are fixed. With **rate-monotonic** priorities (the shorter the period, the higher the priority), C. L. Liu and James Layland proved in 1973 that $n$ periodic tasks with deadlines equal to their periods always meet them if

$$U \le n\left(2^{1/n} - 1\right)$$

The bound is 1.0 for one task, 0.828 for two, 0.780 for three, and tends to $\ln 2 = 0.693$ for many tasks. It is a *sufficient* test: a task set that fails it may still be schedulable, and Going deeper shows the exact test.

A **watchdog timer** is the last line of defence. It is a hardware counter that resets the microcontroller unless the program restarts it ("kicks" it) regularly. If the software hangs or misses its schedule, the kicks stop and the system restarts in a known state.

> [!real] An airbag has milliseconds to decide
> The microcontroller in a car's airbag control unit reads accelerometers many times each millisecond. In a frontal crash it must decide whether to fire within a few tens of milliseconds of the first contact, because the bag has to be fully inflated before the occupant has moved far forward. A correct decision that arrives late is useless. A modern car contains dozens of such control units, each with its own deadlines.

### Worked example: will three tasks meet their deadlines?

A drone's flight computer runs three periodic tasks with rate-monotonic priorities. The attitude loop needs 2 ms every 5 ms. The navigation task needs 3 ms every 12 ms. The telemetry task needs 4 ms every 30 ms. Each must finish before its next period starts. Does the Liu and Layland test guarantee this?

$$U = \frac{2}{5} + \frac{3}{12} + \frac{4}{30} = 0.400 + 0.250 + 0.133 = 0.783$$

For three tasks the bound is $3(2^{1/3} - 1) = 0.780$. Since $0.783 > 0.780$, the test is not passed. The processor is idle for more than a fifth of the time, yet the simple test cannot promise that every deadline is met. This does not prove a deadline will be missed. It means a more careful analysis is needed, which is the last worked example of this lesson.

## Going deeper

### Exact response-time analysis

The worst case for any task is when it is released at the same instant as every higher-priority task. Call this the critical instant. Let $R_i$ be the worst-case **response time** of task $i$: the time from its release to its completion. During that time each higher-priority task $j$ is released $\lceil R_i/T_j \rceil$ times (the brackets mean "round up"), and each release takes $C_j$ of processor time away. So

$$R_i = C_i + \sum_{j\,\in\,hp(i)} \left\lceil \frac{R_i}{T_j} \right\rceil C_j$$

where $hp(i)$ is the set of tasks with higher priority than task $i$. $R_i$ appears on both sides, so the equation is solved by iteration: start with $R_i = C_i$, evaluate the right-hand side, and repeat until the value stops changing. If the final $R_i$ is no greater than the deadline, the task always meets it. This test is exact for independent periodic tasks.

### Worked example: response-time analysis of the drone tasks

Apply the exact test to the three tasks of the last example: $(C, T)$ = (2, 5), (3, 12) and (4, 30) ms.

**Attitude loop** (highest priority). Nothing can delay it: $R_1 = 2\ \text{ms} \le 5\ \text{ms}$.

**Navigation.** Only the attitude loop is higher: $R_2 = 3 + \lceil R_2/5 \rceil\times2$.

- Start with $R_2 = 3$: $3 + \lceil 3/5 \rceil\times2 = 3 + 2 = 5$.
- $R_2 = 5$: $3 + \lceil 5/5 \rceil\times2 = 5$. No change.

$R_2 = 5\ \text{ms} \le 12\ \text{ms}$.

**Telemetry.** Both other tasks are higher: $R_3 = 4 + \lceil R_3/5 \rceil\times2 + \lceil R_3/12 \rceil\times3$.

| Trial $R_3$ | $\lceil R_3/5 \rceil$ | $\lceil R_3/12 \rceil$ | New $R_3$ |
|---|---|---|---|
| 4 | 1 | 1 | $4 + 2 + 3 = 9$ |
| 9 | 2 | 1 | $4 + 4 + 3 = 11$ |
| 11 | 3 | 1 | $4 + 6 + 3 = 13$ |
| 13 | 3 | 2 | $4 + 6 + 6 = 16$ |
| 16 | 4 | 2 | $4 + 8 + 6 = 18$ |
| 18 | 4 | 2 | $4 + 8 + 6 = 18$ |

The iteration settles at $R_3 = 18\ \text{ms} \le 30\ \text{ms}$. All three tasks always meet their deadlines, even though the utilisation test could not show it. The figure shows the schedule from the critical instant: telemetry gets the processor only in the gaps and finishes at exactly 18 ms.

```figure
caption: The first 30 ms of the drone's schedule when all three tasks are released together. Telemetry runs only when the other two are idle and finishes at 18 ms, as the analysis predicts.
<svg viewBox="0 0 720 330">
  <line x1="100" y1="270" x2="700" y2="270" stroke="#a9bfb2" stroke-width="2"/>
  <g stroke="#a9bfb2" stroke-width="2">
    <line x1="100" y1="270" x2="100" y2="278"/><line x1="200" y1="270" x2="200" y2="278"/><line x1="300" y1="270" x2="300" y2="278"/>
    <line x1="400" y1="270" x2="400" y2="278"/><line x1="500" y1="270" x2="500" y2="278"/><line x1="600" y1="270" x2="600" y2="278"/><line x1="700" y1="270" x2="700" y2="278"/>
  </g>
  <g fill="#a9bfb2" font-size="13" text-anchor="middle">
    <text x="100" y="296">0</text><text x="200" y="296">5</text><text x="300" y="296">10</text><text x="400" y="296">15</text>
    <text x="500" y="296">20</text><text x="600" y="296">25</text><text x="696" y="296">30</text>
  </g>
  <text x="400" y="320" fill="#a9bfb2" font-size="14" text-anchor="middle">Time (ms)</text>
  <g stroke="#a9bfb2" stroke-width="2" opacity="0.5">
    <line x1="100" y1="90" x2="700" y2="90"/><line x1="100" y1="160" x2="700" y2="160"/><line x1="100" y1="230" x2="700" y2="230"/>
  </g>
  <g fill="#2f6b54" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round">
    <rect x="100" y="56" width="40" height="34"/><rect x="200" y="56" width="40" height="34"/><rect x="300" y="56" width="40" height="34"/>
    <rect x="400" y="56" width="40" height="34"/><rect x="500" y="56" width="40" height="34"/><rect x="600" y="56" width="40" height="34"/>
  </g>
  <g fill="#4f9a6e" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round">
    <rect x="140" y="126" width="60" height="34"/><rect x="340" y="126" width="60" height="34"/>
    <rect x="580" y="126" width="20" height="34"/><rect x="640" y="126" width="40" height="34"/>
  </g>
  <g fill="#e4eeb2" stroke="#eef3e2" stroke-width="2" stroke-linejoin="round">
    <rect x="240" y="196" width="60" height="34"/><rect x="440" y="196" width="20" height="34"/>
  </g>
  <g fill="#eef3e2" font-size="15" font-weight="600">
    <text x="12" y="70">Attitude</text><text x="12" y="140">Navigation</text><text x="12" y="210">Telemetry</text>
  </g>
  <g fill="#a9bfb2" font-size="13">
    <text x="12" y="88">2 in 5 ms</text><text x="12" y="158">3 in 12 ms</text><text x="12" y="228">4 in 30 ms</text>
  </g>
  <line x1="460" y1="182" x2="460" y2="270" stroke="#f0a173" stroke-width="2.5" stroke-dasharray="6 5"/>
  <text x="472" y="212" fill="#f0a173" font-size="15" font-weight="600">done at 18 ms</text>
  <text x="250" y="186" fill="#a9bfb2" font-size="13">waits 7 ms</text>
  <text x="400" y="34" fill="#a9bfb2" font-size="14" text-anchor="middle">Highest priority at the top</text>
</svg>
```

### When tasks share things: priority inversion

The analysis above assumes that tasks are independent. Real tasks share data and hardware, protected by locks so that only one task uses them at a time. This allows a dangerous pattern. A low-priority task takes a lock. A high-priority task then needs the same lock and must wait. Meanwhile a medium-priority task, which does not use the lock at all, pre-empts the low-priority task and runs for as long as it likes. The high-priority task is now waiting for a medium-priority one. This is **priority inversion**. The standard cure is **priority inheritance**: while a task holds a lock that a higher-priority task wants, it temporarily runs at that higher priority.

> [!real] Priority inversion on Mars
> Mars Pathfinder landed on 4 July 1997 and soon began to suffer unexpected resets. A low-priority weather-data task shared a lock with a high-priority bus-management task. Medium-priority communication work sometimes ran while the low-priority task held the lock, which blocked the high-priority task for so long that a watchdog timer declared a fault and reset the computer. The operating system already had priority inheritance for that lock, but the option was switched off. Engineers at the Jet Propulsion Laboratory found the cause on an identical computer on Earth and sent a command that switched it on.

### Race to sleep

Should a battery device run its clock slowly to save power? For the dynamic part the answer is surprising. A job needs a fixed number of clock cycles, $n_{cyc}$. Each cycle costs an energy $\alpha C V^{2}$, so the job costs $n_{cyc}\,\alpha C V^{2}$ whatever the clock frequency. Running at half speed halves the power but doubles the time, and the energy is the same. Meanwhile everything that draws a constant current (leakage, the regulator, a sensor) uses energy in proportion to the time spent awake. So at a fixed supply voltage it is usually best to run fast, finish, and sleep. Real savings come from lowering the voltage, because of the $V^{2}$ term, and from sleeping more deeply.

## Explore it

```lab
title: How long will the battery last?
intro: Set how often a duty-cycled device wakes, how long it stays awake and what it draws, then read off the average current and battery life.
var T = 600 | 10..3600 step 10 | Time between wake-ups | s
var ta = 2 | 0.1..10 step 0.1 | Time awake each cycle | s
var Ia = 120 | 5..250 step 5 | Current when awake | mA
var Is = 65 | 1..500 step 1 | Current when asleep | µA
const Q = 2000
out Iavg = (Ia*ta + (Is/1000)*(T-ta))/T | Average current | mA
out days = Q/Iavg/24 | Battery life (2000 mAh) | days
out share = 100*(Is/1000)*(T-ta)/(Ia*ta + (Is/1000)*(T-ta)) | Share of charge used while asleep | %
out limit = Q/(Is/1000)/24 | Life if it never woke at all | days
plot days, limit vs T | Battery life against time between wake-ups
try: Start at the default values. Predict the life if you wake 6 times less often (T = 3600 s), then check. Why is the gain less than 6 times? Find the wake-up period at which sleep uses half the charge. Past that point, which slider is worth improving?
```

## Formulas to know

- $R = \dfrac{V_{CC} - V_f}{I}$ :: series resistor for an LED on an output pin
- $t_{tick} = \dfrac{N}{f_{clk}}$ :: the time of one timer count with prescaler $N$
- $f = \dfrac{f_{clk}}{N\,(OCR + 1)}$ :: rate of a compare-match interrupt, and of PWM when the counter runs up to $TOP = OCR$
- $V_{avg} = D\,V_{CC}$ :: average voltage of a PWM signal with duty cycle $D$
- $f_{PWM}\times(TOP + 1) = \dfrac{f_{clk}}{N}$ :: the trade between PWM frequency and the number of duty-cycle levels
- $U_{ISR} = f_{int}\,t_{ISR}$ :: fraction of the processor used by an interrupt
- $I_{avg} = \dfrac{I_a t_a + I_s (T - t_a)}{T}$ :: average current of a duty-cycled device
- $t_{life} = \dfrac{Q}{I_{avg}}$ :: battery life from capacity and average current
- $U = \sum \dfrac{C_i}{T_i} \le n\,(2^{1/n} - 1)$ :: the rate-monotonic test that guarantees all deadlines are met
- $R_i = C_i + \sum_{j \in hp(i)} \left\lceil \dfrac{R_i}{T_j} \right\rceil C_j$ :: exact worst-case response time of a task under fixed priorities

## Watch out

- An input pin with nothing connected does not read 0. It floats and reads noise. Every input needs something to drive it at all times: a pull-up, a pull-down or an output.
- A compare value of $OCR$ gives $OCR + 1$ counts per cycle, because the count starts at 0. Forgetting the 1 makes a clock that drifts.
- PWM frequency and duty cycle are different things. Brightness and average voltage depend on the duty cycle. The frequency decides flicker, noise and resolution.
- A variable changed inside an ISR must be declared `volatile`, and a variable wider than the CPU's word must be copied with interrupts off.
- `delay()` does not make a program real-time. It blocks everything else. Use a timer tick and compare times instead.
- Battery life is set by the *average* current. A sleep current of tens of microamps, flowing all day, can use more charge than short bursts at 100 mA.
- A processor that is idle half the time can still miss deadlines. Utilisation below 100% is necessary, not sufficient.

## Check yourself

1. [mcq] Where is a microcontroller's program stored when the power is off?
   - ( ) In RAM
   - (x) In flash memory
   - ( ) In the CPU's registers
   - ( ) On the stack
   > Flash memory keeps its contents without power. RAM, the registers and the stack (which lives in RAM) are all lost.
2. [mcq] A button connects an input pin to ground when pressed. No resistor is fitted. When the button is released the pin reads
   - ( ) always 1
   - ( ) always 0
   - (x) unpredictable values, because the pin is floating
   - ( ) the supply voltage divided by two
   > With the button open nothing drives the pin. Its very high input resistance lets stray charge and noise set the voltage. A pull-up resistor fixes it at 1.
3. [num] A 5.0 V output pin drives an LED with a forward voltage of 2.1 V. What series resistance, in ohms, gives a current of 10 mA?
   = 290 ± 3 ohm | calc: (5.0-2.1)/0.010
   > $R = (V_{CC} - V_f)/I = 2.9/0.010 = 290\ \Omega$. In practice choose the next standard value up, 300 or 330 Ω.
4. [num] A 3.3 V pin produces PWM with a duty cycle of 40%. What is the average voltage in volts?
   = 1.32 ± 0.01 V | calc: 0.4*3.3
   > $V_{avg} = D\,V_{CC} = 0.40\times3.3 = 1.32\ \text{V}$.
5. [mcq] To make an LED dimmer using PWM you should
   - ( ) lower the PWM frequency
   - ( ) raise the PWM frequency
   - (x) lower the duty cycle
   - ( ) lower the timer's prescaler
   > Average power to the LED depends on the fraction of time it is on, the duty cycle. Frequency only needs to be high enough to avoid visible flicker.
6. [mcq] Why must a variable that is shared between an ISR and the main loop be declared `volatile`?
   - ( ) So that it is stored in flash
   - ( ) So that it uses less RAM
   - (x) So that the compiler reads it from memory every time, because it can change at any moment
   - ( ) So that interrupts are disabled while it is read
   > Without `volatile` the compiler may keep a copy in a CPU register and never notice the ISR changing it. `volatile` does not disable interrupts, so wide variables still need protecting.
7. [num] A 16-bit timer runs from an 8 MHz clock with a prescaler of 8. How long does it take to overflow, in milliseconds?
   = 65.5 ± 0.1 ms | calc: 65536*8/8e6*1000
   > Each tick is $8/(8\times10^{6}) = 1\ \mu\text{s}$. The timer overflows after $2^{16} = 65\,536$ ticks, which is 65.5 ms.
8. [mcq] Why should an interrupt service routine be kept short?
   - ( ) Long ISRs use more flash memory
   - (x) While it runs, the main program and often other interrupts must wait
   - ( ) The CPU can only store four instructions per ISR
   - ( ) Long ISRs wear out the processor
   > An ISR borrows the CPU. A long one delays everything else and increases the worst-case latency of other interrupts.
9. [num] A timer on a 16 MHz microcontroller uses a prescaler of 256. What compare value $OCR$ gives an interrupt exactly 100 times a second?
   = 624 ± 0 | calc: 16e6/(256*100)-1
   > The timer needs $16\times10^{6}/(256\times100) = 625$ counts per interrupt, and the count starts at zero, so $OCR = 624$.
10. [mcq] A hard real-time system is one in which
   - ( ) the processor is very fast
   - ( ) average response time is as low as possible
   - (x) missing a deadline counts as a failure
   - ( ) there is no operating system
   > Real time is about guaranteed worst-case timing, not speed. A slow processor that always meets its deadlines is a valid hard real-time system.
11. [num] A device draws an average of 0.25 mA from a 1200 mAh battery. Find the battery life in days.
   = 200 ± 2 days | calc: 1200/0.25/24
   > $t = Q/I_{avg} = 1200/0.25 = 4800\ \text{h} = 200$ days.
12. [num] A microcontroller with a 48 MHz timer clock and a prescaler of 1 produces PWM with 12-bit resolution (4096 levels). What is the PWM frequency in kHz?
   = 11.7 ± 0.1 kHz | calc: 48e6/4096/1000
   > $f_{PWM} = f_{clk}/(N\times\text{levels}) = 48\times10^{6}/4096 = 11\,719\ \text{Hz}$.
13. [mcq] Under rate-monotonic scheduling, the highest priority is given to the task with
   - ( ) the longest execution time
   - (x) the shortest period
   - ( ) the largest utilisation
   - ( ) the most recent release
   > Rate-monotonic priorities follow the rate: the more often a task runs, the higher its priority.
14. [num] A sensor node wakes every 5.0 s, draws 20 mA for 50 ms, and sleeps at 5 μA for the rest of the time. Find its average current in milliamps.
   = 0.205 ± 0.003 mA | calc: (20*0.05+0.005*4.95)/5
   > Charge per cycle: $20\times0.05 = 1.0\ \text{mA s}$ awake and $0.005\times4.95 = 0.025\ \text{mA s}$ asleep. $I_{avg} = 1.025/5 = 0.205\ \text{mA}$.
15. [num] A timer with a tick of 0.5 μs captures two successive rising edges of a signal 2500 counts apart. What is the signal's frequency in hertz?
   = 800 ± 1 Hz | calc: 1/(2500*0.5e-6)
   > The period is $2500\times0.5\ \mu\text{s} = 1.25\ \text{ms}$, so $f = 1/0.00125 = 800\ \text{Hz}$.
16. [num] Three tasks have (execution time, period) of (1 ms, 4 ms), (2 ms, 10 ms) and (3 ms, 20 ms). Find the total utilisation as a decimal.
   = 0.6 ± 0.005 | calc: 1/4+2/10+3/20
   > $U = 0.25 + 0.20 + 0.15 = 0.60$. This is below the three-task bound of 0.780, so rate-monotonic scheduling is guaranteed to work.
17. [num] Find the Liu and Layland utilisation bound for four tasks, $n(2^{1/n} - 1)$, to three decimal places.
   = 0.757 ± 0.002 | calc: 4*(2^(1/4)-1)
   > $2^{0.25} = 1.1892$, so the bound is $4\times0.1892 = 0.757$.
18. [num] An ISR takes 15 μs in total each time it runs. What interrupt rate, in kHz, would use half of the processor's time?
   = 33.3 ± 0.3 kHz | calc: 0.5/15e-6/1000
   > $U = f_{int}\,t_{ISR} = 0.5$ gives $f_{int} = 0.5/(15\times10^{-6}) = 33\,333$ per second.
19. [open] A program on an 8-bit microcontroller reads a 16-bit counter that an ISR increments. Very occasionally it reads a value that is wrong by about 256. Explain how this happens and how to prevent it.
   > The 8-bit CPU reads the two bytes of the counter in two separate instructions. Suppose the counter is `0x01FF`. The main program reads the low byte `0xFF`. The interrupt then fires and the counter becomes `0x0200`. The main program reads the high byte `0x02` and assembles `0x02FF`, which is wrong by 256. (In the other byte order it would get `0x0100`.) The fix is to make the read atomic: disable interrupts, copy the variable to a local, re-enable interrupts. The variable must also be `volatile`. A full answer notes that the fault is rare because the interrupt must land in a window a few clock cycles long, which makes it hard to find by testing.
20. [num] A superloop runs four jobs in turn, taking 3 ms, 12 ms, 0.5 ms and 8 ms. An interrupt also fires 2000 times a second, and its ISR takes 40 μs. What is the longest time, in milliseconds, between two successive starts of the first job?
   = 25.5 ± 0.3 ms | calc: (3+12+0.5+8)/(1-2000*40e-6)
   > The jobs need 23.5 ms of processor time per loop. The ISR takes $2000\times40\times10^{-6} = 0.08$ of the processor, leaving 0.92 for the loop. The loop therefore takes $23.5/0.92 = 25.5\ \text{ms}$ of real time. An event that the first job polls for could wait this long.
21. [num] A sensor node must last 2 years (take 365 days each) on a 2400 mAh battery. Asleep it draws 4 μA. Each sample needs 80 ms awake at 15 mA. What is the shortest sampling period, in seconds, that meets the target?
   = 9.02 ± 0.1 s | calc: (15*0.08-0.004*0.08)/(2400/(2*365*24)-0.004)
   > The allowed average current is $2400/(2\times365\times24) = 0.1370\ \text{mA}$. Set $I_{avg} = [15\times0.08 + 0.004(T - 0.08)]/T = 0.1370$. Multiply out: $1.2 - 0.00032 + 0.004T = 0.1370T$, so $T = 1.19968/0.1330 = 9.02\ \text{s}$. Sampling any faster than about once every 9 s drains the battery early.
22. [num] Three tasks run with rate-monotonic priorities. Their (execution time, period) are (1 ms, 4 ms), (2 ms, 6 ms) and (3 ms, 14 ms). Use response-time analysis to find the worst-case response time of the lowest-priority task, in milliseconds.
   = 10 ± 0 ms | calc: 3+3*1+2*2
   > $R = 3 + \lceil R/4 \rceil\times1 + \lceil R/6 \rceil\times2$. Start at 3: $3 + 1 + 2 = 6$. Then $3 + 2 + 2 = 7$. Then $3 + 2 + 4 = 9$. Then $3 + 3 + 4 = 10$. Then $3 + \lceil 10/4 \rceil + \lceil 10/6 \rceil\times2 = 3 + 3 + 4 = 10$. It settles at 10 ms, inside the 14 ms deadline. The utilisation is $0.25 + 0.333 + 0.214 = 0.798$, above the 0.780 bound, so only the exact test proves this set is safe.
23. [open] You are designing a battery-powered smart doorbell with a button, a radio and a small speaker. Describe how you would organise its hardware and software so that it responds at once to a press but lasts a year on its battery. Include the sums you would do.
   > A full answer includes: the microcontroller stays in its deepest sleep and is woken by a pin-change interrupt from the button, not by polling. The button needs a pull-up (internal, or a large external one, since it only draws current while pressed). On waking, the ISR sets a flag; the main code debounces, sends the radio message, plays the sound using a PWM timer, then sleeps again. The radio and the speaker amplifier are powered down between presses. The sums: charge per press ($I_a t_a$), presses per day, sleep current of the whole board (microcontroller, regulator quiescent current, radio in standby) times 24 h, giving $I_{avg}$ and life $Q/I_{avg}$. With few presses a day the sleep current dominates, so the regulator and standby currents are the parts to choose carefully. A watchdog guards against a hang that would leave the radio on.

## Key terms

- **Microcontroller**: a single chip containing a CPU, program memory, RAM and peripherals.
- **Peripheral**: a hardware block inside the chip, such as a timer or serial port, controlled through registers.
- **GPIO**: a general-purpose pin that software can use as a digital input or output.
- **Pull-up resistor**: a resistor from an input to the supply that gives the pin a definite level when nothing else drives it.
- **Prescaler**: a divider that slows the clock fed to a timer.
- **PWM**: pulse-width modulation, switching a pin quickly so that its duty cycle sets the average output.
- **Duty cycle**: the fraction of each period for which a signal is high.
- **Interrupt service routine**: a short function that the hardware runs when an interrupt occurs.
- **Interrupt latency**: the delay between an event and the start of its ISR.
- **Duty cycling**: saving energy by sleeping most of the time and waking briefly to work.
- **Deadline**: the latest time by which a real-time task must finish.
- **Utilisation**: the fraction of processor time a set of tasks needs.
- **Rate-monotonic scheduling**: fixed priorities in which the task with the shortest period has the highest priority.
- **Watchdog timer**: a hardware counter that resets the system unless the software restarts it regularly.
- **Priority inversion**: a high-priority task being held up by a lower-priority one through a shared lock.
