import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import type { CategoryKey, EditorialEntry } from '../content/types';
import { byDateDesc, categoryMatches, editorialEntries, searchEntries } from '../content/catalog';
import { formatDate } from '../lib/format';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { EmptyState, IndexRow, PageHead } from '../components/Ui';

const categories: CategoryKey[] = [
  'existence', 'time', 'memory', 'identity', 'solitude', 'freedom', 'consciousness',
  'relationships', 'suffering', 'happiness', 'fear', 'hope', 'meaning', 'language', 'art', 'body',
];

export default function Explore() {
  const { locale, t } = useI18n();
  const [params, setParams] = useSearchParams();
  useMeta(t.nav.explore, t.explore.lead);

  const q = params.get('q') ?? '';
  const kind = params.get('tipo') ?? '';
  const category = params.get('tema') ?? '';
  const order = params.get('ordem') ?? 'recent';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const filtered = searchEntries(editorialEntries, q, locale).filter(
      (entry) => (!kind || entry.kind === kind) && categoryMatches(entry, category),
    );
    const sorted = [...filtered];
    if (order === 'title') sorted.sort((a, b) => a.title[locale].localeCompare(b.title[locale]));
    else if (order === 'old') sorted.sort((a, b) => a.date.localeCompare(b.date));
    else sorted.sort(byDateDesc);
    return sorted;
  }, [q, kind, category, order, locale]);

  const metaFor = (entry: EditorialEntry) =>
    entry.kind === 'library' ? t.libraryKinds[entry.libraryKind] : entry.kind === 'journal' ? t.formats[entry.format] : t.nav.reflections;

  const hrefFor = (entry: EditorialEntry) =>
    entry.kind === 'library' ? `/biblioteca/${entry.slug}` : entry.kind === 'journal' ? `/journal/${entry.slug}` : `/reflexoes/${entry.slug}`;

  return (
    <main className="inner-page">
      <PageHead label={t.explore.label} title={t.explore.title} lead={t.explore.lead} />

      <div className="toolbar">
        <div className="field">
          <label htmlFor="explore-q">{t.explore.searchLabel}</label>
          <div style={{ position: 'relative' }}>
            <input
              id="explore-q"
              type="search"
              value={q}
              onChange={(event) => update('q', event.target.value)}
              placeholder={t.common.searchPlaceholder}
            />
            <Search size={15} aria-hidden="true" style={{ position: 'absolute', right: 0, top: 16, color: 'var(--faint)' }} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="explore-kind">{t.explore.kindLabel}</label>
          <select id="explore-kind" value={kind} onChange={(event) => update('tipo', event.target.value)}>
            <option value="">{t.common.all}</option>
            <option value="reflection">{t.nav.reflections}</option>
            <option value="journal">{t.nav.journal}</option>
            <option value="library">{t.nav.library}</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="explore-category">{t.explore.categoryLabel}</label>
          <select id="explore-category" value={category} onChange={(event) => update('tema', event.target.value)}>
            <option value="">{t.common.all}</option>
            {categories.map((key) => <option key={key} value={key}>{t.categories[key]}</option>)}
          </select>
        </div>

        <div className="field">
          <label htmlFor="explore-order">{t.explore.sortLabel}</label>
          <select id="explore-order" value={order} onChange={(event) => update('ordem', event.target.value)}>
            <option value="recent">{t.common.orderRecent}</option>
            <option value="old">{t.common.orderOld}</option>
            <option value="title">{t.common.orderTitle}</option>
          </select>
        </div>

        <button
          className="btn btn--small"
          type="button"
          onClick={() => setParams(new URLSearchParams(), { replace: true })}
          disabled={!q && !kind && !category && order === 'recent'}
        >
          <X size={13} aria-hidden="true" /> {t.common.clear}
        </button>
      </div>

      <div className="result-line" role="status" aria-live="polite">
        <span>{results.length} {results.length === 1 ? t.common.result : t.common.results}</span>
        <span>{t.explore.count}</span>
      </div>

      {results.length ? (
        <div className="row-list">
          {results.map((entry, index) => (
            <IndexRow
              key={`${entry.kind}-${entry.slug}`}
              index={index + 1}
              meta={metaFor(entry)}
              title={entry.title[locale]}
              summary={entry.summary[locale]}
              date={formatDate(entry.date, locale)}
              to={hrefFor(entry)}
            />
          ))}
        </div>
      ) : (
        <EmptyState title={t.explore.emptyTitle} text={t.explore.emptyText}>
          <button className="btn btn--small" type="button" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
            {t.common.resetFilters}
          </button>
        </EmptyState>
      )}
    </main>
  );
}
