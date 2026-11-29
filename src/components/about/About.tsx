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
        width: "100%",
      }}
    >
      {fullName !== "" && (
        <Typography
          component="h1"
          sx={{
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            fontSize: "min(9.5vw, 8rem)",
            whiteSpace: "nowrap",
            color: "text.primary",
          }}
        >
          {fullName}
        </Typography>
      )}
      <Box sx={{ maxWidth: 640 }}>
        {person.physicalLocation !== "" && (
          <Typography
            variant="body2"
            data-wave-highlight="true"
            sx={(theme) => ({
              mt: 1,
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
    </Box>
  );
}
