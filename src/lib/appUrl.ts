/**
 * The app always runs with HashRouter, including during local development.
 * Auth redirect URLs therefore need the same hash shape on every host.
 */
export function appUrl(path: string): string {
  const route = path.startsWith('/') ? path : `/${path}`;
  if (typeof window === 'undefined') return route;

  let base = window.location.pathname;
  if (base.endsWith('/index.html')) base = base.slice(0, -'index.html'.length);
  base = base.replace(/\/+$/, '');

  return `${window.location.origin}${base}/#${route}`;
}
