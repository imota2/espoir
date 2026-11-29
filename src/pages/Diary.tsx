import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Download, Heart, LockKeyhole, Pencil, Plus, Trash2, UploadCloud } from 'lucide-react';
import type { DiaryCategoryKey } from '../i18n/types';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { formatDate, todayIso, wordCount } from '../lib/format';
import { downloadJson, readJson, removeKey, storageKeys, writeJson } from '../lib/storage';
import { useDiary, type DiaryInput } from '../state/DiaryContext';
import { useFeedback } from '../state/FeedbackContext';
import { ConfirmDialog, EmptyState, PageHead, StatusLine } from '../components/Ui';

const categories: DiaryCategoryKey[] = ['free', 'question', 'observation', 'reading', 'memory'];
type Period = 'all' | '7' | '30';

interface Draft extends DiaryInput {
  id?: string;
}

const blankDraft = (): Draft => ({ title: '', content: '', category: 'free', entryDate: todayIso(), favorite: false });

export default function Diary() {
  const { locale, t } = useI18n();
  const { notify } = useFeedback();
  const [params, setParams] = useSearchParams();
  const { entries, loading, busy, error, mode, localCount, addEntry, updateEntry, removeEntry, toggleFavorite, clearAll, importLocal } = useDiary();
  useMeta(t.nav.diary, mode === 'cloud' ? t.diary.cloudLead : t.diary.lead);

  const [draft, setDraft] = useState<Draft>(() => readJson<Draft>(storageKeys.draft, blankDraft()));
  const [editorOpen, setEditorOpen] = useState(false);
  const [validation, setValidation] = useState('');
  const [status, setStatus] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<DiaryCategoryKey | ''>('');
  const [period, setPeriod] = useState<Period>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState<'entry' | 'all' | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!editorOpen || draft.id) return;
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      writeJson(storageKeys.draft, draft);
      setStatus(t.diary.draftSaved);
    }, 700);
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, [draft, editorOpen, t]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(locale === 'pt' ? 'pt-BR' : 'fr-FR');
    const limit = period === 'all' ? '' : new Date(Date.now() - Number(period) * 86_400_000).toISOString().slice(0, 10);
    return entries.filter((entry) => {
      if (category && entry.category !== category) return false;
      if (favoritesOnly && !entry.favorite) return false;
      if (limit && entry.entryDate < limit) return false;
      if (needle && !`${entry.title} ${entry.content}`.toLocaleLowerCase(locale === 'pt' ? 'pt-BR' : 'fr-FR').includes(needle)) return false;
      return true;
    });
  }, [entries, query, category, period, favoritesOnly, locale]);

  const openNew = () => {
    const saved = readJson<Draft>(storageKeys.draft, blankDraft());
    setDraft(saved.id ? blankDraft() : saved);
    setValidation('');
    setStatus('');
    setEditorOpen(true);
  };

  const openEdit = (id: string) => {
    const entry = entries.find((item) => item.id === id);
    if (!entry) return;
    setDraft({
      id: entry.id,
      title: entry.title,
      content: entry.content,
      category: entry.category,
      entryDate: entry.entryDate,
      favorite: entry.favorite,
    });
    setValidation('');
    setStatus('');
    setEditorOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const editId = params.get('editar');
  useEffect(() => {
    if (editId && !loading && entries.some((entry) => entry.id === editId)) {
      openEdit(editId);
      setParams(new URLSearchParams(), { replace: true });
    }
  }, [editId, loading, entries]);

  const closeEditor = () => {
    if (!draft.id) removeKey(storageKeys.draft);
    setEditorOpen(false);
    setDraft(blankDraft());
    setValidation('');
    setStatus('');
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft.content.trim()) {
      setValidation(t.common.required);
      return;
    }
    setValidation('');
    const payload: DiaryInput = {
      title: draft.title.trim() || t.common.untitled,
      content: draft.content.trim(),
      category: draft.category,
      entryDate: draft.entryDate || todayIso(),
      favorite: draft.favorite ?? false,
    };
    const ok = draft.id ? await updateEntry(draft.id, payload) : Boolean(await addEntry(payload));
    if (!ok) {
      setStatus(error ?? t.toast.errorGeneric);
      return;
    }
    removeKey(storageKeys.draft);
    setEditorOpen(false);
    setDraft(blankDraft());
    setStatus(mode === 'cloud' ? t.diary.cloudNotice : t.diary.savedNotice);
    notify(mode === 'cloud' ? t.diary.cloudNotice : t.diary.savedNotice, 'success');
  };

  const confirmDelete = async () => {
    if (confirmTarget === 'all') {
      const ok = await clearAll();
      if (ok) notify(t.common.permanentlyDeleted, 'success');
    } else if (confirmTarget === 'entry' && pendingId) {
      const ok = await removeEntry(pendingId);
      if (ok) notify(t.common.permanentlyDeleted, 'success');
    }
    setConfirmTarget(null);
    setPendingId(null);
  };

  return (
    <main className="inner-page">
      <PageHead label={t.diary.label} title={t.diary.title} lead={mode === 'cloud' ? t.diary.cloudLead : t.diary.lead} />

      {mode === 'local' ? (
        <div className="notice" style={{ marginBottom: 32 }}>
          <LockKeyhole size={18} aria-hidden="true" />
          <div>
            <h3>{t.common.localMode}</h3>
            <p>{t.diary.localWarning}</p>
          </div>
        </div>
      ) : null}

      {mode === 'cloud' && localCount > 0 ? (
        <div className="notice" style={{ marginBottom: 32 }}>
          <UploadCloud size={18} aria-hidden="true" />
          <div>
            <h3>{t.diary.importTitle}</h3>
            <p>{t.diary.importText}</p>
            <button className="btn btn--small" type="button" style={{ marginTop: 12 }} disabled={busy} onClick={async () => {
              const count = await importLocal();
              notify(count ? `${count} ${t.diary.imported}` : (error ?? t.toast.errorGeneric), count ? 'success' : 'error');
            }}>
              {t.diary.importAction}
            </button>
          </div>
        </div>
      ) : null}

      <div className="diary-layout">
        <aside className="diary-side" aria-label={t.common.filters}>
          <div className="field">
            <label htmlFor="diary-search">{t.common.search}</label>
            <input id="diary-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.diary.searchPlaceholder} />
          </div>

          <div>
            <span className="field-label">{t.common.category}</span>
            <div className="chip-row" style={{ marginTop: 10 }} role="group" aria-label={t.common.category}>
              <button type="button" className="chip" aria-pressed={!category} onClick={() => setCategory('')}>{t.common.all}</button>
              {categories.map((key) => (
                <button key={key} type="button" className="chip" aria-pressed={category === key} onClick={() => setCategory(key)}>
                  {t.diaryCategories[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="diary-period">{t.diary.periodLabel}</label>
            <select id="diary-period" value={period} onChange={(event) => setPeriod(event.target.value as Period)}>
              <option value="all">{t.common.allTime}</option>
              <option value="7">{t.common.last7}</option>
              <option value="30">{t.common.last30}</option>
            </select>
          </div>

          <button type="button" className="chip" aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly((value) => !value)}>
            <Heart size={12} aria-hidden="true" /> {t.diary.favoritesOnly}
          </button>

          <div className="form-actions">
            <button className="btn btn--small" type="button" onClick={() => downloadJson('espoir-diario.json', entries)} disabled={!entries.length}>
              <Download size={13} aria-hidden="true" /> {t.diary.exportData}
            </button>
            <button
              className="btn btn--small btn--danger"
              type="button"
              onClick={() => setConfirmTarget('all')}
              disabled={!entries.length || busy}
            >
              <Trash2 size={13} aria-hidden="true" /> {t.diary.deleteAll}
            </button>
          </div>
        </aside>

        <div className="diary-main">
          <div className="diary-toolbar">
            <button className="btn btn--solid" type="button" onClick={openNew}>
              <Plus size={15} aria-hidden="true" /> {t.diary.newEntry}
            </button>
            <StatusLine message={status || (busy ? t.common.saving : '')} tone={error ? 'error' : undefined} />
          </div>

          {error ? <p className="field-error" role="alert" style={{ marginBottom: 16 }}>{error}</p> : null}

          {editorOpen ? (
            <form className="editor-panel" onSubmit={save}>
              <h2>{draft.id ? t.diary.editEntry : t.diary.newEntry}</h2>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="entry-title">{t.diary.entryTitle} <span className="field-hint">({t.common.optional})</span></label>
                  <input id="entry-title" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="entry-content">{t.common.content}</label>
                  <textarea
                    id="entry-content"
                    value={draft.content}
                    onChange={(event) => setDraft({ ...draft, content: event.target.value })}
                    placeholder={t.diary.entryContent}
                    aria-invalid={Boolean(validation)}
                    aria-describedby={validation ? 'entry-error' : undefined}
                  />
                  {validation ? <span id="entry-error" className="field-error" role="alert">{validation}</span> : null}
                  <span className="field-hint">{wordCount(draft.content)} {t.common.words}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
                  <div className="field">
                    <label htmlFor="entry-date">{t.common.date}</label>
                    <input id="entry-date" type="date" value={draft.entryDate} onChange={(event) => setDraft({ ...draft, entryDate: event.target.value })} />
                  </div>
                  <div className="field">
                    <label htmlFor="entry-category">{t.common.category}</label>
                    <select id="entry-category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value as DiaryCategoryKey })}>
                      {categories.map((key) => <option key={key} value={key}>{t.diaryCategories[key]}</option>)}
                    </select>
                  </div>
                  <button
                    type="button"
                    className="icon-button"
                    style={{ alignSelf: 'end', height: 44 }}
                    aria-pressed={Boolean(draft.favorite)}
                    onClick={() => setDraft({ ...draft, favorite: !draft.favorite })}
                  >
                    <Heart size={15} aria-hidden="true" /> {t.common.favorite}
                  </button>
                </div>
                <div className="form-actions">
                  <button className="btn btn--solid btn--small" type="submit" disabled={busy}>{t.diary.saveEntry}</button>
                  <button className="btn btn--small" type="button" onClick={closeEditor}>{t.common.cancel}</button>
                  {!draft.id ? <span className="field-hint">{t.diary.draftSaved}</span> : null}
                </div>
              </div>
            </form>
          ) : null}

          {loading ? <div className="loading-block">{t.common.loading}</div> : null}

          {!loading && !filtered.length ? (
            <EmptyState
              title={entries.length ? t.diary.noMatches : t.diary.noEntries}
              text={entries.length ? t.common.noResultsHint : t.diary.noEntriesHint}
            >
              {!entries.length ? <button className="btn btn--small btn--solid" type="button" onClick={openNew}>{t.diary.newEntry}</button> : null}
            </EmptyState>
          ) : null}

          <div className="row-list">
            {filtered.map((entry) => (
              <article className="entry-card" key={entry.id}>
                <span className="entry-date">{formatDate(entry.entryDate, locale)}</span>
                <div>
                  <h3><Link to={`/diario/${entry.id}`}>{entry.title || t.common.untitled}</Link></h3>
                  <p>{entry.content}</p>
                  <span className="meta">
                    {t.diaryCategories[entry.category]} · {wordCount(entry.content)} {t.common.words}
                  </span>
                </div>
                <div className="entry-actions">
                  <button className="icon-button" type="button" aria-pressed={entry.favorite} aria-label={t.common.favorite} onClick={() => void toggleFavorite(entry)}>
                    <Heart size={14} aria-hidden="true" />
                  </button>
                  <button className="icon-button" type="button" aria-label={t.common.edit} onClick={() => openEdit(entry.id)}>
                    <Pencil size={14} aria-hidden="true" />
                  </button>
                  <button
                    className="icon-button"
                    type="button"
                    aria-label={t.common.remove}
                    onClick={() => { setPendingId(entry.id); setConfirmTarget('entry'); }}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="field-hint" style={{ marginTop: 32 }}>{t.common.privateNote}</p>
        </div>
      </div>

      <ConfirmDialog
        open={confirmTarget !== null}
        title={confirmTarget === 'all' ? t.diary.deleteAll : t.common.remove}
        message={confirmTarget === 'all' ? t.diary.deleteAllConfirm : t.common.confirmDelete}
        confirmLabel={t.common.remove}
        busy={busy}
        onConfirm={() => void confirmDelete()}
        onCancel={() => { setConfirmTarget(null); setPendingId(null); }}
      />
    </main>
  );
}
