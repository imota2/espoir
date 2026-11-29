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

  const setFormat = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('formato', value);
    else next.delete('formato');
    setParams(next, { replace: true });
  };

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
          {filtered.map((piece, index) => (
            <IndexRow
              key={piece.slug}
              index={index + 1}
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
