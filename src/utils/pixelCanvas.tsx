"use client";
import React from "react";
import { Box } from "@mui/material";
class Pixel {
  private size = 0;
  private sizeStep = Math.random() * 0.4;
  private minSize = 0.5;
  private maxSizeInteger = 2;
  private maxSize: number;
  private counter = 0;
  private counterStep: number;
  private isReverse = false;
  private isShimmer = false;
  isIdle = false;
  constructor(
    private ctx: CanvasRenderingContext2D,
    private x: number,
    private y: number,
    private color: string,
    private speed: number,
    private delay: number,
    width: number,
    height: number
  ) {
    this.maxSize = randomBetween(this.minSize, this.maxSizeInteger);
    this.counterStep = Math.random() * 4 + (width + height) * 0.01;
  }
  private draw() {
    const centerOffset = this.maxSizeInteger * 0.5 - this.size * 0.5;
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(
      this.x + centerOffset,
      this.y + centerOffset,
      this.size,
      this.size
    );
  }
  private shimmer() {
    if (this.size >= this.maxSize) {
      this.isReverse = true;
    } else if (this.size <= this.minSize) {
      this.isReverse = false;
    }
    this.size += this.isReverse ? -this.speed : this.speed;
  }
  appear() {
    this.isIdle = false;
    if (this.counter <= this.delay) {
      this.counter += this.counterStep;
      return;
    }
    if (this.size >= this.maxSize) {
      this.isShimmer = true;
    }
    if (this.isShimmer) {
      this.shimmer();
    } else {
      this.size += this.sizeStep;
    }
    this.draw();
  }
  disappear() {
    this.isShimmer = false;
    this.counter = 0;
    if (this.size <= 0) {
      this.isIdle = true;
      return;
    }
    this.size -= 0.1;
    this.draw();
  }
}
function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
export default function PixelCanvas({
  active,
  colors = "#e0f2fe,#7dd3fc,#0ea5e9",
  gap = 5,
  speed = 40,
}: {
  active: boolean;
  colors?: string;
  gap?: number;
  speed?: number;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const pixelsRef = React.useRef<Pixel[]>([]);
  const frameRef = React.useRef(0);
  const lastFrameRef = React.useRef(0);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const effectiveSpeed = reducedMotion ? 0 : Math.min(speed, 100) * 0.001;
    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);
      if (width === 0 || height === 0) {
        return;
      }
      canvas.width = width;
      canvas.height = height;
      const palette = colors.split(",");
      const pixels: Pixel[] = [];
      for (let x = 0; x < width; x += gap) {
        for (let y = 0; y < height; y += gap) {
          const color = palette[Math.floor(Math.random() * palette.length)];
          const dx = x - width / 2;
          const dy = y - height / 2;
          const delay = reducedMotion ? 0 : Math.sqrt(dx * dx + dy * dy);
          pixels.push(
            new Pixel(ctx, x, y, color, effectiveSpeed, delay, width, height)
          );
        }
      }
      pixelsRef.current = pixels;
    };
    build();
    const observer = new ResizeObserver(build);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [colors, gap, speed]);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return;
    }
    const frameGap = 1000 / 60;
    const step = (now: number) => {
      frameRef.current = window.requestAnimationFrame(step);
      if (now - lastFrameRef.current < frameGap) {
        return;
      }
      lastFrameRef.current = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let allIdle = true;
      for (const pixel of pixelsRef.current) {
        if (active) {
          pixel.appear();
        } else {
          pixel.disappear();
        }
        if (!pixel.isIdle) {
          allIdle = false;
        }
      }
      if (allIdle) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
    window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [active]);
  return (
    <Box
      component="canvas"
      ref={canvasRef}
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
