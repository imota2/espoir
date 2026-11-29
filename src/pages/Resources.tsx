import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { dailyQuestions, writingPrompts } from '../content/prompts';
import { libraryEntries } from '../content/library';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { dateKey, formatDate, wordCount } from '../lib/format';
import { useDiary } from '../state/DiaryContext';
import { useFeedback } from '../state/FeedbackContext';
import { usePreferences } from '../state/PreferencesContext';
import { EmptyState, PageHead, StatusLine } from '../components/Ui';

export default function Resources() {
  const { locale, t } = useI18n();
  const { addEntry, entries } = useDiary();
  const { favorites, notes, addNote, removeNote } = usePreferences();
  const { notify } = useFeedback();
  useMeta(t.nav.resources, t.resources.lead);

  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86_400_000);
  const question = dailyQuestions[dayOfYear % dailyQuestions.length][locale];
  const [dailyAnswer, setDailyAnswer] = useState('');
  const [promptIndex, setPromptIndex] = useState(0);
  const [writing, setWriting] = useState('');
  const [noteText, setNoteText] = useState('');
  const [status, setStatus] = useState('');

  const readingList = libraryEntries.filter((entry) => favorites.includes(entry.slug));
  const timeline = [...entries].sort((a, b) => b.entryDate.localeCompare(a.entryDate)).slice(0, 12);

  const saveToDiary = async (title: string, content: string, category: 'question' | 'observation', success: string): Promise<boolean> => {
    if (!content.trim()) {
      setStatus(t.common.required);
      return false;
    }
    const saved = await addEntry({ title, content, category, entryDate: dateKey(), favorite: false });
    if (saved) {
      setStatus(success);
      notify(success, 'success');
      return true;
    }
    setStatus(t.toast.errorGeneric);
    return false;
  };

  return (
    <main className="inner-page">
      <PageHead label={t.resources.label} title={t.resources.title} lead={t.resources.lead} />
      <StatusLine message={status} />

      <section className="tool-section" aria-labelledby="tool-daily">
        <div className="tool-head">
          <span className="num">01</span>
          <h2 id="tool-daily">{t.resources.daily}</h2>
          <p>{t.resources.dailyIntro}</p>
        </div>
        <div className="tool-body">
          <p className="eyebrow">{t.resources.dailyQuestion}</p>
          <p className="daily-question">{question}</p>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="daily-answer">{t.resources.dailyAnswer} <span className="field-hint">({t.common.optional})</span></label>
              <textarea id="daily-answer" value={dailyAnswer} onChange={(event) => setDailyAnswer(event.target.value)} />
              <span className="field-hint">{wordCount(dailyAnswer)} {t.common.words}</span>
            </div>
            <div className="form-actions">
              <button
                className="btn btn--small btn--solid"
                type="button"
                onClick={async () => {
                  if (await saveToDiary(question, dailyAnswer, 'question', t.resources.dailySaved)) setDailyAnswer('');
                }}
              >
                {t.resources.dailySave}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="tool-section" aria-labelledby="tool-writing">
        <div className="tool-head">
          <span className="num">02</span>
          <h2 id="tool-writing">{t.resources.writing}</h2>
          <p>{t.resources.writingIntro}</p>
        </div>
        <div className="tool-body">
          <p className="eyebrow">{t.resources.choosePrompt}</p>
          <div className="chip-row" style={{ margin: '12px 0 24px' }} role="group" aria-label={t.resources.choosePrompt}>
            {writingPrompts.map((_, index) => (
              <button key={index} type="button" className="chip" aria-pressed={promptIndex === index} onClick={() => setPromptIndex(index)}>
                {String(index + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <p className="daily-question">{writingPrompts[promptIndex][locale]}</p>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="writing-text">{t.common.content}</label>
              <textarea id="writing-text" value={writing} onChange={(event) => setWriting(event.target.value)} placeholder={t.resources.writingPlaceholder} />
              <span className="field-hint">{wordCount(writing)} {t.common.words}</span>
            </div>
            <div className="form-actions">
              <button
                className="btn btn--small btn--solid"
                type="button"
                onClick={async () => {
                  if (await saveToDiary(writingPrompts[promptIndex][locale], writing, 'observation', t.resources.writingSaved)) setWriting('');
                }}
              >
                {t.resources.writingSave}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="tool-section" aria-labelledby="tool-timeline">
        <div className="tool-head">
          <span className="num">03</span>
          <h2 id="tool-timeline">{t.resources.timeline}</h2>
          <p>{t.resources.timelineIntro}</p>
        </div>
        <div className="tool-body">
          {timeline.length ? (
            <div className="timeline">
              {timeline.map((entry) => (
                <div className="timeline-item" key={entry.id}>
                  <time dateTime={entry.entryDate}>{formatDate(entry.entryDate, locale)}</time>
                  <Link to={`/diario/${entry.id}`}>{entry.title || t.common.untitled}</Link>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title={t.resources.timelineEmpty} text={t.diary.noEntriesHint}>
              <Link className="btn btn--small" to="/diario">{t.diary.newEntry}</Link>
            </EmptyState>
          )}
        </div>
      </section>

      <section className="tool-section" aria-labelledby="tool-notes">
        <div className="tool-head">
          <span className="num">04</span>
          <h2 id="tool-notes">{t.resources.notes}</h2>
          <p>{t.resources.notesIntro}</p>
        </div>
        <div className="tool-body">
          <form className="form-grid" onSubmit={(event) => {
            event.preventDefault();
            if (!noteText.trim()) return;
            addNote(noteText);
            setNoteText('');
          }}>
            <div className="field">
              <label htmlFor="quick-note" className="sr-only">{t.resources.notesAdd}</label>
              <input id="quick-note" value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder={t.resources.notesPlaceholder} />
            </div>
            <div className="form-actions">
              <button className="btn btn--small" type="submit" disabled={!noteText.trim()}>
                <Plus size={14} aria-hidden="true" /> {t.resources.notesAdd}
              </button>
            </div>
          </form>
          {notes.length ? (
            <ul className="note-list">
              {notes.map((note) => (
                <li key={note.id}>
                  <span>{note.text}</span>
                  <button type="button" onClick={() => removeNote(note.id)} aria-label={t.common.remove}>×</button>
                </li>
              ))}
            </ul>
          ) : <p className="field-hint" style={{ marginTop: 20 }}>{t.resources.notesEmpty}</p>}
        </div>
      </section>

      <section className="tool-section" aria-labelledby="tool-reading">
        <div className="tool-head">
          <span className="num">05</span>
          <h2 id="tool-reading">{t.resources.readingList}</h2>
          <p>{t.resources.readingListIntro}</p>
        </div>
        <div className="tool-body">
          {readingList.length ? (
            <div className="row-list">
              {readingList.map((entry, index) => (
                <Link key={entry.slug} className="index-row index-row--compact" to={`/biblioteca/${entry.slug}`}>
                  <span className="row-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span className="row-meta">{t.libraryKinds[entry.libraryKind]}</span>
                  <strong style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 22, color: 'var(--ivory)' }}>{entry.title[locale]}</strong>
                  <ArrowUpRight className="row-arrow" size={17} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState title={t.resources.readingListEmpty} text={t.library.lead}>
              <Link className="btn btn--small" to="/biblioteca">{t.nav.library}</Link>
            </EmptyState>
          )}
        </div>
      </section>
    </main>
  );
}
