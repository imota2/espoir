import { journalPieces } from './journal';
import { libraryEntries } from './library';
import { reflections } from './reflections';
import type { EditorialEntry } from './types';
import type { Locale } from '../i18n/types';

export const editorialEntries: EditorialEntry[] = [...reflections, ...journalPieces, ...libraryEntries];

export function findEntry(kind: EditorialEntry['kind'], slug: string): EditorialEntry | undefined {
  return editorialEntries.find((entry) => entry.kind === kind && entry.slug === slug);
}

export function categoryMatches(entry: EditorialEntry, category: string | null): boolean {
  return !category || entry.categories.includes(category as EditorialEntry['categories'][number]);
}

export function searchEntries(entries: EditorialEntry[], query: string, locale: Locale): EditorialEntry[] {
  const needle = query.trim().toLocaleLowerCase(locale === 'pt' ? 'pt-BR' : 'fr-FR');
  if (!needle) return entries;
  return entries.filter((entry) => {
    const haystack = [
      entry.title[locale],
      entry.subtitle[locale],
      entry.summary[locale],
      ...entry.categories,
      ...entry.body[locale].map((block) => block.text[locale]),
      entry.kind === 'library' ? entry.reference?.[locale] ?? '' : '',
    ]
      .join(' ')
      .toLocaleLowerCase(locale === 'pt' ? 'pt-BR' : 'fr-FR');
    return haystack.normalize('NFD').includes(needle.normalize('NFD'));
  });
}

export function relatedEntries(entry: EditorialEntry, limit = 3): EditorialEntry[] {
  const others = editorialEntries.filter((candidate) => candidate.slug !== entry.slug);
  const scored = others
    .map((candidate) => ({
      candidate,
      score:
        candidate.categories.filter((category) => entry.categories.includes(category)).length * 2 +
        (candidate.kind === entry.kind ? 1 : 0) +
        (candidate.featured ? 0.5 : 0),
    }))
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ candidate }) => candidate);
}

export function byDateDesc(a: EditorialEntry, b: EditorialEntry): number {
  return b.date.localeCompare(a.date);
}

export function entryHref(entry: EditorialEntry): string {
  if (entry.kind === 'reflection') return `/reflexoes/${entry.slug}`;
  if (entry.kind === 'journal') return `/journal/${entry.slug}`;
  return `/biblioteca/${entry.slug}`;
}
