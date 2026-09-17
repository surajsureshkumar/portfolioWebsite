"use client";
import { createTheme } from "@mui/material/styles";

// Every color used on the site lives here. To recolor the site
// later, change these values and nothing else.

// The hexagon background cycles through these. Each wave sweep
// carries the next color and repaints the whole grid with it as it
// passes. The grid starts on the last color in the list, so the site
// loads blue and the first sweep paints it violet. Add, remove, or
// reorder freely.
export const waveColorPool: string[] = [
  "#a78bfa", // violet
  "#f472b6", // pink
  "#fbbf24", // amber
  "#34d399", // green
  "#fb7185", // coral
  "#38bdf8", // sky blue
];

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      // Buttons, links, and highlights.
      main: "#38bdf8",
    },
    secondary: {
      // Chips and small accents.
      main: "#fbbf24",
    },
    background: {
      // Page background and modal surface.
      default: "#0f172a",
      paper: "#1e293b",
    },
    text: {
      primary: "#e2e8f0",
      secondary: "#94a3b8",
    },
  },
  typography: {
    // System fonts so nothing has to load from the network.
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
});
