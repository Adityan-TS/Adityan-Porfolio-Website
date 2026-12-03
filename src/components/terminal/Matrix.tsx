"use client";

import { useEffect, useRef } from "react";

const TEXT = "adityan neuromedic focusforge proact hybridnet zero-dce cidnet pytorch flutter 96% 700+ madison abudhabi";

// A short glyph rain over the terminal. Stops by itself after 4.5s, or on any key or click.
export function Matrix({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return onDone();
    const s = getComputedStyle(document.documentElement);
    const accent = s.getPropertyValue("--color-accent").trim();
    const dim = s.getPropertyValue("--glyph-2").trim();
    const paper = s.getPropertyValue("--color-paper").trim();
    const font = getComputedStyle(document.body).fontFamily;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const size = 16;
    const cols = Math.ceil(w / size);
    const drops = Array.from({ length: cols }, () => Math.floor((Math.random() * -h) / size));
    let raf = 0;
    let last = 0;
    const start = performance.now();
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, w, h);

    const tick = (now: number) => {
      if (now - start > 4500) return onDone();
      raf = requestAnimationFrame(tick);
      if (now - last < 50) return;
      last = now;
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.font = `500 ${size - 2}px ${font}`;
      for (let i = 0; i < cols; i++) {
        const y = drops[i] * size;
        const ch = TEXT[(i * 7 + drops[i]) % TEXT.length];
        ctx.fillStyle = Math.random() > 0.92 ? accent : dim;
        ctx.fillText(ch, i * size, y);
        drops[i] = y > h && Math.random() > 0.97 ? 0 : drops[i] + 1;
      }
    };
    raf = requestAnimationFrame(tick);
    const stop = () => onDone();
    window.addEventListener("keydown", stop);
    window.addEventListener("pointerdown", stop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("pointerdown", stop);
    };
  }, [onDone]);

  return <canvas ref={ref} className="matrix" aria-hidden="true" />;
}
