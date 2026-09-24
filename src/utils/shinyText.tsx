"use client";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";

const shine = keyframes`
  from { background-position: 150% center; }
  to { background-position: -50% center; }
`;

// Text painted with a gradient that slides across it, so a band of
// light appears to sweep over the letters.
//
// The base color defaults to currentColor, which means the text keeps
// whatever color it inherits: on the home page buttons that is the
// wave blended color, so the shine rides on top of the wave instead of
// replacing it.
export default function ShinyText({
  text,
  color = "currentColor",
  shineColor = "#ffffff",
  speedSeconds = 5,
  spreadDegrees = 120,
}: {
  text: string;
  color?: string;
  shineColor?: string;
  speedSeconds?: number;
  spreadDegrees?: number;
}) {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        // backgroundClip keeps the gradient inside the letter shapes,
        // and a transparent fill lets it show through.
        backgroundImage:
          "linear-gradient(" +
          spreadDegrees +
          "deg, " +
          color +
          " 0%, " +
          color +
          " 35%, " +
          shineColor +
          " 50%, " +
          color +
          " 65%, " +
          color +
          " 100%)",
        backgroundSize: "200% auto",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        animation: shine + " " + speedSeconds + "s linear infinite",
        // Visitors who ask their system for less motion get the plain
        // text with no sweep.
        "@media (prefers-reduced-motion: reduce)": {
          animation: "none",
          backgroundImage: "none",
          WebkitTextFillColor: color,
        },
      }}
    >
      {text}
    </Box>
  );
}
