export const yellowTooltipSlotProps = {
  tooltip: {
    sx: {
      bgcolor: "secondary.main",
      color: "background.default",
      maxWidth: "none",
      whiteSpace: "nowrap",
      fontSize: 13,
    },
  },
  arrow: { sx: { color: "secondary.main" } },
  popper: { popperOptions: { strategy: "fixed" as const } },
};
