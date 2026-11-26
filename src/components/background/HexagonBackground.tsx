"use client";
import React from "react";
import { useTheme } from "@mui/material/styles";
import { waveColorPoolFor } from "@/theme";
import { useThemeMode } from "@/app/providers";
const HEXAGON_RADIUS = 36;
const WAVE_SPEED = 320;
const WAVE_WIDTH = 90;
const WAVE_GAP = 150;
const BASE_ALPHA = 0.07;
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
    let animationFrame = 0;
    const startTime = performance.now();
    const buildGrid = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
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
        const distance = hexagon.alongWave - waveFront;
        const intensity = Math.exp(
          -(distance * distance) / (2 * WAVE_WIDTH * WAVE_WIDTH)
        );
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
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const animate = (now: number) => {
      const elapsedSeconds = Math.max(0, (now - startTime) / 1000);
      const totalTravel = elapsedSeconds * WAVE_SPEED;
      const sweepNumber = Math.floor(totalTravel / travelDistance);
      const current = pool[sweepNumber % pool.length];
      const previous = pool[(sweepNumber + pool.length - 1) % pool.length];
      const waveFront = (totalTravel % travelDistance) - 3 * WAVE_WIDTH;
      drawFrame(waveFront, previous, current);
      paintHighlights(waveFront, current);
      animationFrame = window.requestAnimationFrame(animate);
    };
    const drawStill = () => {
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
