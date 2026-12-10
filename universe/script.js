/* ==========================================================
   CHUPUNI — The Learning Universe
   Pure JavaScript + Canvas. No libraries.
   ========================================================== */
(() => {
'use strict';

/* ---------------------------------------------------------
   Small helpers
--------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const rand = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const hexA = (h, a) => { const [r, g, b] = hexRgb(h); return `rgba(${r},${g},${b},${a})`; };
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------
   The curriculum: 5 planets x 3 moons (lessons)
--------------------------------------------------------- */
const PLANETS = [
  {
    id: 'html', tag: 'HTML', name: 'Hypertia', blurb: 'Build the skeleton of the web',
    color: '#ff6a3d', glow: '#ff6a3d', pal: ['#2a0703', '#8f1d0c', '#e44d26', '#f79a3d', '#ffe0a3'],
    mode: 'swirl', k: 1.0, speed: 0.17, spin: 0.035, ring: false,
    lessons: [
      { title: 'Skeleton of a Page',
        body: `<p>Every web page starts with a skeleton. <code>&lt;html&gt;</code> wraps everything, <code>&lt;head&gt;</code> holds hidden info like the title, and <code>&lt;body&gt;</code> holds everything people actually see.</p><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;&lt;title&gt;Hello&lt;/title&gt;&lt;/head&gt;
  &lt;body&gt;&lt;h1&gt;Hi, universe!&lt;/h1&gt;&lt;/body&gt;
&lt;/html&gt;</pre>`,
        quiz: { q: 'Which tag holds the content people can see on the page?', o: ['<head>', '<body>', '<meta>', '<title>'], a: 1 } },
      { title: 'Headings, Links & Images',
        body: `<p>Headings go from <code>&lt;h1&gt;</code> (biggest) to <code>&lt;h6&gt;</code>. Links use <code>&lt;a href&gt;</code>, and images use <code>&lt;img src alt&gt;</code>.</p><pre>&lt;a href="https://example.com"&gt;Visit&lt;/a&gt;
&lt;img src="cat.png" alt="A sleepy cat"&gt;</pre><p>The <code>alt</code> text is read aloud by screen readers and shown if the image fails to load.</p>`,
        quiz: { q: 'Which attribute describes an image for screen readers?', o: ['href', 'src', 'alt', 'title'], a: 2 } },
      { title: 'Semantic Tags',
        body: `<p>Semantic tags describe <i>meaning</i>, not looks: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>.</p><p>They help search engines and assistive technology understand your page.</p>`,
        quiz: { q: 'Which tag is best for a block of main navigation links?', o: ['<nav>', '<div>', '<span>', '<links>'], a: 0 } }
    ]
  },
  {
    id: 'css', tag: 'CSS', name: 'Stylon', blurb: 'Paint the web with color and motion',
    color: '#3d8bff', glow: '#4aa3ff', pal: ['#020b33', '#0b3a9c', '#2a7fff', '#8ad8ff', '#ffffff'],
    mode: 'swirl', k: 1.15, speed: 0.125, spin: 0.05, ring: false,
    lessons: [
      { title: 'Selectors',
        body: `<p>A selector picks which elements to style. Specificity: <b>#id</b> beats <b>.class</b> beats <b>element</b>.</p><pre>p       { color: tomato; }   /* element */
.card   { padding: 1rem; }   /* class   */
#hero   { font-size: 3rem; } /* id      */</pre>`,
        quiz: { q: 'Which selector targets elements with class="card"?', o: ['card', '#card', '.card', '*card'], a: 2 } },
      { title: 'The Box Model',
        body: `<p>Every element is a box: <b>content</b> → <b>padding</b> → <b>border</b> → <b>margin</b>. Padding is space <i>inside</i> the border; margin is space <i>outside</i> it.</p><pre>* { box-sizing: border-box; }</pre><p>With <code>border-box</code>, padding and border are included in the width you set.</p>`,
        quiz: { q: 'Which part of the box model is the space OUTSIDE the border?', o: ['padding', 'margin', 'content', 'outline'], a: 1 } },
      { title: 'Flexbox Magic',
        body: `<p>Flexbox lines items up in a row or column.</p><pre>.row {
  display: flex;
  justify-content: center; /* main axis  */
  align-items: center;     /* cross axis */
  gap: 12px;
}</pre>`,
        quiz: { q: 'Which property aligns flex items along the MAIN axis?', o: ['align-items', 'justify-content', 'flex-wrap', 'order'], a: 1 } }
    ]
  },
  {
    id: 'js', tag: 'JavaScript', name: 'Scriptus', blurb: 'Give your pages a brain',
    color: '#ffd23d', glow: '#ffc933', pal: ['#3d2200', '#a8650a', '#f7df1e', '#fff3a8', '#c57a12'],
    mode: 'bands', k: 1.6, speed: 0.09, spin: 0.06, ring: true,
    lessons: [
      { title: 'Variables & Types',
        body: `<p>Variables store values. Use <code>const</code> for values that never change and <code>let</code> for ones that do.</p><pre>const name = "Ada";   // string
let score = 10;       // number
let ready = true;     // boolean</pre>`,
        quiz: { q: 'Which keyword declares a value that can NOT be reassigned?', o: ['let', 'var', 'const', 'set'], a: 2 } },
      { title: 'Functions & Events',
        body: `<p>A function is a reusable recipe. Events let your code react to the user.</p><pre>const greet = n =&gt; "Hi " + n;

button.addEventListener("click", () =&gt; {
  alert(greet("world"));
});</pre>`,
        quiz: { q: 'Which method makes code run when a button is clicked?', o: ['onlisten()', 'addEventListener()', 'attachClick()', 'hear()'], a: 1 } },
      { title: 'Talking to the DOM',
        body: `<p>The DOM is the live tree of your page. JavaScript can find and change any part of it.</p><pre>const h = document.querySelector("h1");
h.textContent = "Changed!";
h.classList.add("glow");</pre>`,
        quiz: { q: 'Which method returns the FIRST element matching a CSS selector?', o: ['getAll()', 'querySelector()', 'findNode()', 'selectOne()'], a: 1 } }
    ]
  },
  {
    id: 'math', tag: 'Math', name: 'Numeron', blurb: 'Where numbers become superpowers',
    color: '#b36bff', glow: '#b86bff', pal: ['#14052e', '#4c1d95', '#a855f7', '#f0b4ff', '#6d28d9'],
    mode: 'land', k: 1.0, speed: 0.105, spin: 0.045, ring: false,
    lessons: [
      { title: 'Solving for x',
        body: `<p>Algebra means keeping an equation balanced: whatever you do to one side, do to the other.</p><pre>2x + 6 = 14
2x     = 8     (subtract 6)
x      = 4     (divide by 2)</pre>`,
        quiz: { q: 'If 3x − 5 = 10, what is x?', o: ['3', '5', '10', '15'], a: 1 } },
      { title: 'Pythagoras',
        body: `<p>In any right-angled triangle, the square of the longest side (hypotenuse) equals the sum of the squares of the other two.</p><pre>a² + b² = c²
3² + 4² = 9 + 16 = 25  →  c = 5</pre>`,
        quiz: { q: 'A right triangle has legs 6 and 8. How long is the hypotenuse?', o: ['10', '12', '14', '100'], a: 0 } },
      { title: 'Probability',
        body: `<p>Probability measures how likely something is, from 0 (impossible) to 1 (certain).</p><pre>P = favourable outcomes / total outcomes</pre><p>A fair coin: P(heads) = 1/2.</p>`,
        quiz: { q: 'What is the probability of rolling an even number on a fair die?', o: ['1/6', '1/3', '1/2', '2/3'], a: 2 } }
    ]
  },
  {
    id: 'sci', tag: 'Science', name: 'Biosphera', blurb: 'Decode how the universe works',
    color: '#3ddc84', glow: '#4be3a0', pal: ['#03233a', '#0a5aa8', '#1f86dc', '#e6d89a', '#3f9b3f', '#1d6a2e'],
    mode: 'land', k: 1.2, speed: 0.075, spin: 0.055, ring: false,
    lessons: [
      { title: 'Gravity',
        body: `<p>Every object with mass pulls on every other object. Newton showed the pull grows with mass and fades with distance.</p><pre>F = G · m₁ · m₂ / r²</pre><p>Double the distance and the force drops to a quarter!</p>`,
        quiz: { q: 'Gravity between two objects gets weaker when…', o: ['they get closer', 'they get farther apart', 'they spin faster', 'they get hotter'], a: 1 } },
      { title: 'Atoms',
        body: `<p>Atoms have a nucleus of <b>protons</b> (positive) and <b>neutrons</b> (neutral), with <b>electrons</b> (negative) buzzing around it.</p><p>The number of protons decides which element an atom is.</p>`,
        quiz: { q: 'Which particle carries a NEGATIVE charge?', o: ['proton', 'neutron', 'electron', 'nucleus'], a: 2 } },
      { title: 'Photosynthesis',
        body: `<p>Plants turn light into food:</p><pre>6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂</pre><p>They take in carbon dioxide and water, and give out sugar and oxygen.</p>`,
        quiz: { q: 'Which gas do plants release during photosynthesis?', o: ['carbon dioxide', 'nitrogen', 'oxygen', 'hydrogen'], a: 2 } }
    ]
  }
];

const LEVELS = ['Stargazer', 'Space Cadet', 'Navigator', 'Pilot', 'Commander', 'Captain', 'Cosmic Master'];
const XP_PER_LEVEL = 80;
const ORBIT_SPEED = 0.1;      // ONE shared angular speed: every planet keeps its spacing, so they can never collide
const TOTAL_LESSONS = PLANETS.reduce((n, p) => n + p.lessons.length, 0);

/* ---------------------------------------------------------
   Saved progress
--------------------------------------------------------- */
const SAVE_KEY = 'chupuni.universe.v1';
let save = { xp: 0, done: {}, cards: {}, labs: {} };
try {
  const s = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (s && typeof s === 'object') save = { xp: +s.xp || 0, done: s.done || {}, cards: s.cards || {}, labs: s.labs || {} };
} catch (e) { /* private mode etc. */ }
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} };
const isDone = (pid, i) => !!(save.done[pid] && save.done[pid][i]);
const planetDone = p => p.lessons.every((_, i) => isDone(p.id, i));
const planetCount = p => p.lessons.filter((_, i) => isDone(p.id, i)).length;
const totalDone = () => PLANETS.reduce((n, p) => n + planetCount(p), 0);

/* ---------------------------------------------------------
   Canvas + state
--------------------------------------------------------- */
const canvas = $('#universe');
const ctx = canvas.getContext('2d');
let W = 0, H = 0, DPR = 1, CX = 0, CY = 0, U = 0;
const TILT = -0.18;           // tilt of the orbital plane
const MTILT = -0.22;          // tilt of the moon orbits

