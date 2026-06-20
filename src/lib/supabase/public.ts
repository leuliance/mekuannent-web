import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

/**
 * A session-less Supabase client for reading public data on the server.
 *
 * Unlike the cookie-based server client, this never reads or refreshes an auth
 * session, so it won't throw "Invalid Refresh Token" when a stale auth cookie
 * is present. Use it only for data that is readable by the anon role (RLS).
 */
export function getSupabasePublicClient() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY (check .env / .env.local)",
    );
  }
  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
