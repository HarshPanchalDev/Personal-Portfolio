"use client";

import { useTheme as useNextTheme } from "next-themes";
import { useCallback, useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Theme helper with a hydration-safe `mounted` flag. */
export function useTheme() {
  const { resolvedTheme, setTheme } = useNextTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isDark = resolvedTheme !== "light";
  const toggle = useCallback(() => setTheme(isDark ? "light" : "dark"), [isDark, setTheme]);
  return { isDark, toggle, mounted, setTheme };
}
