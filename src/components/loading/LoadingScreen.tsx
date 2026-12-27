"use client";
import React from "react";
import { Box } from "@mui/material";
// import CircularText from "./CircularText";
import PhotoBurst, { BURST_MILLISECONDS } from "./PhotoBurst";
// const RASPBERRY_PI_RED = "#c51a4a";
// const LOADING_TEXT = "POWERED BY RASPBERRY PI • ";
const BACKGROUND_IMAGE =
  "https://res.cloudinary.com/dqo5uhp4u/image/upload/f_auto,q_auto,w_1920/v1796467228/WhatsApp_Image_2026-12-05_at_4.09.35_PM_1.jpg";
const HOLD_AFTER_BURST_MILLISECONDS = 1500;
const MINIMUM_VISIBLE_MILLISECONDS =
  BURST_MILLISECONDS + HOLD_AFTER_BURST_MILLISECONDS;
const FADE_STEP_MILLISECONDS = 300;
const FADE_OUT_MILLISECONDS = FADE_STEP_MILLISECONDS * 2;
let splashSkipped = false;
export function skipSplash() {
  splashSkipped = true;
}
export function getSplashMilliseconds() {
  return splashSkipped
    ? 0
    : MINIMUM_VISIBLE_MILLISECONDS + FADE_OUT_MILLISECONDS;
}
export default function LoadingScreen() {
  const [stage, setStage] = React.useState<"visible" | "fading" | "done">(() =>
    splashSkipped ? "done" : "visible"
  );
  React.useEffect(() => {
    if (splashSkipped) {
      return;
    }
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
        <style>
          {
            "#loading-screen { display: none; } html { overflow: auto !important; }"
          }
        </style>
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
          transition:
            "opacity " +
            FADE_STEP_MILLISECONDS +
            "ms ease " +
            FADE_STEP_MILLISECONDS +
            "ms",
          pointerEvents: stage === "fading" ? "none" : "auto",
        }}
      >
        {/* <CircularText text={LOADING_TEXT} color={RASPBERRY_PI_RED} /> */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(" + BACKGROUND_IMAGE + ")",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: stage === "fading" ? 0 : 1,
            transition: "opacity " + FADE_STEP_MILLISECONDS + "ms ease",
          }}
        >
          <PhotoBurst />
        </Box>
      </Box>
    </>
  );
}
