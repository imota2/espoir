import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { reflections } from '../content/reflections';
import type { CategoryKey } from '../content/types';
import { formatDate } from '../lib/format';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import ImageFrame from '../components/ImageFrame';
import { EmptyState, IndexRow, PageHead } from '../components/Ui';

export default function Reflections() {
  const { locale, t } = useI18n();
  const [params, setParams] = useSearchParams();
  useMeta(t.nav.reflections, t.reflections.lead);

  const category = params.get('tema') ?? '';
  const categories = useMemo(
    () => Array.from(new Set(reflections.flatMap((entry) => entry.categories))),
    [],
  );
  const filtered = category ? reflections.filter((entry) => entry.categories.includes(category as CategoryKey)) : reflections;
  const featured = reflections.find((entry) => entry.featured) ?? reflections[0];

  const setCategory = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('tema', value);
    else next.delete('tema');
    setParams(next, { replace: true });
  };

  return (
    <main className="inner-page">
      <PageHead label={t.reflections.label} title={t.reflections.title} lead={t.reflections.lead} />

      {!category ? (
        <section className="featured-lede" aria-labelledby="featured-title">
          <Link to={`/reflexoes/${featured.slug}`}>
            <ImageFrame image={featured.image} sizes="(max-width: 900px) 100vw, 50vw" />
          </Link>
          <div>
            <span className="eyebrow">{t.reflections.featuredLabel}</span>
            <h2 id="featured-title"><Link to={`/reflexoes/${featured.slug}`}>{featured.title[locale]}</Link></h2>
            <p>{featured.summary[locale]}</p>
            <div className="form-actions">
              <Link className="link-arrow" to={`/reflexoes/${featured.slug}`}>
                {t.common.readMore} <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <span className="meta">{formatDate(featured.date, locale)}</span>
            </div>
          </div>
        </section>
      ) : null}

      <div className="filter-band">
        <div className="chip-row" role="group" aria-label={t.explore.categoryLabel}>
          <button type="button" className="chip" aria-pressed={!category} onClick={() => setCategory('')}>{t.common.all}</button>
          {categories.map((key) => (
            <button key={key} type="button" className="chip" aria-pressed={category === key} onClick={() => setCategory(key)}>
              {t.categories[key]}
            </button>
          ))}
        </div>
        <span className="eyebrow">{t.reflections.indexLabel}</span>
      </div>

      {filtered.length ? (
        <div className="row-list">
          {filtered.map((entry, index) => (
            <IndexRow
              key={entry.slug}
              index={index + 1}
              meta={entry.categories.map((key) => t.categories[key]).join(' · ')}
              title={entry.title[locale]}
              summary={entry.summary[locale]}
              date={formatDate(entry.date, locale)}
              to={`/reflexoes/${entry.slug}`}
            />
          ))}
        </div>
      ) : (
        <EmptyState title={t.common.noResults} text={t.common.noResultsHint}>
          <button type="button" className="btn btn--small" onClick={() => setCategory('')}>{t.common.resetFilters}</button>
        </EmptyState>
      )}
    </main>
  );
}
