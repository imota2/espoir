const SCRIPT_ID = 'espoir-google-gis';
let loadPromise: Promise<void> | null = null;
let loadedLocale: string | null = null;

/** Loads the official GIS script once per locale. Never loads two copies at the same time. */
export function loadGoogleGis(locale: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Google Identity Services requires a browser'));

  const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
  if (window.google?.accounts?.id && existing?.dataset.gisLocale === locale) return Promise.resolve();
  if (loadPromise && loadedLocale === locale) return loadPromise;

  if (existing) existing.remove();
  delete window.google;
  loadedLocale = locale;

  loadPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.dataset.gisLocale = locale;
    script.src = `https://accounts.google.com/gsi/client?hl=${encodeURIComponent(locale)}`;
    script.async = true;
    script.defer = true;

    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      loadPromise = null;
      if (error) reject(error);
      else resolve();
    };

    script.addEventListener('load', () => finish(), { once: true });
    script.addEventListener('error', () => finish(new Error('Failed to load Google Identity Services')), { once: true });
    document.head.appendChild(script);
  });

  return loadPromise;
}

/**
 * Produces a fresh random nonce. Google receives the SHA-256 hash; Supabase
 * receives the raw nonce and hashes it again before comparing to the ID token.
 */
export async function createGoogleNonce(): Promise<{ nonce: string; hashedNonce: string }> {
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi?.subtle || typeof cryptoApi.getRandomValues !== 'function') {
    throw new Error('A secure context is required to generate a Google nonce');
  }

  const bytes = cryptoApi.getRandomValues(new Uint8Array(32));
  const nonce = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''));
  const digest = await cryptoApi.subtle.digest('SHA-256', new TextEncoder().encode(nonce));
  const hashedNonce = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  return { nonce, hashedNonce };
}

/** Prevents Google auto-select from re-opening after a Supabase sign-out. */
export function disableGoogleAutoSelect(): void {
  window.google?.accounts?.id?.disableAutoSelect?.();
}
