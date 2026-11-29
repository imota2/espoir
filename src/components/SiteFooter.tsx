import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useI18n } from '../i18n';

export default function SiteFooter() {
  const { t, locale, setLocale } = useI18n();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="wordmark">
            espoir<span>.</span>
          </Link>
          <p className="footer-tagline">{t.footer.tagline}</p>
          <p className="eyebrow">{t.footer.descriptor}</p>
        </div>

        <div className="footer-col">
          <h2>{t.footer.explore}</h2>
          <ul>
            <li><Link to="/explorar">{t.nav.explore}</Link></li>
            <li><Link to="/reflexoes">{t.nav.reflections}</Link></li>
            <li><Link to="/journal">{t.nav.journal}</Link></li>
            <li><Link to="/biblioteca">{t.nav.library}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>{t.footer.project}</h2>
          <ul>
            <li><Link to="/recursos">{t.nav.resources}</Link></li>
            <li><Link to="/diario">{t.nav.diary}</Link></li>
            <li><Link to="/sobre">{t.nav.about}</Link></li>
            <li><Link to="/conta">{t.nav.account}</Link></li>
            <li><Link to="/preferencias">{t.nav.preferences}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>{t.footer.legal}</h2>
          <ul>
            <li><Link to="/privacidade">{t.footer.privacy}</Link></li>
            <li><Link to="/termos">{t.footer.terms}</Link></li>
          </ul>
          <div className="form-actions" style={{ marginTop: 18 }}>
            <button type="button" aria-pressed={locale === 'pt'} onClick={() => setLocale('pt')}>PT</button>
            <button type="button" aria-pressed={locale === 'fr'} onClick={() => setLocale('fr')}>FR</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} espoir. {t.footer.rights}</span>
        <button type="button" className="btn btn--quiet btn--small" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {t.footer.backTop} <ArrowUp size={13} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
