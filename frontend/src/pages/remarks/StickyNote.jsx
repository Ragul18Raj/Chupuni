import { useState } from 'react';
import { timeAgo } from '../../lib/utils.js';
import { ENERGY } from './options.js';

const LOOKS = ['v-white', 'v-lime', 'v-black'];

/* A number made from the id, so a note keeps its colour and tilt forever */
function hash(id) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export default function StickyNote({ note, isNew, onPlus, onRemove }) {
  const [leaving, setLeaving] = useState(false);
  const h = hash(note.id);
  const className = ['sticky', LOOKS[h % 3], isNew && 'is-new', leaving && 'is-leaving'].filter(Boolean).join(' ');

  async function remove() {
    if (leaving || !window.confirm('Remove this note from the wall?')) return;
    setLeaving(true);
    if (!(await onRemove())) setLeaving(false);
  }

  return (
    <article className={className} style={{ '--tilt': `${((h % 50) / 10 - 2.5).toFixed(1)}deg` }}>
      <div className="sticky-top">
        <span className="sticky-topic">{note.topic}</span>
        <span className="mini-energy" role="img" title={`Energy: ${ENERGY[note.energy - 1]}`} aria-label={`Energy ${note.energy} of 5`}>
          {ENERGY.map((word, n) => <i key={word} className={n < note.energy ? 'on' : undefined} />)}
        </span>
      </div>
      {note.course && note.course.title !== note.topic && <p className="sticky-course">{note.course.title}</p>}
      <p className="sticky-text">{note.text}</p>
      {note.tags.length > 0 && (
        <div className="sticky-tags">
          {note.tags.map(tag => <span key={tag}>#{tag.toLowerCase().replace(/\s+/g, '-')}</span>)}
        </div>
      )}
      <div className="sticky-foot">
        <span className="sticky-who" title={note.username ? `@${note.username}` : undefined}><b>{note.name}</b> · {timeAgo(note.createdAt)}</span>
        <span className="sticky-actions">
          <button type="button" className="plus" aria-pressed={note.plussed} aria-label={`Plus one this note, ${note.plus} so far`} onClick={onPlus}>+1 <span>{note.plus}</span></button>
          {note.mine && <button type="button" className="del" aria-label="Remove this note" onClick={remove}>&times;</button>}
        </span>
      </div>
    </article>
  );
}
