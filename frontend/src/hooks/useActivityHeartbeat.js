import { useEffect } from 'react';
import { api } from '../lib/api.js';

export const BEAT_MS = 60_000;          // one heartbeat a minute
export const IDLE_MS = 3 * 60_000;      // no click, key or scroll for 3 minutes = away

/* Tells the server "still learning <course>" about once a minute while
   `enabled` is true, the tab is visible and the learner has done something
   recently. The server turns these beats into minutes for the consistency
   chart (1 hour on a day = a consistent day) and ignores long gaps, so an
   open but forgotten tab does not count. */
export function useActivityHeartbeat(courseSlug, enabled) {
  useEffect(() => {
    if (!courseSlug || !enabled) return;
    let lastInput = Date.now();
    const touched = () => { lastInput = Date.now(); };
    const beat = () => {
      if (document.visibilityState !== 'visible' || Date.now() - lastInput > IDLE_MS) return;
      api('/activity/heartbeat', { method: 'POST', body: { courseSlug } }).catch(() => {});
    };
    const onVisible = () => { if (document.visibilityState === 'visible') { touched(); beat(); } };

    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];
    events.forEach(name => document.addEventListener(name, touched, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', onVisible);
    beat(); // starts the clock on the server
    const id = setInterval(beat, BEAT_MS);

    return () => {
      clearInterval(id);
      events.forEach(name => document.removeEventListener(name, touched, { capture: true }));
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [courseSlug, enabled]);
}
