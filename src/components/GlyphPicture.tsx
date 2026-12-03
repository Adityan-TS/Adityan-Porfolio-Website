"use client";

import { useEffect, useRef } from "react";

type Props = {
  rows: string[];
  text: string;
  label: string;
};

const CELL_RATIO = 1.85;

// The picture is printed in characters: each lit cell takes the next character of `text`,
// coloured by its brightness level from --glyph-0 (dim) to --glyph-7 (bright).
export function GlyphPicture({ rows, text, label }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cols = rows[0]?.length ?? 1;
  const ratio = cols / (rows.length * CELL_RATIO);
  const chars = text.replace(/\s+/g, "");

  // Static fallback for no-script: the same grid in a <pre>.
  let k = 0;
  const pre = rows
    .map((row) =>
      Array.from(row, (c) => (c === "0" ? " " : chars[k++ % chars.length])).join("")
    )
    .join("\n");

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cells: { x: number; y: number; level: number; ch: string; heat: number }[] = [];
    let n = 0;
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const level = Number(row[x]);
        if (level > 0) cells.push({ x, y, level, ch: chars[n++ % chars.length], heat: 0 });
      }
    });

    let palette: string[] = [];
    let accent = "";
    const readColours = () => {
      const s = getComputedStyle(document.documentElement);
      palette = Array.from({ length: 8 }, (_, i) => s.getPropertyValue(`--glyph-${i}`).trim());
      accent = s.getPropertyValue("--color-accent").trim();
    };
    readColours();

    let w = 0;
    let cw = 0;
    let ch = 0;
    let fontFamily = "monospace";
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = wrap.clientWidth;
      const h = wrap.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cw = w / cols;
      ch = h / rows.length;
      fontFamily = getComputedStyle(wrap).fontFamily || "monospace";
    };
    resize();

    const start = performance.now();
    const resolveMs = reduce ? 0 : 1500;
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let running = false;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      const progress = resolveMs ? Math.min(1, (now - start) / resolveMs) : 1;
      const shownRows = progress * rows.length;
      let hot = false;
      for (const c of cells) {
        if (c.y > shownRows) continue;
        if (pointer) {
          const dx = (c.x + 0.5) * cw - pointer.x;
          const dy = (c.y + 0.5) * ch - pointer.y;
          if (dx * dx + dy * dy < 4200) c.heat = 1;
        }
        const big = c.level > 3 || c.heat > 0.2;
        const size = ch * 0.92 * (big ? 1 : 0.62);
        ctx.font = `500 ${size}px ${fontFamily}`;
        ctx.fillStyle = c.heat > 0.15 ? accent : palette[c.level - 1];
        const glyph = c.y > shownRows - 1.5 && progress < 1 ? chars[(Math.random() * chars.length) | 0] : c.ch;
        ctx.fillText(glyph, (c.x + 0.5) * cw, (c.y + 0.5) * ch);
        if (c.heat > 0) {
          c.heat = Math.max(0, c.heat - 0.035);
          hot = true;
        }
      }
      if (progress < 1 || hot || pointer) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    wrap.classList.add("is-drawn");
    kick();

    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    const ro = new ResizeObserver(() => {
      resize();
      kick();
    });
    ro.observe(wrap);
    const mo = new MutationObserver(() => {
      readColours();
      kick();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    document.fonts?.ready.then(() => {
      resize();
      kick();
    });
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [rows, chars, cols]);

  return (
    <div
      ref={wrapRef}
      className="art"
      role="img"
      aria-label={label}
      style={{ ["--art-ratio" as string]: String(ratio) }}
    >
      <pre aria-hidden="true">{pre}</pre>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
