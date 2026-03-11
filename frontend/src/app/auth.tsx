import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from "react";

import { clearTokens, fetchMe, storeTokens, TokenResponse } from "../api/auth";
import { tokenStore } from "../api/client";
import { User } from "../types/user";

type AuthContextValue = {
  user: User | null;
  signIn: (user: User, tokens: TokenResponse) => void;
  signOut: () => void;
  hydrate: () => Promise<User | null>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const loadSession = (): User | null => {
  try {
    const raw = localStorage.getItem("proofhub.user");
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(() => loadSession());

  const signIn = useCallback((nextUser: User, tokens: TokenResponse) => {
    setUser(nextUser);
    storeTokens(tokens);
    localStorage.setItem("proofhub.user", JSON.stringify(nextUser));
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    clearTokens();
    localStorage.removeItem("proofhub.user");
  }, []);

  const hydrate = useCallback(async () => {
    const tokens = tokenStore.getTokens();
    if (!tokens) return null;
    try {
      const me = await fetchMe();
      setUser(me.data);
      localStorage.setItem("proofhub.user", JSON.stringify(me.data));
      return me.data;
    } catch {
      clearTokens();
      setUser(null);
      return null;
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      signIn,
      signOut,
      hydrate,
    }),
    [user, signIn, signOut, hydrate]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
