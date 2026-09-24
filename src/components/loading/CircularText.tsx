"use client";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// Text laid out around a circle that turns slowly. Each letter is its
// own layer filling the ring and rotated around the ring's center, so
// they all land on the top edge, evenly spaced.
//
// Decorative: the letters are split across elements, which a screen
// reader would spell out one by one, so the whole ring is hidden from
// them and whatever renders it carries the real label.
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
        // Visitors who ask their system for less motion get the ring
        // standing still.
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
