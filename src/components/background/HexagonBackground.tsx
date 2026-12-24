"use client";
import React from "react";
import { useTheme } from "@mui/material/styles";
import { waveColorPoolFor } from "@/theme";
import { useThemeMode } from "@/app/providers";
const HEXAGON_RADIUS = 36;
const MIN_HEXAGON_RADIUS = 16;
const MOBILE_BREAKPOINT = 900;
const MOBILE_RADIUS_DIVISOR = 18;
function hexagonRadiusFor(viewportWidth: number): number {
  if (viewportWidth >= MOBILE_BREAKPOINT) {
    return HEXAGON_RADIUS;
  }
  return Math.max(
    MIN_HEXAGON_RADIUS,
    Math.min(HEXAGON_RADIUS, viewportWidth / MOBILE_RADIUS_DIVISOR)
  );
}
const WAVE_SPEED = 320;
const WAVE_WIDTH = 90;
const WAVE_GAP = 150;
const MAX_FRAME_SECONDS = 0.1;
const BASE_ALPHA = 0.15;
const RESTING_COLOR = "#b45309";
const PEAK_STROKE_ALPHA = 0.55;
const PEAK_FILL_ALPHA = 0.12;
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
export default function HexagonBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const theme = useTheme();
  const baseColor = theme.palette.primary.main;
  const { mode } = useThemeMode();
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }
    const resting = hexToRgb(RESTING_COLOR);
    const modePool = waveColorPoolFor(mode);
    const pool = (modePool.length > 0 ? modePool : [baseColor]).map(
      hexToRgb
    );
    let highlightTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-wave-highlight]")
    );
    const refreshHighlightTargets = () => {
      highlightTargets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-wave-highlight]")
      );
    };
    const targetObserver = new MutationObserver(refreshHighlightTargets);
    targetObserver.observe(document.body, { childList: true, subtree: true });
    let hexagons: { x: number; y: number; alongWave: number }[] = [];
    let width = 0;
    let height = 0;
    let travelDistance = 0;
    let radius = HEXAGON_RADIUS;
    let animationFrame = 0;
    let sweepNumber = 0;
    let sweepProgress = 0;
    let lastFrameTime: number | null = null;
    const buildGrid = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      hexagons = [];
      radius = hexagonRadiusFor(width);
      const hexWidth = Math.sqrt(3) * radius;
      const rowHeight = 1.5 * radius;
      let row = 0;
      for (let y = -radius; y < height + radius; y += rowHeight) {
        const rowOffset = row % 2 === 0 ? 0 : hexWidth / 2;
        for (let x = -hexWidth; x < width + hexWidth; x += hexWidth) {
          const cx = x + rowOffset;
          hexagons.push({ x: cx, y, alongWave: (cx + y) / Math.SQRT2 });
        }
        row++;
      }
      travelDistance =
        (width + height) / Math.SQRT2 + WAVE_GAP + 6 * WAVE_WIDTH;
    };
    const drawFrame = (
      waveFront: number,
      current: { r: number; g: number; b: number },
    ) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      for (const hexagon of hexagons) {
        const distance = hexagon.alongWave - waveFront;
        const intensity = Math.exp(
          -(distance * distance) / (2 * WAVE_WIDTH * WAVE_WIDTH),
        );
        const r = Math.round(resting.r + (current.r - resting.r) * intensity);
        const g = Math.round(resting.g + (current.g - resting.g) * intensity);
        const b = Math.round(resting.b + (current.b - resting.b) * intensity);
        traceHexagon(ctx, hexagon.x, hexagon.y, radius - 2);
        if (intensity > 0.01) {
          ctx.fillStyle =
            "rgba(" +
            r +
            "," +
            g +
            "," +
            b +
            "," +
            intensity * PEAK_FILL_ALPHA +
            ")";
          ctx.fill();
        }
        const strokeAlpha =
          BASE_ALPHA + intensity * (PEAK_STROKE_ALPHA - BASE_ALPHA);
        ctx.strokeStyle =
          "rgba(" + r + "," + g + "," + b + "," + strokeAlpha + ")";
        ctx.stroke();
      }
    };
    const paintHighlights = (
      waveFront: number,
      current: { r: number; g: number; b: number }
    ) => {
      document.documentElement.style.setProperty(
        "--wave-color",
        "rgb(" + current.r + "," + current.g + "," + current.b + ")"
      );
      const intensities = highlightTargets.map((element) => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const alongWave = (centerX + centerY) / Math.SQRT2;
        const distance = alongWave - waveFront;
        const intensity = Math.exp(
          -(distance * distance) / (2 * WAVE_WIDTH * WAVE_WIDTH)
        );
        return intensity < 0.01 ? "0" : intensity.toFixed(3);
      });
      highlightTargets.forEach((element, index) => {
        if (element.style.getPropertyValue("--wave-intensity") !== intensities[index]) {
          element.style.setProperty("--wave-intensity", intensities[index]);
        }
      });
    };
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const animate = (now: number) => {
      const elapsedSeconds =
        lastFrameTime === null
          ? 0
          : Math.min(MAX_FRAME_SECONDS, Math.max(0, (now - lastFrameTime) / 1000));
      lastFrameTime = now;
      sweepProgress += elapsedSeconds * WAVE_SPEED;
      if (sweepProgress >= travelDistance) {
        sweepNumber += Math.floor(sweepProgress / travelDistance);
        sweepProgress %= travelDistance;
      }
      const current = pool[sweepNumber % pool.length];
      const waveFront = sweepProgress - 3 * WAVE_WIDTH;
      drawFrame(waveFront, current);
      paintHighlights(waveFront, current);
      animationFrame = window.requestAnimationFrame(animate);
    };
    const drawStill = () => {
      drawFrame(-100000, pool[0]);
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
      targetObserver.disconnect();
      for (const element of highlightTargets) {
        element.style.setProperty("--wave-intensity", "0");
      }
    };
  }, [baseColor, mode]);
  return (
    <canvas
      ref={canvasRef}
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
