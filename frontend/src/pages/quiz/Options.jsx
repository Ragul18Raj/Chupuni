const KEYS = ['A', 'B', 'C', 'D'];

/* The four answer buttons. Once answered, the server's answerIndex shows
   which one was right. */
export default function Options({ ref, question, answer, disabled, onPick }) {
  const look = n => {
    if (!answer) return '';
    if (n === answer.answerIndex) return ' is-right';
    if (n === answer.choice) return ' is-wrong';
    return ' is-dim';
  };

  return (
    <div className="options" role="group" aria-label="Answers" ref={ref}>
      {question.options.map((text, n) => (
        <button
          key={n}
          type="button"
          className={`option${question.snippet ? ' is-mono' : ''}${look(n)}`}
          disabled={Boolean(answer) || disabled}
          onClick={event => onPick(n, event.currentTarget)}
        >
          <span className="option-key">{KEYS[n]}</span>
          <span className="option-text">{text}</span>
          <span className="option-mark" aria-hidden="true">{n === answer?.answerIndex ? '✓' : '✕'}</span>
        </button>
      ))}
    </div>
  );
}
