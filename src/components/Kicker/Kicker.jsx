import styles from './Kicker.module.css';

/*
  Kicker: the small "⁑ Hello/" line above every page title.
  Each page passes its own word: <Kicker>About</Kicker> → ⁑ ABOUT/
*/
export default function Kicker({ children }) {
  return (
    <p className={styles.kicker}>
      <span aria-hidden="true">⁑</span> {children}/
    </p>
  );
}
