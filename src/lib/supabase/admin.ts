import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Hanya untuk penggunaan server-side (route handler / server action) yang
 * butuh bypass RLS, mis. mencatat page visit + lookup geolokasi IP.
 * JANGAN pernah diimpor dari client component.
 */
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  );
}
