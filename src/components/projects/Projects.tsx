"use client";
import React from "react";
import { Box, Link, Tooltip } from "@mui/material";
import Modal from "@/utils/modal";
import TabButton from "@/utils/tabButton";
import { GitHubIcon } from "@/utils/brandIcons";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";
const REPOSITORIES_URL = "https://github.com/surajsureshkumar?tab=repositories";
export default function Projects() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <>
      <TabButton label="Projects" onClick={handleOpen} />
      <Modal open={open} onClose={handleClose} title="Projects">
        <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
          <Tooltip
            title="Opens my repositories on GitHub in a new tab"
            arrow
            slotProps={yellowTooltipSlotProps}
          >
            <Link
              href={REPOSITORIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="My repositories on GitHub"
              sx={{
                display: "inline-flex",
                color: "text.secondary",
                "&:hover": { color: "primary.main" },
              }}
            >
              <GitHubIcon size={40} />
            </Link>
          </Tooltip>
        </Box>
      </Modal>
    </>
  );
}
