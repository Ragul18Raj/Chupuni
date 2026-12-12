import { useEffect, useState } from 'react';

/* The current time in milliseconds, updated every `ms` while `running`. */
export function useNow(running, ms = 250) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [running, ms]);
  return now;
}
