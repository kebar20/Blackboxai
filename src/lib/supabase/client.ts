import { createClient, type SupabaseClient, type SupabaseClientOptions } from '@supabase/supabase-js';
import { env, requireEnv } from '../env.js';

type PublicClientOptions = SupabaseClientOptions<'public'>;

let cachedClient: SupabaseClient | undefined;

export function getSupabaseClient(options?: PublicClientOptions): SupabaseClient {
  if (!cachedClient) {
    cachedClient = createClient(
      requireEnv('supabaseUrl'),
      requireEnv('supabaseAnonKey'),
      options
    );
  }

  return cachedClient;
}

export function createSupabaseClient(
  anonKey?: string,
  options?: PublicClientOptions
): SupabaseClient {
  const resolvedAnonKey = anonKey ?? env.supabaseAnonKey;

  if (!resolvedAnonKey) {
    throw new Error('Missing required environment variable: supabaseAnonKey');
  }

  return createClient(requireEnv('supabaseUrl'), resolvedAnonKey, options);
}
