import { useState } from 'react';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { useAuth, useToast } from '../../context/contexts.js';
import { useStore } from '../../hooks/useStore.js';
import { KEYS } from '../../lib/storage.js';
import EnergyMeter from './EnergyMeter.jsx';
import { TAGS, TOPICS } from './options.js';

const MAX = 280;
const RING = 2 * Math.PI * 9;

function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export default function ComposeForm({ onPinned }) {
  const { user } = useAuth();
  const toast = useToast();
  const [, setNotes] = useStore(KEYS.remarks);
  const [energy, setEnergy] = useState(0);
  const [topic, setTopic] = useState('General');
  const [tags, setTags] = useState([]);
  const [text, setText] = useState('');
  const [typedName, setTypedName] = useState(null); // null = not touched yet
  const [error, setError] = useState(null);         // { message, count }
  const name = typedName ?? user?.name ?? '';
  const left = MAX - text.length;

  const toggleTag = tag => setTags(tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags, tag]);
  // count goes up every time, so the message shakes again on a second try
  const fail = message => setError({ message, count: (error?.count ?? 0) + 1 });

  function submit(event) {
    event.preventDefault();
    const message = text.trim();
    if (!energy) { fail('Pick a session energy first — tap one of the bars.'); return; }
    if (message.length < 3) { fail('Write a few words — even “more examples please” helps.'); return; }

    const note = {
      id: newId(),
      date: new Date().toISOString(),
      energy,
      topic,
      tags: TAGS.filter(t => tags.includes(t)),
      text: message,
      name: name.trim() || 'Anonymous learner',
      plus: 0,
      plussed: false,
    };
    if (!setNotes(list => [...list, note])) { toast("Couldn't save — browser storage is blocked."); return; }

    setText('');
    setEnergy(0);
    setTags([]);
    setError(null);
    toast('Pinned to the wall.');
    onPinned(note.id);
  }

  return (
    <section className="compose" aria-labelledby="compose-title">
      <div className="compose-intro">
        <p className="eyebrow">&gt; feedback --new</p>
        <h2 id="compose-title">Leave a <span className="hl">remark.</span></h2>
        <p className="lead">How was the session? Pin a note to the wall &mdash; what clicked, what didn&apos;t, what you want next.</p>
      </div>

      <form className="form" onSubmit={submit} noValidate>
        <div className="field">
          <p className="label" id="energy-label">Session energy</p>
          <EnergyMeter value={energy} onChange={setEnergy} />
        </div>

        <div className="field">
          <p className="label" id="topic-label">About</p>
          <ChoiceGroup
            className="chips" optionClass="chip" aria-labelledby="topic-label"
            options={TOPICS.map(t => ({ value: t, label: t }))} value={topic} onChange={setTopic}
          />
        </div>

        <div className="field">
          <p className="label" id="tags-label">Quick tags <span>(pick any)</span></p>
          <div className="chips" role="group" aria-labelledby="tags-label">
            {TAGS.map(tag => (
              <button key={tag} type="button" className="chip chip-tag" aria-pressed={tags.includes(tag)} onClick={() => toggleTag(tag)}>{tag}</button>
            ))}
          </div>
        </div>

        <div className="field">
          <label className="label" htmlFor="remark-text">Your remark</label>
          <div className="textarea-wrap">
            <textarea
              id="remark-text" maxLength={MAX} rows="4" placeholder="e.g. Flexbox finally makes sense. Grid next please!"
              value={text} onChange={event => { setText(event.target.value); setError(null); }}
            />
            <span className={`counter${left <= 30 ? ' is-near' : ''}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" className="c-bg" />
                <circle cx="12" cy="12" r="9" className="c-fg" style={{ strokeDashoffset: RING * (left / MAX) }} />
              </svg>
              <b>{left}</b>
            </span>
          </div>
        </div>

        <div className="field field-row">
          <div className="name-field">
            <label className="label" htmlFor="remark-name">Name <span>(optional)</span></label>
            <input
              id="remark-name" type="text" maxLength="40" placeholder="Anonymous learner" autoComplete="off"
              value={name} onChange={event => setTypedName(event.target.value)}
            />
          </div>
          <button className="btn btn-primary btn-big" type="submit">Pin it to the wall <span aria-hidden="true">&rarr;</span></button>
        </div>
        {error && <p className="form-error shake" role="alert" key={error.count}>{error.message}</p>}
      </form>
    </section>
  );
}
