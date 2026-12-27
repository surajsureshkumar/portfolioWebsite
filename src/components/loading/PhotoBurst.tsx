"use client";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";

type BurstPhoto = {
  path: string;
  location: string;
  column: number;
  row: number;
  shiftX: number;
  shiftY: number;
  rotate: number;
  mobileTop: string;
  mobileLeft: string;
};

const CLOUDINARY_BASE =
  "https://res.cloudinary.com/dqo5uhp4u/image/upload/f_auto,q_auto,w_600/";

const PHOTOS: BurstPhoto[] = [
  {
    path: "v1796393618/IMG_9077.jpg",
    location: "Googleplex, Mountain View, CA",
    column: 1,
    row: 0,
    shiftX: -0.3,
    shiftY: 0.8,
    rotate: -12,
    mobileTop: "31%",
    mobileLeft: "0%",
  },
  {
    path: "v1796393618/IMG_7334.jpg",
    location: "Rochester Institute of Technology",
    column: 3,
    row: 0,
    shiftX: 0.3,
    shiftY: 0.7,
    rotate: 9,
    mobileTop: "31%",
    mobileLeft: "100%",
  },
  {
    path: "v1796393011/IMG_2021.jpg",
    location: "SUMMIT One Vanderbilt, New York",
    column: 1,
    row: 1,
    shiftX: -0.4,
    shiftY: 0.6,
    rotate: 7,
    mobileTop: "69%",
    mobileLeft: "0%",
  },
  {
    path: "v1796392623/IMG_20220903_234252_885.jpg",
    location: "Niagara Falls",
    column: 3,
    row: 2,
    shiftX: 0.2,
    shiftY: -0.6,
    rotate: -8,
    mobileTop: "69%",
    mobileLeft: "100%",
  },
  {
    path: "v1796392622/IMG_9635.jpg",
    location: "Arkansas",
    column: 2,
    row: 1,
    shiftX: -0.5,
    shiftY: -0.2,
    rotate: -4,
    mobileTop: "50%",
    mobileLeft: "50%",
  },
  {
    path: "v1796392622/IMG_7794.jpg",
    location: "Glacier Point, Yosemite",
    column: 2,
    row: 0,
    shiftX: 0.2,
    shiftY: -0.4,
    rotate: 6,
    mobileTop: "12%",
    mobileLeft: "50%",
  },
  {
    path: "v1796392620/IMG_1710.jpg",
    location: "Charging Bull, New York",
    column: 2,
    row: 2,
    shiftX: 0.3,
    shiftY: 0.7,
    rotate: -6,
    mobileTop: "88%",
    mobileLeft: "50%",
  },
  {
    path: "v1796392621/IMG_4145.jpg",
    location: "Rhode Island",
    column: 0,
    row: 1,
    shiftX: 0.3,
    shiftY: -0.3,
    rotate: -10,
    mobileTop: "50%",
    mobileLeft: "0%",
  },
  {
    path: "v1796392621/IMG_3615.jpg",
    location: "New York City",
    column: 4,
    row: 1,
    shiftX: 0.4,
    shiftY: -0.5,
    rotate: 11,
    mobileTop: "50%",
    mobileLeft: "100%",
  },
  {
    path: "v1796392620/IMG_3887.jpg",
    location: "Grand Prismatic Spring, Yellowstone",
    column: 0,
    row: 0,
    shiftX: -0.5,
    shiftY: -0.6,
    rotate: 8,
    mobileTop: "12%",
    mobileLeft: "0%",
  },
  {
    path: "v1796392620/IMG_1870.jpg",
    location: "Eastview Mall, Rochester",
    column: 4,
    row: 0,
    shiftX: 0.5,
    shiftY: -0.7,
    rotate: -9,
    mobileTop: "12%",
    mobileLeft: "100%",
  },
  {
    path: "v1796394263/IMG_9350.jpg",
    location: "Somewhere in the sky",
    column: 0,
    row: 2,
    shiftX: -0.5,
    shiftY: 0.6,
    rotate: -7,
    mobileTop: "88%",
    mobileLeft: "0%",
  },
  {
    path: "v1796394263/IMG_7603.jpg",
    location: "Golden Gate Bridge, San Francisco",
    column: 4,
    row: 2,
    shiftX: 0.5,
    shiftY: 0.5,
    rotate: 10,
    mobileTop: "88%",
    mobileLeft: "100%",
  },
  {
    path: "v1796394808/IMG_9926.jpg",
    location: "Somewhere in Arkansas",
    column: 1,
    row: 2,
    shiftX: 0.4,
    shiftY: 0.3,
    rotate: 7,
    mobileTop: "69%",
    mobileLeft: "50%",
  },
  {
    path: "v1796394808/e63bd9b7-1695-4349-ac9c-c205f0dc2bc4.jpg",
    location: "Carmel-by-the-Sea, CA",
    column: 3,
    row: 1,
    shiftX: -0.4,
    shiftY: 0.3,
    rotate: 2,
    mobileTop: "31%",
    mobileLeft: "50%",
  },
];

