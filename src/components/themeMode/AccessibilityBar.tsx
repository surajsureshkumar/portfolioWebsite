"use client";
import { Box } from "@mui/material";
import ThemeModeSlider from "./ThemeModeSlider";
import TypographyControls from "./TypographyControls";

export default function AccessibilityBar() {
  return (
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
      <ThemeModeSlider />
      <TypographyControls />
    </Box>
  );
}
