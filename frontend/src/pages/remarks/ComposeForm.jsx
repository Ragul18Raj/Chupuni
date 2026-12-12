import { useState } from 'react';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { useAuth, useToast } from '../../context/contexts.js';
import { api } from '../../lib/api.js';
import EnergyMeter from './EnergyMeter.jsx';
import { TAGS, TOPICS } from './options.js';

const MAX = 280;
const RING = 2 * Math.PI * 9;

/* Pins a remark to the shared wall (saved on the server, shown with your name) */
export default function ComposeForm({ courses, onPinned }) {
  const { user } = useAuth();
  const toast = useToast();
  const [energy, setEnergy] = useState(0);
  const [topic, setTopic] = useState('General');
  const [courseSlug, setCourseSlug] = useState('');
  const [tags, setTags] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null); // { message, count }
  const left = MAX - text.length;

  const toggleTag = tag => setTags(tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags, tag]);
  // count goes up every time, so the message shakes again on a second try
  const fail = message => setError({ message, count: (error?.count ?? 0) + 1 });

  async function submit(event) {
    event.preventDefault();
    const message = text.trim();
    if (!energy) { fail('Pick a session energy first — tap one of the bars.'); return; }
    if (message.length < 3) { fail('Write a few words — even “more examples please” helps.'); return; }

    setBusy(true);
    try {
      const { remark } = await api('/remarks', {
        method: 'POST',
        body: { energy, topic, tags: TAGS.filter(t => tags.includes(t)), text: message, ...(courseSlug ? { courseSlug } : {}) },
      });
      setText('');
      setEnergy(0);
      setTags([]);
      setError(null);
      toast('Pinned to the wall.');
      onPinned(remark);
    } catch (err) {
      fail(err.fields ? Object.values(err.fields)[0] : err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="compose" aria-labelledby="compose-title">
      <div className="compose-intro">
        <p className="eyebrow">&gt; feedback --new</p>
        <h2 id="compose-title">Leave a <span className="hl">remark.</span></h2>
        <p className="lead">How was the session? Pin a note to the wall &mdash; what clicked, what didn&apos;t, what you want next. Other learners see it with your name.</p>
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

        {courses.length > 0 && (
          <div className="field">
            <label className="label" htmlFor="remark-course">Course <span>(optional)</span></label>
            <select id="remark-course" className="remark-select" value={courseSlug} onChange={event => setCourseSlug(event.target.value)}>
              <option value="">No particular course</option>
              {courses.map(c => <option key={c.course.slug} value={c.course.slug}>{c.course.title}</option>)}
            </select>
          </div>
        )}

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
              id="remark-text" maxLength={MAX} rows="4" placeholder="e.g. The DBMS normalisation notes finally made it click. More examples please!"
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
          <p className="name-field remark-as">Posting as <b>{user.name}</b> <span>@{user.username}</span></p>
          <button className="btn btn-primary btn-big" type="submit" disabled={busy}>
            {busy ? 'Pinning…' : 'Pin it to the wall'} <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
        {error && <p className="form-error shake" role="alert" key={error.count}>{error.message}</p>}
      </form>
    </section>
  );
}
