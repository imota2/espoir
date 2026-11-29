import { describe, expect, it } from 'vitest';
import { formatDate, readingMinutes, wordCount } from './format';
import type { LocalizedBlocks } from '../content/types';

describe('format helpers', () => {
  it('formats dates in the selected language', () => {
    expect(formatDate('2026-11-29', 'pt')).toContain('novembro');
    expect(formatDate('2026-11-29', 'fr')).toContain('novembre');
  });

  it('counts words ignoring extra whitespace', () => {
    expect(wordCount('  uma   frase  curta \n\n outra  ')).toBe(4);
  });

  it('estimates at least one minute of reading', () => {
    const blocks: LocalizedBlocks = {
      pt: [{ type: 'p', text: { pt: 'palavra '.repeat(5), fr: 'mot '.repeat(5) } }],
      fr: [{ type: 'p', text: { pt: 'palavra '.repeat(5), fr: 'mot '.repeat(5) } }],
    };
    expect(readingMinutes(blocks, 'pt')).toBe(1);
  });
});
