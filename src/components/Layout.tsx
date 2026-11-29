import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../i18n';
import { usePreferences } from '../state/PreferencesContext';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Toasts from './Toasts';

export default function Layout({ routeKey, children }: { routeKey: string; children: ReactNode }) {
  const { t } = useI18n();
  const { focusMode } = usePreferences();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.classList.toggle('focus-mode', focusMode);
    return () => document.body.classList.remove('focus-mode');
  }, [focusMode]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">{t.nav.skip}</a>
      <SiteHeader />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          id="conteudo"
          key={routeKey}
          className="page-shell"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.24, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
      <SiteFooter />
      <Toasts />
    </div>
  );
}
