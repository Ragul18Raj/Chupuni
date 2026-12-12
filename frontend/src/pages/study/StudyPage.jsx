import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ChoiceGroup from '../../components/ChoiceGroup.jsx';
import { LoadError, Loading, RequireLogin } from '../../components/Status.jsx';
import { useToast } from '../../context/contexts.js';
import { useActivityHeartbeat } from '../../hooks/useActivityHeartbeat.js';
import { useApi } from '../../hooks/useApi.js';
import { useLinkedParam } from '../../hooks/useLinkedParam.js';
import { api, invalidate } from '../../lib/api.js';
import { percent } from '../../lib/utils.js';
import Flashcards from './Flashcards.jsx';
import MaterialReader from './MaterialReader.jsx';
import '../../styles/study.css';

const MODES = [{ value: 'read', label: 'Read' }, { value: 'cards', label: 'Flashcards' }];

/* Shown instead of the materials when the learner is not registered */
function NotRegistered({ error, onRegistered }) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const { course, materialTitles = [] } = error.details ?? {};

  async function registerNow() {
    setBusy(true);
    try {
      const { registration } = await api('/registrations', { method: 'POST', body: { courseSlug: course.slug } });
      toast(`Registered for ${course.title}. Register ID ${registration.registerId}.`);
      onRegistered();
    } catch (err) {
      if (err.code === 'ALREADY_REGISTERED') onRegistered();
      else { setProblem(err.message); setBusy(false); }
    }
  }

  return (
    <div className="study-warning" role="alert">
      <p className="study-warning-title"><span aria-hidden="true">⚠</span> Not registered</p>
      <p>{error.message}</p>
      {materialTitles.length > 0 && (
        <ol className="study-locked" aria-label="Locked study materials">
          {materialTitles.map(title => <li key={title}><span aria-hidden="true">🔒</span> {title}</li>)}
        </ol>
      )}
      <div className="study-warning-actions">
        <button type="button" className="study-button is-main" disabled={busy} onClick={registerNow}>
          {busy ? 'Registering…' : 'Register now'} <span aria-hidden="true">→</span>
        </button>
        <Link className="study-button" to={`/courses?course=${course.slug}`}>See course details</Link>
      </div>
      {problem && <p className="study-error">{problem}</p>}
    </div>
  );
}

