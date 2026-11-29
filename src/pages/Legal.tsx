import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { PageHead } from '../components/Ui';

export default function Legal({ page }: { page: 'privacy' | 'terms' }) {
  const { t } = useI18n();
  const isPrivacy = page === 'privacy';
  useMeta(isPrivacy ? t.legal.privacyTitle : t.legal.termsTitle, isPrivacy ? t.legal.privacyIntro : t.legal.termsIntro);

  const sections = isPrivacy
    ? [
        { title: t.legal.dataLocal, text: t.legal.dataLocalText },
        { title: t.legal.dataAccount, text: t.legal.dataAccountText },
        { title: t.legal.dataThird, text: t.legal.dataThirdText },
        { title: t.legal.rights, text: t.legal.rightsText },
        { title: t.legal.cookies, text: t.legal.cookiesText },
      ]
    : [
        { title: t.legal.terms1, text: t.legal.terms1Text },
        { title: t.legal.terms2, text: t.legal.terms2Text },
        { title: t.legal.terms3, text: t.legal.terms3Text },
        { title: t.legal.terms4, text: t.legal.terms4Text },
      ];

  return (
    <main className="inner-page">
      <PageHead
        label={isPrivacy ? t.legal.privacyLabel : t.legal.termsLabel}
        title={isPrivacy ? t.legal.privacyTitle : t.legal.termsTitle}
        lead={isPrivacy ? t.legal.privacyIntro : t.legal.termsIntro}
      >
        <p className="eyebrow">{t.legal.updated}</p>
      </PageHead>
      <div className="legal-doc">
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
