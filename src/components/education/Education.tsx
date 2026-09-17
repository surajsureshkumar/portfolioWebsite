"use client";
import React from "react";
import {
  Box,
  Button,
  Chip,
  Modal as MuiModal,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { education } from "@/data/education";
import { isUsableImageSrc } from "@/utils/links";
import { blendWithWave } from "@/utils/waveHighlight";
import Modal from "@/utils/modal";

export default function Education() {
  const [open, setOpen] = React.useState(false);
  // The degree image currently shown enlarged, or null for none.
  const [enlarged, setEnlarged] = React.useState<{
    src: string;
    alt: string;
  } | null>(null);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleCloseEnlarged = () => {
    setEnlarged(null);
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
        Education
      </Button>
      <Modal open={open} onClose={handleClose} title="Education">
        {education.length === 0 ? (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Nothing here yet. Check back soon.
          </Typography>
        ) : (
          <Stack spacing={3}>
            {education.map((entry, index) => (
              <Box
                key={index}
                // Text on the left, degree image beside it. On narrow
                // screens the image wraps below the text instead of
                // squeezing it.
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
                  {entry.minor && (
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      Minor: {entry.minor}
                    </Typography>
                  )}
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", display: "block", mt: 0.5 }}
                  >
                    {[
                      [entry.startDate, entry.endDate]
                        .filter((part) => part !== "")
                        .join(" to "),
                      entry.location,
                    ]
                      .filter((part) => part !== "")
                      .join(" | ")}
                  </Typography>
                  {entry.clubs && (
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", mt: 0.5 }}
                    >
                      Clubs: {entry.clubs}
                    </Typography>
                  )}
                  {entry.courses.length > 0 && (
                    <>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, mt: 1.5 }}
                      >
                        Courses
                      </Typography>
                      {/* Plain flexbox with gap keeps every wrapped row
                          left aligned and evenly spaced. Stack spacing
                          uses margins, which misalign wrapped rows. */}
                      <Box
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 1,
                          mt: 1,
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
                    </>
                  )}
                </Box>
                {isUsableImageSrc(entry.degreeImageUrl) ? (
                  // The real degree image: click to enlarge.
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
                ) : (
                  // No image yet: a quiet placeholder marking the spot.
                  <Box
                    sx={{
                      width: 140,
                      height: 100,
                      flexShrink: 0,
                      border: "2px dashed",
                      borderColor: "divider",
                      borderRadius: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      px: 1,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary", textAlign: "center" }}
                    >
                      Degree image
                    </Typography>
                  </Box>
                )}
              </Box>
            ))}
          </Stack>
        )}
      </Modal>
      {/* Full size view of a degree image. Click anywhere or press
          Escape to close. */}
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
    </>
  );
}
