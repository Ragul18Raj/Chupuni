import { Link } from 'react-router-dom';
import { useAuth, useToast } from '../context/contexts.js';
import { useApi } from '../hooks/useApi.js';

export default function TopBar({ onSearch }) {
  const { user, logout } = useAuth();
  const toast = useToast();
  const { data } = useApi(user ? '/progress/me' : null);
  const average = data?.summary.averageBest;

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
        <div>
          <h1>Chupuni <span>Course Learning Platform</span></h1>
          <p className="brand-sub">Register · Read · Quiz · Rank</p>
        </div>
      </div>

      <div className="topbar-actions">
        {average != null && (
          <p className="topbar-score">
            <span className="topbar-score-dot" aria-hidden="true" />
            <span className="topbar-score-label">Average best</span> <b>{average}%</b>
          </p>
        )}
        <button className="topbar-search" type="button" onClick={onSearch} aria-label="Search everything">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
          <span>Search</span> <kbd>Ctrl K</kbd>
        </button>
        {user ? (
          <div className="topbar-user">
            <span className="avatar" aria-hidden="true">{user.name[0].toUpperCase()}</span>
            <span className="topbar-name" title={`@${user.username}`}>{user.name}</span>
            <button type="button" onClick={async () => { await logout(); toast('Logged out. See you soon.'); }}>Log out</button>
          </div>
        ) : (
          <Link className="auth-link" to="/auth">Log in<span className="auth-link-more"> / Sign up</span></Link>
        )}
      </div>
    </header>
  );
}
