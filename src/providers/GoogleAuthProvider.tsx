import type { ReactNode } from 'react';

/** Native: no Google Identity Services wrapper needed. */
export function GoogleAuthProvider({ children }: { children: ReactNode }) {
  return children;
}
