import { createClient } from '@supabase/supabase-js';
import { config } from './config';
import { authStorage } from './auth-storage';
import type { Database } from '@/types/database';

export const supabase = createClient<Database>(
  config.supabase.url,
  config.supabase.anonKey,
  {
    auth: {
      storage: authStorage,
      autoRefreshToken: true,
      persistSession: true,
      // Exchange ?code= only in app/auth/callback — avoids races with AuthProvider.getSession().
      detectSessionInUrl: false,
      flowType: 'pkce',
    },
  },
);
