"use client";
import { Box, Typography } from "@mui/material";
import ResumeCard from "./ResumeCard";

export default function ResumeSection() {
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
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Resume:
        </Typography>
      </Box>
      <ResumeCard />
    </Box>
  );
}
