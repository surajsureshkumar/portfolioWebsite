"use client";
import { Box, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { TECH_STACK } from "@/utils/techIcons";

const TILE = "clamp(34px, 4.6vw, 62px)";

export default function TechStack() {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "nowrap",
        gap: 1,
        mt: 1.5,
        mx: "auto",
        py: "6px",
        width: "max-content",
        maxWidth: "calc(100vw - 32px)",
        overflowX: "auto",
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }}
    >
      {TECH_STACK.map((tech) => (
        <Tooltip key={tech.name} title={tech.name} arrow>
          <Box
            aria-label={tech.name}
            role="img"
            sx={(theme) => ({
              width: TILE,
              height: TILE,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 3,
              bgcolor: alpha(theme.palette.text.primary, 0.06),
              border: "1px solid",
              borderColor: alpha(theme.palette.text.primary, 0.08),
              color:
                tech.color === "#000000"
                  ? theme.palette.text.primary
                  : tech.color,
              transition: "transform 160ms, background-color 160ms",
              "&:hover": {
                transform: "translateY(-2px)",
                bgcolor: alpha(theme.palette.text.primary, 0.12),
              },
              "@media (prefers-reduced-motion: reduce)": {
                transition: "none",
                "&:hover": { transform: "none" },
              },
            })}
          >
            <svg
              width="55%"
              height="55%"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={tech.path} />
            </svg>
          </Box>
        </Tooltip>
      ))}
    </Box>
  );
}
