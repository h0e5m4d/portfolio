/*
  PAGES: what the loading screens need to know about each page.

  label  the word shown under the drawing
  shape  which drawing the six strokes turn into (Loader/shapes.js)
  load   downloads the page's code. App.jsx uses the same functions for
         its lazy pages, so the loading screen waits for the real file.
         The homepage has none: its code is always there.
*/
import { getProject } from '../utils/projects.js';

export const pages = {
  home: { label: 'Home', shape: 'home' },
  projects: { label: 'Projects', shape: 'projects', load: () => import('../pages/Projects.jsx') },
  caseStudy: { label: 'Project', shape: 'caseStudy', load: () => import('../pages/CaseStudy.jsx') },
  about: { label: 'About', shape: 'about', load: () => import('../pages/About.jsx') },
  archive: { label: 'Archive', shape: 'archive', load: () => import('../pages/Archive.jsx') },
  legal: { label: 'Legal', shape: 'legal', load: () => import('../pages/Legal.jsx') },
  notFound: { label: 'Lost', shape: 'lost', load: () => import('../pages/NotFound.jsx') },
};

// "/projects/smartbroker" → the case study page, labelled "Smartbroker+".
export function getPage(pathname) {
  const [first, slug, extra] = pathname.split('/').filter(Boolean);
  if (!first) return pages.home;
  if (extra) return pages.notFound;
  if (first === 'projects' && slug) {
    const project = getProject(slug);
    // An unknown project shows the "not found" page, which is part of
    // the case study file, so that is still the file to load.
    return project
      ? { ...pages.caseStudy, label: project.title }
      : { ...pages.notFound, load: pages.caseStudy.load };
  }
  const simple = { projects: pages.projects, about: pages.about, archive: pages.archive, legal: pages.legal };
  return (!slug && simple[first]) || pages.notFound;
}
