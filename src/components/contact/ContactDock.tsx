"use client";
import React from "react";
import {
  Box,
  IconButton,
  Link,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { contact } from "@/data/contact";
import {
  GmailIcon,
  OutlookIcon,
  ProtonIcon,
  WhatsAppIcon,
  YahooIcon,
} from "@/utils/brandIcons";
import RedirectIcon from "@/utils/redirectIcon";
import SmallModal from "@/utils/smallModal";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

const COUNTRY_CODE = "91";

const whatsappLink = (mobile: string) =>
  "https://wa.me/" + COUNTRY_CODE + mobile.replace(/\D/g, "");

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
      width="16"
      height="16"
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

function CopyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function ContactDock() {
  if (!contact[0]) {
    return null;
  }

  return (
    <Box
      id="contact"
      aria-label="Contact details"
      sx={(theme) => ({
        position: { xs: "static", lg: "fixed" },
        bottom: 16,
        right: 16,
        zIndex: 1200,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        px: { xs: 2, lg: 3 },
        py: 2.5,
        borderRadius: 4,
        border: "1px solid",
        borderColor: alpha(theme.palette.text.primary, 0.18),
        bgcolor: alpha(theme.palette.background.paper, 0.55),
        backdropFilter: "blur(12px) saturate(160%)",
        WebkitBackdropFilter: "blur(12px) saturate(160%)",
        boxShadow: "0 8px 24px " + alpha(theme.palette.common.black, 0.35),
        maxWidth: "calc(100vw - 32px)",
      })}
    >
      <ContactDetails />
    </Box>
  );
}

export function ContactDetails() {
  const entry = contact[0];
  const [mailOpen, setMailOpen] = React.useState(false);
  const [copied, setCopied] = React.useState("");

  React.useEffect(() => {
    if (copied === "") {
      return;
    }
    const timer = window.setTimeout(() => setCopied(""), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!entry) {
    return null;
  }

  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
    } catch {
      setCopied("");
    }
  };

  const copyButton = (key: string, value: string, label: string) => (
    <Tooltip title={copied === key ? "Copied" : label} arrow placement="top">
      <IconButton
        size="small"
        onClick={() => copy(key, value)}
        aria-label={label}
        data-testid={"copy-" + key}
        sx={{ color: copied === key ? "success.main" : "text.secondary" }}
      >
        {copied === key ? <CheckIcon /> : <CopyIcon />}
      </IconButton>
    </Tooltip>
  );

  return (
    <>
      {entry.mobile !== "" && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography variant="body2">
            {"+" + COUNTRY_CODE + " " + entry.mobile}
          </Typography>
          {copyButton("phone", entry.mobile, "Copy phone number")}
          <Tooltip
            title="Message me on WhatsApp (opens in a new tab)"
            arrow
            placement="top"
          >
            <Link
              href={whatsappLink(entry.mobile)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message me on WhatsApp"
              data-testid="whatsapp-link"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.25,
                color: "#25D366",
                "&:hover": { opacity: 0.8 },
              }}
            >
              <WhatsAppIcon size={20} />
              <RedirectIcon size={11} />
            </Link>
          </Tooltip>
        </Stack>
      )}
      {entry.email !== "" && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Link
            component="button"
            type="button"
            underline="hover"
            data-testid="email-link"
            onClick={() => setMailOpen(true)}
            sx={{
              typography: "body2",
              minWidth: 0,
              overflowWrap: { xs: "anywhere", lg: "normal" },
            }}
          >
            {entry.email}
          </Link>
          <Tooltip
            title="Clicking on the email opens a list of email providers to send an email"
            arrow
            placement="top"
            slotProps={yellowTooltipSlotProps}
          >
            <Box
              component="span"
              role="img"
              aria-label="About the email link"
              data-testid="email-hint"
              sx={{
                display: "inline-flex",
                color: "secondary.main",
                cursor: "help",
              }}
            >
              <ExclamationIcon />
            </Box>
          </Tooltip>
          {copyButton("email", entry.email, "Copy email address")}
        </Stack>
      )}
      <SmallModal
        open={mailOpen}
        onClose={() => setMailOpen(false)}
        title="Send a mail via any of the following"
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{ justifyContent: "space-around", alignItems: "center", py: 1 }}
        >
          {mailProviders(entry.email).map((provider) => (
            <Tooltip key={provider.name} title={provider.name} arrow>
              <Link
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={provider.name}
                data-testid={"mail-" + provider.name.toLowerCase()}
                onClick={() => setMailOpen(false)}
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
