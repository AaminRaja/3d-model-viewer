import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { adminLogin } from '../api/client';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { token } = await adminLogin(username, password);
      localStorage.setItem('adminToken', token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError('Invalid username or password');
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <span style={styles.eyebrow}>Studio</span>
        <h2 style={styles.title}>Admin sign in</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />
          <div style={styles.passwordWrapper}>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ ...styles.input, marginBottom: 0, paddingRight: '54px' }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              style={styles.toggleLink}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.button}>
            Sign in
          </button>
        </form>
        <Link to="/" style={styles.backLink}>
          ← Back to gallery
        </Link>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100svh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  card: {
    width: '100%',
    maxWidth: '360px',
    background: 'var(--panel)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '28px',
  },
  eyebrow: {
    fontFamily: 'var(--mono)',
    fontSize: '0.72rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--accent)',
  },
  title: {
    fontSize: '1.4rem',
    margin: '6px 0 20px',
  },
  input: {
    display: 'block',
    width: '100%',
    padding: '10px 12px',
    marginBottom: '12px',
  },
  passwordWrapper: {
    position: 'relative',
    marginBottom: '16px',
  },
  toggleLink: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'var(--mono)',
    fontSize: '0.72rem',
    color: 'var(--accent-2)',
    padding: '4px',
    lineHeight: 1,
  },
  error: {
    color: 'var(--danger)',
    fontSize: '0.85rem',
    marginBottom: '12px',
  },
  button: {
    width: '100%',
    padding: '10px',
    background: 'var(--accent)',
    color: '#14171a',
    fontWeight: 600,
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  backLink: {
    display: 'inline-block',
    marginTop: '18px',
    fontSize: '0.82rem',
    color: 'var(--text-muted)',
    textDecoration: 'none',
  },
};
