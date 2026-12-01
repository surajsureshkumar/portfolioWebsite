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
  const innerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const element = ref.current;
    const inner = innerRef.current;
    if (!element || !inner) {
      return;
    }
    if (!("IntersectionObserver" in window)) {
      inner.dataset.reveal = "visible";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inner.dataset.reveal = entry.isIntersecting ? "visible" : "hidden";
        }
      },
      { threshold: 0, rootMargin: "-15% 0px -15% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Box ref={ref} id={id} sx={sx}>
      <Box ref={innerRef} data-reveal="hidden">
        {children}
      </Box>
    </Box>
  );
}
