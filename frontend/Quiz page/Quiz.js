/* =========================================================
   CHUPUNI QUIZ — LOGIC
   Screens: setup → play → result
   Results are saved to localStorage ("chupuni.quiz.history")
   so the Remarks page and the home page can read them.
   Questions live in questions.js (window.QUIZ_BANK).
   ========================================================= */

(() => {
  const HISTORY_KEY = 'chupuni.quiz.history';
  const SECONDS = 25;                       // per question when the timer is on
  const RING = 2 * Math.PI * 19;            // timer circle length (r = 19)
  const BIG_RING = 2 * Math.PI * 52;        // result circle length (r = 52)

  const TOPICS = {
    html: { name: 'HTML',       glyph: '</>' },
    css:  { name: 'CSS',        glyph: '{ }' },
    js:   { name: 'JavaScript', glyph: '()=>' },
    mix:  { name: 'Mixed bag',  glyph: '✱' }
  };
  const TYPE_LABEL = { mcq: 'Pick it', output: 'Predict it', bug: 'Spot the bug' };
  const KEYS = ['A', 'B', 'C', 'D'];

  // Tag every question with its topic so mixed rounds remember where it came from
  const BANK = {};
  Object.keys(window.QUIZ_BANK).forEach(topic => {
    BANK[topic] = window.QUIZ_BANK[topic].map((q, n) => ({ ...q, topic, id: topic + '-' + n }));
  });
  BANK.mix = [...BANK.html, ...BANK.css, ...BANK.js];

  /* ---------- tiny helpers ---------- */
  const $  = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const pad = n => String(n).padStart(2, '0');
  const shuffle = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const escapeHTML = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function readHistory() {
    try {
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      return Array.isArray(h) ? h : [];
    } catch (e) { return []; }
  }
  function saveHistory(entry) {
    const h = readHistory();
    h.push(entry);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(-60))); } catch (e) { /* storage full or blocked */ }
  }
  function tellParent(type, extra) {
    if (window.parent !== window) window.parent.postMessage({ type, ...extra }, '*');
  }

  /* Hand-rolled syntax colours for the code blocks */
  function highlight(code) {
    const re = /(&lt;\/?[\w-]+|\/?&gt;)|("[^"\n]*"|'[^'\n]*')|\b(const|let|var|if|else|for|return|function|typeof|new)\b|([a-z-]+)(?=\s*:\s)|\b(\d+(?:\.\d+)?)\b/g;
    return escapeHTML(code).replace(re, (m, tag, str, key, prop, num) => {
      if (tag)  return `<span class="tok-tag">${m}</span>`;
      if (str)  return `<span class="tok-str">${m}</span>`;
      if (key)  return `<span class="tok-key">${m}</span>`;
      if (prop) return `<span class="tok-attr">${m}</span>`;
      if (num)  return `<span class="tok-num">${m}</span>`;
      return m;
    });
  }

  /* =======================================================
     SETUP SCREEN
     ======================================================= */
  const config = { topic: 'html', length: 10, timer: true };

  function bestFor(topic) {
    const runs = readHistory().filter(r => r.topic === topic);
    if (!runs.length) return null;
    return Math.max(...runs.map(r => Math.round((r.score / r.total) * 100)));
  }

  function buildTopicCards() {
    const grid = $('#topic-grid');
    grid.setAttribute('role', 'radiogroup');
    grid.setAttribute('aria-label', 'Topic');
    grid.innerHTML = '';
    Object.entries(TOPICS).forEach(([key, t]) => {
      const best = bestFor(key);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-card';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(config.topic === key));
      btn.dataset.topic = key;
      btn.innerHTML = `
        <span class="topic-check" aria-hidden="true">✓</span>
        <span class="topic-glyph" aria-hidden="true">${escapeHTML(t.glyph)}</span>
        <span class="topic-name">${t.name}</span>
        <span class="topic-meta">${BANK[key].length} questions${best !== null ? ' · best ' + best + '%' : ''}</span>`;
      btn.addEventListener('click', () => {
        config.topic = key;
        $$('.topic-card').forEach(c => c.setAttribute('aria-checked', String(c === btn)));
      });
      grid.appendChild(btn);
    });
  }

  function wireSegmented(groupSel, onPick) {
    $$(groupSel + ' button').forEach(btn => {
      btn.addEventListener('click', () => {
        $$(groupSel + ' button').forEach(b => b.setAttribute('aria-checked', String(b === btn)));
        onPick(btn);
      });
    });
  }
  wireSegmented('#length-options', btn => {
    config.length = btn.dataset.length === 'all' ? 'all' : Number(btn.dataset.length);
  });

  const timerToggle = $('#timer-toggle');
  const timerText = $('.switch-text b');
  timerToggle.addEventListener('change', () => {
    config.timer = timerToggle.checked;
    timerText.textContent = config.timer ? 'Timer on' : 'Timer off';
  });

  $('#start-btn').addEventListener('click', startRound);

  function showScreen(name) {
    $$('.screen').forEach(s => s.classList.toggle('is-active', s.id === 'screen-' + name));
    window.scrollTo(0, 0);
  }

  /* =======================================================
     PLAY SCREEN
     ======================================================= */
  let round = null;
  let tickId = null;

  const el = {
    index: $('#q-index'), total: $('#q-total'), topic: $('#hud-topic'),
    track: $('#track'), streakBox: $('#hud-streak'), streak: $('#streak-value'),
    points: $('#points-value'), timer: $('#timer'), timerFg: $('#timer-fg'), timerVal: $('#timer-value'),
    card: $('#card'), typeTag: $('#type-tag'), concept: $('#concept-tag'), question: $('#question'),
    code: $('#code'), bug: $('#bug-code'), options: $('#options'),
    feedback: $('#feedback'), fbTitle: $('#feedback-title'), fbWhy: $('#feedback-why'),
    fifty: $('#fifty-btn'), swap: $('#swap-btn'), next: $('#next-btn'),
    paused: $('#paused')
  };

  function startRound() {
    const pool = shuffle(BANK[config.topic]);
    const count = config.length === 'all' ? pool.length : Math.min(config.length, pool.length);
    round = {
      questions: pool.slice(0, count),
      spares: pool.slice(count),
      i: 0,
      results: [],
      points: 0,
      streak: 0,
      bestStreak: 0,
      fiftyUsed: false,
      swapUsed: false,
      answered: false,
      paused: false
    };
    el.total.textContent = pad(count);
    el.topic.textContent = TOPICS[config.topic].name;
    el.timer.classList.toggle('is-off', !config.timer);
    el.points.textContent = '0';
    el.track.innerHTML = round.questions.map(() => '<li></li>').join('');
    updateStreak();
    showScreen('play');
    renderQuestion();
  }

  function current() { return round.questions[round.i]; }

  function renderQuestion() {
    const q = current();
    round.answered = false;
    round.order = shuffle([0, 1, 2, 3]).slice(0, (q.options || []).length);

    el.index.textContent = pad(round.i + 1);
    $$('#track li').forEach((li, n) => li.classList.toggle('is-current', n === round.i));

    el.typeTag.textContent = TYPE_LABEL[q.type];
    el.concept.textContent = (round.questions.length && config.topic === 'mix' ? TOPICS[q.topic].name + ' · ' : '') + q.tag;
    el.question.textContent = q.q;

    // code block for "output" questions
    el.code.hidden = !q.code;
    if (q.code) el.code.querySelector('code').innerHTML = highlight(q.code);

    // clickable tokens for "bug" questions
    el.bug.hidden = q.type !== 'bug';
    el.bug.classList.remove('is-done');
    el.bug.innerHTML = '';
    if (q.type === 'bug') {
      q.tokens.forEach((tok, n) => {
        if (!tok.trim()) { el.bug.appendChild(document.createTextNode(tok)); return; }
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'bug-tok' + tokenClass(tok);
        b.textContent = tok;
        b.dataset.index = n;
        b.setAttribute('aria-label', 'Code piece: ' + tok.trim());
        b.addEventListener('click', () => answer(n, b));
        el.bug.appendChild(b);
      });
    }

    // answer buttons
    el.options.innerHTML = '';
    el.options.hidden = q.type === 'bug';
    if (q.type !== 'bug') {
      round.order.forEach((orig, pos) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option' + (q.mono || q.type === 'output' ? ' is-mono' : '');
        b.dataset.orig = orig;
        b.innerHTML = `<span class="option-key">${KEYS[pos]}</span><span class="option-text"></span><span class="option-mark" aria-hidden="true"></span>`;
        b.querySelector('.option-text').textContent = q.options[orig];
        b.addEventListener('click', () => answer(orig, b));
        el.options.appendChild(b);
      });
    }

    el.feedback.hidden = true;
    el.feedback.classList.remove('is-right');
    el.next.disabled = true;
    el.next.innerHTML = round.i === round.questions.length - 1
      ? 'Finish <span aria-hidden="true">&#10003;</span>'
      : 'Next <span aria-hidden="true">&rarr;</span>';
    updateLifelines();

    el.card.classList.remove('is-in');
    void el.card.offsetWidth;                 // restart the slide-in animation
    el.card.classList.add('is-in');

    round.qStart = performance.now();
    round.pausedMs = 0;
    startTimer();
  }

  function tokenClass(tok) {
    if (/^<\/?/.test(tok.trim())) return ' tok-tag';
    if (/^["'=]/.test(tok.trim()) || /="/.test(tok)) return ' tok-str';
    if (/^(if|const|let|var|document)$/.test(tok)) return ' tok-key';
    return '';
  }

  function updateLifelines() {
    const q = current();
    el.fifty.disabled = round.fiftyUsed || round.answered || q.type === 'bug';
    el.swap.disabled  = round.swapUsed || round.answered || round.spares.length === 0;
    el.fifty.classList.toggle('is-used', round.fiftyUsed);
    el.swap.classList.toggle('is-used', round.swapUsed);
    el.fifty.title = q.type === 'bug' && !round.fiftyUsed ? "50 / 50 doesn't work on Spot the bug" : 'Remove two wrong answers (F)';
  }

  function updateStreak() {
    el.streak.textContent = round.streak;
    el.streakBox.classList.toggle('is-hot', round.streak >= 3);
  }

  /* ---------- timer ---------- */
  function startTimer() {
    clearInterval(tickId);
    if (!config.timer) return;
    round.deadline = performance.now() + SECONDS * 1000;
    drawTimer(SECONDS);
    tickId = setInterval(tick, 100);
  }
  function tick() {
    const left = Math.max(0, (round.deadline - performance.now()) / 1000);
    drawTimer(left);
    if (left <= 0) {
      clearInterval(tickId);
      answer(-1, null);                       // ran out of time
    }
  }
  function drawTimer(left) {
    el.timerVal.textContent = Math.ceil(left);
    el.timerFg.style.strokeDashoffset = String(RING * (1 - left / SECONDS));
    el.timer.classList.toggle('is-low', left <= 5 && left > 0);
  }
  function timeLeft() {
    return config.timer ? Math.max(0, (round.deadline - performance.now()) / 1000) : 0;
  }

  function pause() {
    if (!round || round.answered || round.paused || !$('#screen-play').classList.contains('is-active')) return;
    round.paused = true;
    round.pauseAt = performance.now();
    clearInterval(tickId);
    el.paused.hidden = false;
  }
  function resume() {
    if (!round || !round.paused) return;
    const gap = performance.now() - round.pauseAt;
    round.paused = false;
    round.pausedMs += gap;
    round.deadline += gap;
    el.paused.hidden = true;
    if (config.timer) tickId = setInterval(tick, 100);
  }
  $('#resume-btn').addEventListener('click', resume);

  /* ---------- answering ---------- */
  function answer(choice, pickedEl) {
    if (!round || round.answered || round.paused) return;
    round.answered = true;
    clearInterval(tickId);

    const q = current();
    const right = choice === q.answer;
    const left = timeLeft();
    const secs = (performance.now() - round.qStart - round.pausedMs) / 1000;

    let gained = 0;
    if (right) {
      round.streak += 1;
      round.bestStreak = Math.max(round.bestStreak, round.streak);
      gained = 100
        + (config.timer ? Math.round(50 * left / SECONDS) : 0)
        + Math.min(round.streak - 1, 5) * 10;
      round.points += gained;
    } else {
      round.streak = 0;
    }
    round.results.push({ q, choice, right, secs, timedOut: choice === -1, gained });
    updateStreak();

    // mark the answers
    if (q.type === 'bug') {
      el.bug.classList.add('is-done');
      $$('.bug-tok').forEach(b => {
        b.disabled = true;
        const n = Number(b.dataset.index);
        if (n === q.answer) b.classList.add('is-right');
        if (n === choice && !right) b.classList.add('is-wrong');
      });
    } else {
      $$('.option').forEach(b => {
        b.disabled = true;
        const orig = Number(b.dataset.orig);
        const mark = b.querySelector('.option-mark');
        if (orig === q.answer) { b.classList.add('is-right'); mark.textContent = '✓'; }
        else if (orig === choice) { b.classList.add('is-wrong'); mark.textContent = '✕'; }
        else b.classList.add('is-dim');
      });
    }

    // feedback text
    const quips = right
      ? (round.streak >= 3 ? [`${round.streak} in a row. Okay, show-off.`, `Streak ×${round.streak}. Keep cooking.`] : ['Correct!', 'Nailed it.', 'Clean.', 'Yep, that’s it.'])
      : (choice === -1 ? ['Time’s up!'] : ['Not quite.', 'Close, but no.', 'Nope — here’s why.']);
    el.fbTitle.textContent = quips[Math.floor(Math.random() * quips.length)] + (right ? `  +${gained}` : '');
    el.fbWhy.textContent = q.why;
    el.feedback.classList.toggle('is-right', right);
    el.feedback.hidden = false;

    // points + effects
    el.points.textContent = round.points;
    if (right) {
      el.points.classList.remove('bump'); void el.points.offsetWidth; el.points.classList.add('bump');
      burstFrom(pickedEl || el.card);
    } else {
      el.card.classList.remove('shake'); void el.card.offsetWidth; el.card.classList.add('shake');
    }

    const seg = $$('#track li')[round.i];
    seg.classList.remove('is-current');
    seg.classList.add(right ? 'is-right' : 'is-wrong');

    updateLifelines();
    el.next.disabled = false;
    el.next.focus({ preventScroll: true });
  }

  function useFifty() {
    const q = current();
    if (round.fiftyUsed || round.answered || q.type === 'bug') return;
    round.fiftyUsed = true;
    const wrong = shuffle($$('.option').filter(b => Number(b.dataset.orig) !== q.answer)).slice(0, 2);
    wrong.forEach(b => { b.classList.add('is-gone'); b.disabled = true; });
    updateLifelines();
  }

  function useSwap() {
    if (round.swapUsed || round.answered || !round.spares.length) return;
    round.swapUsed = true;
    round.questions[round.i] = round.spares.pop();
    renderQuestion();
  }

  function next() {
    if (!round.answered) return;
    round.i += 1;
    if (round.i >= round.questions.length) finish();
    else renderQuestion();
  }

  el.fifty.addEventListener('click', useFifty);
  el.swap.addEventListener('click', useSwap);
  el.next.addEventListener('click', next);

  /* ---------- little lime burst on a correct answer ---------- */
  function burstFrom(target) {
    const box = target.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const layer = $('#burst');
    for (let n = 0; n < 18; n++) {
      const bit = document.createElement('i');
      const angle = (Math.PI * 2 * n) / 18 + Math.random() * .4;
      const dist = 60 + Math.random() * 90;
      bit.style.left = x + 'px';
      bit.style.top = y + 'px';
      bit.style.setProperty('--x', Math.cos(angle) * dist + 'px');
      bit.style.setProperty('--y', Math.sin(angle) * dist + 'px');
      bit.style.setProperty('--r', Math.random() * 360 + 'deg');
      layer.appendChild(bit);
      setTimeout(() => bit.remove(), 1000);
    }
  }

  /* =======================================================
     RESULT SCREEN
     ======================================================= */
  const RANKS = [
    { min: 90, title: 'Senior dev <span class="hl">energy.</span>', eyebrow: '> exit code 0 — flawless' },
    { min: 75, title: 'Ship <span class="hl">it.</span>',            eyebrow: '> build passed' },
    { min: 50, title: 'Works on my <span class="hl">machine.</span>', eyebrow: '> build passed, with warnings' },
    { min: 25, title: 'Needs a <span class="hl">refactor.</span>',    eyebrow: '> 3 tests failing' },
    { min: 0,  title: '404: score <span class="hl">not found.</span>', eyebrow: '> exit code 1 — try again' }
  ];

  function finish() {
    const total = round.questions.length;
    const score = round.results.filter(r => r.right).length;
    const pct = Math.round((score / total) * 100);
    const avg = round.results.reduce((s, r) => s + r.secs, 0) / total;
    const lifelines = (round.fiftyUsed ? 1 : 0) + (round.swapUsed ? 1 : 0);

    saveHistory({
      date: new Date().toISOString(),
      topic: config.topic,
      total, score,
      points: round.points,
      bestStreak: round.bestStreak,
      avgTime: Math.round(avg * 10) / 10,
      timer: config.timer,
      answers: round.results.map(r => ({ topic: r.q.topic, tag: r.q.tag, type: r.q.type, right: r.right }))
    });
    tellParent('chupuni:score');

    const rank = RANKS.find(r => pct >= r.min);
    $('#result-title').innerHTML = rank.title;
    $('#result-eyebrow').textContent = rank.eyebrow;
    $('#result-line').textContent =
      `You got ${score} of ${total} right in ${TOPICS[config.topic].name}` +
      (round.bestStreak > 1 ? `, with a best streak of ${round.bestStreak}.` : '.');

    const stats = [
      { v: score, k: 'Correct' },
      { v: total - score, k: 'Missed' },
      { v: round.points, k: 'Points', lime: true },
      { v: round.bestStreak, k: 'Best streak' },
      { v: avg.toFixed(1) + 's', k: 'Avg time' },
      { v: lifelines + '/2', k: 'Lifelines' }
    ];
    $('#stat-row').innerHTML = stats.map(s =>
      `<li class="stat${s.lime ? ' is-lime' : ''}"><b>${s.v}</b><span>${s.k}</span></li>`).join('');

    buildReview();
    showScreen('result');

    // animate the ring and count the number up
    const ring = $('#ring-fg');
    ring.style.transition = 'none';
    ring.style.strokeDashoffset = String(BIG_RING);
    void ring.offsetWidth;
    ring.style.transition = '';
    requestAnimationFrame(() => { ring.style.strokeDashoffset = String(BIG_RING * (1 - pct / 100)); });
    const out = $('#score-pct');
    const t0 = performance.now();
    (function count(now) {
      const p = Math.min(1, (now - t0) / 1200);
      out.textContent = Math.round(pct * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(count);
    })(t0);

    if (pct >= 75) setTimeout(() => burstFrom($('.score-ring')), 900);
  }

  function describe(q, choice) {
    if (choice === -1) return null;
    return q.type === 'bug' ? q.tokens[choice].trim() : q.options[choice];
  }

  function buildReview() {
    const list = $('#review-list');
    list.innerHTML = '';
    round.results.forEach((r, n) => {
      const li = document.createElement('li');
      li.className = 'review-item ' + (r.right ? 'is-right' : 'is-wrong');
      li.dataset.state = r.right ? 'right' : 'wrong';
      const yours = describe(r.q, r.choice);
      const correct = describe(r.q, r.q.answer);
      li.innerHTML = `
        <details>
          <summary>
            <span class="review-badge">${r.right ? '✓' : (r.timedOut ? '⏱' : '✕')}</span>
            <span class="review-q"></span>
            <span class="review-tag">${pad(n + 1)} · ${escapeHTML(r.q.tag)}</span>
          </summary>
          <div class="review-body">
            ${r.q.code ? `<pre class="code review-code"><code>${highlight(r.q.code)}</code></pre>` : ''}
            <p class="yours${r.right ? '' : ' is-wrong'}">Your answer: ${yours === null ? '<em>ran out of time</em>' : '<code></code>'}</p>
            ${r.right ? '' : '<p class="correct">Correct: <code></code></p>'}
            <p class="why"></p>
          </div>
        </details>`;
      li.querySelector('.review-q').textContent = r.q.q;
      const codes = li.querySelectorAll('p code');
      let c = 0;
      if (yours !== null) codes[c++].textContent = yours;
      if (!r.right) codes[c].textContent = correct;
      li.querySelector('.why').textContent = r.q.why;
      list.appendChild(li);
    });
    $$('#review-filter button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.filter === 'all')));
  }

  wireSegmented('#review-filter', btn => {
    const f = btn.dataset.filter;
    $$('.review-item').forEach(li => { li.hidden = f !== 'all' && li.dataset.state !== f; });
  });

  $('#retry-btn').addEventListener('click', startRound);
  $('#new-btn').addEventListener('click', () => { buildTopicCards(); showScreen('setup'); });
  $('#remarks-btn').addEventListener('click', () => tellParent('chupuni:open', { panel: 'remarks' }));

  /* =======================================================
     KEYBOARD + MESSAGES FROM THE HOME PAGE
     ======================================================= */
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.toLowerCase();
    const onPlay = $('#screen-play').classList.contains('is-active');
    const onSetup = $('#screen-setup').classList.contains('is-active');

    if (e.key === 'Escape') { tellParent('chupuni:close'); return; }

    if (onSetup && e.key === 'Enter' && !e.target.closest('button, input')) { startRound(); return; }

    if (!onPlay || !round) return;
    if (round.paused) { if (e.key === 'Enter') { e.preventDefault(); resume(); } return; }

    const pick = ['1', '2', '3', '4'].indexOf(key) !== -1 ? Number(key) - 1 : ['a', 'b', 'c', 'd'].indexOf(key);
    if (pick >= 0 && !round.answered && current().type !== 'bug') {
      const btn = $$('.option')[pick];
      if (btn && !btn.disabled) btn.click();
      return;
    }
    if (key === 'f') useFifty();
    if (key === 's') useSwap();
    if (e.key === 'Enter' && round.answered && e.target !== el.next) { e.preventDefault(); next(); }
  });

  window.addEventListener('message', e => {
    const type = e.data && e.data.type;
    if (type === 'chupuni:hidden') pause();
    if (type === 'chupuni:shown' && $('#screen-setup').classList.contains('is-active')) buildTopicCards();
  });

  buildTopicCards();
})();
