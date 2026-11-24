"use client";
import React from "react";
import { Box, Button } from "@mui/material";
import { blendWithWave } from "@/utils/waveHighlight";
import PixelCanvas from "@/utils/pixelCanvas";
import ShinyText from "@/utils/shinyText";

// The buttons on the home page that open each modal. They wear the
// background wave's color, their label shines, and they fill with
// pixels while hovered or focused by keyboard.
export default function TabButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  const [active, setActive] = React.useState(false);

  return (
    <Button
      variant="outlined"
      size="large"
      onClick={onClick}
      data-wave-highlight="true"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) {
          setActive(true);
        }
      }}
      onBlur={() => setActive(false)}
      sx={(theme) => ({
        position: "relative",
        // Keeps the square canvas inside the rounded corners.
        overflow: "hidden",
        color: blendWithWave(theme.palette.primary.main),
        borderColor: blendWithWave(theme.palette.primary.main),
      })}
    >
      <PixelCanvas active={active} />
      {/* Its own stacking position keeps the label above the pixels. */}
      <Box component="span" sx={{ position: "relative" }}>
        <ShinyText text={label} />
      </Box>
    </Button>
  );
}
