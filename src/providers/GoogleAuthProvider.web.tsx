import type { ReactNode } from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { config } from '@/lib/config';

/** Web: wraps app with Google Identity Services (Sign in with Google button). */
export function GoogleAuthProvider({ children }: { children: ReactNode }) {
  const clientId = config.google.webClientId;
  if (!clientId) return children;
  return <GoogleOAuthProvider clientId={clientId}>{children}</GoogleOAuthProvider>;
}
