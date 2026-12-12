import { useEffect, useEffectEvent, useRef, useState } from 'react';

/* Seconds spent so far. Stops while `running` is false and carries on from
   the same point afterwards. onTick(seconds) is called ten times a second. */
export function useStopwatch(running, onTick) {
  const [elapsed, setElapsed] = useState(0);
  const total = useRef(0);
  const tick = useEffectEvent(seconds => onTick?.(seconds));

  useEffect(() => {
    if (!running) return;
    const before = total.current;
    const start = performance.now();
    const update = () => {
      total.current = before + (performance.now() - start) / 1000;
      setElapsed(total.current);
    };
    const id = setInterval(() => { update(); tick(total.current); }, 100);
    return () => { clearInterval(id); update(); };
  }, [running]);

  return elapsed;
}
