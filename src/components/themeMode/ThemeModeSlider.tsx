"use client";
import React from "react";
import { Box, ButtonBase, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useThemeMode } from "@/app/providers";
import { SPLASH_TOTAL_MILLISECONDS } from "@/components/loading/LoadingScreen";
import { THEME_MODES, ThemeMode } from "@/theme";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

const SEGMENT = 34;
const HINT_VISIBLE_MILLISECONDS = 2_000;
const HINT_TEXT = "Change the website theme here to suit your eyesight";

const LABELS: Record<ThemeMode, string> = {
  light: "Light",
  dark: "Dark",
  colorblind: "Colourblind",
};

function SunIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
      <line x1="12" y1="1.5" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22.5" />
      <line x1="1.5" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="22.5" y2="12" />
      <line x1="4.2" y1="4.2" x2="6" y2="6" />
      <line x1="18" y1="18" x2="19.8" y2="19.8" />
      <line x1="4.2" y1="19.8" x2="6" y2="18" />
      <line x1="18" y1="6" x2="19.8" y2="4.2" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" />
      <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

const ICONS: Record<ThemeMode, React.ReactNode> = {
  light: <SunIcon />,
  dark: <MoonIcon />,
  colorblind: <EyeIcon />,
};

export default function ThemeModeSlider() {
  const { mode, setMode } = useThemeMode();
  const index = THEME_MODES.indexOf(mode);
  const [hintOpen, setHintOpen] = React.useState(false);

  React.useEffect(() => {
    const show = window.setTimeout(
      () => setHintOpen(true),
      SPLASH_TOTAL_MILLISECONDS,
    );
    const hide = window.setTimeout(
      () => setHintOpen(false),
      SPLASH_TOTAL_MILLISECONDS + HINT_VISIBLE_MILLISECONDS,
    );
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <Tooltip
      open={hintOpen}
      title={HINT_TEXT}
      arrow
      placement="left"
      disableHoverListener
      disableFocusListener
      disableTouchListener
      slotProps={{
        ...yellowTooltipSlotProps,
        tooltip: { ...yellowTooltipSlotProps.tooltip, className: "theme-hint" },
      }}
    >
      <Box
        role="radiogroup"
        aria-label="Colour mode"
        sx={(theme) => ({
          display: "inline-flex",
          p: "3px",
          borderRadius: 999,
          border: "2px solid",
          borderColor: theme.palette.text.primary,
          bgcolor: alpha(theme.palette.background.paper, 0.55),
          backdropFilter: "blur(12px) saturate(160%)",
          WebkitBackdropFilter: "blur(12px) saturate(160%)",
        })}
      >
        <Box sx={{ position: "relative", display: "flex" }}>
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: SEGMENT,
              height: SEGMENT,
              borderRadius: "50%",
              bgcolor: "text.primary",
              transform: "translateX(" + index * SEGMENT + "px)",
              transition: "transform 240ms cubic-bezier(0.4, 0, 0.2, 1)",
              "@media (prefers-reduced-motion: reduce)": {
                transition: "none",
              },
            }}
          />
          {THEME_MODES.map((option) => (
            <Tooltip key={option} title={LABELS[option]} arrow>
              <ButtonBase
                role="radio"
                aria-checked={mode === option}
                aria-label={LABELS[option]}
                onClick={() => setMode(option)}
                sx={{
                  position: "relative",
                  width: SEGMENT,
                  height: SEGMENT,
                  borderRadius: "50%",
                  color:
                    mode === option ? "background.paper" : "text.secondary",
                  transition: "color 240ms",
                }}
              >
                {ICONS[option]}
              </ButtonBase>
            </Tooltip>
          ))}
        </Box>
      </Box>
    </Tooltip>
  );
}
