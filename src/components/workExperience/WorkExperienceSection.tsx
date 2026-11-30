"use client";
import { Box, Typography } from "@mui/material";
import { experience } from "@/data/experience";
import TimelineItem from "@/utils/timelineItem";
import Reveal from "@/utils/reveal";
import { blendWithWave } from "@/utils/waveHighlight";

export default function WorkExperienceSection() {
  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Reveal>
        <Typography variant="h6" component="p" sx={{ fontWeight: 700, mb: 2 }}>
          Work experience:
        </Typography>
      </Reveal>
      {experience.map((job, index) => {
        const isLast = index === experience.length - 1;
        const duties = job.duties.filter((duty) => duty.trim() !== "");
        return (
          <Reveal key={index}>
          <TimelineItem isLast={isLast}>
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
              data-wave-highlight="true"
              sx={(theme) => ({
                color: blendWithWave(theme.palette.text.secondary),
                display: "block",
                mt: 0.5,
              })}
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
            {duties.length > 0 && (
                <Box component="ul" sx={{ pl: 3, mt: 1.5, mb: 0 }}>
                  {duties.map((duty, dutyIndex) => (
                    <Typography
                      key={dutyIndex}
                      component="li"
                      variant="body2"
                      data-wave-highlight="true"
                      sx={(theme) => ({
                        color: blendWithWave(theme.palette.text.secondary),
                        mb: 1,
                        fontSize: "0.9375rem",
                        lineHeight: 1.7,
                      })}
                    >
                      {duty}
                    </Typography>
                  ))}
                </Box>
            )}
          </TimelineItem>
          </Reveal>
        );
      })}
    </Box>
  );
}
