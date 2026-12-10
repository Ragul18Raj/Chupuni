/* =========================================================
   CHUPUNI REMARKS — LOGIC
   1. Report card  — reads quiz results saved by the Quiz page
                     ("chupuni.quiz.history" in localStorage)
   2. Compose form — energy meter, chips, counter
   3. The wall     — sticky notes saved in "chupuni.remarks"
   ========================================================= */

(() => {
  const HISTORY_KEY = 'chupuni.quiz.history';
  const REMARKS_KEY = 'chupuni.remarks';
  const TOPIC_NAME = { html: 'HTML', css: 'CSS', js: 'JavaScript', mix: 'Mixed' };

  /* One-line tips for each concept the quiz tests */
  const TIPS = {
    'Semantics':      'Reach for the element that describes the content — <nav>, <main>, <article>, <button> — before a plain <div>.',
    'Page structure': '<head> is for the browser (title, meta, links). <body> is for people. Close every tag in the order you opened it.',
    'Forms':          'Every input needs a <label for="id">. Use the right type (email, date, number) and required for free validation.',
    'Images & media': 'Always write alt text that says what the image means. <img> never gets a closing tag.',
    'Lists':          '<ol> for steps where order matters, <ul> when it doesn\'t. start and reversed tweak the numbering.',
    'Links':          'href is the destination. target="_blank" opens a new tab — add rel="noopener" with it.',
    'Tables':         '<th> for header cells, <td> for data. Use tables for data, never for layout.',
    'Entities':       'Write &lt; and &amp; when you want a literal < or & to show up on the page.',
    'Box model':      'Content → padding → border → margin. Set box-sizing: border-box so width means what you expect.',
    'Specificity':    'Inline > id > class / pseudo-class > element. When two rules tie, the later one wins.',
    'Cascade':        'Same specificity? The last rule in the file wins. Order matters.',
    'Flexbox':        'display: flex on the parent. justify-content = main axis, align-items = cross axis.',
    'Units':          'rem follows the root font size, em follows the parent, % follows the container, vw/vh follow the screen.',
    'Positioning':    'absolute looks for the nearest ancestor that has position set. Give the parent position: relative.',
    'Syntax':         'CSS fails silently. A typo in a property name or a missing semicolon just drops that line.',
    'Grid':           'grid-template-columns: repeat(3, 1fr) = three equal columns. gap does the spacing for you.',
    'Display':        'display: none removes the box. visibility: hidden and opacity: 0 keep the space.',
    'Selectors':      'One colon for states (:hover, :first-child). Two colons for parts (::before, ::placeholder).',
    'Responsive':     'max-width = "this size and smaller", min-width = "this size and bigger". Start mobile-first.',
    'Types':          'typeof gives a string. Remember the classic trap: typeof null is "object".',
    'Type coercion':  '+ with a string joins text. -, *, / turn strings into numbers. Use === to avoid surprises.',
    'Variables':      'Default to const. Use let only when the value really changes. Skip var.',
    'Arrays':         'length is the count; the last index is length − 1. map returns a new array.',
    'Numbers':        'Decimals aren\'t exact in binary. Compare with a small tolerance, or work in whole numbers.',
    'DOM':            'querySelector for one element, querySelectorAll for many. Method names are case-sensitive.',
    'Events':         'el.addEventListener("click", fn) — pass the function, don\'t call it.',
    'Operators':      '= assigns, === compares. x++ adds one.',
    'Objects':        'A missing property is undefined, not an error. Check before you use it.'
  };

  const ENERGY = ['Lost', 'Meh', 'Okay', 'Good', 'On fire'];

  /* ---------- helpers ---------- */
  const $  = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  function read(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function tellParent(type, extra) {
    if (window.parent !== window) window.parent.postMessage({ type, ...extra }, '*');
  }
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2200);
  }
  function shortDate(iso) {
    return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  }
  function ago(iso) {
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 60) return 'just now';
    if (s < 3600) return Math.floor(s / 60) + ' min ago';
    if (s < 86400) return Math.floor(s / 3600) + ' h ago';
    if (s < 86400 * 7) return Math.floor(s / 86400) + ' d ago';
    return shortDate(iso);
  }

  /* =======================================================
     1. REPORT CARD
     ======================================================= */
  let typeTimer;

  function renderReport() {
    const history = read(HISTORY_KEY);
    const empty = history.length === 0;
    $('#report-empty').hidden = !empty;
    $('#report-body').hidden = empty;

    const stamp = $('#stamp');
    if (empty) {
      stamp.classList.add('is-empty');
      stamp.classList.remove('is-stamped');
      $('#stamp-grade').textContent = '–';
      return;
    }

    const scores = history.map(r => pct(r.score, r.total));
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const best = Math.max(...scores);
    const bestStreak = Math.max(...history.map(r => r.bestStreak || 0));
    const answered = history.reduce((s, r) => s + r.total, 0);

    // stamp grade
    const grade = avg >= 90 ? 'A+' : avg >= 80 ? 'A' : avg >= 70 ? 'B+' : avg >= 60 ? 'B' : avg >= 50 ? 'C' : 'D';
    const gradeEl = $('#stamp-grade');
    if (gradeEl.textContent !== grade || stamp.classList.contains('is-empty')) {
      gradeEl.textContent = grade;
      stamp.classList.remove('is-empty', 'is-stamped');
      void stamp.offsetWidth;
      stamp.classList.add('is-stamped');
    }

    // KPIs
    const kpis = [
      { v: history.length, k: 'Rounds played' },
      { v: avg + '%', k: 'Average' },
      { v: best + '%', k: 'Best round', lime: true },
      { v: bestStreak, k: 'Best streak' },
      { v: answered, k: 'Questions' }
    ];
    $('#kpis').innerHTML = kpis.map(x =>
      `<li class="kpi${x.lime ? ' is-lime' : ''}"><b>${x.v}</b><span>${x.k}</span></li>`).join('');

    // per-topic accuracy from every answer ever given
    const answers = history.flatMap(r => r.answers || []);
    const byTopic = {};
    ['html', 'css', 'js'].forEach(t => {
      const list = answers.filter(a => a.topic === t);
      byTopic[t] = { right: list.filter(a => a.right).length, total: list.length };
    });
    const meters = $('#meters');
    meters.innerHTML = Object.entries(byTopic).map(([t, s]) => {
      const p = pct(s.right, s.total);
      const cls = s.total === 0 ? ' is-none' : p < 50 ? ' is-low' : '';
      return `
        <li class="meter${cls}">
          <div class="meter-top">
            <span class="meter-name">${TOPIC_NAME[t]}</span>
            <span class="meter-val">${s.total ? p + '%<small>' + s.right + '/' + s.total + '</small>' : 'not tried'}</span>
          </div>
          <div class="meter-bar"><span class="meter-fill" data-w="${p}"></span></div>
        </li>`;
    }).join('');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $$('.meter-fill').forEach(f => { f.style.width = f.dataset.w + '%'; });
    }));

    drawChart(history.slice(-10), history.length);

    // weak spots = concepts missed most
    const misses = {};
    answers.filter(a => !a.right).forEach(a => { misses[a.tag] = (misses[a.tag] || 0) + 1; });
    const spots = Object.entries(misses).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const spotsEl = $('#spots');
    $('#spot-tip').hidden = true;
    if (!spots.length) {
      spotsEl.innerHTML = '<p class="spots-none">No weak spots yet — clean sheet. Try a longer round to really test it.</p>';
    } else {
      spotsEl.innerHTML = '';
      spots.forEach(([tag, n]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'spot';
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = `<span></span><b>×${n}</b>`;
        b.querySelector('span').textContent = tag;
        b.addEventListener('click', () => {
          const on = b.getAttribute('aria-pressed') !== 'true';
          $$('.spot').forEach(s => s.setAttribute('aria-pressed', 'false'));
          b.setAttribute('aria-pressed', String(on));
          const tip = $('#spot-tip');
          tip.hidden = !on;
          if (on) {
            tip.innerHTML = '<b></b> ';
            tip.querySelector('b').textContent = tag + ':';
            tip.appendChild(document.createTextNode(TIPS[tag] || 'Go back over this one in Study Material.'));
          }
        });
        spotsEl.appendChild(b);
      });
    }

    const tagTopic = {};
    answers.forEach(a => { tagTopic[a.tag] = a.topic; });
    typeNote(trainerNote(history, byTopic, spots, avg, tagTopic));
  }

  /* The trainer's note — written from the numbers, a couple of sentences */
  function trainerNote(history, byTopic, spots, avg, tagTopic) {
    const lines = [];
    const tried = Object.entries(byTopic).filter(([, s]) => s.total >= 3)
      .map(([t, s]) => ({ t, p: pct(s.right, s.total) }))
      .sort((a, b) => b.p - a.p);
    const untried = Object.entries(byTopic).filter(([, s]) => s.total === 0).map(([t]) => TOPIC_NAME[t]);

    if (history.length === 1) lines.push('First round in the books.');

    if (avg >= 85) lines.push('Honestly? You\'re placement-ready on this stuff.');
    else if (tried.length) lines.push(`Strongest in ${TOPIC_NAME[tried[0].t]} (${tried[0].p}%).`);

    if (tried.length > 1) {
      const low = tried[tried.length - 1];
      if (low.p < 70) {
        const weakTag = spots.find(([tag]) => tagTopic[tag] === low.t);
        lines.push(`${TOPIC_NAME[low.t]} needs another pass (${low.p}%)` + (weakTag ? ` — start with ${weakTag[0]}.` : '.'));
      }
    } else if (spots.length && avg < 85) {
      lines.push(`Look again at ${spots[0][0]} — it tripped you up ${spots[0][1]} time${spots[0][1] > 1 ? 's' : ''}.`);
    }

    if (history.length >= 2) {
      const last = pct(history[history.length - 1].score, history[history.length - 1].total);
      const prev = pct(history[history.length - 2].score, history[history.length - 2].total);
      if (last - prev >= 10) lines.push(`Last round was up ${last - prev} points. Keep that going.`);
      else if (prev - last >= 10) lines.push('Dipped a bit last round — it happens. Review the misses and run it back.');
    }

    if (untried.length && untried.length < 3) lines.push(`You haven't touched ${untried.join(' or ')} yet.`);
    if (lines.length < 2) lines.push('Short, regular rounds beat one long cram session.');
    return lines.slice(0, 3).join(' ');
  }

  function typeNote(text) {
    const out = $('#note-text');
    clearTimeout(typeTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { out.textContent = text; return; }
    out.textContent = '';
    let n = 0;
    (function step() {
      out.textContent = text.slice(0, ++n);
      if (n < text.length) typeTimer = setTimeout(step, text[n - 1] === '.' ? 220 : 16);
    })();
  }

  /* Score trail — SVG line + HTML dots (dots stay round at any width) */
  function drawChart(runs, totalRuns) {
    const W = 400, H = 180, PAD = 12;
    const svg = $('#chart-svg');
    const box = $('#chart');
    box.querySelectorAll('.chart-dots, .chart-axis').forEach(n => n.remove());

    const y = p => H - PAD - (p / 100) * (H - PAD * 2);
    const x = i => runs.length === 1 ? W / 2 : PAD + i * ((W - PAD * 2) / (runs.length - 1));
    const pts = runs.map((r, i) => [x(i), y(pct(r.score, r.total))]);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const area = line + ` L ${pts[pts.length - 1][0].toFixed(1)} ${H - PAD} L ${pts[0][0].toFixed(1)} ${H - PAD} Z`;

    svg.innerHTML = `
      <defs>
        <linearGradient id="limeFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c6ff00" stop-opacity=".28"/>
          <stop offset="1" stop-color="#c6ff00" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${[0, 50, 100].map(v => `<line class="grid-line" x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}"/>`).join('')}
      <line class="target" x1="0" x2="${W}" y1="${y(70)}" y2="${y(70)}"/>
      ${runs.length > 1 ? `<path class="area" d="${area}"/>` : ''}
      <path class="line" d="${line}"/>`;

    // draw the line in
    const path = svg.querySelector('.line');
    const len = path.getTotalLength ? path.getTotalLength() : 0;
    if (len) {
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.getBoundingClientRect();
      path.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1)';
      path.style.strokeDashoffset = '0';
    }

    [0, 50, 100].forEach(v => {
      const a = document.createElement('span');
      a.className = 'chart-axis';
      a.style.top = (y(v) / H * 100) + '%';
      a.textContent = v;
      box.appendChild(a);
    });

    const dots = document.createElement('div');
    dots.className = 'chart-dots';
    const tip = $('#chart-tip');
    const first = totalRuns - runs.length + 1;
    runs.forEach((r, i) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'chart-dot';
      d.style.left = (pts[i][0] / W * 100) + '%';
      d.style.top = (pts[i][1] / H * 100) + '%';
      const label = `Round ${first + i} · ${TOPIC_NAME[r.topic] || r.topic} · ${pct(r.score, r.total)}% · ${shortDate(r.date)}`;
      d.setAttribute('aria-label', label);
      const show = () => {
        tip.innerHTML = `<b>#${first + i} ${TOPIC_NAME[r.topic] || r.topic}</b> · ${r.score}/${r.total} · ${shortDate(r.date)}`;
        tip.style.left = d.style.left;
        tip.style.top = d.style.top;
        tip.hidden = false;
      };
      d.addEventListener('mouseenter', show);
      d.addEventListener('focus', show);
      d.addEventListener('mouseleave', () => { tip.hidden = true; });
      d.addEventListener('blur', () => { tip.hidden = true; });
      dots.appendChild(d);
    });
    box.appendChild(dots);
  }

  $('#go-quiz').addEventListener('click', () => tellParent('chupuni:open', { panel: 'quiz' }));
  $('#clear-history').addEventListener('click', () => {
    if (!confirm('Reset all your saved quiz results on this device? This can\'t be undone.')) return;
    try { localStorage.removeItem(HISTORY_KEY); } catch (e) { /* ignore */ }
    renderReport();
    tellParent('chupuni:score');
    toast('Quiz history cleared.');
  });

  /* =======================================================
     2. COMPOSE FORM
     ======================================================= */
  const form = $('#remark-form');
  const energyBox = $('#energy');
  const energyWord = $('#energy-word');
  let energy = 0;

  ENERGY.forEach((word, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'energy-bar';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.setAttribute('aria-label', `${n + 1} of 5 — ${word}`);
    b.tabIndex = n === 0 ? 0 : -1;
    b.addEventListener('click', () => setEnergy(n + 1));
    b.addEventListener('mouseenter', () => previewEnergy(n + 1));
    energyBox.appendChild(b);
  });
  energyBox.addEventListener('mouseleave', () => previewEnergy(0));
  energyBox.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setEnergy(Math.min(5, Math.max(1, (energy || 0) + step)));
    $$('.energy-bar')[energy - 1].focus();
  });

  function paintEnergy(level, cls) {
    $$('.energy-bar').forEach((b, n) => b.classList.toggle(cls, n < level));
  }
  function previewEnergy(level) {
    paintEnergy(level, 'is-preview');
    energyWord.textContent = level ? ENERGY[level - 1] : (energy ? ENERGY[energy - 1] : 'Tap a bar');
    energyWord.classList.toggle('is-set', !!(level || energy));
  }
  function setEnergy(level) {
    energy = level;
    paintEnergy(level, 'is-lit');
    paintEnergy(0, 'is-preview');
    $$('.energy-bar').forEach((b, n) => {
      b.setAttribute('aria-checked', String(n === level - 1));
      b.tabIndex = n === level - 1 ? 0 : -1;
    });
    energyWord.textContent = level ? ENERGY[level - 1] : 'Tap a bar';
    energyWord.classList.toggle('is-set', !!level);
  }

  function singleSelect(groupSel, onPick) {
    $$(groupSel + ' .chip').forEach(c => c.addEventListener('click', () => {
      $$(groupSel + ' .chip').forEach(x => x.setAttribute('aria-checked', String(x === c)));
      if (onPick) onPick(c.dataset.value);
    }));
  }
  singleSelect('#topic-chips');
  $$('#tag-chips .chip').forEach(c => c.addEventListener('click', () => {
    c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
  }));

  const text = $('#remark-text');
  const counter = $('#counter');
  const MAX = 280, C = 2 * Math.PI * 9;
  function updateCounter() {
    const left = MAX - text.value.length;
    $('#counter-num').textContent = left;
    $('#counter-ring').style.strokeDashoffset = String(C * (left / MAX));
    counter.classList.toggle('is-near', left <= 30);
  }
  text.addEventListener('input', () => { updateCounter(); $('#form-error').hidden = true; });
  updateCounter();

  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = text.value.trim();
    const err = $('#form-error');
    let problem = '';
    if (!energy) problem = 'Pick a session energy first — tap one of the bars.';
    else if (msg.length < 3) problem = 'Write a few words — even “more examples please” helps.';
    if (problem) {
      err.textContent = problem;
      err.hidden = false;
      form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
      return;
    }

    const note = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      date: new Date().toISOString(),
      energy,
      topic: $('#topic-chips .chip[aria-checked="true"]').dataset.value,
      tags: $$('#tag-chips .chip[aria-pressed="true"]').map(c => c.textContent.trim()),
      text: msg,
      name: $('#remark-name').value.trim() || 'Anonymous learner',
      plus: 0,
      plussed: false
    };
    const notes = read(REMARKS_KEY);
    notes.push(note);
    if (!write(REMARKS_KEY, notes)) { toast('Couldn\'t save — browser storage is blocked.'); return; }

    // reset the form (keep the name for next time)
    text.value = '';
    updateCounter();
    setEnergy(0);
    $$('#tag-chips .chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
    err.hidden = true;

    // make sure the new note is visible
    wallFilter = 'All';
    $$('#wall-filter .chip').forEach(c => c.setAttribute('aria-checked', String(c.dataset.value === 'All')));
    $('#wall-sort').value = 'new';
    renderWall(note.id);
    toast('Pinned to the wall.');
    $('#wall').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* =======================================================
     3. THE WALL
     ======================================================= */
  let wallFilter = 'All';
  singleSelect('#wall-filter', v => { wallFilter = v; renderWall(); });
  $('#wall-sort').addEventListener('change', () => renderWall());

  // stable look for each note from its id
  function hash(s) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }

  function renderWall(newId) {
    const all = read(REMARKS_KEY);
    let notes = all.filter(n => wallFilter === 'All' || n.topic === wallFilter);
    const sort = $('#wall-sort').value;
    notes.sort((a, b) =>
      sort === 'top' ? (b.plus - a.plus) || (new Date(b.date) - new Date(a.date)) :
      sort === 'energy' ? (b.energy - a.energy) || (new Date(b.date) - new Date(a.date)) :
      new Date(b.date) - new Date(a.date));

    $('#wall-count').textContent = all.length + (all.length === 1 ? ' note' : ' notes');
    const empty = $('#wall-empty');
    empty.hidden = notes.length > 0;
    empty.querySelector('p').textContent = all.length ? 'Nothing under this filter.' : 'The wall is empty.';
    empty.querySelector('span').textContent = all.length ? 'Try another topic.' : 'Be the first to pin something up there.';

    const wall = $('#wall');
    wall.innerHTML = '';
    notes.forEach(n => {
      const h = hash(n.id);
      const card = document.createElement('article');
      card.className = 'sticky ' + ['v-white', 'v-lime', 'v-black'][h % 3] + (n.id === newId ? ' is-new' : '');
      card.style.setProperty('--tilt', ((h % 50) / 10 - 2.5).toFixed(1) + 'deg');
      card.innerHTML = `
        <div class="sticky-top">
          <span class="sticky-topic"></span>
          <span class="mini-energy" title="Energy: ${ENERGY[n.energy - 1]}" aria-label="Energy ${n.energy} of 5">
            ${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n.energy ? 'on' : ''}"></i>`).join('')}
          </span>
        </div>
        <p class="sticky-text"></p>
        ${n.tags.length ? '<div class="sticky-tags"></div>' : ''}
        <div class="sticky-foot">
          <span class="sticky-who"><b></b> · ${ago(n.date)}</span>
          <span class="sticky-actions">
            <button type="button" class="plus" aria-pressed="${n.plussed}" aria-label="Plus one this note">+1 <span>${n.plus}</span></button>
            <button type="button" class="del" aria-label="Remove this note">&times;</button>
          </span>
        </div>`;
      card.querySelector('.sticky-topic').textContent = n.topic;
      card.querySelector('.sticky-text').textContent = n.text;
      card.querySelector('.sticky-who b').textContent = n.name;
      const tags = card.querySelector('.sticky-tags');
      if (tags) n.tags.forEach(t => { const s = document.createElement('span'); s.textContent = '#' + t.toLowerCase().replace(/\s+/g, '-'); tags.appendChild(s); });

      card.querySelector('.plus').addEventListener('click', () => {
        const list = read(REMARKS_KEY);
        const item = list.find(x => x.id === n.id);
        if (!item) return;
        item.plussed = !item.plussed;
        item.plus = Math.max(0, item.plus + (item.plussed ? 1 : -1));
        write(REMARKS_KEY, list);
        const btn = card.querySelector('.plus');
        btn.setAttribute('aria-pressed', String(item.plussed));
        btn.querySelector('span').textContent = item.plus;
      });
      card.querySelector('.del').addEventListener('click', () => {
        if (!confirm('Remove this note from the wall?')) return;
        write(REMARKS_KEY, read(REMARKS_KEY).filter(x => x.id !== n.id));
        card.classList.add('is-leaving');
        setTimeout(() => renderWall(), 340);
      });
      wall.appendChild(card);
    });
  }

  /* =======================================================
     MESSAGES / KEYS / START
     ======================================================= */
  window.addEventListener('message', e => {
    if (e.data && e.data.type === 'chupuni:shown') { renderReport(); renderWall(); }
  });
  window.addEventListener('storage', e => {
    if (e.key === HISTORY_KEY) renderReport();
    if (e.key === REMARKS_KEY) renderWall();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') tellParent('chupuni:close');
  });

  renderReport();
  renderWall();
})();
