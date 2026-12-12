import { pad } from '../../lib/utils.js';

const RING = 2 * Math.PI * 19; // length of the timer circle

/* Top row while playing: question number, progress, marks, time left */
export default function Hud({ course, questions, feedback, index, secondsLeft, totalSeconds }) {
  const marks = questions.filter(q => feedback[q.id]?.correct).length;
  const segment = (q, n) => {
    if (feedback[q.id]) return feedback[q.id].correct ? 'is-right' : 'is-wrong';
    return n === index ? 'is-current' : undefined;
  };
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = Math.floor(secondsLeft % 60);

  return (
    <header className="hud">
      <div className="hud-left">
        <p className="hud-count">{pad(index + 1)}<i>/</i><span className="hud-total">{pad(questions.length)}</span></p>
        <p className="hud-topic">{course.title}</p>
      </div>

      <ol className="track" aria-hidden="true">
        {questions.map((q, n) => <li key={q.id} className={segment(q, n)} />)}
      </ol>

      <div className="hud-right">
        <p className="hud-points"><b>{marks}</b> marks</p>
        <div className={`timer is-wide${secondsLeft <= 30 ? ' is-low' : ''}`} role="timer" aria-label={`Time left: ${minutes} minutes ${seconds} seconds`}>
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <circle className="timer-bg" cx="22" cy="22" r="19" />
            <circle className="timer-fg" cx="22" cy="22" r="19" style={{ strokeDashoffset: RING * (1 - secondsLeft / totalSeconds) }} />
          </svg>
          <span>{minutes}:{pad(seconds)}</span>
        </div>
      </div>
    </header>
  );
}
