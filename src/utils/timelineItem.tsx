"use client";
import { Box } from "@mui/material";
import { alpha } from "@mui/material/styles";

// One row of a vertical timeline: a marker on the left rail with the
// line running down to the next entry, and the entry's own content
// beside it. Pass isLast on the final entry so the line stops there.
export default function TimelineItem({
  isLast,
  children,
}: {
  isLast: boolean;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      {/* The line grows to fill whatever height the content beside
          it takes. */}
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
            // Centers the dot on the first line of text.
            mt: "10px",
            // Two shadows make the ring: the first is a gap in the
            // modal's own color, the second is the circle drawn
            // around it.
            boxShadow:
              "0 0 0 3px " +
              theme.palette.background.paper +
              ", 0 0 0 4px " +
              alpha(theme.palette.primary.main, 0.45),
          })}
        />
        {!isLast && (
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
