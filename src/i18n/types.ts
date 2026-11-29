export type Locale = 'pt' | 'fr';

export type LocalizedText = Record<Locale, string>;

export type CategoryKey =
  | 'existence'
  | 'time'
  | 'memory'
  | 'identity'
  | 'solitude'
  | 'freedom'
  | 'consciousness'
  | 'relationships'
  | 'suffering'
  | 'happiness'
  | 'fear'
  | 'hope'
  | 'meaning'
  | 'language'
  | 'art'
  | 'body';

export type LibraryKindKey = 'book' | 'author' | 'concept' | 'school' | 'theme';

export type FormatKey = 'essay' | 'article' | 'note' | 'analysis';

export type DiaryCategoryKey = 'free' | 'question' | 'observation' | 'reading' | 'memory';

export const locales: Locale[] = ['pt', 'fr'];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'pt' || value === 'fr';
}

export function localize(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
