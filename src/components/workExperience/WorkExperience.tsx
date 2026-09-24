"use client";
import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { experience } from "@/data/experience";
import { blendWithWave } from "@/utils/waveHighlight";
import Modal from "@/utils/modal";
import TimelineItem from "@/utils/timelineItem";
import ShinyText from "@/utils/shinyText";

export default function WorkExperience() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button
        variant="outlined"
        size="large"
        onClick={handleOpen}
        data-wave-highlight="true"
        sx={(theme) => ({
          color: blendWithWave(theme.palette.primary.main),
          borderColor: blendWithWave(theme.palette.primary.main),
        })}
      >
        <ShinyText text="Work Experience" />
      </Button>
      <Modal open={open} onClose={handleClose} title="Work Experience">
        {experience.length === 0 ? (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Nothing here yet. Check back soon.
          </Typography>
        ) : (
          <Box>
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
        )}
      </Modal>
    </>
  );
}
