import type { User, AuthTokens, LoginCredentials, RegisterCredentials } from "@/types";
import apiClient from "./api-client";
import { mockUser } from "./mock-data";

const MOCK_TOKENS: AuthTokens = {
  accessToken: "mock-jwt-access-token",
  refreshToken: "mock-jwt-refresh-token",
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    try {
      const { data } = await apiClient.post("/auth/login", credentials);
      return data;
    } catch {
      // Mock fallback
      await new Promise((r) => setTimeout(r, 1000));
      return { user: mockUser, tokens: MOCK_TOKENS };
    }
  },

  async register(credentials: RegisterCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    try {
      const { data } = await apiClient.post("/auth/register", credentials);
      return data;
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
      return { user: { ...mockUser, name: credentials.name, email: credentials.email }, tokens: MOCK_TOKENS };
    }
  },

  async forgotPassword(email: string): Promise<void> {
    try {
      await apiClient.post("/auth/forgot-password", { email });
    } catch {
      await new Promise((r) => setTimeout(r, 1500));
    }
  },

  async getProfile(): Promise<User> {
    try {
      const { data } = await apiClient.get("/auth/profile");
      return data;
    } catch {
      return mockUser;
    }
  },
};
