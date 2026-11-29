"use client";
import React from "react";
import { Box, Button, IconButton, Tooltip, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import Modal from "@/utils/modal";

const RESUME_URL = "/Suraj%20Sureshkumar%20Resume.pdf?v=1";
const VIEWER_URL = RESUME_URL + "#toolbar=0&navpanes=0&statusbar=0&view=FitH";
const PAGE_RATIO = "0.7727";
const PAGE_HEIGHT = "62vh";
const PAGE_HEIGHT_WIDE = "calc(96vh - 116px)";
const RESUME_NAME = "Suraj Sureshkumar Resume.pdf";
const RESUME_UPDATED = "Updated Nov 2026";

function DownloadIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export default function ResumeCard() {
  const [open, setOpen] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);

  const close = () => {
    setOpen(false);
    setExpanded(false);
  };

  return (
    <>
      <Box sx={{ width: "min(100%, 380px)" }}>
        <Box
          sx={(theme) => ({
            width: 120,
            height: 16,
            bgcolor: theme.palette.primary.main,
            borderRadius: "12px 12px 0 0",
          })}
        />
        <Box
          component="button"
          type="button"
          onClick={() => setOpen(true)}
          aria-label={"View " + RESUME_NAME}
          data-testid="resume-card"
          sx={(theme) => ({
            position: "relative",
            display: "block",
            width: "100%",
            textAlign: "left",
            p: 2,
            pb: 5,
            border: "1px solid",
            borderColor: alpha(theme.palette.common.white, 0.35),
            borderRadius: "0 16px 16px 16px",
            bgcolor: theme.palette.primary.main,
            boxShadow: "0 10px 28px " + alpha(theme.palette.common.black, 0.4),
            cursor: "pointer",
            font: "inherit",
            transition: "transform 160ms",
            "&:hover": { transform: "translateY(-2px)" },
            "@media (prefers-reduced-motion: reduce)": {
              transition: "none",
              "&:hover": { transform: "none" },
            },
          })}
        >
          <Box
            sx={(theme) => ({
              px: 2,
              py: 1.5,
              borderRadius: 2,
              bgcolor: theme.palette.common.white,
              boxShadow: "0 8px 20px " + alpha(theme.palette.common.black, 0.35),
              transform: "rotate(-1.2deg)",
            })}
          >
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 700, color: "#0f172a" }}
            >
              {RESUME_NAME}
            </Typography>
            <Typography variant="caption" sx={{ color: "#475569" }}>
              {RESUME_UPDATED}
            </Typography>
          </Box>
          <Box
            component="span"
            sx={{ position: "absolute", right: 12, bottom: 8 }}
          >
            <Tooltip title="Download my resume" arrow placement="top">
              <IconButton
                size="small"
                component="a"
                href={RESUME_URL}
                download
                aria-label="Download resume"
                data-testid="resume-download"
                onClick={(event) => event.stopPropagation()}
                sx={{
                  color: "common.white",
                  "&:hover": { bgcolor: "rgba(255, 255, 255, 0.18)" },
                }}
              >
                <DownloadIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>
      <Modal open={open} onClose={close} title="Resume" wide={expanded}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 1,
            mb: 1,
          }}
        >
          <Button
            size="small"
            variant="outlined"
            onClick={() => setExpanded(!expanded)}
            data-testid="resume-expand"
          >
            {expanded ? "Shrink" : "Fit to screen"}
          </Button>
          <Button
            size="small"
            variant="outlined"
            component="a"
            href={RESUME_URL}
            download
            data-testid="resume-download-modal"
            startIcon={<DownloadIcon />}
          >
            Download
          </Button>
        </Box>
        <Box
          component="iframe"
          src={VIEWER_URL}
          title="Resume"
          sx={{
            display: "block",
            mx: "auto",
            height: expanded ? PAGE_HEIGHT_WIDE : PAGE_HEIGHT,
            width: expanded
              ? "calc(" + PAGE_HEIGHT_WIDE + " * " + PAGE_RATIO + ")"
              : "calc(" + PAGE_HEIGHT + " * " + PAGE_RATIO + ")",
            maxWidth: "100%",
            border: 0,
            borderRadius: 1,
            bgcolor: "common.white",
          }}
        />
      </Modal>
    </>
  );
}
