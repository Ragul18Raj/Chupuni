import { SECTIONS } from '../../data/sections.jsx';
import { pad } from '../../lib/utils.js';

export default function MenuRail({ ref, openId, onOpen }) {
  return (
    <nav className="split-left" aria-label="Learning contents" ref={ref}>
      <div className="menu-head">
        <p className="menu-label">Contents</p>
        <p className="menu-count">{`// ${pad(SECTIONS.length)} sections`}</p>
      </div>

      <ul className="menu">
        {SECTIONS.map(({ id, num, title, desc, icon }) => (
          <li key={id}>
            <button
              className="menu-btn"
              type="button"
              data-section={id}
              aria-expanded={id === openId}
              onClick={() => onOpen(id)}
            >
              <span className="menu-num">{num}</span>
              <span className="menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{icon}</svg></span>
              <span className="menu-text">
                <span className="menu-title">{title}</span>
                <span className="menu-desc">{desc}</span>
              </span>
              <span className="menu-arrow" aria-hidden="true">&rarr;</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="menu-tip">
        {SECTIONS.map((s, n) => <kbd key={s.id}>{n + 1}</kbd>)}
        <span>open a section &middot; <kbd>Esc</kbd> closes it</span>
      </p>
    </nav>
  );
}
