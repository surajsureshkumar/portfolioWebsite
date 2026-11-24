"use client";
import React from "react";
import { Box, Button } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { blendWithWave } from "@/utils/waveHighlight";
import PixelCanvas from "@/utils/pixelCanvas";
import ShinyText from "@/utils/shinyText";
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
        overflow: "hidden",
        color: blendWithWave(theme.palette.primary.main),
        borderColor: blendWithWave(theme.palette.primary.main),
        bgcolor: alpha(theme.palette.background.paper, 0.4),
        backdropFilter: "blur(12px) saturate(160%)",
        WebkitBackdropFilter: "blur(12px) saturate(160%)",
        borderRadius: 2,
        boxShadow: "0 8px 24px " + alpha(theme.palette.common.black, 0.35),
        "&:hover": {
          bgcolor: alpha(theme.palette.background.paper, 0.6),
          borderColor: blendWithWave(theme.palette.primary.main),
        },
      })}
    >
      <PixelCanvas active={active} />
      <Box component="span" sx={{ position: "relative" }}>
        <ShinyText text={label} />
      </Box>
    </Button>
  );
}
