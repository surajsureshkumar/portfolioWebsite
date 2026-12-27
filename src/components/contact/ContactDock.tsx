"use client";
import React from "react";
import {
  Box,
  IconButton,
  Link,
  Stack,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { contact } from "@/data/contact";
import { GmailIcon, OutlookIcon, ProtonIcon, WhatsAppIcon, YahooIcon } from "@/icons/brandIcons";
import RedirectIcon from "@/icons/redirectIcon";
import {
  CheckIcon,
  CopyIcon,
  ExclamationIcon,
  MailIcon,
  PhoneIcon,
} from "@/icons/uiIcons";
import { panelGlass } from "@/utils/glassStyle";
import SmallModal from "@/utils/smallModal";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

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

export default function ContactDock() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  if (!isMobile || !contact[0]) {
    return null;
  }

  return (
    <Box
      id="contact"
      aria-label="Contact details"
      sx={(theme) => ({
        ...panelGlass(theme),
        zIndex: 1200,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        px: 2,
        py: 2.5,
        borderRadius: 4,
        maxWidth: "calc(100vw - 32px)",
      })}
    >
      <ContactDetails />
    </Box>
  );
}

export function ContactDetails({
  inSection = false,
}: {
  inSection?: boolean;
}) {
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
      {entry.whatsapp !== "" && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          {inSection && <PhoneIcon />}
          <Tooltip
            title="Message me on WhatsApp (opens in a new tab)"
            arrow
            placement="top"
          >
            <Link
              href={entry.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message me on WhatsApp"
              data-testid="whatsapp-link"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.25,
                color: (theme) =>
                  theme.palette.mode === "light" ? "#166534" : "#25D366",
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
          {inSection && <MailIcon />}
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
            placement={inSection ? "bottom" : "top"}
            slotProps={yellowTooltipSlotProps}
          >
            <Box
              component="span"
              role="img"
              aria-label="About the email link"
              data-testid="email-hint"
              sx={{
                display: { xs: "none", md: "inline-flex" },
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
                  "@media (hover: hover)": {
                    "&:hover": { color: "secondary.main" },
                  },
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