const STAGGER_MILLISECONDS = 180;
const POP_MILLISECONDS = 800;
export const BURST_MILLISECONDS =
  (PHOTOS.length - 1) * STAGGER_MILLISECONDS + POP_MILLISECONDS;

const COLUMNS = 5;
const ROWS = 3;
const CELL_WIDTH = 100 / COLUMNS;
const CELL_HEIGHT = 100 / ROWS;
const CARD_WIDTH =
  "min((" +
  CELL_WIDTH +
  "cqw - 8px) / 1.3, (" +
  CELL_HEIGHT +
  "cqh - 8px) / 1.66)";
const CARD_REACH_X = "(var(--card-width) * 0.65 + 4px)";
const CARD_REACH_Y = "(var(--card-width) * 0.83 + 4px)";
const MOBILE_CARD_WIDTH = "min(29vw, 13.5vh)";
const HALF_SPAN_X = "(var(--card-width) * 0.62 + 12px)";
const HALF_SPAN_Y = "(var(--card-width) * 0.72 + 26px)";

const keepOnScreen = (position: string, halfSpan: string) =>
  "clamp(calc" +
  halfSpan +
  ", " +
  position +
  ", calc(100% - " +
  halfSpan +
  "))";

const placeInCell = (
  index: number,
  cellSize: number,
  shift: number,
  reach: string
) =>
  "calc(" +
  (index + 0.5) * cellSize +
  "% + " +
  shift +
  " * (" +
  cellSize / 2 +
  "% - " +
  reach +
  "))";

const popIn = keyframes`
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.2) rotate(0deg);
  }
  70% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.08) rotate(var(--photo-rotate));
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1) rotate(var(--photo-rotate));
  }
`;

export default function PhotoBurst() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        containerType: "size",
        "--card-width": { xs: MOBILE_CARD_WIDTH, sm: CARD_WIDTH },
      }}
    >
      {PHOTOS.map((photo, index) => (
        <Box
          key={photo.path}
          style={{ ["--photo-rotate" as string]: photo.rotate + "deg" }}
          sx={{
            position: "absolute",
            top: {
              xs: keepOnScreen(photo.mobileTop, HALF_SPAN_Y),
              sm: placeInCell(photo.row, CELL_HEIGHT, photo.shiftY, CARD_REACH_Y),
            },
            left: {
              xs: keepOnScreen(photo.mobileLeft, HALF_SPAN_X),
              sm: placeInCell(photo.column, CELL_WIDTH, photo.shiftX, CARD_REACH_X),
            },
            width: "var(--card-width)",
            p: { xs: 0.75, sm: 1 },
            pb: 0.5,
            bgcolor: "rgba(30, 41, 59, 0.5)",
            backdropFilter: "blur(12px) saturate(160%)",
            WebkitBackdropFilter: "blur(12px) saturate(160%)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            borderRadius: 2,
            boxShadow:
              "0 8px 24px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25)",
            opacity: 0,
            transform: "translate(-50%, -50%) rotate(var(--photo-rotate))",
            animation:
              popIn +
              " " +
              POP_MILLISECONDS +
              "ms cubic-bezier(0.34, 1.56, 0.64, 1) " +
              index * STAGGER_MILLISECONDS +
              "ms forwards",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              opacity: 1,
            },
          }}
        >
          <Box
            component="img"
            src={CLOUDINARY_BASE + photo.path}
            alt=""
            sx={{
              display: "block",
              width: "100%",
              aspectRatio: "4 / 5",
              objectFit: "cover",
              borderRadius: 1,
              bgcolor: "action.hover",
            }}
          />
          <Typography
            sx={{
              mt: 0.5,
              minHeight: "2.5em",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              color: "#ffffff",
              textShadow: "0 1px 3px rgba(0, 0, 0, 0.7)",
              fontSize: { xs: "0.5rem", sm: "calc(var(--card-width) * 0.065)" },
              fontWeight: 700,
              lineHeight: 1.25,
            }}
          >
            {photo.location}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
