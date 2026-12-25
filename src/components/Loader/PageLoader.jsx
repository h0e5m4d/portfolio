import Strokes from './Strokes.jsx';
import styles from './Loader.module.css';

/*
  PageLoader: the short loading screen between two pages.

  The ⁑ mark turns into a drawing for the page you're heading to, with
  its name below. It covers the content but sits *under* the four
  corners, so the navigation stays in place and stays clickable.

  It is always in the page and only fades in and out. When it does is
  decided in usePageLoading.js.
*/
export default function PageLoader({ page, active }) {
  return (
    <div className={styles.page} data-active={active}>
      {/* A new key rebuilds the drawing, so its animation starts over. */}
      <div key={page.label} className={styles.stack}>
        <Strokes shape={page.shape} enter="morph" />
        <p className={styles.label} aria-hidden="true">
          <span className={styles.slash}>/</span>
          {[...page.label].map((letter, i) => (
            <span key={i} className={styles.letter} style={{ '--i': i }}>
              {letter}
            </span>
          ))}
        </p>
      </div>
      <p className="visually-hidden" role="status">
        {active ? `Loading ${page.label}` : ''}
      </p>
    </div>
  );
}
