import { lazy, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import { gate } from './data/gate.js';
import { pages } from './data/pages.js';
import Layout from './components/Layout/Layout.jsx';
import Intro from './components/Loader/Intro.jsx';
import PageLoader from './components/Loader/PageLoader.jsx';
import { prefersReducedMotion, usePageLoading } from './components/Loader/usePageLoading.js';
import Home from './pages/Home.jsx';

/*
  Code splitting: lazy() loads a page's code only when someone visits it.
  The homepage is imported normally because almost everyone lands there.
  The others become separate small files that download on demand, so the
  first visit loads less JavaScript. Vite does the splitting for us at
  build time; the import() calls are in data/pages.js, because the loading
  screens wait for the same files.
*/
const Projects = lazy(pages.projects.load);
const CaseStudy = lazy(pages.caseStudy.load);
const About = lazy(pages.about.load);
const Archive = lazy(pages.archive.load);
const Legal = lazy(pages.legal.load);
const NotFound = lazy(pages.notFound.load);

// The route map: which URL shows which page. Every page is nested inside
// <Layout>, which shows it via <Outlet /> between the four corners.
export default function App() {
  const { pathname } = useLocation();
  const [introPlaying, setIntroPlaying] = useState(() => shouldPlayIntro(pathname));
  const { shown, page, loading } = usePageLoading();

  const finishIntro = () => {
    setIntroPlaying(false);
    rememberIntro();
  };

  return (
    <>
      {/* inert: the site can't be clicked or tabbed into while the
          opening screen covers it. */}
      <div inert={introPlaying}>
        {/* `shown` is the page on display. It follows the address bar
            once the next page is ready (see usePageLoading.js). */}
        <Routes location={shown}>
          <Route element={<Layout />}>
            {/* `index` = the default child, i.e. the URL "/" */}
            <Route index element={<Home />} />
            <Route path="projects" element={<Projects />} />
            {/* :slug is a placeholder: /projects/smartbroker → slug = "smartbroker" */}
            <Route path="projects/:slug" element={<CaseStudy />} />
            <Route path="about" element={<About />} />
            <Route path="archive" element={<Archive />} />
            <Route path="legal" element={<Legal />} />
            {/* "*" matches any URL not listed above */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        <PageLoader page={page} active={loading} />
      </div>

      {introPlaying && <Intro pathname={shown.pathname} onDone={finishIntro} />}
    </>
  );
}

/*
  The opening screen plays once per browser tab, so reloading doesn't
  repeat it. While the private preview is on, it plays after every
  password instead. The imprint always opens directly.
*/
const INTRO_KEY = 'intro-played';

function shouldPlayIntro(pathname) {
  if (prefersReducedMotion() || pathname.startsWith('/legal')) return false;
  if (gate.enabled) return true;
  try {
    return sessionStorage.getItem(INTRO_KEY) === null;
  } catch {
    return true; // storage blocked: just play it
  }
}

function rememberIntro() {
  try {
    sessionStorage.setItem(INTRO_KEY, 'yes');
  } catch {
    /* storage unavailable: it will play again next time */
  }
}
