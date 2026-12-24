"use client";
import { useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import { ABOUT_WIDTH_VARIABLE } from "@/utils/sectionTitle";
import { personalInformation } from "@/data/personal";
import { contact } from "@/data/contact";
import { useThemeMode } from "@/app/providers";
import { blendWithWave } from "@/utils/waveHighlight";
import WaveText from "@/utils/waveText";

const ROLE = "FullStack Developer";

const LOOKING_FOR = "Currently looking for Software Engineering opportunities";

const BIO =
  "Proficient in TypeScript, Python, Next.js, AWS but not limited to just these. " +
  "Master's in Computer Science, capstone project involving research work along with a PhD student to benchmark deep packet inspection (DPI) based filtering at high throughput on Intel Tofino Switch using Mellanox ConnectX-5 NICs . While pursuing my masters I played for the college Esports Dota 2 team in the NACE Starleague (North America's largest collegiate esports league). " +
  "I find joy in learning new technological aspects and reading good thriller books. My software contribution revolves around breaking the problem down into small conquerable modules while considering all edge cases for any feature or service plus 100% code coverage, most importantly customer first mindset. " +
  "Moved back from USA to India.";

function LocationPin() {
  return (
    <Box
      component="svg"
      sx={{ color: "error.main" }}
      width="1.1em"
      height="1.1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="2.6" />
    </Box>
  );
}

export default function About() {
  const person = personalInformation;
  const fullName = (person.firstName + " " + person.lastName).trim();
  const contactEntry = contact[0];
  const { dyslexicFont } = useThemeMode();
  const matchNameWidth = fullName !== "";
  const columnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const column = columnRef.current;
    if (!column) {
      return;
    }
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty(
        ABOUT_WIDTH_VARIABLE,
        column.getBoundingClientRect().width + "px"
      );
    });
    observer.observe(column);
    return () => {
      observer.disconnect();
      root.style.removeProperty(ABOUT_WIDTH_VARIABLE);
    };
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
      }}
    >
      <Box
        ref={columnRef}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: "100%",
          width: matchNameWidth ? "auto" : "100%",
        }}
      >
        {fullName !== "" && (
          <Typography
            component="h1"
            sx={{
              fontWeight: 800,
              lineHeight: 1.35,
              letterSpacing: "-0.03em",
              fontSize: dyslexicFont
                ? "min(6vw, 8rem, 7cqw)"
                : "min(9.5vw, 8rem, 11.4cqw)",
              whiteSpace: "nowrap",
              color: "text.primary",
              mt: 8,
            }}
          >
            {fullName}
          </Typography>
        )}
        <Box
          sx={
            matchNameWidth
              ? { width: 0, minWidth: "100%" }
              : { maxWidth: 640, width: "100%" }
          }
        >
          <Typography
            variant="body1"
            sx={{
              mt: 1,
              fontSize: { xs: "1.35rem", sm: "1.6rem" },
              fontWeight: 700,
              lineHeight: 1.35,
              color: "text.primary",
            }}
          >
            {ROLE}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mt: 0.5,
              mb: 1.5,
              fontSize: { xs: "1.15rem", sm: "1.3rem" },
              fontWeight: 600,
              lineHeight: 1.4,
              color: "secondary.main",
              textWrap: "balance",
            }}
          >
            {LOOKING_FOR}
          </Typography>
          {person.physicalLocation !== "" && (
            <Typography
              variant="body2"
              data-wave-highlight="true"
              sx={(theme) => ({
                mt: 1,
                overflowWrap: "anywhere",
                color: blendWithWave(theme.palette.text.secondary),
              })}
            >
              <Box
                component="span"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  maxWidth: "100%",
                  verticalAlign: "bottom",
                }}
              >
                <LocationPin />
                {person.physicalLocation}
              </Box>
              {contactEntry?.email && " · " + contactEntry.email}
            </Typography>
          )}
          <Typography
            variant="h6"
            component="h2"
            sx={{ fontWeight: 700, mt: 4, textAlign: "left" }}
          >
            About me:
          </Typography>
          <Typography
            variant="body1"
            sx={(theme) => ({
              mt: 1,
              textAlign: "left",
              fontSize: "1.1rem",
              lineHeight: 1.9,
              wordSpacing: "0.18em",
              color: "text.secondary",
              "& [data-wave-highlight]": {
                color: blendWithWave(theme.palette.text.secondary),
              },
            })}
          >
            <WaveText text={BIO} />
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
