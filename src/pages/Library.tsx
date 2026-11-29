import { Link, useSearchParams } from 'react-router-dom';
import { libraryEntries } from '../content/library';
import type { LibraryKindKey } from '../content/types';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import ImageFrame from '../components/ImageFrame';
import { EmptyState, PageHead } from '../components/Ui';

const kinds: LibraryKindKey[] = ['book', 'author', 'concept', 'school', 'theme'];

export default function Library() {
  const { locale, t } = useI18n();
  const [params, setParams] = useSearchParams();
  useMeta(t.nav.library, t.library.lead);

  const kind = params.get('tipo') ?? '';
  const filtered = kind ? libraryEntries.filter((entry) => entry.libraryKind === kind) : libraryEntries;

  const setKind = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('tipo', value);
    else next.delete('tipo');
    setParams(next, { replace: true });
  };

  return (
    <main className="inner-page">
      <PageHead label={t.library.label} title={t.library.title} lead={t.library.lead} />

      <div className="filter-band">
        <div className="chip-row" role="group" aria-label={t.library.kindLabel}>
          <button type="button" className="chip" aria-pressed={!kind} onClick={() => setKind('')}>{t.common.all}</button>
          {kinds.map((key) => (
            <button key={key} type="button" className="chip" aria-pressed={kind === key} onClick={() => setKind(key)}>
              {t.libraryKinds[key]}
            </button>
          ))}
        </div>
        <span className="eyebrow">{t.library.indexLabel}</span>
      </div>

      {filtered.length ? (
        <div className="library-grid">
          {filtered.map((entry) => (
            <Link key={entry.slug} to={`/biblioteca/${entry.slug}`} className="library-card">
              <ImageFrame image={entry.image} sizes="(max-width: 680px) 90px, 90px" />
              <div>
                <span className="row-meta">{t.libraryKinds[entry.libraryKind]}</span>
                <h3>{entry.title[locale]}</h3>
                <p>{entry.summary[locale]}</p>
                <span className="link-arrow" style={{ fontSize: 11, marginTop: 10 }}>
                  {t.library.openFile} <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title={t.common.noResults} text={t.common.noResultsHint}>
          <button type="button" className="btn btn--small" onClick={() => setKind('')}>{t.common.resetFilters}</button>
        </EmptyState>
      )}
    </main>
  );
}
