import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { appUrl } from '../lib/appUrl';
import { disableGoogleAutoSelect } from '../lib/googleGis';
import { supabase, supabaseConfigured } from '../lib/supabase';

interface AuthValue {
  configured: boolean;
  loading: boolean;
  session: Session | null;
  user: User | null;
  /** null while the provider settings are being fetched or if the check fails. */
  googleEnabled: boolean | null;
  /** Public OAuth Web Client ID used by Google Identity Services. */
  googleClientId: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  /** Exchanges a Google ID token for a Supabase session. The raw nonce must match the one hashed for Google. */
  signInWithGoogle: (credential: string, nonce: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  recover: (email: string) => Promise<void>;
}

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || null;

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(supabaseConfigured);
  const [googleEnabled, setGoogleEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) {
        setSession(data.session);
        setLoading(false);
      }
    });
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, next) => {
      if (active) {
        setSession(next);
        setLoading(false);
      }
    });
    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    let active = true;
    fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        if (!active) return;
        const providers = (data as { external?: Record<string, unknown> } | null)?.external;
        setGoogleEnabled(Boolean(providers?.google));
      })
      .catch(() => {
        if (active) setGoogleEnabled(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const requireClient = useCallback(() => {
    if (!supabase) throw new Error('Supabase is not configured');
    return supabase;
  }, []);

  const signIn = useCallback(
    async (email: string, password: string) => {
      const { error } = await requireClient().auth.signInWithPassword({ email, password });
      if (error) throw error;
    },
    [requireClient],
  );

  const signInWithGoogle = useCallback(
    async (credential: string, nonce: string) => {
      if (!credential || !nonce) throw new Error('Missing Google credential or nonce');
      const { error } = await requireClient().auth.signInWithIdToken({
        provider: 'google',
        token: credential,
        nonce,
      });
      if (error) throw error;
    },
    [requireClient],
  );

  const signUp = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      const { data, error } = await requireClient().auth.signUp({ email, password });
      if (error) throw error;
      return !data.session;
    },
    [requireClient],
  );

  const signOut = useCallback(async () => {
    const { error } = await requireClient().auth.signOut();
    if (error) throw error;
    disableGoogleAutoSelect();
  }, [requireClient]);

  const recover = useCallback(
    async (email: string) => {
      const { error } = await requireClient().auth.resetPasswordForEmail(email, {
        redirectTo: appUrl('/conta'),
      });
      if (error) throw error;
    },
    [requireClient],
  );

  const value = useMemo<AuthValue>(
    () => ({
      configured: supabaseConfigured,
      loading,
      session,
      user: session?.user ?? null,
      googleEnabled,
      googleClientId,
      signIn,
      signInWithGoogle,
      signUp,
      signOut,
      recover,
    }),
    [loading, session, googleEnabled, googleClientId, signIn, signInWithGoogle, signUp, signOut, recover],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
