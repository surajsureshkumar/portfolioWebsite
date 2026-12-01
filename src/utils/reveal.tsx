"use client";
import React from "react";
import { Box } from "@mui/material";

export default function Reveal({
  children,
  sx,
  id,
}: {
  children: React.ReactNode;
  sx?: object;
  id?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    if (!("IntersectionObserver" in window)) {
      element.dataset.reveal = "visible";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          element.dataset.reveal = entry.isIntersecting ? "visible" : "hidden";
        }
      },
      { threshold: 0, rootMargin: "-15% 0px -15% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Box ref={ref} id={id} data-reveal="hidden" sx={sx}>
      {children}
    </Box>
  );
}
