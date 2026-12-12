import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COURSES } from '../data/courses.js';
import { SECTIONS } from '../data/sections.jsx';
import { NOTES } from '../data/study.js';
import { TOPIC_NAME } from '../lib/report.js';
import Modal from './Modal.jsx';
import '../styles/palette.css';

const link = (path, name, value) => `${path}?${new URLSearchParams({ [name]: value })}`;

const ITEMS = [
  ...SECTIONS.map(s => ({ kind: 'Section', label: s.title, extra: s.desc, to: `/${s.id}` })),
  ...COURSES.map(c => ({ kind: 'Course', label: c.title, extra: c.keywords, to: link('/courses', 'q', c.title) })),
  ...NOTES.map(n => ({ kind: 'Note', label: n.concept, extra: `${TOPIC_NAME[n.topic]} ${n.tip}`, to: link('/study', 'concept', n.concept) })),
];

/* Matches in the name come before matches in the description */
function search(query) {
  const q = query.trim().toLowerCase();
  if (!q) return ITEMS.slice(0, SECTIONS.length + COURSES.length);
  const inName = ITEMS.filter(i => i.label.toLowerCase().includes(q));
  const inText = ITEMS.filter(i => !inName.includes(i) && i.extra.toLowerCase().includes(q));
  return [...inName, ...inText].slice(0, 12);
}

export default function CommandPalette({ onClose }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const results = search(query);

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
          aria-label="Search sections, courses and notes"
          placeholder="Search sections, courses and notes…"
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
        {results.length === 0 && <p className="palette-none">Nothing matches “{query}”.</p>}
        <p className="palette-keys"><kbd>↑</kbd><kbd>↓</kbd> move <kbd>Enter</kbd> open <kbd>Esc</kbd> close</p>
      </div>
    </Modal>
  );
}
