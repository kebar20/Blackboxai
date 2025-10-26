import { config } from 'dotenv';

config();

export interface AppEnv {
  databaseUrl?: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  supabaseServiceRoleKey?: string;
  stripeSecretKey?: string;
  stripeWebhookSecret?: string;
  stripePriceStandard?: string;
  stripePricePro?: string;
  adminDefaultEmail?: string;
  adminDefaultName?: string;
}

export const env: AppEnv = {
  databaseUrl: process.env.DATABASE_URL,
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  stripePriceStandard: process.env.STRIPE_PRICE_STANDARD,
  stripePricePro: process.env.STRIPE_PRICE_PRO,
  adminDefaultEmail: process.env.ADMIN_DEFAULT_EMAIL,
  adminDefaultName: process.env.ADMIN_DEFAULT_NAME
};

export type EnvKey = keyof AppEnv;

export function requireEnv(key: EnvKey): string {
  const value = env[key];

  if (!value) {
    throw new Error(`Missing required environment variable: ${String(key)}`);
  }

  return value;
}
