"use client";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";
const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;
export default function CircularText({
  text,
  color,
  size = 240,
  spinSeconds = 14,
}: {
  text: string;
  color: string;
  size?: number;
  spinSeconds?: number;
}) {
  const letters = Array.from(text);
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "relative",
        width: size,
        height: size,
        color,
        animation: spin + " " + spinSeconds + "s linear infinite",
        "@media (prefers-reduced-motion: reduce)": { animation: "none" },
      }}
    >
      {letters.map((letter, index) => (
        <Box
          key={index}
          component="span"
          sx={{
            position: "absolute",
            inset: 0,
            textAlign: "center",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 1,
            transform: "rotate(" + (360 / letters.length) * index + "deg)",
          }}
        >
          {letter}
        </Box>
      ))}
    </Box>
  );
}
