/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type {
  AuthState,
  AuthUser,
  LoginRequest,
} from "../../../types/auth";

import { authService } from "../../../services/authService";

interface AuthContextValue
  extends AuthState {
  isAuthenticated: boolean;

  login: (
    credentials: LoginRequest,
  ) => Promise<void>;

  logout: () => void;
}

const AuthContext =
  createContext<AuthContextValue | undefined>(
    undefined,
  );

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(() => {
    try { return localStorage.getItem("ricardos_token"); } catch { return null; }
  });

  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const storedUser = localStorage.getItem("ricardos_user");
      return storedUser ? JSON.parse(storedUser) as AuthUser : null;
    } catch {
      localStorage.removeItem("ricardos_user");
      return null;
    }
  });

  async function login(
    credentials: LoginRequest,
  ) {
    const response =
      await authService.login(
        credentials,
      );

    setToken(response.token);
    setUser(response.user);

    localStorage.setItem(
      "ricardos_token",
      response.token,
    );

    localStorage.setItem(
      "ricardos_user",
      JSON.stringify(response.user),
    );
  }

  function logout() {
    authService.logout();

    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated:
        Boolean(token && user),
      login,
      logout,
    }),
    [token, user],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth debe utilizarse dentro de AuthProvider.",
    );
  }

  return context;
}