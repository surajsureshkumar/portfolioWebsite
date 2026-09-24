"use client";
import React from "react";

// Text drawn onto a canvas and then torn into horizontal slices, each
// nudged sideways by a random amount every frame, so it reads like a
// picture with bad reception. Hovering it makes the tearing worse.
//
// Ported from the React Bits FuzzyText component, kept to the
// horizontal effect and hover behavior this site uses.
export default function FuzzyText({
  children,
  fontSize = "clamp(4rem, 18vw, 10rem)",
  fontWeight = 900,
  // "inherit" reads the color and font the canvas inherits from the
  // page, so this matches the surrounding text without repeating the
  // theme's values here.
  color = "inherit",
  enableHover = true,
  baseIntensity = 0.18,
  hoverIntensity = 0.5,
  fuzzRange = 30,
  fps = 60,
}: {
  children: string;
  fontSize?: number | string;
  fontWeight?: number;
  color?: string;
  enableHover?: boolean;
  baseIntensity?: number;
  hoverIntensity?: number;
  fuzzRange?: number;
  fps?: number;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      // Edge case: a very old browser without canvas 2d support. The
      // page still works, the heading is just missing.
      return;
    }

    let cancelled = false;
    let animationFrame = 0;
    let removeListeners = () => {};

    const init = async () => {
      const computed = window.getComputedStyle(canvas);
      const family = computed.fontFamily || "sans-serif";
      const fill = color === "inherit" ? computed.color : color;
      const sizeText = typeof fontSize === "number" ? fontSize + "px" : fontSize;
      const font = fontWeight + " " + sizeText + " " + family;

      // Measuring before the font has loaded gives the metrics of
      // whatever fallback is in place, which would size the canvas
      // wrongly.
      try {
        await document.fonts.load(font);
      } catch {
        await document.fonts.ready;
      }
      if (cancelled) {
        return;
      }

      let pixelSize: number;
      if (typeof fontSize === "number") {
        pixelSize = fontSize;
      } else {
        // clamp() and vw units only resolve against a real element.
        const probe = document.createElement("span");
        probe.style.fontSize = fontSize;
        document.body.appendChild(probe);
        pixelSize = parseFloat(window.getComputedStyle(probe).fontSize);
        document.body.removeChild(probe);
      }

      // The text is drawn once here and then only ever copied, so the
      // per frame work is a handful of cheap blits.
      const source = document.createElement("canvas");
      const sourceCtx = source.getContext("2d");
      if (!sourceCtx) {
        return;
      }
      sourceCtx.font = font;
      sourceCtx.textBaseline = "alphabetic";

      const metrics = sourceCtx.measureText(children);
      const left = metrics.actualBoundingBoxLeft ?? 0;
      const right = metrics.actualBoundingBoxRight ?? metrics.width;
      const ascent = metrics.actualBoundingBoxAscent ?? pixelSize;
      const descent = metrics.actualBoundingBoxDescent ?? pixelSize * 0.2;
      const textWidth = Math.ceil(left + right);
      const textHeight = Math.ceil(ascent + descent);

      const sidePadding = 10;
      const sourceWidth = textWidth + sidePadding;
      source.width = sourceWidth;
      source.height = textHeight;
      // Resizing a canvas resets its context, so the font has to be
      // set again before drawing.
      sourceCtx.font = font;
      sourceCtx.textBaseline = "alphabetic";
      sourceCtx.fillStyle = fill;
      sourceCtx.fillText(children, sidePadding / 2 - left, ascent);

      // Room on both sides for slices that wander outside the text.
      const margin = fuzzRange + 20;
      canvas.width = sourceWidth + margin * 2;
      canvas.height = textHeight;
      ctx.translate(margin, 0);

      const drawSlices = (intensity: number) => {
        ctx.clearRect(-margin, 0, canvas.width, canvas.height);
        for (let row = 0; row < textHeight; row++) {
          const shift = Math.floor(
            intensity * (Math.random() - 0.5) * fuzzRange
          );
          ctx.drawImage(
            source,
            0,
            row,
            sourceWidth,
            1,
            shift,
            row,
            sourceWidth,
            1
          );
        }
      };

      // Visitors who ask their system for less motion get the text
      // drawn once, straight and still.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        drawSlices(0);
        return;
      }

      let hovering = false;
      let lastFrame = 0;
      const frameGap = 1000 / fps;

      const run = (now: number) => {
        if (cancelled) {
          return;
        }
        if (now - lastFrame >= frameGap) {
          lastFrame = now;
          drawSlices(hovering ? hoverIntensity : baseIntensity);
        }
        animationFrame = window.requestAnimationFrame(run);
      };
      animationFrame = window.requestAnimationFrame(run);

      if (enableHover) {
        // Only the text itself reacts, not the empty margins around it.
        const textLeft = margin + sidePadding / 2;
        const textRight = textLeft + textWidth;
        const handleMove = (event: MouseEvent) => {
          const rect = canvas.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          hovering = x >= textLeft && x <= textRight && y >= 0 && y <= rect.height;
        };
        const handleLeave = () => {
          hovering = false;
        };
        canvas.addEventListener("mousemove", handleMove);
        canvas.addEventListener("mouseleave", handleLeave);
        removeListeners = () => {
          canvas.removeEventListener("mousemove", handleMove);
          canvas.removeEventListener("mouseleave", handleLeave);
        };
      }
    };

    init();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrame);
      removeListeners();
    };
  }, [
    children,
    fontSize,
    fontWeight,
    color,
    enableHover,
    baseIntensity,
    hoverIntensity,
    fuzzRange,
    fps,
  ]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={children}
      style={{ maxWidth: "100%", height: "auto" }}
    />
  );
}
