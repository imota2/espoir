/** GitHub Pages serves the app from a subpath, so client-side routes live inside the hash. */
const GITHUB_PAGES_HOST = /(^|\.)github\.io$/;

function isHashRouting(): boolean {
  return typeof window !== 'undefined' && GITHUB_PAGES_HOST.test(window.location.hostname);
}

/** Builds a route URL that works both in local dev (BrowserRouter-style path) and on GitHub Pages. */
export function appUrl(path: string): string {
  const route = path.startsWith('/') ? path : `/${path}`;
  if (!isHashRouting()) return `${window.location.origin}${route}`;
  const base = window.location.pathname.replace(/\/+$/, '');
  return `${window.location.origin}${base}/#${route}`;
}
