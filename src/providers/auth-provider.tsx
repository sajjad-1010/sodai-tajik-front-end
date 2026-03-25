"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authScenarios } from "@/features/auth/mock-data";
import type { AuthScenario, SessionStatus } from "@/types";

const authStorageKey = "sodai-tajik-auth-status";

type AuthContextValue = {
  status: SessionStatus;
  scenario: AuthScenario;
  isAuthenticated: boolean;
  isRefreshing: boolean;
  signIn: () => void;
  signOut: () => void;
  expireAccess: () => void;
  expireRefresh: () => void;
  setStatus: (status: SessionStatus) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [status, setStatus] = useState<SessionStatus>(() => {
    if (typeof window === "undefined") {
      return "valid_session";
    }

    const stored = window.localStorage.getItem(authStorageKey);

    return isSessionStatus(stored) ? stored : "valid_session";
  });
  useEffect(() => {
    window.localStorage.setItem(authStorageKey, status);
  }, [status]);

  useEffect(() => {
    if (status !== "expired_access_token") {
      return;
    }

    const timer = window.setTimeout(() => {
      setStatus("valid_session");
    }, 900);

    return () => window.clearTimeout(timer);
  }, [status]);

  const isRefreshing = status === "expired_access_token";

  const value = useMemo<AuthContextValue>(() => {
    const scenario =
      authScenarios.find((item) => item.status === status) ?? authScenarios[0];

    return {
      status,
      scenario,
      isAuthenticated: scenario.isAuthenticated,
      isRefreshing,
      signIn: () => setStatus("valid_session"),
      signOut: () => setStatus("logged_out"),
      expireAccess: () => setStatus("expired_access_token"),
      expireRefresh: () => setStatus("expired_refresh_token"),
      setStatus,
    };
  }, [isRefreshing, status]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}

function isSessionStatus(value: string | null): value is SessionStatus {
  return authScenarios.some((scenario) => scenario.status === value);
}
