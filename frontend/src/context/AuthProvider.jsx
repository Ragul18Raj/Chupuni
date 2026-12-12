import { useMemo } from 'react';
import { useStore } from '../hooks/useStore.js';
import { hashPassword, normaliseEmail } from '../lib/accounts.js';
import { KEYS } from '../lib/storage.js';
import { AuthContext } from './contexts.js';

const CANT_SAVE = 'Couldn’t save your account. Browser storage is blocked or full.';

/* Knows who is logged in and shares it with the whole app.
   register and login throw an Error with a readable message when they fail. */
export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useStore(KEYS.accounts);
  const [session, setSession] = useStore(KEYS.session, null);

  const value = useMemo(() => {
    const find = email => accounts.find(a => a.email === normaliseEmail(email));
    const account = session ? find(session.email) : undefined;

    async function register({ name, email, password }) {
      if (find(email)) throw new Error('That email already has an account here. Log in instead.');
      const user = { name: name.trim(), email: normaliseEmail(email) };
      const saved = { ...user, ...(await hashPassword(password)) };
      if (!setAccounts(list => [...list, saved]) || !setSession({ email: user.email })) throw new Error(CANT_SAVE);
      return user;
    }

    async function login({ email, password }) {
      const found = find(email);
      const attempt = found && await hashPassword(password, found.salt);
      if (!found || attempt.hash !== found.hash) throw new Error('Email or password is not right.');
      if (!setSession({ email: found.email })) throw new Error(CANT_SAVE);
      return { name: found.name, email: found.email };
    }

    return {
      user: account ? { name: account.name, email: account.email } : null,
      register,
      login,
      logout: () => setSession(null),
    };
  }, [accounts, session, setAccounts, setSession]);

  return <AuthContext value={value}>{children}</AuthContext>;
}
