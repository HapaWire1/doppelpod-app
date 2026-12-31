"use client";

import { useEffect, useRef } from "react";

export function MarketingField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let raf = 0;
    const count = window.innerWidth < 640 ? 16 : 28;
    const dots = Array.from({ length: count }, (_, i) => ({
      x: (i * 97) % 1000,
      y: (i * 53) % 700,
      r: 1 + (i % 3) * 0.4,
    }));

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function draw() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const dot of dots) {
        const x = ((dot.x + frame * 0.15) % 1000) / 1000 * canvas.width;
        const y = ((dot.y + Math.sin((frame + dot.x) / 40) * 8) % 700) / 700 * canvas.height;
        ctx.beginPath();
        ctx.fillStyle = "rgba(155, 140, 255, 0.55)";
        ctx.arc(x, y, dot.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) {
        frame += 1;
        raf = requestAnimationFrame(draw);
      }
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="marketing-grid" />
      <div className="marketing-scanlines" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
