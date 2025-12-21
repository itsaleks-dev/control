import { useCallback, useEffect, useMemo, useState } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

import { ThemeContext, type ThemeMode } from "./themeContext";

import { lightTheme, darkTheme } from "@/shared/themes";

interface Props {
  children: React.ReactNode;
}

const STORAGE_KEY = "theme-mode";

export function ThemeProvider({ children }: Props) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "dark" ? "dark" : "light";
  });

  const toggle = useCallback(() => {
    setMode((m) => (m === "light" ? "dark" : "light"));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const theme = useMemo(
    () => ({
      ...(mode === "dark" ? darkTheme : lightTheme),
      mode,
    }),
    [mode],
  );

  return (
    <ThemeContext.Provider value={{ mode, toggle }}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
}
