"use client";
import React from "react";
import {
  Box,
  ButtonBase,
  IconButton,
  Modal,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha, Theme } from "@mui/material/styles";
import { useThemeMode } from "@/app/providers";

const RESUME_URL = "/Suraj%20Sureshkumar%20Resume.pdf?v=1";
const DYSLEXIC_RESUME_URL = "/Suraj%20Sureshkumar%20Resume%20Dyslexic.pdf?v=1";
const VIEWER_PARAMS = "#toolbar=0&navpanes=0&statusbar=0&view=FitH";
const PAGE_RATIO = "0.7727";
const BASE_PAGE_WIDTH = "max(41.75vw, min(92vw, 640px))";
const VIEWER_INSET = 8;
const VIEWER_EXTRA_HEIGHT = 16;
const PAGE_TRIM = 4;
const ZOOM_STEPS = [50, 75, 100, 125, 150, 175, 200];
const DEFAULT_ZOOM = 100;
const TOP_BAR_HEIGHT = 56;
const TOOLBAR_TOP = 64;
const TOOLBAR_HEIGHT = 44;
const RESUME_NAME = "Suraj Sureshkumar Resume.pdf";

function Icon({ children }: { children: React.ReactNode }) {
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
      {children}
    </svg>
  );
}

function DownloadIcon() {
  return (
    <Icon>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </Icon>
  );
}

function CloseIcon() {
  return (
    <Icon>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </Icon>
  );
}

function MinusIcon() {
  return (
    <Icon>
      <path d="M5 12h14" />
    </Icon>
  );
}

function PlusIcon() {
  return (
    <Icon>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Icon>
  );
}

function FullscreenIcon({ active }: { active: boolean }) {
  return (
    <Icon>
      {active ? (
        <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
      ) : (
        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
      )}
    </Icon>
  );
}

const glass = (theme: Theme) => ({
  bgcolor: alpha(theme.palette.background.paper, 0.55),
  backdropFilter: "blur(12px) saturate(160%)",
  WebkitBackdropFilter: "blur(12px) saturate(160%)",
  border: "1px solid",
  borderColor: alpha(theme.palette.text.primary, 0.18),
  boxShadow: "0 8px 24px " + alpha(theme.palette.common.black, 0.35),
});

const toolButtonSx = {
  color: "text.secondary",
  "&:hover": { color: "text.primary" },
  "&.Mui-disabled": { opacity: 0.35 },
};

