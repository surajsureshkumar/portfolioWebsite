"use client";
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    teal: { main: string };
    date: { main: string };
  }
  interface PaletteOptions {
    teal?: { main: string };
    date?: { main: string };
  }
}

export type ThemeMode = "light" | "dark" | "colorblind";

export const THEME_MODES: ThemeMode[] = ["light", "dark", "colorblind"];

const wavePools: Record<ThemeMode, string[]> = {
  light: ["#7c3aed", "#db2777", "#b45309", "#047857", "#be123c", "#0284c7"],
  dark: ["#a78bfa", "#f472b6", "#fbbf24", "#34d399", "#fb7185", "#38bdf8"],
  colorblind: [
    "#56b4e9",
    "#e69f00",
    "#009e73",
    "#f0e442",
    "#cc79a7",
    "#0072b2",
  ],
};

export function waveColorPoolFor(mode: ThemeMode): string[] {
  return wavePools[mode];
}

const palettes = {
  light: {
    mode: "light" as const,
    primary: { main: "#0284c7" },
    secondary: { main: "#92400e" },
    teal: { main: "#0f766e" },
    date: { main: "#4a6662" },
    background: { default: "#f5efe3", paper: "#fbf7ef" },
    text: { primary: "#0f172a", secondary: "#0f172a" },
  },
  dark: {
    mode: "dark" as const,
    primary: { main: "#38bdf8" },
    secondary: { main: "#fbbf24" },
    teal: { main: "#2dd4bf" },
    date: { main: "#94b8b3" },
    background: { default: "#0f172a", paper: "#1e293b" },
    text: { primary: "#e2e8f0", secondary: "#94a3b8" },
  },
  colorblind: {
    mode: "dark" as const,
    primary: { main: "#56b4e9" },
    secondary: { main: "#e69f00" },
    teal: { main: "#2fbf97" },
    date: { main: "#9cc2b8" },
    background: { default: "#11161c", paper: "#1c232b" },
    text: { primary: "#f0f0f0", secondary: "#a7b0b8" },
  },
};

const DEFAULT_FONT_STACK =
  'var(--font-main), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const DYSLEXIC_FONT_STACK =
  'OpenDyslexic, Verdana, Tahoma, "Trebuchet MS", Arial, sans-serif';

export const TEXT_SCALES = [100, 125, 150, 175, 200];

export function createAppTheme(mode: ThemeMode, dyslexicFont = false) {
  return createTheme({
    palette: palettes[mode],
    typography: {
      fontFamily: dyslexicFont ? DYSLEXIC_FONT_STACK : DEFAULT_FONT_STACK,
    },
    components: dyslexicFont
      ? {
          MuiCssBaseline: {
            styleOverrides: {
              body: { letterSpacing: "0.02em", wordSpacing: "0.08em" },
            },
          },
        }
      : {},
  });
}

export const waveColorPool = wavePools.dark;

export const theme = createAppTheme("dark");
