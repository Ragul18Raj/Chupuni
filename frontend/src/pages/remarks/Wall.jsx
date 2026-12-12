import { useState } from 'react';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { useToast } from '../../context/contexts.js';
import { api } from '../../lib/api.js';
import { TOPICS } from './options.js';
import StickyNote from './StickyNote.jsx';

const FILTERS = ['All', 'Mine', ...TOPICS].map(t => ({ value: t, label: t }));
const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
const SORTS = {
  new: { label: 'Newest first', compare: byNewest },
  top: { label: 'Most +1', compare: (a, b) => b.plus - a.plus || byNewest(a, b) },
  energy: { label: 'Highest energy', compare: (a, b) => b.energy - a.energy || byNewest(a, b) },
};

/* Everyone's remarks. notes and setNotes come from the page, so a note
   pinned with the form shows up here straight away. */
export default function Wall({ notes, setNotes, newId }) {
  const toast = useToast();
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('new');
  const shown = notes
    .filter(n => filter === 'All' || (filter === 'Mine' ? n.mine : n.topic === filter))
    .sort(SORTS[sort].compare);

  const replace = remark => setNotes(d => ({ ...d, remarks: d.remarks.map(n => (n.id === remark.id ? remark : n)) }));

  async function togglePlus(note) {
    try {
      replace((await api(`/remarks/${note.id}/plus`, { method: 'POST' })).remark);
    } catch (error) {
      toast(error.message);
    }
  }

  async function remove(note) {
    try {
      await api(`/remarks/${note.id}`, { method: 'DELETE' });
      setTimeout(() => setNotes(d => ({ ...d, remarks: d.remarks.filter(n => n.id !== note.id) })), 340); // let it fall off first
      return true;
    } catch (error) {
      toast(error.message);
      return false;
    }
  }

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
              onPlus={() => togglePlus(note)}
              onRemove={() => remove(note)}
            />
          ))}
        </div>
      ) : (
        <div className="wall-empty">
          <p>{notes.length ? 'Nothing under this filter.' : 'The wall is empty.'}</p>
          <span>{notes.length ? 'Try another filter.' : 'Be the first to pin something up there.'}</span>
        </div>
      )}
    </section>
  );
}
