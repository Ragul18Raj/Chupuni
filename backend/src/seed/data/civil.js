import { course, department, M, Q } from '../helpers.js';

export default department('CIVIL', [
  course('engineering-mechanics', 'Engineering Mechanics', 'Mechanics', 'Beginner', 26,
    'Forces, equilibrium, trusses, friction, centroids and moments of inertia, and the dynamics of particles.',
    ['statics', 'dynamics', 'equilibrium', 'friction', 'trusses'],
    [
      M('Forces and Resultants', 25, 'Vectors, resolution of forces, moments and couples.', `
        Engineering mechanics studies how forces affect bodies. Statics deals with bodies at rest and dynamics with bodies in motion.

        A force is a vector with magnitude, direction and point of application, measured in newtons. Forces are combined using:
        - The parallelogram law and the triangle law for two forces.
        - Resolution into components: Fx = F cos θ and Fy = F sin θ. The resultant of many forces is R = √(ΣFx² + ΣFy²), at angle tan⁻¹(ΣFy/ΣFx).
        - Lami's theorem: if three concurrent forces are in equilibrium, each force is proportional to the sine of the angle between the other two.

        The moment of a force about a point is the force multiplied by its perpendicular distance from the point (M = F × d), measured in N·m. It measures the turning effect. Varignon's theorem states that the moment of a resultant equals the sum of the moments of its components.

        A couple is two equal, opposite, parallel forces separated by a distance. It produces pure rotation with no resultant force, and its moment is the same about every point.

        Any force system can be reduced to a single resultant force and a couple at a chosen point. The principle of transmissibility states that a force can be moved along its line of action without changing its external effect on a rigid body.

        Free-body diagrams, which isolate a body and show every force acting on it, are the essential first step in solving any mechanics problem.`),
      M('Equilibrium and Supports', 25, 'Conditions of equilibrium, support reactions and free-body diagrams.', `
        A body is in equilibrium when the resultant force and resultant moment on it are both zero.

        In two dimensions, the conditions are ΣFx = 0, ΣFy = 0 and ΣM = 0 about any point. These three equations allow three unknowns to be found. If there are more unknowns than equations, the structure is statically indeterminate and needs deformation conditions as well.

        Common supports and their reactions:
        - Roller support: one reaction perpendicular to the surface; the body can move along the surface and rotate.
        - Pinned (hinged) support: two reaction components (horizontal and vertical); rotation is allowed.
        - Fixed support: two reaction components and a moment; no movement or rotation.

        Types of loads on beams:
        - Point (concentrated) loads.
        - Uniformly distributed loads (UDL), replaced for reactions by a single resultant equal to w × L at the centre of the loaded length.
        - Uniformly varying loads (triangular), with a resultant of ½wL at one third of the length from the larger end.
        - Applied moments.

        Example: a simply supported beam of 6 m carries a 12 kN point load 2 m from the left support. Taking moments about the left support, the right reaction is 12 × 2/6 = 4 kN, and the left reaction is 12 − 4 = 8 kN.

        Two-force members carry forces only along their axis, and three-force members in equilibrium have concurrent or parallel forces.`),
      M('Trusses and Frames', 25, 'Analysis of plane trusses by the method of joints and sections.', `
        A truss is a structure of straight members connected at their ends by joints, forming triangles. Roof trusses and bridge trusses are common examples. Analysis assumes:
        - members are connected by frictionless pins;
        - loads act only at joints;
        - member weights are negligible or shared between joints.
        Each member is therefore a two-force member in pure tension or compression.

        A truss is statically determinate and stable if m = 2j − 3, where m is the number of members and j the number of joints. If m < 2j − 3 it is a mechanism; if m > 2j − 3 it is redundant (indeterminate).

        Method of joints:
        - Find the support reactions first.
        - Start at a joint with no more than two unknown member forces and apply ΣFx = 0 and ΣFy = 0.
        - Move from joint to joint.
        Assume members are in tension; a negative answer means compression.

        Method of sections:
        - Cut the truss through no more than three members whose forces are unknown.
        - Apply the three equilibrium equations to one part, often taking moments about the intersection of two unknown forces to find the third directly.
        This is quickest when only a few member forces are needed.

        Zero-force members can be spotted quickly: if two non-collinear members meet at an unloaded joint, both carry zero force; if three members meet at an unloaded joint and two are collinear, the third carries zero force.

        Frames and machines contain multi-force members and are analysed by dismembering them into parts.`),
      M('Friction and Centroids', 25, 'Laws of friction, wedges, centroids and moments of inertia.', `
        Friction is the force that resists sliding between surfaces in contact.

        Laws of dry (Coulomb) friction:
        - The limiting friction force is F = µN, where µ is the coefficient of friction and N the normal reaction.
        - Friction acts opposite to the impending motion and does not depend on the apparent contact area.
        - Kinetic friction (during sliding) is slightly less than static friction.
        - The angle of friction φ satisfies tan φ = µ. A block on an inclined plane starts to slide when the incline angle equals the angle of repose, which equals φ.

        Applications include ladders leaning against walls, wedges used to lift heavy loads, screw jacks and belt friction, where the tension ratio is T₁/T₂ = e^(µθ) for a belt wrapped through angle θ.

        The centroid is the geometric centre of an area; the centre of gravity is where the weight acts.
        - For composite areas: x̄ = ΣAx/ΣA and ȳ = ΣAy/ΣA. Holes are treated as negative areas.
        - Standard results: a rectangle's centroid is at its centre; a triangle's is at one third of the height from the base; a semicircle's is at 4r/(3π) from the diameter.

        The area moment of inertia (second moment of area) measures resistance to bending: I = ∫y²dA.
        - Rectangle about its centroidal axis: I = bd³/12. Circle: I = πd⁴/64.
        - The parallel axis theorem: I = Ic + Ah², where h is the distance between axes.
        - The polar moment J = Ix + Iy is used for torsion.`),
      M('Dynamics of Particles', 25, 'Kinematics, Newton’s laws, work–energy and impulse–momentum.', `
        Dynamics studies motion and its causes.

        Kinematics describes motion without considering forces:
        - For constant acceleration: v = u + at, s = ut + ½at² and v² = u² + 2as.
        - Projectile motion combines constant horizontal velocity with vertical motion under gravity. Range on level ground is R = u² sin 2θ/g, maximum at 45°.
        - Circular motion has centripetal acceleration v²/r towards the centre.
        - Relative velocity: the velocity of A relative to B is vA − vB.

        Kinetics relates forces to motion:
        - Newton's second law: F = ma.
        - D'Alembert's principle adds an inertia force −ma so that dynamics problems can be solved as equilibrium problems.

        Work–energy principle: the work done by all forces equals the change in kinetic energy. Work = force × displacement in its direction; kinetic energy = ½mv²; potential energy = mgh; spring energy = ½kx². When only conservative forces act, total mechanical energy is conserved. Power is the rate of doing work, P = Fv.

        Impulse–momentum principle: impulse (force × time) equals the change in momentum (mv). When no external impulse acts, total momentum is conserved, which is used to analyse collisions.

        Collisions are described by the coefficient of restitution e, the ratio of the velocity of separation to the velocity of approach: e = 1 for perfectly elastic and e = 0 for perfectly plastic impact. Real impacts lie between, with kinetic energy lost as heat, sound and deformation.`),
    ],
    [
      Q('Forces and Resultants', 'What is the moment of a 50 N force acting 0.4 m from a pivot (perpendicular)?', ['12.5 N·m', '20 N·m', '50 N·m', '125 N·m'], 1, 'M = F × d = 50 × 0.4 = 20 N·m.'),
      Q('Forces and Resultants', 'What does a couple produce?', ['Pure translation', 'Pure rotation with no resultant force', 'No effect', 'Only tension'], 1, 'Equal and opposite forces cancel, leaving only a moment.'),
      Q('Equilibrium and Supports', 'How many reaction components does a fixed support provide in 2D?', ['1', '2', '3', '4'], 2, 'Horizontal and vertical forces plus a moment.'),
      Q('Equilibrium and Supports', 'A 6 m simply supported beam carries 12 kN at 2 m from the left. What is the left reaction?', ['4 kN', '6 kN', '8 kN', '12 kN'], 2, 'Right = 12×2/6 = 4 kN, so left = 8 kN.'),
      Q('Trusses and Frames', 'A truss has 9 joints. How many members make it just rigid and determinate?', ['12', '15', '18', '21'], 1, 'm = 2j − 3 = 15.'),
      Q('Trusses and Frames', 'When is the method of sections preferred over the method of joints?', ['When all forces are needed', 'When only a few member forces are needed', 'For frames only', 'Never'], 1, 'A section through three members finds those forces directly.'),
      Q('Friction and Centroids', 'A block on an incline starts to slide when the incline angle equals…', ['45°', 'The angle of repose (angle of friction)', '90°', 'Zero'], 1, 'Sliding begins when tan θ = µ.'),
      Q('Friction and Centroids', 'What is the moment of inertia of a rectangle about its centroidal axis parallel to the base?', ['bd²/6', 'bd³/12', 'bd³/3', 'πd⁴/64'], 1, 'I = bd³/12.'),
      Q('Dynamics of Particles', 'At what launch angle is projectile range maximum on level ground?', ['30°', '45°', '60°', '90°'], 1, 'sin 2θ is maximum at θ = 45°.'),
      Q('Dynamics of Particles', 'What is the coefficient of restitution for a perfectly plastic impact?', ['0', '0.5', '1', 'Infinity'], 0, 'Bodies move together after a perfectly plastic impact.'),
    ]),

  course('strength-of-materials', 'Strength of Materials', 'Structures', 'Intermediate', 30,
    'Stress and strain, bending and shear in beams, torsion, deflection and the buckling of columns.',
    ['stress', 'strain', 'bending', 'torsion', 'columns'],
    [
      M('Simple Stresses and Strains', 25, 'Stress, strain, Hooke’s law, elastic constants and thermal stress.', `
        Strength of materials predicts how structural members deform and whether they will fail under load.

        Stress is internal force per unit area: σ = P/A, in N/mm² (MPa). It can be tensile, compressive or shear (τ = V/A, acting parallel to the surface).

        Strain is deformation per unit length: ε = δL/L, which is dimensionless.

        Hooke's law: within the elastic limit, stress is proportional to strain, σ = Eε, where E is Young's modulus (about 200 GPa for steel and 25–30 GPa for concrete). The elongation of a bar is δL = PL/(AE).

        The stress–strain curve for mild steel shows the proportional limit, elastic limit, upper and lower yield points, strain hardening, ultimate strength and fracture. Ductile materials such as steel deform a lot before breaking; brittle materials such as cast iron and concrete fracture with little deformation.

        Elastic constants:
        - Poisson's ratio µ is lateral strain divided by longitudinal strain, about 0.3 for steel.
        - The modulus of rigidity G relates shear stress to shear strain.
        - The bulk modulus K relates pressure to volumetric strain.
        - They are related by E = 2G(1 + µ) = 3K(1 − 2µ).

        Thermal stress arises when a member is prevented from expanding or contracting: σ = EαΔT, where α is the coefficient of thermal expansion. This is why rails and bridges have expansion joints.

        The factor of safety is the ratio of ultimate (or yield) stress to working stress.`),
      M('Shear Force and Bending Moment', 30, 'SFD and BMD for beams under various loads.', `
        Beams carry loads mainly by bending. At any section, the internal effects are the shear force (V), the sum of vertical forces on one side, and the bending moment (M), the sum of moments on one side.

        Sign conventions commonly used: shear is positive when the left part tends to move up relative to the right; bending moment is positive (sagging) when the beam bends concave upwards and negative (hogging) when convex upwards.

        Relationships between load w, shear V and moment M:
        - dV/dx = −w and dM/dx = V.
        - The bending moment is maximum (or minimum) where the shear force is zero or changes sign. This locates the critical section for design.
        - Under a point load, the SFD jumps and the BMD has a kink; under a UDL, the SFD is linear and the BMD parabolic.

        Standard results:
        - Simply supported beam with central point load W: maximum BM = WL/4 at mid-span.
        - Simply supported beam with UDL w: maximum BM = wL²/8 at mid-span, and maximum shear wL/2 at the supports.
        - Cantilever with point load W at the free end: maximum BM = WL (hogging) at the fixed end.
        - Cantilever with UDL: maximum BM = wL²/2 at the fixed end.

        A point of contraflexure is where the bending moment changes sign, occurring in overhanging and continuous beams. Reinforcement in concrete beams must follow the moment diagram, switching from bottom to top where hogging occurs.`),
      M('Bending and Shear Stresses in Beams', 30, 'The flexure formula, section modulus and shear stress distribution.', `
        Bending moment creates normal stresses across a beam's cross-section.

        Theory of simple bending, assuming plane sections remain plane and the material is linearly elastic:
        M/I = σ/y = E/R,
        where I is the moment of inertia about the neutral axis, y the distance from the neutral axis, E Young's modulus and R the radius of curvature.

        - Stress varies linearly across the depth: zero at the neutral axis (which passes through the centroid) and maximum at the extreme fibres. In a sagging beam, the top is in compression and the bottom in tension.
        - The section modulus Z = I/ymax gives σmax = M/Z. For a rectangle, Z = bd²/6, so doubling depth quadruples strength while doubling width only doubles it. This is why beams are deep rather than wide.
        - I-sections place most material far from the neutral axis, where it is most effective, giving high strength for their weight.

        Shear stress in beams: τ = VAȳ/(Ib), where Aȳ is the first moment of the area beyond the point considered and b the width at that point.
        - In a rectangular section, shear stress is parabolic, zero at the top and bottom and maximum at the neutral axis, 1.5 times the average.
        - In a circular section, the maximum is 4/3 times the average.
        - In I-sections, the web carries most of the shear.

        Beams of uniform strength vary their section so that the maximum stress is equal everywhere.`),
      M('Torsion and Deflection', 30, 'Torsion of shafts and deflection of beams.', `
        Torsion: a shaft carrying torque T develops shear stresses. The torsion equation is
        T/J = τ/r = Gθ/L,
        where J is the polar moment of inertia (πd⁴/32 for a solid shaft), G the modulus of rigidity and θ the angle of twist over length L.

        - Shear stress is zero at the centre and maximum at the surface, so hollow shafts are more efficient: they save much weight with little loss of strength.
        - Power transmitted: P = 2πNT/60, with N in rpm.
        - Shafts are designed for both strength (allowable shear stress) and stiffness (allowable twist).

        Deflection of beams: excessive deflection causes cracking of finishes, discomfort and poor appearance, so codes limit it, typically to span/250 for concrete beams.

        The differential equation of the elastic curve is EI d²y/dx² = M. Methods to solve it:
        - Double integration, with boundary conditions at supports.
        - Macaulay's method, handling discontinuous loads in one equation.
        - Moment-area theorems and the conjugate beam method.
        - Energy methods, such as Castigliano's theorem.

        Standard maximum deflections:
        - Simply supported beam, central point load: WL³/(48EI).
        - Simply supported beam, UDL: 5wL⁴/(384EI).
        - Cantilever, end point load: WL³/(3EI).
        - Cantilever, UDL: wL⁴/(8EI).

        Deflection depends strongly on span (L³ or L⁴), so doubling the span increases UDL deflection 16 times. Flexural rigidity EI measures resistance to bending deformation.`),
      M('Columns and Combined Stresses', 25, 'Buckling, Euler’s formula, principal stresses and thin cylinders.', `
        Columns are compression members. Short columns fail by crushing, but long, slender columns fail by buckling at loads well below their crushing strength.

        Euler's critical buckling load: Pcr = π²EI/Le², where Le is the effective length:
        - both ends pinned: Le = L;
        - one end fixed, the other free: Le = 2L;
        - both ends fixed: Le = L/2;
        - one end fixed, the other pinned: Le = L/√2.
        Fixing the ends greatly increases capacity.

        The slenderness ratio Le/r, where r = √(I/A) is the radius of gyration, measures susceptibility to buckling. Euler's formula is valid only for long columns. The Rankine–Gordon formula combines crushing and buckling for intermediate columns. Columns buckle about the axis with the least moment of inertia.

        Combined stresses: an eccentric load causes both direct and bending stress, σ = P/A ± M/Z. To avoid tension in a rectangular section, the load must fall within the middle third (the kern), which matters for masonry walls and dams.

        Principal stresses: at any point under combined normal and shear stresses, there are planes with no shear where normal stresses are maximum and minimum:
        σ₁,₂ = (σx + σy)/2 ± √(((σx − σy)/2)² + τ²).
        Mohr's circle represents this graphically, and maximum shear stress equals the circle's radius.

        Thin cylinders under internal pressure p: hoop stress pd/(2t) is twice the longitudinal stress pd/(4t), so pipes split lengthwise.`),
    ],
    [
      Q('Simple Stresses and Strains', 'A 20 kN load acts on a 400 mm² bar. What is the stress?', ['5 MPa', '50 MPa', '500 MPa', '0.05 MPa'], 1, 'σ = 20,000/400 = 50 N/mm².'),
      Q('Simple Stresses and Strains', 'Which relation connects E, G and Poisson’s ratio µ?', ['E = G(1 + µ)', 'E = 2G(1 + µ)', 'E = 3G(1 − µ)', 'E = G/µ'], 1, 'E = 2G(1 + µ).'),
      Q('Shear Force and Bending Moment', 'What is the maximum bending moment in a simply supported beam with UDL w over span L?', ['wL/2', 'wL²/2', 'wL²/8', 'wL/4'], 2, 'Maximum BM = wL²/8 at mid-span.'),
      Q('Shear Force and Bending Moment', 'Where is the bending moment maximum along a beam?', ['Where shear is maximum', 'Where shear force is zero or changes sign', 'Always at supports', 'At the free end only'], 1, 'Since dM/dx = V, M is extreme where V = 0.'),
      Q('Bending and Shear Stresses in Beams', 'Where is bending stress zero in a beam section?', ['At the top fibre', 'At the neutral axis', 'At the bottom fibre', 'Everywhere'], 1, 'Bending stress varies linearly from zero at the neutral axis.'),
      Q('Bending and Shear Stresses in Beams', 'Maximum shear stress in a rectangular beam is how many times the average?', ['1.0', '1.33', '1.5', '2.0'], 2, 'The parabolic distribution peaks at 1.5 × average.'),
      Q('Torsion and Deflection', 'Why are hollow shafts more efficient than solid shafts?', ['They are cheaper to paint', 'Material near the centre carries little stress, so removing it saves weight', 'They twist more', 'They have no shear stress'], 1, 'Shear stress is maximum at the surface and low near the centre.'),
      Q('Torsion and Deflection', 'Maximum deflection of a simply supported beam with central point load W is…', ['WL³/(3EI)', 'WL³/(48EI)', '5wL⁴/(384EI)', 'wL⁴/(8EI)'], 1, 'δ = WL³/(48EI).'),
      Q('Columns and Combined Stresses', 'What is the effective length of a column fixed at both ends?', ['2L', 'L', 'L/√2', 'L/2'], 3, 'Both ends fixed gives Le = L/2.'),
      Q('Columns and Combined Stresses', 'In a thin cylinder under pressure, hoop stress is…', ['Equal to longitudinal stress', 'Twice the longitudinal stress', 'Half the longitudinal stress', 'Zero'], 1, 'Hoop stress pd/2t is twice longitudinal stress pd/4t.'),
    ]),

  course('structural-analysis', 'Structural Analysis', 'Structures', 'Advanced', 32,
    'Determinacy, influence lines, energy methods, slope deflection, moment distribution and the matrix stiffness method.',
    ['structural analysis', 'influence lines', 'moment distribution', 'indeterminate structures', 'stiffness method'],
    [
      M('Structural Systems and Determinacy', 25, 'Types of structures, loads, static and kinematic indeterminacy.', `
        Structural analysis determines the internal forces, moments and deflections in a structure under loads, so that members can be designed safely.

        Structural forms include beams, frames, trusses, arches, cables, plates and shells. Each carries load differently: beams by bending, trusses by axial forces, cables by tension and arches mainly by compression.

        Loads (in India, specified by IS 875):
        - dead loads from self-weight and permanent finishes;
        - imposed (live) loads from occupants and furniture, such as 2 kN/m² for residential floors;
        - wind loads depending on location, height and terrain;
        - earthquake loads from IS 1893, based on seismic zone, soil type and building importance;
        - snow, temperature and settlement effects.

        Static indeterminacy is the number of unknown forces beyond those found from equilibrium equations alone.
        - For plane frames: Ds = 3m + r − 3j − (releases), where m is members, r reactions and j joints.
        - For plane trusses: Ds = m + r − 2j.
        - A determinate structure has Ds = 0; if Ds is negative, the structure is unstable.

        Kinematic indeterminacy is the number of unknown joint displacements (degrees of freedom): rotations and translations.

        Indeterminate structures are stiffer and can redistribute load if one part yields, providing redundancy, but they are affected by settlement and temperature changes. They are analysed either by force methods (treating redundant forces as unknowns, with compatibility equations) or displacement methods (treating joint displacements as unknowns, with equilibrium equations).`),
      M('Influence Lines and Moving Loads', 25, 'Influence lines for reactions, shear and moment, and the Müller-Breslau principle.', `
        Bridges, crane girders and similar structures carry moving loads such as vehicles and trains. The critical position of each load must be found.

        An influence line shows how a particular response (a reaction, or the shear or moment at a specific section) varies as a unit load moves across the structure. This differs from a bending moment diagram, which shows the moment at every section for one fixed load position.

        Influence lines for a simply supported beam of span L:
        - Reaction at the left support: a straight line from 1 at the left support to 0 at the right.
        - Shear at a section at distance a from the left: a line from 0 to −a/L just left of the section, jumping to (L − a)/L just right, then decreasing to 0.
        - Bending moment at the section: a triangle with maximum ordinate a(L − a)/L at the section.

        Using influence lines:
        - For point loads, response = Σ(load × ordinate).
        - For a UDL, response = intensity × area under the influence line over the loaded length.
        - For maximum positive shear or moment, load only the regions with positive ordinates.

        The Müller-Breslau principle: the influence line for a response is the deflected shape obtained by removing the restraint for that response and applying a unit displacement. It gives quick qualitative influence lines for indeterminate beams.

        For a series of wheel loads, the maximum moment under a load occurs when the centre of the span bisects the distance between that load and the resultant of all loads. Absolute maximum moment governs bridge girder design under IRC loadings.`),
      M('Energy Methods and Deflection of Structures', 25, 'Strain energy, Castigliano’s theorems and the unit load method.', `
        Energy methods calculate deflections and analyse indeterminate structures using the principle that work done by loads is stored as strain energy.

        Strain energy:
        - Axial: U = P²L/(2AE).
        - Bending: U = ∫M²dx/(2EI).
        - Torsion and shear have similar expressions.

        Castigliano's first theorem: the partial derivative of strain energy with respect to a displacement gives the corresponding force.

        Castigliano's second theorem: the partial derivative of strain energy with respect to a load gives the deflection at that load in its direction: δ = ∂U/∂P. To find deflection where there is no load, apply a fictitious load, differentiate and then set it to zero.

        The unit load method (virtual work), the most versatile approach:
        - For beams and frames, δ = ∫(Mm/EI)dx, where M is the moment from actual loads and m the moment from a unit load applied at the point and in the direction of the required deflection. Use a unit moment to find rotations.
        - For trusses, δ = Σ(PkL/AE), where k is the member force from a unit load.

        Maxwell's reciprocal theorem: the deflection at point A due to a unit load at B equals the deflection at B due to a unit load at A. Betti's law generalises this. These theorems justify the symmetry of flexibility and stiffness matrices.

        The theorem of least work, which follows from Castigliano, states that redundant forces take the values that minimise strain energy, giving the extra equations to solve indeterminate structures.`),
      M('Slope Deflection and Moment Distribution', 30, 'Classical displacement methods for continuous beams and frames.', `
        Displacement methods are well suited to continuous beams and rigid frames.

        The slope deflection method expresses each member end moment in terms of the joint rotations, the chord rotation from sway and the fixed-end moments:
        Mab = FEMab + (2EI/L)(2θa + θb − 3ψ).
        Equilibrium equations at each joint (the sum of end moments equals zero) and shear equations for sway are solved for the unknown rotations and displacements, then the end moments follow.

        Fixed-end moments for common loads: a central point load W gives WL/8 at each end; a UDL w gives wL²/12 at each end.

        The moment distribution method, developed by Hardy Cross in 1930, avoids solving simultaneous equations by iterating:
        1. Lock all joints and compute fixed-end moments.
        2. Release each joint in turn. The unbalanced moment is distributed to connected members in proportion to their distribution factors, which are relative stiffnesses: k = 4EI/L for a far end fixed, or 3EI/L for a far end pinned.
        3. Carry over half of each distributed moment to the far end (carry-over factor 0.5 for a fixed far end).
        4. Repeat until the unbalanced moments become negligible, then sum the columns.

        Sway in unsymmetrical frames is handled with an additional sway correction stage.

        Kani's method is another iterative approach. These hand methods remain valuable for checking computer results and understanding structural behaviour, such as how stiffer members attract more moment.`),
      M('Matrix Methods and Software', 30, 'The stiffness method, global assembly and computer analysis.', `
        Modern structural analysis uses matrix methods implemented in computer programs.

        The flexibility (force) method uses redundant forces as unknowns and requires choosing a primary structure, which makes it hard to automate.

        The stiffness (displacement) method is systematic and is the basis of almost all structural software:
        1. Number the joints and degrees of freedom.
        2. Form each member's stiffness matrix in local coordinates. For a 2D frame member with axial and bending stiffness, it is a 6 × 6 matrix with terms such as AE/L, 12EI/L³, 6EI/L² and 4EI/L.
        3. Transform each member matrix into global coordinates with a rotation matrix: k_global = Tᵀ k_local T.
        4. Assemble the global stiffness matrix K by adding member contributions at the matching degrees of freedom.
        5. Form the load vector, including equivalent joint loads from member loads.
        6. Apply boundary conditions at supports.
        7. Solve K·D = F for the unknown displacements D.
        8. Back-calculate member end forces and support reactions.

        The stiffness matrix is symmetric, sparse and banded, which allows efficient solution of thousands of equations.

        The finite element method extends these ideas to plates, shells and solids by dividing them into small elements.

        Software such as STAAD.Pro, ETABS, SAP2000 and Robot performs linear and non-linear static, dynamic and seismic analyses. Engineers must still check results with hand calculations, verify input and supports, and judge whether the model reflects reality, since "garbage in, garbage out" applies.`),
    ],
    [
      Q('Structural Systems and Determinacy', 'What does a negative static indeterminacy indicate?', ['A determinate structure', 'An unstable structure (mechanism)', 'A very stiff structure', 'A truss'], 1, 'Too few restraints means the structure can move.'),
      Q('Structural Systems and Determinacy', 'Which Indian standard specifies earthquake loads?', ['IS 456', 'IS 875', 'IS 1893', 'IS 800'], 2, 'IS 1893 covers seismic design criteria.'),
      Q('Influence Lines and Moving Loads', 'What does an influence line show?', ['Moment at every section for one load position', 'How one response varies as a unit load moves across', 'The deflected shape under dead load', 'Wind pressure distribution'], 1, 'It plots a single response against load position.'),
      Q('Influence Lines and Moving Loads', 'The Müller-Breslau principle obtains influence lines from…', ['Load tables', 'The deflected shape after releasing the restraint and applying a unit displacement', 'Moment distribution', 'Mohr’s circle'], 1, 'The released structure’s displaced shape is the influence line.'),
      Q('Energy Methods and Deflection of Structures', 'Castigliano’s second theorem gives deflection as…', ['∂U/∂δ', '∂U/∂P', 'U × P', 'P/U'], 1, 'Deflection is the derivative of strain energy with respect to the load.'),
      Q('Energy Methods and Deflection of Structures', 'Maxwell’s reciprocal theorem implies the flexibility matrix is…', ['Diagonal', 'Symmetric', 'Zero', 'Singular'], 1, 'Reciprocal deflections are equal, giving symmetry.'),
      Q('Slope Deflection and Moment Distribution', 'What is the fixed-end moment for a UDL w on span L?', ['wL²/8', 'wL²/12', 'WL/8', 'wL²/24'], 1, 'FEM = wL²/12 at each end.'),
      Q('Slope Deflection and Moment Distribution', 'What is the carry-over factor to a fixed far end in moment distribution?', ['0', '0.5', '0.75', '1'], 1, 'Half the distributed moment carries to the fixed far end.'),
      Q('Matrix Methods and Software', 'In the stiffness method, the main unknowns are…', ['Redundant forces', 'Joint displacements', 'Material strengths', 'Load factors'], 1, 'Displacements are solved from K·D = F.'),
      Q('Matrix Methods and Software', 'Why must engineers check software results by hand?', ['Software is always wrong', 'Wrong input or modelling assumptions give wrong results', 'Codes require handwritten reports', 'Software cannot do statics'], 1, 'Garbage in, garbage out: models must be verified.'),
    ]),

  course('concrete-technology-and-rcc-design', 'Concrete Technology & RCC Design', 'Concrete', 'Intermediate', 34,
    'Concrete materials, mix design and properties, and limit state design of reinforced concrete beams, slabs and columns to IS 456.',
    ['concrete', 'rcc', 'mix design', 'is 456', 'limit state'],
    [
      M('Concrete Materials', 25, 'Cement, aggregates, water and admixtures.', `
        Concrete is a mixture of cement, fine aggregate (sand), coarse aggregate and water, and is the most widely used construction material in the world.

        Cement: Ordinary Portland Cement (OPC) is made by heating limestone and clay to form clinker, then grinding it with gypsum, which controls setting. Its main compounds are C₃S (early strength), C₂S (later strength), C₃A (rapid setting and heat) and C₄AF. Grades 33, 43 and 53 indicate 28-day strength in MPa. Portland Pozzolana Cement (PPC, with fly ash) and Portland Slag Cement (PSC) produce less heat, resist chemicals better and have lower carbon footprints. Cement hydration produces calcium silicate hydrate (C-S-H), the binding gel, and calcium hydroxide.

        Aggregates make up about 60–75% of the volume. They should be strong, clean, durable and well graded so smaller particles fill gaps between larger ones. Fine aggregate is classified into grading zones I to IV (IS 383). Manufactured sand (M-sand) is increasingly used as river sand becomes scarce. The fineness modulus indicates average particle size.

        Water should be fit for drinking, free of oils, acids and organic matter. The water–cement ratio is the most important factor controlling strength: Abrams' law states that strength decreases as the water–cement ratio increases.

        Admixtures modify properties:
        - plasticisers and superplasticisers improve workability without extra water;
        - accelerators and retarders change setting time;
        - air-entraining agents improve freeze–thaw resistance;
        - mineral admixtures such as fly ash, slag and silica fume improve durability.`),
      M('Properties of Fresh and Hardened Concrete', 25, 'Workability, strength, durability and testing.', `
        Fresh concrete must be workable enough to be mixed, placed and compacted without segregation (separation of coarse aggregate) or bleeding (water rising to the surface).

        Workability tests:
        - The slump test is the most common site test; slumps of 25–75 mm suit ordinary reinforced work, and higher values suit pumped concrete.
        - The compaction factor and Vee-Bee tests suit low-workability mixes; the flow test is used for self-compacting concrete.

        Placing and compaction: concrete should be placed within its initial setting time and compacted with needle vibrators to remove entrapped air, since 5% voids can reduce strength by about 30%.

        Curing keeps concrete moist and warm so hydration continues. Ordinary concrete is cured for at least 7 days (10 days with mineral admixtures or in hot weather) by ponding, wet coverings or curing compounds. Poor curing causes weak, cracked and permeable surfaces.

        Hardened concrete:
        - Compressive strength is measured on 150 mm cubes at 28 days. The grade M25 means a characteristic strength fck of 25 MPa, which 95% of test results should exceed.
        - Tensile strength is only about 10% of compressive strength, which is why steel reinforcement is needed. Flexural strength fcr = 0.7√fck.
        - Elastic modulus Ec = 5000√fck (IS 456).
        - Time-dependent effects: shrinkage as concrete dries and creep under sustained load.

        Durability depends on low permeability, adequate cover and the right cement and water–cement ratio for the exposure. Non-destructive tests include the rebound hammer and ultrasonic pulse velocity.`),
      M('Mix Design and Limit State Philosophy', 25, 'Designing concrete mixes and the basis of limit state design.', `
        Mix design selects proportions of cement, water, aggregates and admixtures to achieve the required strength, workability and durability economically. In India it follows IS 10262.

        Steps in mix design:
        1. Target mean strength: f'ck = fck + 1.65s, where s is the standard deviation (for example 4 MPa for M25), so that only 5% of results fall below fck.
        2. Choose the water–cement ratio from strength relationships and check it against the durability maximum for the exposure condition (IS 456 Table 5).
        3. Choose water content for the required slump and aggregate size, reduced when superplasticisers are used.
        4. Calculate cement content and check the minimum for durability.
        5. Determine the proportions of coarse and fine aggregate from their volumes.
        6. Make trial mixes, test them and adjust.
        Nominal mixes such as 1:1.5:3 for M20 are allowed only for minor work.

        Limit state design (IS 456:2000) ensures that a structure does not reach any limit state, a condition in which it becomes unfit for use:
        - Limit state of collapse: flexure, shear, compression and torsion.
        - Limit state of serviceability: deflection, cracking and durability.

        Safety comes from partial safety factors:
        - Loads are factored up: 1.5(DL + LL) for the usual combination.
        - Material strengths are factored down: γm = 1.5 for concrete and 1.15 for steel, so design strengths are 0.67fck/1.5 = 0.446fck for concrete and 0.87fy for steel.

        Fe 500 and Fe 550 grade TMT bars are common, with fy of 500 and 550 MPa.`),
      M('Design of Beams and Slabs', 30, 'Flexure, shear and serviceability design of beams and slabs.', `
        In a reinforced concrete beam, concrete resists compression and steel bars resist tension.

        Flexure (limit state of collapse), using the IS 456 stress block:
        - The depth of the neutral axis is xu = 0.87fy·Ast/(0.36fck·b).
        - xu must not exceed xu,max (0.46d for Fe 500 steel) to ensure ductile, under-reinforced behaviour, where steel yields before concrete crushes, giving warning before failure.
        - Moment of resistance: Mu = 0.87fy·Ast·(d − 0.42xu).
        - The limiting moment is Mu,lim = 0.133fck·bd² for Fe 500. If the factored moment exceeds this, a doubly reinforced section or a deeper beam is needed.
        - Minimum steel is 0.85bd/fy, and maximum steel 4% of the gross area.

        Shear: nominal shear stress τv = Vu/(bd) is compared with the concrete's capacity τc, which depends on the grade and steel percentage. Where τv > τc, vertical stirrups are designed for the excess; τv must never exceed τc,max. Minimum stirrups are always provided.

        Serviceability: deflection is controlled by limiting the span-to-effective-depth ratio (20 for simply supported, 7 for cantilevers, 26 for continuous beams, modified for steel stress). Clear cover (20–75 mm depending on exposure) protects steel from corrosion.

        Slabs:
        - One-way slabs (long span/short span > 2) bend mainly in the short direction, with distribution steel in the other.
        - Two-way slabs bend both ways and use the moment coefficients of IS 456 Annex D.
        - Slabs are usually thin enough that no shear reinforcement is needed.`),
      M('Design of Columns and Footings', 30, 'Axially and eccentrically loaded columns and isolated footings.', `
        Columns carry loads from beams and slabs down to foundations.

        Classification:
        - Short columns, with effective length to least lateral dimension ratio below 12, fail by crushing.
        - Slender columns (ratio 12 or more) are affected by additional moments from lateral deflection.

        Design of an axially loaded short column:
        Pu = 0.4fck·Ac + 0.67fy·Asc,
        where Ac is the concrete area and Asc the longitudinal steel area. IS 456 requires a minimum eccentricity in design, which this formula allows for when the eccentricity is small.

        Reinforcement rules:
        - Longitudinal steel between 0.8% and 6% of the gross area (4% is a practical maximum), at least four bars in rectangular columns and six in circular, of at least 12 mm diameter.
        - Lateral ties hold the bars in place and prevent buckling; their spacing must not exceed the least lateral dimension, 16 times the smallest bar diameter or 300 mm.
        - Helically reinforced columns get a 5% strength increase for their extra ductility.

        Columns with axial load and bending are designed with interaction diagrams (SP 16 charts), which plot combinations of axial load and moment the section can resist. Biaxial bending is checked with an interaction formula.

        Isolated footings spread column loads to the soil:
        - The area is chosen from the safe bearing capacity of the soil using service loads.
        - The depth is governed by one-way (beam) shear at d from the column face and two-way (punching) shear at d/2 from it.
        - Steel is designed for bending at the column face.
        - Combined footings, rafts and piles are used when loads are heavy or soil is weak.

        Ductile detailing to IS 13920 is required in seismic zones.`),
    ],
    [
      Q('Concrete Materials', 'According to Abrams’ law, concrete strength decreases as…', ['Cement content increases', 'The water–cement ratio increases', 'Curing time increases', 'Aggregate size decreases'], 1, 'More water relative to cement means weaker, more porous concrete.'),
      Q('Concrete Materials', 'Why is gypsum added to cement clinker?', ['To increase strength', 'To control setting time', 'To add colour', 'To reduce cost only'], 1, 'Gypsum prevents flash setting by controlling C₃A reaction.'),
      Q('Properties of Fresh and Hardened Concrete', 'What does M25 mean?', ['25 kg of cement', 'Characteristic compressive strength of 25 MPa at 28 days', '25 days curing', 'Mix ratio 1:2:5'], 1, 'M stands for mix and 25 for fck in MPa.'),
      Q('Properties of Fresh and Hardened Concrete', 'Which test is most commonly used on site to measure workability?', ['Rebound hammer', 'Slump test', 'Cube test', 'Ultrasonic pulse velocity'], 1, 'The slump cone test is quick and simple.'),
      Q('Mix Design and Limit State Philosophy', 'What is the target mean strength for M25 with s = 4 MPa?', ['25 MPa', '29 MPa', '31.6 MPa', '35 MPa'], 2, 'f’ck = 25 + 1.65 × 4 = 31.6 MPa.'),
      Q('Mix Design and Limit State Philosophy', 'What partial safety factor does IS 456 apply to steel?', ['1.0', '1.15', '1.5', '2.0'], 1, 'γm = 1.15 for steel, giving design strength 0.87fy.'),
      Q('Design of Beams and Slabs', 'Why are beams designed as under-reinforced?', ['To save concrete', 'Steel yields first, giving ductile failure with warning', 'To increase deflection', 'To avoid stirrups'], 1, 'Ductile failure gives visible warning before collapse.'),
      Q('Design of Beams and Slabs', 'A slab with long span/short span ratio of 2.5 is designed as…', ['Two-way slab', 'One-way slab', 'Flat slab', 'Waffle slab'], 1, 'Ratios above 2 behave as one-way slabs.'),
      Q('Design of Columns and Footings', 'What is the minimum longitudinal steel in an RCC column per IS 456?', ['0.4%', '0.8%', '2%', '6%'], 1, 'Columns need at least 0.8% of gross area.'),
      Q('Design of Columns and Footings', 'Which check usually governs the depth of an isolated footing?', ['Bearing only', 'One-way and punching shear', 'Deflection', 'Torsion'], 1, 'Shear checks typically control footing depth.'),
    ]),

  course('geotechnical-engineering', 'Geotechnical Engineering', 'Geotechnical', 'Intermediate', 30,
    'Soil properties and classification, permeability, consolidation, shear strength, bearing capacity and foundations.',
    ['soil mechanics', 'foundations', 'consolidation', 'shear strength', 'bearing capacity'],
    [
      M('Soil Formation, Properties and Classification', 25, 'Phase relationships, index properties and soil classification.', `
        Soil is formed by the weathering of rocks. Residual soils stay where they formed; transported soils are moved by water (alluvial), wind (aeolian, such as loess) or glaciers. India's black cotton soils, formed from basalt, swell and shrink dramatically with moisture and cause much damage to light structures.

        Soil is a three-phase system of solids, water and air. Phase relationships:
        - Void ratio e = Vv/Vs and porosity n = Vv/V, related by n = e/(1 + e).
        - Water content w = Ww/Ws.
        - Degree of saturation S = Vw/Vv.
        - Specific gravity of solids G, typically 2.65–2.7.
        - Key relation: Se = wG.
        - Unit weights: bulk, dry γd = γ/(1 + w), saturated and submerged.

        Index properties:
        - Particle size distribution by sieve analysis (coarse soils) and hydrometer analysis (fine soils). Coefficients of uniformity Cu = D60/D10 and curvature Cc describe grading; well-graded sands need Cu > 6 and Cc between 1 and 3.
        - Atterberg limits for fine soils: the liquid limit (LL), plastic limit (PL) and shrinkage limit. The plasticity index PI = LL − PL indicates plasticity.
        - Relative density for sands and consistency index for clays.

        Classification (IS 1498, similar to the Unified system):
        - Coarse-grained soils, with more than half retained on the 75 µm sieve: gravels (G) and sands (S), graded well (W) or poorly (P), or with silt (M) or clay (C).
        - Fine-grained soils: silts (M), clays (C) and organic soils (O), of low, intermediate or high plasticity, classified with the plasticity chart and the A-line.`),
      M('Permeability and Seepage', 25, 'Darcy’s law, permeability tests, flow nets and effective stress.', `
        Water flows through the connected voids in soil.

        Darcy's law: the flow velocity is proportional to the hydraulic gradient, v = ki, and discharge q = kiA, where k is the coefficient of permeability (hydraulic conductivity). Typical values range from about 1 cm/s for gravel to less than 10⁻⁷ cm/s for clay, a difference of over a million times.

        Permeability depends on particle size (roughly proportional to D10², by Hazen's formula), void ratio, soil structure, saturation and the water's viscosity.

        Tests:
        - The constant head test, for coarse soils with high permeability.
        - The falling head test, for fine soils.
        - Field pumping tests give in-situ values for large areas.

        Effective stress, Terzaghi's key principle: total stress σ in saturated soil is shared between the soil skeleton and the pore water, σ = σ' + u, where u is pore water pressure and σ' effective stress. Only effective stress controls soil strength and compression.

        Seepage forces act on soil grains in the direction of flow. When water flows upward with a hydraulic gradient equal to the critical gradient, ic = (G − 1)/(1 + e), approximately 1, the effective stress becomes zero and sand loses all strength. This is the quick sand condition, and it can cause piping failures below dams and excavations.

        Flow nets, drawn with flow lines and equipotential lines crossing at right angles, solve two-dimensional seepage problems: q = kH(Nf/Nd). Filters and cut-off walls control seepage under dams.`),
      M('Compaction and Consolidation', 30, 'Proctor compaction, consolidation theory and settlement.', `
        Compaction densifies soil by expelling air through mechanical energy, such as rolling or ramming. It increases strength and reduces permeability and settlement, and is essential for embankments, roads and fills.

        The Proctor test compacts soil at various water contents. Dry density increases with water content up to the optimum moisture content (OMC) and maximum dry density (MDD), and then decreases because water occupies voids. The modified Proctor test uses more energy, giving a higher MDD at lower OMC. Field compaction is specified as a percentage of MDD, such as 95%, and checked with core cutter or sand replacement tests. Rollers suit soil types: sheepsfoot rollers for clays, vibratory rollers for sands.

        Consolidation is the gradual reduction in volume of saturated fine soils under sustained load as water slowly drains from the pores. Clays have low permeability, so consolidation can take years.

        Terzaghi's one-dimensional consolidation theory:
        - The rate is governed by the coefficient of consolidation cv. Time t = Tv·d²/cv, where Tv is the time factor and d the drainage path length (half the layer thickness for double drainage). Halving the drainage path makes consolidation four times faster, which is why vertical drains are installed.
        - Settlement magnitude: S = [Cc·H/(1 + e₀)] log₁₀((σ'₀ + Δσ)/σ'₀) for normally consolidated clays, where Cc is the compression index.

        Overconsolidated clays have experienced higher past pressures and settle much less. The overconsolidation ratio (OCR) compares the past maximum pressure with the present pressure. The total settlement includes immediate, primary consolidation and secondary compression (creep).`),
      M('Shear Strength and Earth Pressure', 30, 'Mohr–Coulomb criterion, shear tests and lateral earth pressure.', `
        Soil failures, such as landslides, foundation failures and retaining wall collapses, are shear failures.

        The Mohr–Coulomb criterion: τf = c' + σ' tan φ', where c' is effective cohesion and φ' the effective angle of internal friction. Clean sands have c' ≈ 0 and φ' about 28–40°; clays have cohesion and lower friction angles.

        Tests:
        - The direct shear test is simple but forces failure along a fixed plane.
        - The triaxial test controls drainage and measures pore pressure. Unconsolidated undrained (UU), consolidated undrained (CU) and consolidated drained (CD) tests model short-term and long-term conditions.
        - The unconfined compression test gives the undrained strength of clays, cu = qu/2.
        - The vane shear test measures undrained strength of soft clays in the field.

        Short-term (undrained) stability of clays uses total stress parameters with cu; long-term (drained) stability uses effective stress parameters. Sensitivity compares undisturbed and remoulded strength.

        Lateral earth pressure acts on retaining walls, basements and sheet piles:
        - At-rest pressure (wall does not move): K₀ ≈ 1 − sin φ'.
        - Active pressure (wall moves away from the soil): by Rankine, Ka = (1 − sin φ)/(1 + sin φ). For φ = 30°, Ka = 1/3.
        - Passive pressure (wall pushes into the soil): Kp = 1/Ka = 3 for φ = 30°.
        The active thrust on a wall of height H is Pa = ½KaγH², acting at H/3 from the base. Coulomb's theory accounts for wall friction and sloping backfill. Walls need drainage (weep holes) because water pressure greatly increases the thrust.`),
      M('Bearing Capacity and Foundations', 30, 'Bearing capacity theories, shallow and deep foundations and site investigation.', `
        A foundation transfers structural loads safely to the ground, with adequate safety against shear failure and acceptable settlement.

        Site investigation comes first: boreholes, sampling, the standard penetration test (SPT, giving N values), cone penetration tests, plate load tests and laboratory testing. The depth of exploration is typically about 1.5 times the foundation width below the base, or more for important structures.

        Bearing capacity:
        - Terzaghi's equation for a strip footing: qu = cNc + γDfNq + 0.5γBNγ, where Nc, Nq and Nγ are bearing capacity factors depending on φ, Df is the founding depth and B the width. Shape, depth and inclination factors (IS 6403) refine this.
        - The safe bearing capacity divides the net ultimate capacity by a factor of safety, usually 2.5–3.
        - The allowable bearing pressure is the lower of the safe bearing capacity and the pressure that causes tolerable settlement (typically 25–50 mm for isolated footings on sand). A rising water table reduces bearing capacity.
        - Failure modes: general shear (dense soils), local shear and punching shear (loose or soft soils).

        Shallow foundations, with depth less than width: isolated, combined and strip footings, and raft (mat) foundations that spread loads over the whole building area on weak soils.

        Deep foundations, used when good strata lie deep or loads are heavy:
        - Piles carry load by end bearing and skin friction. They are driven, bored cast-in-situ or under-reamed (common in expansive black cotton soils). Capacity is estimated by static formulas and confirmed by load tests, and pile groups are checked for group efficiency and settlement.
        - Wells and caissons support bridge piers in rivers.

        Ground improvement methods include preloading with vertical drains, stone columns, grouting and geosynthetics.`),
    ],
    [
      Q('Soil Formation, Properties and Classification', 'Which relation connects saturation, void ratio, water content and specific gravity?', ['S = we/G', 'Se = wG', 'e = SwG', 'G = Swe'], 1, 'Se = wG is a fundamental phase relation.'),
      Q('Soil Formation, Properties and Classification', 'What is the plasticity index?', ['LL + PL', 'LL − PL', 'PL − SL', 'LL/PL'], 1, 'PI = liquid limit − plastic limit.'),
      Q('Permeability and Seepage', 'According to Terzaghi, what controls soil strength?', ['Total stress', 'Effective stress', 'Pore water pressure alone', 'Soil colour'], 1, 'Only effective stress acts through the soil skeleton.'),
      Q('Permeability and Seepage', 'What is the quick sand condition?', ['Very dense sand', 'Upward seepage reducing effective stress to zero', 'Dry sand in deserts', 'Sand mixed with cement'], 1, 'At the critical gradient, sand loses all strength.'),
      Q('Compaction and Consolidation', 'What happens to dry density beyond the optimum moisture content?', ['It keeps increasing', 'It decreases', 'It stays constant', 'It doubles'], 1, 'Extra water occupies space that solids could fill.'),
      Q('Compaction and Consolidation', 'Halving the drainage path makes consolidation…', ['Twice as fast', 'Four times as fast', 'Half as fast', 'Unchanged'], 1, 'Time is proportional to the square of drainage path.'),
      Q('Shear Strength and Earth Pressure', 'What is Rankine’s active earth pressure coefficient for φ = 30°?', ['1/3', '1/2', '1', '3'], 0, 'Ka = (1 − sin30)/(1 + sin30) = 1/3.'),
      Q('Shear Strength and Earth Pressure', 'Which test measures undrained shear strength of soft clay in the field?', ['Sieve analysis', 'Vane shear test', 'Proctor test', 'Falling head test'], 1, 'The vane shear test is performed in situ in soft clays.'),
      Q('Bearing Capacity and Foundations', 'When are pile foundations typically used?', ['On hard rock at the surface', 'When good bearing strata lie deep or loads are heavy', 'For garden walls', 'Always for single-storey houses'], 1, 'Piles transfer loads to deeper competent strata.'),
      Q('Bearing Capacity and Foundations', 'How does a rising water table affect bearing capacity?', ['Increases it', 'Reduces it', 'No effect', 'Makes it infinite'], 1, 'Submerged unit weight is lower, reducing capacity.'),
    ]),

  course('surveying-and-gis', 'Surveying & GIS', 'Surveying', 'Beginner', 26,
    'Measuring distances, angles and levels, total stations and GNSS, contouring, remote sensing and geographic information systems.',
    ['surveying', 'levelling', 'total station', 'gps', 'gis'],
    [
      M('Principles of Surveying and Distance Measurement', 25, 'Survey principles, classification and chain and tape surveying.', `
        Surveying determines the relative positions of points on, above or below the Earth's surface. It underpins every civil engineering project, from mapping a site to setting out a building or aligning a highway.

        Fundamental principles:
        - Work from the whole to the part: establish a framework of accurate control points first, then fill in details, so errors do not accumulate.
        - Locate each new point from at least two existing reference points by measurements.

        Classification:
        - Plane surveying ignores the Earth's curvature and suits areas up to about 250 km². Geodetic surveying accounts for curvature and covers large areas; the Survey of India conducts geodetic surveys.
        - By purpose: topographic, cadastral (property boundaries), engineering, hydrographic and mine surveys.
        - By instrument: chain, compass, levelling, theodolite, total station, GNSS and photogrammetric surveys.

        Distance measurement:
        - Chains and steel tapes measure directly. Errors and corrections include standardisation (incorrect tape length), temperature, pull, sag and slope; for a slope, horizontal distance = L cos θ.
        - Ranging lines keeps intermediate points on the straight line.
        - Chain surveying uses well-conditioned triangles (no angle smaller than about 30°), with offsets measured to details.
        - Electronic distance measurement (EDM) uses infrared or laser waves and phase comparison to measure distances of kilometres to millimetre accuracy.

        Scales relate map distances to ground distances, such as 1:1000. Errors are classified as gross mistakes, systematic errors (correctable) and random errors (minimised by repeated observations and adjustment).`),
      M('Compass Surveying and Traversing', 25, 'Bearings, local attraction, traverses and closing errors.', `
        Directions in surveying are expressed as bearings relative to a reference meridian: true (geographic) north, magnetic north or an arbitrary grid north.

        Bearing systems:
        - The whole circle bearing (WCB) is measured clockwise from north, from 0° to 360°.
        - The reduced or quadrantal bearing (RB) is measured from north or south towards east or west, from 0° to 90°, such as N 30° E or S 45° W.
        - The back bearing differs from the fore bearing by 180°.

        Magnetic declination is the angle between true and magnetic north, which varies with place and time. Local attraction, caused by nearby iron objects, power lines or ore deposits, disturbs compass readings; it is detected when fore and back bearings do not differ by exactly 180° and corrected using unaffected stations. Prismatic and surveyor's compasses are used, although they have largely been replaced by electronic instruments.

        A traverse is a series of connected lines whose lengths and directions are measured. It can be closed (forming a loop or connecting known points) or open (as for a road route).

        Traverse computations:
        - Calculate the latitude (L cos θ, north–south component) and departure (L sin θ, east–west component) of each line.
        - For a closed traverse, the sums of latitudes and departures should be zero. The closing error is √(ΣL² + ΣD²), and the relative precision is closing error divided by perimeter, such as 1 in 5,000.
        - Distribute the error by Bowditch's rule (in proportion to line lengths, when angles and distances are equally precise) or the transit rule.
        - Compute coordinates of each station and the enclosed area by the coordinate method.`),
      M('Levelling and Contouring', 30, 'Differential levelling, booking methods, contours and earthwork.', `
        Levelling determines the heights (elevations) of points relative to a datum, usually mean sea level. In India, heights are referenced to Great Trigonometrical Survey benchmarks established by the Survey of India.

        Terms:
        - A benchmark (BM) is a fixed point of known elevation.
        - The reduced level (RL) is a point's height above the datum.
        - A backsight (BS) is the first reading on a staff after setting up the level, taken on a point of known RL.
        - A foresight (FS) is the last reading before moving the instrument.
        - Intermediate sights (IS) are other readings.
        - A change point (CP) is where both FS and BS are taken.

        Methods of reducing levels:
        - Height of instrument (HI) method: HI = RL + BS, and RL = HI − reading. Quick for many intermediate sights.
        - Rise and fall method: compares consecutive readings. It provides a full arithmetic check (ΣBS − ΣFS = Σrise − Σfall = last RL − first RL), including intermediate sights.

        Errors include an inclined line of collimation, curvature and refraction (combined correction 0.0673D² m, with D in km), staff not vertical and settlement of the instrument. Equal backsight and foresight distances cancel collimation, curvature and refraction errors. Reciprocal levelling is used across rivers. Auto levels and digital levels with bar-coded staffs speed up work.

        A contour is a line joining points of equal elevation. The contour interval is the vertical distance between contours. Closely spaced contours indicate steep slopes; contours never cross except at overhangs; V-shaped contours point upstream in valleys. Contour maps are used to plan routes, estimate earthwork volumes (by trapezoidal or prismoidal formulas) and find reservoir capacities.`),
      M('Theodolite, Total Station and GNSS', 25, 'Measuring angles, modern electronic surveying and satellite positioning.', `
        A theodolite measures horizontal and vertical angles precisely. Measuring angles on both faces (left and right) and averaging eliminates most instrumental errors, such as collimation and trunnion axis errors. Methods include repetition, which accumulates an angle several times, and reiteration, which measures several angles from one station. Tacheometry determines distances and heights optically from staff readings.

        A total station combines an electronic theodolite, an EDM unit and a data recorder. It measures angles, slope distances and computes horizontal distances, heights and coordinates instantly. Features include reflectorless measurement, robotic tracking by one operator and onboard software for setting out, traversing and area calculation. Data downloads directly to CAD software, eliminating manual booking errors. Total stations are standard for building layout, road alignment and topographic surveys.

        Global navigation satellite systems (GNSS) determine positions from satellite signals. Systems include GPS (USA), GLONASS (Russia), Galileo (EU), BeiDou (China) and India's NavIC (IRNSS), which covers India and about 1,500 km around it. A receiver needs signals from at least four satellites to determine its three-dimensional position and clock error.
        - A standalone receiver gives accuracy of a few metres.
        - Differential GNSS (DGNSS) uses a base station at a known point to correct errors.
        - Real-time kinematic (RTK) GNSS gives centimetre accuracy in real time, and continuously operating reference station (CORS) networks provide corrections over large areas.

        Drones (UAVs) with cameras and LiDAR now produce detailed topographic maps quickly.`),
      M('Remote Sensing and GIS', 25, 'Satellite imagery, photogrammetry and geographic information systems.', `
        Remote sensing acquires information about the Earth without physical contact, using sensors on satellites, aircraft or drones that record reflected or emitted electromagnetic energy.

        - Passive sensors record reflected sunlight or emitted heat in visible, infrared and thermal bands. Active sensors, such as radar (SAR) and LiDAR, send their own energy, so radar works through clouds and at night.
        - Different surfaces have different spectral signatures. Healthy vegetation reflects strongly in near-infrared, which is the basis of the NDVI vegetation index.
        - Resolution has four types: spatial (pixel size), spectral (number of bands), temporal (revisit frequency) and radiometric (sensitivity).
        - India's satellites, operated by ISRO, include the Cartosat series for high-resolution mapping and Resourcesat for agriculture and land use, with data available through Bhuvan.

        Photogrammetry derives measurements from overlapping photographs. Stereo pairs give three-dimensional views and digital elevation models.

        A geographic information system (GIS) captures, stores, analyses and displays spatial data.
        - Vector data represents features as points (wells), lines (roads) and polygons (land parcels), with attribute tables.
        - Raster data stores grids of cells, such as satellite images and elevation models.
        - Coordinate reference systems and projections (such as UTM and WGS 84) align layers.
        - Analysis includes overlays, buffers, network analysis (shortest routes), terrain analysis and site suitability analysis, such as finding the best site for a landfill.
        - Software: QGIS (free and open source) and ArcGIS.

        Civil engineering applications include urban planning, watershed management, flood mapping, utility management, transportation planning and smart city projects.`),
    ],
    [
      Q('Principles of Surveying and Distance Measurement', 'What does the principle "whole to part" aim to do?', ['Save paper', 'Prevent accumulation of errors', 'Speed up chaining only', 'Avoid using instruments'], 1, 'A control framework contains errors within small areas.'),
      Q('Principles of Surveying and Distance Measurement', 'Plane surveying ignores…', ['Distances', 'The Earth’s curvature', 'Angles', 'Heights'], 1, 'For small areas, the Earth is treated as flat.'),
      Q('Compass Surveying and Traversing', 'The fore bearing of a line is 60°. What is its back bearing?', ['120°', '240°', '300°', '60°'], 1, 'Back bearing = fore bearing ± 180° = 240°.'),
      Q('Compass Surveying and Traversing', 'Bowditch’s rule distributes closing error in proportion to…', ['Angles', 'Line lengths', 'Number of stations', 'Elevations'], 1, 'Corrections are proportional to each line’s length.'),
      Q('Levelling and Contouring', 'With RL of BM = 100.000 m and BS = 1.500 m, what is the height of instrument?', ['98.500 m', '101.500 m', '100.000 m', '1.500 m'], 1, 'HI = RL + BS = 101.500 m.'),
      Q('Levelling and Contouring', 'What do closely spaced contours indicate?', ['Flat ground', 'A steep slope', 'A lake', 'A road'], 1, 'Elevation changes quickly over short distances.'),
      Q('Theodolite, Total Station and GNSS', 'How many satellites does a GNSS receiver need for a 3D position?', ['2', '3', '4', '8'], 2, 'Four unknowns: x, y, z and receiver clock error.'),
      Q('Theodolite, Total Station and GNSS', 'Which GNSS technique gives centimetre accuracy in real time?', ['Standalone GPS', 'RTK', 'Compass surveying', 'Chain surveying'], 1, 'Real-time kinematic uses base corrections for cm accuracy.'),
      Q('Remote Sensing and GIS', 'Which data model represents roads as lines and parcels as polygons?', ['Raster', 'Vector', 'Spectral', 'Thermal'], 1, 'Vector data uses points, lines and polygons.'),
      Q('Remote Sensing and GIS', 'Why can radar satellites image through clouds?', ['They use sunlight', 'They are active sensors using microwaves', 'They fly below clouds', 'They use thermal bands'], 1, 'Microwaves penetrate clouds and radar provides its own illumination.'),
    ]),

  course('transportation-engineering', 'Transportation Engineering', 'Transportation', 'Intermediate', 30,
    'Highway planning and geometric design, pavement materials and design, traffic engineering and railways.',
    ['highways', 'pavement design', 'traffic engineering', 'geometric design', 'railways'],
    [
      M('Highway Planning and Development', 20, 'Road classification, alignment and highway development in India.', `
        Transportation engineering plans, designs and operates systems that move people and goods safely and efficiently.

        India has one of the largest road networks in the world, over 6 million km. Roads are classified by function (Nagpur and Lucknow road plans, IRC):
        - National Highways (NH), managed by NHAI and MoRTH, connecting major cities and ports.
        - State Highways (SH) linking district headquarters.
        - Major District Roads (MDR), Other District Roads (ODR) and Village Roads.
        - Expressways, with controlled access and high design speeds, such as the Delhi–Mumbai Expressway.
        - Urban roads: arterial, sub-arterial, collector and local streets.
        Programmes such as Bharatmala (highways) and PMGSY (rural roads) have greatly expanded connectivity.

        Highway alignment is the position of the centre line on the ground. A good alignment is short, easy (gentle gradients and curves), safe and economical in construction, maintenance and vehicle operation. Factors include obligatory points, traffic, geometric standards, terrain, soil, drainage, environmental impact and land acquisition.

        Engineering surveys for alignment proceed in stages: map study, reconnaissance, preliminary survey (comparing alternatives) and final location and detailed survey.

        Planning is based on traffic studies: volume counts, origin–destination surveys and forecasts of future traffic. The four-step travel demand model (trip generation, trip distribution, mode choice and traffic assignment) is used for urban transport planning. The Indian Roads Congress (IRC) publishes the codes for road design.`),
      M('Geometric Design of Highways', 30, 'Cross-section, sight distance, superelevation and curves.', `
        Geometric design deals with the visible dimensions of a road: cross-section, sight distance and horizontal and vertical alignment. The design speed governs most elements.

        Cross-section elements: carriageway width (3.5 m per lane for highways), shoulders, median, camber (cross slope for drainage, about 2–2.5% for bituminous surfaces), kerbs and right of way.

        Sight distance:
        - Stopping sight distance (SSD) = lag distance + braking distance = vt + v²/(2gf), where t is the perception–reaction time (2.5 s per IRC) and f the coefficient of longitudinal friction. It must be available everywhere.
        - Overtaking sight distance (OSD) is needed on two-lane roads for safe overtaking.
        - Intermediate sight distance is twice the SSD.

        Horizontal curves: a vehicle on a curve experiences centrifugal force. Superelevation (banking the outer edge) counteracts it: e + f = v²/(gR). IRC limits superelevation to 7% on plain and rolling terrain (10% in hills) and lateral friction to 0.15. The minimum radius follows from these limits. Extra widening is provided on sharp curves for vehicle off-tracking.

        Transition curves (spirals) introduce curvature and superelevation gradually between straights and circular curves, improving comfort. Their length is based on the rate of change of centrifugal acceleration.

        Vertical alignment: gradients are limited (ruling gradient about 3.3% in plains). Vertical curves join gradients: summit curves are designed for sight distance, and valley curves for headlight sight distance and comfort.`),
      M('Pavement Materials and Design', 30, 'Flexible and rigid pavements, materials and IRC design methods.', `
        Pavements carry traffic loads and protect the soil beneath.

        Flexible pavements (bituminous) distribute loads through layers of decreasing quality downwards: surface course (bituminous concrete), binder course, base (wet mix macadam), sub-base (granular) and the compacted subgrade. Load spreads by grain-to-grain contact. They are designed in India by IRC:37, which uses:
        - subgrade strength as the California Bearing Ratio (CBR);
        - traffic as cumulative standard axles in million standard axles (msa), using the equivalent single axle load of 80 kN and the fourth power law (damage is proportional to the fourth power of axle load, so overloaded trucks cause disproportionate damage);
        - mechanistic-empirical analysis to limit fatigue cracking and rutting strains.

        Rigid pavements (cement concrete) carry loads by slab action, spreading them over a wide area. They are designed by IRC:58 considering wheel load stresses, temperature (warping) stresses, the modulus of subgrade reaction and fatigue. Joints (contraction, expansion and longitudinal) with dowel and tie bars control cracking. Rigid pavements cost more initially but last longer with less maintenance.

        Materials and tests:
        - Aggregates: crushing, impact, Los Angeles abrasion, flakiness and elongation tests.
        - Bitumen: penetration, softening point, ductility and viscosity grading (VG-10, VG-30, VG-40). Modified bitumens (polymer or crumb rubber) improve performance; India also uses waste plastic in bituminous mixes.
        - Bituminous mixes are designed by the Marshall method for stability, flow and air voids.

        Pavement distresses include rutting, fatigue cracking, potholes, ravelling and bleeding. Good drainage is the most important factor in pavement life.`),
      M('Traffic Engineering', 30, 'Traffic characteristics, flow theory, capacity, intersections and signals.', `
        Traffic engineering aims at safe, efficient movement of people and goods on roads.

        Traffic studies: volume counts (vehicles per hour, converted to passenger car units, PCU, to account for India's mixed traffic of cars, two-wheelers, autorickshaws and trucks), spot speed studies, speed and delay studies, origin–destination studies, parking studies and accident analysis.

        Traffic flow fundamentals:
        - The basic relationship is q = k·v: flow (vehicles per hour) equals density (vehicles per km) multiplied by speed (km/h).
        - In Greenshields' model, speed falls linearly as density increases. Flow is maximum at half the jam density and half the free-flow speed.
        - Capacity is the maximum flow a road can carry; level of service (LOS A to F) describes operating conditions from free flow to congestion.

        Intersections are where most conflicts occur:
        - At-grade intersections: uncontrolled, priority-controlled, rotaries (roundabouts) and signalised.
        - Grade-separated interchanges (flyovers, cloverleaf and diamond interchanges) remove crossing conflicts on high-volume roads.

        Traffic signals:
        - Webster's method gives the optimum cycle length: Co = (1.5L + 5)/(1 − Y), where L is total lost time per cycle and Y the sum of critical flow ratios. Green time is split in proportion to the critical flow ratios.
        - Coordinated signals create green waves along corridors, and adaptive signal control responds to real-time traffic.

        Traffic control devices include signs, markings and signals. Road safety follows the 4 Es: engineering, enforcement, education and emergency care. India has very high road fatality numbers, making safety audits and black-spot improvements important.`),
      M('Railway Engineering', 25, 'Permanent way, gauges, track components, geometry and modern railways.', `
        Railways carry large volumes of passengers and freight efficiently. Indian Railways is one of the largest networks in the world.

        Gauges (distance between the inner faces of the rails):
        - Broad gauge, 1,676 mm, the main gauge in India; Project Unigauge has converted most metre-gauge lines.
        - Standard gauge, 1,435 mm, used worldwide and by Indian metro rail and high-speed rail projects.
        - Metre gauge (1,000 mm) and narrow gauges (762 mm and 610 mm) on hill railways.

        The permanent way (track structure) consists of:
        - Rails, typically 52 kg/m or 60 kg/m, welded into long welded rails to reduce joints, noise and maintenance.
        - Sleepers, now mostly prestressed concrete, which hold the gauge and transfer loads to the ballast. Sleeper density is the number of sleepers per rail length.
        - Fastenings (elastic rail clips) and ballast (crushed stone) that distributes loads, drains water and provides elasticity.
        - Formation, the prepared subgrade.

        Track geometry: cant (superelevation) on curves, e = GV²/(127R), with limits on cant and cant deficiency; transition curves; gradients (ruling gradient about 1 in 150 to 1 in 200 in plains); and grade compensation on curves.

        Points and crossings (turnouts) allow trains to move from one track to another. Signalling and interlocking ensure safe train movements, with Indian Railways deploying the Kavach automatic train protection system.

        Modern developments include dedicated freight corridors, semi-high-speed trains, the Mumbai–Ahmedabad high-speed rail project and metro rail systems in many cities.`),
    ],
    [
      Q('Highway Planning and Development', 'Which organisation publishes road design codes in India?', ['BIS only', 'Indian Roads Congress (IRC)', 'RBI', 'ISRO'], 1, 'IRC publishes codes and guidelines for roads.'),
      Q('Highway Planning and Development', 'Which is NOT one of the four steps of travel demand modelling?', ['Trip generation', 'Trip distribution', 'Pavement design', 'Traffic assignment'], 2, 'The steps are generation, distribution, mode choice and assignment.'),
      Q('Geometric Design of Highways', 'Stopping sight distance consists of…', ['Overtaking distance only', 'Lag distance plus braking distance', 'Curve length', 'Camber length'], 1, 'SSD = distance during reaction time + braking distance.'),
      Q('Geometric Design of Highways', 'What is the maximum superelevation in plain terrain per IRC?', ['4%', '7%', '10%', '15%'], 1, 'IRC limits e to 7% in plain and rolling terrain.'),
      Q('Pavement Materials and Design', 'According to the fourth power law, doubling an axle load increases pavement damage about…', ['2 times', '4 times', '8 times', '16 times'], 3, '2⁴ = 16.'),
      Q('Pavement Materials and Design', 'Which test indicates subgrade strength for flexible pavement design?', ['Slump test', 'California Bearing Ratio (CBR)', 'Ductility test', 'Marshall test'], 1, 'CBR measures subgrade strength in IRC:37.'),
      Q('Traffic Engineering', 'What is the fundamental relationship of traffic flow?', ['q = k + v', 'q = k × v', 'q = k/v', 'q = v/k'], 1, 'Flow = density × speed.'),
      Q('Traffic Engineering', 'Why is traffic converted to PCUs in India?', ['For tolls', 'To account for mixed vehicle types', 'To count pedestrians', 'For signal colours'], 1, 'PCUs express different vehicles as car equivalents.'),
      Q('Railway Engineering', 'What is India’s broad gauge?', ['1,000 mm', '1,435 mm', '1,676 mm', '762 mm'], 2, 'Indian broad gauge is 1,676 mm.'),
      Q('Railway Engineering', 'What is the main function of ballast?', ['Decoration', 'Distributing loads, draining water and holding sleepers', 'Electrical insulation only', 'Signalling'], 1, 'Ballast spreads loads, drains and stabilises the track.'),
    ]),

  course('environmental-engineering', 'Environmental Engineering', 'Environmental', 'Intermediate', 28,
    'Water supply and treatment, wastewater treatment, solid waste management, air pollution and environmental impact assessment.',
    ['water treatment', 'wastewater', 'solid waste', 'air pollution', 'eia'],
    [
      M('Water Demand and Quality', 25, 'Estimating demand, population forecasting and water quality standards.', `
        Environmental engineering protects public health and the environment through clean water, sanitation, waste management and pollution control.

        Water demand includes domestic, commercial, industrial, public and fire-fighting uses, plus losses. In India, CPHEEO guidelines recommend about 135 litres per capita per day (lpcd) for cities with sewerage, and less for smaller towns. Demand varies by hour and season; peak hourly demand can be about 2.5–3 times the average.

        Water supply systems are designed for 20–30 years ahead, so population forecasting is needed:
        - Arithmetic increase method, for old, stable cities.
        - Geometric increase method, for young, growing cities.
        - Incremental increase, graphical and logistic curve methods.

        Water quality parameters:
        - Physical: turbidity, colour, taste and odour, temperature and total dissolved solids (TDS).
        - Chemical: pH (6.5–8.5 acceptable), hardness (calcium and magnesium), alkalinity, chlorides, fluoride (excess causes fluorosis, a problem in parts of India), nitrates, arsenic (a problem in the Ganga basin) and iron.
        - Biological: pathogenic bacteria, viruses and protozoa, indicated by coliform bacteria. E. coli must be absent in drinking water.

        India's drinking water standard is IS 10500, which gives acceptable and permissible limits. The Jal Jeevan Mission aims to provide tap water connections to every rural household.

        Sources include surface water (rivers, lakes and reservoirs), which needs full treatment, and groundwater (wells and tube wells), which is usually clearer but may contain dissolved minerals.`),
      M('Water Treatment', 30, 'Screening, coagulation, sedimentation, filtration and disinfection.', `
        A conventional water treatment plant removes particles, pathogens and dissolved impurities in a sequence of units.

        1. Screening removes floating debris, and aeration removes gases and tastes and oxidises iron and manganese.
        2. Coagulation and flocculation: very fine colloidal particles carry negative charges that keep them suspended. Coagulants such as alum (aluminium sulphate) or polyaluminium chloride neutralise these charges in a rapid-mix unit. Slow mixing in flocculators then gathers them into larger flocs. The optimum dose is found by the jar test.
        3. Sedimentation (clarification) allows flocs to settle in tanks. Stokes' law governs particle settling velocity, and tanks are designed for surface overflow rate and detention time (2–4 hours). Plain sedimentation without coagulant removes only coarser particles.
        4. Filtration removes remaining flocs and many microorganisms:
           - Slow sand filters work at low rates with a biological layer (schmutzdecke) and need large areas.
           - Rapid sand filters work about 30–40 times faster and are cleaned by backwashing; they are standard in cities.
           - Pressure filters and membrane filtration (ultrafiltration, reverse osmosis) are used for special needs.
        5. Disinfection kills pathogens. Chlorination is most common and leaves a residual (0.2 mg/L at the tap) that protects water in distribution. Breakpoint chlorination satisfies the chlorine demand. Alternatives include ozone and UV light.

        Additional treatments include softening (lime–soda or ion exchange), defluoridation (Nalgonda technique, developed in India, or activated alumina), arsenic removal and desalination by reverse osmosis.

        Distribution systems use gravity or pumping with service reservoirs; network layouts include grid-iron and ring systems, analysed by the Hardy Cross method.`),
      M('Wastewater Collection and Treatment', 30, 'Sewerage, wastewater characteristics and treatment processes.', `
        Wastewater from homes and industries must be collected and treated before discharge to protect health and water bodies.

        Sewerage systems:
        - Separate systems carry sewage and stormwater in different pipes; combined systems carry both.
        - Sewers are designed for self-cleansing velocities (about 0.6–0.8 m/s) to prevent deposits, using Manning's formula, and run partly full with ventilation and manholes.

        Wastewater characteristics:
        - Biochemical oxygen demand (BOD): the oxygen consumed by microorganisms decomposing organic matter, usually measured over 5 days at 20 °C (BOD₅); about 200–300 mg/L in Indian domestic sewage.
        - Chemical oxygen demand (COD), always higher than BOD.
        - Suspended solids, nitrogen, phosphorus, pH and coliforms.

        Treatment stages:
        - Preliminary: screens and grit chambers remove large objects and sand.
        - Primary: sedimentation removes about 60% of suspended solids and 30% of BOD.
        - Secondary (biological): microorganisms consume dissolved organic matter.
          - Activated sludge process: aeration tanks with returned sludge, controlled by the food-to-microorganism (F/M) ratio and sludge age.
          - Trickling filters, rotating biological contactors, sequencing batch reactors (SBR) and moving bed biofilm reactors (MBBR).
          - Low-cost options include waste stabilisation ponds and UASB reactors, which produce biogas and are widely used in India.
        - Tertiary: nutrient removal, filtration and disinfection for reuse.

        Sludge is thickened, digested anaerobically (producing biogas), dewatered and used or disposed of. Treated wastewater is increasingly reused for industry, irrigation and groundwater recharge. Effluent must meet CPCB discharge standards.`),
      M('Solid Waste Management', 25, 'Waste generation, collection, processing and disposal.', `
        Municipal solid waste (MSW) includes household, commercial and street waste. Indian cities generate roughly 0.3–0.6 kg per person per day, with a high organic (biodegradable) fraction of about 40–60%.

        The Solid Waste Management Rules, 2016, require segregation at source into wet (biodegradable), dry (recyclable) and domestic hazardous waste, and make waste generators responsible. The Swachh Bharat Mission has improved collection and sanitation across India.

        Functional elements of waste management:
        1. Generation and segregation at source.
        2. Collection: door-to-door collection by vehicles.
        3. Transfer and transport to processing facilities.
        4. Processing and recovery.
        5. Disposal of residues.

        The waste management hierarchy prefers, in order: reduce, reuse, recycle, recover energy and, finally, dispose.

        Processing methods:
        - Composting converts organic waste into manure: windrow composting, vermicomposting (with earthworms) and in-vessel composting. The carbon-to-nitrogen ratio (about 25–30:1) and moisture are controlled.
        - Biomethanation (anaerobic digestion) produces biogas from wet waste.
        - Recycling of paper, plastics, metals and glass, often through the informal sector of waste pickers.
        - Waste-to-energy incineration or refuse-derived fuel (RDF) for the high-calorific dry fraction. Indian waste's high moisture can make incineration difficult.

        Sanitary landfills are engineered disposal sites with a liner (clay and HDPE), leachate collection and treatment, gas collection and daily soil cover. Uncontrolled dumps cause groundwater contamination, fires and methane emissions; many legacy dumpsites are now being bio-mined.

        Special streams include biomedical waste, e-waste, construction and demolition waste and plastic waste, each with its own rules.`),
      M('Air Pollution and Environmental Impact Assessment', 25, 'Air pollutants, control devices and EIA.', `
        Air pollution is a major health problem in India, where many cities exceed safe particulate levels.

        Major pollutants:
        - Particulate matter, PM10 and PM2.5 (particles smaller than 2.5 µm), which penetrate deep into the lungs and cause respiratory and heart disease.
        - Sulphur dioxide from burning coal, and nitrogen oxides from vehicles and power plants.
        - Carbon monoxide, ground-level ozone (a secondary pollutant formed by sunlight acting on NOx and volatile organic compounds) and lead.
        India's National Ambient Air Quality Standards set limits, and the Air Quality Index (AQI) communicates air quality to the public. The National Clean Air Programme targets reductions in particulate pollution.

        Meteorology affects dispersion: temperature inversions trap pollutants near the ground, as in winter smog in north India. Stack height and the Gaussian plume model are used to predict concentrations.

        Control devices for industries:
        - Particulates: settling chambers, cyclones (for coarse particles), fabric filters (bag houses) and electrostatic precipitators (ESPs), which remove over 99% of fine particles from power plant flue gases.
        - Gases: wet scrubbers, flue gas desulphurisation for SO₂, catalytic converters on vehicles and selective catalytic reduction for NOx.
        Cleaner fuels, BS-VI vehicle standards, electric vehicles and controlling crop residue burning and construction dust are also essential.

        Environmental Impact Assessment (EIA) evaluates the likely effects of a project before approval. Under India's EIA Notification, the steps are screening, scoping, baseline data collection, impact prediction, mitigation and an environmental management plan, public consultation and appraisal by expert committees. EIA ensures that projects such as dams, highways and industries consider air, water, noise, ecology and social impacts.`),
    ],
    [
      Q('Water Demand and Quality', 'Which Indian standard specifies drinking water quality?', ['IS 456', 'IS 10500', 'IS 875', 'IS 1893'], 1, 'IS 10500 sets drinking water limits.'),
      Q('Water Demand and Quality', 'Which population forecasting method suits young, rapidly growing cities?', ['Arithmetic increase', 'Geometric increase', 'Constant method', 'Zero growth'], 1, 'Geometric growth applies a constant percentage increase.'),
      Q('Water Treatment', 'What test finds the optimum coagulant dose?', ['Slump test', 'Jar test', 'BOD test', 'Proctor test'], 1, 'The jar test compares doses in beakers.'),
      Q('Water Treatment', 'Why is residual chlorine maintained in distribution water?', ['For taste', 'To protect against contamination in pipes', 'To soften water', 'To remove fluoride'], 1, 'Residual chlorine continues disinfecting in the network.'),
      Q('Wastewater Collection and Treatment', 'What does BOD measure?', ['Water hardness', 'Oxygen consumed by microbes decomposing organic matter', 'Turbidity', 'Chlorine content'], 1, 'BOD indicates biodegradable organic pollution.'),
      Q('Wastewater Collection and Treatment', 'Which treatment stage uses microorganisms to remove dissolved organics?', ['Preliminary', 'Primary', 'Secondary', 'Screening'], 2, 'Secondary treatment is biological.'),
      Q('Solid Waste Management', 'What is the most preferred option in the waste hierarchy?', ['Landfill', 'Incineration', 'Reduce', 'Recycle'], 2, 'Reducing waste generation comes first.'),
      Q('Solid Waste Management', 'Why do sanitary landfills have liners?', ['To store water', 'To prevent leachate contaminating groundwater', 'For decoration', 'To produce compost'], 1, 'Liners contain leachate for collection and treatment.'),
      Q('Air Pollution and Environmental Impact Assessment', 'Which device removes over 99% of fine particles from power plant flue gas?', ['Cyclone', 'Electrostatic precipitator', 'Settling chamber', 'Chimney alone'], 1, 'ESPs charge and collect fine particles efficiently.'),
      Q('Air Pollution and Environmental Impact Assessment', 'Why are temperature inversions harmful?', ['They increase rainfall', 'They trap pollutants near the ground', 'They create ozone holes', 'They raise sea level'], 1, 'Warm air above cooler air prevents vertical mixing.'),
    ]),

  course('construction-management', 'Construction Management', 'Management', 'Intermediate', 26,
    'Plan, schedule, estimate and control construction projects: CPM/PERT, cost estimation, contracts, equipment, quality and safety.',
    ['construction management', 'cpm', 'pert', 'estimation', 'contracts'],
    [
      M('Construction Project Life Cycle', 20, 'Project phases, stakeholders and organisation.', `
        Construction management plans, coordinates and controls a project from inception to completion to meet its objectives of time, cost, quality and safety.

        Project life cycle phases:
        1. Conception and feasibility: identifying the need and studying technical, financial, environmental and legal feasibility.
        2. Design: preliminary and detailed drawings, specifications and estimates.
        3. Procurement: selecting contractors and suppliers through tendering.
        4. Construction: executing the work on site.
        5. Commissioning and handover, followed by operation and maintenance.
        Decisions made early have the greatest influence on cost, while changes made late cost the most.

        Stakeholders include the client (owner), architects and consultants, contractors and subcontractors, suppliers, government authorities, lenders, end users and the local community.

        Project delivery methods:
        - Design–bid–build: the traditional method, where design is completed before contractors bid.
        - Design–build: one entity designs and constructs, saving time.
        - Engineering, procurement and construction (EPC): common for large Indian infrastructure projects.
        - Public–private partnerships (PPP), such as BOT (build–operate–transfer) and the hybrid annuity model used for highways.

        Organisation structures include functional, project and matrix forms. The project manager leads planning, coordination, communication and decision-making.

        The triple constraint of scope, time and cost shows that changing one affects the others. Construction projects face particular challenges: unique products, outdoor work exposed to weather, temporary teams and many parties, so careful planning and control are essential.`),
      M('Planning and Scheduling: CPM and PERT', 30, 'Network diagrams, critical path, floats and PERT.', `
        Scheduling determines when each activity will happen and how long the project will take.

        Tools:
        - Bar (Gantt) charts show activities against time; they are easy to read but do not show dependencies clearly.
        - Network diagrams show logical dependencies, drawn as activity-on-arrow (AOA) or activity-on-node (AON, also called precedence diagrams).

        Work breakdown structure (WBS) divides the project into manageable work packages before scheduling.

        Critical Path Method (CPM), for activities with known durations:
        - The forward pass computes the earliest start (ES) and earliest finish (EF) of each activity.
        - The backward pass computes the latest start (LS) and latest finish (LF) without delaying the project.
        - Total float = LS − ES, the amount an activity can be delayed without delaying the project. Free float is the delay possible without affecting the next activity.
        - The critical path is the longest path through the network, made of activities with zero total float. Any delay to a critical activity delays the whole project.

        Project crashing shortens the duration by adding resources to critical activities with the lowest cost slope (extra cost per day saved), balancing direct costs (which rise) against indirect costs (which fall) to find the optimum duration.

        PERT (Program Evaluation and Review Technique) handles uncertain durations using three estimates: optimistic (to), most likely (tm) and pessimistic (tp). Expected time te = (to + 4tm + tp)/6, and variance = ((tp − to)/6)². The probability of finishing by a target date is found from the normal distribution using the critical path's total variance.

        Resource levelling and smoothing reduce fluctuations in labour and equipment demand. Software such as Primavera P6 and MS Project is widely used.`),
      M('Estimation and Costing', 30, 'Quantity estimation, rate analysis and types of estimates.', `
        Estimation predicts the quantities and cost of a project before construction. It is needed for feasibility, budgeting, tendering and payments.

        Types of estimates:
        - Preliminary (approximate) estimates for feasibility and administrative approval, using plinth area rates (cost per m²), cubic content rates or cost per unit (per bed for hospitals, per km for roads).
        - Detailed estimates for technical sanction and tendering, computed item by item from drawings.
        - Revised and supplementary estimates when costs exceed approvals or extra work is added.

        Quantity estimation methods for buildings:
        - The long wall–short wall method calculates wall lengths separately.
        - The centre line method uses the total centre-line length of walls, adjusted at junctions.
        Quantities are measured according to IS 1200 in standard units, such as m³ for concrete and earthwork, m² for plastering and kg for steel. Bar bending schedules list reinforcement quantities.

        Rate analysis determines the cost of each item per unit, including:
        - materials, including wastage;
        - labour, from output standards;
        - equipment and tools;
        - overheads and contractor's profit (often about 10% each), plus taxes such as GST.
        Government departments publish schedules of rates (such as CPWD's Delhi Schedule of Rates) used as the basis of estimates.

        The abstract of cost multiplies quantities by rates for each item and adds contingencies (3–5%) and work-charged establishment.

        Valuation determines the present value of property using methods such as rental, depreciation and sinking fund calculations. Cost control during construction compares actual costs with budgets, using earned value management.`),
      M('Contracts, Tendering and Equipment', 25, 'Types of contracts, tendering process and construction equipment.', `
        Contracts define the legal relationship, scope, payments, risks and responsibilities between client and contractor. In India they are governed by the Indian Contract Act, 1872.

        Types of contracts:
        - Lump sum: a fixed price for the defined work; risky for contractors if the scope is unclear.
        - Item rate (unit price): payment per measured quantity at agreed rates, the most common for Indian public works.
        - Percentage rate: the contractor quotes a percentage above or below the schedule of rates.
        - Cost plus fee: the client pays actual costs plus a fee, used for urgent or uncertain work.
        - EPC (turnkey) contracts, and standard international forms such as FIDIC.

        The tendering process: notice inviting tenders, prequalification of bidders, issue of tender documents (drawings, specifications, bill of quantities and conditions), pre-bid meetings, submission (now usually through e-procurement portals), opening, evaluation (technical and financial) and award of contract to the lowest responsive bidder or best value. Earnest money and performance security protect the client.

        Contract administration includes measurement books, running account bills, variations and extra items, time extensions, liquidated damages for delay, defects liability period and dispute resolution through negotiation, dispute boards, arbitration (Arbitration and Conciliation Act, 1996) or courts.

        Construction equipment improves productivity:
        - Earthmoving: excavators, backhoe loaders, bulldozers, scrapers and graders.
        - Compaction: rollers of various types.
        - Hoisting: tower cranes and mobile cranes.
        - Concrete: batching plants, transit mixers, pumps and vibrators.
        Equipment selection considers output, cost per unit of work (ownership plus operating costs), availability and site conditions. Buying versus hiring is decided by economic analysis.`),
      M('Quality, Safety and Sustainable Construction', 25, 'Quality management, site safety and green buildings.', `
        Quality means meeting specifications and client requirements.
        - Quality control inspects and tests work and materials: cube tests for concrete, steel tests, compaction tests and checks of dimensions and levels.
        - Quality assurance establishes systems and procedures to prevent defects, such as ISO 9001 quality management systems, quality plans and method statements.
        - Total quality management involves everyone in continual improvement.
        - Third-party quality audits are required in many public projects.

        Safety: construction is among the most hazardous industries. Common causes of accidents include falls from height (the leading cause), falling objects, collapses of excavations and formwork, electrocution and machinery.
        Safety management includes:
        - hazard identification and risk assessment;
        - personal protective equipment such as helmets, safety shoes, harnesses and high-visibility vests;
        - edge protection, scaffolding standards and safety nets;
        - work permits for high-risk tasks, toolbox talks and training;
        - accident reporting and investigation.
        In India, the Building and Other Construction Workers Act and the Occupational Safety, Health and Working Conditions Code govern site safety.

        Sustainable construction reduces environmental impact over a building's life:
        - energy-efficient design (orientation, insulation, shading and daylighting), following the Energy Conservation Building Code;
        - water conservation with rainwater harvesting and recycling;
        - sustainable materials such as fly ash bricks, recycled aggregates and low-carbon cements;
        - construction and demolition waste management.
        Rating systems include IGBC, GRIHA (India's national rating system) and LEED.

        Lean construction and Building Information Modelling (BIM) improve efficiency, reduce waste and help coordination.`),
    ],
    [
      Q('Construction Project Life Cycle', 'In which phase do decisions have the greatest influence on project cost?', ['Construction', 'Early conception and design', 'Handover', 'Maintenance'], 1, 'Early decisions shape the whole project; late changes are costly.'),
      Q('Construction Project Life Cycle', 'What does BOT stand for?', ['Build–Own–Tender', 'Build–Operate–Transfer', 'Bid–Order–Test', 'Budget–Operate–Track'], 1, 'BOT is a common PPP model.'),
      Q('Planning and Scheduling: CPM and PERT', 'What is the total float of an activity on the critical path?', ['Maximum', 'Zero', 'Negative always', 'Equal to its duration'], 1, 'Critical activities cannot be delayed without delaying the project.'),
      Q('Planning and Scheduling: CPM and PERT', 'PERT expected time with to = 4, tm = 6, tp = 14 days is…', ['6 days', '7 days', '8 days', '10 days'], 1, 'te = (4 + 24 + 14)/6 = 7 days.'),
      Q('Estimation and Costing', 'Which Indian standard governs the method of measurement of building works?', ['IS 456', 'IS 1200', 'IS 383', 'IS 10500'], 1, 'IS 1200 sets measurement methods.'),
      Q('Estimation and Costing', 'Which estimate uses cost per m² of plinth area?', ['Detailed estimate', 'Preliminary (approximate) estimate', 'Revised estimate', 'Abstract'], 1, 'Plinth area rates give quick approximate costs.'),
      Q('Contracts, Tendering and Equipment', 'Which contract type pays per measured quantity at agreed rates?', ['Lump sum', 'Item rate', 'Cost plus', 'Turnkey'], 1, 'Item rate contracts pay quantities × rates.'),
      Q('Contracts, Tendering and Equipment', 'What are liquidated damages?', ['Payments for extra work', 'Pre-agreed compensation for delay', 'Equipment rental', 'Material costs'], 1, 'They compensate the client for late completion.'),
      Q('Quality, Safety and Sustainable Construction', 'What is the leading cause of fatal construction accidents?', ['Noise', 'Falls from height', 'Paperwork errors', 'Rain'], 1, 'Falls from height cause the most fatalities.'),
      Q('Quality, Safety and Sustainable Construction', 'Which is India’s national green building rating system?', ['LEED', 'GRIHA', 'BREEAM', 'ISO 9001'], 1, 'GRIHA is India’s national rating system.'),
    ]),

  course('building-design-with-autocad-and-bim', 'Building Design with AutoCAD & BIM', 'Building Design', 'Beginner', 26,
    'Building planning principles and bye-laws, drafting with AutoCAD and model-based design with BIM tools such as Revit.',
    ['autocad', 'bim', 'revit', 'building planning', 'drafting'],
    [
      M('Principles of Building Planning', 25, 'Planning principles, orientation, functional design and components.', `
        Building planning arranges spaces to meet functional, structural, environmental and aesthetic needs within budget and regulations.

        Principles of planning:
        - Aspect and prospect: placing rooms to receive sunlight, breeze and good views. In India, living rooms and kitchens commonly benefit from east light in the morning.
        - Privacy, both internal (between rooms) and external (from neighbours and the street).
        - Grouping and circulation: related rooms close together, with efficient horizontal circulation (corridors, ideally no more than about 20% of area) and vertical circulation (stairs, lifts and ramps).
        - Roominess, flexibility, furniture requirements, sanitation, elegance and economy.

        Orientation in tropical India should minimise solar heat gain on east and west walls, use shading devices (chajjas, louvres) and promote cross-ventilation with openings on opposite walls. Climate-responsive design reduces energy consumption for cooling.

        Building components:
        - Substructure: foundation and plinth.
        - Superstructure: walls or frames, columns and beams, floors, roofs, doors and windows, stairs, lintels and parapets.
        - Building services: water supply, drainage, electrical, HVAC, fire safety and lifts.

        Staircase design follows comfort rules: riser about 150–190 mm, tread about 250–300 mm, and 2R + T between 550 and 700 mm. Headroom should be at least 2.1 m.

        Planning also covers accessibility for people with disabilities, with ramps (1:12 slope), wide doors and accessible toilets, as required by the Harmonised Guidelines in India.`),
      M('Building Bye-laws and Drawings', 25, 'Regulations, FAR, setbacks and types of building drawings.', `
        Building bye-laws are local regulations that control development so buildings are safe, healthy and orderly. In India they are set by municipal and development authorities, guided by the National Building Code (NBC) 2016 and the Model Building Bye-laws.

        Key controls:
        - Floor area ratio (FAR) or floor space index (FSI): total built-up area of all floors divided by plot area. For a 200 m² plot with FAR 1.5, total floor area can be 300 m².
        - Ground coverage: the percentage of plot area that the building may cover.
        - Setbacks: minimum open spaces from plot boundaries at front, rear and sides for light, ventilation and fire access.
        - Height limits, often related to road width and airport restrictions.
        - Minimum room sizes and heights, such as a habitable room of at least 9.5 m² and 2.75 m height (values vary by authority).
        - Parking, fire safety, rainwater harvesting and solar water heating requirements.
        Plans must be approved before construction, and occupancy certificates are issued after completion.

        Building drawings communicate design:
        - Site plan: plot boundaries, building position, roads, north direction and services.
        - Floor plans: horizontal sections about 1.2 m above floor level, showing walls, doors, windows and dimensions.
        - Elevations: external views of each face.
        - Sections: vertical cuts showing heights, floors, foundations and roof.
        - Structural, electrical and plumbing drawings, and working details at larger scales.

        Drawings follow conventions for line types (thick for cut walls, dashed for hidden or overhead items), symbols, hatching, dimensioning, scales (1:100 for plans, 1:50 for details), title blocks and IS 962 drawing practice.`),
      M('Drafting with AutoCAD', 30, 'Interface, drawing and editing commands, layers and annotation.', `
        AutoCAD, by Autodesk, is the most widely used computer-aided drafting software for 2D drawings, with 3D capabilities.

        Basics:
        - Drawings are made in model space at full size (1:1), usually in millimetres, then laid out for printing at scale in paper space using layouts and viewports.
        - Coordinates: absolute (x,y), relative (@dx,dy) and polar (@distance<angle). Dynamic input shows values near the cursor.
        - Drafting aids: object snaps (endpoint, midpoint, centre, intersection, perpendicular) for precision; ortho and polar tracking for straight lines; and grid and snap.

        Drawing commands: LINE, PLINE (polyline), CIRCLE, ARC, RECTANG, POLYGON, ELLIPSE and HATCH. Multilines or offset polylines quickly draw walls.

        Editing commands: MOVE, COPY, ROTATE, SCALE, MIRROR, OFFSET (parallel copies, used for wall thickness), TRIM, EXTEND, FILLET, CHAMFER, ARRAY (rectangular, polar and path) and STRETCH. Grips allow quick editing by dragging.

        Organisation:
        - Layers group objects such as walls, doors, dimensions and furniture, with colour, line type and line weight. Layers can be frozen, locked or turned off.
        - Blocks are reusable named objects, such as doors, windows and furniture, which reduce file size and allow attributes. Dynamic blocks change size or visibility.
        - External references (Xrefs) link other drawings, so teams can work in parallel.

        Annotation: text styles, dimension styles (linear, aligned, angular, radius), multileaders, tables and annotative scaling so text prints at the correct size in every viewport.

        Plotting uses page setups and plot styles (CTB) to control line weights. Templates (DWT) standardise office settings, and the DWG format is the industry standard for exchange.`),
      M('Building Information Modelling (BIM)', 30, 'BIM concepts, Revit modelling, dimensions of BIM and collaboration.', `
        Building Information Modelling (BIM) is a process of creating and managing an intelligent 3D model containing both geometry and information about every building element. Unlike CAD lines, BIM objects know what they are: a wall knows its material, thickness, fire rating and cost.

        Benefits:
        - Plans, sections, elevations and schedules are generated from the same model and update automatically when it changes, eliminating inconsistencies between drawings.
        - Visualisation helps clients understand designs.
        - Clash detection finds conflicts, such as a duct passing through a beam, before construction, avoiding costly rework.
        - Accurate quantities come directly from the model.

        Autodesk Revit is the leading BIM tool:
        - The model is built with elements organised as categories, families and types: walls, floors, roofs, doors, windows, stairs, columns and beams.
        - Levels and grids organise the model; views (plans, elevations, sections, 3D and schedules) are live representations.
        - Families can be system families (walls, floors) or loadable families (doors, furniture), and parametric families adjust with parameters.
        - Separate disciplines (architecture, structure and MEP) collaborate through linked models or worksharing.
        Other tools include ArchiCAD, Tekla Structures, Navisworks (coordination and clash detection) and open formats such as IFC (Industry Foundation Classes) for interoperability.

        Dimensions of BIM:
        - 3D: geometry; 4D: time, linking the model to the schedule for construction sequencing; 5D: cost estimation; 6D: sustainability and energy analysis; 7D: facility management.

        Levels of development (LOD 100 to 500) describe how detailed and reliable model elements are at each stage. Common data environments manage shared information.`),
      M('Integrated Design and Digital Construction', 25, 'Structural and services integration, energy analysis and digital trends.', `
        Modern building design integrates architecture, structure and services from the start.

        Integrated design process:
        - Architects, structural engineers and MEP (mechanical, electrical and plumbing) engineers collaborate early, reducing late changes.
        - Structural models from Revit can be exported to analysis software such as STAAD.Pro, ETABS or Robot, analysed and updated back.
        - MEP services are routed in the model, and clash detection in Navisworks coordinates them with the structure before construction.

        Performance analysis:
        - Energy simulation tools (such as Insight, eQUEST, EnergyPlus and DesignBuilder) predict energy consumption and help compare orientation, glazing, shading and insulation options.
        - Daylight, thermal comfort and ventilation (CFD) analyses refine designs.
        - These support compliance with the Energy Conservation Building Code and green ratings such as GRIHA and IGBC.

        Visualisation and presentation: rendering tools (Enscape, Lumion, Twinmotion) create photorealistic images and walkthroughs, and virtual reality lets clients experience spaces before they are built.

        Digital construction trends:
        - Drones and laser scanning capture existing conditions as point clouds, used to create as-built models (scan-to-BIM).
        - Prefabrication and modular construction use precise models for off-site manufacture.
        - Digital twins connect building models with sensors to monitor performance during operation.
        - Parametric and generative design (Grasshopper, Dynamo) explore many options automatically.
        - Cloud collaboration platforms share models with all stakeholders.

        India is increasingly mandating BIM in major public projects, such as metro rail and airports, so BIM skills are valuable for civil engineers.`),
    ],
    [
      Q('Principles of Building Planning', 'What is a comfortable staircase rule relating riser R and tread T?', ['R + T = 300 mm', '2R + T between 550 and 700 mm', 'R = T', 'T = 3R'], 1, 'The 2R + T rule matches natural stride length.'),
      Q('Principles of Building Planning', 'Which walls should minimise solar heat gain in tropical India?', ['North and south', 'East and west', 'Only roofs', 'Internal walls'], 1, 'Low morning and evening sun strikes east and west walls.'),
      Q('Building Bye-laws and Drawings', 'A 200 m² plot with FAR 1.5 allows what total floor area?', ['150 m²', '200 m²', '300 m²', '400 m²'], 2, '200 × 1.5 = 300 m².'),
      Q('Building Bye-laws and Drawings', 'A floor plan is a horizontal section taken about…', ['At the roof', '1.2 m above floor level', 'At foundation level', 'At ceiling level'], 1, 'The cut shows walls, doors and windows.'),
      Q('Drafting with AutoCAD', 'Which AutoCAD command creates parallel copies, useful for wall thickness?', ['TRIM', 'OFFSET', 'MIRROR', 'ARRAY'], 1, 'OFFSET copies objects at a set distance.'),
      Q('Drafting with AutoCAD', 'What are blocks in AutoCAD?', ['Layers', 'Reusable named groups of objects like doors and furniture', 'Print settings', 'Coordinate systems'], 1, 'Blocks are reusable symbols that reduce file size.'),
      Q('Building Information Modelling (BIM)', 'What does clash detection in BIM find?', ['Spelling errors', 'Conflicts between elements like ducts and beams', 'Payment delays', 'Weather conditions'], 1, 'It finds spatial conflicts before construction.'),
      Q('Building Information Modelling (BIM)', '4D BIM adds which dimension to the model?', ['Cost', 'Time (schedule)', 'Energy', 'Facility management'], 1, '4D links model elements to the construction schedule.'),
      Q('Integrated Design and Digital Construction', 'What is a digital twin?', ['A copy of drawings', 'A model connected to real-time sensor data of the operating building', 'A second architect', 'A backup file'], 1, 'Digital twins mirror the live state of the building.'),
      Q('Integrated Design and Digital Construction', 'Which open format supports BIM interoperability?', ['PDF', 'IFC', 'MP3', 'CSV'], 1, 'Industry Foundation Classes allow exchange between BIM tools.'),
    ]),
]);
