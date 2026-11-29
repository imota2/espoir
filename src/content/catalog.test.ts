import { describe, expect, it } from 'vitest';
import { copy } from '../i18n/translations';
import { editorialEntries, relatedEntries, searchEntries } from './catalog';
import { journalPieces } from './journal';
import { libraryEntries } from './library';
import { reflections } from './reflections';

describe('editorial catalog', () => {
  it('has complete bilingual content', () => {
    expect(reflections).toHaveLength(6);
    expect(journalPieces).toHaveLength(5);
    expect(libraryEntries).toHaveLength(8);
    for (const entry of editorialEntries) {
      expect(entry.title.pt.length).toBeGreaterThan(0);
      expect(entry.title.fr.length).toBeGreaterThan(0);
      expect(entry.body.pt.length).toBeGreaterThan(2);
      expect(entry.body.fr.length).toBeGreaterThan(2);
    }
  });

  it('uses unique slugs and unique images', () => {
    const slugs = editorialEntries.map((entry) => entry.slug);
    const images = editorialEntries.map((entry) => entry.image);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(images).size).toBe(images.length);
  });

  it('searches both languages without false positives', () => {
    expect(searchEntries(editorialEntries, 'memória', 'pt').length).toBeGreaterThan(0);
    expect(searchEntries(editorialEntries, 'mémoire', 'fr').length).toBeGreaterThan(0);
    expect(searchEntries(editorialEntries, 'zzzznotfound', 'pt')).toHaveLength(0);
  });

  it('suggests related entries excluding the source', () => {
    const source = editorialEntries[0];
    const related = relatedEntries(source, 3);
    expect(related).toHaveLength(3);
    expect(related.every((entry) => entry.slug !== source.slug)).toBe(true);
  });

  it('keeps translation dictionaries structurally aligned', () => {
    const keys = Object.keys(copy.pt).sort();
    expect(Object.keys(copy.fr).sort()).toEqual(keys);
    for (const key of keys) {
      const ptSection = copy.pt[key as keyof typeof copy.pt];
      const frSection = copy.fr[key as keyof typeof copy.fr];
      if (typeof ptSection === 'object' && ptSection !== null) {
        expect(Object.keys(frSection)).toEqual(Object.keys(ptSection));
      }
    }
  });
});
