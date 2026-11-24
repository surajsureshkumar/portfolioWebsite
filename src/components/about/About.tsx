"use client";
import { Box, Typography } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { blendWithWave } from "@/utils/waveHighlight";
export default function About() {
  const person = personalInformation;
  const fullName = (person.firstName + " " + person.lastName).trim();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        maxWidth: 640,
      }}
    >
      {fullName !== "" && (
        <Typography
          component="h1"
          sx={{
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            fontSize: "clamp(2.5rem, 9vw, 5rem)",
            color: "text.primary",
          }}
        >
          {fullName}
        </Typography>
      )}
      {person.physicalLocation !== "" && (
        <Typography
          variant="body2"
          data-wave-highlight="true"
          sx={(theme) => ({
            mt: 0.5,
            color: blendWithWave(theme.palette.text.secondary),
          })}
        >
          {person.physicalLocation}
        </Typography>
      )}
      {person.bio !== "" && (
        <Typography
          variant="body1"
          data-wave-highlight="true"
          sx={(theme) => ({
            mt: 2,
            color: blendWithWave(theme.palette.text.secondary),
          })}
        >
          {person.bio}
        </Typography>
      )}
    </Box>
  );
}
