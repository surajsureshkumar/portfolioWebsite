"use client";
import React from "react";
import {
  Box,
  Chip,
  Modal as MuiModal,
  Tooltip,
  Typography,
} from "@mui/material";
import { education } from "@/data/education";
import { isUsableImageSrc } from "@/utils/links";
import TimelineItem from "@/utils/timelineItem";
import Reveal from "@/utils/reveal";
import { blendWithWave } from "@/utils/waveHighlight";

export default function EducationSection() {
  const [enlarged, setEnlarged] = React.useState<{
    src: string;
    alt: string;
  } | null>(null);

  const handleCloseEnlarged = () => {
    setEnlarged(null);
  };

  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Reveal>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Education:
        </Typography>
      </Reveal>
      {education.map((entry, index) => (
        <Reveal key={index}>
        <TimelineItem isLast={index === education.length - 1}>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              alignItems: "flex-start",
            }}
          >
            <Box sx={{ flex: "1 1 240px", minWidth: 0 }}>
              {entry.collegeName !== "" && (
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {entry.collegeName}
                </Typography>
              )}
              {entry.degreeTitle !== "" && (
                <Typography variant="body2" sx={{ color: "primary.main" }}>
                  {entry.degreeTitle}
                  {entry.major !== "" && ", " + entry.major}
                </Typography>
              )}
              {entry.courses.length > 0 && (
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.75,
                    mt: 1,
                    mb: 1,
                  }}
                >
                  {entry.courses.map((course) => (
                    <Chip
                      key={course}
                      label={course}
                      size="small"
                      color="secondary"
                      variant="outlined"
                    />
                  ))}
                </Box>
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
                  [entry.startDate, entry.endDate]
                    .filter((part) => part !== "")
                    .join(" to "),
                  entry.location,
                  entry.score ?? "",
                ]
                  .filter((part) => part !== "")
                  .join(" | ")}
              </Typography>
              {entry.clubs && (
                <Typography
                  variant="body2"
                  data-wave-highlight="true"
                  sx={(theme) => ({
                    color: blendWithWave(theme.palette.text.secondary),
                    mt: 0.5,
                  })}
                >
                  Clubs: {entry.clubs}
                </Typography>
              )}
            </Box>
            {isUsableImageSrc(entry.degreeImageUrl) && (
              <Tooltip title="Clicking enlarges the image" arrow>
                <Box
                  component="button"
                  type="button"
                  onClick={() =>
                    setEnlarged({
                      src: entry.degreeImageUrl,
                      alt: entry.collegeName + " degree",
                    })
                  }
                  aria-label={
                    "Enlarge the " + entry.collegeName + " degree image"
                  }
                  sx={{
                    width: 140,
                    height: 100,
                    flexShrink: 0,
                    p: 0,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 1,
                    overflow: "hidden",
                    cursor: "pointer",
                    bgcolor: "transparent",
                    "&:hover": { borderColor: "primary.main" },
                  }}
                >
                  <Box
                    component="img"
                    src={entry.degreeImageUrl}
                    alt={entry.collegeName + " degree"}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </Box>
              </Tooltip>
            )}
          </Box>
        </TimelineItem>
        </Reveal>
      ))}
      <MuiModal
        open={enlarged !== null}
        onClose={handleCloseEnlarged}
        aria-label="Enlarged degree image"
      >
        <Box
          onClick={handleCloseEnlarged}
          sx={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 4,
            outline: "none",
            cursor: "pointer",
          }}
        >
          {enlarged !== null && (
            <Box
              component="img"
              src={enlarged.src}
              alt={enlarged.alt}
              sx={{
                maxWidth: "90vw",
                maxHeight: "85vh",
                objectFit: "contain",
                borderRadius: 1,
                boxShadow: 24,
              }}
            />
          )}
        </Box>
      </MuiModal>
    </Box>
  );
}
