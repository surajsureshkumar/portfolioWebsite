"use client";
import React from "react";
import { Box, ButtonBase, Tooltip } from "@mui/material";
import { useThemeMode } from "@/app/providers";
import { TEXT_SCALES } from "@/preferences";
import { pillGlass } from "@/utils/glassStyle";
import { yellowTooltipSlotProps } from "@/utils/tooltipStyle";

const SEGMENT = 34;
const HINT_TEXT = "Typography and Text Adjustments";
const HINT_GAP = 6;

function LetterIcon({ size, bold }: { size: number; bold?: boolean }) {
  return (
    <Box
      component="span"
      sx={{
        fontSize: size,
        fontWeight: bold ? 800 : 600,
        lineHeight: 1,
      }}
    >
      A
    </Box>
  );
}

export default function TypographyControls({
  hintOpen,
}: {
  hintOpen: boolean;
}) {
  const { textScale, setTextScale, dyslexicFont, setDyslexicFont } =
    useThemeMode();
  const [hintShift, setHintShift] = React.useState(0);
  const barRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!hintOpen) {
      return;
    }
    let frame = 0;
    const measure = () => {
      const bar = barRef.current?.getBoundingClientRect();
      const ownHint = document
        .querySelector(".typography-hint")
        ?.getBoundingClientRect();
      if (bar && ownHint) {
        const themeHint = document
          .querySelector(".theme-hint")
          ?.getBoundingClientRect();
        const centeredTop = bar.top + bar.height / 2 - ownHint.height / 2;
        setHintShift(
          themeHint
            ? Math.max(0, Math.ceil(themeHint.bottom + HINT_GAP - centeredTop))
            : 0
        );
      }
      frame = window.requestAnimationFrame(measure);
    };
    frame = window.requestAnimationFrame(measure);
    return () => window.cancelAnimationFrame(frame);
  }, [hintOpen]);

  const index = TEXT_SCALES.indexOf(textScale);
  const atSmallest = index <= 0;
  const atLargest = index >= TEXT_SCALES.length - 1;

  const step = (direction: number) => {
    const next = Math.min(
      Math.max(index + direction, 0),
      TEXT_SCALES.length - 1
    );
    setTextScale(TEXT_SCALES[next]);
  };

  const buttonSx = {
    width: SEGMENT,
    height: SEGMENT,
    borderRadius: "50%",
    color: "text.secondary",
    "&:hover": { color: "text.primary" },
    "&.Mui-disabled": { opacity: 0.35 },
  };

  return (
    <Tooltip
      open={hintOpen}
      title={HINT_TEXT}
      arrow
      placement="left"
      disableHoverListener
      disableFocusListener
      disableTouchListener
      slotProps={{
        tooltip: {
          ...yellowTooltipSlotProps.tooltip,
          className: "typography-hint",
        },
        arrow: yellowTooltipSlotProps.arrow,
        popper: {
          ...yellowTooltipSlotProps.popper,
          sx: { display: { xs: "none", sm: "block" } },
          modifiers: [
            { name: "offset", options: { offset: [hintShift, 0] } },
          ],
        },
      }}
    >
      <Box
        ref={barRef}
        sx={(theme) => ({
          ...pillGlass(theme),
          display: "inline-flex",
          alignItems: "center",
          p: "3px",
          borderRadius: 999,
        })}
      >
        <Tooltip title="Smaller text" arrow>
          <Box component="span" sx={{ display: "inline-flex" }}>
            <ButtonBase
              onClick={() => step(-1)}
              disabled={atSmallest}
              aria-label="Decrease text size"
              sx={buttonSx}
            >
              <LetterIcon size={12} />
            </ButtonBase>
          </Box>
        </Tooltip>
        <Tooltip title={"Text size " + textScale + "%"} arrow>
          <Box
            component="span"
            aria-live="polite"
            sx={{
              minWidth: 42,
              textAlign: "center",
              fontSize: 12,
              fontWeight: 600,
              color: "text.primary",
            }}
          >
            {textScale}%
          </Box>
        </Tooltip>
        <Tooltip title="Larger text" arrow>
          <Box component="span" sx={{ display: "inline-flex" }}>
            <ButtonBase
              onClick={() => step(1)}
              disabled={atLargest}
              aria-label="Increase text size"
              sx={buttonSx}
            >
              <LetterIcon size={19} />
            </ButtonBase>
          </Box>
        </Tooltip>
        <Tooltip
          title={
            dyslexicFont
              ? "Switch back to the standard font"
              : "Switch to a dyslexia friendly font"
          }
          arrow
        >
          <ButtonBase
            onClick={() => setDyslexicFont(!dyslexicFont)}
            aria-pressed={dyslexicFont}
            aria-label="Dyslexia friendly font"
            sx={{
              ...buttonSx,
              ml: "2px",
              bgcolor: dyslexicFont ? "text.primary" : "transparent",
              color: dyslexicFont ? "background.paper" : "text.secondary",
              "&:hover": {
                color: dyslexicFont ? "background.paper" : "text.primary",
              },
            }}
          >
            <Box
              component="span"
              sx={{ fontSize: 14, fontWeight: 800, lineHeight: 1 }}
            >
              Aa
            </Box>
          </ButtonBase>
        </Tooltip>
      </Box>
    </Tooltip>
  );
}
