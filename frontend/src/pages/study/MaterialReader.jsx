import { parseContent } from '../../lib/utils.js';

/* One study material: title, summary, the text, and the finish button */
export default function MaterialReader({ material, total, onDone, onPrev, onNext }) {
  const blocks = parseContent(material.content);
  return (
    <article className={`study-reader${material.done ? ' is-done' : ''}`} aria-labelledby={`material-${material.id}`}>
      <p className="note-meta">
        <span>Material {material.order} of {total}</span>
        <b>{material.estimatedMinutes} min read</b>
      </p>
      <h3 id={`material-${material.id}`}>{material.title}</h3>
      <p className="study-summary">{material.summary}</p>
      <div className="study-text">
        {blocks.map((block, n) => (block.type === 'list'
          ? <ul key={n}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
          : <p key={n}>{block.text}</p>))}
      </div>
      <footer className="study-reader-foot">
        <button type="button" className={`study-button${material.done ? '' : ' is-main'}`} aria-pressed={material.done} onClick={() => onDone(!material.done)}>
          {material.done ? '✓ Finished · undo' : 'Mark as finished'}
        </button>
        <span className="study-nav">
          <button type="button" className="study-button" disabled={!onPrev} onClick={onPrev}>← Previous</button>
          <button type="button" className="study-button" disabled={!onNext} onClick={onNext}>Next →</button>
        </span>
      </footer>
    </article>
  );
}
