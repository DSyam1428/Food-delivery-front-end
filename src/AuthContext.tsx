// AuthContext.tsx
import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import useAuthQueries from './api/queries/useAuthQueries'

const AuthContext = createContext<{ guestToken: string | null }>({ guestToken: null });

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [guestToken, setGuestToken] = useState<string | null>(() =>
    localStorage.getItem('guestToken')
  );
  const { initialToken } = useAuthQueries();

  // Store in localStorage + Context for redundancy
  useEffect(() => {
    if (guestToken) return;

    let cancelled = false;

    initialToken().then(newToken => {
      if (cancelled) return;
      localStorage.setItem('guestToken', newToken);
      setGuestToken(newToken);
    });

    return () => {
      cancelled = true;
    };
  }, [guestToken, initialToken]);

  return (
    <AuthContext.Provider value={{ guestToken }}>
      {children}
    </AuthContext.Provider>
  );
};