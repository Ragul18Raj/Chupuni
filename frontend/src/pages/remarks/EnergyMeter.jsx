import { useState } from 'react';
import { ENERGY } from './options.js';

/* Five bars like a phone signal. value: 0 = nothing picked yet, 1 to 5 */
export default function EnergyMeter({ value, onChange }) {
  const [preview, setPreview] = useState(0);
  const level = preview || value;

  function onKeyDown(event) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.min(5, Math.max(1, value + step));
    onChange(next);
    event.currentTarget.children[next - 1].focus();
  }

  return (
    <>
      <div
        className="energy" role="radiogroup" aria-labelledby="energy-label"
        onKeyDown={onKeyDown} onMouseLeave={() => setPreview(0)}
      >
        {ENERGY.map((word, n) => (
          <button
            key={word}
            type="button"
            role="radio"
            className={`energy-bar${n < value ? ' is-lit' : ''}${n < preview ? ' is-preview' : ''}`}
            aria-checked={n + 1 === value}
            aria-label={`${n + 1} of 5 — ${word}`}
            tabIndex={n === Math.max(0, value - 1) ? 0 : -1}
            onClick={() => { onChange(n + 1); setPreview(0); }}
            onMouseEnter={() => setPreview(n + 1)}
          />
        ))}
      </div>
      <p className={`energy-word${level ? ' is-set' : ''}`}>{level ? ENERGY[level - 1] : 'Tap a bar'}</p>
    </>
  );
}
