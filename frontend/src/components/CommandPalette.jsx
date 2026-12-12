import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SECTIONS } from '../data/sections.jsx';
import { api } from '../lib/api.js';
import Modal from './Modal.jsx';
import '../styles/palette.css';

const link = (path, params) => `${path}?${new URLSearchParams(params)}`;
const SECTION_ITEMS = SECTIONS.map(s => ({ kind: 'Section', label: s.title, extra: s.desc, to: `/${s.id}` }));

/* Sections are matched here; courses and the study materials of the
   learner's registered courses come from the server (/api/search). */
export default function CommandPalette({ onClose }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [found, setFound] = useState({ query: '', items: [] });
  const q = query.trim();

  useEffect(() => {
    if (!q) return;
    const controller = new AbortController();
    const id = setTimeout(() => {
      api(`/search?${new URLSearchParams({ q })}`, { signal: controller.signal }).then(({ courses, materials }) => {
        setFound({
          query: q,
          items: [
            ...courses.map(c => ({ kind: c.department, label: c.title, to: link('/courses', { course: c.slug }) })),
            ...materials.map(m => ({ kind: 'Material', label: `${m.title} · ${m.course.title}`, to: link('/study', { course: m.course.slug, material: m.id }) })),
          ],
        });
      }, () => {});
    }, 200);
    return () => { clearTimeout(id); controller.abort(); };
  }, [q]);

  const lower = q.toLowerCase();
  const sections = SECTION_ITEMS.filter(s => !q || `${s.label} ${s.extra}`.toLowerCase().includes(lower));
  const results = [...sections, ...(q && found.query === q ? found.items : [])];
  const searching = q && found.query !== q;

  function open(item) {
    onClose();
    navigate(item.to);
  }

  function onKeyDown(event) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && results.length) {
      event.preventDefault();
      setIndex((index + step + results.length) % results.length);
    } else if (event.key === 'Enter' && results[index]) {
      event.preventDefault();
      open(results[index]);
    }
  }

  return (
    <Modal className="palette" label="Search everything" onClose={onClose}>
      <div className="palette-box">
        <input
          data-autofocus
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[index] ? `palette-${index}` : undefined}
          aria-label="Search sections, courses and study materials"
          placeholder="Search courses, materials, sections…"
          autoComplete="off"
          value={query}
          onChange={event => { setQuery(event.target.value); setIndex(0); }}
          onKeyDown={onKeyDown}
        />
        <ul id="palette-list" role="listbox" aria-label="Results">
          {results.map((item, n) => (
            <li
              key={item.to}
              id={`palette-${n}`}
              role="option"
              aria-selected={n === index}
              ref={node => { if (node && n === index) node.scrollIntoView({ block: 'nearest' }); }}
              onMouseMove={() => setIndex(n)}
              onClick={() => open(item)}
            >
              <span className="palette-kind">{item.kind}</span> {item.label}
            </li>
          ))}
        </ul>
        {searching && <p className="palette-none">Searching…</p>}
        {!searching && results.length === 0 && <p className="palette-none">Nothing matches “{query}”.</p>}
        <p className="palette-keys"><kbd>↑</kbd><kbd>↓</kbd> move <kbd>Enter</kbd> open <kbd>Esc</kbd> close</p>
      </div>
    </Modal>
  );
}
