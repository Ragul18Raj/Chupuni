import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/contexts.js';
import { tipFor } from '../../data/study.js';
import { useStore } from '../../hooks/useStore.js';
import { useTypewriter } from '../../hooks/useTypewriter.js';
import { buildReport } from '../../lib/report.js';
import { KEYS } from '../../lib/storage.js';
import ScoreTrail from './ScoreTrail.jsx';

function TrainerNote({ text }) {
  const typed = useTypewriter(text);
  return (
    <blockquote className="note">
      <p className="note-label">Trainer&apos;s note</p>
      <p className="note-text">
        <span className="visually-hidden">{text}</span>
        <span aria-hidden="true">{typed}<span className="caret" /></span>
      </p>
    </blockquote>
  );
}

function WeakSpots({ spots }) {
  const [openTag, setOpenTag] = useState(null);
  if (!spots.length) {
    return <p className="spots-none">No weak spots yet — clean sheet. Try a longer round to really test it.</p>;
  }
  return (
    <>
      <div className="spots">
        {spots.map(({ tag, count }) => (
          <button
            key={tag} className="spot" type="button"
            aria-pressed={tag === openTag} onClick={() => setOpenTag(tag === openTag ? null : tag)}
          >
            <span>{tag}</span><b>×{count}</b>
          </button>
        ))}
      </div>
      {spots.some(s => s.tag === openTag) && (
        <p className="spot-tip" key={openTag}>
          <b>{openTag}:</b> {tipFor(openTag)}{' '}
          <Link to={`/study?${new URLSearchParams({ concept: openTag })}`}>Open the note →</Link>
        </p>
      )}
    </>
  );
}

function Report({ report, history, onReset }) {
  const kpis = [
    { value: history.length, name: 'Rounds played' },
    { value: `${report.avg}%`, name: 'Average' },
    { value: `${report.best}%`, name: 'Best round', lime: true },
    { value: report.bestStreak, name: 'Best streak' },
    { value: report.answered, name: 'Questions' },
  ];

  return (
    <div className="report-body">
      <TrainerNote key={report.note} text={report.note} />

      <ul className="kpis">
        {kpis.map(k => <li key={k.name} className={`kpi${k.lime ? ' is-lime' : ''}`}><b>{k.value}</b><span>{k.name}</span></li>)}
      </ul>

      <div className="report-grid">
        <div className="panel-box">
          <div className="box-head">
            <p className="label">By topic</p>
            <p className="box-sub">accuracy across all rounds</p>
          </div>
          <ul className="meters">
            {report.topics.map(t => (
              <li key={t.id} className={`meter${t.total === 0 ? ' is-none' : ''}${t.total > 0 && t.pct < 50 ? ' is-low' : ''}`}>
                <div className="meter-top">
                  <span className="meter-name">{t.name}</span>
                  <span className="meter-val">{t.total ? <>{t.pct}%<small>{t.right}/{t.total}</small></> : 'not tried'}</span>
                </div>
                <div className="meter-bar"><span className="meter-fill" style={{ width: `${t.pct}%` }} /></div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel-box">
          <div className="box-head">
            <p className="label">Score trail</p>
            <p className="box-sub">last 10 rounds &middot; dashed line = 70% target</p>
          </div>
          <ScoreTrail key={history.length} runs={history.slice(-10)} firstNumber={Math.max(1, history.length - 9)} />
        </div>
      </div>

      <div className="panel-box">
        <div className="box-head">
          <p className="label">Weak spots</p>
          <p className="box-sub">concepts you missed most &mdash; tap one for a quick tip</p>
        </div>
        <WeakSpots spots={report.spots} />
      </div>

      <div className="report-foot">
        <button className="link-btn" type="button" onClick={onReset}>Reset my quiz history</button>
      </div>
    </div>
  );
}

export default function ReportCard() {
  const toast = useToast();
  const [history, setHistory] = useStore(KEYS.history);
  const report = useMemo(() => (history.length ? buildReport(history) : null), [history]);
  const grade = report?.grade ?? '–';

  function reset() {
    if (!window.confirm("Reset all your saved quiz results on this device? This can't be undone.")) return;
    setHistory(null);
    toast('Quiz history cleared.');
  }

  return (
    <section className="report" aria-labelledby="report-title">
      <div className="report-head">
        <div>
          <p className="eyebrow">&gt; progress.log</p>
          <h2 id="report-title">Your report <span className="hl">card.</span></h2>
          <p className="lead">Built from your quiz rounds on this device. The more you play, the sharper it gets.</p>
        </div>
        <div
          key={grade} className={`stamp ${report ? 'is-stamped' : 'is-empty'}`}
          role="img" aria-label={`Overall grade: ${report ? grade : 'none yet'}`}
        >
          <span className="stamp-grade">{grade}</span>
          <span className="stamp-text">overall</span>
        </div>
      </div>

      {report ? <Report report={report} history={history} onReset={reset} /> : (
        <div className="empty">
          <p className="empty-big">Nothing to grade yet.</p>
          <p>Play one quiz round and this page fills itself in — scores, strong topics, weak spots and a trainer&apos;s note.</p>
          <Link className="btn btn-primary" to="/quiz">Take a quiz <span aria-hidden="true">&rarr;</span></Link>
        </div>
      )}
    </section>
  );
}
