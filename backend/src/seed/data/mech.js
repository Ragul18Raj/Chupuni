import { course, department, M, Q } from '../helpers.js';

export default department('MECH', [
  course('engineering-thermodynamics', 'Engineering Thermodynamics', 'Thermal Engineering', 'Beginner', 30,
    'Energy, work and heat, the laws of thermodynamics, properties of steam, entropy and power and refrigeration cycles.',
    ['thermodynamics', 'entropy', 'carnot', 'rankine cycle', 'refrigeration'],
    [
      M('Basic Concepts and the Zeroth Law', 20, 'Systems, properties, states, processes and temperature.', `
        Thermodynamics studies energy, its transformations and its relationship with the properties of matter.

        A system is the quantity of matter or region chosen for study; everything else is the surroundings, separated by a boundary.
        - A closed system (control mass) exchanges energy but not mass, like gas in a piston–cylinder.
        - An open system (control volume) exchanges both, like a turbine or compressor.
        - An isolated system exchanges neither.

        Properties describe a system's state. Intensive properties (pressure, temperature, density) do not depend on size; extensive properties (mass, volume, energy) do. Specific properties are extensive properties per unit mass.

        A process is a change from one state to another; a cycle returns to its initial state. A quasi-static process proceeds slowly enough that the system stays near equilibrium throughout. Named processes include isothermal (constant temperature), isobaric (constant pressure), isochoric (constant volume), adiabatic (no heat transfer) and polytropic (pVⁿ = constant).

        Thermodynamic equilibrium requires mechanical, thermal and chemical equilibrium.

        The zeroth law: if two bodies are each in thermal equilibrium with a third body, they are in thermal equilibrium with each other. This is the basis of temperature measurement with thermometers. The Kelvin scale is absolute: T(K) = T(°C) + 273.15.

        An ideal gas follows pV = mRT, where R is the specific gas constant (287 J/kg·K for air). Real gases deviate at high pressures and low temperatures.`),
      M('First Law of Thermodynamics', 25, 'Work, heat, internal energy, enthalpy and steady-flow devices.', `
        Energy crosses a system boundary as work or heat.
        - Work is done when a force acts through a distance. Boundary (displacement) work is W = ∫p dV. For an isobaric process W = p(V₂ − V₁); for an isothermal ideal gas process W = p₁V₁ ln(V₂/V₁); for a polytropic process W = (p₁V₁ − p₂V₂)/(n − 1).
        - Heat is energy transferred because of a temperature difference.
        - Both are path functions, depending on the process, not properties.
        By convention, heat added to a system and work done by a system are positive.

        The first law is conservation of energy. For a cycle, the net heat equals the net work. For a closed system undergoing a process: Q − W = ΔU, where U is internal energy, a property. For an ideal gas, ΔU = mcvΔT.

        Enthalpy H = U + pV is useful for flow processes; for an ideal gas, Δh = cpΔT. The ratio γ = cp/cv is 1.4 for air, and cp − cv = R.

        For an open system in steady flow, the steady-flow energy equation (SFEE) per unit mass is:
        q − w = (h₂ − h₁) + (V₂² − V₁²)/2 + g(z₂ − z₁).

        Applications:
        - Turbines produce work as enthalpy drops (w = h₁ − h₂ if adiabatic).
        - Compressors and pumps absorb work.
        - Nozzles convert enthalpy into kinetic energy; diffusers do the reverse.
        - Throttling valves keep enthalpy constant (h₁ = h₂).
        - Heat exchangers transfer heat between fluids with no work.

        A perpetual motion machine of the first kind, producing work without energy input, is impossible.`),
      M('Second Law and Entropy', 30, 'Heat engines, refrigerators, the Carnot cycle and entropy.', `
        The first law says energy is conserved, but not which processes can happen. The second law gives the direction of processes and limits the conversion of heat into work.

        Statements:
        - Kelvin–Planck: no heat engine operating in a cycle can produce work while exchanging heat with only one reservoir. Some heat must always be rejected, so no engine is 100% efficient.
        - Clausius: heat cannot flow from a colder body to a hotter body without external work. Refrigerators therefore need work input.
        The two statements are equivalent.

        Performance measures:
        - Heat engine thermal efficiency η = W/QH = 1 − QL/QH.
        - Refrigerator coefficient of performance COP = QL/W; heat pump COP = QH/W = 1 + COPref.

        The Carnot cycle, made of two reversible isothermal and two reversible adiabatic processes, is the most efficient cycle between two temperatures: η = 1 − TL/TH (in kelvin). An engine working between 600 K and 300 K can be at most 50% efficient. Real engines are less efficient because of irreversibilities such as friction, heat transfer across finite temperature differences, unrestrained expansion and mixing.

        Entropy S is a property defined by dS = δQ/T for a reversible process. The Clausius inequality, ∮δQ/T ≤ 0, leads to the principle of increase of entropy: the entropy of an isolated system never decreases, and entropy generation is zero only for reversible processes. Entropy is a measure of disorder and lost work potential.

        Exergy (availability) is the maximum useful work obtainable as a system comes into equilibrium with its surroundings; irreversibilities destroy exergy.`),
      M('Properties of Pure Substances and Steam', 25, 'Phase change, steam tables, dryness fraction and the Mollier chart.', `
        A pure substance has a fixed chemical composition in all phases, like water.

        When water is heated at constant pressure:
        1. Compressed (subcooled) liquid warms to the saturation temperature (100 °C at 1.013 bar).
        2. Saturated liquid begins to boil; temperature stays constant while it changes to vapour, absorbing latent heat (about 2,257 kJ/kg at atmospheric pressure).
        3. A wet steam mixture of liquid and vapour exists until all is vaporised as dry saturated steam.
        4. Further heating produces superheated steam at temperatures above saturation.

        Saturation temperature rises with pressure; this is why pressure cookers cook faster. At the critical point (about 221 bar and 374 °C for water), liquid and vapour become indistinguishable and there is no latent heat. At the triple point, solid, liquid and vapour coexist.

        The dryness fraction x is the mass of vapour divided by the total mass of the mixture. Properties of wet steam are calculated as:
        - h = hf + x·hfg,
        - v ≈ x·vg (neglecting liquid volume),
        - s = sf + x·sfg,
        where f refers to saturated liquid, g to saturated vapour and fg to the change between them.

        Steam tables list properties for saturated and superheated states. The Mollier (h–s) chart lets engineers read enthalpy changes in turbines and nozzles quickly, and T–s and p–v diagrams show processes visually.

        Dryness fraction is measured with throttling and separating calorimeters. Steam quality matters in turbines, because water droplets erode the blades; turbine exhaust is usually kept above about 88% dryness.`),
      M('Power and Refrigeration Cycles', 30, 'Rankine, Otto, Diesel, Brayton and vapour compression cycles.', `
        Practical machines approximate ideal thermodynamic cycles.

        Rankine cycle (steam power plants): a pump raises water pressure, the boiler converts it to high-pressure steam, the turbine expands the steam to produce work and the condenser condenses the exhaust. Efficiency is increased by:
        - higher boiler pressure and superheating (supercritical plants in India exceed 40% efficiency);
        - lower condenser pressure;
        - reheating steam between turbine stages, which also keeps exhaust steam drier;
        - regeneration with feedwater heaters using steam bled from the turbine.

        Gas power cycles (air-standard analysis):
        - Otto cycle (petrol engines): heat added at constant volume; η = 1 − 1/r^(γ−1), so efficiency rises with compression ratio r, limited by knocking (typically 8–12).
        - Diesel cycle: heat added at constant pressure, with higher compression ratios (15–22), so diesel engines are more efficient in practice. For the same compression ratio, Otto is more efficient than Diesel.
        - Dual cycle combines both.
        - Brayton cycle (gas turbines): isentropic compression, constant-pressure heat addition and expansion through a turbine; efficiency depends on the pressure ratio. Combined cycle plants use gas turbine exhaust to raise steam for a Rankine cycle, reaching about 60% efficiency.

        Vapour compression refrigeration (refrigerators and air conditioners): the compressor raises refrigerant pressure and temperature, the condenser rejects heat to the surroundings, the expansion valve throttles it to low pressure and temperature, and the evaporator absorbs heat from the cooled space. Refrigeration capacity is often stated in tons (1 TR ≈ 3.5 kW). Modern refrigerants such as R-32, R-290 and R-600a replace ozone-depleting CFCs and high global-warming HFCs.`),
    ],
    [
      Q('Basic Concepts and the Zeroth Law', 'Which law forms the basis of temperature measurement?', ['First law', 'Second law', 'Zeroth law', 'Third law'], 2, 'Thermal equilibrium with a thermometer defines temperature.'),
      Q('Basic Concepts and the Zeroth Law', 'A turbine with steam flowing through it is a…', ['Closed system', 'Open system', 'Isolated system', 'Adiabatic wall'], 1, 'Mass crosses the boundary, so it is a control volume.'),
      Q('First Law of Thermodynamics', 'In a throttling process, which property remains constant?', ['Pressure', 'Temperature', 'Enthalpy', 'Entropy'], 2, 'Throttling is isenthalpic: h₁ = h₂.'),
      Q('First Law of Thermodynamics', 'For a closed system, the first law is…', ['Q + W = ΔU', 'Q − W = ΔU', 'Q = W', 'ΔU = 0 always'], 1, 'Heat added minus work done equals the change in internal energy.'),
      Q('Second Law and Entropy', 'What is the maximum efficiency of an engine between 600 K and 300 K?', ['25%', '50%', '75%', '100%'], 1, 'η = 1 − 300/600 = 50%.'),
      Q('Second Law and Entropy', 'What happens to the entropy of an isolated system during a real process?', ['Decreases', 'Increases', 'Stays zero', 'Becomes negative'], 1, 'Irreversibilities generate entropy.'),
      Q('Properties of Pure Substances and Steam', 'What is the dryness fraction of dry saturated steam?', ['0', '0.5', '1', 'Greater than 1'], 2, 'All the mixture is vapour, so x = 1.'),
      Q('Properties of Pure Substances and Steam', 'Why do pressure cookers cook faster?', ['They use less water', 'Higher pressure raises the boiling (saturation) temperature', 'They remove air', 'Steam has no latent heat'], 1, 'Water boils at a higher temperature under pressure.'),
      Q('Power and Refrigeration Cycles', 'How does Otto cycle efficiency change with compression ratio?', ['Decreases', 'Increases', 'Unaffected', 'Becomes zero'], 1, 'η = 1 − 1/r^(γ−1).'),
      Q('Power and Refrigeration Cycles', 'Which component of a refrigerator absorbs heat from the cooled space?', ['Compressor', 'Condenser', 'Evaporator', 'Expansion valve'], 2, 'The evaporating refrigerant absorbs heat.'),
    ]),

  course('fluid-mechanics', 'Fluid Mechanics', 'Fluids', 'Intermediate', 30,
    'Fluid properties, statics, kinematics, Bernoulli’s equation, flow in pipes, boundary layers and fluid machines.',
    ['fluid mechanics', 'bernoulli', 'pipe flow', 'reynolds number', 'pumps'],
    [
      M('Fluid Properties and Statics', 25, 'Density, viscosity, surface tension, pressure measurement and buoyancy.', `
        A fluid is a substance that deforms continuously under shear stress, however small. Liquids and gases are both fluids.

        Properties:
        - Density ρ (water about 1,000 kg/m³, air about 1.2 kg/m³), specific weight γ = ρg and specific gravity relative to water.
        - Viscosity: resistance to shear. Newton's law of viscosity: τ = µ(du/dy), where µ is dynamic viscosity. Kinematic viscosity ν = µ/ρ. Liquid viscosity falls with temperature; gas viscosity rises. Fluids obeying this law are Newtonian (water, air); others, such as paint and blood, are non-Newtonian.
        - Surface tension causes capillary rise h = 4σ cos θ/(ρgd) in narrow tubes and makes droplets spherical.
        - Compressibility, measured by bulk modulus, and vapour pressure, important in cavitation.

        Fluid statics:
        - Pressure at a point acts equally in all directions (Pascal's law), which is used in hydraulic jacks and brakes.
        - Pressure increases with depth: p = ρgh.
        - Absolute pressure = gauge pressure + atmospheric pressure (101.325 kPa at sea level).
        - Manometers (piezometers, U-tube and differential manometers) and Bourdon gauges measure pressure.

        Forces on submerged surfaces: the total force on a plane surface is F = ρgAh̄ (h̄ is the depth of the centroid), acting at the centre of pressure, below the centroid. This is used to design dams, gates and tanks.

        Buoyancy (Archimedes' principle): a body immersed in a fluid experiences an upward force equal to the weight of fluid displaced. A floating body is stable if its metacentre lies above its centre of gravity (positive metacentric height), which is vital in ship design.`),
      M('Fluid Kinematics and Bernoulli’s Equation', 30, 'Types of flow, continuity, Bernoulli’s equation and flow measurement.', `
        Fluid kinematics describes motion without considering forces.

        Types of flow:
        - Steady (properties at a point do not change with time) or unsteady.
        - Uniform or non-uniform along the flow.
        - Laminar (smooth layers) or turbulent (chaotic mixing).
        - Compressible or incompressible; rotational or irrotational.
        Streamlines are lines tangent to velocity everywhere; in steady flow they coincide with pathlines and streaklines.

        Continuity equation (conservation of mass): for incompressible flow, Q = A₁V₁ = A₂V₂, so velocity increases where a pipe narrows.

        Bernoulli's equation (conservation of energy along a streamline for steady, incompressible, frictionless flow):
        p/(ρg) + V²/(2g) + z = constant,
        the sum of pressure head, velocity head and elevation head. Where velocity increases, pressure decreases. For real flows, a head loss term is added, and pumps and turbines add or remove head.

        Applications and flow measurement:
        - Venturimeter: a converging–diverging tube in which the pressure drop at the throat gives the flow rate, Q = Cd·A₁A₂√(2gh)/√(A₁² − A₂²), with Cd about 0.98.
        - Orifice meter: simpler and cheaper but with larger losses (Cd about 0.62).
        - Pitot tube: measures stagnation pressure to find local velocity, V = √(2gh), used in aircraft airspeed indicators.
        - Flow through a small orifice in a tank: Torricelli's theorem, V = √(2gh).

        The momentum equation, F = ρQ(V₂ − V₁), gives forces on pipe bends, nozzles and vanes from jets.`),
      M('Flow Through Pipes', 30, 'Reynolds number, laminar and turbulent flow, losses and pipe networks.', `
        Most industrial and municipal fluid transport occurs in pipes.

        The Reynolds number Re = ρVD/µ = VD/ν, the ratio of inertial to viscous forces, determines the flow regime in pipes:
        - Re < 2,000: laminar flow;
        - 2,000–4,000: transitional;
        - Re > 4,000: turbulent flow, which is most common in practice.

        Laminar pipe flow (Hagen–Poiseuille):
        - The velocity profile is parabolic, with maximum velocity twice the average.
        - Pressure drop is proportional to velocity: Δp = 32µLV/D².
        - Friction factor f = 64/Re.

        Turbulent flow has a flatter velocity profile, and friction depends on Re and relative roughness ε/D, read from the Moody chart or the Colebrook equation. Very rough pipes at high Re have friction independent of Re (fully rough flow).

        Major losses from friction: the Darcy–Weisbach equation, hf = fLV²/(2gD). Head loss rises with the square of velocity, so doubling flow quadruples losses in turbulent flow.

        Minor losses occur at fittings, bends, valves, entrances, exits and sudden expansions or contractions: hm = KV²/(2g). For a sudden expansion, hL = (V₁ − V₂)²/(2g); an exit loss equals the full velocity head.

        Pipe systems:
        - In series, the same flow passes through all pipes and losses add.
        - In parallel, the head loss is the same in each branch and flows add.
        - Networks are solved by the Hardy Cross method or software.

        The hydraulic gradient line and energy gradient line show pressure and total head along a pipe. Water hammer, a pressure surge caused by sudden valve closure, can burst pipes and is controlled with surge tanks and slow-closing valves.`),
      M('Boundary Layers and Dimensional Analysis', 25, 'Boundary layer theory, drag and lift, and similitude.', `
        When a fluid flows over a solid surface, the fluid at the surface does not slip (the no-slip condition). Velocity increases from zero at the wall to the free-stream velocity across a thin region called the boundary layer, where viscous effects are concentrated. Outside it, the flow can be treated as inviscid.

        Boundary layer features:
        - It grows thicker along the surface. On a flat plate, it starts laminar and becomes turbulent beyond a critical Reynolds number (about 5 × 10⁵).
        - Turbulent boundary layers are thicker and cause more skin friction, but they resist separation better.
        - Separation occurs when an adverse pressure gradient (pressure rising in the flow direction) slows the near-wall fluid until it reverses, creating a wake.

        Drag on bodies combines skin friction drag and pressure (form) drag: FD = ½CDρAV².
        - Streamlined bodies delay separation and have low pressure drag; bluff bodies have large wakes and high drag.
        - Golf ball dimples trip the boundary layer to turbulence, delaying separation and reducing drag.
        - Lift on aerofoils, FL = ½CLρAV², is produced by pressure differences between the surfaces. At high angles of attack, separation causes stall.

        Dimensional analysis reduces the number of variables using dimensionless groups, found by the Buckingham π theorem (n variables with m fundamental dimensions form n − m groups). Important groups:
        - Reynolds number (inertia/viscous), Froude number (inertia/gravity, for ships and open channels), Mach number (compressibility, for high-speed flow), Weber number (surface tension) and Euler number (pressure).

        Model testing uses similitude: geometric, kinematic and dynamic similarity, matching the relevant dimensionless number between model and prototype, as in wind tunnel and towing tank tests.`),
      M('Hydraulic Machines', 30, 'Turbines and pumps: types, performance and cavitation.', `
        Hydraulic machines convert energy between a fluid and a rotating shaft.

        Turbines extract energy from water:
        - Impulse turbines: the Pelton wheel uses high-velocity jets from nozzles striking buckets at atmospheric pressure. It suits high heads (above about 250 m) and low flows. Maximum efficiency occurs when bucket speed is about half the jet speed.
        - Reaction turbines run full of water with pressure changing across the runner:
          - Francis turbines (mixed flow) suit medium heads and are the most common type.
          - Kaplan turbines (axial flow, with adjustable blades) suit low heads and large flows.
          - A draft tube recovers kinetic energy at the outlet.
        - Specific speed Ns = N√P/H^(5/4) classifies turbines: Pelton has low specific speed, Francis medium and Kaplan high.

        Pumps add energy to fluids:
        - Centrifugal pumps use a rotating impeller to give the fluid velocity, which the casing (volute or diffuser) converts to pressure. They suit large flows at moderate heads and must be primed (filled with liquid) before starting. Performance curves show head, power and efficiency against flow. Pumps in series add head; pumps in parallel add flow.
        - Affinity laws: flow ∝ N, head ∝ N² and power ∝ N³, so reducing speed with a variable frequency drive saves large amounts of energy.
        - Positive displacement pumps (reciprocating, gear, screw) deliver a fixed volume per cycle, suit high pressures and viscous fluids, and need relief valves.

        Cavitation occurs when local pressure falls below the vapour pressure: vapour bubbles form and collapse violently, causing noise, vibration, loss of performance and pitting of impellers and runners. It is prevented by ensuring that the available net positive suction head (NPSH) exceeds the pump's required NPSH, for example by limiting suction lift.`),
    ],
    [
      Q('Fluid Properties and Statics', 'What happens to the viscosity of a liquid as temperature rises?', ['Increases', 'Decreases', 'Stays constant', 'Becomes infinite'], 1, 'Liquid molecules move more freely when warmer.'),
      Q('Fluid Properties and Statics', 'A floating body is stable when…', ['Metacentre is below centre of gravity', 'Metacentre is above centre of gravity', 'It is fully submerged', 'Buoyancy is zero'], 1, 'Positive metacentric height produces a restoring moment.'),
      Q('Fluid Kinematics and Bernoulli’s Equation', 'Water flows from a 0.2 m² section at 2 m/s into a 0.1 m² section. What is the new velocity?', ['1 m/s', '2 m/s', '4 m/s', '8 m/s'], 2, 'A₁V₁ = A₂V₂, so V₂ = 0.4/0.1 = 4 m/s.'),
      Q('Fluid Kinematics and Bernoulli’s Equation', 'Which instrument measures local velocity from stagnation pressure?', ['Venturimeter', 'Pitot tube', 'Orifice meter', 'Manometer only'], 1, 'The Pitot tube converts velocity head to pressure.'),
      Q('Flow Through Pipes', 'Pipe flow with Re = 1,500 is…', ['Laminar', 'Transitional', 'Turbulent', 'Supersonic'], 0, 'Re below about 2,000 indicates laminar flow.'),
      Q('Flow Through Pipes', 'What is the friction factor for laminar pipe flow?', ['0.02', '64/Re', 'Re/64', '16/Re²'], 1, 'For laminar flow, f = 64/Re.'),
      Q('Boundary Layers and Dimensional Analysis', 'Why do golf balls have dimples?', ['Decoration', 'To trigger turbulence and delay separation, reducing drag', 'To increase weight', 'To reduce lift'], 1, 'A turbulent boundary layer stays attached longer, shrinking the wake.'),
      Q('Boundary Layers and Dimensional Analysis', 'Which dimensionless number must match for ship model tests of wave resistance?', ['Reynolds', 'Froude', 'Mach', 'Weber'], 1, 'Gravity-driven waves scale with the Froude number.'),
      Q('Hydraulic Machines', 'Which turbine suits low heads and large flows?', ['Pelton', 'Francis', 'Kaplan', 'Turgo'], 2, 'Kaplan axial-flow turbines suit low heads.'),
      Q('Hydraulic Machines', 'By the affinity laws, halving pump speed reduces power to…', ['1/2', '1/4', '1/8', 'No change'], 2, 'Power ∝ N³, so (1/2)³ = 1/8.'),
    ]),

  course('theory-of-machines', 'Theory of Machines', 'Mechanisms', 'Intermediate', 30,
    'Mechanisms and linkages, velocity and acceleration analysis, cams, gears, flywheels, balancing and vibrations.',
    ['mechanisms', 'kinematics', 'gears', 'cams', 'vibrations'],
    [
      M('Mechanisms and Kinematic Chains', 25, 'Links, pairs, degrees of freedom and inversions.', `
        Theory of machines studies the relative motion between machine parts (kinematics) and the forces acting on them (dynamics).

        - A link (element) is a rigid body that forms part of a machine, such as a crank or connecting rod.
        - A kinematic pair is a connection between two links that allows relative motion: lower pairs have surface contact (revolute or turning pairs, prismatic or sliding pairs, screw pairs), and higher pairs have point or line contact (cam and follower, gear teeth).
        - A kinematic chain is an assembly of links and pairs; fixing one link makes it a mechanism, and a mechanism that transmits power is a machine.

        Degrees of freedom (mobility) for planar mechanisms follow Gruebler's (Kutzbach) equation:
        F = 3(n − 1) − 2j − h,
        where n is the number of links, j the number of lower pairs and h the number of higher pairs. F = 1 gives a constrained mechanism with one input; F = 0 gives a structure; F < 0 gives a statically indeterminate structure.

        The four-bar chain is the simplest and most common linkage. Grashof's law states that if s + l ≤ p + q (shortest plus longest link lengths no greater than the sum of the other two), at least one link can rotate fully.

        Inversions are obtained by fixing different links of a chain:
        - Four-bar chain inversions include the crank–rocker (beam engine), double crank (coupling rod of locomotives) and double rocker.
        - Single slider–crank chain inversions include the reciprocating engine, the Whitworth quick-return mechanism, the rotary engine and the oscillating cylinder engine.
        - Double slider–crank chains include the elliptical trammel and the Oldham coupling, which connects parallel shafts with a small offset.

        Quick-return mechanisms in shapers make the cutting stroke slow and the return stroke fast.`),
      M('Velocity and Acceleration Analysis', 30, 'Instantaneous centres, relative velocity and acceleration diagrams.', `
        Kinematic analysis finds the velocities and accelerations of all points in a mechanism for a given input motion. These are needed to calculate inertia forces.

        Instantaneous centre (I-centre) method:
        - At any instant, a link moving in a plane can be considered to rotate about a point called its instantaneous centre, which has zero velocity relative to the other link.
        - A mechanism with n links has n(n − 1)/2 I-centres.
        - The Aronhold–Kennedy theorem: the three I-centres of any three links lie on a straight line. This is used to locate I-centres that are not obvious.
        - The velocity of a point is ω multiplied by its distance from the I-centre.

        Relative velocity method:
        - For two points A and B on the same rigid link, the velocity of B relative to A is perpendicular to AB, with magnitude ω × AB.
        - Velocity polygons are drawn to scale from the known input velocity to find all unknowns.
        - For sliding pairs, the relative velocity is along the slide.

        Acceleration analysis: the acceleration of B relative to A has two components:
        - centripetal (radial), ω²·AB, directed from B towards A;
        - tangential, α·AB, perpendicular to AB.
        When a point slides along a rotating link, an extra Coriolis component 2ωv is added, perpendicular to the sliding direction. It is important in quick-return mechanisms.

        For the slider–crank of an engine, piston velocity is approximately v = ωr(sin θ + sin 2θ/(2n)), where n is the ratio of connecting rod length to crank radius. Analytical methods and software now automate these calculations.`),
      M('Cams and Gears', 30, 'Cam profiles and follower motions, gear terminology, trains and law of gearing.', `
        Cams convert rotary motion into a prescribed reciprocating or oscillating motion of a follower. They are used to open engine valves, in automatic machines and textile machinery.

        - Followers are classified by contact surface (knife-edge, roller, flat-faced, spherical) and motion (reciprocating or oscillating, radial or offset).
        - Common follower motions for the rise and return: uniform velocity (simple but causes infinite acceleration at the ends), simple harmonic motion, uniform acceleration and retardation (parabolic), and cycloidal motion, which has no sudden changes in acceleration and suits high speeds.
        - Cam profiles are drawn from displacement diagrams using the base circle, pitch curve and pressure angle (kept below about 30° to avoid jamming).

        Gears transmit motion and power between shafts positively, without slip.
        - Spur gears connect parallel shafts with straight teeth; helical gears have inclined teeth for smoother, quieter operation but produce axial thrust (double helical or herringbone gears cancel it); bevel gears connect intersecting shafts; worm gears connect perpendicular, non-intersecting shafts with large speed reductions; and rack and pinion converts rotation into linear motion.
        - Terminology: pitch circle, module m = d/T (pitch diameter divided by number of teeth), circular pitch πm, addendum (1m), dedendum (1.25m), pressure angle (usually 20°) and backlash.
        - The law of gearing: for a constant velocity ratio, the common normal at the point of contact must always pass through the pitch point. Involute profiles satisfy this and tolerate small centre-distance errors, so they are standard.
        - Interference and undercutting occur with too few teeth on the pinion (fewer than about 18 for 20° full-depth teeth).

        Gear trains: simple, compound, reverted (input and output shafts in line) and epicyclic (planetary) trains, which give large ratios compactly and are used in automatic gearboxes and differentials.`),
      M('Flywheels, Governors and Balancing', 25, 'Turning moment diagrams, governors and balancing of masses.', `
        Flywheels store kinetic energy, absorbing it when the engine supplies more than the load needs and releasing it when less, smoothing speed fluctuations within each cycle.
        - Turning moment diagrams plot engine torque against crank angle. The maximum fluctuation of energy ΔE is the largest area between the torque curve and the mean resisting torque.
        - The coefficient of fluctuation of speed Cs = (ωmax − ωmin)/ωmean.
        - The required flywheel moment of inertia is I = ΔE/(ω²Cs).
        Punching presses and single-cylinder engines need large flywheels.

        Governors regulate the mean speed of an engine over many cycles by adjusting the fuel or steam supply as the load changes.
        - Centrifugal governors such as the Watt, Porter, Proell and Hartnell (spring-loaded) types use rotating masses that move outward as speed increases.
        - Characteristics: sensitivity, stability, isochronism (constant equilibrium speed at all radii, which causes hunting) and effort and power.
        Electronic governors and engine control units now do this job in modern engines.

        Balancing reduces vibration from unbalanced rotating and reciprocating masses:
        - Rotating masses in one plane are balanced by a single counterweight so that Σmr = 0.
        - Masses in several planes require both force and couple balance (Σmr = 0 and Σmrl = 0), achieved with two balancing masses in chosen planes. Dynamic balancing machines balance car wheels and rotors.
        - Reciprocating masses produce primary forces (at engine speed) and secondary forces (at twice engine speed). They can be only partly balanced in single-cylinder engines. Multi-cylinder arrangements, such as inline six-cylinder engines, achieve good inherent balance.

        Gyroscopic couples act on rotating parts when their axis turns, affecting ships, aircraft and vehicles on curves.`),
      M('Mechanical Vibrations', 30, 'Free, damped and forced vibrations, resonance and isolation.', `
        Vibration is the oscillation of a system about an equilibrium position. It can cause noise, discomfort, wear and fatigue failure, but is also used usefully in vibratory compactors and conveyors.

        Free vibration of a single-degree-of-freedom spring–mass system:
        - The natural frequency is ωn = √(k/m) rad/s, or fn = (1/2π)√(k/m) Hz. A stiffer spring or smaller mass gives a higher frequency.
        - For a mass hanging on a spring with static deflection δ, fn = (1/2π)√(g/δ).
        - Springs in series combine like resistors in parallel (1/k = 1/k₁ + 1/k₂); springs in parallel add.
        - Torsional systems have ωn = √(kt/J), and transverse vibrations of shafts lead to critical (whirling) speeds, at which shafts deflect dangerously.

        Damped vibration: viscous damping c dissipates energy. The damping ratio ζ = c/(2√(km)) defines underdamped (ζ < 1, decaying oscillations), critically damped (ζ = 1) and overdamped (ζ > 1) responses. The logarithmic decrement measures damping from successive amplitudes.

        Forced vibration under a harmonic force:
        - The amplitude depends on the frequency ratio r = ω/ωn. Resonance occurs when r ≈ 1, where amplitude becomes very large, limited only by damping. Resonance famously contributed to the Tacoma Narrows Bridge collapse in 1940 (aeroelastic flutter) and must be avoided in machine foundations.
        - Vibration isolation: the transmissibility, the ratio of transmitted to applied force, is less than 1 only when r > √2. Isolators (rubber mounts, springs) therefore need a natural frequency well below the operating frequency.

        Multi-degree-of-freedom systems have several natural frequencies and mode shapes. Vibration monitoring of rotating machinery is a key predictive maintenance tool.`),
    ],
    [
      Q('Mechanisms and Kinematic Chains', 'A planar mechanism has 4 links and 4 revolute pairs. What are its degrees of freedom?', ['0', '1', '2', '3'], 1, 'F = 3(4 − 1) − 2×4 = 1.'),
      Q('Mechanisms and Kinematic Chains', 'Which mechanism is an inversion of the single slider–crank chain?', ['Elliptical trammel', 'Whitworth quick-return mechanism', 'Oldham coupling', 'Double rocker'], 1, 'The Whitworth mechanism inverts the slider–crank chain.'),
      Q('Velocity and Acceleration Analysis', 'How many instantaneous centres does a six-link mechanism have?', ['6', '12', '15', '30'], 2, 'n(n − 1)/2 = 6×5/2 = 15.'),
      Q('Velocity and Acceleration Analysis', 'When is a Coriolis acceleration component present?', ['For all rigid links', 'When a point slides along a rotating link', 'Only at rest', 'Only in gears'], 1, 'Sliding on a rotating link adds 2ωv.'),
      Q('Cams and Gears', 'Which follower motion has no sudden changes in acceleration and suits high speeds?', ['Uniform velocity', 'Simple harmonic', 'Cycloidal', 'Uniform acceleration'], 2, 'Cycloidal motion has zero acceleration at the ends.'),
      Q('Cams and Gears', 'A gear has module 4 mm and 30 teeth. What is its pitch diameter?', ['34 mm', '7.5 mm', '120 mm', '60 mm'], 2, 'd = m × T = 120 mm.'),
      Q('Flywheels, Governors and Balancing', 'What is the main function of a flywheel?', ['Control mean speed over many cycles', 'Reduce speed fluctuation within a cycle', 'Increase power', 'Balance reciprocating masses'], 1, 'It stores and releases energy within each cycle.'),
      Q('Flywheels, Governors and Balancing', 'What causes hunting in a governor?', ['Too much friction', 'Excessive sensitivity, such as isochronism', 'Low speed', 'Heavy flywheel'], 1, 'An over-sensitive governor oscillates around the mean speed.'),
      Q('Mechanical Vibrations', 'When does resonance occur?', ['When forcing frequency equals natural frequency', 'When damping is infinite', 'At zero speed', 'When mass is zero'], 0, 'Amplitude peaks when ω ≈ ωn.'),
      Q('Mechanical Vibrations', 'For effective vibration isolation, the frequency ratio must exceed…', ['0.5', '1', '√2', '10'], 2, 'Transmissibility is below 1 only when r > √2.'),
    ]),

  course('manufacturing-processes', 'Manufacturing Processes', 'Manufacturing', 'Beginner', 30,
    'Casting, forming, welding, machining and modern manufacturing methods including additive manufacturing.',
    ['casting', 'welding', 'machining', 'forming', 'additive manufacturing'],
    [
      M('Casting Processes', 25, 'Sand casting, patterns, gating, special casting methods and defects.', `
        Casting pours molten metal into a mould cavity, where it solidifies into the required shape. It can produce complex shapes in one step, from small parts to engine blocks weighing tonnes.

        Sand casting is the most widely used method:
        1. A pattern, a replica of the part, is made from wood, metal or plastic with allowances for shrinkage (the metal contracts as it cools), machining, draft (taper for removing the pattern) and distortion.
        2. Moulding sand (silica with clay binder and water) is packed around the pattern in a flask with two halves, the cope (top) and drag (bottom).
        3. Cores, made of sand, form internal cavities such as the water passages in engine blocks.
        4. The gating system (pouring basin, sprue, runners and gates) delivers metal smoothly, and risers act as reservoirs that feed metal to the casting as it shrinks during solidification.
        5. After solidification, the casting is removed (shake-out), cleaned (fettling) and inspected.

        Chvorinov's rule: solidification time t = B(V/A)², so risers are designed with a larger volume-to-area ratio than the casting so that they solidify last.

        Special casting processes:
        - Investment (lost-wax) casting gives excellent finish and precision for turbine blades and jewellery.
        - Die casting forces molten metal (aluminium, zinc) into steel dies under pressure for high-volume, thin-walled parts.
        - Centrifugal casting makes pipes and cylinder liners.
        - Shell moulding and permanent mould casting.

        Common defects: blowholes and gas porosity (trapped gases), shrinkage cavities (insufficient feeding), cold shuts (two metal streams failing to fuse), misruns (incomplete filling), hot tears and inclusions. Good design and process control prevent them.`),
      M('Metal Forming Processes', 25, 'Rolling, forging, extrusion, drawing and sheet metal working.', `
        Metal forming shapes metal by plastic deformation, without removing material. It improves strength by refining grain structure and creates favourable grain flow.

        - Hot working is done above the recrystallisation temperature: forces are lower and large deformations are possible, but surface finish and dimensional accuracy are poorer because of scaling.
        - Cold working is done below it: it produces better finish, accuracy and strength (through strain hardening) but needs larger forces and reduces ductility; annealing restores it.

        Bulk forming processes:
        - Rolling passes metal between rotating rolls to reduce thickness, producing plates, sheets, bars and structural sections. Most steel is rolled. Ring rolling and thread rolling are variations.
        - Forging compresses metal between dies with hammers or presses. Open-die forging makes simple shapes; closed (impression) die forging makes crankshafts, connecting rods and gears with excellent strength.
        - Extrusion pushes metal through a die to make long products with constant cross-sections, such as aluminium window frames and tubes. Direct and indirect (backward) extrusion are the main types.
        - Wire and bar drawing pulls metal through a die to reduce its diameter.

        Sheet metal processes:
        - Shearing operations: blanking (keeping the cut-out piece) and punching or piercing (keeping the sheet with the hole). Proper clearance between punch and die is about 5–10% of thickness.
        - Bending, with allowance for springback (elastic recovery).
        - Deep drawing forms cups and cans from flat blanks; the limiting draw ratio is about 2.
        - Stretch forming, spinning and hydroforming.

        Presses (mechanical and hydraulic) and progressive dies produce sheet metal parts at high rates for vehicles and appliances.`),
      M('Joining Processes: Welding', 30, 'Fusion and solid-state welding, brazing, soldering and weld defects.', `
        Welding joins materials by fusion or pressure, producing a permanent joint that can be as strong as the base metal.

        Fusion welding processes:
        - Gas welding (oxy-acetylene) uses a flame of about 3,200 °C. Neutral, oxidising and carburising flames suit different metals.
        - Shielded metal arc welding (SMAW, stick welding) uses a consumable flux-coated electrode; the flux forms a gas shield and slag that protect the weld. It is versatile and widely used in construction.
        - Gas metal arc welding (GMAW, MIG) feeds a continuous wire electrode with inert or active shielding gas. It is fast and easily automated, popular in automotive manufacturing.
        - Gas tungsten arc welding (GTAW, TIG) uses a non-consumable tungsten electrode with argon shielding, giving high-quality welds in thin sections, aluminium and stainless steel.
        - Submerged arc welding (SAW) buries the arc under granular flux for thick plates, ships and pipes.
        - Resistance welding (spot and seam) passes current through overlapping sheets, generating heat by I²Rt; car bodies have thousands of spot welds.
        - High-energy processes: laser and electron beam welding give deep, narrow welds with little distortion.

        Solid-state welding joins without melting: friction welding, friction stir welding (excellent for aluminium), ultrasonic, explosive and diffusion welding.

        Brazing and soldering join parts with a filler metal that melts below the base metal's melting point: brazing above 450 °C, soldering below. They suit dissimilar metals and electronics.

        The heat-affected zone (HAZ) around a weld has altered properties. Defects include porosity, cracks, slag inclusions, lack of fusion, incomplete penetration, undercut and distortion. Inspection uses visual checks, dye penetrant, magnetic particle, ultrasonic and radiographic testing.`),
      M('Machining Processes', 30, 'Metal cutting theory, lathe, milling, drilling, grinding and tool life.', `
        Machining removes material as chips with a cutting tool to achieve precise dimensions and good surface finish.

        Metal cutting theory:
        - Orthogonal cutting (edge perpendicular to motion) and oblique cutting (inclined edge) are analysed with rake angle, clearance angle and shear angle. Merchant's circle relates the cutting forces.
        - Chips may be continuous (ductile materials, high speed), discontinuous (brittle materials such as cast iron) or continuous with a built-up edge, which spoils surface finish.
        - Cutting parameters: cutting speed (m/min), feed (mm/rev) and depth of cut (mm). The material removal rate in turning is roughly speed × feed × depth.
        - Tool materials: high-speed steel, cemented carbides (most widely used, often coated with TiN or Al₂O₃), ceramics, cubic boron nitride (CBN) and diamond.
        - Taylor's tool life equation: VT^n = C. Tool life falls rapidly as cutting speed increases (n ≈ 0.1–0.15 for HSS, 0.2–0.4 for carbides). Tool wear forms include flank wear and crater wear.
        - Cutting fluids cool and lubricate, improving tool life and finish.

        Machine tools:
        - Lathe: rotates the workpiece against a single-point tool for turning, facing, taper turning, threading and boring.
        - Milling machine: a rotating multi-point cutter removes material from a workpiece fed past it; up-milling and down-milling (climb milling) differ in chip formation.
        - Drilling, boring, reaming (finishing holes) and tapping.
        - Shaping, planing and broaching.
        - Grinding uses abrasive wheels for very fine finishes and tight tolerances, even on hardened steel.

        Unconventional machining processes include electrical discharge machining (EDM), electrochemical machining (ECM), laser and water jet cutting and ultrasonic machining, used for hard materials and complex shapes.`),
      M('Modern Manufacturing: CNC and Additive Manufacturing', 25, 'Powder metallurgy, plastics processing, CNC and 3D printing.', `
        Modern manufacturing combines new processes with automation.

        Powder metallurgy compacts metal powders in dies and sinters them below their melting point. It makes near-net-shape parts with little waste, such as self-lubricating porous bearings, gears and cutting tool inserts (cemented carbides). Metal injection moulding extends it to small complex parts.

        Plastics processing:
        - Injection moulding forces molten thermoplastic into moulds for high-volume parts such as bottle caps and housings.
        - Extrusion makes pipes and profiles; blow moulding makes bottles; thermoforming shapes heated sheets; compression moulding suits thermosets.
        - Composites such as glass and carbon fibre reinforced plastics are made by hand lay-up, filament winding, pultrusion and resin transfer moulding.

        CNC (computer numerical control) machine tools follow programmed instructions (G-codes and M-codes) generated manually or by CAM software. They offer high accuracy, repeatability and flexibility, with automatic tool changers. Multi-axis machining centres produce complex aerospace and mould parts.

        Additive manufacturing (3D printing) builds parts layer by layer from digital models:
        - Fused deposition modelling (FDM) extrudes thermoplastic filament, widely used for prototypes.
        - Stereolithography (SLA) cures liquid resin with light for fine detail.
        - Selective laser sintering (SLS) and metal powder bed fusion (selective laser melting) fuse powder with lasers for functional plastic and metal parts.
        - Directed energy deposition adds metal to repair parts.
        Advantages: complex geometries (internal channels, lattices), customisation such as medical implants, rapid prototyping and less waste. Limitations: speed, cost per part at high volumes, size, surface finish and anisotropic properties.

        Industry 4.0 connects machines with sensors, data analytics and digital twins to create smart factories.`),
    ],
    [
      Q('Casting Processes', 'Why are risers used in sand casting?', ['To decorate the casting', 'To feed molten metal as the casting shrinks during solidification', 'To cool the mould', 'To hold the pattern'], 1, 'Risers compensate for solidification shrinkage.'),
      Q('Casting Processes', 'Which casting process is best for turbine blades and jewellery?', ['Sand casting', 'Investment casting', 'Centrifugal casting', 'Die casting'], 1, 'Investment casting gives precision and fine finish.'),
      Q('Metal Forming Processes', 'Hot working is performed…', ['Below room temperature', 'Above the recrystallisation temperature', 'At the melting point', 'Only on plastics'], 1, 'Hot working avoids strain hardening by working above recrystallisation temperature.'),
      Q('Metal Forming Processes', 'In blanking, which part is kept?', ['The sheet with the hole', 'The cut-out piece', 'Both are scrap', 'The die'], 1, 'Blanking keeps the punched-out piece.'),
      Q('Joining Processes: Welding', 'Which welding process uses a non-consumable tungsten electrode?', ['MIG', 'TIG', 'SMAW', 'SAW'], 1, 'GTAW (TIG) uses tungsten with inert gas shielding.'),
      Q('Joining Processes: Welding', 'Brazing differs from soldering because brazing uses filler melting…', ['Below 450 °C', 'Above 450 °C', 'At the base metal melting point', 'Without heat'], 1, 'Brazing fillers melt above 450 °C; soldering below.'),
      Q('Machining Processes', 'According to Taylor’s equation, increasing cutting speed…', ['Increases tool life', 'Reduces tool life', 'Has no effect', 'Doubles tool life'], 1, 'VT^n = C, so higher V means lower T.'),
      Q('Machining Processes', 'Which chip type forms when machining brittle cast iron?', ['Continuous', 'Discontinuous', 'Built-up edge', 'Spiral'], 1, 'Brittle materials fracture into small segments.'),
      Q('Modern Manufacturing: CNC and Additive Manufacturing', 'Which 3D printing process extrudes thermoplastic filament?', ['SLA', 'FDM', 'SLS', 'EDM'], 1, 'Fused deposition modelling extrudes filament layer by layer.'),
      Q('Modern Manufacturing: CNC and Additive Manufacturing', 'What do G-codes control in CNC machines?', ['Payroll', 'Tool movements and machining operations', 'Coolant colour', 'Electricity bills'], 1, 'G-codes specify motions such as linear and circular interpolation.'),
    ]),

  course('heat-and-mass-transfer', 'Heat & Mass Transfer', 'Thermal Engineering', 'Advanced', 30,
    'Conduction, convection and radiation, fins, heat exchangers, boiling and condensation, and mass transfer.',
    ['heat transfer', 'conduction', 'convection', 'radiation', 'heat exchangers'],
    [
      M('Conduction', 30, 'Fourier’s law, thermal resistance, composite walls and transient conduction.', `
        Heat transfer studies the rate at which heat moves because of temperature differences, by conduction, convection and radiation.

        Conduction is heat transfer through a material by molecular interaction and free electrons, without bulk motion.

        Fourier's law: q = −kA(dT/dx), where k is thermal conductivity. Metals conduct well (copper about 400 W/m·K), while insulators conduct poorly (glass wool about 0.04 W/m·K). Gases have low conductivity, so trapped air makes good insulation.

        Thermal resistance simplifies steady conduction, like electrical resistance:
        - Plane wall: R = L/(kA), and Q = ΔT/R.
        - Composite walls: resistances add in series (layers) or combine in parallel.
        - Cylinder (pipe): R = ln(r₂/r₁)/(2πkL).
        - Sphere: R = (r₂ − r₁)/(4πk·r₁r₂).
        - Contact resistance arises at imperfect interfaces.

        Critical radius of insulation: adding insulation to a small pipe or wire can increase heat loss up to a critical radius rc = k/h for cylinders, because the outer surface area grows. This is useful for electric cables, which need to lose heat.

        The general heat conduction equation includes heat generation and transient effects. Thermal diffusivity α = k/(ρc) measures how quickly temperature changes spread.

        Transient conduction:
        - When the Biot number Bi = hLc/k < 0.1, internal resistance is negligible and the lumped capacitance method applies: the temperature decays exponentially with time constant ρVc/(hA). This applies to small metal parts quenched in oil or thermocouple junctions.
        - Otherwise, Heisler charts or numerical methods (finite differences) are used, with the Fourier number α·t/L² as the dimensionless time.`),
      M('Convection', 30, 'Newton’s law of cooling, boundary layers, forced and natural convection correlations.', `
        Convection is heat transfer between a surface and a moving fluid, combining conduction at the surface with fluid motion.

        Newton's law of cooling: Q = hA(Ts − T∞), where h is the convective heat transfer coefficient. Typical h values: free convection in air 5–25 W/m²·K; forced convection in air 25–250; forced convection in water 100–20,000; boiling and condensation 2,500–100,000 W/m²·K.

        Thermal boundary layers develop alongside velocity boundary layers. The Prandtl number Pr = ν/α compares momentum diffusion with heat diffusion (about 0.7 for air, 7 for water, very high for oils).

        Forced convection is driven by fans or pumps. Correlations relate the Nusselt number Nu = hL/k (dimensionless heat transfer coefficient) to the Reynolds and Prandtl numbers:
        - Laminar flow over a flat plate: Nu = 0.664 Re^½ Pr^⅓ (average).
        - Turbulent flow in tubes: the Dittus–Boelter equation, Nu = 0.023 Re^0.8 Pr^n, with n = 0.4 for heating and 0.3 for cooling.
        - Fully developed laminar flow in a tube with constant wall temperature: Nu = 3.66.
        Turbulence increases heat transfer greatly.

        Natural (free) convection is driven by buoyancy, as heated fluid becomes lighter and rises. The Grashof number Gr = gβΔTL³/ν² measures buoyancy against viscosity, and the Rayleigh number Ra = Gr·Pr determines laminar or turbulent free convection. Correlations take the form Nu = C·Ra^n (n = ¼ laminar, ⅓ turbulent).

        Examples: cooling of electronic components, radiators, room heating, transformers, and air flow around buildings. The Reynolds analogy links friction and heat transfer.`),
      M('Radiation', 25, 'Black and grey bodies, Stefan–Boltzmann law, view factors and radiation exchange.', `
        Thermal radiation is energy emitted as electromagnetic waves by all bodies above absolute zero. It needs no medium and travels through a vacuum, which is how the Sun heats the Earth.

        Black body radiation:
        - A black body absorbs all incident radiation and emits the maximum possible at each temperature.
        - Stefan–Boltzmann law: Eb = σT⁴, where σ = 5.67 × 10⁻⁸ W/m²·K⁴. Doubling absolute temperature increases emission 16 times, so radiation dominates at high temperatures, in furnaces and boilers.
        - Planck's law gives the spectral distribution, and Wien's displacement law gives the wavelength of maximum emission, λmax·T = 2,898 µm·K. The Sun (about 5,800 K) peaks in visible light, while room-temperature objects peak in the infrared at about 10 µm.

        Real surfaces:
        - Emissivity ε (0 to 1) compares emission with a black body. Polished metals have low emissivity (about 0.05); paints and oxidised surfaces are high (about 0.9).
        - Absorptivity α, reflectivity ρ and transmissivity τ satisfy α + ρ + τ = 1; for opaque surfaces τ = 0.
        - Kirchhoff's law: at thermal equilibrium, ε = α. Grey bodies have emissivity independent of wavelength.

        Radiation exchange:
        - The view (shape) factor Fij is the fraction of radiation leaving surface i that reaches surface j. Reciprocity: AiFij = AjFji; summation: ΣFij = 1.
        - Net exchange between two large parallel grey plates: q = σ(T₁⁴ − T₂⁴)/(1/ε₁ + 1/ε₂ − 1).
        - Radiation shields, thin low-emissivity sheets between surfaces, greatly reduce exchange; a vacuum flask uses silvered walls.

        Gases such as CO₂ and water vapour absorb and emit in specific bands, the basis of the greenhouse effect.`),
      M('Fins and Heat Exchangers', 30, 'Extended surfaces, heat exchanger types, LMTD and effectiveness–NTU methods.', `
        Fins (extended surfaces) increase the surface area for convection, enhancing heat transfer where h is low, such as on air-cooled motorcycle engines, transformers and heat sinks for electronics.

        - Fin performance depends on m = √(hP/(kA)), where P is the perimeter and A the cross-sectional area.
        - Fin efficiency is the actual heat transfer divided by the heat transfer if the whole fin were at the base temperature.
        - Fin effectiveness compares heat transfer with and without the fin; fins are worthwhile only if effectiveness is well above 1 (usually above 2).
        - Fins are most useful with high-conductivity materials (aluminium, copper), thin and closely spaced, on the side of the lower heat transfer coefficient.

        Heat exchangers transfer heat between two fluids:
        - Double-pipe exchangers with parallel flow or counter flow. Counter flow is more effective, because it maintains a larger average temperature difference and allows the cold fluid to leave hotter than the hot fluid's outlet.
        - Shell-and-tube exchangers, widely used in power plants and process industries, with baffles to increase turbulence.
        - Compact exchangers such as plate heat exchangers and car radiators (cross flow, with fins).
        - Regenerators store and release heat periodically.

        Design methods:
        - The overall heat transfer coefficient U combines convection on both sides, wall conduction and fouling resistances (deposits that reduce performance over time).
        - Log mean temperature difference (LMTD) method: Q = UA·ΔTlm, with correction factors for multi-pass and cross-flow arrangements. Used when inlet and outlet temperatures are known.
        - Effectiveness–NTU method: effectiveness ε = Q/Qmax, related to NTU = UA/Cmin and the capacity ratio. Used when outlet temperatures are unknown.`),
      M('Boiling, Condensation and Mass Transfer', 25, 'Phase-change heat transfer and diffusion and convective mass transfer.', `
        Phase-change heat transfer achieves very high heat transfer coefficients with small temperature differences.

        Boiling occurs when a surface is hotter than the liquid's saturation temperature. The boiling curve (Nukiyama) shows heat flux against excess temperature:
        1. Natural convection boiling at small excess temperatures.
        2. Nucleate boiling: bubbles form at surface sites and detach, stirring the liquid; heat flux rises steeply. This is the desired regime in boilers and evaporators.
        3. The critical heat flux (burnout point) is the maximum. Beyond it, a vapour film begins to insulate the surface.
        4. Transition boiling and then film boiling, where heat flux is low and surface temperature can rise dangerously, which can melt heater elements or damage boiler tubes.
        Flow boiling occurs in tubes of boilers and nuclear reactors.

        Condensation occurs when vapour contacts a surface below its saturation temperature:
        - Filmwise condensation forms a continuous liquid film that resists heat transfer. Nusselt's theory analyses it for vertical plates and tubes.
        - Dropwise condensation, on non-wetting surfaces, gives heat transfer coefficients several times higher but is hard to sustain.
        - Non-condensable gases such as air drastically reduce condensation rates, so condensers are vented.

        Mass transfer is the movement of a species from high to low concentration.
        - Fick's law of diffusion: the mass flux is jA = −DAB(dCA/dx), analogous to Fourier's law, where DAB is the diffusion coefficient.
        - Convective mass transfer uses the mass transfer coefficient, with the Sherwood number (analogous to Nusselt) and the Schmidt number Sc = ν/D (analogous to Prandtl).
        - The heat–mass transfer analogy (Chilton–Colburn) lets heat transfer correlations predict mass transfer.

        Applications include evaporation, drying, humidification, cooling towers, distillation and absorption.`),
    ],
    [
      Q('Conduction', 'What is the thermal resistance of a plane wall?', ['kA/L', 'L/(kA)', 'hA', '1/(hA) + k'], 1, 'R = L/(kA).'),
      Q('Conduction', 'The lumped capacitance method is valid when the Biot number is…', ['Greater than 10', 'Less than 0.1', 'Exactly 1', 'Infinite'], 1, 'Bi < 0.1 means uniform internal temperature.'),
      Q('Convection', 'What does the Nusselt number represent?', ['Ratio of buoyancy to viscous forces', 'Dimensionless convective heat transfer coefficient', 'Ratio of momentum to heat diffusion', 'Flow regime'], 1, 'Nu = hL/k compares convection to conduction.'),
      Q('Convection', 'Which dimensionless number governs natural convection along with Prandtl number?', ['Reynolds', 'Grashof', 'Mach', 'Froude'], 1, 'Grashof measures buoyancy against viscosity.'),
      Q('Radiation', 'If a black body’s absolute temperature doubles, its emissive power increases…', ['2 times', '4 times', '8 times', '16 times'], 3, 'Eb ∝ T⁴, so 2⁴ = 16.'),
      Q('Radiation', 'Kirchhoff’s law states that at thermal equilibrium…', ['Emissivity = reflectivity', 'Emissivity = absorptivity', 'Absorptivity = 0', 'Transmissivity = 1'], 1, 'A good absorber is a good emitter.'),
      Q('Fins and Heat Exchangers', 'Which heat exchanger arrangement is most effective?', ['Parallel flow', 'Counter flow', 'Both equal', 'No flow'], 1, 'Counter flow maintains a larger average temperature difference.'),
      Q('Fins and Heat Exchangers', 'Which method is preferred when outlet temperatures are unknown?', ['LMTD', 'Effectiveness–NTU', 'Lumped capacitance', 'Fourier’s law'], 1, 'ε–NTU avoids iteration with unknown outlets.'),
      Q('Boiling, Condensation and Mass Transfer', 'Which boiling regime is desired in boilers?', ['Film boiling', 'Nucleate boiling', 'Transition boiling', 'No boiling'], 1, 'Nucleate boiling gives high heat flux at small temperature difference.'),
      Q('Boiling, Condensation and Mass Transfer', 'Fick’s law of diffusion is analogous to…', ['Newton’s second law', 'Fourier’s law of conduction', 'Ohm’s law only', 'Bernoulli’s equation'], 1, 'Both relate flux to a gradient.'),
    ]),

  course('machine-design', 'Machine Design', 'Design', 'Advanced', 32,
    'Design machine elements for strength and life: failure theories, fatigue, joints, shafts, springs, bearings and gears.',
    ['machine design', 'fatigue', 'shafts', 'bearings', 'failure theories'],
    [
      M('Design Process, Materials and Failure Theories', 30, 'The design process, material selection, factor of safety and theories of failure.', `
        Machine design creates machine elements and systems that perform their function safely, reliably and economically.

        The design process: recognise the need, define the problem and specifications, synthesise concepts, analyse and optimise, evaluate (prototypes and tests) and present the design. It is iterative.

        Material selection balances strength, stiffness, toughness, hardness, fatigue and wear resistance, machinability, weight, corrosion resistance and cost. Common materials are plain carbon steels (such as 40C8), alloy steels (Cr, Ni, Mo), cast iron (good damping and compressive strength, used for machine beds), aluminium alloys, copper alloys and polymers. Indian standards designate steels by carbon content and alloying elements.

        Preferred numbers, standardisation and tolerances (limits and fits: clearance, transition and interference fits, in the ISO system such as H7/g6) enable interchangeability.

        Factor of safety: allowable stress = failure stress/FS. It accounts for uncertainty in loads, material properties, manufacturing and analysis; typically 1.5–3 for ductile materials under steady loads, higher for brittle materials and shock loads.

        Theories of failure under combined stresses:
        - Maximum principal stress theory (Rankine): suitable for brittle materials.
        - Maximum shear stress theory (Tresca, Guest): failure when τmax reaches Syt/2. Conservative and simple for ductile materials.
        - Distortion energy theory (von Mises–Hencky): failure when von Mises stress reaches yield. It agrees best with experiments for ductile materials.
        - Maximum strain and strain energy theories are less used.

        Stress concentration at holes, notches, keyways and fillets raises local stress by a factor Kt; generous fillets and gradual changes reduce it.`),
      M('Fatigue and Design for Variable Loads', 30, 'Endurance limit, S–N curves, modifying factors and fatigue criteria.', `
        Most machine failures are fatigue failures: parts break under fluctuating stresses well below their static strength after many cycles. Fatigue cracks start at stress concentrations or surface defects, grow slowly with each cycle (leaving beach marks) and then cause sudden fracture.

        The S–N (Wöhler) curve plots stress amplitude against the number of cycles to failure. Steels show an endurance limit Se, a stress below which they survive indefinitely (about 10⁶–10⁷ cycles); for steels, the endurance limit of a polished specimen is roughly half the ultimate tensile strength (Se' ≈ 0.5Sut). Aluminium alloys have no true endurance limit.

        The endurance limit of a real part is reduced by modifying (Marin) factors:
        Se = Ka·Kb·Kc·Kd·Se',
        accounting for surface finish (machined and forged surfaces are much worse than polished), size, reliability and temperature. The fatigue stress concentration factor Kf = 1 + q(Kt − 1) uses notch sensitivity q.

        Fluctuating stresses are described by mean stress σm and alternating stress σa. Fatigue criteria for combined mean and alternating stress:
        - Soderberg line (conservative, based on yield): σa/Se + σm/Syt = 1/FS.
        - Goodman line (widely used, based on ultimate strength): σa/Se + σm/Sut = 1/FS.
        - Gerber parabola (closest to test data).

        Cumulative damage under varying loads is estimated with Miner's rule: Σ(ni/Ni) = 1 at failure.

        Improving fatigue life: generous fillet radii, smooth surface finish, avoiding sharp corners, shot peening and surface rolling (introducing compressive residual stresses), surface hardening and avoiding corrosion.`),
      M('Joints, Shafts and Couplings', 30, 'Bolted and welded joints, shaft design, keys and couplings.', `
        Machine elements are joined permanently or temporarily.

        Threaded fasteners (bolts, screws and studs):
        - Bolts are designed for tensile stress on the core (stress) area. Preload (initial tightening) keeps joints tight under fluctuating loads, reducing the fatigue load carried by the bolt.
        - Eccentrically loaded bolted joints carry direct shear plus torsional shear or tension from the moment, with the most heavily loaded bolt governing design.
        - Locking devices (lock nuts, spring washers) prevent loosening under vibration.
        - Power screws (square and ACME threads) convert rotation into linear motion in screw jacks and lathes; they are self-locking if the friction angle exceeds the helix angle, with efficiency below 50%.

        Welded joints: butt welds and fillet welds. Fillet welds are designed on the throat area (0.707 × leg size) in shear; eccentric loads add torsional or bending stresses. Riveted joints are now rare except in some structures.

        Shafts transmit power and carry bending loads from gears and pulleys.
        - Combined bending and torsion: by maximum shear stress theory, the equivalent torque is Te = √(M² + T²); by maximum normal stress theory, the equivalent moment is Me = ½(M + √(M² + T²)). Shock and fatigue factors (Km, Kt) are applied, as in the ASME code.
        - Power P = 2πNT/60.
        - Shafts are also checked for torsional and lateral rigidity and critical speeds.

        Keys transmit torque between shafts and hubs: sunk (rectangular) keys are designed for shear and crushing; splines carry higher torques. Couplings connect shafts: rigid (flange, muff) couplings need accurate alignment; flexible couplings (bushed pin, Oldham, universal joints) tolerate misalignment and absorb shock.`),
      M('Springs, Brakes and Clutches', 25, 'Helical and leaf springs, friction clutches and brakes.', `
        Springs store energy, absorb shock, apply forces and control motion.

        Helical compression springs:
        - Shear stress: τ = K·8PD/(πd³), where D is the mean coil diameter, d the wire diameter and K the Wahl factor, which corrects for curvature and direct shear: K = (4C − 1)/(4C − 4) + 0.615/C, with spring index C = D/d (preferably 6–12).
        - Deflection: δ = 8PD³N/(Gd⁴), where N is the number of active coils, so stiffness k = Gd⁴/(8D³N).
        - Design checks include solid length, buckling of long springs (free length to diameter ratio), surge (resonance of coils) and fatigue.
        - Springs in series and parallel combine like electrical resistances inverted.
        Leaf springs (laminated) are used in vehicle suspensions; graduated leaves and nipping (pre-stressing) equalise stresses. Torsion springs, disc (Belleville) springs and spiral springs serve other functions.

        Friction clutches connect and disconnect shafts while running:
        - Single-plate and multi-plate clutches are analysed by uniform pressure theory (new clutches) or uniform wear theory (worn clutches, more conservative). Torque capacity is T = µWRm·n, where n is the number of friction surfaces.
        - Cone clutches use a wedge action to increase normal force.
        - Centrifugal clutches engage automatically above a certain speed.

        Brakes absorb kinetic energy as heat:
        - Block (shoe) brakes, band brakes and internal expanding shoe brakes (drum brakes) use friction. Self-energising arrangements increase braking torque, but self-locking must be avoided.
        - Disc brakes dissipate heat better and resist fade, used in modern vehicles.
        - Design considers braking torque, heat dissipation, temperature rise and lining wear.`),
      M('Bearings and Gear Design', 30, 'Sliding and rolling contact bearings and design of spur and helical gears.', `
        Bearings support rotating shafts and reduce friction.

        Sliding contact (journal) bearings:
        - Hydrodynamic lubrication: the rotating shaft drags oil into a converging wedge, building pressure that separates the surfaces completely. The Petroff equation and the Sommerfeld number (µN/p)(r/c)² characterise performance.
        - The Stribeck (µN/p) curve shows boundary, mixed and hydrodynamic lubrication regimes.
        - Materials such as babbitt (white metal), bronze and polymers are chosen for embeddability and conformability.
        - They suit high loads, high speeds and shock, as in engine crankshafts and turbines, and run quietly.

        Rolling contact bearings (ball and roller bearings):
        - Deep groove ball bearings take radial and some axial load; angular contact bearings take combined loads; cylindrical roller bearings take heavy radial loads; tapered roller bearings take combined loads (wheel hubs); thrust bearings take axial loads.
        - Selection uses the basic dynamic load rating C: life L10 = (C/P)^p million revolutions, where p = 3 for ball and 10/3 for roller bearings, and P is the equivalent dynamic load combining radial and axial loads. L10 is the life that 90% of bearings will reach.
        - Static load rating, lubrication (grease or oil), sealing and mounting are also considered.

        Gear design:
        - The Lewis equation estimates bending strength of teeth: σ = Ft/(b·m·Y), with Y the Lewis form factor. Velocity (Barth) factors account for dynamic effects.
        - Buckingham's equation estimates the dynamic load more accurately.
        - Surface (wear) strength is checked with Hertzian contact stress, since pitting is a common failure mode.
        - The AGMA and ISO standards give detailed rating methods, including load distribution, service and reliability factors.
        - Gear materials are often case-hardened alloy steels.`),
    ],
    [
      Q('Design Process, Materials and Failure Theories', 'Which failure theory agrees best with experiments for ductile materials?', ['Maximum principal stress', 'Distortion energy (von Mises)', 'Maximum strain', 'Rankine'], 1, 'Von Mises theory best predicts yielding of ductile materials.'),
      Q('Design Process, Materials and Failure Theories', 'Which failure theory suits brittle materials?', ['Maximum principal stress theory', 'Maximum shear stress theory', 'Distortion energy theory', 'Strain energy theory'], 0, 'Brittle materials fail when principal stress reaches ultimate strength.'),
      Q('Fatigue and Design for Variable Loads', 'For steel, the endurance limit of a polished specimen is roughly…', ['0.1 Sut', '0.5 Sut', 'Sut', '2 Sut'], 1, 'Se’ ≈ 0.5 Sut for steels.'),
      Q('Fatigue and Design for Variable Loads', 'Which fatigue criterion is most conservative?', ['Gerber', 'Goodman', 'Soderberg', 'Miner'], 2, 'Soderberg uses yield strength, giving the most conservative line.'),
      Q('Joints, Shafts and Couplings', 'Fillet welds are designed on which area?', ['Leg area', 'Throat area (0.707 × leg)', 'Plate area', 'Bolt area'], 1, 'The throat is the weakest section in shear.'),
      Q('Joints, Shafts and Couplings', 'By maximum shear stress theory, the equivalent torque for combined M and T is…', ['M + T', '√(M² + T²)', 'M − T', 'MT'], 1, 'Te = √(M² + T²).'),
      Q('Springs, Brakes and Clutches', 'What does the Wahl factor correct for in helical springs?', ['Corrosion', 'Curvature and direct shear effects', 'Spring colour', 'Temperature'], 1, 'It increases stress estimates for coil curvature and direct shear.'),
      Q('Springs, Brakes and Clutches', 'Which clutch theory is more conservative for torque capacity?', ['Uniform pressure', 'Uniform wear', 'Both equal', 'Neither'], 1, 'Uniform wear gives slightly lower torque capacity.'),
      Q('Bearings and Gear Design', 'For a ball bearing, if load doubles, L10 life becomes…', ['Half', 'One quarter', 'One eighth', 'Double'], 2, 'L10 ∝ (1/P)³ for ball bearings.'),
      Q('Bearings and Gear Design', 'Which equation estimates bending strength of gear teeth?', ['Euler’s equation', 'Lewis equation', 'Bernoulli’s equation', 'Petroff’s equation'], 1, 'The Lewis equation treats the tooth as a cantilever.'),
    ]),

  course('cad-cam', 'CAD/CAM', 'Digital Manufacturing', 'Intermediate', 28,
    'Computer graphics fundamentals, geometric modelling, CAD tools, finite element analysis, CNC programming and CAM.',
    ['cad', 'cam', 'cnc', 'solid modelling', 'fea'],
    [
      M('Introduction to CAD and Computer Graphics', 25, 'The product cycle, CAD benefits and 2D/3D transformations.', `
        Computer-aided design (CAD) uses computers to create, modify, analyse and document designs. Computer-aided manufacturing (CAM) uses computers to plan and control manufacturing. Together, CAD/CAM links design directly to production.

        The product cycle includes design (synthesis and analysis) and manufacturing (process planning, production and quality control). CAD supports conceptualisation, modelling, analysis, optimisation and drafting; CAM supports NC programming, process planning, scheduling and inspection.

        Benefits: higher designer productivity, better quality and accuracy, easier modification, standardised drawings, digital databases, simulation before manufacture and faster time to market.

        Computer graphics fundamentals:
        - Raster displays store images as pixel arrays; vector graphics store geometry mathematically, so it scales without loss.
        - Line drawing algorithms (DDA, Bresenham's) and circle algorithms convert geometry into pixels.
        - Coordinate systems: world (model), working and screen coordinates.

        Geometric transformations, using homogeneous coordinates so all can be represented as matrix multiplication:
        - Translation moves objects; rotation turns them about an axis; scaling changes size; reflection mirrors them; shear distorts them.
        - Concatenating several transformations multiplies their matrices; order matters, because matrix multiplication is not commutative.
        - 3D transformations use 4 × 4 matrices.

        Viewing involves projections: orthographic (parallel lines remain parallel, used for engineering drawings with front, top and side views) and perspective (realistic, with vanishing points). Clipping removes geometry outside the view window, and hidden line and surface removal (z-buffer algorithm) show only visible parts. Rendering adds shading, lighting and textures.`),
      M('Geometric Modelling', 30, 'Curves, surfaces and solid modelling techniques.', `
        Geometric modelling represents the shape of objects in a computer.

        Curves:
        - Analytic curves: lines, circles, ellipses and conics.
        - Synthetic (free-form) curves, used for car bodies and aircraft:
          - Hermite cubic curves are defined by end points and tangents.
          - Bézier curves are defined by control points; the curve passes through the first and last points and lies inside the convex hull of the control polygon. Moving one control point affects the whole curve (global control).
          - B-splines allow local control (moving a control point affects only nearby segments) and arbitrary numbers of control points.
          - NURBS (non-uniform rational B-splines) represent both free-form shapes and exact conics such as circles, so they are the standard in CAD.

        Surfaces: planar, ruled, surfaces of revolution, tabulated cylinders, and free-form Bézier, B-spline and NURBS surfaces, plus blending (fillet) surfaces.

        Modelling methods:
        - Wireframe models represent edges only. They are simple but ambiguous, and cannot compute volume or hide lines reliably.
        - Surface models represent the skin of the object, suitable for complex shapes and NC tool paths, but not mass properties.
        - Solid models represent complete, unambiguous volumes with mass properties (volume, mass, centre of gravity and inertia):
          - Constructive solid geometry (CSG) combines primitives (blocks, cylinders, spheres) with Boolean operations (union, difference, intersection), stored as a tree.
          - Boundary representation (B-rep) stores faces, edges and vertices with topology, satisfying Euler's formula V − E + F = 2 for simple solids.
          Modern CAD kernels (Parasolid, ACIS) use B-rep, often with a feature history.`),
      M('Parametric Modelling and CAD Tools', 25, 'Feature-based design, assemblies, drawings and data exchange.', `
        Modern mechanical CAD software, such as SolidWorks, CATIA, Siemens NX, Creo, Fusion 360 and Inventor, uses parametric, feature-based solid modelling.

        Workflow:
        1. Sketch a 2D profile on a plane, adding geometric constraints (horizontal, parallel, tangent, concentric, equal) and dimensional constraints so the sketch is fully defined.
        2. Create features from sketches: extrude, revolve, sweep (along a path), loft (between profiles), and then holes, fillets, chamfers, shells, ribs, drafts and patterns.
        3. The feature tree records the design history. Changing a dimension regenerates the model automatically.
        Design intent is captured through constraints, equations and relations, so models update predictably; for example, a hole remains centred when the plate size changes. Design tables and configurations create families of parts.

        Assemblies combine parts using mates (coincident, concentric, distance, angle) that remove degrees of freedom. Top-down design creates parts in the context of the assembly. Tools check interference and clearance, simulate motion, create exploded views and generate bills of materials.

        Drawings are generated from models: orthographic and isometric views, sections, details, dimensions, geometric dimensioning and tolerancing (GD&T) symbols, surface finish and notes, with associativity so drawings update when the model changes.

        Data exchange between systems uses neutral formats: IGES (older, surfaces), STEP (ISO 10303, full product data, the preferred standard) and STL (triangulated surfaces for 3D printing).

        Product data management (PDM) and product life-cycle management (PLM) systems control versions, workflows and collaboration across teams. Direct modelling (pushing and pulling geometry without history) complements parametric modelling for quick edits.`),
      M('Finite Element Analysis', 30, 'FEA concepts, elements, meshing, boundary conditions and interpreting results.', `
        Finite element analysis (FEA) predicts how a design behaves under loads, heat or vibration by dividing it into many small elements and solving equations numerically. It allows virtual testing before physical prototypes are made.

        Steps:
        1. Pre-processing:
           - Simplify the geometry (removing small features that do not matter).
           - Assign material properties (E, Poisson's ratio, density, conductivity).
           - Mesh the model into elements connected at nodes: 1D (beam, truss, spring), 2D (triangles, quadrilaterals for plane stress, plane strain, shells and axisymmetric problems) and 3D (tetrahedra, hexahedra).
           - Apply boundary conditions (fixed supports, symmetry) and loads (forces, pressures, temperatures).
        2. Solution: each element's stiffness matrix is formed from shape (interpolation) functions and assembled into the global system [K]{u} = {F}, solved for nodal displacements. Strains and stresses follow.
        3. Post-processing: contour plots of displacement and von Mises stress, deformed shapes, reaction forces and checks against allowable values.

        For a simple bar element, the stiffness is k = AE/L, giving the 2 × 2 element matrix (AE/L)[1 −1; −1 1].

        Good practice:
        - Mesh convergence studies: refine the mesh until results stop changing significantly, especially at stress concentrations.
        - Use higher-order elements or local refinement where gradients are high.
        - Validate with hand calculations and experiments, and check reaction forces against applied loads.
        - Beware singularities at sharp corners and point loads, where stress grows without limit as the mesh is refined.

        Analysis types include linear static, modal (natural frequencies), buckling, thermal, transient dynamic, non-linear (material plasticity, large deformation, contact), fatigue and computational fluid dynamics. Software includes ANSYS, Abaqus, NASTRAN and the simulation modules in CAD packages.`),
      M('CNC Programming and CAM', 30, 'NC fundamentals, part programming with G and M codes, and CAM workflows.', `
        Numerical control (NC) operates machine tools from coded instructions. Computer numerical control (CNC) uses a dedicated computer, allowing programs to be stored, edited and optimised.

        CNC fundamentals:
        - Axes follow the right-hand rule: Z along the spindle, X usually the longest horizontal travel, Y perpendicular to both. Rotary axes A, B and C rotate about X, Y and Z, enabling 4- and 5-axis machining.
        - Positioning can be absolute (G90, coordinates from the program zero) or incremental (G91, from the current point).
        - Control types: point-to-point (drilling) and continuous path (contouring).
        - Closed-loop systems use encoders to verify positions; servo motors drive ball screws precisely.

        Part programming (ISO 6983, G and M codes):
        - G00 rapid traverse; G01 linear interpolation at a feed rate F; G02 and G03 clockwise and counter-clockwise circular interpolation.
        - G17–G19 select planes; G20/G21 inch or metric units; G41/G42 cutter radius compensation; G43 tool length compensation.
        - Canned cycles such as G81 (drilling) and G83 (peck drilling) simplify repetitive operations.
        - M03/M04 spindle on clockwise or counter-clockwise; M05 spindle stop; M06 tool change; M08/M09 coolant on and off; M30 program end.
        - S sets spindle speed and T selects tools. Subprograms and parametric (macro) programming reduce program length.

        CAM software (Mastercam, Fusion 360 CAM, NX CAM, CATIA) generates tool paths from CAD models:
        1. Define stock, fixtures and work coordinate system.
        2. Select tools and cutting parameters.
        3. Choose operations: facing, pocketing, contouring, adaptive (high-efficiency) roughing, finishing and drilling.
        4. Simulate tool paths to check for gouges and collisions.
        5. Post-process into machine-specific G-code.

        Flexible manufacturing systems, CNC networks (DNC) and computer-integrated manufacturing (CIM) link these steps into automated factories.`),
    ],
    [
      Q('Introduction to CAD and Computer Graphics', 'Why are homogeneous coordinates used for transformations?', ['To save colour', 'So translation, rotation and scaling can all be matrix multiplications', 'To draw circles', 'To print drawings'], 1, 'Homogeneous coordinates allow translation to be represented as a matrix.'),
      Q('Introduction to CAD and Computer Graphics', 'Which projection keeps parallel lines parallel and is used for engineering drawings?', ['Perspective', 'Orthographic', 'Fisheye', 'Isometric only'], 1, 'Orthographic projection gives true shapes in principal views.'),
      Q('Geometric Modelling', 'Which curve type allows local control and exact representation of circles?', ['Bézier', 'Hermite', 'NURBS', 'Polyline'], 2, 'NURBS give local control and exact conics.'),
      Q('Geometric Modelling', 'Which solid modelling method combines primitives with Boolean operations?', ['B-rep', 'CSG', 'Wireframe', 'Surface modelling'], 1, 'Constructive solid geometry uses union, difference and intersection.'),
      Q('Parametric Modelling and CAD Tools', 'Which neutral format is preferred for exchanging full 3D product data?', ['STL', 'STEP', 'BMP', 'TXT'], 1, 'STEP (ISO 10303) carries complete product data.'),
      Q('Parametric Modelling and CAD Tools', 'What do assembly mates do?', ['Add colour', 'Remove degrees of freedom between parts', 'Generate G-code', 'Mesh the model'], 1, 'Mates constrain how parts are positioned relative to each other.'),
      Q('Finite Element Analysis', 'What is the purpose of a mesh convergence study?', ['To reduce file size', 'To ensure results do not change significantly with further refinement', 'To change material', 'To add loads'], 1, 'Converged results are independent of mesh size.'),
      Q('Finite Element Analysis', 'What is the stiffness of a bar element?', ['AE/L', 'EI/L³', 'L/(AE)', 'GJ/L'], 0, 'Axial stiffness k = AE/L.'),
      Q('CNC Programming and CAM', 'Which G-code specifies linear interpolation at a feed rate?', ['G00', 'G01', 'G02', 'G90'], 1, 'G01 moves in a straight line at feed F.'),
      Q('CNC Programming and CAM', 'Which M-code performs a tool change?', ['M03', 'M05', 'M06', 'M30'], 2, 'M06 commands a tool change.'),
    ]),

  course('robotics-and-automation', 'Robotics & Automation', 'Robotics', 'Advanced', 30,
    'Robot anatomy and kinematics, sensors and actuators, robot programming, PLCs and industrial automation systems.',
    ['robotics', 'automation', 'kinematics', 'plc', 'sensors'],
    [
      M('Robot Anatomy and Classification', 25, 'Robot components, configurations, work envelope and specifications.', `
        An industrial robot is a reprogrammable, multifunctional manipulator designed to move materials, parts, tools or devices through programmed motions (ISO 8373). Robots perform welding, painting, assembly, material handling and packaging with speed, precision and consistency, and work in hazardous environments.

        Components:
        - The manipulator (arm), made of links joined by joints.
        - The end effector (gripper or tool) attached at the wrist.
        - Actuators (drives) that move the joints.
        - Sensors for internal state and external environment.
        - The controller, which runs programs and controls motion, and the teach pendant used for programming.

        Joints: revolute (rotary, R) and prismatic (linear, P) joints. Each joint adds one degree of freedom (DOF); six DOF are needed to place a tool at any position and orientation (three for the arm and three for the wrist: roll, pitch and yaw).

        Configurations, by their first three joints:
        - Cartesian (gantry, PPP): rectangular work envelope; simple control and high accuracy; used for pick-and-place and CNC.
        - Cylindrical (RPP) and spherical or polar (RRP).
        - SCARA (selective compliance assembly robot arm): rigid vertically but compliant horizontally, very fast for assembly and electronics.
        - Articulated (RRR, anthropomorphic): the most versatile and common industrial robot, with a large, complex envelope.
        - Parallel (delta) robots: very fast and light, used for food packaging.

        The work envelope (workspace) is the volume the robot can reach.

        Specifications: payload, reach, speed, accuracy (how close the robot gets to a commanded point), repeatability (how consistently it returns to a taught point, often ±0.02–0.1 mm, usually better than accuracy) and resolution.

        Collaborative robots (cobots) work safely alongside people with force limiting.`),
      M('Robot Kinematics and Dynamics', 30, 'Homogeneous transformations, DH parameters, forward and inverse kinematics.', `
        Robot kinematics relates joint variables to the position and orientation (pose) of the end effector, without considering forces.

        Representing position and orientation:
        - A rotation matrix (3 × 3, orthonormal) describes orientation. Rotations about x, y and z can be combined; order matters.
        - A homogeneous transformation matrix (4 × 4) combines rotation and translation, describing one coordinate frame relative to another. Chaining frames multiplies matrices: ⁰T₃ = ⁰T₁ · ¹T₂ · ²T₃.
        - Orientation can also be expressed with Euler angles, roll–pitch–yaw angles or quaternions, which avoid gimbal lock.

        The Denavit–Hartenberg (DH) convention assigns a frame to each link and describes each joint with four parameters: link length a, link twist α, link offset d and joint angle θ. Each joint's transformation matrix follows from these, and multiplying them gives the end-effector pose.

        Forward kinematics: given joint values, compute the end-effector pose. It always has a unique solution. For a two-link planar arm: x = l₁cos θ₁ + l₂cos(θ₁ + θ₂), y = l₁sin θ₁ + l₂sin(θ₁ + θ₂).

        Inverse kinematics: given a desired pose, find joint values. It is harder: there may be multiple solutions (elbow-up and elbow-down), infinitely many (redundant robots) or none (outside the workspace). Solutions are found geometrically, algebraically or numerically.

        The Jacobian matrix relates joint velocities to end-effector velocities. At singularities, the Jacobian loses rank and the robot loses a degree of freedom, with joint speeds becoming very high, so paths avoid them.

        Robot dynamics (Lagrange–Euler or Newton–Euler formulations) relates joint torques to motion, used for actuator sizing and advanced control.`),
      M('Sensors, Actuators and End Effectors', 25, 'Drives, internal and external sensors, grippers and machine vision.', `
        Actuators (drives) move robot joints:
        - Electric drives are the most common: AC servo motors with encoders give precise, clean and quiet motion; stepper motors suit light, low-cost robots. Harmonic drives and planetary gearboxes provide high reduction ratios with little backlash.
        - Hydraulic drives give very high force and power for heavy payloads but risk leaks and need maintenance.
        - Pneumatic drives are cheap, fast and clean, suited to simple pick-and-place and grippers, but hard to position accurately because air is compressible.

        Sensors:
        - Internal sensors measure the robot's own state: optical encoders (incremental and absolute) and resolvers for joint position, tachometers for velocity, and accelerometers.
        - External sensors perceive the environment:
          - Proximity sensors (inductive for metals, capacitive, ultrasonic and photoelectric).
          - Force/torque sensors at the wrist for assembly, polishing and collaborative safety.
          - Tactile sensors in grippers.
          - Range sensors such as LiDAR for mobile robots.
          - Machine vision with cameras for part identification, location, inspection and guidance, using image processing such as thresholding, edge detection and pattern matching, and increasingly deep learning. 3D vision enables bin picking.

        End effectors:
        - Grippers: mechanical (two- or three-finger, parallel or angular), vacuum suction cups (for flat, smooth objects such as sheets and boxes), magnetic grippers (for ferrous parts) and soft or adaptive grippers for delicate or irregular items like fruit.
        - Tools: welding torches, spray guns, screwdrivers, grinding spindles and dispensers.
        - Tool changers allow one robot to perform several tasks.
        Gripper design considers part weight, shape, surface, required grip force (including acceleration and friction) and cycle time.`),
      M('Robot Programming and Applications', 25, 'Programming methods, trajectory planning, safety and applications.', `
        Robot programming methods:
        - Lead-through (teach) programming: the operator moves the robot with a teach pendant to each point and records positions. Simple and widely used, but the robot is out of production during teaching.
        - Walk-through (direct) teaching: the operator physically guides the arm, common with cobots and painting robots.
        - Offline programming: programs are created and simulated in software (such as RoboDK, ABB RobotStudio or FANUC ROBOGUIDE) on a digital model of the cell, then downloaded. This avoids downtime and allows optimisation.
        - Textual languages: manufacturer languages such as RAPID (ABB), KRL (KUKA), Karel and TP (FANUC), with commands for motion, input/output, logic and communication. ROS (Robot Operating System) is widely used in research and mobile robotics.

        Trajectory planning:
        - Joint interpolated motion (MoveJ) moves all joints to arrive together, fastest but with an unpredictable tool path.
        - Linear (MoveL) and circular motions keep the tool on a defined path, needed for welding and dispensing.
        - Trajectories use smooth profiles (cubic or quintic polynomials, trapezoidal velocity) to limit acceleration and jerk.
        - Via points and blending (zones) let the robot pass near points without stopping.

        Safety (ISO 10218, ISO/TS 15066 for cobots): guarding, light curtains, safety-rated monitored stops, speed and separation monitoring, emergency stops and risk assessment.

        Applications: spot and arc welding in car plants, painting, machine tending, palletising, assembly, inspection, dispensing and electronics handling. Mobile robots (AGVs and AMRs) transport materials in warehouses, and robots are spreading to agriculture, medicine (surgical robots), logistics and services. Return on investment considers labour savings, quality, throughput and safety.`),
      M('Industrial Automation and PLCs', 30, 'Types of automation, PLC architecture, ladder logic and control systems.', `
        Automation uses control systems and machines to operate processes with minimal human intervention.

        Types of automation:
        - Fixed (hard) automation: dedicated equipment for high volumes of one product, such as transfer lines. High initial cost and inflexible.
        - Programmable automation: equipment reprogrammed for batches of different products, such as CNC machines and robots.
        - Flexible automation: handles a variety of products with no lost time for changeover, as in flexible manufacturing systems (FMS).

        Elements of automated systems: power, a program of instructions and a control system. Pneumatic and hydraulic systems use valves (directional control valves such as 5/2 valves), cylinders and actuators, designed with circuit diagrams and sequencing methods such as cascade.

        Programmable logic controllers (PLCs) are rugged industrial computers that replaced relay panels:
        - Components: CPU, memory, input modules (from push buttons, limit switches and sensors), output modules (to motors, valves and lamps), power supply and communication ports.
        - The scan cycle: read inputs, execute the program, update outputs and perform housekeeping, repeated every few milliseconds.
        - Programming languages (IEC 61131-3): ladder diagram (the most common, resembling relay circuits with contacts and coils), function block diagram, structured text, instruction list and sequential function charts.
        - Ladder logic elements: normally open and normally closed contacts, output coils, latching (seal-in) circuits for start–stop control, timers (TON, TOF), counters and comparison and maths instructions.
        A classic example is a motor start–stop circuit: the start button energises the motor coil, a contact of the coil seals itself in, and the stop button breaks the circuit.

        Higher levels of automation:
        - SCADA and HMI (human–machine interface) for supervision and visualisation.
        - Distributed control systems (DCS) for process plants.
        - Industrial networks (Profibus, Profinet, EtherNet/IP, Modbus) and the industrial IoT linking machines to manufacturing execution systems (MES) and analytics in Industry 4.0 factories.`),
    ],
    [
      Q('Robot Anatomy and Classification', 'How many degrees of freedom are needed to place a tool at any position and orientation in space?', ['3', '4', '6', '9'], 2, 'Three for position and three for orientation.'),
      Q('Robot Anatomy and Classification', 'Which robot configuration is rigid vertically but compliant horizontally, ideal for assembly?', ['Cartesian', 'SCARA', 'Spherical', 'Delta'], 1, 'SCARA stands for selective compliance assembly robot arm.'),
      Q('Robot Kinematics and Dynamics', 'Forward kinematics computes…', ['Joint angles from a desired pose', 'End-effector pose from joint values', 'Motor torques', 'Gripper force'], 1, 'Forward kinematics maps joints to pose.'),
      Q('Robot Kinematics and Dynamics', 'How many parameters describe each joint in the DH convention?', ['2', '3', '4', '6'], 2, 'a, α, d and θ.'),
      Q('Sensors, Actuators and End Effectors', 'Which drive type is hard to position precisely because the working medium is compressible?', ['Electric', 'Hydraulic', 'Pneumatic', 'Servo'], 2, 'Compressed air makes precise positioning difficult.'),
      Q('Sensors, Actuators and End Effectors', 'Which gripper suits flat, smooth sheets and boxes?', ['Magnetic only', 'Vacuum suction', 'Welding torch', 'Three-finger gripper only'], 1, 'Suction cups grip smooth flat surfaces well.'),
      Q('Robot Programming and Applications', 'What is the main advantage of offline programming?', ['No software needed', 'Programs are created without stopping production', 'It is always more accurate', 'It needs no robot model'], 1, 'Offline programming avoids production downtime.'),
      Q('Robot Programming and Applications', 'Which motion type keeps the tool on a straight path, as needed for welding seams?', ['Joint interpolated (MoveJ)', 'Linear (MoveL)', 'Random', 'Rapid'], 1, 'Linear motion controls the tool path directly.'),
      Q('Industrial Automation and PLCs', 'Which is the most common PLC programming language?', ['Python', 'Ladder diagram', 'HTML', 'C#'], 1, 'Ladder logic resembles relay circuits and is widely used.'),
      Q('Industrial Automation and PLCs', 'What is the correct order of a PLC scan cycle?', ['Update outputs, read inputs, execute', 'Read inputs, execute program, update outputs', 'Execute, read, update', 'Random order'], 1, 'Inputs are read, logic executed, then outputs updated.'),
    ]),

  course('automobile-engineering', 'Automobile Engineering', 'Automotive', 'Intermediate', 28,
    'Vehicle layout, IC engines, fuel and emission systems, transmission, steering, suspension, brakes and vehicle electronics.',
    ['automobile', 'ic engine', 'transmission', 'suspension', 'emissions'],
    [
      M('Vehicle Layout and IC Engines', 30, 'Chassis and body, engine types, working cycles and performance.', `
        An automobile consists of the chassis (frame, engine, transmission, suspension, steering, brakes and wheels) and the body.
        - Ladder frame (body-on-frame) construction is strong and used in trucks and rugged SUVs.
        - Monocoque (unitary) construction integrates body and frame, saving weight; it is used in most cars.
        Drive layouts include front-engine front-wheel drive (most compact cars, more cabin space), front-engine rear-wheel drive, four-wheel drive and all-wheel drive.

        Internal combustion engines convert fuel energy into mechanical work.
        - Spark ignition (SI, petrol) engines mix air and fuel and ignite them with a spark plug, following roughly the Otto cycle.
        - Compression ignition (CI, diesel) engines compress air to a high temperature (compression ratio 15–22) and inject fuel, which ignites spontaneously, following roughly the Diesel cycle. They are more efficient and produce more torque, but are heavier and emit more NOx and particulates.

        The four-stroke cycle: intake, compression, power (expansion) and exhaust, completing one power stroke every two crankshaft revolutions. Two-stroke engines complete the cycle in one revolution and are simpler, but less efficient and more polluting.

        Engine components: cylinder block, cylinder head, pistons with rings, connecting rods, crankshaft, camshaft, valves and valve train (overhead camshaft designs with multiple valves per cylinder), flywheel, and cooling and lubrication systems.

        Performance parameters:
        - Indicated and brake power; mechanical efficiency = brake power/indicated power.
        - Brake mean effective pressure, torque and power curves.
        - Brake specific fuel consumption (g/kWh) and brake thermal efficiency.
        - Volumetric efficiency, improved by turbocharging, which uses exhaust energy to compress intake air.

        Engine cylinder arrangements include inline, V and flat (boxer) configurations.`),
      M('Fuel, Ignition and Emission Control Systems', 25, 'Fuel injection, ignition, combustion, emissions and Bharat Stage norms.', `
        Fuel systems:
        - Petrol engines replaced carburettors with electronic fuel injection: multi-point fuel injection (MPFI), spraying fuel into each intake port, and gasoline direct injection (GDI), spraying into the cylinder for better efficiency.
        - Diesel engines use common rail direct injection (CRDI): a high-pressure pump maintains fuel at up to about 2,000 bar in a common rail, and electronically controlled injectors spray precise amounts, often in multiple injections per cycle, reducing noise and emissions.
        - The engine control unit (ECU) uses sensors (oxygen/lambda, mass air flow, throttle position, crank position, coolant temperature) to control injection and ignition timing.

        Ignition in SI engines: battery coil ignition evolved into electronic and distributorless coil-on-plug systems. Spark timing advances with speed.

        Combustion problems:
        - In SI engines, knocking (detonation) occurs when the end gas auto-ignites before the flame arrives, causing pressure waves, noise and damage. Higher octane fuels and lower compression ratios prevent it.
        - In CI engines, diesel knock results from too long an ignition delay; high cetane number fuels reduce it.

        Emissions: carbon monoxide (CO), unburnt hydrocarbons (HC), nitrogen oxides (NOx), particulate matter (PM) and CO₂.

        Control technologies:
        - Three-way catalytic converters for petrol engines simultaneously oxidise CO and HC and reduce NOx, working best at the stoichiometric air–fuel ratio (about 14.7:1), controlled by lambda sensors.
        - Diesel engines use exhaust gas recirculation (EGR) to reduce NOx, diesel oxidation catalysts, diesel particulate filters (DPF) and selective catalytic reduction (SCR) with urea (AdBlue).
        - Evaporative emission control and positive crankcase ventilation.

        India leapfrogged from Bharat Stage IV to BS-VI emission norms in 2020, comparable to Euro 6, with real driving emission (RDE) testing and on-board diagnostics.`),
      M('Transmission and Driveline', 30, 'Clutch, gearboxes, propeller shaft, differential and axles.', `
        The transmission system transfers engine power to the wheels while varying torque and speed to suit driving conditions.

        The clutch connects and disconnects the engine from the gearbox for starting, stopping and gear changes. Single-plate dry friction clutches with diaphragm springs are common in manual cars; multi-plate wet clutches are used in motorcycles. Clutches are operated mechanically by cable or hydraulically.

        Gearboxes provide several ratios, because engines produce useful torque only over a limited speed range. Low gears give high torque for starting and climbing; high gears give speed and economy.
        - Manual gearboxes: sliding mesh (old), constant mesh, and synchromesh, where synchronisers match gear speeds before engagement for smooth shifts.
        - Automatic transmissions use a torque converter (a fluid coupling with torque multiplication) and planetary gear sets controlled hydraulically or electronically.
        - Automated manual transmissions (AMT) automate a manual gearbox's clutch and shifting; they are popular and affordable in India.
        - Continuously variable transmissions (CVT) use belts or chains on variable pulleys for seamless ratios.
        - Dual-clutch transmissions (DCT) pre-select the next gear on a second clutch for very fast shifts.

        Driveline:
        - The propeller shaft with universal joints transmits power from a front gearbox to a rear axle in rear-wheel-drive vehicles; slip joints allow length changes as the suspension moves.
        - Constant velocity (CV) joints drive front wheels while allowing steering and suspension movement.
        - The final drive (crown wheel and pinion, often hypoid gears) gives the final reduction and turns the drive through 90°.
        - The differential allows the outer wheel to rotate faster than the inner wheel when turning, while sharing torque. Limited-slip and locking differentials help when one wheel loses traction.
        - Axles: live axles carry drive; semi-floating, three-quarter-floating and fully floating designs share loads differently.`),
      M('Steering, Suspension, Wheels and Brakes', 30, 'Steering geometry and systems, suspension types, tyres and braking systems.', `
        Steering:
        - Ackermann steering geometry turns the inner front wheel through a larger angle than the outer, so all wheels roll about a common centre without scrubbing.
        - Steering gearboxes include rack and pinion (most cars) and recirculating ball (heavy vehicles).
        - Power steering reduces effort: hydraulic, electro-hydraulic and electric power steering (EPS), which saves fuel and enables driver-assistance features.
        - Wheel alignment angles: camber (wheel tilt from vertical), caster (steering axis tilt fore and aft, giving self-centring), kingpin inclination and toe-in or toe-out. Incorrect alignment causes uneven tyre wear and poor handling.
        - Oversteer and understeer describe handling balance.

        Suspension isolates the body from road shocks, keeps tyres in contact with the road and controls body motion:
        - Springs (leaf, coil, torsion bar, air) absorb shocks; dampers (shock absorbers) dissipate energy and control oscillation.
        - Dependent (rigid axle) suspensions are robust and used in trucks; independent suspensions (MacPherson strut, double wishbone, multi-link) improve ride and handling and are used in cars.
        - Anti-roll bars reduce body roll in corners.

        Wheels and tyres: radial tyres have replaced cross-ply tyres for better grip, lower rolling resistance and longer life. Tyre markings such as 195/65 R15 91H give width, aspect ratio, construction, rim diameter, load index and speed rating. Tubeless tyres and correct pressure improve safety.

        Brakes:
        - Drum brakes (internal expanding shoes) are cheap and common on rear wheels; disc brakes dissipate heat better and resist fade.
        - Hydraulic braking uses Pascal's law, with a master cylinder and wheel cylinders or calipers; vacuum servos assist the driver. Air brakes are used in heavy vehicles.
        - Anti-lock braking systems (ABS) prevent wheel lock, preserving steering control; ABS is mandatory on new cars and on two-wheelers above 125 cc in India. EBD and brake assist complement it.`),
      M('Vehicle Electrical Systems and Safety', 25, 'Electrical systems, electronics, ADAS, safety and alternative powertrains.', `
        Modern vehicles contain dozens of electronic control units connected by networks.

        Electrical system:
        - The battery (12 V lead-acid in most cars) supplies starting power; the starter motor cranks the engine; the alternator charges the battery and powers loads while running, with a voltage regulator.
        - Lighting (now often LED), instruments, wipers, infotainment and comfort features.
        - Vehicle networks such as CAN (controller area network) bus connect ECUs for the engine, transmission, ABS, airbags and body; LIN, FlexRay and automotive Ethernet serve other needs.
        - On-board diagnostics (OBD-II) report faults through standard codes.

        Safety:
        - Passive safety reduces injury during a crash: crumple zones absorb energy, rigid passenger cells, seat belts with pretensioners and load limiters, airbags and child seat anchorages (ISOFIX). In India, six airbags and three-point seat belts for all seats have been mandated in new cars in phases, and the Bharat NCAP programme crash-tests and rates vehicles.
        - Active safety prevents crashes: ABS, electronic stability control (ESC), traction control and tyre pressure monitoring.
        - Advanced driver assistance systems (ADAS) use radar, cameras and ultrasonic sensors: adaptive cruise control, automatic emergency braking, lane keeping assistance, blind spot monitoring and parking assistance. SAE levels 0–5 define increasing driving automation.

        Alternative powertrains:
        - Hybrid vehicles combine engines with motors and batteries.
        - Battery electric vehicles, rapidly growing in India, especially among two- and three-wheelers.
        - CNG vehicles are common in Indian cities; ethanol-blended petrol (E20) and flex-fuel vehicles reduce oil imports; hydrogen fuel cell vehicles are emerging.

        Vehicle maintenance, periodic servicing and diagnostics keep these systems safe and efficient.`),
    ],
    [
      Q('Vehicle Layout and IC Engines', 'In a four-stroke engine, how many crankshaft revolutions complete one cycle?', ['1', '2', '3', '4'], 1, 'Four strokes take two revolutions.'),
      Q('Vehicle Layout and IC Engines', 'Why are diesel engines more efficient than petrol engines?', ['They burn lighter fuel', 'Higher compression ratios', 'They use spark plugs', 'They have no pistons'], 1, 'Higher compression ratios give higher thermal efficiency.'),
      Q('Fuel, Ignition and Emission Control Systems', 'What does a three-way catalytic converter control?', ['Only CO₂', 'CO, HC and NOx', 'Only noise', 'Only particulates'], 1, 'It oxidises CO and HC and reduces NOx.'),
      Q('Fuel, Ignition and Emission Control Systems', 'Which system reduces NOx in diesel engines using urea?', ['DPF', 'SCR', 'MPFI', 'Lambda sensor'], 1, 'Selective catalytic reduction uses AdBlue (urea).'),
      Q('Transmission and Driveline', 'What is the function of the differential?', ['Increase engine power', 'Let wheels rotate at different speeds when turning', 'Change gears', 'Stop the vehicle'], 1, 'The outer wheel travels farther in a turn.'),
      Q('Transmission and Driveline', 'What do synchronisers do in a manual gearbox?', ['Lock the wheels', 'Match gear speeds before engagement for smooth shifting', 'Cool the oil', 'Start the engine'], 1, 'They equalise speeds to prevent grinding.'),
      Q('Steering, Suspension, Wheels and Brakes', 'What does Ackermann steering geometry achieve?', ['Equal wheel angles', 'Inner wheel turns more so all wheels share a turning centre', 'Lighter steering only', 'Higher top speed'], 1, 'It prevents tyre scrubbing during turns.'),
      Q('Steering, Suspension, Wheels and Brakes', 'What is the main benefit of ABS?', ['Shorter stopping on all surfaces always', 'Prevents wheel lock, maintaining steering control', 'Increases engine power', 'Reduces tyre cost'], 1, 'Steerability during hard braking is preserved.'),
      Q('Vehicle Electrical Systems and Safety', 'Which network connects ECUs in most vehicles?', ['Wi-Fi', 'CAN bus', 'Bluetooth', 'USB'], 1, 'Controller area network is the standard in-vehicle bus.'),
      Q('Vehicle Electrical Systems and Safety', 'Crumple zones are an example of…', ['Active safety', 'Passive safety', 'ADAS', 'Infotainment'], 1, 'They reduce injury by absorbing crash energy.'),
    ]),

  course('industrial-engineering-and-lean-manufacturing', 'Industrial Engineering & Lean Manufacturing', 'Industrial Engineering', 'Intermediate', 26,
    'Productivity, work study, plant layout, production planning, inventory control, quality management and lean tools.',
    ['industrial engineering', 'lean', 'work study', 'six sigma', 'inventory'],
    [
      M('Productivity and Work Study', 25, 'Productivity concepts, method study and work measurement.', `
        Industrial engineering designs, improves and installs integrated systems of people, materials, equipment, information and energy to produce goods and services efficiently.

        Productivity is the ratio of output to input. Partial productivity measures output per unit of one input (labour productivity); total productivity considers all inputs. Improving productivity means producing more with the same resources or the same with less, raising competitiveness and wages.

        Work study combines method study and work measurement.

        Method study systematically records and critically examines ways of doing work to find easier, more effective methods:
        - Procedure: select, record, examine, develop, define, install and maintain.
        - Recording tools: outline and flow process charts using standard ASME symbols (operation, inspection, transport, delay and storage), flow diagrams, two-handed charts, multiple activity charts and string diagrams.
        - Critical examination asks what, where, when, who and how, and why each is done, to eliminate, combine, rearrange or simplify activities.
        - Principles of motion economy (Gilbreth) and micro-motion study using therbligs, the basic motion elements.

        Work measurement determines the time a qualified worker takes to perform a task at a defined level of performance:
        - Time study with a stopwatch: break the job into elements, time several cycles, rate the worker's performance against a standard (normal time = observed time × rating/100) and add allowances for personal needs, fatigue and contingencies to get the standard time.
        - Work sampling (activity sampling) uses random observations to estimate the proportion of time spent on activities.
        - Predetermined motion time systems (MTM, MOST) build times from standard motion data.
        - Standard data and synthetic times.

        Standard times are used for planning, costing, incentive schemes and line balancing. Ergonomics designs work to suit human capabilities, reducing fatigue and injury.`),
      M('Plant Location, Layout and Material Handling', 25, 'Location decisions, layout types, line balancing and material handling.', `
        Plant location decisions consider proximity to markets and raw materials, transport, labour availability and cost, power and water, land cost, government incentives (such as special economic zones and state industrial policies), climate and community factors. Methods include factor rating, break-even analysis and the centre of gravity method.

        Plant layout arranges machines, departments and facilities to minimise material handling, use space efficiently and provide a smooth flow.

        Types of layout:
        - Process (functional) layout groups similar machines together (all lathes, all milling machines). It is flexible for varied, low-volume products, but has longer material movement, more work-in-progress and complex scheduling. Used in job shops and hospitals.
        - Product (line) layout arranges machines in the sequence of operations for one product. It gives smooth flow and low handling for high volumes, but is inflexible, and one breakdown can stop the line. Used in automobile assembly.
        - Fixed position layout keeps the product stationary and brings resources to it: ships, aircraft and buildings.
        - Cellular (group technology) layout groups machines into cells that produce families of similar parts, combining flexibility and flow.

        Layout tools: flow analysis (from–to charts), relationship charts with closeness ratings, systematic layout planning (SLP) and computer methods such as CRAFT.

        Line balancing assigns tasks to workstations on an assembly line so that each station's work content is close to the cycle time (available time/required output). Balance efficiency = total task time/(number of stations × cycle time). Heuristics such as the largest candidate rule and ranked positional weight method are used.

        Material handling principles include minimising handling, using gravity, unit loads and standardised equipment. Equipment includes conveyors, cranes, hoists, forklifts, AGVs and automated storage and retrieval systems.`),
      M('Production Planning, Forecasting and Inventory Control', 30, 'Forecasting, aggregate planning, MRP, scheduling and inventory models.', `
        Production planning and control (PPC) decides what, how much and when to produce, and ensures that plans are executed.

        Forecasting predicts demand:
        - Qualitative methods: Delphi technique, market surveys and expert opinion, used for new products.
        - Time series methods: moving averages, weighted moving averages and exponential smoothing (Ft+1 = αDt + (1 − α)Ft), with trend and seasonal adjustments.
        - Causal methods such as regression analysis.
        - Forecast accuracy is measured by MAD, MSE and MAPE, with tracking signals to detect bias.

        Planning hierarchy:
        - Aggregate planning balances capacity and demand over the medium term using strategies such as chase (varying production to match demand), level (constant production with inventory) and mixed strategies.
        - The master production schedule (MPS) states what end items to make in each period.
        - Material requirements planning (MRP) uses the MPS, the bill of materials and inventory records to calculate net requirements and the timing of orders for components, offsetting by lead times. MRP II and ERP systems extend this to the whole business.

        Scheduling sequences jobs on machines. Priority rules include first come first served, shortest processing time (minimises average flow time), earliest due date (minimises maximum lateness) and critical ratio. Johnson's rule gives the optimal sequence for n jobs on two machines. Gantt charts visualise schedules.

        Inventory control balances holding costs against ordering costs and shortages:
        - Economic order quantity: EOQ = √(2DS/H), where D is annual demand, S the ordering cost and H the holding cost per unit per year.
        - The reorder point = demand during lead time + safety stock.
        - ABC analysis classifies items by annual value (A items, about 10–20% of items, account for about 70–80% of value and need tight control), with VED and FSN analyses for criticality and movement.`),
      M('Quality Management and Six Sigma', 30, 'Statistical quality control, control charts, sampling, TQM and Six Sigma.', `
        Quality is fitness for use and conformance to requirements. Pioneers include Deming (14 points and the PDCA cycle), Juran (quality trilogy: planning, control and improvement), Crosby (zero defects) and Ishikawa (quality circles and cause-and-effect diagrams).

        Statistical process control (SPC) monitors processes to distinguish common-cause variation (inherent randomness) from special-cause variation (assignable problems to fix):
        - Control charts for variables: X̄ (mean) and R (range) charts, with control limits at ±3 standard deviations of the sample statistic. A point outside the limits or non-random patterns signal special causes.
        - Control charts for attributes: p-charts (proportion defective), np-charts, c-charts (defects per unit) and u-charts.
        - Process capability compares process spread with specification limits: Cp = (USL − LSL)/6σ, and Cpk accounts for centring. Cpk of at least 1.33 is a common requirement.

        Acceptance sampling inspects samples from lots to decide acceptance. Operating characteristic (OC) curves show the probability of accepting lots of different quality; producer's risk (rejecting good lots) and consumer's risk (accepting bad lots) are balanced.

        The seven basic quality tools: check sheets, histograms, Pareto charts (80/20 rule: few causes create most problems), cause-and-effect (fishbone) diagrams, scatter diagrams, stratification and control charts.

        Total quality management (TQM) involves everyone in continuous improvement with customer focus. ISO 9001 specifies quality management system requirements.

        Six Sigma, developed at Motorola, aims for processes with no more than 3.4 defects per million opportunities. Projects follow DMAIC: define, measure, analyse, improve and control. Practitioners are trained as Green Belts and Black Belts. Lean Six Sigma combines waste reduction with variation reduction.`),
      M('Lean Manufacturing and Toyota Production System', 25, 'Lean principles, wastes, JIT, kanban, 5S, kaizen and TPM.', `
        Lean manufacturing, derived from the Toyota Production System (TPS), focuses on maximising customer value while eliminating waste.

        Five lean principles (Womack and Jones): identify value from the customer's perspective, map the value stream, create flow, establish pull and pursue perfection.

        The seven wastes (muda), remembered as TIMWOOD:
        - Transportation, Inventory, Motion, Waiting, Overproduction (the worst, because it hides other problems), Over-processing and Defects.
        - An eighth waste, unused human talent, is often added.

        The two pillars of TPS:
        - Just-in-time (JIT): produce only what is needed, when it is needed, in the quantity needed. Takt time = available time/customer demand sets the production pace. Pull systems use kanban cards or signals to authorise production and movement, limiting inventory. One-piece flow and levelled production (heijunka) smooth operations.
        - Jidoka (automation with a human touch): machines and workers stop when abnormalities occur, so defects are not passed on. Andon lights signal problems, and poka-yoke (mistake-proofing) devices prevent errors.

        Lean tools:
        - Value stream mapping (VSM) shows material and information flow, highlighting waste and lead times.
        - 5S organises the workplace: sort, set in order, shine, standardise and sustain.
        - Kaizen: continuous, incremental improvement by everyone, often through focused kaizen events.
        - SMED (single-minute exchange of dies) reduces changeover times, allowing small batches.
        - Total productive maintenance (TPM) involves operators in maintenance to maximise overall equipment effectiveness: OEE = availability × performance × quality. World-class OEE is about 85%.
        - Standardised work, visual management and gemba walks (going to the actual workplace).

        Indian manufacturers such as Maruti Suzuki and many auto component suppliers have adopted lean practices widely.`),
    ],
    [
      Q('Productivity and Work Study', 'How is standard time calculated?', ['Observed time only', 'Normal time plus allowances', 'Rating minus allowances', 'Cycle time × 2'], 1, 'Standard time = normal time + allowances.'),
      Q('Productivity and Work Study', 'What are therbligs?', ['Machine parts', 'Basic elements of human motion', 'Quality charts', 'Inventory items'], 1, 'Gilbreth’s therbligs classify fundamental motions.'),
      Q('Plant Location, Layout and Material Handling', 'Which layout suits high-volume production of one product?', ['Process layout', 'Product (line) layout', 'Fixed position layout', 'Random layout'], 1, 'Line layouts follow the operation sequence for smooth flow.'),
      Q('Plant Location, Layout and Material Handling', 'Shipbuilding typically uses which layout?', ['Product layout', 'Process layout', 'Fixed position layout', 'Cellular layout'], 2, 'The large product stays in place while resources come to it.'),
      Q('Production Planning, Forecasting and Inventory Control', 'With D = 1,000 units/yr, S = ₹50/order and H = ₹10/unit/yr, the EOQ is…', ['50', '100', '200', '1,000'], 1, 'EOQ = √(2×1000×50/10) = 100.'),
      Q('Production Planning, Forecasting and Inventory Control', 'Which scheduling rule minimises average flow time?', ['Earliest due date', 'Shortest processing time', 'First come first served', 'Longest processing time'], 1, 'SPT minimises mean flow time.'),
      Q('Quality Management and Six Sigma', 'What does the Six Sigma DMAIC acronym begin with?', ['Design', 'Define', 'Develop', 'Deliver'], 1, 'DMAIC: define, measure, analyse, improve, control.'),
      Q('Quality Management and Six Sigma', 'Which chart monitors the proportion of defective items?', ['X̄ chart', 'R chart', 'p-chart', 'Gantt chart'], 2, 'p-charts track fraction defective.'),
      Q('Lean Manufacturing and Toyota Production System', 'Which waste is considered the worst in lean thinking?', ['Motion', 'Overproduction', 'Waiting', 'Transportation'], 1, 'Overproduction creates and hides other wastes.'),
      Q('Lean Manufacturing and Toyota Production System', 'What is OEE?', ['Availability + performance + quality', 'Availability × performance × quality', 'Output per employee', 'Order entry efficiency'], 1, 'OEE multiplies the three loss factors.'),
    ]),
]);
