"use client";
import React from "react";
import { ButtonBase, Stack } from "@mui/material";
import ContactDetails from "@/components/contact/ContactDetails";
import { pillGlass } from "@/utils/glassStyle";
import SmallModal from "@/utils/smallModal";

export default function GetInTouchButton() {
  const [popupOpen, setPopupOpen] = React.useState(false);

  return (
    <>
      <ButtonBase
        onClick={() => setPopupOpen(true)}
        data-testid="get-in-touch"
        sx={(theme) => ({
          ...pillGlass(theme),
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 1200,
          display: { xs: "inline-flex", lg: "none" },
          height: 44,
          px: 2,
          borderRadius: 999,
          color: "text.primary",
          fontSize: "0.9375rem",
          fontWeight: 600,
        })}
      >
        Get in touch
      </ButtonBase>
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
