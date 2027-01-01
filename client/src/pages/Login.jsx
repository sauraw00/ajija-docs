import { useState } from 'react';
import { api } from '../api/client';
import { Avatar } from '../components/Avatar';
import { DocsLogo, EyeIcon, EyeOffIcon } from '../components/Icons';

const DEMO_ACCOUNTS = [
  { name: 'Saurabh', email: 'saurabh@demo.com' },
  { name: 'Priya', email: 'priya@demo.com' },
  { name: 'Alex', email: 'alex@demo.com' },
];

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('saurabh@demo.com');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const selected = DEMO_ACCOUNTS.find((a) => a.email === email) || DEMO_ACCOUNTS[0];

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await api('/auth/login', { method: 'POST', body: { email, password } });
      onLogin(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-shell">
      <div className="login-card">
        <div className="login-brand">
          <DocsLogo size={44} />
          <h1>Sign in</h1>
          <p className="login-sub">to continue to AJAIJA docs</p>
          <div className="login-selected-chip">
            <Avatar name={selected.name} email={selected.email} size={22} />
            <span>{selected.email}</span>
          </div>
        </div>

        <form className="login-form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="login-account">Demo account</label>
            <select
              id="login-account"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
            >
              {DEMO_ACCOUNTS.map((a) => (
                <option key={a.email} value={a.email}>
                  {a.name} — {a.email}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <div className="password-wrap">
              <input
                id="login-password"
                type={showPw ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                autoFocus
                required
              />
              <button
                type="button"
                className="icon-btn pw-toggle"
                aria-label={showPw ? 'Hide password' : 'Show password'}
                onClick={() => setShowPw((v) => !v)}
              >
                {showPw ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
              </button>
            </div>
          </div>

          {error && <p className="login-error" role="alert">{error}</p>}

          <div className="login-actions">
            <button type="submit" className="btn-blue login-submit" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </div>
        </form>
      </div>

      <footer className="login-footer">
        <span>AJAIJA docs</span>
        <span>Demo accounts: saurabh@demo.com · priya@demo.com · alex@demo.com</span>
      </footer>
    </div>
  );
}
