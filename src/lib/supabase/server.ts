import { createClient, type SupabaseClient, type SupabaseClientOptions } from '@supabase/supabase-js';
import { env, requireEnv } from '../env.js';

type ServiceRoleOptions = SupabaseClientOptions<'service_role'>;

let cachedServiceRoleClient: SupabaseClient | undefined;

export function getSupabaseServiceRoleClient(options?: ServiceRoleOptions): SupabaseClient {
  if (!cachedServiceRoleClient) {
    cachedServiceRoleClient = createClient(
      requireEnv('supabaseUrl'),
      requireEnv('supabaseServiceRoleKey'),
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        },
        ...options
      }
    );
  }

  return cachedServiceRoleClient;
}

export function createSupabaseServiceRoleClient(
  serviceRoleKey?: string,
  options?: ServiceRoleOptions
): SupabaseClient {
  const resolvedServiceRoleKey = serviceRoleKey ?? env.supabaseServiceRoleKey;

  if (!resolvedServiceRoleKey) {
    throw new Error('Missing required environment variable: supabaseServiceRoleKey');
  }

  return createClient(requireEnv('supabaseUrl'), resolvedServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    },
    ...options
  });
}
