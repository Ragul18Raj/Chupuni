import { useState } from 'react';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { useStore } from '../../hooks/useStore.js';
import { KEYS } from '../../lib/storage.js';
import { TOPICS } from './options.js';
import StickyNote from './StickyNote.jsx';

const FILTERS = ['All', ...TOPICS].map(t => ({ value: t, label: t === 'JavaScript' ? 'JS' : t }));
const byNewest = (a, b) => new Date(b.date) - new Date(a.date);
const SORTS = {
  new: { label: 'Newest first', compare: byNewest },
  top: { label: 'Most +1', compare: (a, b) => b.plus - a.plus || byNewest(a, b) },
  energy: { label: 'Highest energy', compare: (a, b) => b.energy - a.energy || byNewest(a, b) },
};

export default function Wall({ newId }) {
  const [notes, setNotes] = useStore(KEYS.remarks);
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('new');
  const shown = notes.filter(n => filter === 'All' || n.topic === filter).sort(SORTS[sort].compare);

  const togglePlus = id => setNotes(list => list.map(n => (n.id !== id ? n : {
    ...n, plussed: !n.plussed, plus: Math.max(0, n.plus + (n.plussed ? -1 : 1)),
  })));

  return (
    <section className="wall-section" aria-labelledby="wall-title">
      <div className="wall-head">
        <div>
          <p className="eyebrow">&gt; cat wall.txt</p>
          <h2 id="wall-title">The <span className="hl">wall.</span> <small>{notes.length} {notes.length === 1 ? 'note' : 'notes'}</small></h2>
        </div>
        <div className="wall-tools">
          <ChoiceGroup
            className="chips chips-sm" optionClass="chip" aria-label="Filter notes"
            options={FILTERS} value={filter} onChange={setFilter}
          />
          <label className="sort">
            <span className="visually-hidden">Sort notes</span>
            <select value={sort} onChange={event => setSort(event.target.value)}>
              {Object.entries(SORTS).map(([id, { label }]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="wall">
          {shown.map(note => (
            <StickyNote
              key={note.id} note={note} isNew={note.id === newId}
              onPlus={() => togglePlus(note.id)}
              onRemove={() => setNotes(list => list.filter(n => n.id !== note.id))}
            />
          ))}
        </div>
      ) : (
        <div className="wall-empty">
          <p>{notes.length ? 'Nothing under this filter.' : 'The wall is empty.'}</p>
          <span>{notes.length ? 'Try another topic.' : 'Be the first to pin something up there.'}</span>
        </div>
      )}
    </section>
  );
}
