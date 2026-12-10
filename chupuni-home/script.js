/* =========================================================
   CHUPUNI LEARNING WEBSITE — FRONT PAGE SCRIPT
   Opens the slide-in panel for the clicked menu button and
   shows the matching <section id="panel-...">.
   Close with: the × button, the Esc key, or clicking the
   dark area outside the panel.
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
}

function closePanel() {
  panel.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  document.body.classList.remove('panel-open');

  if (activeBtn) {
    activeBtn.setAttribute('aria-expanded', 'false');
    activeBtn.focus({ preventScroll: true });   // return focus to the button that opened it
    activeBtn = null;
  }
}

menuBtns.forEach(btn => {
  btn.addEventListener('click', () => openPanel(btn.dataset.panel, btn));
});

closeBtn.addEventListener('click', closePanel);
overlay.addEventListener('click', closePanel);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && panel.classList.contains('is-open')) closePanel();
});
