"use client";
import React from "react";
import { Box } from "@mui/material";
import CircularText from "./CircularText";

// The raspberry red of the Raspberry Pi logo. Only the color is
// borrowed: the logo itself is not used anywhere on the site.
const RASPBERRY_PI_RED = "#c51a4a";

// The trailing separator keeps the phrase reading continuously as the
// ring turns.
const LOADING_TEXT = "POWERED BY RASPBERRY PI • ";

// How long the loading screen stays fully visible after the page
// mounts, and how long the fade out takes. Tune these two numbers
// to taste.
const MINIMUM_VISIBLE_MILLISECONDS = 5000;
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
        <CircularText text={LOADING_TEXT} color={RASPBERRY_PI_RED} />
      </Box>
    </>
  );
}
