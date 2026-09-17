"use client";
import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

// Paste the Raspberry Pi logo link here later (a /public path or an
// https URL). While it is empty, a dashed placeholder box marks where
// the logo will appear.
const RASPBERRY_PI_LOGO_URL = "";

// How long the loading screen stays fully visible after the page
// mounts, and how long the fade out takes. Tune these two numbers
// to taste.
const MINIMUM_VISIBLE_MILLISECONDS = 1200;
const FADE_OUT_MILLISECONDS = 500;

// Full screen overlay shown while the site loads.
//
// How it stays hydration safe: the server and the browser both render
// it in the "visible" stage, so the first client render matches the
// server HTML exactly. Only after the page has mounted (inside
// useEffect, which never runs on the server) do timers move it to
// "fading" and then "done", where it unmounts.
//
// Stages: "visible" -> "fading" (opacity transition) -> "done" (gone).
export default function LoadingScreen() {
  const [stage, setStage] = React.useState<"visible" | "fading" | "done">(
    "visible"
  );

  React.useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setStage("fading");
    }, MINIMUM_VISIBLE_MILLISECONDS);
    return () => {
      window.clearTimeout(fadeTimer);
    };
  }, []);

  React.useEffect(() => {
    if (stage !== "fading") {
      return;
    }
    const doneTimer = window.setTimeout(() => {
      setStage("done");
    }, FADE_OUT_MILLISECONDS);
    return () => {
      window.clearTimeout(doneTimer);
    };
  }, [stage]);

  if (stage === "done") {
    return null;
  }

  return (
    <>
      {/* Edge case: with JavaScript disabled the timers never run, so
          this overlay would cover the site forever. This CSS hides it
          for those visitors. */}
      <noscript>
        <style>{"#loading-screen { display: none; }"}</style>
      </noscript>
      <Box
        id="loading-screen"
        role="status"
        aria-label="Loading"
        sx={{
          position: "fixed",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          bgcolor: "background.default",
          // Above MUI modals (1300) so nothing peeks through.
          zIndex: 2000,
          opacity: stage === "fading" ? 0 : 1,
          transition: "opacity " + FADE_OUT_MILLISECONDS + "ms ease",
          pointerEvents: stage === "fading" ? "none" : "auto",
        }}
      >
        {RASPBERRY_PI_LOGO_URL !== "" ? (
          <Box
            component="img"
            src={RASPBERRY_PI_LOGO_URL}
            alt="Raspberry Pi logo"
            sx={{ width: 72, height: 72, objectFit: "contain" }}
          />
        ) : (
          <Box
            aria-hidden="true"
            sx={{
              width: 72,
              height: 72,
              border: "2px dashed",
              borderColor: "text.secondary",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Logo
            </Typography>
          </Box>
        )}
        <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 1 }}>
          Powered by Raspberry Pi
        </Typography>
        <CircularProgress color="primary" size={36} />
      </Box>
    </>
  );
}
