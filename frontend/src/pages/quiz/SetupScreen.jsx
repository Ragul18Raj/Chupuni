import { Link } from 'react-router-dom';
import { LevelBadge } from '../../components/Status.jsx';
import { useKeydown } from '../../hooks/useKeydown.js';
import { clock } from '../../lib/utils.js';

const QUESTIONS = 10;
const SECONDS = 30;

/* Choose one of your registered courses, then start */
export default function SetupScreen({ active, rows, slug, onSelect, onStart, busy }) {
  const selected = rows.find(r => r.course.slug === slug) ?? (slug ? null : rows[0]);
  const notRegistered = slug && !rows.some(r => r.course.slug === slug);

  useKeydown(event => {
    if (event.key === 'Enter' && selected && !busy && !event.target.closest('button, input, a, select')) onStart(selected.course);
  }, active);

  return (
    <section className="screen screen-setup is-active" aria-labelledby="setup-title">
      <div className="setup-intro">
        <p className="eyebrow">&gt; ready when you are</p>
        <h2 id="setup-title">Pick your <span className="hl">course.</span></h2>
        <p className="lead">Quizzes are open for your registered courses. Every attempt is saved with its marks and time; your best one counts for the course ranking.</p>
      </div>

      {notRegistered && (
        <p className="quiz-warning" role="alert">
          <span aria-hidden="true">⚠</span> You are not registered for that course, so its quiz is locked.{' '}
          <Link to={`/courses?course=${slug}`}>Register for it first →</Link>
        </p>
      )}

      {rows.length === 0 ? (
        <div className="quiz-empty">
          <p>No registered courses yet.</p>
          <span>Register for a course to unlock its quiz.</span>
          <Link className="btn btn-primary" to="/courses">Browse courses <span aria-hidden="true">→</span></Link>
        </div>
      ) : (
        <div className="topics">
          <p className="label">01 &middot; Course</p>
          <div className="topic-grid course-pick" role="radiogroup" aria-label="Course">
            {rows.map(row => (
              <button
                key={row.course.slug} type="button" role="radio" className="topic-card"
                aria-checked={row === selected} onClick={() => onSelect(row.course.slug)}
              >
                <span className="topic-check" aria-hidden="true">✓</span>
                <span className="topic-glyph" aria-hidden="true">{row.course.department}</span>
                <span className="topic-name">{row.course.title}</span>
                <span className="topic-meta">
                  {row.best ? `best ${row.best.percentage}% · ${row.attempts} ${row.attempts === 1 ? 'try' : 'tries'}` : 'not tried yet'}
                  {row.rank && ` · rank #${row.rank.rank}/${row.rank.total}`}
                </span>
                <LevelBadge level={row.level} />
              </button>
            ))}
          </div>
        </div>
      )}

      {selected && (
        <div className="setup-foot">
          <button className="btn btn-primary btn-big" type="button" disabled={busy} onClick={() => onStart(selected.course)}>
            {busy ? 'Starting…' : `Start ${selected.course.title}`} <span aria-hidden="true">&rarr;</span>
          </button>
          <p className="kbd-hint"><kbd>Enter</kbd> to start</p>
        </div>
      )}

      <aside className="how" aria-label="How it works">
        <p className="label">House rules</p>
        <ul>
          <li><b>{QUESTIONS} questions</b> &mdash; one mark each, picked at random from the course.</li>
          <li><b>{clock(QUESTIONS * SECONDS + 15)} on the clock</b> &mdash; {SECONDS}s a question plus 15s grace. It runs on the server, even if you close this panel; at zero the attempt is submitted.</li>
          <li><b>Pass at 60%</b> &mdash; passing adds the last 30% of the course completion.</li>
          <li><b>Ranking</b> &mdash; your best attempt counts: higher marks first, then less time.</li>
        </ul>
        <p className="keys"><kbd>1</kbd>&ndash;<kbd>4</kbd> answer &middot; <kbd>Enter</kbd> next</p>
      </aside>
    </section>
  );
}
