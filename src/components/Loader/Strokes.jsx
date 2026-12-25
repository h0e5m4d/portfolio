import shapes from './shapes.js';
import styles from './Strokes.module.css';

/*
  Strokes: six rounded bars that form one of the drawings in shapes.js.

  Change `shape` and the bars glide to their new places: we only hand
  each bar its position as CSS variables, and a CSS transition does the
  moving.

  Props:
    shape – a name from shapes.js
    enter – how the bars appear the first time:
            'grow'  each bar grows from nothing (opening screen)
            'morph' the bars start as the ⁑ mark (between pages)
*/
export default function Strokes({ shape, enter }) {
  return (
    <span className={styles.strokes} data-shape={shape} data-enter={enter} aria-hidden="true">
      {shapes[shape].map((stroke, i) => (
        <span
          key={i}
          className={styles.stroke}
          style={{ '--i': i, ...place(stroke), ...place(shapes.mark[i], '-from') }}
        />
      ))}
    </span>
  );
}

// Two end points → middle, length and angle, which is what CSS needs.
function place([x1, y1, x2, y2], suffix = '') {
  return {
    [`--x${suffix}`]: (x1 + x2) / 2,
    [`--y${suffix}`]: (y1 + y2) / 2,
    [`--length${suffix}`]: Math.hypot(x2 - x1, y2 - y1),
    [`--angle${suffix}`]: `${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI}deg`,
  };
}
