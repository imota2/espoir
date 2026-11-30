import { useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { journalPieces } from '../content/journal';
import type { FormatKey } from '../content/types';
import { formatDate } from '../lib/format';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { EmptyState, IndexRow, PageHead } from '../components/Ui';

const formats: FormatKey[] = ['essay', 'article', 'note', 'analysis'];

export default function Journal() {
  const { locale, t } = useI18n();
  const [params, setParams] = useSearchParams();
  useMeta(t.nav.journal, t.journal.lead);

  const format = params.get('formato') ?? '';
  const filtered = format ? journalPieces.filter((piece) => piece.format === format) : journalPieces;

  const scrollToFilters = useRef(false);

  const setFormat = (value: string) => {
    scrollToFilters.current = true;
    const next = new URLSearchParams(params);
    if (value) next.set('formato', value);
    else next.delete('formato');
    setParams(next, { replace: true });
  };

  useLayoutEffect(() => {
    if (!scrollToFilters.current) return;
    scrollToFilters.current = false;
    const band = document.querySelector('.filter-band');
    if (!band) return;
    const header = document.querySelector('.site-header');
    const offset = (header?.getBoundingClientRect().height ?? 0) + 16;
    const top = window.scrollY + band.getBoundingClientRect().top - offset;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo(0, Math.max(0, Math.min(top, maxScroll)));
  }, [format]);

  return (
    <main className="inner-page">
      <PageHead label={t.journal.label} title={t.journal.title} lead={t.journal.lead} />

      <div className="filter-band">
        <div className="chip-row" role="group" aria-label={t.journal.formatLabel}>
          <button type="button" className="chip" aria-pressed={!format} onClick={() => setFormat('')}>{t.common.all}</button>
          {formats.map((key) => (
            <button key={key} type="button" className="chip" aria-pressed={format === key} onClick={() => setFormat(key)}>
              {t.formats[key]}
            </button>
          ))}
        </div>
        <span className="eyebrow">{t.journal.indexLabel}</span>
      </div>

      {filtered.length ? (
        <div className="row-list">
          {filtered.map((piece) => (
            <IndexRow
              key={piece.slug}
              meta={`${t.formats[piece.format]} — ${piece.categories.map((key) => t.categories[key]).join(' · ')}`}
              title={piece.title[locale]}
              summary={piece.summary[locale]}
              date={formatDate(piece.date, locale)}
              to={`/journal/${piece.slug}`}
            />
          ))}
        </div>
      ) : (
        <EmptyState title={t.common.noResults} text={t.common.noResultsHint}>
          <button type="button" className="btn btn--small" onClick={() => setFormat('')}>{t.common.resetFilters}</button>
        </EmptyState>
      )}
    </main>
  );
}
