"use client";
import React from "react";
import { Box, Button, Link, Stack, Tooltip, Typography } from "@mui/material";
import { certifications } from "@/data/certifications";
import { isSafeHttpsUrl } from "@/utils/links";
import { blendWithWave } from "@/utils/waveHighlight";
import Modal from "@/utils/modal";
import RedirectIcon from "@/utils/redirectIcon";
import ShinyText from "@/utils/shinyText";

export default function Certifications() {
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
        <ShinyText text="Certifications" />
      </Button>
      <Modal open={open} onClose={handleClose} title="Certifications">
        {certifications.length === 0 ? (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Nothing here yet. Check back soon.
          </Typography>
        ) : (
          <Stack spacing={3}>
            {certifications.map((certification, index) => (
              <Box key={index}>
                {/* The name itself links to the issuer's page when a
                    valid URL exists; otherwise it is plain text. */}
                {certification.name !== "" &&
                  (isSafeHttpsUrl(certification.credentialUrl) ? (
                    <Tooltip
                      title="Opens the certification page in a new tab"
                      arrow
                    >
                      <Link
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.75,
                          color: "text.primary",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        <Typography
                          variant="subtitle1"
                          component="span"
                          sx={{ fontWeight: 600 }}
                        >
                          {certification.name}
                        </Typography>
                        <Box
                          component="span"
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            color: "primary.main",
                          }}
                        >
                          <RedirectIcon />
                        </Box>
                      </Link>
                    </Tooltip>
                  ) : (
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {certification.name}
                    </Typography>
                  ))}
                {certification.credentialId !== "" && (
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", mt: 0.5 }}
                  >
                    ID: {certification.credentialId}
                  </Typography>
                )}
                {certification.issueDate !== "" && (
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", display: "block", mt: 0.5 }}
                  >
                    Issued {certification.issueDate}
                  </Typography>
                )}
              </Box>
            ))}
          </Stack>
        )}
      </Modal>
    </>
  );
}
