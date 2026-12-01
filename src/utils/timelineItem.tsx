"use client";
import { Box } from "@mui/material";
import { alpha } from "@mui/material/styles";
export default function TimelineItem({
  isLast,
  children,
  showLine = true,
}: {
  isLast: boolean;
  children: React.ReactNode;
  showLine?: boolean;
}) {
  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flexShrink: 0,
          width: 16,
        }}
      >
        <Box
          sx={(theme) => ({
            width: 8,
            height: 8,
            borderRadius: "50%",
            bgcolor: "primary.main",
            mt: "10px",
            boxShadow:
              "0 0 0 3px " +
              theme.palette.background.paper +
              ", 0 0 0 4px " +
              alpha(theme.palette.primary.main, 0.45),
          })}
        />
        {showLine && !isLast && (
          <Box
            sx={{
              flexGrow: 1,
              width: "2px",
              my: 0.75,
              bgcolor: "divider",
            }}
          />
        )}
      </Box>
      <Box sx={{ flexGrow: 1, minWidth: 0, pb: isLast ? 0 : 3.5 }}>
        {children}
      </Box>
    </Box>
  );
}
