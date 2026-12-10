/* =========================================================
   CHUPUNI LEARNING ACADEMY — FRONT PAGE SCRIPT
   Opens the slide-in panel for the clicked menu button and
   shows the matching <section id="panel-...">.
   Close with: the × button, the Esc key, or clicking the
   dark area outside the panel.
   Extras:
   - keys 1–4 open the sections
   - pages inside the panel (Quiz, Remarks) can talk to this
     page with postMessage: close the panel, update the score
   ========================================================= */

const panel      = document.getElementById('panel');
const overlay    = document.getElementById('overlay');
const closeBtn   = document.getElementById('panel-close');
const titleEl    = document.getElementById('panel-title');
const kickerEl   = document.getElementById('panel-kicker');
const menuBtns   = document.querySelectorAll('.menu-btn');
const sections   = document.querySelectorAll('.panel-section');

let activeBtn = null;

function openPanel(name, btn) {
  const target = document.getElementById('panel-' + name);
  if (!target) return;

  // Show only the chosen section
  sections.forEach(section => { section.hidden = section !== target; });

  // Panel heading comes from the section's data attributes
  titleEl.textContent  = target.dataset.title || name;
  kickerEl.textContent = target.dataset.num || '';

  // Mark which button is active
  menuBtns.forEach(b => b.setAttribute('aria-expanded', 'false'));
  btn.setAttribute('aria-expanded', 'true');
  activeBtn = btn;

  panel.querySelector('.panel-body').scrollTop = 0;
  panel.classList.add('is-open');
  overlay.classList.add('is-visible');
  document.body.classList.add('panel-open');
  closeBtn.focus({ preventScroll: true });

  // Tell a page inside the panel that it is on screen again,
  // so it can refresh (e.g. Remarks re-reads the latest quiz results)
  const frame = target.querySelector('iframe');
  if (frame && frame.contentWindow) {
    frame.contentWindow.postMessage({ type: 'chupuni:shown' }, '*');
  }
}

function closePanel() {
  // Let the page inside know it went off screen (Quiz pauses its timer)
  sections.forEach(section => {
    const frame = section.querySelector('iframe');
    if (!section.hidden && frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ type: 'chupuni:hidden' }, '*');
    }
  });

  panel.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  document.body.classList.remove('panel-open');

  if (activeBtn) {
    activeBtn.setAttribute('aria-expanded', 'false');
    activeBtn.focus({ preventScroll: true });   // return focus to the button that opened it
    activeBtn = null;
  }
  refreshScore();
}

menuBtns.forEach(btn => {
  btn.addEventListener('click', () => openPanel(btn.dataset.panel, btn));
});

closeBtn.addEventListener('click', closePanel);
overlay.addEventListener('click', closePanel);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && panel.classList.contains('is-open')) {
    closePanel();
    return;
  }
  // 1–4 open a section (ignored while typing or while the panel is open)
  if (panel.classList.contains('is-open') || event.ctrlKey || event.metaKey || event.altKey) return;
  const index = Number(event.key) - 1;
  if (index >= 0 && index < menuBtns.length) {
    const btn = menuBtns[index];
    openPanel(btn.dataset.panel, btn);
  }
});

/* ---------- Messages from the pages inside the panel ---------- */
window.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'chupuni:close' && panel.classList.contains('is-open')) closePanel();
  if (data.type === 'chupuni:score') refreshScore();
  if (data.type === 'chupuni:open') {
    // e.g. the Quiz result screen's "See my remarks" button
    const btn = document.querySelector('.menu-btn[data-panel="' + data.panel + '"]');
    if (btn) openPanel(data.panel, btn);
  }
});

/* ---------- Best quiz score chip in the top bar ---------- */
const scoreChip  = document.getElementById('topbar-score');
const scoreValue = document.getElementById('topbar-score-value');

function refreshScore() {
  let history = [];
  try { history = JSON.parse(localStorage.getItem('chupuni.quiz.history') || '[]'); } catch (e) { history = []; }
  if (!Array.isArray(history) || history.length === 0) { scoreChip.hidden = true; return; }

  const best = Math.max(...history.map(a => Math.round((a.score / a.total) * 100) || 0));
  scoreValue.textContent = best + '%';
  scoreChip.hidden = false;
}

window.addEventListener('storage', event => {
  if (event.key === 'chupuni.quiz.history') refreshScore();
});
refreshScore();
