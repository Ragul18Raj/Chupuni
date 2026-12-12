import { useEffect, useState } from 'react';
import { prefersLessMotion } from '../lib/utils.js';

/* Reveals text one letter at a time, with a short stop after each sentence.
   Give the component a key={text} so a new text starts from the beginning. */
export function useTypewriter(text) {
  const [count, setCount] = useState(() => (prefersLessMotion() ? text.length : 0));

  useEffect(() => {
    if (count >= text.length) return;
    const id = setTimeout(() => setCount(count + 1), text[count - 1] === '.' ? 220 : 16);
    return () => clearTimeout(id);
  }, [count, text]);

  return text.slice(0, count);
}
