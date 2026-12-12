import { useCallback, useSyncExternalStore } from 'react';
import { readStore, subscribe, writeStore } from '../lib/storage.js';

const EMPTY = [];

/* Like useState, but saved in the browser and shared by every component.
     const [notes, setNotes] = useStore(KEYS.remarks);
   setNotes returns false when the browser could not save. */
export function useStore(key, fallback = EMPTY) {
  const value = useSyncExternalStore(subscribe, () => readStore(key, fallback));
  const setValue = useCallback(next => {
    const result = typeof next === 'function' ? next(readStore(key, fallback)) : next;
    return writeStore(key, result);
  }, [key, fallback]);
  return [value, setValue];
}
