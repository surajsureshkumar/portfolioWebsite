"use client";
import React from "react";
import {
  Box,
  Button,
  Chip,
  Link,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { projects } from "@/data/projects";
import { isSafeHttpsUrl } from "@/utils/links";
import { blendWithWave } from "@/utils/waveHighlight";
import Modal from "@/utils/modal";

// A small "opens elsewhere" arrow, drawn inline so no icon package is
// needed. It inherits its color from the surrounding text.
function RedirectIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function Projects() {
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
        Projects
      </Button>
      <Modal open={open} onClose={handleClose} title="Projects">
        {projects.length === 0 ? (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Nothing here yet. Check back soon.
          </Typography>
        ) : (
          <Stack spacing={3}>
            {projects.map((project, index) => (
              <Box key={index}>
                {/* The title itself links to the code when a valid
                    GitHub URL exists; otherwise it is plain text. */}
                {project.title !== "" &&
                  (isSafeHttpsUrl(project.githubUrl) ? (
                    <Tooltip
                      title="View this project's code on GitHub (opens in a new tab)"
                      arrow
                    >
                      <Link
                        href={project.githubUrl}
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
                          {project.title}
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
                      {project.title}
                    </Typography>
                  ))}
                {project.description !== "" && (
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", mt: 0.5 }}
                  >
                    {project.description}
                  </Typography>
                )}
                {project.techStack.length > 0 && (
                  // Plain flexbox with gap keeps every wrapped row
                  // left aligned and evenly spaced. Stack spacing
                  // uses margins, which misalign wrapped rows.
                  <Box
                    sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1.5 }}
                  >
                    {project.techStack.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        color="secondary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                )}
                {isSafeHttpsUrl(project.liveUrl) && (
                  <Stack direction="row" spacing={2} sx={{ mt: 1.5 }}>
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="body2"
                    >
                      Live Demo
                    </Link>
                  </Stack>
                )}
              </Box>
            ))}
          </Stack>
        )}
      </Modal>
    </>
  );
}
