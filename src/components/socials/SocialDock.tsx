"use client";
import { Box, Link, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { personalInformation } from "@/data/personal";
import {
  GitHubIcon,
  LinkedInIcon,
  SteamIcon,
  XIcon,
} from "@/icons/brandIcons";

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
        border: "1px solid",
        borderColor: alpha(theme.palette.text.primary, 0.18),
        bgcolor: alpha(theme.palette.background.paper, 0.55),
        backdropFilter: "blur(12px) saturate(160%)",
        WebkitBackdropFilter: "blur(12px) saturate(160%)",
        boxShadow: "0 8px 24px " + alpha(theme.palette.common.black, 0.35),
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
              "&:hover": { color: "primary.main" },
            }}
          >
            {social.icon}
          </Link>
        </Tooltip>
      ))}
    </Box>
  );
}
