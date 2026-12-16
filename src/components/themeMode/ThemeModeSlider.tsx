"use client";
import React from "react";
import { Box, ButtonBase, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useThemeMode } from "@/app/providers";
import { SPLASH_TOTAL_MILLISECONDS } from "@/components/loading/LoadingScreen";
import { EyeIcon, MoonIcon, SunIcon } from "@/icons/uiIcons";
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
