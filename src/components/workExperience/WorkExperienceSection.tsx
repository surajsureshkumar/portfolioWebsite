"use client";
import { Box, Typography } from "@mui/material";
import { experience } from "@/data/experience";
import TimelineItem from "@/utils/timelineItem";

const CURRENT_STATUS = "Looking for new opportunities";

export default function WorkExperienceSection() {
  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Typography variant="h6" component="p" sx={{ fontWeight: 700, mb: 2 }}>
        Work experience:
      </Typography>
      <TimelineItem isLast={false}>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, color: "primary.main" }}
        >
          {CURRENT_STATUS}
        </Typography>
      </TimelineItem>
      {experience.map((job, index) => {
        const isLast = index === experience.length - 1;
        return (
          <TimelineItem key={index} isLast={isLast}>
            {job.companyName !== "" && (
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {job.companyName}
              </Typography>
            )}
            {job.designation !== "" && (
              <Typography variant="body2" sx={{ color: "primary.main" }}>
                {job.designation}
              </Typography>
            )}
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", display: "block", mt: 0.5 }}
            >
              {[
                [job.startDate, job.endDate]
                  .filter((part) => part !== "")
                  .join(" to "),
                job.companyLocation,
              ]
                .filter((part) => part !== "")
                .join(" | ")}
            </Typography>
          </TimelineItem>
        );
      })}
    </Box>
  );
}
