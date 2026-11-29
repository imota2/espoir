import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { DiaryCategoryKey } from '../i18n/types';
import { useI18n } from '../i18n';
import { useAuth } from './AuthContext';
import { isMissingTableError, supabase } from '../lib/supabase';
import { newId, readJson, removeKey, storageKeys, writeJson } from '../lib/storage';
import { todayIso } from '../lib/format';

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  category: DiaryCategoryKey;
  entryDate: string;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export type DiaryInput = Pick<DiaryEntry, 'title' | 'content' | 'category' | 'entryDate'> & { favorite?: boolean };

interface DiaryValue {
  entries: DiaryEntry[];
  loading: boolean;
  busy: boolean;
  error: string | null;
  mode: 'local' | 'cloud';
  localCount: number;
  addEntry: (input: DiaryInput) => Promise<DiaryEntry | null>;
  updateEntry: (id: string, input: DiaryInput) => Promise<boolean>;
  removeEntry: (id: string) => Promise<boolean>;
  toggleFavorite: (entry: DiaryEntry) => Promise<void>;
  clearAll: () => Promise<boolean>;
  importLocal: () => Promise<number>;
  getEntry: (id: string) => DiaryEntry | undefined;
}

const DiaryContext = createContext<DiaryValue | null>(null);

function sortEntries(entries: DiaryEntry[]): DiaryEntry[] {
  return [...entries].sort((a, b) => b.entryDate.localeCompare(a.entryDate) || b.updatedAt.localeCompare(a.updatedAt));
}

