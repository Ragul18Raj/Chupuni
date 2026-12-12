import { Link } from 'react-router-dom';
import { useAuth, useToast } from '../context/contexts.js';
import { useStore } from '../hooks/useStore.js';
import { bestScore } from '../lib/report.js';
import { KEYS } from '../lib/storage.js';

export default function TopBar({ onSearch }) {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [history] = useStore(KEYS.history);
  const best = bestScore(history);

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
        <div>
          <h1>Chupuni <span>Learning Academy</span></h1>
          <p className="brand-sub">Pre-Placement Training</p>
        </div>
      </div>

      <div className="topbar-actions">
        {best !== null && (
          <p className="topbar-score">
            <span className="topbar-score-dot" aria-hidden="true" />
            <span className="topbar-score-label">Best quiz</span> <b>{best}%</b>
          </p>
        )}
        <button className="topbar-search" type="button" onClick={onSearch} aria-label="Search everything">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
          <span>Search</span> <kbd>Ctrl K</kbd>
        </button>
        {user ? (
          <div className="topbar-user">
            <span className="avatar" aria-hidden="true">{user.name[0].toUpperCase()}</span>
            <span className="topbar-name">{user.name}</span>
            <button type="button" onClick={() => { logout(); toast('Logged out. See you soon.'); }}>Log out</button>
          </div>
        ) : (
          <Link className="auth-link" to="/auth">Log in<span className="auth-link-more"> / Sign up</span></Link>
        )}
      </div>
    </header>
  );
}
