/* Colours a piece of code. Builds real React elements, so code that contains
   tags is always shown as text and never runs as HTML. */
const TOKEN = /(<!--.*?-->|\/\*.*?\*\/|\/\/.*)|(<\/?[\w-]+|\/?>)|("[^"\n]*"|'[^'\n]*')|\b(const|let|var|if|else|for|return|function|typeof|new)\b|([a-z-]+)(?=\s*:\s)|\b(\d+(?:\.\d+)?)\b/g;
const CLASSES = ['tok-note', 'tok-tag', 'tok-str', 'tok-key', 'tok-attr', 'tok-num'];

export default function Code({ code, className = '' }) {
  const parts = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const kind = match.slice(1).findIndex(Boolean);
    parts.push(code.slice(last, match.index));
    parts.push(<span key={match.index} className={CLASSES[kind]}>{match[0]}</span>);
    last = match.index + match[0].length;
  }
  parts.push(code.slice(last));
  return <pre className={`code ${className}`}><code>{parts}</code></pre>;
}
