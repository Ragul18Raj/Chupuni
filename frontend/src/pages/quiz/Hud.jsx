import { TOPICS } from '../../data/topics.js';
import { SECONDS } from '../../lib/quizRound.js';
import { pad } from '../../lib/utils.js';

const RING = 2 * Math.PI * 19; // length of the timer circle

/* Top row while playing: question number, progress, streak, points, timer */
export default function Hud({ round, secondsLeft }) {
  const { index, questions, results, streak, points, answer, timer } = round;
  const segment = n => {
    if (results[n]) return results[n].right ? 'is-right' : 'is-wrong';
    return n === index ? 'is-current' : undefined;
  };

  return (
    <header className="hud">
      <div className="hud-left">
        <p className="hud-count">{pad(index + 1)}<i>/</i><span className="hud-total">{pad(questions.length)}</span></p>
        <p className="hud-topic">{TOPICS[round.topic].name}</p>
      </div>

      <ol className="track" aria-hidden="true">
        {questions.map((q, n) => <li key={n} className={segment(n)} />)}
      </ol>

      <div className="hud-right">
        <p className={`hud-streak${streak >= 3 ? ' is-hot' : ''}`} title="Correct answers in a row">
          <span className="streak-flame" aria-hidden="true" />
          <span>streak <b>{streak}</b></span>
        </p>
        <p className="hud-points"><b className={answer?.right ? 'bump' : undefined}>{points}</b> pts</p>
        {timer && (
          <div className={`timer${secondsLeft <= 5 && secondsLeft > 0 && !answer ? ' is-low' : ''}`} role="timer" aria-label="Time left">
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle className="timer-bg" cx="22" cy="22" r="19" />
              <circle className="timer-fg" cx="22" cy="22" r="19" style={{ strokeDashoffset: RING * (1 - secondsLeft / SECONDS) }} />
            </svg>
            <span>{Math.ceil(secondsLeft)}</span>
          </div>
        )}
      </div>
    </header>
  );
}
