import { create } from "zustand";
import type { User, AuthTokens } from "@/types";

interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setTokens: (tokens: AuthTokens | null) => void;
  login: (user: User, tokens: AuthTokens, rememberMe: boolean) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user }),
  setTokens: (tokens) => set({ tokens }),
  setLoading: (isLoading) => set({ isLoading }),

  login: (user, tokens, rememberMe) => {
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem("auth_tokens", JSON.stringify(tokens));
    storage.setItem("auth_user", JSON.stringify(user));
    set({ user, tokens, isAuthenticated: true, isLoading: false });
  },

  logout: () => {
    localStorage.removeItem("auth_tokens");
    localStorage.removeItem("auth_user");
    sessionStorage.removeItem("auth_tokens");
    sessionStorage.removeItem("auth_user");
    set({ user: null, tokens: null, isAuthenticated: false, isLoading: false });
  },

  hydrate: () => {
    const tokensStr = localStorage.getItem("auth_tokens") || sessionStorage.getItem("auth_tokens");
    const userStr = localStorage.getItem("auth_user") || sessionStorage.getItem("auth_user");
    if (tokensStr && userStr) {
      try {
        const tokens = JSON.parse(tokensStr) as AuthTokens;
        const user = JSON.parse(userStr) as User;
        set({ user, tokens, isAuthenticated: true, isLoading: false });
      } catch {
        set({ isLoading: false });
      }
    } else {
      set({ isLoading: false });
    }
  },
}));
