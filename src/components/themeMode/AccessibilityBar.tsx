"use client";
import React from "react";
import { Box, Tooltip } from "@mui/material";
import { useThemeMode } from "@/app/providers";
import { getSplashMilliseconds } from "@/components/loading/LoadingScreen";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";
import ThemeModeSlider from "./ThemeModeSlider";
import TypographyControls from "./TypographyControls";

const HINT_VISIBLE_MILLISECONDS = 3_500;
const PHONE_HINT_TEXT = "Adjust theme and text to suit your eyesight";
const PHONE_HINT_TEXT_DYSLEXIC = "Adjust theme and text here";

export default function AccessibilityBar() {
  const { dyslexicFont } = useThemeMode();
  const [hintOpen, setHintOpen] = React.useState(false);

  React.useEffect(() => {
    const delay = getSplashMilliseconds();
    const show = window.setTimeout(() => setHintOpen(true), delay);
    const hide = window.setTimeout(
      () => setHintOpen(false),
      delay + HINT_VISIBLE_MILLISECONDS
    );
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <Tooltip
      open={hintOpen}
      title={dyslexicFont ? PHONE_HINT_TEXT_DYSLEXIC : PHONE_HINT_TEXT}
      describeChild
      arrow
      placement="bottom-end"
      disableHoverListener
      disableFocusListener
      disableTouchListener
      slotProps={{
        tooltip: {
          sx: {
            ...yellowTooltipSlotProps.tooltip.sx,
            maxWidth: "none",
            whiteSpace: "nowrap",
            fontSize: 12,
            lineHeight: "16px",
            py: "2px",
          },
        },
        arrow: { sx: { ...yellowTooltipSlotProps.arrow.sx, fontSize: 8 } },
        popper: {
          ...yellowTooltipSlotProps.popper,
          sx: { display: { sm: "none" } },
          modifiers: [{ name: "offset", options: { offset: [0, -8] } }],
        },
      }}
    >
      <Box
        sx={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 1200,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 1.5,
          maxWidth: "calc(100vw - 32px)",
        }}
      >
        <ThemeModeSlider hintOpen={hintOpen} />
        <TypographyControls hintOpen={hintOpen} />
      </Box>
    </Tooltip>
  );
}
