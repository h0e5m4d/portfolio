import { useEffect, useRef, useState } from 'react';

import { greetings } from '../../data/home.js';
import { getPage } from '../../data/pages.js';
import Strokes from './Strokes.jsx';
import { wait } from './usePageLoading.js';
import styles from './Loader.module.css';

/*
  Intro: the opening screen, before the site appears.

    1. Six strokes grow into the ⁑ mark.
    2. They turn into one drawing after another, each with a hello in
       one of your languages (data/home.js).
    3. They become the ⁑ mark again, which flies to its place in the
       top-left corner while the site fades in behind it.

  The site is already loading underneath, so the time is put to use.
  A click or any key skips to step 3.
*/
const STEP_TIME = 340; // per greeting, in milliseconds
const FLY_TIME = 650; // same as in Loader.module.css
const MAX_WAIT = 4000; // never hold a slow connection longer than this

const drawings = ['about', 'projects', 'archive', 'caseStudy', 'home'];

const steps = [
  { shape: 'mark' },
  ...greetings.map((greeting, i) => ({ ...greeting, shape: drawings[i % drawings.length] })),
  { shape: 'mark', text: 'Tu Linh Tran', lang: 'vi' },
];

export default function Intro({ pathname, onDone }) {
  const [step, setStep] = useState(0);
  const [flight, setFlight] = useState(null); // CSS transform to the corner
  const drawingRef = useRef(null);
  // The newest onDone, readable from the effect without restarting it.
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    let over = false;
    let flying = false;

    const fly = async () => {
      if (over || flying) return;
      flying = true;
      setStep(steps.length - 1);
      setFlight(flightTo(document.querySelector('[data-logo-mark]'), drawingRef.current));
      await wait(FLY_TIME);
      if (!over) onDoneRef.current();
    };

    const play = async () => {
      const ready = Promise.race([
        Promise.allSettled([getPage(pathname).load?.(), document.fonts.ready]),
        wait(MAX_WAIT),
      ]);
      await wait(450);
      for (let i = 1; i < steps.length; i += 1) {
        if (over || flying) return;
        setStep(i);
        await wait(STEP_TIME);
      }
      await wait(200);
      await ready;
      fly();
    };

    // `repeat`: still holding Enter from the password doesn't count.
    const onKey = (event) => {
      if (!event.repeat) fly();
    };

    play();
    window.addEventListener('pointerdown', fly);
    window.addEventListener('keydown', onKey);
    return () => {
      over = true;
      window.removeEventListener('pointerdown', fly);
      window.removeEventListener('keydown', onKey);
    };
  }, [pathname]);

  const { shape, text, lang } = steps[step];

  return (
    <div className={styles.intro} data-flying={flight !== null}>
      <div className={styles.stack}>
        <div ref={drawingRef} className={styles.drawing} style={{ transform: flight ?? 'none' }}>
          <Strokes shape={shape} enter="grow" />
        </div>
        <p key={step} lang={lang} className={styles.hello} aria-hidden="true">
          {text}
        </p>
      </div>
      <p className="visually-hidden" role="status">
        Loading
      </p>
    </div>
  );
}

// How far to move and shrink `from` so it lands exactly on `to`.
function flightTo(to, from) {
  if (!to || !from) return 'scale(0)';
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  const x = b.left + b.width / 2 - (a.left + a.width / 2);
  const y = b.top + b.height / 2 - (a.top + a.height / 2);
  // The ⁑ character is about 0.9 of its font size tall and sits slightly low.
  const fontSize = parseFloat(getComputedStyle(to).fontSize);
  return `translate(${x}px, ${y + fontSize * 0.05}px) scale(${(fontSize * 0.9) / (a.height * 0.84)})`;
}
