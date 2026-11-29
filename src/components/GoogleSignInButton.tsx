import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { createGoogleNonce, disableGoogleAutoSelect, loadGoogleGis } from '../lib/googleGis';
import { useAuth } from '../state/AuthContext';

interface GoogleSignInButtonProps {
  onSuccess?: () => void;
}

export default function GoogleSignInButton({ onSuccess }: GoogleSignInButtonProps) {
  const { t, locale } = useI18n();
  const { googleClientId, googleEnabled, signInWithGoogle } = useAuth();
  const hostRef = useRef<HTMLDivElement>(null);
  const nonceRef = useRef<{ nonce: string; hashedNonce: string } | null>(null);
  const credentialReceivedRef = useRef(false);
  const popupOpenRef = useRef(false);
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  const [phase, setPhase] = useState<'setup' | 'ready' | 'unavailable'>('setup');
  const [popupOpen, setPopupOpen] = useState(false);
  const [message, setMessage] = useState('');

  const available = googleEnabled === true && Boolean(googleClientId);
  const googleLocale = locale === 'fr' ? 'fr' : 'pt';

  useEffect(() => {
    if (!available || !googleClientId) return;
    let active = true;
    let focusTimer: number | undefined;

    function renderButton() {
      const host = hostRef.current;
      if (!host || !window.google?.accounts?.id) return;
      host.replaceChildren();
      window.google.accounts.id.renderButton(host, {
        type: 'standard',
        theme: 'outline_dark',
        size: 'large',
        text: 'continue_with',
        shape: 'rectangular',
        logo_alignment: 'left',
        width: 300,
        locale: googleLocale,
      });
    }

    async function initialize(pair: { nonce: string; hashedNonce: string }) {
      await loadGoogleGis(googleLocale);
      if (!active || !window.google?.accounts?.id) return;
      nonceRef.current = pair;
      credentialReceivedRef.current = false;
      window.google.accounts.id.initialize({
        client_id: googleClientId!,
        nonce: pair.hashedNonce,
        ux_mode: 'popup',
        use_fedcm_for_button: true,
        locale: googleLocale,
        click_listener: () => {
          credentialReceivedRef.current = false;
          popupOpenRef.current = true;
          setPopupOpen(true);
          setMessage('');
        },
        callback: (response) => {
          popupOpenRef.current = false;
          setPopupOpen(false);
          if (focusTimer) window.clearTimeout(focusTimer);

          const currentNonce = nonceRef.current;
          const token = response.credential;
          if (!currentNonce || !token || typeof token !== 'string') {
            setMessage(token ? t.account.googleError : t.account.googleInvalid);
            void refresh();
            return;
          }

          credentialReceivedRef.current = true;
          setMessage('');
          void (async () => {
            try {
              await signInWithGoogle(token, currentNonce.nonce);
              disableGoogleAutoSelect();
              onSuccessRef.current?.();
            } catch {
              setMessage(t.account.googleError);
            } finally {
              if (active) await refresh();
            }
          })();
        },
      });
      renderButton();
      setPhase('ready');
    }

    async function refresh() {
      if (!active) return;
      try {
        const pair = await createGoogleNonce();
        await initialize(pair);
      } catch {
        if (active) {
          setPhase('unavailable');
          setMessage(t.account.googleError);
        }
      }
    }

    function handleFocus() {
      if (!popupOpenRef.current) return;
      focusTimer = window.setTimeout(() => {
        if (!credentialReceivedRef.current) {
          popupOpenRef.current = false;
          setPopupOpen(false);
          setMessage(t.account.googleCancelled);
        }
      }, 600);
    }

    setPhase('setup');
    setMessage('');
    void refresh();
    window.addEventListener('focus', handleFocus);

    return () => {
      active = false;
      window.removeEventListener('focus', handleFocus);
      if (focusTimer) window.clearTimeout(focusTimer);
      if (hostRef.current) hostRef.current.replaceChildren();
    };
  }, [available, googleClientId, googleLocale, signInWithGoogle, t]);

  if (!available) {
    return (
      <p className="field-hint">
        {googleEnabled === false ? t.account.googleDisabled : t.account.googleMissingClientId}
      </p>
    );
  }

  return (
    <div className="auth-google">
      {phase === 'setup' ? <div className="loading-block">{t.common.loading}</div> : null}
      {phase === 'unavailable' ? (
        <p className="field-error" role="alert">{message || t.account.googleError}</p>
      ) : null}
      <div
        ref={hostRef}
        className="google-button-host"
        aria-busy={popupOpen}
        onClick={() => {
          credentialReceivedRef.current = false;
          popupOpenRef.current = true;
          setPopupOpen(true);
          setMessage('');
        }}
      />
      {message && phase !== 'unavailable' ? <p className="field-hint" role="status">{message}</p> : null}
      <div className="auth-divider"><span>{t.account.or}</span></div>
    </div>
  );
}
