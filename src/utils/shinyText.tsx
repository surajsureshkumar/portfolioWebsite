"use client";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";
const shine = keyframes`
  from { background-position: 150% center; }
  to { background-position: -50% center; }
`;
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
