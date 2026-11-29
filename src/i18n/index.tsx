import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { copy } from './translations';
import { isLocale, type Locale } from './types';

export { legalDocs, type LegalPage } from './legalDocs';

interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (typeof copy)['pt'];
}

const I18nContext = createContext<I18nValue | null>(null);
const STORAGE_KEY = 'espoir:locale';

function readLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'pt';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readLocale);

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'fr';
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* storage unavailable */
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleLocale = useCallback(() => setLocaleState((current) => (current === 'pt' ? 'fr' : 'pt')), []);

  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, toggleLocale, t: copy[locale] }),
    [locale, setLocale, toggleLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside I18nProvider');
  return value;
}
