"use client";
import { Box, Link, Tooltip, Typography } from "@mui/material";
import { projects } from "@/data/projects";
import TimelineItem from "@/utils/timelineItem";
import Reveal from "@/utils/reveal";
import { blendWithWave } from "@/utils/waveHighlight";
import { isSafeHttpsUrl } from "@/utils/links";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";
import { GitHubIcon } from "@/icons/brandIcons";
import RedirectIcon from "@/icons/redirectIcon";

export default function ProjectsSection() {
  return (
    <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
      <Reveal>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Projects:
        </Typography>
      </Reveal>
      {projects.map((project, index) => {
        const isLast = index === projects.length - 1;
        const highlights = project.highlights.filter(
          (item) => item.trim() !== ""
        );
        return (
          <Reveal key={index}>
            <TimelineItem isLast={isLast} showLine={false}>
              {project.title !== "" && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {project.title}
                  </Typography>
                  {project.githubUrl && isSafeHttpsUrl(project.githubUrl) && (
                    <Tooltip
                      title="Opens the GitHub repo in a new tab"
                      arrow
                      placement="top"
                      slotProps={{
                        tooltip: yellowTooltipSlotProps.tooltip,
                        arrow: yellowTooltipSlotProps.arrow,
                      }}
                    >
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={project.title + " on GitHub"}
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.5,
                          color: "text.secondary",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        <GitHubIcon size={16} />
                        <RedirectIcon size={14} />
                      </Link>
                    </Tooltip>
                  )}
                </Box>
              )}
              {project.techStack !== "" && (
                <Typography variant="body2" sx={{ color: "primary.main" }}>
                  {project.techStack}
                </Typography>
              )}
              {highlights.length > 0 && (
                <Box component="ul" sx={{ pl: 3, mt: 1.5, mb: 0 }}>
                  {highlights.map((item, itemIndex) => (
                    <Typography
                      key={itemIndex}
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
                      {item}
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
