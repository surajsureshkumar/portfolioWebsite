"use client";
import React from "react";
import { Box } from "@mui/material";
// import CircularText from "./CircularText";
import PhotoBurst, { BURST_MILLISECONDS } from "./PhotoBurst";
// const RASPBERRY_PI_RED = "#c51a4a";
// const LOADING_TEXT = "POWERED BY RASPBERRY PI • ";
const HOLD_AFTER_BURST_MILLISECONDS = 1500;
const MINIMUM_VISIBLE_MILLISECONDS =
  BURST_MILLISECONDS + HOLD_AFTER_BURST_MILLISECONDS;
const FADE_OUT_MILLISECONDS = 500;
export const SPLASH_TOTAL_MILLISECONDS =
  MINIMUM_VISIBLE_MILLISECONDS + FADE_OUT_MILLISECONDS;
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
          zIndex: 2000,
          opacity: stage === "fading" ? 0 : 1,
          transition: "opacity " + FADE_OUT_MILLISECONDS + "ms ease",
          pointerEvents: stage === "fading" ? "none" : "auto",
        }}
      >
        {/* <CircularText text={LOADING_TEXT} color={RASPBERRY_PI_RED} /> */}
        <PhotoBurst />
      </Box>
    </>
  );
}
