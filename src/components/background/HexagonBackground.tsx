"use client";
import React from "react";
import { useTheme } from "@mui/material/styles";
import { waveColorPool } from "@/theme";

// Size of each hexagon and the look of the wave. Tune these to taste.
const HEXAGON_RADIUS = 36;
// How fast the wave front travels, in pixels per second.
const WAVE_SPEED = 320;
// How wide the glowing band around the wave front is, in pixels.
const WAVE_WIDTH = 90;
// Quiet gap after each wave finishes, in pixels of travel.
const WAVE_GAP = 150;
// How visible the resting grid is (0 = invisible, 1 = solid).
const BASE_ALPHA = 0.07;
// How bright a hexagon gets at the center of the wave.
const PEAK_STROKE_ALPHA = 0.55;
const PEAK_FILL_ALPHA = 0.12;

// Turns a "#rrggbb" color into its red, green, blue parts so the
// canvas can draw it at different opacities. Falls back to the site's
// sky blue if the string is not a 6 digit hex color.
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const match = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) {
    return { r: 56, g: 189, b: 248 };
  }
  const value = parseInt(match[1], 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

// Traces one pointy top hexagon centered at (cx, cy).
function traceHexagon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number
) {
  ctx.beginPath();
  for (let corner = 0; corner < 6; corner++) {
    const angle = (Math.PI / 180) * (60 * corner + 30);
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    if (corner === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.closePath();
}

// Full screen animated background: a honeycomb of faint hexagons with
// a diagonal wave sweeping across it. Each sweep carries the next
// color from the pool in src/theme.ts and repaints the grid with it
// as it passes: hexagons behind the front stay in the new color,
// hexagons ahead of it still show the previous one, and the front
// itself glows brightly like reflectors catching a light.
//
// Hydration safe because the server only renders an empty <canvas>.
// All drawing happens inside useEffect, which never runs on the
// server, so server and client HTML always match.
export default function HexagonBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const theme = useTheme();
  const baseColor = theme.palette.primary.main;

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      // Edge case: a very old browser without canvas 2d support.
      // The background simply stays empty and the site still works.
      return;
    }

    // The pool of colors the grid rotates through. If the pool is
    // ever emptied, everything falls back to the primary color.
    const pool = (waveColorPool.length > 0 ? waveColorPool : [baseColor]).map(
      hexToRgb
    );

    // Page elements that catch the wave color as the front passes
    // them (see src/utils/waveHighlight.ts). Collected once: they all
    // exist by the time this effect runs.
    const highlightTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-wave-highlight]")
    );

    // Each hexagon keeps its center and its position along the wave
    // direction (the diagonal), so the animation loop only does cheap
    // math per frame.
    let hexagons: { x: number; y: number; alongWave: number }[] = [];
    let width = 0;
    let height = 0;
    let travelDistance = 0;
    let animationFrame = 0;
    const startTime = performance.now();

    const buildGrid = () => {
      // Match the canvas to the screen, scaled for sharp rendering
      // on high density displays.
      const pixelRatio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      // Honeycomb layout: rows are 1.5 radii apart and every other
      // row shifts half a hexagon sideways.
      hexagons = [];
      const hexWidth = Math.sqrt(3) * HEXAGON_RADIUS;
      const rowHeight = 1.5 * HEXAGON_RADIUS;
      let row = 0;
      for (let y = -HEXAGON_RADIUS; y < height + HEXAGON_RADIUS; y += rowHeight) {
        const rowOffset = row % 2 === 0 ? 0 : hexWidth / 2;
        for (let x = -hexWidth; x < width + hexWidth; x += hexWidth) {
          const cx = x + rowOffset;
          hexagons.push({ x: cx, y, alongWave: (cx + y) / Math.SQRT2 });
        }
        row++;
      }

      // One full cycle: cross the whole diagonal, then a quiet gap.
      travelDistance = (width + height) / Math.SQRT2 + WAVE_GAP;
    };

    const drawFrame = (
      waveFront: number,
      previous: { r: number; g: number; b: number },
      current: { r: number; g: number; b: number }
    ) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      for (const hexagon of hexagons) {
        // 1 at the wave front, falling off smoothly on both sides.
        const distance = hexagon.alongWave - waveFront;
        const intensity = Math.exp(
          -(distance * distance) / (2 * WAVE_WIDTH * WAVE_WIDTH)
        );

        // Hexagons the wave has already passed keep the new color.
        // Hexagons ahead of the front still show the previous color,
        // blending into the new one as the front approaches.
        let r: number;
        let g: number;
        let b: number;
        if (distance <= 0) {
          r = current.r;
          g = current.g;
          b = current.b;
        } else {
          r = Math.round(previous.r + (current.r - previous.r) * intensity);
          g = Math.round(previous.g + (current.g - previous.g) * intensity);
          b = Math.round(previous.b + (current.b - previous.b) * intensity);
        }

        traceHexagon(ctx, hexagon.x, hexagon.y, HEXAGON_RADIUS - 2);
        if (intensity > 0.01) {
          ctx.fillStyle =
            "rgba(" + r + "," + g + "," + b + "," + intensity * PEAK_FILL_ALPHA + ")";
          ctx.fill();
        }
        const strokeAlpha =
          BASE_ALPHA + intensity * (PEAK_STROKE_ALPHA - BASE_ALPHA);
        ctx.strokeStyle = "rgba(" + r + "," + g + "," + b + "," + strokeAlpha + ")";
        ctx.stroke();
      }
    };

    // Gives each opted in page element the same treatment a hexagon
    // gets: full wave color at the front, fading back to its normal
    // color on both sides. Positions are measured every frame, so it
    // stays correct after scrolling or layout changes.
    const paintHighlights = (
      waveFront: number,
      current: { r: number; g: number; b: number }
    ) => {
      document.documentElement.style.setProperty(
        "--wave-color",
        "rgb(" + current.r + "," + current.g + "," + current.b + ")"
      );
      for (const element of highlightTargets) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const alongWave = (centerX + centerY) / Math.SQRT2;
        const distance = alongWave - waveFront;
        const intensity = Math.exp(
          -(distance * distance) / (2 * WAVE_WIDTH * WAVE_WIDTH)
        );
        element.style.setProperty(
          "--wave-intensity",
          intensity < 0.01 ? "0" : intensity.toFixed(3)
        );
      }
    };

    // Visitors who ask their system for less motion get the still
    // grid with no wave.
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const animate = (now: number) => {
      // The first frame's timestamp is the moment the browser began
      // that frame, which can be slightly before this effect ran. Left
      // negative, it would index the color pool at -1 and hand drawing
      // an undefined color.
      const elapsedSeconds = Math.max(0, (now - startTime) / 1000);
      const totalTravel = elapsedSeconds * WAVE_SPEED;
      // Which sweep we are on decides the color pair: the grid still
      // wears the previous sweep's color, and this sweep paints the
      // current one over it.
      const sweepNumber = Math.floor(totalTravel / travelDistance);
      const current = pool[sweepNumber % pool.length];
      const previous = pool[(sweepNumber + pool.length - 1) % pool.length];
      // Start off screen, sweep across, wrap around after the gap.
      const waveFront = (totalTravel % travelDistance) - 3 * WAVE_WIDTH;
      drawFrame(waveFront, previous, current);
      paintHighlights(waveFront, current);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const drawStill = () => {
      // A wave front far off screen means every hexagon is at rest,
      // all wearing the same color.
      drawFrame(-100000, pool[0], pool[0]);
    };

    const handleResize = () => {
      buildGrid();
      if (reducedMotion) {
        drawStill();
      }
    };

    buildGrid();
    if (reducedMotion) {
      drawStill();
    } else {
      animationFrame = window.requestAnimationFrame(animate);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleResize);
      // Leave every element back in its normal color.
      for (const element of highlightTargets) {
        element.style.setProperty("--wave-intensity", "0");
      }
    };
  }, [baseColor]);

  return (
    <canvas
      ref={canvasRef}
      // Decorative only: screen readers skip it, clicks pass through.
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
