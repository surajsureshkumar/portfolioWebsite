"use client";
import React from "react";
import { Box, Collapse, Typography } from "@mui/material";
import { experience } from "@/data/experience";
import TimelineItem from "@/utils/timelineItem";
import Reveal from "@/utils/reveal";
import { blendWithWave } from "@/utils/waveHighlight";

function Chevron({ open }: { open: boolean }) {
  return (
    <Box
      component="svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      sx={{
        transform: open ? "rotate(90deg)" : "rotate(0deg)",
        transition: "transform 160ms",
        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
      }}
    >
      <path d="m9 18 6-6-6-6" />
    </Box>
  );
}

export default function WorkExperienceSection() {
  const [openJobs, setOpenJobs] = React.useState<number[]>([]);

  const toggle = (index: number) => {
    setOpenJobs((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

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
        const isOpen = openJobs.includes(index);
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
              <>
                <Box
                  component="button"
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  data-testid={"duties-toggle-" + index}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 1.5,
                    p: 0,
                    border: 0,
                    bgcolor: "transparent",
                    color: "primary.main",
                    font: "inherit",
                    fontSize: "0.9375rem",
                    cursor: "pointer",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  <Chevron open={isOpen} />
                  Show work and responsibilities
                </Box>
                <Collapse in={isOpen} unmountOnExit>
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
                </Collapse>
              </>
            )}
          </TimelineItem>
          </Reveal>
        );
      })}
    </Box>
  );
}