const S = {
  entered: false, introP: 0,
  warp: 0, warpTarget: 0,
  focusIdx: -1, focusTarget: 0, focusP: 0,
  panelOpen: false, panelP: 0, lesson: -1,
  orbitScale: 1, orbitAngle: 0, slow: 0, moonAng: 0,
  hover: null, lastInput: 0, tipIdx: 0
};
const mouse = { x: -9999, y: -9999, sx: 0, sy: 0, inside: false, down: false, ui: false, moved: 0, vx: 0, vy: 0, touch: false };
let time = 0;

/* geometry that depends on the window size, refreshed every frame */
const G = { rxMax: 0, base: 0, fcx: 0, fcy: 0, fr: 0, wide: true, sunR: 0 };

/* ---------------------------------------------------------
   Procedural noise (used for planet textures + nebula)
--------------------------------------------------------- */
function hash(x, y, s) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 982451653);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function vnoise(x, y, P, s) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % P) + P) % P, x1 = (x0 + 1) % P;
  const a = hash(x0, yi, s), b = hash(x1, yi, s), c = hash(x0, yi + 1, s), d = hash(x1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, P, s, oct) {
  let sum = 0, amp = 0.5, f = 1, tot = 0;
  for (let o = 0; o < oct; o++) {
    sum += amp * vnoise(x * f, y * f, P * f, s + o * 17);
    tot += amp; amp *= 0.5; f *= 2;
  }
  return sum / tot;
}
function rampFn(pal) {
  const c = pal.map(hexRgb);
  return t => {
    t = clamp(t, 0, 0.9999);
    const f = t * (c.length - 1), i = f | 0, u = f - i, a = c[i], b = c[i + 1];
    return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  };
}
/* Equirectangular planet texture that tiles horizontally so it can spin */
function makeTexture(pal, mode, seed, w, h) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  const img = g.createImageData(w, h), d = img.data, ramp = rampFn(pal), P = 6;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w; let t;
      if (mode === 'land') {
        t = (fbm(u * P, v * 3, P, seed, 5) - 0.5) * 1.9 + 0.5;
      } else if (mode === 'bands') {
        const wv = fbm(u * P, v * 5, P, seed, 4);
        t = (0.5 + 0.5 * Math.sin(v * TAU * 5 + wv * 6)) * 0.75 + wv * 0.25;
      } else {
        const q = fbm(u * P, v * 3, P, seed, 4);
        t = (fbm(u * P + q * 3, v * 3 + q * 2, P, seed + 9, 4) - 0.5) * 1.8 + 0.5;
      }
      const c = ramp(t), i = (y * w + x) * 4;
      d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return cv;
}

