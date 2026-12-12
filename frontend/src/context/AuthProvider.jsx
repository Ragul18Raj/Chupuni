import { useEffect, useMemo, useState } from 'react';
import { api, invalidate, onSessionEnded } from '../lib/api.js';
import { AuthContext } from './contexts.js';

/* Knows who is logged in and shares it with the whole app. The session is an
   httpOnly cookie set by the server; on start-up /auth/me says whose it is.
   register and login throw the server's ApiError when they fail. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    api('/auth/me')
      .then(data => { if (live) setUser(data.user); })
      .catch(() => { if (live) setUser(null); })
      .finally(() => { if (live) setReady(true); });
    const stop = onSessionEnded(() => setUser(null));
    return () => { live = false; stop(); };
  }, []);

  const value = useMemo(() => {
    const signIn = data => {
      setUser(data.user);
      invalidate();
      return data.user;
    };
    return {
      user,
      ready,
      register: async ({ name, username, email, password }) =>
        signIn(await api('/auth/register', { method: 'POST', body: { name, username, email, password } })),
      login: async ({ identifier, password }) =>
        signIn(await api('/auth/login', { method: 'POST', body: { identifier, password } })),
      logout: async () => {
        await api('/auth/logout', { method: 'POST' }).catch(() => {});
        setUser(null);
        invalidate();
      },
    };
  }, [user, ready]);

  return <AuthContext value={value}>{children}</AuthContext>;
}
