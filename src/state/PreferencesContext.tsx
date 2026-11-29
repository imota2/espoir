import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useI18n } from '../i18n';
import { useAuth } from './AuthContext';
import { useFeedback } from './FeedbackContext';
import { isMissingTableError, supabase } from '../lib/supabase';
import { newId, readJson, storageKeys, writeJson } from '../lib/storage';

export interface QuickNote {
  id: string;
  text: string;
  createdAt: string;
}

interface PreferencesValue {
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  clearFavorites: () => Promise<void>;
  focusMode: boolean;
  setFocusMode: (value: boolean) => void;
  notes: QuickNote[];
  addNote: (text: string) => void;
  removeNote: (id: string) => void;
  clearNotes: () => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { notify } = useFeedback();
  const { t } = useI18n();
  const [favorites, setFavorites] = useState<string[]>(() => readJson<string[]>(storageKeys.favorites, []));
  const [focusMode, setFocusModeState] = useState<boolean>(() => readJson<boolean>(storageKeys.focus, false));
  const [notes, setNotes] = useState<QuickNote[]>(() => readJson<QuickNote[]>(storageKeys.notes, []));
  const favoritesRef = useRef(favorites);

  const friendlyError = useCallback(
    (error: unknown) => (isMissingTableError(error) ? t.toast.setupRequired : t.toast.errorGeneric),
    [t],
  );

  useEffect(() => {
    favoritesRef.current = favorites;
    writeJson(storageKeys.favorites, favorites);
  }, [favorites]);

  useEffect(() => {
    writeJson(storageKeys.focus, focusMode);
  }, [focusMode]);

  useEffect(() => {
    writeJson(storageKeys.notes, notes);
  }, [notes]);

  useEffect(() => {
    if (!supabase || !user) return;
    let active = true;
    (async () => {
      const { data, error } = await supabase.from('favorites').select('slug').eq('user_id', user.id);
      if (!active || error) {
        if (error && active) notify(friendlyError(error), 'error');
        return;
      }
      const remote: string[] = (data ?? []).map((row) => String(row.slug));
      const merged = Array.from(new Set([...remote, ...favoritesRef.current]));
      setFavorites(merged);
      const missing = merged.filter((slug) => !remote.includes(slug));
      if (missing.length) {
        const { error: syncError } = await supabase.from('favorites').upsert(
          missing.map((slug) => ({ user_id: user.id, slug })),
          { onConflict: 'user_id,slug' },
        );
        if (syncError && active) notify(friendlyError(syncError), 'error');
      }
    })();
    return () => {
      active = false;
    };
  }, [user, notify, friendlyError]);

  const toggleFavorite = useCallback(
    (slug: string) => {
      const next = favoritesRef.current.includes(slug)
        ? favoritesRef.current.filter((item) => item !== slug)
        : [...favoritesRef.current, slug];
      favoritesRef.current = next;
      setFavorites(next);

      if (supabase && user) {
        const action = next.includes(slug)
          ? supabase.from('favorites').upsert({ user_id: user.id, slug }, { onConflict: 'user_id,slug' })
          : supabase.from('favorites').delete().eq('user_id', user.id).eq('slug', slug);
        action.then(({ error }) => {
          if (error) notify(friendlyError(error), 'error');
        });
      }
    },
    [user, notify, friendlyError],
  );

  const clearFavorites = useCallback(async () => {
    favoritesRef.current = [];
    setFavorites([]);
    if (supabase && user) {
      const { error } = await supabase.from('favorites').delete().eq('user_id', user.id);
      if (error) notify(friendlyError(error), 'error');
    }
  }, [user, notify, friendlyError]);

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);
  const setFocusMode = useCallback((value: boolean) => setFocusModeState(value), []);

  const addNote = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setNotes((current) => [{ id: newId(), text: trimmed, createdAt: new Date().toISOString() }, ...current].slice(0, 200));
  }, []);

  const removeNote = useCallback((id: string) => setNotes((current) => current.filter((note) => note.id !== id)), []);
  const clearNotes = useCallback(() => setNotes([]), []);

  const value = useMemo<PreferencesValue>(
    () => ({ favorites, isFavorite, toggleFavorite, clearFavorites, focusMode, setFocusMode, notes, addNote, removeNote, clearNotes }),
    [favorites, isFavorite, toggleFavorite, clearFavorites, focusMode, setFocusMode, notes, addNote, removeNote, clearNotes],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesValue {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error('usePreferences must be used inside PreferencesProvider');
  return value;
}
