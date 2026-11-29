import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Heart, Share2 } from 'lucide-react';
import { useI18n } from '../i18n';
import { useFeedback } from '../state/FeedbackContext';
import { usePreferences } from '../state/PreferencesContext';

export function PageHead({ label, title, lead, children }: { label: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <div className="page-head">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{lead}</p>
      {children}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ to?: string; label: string }> }) {
  const { t } = useI18n();
  return (
    <nav className="breadcrumbs" aria-label={t.nav.breadcrumb}>
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            {index < items.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHead({ label, title, action }: { label: string; title: string; action?: ReactNode }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {action ?? <span className="eyebrow">{label}</span>}
    </div>
  );
}

export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </div>
  );
}

export function StatusLine({ message, tone }: { message: string; tone?: 'ok' | 'error' }) {
  return (
    <p className={`status-line${tone === 'error' ? ' is-error' : ''}`} role="status" aria-live="polite">
      {message ? <span className="dot" aria-hidden="true" /> : null}
      {message}
    </p>
  );
}

interface IndexRowProps {
  meta: string;
  title: string;
  summary?: string;
  date: string;
  to: string;
  compact?: boolean;
}

export function IndexRow({ meta, title, summary, date, to, compact }: IndexRowProps) {
  return (
    <Link to={to} className={`index-row${compact ? ' index-row--compact' : ''}`}>
      <span className="row-meta">{meta}</span>
      <div>
        <h3>{title}</h3>
        {summary ? <p>{summary}</p> : null}
      </div>
      <span className="row-date">{date}</span>
      <ArrowUpRight className="row-arrow" size={17} aria-hidden="true" />
    </Link>
  );
}

export function FavoriteButton({
  slug,
  compact = false,
  labels,
}: {
  slug: string;
  compact?: boolean;
  labels?: { active: string; inactive: string };
}) {
  const { isFavorite, toggleFavorite } = usePreferences();
  const { notify } = useFeedback();
  const { t } = useI18n();
  const active = isFavorite(slug);
  const label = active ? labels?.active ?? t.common.removeFavorite : labels?.inactive ?? t.common.addFavorite;

  return (
    <button
      type="button"
      className="icon-button"
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={() => {
        toggleFavorite(slug);
        notify(active ? t.common.removeFavorite : t.common.favorite, 'success');
      }}
    >
      <Heart size={15} aria-hidden="true" />
      {compact ? null : <span>{label}</span>}
    </button>
  );
}

export function ShareButton({ title }: { title: string }) {
  const { notify } = useFeedback();
  const { t } = useI18n();

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
        notify(t.common.shareFailed, 'error');
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      notify(t.common.copied, 'success');
    } catch {
      notify(t.common.shareFailed, 'error');
    }
  };

  return (
    <button type="button" className="icon-button" onClick={share} aria-label={t.common.share} title={t.common.share}>
      <Share2 size={15} aria-hidden="true" />
      <span>{t.common.share}</span>
    </button>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const { t } = useI18n();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const callbacks = useRef({ onCancel, onConfirm });
  callbacks.current = { onCancel, onConfirm };

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        callbacks.current.onCancel();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [cancelRef.current, confirmRef.current]
        .filter((element): element is HTMLButtonElement => Boolean(element && !element.disabled));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previous?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel(); }}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-message">
        <h2 id="dialog-title">{title}</h2>
        <p id="dialog-message">{message}</p>
        <div className="form-actions">
          <button ref={cancelRef} type="button" className="btn btn--small" onClick={onCancel} disabled={busy}>{t.common.cancel}</button>
          <button ref={confirmRef} type="button" className="btn btn--small btn--danger" onClick={onConfirm} disabled={busy}>
            {busy ? t.common.loading : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="link-arrow" to={to}>
      {children} <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}
