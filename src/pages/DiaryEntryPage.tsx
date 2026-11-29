import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Pencil, Trash2 } from 'lucide-react';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { formatDate, wordCount } from '../lib/format';
import { useDiary } from '../state/DiaryContext';
import { useFeedback } from '../state/FeedbackContext';
import { Breadcrumbs, ConfirmDialog, EmptyState, StatusLine } from '../components/Ui';

export default function DiaryEntryPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { locale, t } = useI18n();
  const { getEntry, loading, busy, removeEntry, toggleFavorite } = useDiary();
  const { notify } = useFeedback();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const entry = getEntry(id);

  useMeta(entry?.title || t.diary.viewEntry, t.diary.lead);

  if (loading) return <main className="inner-page"><div className="loading-block">{t.common.loading}</div></main>;

  if (!entry) {
    return (
      <main className="inner-page not-found">
        <span className="eyebrow">{t.diary.label}</span>
        <h1>{t.common.empty}</h1>
        <EmptyState title={t.common.empty} text={t.diary.noEntriesHint}>
          <Link className="btn btn--small" to="/diario">{t.common.backToIndex}</Link>
        </EmptyState>
      </main>
    );
  }

  return (
    <main className="inner-page diary-entry-view">
      <Breadcrumbs
        items={[
          { to: '/', label: t.nav.home },
          { to: '/diario', label: t.nav.diary },
          { label: entry.title || t.common.untitled },
        ]}
      />
      <span className="eyebrow" style={{ display: 'block', marginTop: 48 }}>
        {t.diaryCategories[entry.category]} · {formatDate(entry.entryDate, locale)}
      </span>
      <h1>{entry.title || t.common.untitled}</h1>
      <div className="article-meta" style={{ marginBottom: 32 }}>
        <span>{wordCount(entry.content)} {t.common.words}</span>
        <span>{entry.favorite ? t.common.favorite : t.diaryCategories[entry.category]}</span>
      </div>
      <div className="article-body">
        {entry.content.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>

      <div className="form-actions" style={{ marginTop: 64, marginBottom: 48 }}>
        <button type="button" className="icon-button" aria-pressed={entry.favorite} onClick={() => void toggleFavorite(entry)}>
          <Heart size={15} aria-hidden="true" /> {t.common.favorite}
        </button>
        <Link className="btn btn--small" to={`/diario?editar=${encodeURIComponent(entry.id)}`}>
          <Pencil size={14} aria-hidden="true" /> {t.common.edit}
        </Link>
        <button type="button" className="btn btn--small btn--danger" onClick={() => setConfirmOpen(true)}>
          <Trash2 size={14} aria-hidden="true" /> {t.common.remove}
        </button>
      </div>
      <StatusLine message={t.common.privateNote} />

      <ConfirmDialog
        open={confirmOpen}
        title={t.common.remove}
        message={t.common.confirmDelete}
        confirmLabel={t.common.remove}
        busy={busy}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={async () => {
          const ok = await removeEntry(entry.id);
          setConfirmOpen(false);
          if (ok) {
            notify(t.common.permanentlyDeleted, 'success');
            navigate('/diario');
          }
        }}
      />
    </main>
  );
}
