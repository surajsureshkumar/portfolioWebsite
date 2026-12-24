"use client";
import React from "react";
import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import HexagonBackground from "@/components/background/HexagonBackground";
import { skipSplash } from "@/components/loading/LoadingScreen";
import FuzzyText from "@/utils/fuzzyText";
export default function NotFound() {
  React.useEffect(() => {
    skipSplash();
  }, []);
  return (
    <>
      <HexagonBackground />
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 3,
          px: 2,
          position: "relative",
          zIndex: 1,
        }}
      >
        <FuzzyText>404</FuzzyText>
        <Typography variant="h6" sx={{ color: "text.secondary" }}>
          This page does not exist.
        </Typography>
        <Button component={Link} href="/" variant="outlined" size="large">
          Back home
        </Button>
      </Box>
    </>
  );
}
