import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';

export default function NotFound() {
  const { t } = useI18n();
  useMeta(t.notFound.title, t.notFound.lead);

  return (
    <main className="inner-page not-found">
      <span className="eyebrow">{t.notFound.label}</span>
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.lead}</p>
      <div className="form-actions">
        <Link className="btn btn--small btn--solid" to="/">{t.notFound.action}</Link>
        <Link className="btn btn--small" to="/explorar">{t.notFound.secondary}</Link>
      </div>
    </main>
  );
}
