"use client";
import { useEffect, useState } from "react";
import { Box, Link, Tooltip, Typography } from "@mui/material";
import { experience } from "@/data/experience";
import TimelineItem from "@/utils/timelineItem";
import Reveal from "@/utils/reveal";
import { blendWithWave } from "@/utils/waveHighlight";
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

export default function WorkExperienceSection() {
  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Reveal>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Work experience:
        </Typography>
      </Reveal>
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
          <Reveal key={index}>
          <TimelineItem isLast={isLast}>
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
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {job.companyName}
                  </Typography>
                )}
                {job.designation !== "" && (
                  <Typography variant="body2" sx={{ color: "primary.main" }}>
                    {job.designation}
                  </Typography>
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
                      data-wave-highlight="true"
                      sx={(theme) => ({
                        color: blendWithWave(theme.palette.text.secondary),
                        mb: 1,
                        fontSize: "0.9375rem",
                        lineHeight: 1.7,
                      })}
                    >
                      {duty}
                    </Typography>
                  ))}
                </Box>
            )}
          </TimelineItem>
          </Reveal>
        );
      })}
    </Box>
  );
}