/* ---------------------------------------------------------
   Glow sprites (cached radial gradients drawn additively)
--------------------------------------------------------- */
const glowCache = new Map();
function glowSprite(hex) {
  let c = glowCache.get(hex);
  if (c) return c;
  c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, hexA(hex, 1)); gr.addColorStop(0.2, hexA(hex, 0.55));
  gr.addColorStop(0.5, hexA(hex, 0.15)); gr.addColorStop(1, hexA(hex, 0));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  glowCache.set(hex, c);
  return c;
}
function glow(x, y, r, hex, a) {
  if (r <= 0 || a <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(ctx.globalAlpha * a, 0, 1);
  ctx.drawImage(glowSprite(hex), x - r, y - r, r * 2, r * 2);
  ctx.restore();
}
function label(text, x, y, size, alpha, weight = 600, spacing = '1.5px') {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = `${weight} ${size}px "Segoe UI",system-ui,sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = spacing;
  ctx.shadowColor = 'rgba(0,0,0,.95)'; ctx.shadowBlur = 8;
  ctx.fillStyle = '#fff';
  ctx.fillText(text, x, y);
  ctx.restore();
}

/* ---------------------------------------------------------
   Background layers: nebula, spiral galaxy disc
--------------------------------------------------------- */
let nebula = null, disc = null, sunTex = null;

function buildNebula() {
  const k = 4, nw = Math.ceil(W / k), nh = Math.ceil(H / k);
  const cv = document.createElement('canvas'); cv.width = nw; cv.height = nh;
  const g = cv.getContext('2d'), img = g.createImageData(nw, nh), d = img.data;
  const C1 = [96, 44, 210], C2 = [24, 130, 240], C3 = [230, 70, 170], P = 4096;
  for (let y = 0; y < nh; y++) {
    for (let x = 0; x < nw; x++) {
      const nx = x * 0.011, ny = y * 0.011;
      const v = fbm(nx, ny, P, 3, 5);
      const v2 = fbm(nx * 2 + 40, ny * 2 + 40, P, 8, 3);
      const dust = clamp((fbm(nx * 1.7 + 9, ny * 1.7, P, 5, 3) - 0.55) * 4, 0, 1);
      let I = clamp((v - 0.42) * 3, 0, 1);
      I = I * I * (0.6 + 0.8 * v2) * (1 - dust * 0.7);
      const w = fbm(nx * 0.6 + 70, ny * 0.6, P, 2, 3);
      let c;
      if (w < 0.5) { const t = w * 2; c = [lerp(C1[0], C2[0], t), lerp(C1[1], C2[1], t), lerp(C1[2], C2[2], t)]; }
      else { const t = (w - 0.5) * 2; c = [lerp(C2[0], C3[0], t), lerp(C2[1], C3[1], t), lerp(C2[2], C3[2], t)]; }
      const i = (y * nw + x) * 4;
      d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = clamp(I, 0, 1) * 150;
    }
  }
  g.putImageData(img, 0, 0);
  nebula = cv;
}

function buildDisc() {
  const N = 1024, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const g = cv.getContext('2d');
  g.translate(N / 2, N / 2);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 15000; i++) {
    const arm = i % 3, t = Math.pow(Math.random(), 0.72);
    const rad = t * N * 0.47, ang = t * 5.2 + arm * TAU / 3 + gauss() * 0.4 * (1 - t * 0.5);
    const x = Math.cos(ang) * rad + gauss() * 9 * (1 + t), y = Math.sin(ang) * rad + gauss() * 9 * (1 + t);
    const hue = lerp(32, 232, t), a = 0.3 * (1 - t * 0.55), s = rand(0.6, 1.9);
    g.fillStyle = `hsla(${hue},90%,${lerp(78, 62, t)}%,${a})`;
    g.fillRect(x, y, s, s);
  }
  const core = g.createRadialGradient(0, 0, 0, 0, 0, N * 0.2);
  core.addColorStop(0, 'rgba(255,220,150,.55)'); core.addColorStop(1, 'rgba(255,160,80,0)');
  g.fillStyle = core; g.fillRect(-N / 2, -N / 2, N, N);
  disc = cv;
}

/* Textures are generated one per tick so the first frame appears instantly */
function buildAssetsAsync() {
  const jobs = [
    () => buildDisc(),
    () => buildNebula(),
    () => { sunTex = makeTexture(['#7a1500', '#e8420a', '#ff9a1f', '#ffe27a', '#fff6c8'], 'swirl', 77, 256, 128); },
    ...PLANETS.map((p, i) => () => { p.tex = makeTexture(p.pal, p.mode, 11 + i * 23, 512, 256); })
  ];
  const next = () => { const j = jobs.shift(); if (j) { j(); setTimeout(next, 16); } };
  setTimeout(next, 40);
}
let nebTimer = 0;
function scheduleNebula() { clearTimeout(nebTimer); nebTimer = setTimeout(buildNebula, 250); }

/* ---------------------------------------------------------
   Stars
--------------------------------------------------------- */
const STAR_COLORS = ['#ffffff', '#bcd4ff', '#ffe9b8', '#ffc6e8'];
let stars = [], starGroups = [[], [], [], []];

function makeStar(s) {
  s.bx = rand(-80, W + 80); s.by = rand(-80, H + 80);
  s.ox = s.oy = s.vx = s.vy = 0; s.fade = 0;
}
function layoutStars() {
  const n = clamp(Math.floor(W * H / (reduceMotion ? 5200 : 2300)), 220, 950);
  stars = []; starGroups = [[], [], [], []];
  for (let i = 0; i < n; i++) {
    const d = Math.pow(Math.random(), 1.6) * 0.85 + 0.15;           // depth 0.15 (far) .. 1 (near)
    const s = { d, sz: 0.6 + d * 1.9 + (Math.random() < 0.04 ? 1.4 : 0), ph: rand(0, TAU), tw: rand(0.8, 3.2),
                c: Math.random() < 0.7 ? 0 : 1 + ((Math.random() * 3) | 0), fl: Math.random() < 0.035 && d > 0.55,
                sx: 0, sy: 0, ex: 0, ey: 0, al: 0 };
    makeStar(s); s.fade = 1;
    stars.push(s); starGroups[s.c].push(s);
  }
}

/* hyperspace speed-lines */
const hyper = Array.from({ length: 100 }, () => ({ a: rand(0, TAU), f: Math.random(), w: rand(0.6, 2.2), h: rand(190, 285) }));

/* ---------------------------------------------------------
   Particles, shockwaves, shooting stars, trail
--------------------------------------------------------- */
const parts = [], waves = [], shooters = [], trail = [];
let nextShoot = 2;

function spawn(x, y, o) {
  if (parts.length > 650) return;
  parts.push(Object.assign({ x, y, vx: 0, vy: 0, life: 1, max: 1, size: 2, hue: 200, g: 0, drag: 0.98, type: 'dot', rot: 0, vr: 0 }, o));
}
function burst(x, y, n, o = {}) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU), sp = rand(60, 420) * (o.speed || 1), life = rand(0.7, 1.6);
    spawn(x, y, { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life, max: life, size: rand(2, 5.5),
                  hue: o.hue != null ? o.hue + rand(-30, 30) : rand(0, 360), g: o.g != null ? o.g : 260,
                  type: o.type || (Math.random() < 0.5 ? 'star' : 'conf'), rot: rand(0, TAU), vr: rand(-8, 8), drag: 0.985 });
  }
}
function wave(x, y, max = 340) { waves.push({ x, y, max, life: 0 }); }

function pushStars(x, y, range, power) {
  for (const s of stars) {
    const dx = s.sx - x, dy = s.sy - y, d = Math.hypot(dx, dy) + 0.001;
    if (d < range) { const f = (1 - d / range) * power * (0.5 + s.d); s.vx += dx / d * f; s.vy += dy / d * f; }
  }
}

/* ---------------------------------------------------------
   Planets, moons, belt
--------------------------------------------------------- */
PLANETS.forEach((p, i) => {
  Object.assign(p, { a: 0.5 + i * 1.25, rot: Math.random(), ox: 0, oy: 0, hov: 0, sx: 0, sy: 0, sr: 10, depth: 0, al: 0, light: 0, tex: null });
});
const moons = [0, 1, 2].map(i => ({ i, x: 0, y: 0, r: 12, depth: 0, hov: 0, al: 0 }));
const belt = Array.from({ length: 320 }, () => ({ a: rand(0, TAU), rr: rand(0.93, 1.07), sp: rand(0.7, 1.3), s: rand(0.8, 2.2), br: rand(0.3, 0.9), ox: 0, oy: 0 }));

function updateGeometry() {
  G.wide = W >= 900;
  G.rxMax = Math.min(W * 0.47, H * 1.0);
  G.base = clamp(U * 0.034, 14, 42);
  G.sunR = U * 0.07 * (1 + totalDone() / TOTAL_LESSONS * 0.35);
  const pe = smooth(S.panelP);
  G.fr = U * (G.wide ? 0.19 : 0.17) * lerp(1, G.wide ? 0.86 : 0.62, pe);
  G.fcx = G.wide ? lerp(CX, W * 0.30, pe) : CX;
  G.fcy = G.wide ? CY : lerp(CY, H * 0.27, pe);
}

function updatePlanets(dt) {
  const e = smooth(S.focusP), introE = smooth(S.introP);
  const cT = Math.cos(TILT), sT = Math.sin(TILT);
  const reach = mouse.down && hole.active ? U * 0.6 : U * 0.28;
  const pull = hole.active ? 46 : 16;
  PLANETS.forEach((p, i) => {
    p.a = S.orbitAngle + 0.4 + i * TAU / PLANETS.length;   // evenly spaced, same speed, same plane
    p.rot += dt * p.spin;
    const rx = G.rxMax * (0.34 + 0.15 * i) * lerp(0.15, 1, introE), ry = rx * 0.42;
    const lx = Math.cos(p.a) * rx, ly = Math.sin(p.a) * ry;
    const x = CX + lx * cT - ly * sT, y = CY + lx * sT + ly * cT;
    p.depth = Math.sin(p.a);
    p.light = Math.atan2(CY - y, CX - x);
    // cursor gravity
    const dx = mouse.x - x, dy = mouse.y - y, d = Math.hypot(dx, dy) + 0.001;
    const tg = mouse.inside && !mouse.ui && d < reach ? (1 - d / reach) * pull : 0;
    const k = 1 - Math.exp(-dt * 6);
    p.ox += (dx / d * tg - p.ox) * k; p.oy += (dy / d * tg - p.oy) * k;
    p.hov += (((S.hover && S.hover.t === 'planet' && S.hover.i === i) ? 1 : 0) - p.hov) * (1 - Math.exp(-dt * 10));

    let sx = x + p.ox, sy = y + p.oy, sr = G.base * p.k * (1 + p.depth * 0.16), al = introE;
    if (i === S.focusIdx && e > 0) {
      sx = lerp(sx, G.fcx, e); sy = lerp(sy, G.fcy, e); sr = lerp(sr, G.fr, e);
    } else {
      sx += (sx - CX) * e * 0.9; sy += (sy - CY) * e * 0.9; al *= 1 - e;
    }
    p.sx = sx; p.sy = sy; p.sr = sr * (1 + p.hov * 0.12 * (1 - e)); p.al = al;
  });
}

function updateMoons(dt) {
  if (S.focusIdx < 0) return;
  S.moonAng += dt * (S.panelOpen ? 0.18 : 0.42);
  const ma = smooth((S.focusP - 0.65) / 0.35);
  const mrx = G.fr * 2.25 * (0.5 + 0.5 * ma), mry = mrx * 0.36;
  const cT = Math.cos(MTILT), sT = Math.sin(MTILT);
  moons.forEach((m, i) => {
    const a = S.moonAng + i * TAU / 3, lx = Math.cos(a) * mrx, ly = Math.sin(a) * mry;
    m.depth = Math.sin(a);
    m.x = G.fcx + lx * cT - ly * sT; m.y = G.fcy + lx * sT + ly * cT;
    m.r = clamp(G.fr * 0.2, 14, 36) * (1 + m.depth * 0.18);
    m.al = ma;
    m.hov += (((S.hover && S.hover.t === 'moon' && S.hover.i === i) ? 1 : 0) - m.hov) * (1 - Math.exp(-dt * 10));
  });
}

function updateBelt(dt) {
  const rx = G.rxMax * (0.34 + 0.15 * 2.5), ry = rx * 0.42, cT = Math.cos(TILT), sT = Math.sin(TILT);
  const introE = smooth(S.introP);
  for (const b of belt) {
    b.a += dt * 0.05 * b.sp * S.orbitScale;
    const lx = Math.cos(b.a) * rx * b.rr * lerp(0.15, 1, introE), ly = Math.sin(b.a) * ry * b.rr * lerp(0.15, 1, introE);
    let x = CX + lx * cT - ly * sT, y = CY + lx * sT + ly * cT;
    const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy) + 0.001;
    const t = mouse.inside && d < 110 ? (1 - d / 110) * 38 : 0;
    b.ox += (dx / d * t - b.ox) * 0.12; b.oy += (dy / d * t - b.oy) * 0.12;
    b.x = x + b.ox; b.y = y + b.oy;
  }
}

/* ---------------------------------------------------------
   Hit testing (planets in galaxy view, moons in planet view)
--------------------------------------------------------- */
function hitTest(x, y) {
  if (!S.entered) return null;
  if (S.focusTarget === 0 && S.focusP < 0.05) {
    const order = PLANETS.map((_, i) => i).sort((a, b) => PLANETS[b].depth - PLANETS[a].depth);
    for (const i of order) {
      const p = PLANETS[i], rr = Math.max(p.sr * 1.3, 24);
      if ((x - p.sx) ** 2 + (y - p.sy) ** 2 <= rr * rr) return { t: 'planet', i };
    }
    if (Math.hypot(x - CX, y - CY) < G.sunR * 1.1) return { t: 'sun' };
  } else if (S.focusTarget === 1 && S.focusP > 0.9) {
    const order = moons.map((_, i) => i).sort((a, b) => moons[b].depth - moons[a].depth);
    for (const i of order) {
      const m = moons[i], rr = Math.max(m.r * 1.5, 26);
      if ((x - m.x) ** 2 + (y - m.y) ** 2 <= rr * rr) return { t: 'moon', i };
    }
  }
  return null;
}

/* ---------------------------------------------------------
   Black hole (hold the mouse on empty space)
--------------------------------------------------------- */
const hole = { active: false, t: 0, charge: 0 };

function startHole() { hole.active = true; hole.t = 0; hole.charge = 0; }
function releaseHole() {
  if (!hole.active) return;
  hole.active = false;
  if (hole.t < 0.22) {                       // quick click → ripple
    wave(mouse.x, mouse.y, 260);
    pushStars(mouse.x, mouse.y, 320, 9);
    burst(mouse.x, mouse.y, 14, { hue: 200, speed: 0.6, g: 0, type: 'dot' });
  } else {                                   // charged → supernova
    const c = hole.charge;
    wave(mouse.x, mouse.y, 260 + c * 700); wave(mouse.x, mouse.y, 160 + c * 420);
    pushStars(mouse.x, mouse.y, U * 0.95, 6 + c * 26);
    burst(mouse.x, mouse.y, 40 + (c * 60) | 0, { hue: 270, speed: 1.1 + c, g: 0, type: 'dot' });
    kick(0.28 + c * 0.25, 160); sfx.boom();
    if (c > 0.8) say('BOOM! A tiny supernova!');
  }
  hole.charge = 0;
}

/* ---------------------------------------------------------
   Warp helper
--------------------------------------------------------- */
let warpTimer = 0;
function kick(v, hold) {
  S.warpTarget = reduceMotion ? v * 0.25 : v;
  clearTimeout(warpTimer);
  warpTimer = setTimeout(() => { S.warpTarget = 0; }, hold);
}

/* ---------------------------------------------------------
   Zippy — the cursor companion
--------------------------------------------------------- */
const zip = { x: 0, y: 0, vx: 0, vy: 0, mood: 'happy', moodT: 0, blink: 0, nextBlink: 2, sayT: 0 };
const bubble = $('#bubble');
function say(text, ms = 3200) {
  bubble.textContent = text; bubble.classList.add('show'); zip.sayT = ms / 1000;
}
function setMood(m, t = 1.5) { zip.mood = m; zip.moodT = t; }
const TIPS = [
  'Hold the mouse down on empty space… I dare you.',
  'Planets love gravity. Bring your cursor close!',
  'Click a planet to land on it.',
  'Psst — press Esc to fly back out.',
  'Try the asteroid belt. It hates your cursor.'
];

function updateZippy(dt) {
  const side = mouse.x > W - 190 ? -1 : 1;
  const tx = (mouse.inside ? mouse.x : CX) + side * (52 + Math.sin(time * 1.3) * 8);
  const ty = (mouse.inside ? mouse.y : CY) - 46 + Math.cos(time * 1.7) * 7;
  zip.vx += (tx - zip.x) * 60 * dt; zip.vy += (ty - zip.y) * 60 * dt;
  const dmp = Math.exp(-dt * 8); zip.vx *= dmp; zip.vy *= dmp;
  zip.x += zip.vx * dt; zip.y += zip.vy * dt;
  zip.nextBlink -= dt;
  if (zip.nextBlink < 0) { zip.blink = 0.16; zip.nextBlink = rand(1.8, 4.5); }
  if (zip.blink > 0) zip.blink -= dt;
  if (zip.moodT > 0) { zip.moodT -= dt; if (zip.moodT <= 0) zip.mood = 'happy'; }
  if (zip.sayT > 0) { zip.sayT -= dt; if (zip.sayT <= 0) bubble.classList.remove('show'); }
  // idle tips
  if (S.entered && time - S.lastInput > 11 && zip.sayT <= 0 && !S.panelOpen) {
    say(TIPS[S.tipIdx++ % TIPS.length]); S.lastInput = time - 4;
  }
  const bx = clamp(zip.x, 120, W - 120), by = clamp(zip.y - 26, 50, H - 20);
  bubble.style.transform = `translate(${bx - 28}px,${by}px) translateY(-100%)`;
}

function drawZippy() {
  if (!S.entered && !mouse.inside) return;
  const x = zip.x, y = zip.y, sp = Math.hypot(zip.vx, zip.vy), st = clamp(sp / 1600, 0, 0.35);
  const ang = Math.atan2(zip.vy, zip.vx), r = 13;
  glow(x, y, r * 3.6, '#6ee7ff', 0.75);
  ctx.save();
  ctx.translate(x, y);
  // wobbling antenna
  ctx.strokeStyle = 'rgba(200,240,255,.9)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.quadraticCurveTo(-zip.vx * 0.012, -r * 1.8, Math.sin(time * 4) * 3 - zip.vx * 0.02, -r * 2.1 - zip.vy * 0.01); ctx.stroke();
  ctx.fillStyle = '#fff3a0'; ctx.beginPath(); ctx.arc(Math.sin(time * 4) * 3 - zip.vx * 0.02, -r * 2.1 - zip.vy * 0.01, 2.6, 0, TAU); ctx.fill();
  // body
  ctx.beginPath(); ctx.ellipse(0, 0, r * (1 + st), r * (1 - st * 0.55), ang, 0, TAU);
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, 1, 0, 0, r * 1.1);
  g.addColorStop(0, '#e9fcff'); g.addColorStop(0.5, '#7fe1ff'); g.addColorStop(1, '#8a6cff');
  ctx.fillStyle = g; ctx.fill();
  // eyes look at the cursor
  const lx = mouse.x - x, ly = mouse.y - y, ld = Math.hypot(lx, ly) + 0.001;
  const px = lx / ld * 1.7, py = ly / ld * 1.7, bl = zip.blink > 0 ? 0.12 : 1;
  const surprised = zip.mood === 'wow';
  for (const ex of [-4.6, 4.6]) {
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, -2, 3.6, (surprised ? 4.4 : 3.6) * bl, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#10143a'; ctx.beginPath(); ctx.arc(ex + px, -2 + py, 1.9 * (surprised ? 0.8 : 1), 0, TAU); ctx.fill();
  }
  // mouth
  ctx.strokeStyle = '#10143a'; ctx.lineWidth = 1.5; ctx.beginPath();
  if (zip.mood === 'wow') ctx.arc(0, 5.5, 2.4, 0, TAU);
  else if (zip.mood === 'sad') ctx.arc(0, 8, 3.4, Math.PI * 1.15, Math.PI * 1.85);
  else ctx.arc(0, 3.6, 3.6, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.restore();
}

/* ---------------------------------------------------------
   DOM elements
--------------------------------------------------------- */
const dotEl = $('#cursor-dot'), ringEl = $('#cursor-ring'), curLabel = $('#cursor-label');
const introEl = $('#intro'), hudEl = $('#hud'), backEl = $('#back'), hintEl = $('#hint'), panel = $('#panel');
const ptEl = $('#planet-title');
let ringX = -100, ringY = -100;

/* big title: every letter reacts to the cursor */
const titleEl = $('#title');
const letters = [...titleEl.textContent].map(ch => { const s = document.createElement('span'); s.textContent = ch; return s; });
titleEl.textContent = ''; letters.forEach(s => titleEl.appendChild(s));
let letterRects = [];
function measureLetters() { letterRects = letters.map(s => { const r = s.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); }
function updateLetters() {
  if (introEl.classList.contains('gone')) return;
  if (!letterRects.length || ((time * 60) | 0) % 40 === 0) measureLetters();
  letters.forEach((s, i) => {
    const c = letterRects[i]; if (!c) return;
    const dx = c.x - mouse.x, dy = c.y - mouse.y, d = Math.hypot(dx, dy) + 0.001;
    const f = mouse.inside ? clamp(1 - d / 230, 0, 1) : 0;
    s.style.setProperty('--f', f.toFixed(3));
    s.style.transform = `translate(${dx / d * f * 30}px,${dy / d * f * 30}px) scale(${1 + f * 0.4}) rotate(${dx / d * f * 14}deg)`;
  });
}

/* ---------------------------------------------------------
   HUD
--------------------------------------------------------- */
function updateHUD() {
  const lvl = Math.min(LEVELS.length, 1 + Math.floor(save.xp / XP_PER_LEVEL));
  $('#lvl').textContent = lvl;
  $('#lvlname').textContent = LEVELS[lvl - 1];
  $('#xptext').textContent = save.xp + ' XP';
  $('#xpfill').style.width = (lvl >= LEVELS.length ? 100 : (save.xp % XP_PER_LEVEL) / XP_PER_LEVEL * 100) + '%';
  $('#explored').textContent = PLANETS.filter(planetDone).length + '/' + PLANETS.length;
}
function updatePlanetTitle() {
  const p = PLANETS[S.focusIdx]; if (!p) return;
  $('#pt-tag').textContent = p.tag;
  $('#pt-name').textContent = p.name;
  $('#pt-blurb').textContent = p.blurb;
  ptEl.style.setProperty('--pc', p.color);
  $('#pt-dots').innerHTML = p.lessons.map((_, i) => `<i class="${isDone(p.id, i) ? 'on' : ''}"></i>`).join('');
}

/* ---------------------------------------------------------
   Navigation: galaxy ⇄ planet ⇄ lesson
--------------------------------------------------------- */
function focusPlanet(i) {
  if (!S.entered || S.focusTarget === 1) return;
  S.focusIdx = i; S.focusTarget = 1; S.moonAng = rand(0, TAU);
  kick(0.62, 420); sfx.warp();
  updatePlanetTitle();
  ptEl.classList.add('show'); backEl.classList.remove('hidden'); hintEl.classList.add('hidden');
  $('#study-btn').classList.remove('hidden');
  const p = PLANETS[i];
  say(planetDone(p) ? `${p.name} is already conquered! Replay a moon?` : `Welcome to ${p.name}! Click a moon to start a lesson.`);
  setMood('wow', 1.2);
  wave(PLANETS[i].sx, PLANETS[i].sy, 400);
}
function unfocus() {
  if (S.focusTarget === 0) return;
  closePanel();
  S.focusTarget = 0;
  kick(0.45, 320); sfx.warp();
  ptEl.classList.remove('show'); backEl.classList.add('hidden'); $('#study-btn').classList.add('hidden');
  say('Back in the galaxy. Where to next?');
}
function closePanel() {
  S.panelOpen = false; S.lesson = -1;
  panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true');
}

function openLesson(li) {
  const p = PLANETS[S.focusIdx], L = p.lessons[li];
  S.lesson = li; S.panelOpen = true;
  panel.innerHTML = '';
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const close = mk('button', 'close', '✕'); close.setAttribute('aria-label', 'Close lesson'); close.onclick = closePanel;
  const kick_ = mk('p', 'kicker'); kick_.textContent = `${p.tag} · Lesson ${li + 1} of ${p.lessons.length}`;
  const h = mk('h3'); h.textContent = L.title;
  const body = mk('div', 'body', L.body);
  const quiz = mk('div', 'quiz');
  const ql = mk('p', 'qlabel'); ql.textContent = '⚡ Quick quiz' + (isDone(p.id, li) ? ' (completed — replay for fun)' : ' · +20 XP');
  const q = mk('p', 'q'); q.textContent = L.quiz.q;
  const opts = mk('div', 'opts');
  const fb = mk('p', 'feedback'); fb.setAttribute('aria-live', 'polite');
  const next = mk('button', 'next');
  const last = li === p.lessons.length - 1;
  next.textContent = last ? 'Back to planet ✦' : 'Next lesson →';
  next.onclick = () => (last ? closePanel() : openLesson(li + 1));
  L.quiz.o.forEach((txt, oi) => {
    const b = mk('button', 'opt'); b.textContent = txt;
    b.onclick = () => answer(b, oi);
    opts.appendChild(b);
  });
  function answer(btn, oi) {
    const rect = btn.getBoundingClientRect();
    if (oi === L.quiz.a) {
      btn.classList.add('right'); sfx.good(); opts.querySelectorAll('.opt').forEach(o => { o.disabled = true; });
      const first = !isDone(p.id, li);
      fb.className = 'feedback good';
      if (first) {
        const lvlBefore = Math.min(LEVELS.length, 1 + Math.floor(save.xp / XP_PER_LEVEL));
        (save.done[p.id] = save.done[p.id] || {})[li] = true;
        save.xp += 20; xpPop(20);
        let msg = 'Correct! +20 XP';
        if (planetDone(p)) {
          save.xp += 30; xpPop(30, 450); msg = `🪐 Planet conquered! +50 XP`;
          burst(G.fcx, G.fcy, 140, { speed: 1.5 }); wave(G.fcx, G.fcy, 700); kick(0.5, 300);
          say(`${p.name} is YOURS! Look at the sun glow!`, 4200);
          if (PLANETS.every(planetDone)) setTimeout(celebrate, 1800);
        }
        else { say(['Genius!', 'Nailed it!', 'Big brain energy!', 'Stellar!'][(Math.random() * 4) | 0]); }
        fb.textContent = msg;
        const lvlAfter = Math.min(LEVELS.length, 1 + Math.floor(save.xp / XP_PER_LEVEL));
        if (lvlAfter > lvlBefore) { setTimeout(() => { say(`LEVEL UP! You're a ${LEVELS[lvlAfter - 1]} now!`, 4000); burst(W / 2, 80, 80, { speed: 1.3 }); }, 900); }
        persist(); updateHUD(); updatePlanetTitle();
      } else fb.textContent = 'Correct!';
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
      setMood('wow', 1.4);
      next.classList.add('show'); next.focus({ preventScroll: true });
    } else {
      btn.classList.remove('wrong'); void btn.offsetWidth; btn.classList.add('wrong');
      sfx.bad(); fb.className = 'feedback bad'; fb.textContent = 'Not quite — try again!';
      say('Hmm, think again…'); setMood('sad', 1.4);
    }
  }
  const more = mk('button', 'ghost', '📚 Open study materials'); more.onclick = () => openStudy('notes');
  quiz.append(ql, q, opts, fb, next, more);
  panel.append(close, kick_, h, body, quiz);
  panel.scrollTop = 0;
  panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false');
  sfx.open(); setMood('happy');
}

