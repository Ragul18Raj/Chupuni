import { useState } from 'react';
import { isTyping, useKeydown } from '../../hooks/useKeydown.js';
import { shuffle } from '../../lib/utils.js';

/* One card per study material: the title on the front, its summary on the
   back. "Again" sends a card to the back of the pile; "Got it" takes it out. */
export default function Flashcards({ materials, active, onOpen }) {
  const [pile, setPile] = useState(() => shuffle(materials));
  const [flipped, setFlipped] = useState(false);
  const card = pile[0];

  function answer(gotIt) {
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
        <span>You got through all {materials.length} {materials.length === 1 ? 'card' : 'cards'}.</span>
        <button type="button" onClick={() => setPile(shuffle(materials))}>Go again ↻</button>
      </div>
    );
  }

  return (
    <div className="flash">
      <p className="flash-count">{pile.length} {pile.length === 1 ? 'card' : 'cards'} left</p>
      <div className={`flash-card${flipped ? ' is-flipped' : ''}`} key={`${card.id}-${pile.length}`}>
        <button type="button" className="flash-side flash-front" inert={flipped} onClick={() => setFlipped(true)}>
          <span>Material {card.order}</span>
          <b>{card.title}</b>
          <small>Say what you know about it, then flip.</small>
        </button>
        <div className="flash-side flash-back" inert={!flipped}>
          <b>{card.title}</b>
          <p>{card.summary}</p>
          <button type="button" className="flash-open" onClick={() => onOpen(card.id)}>Read the full material →</button>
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
