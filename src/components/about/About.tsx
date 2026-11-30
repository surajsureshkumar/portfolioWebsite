"use client";
import React from "react";
import { Box, Typography } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { blendWithWave } from "@/utils/waveHighlight";
import Reveal from "@/utils/reveal";

const TIME_ZONE = "Asia/Kolkata";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod " +
  "tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim " +
  "veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea " +
  "commodo consequat. Duis aute irure dolor in reprehenderit in voluptate " +
  "velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint " +
  "occaecat cupidatat non proident, sunt in culpa qui officia deserunt " +
  "mollit anim id est laborum.";

const formatLocalTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: TIME_ZONE,
  }).format(new Date());

function LocationPin() {
  return (
    <Box
      component="svg"
      sx={{ color: "error.main" }}
      width="1.1em"
      height="1.1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="2.6" />
    </Box>
  );
}

export default function About() {
  const person = personalInformation;
  const fullName = (person.firstName + " " + person.lastName).trim();
  const [localTime, setLocalTime] = React.useState("");

  React.useEffect(() => {
    setLocalTime(formatLocalTime());
    const timer = window.setInterval(
      () => setLocalTime(formatLocalTime()),
      20_000
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
      }}
    >
      {fullName !== "" && (
        <Reveal>
        <Typography
          component="h1"
          sx={{
            fontWeight: 800,
            lineHeight: 1.35,
            letterSpacing: "-0.03em",
            fontSize: "min(9.5vw, 8rem)",
            whiteSpace: "nowrap",
            color: "text.primary",
            mt: 8,
          }}
        >
          {fullName}
        </Typography>
        </Reveal>
      )}
      <Box sx={{ maxWidth: 640, width: "100%" }}>
        {person.physicalLocation !== "" && (
          <Reveal>
          <Typography
            variant="body2"
            data-wave-highlight="true"
            sx={(theme) => ({
              mt: 1,
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: blendWithWave(theme.palette.text.secondary),
            })}
          >
            <LocationPin />
            {person.physicalLocation}
            {localTime !== "" && " · " + localTime}
          </Typography>
          </Reveal>
        )}
        <Reveal>
          <Typography
            variant="h6"
            component="p"
            sx={{ fontWeight: 700, mt: 4, textAlign: "left" }}
          >
            About me:
          </Typography>
        </Reveal>
        <Reveal>
        <Typography
          variant="body1"
          data-wave-highlight="true"
          sx={(theme) => ({
            mt: 1,
            textAlign: "left",
            fontSize: "1.1rem",
            lineHeight: 1.9,
            wordSpacing: "0.18em",
            color: blendWithWave(theme.palette.text.secondary),
          })}
        >
          {LOREM}
        </Typography>
        </Reveal>
      </Box>
    </Box>
  );
}
