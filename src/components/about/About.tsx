"use client";
import { Box, Typography } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { contact } from "@/data/contact";
import { useThemeMode } from "@/app/providers";
import { blendWithWave } from "@/utils/waveHighlight";
import Reveal from "@/utils/reveal";

const ROLE = "FullStack Developer.";

const LOOKING_FOR =
  "Currently looking for opportunities as software/fullstack engineer/developer.";

const BIO =
  "Proficient in TypeScript, Python, Next.js, AWS but not limited to just these. " +
  "Master's in Computer Science with clusters in distributed systems and data science, also contributed to research work along with a PhD student to benchmark deep packet inspection (DPI) based filtering at high throughput. While pursuing my masters I played for the college Esports Dota 2 team in the NACE Starleague (North America's largest collegiate esports league). " +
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
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: "100%",
          width: matchNameWidth ? "auto" : "100%",
        }}
      >
        {fullName !== "" && (
          <Reveal>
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
          </Reveal>
        )}
        <Box
          sx={
            matchNameWidth
              ? { width: 0, minWidth: "100%" }
              : { maxWidth: 640, width: "100%" }
          }
        >
          {person.physicalLocation !== "" && (
            <Reveal>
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
                {[
                  contactEntry?.mobile && "+91 " + contactEntry.mobile,
                  contactEntry?.email,
                ]
                  .filter((part) => part)
                  .map((part) => " · " + part)
                  .join("")}
              </Typography>
            </Reveal>
          )}
          <Reveal>
            <Typography
              variant="h6"
              component="h2"
              sx={{ fontWeight: 700, mt: 4, textAlign: "left" }}
            >
              About me:
            </Typography>
          </Reveal>
          <Reveal>
            <Typography
              variant="body1"
              sx={{
                mt: 1,
                textAlign: "left",
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "text.primary",
              }}
            >
              {ROLE}
            </Typography>
          </Reveal>
          <Reveal>
            <Typography
              variant="body1"
              sx={{
                mt: 1,
                textAlign: "left",
                fontSize: "1.1rem",
                fontWeight: 600,
                color: "secondary.main",
              }}
            >
              {LOOKING_FOR}
            </Typography>
          </Reveal>
          <Reveal>
            <Typography
              variant="body1"
              data-wave-highlight="true"
              sx={(theme) => ({
                mt: 2,
                textAlign: "left",
                fontSize: "1.1rem",
                lineHeight: 1.9,
                wordSpacing: "0.18em",
                color: blendWithWave(theme.palette.text.secondary),
              })}
            >
              {BIO}
            </Typography>
          </Reveal>
        </Box>
      </Box>
    </Box>
  );
}
