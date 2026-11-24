"use client";
import React from "react";
import { Link, Stack, Typography } from "@mui/material";
import { personalInformation } from "@/data/personal";
import { GitHubIcon, SteamIcon, XIcon } from "@/utils/brandIcons";
import Modal from "@/utils/modal";
import TabButton from "@/utils/tabButton";
export default function AboutMe() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <>
      <TabButton label="About Me" onClick={handleOpen} />
      <Modal open={open} onClose={handleClose} title="About Me">
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Placeholder: a few sentences about who you are, what you build, and
          what you are looking for.
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mt: 3, alignItems: "center" }}>
          {[
            { label: "GitHub", url: personalInformation.githubUrl, icon: <GitHubIcon /> },
            { label: "X", url: personalInformation.xUrl, icon: <XIcon /> },
            { label: "Steam", url: personalInformation.steamUrl, icon: <SteamIcon /> },
          ].map((social) => (
            <Link
              key={social.label}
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
          ))}
        </Stack>
      </Modal>
    </>
  );
}
