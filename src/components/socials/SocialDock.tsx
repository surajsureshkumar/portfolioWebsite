"use client";
import { Box, Link, Tooltip } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { GitHubIcon, LinkedInIcon, SteamIcon, XIcon } from "@/icons/brandIcons";
import { panelGlass } from "@/utils/glassStyle";

const socials = [
  { label: "GitHub", url: personalInformation.githubUrl, icon: <GitHubIcon /> },
  {
    label: "LinkedIn",
    url: personalInformation.linkedInUrl,
    icon: <LinkedInIcon />,
  },
  { label: "X", url: personalInformation.xUrl, icon: <XIcon /> },
  { label: "Steam", url: personalInformation.steamUrl, icon: <SteamIcon /> },
];

export default function SocialDock() {
  return (
    <Box
      component="footer"
      aria-label="Social links"
      sx={(theme) => ({
        ...panelGlass(theme),
        position: { xs: "static", lg: "fixed" },
        bottom: 16,
        left: "50%",
        transform: { xs: "none", lg: "translateX(-50%)" },
        zIndex: 1200,
        display: "flex",
        alignItems: "center",
        gap: 2.5,
        px: 2.5,
        py: 1,
        borderRadius: 999,
        maxWidth: "calc(100vw - 32px)",
        flexWrap: "wrap",
        justifyContent: "center",
      })}
    >
      {socials.map((social) => (
        <Tooltip key={social.label} title={social.label} arrow>
          <Link
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            sx={{
              display: "inline-flex",
              color: "text.secondary",
              "@media (hover: hover)": {
                "&:hover": { color: "secondary.main" },
              },
            }}
          >
            {social.icon}
          </Link>
        </Tooltip>
      ))}
    </Box>
  );
}
