"use client";
import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { blendWithWave } from "@/utils/waveHighlight";
import TechStack from "./TechStack";

const TIME_ZONE = "Asia/Kolkata";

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
  const points = [
    { label: "Who am I", value: person.whoAmI },
    { label: "What do I do", value: person.whatIDo },
    { label: "Tech stack", value: "" },
  ];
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
      )}
      <Box sx={{ maxWidth: 640, width: "100%" }}>
        {person.physicalLocation !== "" && (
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
        )}
        <Stack spacing={3} sx={{ mt: 4, textAlign: "left" }}>
          {points.map((point) => (
            <Box key={point.label}>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h6" component="p" sx={{ fontWeight: 700 }}>
                  {point.label}:
                </Typography>
                {point.value !== "" && (
                  <Typography
                    variant="body1"
                    data-wave-highlight="true"
                    sx={(theme) => ({
                      mt: 0.5,
                      color: blendWithWave(theme.palette.text.secondary),
                    })}
                  >
                    {point.value}
                  </Typography>
                )}
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>
      <TechStack />
    </Box>
  );
}
