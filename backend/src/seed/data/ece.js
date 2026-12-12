import { course, department, M, Q } from '../helpers.js';

export default department('ECE', [
  course('analog-electronics', 'Analog Electronics', 'Electronic Devices', 'Beginner', 30,
    'Diodes, transistors, amplifiers, op-amps and oscillators: the building blocks of analog circuits.',
    ['diode', 'bjt', 'mosfet', 'op-amp', 'amplifier'],
    [
      M('Semiconductors and Diodes', 25, 'Doping, the PN junction and diode circuits.', `
        Semiconductors such as silicon have conductivity between conductors and insulators. Pure (intrinsic) silicon conducts poorly, so it is doped:
        - N-type silicon is doped with a pentavalent element such as phosphorus, adding free electrons as majority carriers.
        - P-type silicon is doped with a trivalent element such as boron, creating holes as majority carriers.

        Joining P and N regions forms a PN junction. Carriers diffuse across and recombine, leaving a depletion region with a built-in barrier potential of about 0.7 V for silicon (0.3 V for germanium).
        - Forward bias (P positive) lowers the barrier and current rises exponentially once about 0.7 V is exceeded.
        - Reverse bias widens the depletion region and only a tiny leakage current flows, until breakdown.

        Diode applications:
        - Rectifiers convert AC to DC. A half-wave rectifier uses one diode; a full-wave bridge rectifier uses four and has a ripple frequency twice the supply frequency. A capacitor filter smooths the output.
        - Zener diodes are designed to operate in reverse breakdown and hold a nearly constant voltage, so they are used as simple voltage regulators.
        - Clippers limit signal peaks and clampers shift the DC level.
        - LEDs emit light when forward biased; photodiodes generate current from light.`),
      M('Bipolar Junction Transistors', 30, 'BJT operation, regions, biasing and configurations.', `
        A bipolar junction transistor (BJT) has three regions, emitter, base and collector, in NPN or PNP form. A small base current controls a much larger collector current: IC = β × IB, where the current gain β (or hFE) is typically 50 to 300. The emitter current is IE = IB + IC.

        Operating regions:
        - Cut-off: both junctions reverse biased, the transistor is off, acting as an open switch.
        - Active: base–emitter forward biased (VBE ≈ 0.7 V) and base–collector reverse biased. Used for amplification.
        - Saturation: both junctions forward biased; the transistor is fully on with VCE(sat) about 0.2 V, acting as a closed switch.

        Biasing sets a stable DC operating point (Q-point) in the active region so the signal can swing both ways without clipping. Voltage-divider bias with an emitter resistor is the most stable, because the emitter resistor provides negative feedback against changes in β and temperature.

        Configurations:
        - Common emitter: high voltage and current gain with a 180° phase inversion; the most common amplifier.
        - Common collector (emitter follower): voltage gain about 1, high input impedance and low output impedance, used as a buffer.
        - Common base: low input impedance and high-frequency use.`),
      M('Field-Effect Transistors', 25, 'JFETs and MOSFETs, their characteristics and uses.', `
        Field-effect transistors (FETs) control current with an electric field from the gate voltage rather than a base current, so their input impedance is extremely high. They are unipolar: current is carried by one type of carrier.

        JFET: a channel of N or P material with a gate junction. Making the gate more reverse biased narrows the channel until, at the pinch-off voltage, current stops. The JFET is "normally on".

        MOSFET (metal–oxide–semiconductor FET): the gate is insulated from the channel by a thin oxide layer.
        - Enhancement-mode MOSFETs are normally off; a gate–source voltage above the threshold voltage VTH creates a conducting channel.
        - Depletion-mode MOSFETs are normally on and can be turned off.
        - In saturation, drain current follows the square law: ID = k(VGS − VTH)².

        MOSFETs dominate modern electronics. CMOS logic pairs NMOS and PMOS transistors so almost no current flows in either steady state, giving very low static power. Billions of MOSFETs make up modern processors.

        Power MOSFETs switch large currents in power supplies and motor drives with low on-resistance. Because the oxide layer is thin, MOSFET gates can be destroyed by electrostatic discharge, so handle them with care.`),
      M('Operational Amplifiers', 30, 'Ideal op-amp rules and standard op-amp circuits.', `
        An operational amplifier (op-amp) is a high-gain differential amplifier with two inputs, inverting (−) and non-inverting (+). The ideal op-amp has infinite open-loop gain, infinite input impedance, zero output impedance and infinite bandwidth.

        With negative feedback, two golden rules make analysis easy:
        1. No current flows into the inputs.
        2. The output adjusts so the voltage difference between the inputs is zero (virtual short).

        Standard circuits:
        - Inverting amplifier: gain = −Rf / Rin.
        - Non-inverting amplifier: gain = 1 + Rf / R1.
        - Voltage follower (buffer): gain = 1, very high input impedance.
        - Summing amplifier adds several weighted inputs, used in audio mixers.
        - Difference amplifier subtracts two inputs.
        - Integrator (capacitor in feedback) and differentiator (capacitor at the input).

        Without feedback, an op-amp acts as a comparator, switching its output to one rail depending on which input is higher. A Schmitt trigger adds positive feedback for hysteresis, giving clean switching from noisy signals.

        Real op-amps such as the 741 have limits: finite gain–bandwidth product (gain × bandwidth is constant), slew rate (the maximum rate of output change), input offset voltage and bias currents.`),
      M('Feedback Amplifiers and Oscillators', 25, 'Negative feedback benefits and oscillator conditions.', `
        Feedback returns part of the output to the input.

        Negative feedback subtracts from the input. With open-loop gain A and feedback factor β, the closed-loop gain is A / (1 + Aβ). Although gain falls, negative feedback:
        - stabilises the gain against changes in components and temperature;
        - increases bandwidth;
        - reduces distortion and noise;
        - modifies input and output impedances in useful ways.

        Positive feedback adds to the input and can make a circuit oscillate. An oscillator generates a periodic signal from DC power without an input signal.

        The Barkhausen criterion for sustained oscillation: the loop gain Aβ must equal 1 in magnitude, and the total phase shift around the loop must be 0° or 360°. In practice the loop gain starts slightly above 1 so oscillations build up, then non-linearity limits them.

        Oscillator types:
        - RC phase-shift oscillator: three RC sections give 180° and an inverting amplifier the other 180°; used at audio frequencies.
        - Wien bridge oscillator: low distortion audio sine waves.
        - LC oscillators (Colpitts, Hartley) for radio frequencies, with f = 1 / (2π√LC).
        - Crystal oscillators use the piezoelectric quartz crystal for very stable frequencies, as in clocks and microcontrollers.`),
    ],
    [
      Q('Semiconductors and Diodes', 'What is the approximate barrier potential of a silicon diode?', ['0.3 V', '0.7 V', '1.5 V', '5 V'], 1, 'Silicon diodes conduct significantly above about 0.7 V.'),
      Q('Semiconductors and Diodes', 'Which diode is designed to operate in reverse breakdown as a voltage regulator?', ['LED', 'Zener diode', 'Photodiode', 'Schottky diode'], 1, 'Zener diodes hold a nearly constant voltage in breakdown.'),
      Q('Bipolar Junction Transistors', 'If β = 100 and IB = 20 µA, what is IC in the active region?', ['0.2 mA', '2 mA', '20 mA', '200 mA'], 1, 'IC = β × IB = 100 × 20 µA = 2 mA.'),
      Q('Bipolar Junction Transistors', 'Which BJT configuration is used as a buffer with voltage gain about 1?', ['Common emitter', 'Common base', 'Common collector', 'Cascode only'], 2, 'The emitter follower has high input and low output impedance.'),
      Q('Field-Effect Transistors', 'Why do FETs have very high input impedance?', ['They use large base currents', 'The gate controls current by electric field with almost no gate current', 'They have no gate', 'They are made of copper'], 1, 'The gate is reverse biased (JFET) or insulated by oxide (MOSFET).'),
      Q('Field-Effect Transistors', 'Why does CMOS logic have very low static power?', ['It runs at high voltage', 'One of the NMOS/PMOS pair is always off, so almost no current flows', 'It uses BJTs', 'It has no transistors'], 1, 'In either steady state no direct path exists from supply to ground.'),
      Q('Operational Amplifiers', 'What is the gain of an inverting amplifier with Rf = 100 kΩ and Rin = 10 kΩ?', ['10', '−10', '11', '−0.1'], 1, 'Gain = −Rf/Rin = −10.'),
      Q('Operational Amplifiers', 'What is the gain of a non-inverting amplifier with Rf = 90 kΩ and R1 = 10 kΩ?', ['9', '10', '−9', '0.9'], 1, 'Gain = 1 + Rf/R1 = 1 + 9 = 10.'),
      Q('Feedback Amplifiers and Oscillators', 'What does the Barkhausen criterion require for oscillation?', ['Loop gain 0', 'Loop gain magnitude 1 and total phase shift 0° or 360°', 'Infinite resistance', 'Negative feedback only'], 1, 'These conditions sustain oscillation.'),
      Q('Feedback Amplifiers and Oscillators', 'Which is a benefit of negative feedback?', ['Higher distortion', 'Stable gain and wider bandwidth', 'Guaranteed oscillation', 'Higher open-loop gain'], 1, 'Negative feedback trades gain for stability, bandwidth and lower distortion.'),
    ]),

  course('digital-electronics', 'Digital Electronics', 'Digital Systems', 'Beginner', 28,
    'Number systems, Boolean algebra, logic gates, combinational and sequential circuits, and memories.',
    ['logic gates', 'boolean algebra', 'flip-flops', 'counters', 'k-map'],
    [
      M('Number Systems and Codes', 20, 'Binary, octal, hexadecimal, complements and codes.', `
        Digital systems represent information with two states, 0 and 1.

        Number systems:
        - Binary (base 2): 1011₂ = 8 + 0 + 2 + 1 = 11.
        - Octal (base 8) groups binary digits in threes; hexadecimal (base 16, digits 0–9 and A–F) groups them in fours: 1111 1010₂ = FA₁₆ = 250.
        - To convert decimal to binary, divide repeatedly by 2 and read the remainders from bottom to top.

        Negative numbers use complements:
        - The 1's complement inverts every bit.
        - The 2's complement inverts every bit and adds 1. It is used in almost all computers because it has a single zero and lets subtraction be done by addition. In 8 bits the range is −128 to +127.

        Codes:
        - BCD (binary-coded decimal) represents each decimal digit with 4 bits, so 59 is 0101 1001.
        - Gray code changes only one bit between consecutive values, which avoids errors in rotary encoders.
        - ASCII represents characters in 7 bits ('A' = 65); Unicode extends this to all scripts.
        - Parity bits detect single-bit errors, and Hamming codes can correct them.`),
      M('Boolean Algebra and Logic Gates', 25, 'Gates, Boolean laws, De Morgan and universal gates.', `
        Boolean algebra describes logic with variables that are 0 or 1.

        Basic gates:
        - AND: output 1 only when all inputs are 1 (A·B).
        - OR: output 1 when any input is 1 (A + B).
        - NOT: inverts the input (A').
        - NAND and NOR are AND and OR followed by NOT.
        - XOR: output 1 when the inputs differ; XNOR when they are equal. XOR is used in adders and parity checkers.

        Key laws:
        - Identity: A + 0 = A, A·1 = A. Null: A + 1 = 1, A·0 = 0.
        - Idempotent: A + A = A. Complement: A + A' = 1, A·A' = 0.
        - Absorption: A + AB = A.
        - De Morgan's theorems: (A·B)' = A' + B' and (A + B)' = A'·B'.

        NAND and NOR are universal gates: any logic function can be built from NAND gates alone (or NOR gates alone). For example, a NOT gate is a NAND with both inputs tied together. This simplifies manufacturing.

        Logic families implement gates electrically. TTL uses bipolar transistors; CMOS uses MOSFETs and dominates today because of its low power consumption. Important parameters include propagation delay, fan-out, noise margin and power dissipation.`),
      M('Logic Minimisation and Combinational Circuits', 30, 'Karnaugh maps and circuits whose output depends only on inputs.', `
        Simpler logic expressions need fewer gates, cost less and run faster.

        A function can be written as a sum of products (SOP) or a product of sums (POS), and as a list of minterms, such as F = Σm(1, 3, 5, 7).

        Karnaugh maps (K-maps) simplify functions of up to about five variables visually:
        - Cells are arranged in Gray-code order so adjacent cells differ by one variable.
        - Group adjacent 1s in rectangles of 1, 2, 4, 8 or 16 cells, making groups as large as possible; groups may wrap around edges.
        - Each group gives one product term, eliminating the variables that change within it.
        - Don't-care conditions (X) can be treated as 1 or 0, whichever gives larger groups.

        Combinational circuits have outputs that depend only on the current inputs:
        - A half adder adds two bits: Sum = A ⊕ B, Carry = A·B. A full adder also adds a carry-in, and cascading full adders makes a ripple-carry adder.
        - A multiplexer (MUX) selects one of many inputs using select lines; a 4:1 MUX needs 2 select lines.
        - A demultiplexer routes one input to one of many outputs.
        - A decoder activates one of 2ⁿ outputs for an n-bit input; an encoder does the reverse.
        - Comparators compare binary numbers.`),
      M('Sequential Circuits', 30, 'Latches, flip-flops, registers and counters.', `
        Sequential circuits have memory: their outputs depend on current inputs and past states. Most are synchronous, changing state on a clock edge.

        Latches and flip-flops store one bit:
        - The SR latch has set and reset inputs; S = R = 1 is invalid for a NOR latch.
        - The D flip-flop copies D to Q at the clock edge, removing the invalid state. It is the basic storage element in registers.
        - The JK flip-flop behaves like SR, but J = K = 1 makes it toggle.
        - The T flip-flop toggles when T = 1, useful for counters.
        - Edge-triggered flip-flops change only at the rising or falling clock edge, avoiding the race-around problem of level-triggered JK latches.

        Timing: data must be stable for the setup time before the clock edge and the hold time after it.

        Registers store multiple bits. Shift registers move bits one position per clock and come in SISO, SIPO, PISO and PIPO forms, used for serial-to-parallel conversion.

        Counters:
        - Asynchronous (ripple) counters clock each flip-flop from the previous one; they are simple but slow because delays add up.
        - Synchronous counters clock all flip-flops together and are faster.
        - A mod-N counter cycles through N states; an n-bit binary counter counts from 0 to 2ⁿ − 1. A decade counter is mod-10.

        Finite state machines are designed as Moore machines (outputs depend on state only) or Mealy machines (outputs depend on state and inputs).`),
      M('Memories and Programmable Logic', 25, 'RAM, ROM, flash, PLDs and FPGAs.', `
        Memories store large amounts of binary data, organised as words with addresses. A memory with n address lines has 2ⁿ locations; 10 address lines give 1,024 locations.

        RAM (random-access memory) is volatile: it loses data when power is removed.
        - SRAM stores each bit in a flip-flop of six transistors. It is fast and needs no refresh, so it is used for CPU caches.
        - DRAM stores each bit as charge on a tiny capacitor with one transistor. It is dense and cheap but must be refreshed every few milliseconds; it is used for main memory.

        ROM (read-only memory) is non-volatile:
        - Mask ROM is programmed during manufacture.
        - PROM can be programmed once; EPROM is erased with ultraviolet light; EEPROM is erased electrically, byte by byte.
        - Flash memory is erased in blocks and is used in SSDs, USB drives and microcontroller program memory.

        Programmable logic devices implement custom logic:
        - PLAs and PALs have programmable AND and OR arrays.
        - CPLDs combine several such blocks.
        - FPGAs (field-programmable gate arrays) contain thousands to millions of configurable logic blocks with look-up tables, flip-flops and programmable interconnect. They are configured with hardware description languages such as Verilog or VHDL and are used for prototyping chips, signal processing and high-speed custom hardware.`),
    ],
    [
      Q('Number Systems and Codes', 'What is the 8-bit 2’s complement range?', ['0 to 255', '−127 to +127', '−128 to +127', '−256 to +255'], 2, '8-bit 2’s complement represents −128 to +127.'),
      Q('Number Systems and Codes', 'Which code changes only one bit between consecutive values?', ['BCD', 'ASCII', 'Gray code', 'Excess-3'], 2, 'Gray code avoids multi-bit transition errors.'),
      Q('Boolean Algebra and Logic Gates', 'By De Morgan’s theorem, (A + B)’ equals…', ['A’ + B’', 'A’ · B’', 'A · B', 'A + B'], 1, 'The complement of a sum is the product of the complements.'),
      Q('Boolean Algebra and Logic Gates', 'Why are NAND gates called universal?', ['They are the fastest', 'Any logic function can be built using only NAND gates', 'They use no power', 'They are analog'], 1, 'NAND alone can implement NOT, AND, OR and therefore everything.'),
      Q('Logic Minimisation and Combinational Circuits', 'How many select lines does a 8:1 multiplexer need?', ['2', '3', '4', '8'], 1, '2³ = 8 inputs need 3 select lines.'),
      Q('Logic Minimisation and Combinational Circuits', 'What is the Sum output of a half adder?', ['A · B', 'A + B', 'A ⊕ B', '(A · B)’'], 2, 'Sum is A XOR B; Carry is A AND B.'),
      Q('Sequential Circuits', 'What does a JK flip-flop do when J = K = 1?', ['Resets', 'Sets', 'Toggles', 'Holds'], 2, 'J = K = 1 makes the output toggle on each clock edge.'),
      Q('Sequential Circuits', 'Why are synchronous counters faster than ripple counters?', ['They use fewer flip-flops', 'All flip-flops are clocked together, so delays do not accumulate', 'They need no clock', 'They count down only'], 1, 'In ripple counters each stage waits for the previous one.'),
      Q('Memories and Programmable Logic', 'Why must DRAM be refreshed?', ['It uses flip-flops', 'The charge on its storage capacitors leaks away', 'It is read-only', 'It is non-volatile'], 1, 'DRAM bits are tiny capacitors that lose charge over milliseconds.'),
      Q('Memories and Programmable Logic', 'How many locations can a memory with 12 address lines address?', ['12', '1,024', '4,096', '65,536'], 2, '2¹² = 4,096 locations.'),
    ]),

  course('signals-and-systems', 'Signals & Systems', 'Signal Processing', 'Intermediate', 30,
    'Classify signals and systems, analyse LTI systems with convolution, and use Fourier, Laplace and Z transforms.',
    ['signals', 'convolution', 'fourier transform', 'laplace', 'z-transform'],
    [
      M('Classification of Signals', 25, 'Continuous and discrete, periodic, energy and power signals.', `
        A signal is a function that carries information, such as a voltage over time or pixel brightness over space.

        Classifications:
        - Continuous-time signals x(t) are defined for every instant; discrete-time signals x[n] are defined only at integer sample indices.
        - Analog signals take any amplitude; digital signals are discrete in both time and amplitude.
        - Periodic signals repeat: x(t) = x(t + T) for a fundamental period T. A sum of periodic signals is periodic only if the ratio of their periods is rational.
        - Even signals satisfy x(t) = x(−t), like cosine; odd signals satisfy x(t) = −x(−t), like sine. Every signal is the sum of an even and an odd part.
        - Deterministic signals are exactly described by a formula; random signals are described statistically.
        - Energy signals have finite total energy (and zero average power), such as a single pulse. Power signals have finite, non-zero average power (and infinite energy), such as a sinusoid.

        Standard signals:
        - The unit impulse δ(t) has zero width, infinite height and unit area; its sifting property picks out the value of a function at one instant.
        - The unit step u(t) is 0 for t < 0 and 1 for t ≥ 0; it is the integral of the impulse.
        - Ramp, exponential, sinusoidal and sinc signals.

        Basic operations include time shifting x(t − t₀), time scaling x(at) and time reversal x(−t).`),
      M('Systems and LTI Properties', 25, 'Linearity, time invariance, causality, stability and convolution.', `
        A system transforms an input signal into an output signal.

        System properties:
        - Linear: obeys superposition, meaning scaling and adding inputs scales and adds outputs. y(t) = x²(t) is not linear.
        - Time-invariant: a delayed input produces an equally delayed output. y(t) = t·x(t) is time-varying.
        - Causal: the output depends only on present and past inputs, never future ones. All real-time physical systems are causal.
        - Memoryless: the output depends only on the present input.
        - Stable (BIBO): every bounded input produces a bounded output.
        - Invertible: the input can be recovered from the output.

        Linear time-invariant (LTI) systems are completely described by their impulse response h(t), the output when the input is an impulse. The output for any input is the convolution of the input with the impulse response:
        y(t) = x(t) * h(t) = ∫ x(τ) h(t − τ) dτ, and for discrete signals y[n] = Σ x[k] h[n − k].

        Convolution can be computed graphically: flip h, shift it by t, multiply by x and integrate the overlap.

        For LTI systems, causality means h(t) = 0 for t < 0, and BIBO stability means the impulse response is absolutely integrable (or summable). Convolution is commutative, associative and distributive, so cascaded LTI systems can be reordered.`),
      M('Fourier Series and Fourier Transform', 30, 'Representing signals as sums of sinusoids and the frequency domain.', `
        Fourier analysis represents signals as combinations of sinusoids, revealing their frequency content.

        Fourier series: any periodic signal satisfying the Dirichlet conditions can be written as a sum of harmonically related sinusoids at multiples of the fundamental frequency ω₀ = 2π/T. In trigonometric form it has a DC term a₀ and coefficients aₙ and bₙ; in exponential form it has complex coefficients cₙ. Even signals contain only cosine terms and odd signals only sine terms. A square wave contains only odd harmonics. At discontinuities the series overshoots by about 9% however many terms are used (the Gibbs phenomenon).

        The Fourier transform extends this to non-periodic signals, giving a continuous spectrum: X(ω) = ∫ x(t) e^(−jωt) dt.

        Key properties:
        - Linearity, time shifting (adds a linear phase), frequency shifting (modulation) and time scaling: compressing a signal in time expands its spectrum.
        - Convolution in time becomes multiplication in frequency, so LTI output spectra are Y(ω) = X(ω) H(ω), where H(ω) is the frequency response.
        - Duality: a rectangular pulse transforms to a sinc function, and a sinc to a rectangle.
        - Parseval's theorem: energy in time equals energy in frequency.

        The frequency response H(ω) shows how a system scales and shifts each frequency, which is how filters are described.`),
      M('Laplace Transform', 25, 'Analysing continuous systems with poles, zeros and transfer functions.', `
        The Laplace transform generalises the Fourier transform with a complex variable s = σ + jω:
        X(s) = ∫ x(t) e^(−st) dt.
        The extra exponential factor lets it handle signals that grow and systems that are unstable, and it turns differential equations into algebraic equations.

        Common pairs: δ(t) ↔ 1; u(t) ↔ 1/s; e^(−at)u(t) ↔ 1/(s + a); sin ωt ↔ ω/(s² + ω²).

        Properties: differentiation becomes multiplication by s (including initial conditions); integration becomes division by s; a time delay of t₀ multiplies by e^(−st₀); convolution becomes multiplication.

        The region of convergence (ROC) is the set of s values where the transform exists. For a causal signal, it is to the right of the rightmost pole.

        The transfer function H(s) = Y(s)/X(s) of an LTI system is the Laplace transform of its impulse response.
        - Poles are values of s that make H(s) infinite, and zeros make it zero.
        - A causal LTI system is stable if all its poles lie in the left half of the s-plane.
        - Poles on the jω axis give sustained oscillations, and right-half-plane poles give growing responses.

        The initial and final value theorems find x(0⁺) and x(∞) directly from X(s), and partial fractions give the inverse transform.`),
      M('Sampling and Z-Transform', 30, 'The sampling theorem, aliasing and analysing discrete systems.', `
        Digital processing needs continuous signals to be sampled at regular intervals.

        The Nyquist–Shannon sampling theorem: a band-limited signal with highest frequency fmax can be perfectly reconstructed if it is sampled at fs > 2fmax. The minimum rate 2fmax is the Nyquist rate. Audio CDs sample at 44.1 kHz to capture frequencies up to about 20 kHz.

        Sampling below the Nyquist rate causes aliasing: high frequencies fold back and appear as false lower frequencies, which cannot be removed afterwards. An analog anti-aliasing low-pass filter before the sampler prevents it. The wagon wheel appearing to turn backwards in films is a visual example of aliasing.

        The Z-transform is the discrete-time counterpart of the Laplace transform:
        X(z) = Σ x[n] z^(−n).
        - A one-sample delay corresponds to multiplying by z^(−1), so difference equations become algebraic.
        - Common pairs: δ[n] ↔ 1; u[n] ↔ 1/(1 − z^(−1)) for |z| > 1; aⁿu[n] ↔ 1/(1 − az^(−1)) for |z| > |a|.
        - The ROC is a ring in the z-plane; for causal sequences it lies outside the outermost pole.
        - A causal discrete LTI system is stable if all its poles lie inside the unit circle |z| = 1.

        Evaluating the Z-transform on the unit circle (z = e^(jω)) gives the discrete-time Fourier transform.`),
    ],
    [
      Q('Classification of Signals', 'A sinusoid that lasts forever is…', ['An energy signal', 'A power signal', 'Neither', 'Both'], 1, 'It has finite average power but infinite total energy.'),
      Q('Classification of Signals', 'What is the integral of the unit impulse δ(t)?', ['The ramp', 'The unit step u(t)', 'A sinusoid', 'Zero'], 1, 'Integrating the impulse gives the unit step.'),
      Q('Systems and LTI Properties', 'Is the system y(t) = x²(t) linear?', ['Yes', 'No, it violates superposition', 'Only for positive inputs', 'Only if causal'], 1, 'Doubling the input quadruples the output.'),
      Q('Systems and LTI Properties', 'The output of an LTI system equals the input convolved with…', ['The step response', 'The impulse response', 'The input itself', 'The frequency only'], 1, 'The impulse response completely characterises an LTI system.'),
      Q('Fourier Series and Fourier Transform', 'Which harmonics does a symmetric square wave contain?', ['Only even harmonics', 'Only odd harmonics', 'All harmonics equally', 'No harmonics'], 1, 'A square wave’s Fourier series has only odd harmonics.'),
      Q('Fourier Series and Fourier Transform', 'Convolution in the time domain corresponds to what in the frequency domain?', ['Addition', 'Multiplication', 'Differentiation', 'Division'], 1, 'Y(ω) = X(ω)H(ω).'),
      Q('Laplace Transform', 'A causal LTI system is stable if all its poles are…', ['In the right half of the s-plane', 'In the left half of the s-plane', 'On the jω axis', 'At infinity'], 1, 'Left-half-plane poles give decaying responses.'),
      Q('Laplace Transform', 'What is the Laplace transform of the unit step u(t)?', ['1', '1/s', 's', '1/s²'], 1, 'L{u(t)} = 1/s.'),
      Q('Sampling and Z-Transform', 'A signal with highest frequency 4 kHz must be sampled faster than…', ['2 kHz', '4 kHz', '8 kHz', '16 kHz'], 2, 'The Nyquist rate is twice the highest frequency.'),
      Q('Sampling and Z-Transform', 'A causal discrete LTI system is stable if its poles are…', ['Outside the unit circle', 'Inside the unit circle', 'On the real axis only', 'At z = 1'], 1, 'Poles inside |z| = 1 give decaying impulse responses.'),
    ]),

  course('digital-signal-processing', 'Digital Signal Processing', 'Signal Processing', 'Advanced', 32,
    'The DFT and FFT, digital filter design (FIR and IIR), multirate processing and DSP applications.',
    ['dsp', 'fft', 'fir', 'iir', 'filters'],
    [
      M('Discrete-Time Signals and the DFT', 30, 'Representing sampled signals and computing their spectrum.', `
        Digital signal processing (DSP) manipulates sampled signals with computers or dedicated DSP chips. Compared with analog circuits it is precise, repeatable, reprogrammable and immune to component drift.

        The discrete Fourier transform (DFT) converts N time samples into N frequency samples:
        X[k] = Σ x[n] e^(−j2πkn/N), for k = 0 to N − 1.

        - Bin k corresponds to the frequency k·fs/N, so the frequency resolution is fs/N. Longer records (larger N) give finer resolution.
        - For real signals the spectrum is conjugate symmetric, so only the first N/2 + 1 bins are unique.
        - The DFT treats the N samples as one period of a periodic signal. If the record does not contain a whole number of cycles, energy leaks into neighbouring bins (spectral leakage).
        - Window functions such as Hann and Hamming taper the record's ends to reduce leakage, at the cost of a wider main lobe.
        - Zero padding interpolates the spectrum for smoother plots but does not improve true resolution.

        Multiplying DFTs corresponds to circular convolution, not linear convolution. To get linear convolution of sequences of length L and M, zero-pad both to at least L + M − 1 points. Overlap-add and overlap-save methods filter long signals block by block this way.`),
      M('The Fast Fourier Transform', 25, 'How the FFT reduces computation and where it is used.', `
        Computing the DFT directly needs about N² complex multiplications. For N = 1,024 that is about one million. The fast Fourier transform (FFT) computes exactly the same result with about (N/2)·log₂N multiplications, roughly 5,000 for N = 1,024, a speed-up of about 200 times.

        The radix-2 Cooley–Tukey algorithm needs N to be a power of 2:
        - Decimation in time splits the input into even- and odd-indexed samples, computes two N/2-point DFTs and combines them.
        - The split repeats recursively for log₂N stages.
        - Each stage is made of butterfly operations, each combining two values with one twiddle-factor multiplication W = e^(−j2π/N).
        - The input (in decimation in time) or output (in decimation in frequency) appears in bit-reversed order.

        The FFT made frequency-domain processing practical and is one of the most important algorithms in engineering. Applications include:
        - spectrum analysers and audio equalisers;
        - fast convolution for long filters;
        - OFDM modulation in Wi-Fi, 4G and 5G, where an inverse FFT creates many orthogonal subcarriers at once;
        - image compression, radar and medical imaging such as MRI;
        - speech recognition features.`),
      M('FIR Filter Design', 30, 'Finite impulse response filters and the window method.', `
        Digital filters shape the frequency content of signals. A finite impulse response (FIR) filter computes each output from a finite number of current and past inputs:
        y[n] = Σ b[k] x[n − k], for k = 0 to M.
        Its impulse response is just the coefficient list b[k], which has finite length.

        Advantages of FIR filters:
        - Always stable, because there is no feedback (all poles are at the origin).
        - Exactly linear phase if the coefficients are symmetric, so all frequencies are delayed equally and waveform shape is preserved. This matters for audio, images and data communication.
        - Easy to implement and robust to coefficient rounding.

        The disadvantage is that a sharp cut-off needs many taps, which means more computation and delay.

        Design methods:
        - The window method starts from the ideal filter's infinite sinc impulse response, truncates it and multiplies it by a window. A rectangular window gives the sharpest transition but large ripples; Hamming, Hann and Blackman windows reduce ripple at the cost of a wider transition. The Kaiser window has an adjustable trade-off.
        - Frequency sampling specifies the desired response at DFT frequencies.
        - The Parks–McClellan (equiripple) algorithm gives the optimal filter for a given length.

        A simple moving-average filter is a low-pass FIR filter with equal coefficients.`),
      M('IIR Filter Design', 30, 'Infinite impulse response filters from analog prototypes.', `
        Infinite impulse response (IIR) filters use feedback from past outputs:
        y[n] = Σ b[k] x[n − k] − Σ a[k] y[n − k].
        Their impulse response theoretically continues forever.

        Advantages: they achieve sharp responses with far fewer coefficients than FIR filters, so they need less computation and memory. Disadvantages: they can be unstable if poles move outside the unit circle, they have non-linear phase and they are more sensitive to coefficient quantisation and rounding noise.

        IIR filters are usually designed from well-known analog prototypes:
        - Butterworth: maximally flat passband with no ripple and a moderate roll-off.
        - Chebyshev Type I: ripple in the passband for a steeper roll-off; Type II has ripple in the stopband instead.
        - Elliptic: ripple in both bands for the sharpest transition for a given order.
        - Bessel: nearly linear phase, preserving pulse shapes.

        Converting analog to digital:
        - The bilinear transform s = (2/T)(1 − z^(−1))/(1 + z^(−1)) maps the whole jω axis onto the unit circle, preserving stability, with no aliasing. It warps frequencies, so critical frequencies are pre-warped first.
        - Impulse invariance samples the analog impulse response, but it suffers aliasing and suits only low-pass and band-pass designs.

        High-order IIR filters are implemented as cascades of second-order sections (biquads) to reduce numerical problems.`),
      M('Multirate DSP and Applications', 25, 'Decimation, interpolation and real-world DSP systems.', `
        Multirate systems change the sampling rate inside a processing chain.

        - Decimation by M reduces the rate by keeping every M-th sample. A low-pass filter must first limit the bandwidth to fs/(2M) to avoid aliasing.
        - Interpolation by L increases the rate by inserting L − 1 zeros between samples and then low-pass filtering to remove the spectral images.
        - A rational rate change by L/M combines both, as in converting audio from 44.1 kHz to 48 kHz.
        - Polyphase structures and multistage designs make these filters efficient, and filter banks split signals into sub-bands, as in MP3 compression.

        Oversampling ADCs sample far above the Nyquist rate and then decimate, which spreads quantisation noise and relaxes the analog anti-aliasing filter. Sigma-delta converters use this with noise shaping.

        DSP applications:
        - Audio: equalisers, noise cancellation in headphones (adaptive filters using the LMS algorithm), echo cancellation in phone calls and speech coding.
        - Communications: modulation and demodulation, channel equalisation and error correction in software-defined radio.
        - Images: filtering, edge detection and JPEG compression using the discrete cosine transform.
        - Biomedical: removing 50 Hz mains interference from ECG signals with notch filters.
        - Radar and sonar target detection.

        DSP processors and microcontrollers include multiply–accumulate (MAC) units, circular buffers and fixed-point arithmetic to run these algorithms in real time.`),
    ],
    [
      Q('Discrete-Time Signals and the DFT', 'With fs = 8 kHz and N = 1,024, what is the DFT bin spacing?', ['7.8 Hz', '78 Hz', '1 kHz', '8 Hz'], 0, 'Resolution = fs/N = 8000/1024 ≈ 7.8 Hz.'),
      Q('Discrete-Time Signals and the DFT', 'What is spectral leakage reduced by?', ['Zero padding only', 'Applying a window function', 'Increasing amplitude', 'Removing the DC term'], 1, 'Windows taper the record edges, reducing leakage.'),
      Q('The Fast Fourier Transform', 'What is the computational complexity of the FFT?', ['O(N²)', 'O(N log N)', 'O(N³)', 'O(1)'], 1, 'The FFT needs about (N/2)log₂N multiplications.'),
      Q('The Fast Fourier Transform', 'Which modern communication technique relies on the inverse FFT?', ['AM radio', 'OFDM in Wi-Fi and 4G/5G', 'Morse code', 'Analog FM only'], 1, 'OFDM generates many orthogonal subcarriers with an IFFT.'),
      Q('FIR Filter Design', 'Why are FIR filters always stable?', ['They use feedback', 'They have no feedback, so all poles are at the origin', 'They have infinite length', 'They use analog parts'], 1, 'Without feedback, the output cannot grow without bound.'),
      Q('FIR Filter Design', 'What gives an FIR filter exactly linear phase?', ['Random coefficients', 'Symmetric coefficients', 'Feedback', 'A Chebyshev prototype'], 1, 'Symmetric (or antisymmetric) coefficients produce linear phase.'),
      Q('IIR Filter Design', 'Which analog prototype has a maximally flat passband?', ['Chebyshev', 'Elliptic', 'Butterworth', 'Bessel'], 2, 'Butterworth filters have no passband ripple.'),
      Q('IIR Filter Design', 'Why is pre-warping used with the bilinear transform?', ['To add aliasing', 'To compensate for its non-linear frequency mapping', 'To make the filter FIR', 'To increase order'], 1, 'The bilinear transform warps frequencies, so critical frequencies are pre-warped.'),
      Q('Multirate DSP and Applications', 'What must happen before decimating by M?', ['Insert zeros', 'Low-pass filter to avoid aliasing', 'Amplify the signal', 'Take the FFT'], 1, 'The bandwidth must be limited to fs/(2M) first.'),
      Q('Multirate DSP and Applications', 'Which filter removes 50 Hz mains interference from an ECG?', ['High-pass filter', 'Notch filter', 'All-pass filter', 'Moving average only'], 1, 'A notch filter rejects a narrow band around 50 Hz.'),
    ]),

  course('communication-systems', 'Communication Systems', 'Communication', 'Intermediate', 30,
    'Analog and digital modulation, noise, multiplexing and the fundamentals of information theory.',
    ['modulation', 'am', 'fm', 'noise', 'information theory'],
    [
      M('Elements of Communication', 20, 'Communication system blocks, bandwidth and why modulation is needed.', `
        A communication system carries information from a source to a destination. Its blocks are:
        - an information source and an input transducer, such as a microphone;
        - a transmitter that processes and modulates the signal;
        - a channel, such as a cable, optical fibre or free space, which attenuates the signal and adds noise and distortion;
        - a receiver that amplifies, filters and demodulates;
        - an output transducer, such as a speaker.

        Bandwidth is the range of frequencies a signal occupies or a channel can pass. Speech needs about 300–3,400 Hz for telephone quality; high-fidelity audio needs about 20 Hz–20 kHz.

        Why modulate? Modulation shifts the message onto a high-frequency carrier by varying its amplitude, frequency or phase. It:
        - makes practical antennas possible, since antenna size is about a quarter of the wavelength, which would be kilometres long for audio frequencies;
        - allows many signals to share a medium on different carrier frequencies;
        - can improve resistance to noise;
        - matches the signal to the channel's characteristics.

        The decibel (dB) expresses power ratios: 10 log₁₀(P₂/P₁). A 3 dB gain doubles power, and dBm references power to 1 mW.`),
      M('Amplitude Modulation', 25, 'AM, DSB-SC, SSB and their transmitters and receivers.', `
        In amplitude modulation (AM), the carrier's amplitude follows the message:
        s(t) = Ac[1 + μ·m(t)] cos(2πfct).

        - The modulation index μ is the ratio of message amplitude to carrier amplitude. It must stay at or below 1; overmodulation (μ > 1) distorts the envelope.
        - The spectrum contains the carrier and two sidebands at fc ± fm, so the bandwidth is 2fm.
        - Total power is Pt = Pc(1 + μ²/2). Even at μ = 1 only one third of the power is in the information-carrying sidebands, so standard AM is power-inefficient.
        - Its advantage is a simple receiver: an envelope detector of a diode, capacitor and resistor recovers the message.

        Variants:
        - DSB-SC (double sideband suppressed carrier) saves carrier power but needs coherent detection with a synchronised local carrier.
        - SSB (single sideband) transmits only one sideband, halving the bandwidth and saving power; it is used in amateur and long-distance radio.
        - VSB (vestigial sideband) transmits one sideband and part of the other, used for analog television video.

        The superheterodyne receiver mixes all incoming stations down to a fixed intermediate frequency (IF), 455 kHz for AM broadcast, where most amplification and filtering happen. This gives good selectivity and sensitivity. Image frequency rejection is handled by the RF stage.`),
      M('Angle Modulation', 25, 'Frequency and phase modulation, bandwidth and noise performance.', `
        In angle modulation the carrier's frequency or phase varies with the message while the amplitude stays constant.

        - Frequency modulation (FM): the instantaneous frequency deviates from the carrier in proportion to the message amplitude. The peak frequency deviation is Δf.
        - Phase modulation (PM): the phase changes in proportion to the message. FM and PM are closely related; FM can be produced by phase-modulating with the integral of the message.

        The modulation index for FM is β = Δf/fm.
        - Narrowband FM (β small) occupies about the same bandwidth as AM.
        - Wideband FM theoretically has infinite sidebands described by Bessel functions, but Carson's rule gives the practical bandwidth: B ≈ 2(Δf + fm). Commercial FM broadcasting uses Δf = 75 kHz and fm = 15 kHz, giving about 180 kHz, with 200 kHz channels.

        Advantages of FM over AM:
        - much better noise immunity, since most noise affects amplitude, which a limiter removes;
        - constant transmitted power, allowing efficient non-linear amplifiers;
        - the capture effect, where the stronger of two stations dominates.

        The cost is a much larger bandwidth. Pre-emphasis at the transmitter boosts high audio frequencies and de-emphasis at the receiver reduces them again, improving the signal-to-noise ratio. FM is demodulated with discriminators, ratio detectors or phase-locked loops (PLLs).`),
      M('Noise in Communication Systems', 25, 'Noise sources, SNR, noise figure and noise temperature.', `
        Noise is any unwanted signal that corrupts the message and limits system performance.

        Sources:
        - External noise: atmospheric noise (lightning), cosmic and solar noise and man-made noise from motors, ignition systems and power lines.
        - Internal noise: thermal (Johnson) noise from random electron motion in resistors, with power N = kTB, where k is Boltzmann's constant, T the absolute temperature and B the bandwidth. It is white noise, with a flat spectrum. Shot noise comes from the random arrival of charge carriers in semiconductors, and flicker (1/f) noise dominates at low frequencies.

        Because thermal noise power is proportional to bandwidth, receivers use only as much bandwidth as needed.

        Measures:
        - The signal-to-noise ratio (SNR) is signal power divided by noise power, usually in dB.
        - Noise figure (NF) measures how much a device degrades SNR: F = SNRin/SNRout, and NF = 10 log F. An ideal noiseless amplifier has NF = 0 dB.
        - Equivalent noise temperature Te = (F − 1)·290 K, used for very low-noise systems such as satellite receivers.

        Friis' formula for cascaded stages, F = F₁ + (F₂ − 1)/G₁ + …, shows that the first stage dominates the overall noise figure. That is why a low-noise amplifier (LNA) with high gain is placed right after the antenna.`),
      M('Pulse Modulation and Information Theory', 30, 'PCM, multiplexing, entropy and channel capacity.', `
        Pulse modulation prepares analog signals for digital transmission.

        Pulse code modulation (PCM) has three steps:
        1. Sampling at or above the Nyquist rate.
        2. Quantisation into L levels, which introduces quantisation noise. Each extra bit adds about 6 dB of signal-to-quantisation-noise ratio.
        3. Encoding each level with n = log₂L bits.

        Telephone speech is sampled at 8 kHz with 8 bits per sample, giving 64 kbit/s. Companding (μ-law in North America and Japan, A-law in Europe and India) compresses large amplitudes so quiet speech gets finer quantisation. Delta modulation sends only one bit per sample, indicating whether the signal rose or fell.

        Multiplexing shares one channel:
        - Frequency-division multiplexing (FDM) gives each signal its own frequency band, as in radio broadcasting.
        - Time-division multiplexing (TDM) gives each signal a time slot in turn; the E1 system carries 32 slots at 2.048 Mbit/s.
        - Wavelength-division multiplexing is used in optical fibres.

        Information theory, founded by Claude Shannon, measures information. A message with probability p carries log₂(1/p) bits, and entropy H = Σ p log₂(1/p) is the average information per symbol. Huffman coding approaches entropy by giving short codes to common symbols.

        The Shannon–Hartley theorem gives the maximum error-free capacity of a noisy channel: C = B log₂(1 + SNR).`),
    ],
    [
      Q('Elements of Communication', 'Why is modulation needed for radio transmission of audio?', ['To reduce bandwidth to zero', 'Antennas for audio frequencies would be impractically long', 'Audio cannot be amplified', 'To remove noise completely'], 1, 'Antenna size scales with wavelength; a high carrier makes antennas practical.'),
      Q('Elements of Communication', 'A gain of 3 dB corresponds to roughly…', ['Halving power', 'Doubling power', 'Ten times the power', 'No change'], 1, '10 log₁₀(2) ≈ 3 dB.'),
      Q('Amplitude Modulation', 'What is the bandwidth of an AM signal with message frequency fm?', ['fm', '2fm', '4fm', 'fc'], 1, 'Two sidebands at fc ± fm give 2fm.'),
      Q('Amplitude Modulation', 'What is the standard IF for AM broadcast superheterodyne receivers?', ['10.7 MHz', '455 kHz', '1 MHz', '50 Hz'], 1, 'AM receivers use a 455 kHz intermediate frequency.'),
      Q('Angle Modulation', 'By Carson’s rule, what bandwidth does FM with Δf = 75 kHz and fm = 15 kHz need?', ['90 kHz', '150 kHz', '180 kHz', '30 kHz'], 2, 'B ≈ 2(75 + 15) = 180 kHz.'),
      Q('Angle Modulation', 'Why does FM have better noise immunity than AM?', ['It uses less bandwidth', 'Most noise affects amplitude, which a limiter removes', 'It has no carrier', 'It uses lower frequencies'], 1, 'Information is in frequency, so amplitude noise can be clipped away.'),
      Q('Noise in Communication Systems', 'Thermal noise power is proportional to…', ['Signal power', 'Temperature and bandwidth', 'Carrier frequency', 'Modulation index'], 1, 'N = kTB.'),
      Q('Noise in Communication Systems', 'According to Friis’ formula, which stage dominates a receiver’s noise figure?', ['The last stage', 'The first stage', 'The power supply', 'All equally'], 1, 'Later stages’ noise is divided by the gain of earlier stages.'),
      Q('Pulse Modulation and Information Theory', 'What is the bit rate of standard telephone PCM?', ['8 kbit/s', '64 kbit/s', '128 kbit/s', '1 Mbit/s'], 1, '8,000 samples/s × 8 bits = 64 kbit/s.'),
      Q('Pulse Modulation and Information Theory', 'The Shannon–Hartley theorem gives channel capacity as…', ['C = B × SNR', 'C = B log₂(1 + SNR)', 'C = 2B', 'C = SNR/B'], 1, 'Capacity grows with bandwidth and logarithmically with SNR.'),
    ]),

  course('vlsi-design', 'VLSI Design', 'VLSI', 'Advanced', 34,
    'From CMOS transistors to chips: CMOS logic, fabrication, HDL-based design, timing and verification.',
    ['vlsi', 'cmos', 'verilog', 'asic', 'fpga'],
    [
      M('Introduction to VLSI and the Design Flow', 25, 'Moore’s law, design styles and the ASIC design flow.', `
        Very-large-scale integration (VLSI) places millions to billions of transistors on a single chip. Moore's law, Gordon Moore's 1965 observation, noted that the number of transistors on a chip doubled about every two years. Scaling has slowed as transistors approach atomic dimensions, and the industry now relies on new transistor structures (FinFET and gate-all-around), 3D stacking and chiplets.

        Design styles:
        - Full custom: every transistor is drawn by hand for maximum performance, used for critical blocks such as memory cells.
        - Standard cell (semi-custom) ASIC: designs use a library of pre-designed gates and flip-flops placed and routed automatically. Most chips are built this way.
        - FPGA: reconfigurable hardware with no fabrication cost, ideal for prototypes and low volumes.

        The typical ASIC design flow:
        1. Specification of functionality, performance, power and area.
        2. RTL design in a hardware description language (Verilog, SystemVerilog or VHDL).
        3. Functional verification by simulation.
        4. Logic synthesis into a gate-level netlist using the standard-cell library.
        5. Physical design: floor planning, placement, clock tree synthesis and routing.
        6. Sign-off: static timing analysis, power analysis, design rule checks (DRC) and layout versus schematic (LVS).
        7. Tape-out to the foundry for fabrication, then testing.

        Designs balance PPA: power, performance and area.`),
      M('CMOS Inverter and Logic Gates', 30, 'The CMOS inverter, its characteristics and static CMOS gates.', `
        The CMOS inverter is the basic building block of digital VLSI. A PMOS transistor connects the output to VDD and an NMOS transistor connects it to ground; both gates are driven by the input.
        - Input low: the PMOS is on and the NMOS is off, so the output is high.
        - Input high: the NMOS is on and the PMOS is off, so the output is low.
        - In either steady state there is no path from VDD to ground, so static power is nearly zero.

        The voltage transfer characteristic shows a sharp transition around the switching threshold VM, ideally VDD/2. Because holes are less mobile than electrons, the PMOS is usually made about two to three times wider than the NMOS to balance rise and fall times. Noise margins measure how much noise an input can tolerate.

        Static CMOS gates use a pull-up network of PMOS transistors and a complementary pull-down network of NMOS transistors:
        - In a NAND gate, the NMOS transistors are in series and the PMOS transistors in parallel.
        - In a NOR gate, the NMOS transistors are in parallel and the PMOS transistors in series.
        - Series PMOS transistors are slow, so NAND gates are generally preferred over NOR gates.
        - Static CMOS naturally produces inverting functions; AND needs a NAND followed by an inverter.

        Other styles include transmission gates, which pass signals in both directions and suit multiplexers, and dynamic logic, which is fast but sensitive to charge leakage.`),
      M('Fabrication and Layout', 25, 'How CMOS chips are made and drawn, and design rules.', `
        CMOS chips are fabricated on silicon wafers in clean rooms through hundreds of steps:
        - Oxidation grows silicon dioxide layers.
        - Photolithography transfers patterns from masks to the wafer using light-sensitive photoresist. Advanced nodes use extreme ultraviolet (EUV) light at 13.5 nm.
        - Etching removes material where the resist is open.
        - Ion implantation or diffusion adds dopants to form N and P regions and wells.
        - Deposition adds polysilicon, insulators and metals; chemical–mechanical polishing (CMP) flattens each layer.
        - Metallisation builds up many layers of copper interconnect connected by vias.

        In a typical twin-well process, NMOS transistors sit in a P-well and PMOS transistors in an N-well. The gate is formed where polysilicon (or metal in modern high-k/metal-gate processes) crosses the active area.

        Layout is the geometric drawing of every layer of the chip. Design rules, provided by the foundry, specify minimum widths, spacings and overlaps so the chip can be manufactured reliably. Lambda-based rules express them as multiples of λ, half the minimum feature size, making designs portable between processes.

        Stick diagrams sketch layer topology before detailed layout. Latch-up, a parasitic thyristor path between VDD and ground, is prevented with guard rings and well and substrate contacts. Yield, the fraction of working chips, falls as die area grows, which pushes designs to be compact.`),
      M('Hardware Description Languages', 30, 'Modelling hardware in Verilog for simulation and synthesis.', `
        Hardware description languages (HDLs) describe hardware behaviour and structure. Unlike software, HDL statements describe circuits that operate concurrently.

        A Verilog module defines ports and behaviour:

        module counter (input clk, input rst, output reg [3:0] q);
          always @(posedge clk) begin
            if (rst) q <= 4'd0;
            else     q <= q + 1;
          end
        endmodule

        Modelling styles:
        - Structural: instantiate and connect gates or modules.
        - Dataflow: continuous assignments such as assign y = a & b;, describing combinational logic.
        - Behavioural: always blocks with procedural statements.

        Synthesis rules:
        - In sequential always blocks triggered by a clock edge, use non-blocking assignments (<=), so all registers update together.
        - In combinational always blocks (always @(*)), use blocking assignments (=) and assign every output in every branch; otherwise the tool infers unwanted latches.
        - Delays such as #10 are ignored by synthesis and used only in simulation.
        - Loops must have a fixed number of iterations to be synthesisable.

        Testbenches are non-synthesisable modules that generate stimulus, apply it to the design under test and check outputs, often automatically. SystemVerilog adds constrained-random stimulus, assertions and functional coverage for large verification projects, using methodologies such as UVM.`),
      M('Timing, Power and Testing', 30, 'Static timing analysis, power dissipation and design for test.', `
        Chips must meet timing, power and testability targets.

        Timing: in a synchronous design, data must travel from one flip-flop through combinational logic to the next within one clock period.
        - Setup constraint: T_clk ≥ t_clk-to-q + t_logic + t_setup. The slowest such path is the critical path and sets the maximum frequency.
        - Hold constraint: data must not change too soon after the clock edge; hold violations cannot be fixed by slowing the clock.
        - Clock skew (different arrival times of the clock at different flip-flops) and jitter reduce the timing margin.
        - Static timing analysis (STA) checks every path without simulation vectors. Violations are fixed by pipelining, logic restructuring or resizing gates.

        Power:
        - Dynamic power P = α·C·V²·f, where α is the activity factor. Because power depends on V², lowering the supply voltage is the most effective reduction.
        - Static (leakage) power grows as transistors shrink.
        - Techniques include clock gating (stopping the clock to idle blocks), power gating (switching blocks off), multiple threshold voltages and dynamic voltage and frequency scaling (DVFS).

        Testing finds manufacturing defects, modelled as stuck-at-0 and stuck-at-1 faults. Design for test (DFT) adds scan chains, which link flip-flops into shift registers so test patterns can be loaded and results read out. Automatic test pattern generation (ATPG) creates the patterns, and built-in self-test (BIST) lets memories test themselves.`),
    ],
    [
      Q('Introduction to VLSI and the Design Flow', 'Which step converts RTL code into a gate-level netlist?', ['Placement', 'Logic synthesis', 'Tape-out', 'DRC'], 1, 'Synthesis maps RTL to standard cells.'),
      Q('Introduction to VLSI and the Design Flow', 'What does PPA stand for in chip design?', ['Price, profit, area', 'Power, performance, area', 'Pins, ports, arrays', 'Process, package, assembly'], 1, 'Designs balance power, performance and area.'),
      Q('CMOS Inverter and Logic Gates', 'Why is the PMOS usually made wider than the NMOS in an inverter?', ['PMOS is cheaper', 'Holes are less mobile than electrons', 'To increase leakage', 'NMOS cannot conduct'], 1, 'Wider PMOS compensates for lower hole mobility to balance switching.'),
      Q('CMOS Inverter and Logic Gates', 'In a CMOS NAND gate, how are the NMOS transistors connected?', ['In parallel', 'In series', 'Not used', 'As capacitors'], 1, 'NAND has series NMOS (pull-down) and parallel PMOS (pull-up).'),
      Q('Fabrication and Layout', 'Which step transfers mask patterns onto the wafer?', ['Oxidation', 'Photolithography', 'Ion implantation', 'Packaging'], 1, 'Photolithography patterns photoresist using light through masks.'),
      Q('Fabrication and Layout', 'What do design rules specify?', ['Clock frequency', 'Minimum widths, spacings and overlaps for manufacturable layouts', 'Verilog syntax', 'Package pin count'], 1, 'Foundries define geometric rules that layouts must obey.'),
      Q('Hardware Description Languages', 'Which assignment should be used inside clocked always blocks in Verilog?', ['Blocking (=)', 'Non-blocking (<=)', 'assign', 'force'], 1, 'Non-blocking assignments model registers updating together.'),
      Q('Hardware Description Languages', 'What causes unintended latch inference in combinational always blocks?', ['Using posedge clk', 'Not assigning an output in every branch', 'Using non-blocking assignment', 'Using modules'], 1, 'An unassigned output must hold its value, which implies a latch.'),
      Q('Timing, Power and Testing', 'Dynamic power depends on supply voltage how?', ['Linearly', 'Quadratically (V²)', 'Not at all', 'Inversely'], 1, 'P = αCV²f, so voltage reduction is very effective.'),
      Q('Timing, Power and Testing', 'What do scan chains enable?', ['Faster clocks', 'Loading test patterns into flip-flops and reading results', 'Lower power', 'Wireless communication'], 1, 'Scan chains make internal state controllable and observable for testing.'),
    ]),

  course('embedded-systems', 'Embedded Systems', 'Embedded', 'Intermediate', 30,
    'Design embedded systems: microcontroller architecture, embedded C, peripherals, interrupts and real-time operating systems.',
    ['embedded c', 'microcontroller', 'rtos', 'interrupts', 'arm cortex'],
    [
      M('Embedded System Fundamentals', 20, 'What embedded systems are, their constraints and design trade-offs.', `
        An embedded system is a computer built into a larger device to perform a dedicated function: washing machines, car engine controllers, pacemakers, routers, smart watches and industrial controllers. Over 98% of microprocessors made each year go into embedded systems rather than PCs.

        Characteristics:
        - Dedicated function, often running one program for the device's whole life.
        - Tight constraints on cost, size, power and memory. A device made in millions of units must save every paisa.
        - Real-time requirements: many must respond within strict deadlines. In a hard real-time system, such as an airbag controller, missing a deadline is a failure; in a soft real-time system, such as video streaming, occasional misses only reduce quality.
        - Reliability and long life, often running for years without a reboot or with no user interface.

        Hardware components: a processor (microcontroller, microprocessor, DSP or FPGA), memory (flash for the program, RAM for data), input/output peripherals, sensors and actuators, power supply and communication interfaces.

        A microcontroller (MCU) integrates the CPU, flash, RAM and peripherals on one chip, making it cheap and low-power. A microprocessor needs external memory and is used for complex systems running Linux.

        Development uses cross-compilation (code built on a PC for the target), debugging through JTAG or SWD and testing on development boards before custom hardware.`),
      M('Microcontroller Architecture', 25, 'Harvard and von Neumann, RISC, ARM Cortex-M and memory maps.', `
        Microcontroller architectures differ in how they access memory and instructions:
        - Von Neumann architecture uses one memory and bus for instructions and data, which is simpler but creates a bottleneck.
        - Harvard architecture uses separate memories and buses for instructions and data, so both can be fetched at once. Most microcontrollers, including AVR and PIC, use it; ARM Cortex-M uses a modified Harvard design.

        Instruction sets:
        - RISC (reduced instruction set) processors have simple, fixed-length instructions that mostly execute in one cycle, with load/store access to memory. ARM, AVR and RISC-V are RISC.
        - CISC processors have complex, variable-length instructions, such as the 8051 and x86.

        ARM Cortex-M processors dominate 32-bit microcontrollers: Cortex-M0/M0+ for ultra-low power, M3 and M4 (with DSP and floating-point instructions) for general use and M7 for high performance. They include the Nested Vectored Interrupt Controller (NVIC) and the SysTick timer.

        Peripherals are controlled through memory-mapped registers: each peripheral's configuration and data registers sit at fixed addresses. Writing to a GPIO output register at a particular address changes a pin's voltage.

        Clock systems use internal RC oscillators or external crystals with phase-locked loops to set the CPU frequency, and low-power modes switch off clocks to unused parts.`),
      M('Embedded C Programming', 30, 'Bit manipulation, volatile, memory and coding for constrained systems.', `
        C is the main language of embedded systems because it is efficient, portable and gives direct access to memory and hardware.

        Bit manipulation controls individual register bits:
        - Set a bit: REG |= (1 << 5);
        - Clear a bit: REG &= ~(1 << 5);
        - Toggle a bit: REG ^= (1 << 5);
        - Test a bit: if (REG & (1 << 5)) …

        Important keywords:
        - volatile tells the compiler that a variable can change outside the normal program flow, for example a hardware register or a variable changed in an interrupt. Without it, the compiler may optimise away reads and the program will miss changes.
        - const places fixed data, such as look-up tables, in flash instead of scarce RAM.
        - static keeps a local variable's value between calls or limits a global's visibility to one file.

        Use fixed-width types from stdint.h (uint8_t, int16_t, uint32_t) so sizes are predictable on every platform.

        Memory is scarce, so avoid dynamic allocation (malloc and free), which can fragment the heap and fail unpredictably; prefer static allocation. Keep stack usage small and avoid deep recursion. Floating-point maths is slow on MCUs without an FPU, so fixed-point arithmetic is often used.

        Coding standards such as MISRA C restrict risky language features in safety-critical systems, such as cars. A watchdog timer resets the system if software hangs.`),
      M('Peripherals and Interrupts', 30, 'GPIO, timers, ADCs, serial interfaces and interrupt handling.', `
        Microcontrollers interact with the world through peripherals.

        - GPIO pins are configured as inputs (with optional pull-up or pull-down resistors) or outputs. Mechanical buttons bounce, producing several transitions, so they are debounced in software or hardware.
        - Timers count clock pulses to measure time, generate delays, capture input events and produce PWM signals for motor speed or LED brightness.
        - ADCs convert analog voltages to numbers; DACs do the reverse.
        - Serial interfaces: UART (asynchronous, two wires, agreed baud rate such as 9600 or 115200), SPI (synchronous, fast, full duplex, with a chip-select per device) and I2C (two wires, many devices with 7-bit addresses). CAN is a robust bus used in vehicles.
        - DMA (direct memory access) moves data between peripherals and memory without the CPU.

        Polling repeatedly checks a peripheral, wasting CPU time. Interrupts let hardware signal the CPU when an event occurs:
        1. The CPU finishes the current instruction and saves its context.
        2. It looks up the interrupt service routine (ISR) in the vector table and runs it.
        3. It restores context and resumes the main program.

        ISRs should be short: set a flag or copy data and let the main loop do the heavy work. Shared variables must be volatile and protected from races. Interrupt priorities and nesting decide which events are handled first, and interrupt latency is a key real-time measure.`),
      M('Real-Time Operating Systems', 30, 'Tasks, scheduling, synchronisation and RTOS pitfalls.', `
        Simple embedded programs use a super loop: an infinite loop calling each function in turn, with interrupts for urgent events. As systems grow, a real-time operating system (RTOS) such as FreeRTOS, Zephyr or ThreadX makes them easier to structure.

        An RTOS provides:
        - Tasks (threads), each with its own stack and priority, in states such as running, ready, blocked and suspended.
        - A deterministic scheduler. Most RTOSs use preemptive priority scheduling: the highest-priority ready task always runs, interrupting lower ones. Equal priorities may share time by round robin.
        - Inter-task communication: queues pass data between tasks, semaphores signal events, mutexes protect shared resources and event groups combine conditions.
        - Software timers and memory management.

        The key property is determinism, meaning predictable worst-case timing, not raw speed. Rate monotonic scheduling assigns higher priorities to tasks with shorter periods.

        Pitfalls:
        - Race conditions when tasks share data without protection.
        - Deadlock when tasks wait for each other's resources forever. Avoid it by always taking resources in the same order.
        - Priority inversion: a high-priority task waits for a mutex held by a low-priority task, which is preempted by a medium-priority task. This famously caused resets on the Mars Pathfinder lander in 1997. Priority inheritance temporarily raises the holder's priority to fix it.
        - Stack overflow in tasks with too little stack.`),
    ],
    [
      Q('Embedded System Fundamentals', 'An airbag controller that must respond within a strict deadline is a…', ['Soft real-time system', 'Hard real-time system', 'Batch system', 'Desktop system'], 1, 'Missing the deadline is a failure, which defines hard real time.'),
      Q('Embedded System Fundamentals', 'What does a microcontroller integrate that a microprocessor usually does not?', ['A CPU', 'Memory and peripherals on the same chip', 'An operating system', 'A display'], 1, 'MCUs combine CPU, flash, RAM and peripherals in one chip.'),
      Q('Microcontroller Architecture', 'What is the key feature of Harvard architecture?', ['One shared memory', 'Separate instruction and data memories and buses', 'No registers', 'Only 8-bit data'], 1, 'Separate paths allow instruction and data access at the same time.'),
      Q('Microcontroller Architecture', 'How are peripherals controlled in ARM Cortex-M MCUs?', ['Through special I/O instructions only', 'Through memory-mapped registers at fixed addresses', 'By a separate CPU', 'Through the network'], 1, 'Peripheral registers appear at fixed memory addresses.'),
      Q('Embedded C Programming', 'Which statement clears bit 3 of REG?', ['REG |= (1 << 3);', 'REG &= ~(1 << 3);', 'REG ^= (1 << 3);', 'REG = 3;'], 1, 'AND with the inverted mask clears just that bit.'),
      Q('Embedded C Programming', 'Why must a variable changed in an ISR be declared volatile?', ['To save memory', 'So the compiler always re-reads it instead of optimising reads away', 'To make it constant', 'To store it in flash'], 1, 'volatile prevents the compiler caching a value that can change unexpectedly.'),
      Q('Peripherals and Interrupts', 'Which serial bus uses two wires and device addresses?', ['UART', 'SPI', 'I2C', 'USB 3'], 2, 'I2C uses SDA and SCL lines and addresses devices.'),
      Q('Peripherals and Interrupts', 'What is good practice for interrupt service routines?', ['Do heavy processing inside', 'Keep them short and defer work to the main loop', 'Disable all interrupts forever', 'Use printf heavily'], 1, 'Short ISRs keep interrupt latency low for other events.'),
      Q('Real-Time Operating Systems', 'What is priority inversion?', ['Tasks running in reverse order', 'A high-priority task waiting on a resource held by a low-priority task that is preempted', 'Interrupts disabled', 'A stack overflow'], 1, 'It caused the Mars Pathfinder resets; priority inheritance solves it.'),
      Q('Real-Time Operating Systems', 'Which RTOS object safely passes data between tasks?', ['A global variable', 'A queue', 'A watchdog', 'A GPIO pin'], 1, 'Queues copy data between tasks with built-in synchronisation.'),
    ]),

  course('microprocessors-and-microcontrollers', 'Microprocessors & Microcontrollers', 'Microprocessors', 'Intermediate', 30,
    'The 8085 and 8086 microprocessors, the 8051 microcontroller, assembly programming and interfacing.',
    ['8085', '8086', '8051', 'assembly', 'interfacing'],
    [
      M('8085 Microprocessor Architecture', 25, 'Registers, buses, flags and pins of the 8-bit 8085.', `
        The Intel 8085 is a classic 8-bit microprocessor still used to teach computer architecture.

        Key features:
        - 8-bit data bus and 16-bit address bus, so it can address 2¹⁶ = 64 KB of memory.
        - The lower address byte and data share pins AD0–AD7 (multiplexed), separated with the ALE (address latch enable) signal and an external latch.
        - Single +5 V supply and a clock of about 3 MHz.

        Registers:
        - The accumulator (A) holds one operand and the result of arithmetic and logic operations.
        - Six general-purpose 8-bit registers B, C, D, E, H and L, usable as pairs BC, DE and HL; HL often acts as a memory pointer.
        - The program counter (PC) holds the address of the next instruction, and the stack pointer (SP) points to the top of the stack in memory.

        The flag register records results: Sign (S), Zero (Z), Auxiliary carry (AC, used for BCD), Parity (P) and Carry (CY). Conditional jumps such as JZ and JC test them.

        Instructions run as machine cycles (opcode fetch, memory read, memory write, I/O read and I/O write), each of several clock T-states.

        The 8085 has five hardware interrupts: TRAP (non-maskable, highest priority), RST 7.5, RST 6.5, RST 5.5 and INTR. It also has serial lines SID and SOD.`),
      M('8085 Assembly Language Programming', 30, 'Instruction groups, addressing modes and example programs.', `
        Assembly language uses mnemonics that map one-to-one to machine instructions.

        Instruction groups:
        - Data transfer: MOV B, C; MVI A, 32H (load immediate); LDA 2050H; STA 2051H; LXI H, 2000H (load a register pair).
        - Arithmetic: ADD B, ADI 05H, SUB, INR, DCR, DAD (16-bit add to HL) and DAA (decimal adjust for BCD).
        - Logical: ANA, ORA, XRA, CMP (compare, setting flags without changing A), RLC and RRC (rotate).
        - Branching: JMP, conditional jumps (JZ, JNZ, JC, JNC), CALL and RET for subroutines.
        - Machine control: HLT, NOP, EI and DI.

        Addressing modes: immediate (MVI A, 05H), register (MOV A, B), direct (LDA 2050H), register indirect (MOV A, M uses the address in HL) and implied (CMA).

        Example: adding two numbers stored at 2050H and 2051H and storing the result at 2052H:

        LDA 2050H    ; A ← first number
        MOV B, A
        LDA 2051H    ; A ← second number
        ADD B        ; A ← A + B, flags updated
        STA 2052H    ; store the sum
        HLT

        Loops use a counter register with DCR and JNZ. Subroutines use the stack: CALL pushes the return address and RET pops it, and PUSH and POP save register pairs. Delay loops are calculated by counting T-states.`),
      M('8086 Microprocessor', 25, 'The 16-bit 8086: BIU, EU, segmentation and addressing.', `
        The Intel 8086 (1978) is a 16-bit processor whose architecture began the x86 family used in PCs today.

        Features:
        - 16-bit data bus and 20-bit address bus, addressing 2²⁰ = 1 MB of memory.
        - Two functional units working in parallel:
          - The bus interface unit (BIU) fetches instructions into a 6-byte instruction queue and handles memory and I/O.
          - The execution unit (EU) decodes and executes instructions from the queue.
          This overlap, called pipelining, speeds execution.

        Registers:
        - General-purpose AX (accumulator), BX (base), CX (count, used by loops and string instructions) and DX (data, used for I/O and multiplication), each divisible into high and low bytes such as AH and AL.
        - Pointer and index registers SP, BP, SI and DI.
        - Segment registers CS (code), DS (data), SS (stack) and ES (extra).
        - The instruction pointer IP and a flag register with nine flags, including the direction, interrupt and trap flags.

        Segmentation: memory is divided into 64 KB segments. The 20-bit physical address = segment × 16 + offset. For CS = 2000H and IP = 0050H, the physical address is 20050H.

        The 8086 supports addressing modes such as immediate, register, direct, register indirect, based, indexed and based-indexed with displacement. It can run in minimum mode (single processor) or maximum mode (with a coprocessor such as the 8087).`),
      M('8051 Microcontroller', 30, 'Architecture, memory, ports, timers, serial port and interrupts.', `
        The Intel 8051 is an 8-bit microcontroller with an architecture still built into many low-cost chips.

        On-chip resources of the original 8051:
        - 4 KB of on-chip ROM for the program and 128 bytes of RAM.
        - Four 8-bit I/O ports, P0 to P3 (32 pins). P0 needs external pull-up resistors and also acts as the multiplexed address/data bus for external memory.
        - Two 16-bit timers/counters, T0 and T1.
        - A full-duplex serial port (UART).
        - Five interrupt sources: two external (INT0, INT1), two timer and one serial.

        Internal RAM organisation:
        - 00H–1FH: four register banks of R0–R7, selected by bits in the PSW.
        - 20H–2FH: bit-addressable area (128 bits).
        - 30H–7FH: general-purpose scratch pad.
        - 80H–FFH: special function registers (SFRs) such as A, B, PSW, SP, DPTR, TMOD, TCON, SCON and IE.

        Timers are configured with TMOD in modes 0 to 3; mode 2 (8-bit auto-reload) is used to generate baud rates. With an 11.0592 MHz crystal, standard baud rates such as 9600 divide exactly. Each machine cycle takes 12 clock periods in the classic 8051.

        Interrupts are enabled through the IE register and prioritised with the IP register. The 8051 is programmed in assembly or in C with compilers such as Keil C51.`),
      M('Interfacing and Peripheral Chips', 25, 'Memory and I/O interfacing, 8255, 8253/8254, 8259 and devices.', `
        Interfacing connects processors to memory and peripheral devices.

        Memory interfacing uses address decoding: higher address lines feed a decoder (such as the 74LS138) that generates chip-select signals so each memory chip responds only to its own address range. Full decoding gives every location a unique address; partial decoding is cheaper but creates duplicate (fold-back) addresses.

        I/O can be:
        - I/O-mapped, using separate IN and OUT instructions and a separate address space (8085 and 8086);
        - memory-mapped, treating devices as memory locations, so all memory instructions can be used.

        Programmable peripheral chips:
        - 8255 PPI: three 8-bit ports (A, B, C) configured by a control word. Mode 0 is simple I/O, mode 1 is handshake I/O and mode 2 is bidirectional.
        - 8253/8254 programmable interval timer: three 16-bit counters with six modes for delays, square waves and event counting.
        - 8259 programmable interrupt controller: manages eight interrupt sources, cascadable to 64, with priority handling.
        - 8237 DMA controller and 8251 USART for serial communication.

        Typical interfacing applications include seven-segment displays (with multiplexing to save pins), 16×2 character LCDs (command and data registers), matrix keyboards (scanning rows and reading columns), ADC0804/0808 analog-to-digital converters, DAC0808 converters and stepper motors driven through driver ICs such as the ULN2003 with step sequences.`),
    ],
    [
      Q('8085 Microprocessor Architecture', 'How much memory can the 8085 address?', ['16 KB', '64 KB', '1 MB', '4 GB'], 1, 'A 16-bit address bus addresses 2¹⁶ = 64 KB.'),
      Q('8085 Microprocessor Architecture', 'Which 8085 interrupt is non-maskable with the highest priority?', ['INTR', 'RST 5.5', 'TRAP', 'RST 7.5'], 2, 'TRAP cannot be disabled and has the highest priority.'),
      Q('8085 Assembly Language Programming', 'Which addressing mode does MOV A, M use?', ['Immediate', 'Direct', 'Register indirect', 'Implied'], 2, 'M refers to the memory location whose address is in HL.'),
      Q('8085 Assembly Language Programming', 'What does the CMP instruction do?', ['Copies a register', 'Compares with A and sets flags without changing A', 'Complements A', 'Calls a subroutine'], 1, 'CMP subtracts internally to set flags but leaves A unchanged.'),
      Q('8086 Microprocessor', 'With CS = 3000H and IP = 0100H, what is the physical address?', ['3100H', '30100H', '31000H', '0400H'], 1, 'Physical address = 3000H × 10H + 0100H = 30100H.'),
      Q('8086 Microprocessor', 'What does the 8086’s 6-byte instruction queue enable?', ['More registers', 'Prefetching instructions while executing (pipelining)', 'Floating-point maths', 'Larger memory'], 1, 'The BIU fetches ahead while the EU executes.'),
      Q('8051 Microcontroller', 'How much on-chip RAM does the original 8051 have?', ['64 bytes', '128 bytes', '4 KB', '64 KB'], 1, 'The 8051 has 128 bytes of internal RAM (the 8052 has 256).'),
      Q('8051 Microcontroller', 'Why is an 11.0592 MHz crystal common with the 8051?', ['It is cheapest', 'It divides exactly into standard serial baud rates', 'It is the maximum speed', 'It saves power'], 1, 'It gives exact baud rates such as 9600.'),
      Q('Interfacing and Peripheral Chips', 'Which chip is a programmable interrupt controller?', ['8255', '8253', '8259', '8251'], 2, 'The 8259 manages and prioritises up to eight interrupts.'),
      Q('Interfacing and Peripheral Chips', 'What is the main drawback of partial address decoding?', ['It is expensive', 'Memory locations appear at multiple (fold-back) addresses', 'It needs no decoder', 'It is too fast'], 1, 'Ignoring some address lines makes devices respond to several ranges.'),
    ]),

  course('antennas-and-wave-propagation', 'Antennas & Wave Propagation', 'Electromagnetics', 'Advanced', 28,
    'Electromagnetic waves, antenna parameters, common antenna types, arrays and how radio waves propagate.',
    ['antenna', 'electromagnetic waves', 'propagation', 'dipole', 'arrays'],
    [
      M('Electromagnetic Waves', 25, 'Maxwell’s equations, plane waves, polarisation and transmission lines.', `
        Radio communication depends on electromagnetic (EM) waves, which Maxwell's equations describe. A changing electric field creates a magnetic field and a changing magnetic field creates an electric field, so the two sustain each other and travel through space.

        Properties of a plane wave in free space:
        - It travels at the speed of light, c = 3 × 10⁸ m/s, and wavelength λ = c/f. A 1 GHz wave has a wavelength of 30 cm.
        - The electric and magnetic fields are perpendicular to each other and to the direction of travel (a transverse electromagnetic, TEM, wave).
        - The intrinsic impedance of free space, the ratio E/H, is about 377 Ω (120π).
        - The Poynting vector gives the power flow per unit area.

        Polarisation is the orientation of the electric field:
        - Linear (vertical or horizontal);
        - circular, where the field rotates, useful for satellites because it is unaffected by orientation and the Faraday rotation of the ionosphere;
        - elliptical, the general case.
        A mismatch between transmitting and receiving polarisations causes polarisation loss.

        Transmission lines such as coaxial cables carry signals to antennas. Their characteristic impedance (commonly 50 Ω or 75 Ω) should match the load; mismatches reflect power, measured by the reflection coefficient and the voltage standing wave ratio (VSWR). A VSWR of 1 is a perfect match.`),
      M('Antenna Parameters', 30, 'Radiation pattern, directivity, gain, beamwidth, impedance and bandwidth.', `
        An antenna converts guided electrical signals into radiated EM waves and back. By reciprocity, its properties are the same for transmitting and receiving.

        Key parameters:
        - Radiation pattern: how radiated power varies with direction, plotted in E-plane and H-plane cuts. It has a main lobe, side lobes and a back lobe.
        - Half-power beamwidth (HPBW): the angle between the points where power falls to half (−3 dB) of the maximum.
        - Directivity: how strongly the antenna concentrates power in its best direction compared with an isotropic antenna, which radiates equally everywhere.
        - Gain = efficiency × directivity, expressed in dBi (relative to isotropic) or dBd (relative to a dipole; 0 dBd = 2.15 dBi).
        - Radiation efficiency: radiated power divided by input power, reduced by ohmic losses.
        - Input impedance must match the feed line for maximum power transfer.
        - Bandwidth: the range of frequencies over which the antenna performs acceptably, often defined by VSWR below 2.
        - Front-to-back ratio, polarisation and effective aperture (Ae = Gλ²/4π).

        Radiation resistance is a fictitious resistance that would dissipate the same power the antenna radiates.

        The region around an antenna is divided into the reactive near field, the radiating near field and the far field (Fraunhofer region), beyond about 2D²/λ, where the pattern is measured. Links are calculated with the Friis transmission equation, which relates received power to transmitted power, both gains, wavelength and distance.`),
      M('Common Antenna Types', 30, 'Dipoles, monopoles, loops, Yagi, horn, parabolic, patch and helical antennas.', `
        Different applications need different antennas.

        - Half-wave dipole: two quarter-wave conductors fed at the centre, with an input impedance of about 73 Ω, a gain of 2.15 dBi and a doughnut-shaped pattern. It is the reference antenna.
        - Quarter-wave monopole: half a dipole above a ground plane, with about 36.5 Ω input impedance. Used in car radios and mobile base stations.
        - Folded dipole: impedance about 292 Ω, four times a dipole, often used as the driven element of Yagi antennas.
        - Loop antennas: small loops are used in AM receivers and direction finding.
        - Yagi–Uda: a driven element with a reflector behind and directors in front, giving directional gain. It is the classic rooftop TV antenna.
        - Log-periodic: very wide bandwidth with fairly constant gain.
        - Horn antennas: flared waveguides with high gain and good matching, used as feeds and in measurements.
        - Parabolic reflector (dish): focuses waves to a feed at the focal point, giving very high gain and narrow beams; gain grows with the dish diameter squared. Used for satellite TV and radio astronomy.
        - Microstrip patch: a flat metal patch on a dielectric substrate. It is thin, cheap and easy to integrate on circuit boards, so it is used in phones, GPS and Wi-Fi, but has narrow bandwidth.
        - Helical antennas in axial mode give circular polarisation for satellite links.`),
      M('Antenna Arrays', 25, 'Combining elements to shape and steer beams.', `
        Individual antennas often lack the gain or directivity needed, so several elements are combined into an array. The total field is the element pattern multiplied by the array factor, the principle of pattern multiplication.

        In a uniform linear array, identical elements are equally spaced (often λ/2 apart) with equal amplitudes and a progressive phase shift between them.
        - Broadside array: all elements in phase; the maximum radiation is perpendicular to the array axis.
        - End-fire array: a progressive phase shift equal to the spacing in electrical degrees directs the maximum along the axis.
        - Adding elements narrows the main beam and increases directivity.

        Spacing matters. Spacing above about one wavelength produces grating lobes, unwanted extra main beams.

        Amplitude tapering, such as binomial or Dolph–Chebyshev distributions, reduces side lobes at the cost of a wider main beam. The binomial array has no side lobes but a broad beam.

        Phased arrays steer the beam electronically by changing the phase of each element, with no moving parts. They are used in radar, satellite internet user terminals and 5G base stations.

        Smart antennas and beamforming adapt the pattern to point beams at users and nulls at interferers. MIMO (multiple-input multiple-output) uses multiple antennas at both ends to send several data streams at once, multiplying capacity in Wi-Fi and 4G/5G.`),
      M('Radio Wave Propagation', 30, 'Ground waves, sky waves, space waves and path loss.', `
        Radio waves travel from transmitter to receiver in different ways depending on frequency.

        - Ground (surface) waves follow the Earth's curvature at low frequencies (below about 2 MHz) and are used for AM medium-wave broadcasting and navigation. Attenuation increases with frequency and over dry ground, and is lowest over sea water.
        - Sky waves (3–30 MHz, HF) reflect from the ionosphere, letting signals travel thousands of kilometres by one or more hops. The ionosphere's D, E and F layers vary with time of day, season and the solar cycle. Key terms: critical frequency (the highest frequency reflected at vertical incidence), maximum usable frequency (MUF = fc / cos θ, the secant law) and skip distance (the zone with no sky-wave signal).
        - Space (line-of-sight) waves above about 30 MHz travel directly, with possible ground reflection. Range is limited by the horizon: d ≈ 4.12(√h₁ + √h₂) km with heights in metres, including atmospheric refraction (the 4/3 Earth model). This applies to FM, TV, mobile and microwave links.
        - Tropospheric scatter and ducting can extend VHF and UHF ranges.
        - Satellite links pass through the whole atmosphere.

        Free-space path loss rises with the square of distance and frequency: FSPL(dB) = 20 log d + 20 log f + 32.44 (d in km, f in MHz).

        Real channels also suffer multipath fading from reflections, shadowing from buildings and hills, and rain attenuation above about 10 GHz. Fresnel zones must be kept clear for microwave links.`),
    ],
    [
      Q('Electromagnetic Waves', 'What is the intrinsic impedance of free space?', ['50 Ω', '75 Ω', 'About 377 Ω', '1 kΩ'], 2, 'η₀ = 120π ≈ 377 Ω.'),
      Q('Electromagnetic Waves', 'What VSWR indicates a perfect match?', ['0', '1', '2', 'Infinity'], 1, 'VSWR = 1 means no reflected power.'),
      Q('Antenna Parameters', 'How is antenna gain related to directivity?', ['Gain = directivity × efficiency', 'Gain = directivity + bandwidth', 'They are unrelated', 'Gain = 1/directivity'], 0, 'Gain includes losses through radiation efficiency.'),
      Q('Antenna Parameters', 'What is the half-power beamwidth?', ['The full pattern width', 'The angle between −3 dB points of the main lobe', 'The back lobe angle', 'The bandwidth in Hz'], 1, 'HPBW spans directions where power is at least half the maximum.'),
      Q('Common Antenna Types', 'What is the input impedance of a half-wave dipole?', ['36.5 Ω', 'About 73 Ω', '292 Ω', '377 Ω'], 1, 'A resonant half-wave dipole has about 73 Ω.'),
      Q('Common Antenna Types', 'Which antenna is flat, cheap and common inside phones and GPS units?', ['Parabolic dish', 'Microstrip patch', 'Rhombic', 'Yagi–Uda'], 1, 'Patch antennas are printed on circuit boards.'),
      Q('Antenna Arrays', 'What does a phased array change to steer its beam electronically?', ['Element length', 'The phase of each element', 'The frequency only', 'Physical direction'], 1, 'Progressive phase shifts point the main beam without moving parts.'),
      Q('Antenna Arrays', 'What problem appears when array element spacing is too large?', ['No radiation', 'Grating lobes', 'Lower frequency', 'Perfect matching'], 1, 'Spacing beyond about λ creates extra main beams.'),
      Q('Radio Wave Propagation', 'Which propagation mode uses ionospheric reflection for long-distance HF communication?', ['Ground wave', 'Sky wave', 'Space wave', 'Ducting only'], 1, 'Sky waves reflect from ionospheric layers.'),
      Q('Radio Wave Propagation', 'How does free-space path loss change if distance doubles?', ['Halves', 'Increases by about 6 dB', 'Stays the same', 'Increases by 20 dB'], 1, '20 log(2) ≈ 6 dB.'),
    ]),

  course('wireless-and-5g-communication', 'Wireless & 5G Communication', 'Wireless', 'Advanced', 28,
    'Cellular concepts, multiple access, digital modulation, OFDM and MIMO, and the evolution from 2G to 5G.',
    ['5g', 'lte', 'cellular', 'ofdm', 'mimo'],
    [
      M('Cellular Concepts', 25, 'Cells, frequency reuse, handoff and capacity.', `
        Cellular networks serve millions of mobile users with limited spectrum by dividing an area into cells, each served by a base station.

        Frequency reuse lets distant cells use the same frequencies. Cells are grouped into clusters of N cells, and each cluster uses the full set of channels. The reuse distance D relates to the cell radius R by D/R = √(3N). Smaller clusters give more capacity but more co-channel interference; typical values are N = 4, 7 or 12. Modern systems such as LTE and 5G can reuse all frequencies in every cell (reuse factor 1) and manage interference by other means.

        Capacity can be increased by:
        - cell splitting into smaller cells in busy areas;
        - sectoring, using directional antennas to divide each cell into three 120° sectors;
        - small cells (micro, pico and femto cells) for dense urban areas and indoors.

        Handoff (handover) transfers a call to a new cell when a user moves. In a hard handoff the connection breaks before the new one is made ("break before make"); in a soft handoff (used in CDMA) the mobile connects to several base stations at once ("make before break").

        Traffic engineering uses the Erlang (one channel continuously occupied) and the Erlang B formula to plan how many channels give an acceptable blocking probability (the grade of service), such as 2% of calls blocked at the busy hour.`),
      M('Multiple Access and Digital Modulation', 30, 'FDMA, TDMA, CDMA, OFDMA and modulation schemes.', `
        Multiple access techniques let many users share spectrum:
        - FDMA gives each user a separate frequency channel (1G analog).
        - TDMA gives each user time slots on a shared carrier; GSM combines FDMA with 8 TDMA slots per 200 kHz carrier.
        - CDMA lets users share the same frequency and time with unique spreading codes (3G). Power control is essential to avoid the near–far problem.
        - OFDMA assigns different groups of OFDM subcarriers to different users (4G LTE and 5G).

        Digital modulation maps bits onto carrier changes:
        - ASK, FSK and PSK change amplitude, frequency or phase. BPSK sends 1 bit per symbol and is very robust; QPSK sends 2 bits per symbol with the same bandwidth.
        - QAM changes both amplitude and phase. 16-QAM carries 4 bits per symbol, 64-QAM 6 bits and 256-QAM 8 bits. Higher orders give more throughput but need a better signal-to-noise ratio, because constellation points are closer together.
        - GMSK, used in GSM, is a constant-envelope scheme for power-efficient amplifiers.

        Adaptive modulation and coding (AMC) chooses the scheme for current channel conditions: 256-QAM near the base station, QPSK at the cell edge.

        Performance is measured by bit error rate (BER) against Eb/N0 and by spectral efficiency in bit/s/Hz. Error-correcting codes such as turbo codes (4G), LDPC and polar codes (5G) approach the Shannon limit.`),
      M('OFDM and MIMO', 30, 'The core physical-layer technologies of 4G and 5G.', `
        Wireless channels suffer multipath: copies of the signal arrive at different delays. At high data rates, symbols are short, so delayed copies smear into neighbouring symbols (inter-symbol interference).

        Orthogonal frequency-division multiplexing (OFDM) solves this by splitting a high-rate stream into many low-rate streams on closely spaced orthogonal subcarriers. Each subcarrier's symbols are long, so multipath has little effect.
        - Subcarriers overlap in frequency but are orthogonal, so they do not interfere; the spacing equals 1/symbol duration. LTE uses 15 kHz spacing.
        - The transmitter uses an inverse FFT and the receiver an FFT, which makes implementation efficient.
        - A cyclic prefix, a copy of the end of each symbol placed at its start, absorbs multipath delays.
        - Equalisation becomes a simple one-tap multiplication per subcarrier.
        - Drawbacks: a high peak-to-average power ratio (PAPR) and sensitivity to frequency offset. LTE's uplink uses SC-FDMA for lower PAPR.

        MIMO (multiple-input multiple-output) uses several antennas at each end:
        - Spatial multiplexing sends independent streams on the same frequency, multiplying capacity by up to min(Nt, Nr).
        - Spatial diversity sends the same data over different paths to resist fading.
        - Beamforming focuses energy towards the user.

        Massive MIMO in 5G base stations uses 64 or more antenna elements to serve many users simultaneously with narrow beams (multi-user MIMO).`),
      M('Evolution from 2G to 4G', 25, 'GSM, UMTS and LTE architectures and capabilities.', `
        Each mobile generation brought new services.

        - 1G (1980s): analog voice using FDMA, with no encryption.
        - 2G (1990s), mainly GSM: digital voice, SMS and better security with SIM cards. GSM uses 200 kHz carriers with TDMA. The network has the base station subsystem (BTS and BSC) and the core network with the MSC and the HLR and VLR databases. GPRS and EDGE (2.5G) added packet data at tens to hundreds of kbit/s.
        - 3G (2000s), UMTS using WCDMA with 5 MHz carriers: mobile internet and video calls. HSPA raised speeds to several Mbit/s.
        - 4G LTE (2010s): an all-IP network, with voice carried as VoLTE. It uses OFDMA on the downlink, SC-FDMA on the uplink and flexible bandwidths from 1.4 to 20 MHz. Carrier aggregation and MIMO pushed LTE-Advanced to hundreds of Mbit/s or more.

        The LTE architecture, the Evolved Packet System, is flat:
        - The radio access network has only eNodeBs (base stations), which connect directly to the core.
        - The Evolved Packet Core (EPC) contains the MME (mobility management entity, handling signalling and mobility), the S-GW (serving gateway) and the P-GW (packet data network gateway to the internet), with the HSS subscriber database.

        India's rapid 4G expansion from 2016 made mobile data among the cheapest in the world, driving huge growth in mobile internet use.`),
      M('5G Technology and Applications', 30, '5G use cases, spectrum, architecture and what comes next.', `
        5G (3GPP Release 15 onwards, with New Radio, NR) targets three families of use cases:
        - eMBB (enhanced mobile broadband): multi-gigabit peak speeds for video and AR/VR.
        - URLLC (ultra-reliable low-latency communication): latency down to about 1 ms with very high reliability, for industrial automation, remote surgery and vehicle communication.
        - mMTC (massive machine-type communication): up to about a million IoT devices per square kilometre.

        Spectrum:
        - Low band (below 1 GHz) for wide coverage.
        - Mid band (1–6 GHz, especially 3.3–3.8 GHz, used for most 5G in India) balancing coverage and capacity.
        - mmWave (24 GHz and above) giving huge bandwidth but short range and poor penetration, needing dense small cells and beamforming.

        Key technologies:
        - Flexible numerology: subcarrier spacings of 15 × 2ⁿ kHz (15, 30, 60, 120 kHz) for different bands and latencies, and mini-slots for low latency.
        - Massive MIMO and beam management.
        - LDPC codes for data and polar codes for control.
        - A cloud-native service-based core (5GC) with functions such as AMF, SMF and UPF.
        - Network slicing creates multiple virtual networks on shared infrastructure, each tuned for a use case.
        - Edge computing places servers close to users for low latency.
        - Non-standalone (NSA) 5G uses an LTE core; standalone (SA) uses the 5G core.

        Research on 6G explores terahertz frequencies, integrated sensing and communication and AI-native networks, expected around 2030.`),
    ],
    [
      Q('Cellular Concepts', 'For cluster size N = 7, what is the reuse ratio D/R?', ['√7', '√21', '7', '21'], 1, 'D/R = √(3N) = √21 ≈ 4.58.'),
      Q('Cellular Concepts', 'What is a soft handoff?', ['Break before make', 'Make before break, connected to several base stations at once', 'Dropping the call', 'Switching operators'], 1, 'CDMA soft handoff keeps multiple links during transition.'),
      Q('Multiple Access and Digital Modulation', 'How many bits per symbol does 64-QAM carry?', ['4', '6', '8', '64'], 1, 'log₂64 = 6 bits per symbol.'),
      Q('Multiple Access and Digital Modulation', 'Which multiple access technique do LTE and 5G use on the downlink?', ['FDMA', 'TDMA', 'CDMA', 'OFDMA'], 3, 'OFDMA assigns subcarrier groups to users.'),
      Q('OFDM and MIMO', 'What is the purpose of the cyclic prefix in OFDM?', ['Encrypt data', 'Absorb multipath delay and prevent inter-symbol interference', 'Increase PAPR', 'Add more subcarriers'], 1, 'The guard copy lets delayed echoes settle within the prefix.'),
      Q('OFDM and MIMO', 'What does MIMO spatial multiplexing achieve?', ['Lower power only', 'Multiple independent streams on the same frequency, multiplying capacity', 'Longer wavelengths', 'Analog transmission'], 1, 'Independent streams use spatial paths for more throughput.'),
      Q('Evolution from 2G to 4G', 'What is the carrier bandwidth of a GSM channel?', ['25 kHz', '200 kHz', '5 MHz', '20 MHz'], 1, 'GSM carriers are 200 kHz, each with 8 time slots.'),
      Q('Evolution from 2G to 4G', 'In LTE, which core element handles signalling and mobility?', ['P-GW', 'MME', 'eNodeB', 'HLR'], 1, 'The MME manages mobility and session signalling.'),
      Q('5G Technology and Applications', 'Which 5G use case targets around 1 ms latency with high reliability?', ['eMBB', 'URLLC', 'mMTC', 'SMS'], 1, 'URLLC supports critical low-latency services.'),
      Q('5G Technology and Applications', 'What does network slicing provide?', ['Faster phones', 'Multiple virtual networks on shared infrastructure for different needs', 'Longer cell range', 'Cheaper SIM cards'], 1, 'Each slice is tuned for a use case like IoT or low latency.'),
    ]),
]);
