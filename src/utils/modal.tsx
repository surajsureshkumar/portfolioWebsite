"use client";
import { Box, IconButton, Modal as MuiModal, Typography } from "@mui/material";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  // Near full width on phones, fixed width on larger screens.
  width: { xs: "92%", sm: 600 },
  maxHeight: "85vh",
  display: "flex",
  flexDirection: "column",
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  outline: "none",
};

// Reusable modal shell: a title bar with a close button on top and a
// scrollable content area below. MUI's Modal handles the rest of the
// behavior for us: Escape closes it, clicking the backdrop closes it,
// keyboard focus stays trapped inside, and page scrolling is locked.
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
  // A stable id derived from the title links the modal to its heading
  // for screen readers.
  const titleId = "modal-title-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <MuiModal open={open} onClose={onClose} aria-labelledby={titleId}>
      <Box sx={modalStyle}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 3,
            py: 2,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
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
            {/* Plain multiplication sign, avoids pulling in an icon package. */}
            <Typography component="span" sx={{ fontSize: 20, lineHeight: 1 }}>
              &#215;
            </Typography>
          </IconButton>
        </Box>
        <Box sx={{ overflowY: "auto", px: 3, py: 2.5 }}>{children}</Box>
      </Box>
    </MuiModal>
  );
}
