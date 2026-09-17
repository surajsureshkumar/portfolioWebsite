"use client";
import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { experience } from "@/data/experience";
import { blendWithWave } from "@/utils/waveHighlight";
import Modal from "@/utils/modal";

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
        Work Experience
      </Button>
      <Modal open={open} onClose={handleClose} title="Work Experience">
        {experience.length === 0 ? (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Nothing here yet. Check back soon.
          </Typography>
        ) : (
          <Stack spacing={3}>
            {experience.map((job, index) => (
              <Box key={index}>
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
                {job.duties.length > 0 && (
                  <Box component="ul" sx={{ pl: 3, mt: 1, mb: 0 }}>
                    {job.duties
                      .filter((duty) => duty.trim() !== "")
                      .map((duty, dutyIndex) => (
                        <Typography
                          key={dutyIndex}
                          component="li"
                          variant="body2"
                          sx={{ color: "text.secondary", mb: 0.5 }}
                        >
                          {duty}
                        </Typography>
                      ))}
                  </Box>
                )}
              </Box>
            ))}
          </Stack>
        )}
      </Modal>
    </>
  );
}
