import { useState } from 'react';
import { useLocation } from 'react-router-dom';

/* Reads one value from the address (e.g. #/study?concept=Flexbox) each time
   the learner arrives through a link, and hands it to `apply`. Pages stay
   mounted while hidden, so reading it only on first render is not enough. */
export function useLinkedParam(name, active, apply) {
  const location = useLocation();
  const [seenKey, setSeenKey] = useState(null);
  if (active && location.key !== seenKey) {
    setSeenKey(location.key);
    const value = new URLSearchParams(location.search).get(name);
    if (value !== null) apply(value);
  }
}
