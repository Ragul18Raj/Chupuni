import { course, department, M, Q } from '../helpers.js';

/* The six original Chupuni courses, kept under "General". Each keeps its own
   card drawing, so `art` is set per course. */
export default department('GEN', [
  {
    ...course('everyday-algebra', 'Everyday Algebra', 'Mathematics', 'Beginner', 12,
      'Make sense of numbers, patterns and the world around you with variables, equations, ratios and graphs.',
      ['mathematics', 'algebra', 'equations', 'percentages', 'graphs'],
      [
        M('Numbers and Operations', 20, 'Integers, fractions, decimals and the order of operations.', `
          Algebra starts with confident arithmetic. Numbers come in families: natural numbers (1, 2, 3…), integers (which add zero and negatives), rational numbers (fractions such as 3/4 and terminating or repeating decimals) and irrational numbers such as √2 and π, whose decimals never end or repeat.

          Working with negatives:
          - Adding a negative is the same as subtracting: 7 + (−3) = 4.
          - Subtracting a negative adds: 5 − (−2) = 7.
          - Multiplying or dividing two numbers with the same sign gives a positive; different signs give a negative.

          Fractions:
          - To add or subtract, use a common denominator: 1/3 + 1/4 = 4/12 + 3/12 = 7/12.
          - To multiply, multiply tops and bottoms: 2/3 × 3/5 = 6/15 = 2/5.
          - To divide, multiply by the reciprocal: 3/4 ÷ 1/2 = 3/4 × 2/1 = 3/2.

          The order of operations decides which part of an expression is worked out first. Remember BODMAS (or PEMDAS): brackets, orders (powers and roots), division and multiplication from left to right, then addition and subtraction from left to right. So 3 + 4 × 2 = 11, not 14, and (3 + 4) × 2 = 14.

          Estimation is a useful everyday check. If a bill for 4 items at ₹198 each comes to ₹1,592, you can quickly confirm it is close to 4 × 200 = ₹800 … and spot that it is wrong. The correct total is ₹792.`),
        M('Variables and Expressions', 20, 'Using letters for unknown numbers and simplifying expressions.', `
          A variable is a letter that stands for a number we do not know yet or that can change. If a cinema ticket costs ₹150, the cost of n tickets is 150n. Writing rules this way lets us describe whole patterns at once.

          Vocabulary:
          - An expression combines numbers, variables and operations, such as 3x + 5.
          - A term is one part of an expression separated by + or −: here 3x and 5.
          - The coefficient is the number multiplying a variable (3 in 3x); a constant has no variable (5).
          - Like terms have the same variable part, such as 4y and −2y, and can be combined: 4y − 2y = 2y. Unlike terms, such as 3x and 3x², cannot.

          Simplifying:
          - Collect like terms: 5a + 3b − 2a + b = 3a + 4b.
          - Expand brackets with the distributive law: 3(x + 4) = 3x + 12, and −2(y − 5) = −2y + 10. Watch the signs when a negative multiplies a bracket.
          - Factorise by taking out a common factor, the reverse of expanding: 6x + 9 = 3(2x + 3).

          Substitution means replacing a variable with a value. If p = 2 and q = −3, then 4p − q = 8 − (−3) = 11.

          Indices (powers) follow simple rules: x² × x³ = x⁵ (add the powers), x⁶ ÷ x² = x⁴ (subtract) and (x²)³ = x⁶ (multiply). Any non-zero number to the power 0 equals 1.`),
        M('Solving Linear Equations', 25, 'Balancing equations, word problems and inequalities.', `
          An equation says two expressions are equal, such as 2x + 3 = 11. Solving it means finding the value of the variable that makes it true.

          Think of an equation as a balance: whatever you do to one side, you must do to the other.
          - 2x + 3 = 11
          - Subtract 3 from both sides: 2x = 8.
          - Divide both sides by 2: x = 4.
          - Check by substituting: 2(4) + 3 = 11. Correct.

          Equations with the variable on both sides: collect variable terms on one side first. For 5x − 4 = 2x + 8, subtract 2x from both sides to get 3x − 4 = 8, add 4 to get 3x = 12, so x = 4. With brackets, expand first; with fractions, multiply every term by the common denominator to clear them.

          Word problems become equations when you choose a variable carefully:
          - "Riya is three years older than her brother, and their ages add up to 27." Let the brother's age be b; then b + (b + 3) = 27, so 2b = 24 and b = 12. Riya is 15.
          - Always answer the question in words and check the answer makes sense.

          Inequalities use <, >, ≤ and ≥ and are solved the same way, with one important rule: multiplying or dividing both sides by a negative number reverses the inequality sign. From −2x > 6 we get x < −3. Solutions are often shown on a number line.`),
        M('Ratios, Percentages and Proportion', 25, 'Everyday uses of ratios, percentages, interest and proportion.', `
          Ratios compare quantities. If a recipe uses rice and dal in the ratio 3 : 1, then 4 cups in total contain 3 cups of rice and 1 of dal. Ratios simplify like fractions: 12 : 8 = 3 : 2. To share ₹500 in the ratio 3 : 2, divide into 5 parts of ₹100, giving ₹300 and ₹200.

          Percentages mean "per hundred".
          - 25% = 25/100 = 0.25.
          - To find 18% of ₹2,500: 0.18 × 2,500 = ₹450.
          - Percentage change = (change ÷ original) × 100. A price rising from ₹80 to ₹100 has increased by 20/80 × 100 = 25%.
          - To increase by 12%, multiply by 1.12; to decrease by 15%, multiply by 0.85. GST of 18% on ₹1,000 makes ₹1,180.
          - A 50% rise followed by a 50% fall does not return to the start: 100 → 150 → 75.

          Interest:
          - Simple interest = P × R × T ÷ 100. ₹10,000 at 8% for 3 years earns ₹2,400.
          - Compound interest earns interest on interest: A = P(1 + r)ⁿ. ₹10,000 at 8% compounded yearly for 3 years grows to about ₹12,597.

          Proportion:
          - In direct proportion, quantities rise together at the same rate (y = kx). If 5 notebooks cost ₹200, 8 cost ₹320.
          - In inverse proportion, one rises as the other falls (y = k/x). If 4 workers take 6 days, 8 workers take 3 days.
          The unitary method, finding the value of one unit first, solves most proportion problems.`),
        M('Graphs and Linear Functions', 25, 'Coordinates, straight-line graphs, slope and real-life graphs.', `
          Graphs turn algebra into pictures. The coordinate plane has a horizontal x-axis and vertical y-axis meeting at the origin (0, 0). A point is written (x, y): (3, −2) means 3 right and 2 down.

          A linear function produces a straight line and can be written y = mx + c:
          - m is the gradient (slope): how much y changes when x increases by 1. Gradient = rise ÷ run = (y₂ − y₁) ÷ (x₂ − x₁). Between (1, 3) and (4, 9), the gradient is 6 ÷ 3 = 2.
          - c is the y-intercept, where the line crosses the y-axis.
          - A positive gradient slopes upward, a negative gradient slopes downward, a zero gradient is horizontal, and parallel lines have equal gradients.

          To draw y = 2x − 1, make a table of values (x = 0 gives −1, x = 1 gives 1, x = 2 gives 3), plot the points and join them with a ruler.

          Real-life graphs:
          - A mobile plan costing ₹199 a month plus ₹2 per GB is y = 2x + 199; the intercept is the fixed charge and the gradient is the rate.
          - On a distance–time graph, the gradient is speed, and a flat section means the object is stopped.
          - Comparing two plans on one graph shows where the lines cross, the point at which both cost the same.

          Two linear equations can be solved together (simultaneous equations) by finding where their lines meet, or algebraically by substitution or elimination.`),
      ],
      [
        Q('Numbers and Operations', 'What is 3 + 4 × 2?', ['14', '11', '10', '24'], 1, 'Multiplication comes before addition: 4 × 2 = 8, then 3 + 8 = 11.'),
        Q('Numbers and Operations', 'What is 3/4 ÷ 1/2?', ['3/8', '3/2', '1/2', '2/3'], 1, 'Multiply by the reciprocal: 3/4 × 2 = 3/2.'),
        Q('Variables and Expressions', 'Expand −2(y − 5).', ['−2y − 10', '−2y + 10', '2y − 10', '−2y − 5'], 1, '−2 × y = −2y and −2 × −5 = +10.'),
        Q('Variables and Expressions', 'Simplify x² × x³.', ['x⁶', 'x⁵', '2x⁵', 'x'], 1, 'Multiplying powers of the same base adds the indices.'),
        Q('Solving Linear Equations', 'Solve 5x − 4 = 2x + 8.', ['x = 2', 'x = 4', 'x = 3', 'x = 12'], 1, '3x = 12, so x = 4.'),
        Q('Solving Linear Equations', 'Solve −2x > 6.', ['x > −3', 'x < −3', 'x > 3', 'x < 3'], 1, 'Dividing by a negative reverses the inequality sign.'),
        Q('Ratios, Percentages and Proportion', 'A price rises from ₹80 to ₹100. What is the percentage increase?', ['20%', '25%', '80%', '125%'], 1, '20 ÷ 80 × 100 = 25%.'),
        Q('Ratios, Percentages and Proportion', 'If 4 workers finish a job in 6 days, how long do 8 workers take?', ['12 days', '3 days', '6 days', '2 days'], 1, 'Inverse proportion: twice the workers, half the time.'),
        Q('Graphs and Linear Functions', 'What is the gradient of the line through (1, 3) and (4, 9)?', ['3', '2', '6', '1/2'], 1, 'Rise ÷ run = 6 ÷ 3 = 2.'),
        Q('Graphs and Linear Functions', 'In y = 2x + 199 for a mobile plan, what does 199 represent?', ['The cost per GB', 'The fixed monthly charge (y-intercept)', 'The gradient', 'The data limit'], 1, 'The intercept is the value of y when x = 0.'),
      ]),
    art: 'math',
  },
  {
    ...course('foundations-of-biology', 'Foundations of Biology', 'Life Science', 'Beginner', 14,
      'Discover the tiny systems that make every living thing work: cells, genetics, evolution, the human body and ecosystems.',
      ['biology', 'cells', 'genetics', 'evolution', 'ecology'],
      [
        M('Cells: The Units of Life', 25, 'Cell theory, prokaryotic and eukaryotic cells and organelles.', `
          Cell theory states that all living things are made of cells, the cell is the basic unit of life and all cells come from existing cells.

          Two main types:
          - Prokaryotic cells (bacteria and archaea) are small and simple, with no nucleus; their DNA floats in the cytoplasm.
          - Eukaryotic cells (plants, animals, fungi and protists) are larger, with a nucleus and membrane-bound organelles.

          Key organelles:
          - The cell membrane controls what enters and leaves; it is selectively permeable.
          - The nucleus holds DNA and controls the cell's activities.
          - Mitochondria release energy from glucose through aerobic respiration, producing ATP; they are often called the powerhouse of the cell.
          - Ribosomes build proteins; the endoplasmic reticulum and Golgi apparatus process and transport them.
          - Lysosomes break down waste, and vacuoles store substances.

          Plant cells also have a rigid cellulose cell wall, a large central vacuole that keeps the cell firm, and chloroplasts, which carry out photosynthesis.

          Materials move across membranes by diffusion (from high to low concentration), osmosis (the diffusion of water across a partially permeable membrane) and active transport, which uses energy to move substances against a concentration gradient, as root hair cells do to absorb minerals.

          Cells divide by mitosis for growth and repair, producing two identical cells, and by meiosis to produce sex cells (gametes) with half the chromosomes. In multicellular organisms, specialised cells form tissues, tissues form organs and organs form organ systems.`),
        M('Genetics and DNA', 25, 'DNA structure, genes, inheritance and mutations.', `
          DNA (deoxyribonucleic acid) carries the instructions for building and running living things. Its structure, described by Watson and Crick in 1953 using Rosalind Franklin's X-ray images, is a double helix: two strands twisted together, linked by pairs of bases. Adenine (A) pairs with thymine (T), and cytosine (C) pairs with guanine (G).

          A gene is a section of DNA that codes for a particular protein. Proteins do most of the work in cells, from enzymes that speed up reactions to the keratin in hair. DNA is packed into chromosomes; human body cells have 46 chromosomes in 23 pairs, one of each pair from each parent.

          Making proteins: the DNA code is copied into messenger RNA (transcription), and ribosomes read it three bases at a time to join amino acids into a protein (translation).

          Inheritance (Mendel's work with pea plants):
          - Different versions of a gene are called alleles.
          - A dominant allele shows its effect even with one copy; a recessive allele shows only with two copies.
          - Genotype is the allele combination (such as Bb); phenotype is the observable trait (such as brown eyes).
          - Punnett squares predict offspring. Two Bb parents have a 1 in 4 chance of a bb child showing the recessive trait.
          - Sex is determined by chromosomes: XX is usually female and XY male.

          Mutations are changes in DNA. Most have no effect, some are harmful (such as the mutation causing sickle cell anaemia) and a few are beneficial, providing variation for evolution. Genetic engineering and tools such as CRISPR now allow scientists to edit genes, raising great possibilities and ethical questions.`),
        M('Evolution and Classification', 20, 'Natural selection, evidence for evolution and how living things are classified.', `
          Evolution is the change in the inherited characteristics of populations over many generations. Charles Darwin and Alfred Russel Wallace proposed natural selection as its main mechanism.

          Natural selection works like this:
          1. Individuals in a population vary, and much of that variation is inherited.
          2. More offspring are produced than can survive, so there is competition for resources.
          3. Individuals with traits better suited to the environment are more likely to survive and reproduce ("survival of the fittest").
          4. They pass on those traits, so over time the advantageous traits become more common.

          Examples: antibiotic resistance in bacteria evolves quickly when antibiotics are overused, because resistant bacteria survive and multiply. The peppered moth became mostly dark during Britain's industrial pollution, when dark moths were better camouflaged on sooty trees.

          Evidence for evolution includes fossils showing gradual change, homologous structures (the same bone pattern in a human arm, a bat wing and a whale flipper), DNA similarities between related species and evolution observed directly in fast-reproducing organisms.

          New species form when populations become isolated and change until they can no longer interbreed.

          Classification organises the diversity of life. Linnaeus's system ranks organisms into kingdom, phylum, class, order, family, genus and species. Each species has a two-part scientific name (binomial nomenclature), such as Panthera tigris for the tiger and Homo sapiens for humans. Modern classification also uses DNA to group organisms by evolutionary relationships, placing all life in three domains: Bacteria, Archaea and Eukarya.`),
        M('Human Body Systems', 25, 'How digestion, circulation, respiration, the nervous system and immunity work together.', `
          The human body is a set of organ systems working together to keep conditions inside stable, a state called homeostasis.

          - Digestive system: breaks food into small molecules that can be absorbed. Enzymes such as amylase (for starch), proteases (for proteins) and lipases (for fats) do the chemical work. Most absorption happens in the small intestine, whose villi greatly increase surface area. The large intestine absorbs water.
          - Circulatory system: the heart pumps blood through arteries (away from the heart, at high pressure), capillaries (where exchange happens) and veins (back to the heart, with valves). Red blood cells carry oxygen using haemoglobin, white blood cells fight infection, platelets help clotting and plasma carries dissolved substances. Humans have a double circulation: one loop to the lungs and one to the body.
          - Respiratory system: air travels through the trachea and bronchi to millions of alveoli in the lungs, where oxygen diffuses into the blood and carbon dioxide diffuses out. Cells use oxygen in respiration to release energy from glucose.
          - Nervous system: the brain and spinal cord process information carried by neurons as electrical impulses. Reflexes, such as pulling your hand away from something hot, happen quickly through the spinal cord without waiting for the brain.
          - Endocrine system: glands release hormones into the blood. Insulin from the pancreas lowers blood glucose; diabetes occurs when this control fails.
          - Immune system: skin and mucus form barriers; white blood cells engulf pathogens and produce antibodies. Vaccines train the immune system safely to recognise a pathogen, giving immunity.

          A balanced diet, exercise and sleep keep these systems healthy.`),
        M('Ecology and Ecosystems', 25, 'Food chains, energy flow, cycles of matter and human impact.', `
          Ecology studies how organisms interact with each other and with their environment.

          Levels of organisation: an individual organism belongs to a population (one species in an area), populations form a community, and a community with its physical environment forms an ecosystem, such as a forest, pond or coral reef. The biosphere is all life on Earth.

          Energy flow:
          - Producers (plants and algae) capture sunlight through photosynthesis: carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll.
          - Primary consumers (herbivores) eat producers; secondary and tertiary consumers (carnivores) eat other consumers; decomposers such as bacteria and fungi break down dead matter.
          - Food chains show one feeding path; food webs show many interconnected chains.
          - Only about 10% of energy passes from one trophic level to the next; the rest is used for life processes or lost as heat. That is why food chains are short and pyramids of energy narrow at the top.

          Cycles of matter: unlike energy, matter is recycled.
          - In the carbon cycle, photosynthesis removes carbon dioxide from the air; respiration, decomposition and burning fossil fuels return it.
          - The water cycle moves water through evaporation, condensation, precipitation and transpiration from plants.
          - The nitrogen cycle relies on bacteria to convert nitrogen gas into forms plants can use.

          Relationships between species include predation, competition, parasitism and mutualism (both benefit, as with bees and flowers).

          Human impact: deforestation, pollution, overfishing, habitat loss and climate change from rising greenhouse gases threaten biodiversity. Conservation through protected areas, such as India's tiger reserves under Project Tiger, sustainable use of resources and reducing emissions helps protect ecosystems that provide food, clean water and a stable climate.`),
      ],
      [
        Q('Cells: The Units of Life', 'Which organelle releases energy through aerobic respiration?', ['Nucleus', 'Mitochondrion', 'Ribosome', 'Chloroplast'], 1, 'Mitochondria produce ATP from glucose.'),
        Q('Cells: The Units of Life', 'Which structures do plant cells have that animal cells do not?', ['Nucleus and membrane', 'Cell wall and chloroplasts', 'Ribosomes and mitochondria', 'Cytoplasm only'], 1, 'Plant cells have cellulose walls and chloroplasts.'),
        Q('Genetics and DNA', 'Which base pairs with adenine in DNA?', ['Cytosine', 'Guanine', 'Thymine', 'Uracil'], 2, 'A pairs with T, and C pairs with G.'),
        Q('Genetics and DNA', 'Two parents with genotype Bb have a child. What is the chance it is bb?', ['0%', '25%', '50%', '75%'], 1, 'A Punnett square gives BB, Bb, Bb, bb: 1 in 4.'),
        Q('Evolution and Classification', 'Why does antibiotic resistance increase when antibiotics are overused?', ['Antibiotics create resistance genes', 'Resistant bacteria survive and multiply (natural selection)', 'Bacteria learn to avoid them', 'It does not increase'], 1, 'Selection favours bacteria that already carry resistance.'),
        Q('Evolution and Classification', 'What is the scientific name for humans?', ['Panthera sapiens', 'Homo sapiens', 'Homo erectus', 'Primate humanus'], 1, 'Binomial names give genus then species.'),
        Q('Human Body Systems', 'Where does most absorption of digested food occur?', ['Stomach', 'Small intestine', 'Large intestine', 'Mouth'], 1, 'Villi in the small intestine give a huge absorbing surface.'),
        Q('Human Body Systems', 'Which hormone lowers blood glucose levels?', ['Adrenaline', 'Insulin', 'Thyroxine', 'Oestrogen'], 1, 'Insulin from the pancreas helps cells take up glucose.'),
        Q('Ecology and Ecosystems', 'About how much energy passes from one trophic level to the next?', ['1%', '10%', '50%', '90%'], 1, 'Roughly 10% is transferred; the rest is used or lost as heat.'),
        Q('Ecology and Ecosystems', 'A relationship where both species benefit is called…', ['Parasitism', 'Predation', 'Mutualism', 'Competition'], 2, 'Bees and flowers are a classic example of mutualism.'),
      ]),
    art: 'biology',
  },
  {
    ...course('web-development-101', 'Web Development 101', 'Web Development', 'Beginner', 16,
      'Turn your ideas into beautiful, working websites from scratch with HTML, CSS and JavaScript.',
      ['web development', 'html', 'css', 'javascript', 'websites'],
      [
        M('HTML Structure and Semantics', 25, 'Page structure, semantic elements, links, lists, tables and entities.', `
          HTML (HyperText Markup Language) describes the structure and meaning of web content using elements written as tags.

          Page structure: every page has a <head> and a <body>. The head is for the browser (the <title>, <meta> tags and links to stylesheets); the body is for people. Elements nest like boxes, and the last tag you opened is the first one you close.

          Semantics: reach for the element that describes the content before a plain <div>.
          - <header>, <nav>, <main>, <article>, <section>, <aside> and <footer> describe page regions.
          - <button> is for actions and <a> is for navigation.
          - Semantic HTML helps screen readers, search engines and other developers understand the page.
          - Headings <h1> to <h6> form an outline; use one <h1> per page and do not skip levels for styling.

          Links: href is the destination. target="_blank" opens a new tab, and you should add rel="noopener" with it for security.

          Lists: use <ol> for steps where order matters and <ul> when it does not. The start and reversed attributes change the numbering, so <ol start="3"> counts 3, 4, 5…

          Tables: use <th> for header cells and <td> for data cells, inside <tr> rows. Use tables for tabular data, never for page layout.

          Entities: write &lt; and &amp; when you want a literal < or & to show on the page, so the browser does not mistake them for markup.

          Browsers are forgiving: they silently ignore misspelt attributes such as herf, so a broken link may show no error at all. Validating your HTML catches these mistakes.`),
        M('Forms and Media', 20, 'Accessible forms, input types, validation and images.', `
          Forms collect information from users.

          Labels: every input needs a <label>. Connect them by matching the label's for attribute to the input's id: <label for="email">Email</label> with <input id="email">. Clicking the label then focuses the input, and screen readers announce the label when the input is focused. Placeholder text is not a substitute for a label, because it disappears when the user starts typing.

          Input types give free behaviour:
          - type="email" checks for an email format and shows an email keyboard on phones.
          - type="date" gives the browser's built-in date picker; made-up types such as "calendar" fall back to a plain text box.
          - type="number", "tel", "password", "checkbox", "radio" and "file" each have their own purpose.
          - Radio buttons that share a name form a group where only one can be selected.

          Built-in validation: required, minlength, maxlength, min, max and pattern let the browser check input before submitting. Always validate again on the server, since browser checks can be bypassed.

          The <form> element's action and method attributes decide where and how data is sent, and a <button type="submit"> sends it.

          Images: <img> needs src (the file) and alt (the text alternative). Alt text should say what the image means in context, such as "Chupuni logo"; decorative images use an empty alt="" so screen readers skip them. Browsers show the alt text if the image fails to load. <img> is a void element and never gets a closing tag. Set width and height to avoid layout shifts, and use loading="lazy" for images further down the page.

          <video> and <audio> embed media with controls, and captions make video accessible.`),
        M('CSS Fundamentals: Box Model and Cascade', 25, 'Selectors, specificity, the cascade, the box model, units and display.', `
          CSS (Cascading Style Sheets) controls how HTML looks. A rule has a selector and declarations: .card { color: lime; }.

          Selectors:
          - Element (p), class (.card), id (#tip), attribute ([type="email"]) and combinators (nav a selects links inside nav).
          - One colon for states and positions (:hover, :focus, :first-child); two colons for parts of an element (::before, ::placeholder).

          Specificity decides which rule wins when several match: inline styles beat ids, ids beat classes and pseudo-classes, and those beat element selectors. When two rules have the same specificity, the cascade applies: the one that comes later in the stylesheet wins, so order matters.

          The box model: every element is a box made of content, then padding, then border, then margin. By default, width sets only the content width, so padding and border make the box wider than expected. Setting * { box-sizing: border-box; } makes width include padding and border, so a 300px card with 20px padding stays 300px wide.

          Units:
          - px are fixed pixels.
          - rem follows the root font size (2rem is 32px when the root is 16px); em follows the parent's font size.
          - % follows the containing element; vw and vh follow the viewport (screen).

          Display:
          - Block elements start on a new line and fill the width; inline elements flow within text.
          - display: none removes the box completely; visibility: hidden and opacity: 0 hide it but keep its space.

          CSS fails silently. A misspelt property such as colour, or a missing semicolon, simply drops that declaration, so browser developer tools are essential for debugging.`),
        M('CSS Layout: Flexbox, Grid and Responsive Design', 25, 'Laying out pages with flexbox, grid, positioning and media queries.', `
          Modern CSS has powerful layout systems.

          Flexbox arranges items in one dimension, a row or a column:
          - Set display: flex on the parent.
          - justify-content aligns items along the main axis (flex-start, center, space-between).
          - align-items aligns them on the cross axis (center, stretch).
          - flex-direction: column switches the main axis to vertical, and flex-wrap lets items wrap.
          - gap sets the space between items, and flex: 1 lets items share free space.

          Grid arranges items in two dimensions, rows and columns:
          - display: grid with grid-template-columns: repeat(3, 1fr) creates three equal columns; fr means a fraction of the free space.
          - gap handles spacing without margins.
          - repeat(auto-fit, minmax(200px, 1fr)) creates as many columns as fit, a responsive grid with no media queries.

          Positioning:
          - position: relative keeps an element in the flow but lets you nudge it, and makes it the reference for absolutely positioned children.
          - position: absolute removes the element from the flow and places it relative to the nearest positioned ancestor, so give the parent position: relative.
          - position: fixed sticks to the viewport; position: sticky sticks once you scroll past it.

          Responsive design makes pages work on every screen:
          - Include <meta name="viewport" content="width=device-width, initial-scale=1">.
          - Start mobile-first with a single column, then add layouts for larger screens with media queries.
          - @media (min-width: 600px) means "this size and bigger"; max-width means "this size and smaller".
          - Use flexible units, max-width: 100% on images and test on real devices.`),
        M('JavaScript Essentials', 30, 'Variables, types, operators, arrays, objects, the DOM and events.', `
          JavaScript makes pages interactive.

          Variables: default to const, and use let only when the value really changes. Avoid the old var. A const object can still have its properties changed; const only prevents reassigning the variable.

          Types: string, number, boolean, null, undefined, object, plus bigint and symbol. typeof returns a string describing the type, with one classic trap: typeof null is "object".

          Type coercion: + with a string joins text, so 2 + "2" is "22", while -, * and / turn strings into numbers, so "5" - 2 is 3. Use === (strict equality), which compares without converting types, instead of ==.

          Operators: = assigns, === compares, and x++ adds one to x.

          Numbers: decimals are stored in binary, so 0.1 + 0.2 === 0.3 is false. Compare with a small tolerance or work in whole numbers, such as paise instead of rupees.

          Arrays: length is the count of items, and the last index is length − 1. map returns a new array with each item transformed, filter keeps matching items and find returns the first match.

          Objects store key–value pairs. Reading a missing property gives undefined, not an error. The nullish coalescing operator gives a fallback: user.age ?? "none". Optional chaining (user?.address?.city) avoids errors when part of the chain is missing.

          The DOM is the page as objects JavaScript can change. document.querySelector("#save") finds one element and querySelectorAll("li") finds many; method names are case-sensitive.

          Events: el.addEventListener("click", save) runs save when clicked. Pass the function itself; writing save() would call it immediately instead.`),
      ],
      [
        Q('HTML Structure and Semantics', 'Which element is the right choice for a site’s main navigation links?', ['<nav>', '<menu>', '<div class="nav">', '<navigation>'], 0, '<nav> is the semantic landmark for navigation; <navigation> is not a real element.'),
        Q('HTML Structure and Semantics', 'What does this list render?', ['1. Plan  2. Build', '3. Plan  4. Build', '• Plan  • Build', '3. Plan  3. Build'], 1, 'start sets the first number, and counting continues from there.', '<ol start="3">\n  <li>Plan</li>\n  <li>Build</li>\n</ol>'),
        Q('Forms and Media', 'Which attribute connects <label> to <input id="email">?', ['name="email"', 'for="email"', 'id="email"', 'label="email"'], 1, 'The label’s for value must match the input’s id.'),
        Q('Forms and Media', 'What is the alt attribute on <img> for?', ['Styling a tooltip', 'Text read out or shown when the image cannot be seen', 'Aligning the image', 'Lazy loading'], 1, 'Screen readers announce alt text, and browsers show it if the image fails.'),
        Q('CSS Fundamentals: Box Model and Cascade', 'Which rule wins?', ['p { color: white; }', 'p { color: lime; }', 'Neither, they cancel', 'The browser default'], 1, 'With equal specificity, the later rule in the file wins.', 'p { color: white; }\np { color: lime; }'),
        Q('CSS Fundamentals: Box Model and Cascade', 'With box-sizing: border-box, how wide is .card { width: 300px; padding: 20px; }?', ['340px', '300px', '320px', '260px'], 1, 'border-box includes padding and border in the width.'),
        Q('CSS Layout: Flexbox, Grid and Responsive Design', 'In flexbox, which property aligns items along the main axis?', ['align-items', 'justify-content', 'flex-wrap', 'gap'], 1, 'justify-content handles the main axis; align-items the cross axis.'),
        Q('CSS Layout: Flexbox, Grid and Responsive Design', 'An absolutely positioned badge is placed relative to…', ['The page always', 'Its nearest positioned ancestor', 'The previous sibling', 'The viewport always'], 1, 'Give the parent position: relative so the badge anchors to it.'),
        Q('JavaScript Essentials', 'What does this code return?', ['4', '"22"', '22', 'NaN'], 1, '+ with a string joins text instead of adding numbers.', '2 + "2";'),
        Q('JavaScript Essentials', 'What is typeof null?', ['"null"', '"object"', '"undefined"', '"number"'], 1, 'A long-standing quirk of JavaScript: typeof null is "object".'),
      ]),
    art: 'tech',
  },
  {
    ...course('reading-the-night-sky', 'Reading the Night Sky', 'Astronomy', 'Beginner', 10,
      'Explore constellations, celestial cycles and the traditions people have built around the stars, from naked-eye observing to telescopes.',
      ['astronomy', 'constellations', 'planets', 'moon phases', 'stargazing'],
      [
        M('The Celestial Sphere', 20, 'How the sky appears to move, coordinates and the effect of Earth’s rotation and orbit.', `
          To an observer on Earth, the sky looks like a giant dome, or celestial sphere, with stars fixed on it. The stars are actually at vastly different distances, but this model is useful for finding things.

          Daily motion: Earth rotates once a day from west to east, so the Sun, Moon and stars appear to rise in the east and set in the west. Stars near the celestial poles circle around them without setting; these are circumpolar stars. In the northern hemisphere, Polaris (the North Star) sits almost exactly above the North Pole, so it barely moves and its height above the horizon roughly equals your latitude. From much of India, Polaris sits low in the northern sky.

          Yearly motion: as Earth orbits the Sun, we see different stars at night through the year. The constellations visible in winter evenings, such as Orion, are hidden behind the Sun's glare in summer. The Sun's apparent yearly path against the background stars is the ecliptic, and the planets and Moon stay close to it.

          Coordinates locate objects:
          - The horizon system uses altitude (height above the horizon) and azimuth (compass direction). It is easy to use but changes with time and place.
          - The equatorial system uses declination (like latitude) and right ascension (like longitude, measured in hours), which stay fixed for stars, so star charts use it.

          Seasons are caused by Earth's 23.5° axial tilt, not its distance from the Sun. When your hemisphere tilts towards the Sun, days are longer and sunlight strikes more directly, giving summer. Equinoxes (around 21 March and 23 September) have nearly equal day and night.`),
        M('Constellations and Star Patterns', 20, 'Recognising constellations, asterisms and cultural sky traditions.', `
          Constellations are patterns of stars that people have grouped and named. The International Astronomical Union recognises 88 official constellations, which divide the whole sky into regions, like countries on a map. Smaller recognisable patterns within or across constellations are called asterisms.

          Useful patterns for beginners:
          - Orion, the hunter, is easy to spot on winter evenings by the three bright stars of his belt in a short straight line. Red Betelgeuse marks his shoulder and blue-white Rigel his foot. Follow the belt down and to the left to find Sirius, the brightest star in the night sky.
          - The Big Dipper (Saptarishi, the seven sages, in Indian tradition) is part of Ursa Major. The two stars at the end of its bowl point towards Polaris.
          - Scorpius, with the red star Antares at its heart, is prominent in summer evenings in the southern sky.
          - Cassiopeia forms a W shape on the opposite side of Polaris from the Big Dipper.
          - The Pleiades (Krittika) is a small, beautiful cluster of blue stars.

          The zodiac is the band of constellations the Sun appears to pass through along the ecliptic during the year. Indian astronomy divided the Moon's monthly path into 27 or 28 nakshatras (lunar mansions), each associated with a star or group, which are still used in traditional calendars.

          Cultures worldwide have told stories with the stars and used them to mark seasons for farming and festivals and to navigate across seas. Astronomy, the science of celestial objects, grew out of careful observation of these patterns. Astrology, the belief that star positions shape human lives, shares this history, but its predictions are not supported by scientific evidence.`),
        M('The Moon, Eclipses and Tides', 20, 'Lunar phases, eclipses and how the Moon affects Earth.', `
          The Moon orbits Earth about once a month and always shows us the same face, because it rotates once on its axis in the same time it takes to orbit (tidal locking).

          Phases: the Moon shines by reflecting sunlight. As it orbits, we see different amounts of its sunlit half:
          - New moon: the Moon is between Earth and the Sun, and its lit side faces away from us.
          - Waxing crescent, first quarter (half lit), waxing gibbous, then full moon when Earth is between the Sun and Moon.
          - Waning gibbous, last quarter and waning crescent, back to new moon.
          The cycle takes about 29.5 days. Phases are not caused by Earth's shadow. Many Indian calendars are lunar or lunisolar, which is why festivals such as Diwali (on a new moon, Amavasya) and Holi (on a full moon, Purnima) move on the Gregorian calendar.

          Eclipses happen when the Sun, Earth and Moon line up:
          - A solar eclipse occurs at new moon when the Moon blocks the Sun. In a total eclipse the Sun's glowing corona appears; partial and annular eclipses also occur. Never look at the Sun without proper eclipse glasses.
          - A lunar eclipse occurs at full moon when Earth's shadow falls on the Moon, often turning it a coppery red. It is safe to watch.
          Eclipses do not happen every month because the Moon's orbit is tilted about 5° to Earth's.

          Tides: the Moon's gravity pulls on Earth's oceans, creating two bulges, so most coasts have two high tides a day. Spring tides (largest range) happen at new and full moon, when the Sun and Moon pull together; neap tides happen at the quarter phases.`),
        M('Planets and the Solar System', 20, 'The Sun, planets, dwarf planets and small bodies, and spotting planets.', `
          The solar system formed about 4.6 billion years ago from a collapsing cloud of gas and dust. The Sun, a middle-aged star, contains over 99% of its mass and produces energy by nuclear fusion of hydrogen into helium.

          The planets, in order from the Sun:
          - Inner rocky planets: Mercury (smallest, no real atmosphere), Venus (the hottest, with a thick carbon dioxide atmosphere causing a runaway greenhouse effect), Earth and Mars (the red planet, with the largest volcano, Olympus Mons, and evidence of ancient water; India's Mangalyaan orbited it from 2014).
          - Gas giants: Jupiter (the largest, with the Great Red Spot storm and many moons, including the four large Galilean moons) and Saturn (famous for its bright rings of ice and rock).
          - Ice giants: Uranus (tilted on its side) and Neptune (with the fastest winds).

          Pluto was reclassified as a dwarf planet in 2006 because it has not cleared its orbit of other bodies. The asteroid belt lies between Mars and Jupiter, the Kuiper Belt lies beyond Neptune and comets from the distant icy regions develop glowing tails when they approach the Sun.

          Spotting planets: planets look like bright stars that wander against the background constellations over weeks (the word planet means "wanderer"). They usually shine steadily rather than twinkling and always appear near the ecliptic. Venus is the brightest, appearing as the "evening star" after sunset or the "morning star" before sunrise. Jupiter and Saturn are bright for months at a time. Meteors ("shooting stars") are tiny particles burning up in our atmosphere; meteor showers such as the Perseids and Geminids happen when Earth passes through debris left by comets.`),
        M('Observing the Sky', 20, 'Getting started with stargazing, binoculars, telescopes and apps.', `
          You can enjoy the night sky with just your eyes.

          Getting started:
          - Find a dark place away from city lights, since light pollution hides most stars. Rural areas and hill stations, such as Hanle in Ladakh, India's first dark sky reserve, offer spectacular views.
          - Let your eyes adapt to the dark for 20–30 minutes, and use a red torch to read charts without spoiling your night vision.
          - Use a planisphere (a rotating star wheel) or a free app to identify what you see. Learn a few bright constellations first and use them to find others ("star hopping").
          - Measure distances on the sky with your hand at arm's length: a fist is about 10° wide and a fingertip about 1°.
          - Check the Moon's phase; a bright Moon washes out faint objects, so new moon weeks are best for deep-sky viewing.

          Binoculars (such as 7×50 or 10×50, meaning magnification × lens diameter in millimetres) are an excellent first instrument: they show craters on the Moon, Jupiter's moons, star clusters like the Pleiades and the Milky Way's countless stars.

          Telescopes:
          - Refractors use lenses, reflectors use mirrors and compound telescopes combine both.
          - The most important feature is aperture (the diameter of the main lens or mirror), which determines how much light is collected, not magnification.
          - A stable mount matters as much as the optics.
          - Through a small telescope you can see Saturn's rings, Jupiter's cloud bands, the phases of Venus, double stars and the Orion Nebula, a star-forming cloud.

          Keep an observing log of dates, conditions and what you saw. Joining an astronomy club or public star party is a great way to learn. Never point binoculars or a telescope at the Sun without a certified solar filter, as it can cause instant, permanent eye damage.`),
      ],
      [
        Q('The Celestial Sphere', 'Why do stars appear to rise in the east and set in the west?', ['Stars orbit Earth', 'Earth rotates from west to east', 'The Sun moves the stars', 'Earth’s orbit is elliptical'], 1, 'Earth’s rotation makes the whole sky appear to turn.'),
        Q('The Celestial Sphere', 'What causes Earth’s seasons?', ['Changing distance from the Sun', 'Earth’s 23.5° axial tilt', 'The Moon’s phases', 'Solar flares'], 1, 'Tilt changes day length and how directly sunlight strikes.'),
        Q('Constellations and Star Patterns', 'Which two stars of the Big Dipper point towards Polaris?', ['The handle stars', 'The two stars at the end of the bowl', 'The middle stars', 'None'], 1, 'The "pointer" stars line up with Polaris.'),
        Q('Constellations and Star Patterns', 'How many official constellations does the IAU recognise?', ['12', '27', '88', '108'], 2, 'The sky is divided into 88 constellations.'),
        Q('The Moon, Eclipses and Tides', 'During which phase can a solar eclipse occur?', ['Full moon', 'New moon', 'First quarter', 'Any phase'], 1, 'The Moon must be between Earth and the Sun.'),
        Q('The Moon, Eclipses and Tides', 'What causes the Moon’s phases?', ['Earth’s shadow on the Moon', 'How much of the Moon’s sunlit half we see as it orbits', 'Clouds on the Moon', 'The Moon’s rotation speed'], 1, 'Phases depend on the Sun–Earth–Moon geometry, not Earth’s shadow.'),
        Q('Planets and the Solar System', 'Which planet is the hottest?', ['Mercury', 'Venus', 'Mars', 'Jupiter'], 1, 'Venus’s thick CO₂ atmosphere traps heat.'),
        Q('Planets and the Solar System', 'Why was Pluto reclassified as a dwarf planet?', ['It is made of ice', 'It has not cleared its orbit of other bodies', 'It has no moons', 'It is too far away'], 1, 'Clearing the orbit is one of the IAU’s criteria for a planet.'),
        Q('Observing the Sky', 'What is the most important specification of a telescope?', ['Maximum magnification', 'Aperture', 'Tube colour', 'Length of the tripod'], 1, 'Aperture determines light-gathering power and detail.'),
        Q('Observing the Sky', 'Why use a red torch while stargazing?', ['It looks nicer', 'It preserves your dark-adapted night vision', 'It attracts stars', 'It is brighter'], 1, 'Red light disturbs dark adaptation least.'),
      ]),
    art: 'astro',
  },
  {
    ...course('inside-criminology', 'Inside Criminology', 'Criminology', 'Beginner', 14,
      'Understand crime, justice and the evidence behind investigations: theories of crime, the justice system, forensics and prevention.',
      ['criminology', 'crime', 'justice', 'forensic science', 'investigation'],
      [
        M('What Is Criminology?', 20, 'Defining crime, measuring it and the scope of criminology.', `
          Criminology is the scientific study of crime, criminals, victims and society's responses to crime. It draws on sociology, psychology, law, biology and economics to answer questions such as why people commit crimes, how crime can be prevented and how justice systems should respond.

          Defining crime: a crime is an act or omission that breaks the criminal law and can be punished by the state. What counts as crime differs between societies and changes over time. Legal definitions focus on law; social definitions consider harm and norms. Deviance is behaviour that breaks social norms but is not necessarily illegal.

          Categories of crime:
          - Crimes against the person: murder, assault, kidnapping and sexual offences.
          - Property crimes: theft, burglary, robbery and vandalism.
          - White-collar crime: fraud, embezzlement and insider trading committed by people in positions of trust.
          - Organised crime: drug and human trafficking and extortion by structured groups.
          - Cybercrime: hacking, online fraud, identity theft and ransomware, growing rapidly with digital life.
          - Victimless or public-order offences, which are debated.

          Measuring crime:
          - Official statistics: in India, the National Crime Records Bureau (NCRB) publishes the annual "Crime in India" report based on police records.
          - Victimisation surveys ask people about crimes they have experienced, capturing the "dark figure" of unreported crime.
          - Self-report studies ask people about offences they have committed.
          Each method has limitations: official data depends on whether crimes are reported and recorded, and surveys depend on memory and honesty.

          Victimology studies victims, their experiences and their rights, recognising that victims need support and a voice in the justice process.`),
        M('Theories of Crime', 25, 'Classical, biological, psychological and sociological explanations.', `
          Criminologists have proposed many explanations for why crime happens. No single theory explains all crime, but each highlights important factors.

          Classical and rational choice theories:
          - Cesare Beccaria and Jeremy Bentham (18th century) argued that people freely choose crime when its benefits outweigh its costs, so punishment should be certain, swift and proportionate to deter offending.
          - Modern rational choice theory and routine activity theory build on this. Routine activity theory says crime happens when three things meet: a motivated offender, a suitable target and the absence of a capable guardian.

          Biological and psychological theories:
          - Early ideas, such as Lombroso's claim that criminals had distinctive physical features, have been discredited.
          - Modern research studies how genetics, brain development, hormones and mental health may interact with the environment to influence behaviour.
          - Psychological theories examine personality, low self-control, learning and childhood experiences.

          Sociological theories:
          - Strain theory (Merton): crime results when society values goals like wealth but blocks legitimate means to achieve them.
          - Social learning and differential association (Sutherland): criminal behaviour is learned from others, including attitudes and techniques.
          - Social control theory (Hirschi): strong bonds to family, school and community keep people from offending.
          - Labelling theory: being labelled a criminal can push people further into crime.
          - Social disorganisation theory: neighbourhoods with poverty, instability and weak community ties have higher crime.

          Life-course criminology studies how offending begins, continues and stops over a person's life. Most people who offend as teenagers stop as adults, often after turning points such as stable work or relationships.`),
        M('The Criminal Justice System', 25, 'Police, courts and corrections, with India’s new criminal laws.', `
          The criminal justice system is the set of institutions that respond to crime: the police, prosecution, courts and correctional services.

          In India, the colonial-era criminal laws were replaced in July 2024 by three new laws:
          - the Bharatiya Nyaya Sanhita (BNS), replacing the Indian Penal Code, which defines offences and punishments;
          - the Bharatiya Nagarik Suraksha Sanhita (BNSS), replacing the Code of Criminal Procedure, which governs investigation, arrest, bail and trial;
          - the Bharatiya Sakshya Adhiniyam (BSA), replacing the Indian Evidence Act, which sets rules of evidence, including electronic records.

          The journey of a case:
          1. A complaint leads to a First Information Report (FIR) for cognisable offences; the BNSS allows e-FIRs and "zero FIRs" registered at any police station.
          2. Police investigate, collect evidence, record statements and may arrest suspects.
          3. The police file a charge sheet if there is sufficient evidence.
          4. The court frames charges and holds a trial; the prosecution must prove guilt beyond reasonable doubt.
          5. The judge delivers a verdict and, if the accused is convicted, a sentence. Appeals go to higher courts.

          Key principles: the presumption of innocence, the right to a lawyer and a fair trial, protection against self-incrimination and the right to bail in many cases.

          Corrections: prisons, probation and parole. Purposes of punishment include retribution, deterrence, incapacitation, rehabilitation and restoration. Restorative justice brings offenders and victims together to repair harm.

          Challenges include case backlogs, long pre-trial detention (most prisoners in Indian jails are undertrials), police resources and access to justice for poor people, which legal aid services aim to address.`),
        M('Forensic Science and Investigation', 25, 'Crime scenes, physical evidence, DNA, digital forensics and their limits.', `
          Forensic science applies scientific methods to legal questions. Its foundation is Locard's exchange principle: every contact leaves a trace. A criminal takes something from a scene and leaves something behind.

          Crime scene investigation:
          - Secure the scene to prevent contamination, then document it with photographs, sketches and notes before anything is moved.
          - Search systematically and collect evidence in proper containers, labelled and sealed.
          - Maintain the chain of custody, a record of everyone who handled each item, so evidence is admissible in court. Under India's new laws, videography of searches and seizures is required.

          Types of evidence:
          - Fingerprints: friction ridge patterns (loops, whorls and arches) are unique and remain unchanged through life; automated systems compare prints with databases.
          - DNA profiling, developed by Alec Jeffreys in 1984, compares regions of DNA that vary between people; it can identify suspects, link crimes and exonerate the innocent.
          - Trace evidence: hair, fibres, glass, soil and paint.
          - Ballistics links bullets and cartridge cases to firearms.
          - Toxicology detects drugs and poisons; forensic pathology determines cause and time of death through autopsies.
          - Questioned documents and handwriting analysis.
          - Digital forensics recovers data from phones, computers and cloud accounts, increasingly central in modern cases.

          India's forensic laboratories include Central and State Forensic Science Laboratories and the National Forensic Sciences University.

          Limits: forensic evidence must be interpreted carefully. Contamination, human error, cognitive bias and overstated claims (sometimes called the "CSI effect", where juries expect conclusive science) have contributed to wrongful convictions. Eyewitness testimony is also surprisingly unreliable, because memory is reconstructive and influenced by stress and suggestion.`),
        M('Crime Prevention and Society', 20, 'Situational and social prevention, policing approaches and cybercrime.', `
          Preventing crime is better than responding after harm is done.

          Situational crime prevention reduces opportunities for specific crimes by:
          - increasing effort (locks, barriers, secure passwords);
          - increasing risk of detection (street lighting, CCTV, natural surveillance from windows);
          - reducing rewards (marking property, cashless payments);
          - removing excuses (clear rules and signs).
          Crime prevention through environmental design (CPTED) designs buildings and public spaces so that people naturally watch over them. Critics note that some crime may simply be displaced elsewhere, although research suggests displacement is often limited.

          Social (developmental) prevention addresses root causes: early childhood programmes, education, mentoring, employment opportunities, reducing poverty, supporting families and treating addiction and mental health problems.

          Policing approaches:
          - Community policing builds trust and partnerships with residents.
          - Problem-oriented policing analyses underlying problems and tailors solutions.
          - Hot-spot policing focuses resources on small areas where crime concentrates.
          - Predictive policing uses data analysis, but raises concerns about bias and privacy.

          Cybercrime is now one of the fastest-growing forms of crime. Common threats include phishing, UPI and investment fraud, fake customer care numbers, sextortion and "digital arrest" scams in which criminals pretend to be officials. Protect yourself by never sharing OTPs or PINs, verifying callers independently and reporting fraud quickly through India's national cybercrime portal or helpline 1930.

          Ethics in criminology means respecting human rights, avoiding discrimination and recognising that fair, trusted institutions are themselves an important part of preventing crime.`),
      ],
      [
        Q('What Is Criminology?', 'Which Indian body publishes the annual “Crime in India” report?', ['CBI', 'NCRB', 'RBI', 'ISRO'], 1, 'The National Crime Records Bureau compiles crime statistics.'),
        Q('What Is Criminology?', 'What is the “dark figure” of crime?', ['Crimes at night', 'Crime that goes unreported or unrecorded', 'Solved crimes', 'Violent crimes only'], 1, 'Victimisation surveys help reveal it.'),
        Q('Theories of Crime', 'Routine activity theory says crime occurs when a motivated offender meets a suitable target and…', ['A full moon', 'The absence of a capable guardian', 'A police officer', 'A court order'], 1, 'Guardians such as neighbours or CCTV deter crime.'),
        Q('Theories of Crime', 'Which theory says criminal behaviour is learned from others?', ['Strain theory', 'Differential association', 'Classical theory', 'Labelling theory'], 1, 'Sutherland argued attitudes and techniques are learned in groups.'),
        Q('The Criminal Justice System', 'Which law replaced the Indian Penal Code in 2024?', ['Bharatiya Sakshya Adhiniyam', 'Bharatiya Nyaya Sanhita', 'Bharatiya Nagarik Suraksha Sanhita', 'IT Act'], 1, 'The BNS defines offences and punishments.'),
        Q('The Criminal Justice System', 'What standard of proof is required for a criminal conviction?', ['Balance of probabilities', 'Beyond reasonable doubt', 'Any suspicion', 'Police opinion'], 1, 'The prosecution must prove guilt beyond reasonable doubt.'),
        Q('Forensic Science and Investigation', 'What does Locard’s exchange principle state?', ['Every crime is solved', 'Every contact leaves a trace', 'DNA is unique', 'Fingerprints change'], 1, 'Offenders transfer material to and from scenes.'),
        Q('Forensic Science and Investigation', 'Why is the chain of custody important?', ['It speeds up trials', 'It records who handled evidence, keeping it admissible', 'It identifies suspects', 'It replaces DNA testing'], 1, 'A broken chain can make evidence unreliable in court.'),
        Q('Crime Prevention and Society', 'Improving street lighting to deter crime is an example of…', ['Social prevention', 'Situational crime prevention', 'Restorative justice', 'Labelling'], 1, 'It increases the risk of being seen.'),
        Q('Crime Prevention and Society', 'What should you do if someone asks for your UPI PIN or OTP over the phone?', ['Share it if they sound official', 'Never share it and report the call', 'Share only the OTP', 'Send money to verify'], 1, 'Banks and officials never ask for PINs or OTPs.'),
      ]),
    art: 'crime',
  },
  {
    ...course('personal-finance-basics', 'Personal Finance Basics', 'Personal Finance', 'Beginner', 10,
      'Build a healthier relationship with saving, spending and planning: budgeting, banking, credit, investing, insurance and taxes.',
      ['personal finance', 'budgeting', 'saving', 'investing', 'credit score'],
      [
        M('Budgeting and Money Habits', 20, 'Tracking money, the 50/30/20 rule and setting financial goals.', `
          Personal finance starts with knowing where your money goes.

          Track first: for a month, record every rupee you earn and spend, using a notebook, spreadsheet or app. UPI transaction histories make this easier. Most people are surprised by small, frequent spending such as food delivery and subscriptions.

          Build a budget, a plan for your money before you spend it:
          - Income: salary, stipend, allowance or business earnings, after tax.
          - Fixed expenses: rent, EMIs, insurance premiums and school or college fees.
          - Variable expenses: groceries, transport, utilities, mobile recharge and entertainment.
          - Savings and investments.

          The 50/30/20 rule is a simple starting point: about 50% of take-home income for needs, 30% for wants and 20% for savings and debt repayment. Adjust it for your situation; students and new earners may need a different split.

          "Pay yourself first": move money into savings as soon as income arrives, for example with an automatic transfer or SIP on payday, rather than saving whatever is left at the end of the month.

          Needs versus wants: a phone may be a need; the latest flagship model is usually a want. Pausing 24 hours before non-essential purchases reduces impulse buying, and comparing prices and avoiding "buy now, pay later" traps protects your budget.

          Set SMART financial goals (specific, measurable, achievable, relevant and time-bound): "Save ₹30,000 for a laptop in 10 months" means saving ₹3,000 a month. Separate short-term goals (a trip), medium-term goals (a vehicle) and long-term goals (a house or retirement).

          Review the budget monthly; it is a living plan, not a punishment.`),
        M('Banking, Saving and Emergency Funds', 20, 'Bank accounts, interest, compounding and building an emergency fund.', `
          Banks keep your money safe and make transactions easy.

          Types of accounts:
          - Savings accounts pay modest interest and give access to UPI, debit cards and net banking. Deposits in Indian banks are insured by DICGC up to ₹5 lakh per depositor per bank.
          - Current accounts are for businesses with frequent transactions.
          - Fixed deposits (FDs) lock money for a set period at a higher fixed rate; recurring deposits (RDs) let you deposit a fixed amount monthly.
          - Small savings schemes such as the Public Provident Fund (PPF), with a 15-year lock-in and tax benefits, and Sukanya Samriddhi Yojana for girls' education.

          Interest and compounding: simple interest is paid only on the original amount, while compound interest is earned on accumulated interest too. Albert Einstein is often (probably wrongly) credited with calling compounding the eighth wonder of the world, but the maths is real: ₹1 lakh growing at 8% a year becomes about ₹2.16 lakh in 10 years and about ₹10 lakh in 30 years. Starting early matters more than starting big. The rule of 72 estimates doubling time: 72 ÷ interest rate, so money at 8% doubles in about 9 years.

          Inflation reduces purchasing power. If prices rise 6% a year and your savings earn 3%, you are losing value in real terms, which is why long-term money should be invested, not just saved.

          An emergency fund covers unexpected events such as job loss, medical bills or urgent repairs, without borrowing. Aim for three to six months of essential expenses, kept in a safe, easily accessible place such as a savings account, sweep FD or liquid fund. Build it before taking investment risks.

          Stay safe: never share OTPs, PINs or passwords, check UPI requests carefully (you never need to enter a PIN to receive money) and enable transaction alerts.`),
        M('Credit, Loans and Credit Scores', 20, 'How borrowing works, EMIs, credit cards and credit scores.', `
          Borrowing lets you buy something now and pay later, but it always costs money in interest.

          Types of credit:
          - Secured loans are backed by collateral, such as home loans and vehicle loans, and have lower interest rates.
          - Unsecured loans, such as personal loans and credit cards, have higher rates because the lender takes more risk.
          - Education loans help fund studies, often with repayment starting after the course.

          EMIs (equated monthly instalments) repay a loan in equal monthly payments covering interest and principal. Early EMIs are mostly interest. Compare loans by the annual percentage rate including fees, not just the EMI; a longer tenure lowers the EMI but increases total interest paid.

          Credit cards are convenient and can build credit history, but they can be expensive:
          - Pay the full statement balance by the due date to pay no interest.
          - Paying only the "minimum amount due" leaves the rest accruing interest at very high rates, often over 36% a year, which can trap people in debt.
          - Keep credit utilisation (balance as a share of the limit) below about 30%.
          - Avoid cash withdrawals on credit cards, which charge interest immediately.

          Credit scores (such as the CIBIL score, ranging from 300 to 900) summarise your credit history. Lenders use them to approve loans and set rates; scores above about 750 are generally considered good. Scores improve with on-time payments, low utilisation, a long credit history and a healthy mix of credit, and fall with late payments, defaults and many loan applications in a short time. You can check your score free once a year.

          Good debt can build assets or income (an education or a reasonable home loan); bad debt finances things that lose value. Borrow only what you can comfortably repay, and keep total EMIs below about 40% of income.`),
        M('Investing Basics', 25, 'Risk and return, asset classes, mutual funds, SIPs and diversification.', `
          Investing puts money to work to grow faster than inflation over the long term. It involves risk, but avoiding it entirely means losing value to inflation.

          Risk and return: higher potential returns come with higher risk and short-term volatility. Time horizon matters: money needed within a year or two should stay safe, while money for goals 10 or more years away can take more risk, because there is time to recover from market falls.

          Asset classes:
          - Fixed income: FDs, bonds, PPF and debt mutual funds offer steady, lower returns.
          - Equity (shares) represents ownership in companies. It is volatile in the short term but historically gives the highest long-term returns. Shares trade on the NSE and BSE, and indices such as the Nifty 50 and Sensex track the market.
          - Gold, through sovereign gold bonds, gold ETFs or physical gold, often holds value in crises.
          - Real estate needs large amounts of money and is less liquid.

          Mutual funds pool money from many investors, managed by professionals and regulated by SEBI. Equity funds invest in shares, debt funds in bonds, and hybrid funds in both. Index funds and ETFs simply track an index at low cost, and low costs (the expense ratio) make a big difference over decades.

          Systematic investment plans (SIPs) invest a fixed amount every month, building discipline and averaging purchase prices over time (rupee cost averaging), so you buy more units when prices are low.

          Diversification spreads money across asset classes, sectors and companies, so one bad investment does not ruin your plan.

          Avoid common mistakes: chasing tips, trying to time the market, panic selling during falls, investing in things you do not understand and "guaranteed high returns" schemes, which are often scams. Check that advisers and platforms are SEBI-registered.`),
        M('Insurance, Taxes and Financial Planning', 20, 'Protecting yourself with insurance, understanding income tax and planning ahead.', `
          Insurance protects you and your family from large financial shocks. It is protection, not an investment.
          - Health insurance covers hospital costs, which can wipe out savings. Buy a family floater or individual policy early, even if your employer provides cover, and check what it covers, the waiting periods and the network hospitals. Government schemes such as Ayushman Bharat cover eligible families.
          - Term life insurance pays a large sum to your dependants if you die during the policy term, at a low premium. A common guideline is cover of about 10–15 times annual income for people with dependants. Mixing insurance with investment (in many endowment plans) usually gives poor returns on both.
          - Motor insurance (third-party cover is legally required), home insurance and personal accident cover protect other risks.

          Income tax: in India, income tax is charged in slabs, with higher rates on higher income. Taxpayers choose each year between the new tax regime (lower rates, few deductions, now the default) and the old regime (higher rates, but deductions such as Section 80C investments up to ₹1.5 lakh in PPF, ELSS funds and provident fund, and 80D for health insurance premiums). PAN is needed for financial transactions, and tax returns are filed online on the income tax portal. Employers deduct tax at source (TDS), shown in Form 16.

          Financial planning brings it together:
          1. Track spending and budget.
          2. Build an emergency fund.
          3. Get adequate health and term insurance.
          4. Clear high-interest debt.
          5. Invest regularly for goals such as education, a home and retirement, using retirement products like EPF and NPS.
          6. Review once a year and after life events such as a new job or marriage.

          Keep important documents organised, add nominees to accounts and investments, and keep learning; financial literacy is one of the most valuable life skills.`),
      ],
      [
        Q('Budgeting and Money Habits', 'In the 50/30/20 rule, what is the 20% for?', ['Wants', 'Needs', 'Savings and debt repayment', 'Taxes'], 2, '20% goes to savings and paying down debt.'),
        Q('Budgeting and Money Habits', 'What does “pay yourself first” mean?', ['Spend on yourself first', 'Move money to savings as soon as income arrives', 'Pay bills last', 'Avoid budgeting'], 1, 'Saving first prevents spending it all.'),
        Q('Banking, Saving and Emergency Funds', 'Using the rule of 72, how long does money take to double at 8% a year?', ['6 years', '9 years', '12 years', '72 years'], 1, '72 ÷ 8 = 9 years.'),
        Q('Banking, Saving and Emergency Funds', 'How large should an emergency fund typically be?', ['One week of expenses', 'Three to six months of essential expenses', 'Ten years of income', 'Nothing if you have a credit card'], 1, 'It should cover essentials during job loss or emergencies.'),
        Q('Credit, Loans and Credit Scores', 'What happens if you pay only the minimum due on a credit card?', ['No interest is charged', 'The remaining balance accrues high interest', 'Your limit doubles', 'Your score improves greatly'], 1, 'Card interest rates are very high on unpaid balances.'),
        Q('Credit, Loans and Credit Scores', 'What range does the CIBIL score use?', ['0–100', '300–900', '1–10', '500–1,000'], 1, 'Scores above about 750 are generally good.'),
        Q('Investing Basics', 'What is a SIP?', ['A type of insurance', 'Investing a fixed amount regularly in a mutual fund', 'A bank loan', 'A tax form'], 1, 'Systematic investment plans build discipline and average costs.'),
        Q('Investing Basics', 'Why diversify investments?', ['To guarantee returns', 'So one bad investment does not ruin your plan', 'To avoid taxes', 'To increase fees'], 1, 'Spreading risk reduces the impact of any single loss.'),
        Q('Insurance, Taxes and Financial Planning', 'Which insurance pays dependants a large sum at low premium if the insured dies during the term?', ['Endowment plan', 'Term life insurance', 'Motor insurance', 'Travel insurance'], 1, 'Term insurance is pure protection at low cost.'),
        Q('Insurance, Taxes and Financial Planning', 'What is the maximum deduction under Section 80C in the old tax regime?', ['₹50,000', '₹1.5 lakh', '₹5 lakh', 'Unlimited'], 1, 'Section 80C allows up to ₹1.5 lakh of eligible investments.'),
      ]),
    art: 'business',
  },
]);
