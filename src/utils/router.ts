export type RoutePath =
  | '/'
  | '/about'
  | '/experience'
  | '/projects'
  | '/projects/math-compass'
  | '/projects/daybook'
  | '/research'
  | '/research/music'
  | '/research/ralph-lauren'
  | '/education'
  | '/interests'
  | '/library'
  | '/contact';

export interface RouteMeta {
  path: RoutePath;
  title: string;
  description: string;
}

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Patrick Scallon — Finance, Real Estate & Entrepreneurship',
    description:
      "Personal portfolio of Patrick Scallon: aspiring finance and real estate professional, founder of Chef King's Table, and software builder.",
  },
  '/about': {
    path: '/about',
    title: 'About Me — Patrick Scallon',
    description:
      'The perspective behind the work: entrepreneurial operations, Liberty University, Project Destined Level I, AI credentials, and executive summary.',
  },
  '/experience': {
    path: '/experience',
    title: 'Professional Experience — Patrick Scallon',
    description:
      "Interactive career progression, Chef King's Table, Nashville Parks & Recreation, Community Impact, TSU New Farmer Academy, and Project Destined CRE Level I.",
  },
  '/projects': {
    path: '/projects',
    title: 'Projects & Case Studies — Patrick Scallon',
    description:
      'Featured software builds: Math Compass (AI-assisted math learning) and Daybook (integrated personal productivity workspace).',
  },
  '/projects/math-compass': {
    path: '/projects/math-compass',
    title: 'Math Compass Case Study — Patrick Scallon',
    description:
      'AI-assisted educational technology platform with 10 tracks, 50 lessons, diagnostic checkup, 33 formulas, and context-aware AI Math Coach.',
  },
  '/projects/daybook': {
    path: '/projects/daybook',
    title: 'Daybook Case Study — Patrick Scallon',
    description:
      'An integrated personal productivity workspace with an intelligent AI assistant, Today briefing, Focus Command Center, Calendar, and Health routines.',
  },
  '/research': {
    path: '/research',
    title: 'Research & Publications — Patrick Scallon',
    description:
      'Working papers, original operating briefs, learning exercises, and research interests by Patrick Scallon — transparently classified.',
  },
  '/research/music': {
    path: '/research/music',
    title: 'No Music Is Inferior — Patrick Scallon',
    description:
      'Working paper exploring musical taste, identity, and social belonging through academic literature and a 1,200+ song Spotify research playlist.',
  },
  '/research/ralph-lauren': {
    path: '/research/ralph-lauren',
    title: 'Ralph Lauren: History, Family, Leadership and Counterfeits — Patrick Scallon',
    description:
      'Working paper examining Ralph Lauren’s development, corporate leadership, family ownership, financial performance, intellectual property, and counterfeit protection.',
  },
  '/education': {
    path: '/education',
    title: 'Education & Credentials — Patrick Scallon',
    description:
      'A commitment to continuous learning: Liberty University, TSU New Farmer Academy, Project Destined Level I, Google AI certificates, and eight Claude Academy courses (6 badges).',
  },
  '/interests': {
    path: '/interests',
    title: 'Personal Interests — Patrick Scallon',
    description:
      'Chess (Arena Candidate Master, ACM), reading, traveling, and classical music repertoire.',
  },
  '/library': {
    path: '/library',
    title: 'Document Library — Patrick Scallon',
    description:
      'Downloadable Résumé PDF, Full Portfolio PDF, verified certificate PDFs, original working papers, and archive.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact — Patrick Scallon',
    description:
      'Get in touch with Patrick Scallon regarding finance, real estate, entrepreneurship, or internships.',
  },
};

const VALID_ROUTES = new Set<string>(Object.keys(ROUTE_META));

export interface ResolvedRoute {
  path: RoutePath;
  redirected: boolean;
}

/**
 * Normalizes trailing slashes, redirects legacy /career -> /experience,
 * and falls back unknown paths to '/'.
 */
export function resolveRoute(rawPathname: string): ResolvedRoute {
  let clean = (rawPathname || '/').split('?')[0].split('#')[0].trim();
  if (!clean.startsWith('/')) {
    clean = `/${clean}`;
  }
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.replace(/\/+$/, '');
  }
  const lower = clean.toLowerCase();

  if (lower === '/career') {
    return { path: '/experience', redirected: true };
  }
  if (VALID_ROUTES.has(lower)) {
    return { path: lower as RoutePath, redirected: clean !== lower };
  }
  return { path: '/', redirected: lower !== '/' };
}

export function isProjectsActive(current: RoutePath): boolean {
  return current === '/projects' || current.startsWith('/projects/');
}

export function isResearchActive(current: RoutePath): boolean {
  return current === '/research' || current.startsWith('/research/');
}

export function syncDocumentMeta(path: RoutePath): void {
  if (typeof document === 'undefined') return;
  const meta = ROUTE_META[path];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
}
