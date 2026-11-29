import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const publicKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** Only the public anon/publishable key is ever read in the browser. Never use a service-role key here. */
export const supabase: SupabaseClient | null =
  url && publicKey
    ? createClient(url, publicKey, { auth: { persistSession: true, autoRefreshToken: true } })
    : null;

export const supabaseConfigured = Boolean(supabase);

export function isMissingTableError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null || !('message' in error)) return false;
  const message = String((error as { message: unknown }).message);
  return message.includes('PGRST205') || /could not find the table/i.test(message);
}