/* ---------------------------------------------------------
   STUDY HUB — notes, flashcards, labs, links for each planet
--------------------------------------------------------- */
const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const STUDY = window.STUDY_DATA || {};
PLANETS.forEach(p => { p.study = STUDY[p.id] || { notes: [], cards: [], links: [], lab: {} }; });

function openStudy(tab = 'notes') {
  const p = PLANETS[S.focusIdx]; if (!p) return;
  S.lesson = -1; S.panelOpen = true;
  panel.innerHTML = '';
  const close = mk('button', 'close', '✕'); close.setAttribute('aria-label', 'Close'); close.onclick = closePanel;
  const kicker = mk('p', 'kicker'); kicker.textContent = `${p.tag} · Study hub`;
  const h = mk('h3'); h.textContent = `${p.name} Library`;
  const tabs = mk('div', 'tabs'); tabs.setAttribute('role', 'tablist');
  const view = mk('div', 'view');
  const defs = [['notes', '📘 Notes', tabNotes], ['cards', '🃏 Cards', tabCards], ['lab', '🧪 Lab', tabLab], ['links', '🔗 Links', tabLinks]];
  const render = id => { view.innerHTML = ''; defs.find(d => d[0] === id)[2](p, view); };
  defs.forEach(([id, name]) => {
    const b = mk('button', 'tab' + (id === tab ? ' on' : '')); b.textContent = name; b.setAttribute('role', 'tab'); b.type = 'button';
    b.onclick = () => { tabs.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === b)); render(id); sfx.click(); };
    tabs.appendChild(b);
  });
  panel.append(close, kicker, h, tabs, view);
  render(tab);
  panel.scrollTop = 0;
  panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false');
  sfx.open(); setMood('happy');
}

function tabNotes(p, view) {
  p.study.notes.forEach((sec, i) => {
    const s = mk('section', 'note'); s.style.animationDelay = (i * 0.08) + 's';
    const h = mk('h4'); h.textContent = sec.h;
    const ul = mk('ul'); sec.items.forEach(t => ul.appendChild(mk('li', null, t)));
    s.append(h, ul); view.appendChild(s);
  });
}

