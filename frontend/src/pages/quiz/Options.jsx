const KEYS = ['A', 'B', 'C', 'D'];

/* The four answer buttons. question.order is their shuffled order. */
export default function Options({ ref, question, answer, removed, onPick }) {
  const mono = question.mono || question.type === 'output';

  const look = option => {
    if (removed.includes(option)) return ' is-gone';
    if (!answer) return '';
    if (option === question.answer) return ' is-right';
    return option === answer.choice ? ' is-wrong' : ' is-dim';
  };

  return (
    <div className="options" role="group" aria-label="Answers" ref={ref}>
      {question.order.map((option, position) => (
        <button
          key={option}
          type="button"
          className={`option${mono ? ' is-mono' : ''}${look(option)}`}
          disabled={Boolean(answer) || removed.includes(option)}
          onClick={event => onPick(option, event.currentTarget)}
        >
          <span className="option-key">{KEYS[position]}</span>
          <span className="option-text">{question.options[option]}</span>
          <span className="option-mark" aria-hidden="true">{option === question.answer ? '✓' : '✕'}</span>
        </button>
      ))}
    </div>
  );
}
