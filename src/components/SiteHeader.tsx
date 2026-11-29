import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Languages, Menu, Search, X } from 'lucide-react';
import { useI18n } from '../i18n';

export default function SiteHeader() {
  const { t, locale, toggleLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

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

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = query.trim();
    navigate({ pathname: '/explorar', search: term ? `?q=${encodeURIComponent(term)}` : '' });
    setOpen(false);
  };

  return (
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label={`espoir — ${t.nav.home}`}>
        espoir<span>.</span>
      </Link>

      <nav className="nav" aria-label={t.nav.primary}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <form className="header-search" role="search" onSubmit={handleSearch}>
          <label className="sr-only" htmlFor="global-search">{t.common.search}</label>
          <Search size={14} aria-hidden="true" />
          <input
            id="global-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.common.searchPlaceholder}
          />
        </form>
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

      <nav id="mobile-nav" className={`mobile-nav${open ? ' is-open' : ''}`} aria-label={t.nav.primary} hidden={!open}>
        <form className="header-search mobile-search" role="search" onSubmit={handleSearch}>
          <label className="sr-only" htmlFor="mobile-search-input">{t.common.search}</label>
          <Search size={14} aria-hidden="true" />
          <input
            id="mobile-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.common.searchPlaceholder}
          />
        </form>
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
