"use client";
import React from "react";
import {
  Box,
  ButtonBase,
  Link,
  Popover,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { SPLASH_TOTAL_MILLISECONDS } from "@/components/loading/LoadingScreen";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

const SECTIONS = [
  { id: "about-me", label: "About me" },
  { id: "work-experience", label: "Work experience" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "resume", label: "Resume" },
  { id: "education", label: "Education" },
];

const TOP_OFFSET = 0.22;
const SPY_LINE = 0.3;
const HINT_VISIBLE_MILLISECONDS = 3_500;

function MenuIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

export default function SectionNav() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const [active, setActive] = React.useState(SECTIONS[0].id);
  const [menuAnchor, setMenuAnchor] = React.useState<HTMLElement | null>(
    null
  );
  const [hintOpen, setHintOpen] = React.useState(false);
  const locked = React.useRef(false);
  const lockTimer = React.useRef(0);
  const desktopNav = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const element = desktopNav.current;
    if (!element) {
      return;
    }
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty(
        "--section-nav-right",
        Math.ceil(element.getBoundingClientRect().right) + "px"
      );
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--section-nav-right");
    };
  }, []);

  React.useEffect(() => {
    const show = window.setTimeout(
      () => setHintOpen(true),
      SPLASH_TOTAL_MILLISECONDS
    );
    const hide = window.setTimeout(
      () => setHintOpen(false),
      SPLASH_TOTAL_MILLISECONDS + HINT_VISIBLE_MILLISECONDS
    );
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (locked.current) {
        return;
      }
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(SECTIONS[SECTIONS.length - 1].id);
        return;
      }
      const line = window.innerHeight * SPY_LINE;
      let current = SECTIONS[0].id;
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = section.id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const timer = lockTimer;
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    setActive(id);
    locked.current = true;
    window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      locked.current = false;
    }, 1200);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const top =
      window.scrollY +
      target.getBoundingClientRect().top -
      window.innerHeight * TOP_OFFSET;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const links = (onNavigate?: () => void) =>
    SECTIONS.map((section) => (
      <Link
        key={section.id}
        href={"#" + section.id}
        onClick={(event) => {
          onNavigate?.();
          goTo(event, section.id);
        }}
        underline="none"
        aria-current={active === section.id ? "true" : undefined}
        sx={{
          color: active === section.id ? "text.primary" : "text.secondary",
          opacity: active === section.id ? 1 : 0.5,
          fontSize: "1.125rem",
          fontWeight: active === section.id ? 700 : 500,
          display: "inline-flex",
          alignItems: "center",
          gap: 1.25,
          transition: "opacity 240ms, color 240ms",
          "&:hover": { opacity: 1 },
        }}
      >
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            flexShrink: 0,
            color: (theme) =>
              theme.palette.mode === "light" ? "#DC2626" : "#FACC15",
            "& > span": {
              width: "0.45em",
              height: "0.45em",
              borderTop: "2px solid currentColor",
              borderRight: "2px solid currentColor",
              transform: "rotate(45deg)",
            },
            "& > span + span": { marginLeft: "-0.15em" },
          }}
        >
          <span />
          <span />
        </Box>
        {section.label}
      </Link>
    ));

  const glass = {
    border: "1px solid",
    borderColor: alpha(theme.palette.text.primary, 0.18),
    bgcolor: alpha(theme.palette.background.paper, 0.55),
    backdropFilter: "blur(12px) saturate(160%)",
    WebkitBackdropFilter: "blur(12px) saturate(160%)",
    boxShadow: "0 8px 24px " + alpha(theme.palette.common.black, 0.35),
  };

  return (
    <>
      <Box
        component="nav"
        ref={desktopNav}
        aria-label="Sections"
        sx={{
          position: "fixed",
          left: 48,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1200,
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 2,
        }}
      >
        {links()}
      </Box>
      <Tooltip
        open={isMobile && hintOpen && menuAnchor === null}
        title="Navbar"
        arrow
        placement="right"
        disableHoverListener
        disableFocusListener
        disableTouchListener
        slotProps={yellowTooltipSlotProps}
      >
        <ButtonBase
          onClick={(event) => setMenuAnchor(event.currentTarget)}
          aria-label="Open section navigation"
          aria-haspopup="true"
          aria-expanded={menuAnchor !== null}
          sx={{
            ...glass,
            position: "fixed",
            left: 16,
            bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
            zIndex: 1200,
            width: 48,
            height: 48,
            borderRadius: "50%",
            color: "text.primary",
            display: { xs: "inline-flex", lg: "none" },
          }}
        >
          <MenuIcon />
        </ButtonBase>
      </Tooltip>
      <Popover
        open={menuAnchor !== null}
        anchorEl={menuAnchor}
        onClose={() => setMenuAnchor(null)}
        anchorOrigin={{ vertical: "top", horizontal: "left" }}
        transformOrigin={{ vertical: "bottom", horizontal: "left" }}
        disableScrollLock
        slotProps={{
          paper: {
            sx: { ...glass, mt: -1, borderRadius: 4, backgroundImage: "none" },
          },
        }}
      >
        <Box
          component="nav"
          aria-label="Sections"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 2,
            px: 3,
            py: 2.5,
          }}
        >
          {links(() => setMenuAnchor(null))}
        </Box>
      </Popover>
    </>
  );
}
