/* Small wrapper around localStorage.
   Every component that uses the same key sees the same value, and is told
   when it changes (here or in another browser tab). */

export const KEYS = {
  history: 'chupuni.quiz.history',
  remarks: 'chupuni.remarks',
  accounts: 'chupuni.accounts',
  session: 'chupuni.session',
  enrolled: 'chupuni.enrolled',
  learned: 'chupuni.study.learned',
};

const cache = new Map(); // key -> { raw, value }
const listeners = new Set();

function readRaw(key) {
  try { return localStorage.getItem(key); } catch { return null; } // storage blocked
}

/* Returns the same object until the stored text changes, which is what
   React's useSyncExternalStore needs. */
export function readStore(key, fallback) {
  const raw = readRaw(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value;

  let value = fallback;
  if (raw !== null) {
    try { value = JSON.parse(raw); } catch { value = fallback; }
    if (Array.isArray(fallback) && !Array.isArray(value)) value = fallback;
  }
  cache.set(key, { raw, value });
  return value;
}

/* Saves a value (null removes it). Returns false if the browser refused. */
export function writeStore(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch { return false; }
  listeners.forEach(notify => notify());
  return true;
}

export function subscribe(notify) {
  listeners.add(notify);
  window.addEventListener('storage', notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', notify);
  };
}
