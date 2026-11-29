import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Languages, Menu, X } from 'lucide-react';
import { useI18n } from '../i18n';

export default function SiteHeader() {
  const { t, locale, toggleLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { to: '/explorar', label: t.nav.explore },
    { to: '/reflexoes', label: t.nav.reflections },
    { to: '/journal', label: t.nav.journal },
    { to: '/biblioteca', label: t.nav.library },
    { to: '/recursos', label: t.nav.resources },
    { to: '/diario', label: t.nav.diary },
    { to: '/sobre', label: t.nav.about },
  ];

  const localeLabel = locale === 'pt' ? 'Français' : 'Português';

  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="espoir — accueil">
        espoir<span>.</span>
      </Link>

      <nav className="nav" aria-label={t.nav.explore}>
        {links.slice(0, 6).map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="locale-toggle"
          type="button"
          onClick={toggleLocale}
          aria-label={`${t.common.language}: ${localeLabel}`}
        >
          <Languages size={13} aria-hidden="true" />
          <span aria-hidden="true">{locale === 'pt' ? 'PT' : 'FR'}</span>
        </button>
        <NavLink to="/conta" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
          {t.nav.account}
        </NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t.nav.closeMenu : t.nav.menu}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>

      <nav id="mobile-nav" className={`mobile-nav${open ? ' is-open' : ''}`} aria-label={t.nav.menu} hidden={!open}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
            {link.label}
          </NavLink>
        ))}
        <NavLink to="/conta" className={({ isActive }) => (isActive ? 'is-active' : '')}>
          {t.nav.account}
        </NavLink>
        <button
          type="button"
          className="btn btn--quiet btn--small"
          style={{ marginTop: 16, alignSelf: 'flex-start' }}
          onClick={toggleLocale}
        >
          <Languages size={13} aria-hidden="true" /> {localeLabel}
        </button>
      </nav>
    </header>
  );
}
