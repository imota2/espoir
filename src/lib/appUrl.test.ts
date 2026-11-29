import { afterEach, describe, expect, it, vi } from 'vitest';
import { appUrl } from './appUrl';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('appUrl', () => {
  it('uses hash routing on localhost', () => {
    vi.stubGlobal('window', {
      location: { origin: 'http://localhost:5173', pathname: '/', hostname: 'localhost' },
    });

    expect(appUrl('/conta')).toBe('http://localhost:5173/#/conta');
  });

  it('keeps the GitHub Pages subpath', () => {
    vi.stubGlobal('window', {
      location: { origin: 'https://imota2.github.io', pathname: '/espoir/', hostname: 'imota2.github.io' },
    });

    expect(appUrl('/conta')).toBe('https://imota2.github.io/espoir/#/conta');
  });

  it('normalizes a path that still contains index.html', () => {
    vi.stubGlobal('window', {
      location: { origin: 'https://imota2.github.io', pathname: '/espoir/index.html', hostname: 'imota2.github.io' },
    });

    expect(appUrl('conta')).toBe('https://imota2.github.io/espoir/#/conta');
  });
});