function tabCards(p, view) {
  const cards = p.study.cards; let i = 0;
  const prog = mk('p', 'cprog');
  const card = mk('button', 'flipcard'); card.type = 'button'; card.setAttribute('aria-label', 'Flip card');
  const front = mk('span', 'face front'), back = mk('span', 'face back');
  card.append(front, back);
  const hint = mk('p', 'chint', 'Click the card to flip it');
  const row = mk('div', 'crow');
  const prev = mk('button', 'ghost', '←'), got = mk('button', 'next show', '✓ Got it'), nxt = mk('button', 'ghost', '→');
  prev.type = nxt.type = got.type = 'button';
  const known = () => save.cards[p.id] || (save.cards[p.id] = {});
  function show() {
    card.classList.remove('flipped');
    front.textContent = cards[i][0]; back.textContent = cards[i][1];
    const n = Object.keys(known()).length;
    prog.textContent = `Card ${i + 1} of ${cards.length} · ${n}/${cards.length} mastered`;
    card.classList.toggle('known', !!known()[i]);
  }
  card.onclick = () => { card.classList.toggle('flipped'); sfx.flip(); };
  prev.onclick = () => { i = (i - 1 + cards.length) % cards.length; show(); sfx.flip(); };
  nxt.onclick = () => { i = (i + 1) % cards.length; show(); sfx.flip(); };
  got.onclick = () => {
    const m = known();
    if (!m[i]) {
      m[i] = true; save.xp += 2; persist(); updateHUD(); xpPop(2); sfx.good();
      const r = got.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 18, { speed: 0.8 });
      if (Object.keys(m).length === cards.length) { say(`Deck mastered! You know ${p.tag} cold.`, 3800); burst(G.fcx, G.fcy, 90); }
    }
    i = (i + 1) % cards.length; show();
  };
  row.append(prev, got, nxt);
  view.append(prog, card, hint, row);
  show();
}

function tabLinks(p, view) {
  const list = mk('div', 'links');
  p.study.links.forEach(([title, url, desc]) => {
    const a = mk('a', 'linkcard'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    const t = mk('strong'); t.textContent = title;
    const d = mk('span'); d.textContent = desc;
    const host = mk('em'); host.textContent = new URL(url).hostname.replace('www.', '') + ' ↗';
    a.append(t, d, host); list.appendChild(a);
  });
  view.append(mk('p', 'labhint', 'Free resources to go deeper. They open in a new tab.'), list);
}

function labBonus(p) {
  if (save.labs[p.id]) return;
  save.labs[p.id] = true; save.xp += 10; persist(); updateHUD(); xpPop(10); sfx.good();
  say('Lab explorer! +10 XP', 2400);
}

function tabLab(p, view) {
  const L = p.study.lab || {};
  if (L.type === 'web') labWeb(p, view, L);
  else if (L.type === 'math') labMath(p, view);
  else if (L.type === 'sci') labSci(p, view);
}

function slider(label, min, max, step, val, onInput) {
  const wrap = mk('label', 'slider');
  const name = mk('span'); const out = mk('b');
  const inp = mk('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
  const upd = () => { name.textContent = label + ' '; out.textContent = (+inp.value).toFixed(step < 1 ? 1 : 0); };
  inp.addEventListener('input', () => { upd(); onInput(+inp.value); });
  upd(); wrap.append(name, out, inp);
  return wrap;
}

/* --- HTML / CSS / JS live playground (sandboxed iframe) --- */
function labWeb(p, view, L) {
  const hint = mk('p', 'labhint'); hint.innerHTML = '<b>Challenge:</b> ' + L.challenge;
  const ta = mk('textarea', 'code'); ta.spellcheck = false; ta.value = L.starter; ta.setAttribute('aria-label', 'Code editor');
  const fr = mk('iframe', 'preview'); fr.setAttribute('sandbox', 'allow-scripts'); fr.title = 'Live preview';
  const reset = mk('button', 'ghost', '↺ Reset code'); reset.type = 'button';
  let t = 0, used = false;
  const run = () => {
    fr.srcdoc = '<!doctype html><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:14px;color:#e9edff;background:#0b1030}</style>' + ta.value;
  };
  ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 250); if (!used) { used = true; labBonus(p); } });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); }
    e.stopPropagation();                         // typing must not trigger global shortcuts
    if (e.key === 'Escape') { ta.blur(); }
  });
  reset.onclick = () => { ta.value = L.starter; run(); sfx.click(); };
  view.append(hint, ta, fr, reset);
  run();
}

/* --- Math lab: interactive quadratic grapher --- */
function labMath(p, view) {
  const st = { a: 1, b: 0, c: -4 };
  const hint = mk('p', 'labhint'); hint.innerHTML = '<b>Challenge:</b> make the curve touch the x-axis in exactly one place (discriminant = 0).';
  const cv = mk('canvas', 'graph'); cv.width = 440; cv.height = 270;
  const g = cv.getContext('2d');
  const read = mk('div', 'readout');
  let used = false, hx = null;
  const X0 = -8, X1 = 8, Y0 = -10, Y1 = 10;
  const sx = x => (x - X0) / (X1 - X0) * cv.width, sy = y => cv.height - (y - Y0) / (Y1 - Y0) * cv.height;
  const f = x => st.a * x * x + st.b * x + st.c;
  const fmt = n => (Math.round(n * 100) / 100).toString();
  function draw() {
    g.clearRect(0, 0, cv.width, cv.height);
    g.fillStyle = 'rgba(2,4,20,.7)'; g.fillRect(0, 0, cv.width, cv.height);
    g.lineWidth = 1;
    for (let x = Math.ceil(X0); x <= X1; x++) { g.strokeStyle = x === 0 ? 'rgba(200,220,255,.7)' : 'rgba(150,170,255,.12)'; g.beginPath(); g.moveTo(sx(x), 0); g.lineTo(sx(x), cv.height); g.stroke(); }
    for (let y = Math.ceil(Y0); y <= Y1; y += 2) { g.strokeStyle = y === 0 ? 'rgba(200,220,255,.7)' : 'rgba(150,170,255,.12)'; g.beginPath(); g.moveTo(0, sy(y)); g.lineTo(cv.width, sy(y)); g.stroke(); }
    g.strokeStyle = '#6ee7ff'; g.lineWidth = 3; g.shadowColor = '#6ee7ff'; g.shadowBlur = 12; g.beginPath();
    for (let px = 0; px <= cv.width; px += 2) { const x = px / cv.width * (X1 - X0) + X0, y = f(x); px ? g.lineTo(px, sy(y)) : g.moveTo(px, sy(y)); }
    g.stroke(); g.shadowBlur = 0;
    const disc = st.b * st.b - 4 * st.a * st.c; let roots = '';
    const dot = (x, y, col) => { g.fillStyle = col; g.beginPath(); g.arc(sx(x), sy(y), 5, 0, TAU); g.fill(); };
    if (st.a !== 0) {
      const vx = -st.b / (2 * st.a); dot(vx, f(vx), '#ffd479');
      if (disc > 0) { const r1 = (-st.b - Math.sqrt(disc)) / (2 * st.a), r2 = (-st.b + Math.sqrt(disc)) / (2 * st.a); dot(r1, 0, '#6dffb0'); dot(r2, 0, '#6dffb0'); roots = `Roots: x = ${fmt(r1)} and ${fmt(r2)}`; }
      else if (Math.abs(disc) < 1e-9) { dot(vx, 0, '#6dffb0'); roots = `One root: x = ${fmt(vx)} ✓`; }
      else roots = 'No real roots (the curve never touches the x-axis)';
      read.innerHTML = `<b>y = ${fmt(st.a)}x² ${st.b < 0 ? '−' : '+'} ${fmt(Math.abs(st.b))}x ${st.c < 0 ? '−' : '+'} ${fmt(Math.abs(st.c))}</b><br>Vertex: (${fmt(vx)}, ${fmt(f(vx))}) · Discriminant: ${fmt(disc)}<br>${roots}`;
    } else read.innerHTML = `<b>a = 0</b> → it's a straight line, not a parabola.`;
    if (hx != null) {
      const y = f(hx); g.strokeStyle = 'rgba(255,255,255,.5)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(sx(hx), 0); g.lineTo(sx(hx), cv.height); g.stroke(); g.setLineDash([]);
      dot(hx, y, '#fff'); g.fillStyle = '#fff'; g.font = '12px Consolas,monospace'; g.fillText(`(${fmt(hx)}, ${fmt(y)})`, Math.min(sx(hx) + 8, cv.width - 90), Math.max(sy(y) - 8, 14));
    }
  }
  const upd = k => v => { st[k] = v; if (!used) { used = true; labBonus(p); } draw(); };
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); hx = ((e.clientX - r.left) / r.width) * (X1 - X0) + X0; draw(); });
  cv.addEventListener('pointerleave', () => { hx = null; draw(); });
  view.append(hint, cv, read, slider('a', -3, 3, 0.1, st.a, upd('a')), slider('b', -6, 6, 0.1, st.b, upd('b')), slider('c', -8, 8, 0.1, st.c, upd('c')));
  draw();
}

/* --- Science lab: Newton's gravity explorer --- */
function labSci(p, view) {
  const st = { m1: 40, m2: 25, r: 20 };
  const hint = mk('p', 'labhint'); hint.innerHTML = '<b>Challenge:</b> double the distance and watch the force fall to a quarter. Why does it drop so fast?';
  const cv = mk('canvas', 'graph'); cv.width = 440; cv.height = 200;
  const g = cv.getContext('2d'), read = mk('div', 'readout');
  let used = false;
  function draw() {
    g.clearRect(0, 0, cv.width, cv.height);
    g.fillStyle = 'rgba(2,4,20,.7)'; g.fillRect(0, 0, cv.width, cv.height);
    const d = 50 + st.r * 5.4, cx = cv.width / 2, cy = cv.height / 2, x1 = cx - d / 2, x2 = cx + d / 2;
    const r1 = 7 + Math.sqrt(st.m1) * 3, r2 = 7 + Math.sqrt(st.m2) * 3;
    const F = st.m1 * st.m2 / (st.r * st.r), len = clamp(Math.log10(F + 1) * 42 + 8, 8, 120);
    g.strokeStyle = 'rgba(150,170,255,.25)'; g.setLineDash([3, 6]); g.beginPath(); g.moveTo(x1, cy + 60); g.lineTo(x2, cy + 60); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#9db8ff'; g.font = '12px Consolas,monospace'; g.textAlign = 'center'; g.fillText(`r = ${st.r}`, cx, cy + 78);
    const arrow = (x, dir, col) => {
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(x, cy); g.lineTo(x + dir * len, cy); g.stroke();
      g.beginPath(); g.moveTo(x + dir * (len + 9), cy); g.lineTo(x + dir * len, cy - 6); g.lineTo(x + dir * len, cy + 6); g.fill();
    };
    arrow(x1 + r1, 1, '#ff7a8a'); arrow(x2 - r2, -1, '#ff7a8a');
    const body = (x, r, c1, c2) => { const gr = g.createRadialGradient(x - r * .3, cy - r * .3, 1, x, cy, r); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.shadowColor = c2; g.shadowBlur = 18; g.beginPath(); g.arc(x, cy, r, 0, TAU); g.fill(); g.shadowBlur = 0; };
    body(x1, r1, '#ffffff', '#4be3a0'); body(x2, r2, '#ffffff', '#6ee7ff');
    read.innerHTML = `<b>F = G·m₁·m₂ / r²</b> → F = ${F.toFixed(2)} units<br>Compared with r = 1: the force is <b>${(F / (st.m1 * st.m2) * 100).toFixed(2)}%</b> as strong.`;
  }
  const upd = k => v => { st[k] = v; if (!used) { used = true; labBonus(p); } draw(); };
  view.append(hint, cv, read, slider('mass 1', 1, 100, 1, st.m1, upd('m1')), slider('mass 2', 1, 100, 1, st.m2, upd('m2')), slider('distance r', 1, 50, 1, st.r, upd('r')));
  draw();
}

