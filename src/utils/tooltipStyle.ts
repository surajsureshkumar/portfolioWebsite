export const yellowTooltipSlotProps = {
  tooltip: {
    sx: {
      bgcolor: "secondary.main",
      color: "background.default",
      maxWidth: { xs: 160, md: "none" },
      whiteSpace: { xs: "normal", md: "nowrap" },
      fontSize: 13,
    },
  },
  arrow: { sx: { color: "secondary.main" } },
  popper: { popperOptions: { strategy: "fixed" as const } },
};
