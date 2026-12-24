"use client";
import { Box, Typography } from "@mui/material";
import { alignWithAboutSx } from "@/utils/sectionTitle";
import { education } from "@/data/education";
import TimelineItem from "@/utils/timelineItem";
import { blendWithWave } from "@/utils/waveHighlight";

export default function EducationSection() {
  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Typography
        variant="h6"
        component="h2"
        sx={{ fontWeight: 700, mb: 2, ...alignWithAboutSx }}
      >
        Education:
      </Typography>
      {education.map((entry, index) => (
        <TimelineItem key={index} isLast={index === education.length - 1}>
          {entry.collegeName !== "" && (
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "teal.main" }}
            >
              {entry.collegeName}
            </Typography>
          )}
          {entry.degreeTitle !== "" && (
            <Typography variant="body2" sx={{ color: "secondary.main" }}>
              {entry.degreeTitle}
              {entry.major !== "" && ", " + entry.major}
            </Typography>
          )}
          <Typography
            variant="caption"
            data-wave-highlight="true"
            sx={(theme) => ({
              color: blendWithWave(theme.palette.date.main),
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
          {entry.courses.length > 0 && (
            <Typography
              variant="body2"
              sx={(theme) => ({
                color: "text.primary",
                mt: 1,
                "& [data-wave-highlight]": {
                  color: blendWithWave(theme.palette.text.primary),
                },
              })}
            >
              <Box
                component="span"
                data-wave-highlight="true"
                sx={{ fontWeight: 700 }}
              >
                Courses:
              </Box>{" "}
              {entry.courses.map((course, courseIndex) => (
                <span key={course}>
                  {courseIndex > 0 && " · "}
                  <Box
                    component="span"
                    data-wave-highlight="true"
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    {course}
                  </Box>
                </span>
              ))}
            </Typography>
          )}
          {entry.clubs && (
            <Typography
              variant="body2"
              data-wave-highlight="true"
              sx={(theme) => ({
                color: blendWithWave(theme.palette.text.primary),
                mt: 0.5,
              })}
            >
              <Box component="span" sx={{ fontWeight: 700 }}>
                Clubs:
              </Box>{" "}
              {entry.clubs}
            </Typography>
          )}
        </TimelineItem>
      ))}
    </Box>
  );
}
