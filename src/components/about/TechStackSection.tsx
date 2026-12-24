"use client";
import { Box, Typography } from "@mui/material";
import { alignWithAboutSx } from "@/utils/sectionTitle";
import TechStack from "./TechStack";

export default function TechStackSection() {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
        <Typography
          variant="h6"
          component="h2"
          sx={{ fontWeight: 700, ...alignWithAboutSx }}
        >
          Tech Stack:
        </Typography>
      </Box>
      <TechStack />
    </Box>
  );
}
