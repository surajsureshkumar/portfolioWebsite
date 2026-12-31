"use client";
import React from "react";
import { Box, ButtonBase, Link, Popover, Tooltip, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { getSplashMilliseconds } from "@/components/loading/LoadingScreen";
import { MenuIcon } from "@/icons/uiIcons";
import { panelGlass } from "@/utils/glassStyle";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

const SECTIONS = [
  { id: "about-me", label: "About me" },
  { id: "work-experience", label: "Work experience" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "resume", label: "Resume" },
  { id: "education", label: "Education" },
];

const DESKTOP_SECTIONS = [
  ...SECTIONS,
  { id: "contact-section", label: "Contact" },
];

const TOP_OFFSET = 0.22;
const SPY_LINE = 0.3;
const HINT_VISIBLE_MILLISECONDS = 3_500;

export default function SectionNav() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const [active, setActive] = React.useState<string | null>(SECTIONS[0].id);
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
    const delay = getSplashMilliseconds();
    const show = window.setTimeout(() => setHintOpen(true), delay);
    const hide = window.setTimeout(
      () => setHintOpen(false),
      delay + HINT_VISIBLE_MILLISECONDS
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
      const viewportHeight = window.innerHeight;
      const remaining =
        document.documentElement.scrollHeight - window.scrollY - viewportHeight;
      const nearEnd = Math.min(Math.max(1 - remaining / viewportHeight, 0), 1);
      const line = viewportHeight * (SPY_LINE + (1 - SPY_LINE) * nearEnd);
      let current: string | null = null;
      for (const section of DESKTOP_SECTIONS) {
        const heading = document
          .getElementById(section.id)
          ?.querySelector("h2")
          ?.getBoundingClientRect();
        if (!heading || heading.top < 0 || heading.bottom > viewportHeight) {
          continue;
        }
        if (current === null || heading.top <= line) {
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

  React.useEffect(() => {
    if (active === null) {
      return;
    }
    const element = document.getElementById(active);
    element?.setAttribute("data-active-section", "true");
    return () => element?.removeAttribute("data-active-section");
  }, [active]);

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

  const links = (sections: typeof SECTIONS, onNavigate?: () => void) =>
    sections.map((section) => (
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
              theme.palette.mode === "light" ? "#b91c1c" : "#FACC15",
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
        {links(DESKTOP_SECTIONS)}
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
            ...panelGlass(theme),
            position: "fixed",
            left: 16,
            top: 72,
            zIndex: 1200,
            width: 44,
            height: 44,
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
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        disableScrollLock
        slotProps={{
          paper: {
            sx: {
              ...panelGlass(theme),
              mt: 1,
              borderRadius: 4,
              backgroundImage: "none",
            },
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
          {links(SECTIONS, () => setMenuAnchor(null))}
        </Box>
      </Popover>
    </>
  );
}
