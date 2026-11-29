import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { legalDocs, useI18n, type LegalPage } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { PageHead } from '../components/Ui';

function number(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export default function Legal({ page }: { page: LegalPage }) {
  const { locale } = useI18n();
  const doc = legalDocs[locale][page];
  useMeta(doc.title, doc.intro);

  // HashRouter owns the URL hash, so in-page navigation uses buttons, not #anchors.
  const goTo = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
  };

  return (
    <main className="inner-page legal-page">
      <PageHead label={doc.label} title={doc.title} lead={doc.intro}>
        <p className="eyebrow">{doc.updated}</p>
      </PageHead>

      <section className="legal-summary" aria-labelledby="legal-summary-title">
        <h2 id="legal-summary-title">{doc.summaryTitle}</h2>
        <ul>
          {doc.summary.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <nav className="legal-toc" aria-label={doc.tocTitle}>
        <h2>{doc.tocTitle}</h2>
        <ol>
          {doc.sections.map((section, index) => (
            <li key={section.id}>
              <button type="button" onClick={() => goTo(section.id)}>
                <span aria-hidden="true">{number(index)}</span>
                {section.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="legal-doc">
        {doc.sections.map((section, index) => (
          <section className="legal-section" id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
            <span className="legal-section-number" aria-hidden="true">{number(index)}</span>
            <div className="legal-section-body">
              <h2 id={`${section.id}-title`} tabIndex={-1}>{section.title}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              {section.items ? (
                <ul className="legal-list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      <section className="legal-references" aria-labelledby="legal-references-title">
        <h2 id="legal-references-title">{doc.referencesTitle}</h2>
        <ul>
          {doc.references.map((reference) => (
            <li key={reference.url}>
              <a href={reference.url} target="_blank" rel="noopener noreferrer">
                {reference.label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="legal-related" aria-labelledby="legal-related-title">
        <h2 id="legal-related-title">{doc.relatedTitle}</h2>
        <ul>
          {doc.related.map((link) => (
            <li key={link.to}>
              <Link to={link.to}>
                {link.label} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p>{doc.closing}</p>
      </section>
    </main>
  );
}
