"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Box, Link, Tooltip, Typography, useMediaQuery } from "@mui/material";
import { alignWithAboutSx } from "@/utils/sectionTitle";
import { useTheme } from "@mui/material/styles";
import { useThemeMode } from "@/app/providers";
import { experience } from "@/data/experience";
import TimelineItem from "@/utils/timelineItem";
import { blendWithWave } from "@/utils/waveHighlight";
import WaveText from "@/utils/waveText";
import { isSafeHttpsUrl, isUsableImageSrc } from "@/utils/links";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

function CompanyLogoLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { capture: true, passive: true });
    return () => window.removeEventListener("scroll", close, { capture: true });
  }, [open]);

  return (
    <Tooltip
      title={
        "Opens " + new URL(href).hostname.replace(/^www\./, "") + " in a new tab"
      }
      arrow
      placement="top"
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      slotProps={{
        tooltip: yellowTooltipSlotProps.tooltip,
        arrow: yellowTooltipSlotProps.arrow,
      }}
    >
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        sx={{ display: "inline-flex", flexShrink: 0 }}
      >
        {children}
      </Link>
    </Tooltip>
  );
}

function CompanyName({ name }: { name: string }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { textScale, dyslexicFont } = useThemeMode();
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    if (!isMobile) {
      element.style.fontSize = "";
      return;
    }
    const fit = () => {
      element.style.fontSize = "";
      const overflow = element.scrollWidth / element.clientWidth;
      if (overflow > 1) {
        const natural = parseFloat(getComputedStyle(element).fontSize);
        element.style.fontSize = Math.floor((natural / overflow) * 10) / 10 + "px";
      }
    };
    fit();
    document.fonts.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, [isMobile, textScale, dyslexicFont]);

  return (
    <Typography
      ref={ref}
      variant="subtitle1"
      sx={{
        fontWeight: 600,
        color: "teal.main",
        whiteSpace: { xs: "nowrap", md: "normal" },
      }}
    >
      {name}
    </Typography>
  );
}

export default function WorkExperienceSection() {
  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Typography
        variant="h6"
        component="h2"
        sx={{ fontWeight: 700, mb: 2, ...alignWithAboutSx }}
      >
        Work experience:
      </Typography>
      {experience.map((job, index) => {
        const isLast = index === experience.length - 1;
        const duties = job.duties.filter((duty) => duty.trim() !== "");
        const logo = job.logoUrl && isUsableImageSrc(job.logoUrl) && (
          <Box
            component="img"
            src={job.logoUrl}
            alt={job.companyName + " logo"}
            sx={{
              width: 64,
              height: 64,
              flexShrink: 0,
              objectFit: "contain",
              borderRadius: 1.5,
            }}
          />
        );
        return (
          <TimelineItem key={index} isLast={isLast}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                {job.companyName !== "" && (
                  <CompanyName name={job.companyName} />
                )}
                {job.designation !== "" && (
                  <Typography variant="body2" sx={{ color: "secondary.main" }}>
                    {job.designation}
                  </Typography>
                )}
                <Typography
                  variant="caption"
                  data-wave-highlight="true"
                  sx={(theme) => ({
                    color: blendWithWave(theme.palette.date.main),
                    display: "block",
                    mt: 0.5,
                  })}
                >
                  {[
                    [job.startDate, job.endDate]
                      .filter((part) => part !== "")
                      .join(" to "),
                    job.companyLocation,
                  ]
                    .filter((part) => part !== "")
                    .join(" | ")}
                </Typography>
              </Box>
              {logo &&
                (job.companyUrl && isSafeHttpsUrl(job.companyUrl) ? (
                  <CompanyLogoLink href={job.companyUrl}>{logo}</CompanyLogoLink>
                ) : (
                  logo
                ))}
            </Box>
            {duties.length > 0 && (
              <Box component="ul" sx={{ pl: 3, mt: 1.5, mb: 0 }}>
                {duties.map((duty, dutyIndex) => (
                  <Typography
                    key={dutyIndex}
                    component="li"
                    variant="body2"
                    sx={(theme) => ({
                      color: "text.secondary",
                      mb: 1,
                      fontSize: "0.9375rem",
                      lineHeight: 1.7,
                      "& [data-wave-highlight]": {
                        color: blendWithWave(theme.palette.text.secondary),
                      },
                    })}
                  >
                    <WaveText text={duty} />
                  </Typography>
                ))}
              </Box>
            )}
          </TimelineItem>
        );
      })}
    </Box>
  );
}
