"use client";
import React from "react";
import { Box, Link, Stack, Tooltip, Typography } from "@mui/material";
import { contact } from "@/data/contact";
import {
  GmailIcon,
  OutlookIcon,
  ProtonIcon,
  YahooIcon,
} from "@/utils/brandIcons";
import Modal from "@/utils/modal";
import RedirectIcon from "@/utils/redirectIcon";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";
import SmallModal from "@/utils/smallModal";
import TabButton from "@/utils/tabButton";

const mailProviders = (email: string) => [
  {
    name: "Gmail",
    icon: <GmailIcon size={28} />,
    url:
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(email),
  },
  {
    name: "Outlook",
    icon: <OutlookIcon size={28} />,
    url:
      "https://outlook.live.com/mail/0/deeplink/compose?to=" +
      encodeURIComponent(email),
  },
  {
    name: "Yahoo",
    icon: <YahooIcon size={28} />,
    url: "https://compose.mail.yahoo.com/?to=" + encodeURIComponent(email),
  },
  {
    name: "Proton",
    icon: <ProtonIcon size={28} />,
    url:
      "https://mail.proton.me/u/0/inbox?action=compose&to=" +
      encodeURIComponent(email),
  },
];

function ExclamationIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="7" x2="12" y2="13" />
      <line x1="12" y1="16.5" x2="12.01" y2="16.5" />
    </svg>
  );
}

export default function Contact() {
  const [open, setOpen] = React.useState(false);
  const [mailOpen, setMailOpen] = React.useState(false);
  const [selectedEmail, setSelectedEmail] = React.useState("");

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleMailClose = () => {
    setMailOpen(false);
  };

  return (
    <>
      <TabButton label="Contact" onClick={handleOpen} />
      <Modal open={open} onClose={handleClose} title="Contact">
        <Stack spacing={1}>
          {contact.map((entry, index) => (
            <React.Fragment key={index}>
              <Typography variant="body2">Phone: {entry.mobile}</Typography>
              <Typography variant="body2">
                Email:{" "}
                <Link
                  component="button"
                  type="button"
                  underline="hover"
                  data-testid="email-link"
                  onClick={() => {
                    setSelectedEmail(entry.email);
                    setMailOpen(true);
                  }}
                  sx={{ verticalAlign: "baseline" }}
                >
                  {entry.email}
                </Link>{" "}
                <Tooltip
                  title="Clicking on the email opens a list of email providers to send an email"
                  arrow
                  placement="right"
                  slotProps={yellowTooltipSlotProps}
                >
                  <Box
                    component="span"
                    role="img"
                    aria-label="About the email link"
                    data-testid="email-hint"
                    sx={{
                      display: "inline-flex",
                      verticalAlign: "middle",
                      color: "secondary.main",
                      cursor: "help",
                    }}
                  >
                    <ExclamationIcon />
                  </Box>
                </Tooltip>
              </Typography>
              <Typography variant="body2">
                LinkedIn:{" "}
                <Link
                  href={entry.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  underline="hover"
                  data-testid="linkedin-link"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    verticalAlign: "middle",
                  }}
                >
                  {entry.linkedin}
                  <RedirectIcon />
                </Link>
              </Typography>
            </React.Fragment>
          ))}
          <Typography variant="body2" sx={{ color: "text.secondary", pt: 1 }}>
            Looking for opportunities in Software Engineering, Backend
            Engineering, and Network Development.
          </Typography>
        </Stack>
      </Modal>
      <SmallModal
        open={mailOpen}
        onClose={handleMailClose}
        title="Send a mail via any of the following"
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{ justifyContent: "space-around", alignItems: "center", py: 1 }}
        >
          {mailProviders(selectedEmail).map((provider) => (
            <Tooltip key={provider.name} title={provider.name} arrow>
              <Link
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={provider.name}
                data-testid={"mail-" + provider.name.toLowerCase()}
                onClick={handleMailClose}
                sx={{
                  display: "inline-flex",
                  color: "text.secondary",
                  "&:hover": { color: "primary.main" },
                }}
              >
                {provider.icon}
              </Link>
            </Tooltip>
          ))}
        </Stack>
      </SmallModal>
    </>
  );
}
