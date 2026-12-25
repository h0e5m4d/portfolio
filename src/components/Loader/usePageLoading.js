import { startTransition, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { getPage } from '../../data/pages.js';

// Shortest time the loading screen stays, in milliseconds. The pages load
// faster than this, so without it the drawing would only flash up.
const MIN_TIME = 700;

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
  usePageLoading: keeps the old page on screen while the next one loads.

  There are two locations. `location` is the address bar and changes as
  soon as you click. `shown` is the page being displayed and follows once
  the new page's file is here and MIN_TIME is over. While they differ,
  the loading screen is up.

  Returns:
    shown   – give this to <Routes location={…}>
    page    – the page being loaded (or the current one)
    loading – true while the loading screen should be visible
*/
export function usePageLoading() {
  const location = useLocation();
  const [settled, setSettled] = useState(location);

  // Only a new path is a new page. A change after the "?" (the project
  // filter) shows immediately, and so does everything for visitors who
  // prefer reduced motion.
  const loading = location.pathname !== settled.pathname && !prefersReducedMotion();

  useEffect(() => {
    if (!loading) {
      setSettled(location);
      return;
    }
    let cancelled = false;
    // If the file fails to load we carry on, and React reports the error.
    const file = Promise.resolve(getPage(location.pathname).load?.()).catch(() => {});
    Promise.all([file, wait(MIN_TIME)]).then(() => {
      // startTransition: React finishes building the new page first, and
      // only then takes the loading screen away.
      if (!cancelled) startTransition(() => setSettled(location));
    });
    // Clicked something else in the meantime: forget this one.
    return () => {
      cancelled = true;
    };
  }, [location, loading]);

  return { shown: loading ? settled : location, page: getPage(location.pathname), loading };
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
