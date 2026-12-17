import { alpha, Theme } from "@mui/material/styles";

const glassBase = (theme: Theme) => ({
  bgcolor: alpha(theme.palette.background.paper, 0.55),
  backdropFilter: "blur(12px) saturate(160%)",
  WebkitBackdropFilter: "blur(12px) saturate(160%)",
});

export const panelGlass = (theme: Theme) => ({
  ...glassBase(theme),
  border: "1px solid",
  borderColor: alpha(theme.palette.text.primary, 0.18),
  boxShadow: "0 8px 24px " + alpha(theme.palette.common.black, 0.35),
});

export const pillGlass = (theme: Theme) => ({
  ...glassBase(theme),
  border: "2px solid",
  borderColor: theme.palette.text.primary,
});