function StudyContent({ active }) {
  const toast = useToast();
  const registrations = useApi('/registrations/me');
  const [chosenSlug, setChosenSlug] = useState(null);
  const [opened, setOpened] = useState(null);   // { slug, id } of the material on screen
  const [mode, setMode] = useState('read');
  const readerRef = useRef(null);
  const [scrollKey, setScrollKey] = useState(0);

  // Links such as #/study?course=cloud-computing&material=<id>
  useLinkedParam('course', active, slug => { setChosenSlug(slug); setMode('read'); });
  useLinkedParam('material', active, id => { setOpened({ id, linked: true }); setScrollKey(k => k + 1); });

  const list = registrations.data?.registrations ?? [];
  const slug = chosenSlug ?? list[0]?.course.slug ?? null;
  const materials = useApi(slug ? `/courses/${slug}/materials` : null);
  const data = materials.data;
  const items = data?.materials ?? [];

  useActivityHeartbeat(data ? slug : null, active);

  useEffect(() => {
    if (scrollKey) readerRef.current?.scrollIntoView({ block: 'start' });
  }, [scrollKey, data]);

  if (registrations.error && !registrations.data) return <LoadError error={registrations.error} />;
  if (registrations.loading && !registrations.data) return <Loading text="Loading your courses…" />;

  if (!slug) {
    return (
      <div className="study-none">
        <p className="study-none-big">No registered courses yet.</p>
        <p>Register for a course and its study materials appear here.</p>
        <Link className="study-button is-main" to="/courses">Browse courses <span aria-hidden="true">→</span></Link>
      </div>
    );
  }

  const openId = opened && (opened.linked || opened.slug === slug) ? opened.id : null;
  const current = items.find(m => m.id === openId) ?? items.find(m => !m.done) ?? items[0];
  const done = items.filter(m => m.done).length;
  const index = items.indexOf(current);
  const notRegistered = materials.error?.code === 'NOT_REGISTERED';
  const inList = list.some(r => r.course.slug === slug);

  function choose(id) {
    setOpened({ slug, id });
    setMode('read');
    setScrollKey(k => k + 1);
  }

  async function setDone(material, value) {
    materials.setData(d => ({ ...d, materials: d.materials.map(m => (m.id === material.id ? { ...m, done: value } : m)) }));
    try {
      await api(`/courses/${slug}/materials/${material.id}/complete`, { method: 'POST', body: { done: value } });
      if (value) toast(index < items.length - 1 ? 'Marked as finished. On to the next one.' : 'Marked as finished.');
      invalidate();
    } catch (error) {
      toast(error.message);
      invalidate();
    }
  }

  return (
    <>
      <div className="study-tools">
        <label className="study-picker">
          <span>Course</span>
          <select value={slug} onChange={event => { setChosenSlug(event.target.value); setOpened(null); }}>
            {!inList && <option value={slug}>{materials.error?.details?.course?.title ?? slug} (not registered)</option>}
            {list.map(r => <option key={r.course.slug} value={r.course.slug}>{r.course.title} · {r.course.department}</option>)}
          </select>
        </label>
        {data && <ChoiceGroup className="study-modes" aria-label="View" options={MODES} value={mode} onChange={setMode} />}
        {data && (
          <div className="study-progress">
            <p><b>{done}<small>/{items.length}</small></b> finished</p>
            <div role="progressbar" aria-label="Materials finished" aria-valuemin="0" aria-valuemax={items.length} aria-valuenow={done}>
              <i style={{ width: `${percent(done, items.length)}%` }} />
            </div>
          </div>
        )}
      </div>

      {notRegistered && <NotRegistered key={slug} error={materials.error} onRegistered={invalidate} />}
      {materials.error && !notRegistered && <LoadError error={materials.error} />}
      {materials.loading && !data && !materials.error && <Loading text="Loading study materials…" />}

      {data && (
        <>
          <p className="study-meta">
            <span>Register ID <code>{data.registration.registerId}</code></span>
            <span><span aria-hidden="true">⏱</span> Time spent here counts toward your consistency chart: 1 hour in a day makes it a consistent day.</span>
          </p>
          {mode === 'read' ? (
            <div className="study-layout" ref={readerRef}>
              <nav className="study-list" aria-label="Study materials">
                <ol>
                  {items.map(m => (
                    <li key={m.id}>
                      <button type="button" aria-current={m.id === current?.id ? 'true' : undefined} onClick={() => choose(m.id)}>
                        <span className={`study-tick${m.done ? ' is-done' : ''}`} aria-hidden="true">{m.done ? '✓' : m.order}</span>
                        <span className="study-list-text">
                          <b>{m.title}</b>
                          <small>{m.estimatedMinutes} min{m.done ? ' · finished' : ''}</small>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
                <Link className="study-quiz-link" to={`/quiz?course=${slug}`}>Ready? Take the quiz <span aria-hidden="true">→</span></Link>
              </nav>
              {current && (
                <MaterialReader
                  key={current.id}
                  material={current}
                  total={items.length}
                  onDone={value => setDone(current, value)}
                  onPrev={index > 0 ? () => choose(items[index - 1].id) : null}
                  onNext={index < items.length - 1 ? () => choose(items[index + 1].id) : null}
                />
              )}
            </div>
          ) : (
            <Flashcards key={slug} materials={items} active={active} onOpen={choose} />
          )}
        </>
      )}
    </>
  );
}

export default function StudyPage({ active }) {
  return (
    <div className="study-page">
      <header className="study-head">
        <div>
          <p className="study-eyebrow">&gt; open materials.md</p>
          <h2>Study <span>material.</span></h2>
          <p className="study-lead">Each course has five to ten short materials. Read them in order, mark each one finished, then take the quiz.</p>
        </div>
      </header>
      <RequireLogin title="Log in to read study materials" text="Study materials unlock for the courses you register for.">
        <StudyContent active={active} />
      </RequireLogin>
    </div>
  );
}