function fromRow(row: Record<string, unknown>): DiaryEntry {
  return {
    id: String(row.id),
    title: String(row.title ?? ''),
    content: String(row.content ?? ''),
    category: (String(row.category ?? 'free') as DiaryCategoryKey),
    entryDate: String(row.entry_date ?? todayIso()).slice(0, 10),
    favorite: Boolean(row.favorite),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function toRow(entry: DiaryEntry, userId: string) {
  return {
    id: entry.id,
    user_id: userId,
    title: entry.title,
    content: entry.content,
    category: entry.category,
    entry_date: entry.entryDate,
    favorite: entry.favorite,
  };
}

export function DiaryProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localCount, setLocalCount] = useState(() => readJson<DiaryEntry[]>(storageKeys.diary, []).length);
  const cloud = Boolean(supabase && user);
  const mode = cloud ? 'cloud' : 'local';

  const describe = useCallback(
    (value: unknown) => {
      if (isMissingTableError(value)) return t.toast.setupRequired;
      if (typeof value === 'object' && value !== null && 'message' in value) {
        return String((value as { message: unknown }).message);
      }
      return t.toast.errorGeneric;
    },
    [t],
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    if (supabase && user) {
      supabase
        .from('diary_entries')
        .select('*')
        .eq('user_id', user.id)
        .order('entry_date', { ascending: false })
        .then(({ data, error: fetchError }) => {
          if (!active) return;
          if (fetchError) {
            setError(describe(fetchError));
            setEntries([]);
          } else {
            setEntries(sortEntries((data ?? []).map((row) => fromRow(row as Record<string, unknown>))));
          }
          setLoading(false);
        });
    } else {
      setEntries(sortEntries(readJson<DiaryEntry[]>(storageKeys.diary, [])));
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [user, describe]);

  const persistLocal = useCallback((next: DiaryEntry[]) => {
    writeJson(storageKeys.diary, next);
    setLocalCount(next.length);
    setEntries(sortEntries(next));
  }, []);

  const addEntry = useCallback(
    async (input: DiaryInput): Promise<DiaryEntry | null> => {
      setBusy(true);
      setError(null);
      const now = new Date().toISOString();
      const entry: DiaryEntry = {
        id: newId(),
        title: input.title.trim(),
        content: input.content.trim(),
        category: input.category,
        entryDate: input.entryDate || todayIso(),
        favorite: input.favorite ?? false,
        createdAt: now,
        updatedAt: now,
      };
      if (supabase && user) {
        const { data, error: insertError } = await supabase.from('diary_entries').insert(toRow(entry, user.id)).select().single();
        setBusy(false);
        if (insertError) {
          setError(describe(insertError));
          return null;
        }
        const saved = fromRow(data as Record<string, unknown>);
        setEntries((current) => sortEntries([...current, saved]));
        return saved;
      }
      const local = readJson<DiaryEntry[]>(storageKeys.diary, []);
      persistLocal([...local, entry]);
      setBusy(false);
      return entry;
    },
    [user, persistLocal, describe],
  );

  const updateEntry = useCallback(
    async (id: string, input: DiaryInput): Promise<boolean> => {
      setBusy(true);
      setError(null);
      const current = entries.find((entry) => entry.id === id);
      if (!current) {
        setBusy(false);
        return false;
      }
      const updated: DiaryEntry = {
        ...current,
        title: input.title.trim(),
        content: input.content.trim(),
        category: input.category,
        entryDate: input.entryDate || todayIso(),
        favorite: input.favorite ?? current.favorite,
        updatedAt: new Date().toISOString(),
      };
      if (supabase && user) {
        const { error: updateError } = await supabase.from('diary_entries').update(toRow(updated, user.id)).eq('id', id);
        setBusy(false);
        if (updateError) {
          setError(describe(updateError));
          return false;
        }
      } else {
        persistLocal(readJson<DiaryEntry[]>(storageKeys.diary, []).map((entry) => (entry.id === id ? updated : entry)));
        setBusy(false);
      }
      setEntries((list) => sortEntries(list.map((entry) => (entry.id === id ? updated : entry))));
      return true;
    },
    [entries, user, persistLocal, describe],
  );

  const removeEntry = useCallback(
    async (id: string): Promise<boolean> => {
      setBusy(true);
      setError(null);
      if (supabase && user) {
        const { error: deleteError } = await supabase.from('diary_entries').delete().eq('id', id);
        setBusy(false);
        if (deleteError) {
          setError(describe(deleteError));
          return false;
        }
      } else {
        persistLocal(readJson<DiaryEntry[]>(storageKeys.diary, []).filter((entry) => entry.id !== id));
        setBusy(false);
      }
      setEntries((list) => list.filter((entry) => entry.id !== id));
      return true;
    },
    [user, persistLocal, describe],
  );

  const toggleFavorite = useCallback(
    async (entry: DiaryEntry) => {
      await updateEntry(entry.id, {
        title: entry.title,
        content: entry.content,
        category: entry.category,
        entryDate: entry.entryDate,
        favorite: !entry.favorite,
      });
    },
    [updateEntry],
  );

  const clearAll = useCallback(async (): Promise<boolean> => {
    setBusy(true);
    setError(null);
    if (supabase && user) {
      const { error: deleteError } = await supabase.from('diary_entries').delete().eq('user_id', user.id);
      setBusy(false);
      if (deleteError) {
        setError(describe(deleteError));
        return false;
      }
    } else {
      removeKey(storageKeys.diary);
      removeKey(storageKeys.draft);
      setLocalCount(0);
      setBusy(false);
    }
    setEntries([]);
    return true;
  }, [user, describe]);

  const importLocal = useCallback(async (): Promise<number> => {
    if (!supabase || !user) return 0;
    const local = readJson<DiaryEntry[]>(storageKeys.diary, []);
    if (!local.length) return 0;
    setBusy(true);
    const rows = local.map((entry) => toRow({ ...entry, id: newId() }, user.id));
    const { data, error: importError } = await supabase.from('diary_entries').upsert(rows).select();
    setBusy(false);
    if (importError) {
      setError(describe(importError));
      return 0;
    }
    const imported = (data ?? []).map((row) => fromRow(row as Record<string, unknown>));
    setEntries((current) => sortEntries([...current, ...imported]));
    return imported.length;
  }, [user, describe]);

  const getEntry = useCallback((id: string) => entries.find((entry) => entry.id === id), [entries]);

  const value = useMemo<DiaryValue>(
    () => ({
      entries, loading, busy, error, mode, localCount, addEntry, updateEntry, removeEntry,
      toggleFavorite, clearAll, importLocal, getEntry,
    }),
    [entries, loading, busy, error, mode, localCount, addEntry, updateEntry, removeEntry, toggleFavorite, clearAll, importLocal, getEntry],
  );

  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>;
}

export function useDiary(): DiaryValue {
  const value = useContext(DiaryContext);
  if (!value) throw new Error('useDiary must be used inside DiaryProvider');
  return value;
}
