import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Download, Info, LogOut, Trash2 } from 'lucide-react';
import { useI18n } from '../i18n';
import { useMeta } from '../hooks/useMeta';
import { downloadJson } from '../lib/storage';
import { useAuth } from '../state/AuthContext';
import { useDiary } from '../state/DiaryContext';
import { useFeedback } from '../state/FeedbackContext';
import { usePreferences } from '../state/PreferencesContext';
import { ConfirmDialog, PageHead } from '../components/Ui';
import GoogleSignInButton from '../components/GoogleSignInButton';

type Tab = 'signIn' | 'signUp' | 'recover';

export default function Preferences() {
  const { t, locale, setLocale } = useI18n();
  const auth = useAuth();
  const { entries, clearAll, busy } = useDiary();
  const { focusMode, setFocusMode, clearFavorites, clearNotes } = usePreferences();
  const { notify } = useFeedback();
  const navigate = useNavigate();
  useMeta(t.account.label, t.account.lead);

  const [tab, setTab] = useState<Tab>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const query = window.location.search.replace(/^\?/, '');
    const hash = window.location.hash.replace(/^#/, '');
    const params = new URLSearchParams(`${query}&${hash}`);
    const description = params.get('error_description') || params.get('error');
    if (description) {
      setError(description);
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  const handleGoogleSuccess = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname);
    navigate('/conta', { replace: true });
    notify(t.account.syncOn, 'success');
  }, [navigate, notify, t.account.syncOn]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setInfo('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.account.invalidEmail);
      return;
    }
    if (tab !== 'recover' && password.length < 8) {
      setError(t.account.weakPassword);
      return;
    }
    setSubmitting(true);
    try {
      if (tab === 'signIn') {
        await auth.signIn(email, password);
        notify(t.account.syncOn, 'success');
      } else if (tab === 'signUp') {
        const needsConfirmation = await auth.signUp(email, password);
        setInfo(needsConfirmation ? t.account.checkEmail : t.account.syncOn);
      } else {
        await auth.recover(email);
        setInfo(t.account.recoverSent);
      }
      setPassword('');
    } catch {
      setError(t.account.authError);
    } finally {
      setSubmitting(false);
    }
  };

  const signOut = async () => {
    try {
      await auth.signOut();
      notify(t.account.signOut, 'success');
    } catch {
      setError(t.account.authError);
    }
  };

  const deleteLocalData = async () => {
    const ok = await clearAll();
    if (!ok) return;
    await clearFavorites();
    clearNotes();
    setFocusMode(false);
    setConfirmOpen(false);
    notify(t.preferences.dataDeleted, 'success');
  };

  return (
    <main className="inner-page">
      <PageHead label={t.account.label} title={t.account.title} lead={t.account.lead} />

      {!auth.configured ? (
        <div className="notice" style={{ marginBottom: 40 }}>
          <Info size={18} aria-hidden="true" />
          <div>
            <h3>{t.account.notConfiguredTitle}</h3>
            <p>{t.account.notConfiguredText}</p>
            <div className="form-actions" style={{ marginTop: 16 }}>
              <Link className="btn btn--small" to="/diario">{t.nav.diary}</Link>
              <Link className="btn btn--small" to="/privacidade">{t.footer.privacy}</Link>
            </div>
          </div>
        </div>
      ) : null}

      {auth.configured && !auth.user ? (
        <div className="notice" style={{ marginBottom: 40 }}>
          <Info size={18} aria-hidden="true" />
          <div>
            <h3>{t.preferences.localNoticeTitle}</h3>
            <p>{t.preferences.localNoticeText}</p>
          </div>
        </div>
      ) : null}

      <div className="preferences-grid">
        <section>
          {auth.loading ? <div className="loading-block">{t.common.loading}</div> : null}

          {auth.configured && !auth.loading && !auth.user ? (
            <div className="auth-panel">
              <h2>{t.account.signIn}</h2>
              <GoogleSignInButton onSuccess={handleGoogleSuccess} />
              <div className="auth-tabs" role="tablist" aria-label={t.nav.account}>
                {(['signIn', 'signUp', 'recover'] as Tab[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={tab === key}
                    onClick={() => { setTab(key); setError(''); setInfo(''); }}
                  >
                    {t.account[key]}
                  </button>
                ))}
              </div>
              <form className="form-grid" onSubmit={(event) => void submit(event)} noValidate>
                <div className="field">
                  <label htmlFor="auth-email">{t.account.email}</label>
                  <input id="auth-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(error)} />
                </div>
                {tab !== 'recover' ? (
                  <div className="field">
                    <label htmlFor="auth-password">{tab === 'signUp' ? t.account.newPassword : t.account.password}</label>
                    <input id="auth-password" type="password" autoComplete={tab === 'signUp' ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} />
                    <span className="field-hint">{t.account.passwordHint}</span>
                  </div>
                ) : null}
                {error ? <p className="field-error" role="alert">{error}</p> : null}
                {info ? <p className="field-hint" role="status">{info}</p> : null}
                <div className="form-actions">
                  <button className="btn btn--solid btn--small" type="submit" disabled={submitting}>
                    {submitting ? t.common.loading : tab === 'signIn' ? t.account.signInAction : tab === 'signUp' ? t.account.signUpAction : t.account.recover}
                  </button>
                </div>
              </form>
            </div>
          ) : null}

          {auth.configured && auth.user ? (
            <div className="auth-panel">
              <h2>{t.account.signedInAs}</h2>
              <p className="field-hint" style={{ marginBottom: 20 }}>{auth.user.email}</p>
              <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 20 }}>{t.account.syncOn}</p>
              <button className="btn btn--small" type="button" onClick={() => void signOut()}>
                <LogOut size={14} aria-hidden="true" /> {t.account.signOut}
              </button>
            </div>
          ) : null}

          <h3 className="eyebrow" style={{ margin: '40px 0 16px' }}>{t.preferences.preferences}</h3>
          <div className="preferences-row">
            <div>
              <h3>{t.preferences.localePreference}</h3>
              <p>{t.about.text5}</p>
            </div>
            <div className="form-actions">
              <button type="button" className="chip" aria-pressed={locale === 'pt'} onClick={() => setLocale('pt')}>Português</button>
              <button type="button" className="chip" aria-pressed={locale === 'fr'} onClick={() => setLocale('fr')}>Français</button>
            </div>
          </div>
          <div className="preferences-row">
            <div>
              <h3>{t.preferences.focusPreference}</h3>
              <p>{t.reflections.focusHint}</p>
            </div>
            <button type="button" className="chip" aria-pressed={focusMode} onClick={() => setFocusMode(!focusMode)}>
              {focusMode ? t.common.yes : t.common.no}
            </button>
          </div>
        </section>

        <section>
          <h3 className="eyebrow" style={{ marginBottom: 16 }}>{t.preferences.dataControl}</h3>
          <div className="preferences-row">
            <div>
              <h3>{t.diary.exportData}</h3>
              <p>{t.legal.rightsText}</p>
            </div>
            <button className="btn btn--small" type="button" disabled={!entries.length} onClick={() => downloadJson('espoir-diario.json', entries)}>
              <Download size={14} aria-hidden="true" /> {t.common.download}
            </button>
          </div>
          <div className="preferences-row">
            <div>
              <h3>{t.preferences.deleteLocalData}</h3>
              <p>{t.legal.rightsText}</p>
            </div>
            <button className="btn btn--small btn--danger" type="button" onClick={() => setConfirmOpen(true)} disabled={busy}>
              <Trash2 size={14} aria-hidden="true" /> {t.common.remove}
            </button>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={t.preferences.deleteLocalData}
        message={t.preferences.deleteLocalConfirm}
        confirmLabel={t.common.remove}
        busy={busy}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => void deleteLocalData()}
      />
    </main>
  );
}
