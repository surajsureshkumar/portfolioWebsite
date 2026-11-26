"use client";
import { Box, IconButton, Modal as MuiModal, Typography } from "@mui/material";
import { alpha, Theme } from "@mui/material/styles";
const modalStyle = (theme: Theme) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "92%", sm: "37.5rem" },
  maxWidth: "calc(100vw - 32px)",
  maxHeight: "85vh",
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
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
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
      <Box sx={modalStyle}>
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
            px: 3,
            py: 2.5,
          }}
        >
          {children}
        </Box>
      </Box>
    </MuiModal>
  );
}
