import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { api, getVersion, subscribeVersion } from '../lib/api.js';

/* Loads one GET route and keeps it fresh.
     const { data, error, loading, setData } = useApi(user ? '/progress/me' : null);
   Pass null to load nothing. While a reload is running the old data stays
   on screen, so pages don't flash. Data from another path is never shown. */
export function useApi(path) {
  const version = useSyncExternalStore(subscribeVersion, getVersion);
  const [state, setState] = useState({ path: null, version: -1, data: null, error: null });

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api(path, { signal: controller.signal }).then(
      data => setState({ path, version, data, error: null }),
      error => {
        if (controller.signal.aborted) return;
        setState(s => ({ path, version, data: s.path === path ? s.data : null, error }));
      },
    );
    return () => controller.abort();
  }, [path, version]);

  const mine = Boolean(path) && state.path === path;
  const setData = useCallback(update => setState(s => ({
    ...s, data: typeof update === 'function' ? update(s.data) : update,
  })), []);

  return {
    data: mine ? state.data : null,
    error: mine ? state.error : null,
    loading: Boolean(path) && !(mine && state.version === version),
    setData,
  };
}
