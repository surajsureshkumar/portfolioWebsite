"use client";
import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import HexagonBackground from "@/components/background/HexagonBackground";
import FuzzyText from "@/utils/fuzzyText";

// Shown by Next.js for any address that does not match a page. This
// only ever renders while the site itself is running: a Pi that is off
// or an app that has crashed never gets far enough to serve it.
export default function NotFound() {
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
        {/* next/link navigates without reloading the document, so the
            layout stays mounted and the loading screen does not play
            again on the way home. */}
        <Button component={Link} href="/" variant="outlined" size="large">
          Back home
        </Button>
      </Box>
    </>
  );
}
