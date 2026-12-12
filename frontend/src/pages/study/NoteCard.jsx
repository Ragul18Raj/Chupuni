import Code from '../../components/Code.jsx';
import { TOPIC_NAME } from '../../lib/report.js';

export default function NoteCard({ note, misses, highlighted, known, onKnown }) {
  return (
    <article id={`note-${note.concept}`} className={`note-card${highlighted ? ' is-linked' : ''}${known ? ' is-known' : ''}`}>
      <p className="note-meta">
        <span>{TOPIC_NAME[note.topic]}</span>
        {misses > 0 && <b>missed ×{misses}</b>}
      </p>
      <h3>{note.concept}</h3>
      <p className="note-tip">{note.tip}</p>
      <Code code={note.code} />
      <button type="button" aria-pressed={known} aria-label={`Learned: ${note.concept}`} onClick={() => onKnown(!known)}>
        {known ? '✓ Learned' : 'Mark as learned'}
      </button>
    </article>
  );
}
