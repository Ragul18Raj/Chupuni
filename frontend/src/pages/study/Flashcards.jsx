import { useState } from 'react';
import Code from '../../components/Code.jsx';
import { isTyping, useKeydown } from '../../hooks/useKeydown.js';
import { TOPIC_NAME } from '../../lib/report.js';
import { shuffle } from '../../lib/utils.js';

/* "Again" sends a card to the back of the pile; "Got it" takes it out */
export default function Flashcards({ notes, active, onAnswer }) {
  const [pile, setPile] = useState(() => shuffle(notes));
  const [flipped, setFlipped] = useState(false);
  const card = pile[0];

  function answer(gotIt) {
    onAnswer(card.concept, gotIt);
    setPile(gotIt ? pile.slice(1) : [...pile.slice(1), card]);
    setFlipped(false);
  }

  useKeydown(event => {
    if (!card || isTyping(event) || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === ' ' && !event.target.closest('button')) { event.preventDefault(); setFlipped(!flipped); }
    if (flipped && event.key === '1') answer(false);
    if (flipped && event.key === '2') answer(true);
  }, active);

  if (!card) {
    return (
      <div className="flash-done">
        <p>Pile cleared.</p>
        <span>You got through all {notes.length} {notes.length === 1 ? 'card' : 'cards'}.</span>
        <button type="button" onClick={() => setPile(shuffle(notes))}>Go again ↻</button>
      </div>
    );
  }

  return (
    <div className="flash">
      <p className="flash-count">{pile.length} {pile.length === 1 ? 'card' : 'cards'} left</p>
      <div className={`flash-card${flipped ? ' is-flipped' : ''}`} key={`${card.concept}-${pile.length}`}>
        <button type="button" className="flash-side flash-front" inert={flipped} onClick={() => setFlipped(true)}>
          <span>{TOPIC_NAME[card.topic]}</span>
          <b>{card.concept}</b>
          <small>Say what you know about it, then flip.</small>
        </button>
        <div className="flash-side flash-back" inert={!flipped}>
          <b>{card.concept}</b>
          <p>{card.tip}</p>
          <Code code={card.code} />
        </div>
      </div>
      <div className="flash-actions">
        {flipped ? (
          <>
            <button type="button" onClick={() => answer(false)}>Again <kbd>1</kbd></button>
            <button type="button" className="is-main" onClick={() => answer(true)}>Got it <kbd>2</kbd></button>
          </>
        ) : <button type="button" className="is-main" onClick={() => setFlipped(true)}>Flip the card <kbd>Space</kbd></button>}
      </div>
    </div>
  );
}
