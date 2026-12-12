import { useEffect, useState } from 'react';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { NOTES } from '../../data/study.js';
import { useLinkedParam } from '../../hooks/useLinkedParam.js';
import { useStore } from '../../hooks/useStore.js';
import { countMisses } from '../../lib/report.js';
import { KEYS } from '../../lib/storage.js';
import { percent } from '../../lib/utils.js';
import Flashcards from './Flashcards.jsx';
import NoteCard from './NoteCard.jsx';
import '../../styles/study.css';

const MODES = [{ value: 'notes', label: 'Notes' }, { value: 'cards', label: 'Flashcards' }];
const FILTERS = [
  { value: 'all', label: 'All' }, { value: 'html', label: 'HTML' }, { value: 'css', label: 'CSS' },
  { value: 'js', label: 'JavaScript' }, { value: 'weak', label: 'My weak spots' },
];

export default function StudyPage({ active }) {
  const [history] = useStore(KEYS.history);
  const [learned, setLearned] = useStore(KEYS.learned);
  const [mode, setMode] = useState('notes');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [linked, setLinked] = useState(null); // { concept } opened from another page
  const misses = countMisses(history);

  useLinkedParam('concept', active, concept => {
    setMode('notes');
    setFilter('all');
    setQuery('');
    setLinked({ concept });
  });

  useEffect(() => {
    if (linked) document.getElementById(`note-${linked.concept}`)?.scrollIntoView({ block: 'center' });
  }, [linked]);

  const q = query.trim().toLowerCase();
  const visible = NOTES.filter(n =>
    (filter === 'all' || n.topic === filter || (filter === 'weak' && misses[n.concept]))
    && `${n.concept} ${n.tip} ${n.code}`.toLowerCase().includes(q));
  if (filter === 'weak') visible.sort((a, b) => misses[b.concept] - misses[a.concept]);

  const setKnown = (concept, known) =>
    setLearned(list => (known ? [...new Set([...list, concept])] : list.filter(c => c !== concept)));

  return (
    <div className="study-page">
      <header className="study-head">
        <div>
          <p className="study-eyebrow">&gt; open notes.md</p>
          <h2>Study <span>material.</span></h2>
          <p className="study-lead">One short note for every concept in the quiz. Read it, then test yourself with the flashcards.</p>
        </div>
        <div className="study-progress">
          <p><b>{learned.length}<small>/{NOTES.length}</small></b> learned</p>
          <div role="progressbar" aria-label="Notes learned" aria-valuemin="0" aria-valuemax={NOTES.length} aria-valuenow={learned.length}>
            <i style={{ width: `${percent(learned.length, NOTES.length)}%` }} />
          </div>
        </div>
      </header>

      <div className="study-tools">
        <ChoiceGroup className="study-modes" aria-label="View" options={MODES} value={mode} onChange={setMode} />
        <ChoiceGroup className="study-filters" aria-label="Topic" options={FILTERS} value={filter} onChange={setFilter} />
        <input type="search" aria-label="Search notes" placeholder="Search notes…" value={query} onChange={event => setQuery(event.target.value)} />
      </div>

      {visible.length === 0 && (
        <p className="study-none">
          {filter === 'weak' && !q ? 'No weak spots yet. Play a quiz round and the concepts you miss will show up here.' : 'No notes match that.'}
        </p>
      )}
      {visible.length > 0 && mode === 'notes' && (
        <div className="study-grid">
          {visible.map(note => (
            <NoteCard
              key={note.concept} note={note} misses={misses[note.concept]}
              highlighted={note.concept === linked?.concept}
              known={learned.includes(note.concept)} onKnown={known => setKnown(note.concept, known)}
            />
          ))}
        </div>
      )}
      {visible.length > 0 && mode === 'cards' && (
        <Flashcards key={`${filter} ${q}`} notes={visible} active={active} onAnswer={setKnown} />
      )}
    </div>
  );
}
