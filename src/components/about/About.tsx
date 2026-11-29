"use client";
import { Box, Stack, Typography } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { blendWithWave } from "@/utils/waveHighlight";
import TechStack from "./TechStack";

export default function About() {
  const person = personalInformation;
  const fullName = (person.firstName + " " + person.lastName).trim();
  const points = [
    { label: "Who am I", value: person.whoAmI },
    { label: "What do I do", value: person.whatIDo },
    { label: "Tech stack", value: "" },
  ];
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
      <Box sx={{ maxWidth: 640, width: "100%" }}>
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
        <Stack spacing={3} sx={{ mt: 4, textAlign: "left" }}>
          {points.map((point) => (
            <Box key={point.label}>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="h6"
                  component="p"
                  sx={{ fontWeight: 700 }}
                >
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
