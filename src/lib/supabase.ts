import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Uses the secret key, which bypasses row level security. Server code only. */
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set. See README.md.");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
