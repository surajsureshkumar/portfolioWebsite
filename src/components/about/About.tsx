"use client";
import { Avatar, Box, Typography } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { isUsableImageSrc } from "@/utils/links";
import { blendWithWave } from "@/utils/waveHighlight";

const PHOTO_FADE =
  "radial-gradient(circle closest-side at 50% 50%, #000 45%, transparent 100%)";

const PHOTO_SIZE = 260;

// The centerpiece of the home page: the photo (or a placeholder
// avatar while photoUrl is empty) with the name and bio below it.
// Everything tagged data-wave-highlight catches the background wave's
// color as the front passes and then returns to its normal color.
export default function About() {
  const person = personalInformation;

  const fullName = (person.firstName + " " + person.lastName).trim();

  // Initials shown inside the placeholder avatar. If both names are
  // empty, MUI falls back to a generic person icon.
  const initials = (
    person.firstName.trim().charAt(0) + person.lastName.trim().charAt(0)
  ).toUpperCase();

  // The photo renders only from a local file in /public (a path that
  // starts with "/") or a well formed https URL. Anything else is
  // ignored and the placeholder stays.
  const photoIsUsable = isUsableImageSrc(person.photoUrl);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        maxWidth: 640,
      }}
    >
      {photoIsUsable ? (
        <Box
          component="img"
          src={person.photoUrl}
          alt={fullName !== "" ? fullName : "Profile photo"}
          sx={{
            width: PHOTO_SIZE,
            height: PHOTO_SIZE,
            objectFit: "cover",
            // No frame at all: the edges fade to nothing well before
            // the box ends, so the photo melts into the page instead
            // of sitting inside a circle.
            maskImage: PHOTO_FADE,
            WebkitMaskImage: PHOTO_FADE,
          }}
        />
      ) : (
        <Avatar
          data-wave-highlight="true"
          alt={fullName !== "" ? fullName : "Profile photo"}
          sx={(theme) => ({
            width: 160,
            height: 160,
            fontSize: 48,
            bgcolor: "background.paper",
            color: "primary.main",
            // A soft ring close to the page background that wears the
            // wave color while the wave front passes over it.
            border: "3px solid",
            borderColor: blendWithWave(theme.palette.divider),
          })}
        >
          {initials !== "" ? initials : undefined}
        </Avatar>
      )}
      {fullName !== "" && (
        <Typography
          variant="h4"
          component="h1"
          data-wave-highlight="true"
          sx={(theme) => ({
            fontWeight: 700,
            mt: 3,
            color: blendWithWave(theme.palette.text.primary),
          })}
        >
          {fullName}
        </Typography>
      )}
      {person.physicalLocation !== "" && (
        <Typography
          variant="body2"
          data-wave-highlight="true"
          sx={(theme) => ({
            mt: 0.5,
            color: blendWithWave(theme.palette.text.secondary),
          })}
        >
          {person.physicalLocation}
        </Typography>
      )}
      {person.bio !== "" && (
        <Typography
          variant="body1"
          data-wave-highlight="true"
          sx={(theme) => ({
            mt: 2,
            color: blendWithWave(theme.palette.text.secondary),
          })}
        >
          {person.bio}
        </Typography>
      )}
    </Box>
  );
}
