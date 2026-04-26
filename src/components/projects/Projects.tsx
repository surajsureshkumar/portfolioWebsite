"use client";
import { projects } from "@/data/projects";
import Modal from "@/utils/modal";
import { Button } from "@mui/material";
import React from "react";

export default function Projects() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleOpen}>Projects</Button>
      <Modal open={open} onClose={handleClose}></Modal>
    </div>
  );
}
