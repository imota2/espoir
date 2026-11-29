import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { I18nProvider, useI18n } from './i18n';
import { FeedbackProvider } from './state/FeedbackContext';
import { AuthProvider } from './state/AuthContext';
import { PreferencesProvider } from './state/PreferencesContext';
import { DiaryProvider } from './state/DiaryContext';
import Layout from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const Explore = lazy(() => import('./pages/Explore'));
const Reflections = lazy(() => import('./pages/Reflections'));
const Journal = lazy(() => import('./pages/Journal'));
const Library = lazy(() => import('./pages/Library'));
const Detail = lazy(() => import('./pages/Detail'));
const Diary = lazy(() => import('./pages/Diary'));
const DiaryEntryPage = lazy(() => import('./pages/DiaryEntryPage'));
const Resources = lazy(() => import('./pages/Resources'));
const About = lazy(() => import('./pages/About'));
const Preferences = lazy(() => import('./pages/Preferences'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Site() {
  const location = useLocation();
  const { t } = useI18n();

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <Layout routeKey={location.pathname}>
      <Suspense fallback={<div className="loading-block">{t.common.loading}</div>}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/explorar" element={<Explore />} />
          <Route path="/reflexoes" element={<Reflections />} />
          <Route path="/reflexoes/:slug" element={<Detail kind="reflection" />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<Detail kind="journal" />} />
          <Route path="/biblioteca" element={<Library />} />
          <Route path="/biblioteca/:slug" element={<Detail kind="library" />} />
          <Route path="/diario" element={<Diary />} />
          <Route path="/diario/:id" element={<DiaryEntryPage />} />
          <Route path="/recursos" element={<Resources />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/conta" element={<Preferences />} />
          <Route path="/preferencias" element={<Preferences />} />
          <Route path="/privacidade" element={<Legal page="privacy" />} />
          <Route path="/termos" element={<Legal page="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <FeedbackProvider>
        <AuthProvider>
          <PreferencesProvider>
            <DiaryProvider>
              <Site />
            </DiaryProvider>
          </PreferencesProvider>
        </AuthProvider>
      </FeedbackProvider>
    </I18nProvider>
  );
}
