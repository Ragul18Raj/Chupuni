import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth, useToast } from '../../context/contexts.js';
import { normaliseUsername, USERNAME_PATTERN, validateAuth } from '../../lib/accounts.js';
import { api } from '../../lib/api.js';
import AuthField from './AuthField.jsx';
import '../../styles/auth.css';

const BLANK = { name: '', username: '', email: '', password: '', confirm: '', identifier: '' };
const FIELDS = {
  login: ['identifier', 'password'],
  register: ['name', 'username', 'email', 'password', 'confirm'],
};
const COPY = {
  login: {
    title: ['Welcome', 'back.'], intro: 'Log in with your username or email to continue learning.',
    button: 'Log in',
  },
  register: {
    title: ['Start', 'learning.'], intro: 'Create your account. Your username is how you appear on course rankings.',
    button: 'Create account',
  },
};

/* Asks the server whether a username is free, 400 ms after typing stops.
   Returns { username, available } or null while unknown. */
function useUsernameCheck(username, enabled) {
  const [result, setResult] = useState(null);
  const name = normaliseUsername(username);
  const valid = enabled && USERNAME_PATTERN.test(name);

  useEffect(() => {
    if (!valid) return;
    const controller = new AbortController();
    const id = setTimeout(() => {
      api(`/auth/username-available?${new URLSearchParams({ username: name })}`, { signal: controller.signal })
        .then(data => setResult({ username: name, available: data.available }), () => {});
    }, 400);
    return () => { clearTimeout(id); controller.abort(); };
  }, [name, valid]);

  return valid && result?.username === name ? result : null;
}

/* Only follow "next" links inside this app */
const safeNext = next => (next && next.startsWith('/') && !next.startsWith('//') ? next : '/');

export default function AuthPage() {
  const { user, ready, login, register, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const formRef = useRef(null);
  const [mode, setMode] = useState('login');
  const [values, setValues] = useState(BLANK);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const registering = mode === 'register';
  const copy = COPY[mode];
  const check = useUsernameCheck(values.username, registering);
  const next = safeNext(params.get('next'));

  useEffect(() => { document.title = 'Log in or Register | Chupuni'; }, []);

  function switchMode(nextMode) {
    setMode(nextMode);
    setErrors({});
  }

  async function submit(event) {
    event.preventDefault();
    const problems = validateAuth(values, registering);
    if (registering && check && !check.available && !problems.username) problems.username = 'That username is taken. Try another.';
    setErrors(problems);
    const firstBad = FIELDS[mode].find(field => problems[field]);
    if (firstBad) {
      formRef.current.elements[firstBad].focus();
      return;
    }
    setBusy(true);
    try {
      const account = await (registering ? register : login)(values);
      toast(registering ? `Account created. Welcome, ${account.name}!` : `Welcome back, ${account.name}!`);
      navigate(next);
    } catch (error) {
      setErrors({ ...error.fields, form: error.fields ? undefined : error.message });
      setBusy(false);
      const bad = FIELDS[mode].find(field => error.fields?.[field]);
      if (bad) formRef.current.elements[bad].focus();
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

  let usernameHint = '3–20 letters, numbers or underscores. Must be unique.';
  if (check) usernameHint = check.available ? `✓ @${check.username} is available.` : `@${check.username} is taken. Try another.`;

  return (
    <div className="auth-page">
      <header className="topbar">
        <Link className="brand auth-brand" to="/" aria-label="Chupuni Course Learning Platform home">
          <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span className="brand-copy">
            <span className="brand-name">Chupuni <span>Course Learning Platform</span></span>
            <span className="brand-sub">Register · Read · Quiz · Rank</span>
          </span>
        </Link>
        <Link className="auth-back" to="/">&larr; Back to home</Link>
      </header>

      <main className="auth-main">
        <div className="auth-grid" aria-hidden="true" />
        {!ready ? (
          <section className="auth-card"><p className="auth-intro">Checking your login…</p></section>
        ) : user && !busy ? (
          <section className="auth-card">
            <p className="auth-eyebrow"><span aria-hidden="true">&gt;</span> you are logged in</p>
            <h1>Hi, <span>{user.name}.</span></h1>
            <p className="auth-intro">@{user.username} · {user.email}</p>
            <Link className="auth-submit auth-submit--wide" to={next}>Continue <span aria-hidden="true">&rarr;</span></Link>
            <button
              className="auth-switch" type="button"
              onClick={async () => { await logout(); toast('Logged out. See you soon.'); }}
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
              {registering ? (
                <>
                  <AuthField {...field('name')} label="Full name" autoComplete="name" placeholder="Your name" />
                  <AuthField
                    {...field('username')} label="Username" autoComplete="username" placeholder="e.g. asha_k"
                    hint={usernameHint} hintGood={Boolean(check?.available)} spellCheck="false" autoCapitalize="none"
                  />
                  <AuthField {...field('email')} label="Gmail address" type="email" autoComplete="email" placeholder="you@gmail.com" />
                  <AuthField
                    {...field('password')} label="Password" type="password" autoComplete="new-password"
                    placeholder="At least 8 characters" hint="8+ characters with uppercase, lowercase and a number."
                  />
                  <AuthField {...field('confirm')} label="Confirm password" type="password" autoComplete="new-password" placeholder="Enter your password again" />
                </>
              ) : (
                <>
                  <AuthField
                    {...field('identifier')} label="Username or email" autoComplete="username"
                    placeholder="asha_k or you@gmail.com" spellCheck="false" autoCapitalize="none"
                  />
                  <AuthField {...field('password')} label="Password" type="password" autoComplete="current-password" placeholder="Your password" />
                </>
              )}
              <button className="auth-submit" type="submit" disabled={busy}>
                {busy ? 'One moment…' : copy.button} <span aria-hidden="true">&rarr;</span>
              </button>
              <p className="auth-message" role="alert">{errors.form}</p>
            </form>

            <p className="auth-footnote">
              <span aria-hidden="true">&lt;/&gt;</span> Passwords are hashed on the server. You stay logged in for 7 days on this browser.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
