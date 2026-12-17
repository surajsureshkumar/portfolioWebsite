"use client";
import { Box, Chip, Typography } from "@mui/material";
import { education } from "@/data/education";
import TimelineItem from "@/utils/timelineItem";
import Reveal from "@/utils/reveal";
import { blendWithWave } from "@/utils/waveHighlight";

export default function EducationSection() {
  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Reveal>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Education:
        </Typography>
      </Reveal>
      {education.map((entry, index) => (
        <Reveal key={index}>
          <TimelineItem isLast={index === education.length - 1}>
            {entry.collegeName !== "" && (
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {entry.collegeName}
              </Typography>
            )}
            {entry.degreeTitle !== "" && (
              <Typography variant="body2" sx={{ color: "primary.main" }}>
                {entry.degreeTitle}
                {entry.major !== "" && ", " + entry.major}
              </Typography>
            )}
            {entry.courses.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 0.75,
                  mt: 1,
                  mb: 1,
                }}
              >
                {entry.courses.map((course) => (
                  <Chip
                    key={course}
                    label={course}
                    size="small"
                    color="secondary"
                    variant="outlined"
                  />
                ))}
              </Box>
            )}
            <Typography
              variant="caption"
              data-wave-highlight="true"
              sx={(theme) => ({
                color: blendWithWave(theme.palette.text.secondary),
                display: "block",
                mt: 0.5,
              })}
            >
              {[
                [entry.startDate, entry.endDate]
                  .filter((part) => part !== "")
                  .join(" to "),
                entry.location,
                entry.score ?? "",
              ]
                .filter((part) => part !== "")
                .join(" | ")}
            </Typography>
            {entry.clubs && (
              <Typography
                variant="body2"
                data-wave-highlight="true"
                sx={(theme) => ({
                  color: blendWithWave(theme.palette.text.secondary),
                  mt: 0.5,
                })}
              >
                Clubs: {entry.clubs}
              </Typography>
            )}
          </TimelineItem>
        </Reveal>
      ))}
    </Box>
  );
}
