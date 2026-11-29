"use client";
import { Box, IconButton, Modal as MuiModal, Typography } from "@mui/material";
import { alpha, Theme } from "@mui/material/styles";
const modalStyle = (theme: Theme, wide: boolean) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: wide
    ? "min(calc((96vh - 116px) * 0.7727 + 2rem), 96vw)"
    : { xs: "92%", sm: "37.5rem" },
  maxWidth: wide ? "96vw" : "calc(100vw - 32px)",
  maxHeight: wide ? "98vh" : "85vh",
  display: "flex",
  flexDirection: "column",
  bgcolor: alpha(theme.palette.background.paper, 0.55),
  backgroundImage:
    "linear-gradient(" +
    alpha(theme.palette.common.white, 0.08) +
    ", transparent 45%)",
  backdropFilter: "blur(18px) saturate(160%)",
  WebkitBackdropFilter: "blur(18px) saturate(160%)",
  border: "1px solid",
  borderColor: alpha(theme.palette.common.white, 0.14),
  borderRadius: 3,
  boxShadow: "0 24px 60px " + alpha(theme.palette.common.black, 0.5),
  outline: "none",
});
export default function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  const titleId = "modal-title-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <MuiModal
      open={open}
      onClose={onClose}
      aria-labelledby={titleId}
      slotProps={{
        backdrop: {
          sx: (theme) => ({
            backgroundColor: alpha(theme.palette.background.default, 0.4),
          }),
        },
      }}
    >
      <Box sx={(theme) => modalStyle(theme, wide)}>
        <Box
          sx={(theme) => ({
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 3,
            py: 2,
            borderBottom: "1px solid",
            borderColor: alpha(theme.palette.common.white, 0.1),
          })}
        >
          <Typography
            id={titleId}
            variant="h6"
            component="h2"
            sx={{ fontWeight: 600 }}
          >
            {title}
          </Typography>
          <IconButton
            onClick={onClose}
            aria-label="Close"
            size="small"
            sx={{ color: "text.secondary" }}
          >
            <Typography
              component="span"
              sx={{ fontSize: "1.25rem", lineHeight: 1 }}
            >
              &#215;
            </Typography>
          </IconButton>
        </Box>
        <Box
          sx={{
            overflowY: "auto",
            overflowX: "hidden",
            overflowWrap: "anywhere",
            px: wide ? 1.5 : 3,
            py: wide ? 1 : 2.5,
          }}
        >
          {children}
        </Box>
      </Box>
    </MuiModal>
  );
}
