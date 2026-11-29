import { Link, useParams } from 'react-router-dom';
import { findEntry } from '../content/catalog';
import type { EditorialEntry } from '../content/types';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import ArticleView from '../components/ArticleView';
import { Breadcrumbs, EmptyState, PageHead } from '../components/Ui';

export default function Detail({ kind }: { kind: EditorialEntry['kind'] }) {
  const { slug = '' } = useParams();
  const { locale, t } = useI18n();
  const entry = findEntry(kind, slug);
  const index = kind === 'reflection' ? '/reflexoes' : kind === 'journal' ? '/journal' : '/biblioteca';
  const indexLabel = kind === 'reflection' ? t.nav.reflections : kind === 'journal' ? t.nav.journal : t.nav.library;

  useMeta(
    entry?.title[locale] ?? t.notFound.title,
    entry?.summary[locale] ?? t.notFound.lead,
  );

  if (!entry) {
    return (
      <main className="inner-page not-found">
        <PageHead label={t.notFound.label} title={t.notFound.title} lead={t.notFound.lead} />
        <EmptyState title={t.common.empty} text={t.notFound.lead}>
          <Link className="btn btn--small" to={index}>{t.common.backToIndex}</Link>
        </EmptyState>
      </main>
    );
  }

  const relatedHeading = kind === 'reflection' ? t.reflections.related : kind === 'journal' ? t.journal.related : t.library.related;

  return (
    <main className="inner-page" style={{ padding: 0 }}>
      <Breadcrumbs
        items={[
          { to: '/', label: t.nav.home },
          { to: index, label: indexLabel },
          { label: entry.title[locale] },
        ]}
      />
      <ArticleView entry={entry} relatedHeading={relatedHeading} readingHint={t.reflections.focusHint} />
    </main>
  );
}
