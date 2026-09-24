"use client";
import React from "react";
import { Box, Button, Typography } from "@mui/material";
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
          <Box>
            {experience.map((job, index) => {
              const isLast = index === experience.length - 1;
              return (
                <Box key={index} sx={{ display: "flex", gap: 2 }}>
                  {/* The rail: a marker for this job, then the line
                      running down to the next one. The line grows to
                      fill whatever height the entry beside it takes. */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flexShrink: 0,
                      width: 14,
                    }}
                  >
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        bgcolor: "primary.main",
                        // Centers the dot on the first line of text.
                        mt: "8px",
                      }}
                    />
                    {!isLast && (
                      <Box
                        sx={{
                          flexGrow: 1,
                          width: "2px",
                          my: 0.75,
                          bgcolor: "divider",
                        }}
                      />
                    )}
                  </Box>
                  <Box sx={{ minWidth: 0, pb: isLast ? 0 : 3.5 }}>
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
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}
      </Modal>
    </>
  );
}
