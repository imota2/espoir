import type { Block, LocalizedBlocks } from '../content/types';
import type { Locale } from '../i18n/types';

export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso.slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function todayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function dateKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function wordsIn(blocks: Block[], locale: Locale): number {
  const text = blocks.map((block) => block.text[locale]).join(' ');
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(blocks: LocalizedBlocks, locale: Locale): number {
  const average = locale === 'pt' ? 190 : 180;
  return Math.max(1, Math.round(wordsIn(blocks[locale], locale) / average));
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function slugToTitle(slug: string): string {
  return slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
}
