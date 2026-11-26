"use client";
import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { createAppTheme, ThemeMode, THEME_MODES } from "@/theme";

const STORAGE_KEY = "theme-mode";

type ThemeModeValue = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

const ThemeModeContext = React.createContext<ThemeModeValue>({
  mode: "dark",
  setMode: () => {},
});

export function useThemeMode() {
  return React.useContext(ThemeModeContext);
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<ThemeMode>("dark");

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && THEME_MODES.includes(stored as ThemeMode)) {
      setModeState(stored as ThemeMode);
    }
  }, []);

  const setMode = React.useCallback((next: ThemeMode) => {
    setModeState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const theme = React.useMemo(() => createAppTheme(mode), [mode]);
  const value = React.useMemo(() => ({ mode, setMode }), [mode, setMode]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
