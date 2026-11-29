import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { journalPieces } from '../content/journal';
import { libraryEntries } from '../content/library';
import { reflections } from '../content/reflections';
import { entryHref } from '../content/catalog';
import { formatDate } from '../lib/format';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import ImageFrame from '../components/ImageFrame';

export default function Home() {
  const { locale, t } = useI18n();
  useMeta('espoir', t.home.lead);

  const selected = [
    reflections.find((entry) => entry.featured) ?? reflections[0],
    journalPieces.find((entry) => entry.featured) ?? journalPieces[0],
    libraryEntries.find((entry) => entry.featured) ?? libraryEntries[0],
  ];

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <ImageFrame image="shore" className="hero-image" eager sizes="100vw" />
        </div>
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1 id="hero-title">{t.home.statement}</h1>
          <div className="hero-bottom">
            <p>{t.home.lead}</p>
            <div className="hero-actions">
              <Link className="btn btn--solid" to="/sobre">
                {t.home.enter} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link className="link-arrow" to="/reflexoes">
                {t.home.discover} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <span className="hero-index" aria-hidden="true">{t.home.heroIndex}</span>
        <span className="hero-caption" aria-hidden="true">{t.home.heroCaption}</span>
      </section>

      <section className="intro" aria-labelledby="intro-title">
        <div className="eyebrow">
          <span>01</span>
          {t.home.introLabel}
        </div>
        <div className="intro-copy">
          <h2 id="intro-title">{t.home.introTitle}</h2>
          <p>{t.home.introText}</p>
          <Link className="link-arrow" to="/sobre">
            {t.home.introLink} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <span className="intro-mark" aria-hidden="true">{t.home.introMark}</span>
      </section>

      <section className="selection" aria-labelledby="selection-title">
        <div className="section-head">
          <h2 id="selection-title">{t.home.selectionTitle}</h2>
          <span className="eyebrow">02 — {t.home.selectionLabel}</span>
        </div>
        <p className="eyebrow" style={{ marginBottom: 24 }}>{t.home.selectionNote}</p>
        <div className="selection-list">
          {selected.map((entry, index) => (
            <Link key={entry.slug} to={entryHref(entry)} className="selection-item">
              <ImageFrame image={entry.image} className="selection-figure" sizes="(max-width: 680px) 92px, 210px" />
              <div className="selection-copy">
                <span className="eyebrow">
                  {entry.kind === 'library' ? t.libraryKinds[entry.libraryKind] : entry.kind === 'journal' ? t.formats[entry.format] : t.nav.reflections}
                  {' — '}{entry.categories.map((category) => t.categories[category]).join(' · ')}
                </span>
                <h3>{entry.title[locale]}</h3>
                <p>{entry.summary[locale]}</p>
              </div>
              <span className="selection-side">
                {String(index + 1).padStart(2, '0')} / {formatDate(entry.date, locale)}
                <br />
                {t.common.readMore}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="editorial" aria-labelledby="editorial-title">
        <div className="editorial-inner">
          <ImageFrame image="editorial" className="editorial-figure" sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="editorial-copy">
            <span className="eyebrow">03 — {t.home.editorialLabel}</span>
            <h2 id="editorial-title">{t.home.editorialTitle}</h2>
            <p>{t.home.editorialText}</p>
            <blockquote>{t.home.editorialQuote}</blockquote>
            <Link className="link-arrow" to="/journal">
              {t.home.editorialLink} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="principles" aria-labelledby="principles-title">
        <div className="section-head">
          <h2 id="principles-title">{t.home.principlesTitle}</h2>
          <span className="eyebrow">04 — {t.home.principlesLabel}</span>
        </div>
        <div className="principle">
          <span className="num">01</span>
          <h3>{t.home.principle1Title}</h3>
          <p>{t.home.principle1Text}</p>
        </div>
        <div className="principle">
          <span className="num">02</span>
          <h3>{t.home.principle2Title}</h3>
          <p>{t.home.principle2Text}</p>
        </div>
        <div className="principle">
          <span className="num">03</span>
          <h3>{t.home.principle3Title}</h3>
          <p>{t.home.principle3Text}</p>
        </div>
      </section>

      <section className="start-section" aria-labelledby="start-title">
        <div className="section-head">
          <h2 id="start-title">{t.home.startTitle}</h2>
          <span className="eyebrow">05 — {t.home.startLabel}</span>
        </div>
        <div className="start-grid">
          <Link to="/diario" className="start-link">
            <span className="num">01</span>
            <strong>{t.home.startDiary}</strong>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/recursos" className="start-link">
            <span className="num">02</span>
            <strong>{t.home.startResources}</strong>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/biblioteca" className="start-link">
            <span className="num">03</span>
            <strong>{t.home.startLibrary}</strong>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="quiet-note">
        <span className="eyebrow">{t.home.noteLabel}</span>
        <p>{t.home.note}</p>
      </div>
    </main>
  );
}
