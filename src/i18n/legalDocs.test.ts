import { describe, expect, it } from 'vitest';
import { legalDocs, type LegalDocument, type LegalPage } from './legalDocs';

const localeKeys = ['pt', 'fr'] as const;
const pages: LegalPage[] = ['privacy', 'terms'];

function shape(doc: LegalDocument) {
  return {
    summary: doc.summary.length,
    sections: doc.sections.map((section) => ({
      id: section.id,
      paragraphs: section.paragraphs.length,
      items: section.items?.length ?? 0,
    })),
    references: doc.references.length,
    related: doc.related.map((link) => link.to),
  };
}

describe('legal documents', () => {
  it('keeps PT and FR structures identical', () => {
    for (const page of pages) {
      expect(shape(legalDocs.pt[page])).toEqual(shape(legalDocs.fr[page]));
    }
  });

  it('has unique sections and non-empty copy in both languages', () => {
    for (const locale of localeKeys) {
      for (const page of pages) {
        const doc = legalDocs[locale][page];
        expect(doc.sections.length).toBeGreaterThan(5);
        expect(new Set(doc.sections.map((section) => section.id)).size).toBe(doc.sections.length);
        expect(doc.intro.trim().length).toBeGreaterThan(40);
        expect(doc.updated.trim().length).toBeGreaterThan(0);

        for (const section of doc.sections) {
          expect(section.title.trim().length).toBeGreaterThan(0);
          for (const paragraph of section.paragraphs) {
            expect(paragraph.trim().length).toBeGreaterThan(10);
          }
          for (const item of section.items ?? []) {
            expect(item.trim().length).toBeGreaterThan(20);
          }
        }
      }
    }
  });

  it('uses external https links and internal app routes', () => {
    for (const locale of localeKeys) {
      for (const page of pages) {
        const doc = legalDocs[locale][page];
        for (const reference of doc.references) {
          expect(reference.label.trim().length).toBeGreaterThan(0);
          expect(reference.url.startsWith('https://')).toBe(true);
        }
        for (const link of doc.related) {
          expect(link.label.trim().length).toBeGreaterThan(0);
          expect(link.to.startsWith('/')).toBe(true);
        }
      }
    }
  });
});
