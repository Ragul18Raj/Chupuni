/* ==========================================================
   Study materials for every planet.
   notes  -> HTML strings (trusted, written here)
   cards  -> [front, back] shown as plain text
   links  -> [title, url, description]
   lab    -> interactive playground config
   ========================================================== */
window.STUDY_DATA = {

  html: {
    notes: [
      { h: 'Core building blocks', items: [
        'An <b>element</b> = opening tag + content + closing tag: <code>&lt;p&gt;Hello&lt;/p&gt;</code>.',
        '<b>Attributes</b> live in the opening tag and add information: <code>&lt;a href="page.html"&gt;</code>.',
        '<b>Void elements</b> have no closing tag: <code>&lt;br&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;input&gt;</code>.',
        'Nest properly: close the <i>inner</i> element before the <i>outer</i> one.' ] },
      { h: 'Text & lists', items: [
        'Use one <code>&lt;h1&gt;</code> per page, then <code>&lt;h2&gt;</code>–<code>&lt;h6&gt;</code> in order.',
        '<code>&lt;strong&gt;</code> = important, <code>&lt;em&gt;</code> = emphasis (not just bold/italic).',
        '<code>&lt;ul&gt;</code> bulleted list, <code>&lt;ol&gt;</code> numbered list, each item is an <code>&lt;li&gt;</code>.' ] },
      { h: 'Forms', items: [
        '<code>&lt;label for="id"&gt;</code> pairs with <code>&lt;input id="id"&gt;</code> so clicking the label focuses the field.',
        'Input types: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>checkbox</code>, <code>radio</code>, <code>date</code>.',
        'Also: <code>&lt;select&gt;</code>, <code>&lt;textarea&gt;</code>, and <code>&lt;button type="submit"&gt;</code>.' ] },
      { h: 'Good habits', items: [
        'Prefer semantic tags (<code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code>) over endless <code>&lt;div&gt;</code>s.',
        'Always give images an <code>alt</code> description.',
        'Validate your page with the W3C validator to catch typos.' ] }
    ],
    cards: [
      ['What does HTML stand for?', 'HyperText Markup Language'],
      ['Which tag makes the biggest heading?', '<h1>'],
      ['Which tag creates a hyperlink?', '<a href="url">text</a>'],
      ['Difference between <ul> and <ol>?', 'ul = bulleted list, ol = numbered list'],
      ['What is an attribute?', 'Extra info in the opening tag, like href, src or alt'],
      ['Which tag makes a line break?', '<br> (a void element)'],
      ['What does <!DOCTYPE html> do?', 'Tells the browser to use modern HTML5 rules'],
      ['Why use <label>?', 'It names a form field; clicking it focuses the input, and it helps screen readers']
    ],
    links: [
      ['MDN: Learn HTML', 'https://developer.mozilla.org/en-US/docs/Learn/HTML', 'The gold-standard free course'],
      ['web.dev Learn HTML', 'https://web.dev/learn/html', 'Short modern lessons by Google'],
      ['W3Schools HTML', 'https://www.w3schools.com/html/', 'Quick examples you can try'],
      ['HTML Reference', 'https://htmlreference.io/', 'Every tag explained in one place']
    ],
    lab: { type: 'web', challenge: 'Add a link to your favourite site and an image with alt text.',
      starter: `<h1>Hello, universe!</h1>
<p>Edit me — the preview updates live.</p>

<ul>
  <li>Try adding a link</li>
  <li>Or an image</li>
</ul>` }
  },

  css: {
    notes: [
      { h: 'Selectors', items: [
        'Element <code>p</code>, class <code>.card</code>, id <code>#hero</code>, group <code>h1, h2</code>.',
        'Descendant <code>nav a</code>, child <code>ul &gt; li</code>, pseudo-class <code>a:hover</code>, <code>li:nth-child(2)</code>.',
        'Specificity: inline style &gt; <b>#id</b> &gt; <b>.class</b> &gt; <b>element</b>.' ] },
      { h: 'Box model & positioning', items: [
        'Every element is a box: content → padding → border → margin.',
        '<code>box-sizing: border-box</code> keeps padding and border inside the width you set.',
        '<code>position</code>: static, relative, absolute (to nearest positioned parent), fixed (to the screen), sticky.' ] },
      { h: 'Flexbox & Grid', items: [
        'Flex is for <b>one</b> dimension: <code>display:flex; justify-content; align-items; gap; flex-wrap</code>.',
        'Grid is for <b>two</b> dimensions: <code>grid-template-columns: repeat(3, 1fr)</code>.',
        '<code>1fr</code> means "one share of the free space".' ] },
      { h: 'Colour, type & motion', items: [
        'Colours: <code>#ff6a3d</code>, <code>rgb(255 106 61)</code>, <code>hsl(14 100% 62%)</code>.',
        'Use <code>rem</code> for font sizes so everything scales with the user\'s settings.',
        '<code>transition: all .3s</code> for smooth hovers; <code>@keyframes</code> for full animations.',
        '<code>@media (max-width: 600px) { … }</code> adapts the layout to small screens.' ] }
    ],
    cards: [
      ['Which property changes text colour?', 'color'],
      ['What does box-sizing: border-box do?', 'Includes padding and border in the element\'s width/height'],
      ['Which property aligns flex items on the main axis?', 'justify-content'],
      ['What does 1fr mean in CSS Grid?', 'One fraction of the available space'],
      ['Which pseudo-class styles an element on mouse-over?', ':hover'],
      ['What is specificity?', 'The rules that decide which CSS wins: inline > id > class > element'],
      ['Which unit is relative to the root font size?', 'rem'],
      ['What does position: absolute do?', 'Places the element relative to its nearest positioned ancestor and removes it from normal flow']
    ],
    links: [
      ['MDN: Learn CSS', 'https://developer.mozilla.org/en-US/docs/Learn/CSS', 'Complete, free and accurate'],
      ['Flexbox Froggy', 'https://flexboxfroggy.com/', 'Learn flexbox by guiding a frog'],
      ['CSS Grid Garden', 'https://cssgridgarden.com/', 'Water your carrots with grid'],
      ['CSS-Tricks Flexbox Guide', 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', 'The famous cheat sheet']
    ],
    lab: { type: 'web', challenge: 'Make the box turn pink and grow when you hover over it.',
      starter: `<style>
  .box {
    width: 120px; height: 120px;
    background: #3d8bff;
    border-radius: 18px;
    display: grid; place-items: center;
    color: white; font-weight: bold;
    transition: all .3s;
  }
  /* try: .box:hover { ... } */
</style>

<div class="box">Hover me</div>` }
  },

  js: {
    notes: [
      { h: 'Basics', items: [
        '<code>let</code> can change, <code>const</code> cannot be reassigned. Avoid <code>var</code>.',
        'Types: string, number, boolean, null, undefined, object, array.',
        'Template literals: <code>`Hi ${name}!`</code>. Use <code>===</code> (strict equality), not <code>==</code>.' ] },
      { h: 'Control flow & arrays', items: [
        '<code>if / else</code>, <code>switch</code>, <code>for</code>, <code>while</code>, <code>for…of</code>.',
        '<code>arr.map(fn)</code> transforms, <code>arr.filter(fn)</code> keeps matches, <code>arr.reduce(fn, start)</code> combines.',
        '<code>arr.push()</code> adds to the end, <code>arr.length</code> counts items.' ] },
      { h: 'Functions & objects', items: [
        'Arrow function: <code>const add = (a, b) =&gt; a + b;</code>',
        'Object: <code>{ name: "Ada", age: 36 }</code> — read with <code>obj.name</code>.',
        'Destructuring: <code>const { name } = obj;</code> Spread: <code>[...a, ...b]</code>.' ] },
      { h: 'In the browser', items: [
        'Find elements with <code>document.querySelector("#id")</code>.',
        'React to the user with <code>el.addEventListener("click", fn)</code>.',
        'Save data with <code>localStorage.setItem(key, value)</code>; wait with <code>setTimeout(fn, ms)</code>.',
        'Load data from the internet with <code>fetch(url).then(r =&gt; r.json())</code>.' ] }
    ],
    cards: [
      ['Difference between let and const?', 'let can be reassigned; const cannot'],
      ['What does === check?', 'Equal value AND equal type (strict equality)'],
      ['What does map() do?', 'Returns a new array by transforming every element'],
      ['What is an arrow function?', 'Short function syntax: (a, b) => a + b'],
      ['What does typeof null return?', '"object" — a famous JavaScript quirk'],
      ['How do you select an element by CSS selector?', 'document.querySelector("selector")'],
      ['What is a callback?', 'A function passed into another function to be run later'],
      ['What is JSON?', 'A text format for data. JSON.stringify() writes it, JSON.parse() reads it']
    ],
    links: [
      ['javascript.info', 'https://javascript.info/', 'The modern JavaScript tutorial'],
      ['MDN: Learn JavaScript', 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript', 'Step-by-step from zero'],
      ['Eloquent JavaScript', 'https://eloquentjavascript.net/', 'Free book with exercises'],
      ['freeCodeCamp', 'https://www.freecodecamp.org/learn', 'Project-based practice with certificates']
    ],
    lab: { type: 'web', challenge: 'Make the button count up by 5 instead of 1, then turn the number red when it passes 20.',
      starter: `<button id="btn">Clicked: 0</button>
<p id="msg">Click the button!</p>

<script>
  let count = 0;
  const btn = document.getElementById("btn");
  btn.addEventListener("click", () => {
    count++;
    btn.textContent = "Clicked: " + count;
  });
<\/script>` }
  },

  math: {
    notes: [
      { h: 'Algebra', items: [
        'Order of operations — <b>BODMAS</b>: Brackets, Orders, Division, Multiplication, Addition, Subtraction.',
        'Solve equations by <b>balancing</b>: do the same thing to both sides.',
        'Quadratic formula: <code>x = (−b ± √(b² − 4ac)) / 2a</code>.',
        'The <b>discriminant</b> <code>b² − 4ac</code> tells you the roots: &gt;0 two, =0 one, &lt;0 none.' ] },
      { h: 'Geometry', items: [
        'Circle: area <code>πr²</code>, circumference <code>2πr</code>.',
        'Triangle area: <code>½ × base × height</code>. Angles add up to <b>180°</b>.',
        'Right triangle: <code>a² + b² = c²</code>.' ] },
      { h: 'Statistics & probability', items: [
        '<b>Mean</b> = average, <b>median</b> = middle value, <b>mode</b> = most common, <b>range</b> = max − min.',
        '<code>P(event) = favourable ÷ total</code>.',
        'Independent events: multiply — <code>P(A and B) = P(A) × P(B)</code>.' ] },
      { h: 'Powers & roots', items: [
        '<code>aᵐ × aⁿ = aᵐ⁺ⁿ</code> and <code>(aᵐ)ⁿ = aᵐⁿ</code>.',
        '<code>a⁰ = 1</code> and <code>a⁻ⁿ = 1 / aⁿ</code>.',
        'A square root undoes a square: <code>√(x²) = |x|</code>.' ] }
    ],
    cards: [
      ['Quadratic formula?', 'x = (−b ± √(b² − 4ac)) / 2a'],
      ['Area of a circle?', 'π × r²'],
      ['Sum of angles in a triangle?', '180°'],
      ['Mean vs median?', 'Mean = the average. Median = the middle value when sorted'],
      ['What is a⁰ equal to?', '1 (for any a ≠ 0)'],
      ['What does BODMAS stand for?', 'Brackets, Orders, Division, Multiplication, Addition, Subtraction'],
      ['P(A and B) for independent events?', 'P(A) × P(B)'],
      ['What does the discriminant tell you?', 'How many real roots a quadratic has (b² − 4ac)']
    ],
    links: [
      ['Khan Academy Math', 'https://www.khanacademy.org/math', 'Free lessons and practice for every level'],
      ['Desmos Graphing Calculator', 'https://www.desmos.com/calculator', 'Beautiful, instant graphs'],
      ['3Blue1Brown', 'https://www.youtube.com/@3blue1brown', 'Visual intuition for deep maths'],
      ['Brilliant', 'https://brilliant.org/', 'Interactive problem solving']
    ],
    lab: { type: 'math' }
  },

  sci: {
    notes: [
      { h: 'Physics', items: [
        'Newton: 1) objects keep their motion unless a force acts, 2) <code>F = m × a</code>, 3) every action has an equal and opposite reaction.',
        'Speed = distance ÷ time. Kinetic energy <code>KE = ½mv²</code>, potential energy <code>PE = mgh</code>.',
        'On Earth gravity gives acceleration <code>g ≈ 9.8 m/s²</code>.' ] },
      { h: 'Chemistry', items: [
        'Atoms make elements; the periodic table orders them by number of protons.',
        '<b>Ionic</b> bonds transfer electrons, <b>covalent</b> bonds share them.',
        'pH runs 0–14: below 7 acidic, 7 neutral, above 7 basic. States of matter: solid, liquid, gas, plasma.' ] },
      { h: 'Biology', items: [
        'Cell → tissue → organ → organism. DNA holds the instructions; genes make proteins.',
        'Photosynthesis: <code>CO₂ + H₂O + light → glucose + O₂</code>.',
        'Respiration: <code>glucose + O₂ → CO₂ + H₂O + energy</code> (in the mitochondria).' ] },
      { h: 'The scientific method', items: [
        'Question → hypothesis → experiment → observe → conclude → share.',
        '<b>Independent</b> variable: what you change. <b>Dependent</b>: what you measure. <b>Control</b>: what stays the same.',
        'A good experiment changes one thing at a time and is repeatable.' ] }
    ],
    cards: [
      ['Newton\'s second law?', 'F = m × a'],
      ['Formula for kinetic energy?', 'KE = ½ m v²'],
      ['Ionic vs covalent bond?', 'Ionic transfers electrons; covalent shares them'],
      ['pH of a neutral solution?', '7'],
      ['Which molecule carries genetic information?', 'DNA'],
      ['Powerhouse of the cell?', 'The mitochondria'],
      ['Speed of light?', 'About 3 × 10⁸ metres per second'],
      ['What is the independent variable?', 'The thing you deliberately change in an experiment']
    ],
    links: [
      ['PhET Simulations', 'https://phet.colorado.edu/', 'Play with physics, chemistry and biology'],
      ['Khan Academy Science', 'https://www.khanacademy.org/science', 'Videos and exercises'],
      ['NASA Learning Resources', 'https://www.nasa.gov/learning-resources/', 'Space science for students'],
      ['MIT OpenCourseWare', 'https://ocw.mit.edu/', 'Free university course materials']
    ],
    lab: { type: 'sci' }
  }
};
