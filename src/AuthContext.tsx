// AuthContext.tsx
import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { initialToken } from './features/auth/api'

const AuthContext = createContext<{ guestToken: string | null }>({ guestToken: null });

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [guestToken, setGuestToken] = useState<string | null>(() =>
    localStorage.getItem('guestToken')
  );

  // Store in localStorage + Context for redundancy
  useEffect(() => {
    let cancelled = false;

    initialToken().then(({ requestToken }) => {
      if (cancelled) return;
      localStorage.setItem('guestToken', requestToken);
      setGuestToken(requestToken);
    }).catch(error => {
      if (!cancelled) console.error("Failed to fetch antiforgery token:", error);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AuthContext.Provider value={{ guestToken }}>
      {children}
    </AuthContext.Provider>
  );
};