/* ---------------------------------------------------------
   Sound (WebAudio, nothing to download) + XP pop-ups + finale
--------------------------------------------------------- */
let muted = false;
try { muted = localStorage.getItem('chupuni.muted') === '1'; } catch (e) {}
const AUDIO = { ctx: null, master: null };

function audioInit() {
  if (AUDIO.ctx) { if (AUDIO.ctx.state === 'suspended') AUDIO.ctx.resume(); return; }
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    AUDIO.ctx = new AC();
    AUDIO.master = AUDIO.ctx.createGain(); AUDIO.master.gain.value = muted ? 0 : 0.55; AUDIO.master.connect(AUDIO.ctx.destination);
    // ambient space drone
    const pad = AUDIO.ctx.createGain(); pad.gain.value = 0.05;
    const lp = AUDIO.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
    [55, 82.41, 110.3, 164.8].forEach((f, i) => { const o = AUDIO.ctx.createOscillator(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = i * 4; o.connect(lp); o.start(); });
    const lfo = AUDIO.ctx.createOscillator(), lg = AUDIO.ctx.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 140; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    lp.connect(pad); pad.connect(AUDIO.master);
  } catch (e) { /* audio unavailable */ }
}
function tone(freq, dur, type = 'sine', vol = 0.12, slideTo = 0, delay = 0) {
  if (!AUDIO.ctx || muted) return;
  const t = AUDIO.ctx.currentTime + delay, o = AUDIO.ctx.createOscillator(), g = AUDIO.ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(AUDIO.master); o.start(t); o.stop(t + dur + 0.05);
}
function whoosh(dur = 1.3, vol = 0.22) {
  if (!AUDIO.ctx || muted) return;
  const c = AUDIO.ctx, n = c.sampleRate * dur, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(); src.buffer = buf;
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
  bp.frequency.setValueAtTime(150, c.currentTime); bp.frequency.exponentialRampToValueAtTime(3500, c.currentTime + dur * 0.8);
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.linearRampToValueAtTime(vol, c.currentTime + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  src.connect(bp); bp.connect(g); g.connect(AUDIO.master); src.start();
}
const sfx = {
  hover: () => tone(880, 0.09, 'sine', 0.05, 1320),
  click: () => tone(420, 0.14, 'triangle', 0.1, 840),
  open: () => tone(300, 0.35, 'sine', 0.09, 760),
  flip: () => tone(620, 0.07, 'square', 0.03, 380),
  good: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, 'triangle', 0.1, 0, i * 0.075)),
  bad: () => tone(190, 0.32, 'sawtooth', 0.06, 90),
  warp: () => whoosh(),
  boom: () => { tone(110, 0.7, 'sawtooth', 0.14, 28); whoosh(0.8, 0.2); }
};
function setMuted(m) {
  muted = m; try { localStorage.setItem('chupuni.muted', m ? '1' : '0'); } catch (e) {}
  $('#sound').textContent = m ? '🔇' : '🔊';
  if (AUDIO.master) AUDIO.master.gain.setTargetAtTime(m ? 0 : 0.55, AUDIO.ctx.currentTime, 0.05);
}

function xpPop(n, delay = 0) {
  setTimeout(() => {
    const t = $('#xptext').getBoundingClientRect(), e = mk('div', 'xp-pop'); e.textContent = '+' + n + ' XP';
    e.style.left = (t.left + t.width / 2) + 'px'; e.style.top = (t.bottom + 6) + 'px';
    document.body.appendChild(e); setTimeout(() => e.remove(), 1500);
  }, delay);
}

function celebrate() {
  const m = $('#master'); m.classList.add('show'); m.setAttribute('aria-hidden', 'false');
  say('YOU DID IT — Galaxy Master!!', 5000); setMood('wow', 4);
  sfx.good(); setTimeout(sfx.good, 400); setTimeout(sfx.good, 800);
  for (let k = 0; k < 9; k++) setTimeout(() => { burst(rand(W * 0.15, W * 0.85), rand(H * 0.15, H * 0.6), 70, { speed: 1.3 }); wave(rand(W * 0.2, W * 0.8), rand(H * 0.2, H * 0.6), 420); }, k * 380);
}
$('#master-close').addEventListener('click', () => { const m = $('#master'); m.classList.remove('show'); m.setAttribute('aria-hidden', 'true'); });
$('#sound').addEventListener('click', () => { audioInit(); setMuted(!muted); sfx.click(); });
$('#reset').addEventListener('click', () => {
  if (!window.confirm('Reset all your progress (XP, lessons, flashcards)?')) return;
  save = { xp: 0, done: {}, cards: {}, labs: {} }; persist(); updateHUD(); updatePlanetTitle(); closePanel();
  say('Fresh start! The universe awaits.');
});
$('#study-btn').addEventListener('click', () => openStudy('notes'));

function startUniverse() {
  if (S.entered || introEl.classList.contains('leaving')) return;
  introEl.classList.add('leaving');
  audioInit(); sfx.warp();
  kick(1, 1500);
  setTimeout(() => { S.entered = true; hudEl.classList.remove('hidden'); hintEl.classList.remove('hidden'); updateHUD(); }, 850);
  setTimeout(() => { introEl.classList.add('gone'); say("Hi, I'm Zippy! Follow me around the universe.", 4200); S.lastInput = time; }, 1700);
  setTimeout(() => hintEl.classList.add('hidden'), 12000);
}

/* ---------------------------------------------------------
   Input
--------------------------------------------------------- */
let downHit = null, hoverKey = '';
const sameHit = (a, b) => a && b && a.t === b.t && a.i === b.i;

function track(e) {
  mouse.vx = e.clientX - mouse.x; mouse.vy = e.clientY - mouse.y;
  mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true;
  mouse.ui = e.target !== canvas;
  mouse.touch = e.pointerType === 'touch';
  S.lastInput = time;
  document.body.classList.add('has-mouse');
}
window.addEventListener('pointermove', e => {
  track(e);
  if (!mouse.ui && !mouse.touch) {
    const sp = Math.hypot(mouse.vx, mouse.vy);
    trail.push({ x: mouse.x, y: mouse.y, t: time });
    if (sp > 3) for (let i = 0; i < Math.min(3, sp / 14); i++) {
      spawn(mouse.x, mouse.y, { vx: rand(-40, 40) - mouse.vx * 4, vy: rand(-40, 40) - mouse.vy * 4, life: rand(0.4, 0.9), max: 0.9,
                                size: rand(1, 2.8), hue: 190 + Math.sin(time * 2) * 50 + rand(-20, 20), drag: 0.93 });
    }
  }
}, { passive: true });
window.addEventListener('pointerdown', e => {
  track(e);
  if (e.target !== canvas) return;
  mouse.down = true; document.body.classList.add('cursor-down');
  downHit = hitTest(e.clientX, e.clientY);
  if (!downHit && S.entered) startHole();
});
window.addEventListener('pointerup', e => {
  document.body.classList.remove('cursor-down');
  if (!mouse.down) return;
  mouse.down = false;
  const up = hitTest(e.clientX, e.clientY);
  if (sameHit(downHit, up)) {
    if (up.t === 'planet') { hole.active = false; sfx.click(); focusPlanet(up.i); }
    else if (up.t === 'moon') { hole.active = false; sfx.click(); openLesson(up.i); }
    else if (up.t === 'sun') {
      hole.active = false; wave(CX, CY, 500); kick(0.3, 200);
      say(`${totalDone()}/${TOTAL_LESSONS} lessons · ${save.xp} XP. The sun grows as you learn!`, 4200);
    }
  } else releaseHole();
  hole.active = false;
  if (mouse.touch) { mouse.inside = false; }
});
window.addEventListener('pointercancel', () => { mouse.down = false; hole.active = false; document.body.classList.remove('cursor-down'); });
document.addEventListener('pointerleave', () => { mouse.inside = false; });
document.documentElement.addEventListener('mouseleave', () => { mouse.inside = false; });
window.addEventListener('keydown', e => {
  S.lastInput = time;
  if (e.key === 'Escape') { if (S.panelOpen) closePanel(); else unfocus(); }
});
$('#enter').addEventListener('click', startUniverse);
backEl.addEventListener('click', unfocus);

/* keyboard-friendly planet list */
const nav = $('#sr-nav');
PLANETS.forEach((p, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = `Explore ${p.tag} — ${p.name}`;
  b.onclick = () => { if (S.entered) focusPlanet(i); }; nav.appendChild(b);
});

