function colourOf(token) {
  const text = token.trim();
  if (text.startsWith('<')) return ' tok-tag';
  if (/^["'=]/.test(text) || token.includes('="')) return ' tok-str';
  if (/^(if|const|let|var|document)$/.test(token)) return ' tok-key';
  return '';
}

/* "Spot the bug": every piece of the code is a button */
export default function BugCode({ question, answer, onPick }) {
  const look = n => {
    if (!answer) return '';
    if (n === question.answer) return ' is-right';
    return n === answer.choice ? ' is-wrong' : '';
  };

  return (
    <div className={`bug-code${answer ? ' is-done' : ''}`}>
      {question.tokens.map((token, n) => (token.trim() ? (
        <button
          key={n}
          type="button"
          className={`bug-tok${colourOf(token)}${look(n)}`}
          aria-label={`Code piece: ${token.trim()}`}
          disabled={Boolean(answer)}
          onClick={event => onPick(n, event.currentTarget)}
        >
          {token}
        </button>
      ) : token))}
    </div>
  );
}
