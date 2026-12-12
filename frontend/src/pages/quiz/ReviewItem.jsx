import { Link } from 'react-router-dom';
import Code from '../../components/Code.jsx';
import { pad } from '../../lib/utils.js';

const TIMED_OUT = -1;

/* One reviewed question: your answer, the right one, why, and a link to
   the study material that covers it */
export default function ReviewItem({ item, courseSlug }) {
  const missed = item.choice === null || item.choice === TIMED_OUT;
  let badge = '✕';
  if (item.correct) badge = '✓';
  else if (missed) badge = '⏱';

  return (
    <li className={`review-item ${item.correct ? 'is-right' : 'is-wrong'}`}>
      <details>
        <summary>
          <span className="review-badge">{badge}</span>
          <span className="review-q">{item.text}</span>
          <span className="review-tag">{pad(item.number)} · {item.concept}</span>
        </summary>
        <div className="review-body">
          {item.snippet && <Code className="review-code" code={item.snippet} />}
          <p className={`yours${item.correct ? '' : ' is-wrong'}`}>
            Your answer: {missed ? <em>not answered in time</em> : <code>{item.options[item.choice]}</code>}
          </p>
          {!item.correct && <p className="correct">Correct: <code>{item.options[item.answerIndex]}</code></p>}
          <p className="why">{item.explanation}</p>
          {!item.correct && item.materialId && (
            <p>
              <Link className="review-link" to={`/study?${new URLSearchParams({ course: courseSlug, material: item.materialId })}`}>
                Read “{item.concept}” again →
              </Link>
            </p>
          )}
        </div>
      </details>
    </li>
  );
}