/* ---------------------------------------------------------
   UPDATE
--------------------------------------------------------- */
function update(dt) {
  mouse.sx += ((mouse.inside ? mouse.x : CX) - mouse.sx) * (1 - Math.exp(-dt * 4));
  mouse.sy += ((mouse.inside ? mouse.y : CY) - mouse.sy) * (1 - Math.exp(-dt * 4));

  S.warp += (S.warpTarget - S.warp) * (1 - Math.exp(-dt * (S.warpTarget > S.warp ? 7 : 2.6)));
  if (S.entered) S.introP = Math.min(1, S.introP + dt / 2.4);
  S.focusP += (S.focusTarget - S.focusP) * (1 - Math.exp(-dt * 3.2));
  if (Math.abs(S.focusTarget - S.focusP) < 0.002) S.focusP = S.focusTarget;
  if (S.focusTarget === 0 && S.focusP === 0) S.focusIdx = -1;
  S.panelP += ((S.panelOpen ? 1 : 0) - S.panelP) * (1 - Math.exp(-dt * 5));
  /* the whole system eases to a crawl when your cursor approaches a planet, so it's easy to click */
  const nearPlanet = S.focusTarget === 0 && mouse.inside && !mouse.ui &&
    PLANETS.some(p => Math.hypot(mouse.x - p.sx, mouse.y - p.sy) < Math.max(p.sr * 2.4, 60));
  S.slow += ((nearPlanet ? 1 : 0) - S.slow) * (1 - Math.exp(-dt * 5));
  S.orbitScale = lerp(1, 0.08, smooth(S.focusP)) * (S.entered ? 1 : 0.3) * lerp(1, 0.08, S.slow);
  S.orbitAngle += dt * ORBIT_SPEED * S.orbitScale;

  updateGeometry();
  updatePlanets(dt);
  updateMoons(dt);
  updateBelt(dt);

  /* hover */
  const hit = mouse.inside && !mouse.ui ? hitTest(mouse.x, mouse.y) : null;
  S.hover = hit;
  const key = hit ? hit.t + (hit.i != null ? hit.i : '') : '';
  if (key !== hoverKey) {
    hoverKey = key;
    if (hit) sfx.hover();
    if (hit && hit.t === 'planet') { const p = PLANETS[hit.i]; say(`${p.tag}? ${planetCount(p)}/3 moons done.`, 1800); setMood('wow', 0.8); }
  }
  const overUIbtn = mouse.ui;
  document.body.classList.toggle('cursor-active', !!hit || overUIbtn || (hole.active && hole.charge > 0.2));
  let txt = '';
  if (hole.active && hole.charge > 0.15) txt = hole.charge > 0.9 ? 'RELEASE!' : 'Charging…';
  else if (hit) {
    if (hit.t === 'planet') txt = 'Land on ' + PLANETS[hit.i].name;
    else if (hit.t === 'moon') txt = (isDone(PLANETS[S.focusIdx].id, hit.i) ? '✓ ' : '') + PLANETS[S.focusIdx].lessons[hit.i].title;
    else txt = totalDone() + '/' + TOTAL_LESSONS + ' lessons · ' + save.xp + ' XP';
  }
  if (curLabel.textContent !== txt) curLabel.textContent = txt;
  curLabel.classList.toggle('show', !!txt);

  /* black hole */
  if (hole.active) { hole.t += dt; hole.charge = clamp(hole.t / 0.9, 0, 1); }

  updateStars(dt);

  /* particles */
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life -= dt;
    if (p.life <= 0) { parts.splice(i, 1); continue; }
    const dm = Math.pow(p.drag, dt * 60);
    p.vx *= dm; p.vy = p.vy * dm + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
  }
  for (let i = waves.length - 1; i >= 0; i--) { waves[i].life += dt / 1.0; if (waves[i].life >= 1) waves.splice(i, 1); }
  while (trail.length && time - trail[0].t > 0.55) trail.shift();

  /* shooting stars */
  nextShoot -= dt;
  if (nextShoot <= 0 && S.entered !== undefined) {
    nextShoot = rand(2.2, 5.5);
    const a = rand(0.35, 0.8), dir = Math.random() < 0.5 ? 1 : -1;
    shooters.push({ x: rand(0, W), y: rand(-20, H * 0.35), vx: Math.cos(a) * dir * rand(900, 1500), vy: Math.sin(a) * rand(900, 1500), life: 0 });
  }
  for (let i = shooters.length - 1; i >= 0; i--) {
    const s = shooters[i]; s.life += dt; s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.life > 1.1 || s.x < -300 || s.x > W + 300 || s.y > H + 300) shooters.splice(i, 1);
  }

  updateZippy(dt);

  /* cursor DOM */
  ringX += (mouse.x - ringX) * (1 - Math.exp(-dt * 16)); ringY += (mouse.y - ringY) * (1 - Math.exp(-dt * 16));
  dotEl.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
  ringEl.style.transform = `translate(${ringX}px,${ringY}px)`;
  curLabel.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;

  document.body.style.setProperty('--warp', S.warp.toFixed(3));
  if (!introEl.classList.contains('gone')) updateLetters();
}

function updateStars(dt) {
  const dtf = Math.min(dt * 60, 2.5), warp = S.warp;
  const parX = (CX - mouse.sx) / W * 90, parY = (CY - mouse.sy) / H * 90;
  const R = Math.max(130, U * 0.16), R2 = R * R, RH = U * 0.55;
  const repel = mouse.inside && !mouse.ui;
  const holeOn = hole.active, hg = hole.charge;
  const damp = Math.pow(holeOn ? 0.96 : 0.9, dtf), spring = holeOn ? 0.0008 : 0.012;
  for (const s of stars) {
    let sx = s.bx + parX * s.d + s.ox, sy = s.by + parY * s.d + s.oy;
    const dx = sx - mouse.x, dy = sy - mouse.y, d2 = dx * dx + dy * dy;
    if (holeOn) {
      const dist = Math.sqrt(d2) + 0.001;
      if (dist < RH) {
        const g = (0.1 + hg * 0.7) * (1 - dist / RH) * (0.6 + s.d);
        s.vx += (-dx / dist * g - dy / dist * g * 0.9) * dtf;
        s.vy += (-dy / dist * g + dx / dist * g * 0.9) * dtf;
        if (dist < 10 + hg * 30 && hg > 0.3) {
          if (Math.random() < 0.15) spawn(sx, sy, { vx: rand(-60, 60), vy: rand(-60, 60), life: 0.4, max: 0.4, size: 1.6, hue: 30 + rand(0, 40), drag: 0.9 });
          makeStar(s); continue;
        }
      }
    } else if (repel && d2 < R2) {
      const dist = Math.sqrt(d2) + 0.001, f = 1 - dist / R, fo = f * f * (0.5 + s.d * 0.9);
      s.vx += dx / dist * fo * dtf; s.vy += dy / dist * fo * dtf;
    }
    s.vx -= s.ox * spring * dtf; s.vy -= s.oy * spring * dtf;
    s.vx *= damp; s.vy *= damp;
    s.ox += s.vx * dtf; s.oy += s.vy * dtf;
    if (s.fade < 1) s.fade = Math.min(1, s.fade + 0.02 * dtf);
    if (warp > 0.01) {
      const wx = sx - CX, wy = sy - CY, sc = 1 + warp * (0.25 + s.d * 0.9);
      sx = CX + wx * sc; sy = CY + wy * sc;
      const k = warp * (0.08 + 0.35 * s.d);
      s.ex = sx - (sx - CX) * k; s.ey = sy - (sy - CY) * k;
    }
    s.sx = sx; s.sy = sy;
    s.al = (sx < -30 || sx > W + 30 || sy < -30 || sy > H + 30) ? 0
         : s.fade * (0.55 + 0.45 * Math.sin(time * s.tw + s.ph)) * (0.3 + 0.7 * s.d);
  }
}

/* ---------------------------------------------------------
   RENDER
--------------------------------------------------------- */
function render() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.fillStyle = '#02030a'; ctx.fillRect(0, 0, W, H);

  const e = smooth(S.focusP), introE = smooth(S.introP);
  drawNebula(e);
  drawDisc(e, introE);
  drawStars();
  drawHyper();
  drawOrbits(e, introE);
  drawBelt(e, introE);

  /* depth-sorted bodies */
  const list = [{ d: 0, fn: () => drawSun(e, introE) }];
  PLANETS.forEach((p, i) => { if (!(i === S.focusIdx && S.focusP > 0.001)) list.push({ d: p.depth, fn: () => drawPlanetFull(i, e) }); });
  list.sort((a, b) => a.d - b.d).forEach(o => o.fn());

  if (S.focusIdx >= 0 && S.focusP > 0.001) {
    const p = PLANETS[S.focusIdx];
    drawMoonOrbit(p);
    moons.filter(m => m.depth < 0).forEach(m => drawMoon(m, p));
    drawPlanetFull(S.focusIdx, e);
    moons.filter(m => m.depth >= 0).forEach(m => drawMoon(m, p));
  }

  drawHole();
  drawWaves();
  drawShooters();
  drawTrail();
  drawParticles();
  drawZippy();
}

function drawNebula(e) {
  const px = (CX - mouse.sx) * 0.03, py = (CY - mouse.sy) * 0.03;
  if (nebula) {
    ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.globalAlpha = 0.92;
    ctx.drawImage(nebula, -W * 0.06 + px + Math.sin(time * 0.05) * 14, -H * 0.06 + py + Math.cos(time * 0.04) * 10, W * 1.12, H * 1.12);
    ctx.restore();
  }
  const p = PLANETS[S.focusIdx];
  if (p && e > 0.01) glow(G.fcx, G.fcy, U * 1.25, p.glow, e * 0.42);
}

function drawDisc(e, introE) {
  if (!disc) return;
  ctx.save();
  ctx.globalAlpha = 0.55 * (1 - e * 0.75) * (0.35 + 0.65 * introE);
  ctx.translate(CX, CY); ctx.rotate(TILT); ctx.scale(1, 0.42); ctx.rotate(time * 0.012);
  const size = G.rxMax * 2.25;
  ctx.drawImage(disc, -size / 2, -size / 2, size, size);
  ctx.restore();
}

function drawStars() {
  const warp = S.warp, streak = warp > 0.03;
  ctx.save();
  for (let c = 0; c < 4; c++) {
    ctx.fillStyle = ctx.strokeStyle = STAR_COLORS[c];
    for (const s of starGroups[c]) {
      if (s.al <= 0.01) continue;
      ctx.globalAlpha = clamp(s.al, 0, 1);
      if (streak) {
        ctx.lineWidth = Math.max(0.8, s.sz * 0.8);
        ctx.beginPath(); ctx.moveTo(s.sx, s.sy); ctx.lineTo(s.ex, s.ey); ctx.stroke();
      } else if (s.sz > 2) { ctx.beginPath(); ctx.arc(s.sx, s.sy, s.sz / 2, 0, TAU); ctx.fill(); }
      else ctx.fillRect(s.sx - s.sz / 2, s.sy - s.sz / 2, s.sz, s.sz);
    }
  }
  /* sparkle flares on the brightest stars */
  ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 1;
  for (const s of stars) {
    if (!s.fl || s.al < 0.2) continue;
    const L = 5 + s.al * 9;
    ctx.globalAlpha = s.al * 0.55; ctx.strokeStyle = '#cfe0ff';
    ctx.beginPath(); ctx.moveTo(s.sx - L, s.sy); ctx.lineTo(s.sx + L, s.sy); ctx.moveTo(s.sx, s.sy - L); ctx.lineTo(s.sx, s.sy + L); ctx.stroke();
  }
  ctx.restore();
}

function drawHyper() {
  const warp = S.warp;
  if (warp < 0.05) return;
  const maxR = Math.hypot(W, H) / 2 * 1.05;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const h of hyper) {
    const t = (time * (0.5 + warp * 1.6) + h.f) % 1, rr = t * t * maxR, len = rr * (0.12 + warp * 0.5) + 4;
    const ca = Math.cos(h.a), sa = Math.sin(h.a);
    ctx.strokeStyle = `hsla(${h.h},100%,${70 + t * 25}%,${warp * (0.2 + t * 0.8)})`;
    ctx.lineWidth = h.w * (0.5 + t * 1.5);
    ctx.beginPath(); ctx.moveTo(CX + ca * (rr - len), CY + sa * (rr - len)); ctx.lineTo(CX + ca * rr, CY + sa * rr); ctx.stroke();
  }
  ctx.restore();
}

function drawOrbits(e, introE) {
  const a = 0.1 * (1 - e) * introE;
  if (a < 0.005) return;
  ctx.save(); ctx.strokeStyle = '#9db8ff'; ctx.globalAlpha = a; ctx.lineWidth = 1; ctx.setLineDash([3, 10]);
  PLANETS.forEach((p, i) => {
    const rx = G.rxMax * (0.34 + 0.15 * i) * lerp(0.15, 1, introE);
    ctx.beginPath(); ctx.ellipse(CX, CY, rx, rx * 0.42, TILT, 0, TAU); ctx.stroke();
  });
  ctx.restore();
}

