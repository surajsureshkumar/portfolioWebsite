"use client";
import React from "react";
import { ButtonBase, Stack, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { ContactDetails } from "@/components/contact/ContactDock";
import SmallModal from "@/utils/smallModal";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

const HINT_VISIBLE_MILLISECONDS = 2_000;

export default function GetInTouchButton() {
  const [popupOpen, setPopupOpen] = React.useState(false);
  const [hintOpen, setHintOpen] = React.useState(false);

  React.useEffect(() => {
    if (!hintOpen) {
      return;
    }
    const timer = window.setTimeout(
      () => setHintOpen(false),
      HINT_VISIBLE_MILLISECONDS
    );
    return () => window.clearTimeout(timer);
  }, [hintOpen]);

  const handleClick = () => {
    const card = document.getElementById("contact");
    if (!card) {
      return;
    }
    const rect = card.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const partlyVisible = rect.top < viewportHeight && rect.bottom > 0;
    const fullyVisible = rect.top >= 0 && rect.bottom <= viewportHeight;

    if (fullyVisible) {
      setHintOpen(true);
      return;
    }
    if (partlyVisible) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      card.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
      return;
    }
    setPopupOpen(true);
  };

  return (
    <>
      <Tooltip
        open={hintOpen}
        title="Already at the contact card"
        arrow
        placement="bottom"
        disableHoverListener
        disableFocusListener
        disableTouchListener
        slotProps={yellowTooltipSlotProps}
      >
        <ButtonBase
          onClick={handleClick}
          data-testid="get-in-touch"
          sx={(theme) => ({
            position: "fixed",
            top: 16,
            left: 16,
            zIndex: 1200,
            display: { xs: "inline-flex", lg: "none" },
            height: 44,
            px: 2,
            borderRadius: 999,
            border: "2px solid",
            borderColor: theme.palette.text.primary,
            bgcolor: alpha(theme.palette.background.paper, 0.55),
            backdropFilter: "blur(12px) saturate(160%)",
            WebkitBackdropFilter: "blur(12px) saturate(160%)",
            color: "text.primary",
            fontSize: "0.9375rem",
            fontWeight: 600,
          })}
        >
          Get in touch
        </ButtonBase>
      </Tooltip>
      <SmallModal
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
        title="Get in touch"
      >
        <Stack spacing={1.5}>
          <ContactDetails />
        </Stack>
      </SmallModal>
    </>
  );
}
