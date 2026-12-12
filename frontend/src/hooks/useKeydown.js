import { useEffect, useEffectEvent } from 'react';

/* Listens for key presses on the whole page while `enabled` is true.
   Ignored while a pop-up is open, because the pop-up owns the keyboard. */
export function useKeydown(handler, enabled = true) {
  const onKey = useEffectEvent(event => {
    if (document.querySelector('dialog[open]')) return;
    handler(event);
  });
  useEffect(() => {
    if (!enabled) return;
    const listener = event => onKey(event);
    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, [enabled]);
}

export const isTyping = event => Boolean(event.target.closest?.('input, textarea, select'));