function drawBelt(e, introE) {
  const a = (1 - e) * introE;
  if (a < 0.01) return;
  ctx.save(); ctx.fillStyle = '#cdbfae';
  for (const b of belt) {
    if (b.x == null) continue;
    ctx.globalAlpha = a * b.br;
    ctx.fillRect(b.x, b.y, b.s, b.s);
  }
  ctx.restore();
}

function drawSun(e, introE) {
  const a = (0.35 + 0.65 * introE) * (1 - e * 0.85);
  if (a < 0.01) return;
  const boost = lerp(0.55, 1, introE);
  const r = G.sunR * boost * (1 + Math.sin(time * 1.7) * 0.015), x = CX, y = CY;
  ctx.save(); ctx.globalAlpha = a;
  glow(x, y, r * 7.5, '#ff7a1a', 0.42); glow(x, y, r * 4.2, '#ffa93d', 0.65); glow(x, y, r * 2.5, '#fff0b0', 0.85);
  // rotating rays
  ctx.save(); ctx.translate(x, y); ctx.rotate(time * 0.08); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 18; k++) {
    ctx.rotate(TAU / 18);
    const L = r * (3 + (k % 3) * 0.9 + Math.sin(time * 1.3 + k) * 0.35);
    ctx.fillStyle = 'rgba(255,190,90,.07)';
    ctx.beginPath(); ctx.moveTo(r * 0.8, -r * 0.14); ctx.lineTo(L, 0); ctx.lineTo(r * 0.8, r * 0.14); ctx.fill();
  }
  ctx.restore();
  // body
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  if (sunTex) {
    const tw = r * 4, off = ((time * 0.012) % 1) * tw;
    ctx.drawImage(sunTex, x - r - off, y - r, tw, r * 2); ctx.drawImage(sunTex, x - r - off + tw, y - r, tw, r * 2);
  } else { ctx.fillStyle = '#ffb347'; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r);
  g.addColorStop(0, 'rgba(255,255,220,.65)'); g.addColorStop(0.6, 'rgba(255,200,90,.12)'); g.addColorStop(1, 'rgba(255,90,0,.5)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
  if (S.hover && S.hover.t === 'sun') { ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, TAU); ctx.stroke(); }
  ctx.restore();
}

function drawRing(p, x, y, r, front) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.38);
  for (let k = 0; k < 5; k++) {
    const rx = r * (1.6 + k * 0.17), ry = rx * 0.26;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : TAU);
    ctx.strokeStyle = hexA(k % 2 ? '#fff0b0' : p.color, 0.52 - k * 0.07);
    ctx.lineWidth = r * 0.09; ctx.stroke();
  }
  ctx.restore();
}

function drawPlanetFull(i, e) {
  const p = PLANETS[i];
  if (p.al <= 0.01) return;
  const x = p.sx, y = p.sy, r = p.sr, hv = p.hov;
  const focused = i === S.focusIdx;
  ctx.save(); ctx.globalAlpha = p.al;
  glow(x, y, r * (2.3 + hv * 0.8), p.glow, 0.5 + hv * 0.35);
  if (p.ring) drawRing(p, x, y, r, false);

  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  if (p.tex) {
    const tw = r * 4, off = (((p.rot % 1) + 1) % 1) * tw;
    ctx.drawImage(p.tex, x - r - off, y - r, tw, r * 2); ctx.drawImage(p.tex, x - r - off + tw, y - r, tw, r * 2);
  } else { ctx.fillStyle = p.color; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  const lx = Math.cos(p.light), ly = Math.sin(p.light);
  let g = ctx.createLinearGradient(x + lx * r, y + ly * r, x - lx * r, y - ly * r);
  g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(0.45, 'rgba(0,0,10,.04)');
  g.addColorStop(0.8, 'rgba(0,0,12,.72)'); g.addColorStop(1, 'rgba(0,0,12,.92)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,20,.55)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();

  // atmosphere rim on the lit side
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const lw = Math.max(1.5, r * 0.06); ctx.lineWidth = lw;
  const rg = ctx.createLinearGradient(x + lx * r, y + ly * r, x - lx * r, y - ly * r);
  rg.addColorStop(0, hexA(p.glow, 0.9)); rg.addColorStop(0.6, hexA(p.glow, 0));
  ctx.strokeStyle = rg; ctx.beginPath(); ctx.arc(x, y, r - lw / 2, 0, TAU); ctx.stroke();
  ctx.restore();

  if (p.ring) drawRing(p, x, y, r, true);

  if (!focused || e < 0.5) {
    // 3-segment progress arcs
    const arcR = r * (p.ring ? 1.38 : 1.4) + 4;
    ctx.save(); ctx.globalAlpha *= 1 - e; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const a0 = -Math.PI / 2 + k * TAU / 3 + 0.18, a1 = a0 + TAU / 3 - 0.36;
      ctx.strokeStyle = isDone(p.id, k) ? '#6dffb0' : 'rgba(255,255,255,.18)';
      ctx.beginPath(); ctx.arc(x, y, arcR, a0, a1); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= 1 - e;
    const ly2 = y + r * (p.ring ? 2.35 : 1.95) + 8;
    label(p.tag.toUpperCase(), x, ly2, 11 + hv * 2, 0.55 + hv * 0.45, 600, '3px');
    if (hv > 0.05) label(p.name, x, ly2 + 17, 14, hv, 700, '1px');
    ctx.restore();
  }
  ctx.restore();
}

function drawMoonOrbit(p) {
  const ma = smooth((S.focusP - 0.65) / 0.35);
  if (ma < 0.01) return;
  const mrx = G.fr * 2.25 * (0.5 + 0.5 * ma);
  ctx.save(); ctx.globalAlpha = 0.18 * ma; ctx.strokeStyle = '#bcd0ff'; ctx.setLineDash([2, 9]); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(G.fcx, G.fcy, mrx, mrx * 0.36, MTILT, 0, TAU); ctx.stroke();
  ctx.restore();
}

function drawMoon(m, p) {
  if (m.al < 0.01) return;
  const done = isDone(p.id, m.i), r = m.r * (1 + m.hov * 0.28), x = m.x, y = m.y;
  const selected = S.lesson === m.i;
  const dim = S.panelOpen && !selected ? 0.55 : 1;
  ctx.save(); ctx.globalAlpha = m.al * dim;
  glow(x, y, r * (2.4 + m.hov * 1.6), done ? '#6dffb0' : p.glow, 0.5 + m.hov * 0.4 + (selected ? 0.25 : 0));
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, done ? '#9dffc9' : p.color); g.addColorStop(1, done ? '#0f5a36' : '#10122a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = hexA(done ? '#6dffb0' : '#ffffff', 0.35 + m.hov * 0.6);
  ctx.beginPath(); ctx.arc(x, y, r + 4 + Math.sin(time * 3 + m.i) * 1.2, 0, TAU); ctx.stroke();
  label(done ? '✓' : String(m.i + 1), x, y + 1, r * 0.95, 1, 800, '0px');
  label(p.lessons[m.i].title, x, y + r + 20, 12 + m.hov * 2, 0.7 + m.hov * 0.3, 600, '1px');
  ctx.restore();
}

function drawHole() {
  if (!hole.active) return;
  const c = hole.charge, r = 12 + 46 * c, x = mouse.x, y = mouse.y;
  glow(x, y, r * 5, '#7a5cff', 0.35 + c * 0.45);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 4; k++) {
    ctx.save(); ctx.rotate(time * (2.5 - k * 0.4));
    const rx = r * (1.55 + k * 0.45), ry = r * (0.5 + k * 0.13);
    const g = ctx.createLinearGradient(-rx, 0, rx, 0);
    g.addColorStop(0, 'rgba(255,200,120,.95)'); g.addColorStop(0.5, 'rgba(255,90,40,.25)'); g.addColorStop(1, 'rgba(150,90,255,.55)');
    ctx.strokeStyle = g; ctx.lineWidth = Math.max(1.2, r * 0.12 - k * 1.2); ctx.globalAlpha = 0.9 - k * 0.15;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  ctx.save();
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, r * 0.62, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r * 0.64, 0, TAU); ctx.stroke();
  ctx.globalAlpha = 0.25 + c * 0.2; ctx.strokeStyle = '#b9a8ff'; ctx.beginPath(); ctx.arc(x, y, r * 0.9 + Math.sin(time * 9) * 2, 0, TAU); ctx.stroke();
  ctx.restore();
}

function drawWaves() {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const w of waves) {
    const t = w.life, r = w.max * (1 - Math.pow(1 - t, 3));
    ctx.globalAlpha = (1 - t) * 0.9;
    ctx.strokeStyle = '#9fd6ff'; ctx.lineWidth = 2 + (1 - t) * 9;
    ctx.beginPath(); ctx.arc(w.x, w.y, r, 0, TAU); ctx.stroke();
    ctx.globalAlpha = (1 - t) * 0.5; ctx.strokeStyle = '#d6a8ff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(w.x, w.y, r * 0.86, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

function drawShooters() {
  if (!shooters.length) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const s of shooters) {
    const sp = Math.hypot(s.vx, s.vy), tx = s.x - s.vx / sp * 190, ty = s.y - s.vy / sp * 190;
    const g = ctx.createLinearGradient(s.x, s.y, tx, ty);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(120,170,255,0)');
    ctx.globalAlpha = clamp(1.1 - s.life, 0, 1); ctx.strokeStyle = g; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke();
  }
  ctx.restore();
}

function drawTrail() {
  if (trail.length < 2 || mouse.touch) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 1; i < trail.length; i++) {
    const a = trail[i - 1], b = trail[i], age = (time - b.t) / 0.55;
    ctx.strokeStyle = `hsla(${200 + 80 * Math.sin(time * 2 + i * 0.15)},100%,70%,${(1 - age) * 0.85})`;
    ctx.lineWidth = (1 - age) * 9;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  ctx.restore();
}

function drawParticles() {
  if (!parts.length) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const p of parts) {
    const a = clamp(p.life / p.max, 0, 1);
    ctx.globalAlpha = a; ctx.fillStyle = `hsl(${p.hue},100%,68%)`;
    if (p.type === 'dot') { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * a + 0.4, 0, TAU); ctx.fill(); }
    else if (p.type === 'conf') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.size, -p.size * 0.5, p.size * 2, p.size); ctx.restore(); }
    else {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.beginPath();
      for (let k = 0; k < 8; k++) { const rr = k % 2 ? p.size * 0.5 : p.size * 1.8, aa = k * Math.PI / 4; ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
}

/* ---------------------------------------------------------
   Resize + main loop
--------------------------------------------------------- */
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  CX = W / 2; CY = H / 2; U = Math.min(W, H);
  zip.x = zip.x || CX; zip.y = zip.y || CY;
  mouse.sx = mouse.sx || CX; mouse.sy = mouse.sy || CY;
  layoutStars();
  if (nebula) scheduleNebula();
  letterRects = [];
}
window.addEventListener('resize', resize);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
  update(dt); render();
  requestAnimationFrame(frame);
}

resize();
updateHUD();
$('#sound').textContent = muted ? '🔇' : '🔊';
buildAssetsAsync();
requestAnimationFrame(frame);

})();
