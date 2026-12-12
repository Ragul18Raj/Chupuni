import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/contexts.js';
import { invalidate } from '../lib/api.js';
import { levelClass } from '../lib/utils.js';

/* Small shared pieces: loading and error messages, the log-in gate and the
   level badge. Styles are in styles/base.css, section 5. */

export function Loading({ text = 'Loading…' }) {
  return <p className="state-note" role="status">{text}</p>;
}

export function LoadError({ error }) {
  return (
    <div className="state-box is-error" role="alert">
      <p>{error.message}</p>
      <button type="button" onClick={invalidate}>Try again</button>
    </div>
  );
}

/* Shows the children only to a logged-in learner. Everyone else gets a
   short message and a link that comes back here after logging in. */
export function RequireLogin({ title, text, children }) {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <Loading text="Checking your login…" />;
  if (user) return children;
  const next = encodeURIComponent(location.pathname + location.search);
  return (
    <div className="gate">
      <span className="gate-lock" aria-hidden="true">⌁</span>
      <h2>{title}</h2>
      <p>{text}</p>
      <Link className="gate-button" to={`/auth?next=${next}`}>Log in or sign up <span aria-hidden="true">→</span></Link>
    </div>
  );
}

export function LevelBadge({ level }) {
  return <span className={`level-badge ${levelClass(level)}`}>{level}</span>;
}
