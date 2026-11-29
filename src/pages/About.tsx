import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { PageHead } from '../components/Ui';

export default function About() {
  const { t } = useI18n();
  useMeta(t.nav.about, t.about.lead);

  const sections = [
    { num: '01', title: t.about.section1, text: t.about.text1 },
    { num: '02', title: t.about.section2, text: t.about.text2 },
    { num: '03', title: t.about.section3, text: t.about.text3 },
    { num: '04', title: t.about.section4, text: t.about.text4 },
    { num: '05', title: t.about.section5, text: t.about.text5 },
    { num: '06', title: t.about.contact, text: t.about.contactText },
  ];

  return (
    <main className="inner-page">
      <PageHead label={t.about.label} title={t.about.title} lead={t.about.lead} />
      <div style={{ maxWidth: 1100 }}>
        {sections.map((section) => (
          <section className="about-section" key={section.num}>
            <span className="num">{section.num}</span>
            <div>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </div>
          </section>
        ))}
      </div>
      <div className="form-actions" style={{ marginTop: 48 }}>
        <Link className="btn btn--small" to="/privacidade">{t.footer.privacy}</Link>
        <Link className="btn btn--small" to="/explorar">{t.nav.explore}</Link>
      </div>
    </main>
  );
}