export default function ResumeCard() {
  const [open, setOpen] = React.useState(false);
  const [zoom, setZoom] = React.useState(DEFAULT_ZOOM);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const viewerRef = React.useRef<HTMLDivElement | null>(null);
  const { dyslexicFont } = useThemeMode();
  const [hasDyslexicResume, setHasDyslexicResume] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    fetch(DYSLEXIC_RESUME_URL, { method: "HEAD" })
      .then((response) => {
        if (active) {
          setHasDyslexicResume(response.ok);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const resumeUrl =
    dyslexicFont && hasDyslexicResume ? DYSLEXIC_RESUME_URL : RESUME_URL;
  const viewerUrl = resumeUrl + VIEWER_PARAMS;

  React.useEffect(() => {
    const onChange = () => {
      setIsFullscreen(
        document.fullscreenElement !== null &&
          document.fullscreenElement === viewerRef.current
      );
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const close = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setOpen(false);
    setZoom(DEFAULT_ZOOM);
  };

  const zoomIndex = ZOOM_STEPS.indexOf(zoom);
  const stepZoom = (direction: number) => {
    const next = Math.min(
      Math.max(zoomIndex + direction, 0),
      ZOOM_STEPS.length - 1
    );
    setZoom(ZOOM_STEPS[next]);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    viewerRef.current?.requestFullscreen().catch(() => {});
  };

  const canFullscreen =
    typeof document !== "undefined" && document.fullscreenEnabled;
  const pageWidth = "calc(" + BASE_PAGE_WIDTH + " * " + zoom / 100 + ")";
  const frameWidth =
    "calc(" + pageWidth + " + " + VIEWER_INSET * 2 + "px)";
  const frameHeight =
    "calc(" +
    frameWidth +
    " / " +
    PAGE_RATIO +
    " + " +
    VIEWER_EXTRA_HEIGHT +
    "px)";
  const pageHeight =
    "calc(" + pageWidth + " / " + PAGE_RATIO + " - " + PAGE_TRIM + "px)";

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
          </Box>
          <Box
            component="span"
            sx={{ position: "absolute", right: 12, bottom: 8 }}
          >
            <Tooltip title="Download my resume" arrow placement="top">
              <IconButton
                size="small"
                component="a"
                href={resumeUrl}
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
      <Modal
        open={open}
        onClose={close}
        aria-labelledby="resume-viewer-title"
        slotProps={{ backdrop: { sx: { backgroundColor: "transparent" } } }}
      >
        <Box
          ref={viewerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-viewer-title"
          data-testid="resume-viewer"
          sx={(theme) => ({
            position: "fixed",
            inset: 0,
            outline: "none",
            bgcolor: alpha(theme.palette.background.default, 0.6),
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            "&:fullscreen": { bgcolor: theme.palette.background.default },
          })}
        >
          <Box
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                close();
              }
            }}
            sx={{
              position: "absolute",
              inset: 0,
              overflow: "auto",
              pt: TOOLBAR_TOP + TOOLBAR_HEIGHT + 24 + "px",
              pb: 4,
              px: 2,
            }}
          >
            <Box
              data-testid="resume-page"
              sx={(theme) => ({
                mx: "auto",
                width: pageWidth,
                height: pageHeight,
                overflow: "hidden",
                borderRadius: 0.5,
                bgcolor: "common.white",
                boxShadow:
                  "0 12px 40px " + alpha(theme.palette.common.black, 0.45),
              })}
            >
              <Box
                component="iframe"
                src={viewerUrl}
                title="Resume"
                sx={{
                  display: "block",
                  border: 0,
                  width: frameWidth,
                  height: frameHeight,
                  ml: "-" + VIEWER_INSET + "px",
                  mt: "-" + VIEWER_INSET + "px",
                }}
              />
            </Box>
          </Box>
          <Box
            sx={(theme) => ({
              ...glass(theme),
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 1,
              height: TOP_BAR_HEIGHT,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              px: 1.5,
              borderWidth: "0 0 1px 0",
              boxShadow: "none",
            })}
          >
            <IconButton
              onClick={close}
              aria-label="Close resume"
              title="Close"
              data-testid="resume-close"
              sx={toolButtonSx}
            >
              <CloseIcon />
            </IconButton>
            <Box
              aria-hidden="true"
              sx={{
                flexShrink: 0,
                px: 0.75,
                py: 0.25,
                borderRadius: 1,
                bgcolor: "#e53935",
                color: "common.white",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.04em",
              }}
            >
              PDF
            </Box>
            <Typography
              id="resume-viewer-title"
              component="h2"
              variant="subtitle1"
              noWrap
              sx={{ fontWeight: 600, minWidth: 0 }}
            >
              {RESUME_NAME}
            </Typography>
          </Box>
          <Box
            role="toolbar"
            aria-label="Resume controls"
            sx={(theme) => ({
              ...glass(theme),
              position: "absolute",
              top: TOOLBAR_TOP,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1,
              height: TOOLBAR_HEIGHT,
              maxWidth: "calc(100vw - 32px)",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              px: 1,
              borderRadius: 999,
            })}
          >
            <IconButton
              size="small"
              onClick={() => stepZoom(-1)}
              disabled={zoomIndex <= 0}
              aria-label="Zoom out"
              title="Zoom out"
              data-testid="resume-zoom-out"
              sx={toolButtonSx}
            >
              <MinusIcon />
            </IconButton>
            <ButtonBase
              onClick={() => setZoom(DEFAULT_ZOOM)}
              aria-label={"Zoom " + zoom + "%, reset to " + DEFAULT_ZOOM + "%"}
              title="Reset zoom"
              data-testid="resume-zoom-level"
              sx={{
                minWidth: 52,
                height: 32,
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 700,
                color: "text.primary",
              }}
            >
              {zoom}%
            </ButtonBase>
            <IconButton
              size="small"
              onClick={() => stepZoom(1)}
              disabled={zoomIndex >= ZOOM_STEPS.length - 1}
              aria-label="Zoom in"
              title="Zoom in"
              data-testid="resume-zoom-in"
              sx={toolButtonSx}
            >
              <PlusIcon />
            </IconButton>
            <Box
              aria-hidden="true"
              sx={(theme) => ({
                width: "1px",
                height: 20,
                mx: 0.5,
                bgcolor: alpha(theme.palette.text.primary, 0.18),
              })}
            />
            {canFullscreen && (
              <IconButton
                size="small"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit full screen" : "Full screen"}
                title={isFullscreen ? "Exit full screen" : "Full screen"}
                data-testid="resume-fullscreen"
                sx={toolButtonSx}
              >
                <FullscreenIcon active={isFullscreen} />
              </IconButton>
            )}
            <IconButton
              size="small"
              component="a"
              href={resumeUrl}
              download
              aria-label="Download resume"
              title="Download"
              data-testid="resume-download-modal"
              sx={toolButtonSx}
            >
              <DownloadIcon />
            </IconButton>
          </Box>
        </Box>
      </Modal>
    </>
  );
}
