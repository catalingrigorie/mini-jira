"use client";

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

type AuthContextType = {
  user: { email: string } | null;
  initialized: boolean;
  login: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem("user");
    if (email) setUser({ email });
    setInitialized(true);
  }, []);

  const login = (email: string) => {
    setUser({ email });
    localStorage.setItem("user", email);
    setInitialized(true);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = useMemo(
    () => ({ user, initialized, login, logout }),
    [user, initialized]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
