import { Link } from 'react-router-dom';
import Code from '../../components/Code.jsx';
import { TIMED_OUT } from '../../lib/quizRound.js';
import { pad } from '../../lib/utils.js';

const textOf = (question, choice) =>
  (question.type === 'bug' ? question.tokens[choice].trim() : question.options[choice]);

export default function ReviewItem({ result: { question, choice, right, number } }) {
  const timedOut = choice === TIMED_OUT;
  let badge = '✕';
  if (right) badge = '✓';
  else if (timedOut) badge = '⏱';

  return (
    <li className={`review-item ${right ? 'is-right' : 'is-wrong'}`}>
      <details>
        <summary>
          <span className="review-badge">{badge}</span>
          <span className="review-q">{question.q}</span>
          <span className="review-tag">{pad(number)} · {question.tag}</span>
        </summary>
        <div className="review-body">
          {question.code && <Code className="review-code" code={question.code} />}
          <p className={`yours${right ? '' : ' is-wrong'}`}>
            Your answer: {timedOut ? <em>ran out of time</em> : <code>{textOf(question, choice)}</code>}
          </p>
          {!right && <p className="correct">Correct: <code>{textOf(question, question.answer)}</code></p>}
          <p className="why">{question.why}</p>
          {!right && (
            <p><Link className="review-link" to={`/study?${new URLSearchParams({ concept: question.tag })}`}>Read the note on {question.tag} →</Link></p>
          )}
        </div>
      </details>
    </li>
  );
}
