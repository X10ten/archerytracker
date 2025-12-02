import { createClient } from "@supabase/supabase-js"

/**
 * Create a Supabase admin client for operations that bypass RLS
 * This should only be used in server-side API routes and server actions
 */
export function createAdminClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
