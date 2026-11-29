import type {
  CategoryKey,
  DiaryCategoryKey,
  FormatKey,
  LibraryKindKey,
  Locale,
  LocalizedText,
} from '../i18n/types';
import type { ImageKey } from './imagery';

export type { CategoryKey, DiaryCategoryKey, FormatKey, LibraryKindKey, Locale, LocalizedText };

export interface Block {
  type: 'p' | 'h2' | 'note';
  text: LocalizedText;
}

export type LocalizedBlocks = Record<Locale, Block[]>;

interface BaseEntry {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  body: LocalizedBlocks;
  image: ImageKey;
  date: string;
  categories: CategoryKey[];
  featured?: boolean;
}

export interface Reflection extends BaseEntry {
  kind: 'reflection';
}

export interface JournalPiece extends BaseEntry {
  kind: 'journal';
  format: FormatKey;
}

export interface LibraryEntry extends BaseEntry {
  kind: 'library';
  libraryKind: LibraryKindKey;
  /** Fact-based identification only. Never an invented quotation or unverified claim. */
  reference?: LocalizedText;
  related: string[];
}

export type EditorialEntry = Reflection | JournalPiece | LibraryEntry;
