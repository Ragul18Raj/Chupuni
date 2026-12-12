import { course, department, M, Q } from '../helpers.js';

export default department('EEE', [
  course('electrical-circuit-analysis', 'Electrical Circuit Analysis', 'Circuits', 'Beginner', 28,
    'Analyse DC and AC circuits with Ohm’s and Kirchhoff’s laws, network theorems, phasors, transients and resonance.',
    ['circuits', 'kirchhoff', 'thevenin', 'phasors', 'transients'],
    [
      M('Basic Laws and Circuit Elements', 20, 'Voltage, current, power, Ohm’s law and Kirchhoff’s laws.', `
        Electric circuits are described by a few quantities: charge (coulombs), current (the rate of charge flow, in amperes), voltage (energy per unit charge, in volts) and power (P = VI, in watts).

        Passive elements:
        - Resistors obey Ohm's law, V = IR, and dissipate power P = I²R = V²/R.
        - Inductors store energy in a magnetic field: v = L di/dt. They oppose sudden changes in current, and energy stored is ½LI².
        - Capacitors store energy in an electric field: i = C dv/dt. They oppose sudden changes in voltage, and energy stored is ½CV².

        Active elements are independent voltage and current sources and dependent (controlled) sources, such as a transistor's model.

        Kirchhoff's laws:
        - Kirchhoff's current law (KCL): the algebraic sum of currents entering a node is zero, from conservation of charge.
        - Kirchhoff's voltage law (KVL): the algebraic sum of voltages around any closed loop is zero, from conservation of energy.

        Combinations: resistors in series add (R = R₁ + R₂); in parallel, 1/R = 1/R₁ + 1/R₂. The voltage divider rule gives V₁ = V·R₁/(R₁ + R₂) and the current divider gives I₁ = I·R₂/(R₁ + R₂). Inductors combine like resistors and capacitors the other way round. Star–delta transformations simplify networks that are neither series nor parallel.`),
      M('Network Analysis Methods', 25, 'Nodal and mesh analysis and source transformation.', `
        Systematic methods solve circuits of any size.

        Nodal analysis applies KCL at each node:
        1. Choose a reference (ground) node.
        2. Assign voltages to the other nodes.
        3. Write KCL at each non-reference node, expressing currents through elements with Ohm's law in terms of node voltages.
        4. Solve the simultaneous equations.
        A circuit with n nodes gives n − 1 equations. A voltage source between two non-reference nodes forms a supernode, where KCL is applied to the combined region and the source adds a constraint equation.

        Mesh analysis applies KVL around each mesh (a loop containing no other loops) of a planar circuit:
        1. Assign a clockwise mesh current to each mesh.
        2. Write KVL for each mesh; an element shared by two meshes carries the difference of their currents.
        3. Solve for the mesh currents.
        A current source shared by two meshes creates a supermesh.

        Choose nodal analysis when the circuit has fewer nodes than meshes, or many current sources; choose mesh analysis when it has fewer meshes or many voltage sources.

        Source transformation converts a voltage source V in series with R into a current source V/R in parallel with the same R, and back, which often simplifies circuits before analysis. Matrix methods and circuit simulators such as SPICE automate these techniques for large networks.`),
      M('Network Theorems', 25, 'Superposition, Thevenin, Norton and maximum power transfer.', `
        Network theorems simplify the analysis of linear circuits.

        Superposition: in a linear circuit with several independent sources, any voltage or current is the sum of the contributions of each source acting alone. To turn off other sources, replace voltage sources with short circuits and current sources with open circuits. Superposition does not apply directly to power, which is non-linear in current.

        Thevenin's theorem: any linear two-terminal network can be replaced by a voltage source VTh in series with a resistance RTh.
        - VTh is the open-circuit voltage at the terminals.
        - RTh is the resistance seen from the terminals with independent sources turned off; with dependent sources, apply a test source and compute V/I.

        Norton's theorem: the same network can be replaced by a current source IN in parallel with RN, where IN is the short-circuit current and RN = RTh. The two are related by VTh = IN·RTh.

        These theorems are useful when a load changes, because the rest of the circuit is reduced once.

        Maximum power transfer: a load receives maximum power when RL = RTh, and the maximum power is VTh²/(4RTh). The efficiency at this point is only 50%, so it is used in communication and signal circuits, not in power systems, where high efficiency matters more. For AC circuits, maximum power transfer needs the load impedance to be the complex conjugate of the source impedance.

        Other theorems include reciprocity, substitution, Millman's and Tellegen's.`),
      M('AC Circuits and Phasors', 30, 'Sinusoids, phasors, impedance and AC power.', `
        Most electrical power is supplied as sinusoidal alternating current, at 50 Hz in India.

        A sinusoid v(t) = Vm sin(ωt + φ) has amplitude Vm, angular frequency ω = 2πf and phase φ. The RMS value, Vm/√2, gives the same heating as a DC value; India's 230 V supply is an RMS value with a peak of about 325 V.

        Phasors represent sinusoids as complex numbers with magnitude and angle, turning differential equations into algebra.

        Impedance Z = V/I generalises resistance:
        - Resistor: Z = R, with voltage and current in phase.
        - Inductor: Z = jωL, with current lagging voltage by 90°.
        - Capacitor: Z = 1/(jωC), with current leading voltage by 90°.
        Impedances combine in series and parallel like resistances, and all DC methods (nodal, mesh, theorems) apply using complex numbers.

        AC power:
        - Real (active) power P = VI cos φ, in watts, does useful work.
        - Reactive power Q = VI sin φ, in volt-amperes reactive (VAR), shuttles energy between source and reactive elements.
        - Apparent power S = VI, in volt-amperes (VA), with S² = P² + Q² (the power triangle).
        - The power factor is cos φ. A low power factor draws more current for the same real power, increasing losses, so utilities penalise it. Capacitor banks correct the lagging power factor of inductive loads such as motors.`),
      M('Transients and Resonance', 30, 'RL, RC and RLC transient responses, and series and parallel resonance.', `
        When a circuit is switched, currents and voltages move from one steady state to another through a transient response.

        First-order circuits:
        - In an RC circuit, the capacitor voltage charges as v(t) = V(1 − e^(−t/τ)) with time constant τ = RC.
        - In an RL circuit, the inductor current rises with τ = L/R.
        - After one time constant the response reaches about 63% of its final change, and after five it is considered complete (over 99%).
        - Initial conditions: capacitor voltage and inductor current cannot change instantaneously.

        Second-order RLC circuits are described by a damping ratio ζ:
        - Overdamped (ζ > 1): slow return without oscillation.
        - Critically damped (ζ = 1): the fastest return without overshoot.
        - Underdamped (ζ < 1): oscillation that decays, with overshoot.
        Laplace transforms make transient analysis systematic.

        Resonance occurs in RLC circuits when inductive and capacitive reactances cancel, at f₀ = 1/(2π√LC).
        - In a series RLC circuit at resonance, impedance is minimum (just R), current is maximum and the voltage across L or C can be many times the supply voltage.
        - In a parallel circuit at resonance, impedance is maximum and the line current is minimum.
        - The quality factor Q = f₀/bandwidth measures sharpness. High-Q circuits are very selective, which is how radios tune to one station.`),
    ],
    [
      Q('Basic Laws and Circuit Elements', 'Kirchhoff’s current law follows from conservation of…', ['Energy', 'Charge', 'Momentum', 'Power'], 1, 'Charge cannot accumulate at a node.'),
      Q('Basic Laws and Circuit Elements', 'What is the equivalent of 6 Ω and 3 Ω in parallel?', ['9 Ω', '2 Ω', '4.5 Ω', '18 Ω'], 1, '(6 × 3)/(6 + 3) = 2 Ω.'),
      Q('Network Analysis Methods', 'A circuit with 5 nodes needs how many nodal equations?', ['5', '4', '3', '10'], 1, 'n − 1 = 4 independent node equations.'),
      Q('Network Analysis Methods', 'A current source shared between two meshes creates a…', ['Supernode', 'Supermesh', 'Short circuit', 'Bridge'], 1, 'Mesh analysis handles shared current sources with a supermesh.'),
      Q('Network Theorems', 'When finding RTh, how are independent voltage sources treated?', ['Opened', 'Shorted', 'Doubled', 'Left unchanged'], 1, 'Turned-off voltage sources become short circuits.'),
      Q('Network Theorems', 'What is the efficiency at maximum power transfer?', ['100%', '75%', '50%', '25%'], 2, 'Equal source and load resistance share the power equally.'),
      Q('AC Circuits and Phasors', 'In a pure inductor, the current…', ['Leads the voltage by 90°', 'Lags the voltage by 90°', 'Is in phase', 'Is zero'], 1, 'Inductor current lags voltage by 90°.'),
      Q('AC Circuits and Phasors', 'What is the peak value of a 230 V RMS supply?', ['230 V', 'About 163 V', 'About 325 V', '460 V'], 2, 'Peak = 230 × √2 ≈ 325 V.'),
      Q('Transients and Resonance', 'What is the time constant of an RC circuit with R = 10 kΩ and C = 100 µF?', ['0.1 s', '1 s', '10 s', '1 ms'], 1, 'τ = RC = 10⁴ × 10⁻⁴ = 1 s.'),
      Q('Transients and Resonance', 'At series resonance, the circuit impedance is…', ['Maximum', 'Minimum and equal to R', 'Infinite', 'Purely capacitive'], 1, 'Reactances cancel, leaving only R.'),
    ]),

  course('electrical-machines', 'Electrical Machines', 'Machines', 'Intermediate', 32,
    'Transformers, DC machines, induction motors and synchronous machines: principles, performance and applications.',
    ['transformer', 'dc motor', 'induction motor', 'alternator', 'machines'],
    [
      M('Magnetic Circuits and Transformers', 30, 'Magnetic circuits, transformer principle, equivalent circuit and efficiency.', `
        Electrical machines convert energy using magnetic fields.

        Magnetic circuits are analysed like electric ones: magnetomotive force (MMF = NI) drives flux Φ through reluctance (S = l/µA), so MMF = Φ·S. Ferromagnetic cores have high permeability but saturate and suffer hysteresis and eddy-current losses. Laminating the core with thin insulated sheets reduces eddy currents.

        A transformer transfers AC power between circuits through mutual induction, without moving parts. An alternating primary current creates alternating flux in the core, which induces an EMF in the secondary: E = 4.44 f N Φm.
        - Voltage ratio: V₁/V₂ = N₁/N₂, and for an ideal transformer, I₁/I₂ = N₂/N₁.
        - Transformers work only on AC; DC creates constant flux and induces no voltage.

        The equivalent circuit includes winding resistances and leakage reactances in series and a magnetising branch (core loss resistance and magnetising reactance) in parallel.
        - The open-circuit test, at rated voltage with the secondary open, measures core (iron) loss.
        - The short-circuit test, at reduced voltage with the secondary shorted, measures copper loss at rated current.

        Efficiency is maximum when copper loss equals core loss, and large transformers exceed 98%. Voltage regulation is the change in secondary voltage from no load to full load. Three-phase transformers use star or delta connections, and autotransformers save copper when the voltage ratio is close to 1.`),
      M('DC Machines', 30, 'Construction, EMF and torque equations, types and speed control.', `
        DC machines convert between DC electrical energy and mechanical energy. The same machine can work as a generator or a motor.

        Construction: field poles on the stator produce the magnetic field; the rotating armature carries conductors; the commutator and brushes reverse the connections so that the external current or torque stays unidirectional.

        Key equations:
        - Generated EMF: E = PΦNZ/(60A), where P is poles, Φ flux per pole, N speed in rpm, Z conductors and A parallel paths. So E is proportional to ΦN.
        - In a motor, the back EMF Eb = V − IaRa opposes the supply and limits current.
        - Torque T ∝ ΦIa.
        - Speed N ∝ (V − IaRa)/Φ.

        Types by field connection:
        - Separately excited and shunt: nearly constant speed, used for lathes and fans.
        - Series: very high starting torque with speed falling as load rises; used for traction and cranes. It must never be started without load, because the speed would become dangerously high.
        - Compound: combines shunt and series characteristics.

        Starting: at standstill there is no back EMF, so a starter adds resistance to limit the huge inrush current.

        Speed control: armature voltage control varies speed below rated speed; field weakening raises it above. Losses include copper, iron, brush and mechanical losses. Today power electronic drives control DC motors, though AC motors with drives have replaced many of them.`),
      M('Three-Phase Induction Motors', 30, 'Rotating field, slip, torque–speed characteristic and starting.', `
        The three-phase induction motor is the workhorse of industry: rugged, cheap and needing little maintenance.

        Principle: three-phase currents in the stator windings create a magnetic field rotating at synchronous speed Ns = 120f/P (1,500 rpm for a 4-pole motor at 50 Hz). The field induces currents in the rotor conductors, and these currents interact with the field to produce torque. The rotor must turn slower than the field; if it ran at synchronous speed there would be no relative motion and no induced current.

        Slip s = (Ns − N)/Ns. It is about 2–5% at full load. The rotor current frequency is s·f.

        Rotor types:
        - Squirrel cage: bars shorted by end rings. Simple and robust, used in most applications.
        - Slip ring (wound rotor): windings brought out through slip rings, allowing external resistance for high starting torque and control.

        The torque–slip curve rises to a maximum (breakdown or pull-out) torque and falls; maximum torque does not depend on rotor resistance, but the slip at which it occurs does. Torque is proportional to the square of the supply voltage.

        Starting draws five to seven times full-load current, so large motors use star–delta starters (reducing starting current to one third), autotransformer starters, soft starters or variable frequency drives (VFDs). VFDs control speed by varying frequency while keeping V/f constant, saving much energy in fans and pumps.`),
      M('Synchronous Machines', 30, 'Alternators, synchronous motors, synchronisation and power factor control.', `
        Synchronous machines run at exactly synchronous speed, Ns = 120f/P.

        Alternators (synchronous generators) produce almost all the world's AC power.
        - A DC-excited rotor creates the field and the three-phase armature winding is on the stator, which makes it easier to insulate high voltages and carry large currents.
        - Steam turbines drive two- or four-pole cylindrical (non-salient) rotors at 3,000 or 1,500 rpm; hydro turbines drive salient-pole rotors with many poles at low speeds.
        - EMF per phase E = 4.44 f Φ N Kp Kd, with pitch and distribution factors.
        - Voltage regulation is calculated by the EMF (synchronous impedance), MMF or ZPF methods.

        Synchronising an alternator to the grid requires equal voltage, frequency, phase sequence and phase angle, checked with synchroscopes or lamps. Once connected to a large (infinite) bus, its frequency is fixed. Mechanical input then sets the real power and field excitation sets the reactive power.

        Synchronous motors run at constant speed regardless of load but are not self-starting; they start with damper windings as induction motors or with a VFD.

        The V-curve shows armature current against field current. An under-excited motor draws lagging current, and an over-excited motor draws leading current. An over-excited synchronous motor running without load is a synchronous condenser, used to correct power factor and support voltage.

        If load exceeds the pull-out torque, the machine loses synchronism, which protection must detect.`),
      M('Special Machines and Single-Phase Motors', 25, 'Single-phase induction motors, steppers, BLDC, PMSM and universal motors.', `
        Many everyday appliances use smaller and special-purpose motors.

        Single-phase induction motors are not self-starting, because a single-phase winding creates a pulsating field rather than a rotating one (double revolving field theory). Starting methods create a second phase-shifted field:
        - Split-phase motors use an auxiliary winding with higher resistance.
        - Capacitor-start motors add a capacitor in the auxiliary winding for high starting torque, as in compressors and pumps.
        - Capacitor-run and permanent split capacitor motors keep the capacitor connected, as in ceiling fans.
        - Shaded-pole motors use copper rings for a weak rotating field, in small fans.
        A centrifugal switch often disconnects the starting winding at about 75% of speed.

        The universal motor is a series motor that works on AC or DC, with high speed and starting torque, used in mixers, drills and vacuum cleaners.

        Stepper motors move in precise steps (for example 1.8° per step, 200 steps per revolution) in response to pulses, allowing open-loop position control in 3D printers and CNC machines.

        Brushless DC (BLDC) motors use permanent-magnet rotors and electronic commutation with Hall sensors. They are efficient, quiet and long-lasting, and are replacing older motors in fans, drones and electric vehicles. BLDC ceiling fans use far less power than traditional induction fans.

        Permanent magnet synchronous motors (PMSM) with field-oriented control power most electric vehicles, and switched reluctance motors avoid magnets entirely.`),
    ],
    [
      Q('Magnetic Circuits and Transformers', 'A transformer has 500 primary turns and 50 secondary turns. With 230 V primary, the secondary voltage is…', ['2,300 V', '23 V', '46 V', '230 V'], 1, 'V₂ = V₁ × N₂/N₁ = 230 × 50/500 = 23 V.'),
      Q('Magnetic Circuits and Transformers', 'When is transformer efficiency maximum?', ['At no load', 'When copper loss equals core loss', 'At short circuit', 'When core loss is zero'], 1, 'Maximum efficiency occurs where variable and fixed losses are equal.'),
      Q('DC Machines', 'Why must a DC series motor never be started without load?', ['It will not turn', 'Its speed can become dangerously high', 'It draws no current', 'It reverses direction'], 1, 'With little load, field flux falls and speed rises excessively.'),
      Q('DC Machines', 'In a DC motor, back EMF…', ['Aids the supply voltage', 'Opposes the supply and limits armature current', 'Is zero when running', 'Equals the supply'], 1, 'Eb = V − IaRa opposes the applied voltage.'),
      Q('Three-Phase Induction Motors', 'What is the synchronous speed of a 4-pole motor at 50 Hz?', ['3,000 rpm', '1,500 rpm', '1,000 rpm', '750 rpm'], 1, 'Ns = 120 × 50/4 = 1,500 rpm.'),
      Q('Three-Phase Induction Motors', 'A 1,500 rpm synchronous-speed motor runs at 1,440 rpm. What is the slip?', ['2%', '4%', '6%', '40%'], 1, 's = (1500 − 1440)/1500 = 0.04.'),
      Q('Synchronous Machines', 'Which condition is NOT required to synchronise an alternator with the grid?', ['Equal voltage', 'Equal frequency', 'Same phase sequence', 'Equal number of poles'], 3, 'Pole numbers can differ; voltage, frequency, sequence and phase must match.'),
      Q('Synchronous Machines', 'An over-excited synchronous motor draws current that is…', ['Lagging', 'Leading', 'Zero', 'DC'], 1, 'Over-excitation makes it supply reactive power, drawing leading current.'),
      Q('Special Machines and Single-Phase Motors', 'Why is a single-phase induction motor not self-starting?', ['It has no rotor', 'A single winding produces a pulsating, not rotating, field', 'It needs DC', 'Its slip is zero'], 1, 'Starting windings create the phase shift needed for a rotating field.'),
      Q('Special Machines and Single-Phase Motors', 'A stepper motor with 1.8° steps has how many steps per revolution?', ['100', '180', '200', '360'], 2, '360/1.8 = 200 steps.'),
    ]),

  course('power-systems', 'Power Systems', 'Power Systems', 'Advanced', 34,
    'Generation, transmission and distribution of electrical power, load flow, faults, protection and stability.',
    ['power systems', 'transmission', 'load flow', 'fault analysis', 'protection'],
    [
      M('Structure of Power Systems', 25, 'Generation, transmission, distribution and the Indian grid.', `
        A power system generates, transmits and distributes electricity to consumers, balancing supply and demand every second.

        Generation: thermal (coal, gas), hydro, nuclear and renewable sources (solar, wind). In India, coal still supplies the largest share of energy, while solar and wind capacity are growing fastest. Generators typically produce 11–25 kV.

        Transmission: step-up transformers raise the voltage to 220 kV, 400 kV, 765 kV or higher. Power loss is I²R, and for the same power, higher voltage means lower current, so losses fall with the square of the voltage. High-voltage DC (HVDC) links carry bulk power over very long distances, such as the ±800 kV links in India, and connect asynchronous grids.

        Sub-transmission and distribution: substations step down to 66 kV and 33 kV, then to 11 kV distribution feeders, and distribution transformers supply consumers at 415 V three-phase or 230 V single-phase.

        India operates one of the world's largest synchronous grids, "One Nation, One Grid", at 50 Hz, with all five regional grids interconnected since 2013. Grid India (formerly POSOCO) runs national and regional load despatch centres.

        Per-unit (p.u.) systems express quantities as fractions of base values. This simplifies calculations involving transformers, because per-unit impedances are the same on both sides.`),
      M('Transmission Line Parameters and Performance', 30, 'Resistance, inductance, capacitance, line models, regulation and efficiency.', `
        A transmission line has four parameters distributed along its length: series resistance and inductance, and shunt capacitance and conductance (usually negligible).

        - Resistance increases with temperature and with the skin effect in AC, which pushes current to the conductor surface.
        - Inductance depends on conductor spacing and radius. Transposition (rotating phase positions along the route) balances the phases.
        - Capacitance exists between conductors and to ground.
        - Bundled conductors (several sub-conductors per phase) reduce inductance and corona loss at extra-high voltages. ACSR (aluminium conductor steel reinforced) is the common conductor.

        Line models by length:
        - Short lines (below about 80 km): only series impedance.
        - Medium lines (80–250 km): nominal-π or nominal-T models with lumped capacitance.
        - Long lines: distributed parameters with hyperbolic equations, described by ABCD constants.

        Performance measures: voltage regulation and transmission efficiency.

        The Ferranti effect: on a long, lightly loaded line, the receiving-end voltage rises above the sending-end voltage because of line capacitance. Shunt reactors absorb this excess reactive power.

        Surge impedance loading (SIL) is the load at which the line's reactive power generation and absorption balance, giving a flat voltage profile. Corona, the ionisation of air around high-voltage conductors, causes power loss, noise and radio interference, and is reduced by larger or bundled conductors.`),
      M('Load Flow Analysis', 30, 'Bus types, the bus admittance matrix and iterative solution methods.', `
        Load flow (power flow) analysis finds the steady-state voltage magnitude and angle at every bus of a network, and from them the real and reactive power flows and losses. It is used daily in system operation and for planning expansions.

        Each bus has four quantities: real power P, reactive power Q, voltage magnitude |V| and angle δ. Two are specified and two are found:
        - Slack (swing) bus: |V| and δ are specified (δ = 0 as the reference). It supplies the difference between generation and load plus losses.
        - PV (generator) bus: P and |V| are specified, and Q and δ are found.
        - PQ (load) bus: P and Q are specified, and |V| and δ are found. Most buses are PQ buses.

        The bus admittance matrix Ybus relates injected currents to bus voltages, I = YbusV. It is sparse, since each bus connects to few others, and is formed directly from line admittances.

        The power flow equations are non-linear, so they are solved iteratively:
        - Gauss–Seidel: simple and needs little memory, but converges slowly and needs many iterations for large systems.
        - Newton–Raphson: uses the Jacobian matrix and converges quadratically in a few iterations, the industry standard.
        - Fast decoupled load flow: exploits the weak coupling between P–δ and Q–|V| for speed.
        - DC load flow: a linear approximation for quick studies.

        Results show overloaded lines, low voltages and losses, guiding decisions such as adding capacitors or new lines.`),
      M('Fault Analysis and Protection', 30, 'Symmetrical and unsymmetrical faults, relays and circuit breakers.', `
        Faults are abnormal conditions, usually short circuits caused by lightning, insulation failure, trees or birds. They produce very high currents that can damage equipment and threaten stability.

        Fault types:
        - Symmetrical three-phase faults are the most severe but rare (about 5%).
        - Unsymmetrical faults: single line-to-ground (about 70–80%, the most common), line-to-line, and double line-to-ground.

        Symmetrical components, developed by Fortescue, resolve unbalanced three-phase quantities into positive, negative and zero sequence components. Each fault type connects the sequence networks in a particular way; a single line-to-ground fault connects all three in series. Fault calculations set the ratings of circuit breakers.

        Protection detects and isolates faults quickly and selectively, removing only the faulty part.
        - Relays sense abnormal conditions: overcurrent relays (with inverse time characteristics), distance relays for transmission lines (measuring impedance to the fault, with zones), differential relays for transformers and generators (comparing current in and out) and directional relays.
        - Current and voltage transformers (CTs and PTs) scale quantities down for relays.
        - Circuit breakers interrupt fault currents; the arc is quenched with oil, air, vacuum (medium voltage) or SF₆ gas (high voltage).
        - Fuses and MCBs protect low-voltage circuits, and lightning arresters divert surges.

        Primary protection acts first, and backup protection acts if it fails. Modern numerical relays combine many functions with communication.`),
      M('Stability and Power System Control', 25, 'Rotor angle stability, the swing equation and frequency and voltage control.', `
        Power system stability is the ability to remain in synchronism and return to steady operation after a disturbance.

        Types:
        - Steady-state stability: small, gradual changes in load.
        - Transient stability: large disturbances such as faults or the loss of a large generator.
        - Voltage stability: the ability to maintain acceptable voltages; voltage collapse caused major blackouts.

        The swing equation describes a generator rotor's motion: M d²δ/dt² = Pm − Pe, where Pm is mechanical input and Pe = (EV/X) sin δ is electrical output. Maximum power transfer occurs at δ = 90°.

        The equal-area criterion determines transient stability for a single machine connected to an infinite bus: the system is stable if the accelerating area during the fault is less than or equal to the available decelerating area after it. Faster fault clearing, with high-speed breakers and auto-reclosing, improves stability. The critical clearing time is the longest fault duration that keeps the system stable.

        Frequency control: frequency falls when load exceeds generation. Governors give primary response; automatic generation control (AGC) restores frequency and scheduled interchanges. India's grid frequency band is tightly regulated around 50 Hz.

        Voltage control manages reactive power using generator excitation (AVR), tap-changing transformers, capacitor banks, reactors and FACTS devices such as SVCs and STATCOMs.

        SCADA and energy management systems monitor and control the grid in real time, and phasor measurement units (PMUs) give synchronised, high-speed measurements.`),
    ],
    [
      Q('Structure of Power Systems', 'Why is power transmitted at high voltage?', ['It is safer', 'Lower current reduces I²R losses', 'Generators produce high voltage', 'It increases frequency'], 1, 'For the same power, higher voltage means lower current and losses.'),
      Q('Structure of Power Systems', 'What is the standard grid frequency in India?', ['50 Hz', '60 Hz', '400 Hz', '25 Hz'], 0, 'India’s grid operates at 50 Hz.'),
      Q('Transmission Line Parameters and Performance', 'What is the Ferranti effect?', ['Voltage drop at full load', 'Receiving-end voltage exceeding sending-end voltage on a lightly loaded long line', 'Corona loss', 'Skin effect'], 1, 'Line capacitance causes a voltage rise at light load.'),
      Q('Transmission Line Parameters and Performance', 'Why are bundled conductors used on EHV lines?', ['To increase resistance', 'To reduce inductance and corona loss', 'To reduce weight to zero', 'To lower voltage'], 1, 'Bundling increases effective radius, reducing corona and reactance.'),
      Q('Load Flow Analysis', 'At a PV bus, which quantities are specified?', ['P and Q', 'P and |V|', '|V| and δ', 'Q and δ'], 1, 'Generator buses specify real power and voltage magnitude.'),
      Q('Load Flow Analysis', 'Which load flow method converges quadratically in few iterations?', ['Gauss–Seidel', 'Newton–Raphson', 'Trial and error', 'Bisection'], 1, 'Newton–Raphson uses the Jacobian for rapid convergence.'),
      Q('Fault Analysis and Protection', 'Which fault type is the most common?', ['Three-phase', 'Single line-to-ground', 'Line-to-line', 'Open conductor in all phases'], 1, 'About 70–80% of faults are single line-to-ground.'),
      Q('Fault Analysis and Protection', 'Which relay compares the current entering and leaving a transformer?', ['Overcurrent relay', 'Distance relay', 'Differential relay', 'Buchholz relay only'], 2, 'Differential relays operate on the difference between in and out currents.'),
      Q('Stability and Power System Control', 'The equal-area criterion is used to assess…', ['Load flow', 'Transient stability', 'Corona loss', 'Harmonics'], 1, 'It compares accelerating and decelerating areas after a disturbance.'),
      Q('Stability and Power System Control', 'What happens to grid frequency when load exceeds generation?', ['It rises', 'It falls', 'It stays constant', 'It becomes DC'], 1, 'Generators slow down as they supply the extra energy from rotating inertia.'),
    ]),

  course('power-electronics', 'Power Electronics', 'Power Electronics', 'Advanced', 32,
    'Power semiconductor devices, rectifiers, DC–DC converters, inverters and their applications in drives and renewables.',
    ['power electronics', 'thyristor', 'converter', 'inverter', 'pwm'],
    [
      M('Power Semiconductor Devices', 25, 'Diodes, thyristors, MOSFETs, IGBTs and wide-bandgap devices.', `
        Power electronics converts and controls electrical power efficiently using semiconductor switches. Switches dissipate little power because they are either fully on (low voltage) or fully off (low current), so converters can exceed 95% efficiency.

        Devices:
        - Power diodes are uncontrolled; they conduct when forward biased. Fast-recovery and Schottky diodes suit high-frequency circuits.
        - The thyristor (SCR) has four layers (PNPN) and three terminals. A gate pulse turns it on when forward biased; it then stays on until current falls below the holding current. It cannot be turned off by the gate, but handles very high power, as in HVDC.
        - GTOs can be turned off by a negative gate current. TRIACs conduct in both directions and are used in fan regulators and light dimmers.
        - Power MOSFETs are voltage-controlled and switch very fast (hundreds of kHz), ideal for low-voltage, high-frequency converters such as phone chargers.
        - IGBTs combine MOSFET gate control with bipolar conduction, handling medium to high power at moderate frequencies. They dominate motor drives, inverters and EV traction.
        - Wide-bandgap devices made of silicon carbide (SiC) and gallium nitride (GaN) switch faster with lower losses at higher temperatures, enabling compact fast chargers and efficient EV inverters.

        Gate drivers, snubber circuits (to limit dv/dt and di/dt), heat sinks and protection are essential for reliable operation.`),
      M('Rectifiers (AC–DC Converters)', 30, 'Uncontrolled and controlled rectifiers and their performance.', `
        Rectifiers convert AC to DC.

        Uncontrolled diode rectifiers:
        - A single-phase full-wave bridge gives an average output of Vdc = 2Vm/π ≈ 0.637Vm.
        - A three-phase six-pulse bridge gives Vdc = 3√3Vm/(2π) ≈ 1.35 VL (line voltage), with far less ripple (six pulses per cycle).
        - A capacitor filter smooths the output, but draws current in short peaks, causing harmonics and poor power factor.

        Phase-controlled thyristor rectifiers vary the output by delaying the firing angle α:
        - For a single-phase fully controlled bridge with continuous current, Vdc = (2Vm/π) cos α.
        - For α between 0° and 90° the converter rectifies (positive output); for α between 90° and 180° with an inductive load and a DC source, the average voltage is negative and power flows back to the AC supply, called inversion. This is used in regenerative braking and HVDC.
        - Half-controlled (semi-converter) bridges use thyristors and diodes and cannot invert.
        - Freewheeling diodes provide a path for inductive load current.

        Performance measures: ripple factor, form factor, transformer utilisation factor, displacement factor and total harmonic distortion (THD). Rectifiers inject harmonics into the supply, so standards such as IEEE 519 limit them. Active front-end PWM rectifiers and power factor correction (PFC) circuits draw nearly sinusoidal current at unity power factor.`),
      M('DC–DC Converters', 30, 'Buck, boost and buck–boost converters and switched-mode power supplies.', `
        DC–DC converters change one DC voltage to another efficiently by switching rapidly and filtering with inductors and capacitors. The duty cycle D is the fraction of each period the switch is on.

        Basic non-isolated converters in continuous conduction mode:
        - Buck (step-down): Vo = D·Vin. Used in point-of-load supplies for processors and in battery chargers.
        - Boost (step-up): Vo = Vin/(1 − D). Used in solar MPPT stages and LED drivers.
        - Buck–boost: Vo = −D·Vin/(1 − D), with inverted polarity; it can step up or down. Ćuk and SEPIC converters give similar ranges with other advantages.

        Inductor current ripple falls as switching frequency or inductance rises. If the inductor current falls to zero during each cycle, the converter enters discontinuous conduction mode, where the equations change.

        Isolated converters include a high-frequency transformer, for safety and for large voltage ratios:
        - The flyback converter is used in phone chargers and small adapters.
        - Forward, push–pull, half-bridge and full-bridge converters serve higher power levels.

        Switched-mode power supplies (SMPS) are far smaller and more efficient than linear supplies, because the transformer operates at tens or hundreds of kHz instead of 50 Hz. Closed-loop control adjusts the duty cycle to hold the output voltage constant despite load and input changes. Soft-switching techniques (zero-voltage or zero-current switching) reduce switching losses at high frequencies.`),
      M('Inverters (DC–AC Converters)', 30, 'Voltage-source inverters, PWM techniques and multilevel inverters.', `
        Inverters convert DC to AC of controllable voltage and frequency. They power motor drives, UPS systems, solar systems and EVs.

        Voltage-source inverters (VSIs):
        - A single-phase half-bridge uses two switches and a split DC supply; a full-bridge (H-bridge) uses four switches.
        - A three-phase bridge uses six switches (three legs).
        - Switches in one leg must never conduct together, or the DC supply is short-circuited (shoot-through); a dead time between switching prevents this.
        - Antiparallel diodes provide paths for reactive load current.

        A simple square-wave output contains strong low-order harmonics. Pulse-width modulation (PWM) shapes the output:
        - Sinusoidal PWM compares a sinusoidal reference with a high-frequency triangular carrier. The modulation index (reference amplitude divided by carrier amplitude) controls the fundamental voltage, and the reference frequency sets the output frequency.
        - Harmonics are pushed up to around the switching frequency, where they are easily filtered by the load inductance or an LC filter.
        - Space vector PWM uses the DC bus about 15% better and is standard in digital drives.

        Multilevel inverters (diode-clamped, flying capacitor and cascaded H-bridge) synthesise a staircase from several DC levels, giving better waveforms and lower device voltage stresses for medium-voltage drives and grid applications.

        Current-source inverters and resonant inverters (for induction heating) serve special applications.`),
      M('Applications of Power Electronics', 25, 'Motor drives, renewables, EVs, UPS and power quality.', `
        Power electronics is at the centre of the energy transition.

        Motor drives:
        - Variable frequency drives control induction motor speed with V/f control or vector control. A fan or pump running at 80% speed needs only about half the power (cube law), giving large energy savings.
        - DC motor drives use controlled rectifiers or choppers.
        - BLDC and PMSM motors are driven by inverters with field-oriented control.

        Renewable energy:
        - Solar systems use a DC–DC stage for maximum power point tracking (MPPT) and an inverter to feed the grid; microinverters and string inverters are common designs.
        - Wind turbines use back-to-back converters so the generator can run at variable speed.
        - Grid-tied inverters must synchronise with the grid using a phase-locked loop, meet harmonic limits and disconnect during grid failure (anti-islanding).

        Electric vehicles use a traction inverter, an on-board charger, a DC–DC converter for the 12 V system and a battery management system. Fast DC chargers deliver tens to hundreds of kilowatts.

        Other applications include UPS systems, which keep computers running during outages, induction cooktops, LED drivers, HVDC transmission and FACTS devices such as STATCOMs for reactive power control.

        Power quality concerns include harmonics, voltage sags and flicker. Active power filters inject compensating currents, and good design meets electromagnetic compatibility (EMC) standards.`),
    ],
    [
      Q('Power Semiconductor Devices', 'How is a conducting SCR normally turned off?', ['By a positive gate pulse', 'By reducing current below the holding current', 'By increasing gate voltage', 'It turns off automatically after 1 ms'], 1, 'The gate cannot turn off an SCR; current must fall below the holding level.'),
      Q('Power Semiconductor Devices', 'Which device dominates medium- and high-power motor drives and EV inverters?', ['TRIAC', 'IGBT', 'Signal diode', 'Vacuum tube'], 1, 'IGBTs combine easy gate control with high current capability.'),
      Q('Rectifiers (AC–DC Converters)', 'In a fully controlled converter, what happens when α > 90° with a suitable DC source?', ['Output is zero', 'The converter inverts, sending power back to the AC side', 'The thyristors fail', 'Output doubles'], 1, 'Average voltage becomes negative, enabling inversion.'),
      Q('Rectifiers (AC–DC Converters)', 'Why does a three-phase six-pulse rectifier have lower ripple than a single-phase bridge?', ['It uses fewer diodes', 'It produces six pulses per cycle', 'It runs at DC', 'It has no transformer'], 1, 'More pulses per cycle means a smoother DC output.'),
      Q('DC–DC Converters', 'A buck converter with Vin = 24 V and D = 0.5 gives…', ['48 V', '12 V', '24 V', '6 V'], 1, 'Vo = D × Vin = 12 V.'),
      Q('DC–DC Converters', 'A boost converter with Vin = 12 V and D = 0.5 gives…', ['6 V', '12 V', '24 V', '36 V'], 2, 'Vo = Vin/(1 − D) = 24 V.'),
      Q('Inverters (DC–AC Converters)', 'Why is dead time used in inverter legs?', ['To increase harmonics', 'To prevent both switches in a leg conducting together (shoot-through)', 'To reduce frequency', 'To charge capacitors'], 1, 'Shoot-through would short-circuit the DC bus.'),
      Q('Inverters (DC–AC Converters)', 'In sinusoidal PWM, what controls the fundamental output voltage?', ['Carrier frequency only', 'The modulation index', 'DC bus polarity', 'Dead time'], 1, 'The ratio of reference to carrier amplitude sets the output voltage.'),
      Q('Applications of Power Electronics', 'By the cube law, a fan at 80% speed needs roughly what fraction of full power?', ['80%', '64%', 'About 51%', '20%'], 2, '0.8³ ≈ 0.51.'),
      Q('Applications of Power Electronics', 'What does MPPT do in a solar system?', ['Stores energy', 'Operates the panel at its maximum power point', 'Converts AC to DC', 'Measures sunlight only'], 1, 'Maximum power point tracking adjusts operating voltage for maximum output.'),
    ]),

  course('control-systems', 'Control Systems', 'Control', 'Intermediate', 30,
    'Model dynamic systems, analyse time and frequency response and stability, and design PID controllers.',
    ['control systems', 'transfer function', 'stability', 'pid', 'bode plot'],
    [
      M('Introduction and System Modelling', 25, 'Open and closed loop control, transfer functions and block diagrams.', `
        A control system makes a variable follow a desired value: a cruise control holding speed, an air conditioner holding temperature or an autopilot holding heading.

        - Open-loop systems act without measuring the output, like a washing machine timer. They are simple but cannot correct for disturbances.
        - Closed-loop (feedback) systems measure the output, compare it with the reference and act on the error. Feedback reduces sensitivity to parameter changes and disturbances, but can cause instability if designed badly.

        Modelling: physical systems are described by differential equations, and Laplace transforms (with zero initial conditions) turn them into transfer functions G(s) = output/input. Mechanical, electrical and thermal systems often have the same mathematical form; for example, a mass–spring–damper is analogous to an RLC circuit.

        Block diagrams show signal flow:
        - Blocks in series multiply: G₁G₂.
        - Blocks in parallel add.
        - A negative feedback loop with forward path G and feedback H has closed-loop transfer function G/(1 + GH).

        Signal flow graphs represent the same relationships with nodes and branches, and Mason's gain formula finds the overall gain directly from the forward paths and loops.

        The poles of the closed-loop transfer function (roots of the characteristic equation 1 + GH = 0) determine stability and the nature of the response. State-space models (ẋ = Ax + Bu) handle multiple inputs and outputs.`),
      M('Time Response Analysis', 30, 'First and second-order responses, specifications and steady-state error.', `
        Time response analysis studies how a system responds to standard test inputs: step, ramp, parabolic and impulse.

        First-order systems G(s) = 1/(τs + 1) respond to a step exponentially, reaching 63.2% of the final value in one time constant τ.

        Second-order systems are described by the natural frequency ωn and damping ratio ζ:
        G(s) = ωn²/(s² + 2ζωns + ωn²).
        - ζ = 0: undamped, sustained oscillation.
        - 0 < ζ < 1: underdamped, oscillating and settling.
        - ζ = 1: critically damped, the fastest response without overshoot.
        - ζ > 1: overdamped, sluggish.

        Specifications of an underdamped step response:
        - Rise time and peak time tp = π/ωd, where ωd = ωn√(1 − ζ²).
        - Maximum overshoot Mp = e^(−ζπ/√(1−ζ²)); for ζ = 0.5 it is about 16%.
        - Settling time ts ≈ 4/(ζωn) for a 2% band.

        Steady-state error depends on the system type, the number of integrators (poles at s = 0) in the open-loop transfer function:
        - Type 0 systems have a finite error for a step, set by the position constant Kp: e = 1/(1 + Kp).
        - Type 1 systems have zero step error and a finite ramp error, set by Kv.
        - Type 2 systems have zero step and ramp errors.

        Adding integrators improves accuracy but tends to reduce stability.`),
      M('Stability Analysis', 30, 'Routh–Hurwitz criterion and root locus.', `
        A linear system is stable if every bounded input gives a bounded output, which requires all closed-loop poles to lie in the left half of the s-plane. Poles on the imaginary axis give marginal stability (sustained oscillation), and any right-half-plane pole makes the system unstable.

        The Routh–Hurwitz criterion determines stability without solving the characteristic equation:
        - A necessary condition is that all coefficients are present and have the same sign.
        - Build the Routh array from the coefficients. The number of sign changes in the first column equals the number of right-half-plane poles.
        - Special cases: a zero in the first column is replaced by a small ε; a row of zeros indicates symmetric roots, handled with the auxiliary equation.
        - The criterion is often used to find the range of gain K for stability, and the gain at which the system oscillates.

        The root locus, developed by Evans, plots how closed-loop poles move as the gain K varies from 0 to infinity:
        - Branches start at the open-loop poles (K = 0) and end at open-loop zeros or at infinity along asymptotes.
        - A point on the real axis is on the locus if the number of real poles and zeros to its right is odd.
        - Asymptote angles are (2q + 1)180°/(P − Z), centred at the centroid.
        - Breakaway points and imaginary-axis crossings (found with Routh) complete the sketch.

        Root locus shows directly how gain affects damping, speed and stability, and guides the placement of compensator poles and zeros.`),
      M('Frequency Response Analysis', 30, 'Bode plots, Nyquist criterion and gain and phase margins.', `
        Frequency response describes how a system responds to sinusoidal inputs of different frequencies, found by putting s = jω in the transfer function. It can be measured experimentally even when no model exists.

        Bode plots show magnitude in decibels and phase in degrees against log frequency:
        - A constant gain K adds 20 log K dB.
        - Each pole at the origin adds −20 dB/decade and −90°.
        - Each real pole adds a slope of −20 dB/decade beyond its corner frequency and up to −90° of phase; each zero does the opposite.
        - A quadratic pole pair adds −40 dB/decade, with a resonant peak if lightly damped.
        Asymptotic straight-line approximations make Bode plots quick to sketch.

        Relative stability:
        - The gain crossover frequency is where the magnitude is 0 dB; the phase margin is 180° plus the phase there.
        - The phase crossover frequency is where the phase is −180°; the gain margin is how much gain could increase there before instability.
        - A stable, well-damped system typically has a phase margin of 30–60° and a gain margin above about 6 dB. Larger phase margin means less overshoot.

        The Nyquist criterion uses the polar plot of G(jω)H(jω): Z = N + P, where P is the number of open-loop right-half-plane poles, N the number of clockwise encirclements of the point −1 and Z the number of closed-loop right-half-plane poles. It handles time delays and open-loop unstable systems.

        Bandwidth indicates speed of response, and resonant peak indicates damping.`),
      M('Controllers and Compensation', 30, 'PID control, tuning and lead and lag compensators.', `
        Controllers shape the closed-loop behaviour of a system.

        The PID controller is the most widely used controller in industry. Its output is
        u(t) = Kp·e(t) + Ki∫e(t)dt + Kd·de(t)/dt.
        - The proportional term reacts to the present error. Increasing Kp speeds up the response and reduces steady-state error but increases overshoot.
        - The integral term reacts to accumulated past error and eliminates steady-state error, but can cause overshoot and integral windup when the actuator saturates (fixed with anti-windup).
        - The derivative term predicts future error from its rate of change, adding damping and reducing overshoot, but it amplifies noise, so it is filtered.
        - P, PI and PD variants are common; PI is the most widely used in process control.

        Tuning methods:
        - Ziegler–Nichols: increase Kp until the loop oscillates steadily at the ultimate gain Ku with period Tu, then set gains from tables; or use the process reaction curve.
        - Software auto-tuning in modern controllers.

        Compensators reshape frequency response:
        - Lead compensators add phase near the crossover frequency, increasing phase margin and speeding up the response (similar to PD).
        - Lag compensators increase low-frequency gain to reduce steady-state error without much effect on stability (similar to PI).
        - Lead–lag compensators combine both.

        Digital controllers run on microcontrollers or PLCs at fixed sampling intervals, and advanced methods include state feedback, observers, model predictive control and adaptive control.`),
    ],
    [
      Q('Introduction and System Modelling', 'What is the closed-loop transfer function of a negative feedback loop with forward path G and feedback H?', ['G/(1 − GH)', 'G/(1 + GH)', 'GH', '1/(1 + G)'], 1, 'Negative feedback gives G/(1 + GH).'),
      Q('Introduction and System Modelling', 'What is a key advantage of closed-loop over open-loop control?', ['Simplicity', 'Correction of disturbances and parameter changes', 'No sensors needed', 'Always stable'], 1, 'Feedback measures and corrects the output.'),
      Q('Time Response Analysis', 'Which damping ratio gives the fastest response without overshoot?', ['ζ = 0', 'ζ = 0.5', 'ζ = 1', 'ζ = 2'], 2, 'Critical damping is the fastest non-oscillatory response.'),
      Q('Time Response Analysis', 'What is the steady-state error of a type 1 system to a step input?', ['Infinite', 'Zero', '1/(1 + Kp)', '1/Kv'], 1, 'One integrator eliminates step error.'),
      Q('Stability Analysis', 'In a Routh array, what does the number of sign changes in the first column indicate?', ['The number of zeros', 'The number of right-half-plane poles', 'The system type', 'The gain margin'], 1, 'Each sign change corresponds to an unstable pole.'),
      Q('Stability Analysis', 'Where do root locus branches start (K = 0)?', ['At open-loop zeros', 'At open-loop poles', 'At the origin only', 'At infinity'], 1, 'Branches begin at open-loop poles and end at zeros or infinity.'),
      Q('Frequency Response Analysis', 'What slope does a single real pole add beyond its corner frequency in a Bode plot?', ['+20 dB/decade', '−20 dB/decade', '−40 dB/decade', '0 dB/decade'], 1, 'Each simple pole adds −20 dB/decade.'),
      Q('Frequency Response Analysis', 'Phase margin is measured at…', ['The phase crossover frequency', 'The gain crossover frequency (0 dB)', 'Zero frequency', 'The resonant peak only'], 1, 'Phase margin = 180° + phase at the 0 dB crossover.'),
      Q('Controllers and Compensation', 'Which PID term eliminates steady-state error?', ['Proportional', 'Integral', 'Derivative', 'None'], 1, 'The integral term accumulates error until it reaches zero.'),
      Q('Controllers and Compensation', 'What does a lead compensator mainly improve?', ['Steady-state error only', 'Phase margin and speed of response', 'Noise amplification', 'DC gain'], 1, 'Lead networks add phase near crossover.'),
    ]),

  course('renewable-energy-systems', 'Renewable Energy Systems', 'Renewable Energy', 'Beginner', 24,
    'Solar PV, wind, hydro, biomass and storage technologies, and how renewables are integrated into the grid.',
    ['solar', 'wind energy', 'renewables', 'energy storage', 'grid integration'],
    [
      M('Energy Landscape and Renewable Resources', 20, 'Why renewables matter and the main resource types.', `
        Fossil fuels supply most of the world's energy, but they are finite and their combustion releases carbon dioxide that drives climate change. Renewable energy comes from sources that are naturally replenished: sunlight, wind, flowing water, biomass, geothermal heat and ocean energy.

        Main resources:
        - Solar: the Earth receives far more solar energy in an hour than humanity uses in a year. India, with about 300 sunny days a year in many regions, has excellent solar resources.
        - Wind: produced by uneven heating of the Earth; strong in coastal and high regions such as Tamil Nadu and Gujarat.
        - Hydro: from water stored at height, the oldest large-scale renewable source.
        - Biomass and biogas: from agricultural residues, animal waste and energy crops.
        - Geothermal, tidal and wave energy have more limited but valuable potential.

        India has set a target of 500 GW of non-fossil capacity by 2030 and net-zero emissions by 2070, and it is among the world leaders in installed solar and wind capacity. Large solar parks such as Bhadla in Rajasthan and rooftop schemes such as PM Surya Ghar drive this growth.

        Key metrics: capacity in watts, energy in watt-hours, capacity factor (actual output divided by the output if running at full capacity all the time) and the levelised cost of energy (LCOE). Solar and wind now often have lower LCOE than new coal plants. Their main challenge is variability, which grid integration and storage address.`),
      M('Solar Photovoltaic Systems', 30, 'Solar cells, I–V curves, MPPT and PV system design.', `
        Photovoltaic (PV) cells convert sunlight directly into electricity using the photovoltaic effect in a semiconductor PN junction: photons with enough energy create electron–hole pairs that the junction's field separates into current.

        Cell technologies:
        - Monocrystalline silicon: the highest efficiency of common panels (about 20–23%).
        - Polycrystalline silicon: cheaper and slightly less efficient.
        - Thin film (CdTe, CIGS): lower efficiency but flexible and better in heat.
        - Emerging perovskite and tandem cells promise higher efficiency.

        The I–V curve of a cell runs from the short-circuit current Isc to the open-circuit voltage Voc. Power is maximum at one point, the maximum power point (MPP). Irradiance mainly changes current; temperature mainly changes voltage, which falls as panels heat up, so hot panels produce less power. Ratings are given at standard test conditions (1,000 W/m², 25 °C).

        Cells are connected in series for voltage and in parallel for current to make modules, strings and arrays. Bypass diodes limit losses when part of a panel is shaded.

        Maximum power point tracking (MPPT) algorithms, such as perturb-and-observe and incremental conductance, continuously adjust the operating point to extract maximum power.

        System types: off-grid (with batteries), grid-tied (with net metering, exporting surplus to the grid) and hybrid. Panels in India face south, tilted at roughly the site's latitude, for maximum annual energy.`),
      M('Wind Energy Systems', 25, 'Wind power, turbine types, the Betz limit and generators.', `
        Wind turbines convert the kinetic energy of moving air into electricity.

        The power in the wind is P = ½ρAv³, where ρ is air density, A the swept area and v wind speed. Because power depends on the cube of wind speed, doubling the speed gives eight times the power, so site selection is critical. Power also grows with the square of blade length, which is why turbines keep getting larger.

        The Betz limit states that no turbine can capture more than 16/27 (about 59.3%) of the wind's power, because some air must flow through. Real turbines achieve a power coefficient of about 0.35–0.45.

        Turbine types:
        - Horizontal-axis wind turbines (HAWTs) with three blades dominate utility-scale generation. They yaw to face the wind and use pitch control to regulate power.
        - Vertical-axis turbines (Darrieus, Savonius) accept wind from any direction and suit small or urban installations.

        The power curve shows output against wind speed: zero below the cut-in speed (about 3–4 m/s), rising to rated power (around 12–14 m/s) and shutting down above the cut-out speed (about 25 m/s) to avoid damage.

        Generators: fixed-speed squirrel-cage induction generators, doubly fed induction generators (DFIG) with partial-scale converters, and permanent-magnet synchronous generators with full converters, often direct-drive without gearboxes. Offshore wind has stronger, steadier winds, and India is developing offshore projects off Gujarat and Tamil Nadu.`),
      M('Hydro, Biomass and Other Renewables', 25, 'Hydropower, biomass, biogas, geothermal and ocean energy.', `
        Hydropower converts the potential energy of water into electricity: P = ρgQHη, where Q is flow rate, H the head (height difference) and η efficiency (often about 90%).
        - Large storage dams provide controllable power and water management but affect ecosystems and communities.
        - Run-of-river plants use natural flow with little storage.
        - Small and micro hydro serve remote hilly areas.
        - Pumped storage hydro pumps water uphill when power is cheap and generates at peak times. It is the largest form of grid energy storage worldwide.
        Turbines are chosen by head: Pelton for high heads, Francis for medium heads and Kaplan for low heads.

        Biomass energy uses organic material:
        - Direct combustion of agricultural residues such as bagasse in sugar mills for cogeneration of heat and power.
        - Gasification produces combustible producer gas.
        - Anaerobic digestion of cattle dung and food waste in biogas plants produces methane-rich gas for cooking and power, with slurry used as fertiliser. Compressed biogas (CBG) can replace natural gas in vehicles.
        - Biofuels such as ethanol, blended with petrol in India towards 20%, and biodiesel.
        Biomass is renewable if regrown, and it is dispatchable, unlike solar and wind.

        Geothermal energy uses heat from the Earth's interior. Ocean energy includes tidal (using tidal range or currents), wave and ocean thermal energy conversion (OTEC), with potential sites such as the Gulf of Khambhat.`),
      M('Energy Storage and Grid Integration', 30, 'Batteries, storage technologies and managing variable renewables.', `
        Solar and wind output varies with weather and time of day, so integrating large amounts requires flexibility.

        Energy storage technologies:
        - Lithium-ion batteries: high efficiency (about 90–95%) and fast response, used in homes, EVs and grid-scale battery energy storage systems (BESS). LFP (lithium iron phosphate) chemistry is favoured for safety and long life.
        - Lead-acid batteries: cheap but shorter-lived, common in older off-grid systems and inverters.
        - Flow batteries: separate power and energy capacity, suited to long durations.
        - Pumped hydro storage: large and long-lived.
        - Green hydrogen: made by electrolysis using renewable power, stored and used in industry or fuel cells, with India's National Green Hydrogen Mission promoting it.
        - Thermal storage, such as molten salt in concentrated solar plants.
        Battery parameters include capacity (Ah or kWh), depth of discharge, cycle life, C-rate and round-trip efficiency.

        Grid integration challenges:
        - The "duck curve": solar floods the grid at midday, and demand must then be met quickly as the sun sets.
        - Reduced system inertia, because inverter-based sources lack rotating mass; grid-forming inverters and synthetic inertia help.
        - Forecasting, flexible generation, demand response and transmission (India's Green Energy Corridors) to move power from resource-rich states.

        Hybrid solar–wind–storage parks provide firmer, round-the-clock renewable power, reducing curtailment and improving capacity factor.`),
    ],
    [
      Q('Energy Landscape and Renewable Resources', 'What is capacity factor?', ['Panel efficiency', 'Actual energy output divided by output at full capacity all the time', 'Grid voltage ratio', 'Battery size'], 1, 'Capacity factor measures how much of the rated output is actually delivered over time.'),
      Q('Energy Landscape and Renewable Resources', 'What is India’s non-fossil capacity target for 2030?', ['100 GW', '175 GW', '500 GW', '1,000 GW'], 2, 'India aims for 500 GW of non-fossil capacity by 2030.'),
      Q('Solar Photovoltaic Systems', 'How does rising temperature affect a PV panel?', ['Voltage and power fall', 'Voltage rises sharply', 'Current becomes zero', 'No effect'], 0, 'Higher cell temperature reduces voltage and power output.'),
      Q('Solar Photovoltaic Systems', 'What is the purpose of bypass diodes in PV modules?', ['Increase voltage', 'Limit losses and hot spots when part of a module is shaded', 'Convert DC to AC', 'Store energy'], 1, 'They let current bypass shaded cells.'),
      Q('Wind Energy Systems', 'If wind speed doubles, available wind power becomes…', ['Double', 'Four times', 'Eight times', 'Unchanged'], 2, 'Power is proportional to v³.'),
      Q('Wind Energy Systems', 'What is the Betz limit?', ['About 25%', 'About 59.3%', '100%', 'About 80%'], 1, 'No turbine can extract more than 16/27 of wind power.'),
      Q('Hydro, Biomass and Other Renewables', 'Which turbine suits a very high head hydro site?', ['Kaplan', 'Pelton', 'Francis', 'Savonius'], 1, 'Pelton impulse turbines are used for high heads.'),
      Q('Hydro, Biomass and Other Renewables', 'Which process produces methane-rich biogas from cattle dung?', ['Combustion', 'Anaerobic digestion', 'Electrolysis', 'Photosynthesis'], 1, 'Bacteria digest organic matter without oxygen, producing methane.'),
      Q('Energy Storage and Grid Integration', 'What is the largest form of grid energy storage worldwide?', ['Lead-acid batteries', 'Pumped storage hydro', 'Flywheels', 'Supercapacitors'], 1, 'Pumped hydro provides most installed grid storage capacity.'),
      Q('Energy Storage and Grid Integration', 'What does the "duck curve" describe?', ['Wind turbine shape', 'Net demand dipping at midday with solar and rising steeply at sunset', 'Battery charging curve', 'Hydro flow'], 1, 'It shows the ramping challenge created by high solar generation.'),
    ]),

  course('electric-vehicle-technology', 'Electric Vehicle Technology', 'Electric Vehicles', 'Intermediate', 26,
    'EV architectures, batteries and BMS, traction motors and drives, charging infrastructure and vehicle dynamics.',
    ['electric vehicle', 'battery', 'bms', 'charging', 'traction motor'],
    [
      M('EV Types and Architecture', 20, 'BEVs, hybrids, the EV powertrain and its advantages.', `
        Electric vehicles (EVs) use electric motors for propulsion, powered fully or partly by batteries.

        Types:
        - Battery electric vehicles (BEVs) run only on batteries charged from the grid, with zero tailpipe emissions.
        - Hybrid electric vehicles (HEVs) combine an engine with a motor and a small battery charged by the engine and regenerative braking. Series, parallel and series–parallel (power-split) configurations exist.
        - Plug-in hybrids (PHEVs) have larger batteries that can be charged from the grid for electric-only trips.
        - Fuel cell electric vehicles (FCEVs) generate electricity on board from hydrogen.

        A BEV powertrain contains:
        - the battery pack and battery management system;
        - a traction inverter that converts DC to variable-frequency AC;
        - the traction motor and a single-speed reduction gear;
        - an on-board charger and a DC–DC converter for the 12 V auxiliary system;
        - a vehicle control unit coordinating everything, plus thermal management.

        Advantages: electric drivetrains are about 85–90% efficient from battery to wheels, compared with about 20–30% for petrol engines; they deliver full torque from zero speed; they have far fewer moving parts and lower running costs; and regenerative braking recovers energy.

        In India, electric two- and three-wheelers lead adoption, supported by schemes such as FAME and PM E-DRIVE and production-linked incentives for batteries. Challenges include upfront cost, charging infrastructure and range anxiety.`),
      M('Batteries and Battery Management Systems', 30, 'Lithium-ion chemistries, pack design, state of charge and BMS functions.', `
        The battery is the most expensive and critical EV component.

        Lithium-ion cells move lithium ions between the anode (usually graphite) and the cathode through an electrolyte. Cathode chemistries:
        - NMC (nickel manganese cobalt): high energy density, common in cars.
        - LFP (lithium iron phosphate): lower energy density but safer, cheaper, longer cycle life and cobalt-free; popular in India for two- and three-wheelers, buses and increasingly cars.
        - NCA, and emerging sodium-ion and solid-state batteries.

        Cell formats are cylindrical (such as 18650 and 4680), prismatic and pouch. Cells are combined in series to raise voltage (for example 96 cells for about 350 V) and in parallel to raise capacity, forming modules and packs. Pack energy is in kWh: a 30 kWh pack gives roughly 200–250 km in a small car.

        Battery terms: state of charge (SoC), state of health (SoH), depth of discharge, C-rate (1C discharges the full capacity in one hour) and energy density (Wh/kg).

        The battery management system (BMS):
        - monitors each cell's voltage, current and temperature;
        - estimates SoC (by coulomb counting combined with model-based methods such as Kalman filters) and SoH;
        - balances cells so all reach full charge together (passive balancing bleeds energy through resistors; active balancing transfers it);
        - protects against over-charge, over-discharge, over-current and over-temperature;
        - communicates with the charger and vehicle over CAN.

        Thermal management keeps cells in their ideal range (about 15–35 °C), because heat accelerates ageing and can trigger thermal runaway.`),
      M('Traction Motors and Drives', 25, 'Motor choices for EVs and how they are controlled.', `
        EV traction motors need high torque at low speed, a wide speed range, high efficiency, compact size and reliability.

        Motor types:
        - Permanent magnet synchronous motors (PMSM) with rare-earth magnets offer the highest efficiency and power density, and are used in most modern EVs. Interior permanent magnet designs add reluctance torque and allow field weakening at high speed.
        - Induction motors are robust, cheap and magnet-free, with good high-speed performance; Tesla's early models used them.
        - BLDC hub motors are common in Indian electric two- and three-wheelers because of their simplicity.
        - Switched reluctance and synchronous reluctance motors avoid magnets altogether, reducing dependence on rare earths.

        Motor characteristics show a constant-torque region up to base speed and a constant-power region above it, achieved by field weakening.

        The traction inverter, built from IGBT or silicon-carbide MOSFET modules, controls the motor using:
        - field-oriented (vector) control, which controls torque-producing and flux-producing currents separately, like a DC motor;
        - space vector PWM for efficient use of the DC bus voltage.

        Regenerative braking runs the motor as a generator, returning energy to the battery and reducing brake wear; it can recover a significant share of energy in city driving.

        Integrated e-axles combine motor, inverter and gearbox into one compact unit. Efficiency maps show where the drive is most efficient, guiding gear ratio choice.`),
      M('Charging Technology and Infrastructure', 25, 'AC and DC charging, connectors, standards and battery swapping.', `
        EV charging transfers energy from the grid to the battery.

        Charging levels:
        - AC slow charging: the vehicle's on-board charger converts AC to DC. Home charging from a 230 V socket supplies about 2–3 kW; wall boxes supply 3.3–22 kW. A car may take 6–12 hours.
        - DC fast charging: an off-board charger supplies DC directly to the battery at 25–350 kW, bypassing the on-board charger. It can charge a car from about 20% to 80% in 30–60 minutes.

        The battery is charged by a constant-current, constant-voltage (CC–CV) profile. Charging slows above about 80% to protect the cells, which is why fast-charge times are quoted to 80%.

        Connectors and standards: Type 2 for AC; CCS2 for DC fast charging (the main standard in India and Europe); CHAdeMO, and GB/T in China; Bharat AC-001 and DC-001 for light vehicles in India. Communication between charger and vehicle negotiates voltage, current and safety.

        Battery swapping, popular for Indian two- and three-wheelers, replaces a depleted battery with a charged one in minutes, separating battery ownership from the vehicle.

        Grid considerations: large numbers of chargers increase peak demand, so smart charging shifts charging to off-peak hours. Vehicle-to-grid (V2G) lets EVs feed power back. Wireless inductive charging and charging at bus depots support fleet electrification.`),
      M('Vehicle Dynamics and Energy Consumption', 25, 'Forces on a vehicle, sizing the powertrain and estimating range.', `
        Designing an EV starts with the forces that oppose motion. The tractive force needed is:
        F = rolling resistance + aerodynamic drag + gradient resistance + acceleration force.

        - Rolling resistance: F = Crr·m·g, where Crr is about 0.01 for car tyres.
        - Aerodynamic drag: F = ½ρCdAv². It rises with the square of speed (power with the cube), so it dominates at highway speeds. A low drag coefficient Cd matters greatly for EV range.
        - Gradient resistance: F = m·g·sin θ on slopes.
        - Acceleration force: F = m·a, including the effect of rotating inertia.

        Power at the wheels is P = F·v. These equations size the motor (peak power for acceleration and gradients, continuous power for cruising) and the gear ratio.

        Driving cycles such as the Modified Indian Driving Cycle (MIDC) or WLTP simulate typical driving to estimate energy consumption in Wh/km. A small electric car may use about 120–150 Wh/km, so a 30 kWh pack gives roughly 200–250 km in real conditions.

        Range is affected by speed, driving style, temperature (cold reduces battery capacity; air conditioning draws power), payload, tyre pressure and terrain. Regenerative braking improves city range.

        Weight reduction, low-resistance tyres, efficient heat pumps for cabin climate control and aerodynamic design all extend range. Vehicle simulations combine these models to balance battery size, cost and performance.`),
    ],
    [
      Q('EV Types and Architecture', 'Which vehicle type runs only on batteries charged from the grid?', ['HEV', 'BEV', 'FCEV', 'Mild hybrid'], 1, 'Battery electric vehicles have no engine.'),
      Q('EV Types and Architecture', 'Roughly how efficient is an EV drivetrain from battery to wheels?', ['20–30%', '50%', '85–90%', '100%'], 2, 'Electric drivetrains are far more efficient than combustion engines.'),
      Q('Batteries and Battery Management Systems', 'Which lithium-ion chemistry is valued for safety, long life and being cobalt-free?', ['NMC', 'LFP', 'NCA', 'Lead-acid'], 1, 'LFP is safer and longer-lived with no cobalt.'),
      Q('Batteries and Battery Management Systems', 'What does cell balancing in a BMS do?', ['Increases voltage', 'Equalises the charge of cells in a pack', 'Cools the motor', 'Charges from solar'], 1, 'Balancing keeps cells at similar states of charge.'),
      Q('Traction Motors and Drives', 'Which motor type is used in most modern electric cars?', ['DC series motor', 'Permanent magnet synchronous motor', 'Universal motor', 'Stepper motor'], 1, 'PMSMs offer the best efficiency and power density.'),
      Q('Traction Motors and Drives', 'What does regenerative braking do?', ['Heats the brakes', 'Uses the motor as a generator to return energy to the battery', 'Disconnects the battery', 'Increases drag'], 1, 'Kinetic energy is converted back to stored electrical energy.'),
      Q('Charging Technology and Infrastructure', 'Which connector is the main DC fast-charging standard for cars in India?', ['CHAdeMO', 'CCS2', 'Type 1', 'USB-C'], 1, 'CCS2 is widely adopted in India and Europe.'),
      Q('Charging Technology and Infrastructure', 'Why does fast charging slow down above about 80% SoC?', ['The charger overheats', 'The CV phase reduces current to protect cells', 'The grid limits it', 'It is a software bug'], 1, 'Constant-voltage charging tapers current near full charge.'),
      Q('Vehicle Dynamics and Energy Consumption', 'How does aerodynamic drag force vary with speed?', ['Linearly', 'With the square of speed', 'With the cube of speed', 'It is constant'], 1, 'Drag force ∝ v², drag power ∝ v³.'),
      Q('Vehicle Dynamics and Energy Consumption', 'A car uses 150 Wh/km with a 30 kWh pack. Its approximate range is…', ['100 km', '200 km', '300 km', '450 km'], 1, '30,000/150 = 200 km.'),
    ]),

  course('smart-grid', 'Smart Grid', 'Smart Grid', 'Advanced', 26,
    'Modernising the grid with smart meters, communication, automation, demand response, microgrids and cyber security.',
    ['smart grid', 'smart meters', 'ami', 'microgrid', 'demand response'],
    [
      M('Smart Grid Concepts', 20, 'Limitations of the traditional grid and what makes a grid smart.', `
        The traditional grid was designed for one-way power flow from large central power stations to passive consumers, with limited monitoring beyond substations. It struggles with growing demand, variable renewables, rooftop solar exporting power, electric vehicles and high losses.

        A smart grid adds two-way digital communication, sensing and automation across generation, transmission, distribution and consumption. Its goals:
        - Reliability: detect and isolate faults quickly and restore supply automatically (self-healing).
        - Efficiency: reduce technical and commercial losses. India's aggregate technical and commercial (AT&C) losses have historically been high, so metering and monitoring matter.
        - Integration of renewables, storage and EVs.
        - Consumer participation through information, time-of-use tariffs and demand response, turning consumers into "prosumers".
        - Security and resilience against physical and cyber threats.

        Key components:
        - advanced metering infrastructure (AMI);
        - distribution automation and SCADA;
        - wide-area monitoring with phasor measurement units (PMUs);
        - distributed energy resources (DERs) and microgrids;
        - communication networks and data analytics.

        In India, the National Smart Grid Mission and the Revamped Distribution Sector Scheme (RDSS) fund smart meters and distribution upgrades, aiming to replace hundreds of millions of conventional meters with smart prepaid meters.`),
      M('Advanced Metering Infrastructure', 25, 'Smart meters, communication, data management and tariffs.', `
        Advanced metering infrastructure (AMI) replaces manual meter reading with automatic two-way communication.

        A smart meter:
        - records energy use at short intervals (such as every 15 or 30 minutes), along with voltage, power factor and events such as outages and tampering;
        - communicates with the utility and supports remote connection and disconnection;
        - supports prepaid operation, where consumers recharge like a mobile phone;
        - can provide information to consumers through apps and in-home displays.

        AMI architecture:
        - Home area networks link the meter to appliances.
        - Neighbourhood area networks collect data from many meters, using RF mesh, power line communication (PLC) or cellular (4G, NB-IoT).
        - The head-end system receives the data, and the meter data management system (MDMS) validates, stores and processes it for billing and analytics.

        Benefits:
        - accurate, automatic billing without estimated readings;
        - faster outage detection when meters report "last gasp" messages;
        - theft and tampering detection through energy audits comparing feeder and consumer meters;
        - time-of-day tariffs, charging more at peak hours to encourage shifting use;
        - load profiles that improve forecasting and planning.

        Challenges include cost, communication coverage, interoperability between vendors (addressed by standards such as IS 16444 in India and DLMS/COSEM) and data privacy, since detailed readings can reveal household routines.`),
      M('Grid Automation and Monitoring', 25, 'SCADA, distribution automation, FLISR and PMUs.', `
        Automation lets the grid detect and respond to problems in seconds instead of hours.

        SCADA (supervisory control and data acquisition) systems collect measurements from remote terminal units (RTUs) and intelligent electronic devices (IEDs) in substations and allow operators to control breakers remotely. Energy management systems (EMS) run transmission applications such as state estimation and load flow; distribution management systems (DMS) do the same for distribution networks.

        Distribution automation includes:
        - automated switches, reclosers and sectionalisers on feeders;
        - FLISR (fault location, isolation and service restoration), which locates a fault, opens switches around the faulty section and recloses others to restore supply to healthy sections automatically. This self-healing reduces outage durations dramatically;
        - Volt/VAR optimisation, which coordinates capacitor banks and tap changers to keep voltages in limits and reduce losses (conservation voltage reduction).

        Substation automation uses the IEC 61850 standard for communication between devices.

        Wide-area monitoring systems use phasor measurement units (PMUs), which measure voltage and current phasors 25–50 times per second, time-stamped by GPS. Synchronised data reveals oscillations and stability problems across the grid in real time. India's URTDSM project installed PMUs across the transmission network.

        Geographic information systems (GIS) map network assets, and asset management uses condition monitoring to predict failures of transformers and cables.`),
      M('Demand Response, DERs and Microgrids', 30, 'Flexible demand, distributed resources, microgrids and virtual power plants.', `
        In a smart grid, demand becomes flexible, not just supply.

        Demand response changes consumption in response to prices or signals:
        - Price-based programmes use time-of-use, critical peak or real-time pricing.
        - Incentive-based programmes pay consumers to reduce load when called, or let the utility directly control devices such as water heaters and air conditioners.
        Shifting even a few percent of peak demand avoids expensive peaking plants and network upgrades.

        Distributed energy resources (DERs) are small generation and storage units connected to the distribution network: rooftop solar, small wind, batteries, EVs and diesel generators. They make the network two-way, causing challenges such as voltage rise on feeders with high solar output and reverse power flow through transformers. Smart inverters with Volt/VAR and Volt/Watt functions help.

        A microgrid is a local group of loads and DERs, such as a campus, village or industrial park, that can operate connected to the main grid or independently in islanded mode. A microgrid controller balances generation and load and manages smooth transitions. Microgrids improve resilience during grid outages and bring power to remote areas; solar–battery microgrids have electrified many villages in India.

        Virtual power plants (VPPs) aggregate many DERs and flexible loads through software so they can be dispatched like one power plant and participate in electricity markets. Peer-to-peer energy trading lets prosumers sell surplus to neighbours.`),
      M('Communication, Data and Cyber Security', 25, 'Smart grid networks, big data analytics and protecting critical infrastructure.', `
        A smart grid depends on reliable communication and data.

        Communication technologies:
        - Fibre optics for high-bandwidth, secure backbone links between substations and control centres.
        - Power line communication over existing conductors.
        - Wireless options: RF mesh, cellular (4G, 5G and NB-IoT), and LoRaWAN.
        - Standards such as IEC 61850 (substations), DNP3 and IEC 60870-5-104 (SCADA) and DLMS/COSEM (meters).
        Requirements vary: protection signals need millisecond latency, while meter data can tolerate minutes.

        Data analytics turns huge data volumes into value: load forecasting with machine learning, theft detection by spotting abnormal consumption patterns, predictive maintenance of transformers, outage analysis and renewable generation forecasting. Digital twins model the network for planning and training.

        Cyber security is critical because the grid is critical infrastructure. Attacks on Ukraine's grid in 2015 and 2016 cut power to hundreds of thousands of customers. Threats include compromised meters, malicious commands to breakers, false data injection that fools state estimation, ransomware and insider threats.

        Defences:
        - network segmentation separating operational technology (OT) from corporate IT;
        - strong authentication, encryption and role-based access;
        - secure firmware updates for field devices;
        - continuous monitoring and intrusion detection in OT networks;
        - standards such as IEC 62351 and NERC CIP, and in India the CERT-In and CEA cyber security guidelines for the power sector;
        - incident response plans and drills.

        Privacy protection for consumer data is also essential.`),
    ],
    [
      Q('Smart Grid Concepts', 'What does "self-healing" mean in a smart grid?', ['Cables repair themselves', 'Automatically detecting, isolating faults and restoring supply', 'Generators restart weekly', 'Meters reset'], 1, 'Automation restores supply to healthy sections quickly.'),
      Q('Smart Grid Concepts', 'What is a "prosumer"?', ['A utility engineer', 'A consumer who also produces energy, e.g. with rooftop solar', 'A power plant', 'A meter vendor'], 1, 'Prosumers both consume and produce electricity.'),
      Q('Advanced Metering Infrastructure', 'Which system validates and stores smart meter data for billing?', ['SCADA', 'Meter data management system (MDMS)', 'PMU', 'GIS'], 1, 'The MDMS processes meter data for billing and analytics.'),
      Q('Advanced Metering Infrastructure', 'What is a "last gasp" message from a smart meter?', ['A billing reminder', 'A notification sent when the meter loses power, indicating an outage', 'A tamper alarm only', 'A firmware update'], 1, 'Meters report outages as power fails.'),
      Q('Grid Automation and Monitoring', 'What does FLISR stand for?', ['Fast Load Increase and Supply Reduction', 'Fault Location, Isolation and Service Restoration', 'Feeder Line Inspection and Safety Report', 'Frequency Limit Setting Relay'], 1, 'FLISR automatically restores supply around faults.'),
      Q('Grid Automation and Monitoring', 'What makes PMU measurements special?', ['They measure only energy', 'They are high-speed phasors time-synchronised by GPS', 'They are manual readings', 'They measure water flow'], 1, 'Synchronised phasors show grid dynamics across wide areas.'),
      Q('Demand Response, DERs and Microgrids', 'What is islanded mode in a microgrid?', ['Connected to the main grid', 'Operating independently of the main grid', 'Switched off', 'Selling to neighbours only'], 1, 'Microgrids can run independently during grid outages.'),
      Q('Demand Response, DERs and Microgrids', 'What is a virtual power plant?', ['A simulated plant for training', 'An aggregation of many DERs and flexible loads dispatched as one resource', 'A coal plant with software', 'A power plant in a game'], 1, 'Software aggregates distributed resources into a dispatchable unit.'),
      Q('Communication, Data and Cyber Security', 'Which communication medium is preferred for high-bandwidth, secure substation backbone links?', ['Bluetooth', 'Optical fibre', 'Infrared', 'Satellite TV'], 1, 'Fibre gives high bandwidth, low latency and immunity to interference.'),
      Q('Communication, Data and Cyber Security', 'Why separate OT networks from corporate IT networks?', ['To save cables', 'To limit attackers moving from office systems to grid control systems', 'IT is faster', 'It is required for billing'], 1, 'Segmentation contains breaches away from critical control systems.'),
    ]),

  course('electrical-measurements-and-instrumentation', 'Electrical Measurements & Instrumentation', 'Instrumentation', 'Intermediate', 26,
    'Measurement errors, analog and digital meters, bridges, transducers and modern data acquisition systems.',
    ['measurements', 'instrumentation', 'bridges', 'transducers', 'oscilloscope'],
    [
      M('Measurement Fundamentals and Errors', 25, 'Accuracy, precision, errors and standards.', `
        Measurement compares an unknown quantity with a standard. Good engineering depends on knowing how reliable a measurement is.

        Static characteristics:
        - Accuracy: closeness to the true value.
        - Precision: closeness of repeated measurements to each other. A meter can be precise but inaccurate if it has a consistent offset.
        - Resolution: the smallest change that can be detected.
        - Sensitivity: output change per unit input change.
        - Linearity, range, span, hysteresis and drift.

        Errors:
        - Gross errors: human mistakes such as misreading scales or recording wrongly.
        - Systematic errors: consistent errors from instrument defects, loading effects (a voltmeter drawing current changes the circuit) and environmental conditions. They can be reduced by calibration and correction.
        - Random errors: unpredictable variations, reduced by averaging many readings and analysed statistically with the mean and standard deviation.

        Limiting error: a meter of accuracy ±1% of full scale on a 100 V range can be wrong by ±1 V at any reading, which is ±10% at a reading of 10 V. So readings should be taken in the upper part of the scale. When quantities are combined, relative limiting errors add for products and quotients.

        Standards form a hierarchy: international standards (SI units), national standards maintained in India by CSIR–National Physical Laboratory, secondary standards and working standards. Calibration traceable to national standards ensures instruments agree everywhere.`),
      M('Analog Meters', 25, 'PMMC and moving iron instruments, extending ranges and wattmeters.', `
        Analog meters use a pointer driven by electromagnetic torque. Every indicating instrument needs three torques: deflecting torque to move the pointer, controlling torque (springs) to return it and balance it, and damping torque to stop oscillation.

        Permanent magnet moving coil (PMMC) instruments:
        - A coil in a permanent magnet field deflects in proportion to current, giving a linear scale.
        - They are accurate and sensitive, with low power consumption, but measure only DC (average value).
        - Range extension: an ammeter uses a low-resistance shunt in parallel, Rsh = Rm/(m − 1), where m is the multiplying factor; a voltmeter uses a high-resistance multiplier in series, Rse = Rm(m − 1).
        - Voltmeter sensitivity is given in ohms per volt; higher sensitivity means less loading.
        - With a rectifier, PMMC meters measure AC, calibrated in RMS for sine waves.

        Moving iron (MI) instruments:
        - Soft iron pieces are attracted or repelled by the coil's field. Deflection depends on the square of current, so they measure true RMS and work on AC and DC.
        - They are robust and cheap but have non-linear scales and lower accuracy.

        Electrodynamometer instruments use fixed and moving coils, and as wattmeters they measure real power, with the current coil in series and the pressure coil across the load. Three-phase power is measured with the two-wattmeter method; for balanced loads, the power factor can be found from the two readings. Energy meters (now electronic) measure kWh.`),
      M('Bridges and Measurement of R, L and C', 25, 'Wheatstone, Kelvin and AC bridges.', `
        Bridge circuits measure resistance, inductance and capacitance accurately by comparison with known standards. At balance, the detector shows zero, so the result does not depend on the detector's calibration.

        DC bridges:
        - The Wheatstone bridge measures medium resistances (about 1 Ω to 1 MΩ). At balance, P/Q = R/S, so the unknown S = R·Q/P. It is also used with strain gauges and thermistors in sensing circuits.
        - The Kelvin double bridge measures low resistances (below 1 Ω) accurately by eliminating the effect of lead and contact resistances.
        - High resistances, such as insulation resistance, are measured with megohmmeters (meggers) or the loss-of-charge method.

        AC bridges have impedance arms and need both magnitude and phase balance, giving two balance equations:
        - The Maxwell bridge measures inductance by comparison with a capacitance, suitable for medium-Q coils.
        - The Hay bridge suits high-Q coils.
        - The Anderson bridge measures inductance precisely over a wide range.
        - The Schering bridge measures capacitance and dielectric loss (tan δ), and is widely used to test high-voltage insulation in cables and transformer bushings.
        - The Wien bridge measures frequency and is used in oscillators.

        Detectors include headphones at audio frequencies and electronic null detectors. Shielding and earthing (such as the Wagner earth) reduce stray capacitance errors. Modern LCR meters measure components automatically using similar principles.`),
      M('Transducers and Sensors', 30, 'Converting physical quantities into electrical signals.', `
        A transducer converts one form of energy into another; in instrumentation it converts a physical quantity into an electrical signal.

        Classification:
        - Active transducers generate their own output, like thermocouples and piezoelectric sensors.
        - Passive transducers need external excitation, like strain gauges and RTDs.

        Temperature:
        - Thermocouples join two different metals; the junction produces a small voltage proportional to temperature difference (Seebeck effect). Type K is common. They have a wide range but need cold-junction compensation.
        - RTDs (resistance temperature detectors) such as the Pt100 (100 Ω at 0 °C) are accurate and linear.
        - Thermistors change resistance strongly and non-linearly; NTC types decrease resistance with temperature.

        Strain and force: strain gauges change resistance with strain, with gauge factor GF = (ΔR/R)/strain, about 2 for metal foil. They are used in Wheatstone bridges and load cells.

        Displacement: LVDTs (linear variable differential transformers) give an output proportional to core position, with no friction and fine resolution. Potentiometers and capacitive sensors are also used.

        Others: piezoelectric sensors for vibration and dynamic pressure; Hall effect sensors for current and magnetic fields; photodiodes and LDRs for light; and flow, level and pressure transducers in process industries.

        Signal conditioning amplifies, filters, linearises and isolates sensor signals before conversion. Industrial transmitters send 4–20 mA current loops, which resist noise and detect broken wires (0 mA).`),
      M('Digital Instruments and Data Acquisition', 25, 'DMMs, oscilloscopes and computer-based measurement systems.', `
        Digital instruments display numbers directly, reducing reading errors, and can store and transmit data.

        Digital multimeters (DMMs) measure voltage, current, resistance and often capacitance, frequency and temperature. Their core is an analog-to-digital converter:
        - Dual-slope integrating ADCs reject noise such as 50 Hz hum and are used in DMMs.
        - Successive approximation ADCs are fast and common in data acquisition.
        - Flash ADCs are fastest, used in oscilloscopes.
        - Sigma-delta ADCs give high resolution.
        Resolution is quoted in digits: a 3½-digit display shows up to 1999. True-RMS meters measure non-sinusoidal waveforms correctly.

        Oscilloscopes display voltage against time:
        - Digital storage oscilloscopes (DSOs) sample signals, store them and provide measurements, triggering and FFT analysis.
        - Bandwidth should be about five times the highest signal frequency for accurate waveforms, and the sampling rate several times the bandwidth.
        - Probes (×10) reduce circuit loading and must be compensated.
        - Lissajous patterns compare frequency and phase.

        Other instruments: frequency counters, function generators, spectrum analysers, power quality analysers and clamp meters, which measure current without breaking the circuit.

        Data acquisition (DAQ) systems combine sensors, signal conditioning, multiplexers, sample-and-hold, ADCs and a computer, sampling many channels automatically. Virtual instrumentation with software such as LabVIEW builds custom instruments on PCs. Industrial systems use PLCs and SCADA, and IoT sensors stream measurements to the cloud for remote monitoring.`),
    ],
    [
      Q('Measurement Fundamentals and Errors', 'A meter consistently reads 2 V high but gives very repeatable readings. It is…', ['Accurate and precise', 'Precise but not accurate', 'Accurate but not precise', 'Neither'], 1, 'Repeatable readings show precision; the offset shows inaccuracy.'),
      Q('Measurement Fundamentals and Errors', 'Which errors are reduced by taking many readings and averaging?', ['Gross errors', 'Systematic errors', 'Random errors', 'Calibration errors'], 2, 'Averaging reduces random variations.'),
      Q('Analog Meters', 'How is a PMMC ammeter’s range extended?', ['With a series multiplier', 'With a low-resistance shunt in parallel', 'With a capacitor', 'By adding turns'], 1, 'The shunt bypasses most of the current.'),
      Q('Analog Meters', 'Why can moving iron instruments measure both AC and DC?', ['They use rectifiers', 'Deflection depends on the square of current', 'They have permanent magnets', 'They are digital'], 1, 'Square-law response is independent of current direction.'),
      Q('Bridges and Measurement of R, L and C', 'Which bridge measures very low resistances accurately?', ['Wheatstone bridge', 'Kelvin double bridge', 'Schering bridge', 'Wien bridge'], 1, 'It eliminates lead and contact resistance effects.'),
      Q('Bridges and Measurement of R, L and C', 'Which bridge is used to test high-voltage insulation (tan δ)?', ['Maxwell bridge', 'Schering bridge', 'Hay bridge', 'Wheatstone bridge'], 1, 'The Schering bridge measures capacitance and dielectric loss.'),
      Q('Transducers and Sensors', 'Which sensor relies on the Seebeck effect?', ['RTD', 'Thermocouple', 'Thermistor', 'LVDT'], 1, 'Thermocouples generate voltage from temperature differences between dissimilar metals.'),
      Q('Transducers and Sensors', 'Why are 4–20 mA current loops used in industry?', ['They need no power', 'They resist noise and detect broken wires', 'They are digital', 'They are cheapest at long distance only'], 1, 'Current signals are noise-immune, and 0 mA signals a fault.'),
      Q('Digital Instruments and Data Acquisition', 'Which ADC type is common in DMMs for rejecting mains noise?', ['Flash', 'Dual-slope integrating', 'Successive approximation', 'Pipeline'], 1, 'Integrating over mains periods cancels 50 Hz noise.'),
      Q('Digital Instruments and Data Acquisition', 'What is the maximum reading of a 3½-digit display?', ['999', '1999', '9999', '19999'], 1, 'The half digit can only be 0 or 1.'),
    ]),

  course('high-voltage-engineering', 'High Voltage Engineering', 'High Voltage', 'Advanced', 26,
    'Breakdown in gases, liquids and solids, generation and measurement of high voltages, overvoltages and insulation coordination.',
    ['high voltage', 'breakdown', 'insulation', 'lightning', 'impulse'],
    [
      M('Breakdown in Gases', 25, 'Ionisation, Townsend and streamer mechanisms, Paschen’s law and corona.', `
        Gases such as air and SF₆ are widely used as insulation. They break down when a strong electric field accelerates free electrons enough to ionise gas molecules.

        Ionisation processes: collision ionisation by electrons, photo-ionisation, thermal ionisation and secondary emission from the cathode.

        Townsend's theory: an electron accelerated by the field ionises molecules, releasing more electrons in an avalanche. The first Townsend coefficient α is the number of ionising collisions per unit length. Breakdown becomes self-sustaining when secondary processes (coefficient γ) supply new electrons: γ(e^(αd) − 1) = 1. This explains breakdown at low pressure and small gaps.

        Streamer theory explains breakdown at high pressure and longer gaps: the space charge of a large avalanche distorts the field so much that a fast, self-propagating streamer bridges the gap, explaining the very short breakdown times observed.

        Paschen's law: the breakdown voltage of a uniform field gap depends on the product of pressure and gap distance (pd). The curve has a minimum, about 330 V for air. Breakdown voltage rises at both very low and very high pressure, which is why vacuum and compressed gas are both good insulators.

        SF₆ is electronegative, capturing free electrons, so its dielectric strength is about 2.5–3 times that of air. It is used in gas-insulated switchgear (GIS) and breakers, but it is a potent greenhouse gas, so alternatives are being developed.

        Corona is partial breakdown around conductors in non-uniform fields, causing power loss, noise and radio interference on transmission lines.`),
      M('Breakdown in Liquids and Solids', 25, 'Liquid dielectrics, solid insulation breakdown mechanisms and partial discharges.', `
        Liquid dielectrics such as transformer oil both insulate and cool. Pure liquids break down by electronic mechanisms, but commercial liquids break down at much lower stress because of impurities:
        - Suspended particle theory: conducting particles align in the field and form a bridge.
        - Cavitation and bubble theory: gas bubbles, with lower strength, discharge and grow.
        - Moisture greatly reduces breakdown strength, so transformer oil is filtered, dried and tested regularly (for example a breakdown voltage test across a standard gap). Ester oils are biodegradable alternatives with better fire safety.

        Solid dielectrics such as porcelain, glass, polymers (polyethylene, XLPE, epoxy), paper and mica fail through several mechanisms:
        - Intrinsic breakdown: very fast, at extremely high fields, in pure material.
        - Electromechanical breakdown: electrostatic forces compress the material.
        - Thermal breakdown: dielectric losses heat the material, which increases conductivity and losses until it fails. This depends on voltage, frequency and cooling.
        - Electrochemical breakdown and ageing: chemical changes from partial discharges over time.
        - Treeing and tracking: branching channels form within solids (electrical and water treeing in cable insulation) or conductive paths along surfaces contaminated by moisture and dirt.

        Partial discharges (PD) are small discharges in voids or at surfaces that do not bridge the electrodes. They gradually erode insulation and are a key indicator of insulation condition. PD measurement, together with tan δ and insulation resistance tests, is used for condition monitoring of cables, transformers and machines.`),
      M('Generation of High Voltages and Currents', 30, 'Cascaded transformers, voltage multipliers, impulse generators.', `
        Testing equipment requires high voltages in the laboratory.

        High AC voltages:
        - Cascaded transformers connect several units in stages, each insulated at a higher potential, to reach a million volts or more.
        - Series resonant test systems tune a reactor with the capacitance of the test object, requiring far less input power and producing purer waveforms. They are well suited to testing long cables.

        High DC voltages:
        - Voltage doubler and Cockcroft–Walton multiplier circuits use diodes and capacitors in stages to multiply voltage. Ripple and voltage drop increase with the number of stages and load current.
        - Van de Graaff generators use a moving belt to carry charge, giving very stable voltages for physics research.
        - DC testing is used for HVDC equipment and cables.

        Impulse voltages simulate lightning and switching surges:
        - The standard lightning impulse is 1.2/50 µs: it rises to peak in 1.2 µs and falls to half value in 50 µs.
        - The standard switching impulse is 250/2500 µs.
        - The Marx generator charges a bank of capacitors in parallel through resistors and then discharges them in series by firing spark gaps, multiplying the voltage by the number of stages. Wave-shaping resistors set the front and tail times.

        Impulse current generators produce high currents, such as 8/20 µs waveforms, to test surge arresters. Tests on equipment include power-frequency withstand, lightning impulse withstand and partial discharge tests to standards from the IEC and BIS.`),
      M('Measurement of High Voltages and Currents', 25, 'Sphere gaps, dividers, electrostatic voltmeters and current measurement.', `
        High voltages cannot be measured directly with ordinary meters, so special methods scale them down or use breakdown phenomena.

        - Sphere gaps measure peak voltage (AC, DC or impulse) by finding the spacing at which breakdown occurs between two standard spheres, using tables corrected for air density. Accuracy is about ±3%. Ultraviolet irradiation reduces the variability of breakdown.
        - Uniform field gaps are more accurate but harder to make.
        - Electrostatic voltmeters measure the attractive force between electrodes, giving RMS readings with no current drawn.
        - Generating voltmeters measure field strength through a rotating vane, suited to DC measurement.
        - Peak voltmeters use capacitor and rectifier circuits (such as the Chubb–Fortescue method) to measure the peak of AC voltages.

        Voltage dividers reduce high voltages to measurable levels:
        - Resistive dividers suit DC and slow impulses.
        - Capacitive dividers suit AC and switching impulses.
        - Mixed (damped capacitor) dividers suit lightning impulses.
        The divider must have a fast response to reproduce impulse waveforms, and must be connected to digital recorders through matched coaxial cables.

        High currents are measured with:
        - current transformers for power frequency;
        - Rogowski coils, air-cored coils whose output is integrated to give current, ideal for impulse and fault currents;
        - coaxial shunts for fast impulse currents;
        - Hall effect devices and fibre-optic (magneto-optic) sensors, which give excellent isolation.

        Digital impulse analysers calculate peak values and time parameters automatically.`),
      M('Overvoltages and Insulation Coordination', 30, 'Lightning and switching surges, protection devices and coordination.', `
        Power system equipment must withstand overvoltages much higher than normal operating voltage.

        Lightning overvoltages:
        - A lightning stroke to a line or tower injects currents of tens of kiloamperes with microsecond rise times, producing travelling waves that move along lines at nearly the speed of light.
        - At junctions where surge impedance changes, waves are partly reflected and transmitted; at an open end the voltage doubles.
        - Direct strokes are reduced by overhead shield (earth) wires; back flashover occurs when the tower potential rises across the insulator because of high tower footing resistance, so low earthing resistance is important.

        Switching overvoltages arise from opening and closing breakers, such as energising long lines or interrupting small inductive currents. They dominate insulation design at extra-high voltages (above about 400 kV). Pre-insertion resistors and controlled switching reduce them.

        Temporary overvoltages at power frequency come from load rejection, the Ferranti effect and faults.

        Protection devices:
        - Surge arresters, now mostly metal oxide (zinc oxide) varistors without gaps, conduct heavily above a threshold voltage and limit the surge, then return to high resistance.
        - Rod gaps and spark gaps are simple but have variable breakdown.

        Insulation coordination selects the insulation strength of equipment and the protective levels of arresters so that overvoltages are limited safely and economically. Each equipment has a basic insulation level (BIL), its lightning impulse withstand voltage. The arrester protective level must be below the BIL with a protective margin, typically at least 20%. Arresters are placed close to transformers, because the voltage at the equipment rises with distance from the arrester.`),
    ],
    [
      Q('Breakdown in Gases', 'According to Paschen’s law, breakdown voltage depends on…', ['Current only', 'The product of pressure and gap distance', 'Frequency only', 'Electrode colour'], 1, 'Breakdown voltage is a function of pd.'),
      Q('Breakdown in Gases', 'Why does SF₆ have high dielectric strength?', ['It conducts well', 'It is electronegative, capturing free electrons', 'It is very hot', 'It is a liquid'], 1, 'Electron attachment suppresses avalanches.'),
      Q('Breakdown in Liquids and Solids', 'What greatly reduces the breakdown strength of transformer oil?', ['Cooling', 'Moisture and impurities', 'Filtering', 'Low voltage'], 1, 'Water and particles drastically weaken oil insulation.'),
      Q('Breakdown in Liquids and Solids', 'Which breakdown mechanism involves losses heating the dielectric until runaway?', ['Intrinsic', 'Thermal', 'Electromechanical', 'Streamer'], 1, 'Thermal breakdown occurs when heat generation exceeds dissipation.'),
      Q('Generation of High Voltages and Currents', 'What is the standard lightning impulse waveform?', ['250/2500 µs', '1.2/50 µs', '8/20 µs', '50 Hz sine'], 1, 'Front time 1.2 µs, time to half value 50 µs.'),
      Q('Generation of High Voltages and Currents', 'How does a Marx generator multiply voltage?', ['With transformers', 'Charging capacitors in parallel and discharging them in series', 'With a rotating belt', 'With diodes only'], 1, 'Spark gaps reconnect charged capacitors in series.'),
      Q('Measurement of High Voltages and Currents', 'What does a sphere gap measure?', ['RMS current', 'Peak voltage', 'Frequency', 'Resistance'], 1, 'Breakdown at a known spacing indicates the peak voltage.'),
      Q('Measurement of High Voltages and Currents', 'Which device measures impulse currents with an air-cored coil and integrator?', ['Current transformer', 'Rogowski coil', 'Sphere gap', 'Electrostatic voltmeter'], 1, 'Rogowski coils measure fast, high currents without saturation.'),
      Q('Overvoltages and Insulation Coordination', 'What happens to a travelling voltage wave at an open-circuited line end?', ['It disappears', 'It doubles', 'It halves', 'It becomes DC'], 1, 'Full positive reflection doubles the voltage.'),
      Q('Overvoltages and Insulation Coordination', 'What is BIL?', ['Battery Insulation Limit', 'Basic Insulation Level, the lightning impulse withstand voltage', 'Breaker Interrupting Load', 'Bus Isolation Line'], 1, 'BIL defines the equipment’s impulse withstand capability.'),
    ]),
]);
