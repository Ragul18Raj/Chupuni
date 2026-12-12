import { useEffect, useState } from 'react';
import { prefersLessMotion } from '../lib/utils.js';

/* Counts from 0 up to `target`, slowing down at the end. */
export function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(() => (prefersLessMotion() ? target : 0));

  useEffect(() => {
    if (prefersLessMotion()) return;
    let frame;
    const start = performance.now();
    const step = now => {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      setValue(target * (1 - (1 - p) ** 3));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}
