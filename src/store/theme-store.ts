import { create } from "zustand";

type Theme = "light" | "dark" | "system";

interface ThemeState {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
  hydrate: () => void;
}

function resolve(theme: Theme): "light" | "dark" {
  if (theme === "system") {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return theme;
}

function applyTheme(resolved: "light" | "dark") {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", resolved === "dark");
  }
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: "system",
  resolvedTheme: "light",

  setTheme: (theme) => {
    const resolved = resolve(theme);
    applyTheme(resolved);
    if (typeof window !== "undefined") localStorage.setItem("theme", theme);
    set({ theme, resolvedTheme: resolved });
  },

  hydrate: () => {
    if (typeof window === "undefined") return;
    const stored = (localStorage.getItem("theme") as Theme) || "system";
    const resolved = resolve(stored);
    applyTheme(resolved);
    set({ theme: stored, resolvedTheme: resolved });
  },
}));
