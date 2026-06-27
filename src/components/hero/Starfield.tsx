"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight particle starfield (canvas). Slow lavender-tinted drift behind
 * the hero headline. Capped particle count + DPR for performance; pauses under
 * prefers-reduced-motion and when the tab is hidden.
 */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    type Star = { x: number; y: number; z: number; r: number };
    let stars: Star[] = [];
    let raf = 0;

    function seed() {
      const target = Math.min(
        140,
        Math.floor((width * height) / 14000),
      );
      stars = Array.from({ length: target }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.4 + 0.3,
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.y -= s.z * 0.15; // slow upward drift
        if (s.y < -2) {
          s.y = height + 2;
          s.x = Math.random() * width;
        }
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(218, 209, 255, ${0.18 + s.z * 0.5})`;
        ctx!.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    function start() {
      if (!raf) raf = requestAnimationFrame(draw);
    }
    function stop() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) {
      // Render a single static frame, no animation loop.
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(218, 209, 255, ${0.18 + s.z * 0.5})`;
        ctx.fill();
      }
    } else {
      start();
    }

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full"
    />
  );
}
