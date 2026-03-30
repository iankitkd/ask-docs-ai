"use client";

import { AuthUser, useUser } from "@/hooks/use-user";
import { createContext, useContext } from "react";

const AuthContext = createContext<AuthUser | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useUser();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
