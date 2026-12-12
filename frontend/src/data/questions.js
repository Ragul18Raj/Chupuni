/* =========================================================
   CHUPUNI QUIZ — QUESTION BANK
   Add or edit questions here. Three types:

   1. "mcq"    — plain multiple choice
      { type: "mcq", q, options: [..4], answer: <index>, why }

   2. "output" — show code, ask what it prints / renders
      { type: "output", q, code, options: [..4], answer, why }

   3. "bug"    — learner clicks the broken piece of code
      { type: "bug", q, tokens: [...], answer: <token index>, why }
      Tokens that are only spaces or "\n" are not clickable.

   Every question also has:
      tag  — the concept it tests (used by the Remarks page
             to point out weak spots)
      mono — true if the options should be shown as code
   ========================================================= */

export const QUIZ_BANK = {
  html: [
    { type: "mcq", tag: "Semantics", mono: true,
      q: "Which element is the right choice for a site's main navigation links?",
      options: ["<nav>", "<menu>", "<div class=\"nav\">", "<navigation>"], answer: 0,
      why: "<nav> is the semantic landmark for navigation. <navigation> isn't a real element, and a plain <div> tells screen readers nothing." },

    { type: "mcq", tag: "Page structure", mono: true,
      q: "Which element holds page metadata such as <title> and <meta>?",
      options: ["<body>", "<head>", "<header>", "<meta>"], answer: 1,
      why: "<head> holds information about the page. <header> is a visible banner inside <body> — easy to mix up." },

    { type: "mcq", tag: "Forms", mono: true,
      q: "Which attribute connects <label> to <input id=\"email\">?",
      options: ["name=\"email\"", "for=\"email\"", "id=\"email\"", "label=\"email\""], answer: 1,
      why: "The label's for value must match the input's id. Clicking the label then focuses the input." },

    { type: "mcq", tag: "Images & media",
      q: "What is the alt attribute on <img> actually for?",
      options: ["Styling the image tooltip", "Text read out or shown when the image can't be seen", "Aligning the image", "Making the image load lazily"], answer: 1,
      why: "alt is the text alternative — screen readers announce it, and browsers show it if the image fails to load." },

    { type: "output", tag: "Lists",
      q: "What does this list render?",
      code: "<ol start=\"3\">\n  <li>Plan</li>\n  <li>Build</li>\n</ol>",
      options: ["1. Plan  2. Build", "3. Plan  4. Build", "• Plan  • Build", "3. Plan  3. Build"], answer: 1,
      why: "start sets the first number of an ordered list, and it keeps counting up from there." },

    { type: "mcq", tag: "Forms", mono: true,
      q: "Which input type gives you the browser's built-in date picker?",
      options: ["type=\"calendar\"", "type=\"date\"", "type=\"datetime-picker\"", "type=\"day\""], answer: 1,
      why: "type=\"date\" is the standard one. The others don't exist and fall back to a plain text box." },

    { type: "bug", tag: "Links",
      q: "This link goes nowhere. Click the broken piece.",
      tokens: ["<a ", "herf", "=\"/home\"", ">", "Home", "</a>"], answer: 1,
      why: "It's href (hypertext reference). Browsers silently ignore unknown attributes like herf, so the link just doesn't work." },

    { type: "bug", tag: "Images & media",
      q: "One part of this line shouldn't be there. Click it.",
      tokens: ["<img ", "src=\"logo.png\" ", "alt=\"Chupuni logo\"", ">", "</img>"], answer: 4,
      why: "<img> is a void element — it has no closing tag. </img> is invalid HTML." },

    { type: "mcq", tag: "Tables", mono: true,
      q: "Which element creates a header cell inside a table row?",
      options: ["<th>", "<td>", "<thead>", "<tr>"], answer: 0,
      why: "<th> is a header cell. <thead> only groups the header rows; it isn't a cell itself." },

    { type: "mcq", tag: "Links", mono: true,
      q: "How do you make a link open in a new tab?",
      options: ["target=\"_blank\"", "rel=\"new\"", "open=\"tab\"", "href=\"_blank\""], answer: 0,
      why: "target=\"_blank\" opens a new browsing context. Pair it with rel=\"noopener\" on external links." },

    { type: "mcq", tag: "Semantics", mono: true,
      q: "Which of these is a void element (no closing tag)?",
      options: ["<br>", "<span>", "<section>", "<label>"], answer: 0,
      why: "<br>, <img>, <input>, <meta> and <hr> are void elements. The rest need a closing tag." },

    { type: "output", tag: "Entities",
      q: "What shows up in the browser?",
      code: "<p>5 &lt; 10</p>",
      options: ["5 &lt; 10", "5 < 10", "5 lt 10", "Nothing — it breaks the page"], answer: 1,
      why: "&lt; is the entity for <. You write it that way so the browser doesn't think a tag is starting." },

    { type: "mcq", tag: "Forms",
      q: "Which attribute stops a form from submitting while a field is empty?",
      options: ["required", "validate", "mandatory", "notnull"], answer: 0,
      why: "required turns on the browser's built-in validation for that field." },

    { type: "bug", tag: "Page structure",
      q: "One tag doesn't match its partner. Find it.",
      tokens: ["<section>", "\n", "  ", "<h1>", "Hello", "</h2>", "\n", "</section>"], answer: 5,
      why: "An <h1> must be closed with </h1>. Browsers try to recover, but the page structure ends up wrong." }
  ],

  css: [
    { type: "mcq", tag: "Box model",
      q: "With box-sizing: border-box, an element's width includes…",
      options: ["Content only", "Content + padding", "Content + padding + border", "Content + padding + border + margin"], answer: 2,
      why: "border-box folds padding and border into the width. Margin is always outside the box." },

    { type: "mcq", tag: "Specificity", mono: true,
      q: "Which selector has the highest specificity?",
      options: ["#nav a", ".nav a", "nav a", "a:hover"], answer: 0,
      why: "An id beats any number of classes or pseudo-classes. #nav a scores (1,0,1); a:hover only (0,1,1)." },

    { type: "output", tag: "Cascade",
      q: "What colour is the paragraph?",
      code: "p { color: white; }\np { color: lime; }",
      options: ["white", "lime", "black (browser default)", "a mix of both"], answer: 1,
      why: "Same specificity, so the rule that comes last wins. That's the cascade." },

    { type: "mcq", tag: "Flexbox", mono: true,
      q: "Which property spaces flex items along the main axis?",
      options: ["align-items", "justify-content", "align-content", "flex-direction"], answer: 1,
      why: "justify-content works on the main axis; align-items works on the cross axis." },

    { type: "mcq", tag: "Units",
      q: "1rem is relative to…",
      options: ["the parent's font-size", "the root <html> font-size", "the viewport width", "the element's own font-size"], answer: 1,
      why: "rem = root em. em is the one that follows the parent / own font size." },

    { type: "mcq", tag: "Positioning", mono: false,
      q: "An element with position: absolute is placed relative to…",
      options: ["the viewport, always", "its nearest positioned ancestor", "its parent, always", "the <body>, always"], answer: 1,
      why: "It looks up the tree for the first ancestor that isn't position: static. If none, it uses the initial containing block." },

    { type: "bug", tag: "Syntax",
      q: "The text isn't turning lime. Click the culprit.",
      tokens: [".card", " {", "\n", "  ", "colour", ": ", "lime", ";", "\n", "  ", "padding", ": ", "1rem", ";", "\n", "}"], answer: 4,
      why: "CSS uses American spelling: color. An unknown property is dropped without any error." },

    { type: "bug", tag: "Flexbox",
      q: "The items still stack. What's wrong?",
      tokens: [".row", " { ", "display", ": ", "flexbox", "; ", "gap", ": ", "1rem", "; }"], answer: 4,
      why: "The value is display: flex. flexbox is an invalid value, so the declaration is ignored." },

    { type: "mcq", tag: "Grid", mono: false,
      q: "What does grid-template-columns: repeat(3, 1fr) give you?",
      options: ["3 rows of equal height", "3 equal-width columns", "1 column, 3 fractions wide", "3 columns, 1px each"], answer: 1,
      why: "fr shares out the free space, so three 1fr tracks are three equal columns." },

    { type: "output", tag: "Specificity",
      q: "What colour is “Hi”?",
      code: "<p class=\"note\" id=\"tip\">Hi</p>\n\n#tip  { color: white; }\n.note { color: lime; }",
      options: ["lime", "white", "black", "depends on which rule is last"], answer: 1,
      why: "The id selector wins over the class, no matter the order." },

    { type: "mcq", tag: "Display", mono: true,
      q: "Which one hides an element AND removes the space it took up?",
      options: ["visibility: hidden", "opacity: 0", "display: none", "z-index: -1"], answer: 2,
      why: "display: none takes it out of the layout. visibility and opacity hide it but keep the gap." },

    { type: "mcq", tag: "Selectors", mono: true,
      q: "Which selects only the first <li> in a list?",
      options: ["li:first-child", "li::first", "li:first", "li:nth(1)"], answer: 0,
      why: ":first-child is the pseudo-class. (:nth-child(1) would also work — :nth(1) doesn't exist.)" },

    { type: "mcq", tag: "Responsive", mono: true,
      q: "Which media query targets screens 600px wide or narrower?",
      options: ["@media (max-width: 600px)", "@media (min-width: 600px)", "@media screen < 600px", "@media (width: 600px-)"], answer: 0,
      why: "max-width means 'up to'. min-width means 'from this size up'." },

    { type: "bug", tag: "Selectors",
      q: "The hover never fires. Click the mistake.",
      tokens: [".btn", "::hover", " { ", "background", ": ", "lime", "; }"], answer: 1,
      why: ":hover is a pseudo-class, so it takes one colon. Two colons are for pseudo-elements like ::before." }
  ],

  js: [
    { type: "output", tag: "Types",
      q: "What gets logged?",
      code: "console.log(typeof null);",
      options: ["\"null\"", "\"object\"", "\"undefined\"", "\"number\""], answer: 1,
      why: "A famous old bug in JavaScript that can never be fixed: typeof null is \"object\"." },

    { type: "output", tag: "Type coercion",
      q: "What gets logged?",
      code: "console.log(2 + \"2\");",
      options: ["4", "\"22\"", "NaN", "Error"], answer: 1,
      why: "If either side of + is a string, JavaScript joins them as strings." },

    { type: "output", tag: "Type coercion",
      q: "And this one?",
      code: "console.log(\"5\" - 2);",
      options: ["3", "\"52\"", "NaN", "\"3\""], answer: 0,
      why: "- only works on numbers, so \"5\" is turned into 5 first. Only + has the string-joining behaviour." },

    { type: "mcq", tag: "Variables", mono: true,
      q: "Which keyword declares a variable that can't be reassigned?",
      options: ["let", "var", "const", "static"], answer: 2,
      why: "const blocks reassignment. (An object stored in a const can still have its properties changed.)" },

    { type: "output", tag: "Arrays",
      q: "What gets logged?",
      code: "let a = [1, 2, 3];\nconsole.log(a.length);",
      options: ["2", "3", "4", "undefined"], answer: 1,
      why: "length counts the items: 3. The last index is 2 — that's the one people mix up." },

    { type: "output", tag: "Numbers",
      q: "True or false?",
      code: "console.log(0.1 + 0.2 === 0.3);",
      options: ["true", "false", "undefined", "TypeError"], answer: 1,
      why: "Floating-point maths: 0.1 + 0.2 is 0.30000000000000004. Compare with a small tolerance instead." },

    { type: "mcq", tag: "DOM", mono: true,
      q: "Which method returns the first element that matches a CSS selector?",
      options: ["document.getElementsByClassName()", "document.querySelector()", "document.querySelectorAll()", "document.getElement()"], answer: 1,
      why: "querySelector gives one element (or null). querySelectorAll gives a list of all matches." },

    { type: "mcq", tag: "Events", mono: true,
      q: "Which line correctly adds a click handler?",
      options: ["btn.onClick(fn)", "btn.addEventListener(\"click\", fn)", "btn.on(\"click\", fn)", "btn.click = fn()"], answer: 1,
      why: "addEventListener is the standard way. Note: pass fn, not fn() — that would call it straight away." },

    { type: "output", tag: "Arrays",
      q: "What gets logged?",
      code: "const nums = [1, 2, 3].map(n => n * 2);\nconsole.log(nums);",
      options: ["[1, 2, 3]", "[2, 4, 6]", "6", "[1, 4, 9]"], answer: 1,
      why: "map builds a new array from what the function returns for each item." },

    { type: "bug", tag: "Operators",
      q: "This always runs win(), even when the score is 3. Click the bug.",
      tokens: ["if", " (", "score", " ", "=", " ", "10", ") {", "\n", "  ", "win", "();", "\n", "}"], answer: 4,
      why: "A single = assigns 10 to score (which is truthy). Compare with === instead." },

    { type: "bug", tag: "DOM",
      q: "This throws “is not a function”. Click the reason.",
      tokens: ["document", ".", "getElementByID", "(", "\"app\"", ");"], answer: 2,
      why: "It's getElementById — lowercase d. JavaScript is case-sensitive." },

    { type: "output", tag: "Operators",
      q: "What gets logged?",
      code: "let x = 5;\nx++;\nconsole.log(x);",
      options: ["5", "6", "\"5++\"", "undefined"], answer: 1,
      why: "x++ adds 1 to x. By the time we log it, x is 6." },

    { type: "mcq", tag: "Operators", mono: true,
      q: "What does === check that == doesn't?",
      options: ["Only the value", "The value and the type", "Only the reference", "Nothing — they're the same"], answer: 1,
      why: "=== is strict: no type conversion. 5 == \"5\" is true, 5 === \"5\" is false." },

    { type: "output", tag: "Objects",
      q: "What gets logged?",
      code: "const user = { name: \"Asha\" };\nconsole.log(user.age);",
      options: ["null", "undefined", "ReferenceError", "\"\""], answer: 1,
      why: "Reading a property that doesn't exist gives undefined. Only an undeclared variable throws ReferenceError." }
  ]
};
