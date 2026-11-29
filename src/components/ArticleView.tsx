import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Eye, EyeOff } from 'lucide-react';
import type { EditorialEntry } from '../content/types';
import { editorialEntries, entryHref, relatedEntries } from '../content/catalog';
import { formatDate, readingMinutes } from '../lib/format';
import { useI18n } from '../i18n';
import { usePreferences } from '../state/PreferencesContext';
import ImageFrame from './ImageFrame';
import { FavoriteButton, IndexRow, ShareButton } from './Ui';

interface Props {
  entry: EditorialEntry;
  relatedHeading: string;
  readingHint: string;
}

export default function ArticleView({ entry, relatedHeading, readingHint }: Props) {
  const { locale, t } = useI18n();
  const { focusMode, setFocusMode } = usePreferences();
  const [progress, setProgress] = useState(0);
  const articleRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<Array<HTMLHeadingElement | null>>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      const element = articleRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const scrollable = Math.max(element.offsetHeight - window.innerHeight, 1);
      setProgress(Math.min(100, Math.max(0, (-rect.top / scrollable) * 100)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [entry.slug]);

  const blocks = entry.body[locale];
  const headings = blocks
    .map((block, index) => ({ text: block.text[locale], index }))
    .filter((_, index) => blocks[index].type === 'h2');
  const minutes = readingMinutes(entry.body, locale);

  const siblings = editorialEntries.filter((candidate) => candidate.kind === entry.kind).sort((a, b) => b.date.localeCompare(a.date));
  const currentIndex = siblings.findIndex((candidate) => candidate.slug === entry.slug);
  const previous = siblings[currentIndex - 1];
  const next = siblings[currentIndex + 1];

  return (
    <>
      <div className="reading-progress" style={{ width: `${progress}%` }} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label={t.reflections.progress} />
      <article className="article-layout" ref={articleRef}>
        <div className="article-main">
          <div className="article-kicker">
            <span className="eyebrow">{entry.kind === 'library' ? t.libraryKinds[entry.libraryKind] : entry.kind === 'journal' ? t.formats[entry.format] : t.nav.reflections}</span>
            {entry.featured ? <span className="eyebrow">— {t.common.featured}</span> : null}
          </div>
          <h1>{entry.title[locale]}</h1>
          <p className="article-subtitle">{entry.subtitle[locale]}</p>

          <div className="article-meta">
            <span>{t.common.published} {formatDate(entry.date, locale)}</span>
            <span>{minutes} {t.common.min} {t.common.readingTime}</span>
            <span>{entry.categories.map((category) => t.categories[category]).join(' · ')}</span>
          </div>

          <div className="article-tools">
            <FavoriteButton
              slug={entry.slug}
              labels={entry.kind === 'library'
                ? { active: t.library.inReadingList, inactive: t.library.readingList }
                : undefined}
            />
            <ShareButton title={entry.title[locale]} />
            <button
              type="button"
              className="icon-button"
              aria-pressed={focusMode}
              onClick={() => setFocusMode(!focusMode)}
              title={readingHint}
            >
              {focusMode ? <Eye size={15} aria-hidden="true" /> : <EyeOff size={15} aria-hidden="true" />}
              <span>{focusMode ? t.common.exitFocusMode : t.common.focusMode}</span>
            </button>
          </div>

          <ImageFrame image={entry.image} className="article-cover" eager sizes="(max-width: 900px) 100vw, 900px" />

          <div className="article-body">
            {blocks.map((block, index) => {
              if (block.type === 'h2') {
                return (
                  <h2
                    key={index}
                    ref={(element) => { blockRefs.current[index] = element; }}
                    tabIndex={-1}
                  >
                    {block.text[locale]}
                  </h2>
                );
              }
              if (block.type === 'note') {
                return <p key={index} className="note">{block.text[locale]}</p>;
              }
              return <p key={index}>{block.text[locale]}</p>;
            })}
          </div>

          {entry.kind === 'library' && entry.reference ? (
            <p className="reference">{entry.reference[locale]}</p>
          ) : null}
          {entry.kind === 'library' ? <p className="field-hint" style={{ marginTop: 16 }}>{t.library.citationNote}</p> : null}

          <footer className="article-footer">
            <nav className="pager" aria-label={t.common.backToIndex}>
              {previous ? (
                <Link to={entryHref(previous)}>
                  <span>← {t.common.previous}</span>
                  <strong>{previous.title[locale]}</strong>
                </Link>
              ) : <span />}
              {next ? (
                <Link to={entryHref(next)}>
                  <span>{t.common.next} →</span>
                  <strong>{next.title[locale]}</strong>
                </Link>
              ) : <span />}
            </nav>
            <div className="form-actions" style={{ marginTop: 32 }}>
              <Link className="btn btn--small" to={entry.kind === 'reflection' ? '/reflexoes' : entry.kind === 'journal' ? '/journal' : '/biblioteca'}>
                <BookOpen size={14} aria-hidden="true" /> {t.common.backToIndex}
              </Link>
            </div>
          </footer>
        </div>

        <aside className="article-aside" aria-label={t.reflections.inThisText}>
          <h2>{t.reflections.inThisText}</h2>
          {headings.length ? (
            <ol>
              {headings.map((heading) => (
                <li key={heading.index}>
                  <button
                    type="button"
                    className="toc-link"
                    onClick={() => {
                      const target = blockRefs.current[heading.index];
                      if (!target) return;
                      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
                      target.focus({ preventScroll: true });
                    }}
                  >
                    {heading.text}
                  </button>
                </li>
              ))}
            </ol>
          ) : null}
          <h2>{t.common.share}</h2>
          <div className="form-actions">
            <FavoriteButton slug={entry.slug} compact labels={entry.kind === 'library'
              ? { active: t.library.inReadingList, inactive: t.library.readingList }
              : undefined} />
            <ShareButton title={entry.title[locale]} />
          </div>
        </aside>
      </article>

      <div className="related-block">
        <h2>{relatedHeading}</h2>
        <div className="row-list">
          {relatedEntries(entry).map((related) => (
            <IndexRow
              key={related.slug}
              meta={related.kind === 'library' ? t.libraryKinds[related.libraryKind] : related.kind === 'journal' ? t.formats[related.format] : t.nav.reflections}
              title={related.title[locale]}
              summary={related.summary[locale]}
              date={formatDate(related.date, locale)}
              to={entryHref(related)}
              compact
            />
          ))}
        </div>
      </div>
    </>
  );
}
