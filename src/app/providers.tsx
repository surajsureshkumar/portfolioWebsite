"use client";
import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  FONT_KEY,
  MODE_KEY,
  SCALE_KEY,
  TEXT_SCALES,
  ThemeMode,
  THEME_MODES,
} from "@/preferences";
import { createAppTheme } from "@/theme";

type ThemeModeValue = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  textScale: number;
  setTextScale: (scale: number) => void;
  dyslexicFont: boolean;
  setDyslexicFont: (on: boolean) => void;
};

const ThemeModeContext = React.createContext<ThemeModeValue>({
  mode: "dark",
  setMode: () => {},
  textScale: 100,
  setTextScale: () => {},
  dyslexicFont: false,
  setDyslexicFont: () => {},
});

export function useThemeMode() {
  return React.useContext(ThemeModeContext);
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<ThemeMode>("dark");
  const [textScale, setTextScaleState] = React.useState(100);
  const [dyslexicFont, setDyslexicFontState] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  React.useLayoutEffect(() => {
    const storedMode = window.localStorage.getItem(MODE_KEY);
    if (storedMode && THEME_MODES.includes(storedMode as ThemeMode)) {
      setModeState(storedMode as ThemeMode);
    }
    const storedScale = Number(window.localStorage.getItem(SCALE_KEY));
    if (TEXT_SCALES.includes(storedScale)) {
      setTextScaleState(storedScale);
    }
    setDyslexicFontState(window.localStorage.getItem(FONT_KEY) === "true");
    setLoaded(true);
  }, []);

  React.useLayoutEffect(() => {
    if (loaded) {
      delete document.documentElement.dataset.pendingPreferences;
    }
  }, [loaded]);

  const setMode = React.useCallback((next: ThemeMode) => {
    setModeState(next);
    window.localStorage.setItem(MODE_KEY, next);
  }, []);

  const setTextScale = React.useCallback((next: number) => {
    setTextScaleState(next);
    document.documentElement.style.fontSize = next + "%";
    window.localStorage.setItem(SCALE_KEY, String(next));
  }, []);

  const setDyslexicFont = React.useCallback((next: boolean) => {
    setDyslexicFontState(next);
    window.localStorage.setItem(FONT_KEY, String(next));
  }, []);

  const theme = React.useMemo(
    () => createAppTheme(mode, dyslexicFont),
    [mode, dyslexicFont]
  );

  const value = React.useMemo(
    () => ({
      mode,
      setMode,
      textScale,
      setTextScale,
      dyslexicFont,
      setDyslexicFont,
    }),
    [mode, setMode, textScale, setTextScale, dyslexicFont, setDyslexicFont]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
