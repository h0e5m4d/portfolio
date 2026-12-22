import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { gate } from '../../data/gate.js';
import styles from './PasswordGate.module.css';

const STORAGE_KEY = 'preview-access';

/*
  PasswordGate: wraps the whole site (see main.jsx). If the preview is
  locked and this visitor hasn't entered the password yet, it shows the
  password screen instead of the site.

  After a correct password, the hash is saved in the browser, so the
  visitor isn't asked again on this device. Saving the hash (not just
  "true") means changing the password locks everyone out again.
*/
export default function PasswordGate({ children }) {
  const { pathname } = useLocation();
  const [unlocked, setUnlocked] = useState(
    () => !gate.enabled || readSaved() === gate.passwordHash,
  );

  const isOpenPath = gate.openPaths.some((path) => pathname.startsWith(path));
  if (unlocked || isOpenPath) return children;

  return <GateScreen onUnlock={() => setUnlocked(true)} />;
}

function GateScreen({ onUnlock }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0); // restarts the shake animation
  const inputRef = useRef(null);

  // While locked: a tab title, and ask search engines not to index this.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Private preview — Tu Linh Tran';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault(); // stop the browser from reloading the page
    const hash = await sha256(value);
    if (hash === null) {
      setError('Please open this page over https');
      return;
    }
    if (hash === gate.passwordHash) {
      save(hash);
      onUnlock();
    } else {
      setError('Wrong password, try again');
      setAttempt((n) => n + 1);
      setValue('');
      inputRef.current?.focus();
    }
  };

  return (
    <main className={styles.screen}>
      <div className={styles.card}>
        <p className={styles.mark}>
          <span aria-hidden="true">⁑</span> TULINHTRAN<span className={styles.slash}>/</span>
        </p>

        <h1 className={styles.title}>Private preview</h1>
        <p className={styles.text}>
          This portfolio is still in progress. Enter the password to take a look.
        </p>

        <form onSubmit={onSubmit} className={styles.form}>
          <label htmlFor="preview-password" className="visually-hidden">
            Password
          </label>
          <input
            key={attempt}
            ref={inputRef}
            id="preview-password"
            type="password"
            autoComplete="current-password"
            autoFocus
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError('');
            }}
            placeholder="Password"
            className={styles.input}
            data-shake={attempt > 0}
            aria-invalid={Boolean(error)}
            aria-describedby="preview-error"
          />
          <button type="submit" className={styles.button} disabled={!value}>
            Enter <span aria-hidden="true">→</span>
          </button>
        </form>

        {/* aria-live: screen readers announce the error when it appears. */}
        <p id="preview-error" className={styles.error} aria-live="polite">
          {error}
        </p>
      </div>

      <Link to="/legal" className={styles.legal}>
        Imprint &amp; Privacy
      </Link>
    </main>
  );
}

// SHA-256 with the browser's built-in crypto. Only available on https
// (and localhost), so it returns null elsewhere instead of crashing.
async function sha256(text) {
  if (!window.crypto?.subtle) return null;
  const bytes = new TextEncoder().encode(text);
  const digest = await window.crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function save(hash) {
  try {
    localStorage.setItem(STORAGE_KEY, hash);
  } catch {
    /* storage blocked: they'll just be asked again next visit */
  }
}
