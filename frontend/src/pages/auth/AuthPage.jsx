import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, useToast } from '../../context/contexts.js';
import { validateAuth } from '../../lib/accounts.js';
import AuthField from './AuthField.jsx';
import '../../styles/auth.css';

const BLANK = { name: '', email: '', password: '', confirm: '' };
const COPY = {
  login: {
    title: ['Welcome', 'back.'], intro: 'Log in to continue your learning journey.',
    button: 'Log in', hint: 'Use at least 8 characters.',
  },
  register: {
    title: ['Start', 'learning.'], intro: 'Create an account to start your learning journey.',
    button: 'Create account', hint: 'Use 8+ characters with uppercase, lowercase, and a number.',
  },
};

export default function AuthPage() {
  const { user, login, register, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [mode, setMode] = useState('login');
  const [values, setValues] = useState(BLANK);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const registering = mode === 'register';
  const copy = COPY[mode];

  useEffect(() => { document.title = 'Log in or Register | Chupuni'; }, []);

  function switchMode(next) {
    setMode(next);
    setErrors({});
  }

  async function submit(event) {
    event.preventDefault();
    const problems = validateAuth(values, registering);
    setErrors(problems);
    const firstBad = ['name', 'email', 'password', 'confirm'].find(field => problems[field]);
    if (firstBad) {
      formRef.current.elements[firstBad].focus();
      return;
    }
    setBusy(true);
    try {
      const account = await (registering ? register : login)(values);
      toast(registering ? `Account created. Welcome, ${account.name}!` : `Welcome back, ${account.name}!`);
      navigate('/');
    } catch (error) {
      setErrors({ form: error.message });
      setBusy(false);
    }
  }

  const field = name => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: event => {
      setValues({ ...values, [name]: event.target.value });
      setErrors({ ...errors, [name]: undefined, form: undefined });
    },
  });

  return (
    <div className="auth-page">
      <header className="topbar">
        <Link className="brand auth-brand" to="/" aria-label="Chupuni Learning Academy home">
          <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span className="brand-copy">
            <span className="brand-name">Chupuni <span>Learning Academy</span></span>
            <span className="brand-sub">Pre-Placement Training</span>
          </span>
        </Link>
        <Link className="auth-back" to="/">&larr; Back to home</Link>
      </header>

      <main className="auth-main">
        <div className="auth-grid" aria-hidden="true" />
        {user && !busy ? (
          <section className="auth-card">
            <p className="auth-eyebrow"><span aria-hidden="true">&gt;</span> you are logged in</p>
            <h1>Hi, <span>{user.name}.</span></h1>
            <p className="auth-intro">{user.email}</p>
            <button
              className="auth-submit auth-submit--wide" type="button"
              onClick={() => { logout(); toast('Logged out. See you soon.'); }}
            >
              Log out
            </button>
          </section>
        ) : (
          <section className="auth-card" aria-labelledby="auth-title">
            <p className="auth-eyebrow"><span aria-hidden="true">&gt;</span> your next step starts here</p>
            <h1 id="auth-title">{copy.title[0]} <span>{copy.title[1]}</span></h1>
            <p className="auth-intro">{copy.intro}</p>

            <div className="auth-tabs" role="group" aria-label="Choose an account action">
              {Object.entries(COPY).map(([key, { button }]) => (
                <button
                  key={key}
                  className={`auth-tab${mode === key ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={mode === key}
                  onClick={() => switchMode(key)}
                >
                  {button}
                </button>
              ))}
            </div>

            <form className="auth-form" onSubmit={submit} noValidate ref={formRef}>
              {registering && (
                <AuthField {...field('name')} label="Full name" autoComplete="name" placeholder="Your name" />
              )}
              <AuthField {...field('email')} label="Email address" type="email" autoComplete="email" placeholder="you@example.com" />
              <AuthField
                {...field('password')} label="Password" type="password" hint={copy.hint} placeholder="At least 8 characters"
                autoComplete={registering ? 'new-password' : 'current-password'}
              />
              {registering && (
                <AuthField {...field('confirm')} label="Confirm password" type="password" autoComplete="new-password" placeholder="Enter your password again" />
              )}
              <button className="auth-submit" type="submit" disabled={busy}>
                {busy ? 'One moment…' : copy.button} <span aria-hidden="true">&rarr;</span>
              </button>
              <p className="auth-message" role="alert">{errors.form}</p>
            </form>

            <p className="auth-footnote">
              <span aria-hidden="true">&lt;/&gt;</span> Demo sign-in: accounts are saved in this browser only.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
