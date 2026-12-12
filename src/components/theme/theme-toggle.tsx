"use client";

import { useTheme } from "./theme-provider";

export function ThemeToggle(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={`Ativar tema ${theme === "light" ? "escuro" : "claro"}`}
    >
      {theme === "light" ? "Tema escuro" : "Tema claro"}
    </button>
  );
}
