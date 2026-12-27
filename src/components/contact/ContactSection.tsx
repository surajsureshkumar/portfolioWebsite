"use client";
import { Box, Stack, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { contact } from "@/data/contact";
import { alignWithAboutSx } from "@/utils/sectionTitle";
import { ContactDetails } from "./ContactDock";

export default function ContactSection() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  if (!isDesktop || !contact[0]) {
    return null;
  }

  return (
    <Box
      id="contact-section"
      sx={{
        mt: 6,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        scrollMarginTop: 24,
      }}
    >
      <Box sx={{ maxWidth: 640, width: "100%", textAlign: "left" }}>
        <Typography
          variant="h6"
          component="h2"
          sx={{ fontWeight: 700, mb: 2, ...alignWithAboutSx }}
        >
          Contact:
        </Typography>
        <Stack spacing={1.5} sx={{ pl: 4 }}>
          <ContactDetails inSection />
        </Stack>
      </Box>
    </Box>
  );
}
