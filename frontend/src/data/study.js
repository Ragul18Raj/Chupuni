/* Study notes: one per concept in the quiz. The first item in each row must
   match the `tag` used in questions.js. That link is how a missed question
   leads to its note. */

const html = [
  ['Semantics', 'Reach for the element that describes the content — <nav>, <main>, <article>, <button> — before a plain <div>.',
    '<nav>\n  <a href="/home">Home</a>\n</nav>\n<main>...</main>'],
  ['Page structure', '<head> is for the browser (title, meta, links). <body> is for people. The last tag you opened is the first one you close.',
    '<head>\n  <title>My page</title>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>'],
  ['Forms', 'Every input needs a <label for="id">. Use the right type (email, date, number) and required for free validation.',
    '<label for="email">Email</label>\n<input id="email" type="email" required>'],
  ['Images & media', 'Always write alt text that says what the image means. <img> never gets a closing tag.',
    '<img src="logo.png" alt="Chupuni logo">'],
  ['Lists', "<ol> for steps where order matters, <ul> when it doesn't. start and reversed tweak the numbering.",
    '<ol start="3">\n  <li>Plan</li>   <!-- 3. -->\n  <li>Build</li>  <!-- 4. -->\n</ol>'],
  ['Links', 'href is the destination. target="_blank" opens a new tab — add rel="noopener" with it.',
    '<a href="https://example.com"\n   target="_blank" rel="noopener">Open</a>'],
  ['Tables', '<th> for header cells, <td> for data. Use tables for data, never for layout.',
    '<tr><th>Name</th><th>Score</th></tr>\n<tr><td>Asha</td><td>90</td></tr>'],
  ['Entities', 'Write &lt; and &amp; when you want a literal < or & to show up on the page.',
    '<p>5 &lt; 10</p>  <!-- shows: 5 < 10 -->'],
];

const css = [
  ['Box model', 'Content → padding → border → margin. Set box-sizing: border-box so width means what you expect.',
    '* { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; }\n/* still 300px wide */'],
  ['Specificity', 'Inline > id > class / pseudo-class > element. When two rules tie, the later one wins.',
    '#tip  { color: white; }  /* wins */\n.note { color: lime; }'],
  ['Cascade', 'Same specificity? The last rule in the file wins. Order matters.',
    'p { color: white; }\np { color: lime; }  /* wins */'],
  ['Flexbox', 'display: flex on the parent. justify-content = main axis, align-items = cross axis.',
    '.row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}'],
  ['Units', 'rem follows the root font size, em follows the parent, % follows the container, vw/vh follow the screen.',
    'html { font-size: 16px; }\nh1   { font-size: 2rem; }  /* 32px */'],
  ['Positioning', 'absolute looks for the nearest ancestor that has position set. Give the parent position: relative.',
    '.card  { position: relative; }\n.badge { position: absolute; top: 0; right: 0; }'],
  ['Syntax', 'CSS fails silently. A typo in a property name or a missing semicolon just drops that line.',
    '.card {\n  color: lime;   /* works */\n  colour: lime;  /* ignored */\n}'],
  ['Grid', 'grid-template-columns: repeat(3, 1fr) = three equal columns. gap does the spacing for you.',
    '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}'],
  ['Display', 'display: none removes the box. visibility: hidden and opacity: 0 keep the space.',
    '.gone   { display: none; }\n.unseen { visibility: hidden; }  /* leaves a gap */'],
  ['Selectors', 'One colon for states (:hover, :first-child). Two colons for parts (::before, ::placeholder).',
    '.btn:hover   { background: lime; }\n.btn::before { content: "> "; }'],
  ['Responsive', 'max-width = "this size and smaller", min-width = "this size and bigger". Start mobile-first.',
    '.grid { grid-template-columns: 1fr; }\n@media (min-width: 600px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}'],
];

const js = [
  ['Types', 'typeof gives a string. Remember the classic trap: typeof null is "object".',
    'typeof "hi";  // "string"\ntypeof 42;    // "number"\ntypeof null;  // "object"'],
  ['Type coercion', '+ with a string joins text. -, *, / turn strings into numbers. Use === to avoid surprises.',
    '2 + "2";   // "22"\n"5" - 2;   // 3'],
  ['Variables', 'Default to const. Use let only when the value really changes. Skip var.',
    'const name = "Asha";\nlet score = 0;\nscore = 10;   // fine, it is a let'],
  ['Arrays', 'length is the count; the last index is length − 1. map returns a new array.',
    'const nums = [1, 2, 3];\nnums.length;           // 3\nnums.map(n => n * 2);  // [2, 4, 6]'],
  ['Numbers', "Decimals aren't exact in binary. Compare with a small tolerance, or work in whole numbers.",
    '0.1 + 0.2 === 0.3;  // false\nMath.abs(0.1 + 0.2 - 0.3) < 0.0001;  // true'],
  ['DOM', 'querySelector for one element, querySelectorAll for many. Method names are case-sensitive.',
    'const btn = document.querySelector("#save");\nconst all = document.querySelectorAll("li");'],
  ['Events', 'el.addEventListener("click", fn) — pass the function, don\'t call it.',
    'btn.addEventListener("click", save);\n// save() here would run straight away'],
  ['Operators', '= assigns, === compares. x++ adds one.',
    'if (score === 10) win();\nlet x = 5;\nx++;   // x is now 6'],
  ['Objects', 'A missing property is undefined, not an error. Check before you use it.',
    'const user = { name: "Asha" };\nuser.age;            // undefined\nuser.age ?? "none";  // "none"'],
];

const toNotes = (topic, rows) => rows.map(([concept, tip, code]) => ({ topic, concept, tip, code }));

export const NOTES = [...toNotes('html', html), ...toNotes('css', css), ...toNotes('js', js)];

export const tipFor = concept =>
  NOTES.find(n => n.concept === concept)?.tip ?? 'Go back over this one in Study Material.';
