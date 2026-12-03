import { useEffect, useRef } from "react";
import { Check } from "lucide-react";

// Hovering empty background assembles a large emoji out of coloured dots.
// It morphs to a new emoji every few seconds and scatters when the pointer moves onto content.
// "Save the emoji?" downloads the current one as a PNG.

const GRID = 34; // emoji is sampled on a GRID x GRID raster
const GAP = 10; // px between dots on screen
const DOT_R = 1.6;
const MAX_ALPHA = 0.7; // softer than full opacity
const FOLLOW_DIST = 240; // shape re-centres once the pointer moves this far from it
const CYCLE_MS = 8000;
const COLUMN_HALF = 305 + 40; // half of the 610px content column, plus breathing room
const SHAPE_HALF = (GRID / 2) * GAP;
const MIN_SIDE = SHAPE_HALF * 2 + 16; // side area must fit the whole emoji
const LABEL_OFFSET = (GRID / 2) * GAP + 28;
const EMOJI = ["😎", "🚀", "🌈", "🍉", "👾", "🔥", "🎨", "🌻", "🍩", "🦋", "🐙", "⚡", "💜", "🌍", "🎧", "💋"];
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

// Only react over empty background, never over content.
const BLOCKED = "a, button, input, textarea, p, h1, h2, h3, li, img, figure, footer, [role='dialog'], [data-no-particle]";

const cache = new Map();
const sampleEmoji = (emoji) => {
  if (cache.has(emoji)) return cache.get(emoji);
  const c = document.createElement("canvas");
  c.width = c.height = GRID;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${Math.round(GRID * 0.86)}px ${EMOJI_FONT}`;
  ctx.fillText(emoji, GRID / 2, GRID / 2 + GRID * 0.06);
  const data = ctx.getImageData(0, 0, GRID, GRID).data;
  const pts = [];
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const i = (y * GRID + x) * 4;
      if (data[i + 3] < 140) continue;
      let [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      // Lift near-black outline pixels so they stay visible on a dark background.
      if (0.299 * r + 0.587 * g + 0.114 * b < 55) [r, g, b] = [110, 116, 128];
      pts.push({ ox: (x - GRID / 2 + 0.5) * GAP, oy: (y - GRID / 2 + 0.5) * GAP, color: `rgb(${r},${g},${b})` });
    }
  }
  // Shuffle so morphs swirl instead of sliding row by row.
  for (let i = pts.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  cache.set(emoji, pts);
  return pts;
};

const DotField = () => {
  const canvasRef = useRef(null);
  const labelRef = useRef(null);
  const saveRef = useRef(() => {});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const canvas = canvasRef.current;
    const label = labelRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let raf = 0;
    let shown = false;
    let emojiIdx = (Math.random() * EMOJI.length) | 0;
    let lastSwap = 0;
    const anchor = { x: 0, y: 0 };
    const anchorTarget = { x: 0, y: 0 };
    let dots = []; // { x, y, ox, oy, color, a, ta }
    let fading = []; // dots from a dismissed emoji, pinned to where it was (fx, fy)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const setEmoji = (idx) => {
      emojiIdx = idx;
      lastSwap = performance.now();
      label.dataset.state = "ready";
      const pts = sampleEmoji(EMOJI[idx]);
      pts.forEach((p, i) => {
        const d = dots[i];
        if (d) {
          d.ox = p.ox;
          d.oy = p.oy;
          d.color = p.color;
          d.ta = MAX_ALPHA;
        } else {
          const ang = Math.random() * Math.PI * 2;
          const rad = 120 + Math.random() * 220;
          dots.push({
            x: anchor.x + Math.cos(ang) * rad,
            y: anchor.y + Math.sin(ang) * rad,
            ox: p.ox,
            oy: p.oy,
            color: p.color,
            a: 0,
            ta: MAX_ALPHA,
          });
        }
      });
      // Dots the new emoji doesn't need drift outward and fade.
      for (let i = pts.length; i < dots.length; i++) {
        dots[i].ta = 0;
        dots[i].ox *= 1.5;
        dots[i].oy *= 1.5;
      }
    };

    const show = (x, y) => {
      fading = fading.concat(dots);
      dots = [];
      anchor.x = anchorTarget.x = x;
      anchor.y = anchorTarget.y = y;
      shown = true;
      setEmoji((emojiIdx + 1) % EMOJI.length);
      label.dataset.state = "ready";
      label.style.opacity = "1";
      label.style.pointerEvents = "auto";
      start();
    };

    const hide = () => {
      if (!shown) return;
      shown = false;
      dots.forEach((d) => {
        d.fx = anchor.x;
        d.fy = anchor.y;
        d.ta = 0;
        d.ox *= 1.6 + Math.random() * 0.6;
        d.oy *= 1.6 + Math.random() * 0.6;
      });
      label.style.opacity = "0";
      label.style.pointerEvents = "none";
    };

    const frame = (now) => {
      if (shown && now - lastSwap > CYCLE_MS) setEmoji((emojiIdx + 1) % EMOJI.length);

      anchor.x += (anchorTarget.x - anchor.x) * 0.04;
      anchor.y += (anchorTarget.y - anchor.y) * 0.04;

      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const d of dots.concat(fading)) {
        d.x += ((d.fx ?? anchor.x) + d.ox - d.x) * 0.035;
        d.y += ((d.fy ?? anchor.y) + d.oy - d.y) * 0.035;
        d.a += (d.ta - d.a) * (d.ta ? 0.03 : 0.025);
        if (d.a < 0.01) continue;
        alive = true;
        ctx.globalAlpha = d.a;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, DOT_R, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      fading = fading.filter((d) => d.a >= 0.01);

      label.style.transform = `translate(${anchor.x}px, ${anchor.y + LABEL_OFFSET}px) translate(-50%, 0)`;

      raf = shown || alive ? requestAnimationFrame(frame) : 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // Keep the whole emoji inside the empty area left or right of the content column.
    // Returns the clamped centre, or null when the pointer is over the middle or the side is too narrow.
    const placeInSide = (x, y) => {
      const mid = width / 2;
      const left = x < mid;
      const sideStart = left ? 0 : mid + COLUMN_HALF;
      const sideEnd = left ? mid - COLUMN_HALF : width;
      if (Math.abs(x - mid) < COLUMN_HALF || sideEnd - sideStart < MIN_SIDE) return null;
      const clamp = (v, lo, hi) => Math.min(Math.max(lo, hi), Math.max(lo, v));
      return {
        side: left ? "left" : "right",
        x: clamp(x, sideStart + SHAPE_HALF + 8, sideEnd - SHAPE_HALF - 8),
        // keep the top of the emoji on screen and the "Save" label clear of the dock
        y: clamp(y, SHAPE_HALF + 16, height - LABEL_OFFSET - 120),
      };
    };
    let side = null;

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest("[data-emoji-label]")) return; // keep it steady while reaching for "Save"
      if (el?.closest(BLOCKED)) return hide();
      const spot = placeInSide(e.clientX, e.clientY);
      if (!spot) return hide();
      if (shown && spot.side !== side) hide(); // switched sides: let the old one fade where it is
      side = spot.side;
      if (!shown) return show(spot.x, spot.y);
      const dx = spot.x - anchorTarget.x;
      const dy = spot.y - anchorTarget.y;
      if (dx * dx + dy * dy > FOLLOW_DIST * FOLLOW_DIST) {
        anchorTarget.x = spot.x;
        anchorTarget.y = spot.y;
      }
    };

    const onLeave = (e) => {
      if (!e.relatedTarget) hide();
    };

    saveRef.current = () => {
      const pts = sampleEmoji(EMOJI[emojiIdx]);
      const size = GRID * GAP + 80;
      const out = document.createElement("canvas");
      out.width = out.height = size * 2;
      const o = out.getContext("2d");
      o.scale(2, 2);
      o.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--color-background").trim() || "#17171a";
      o.fillRect(0, 0, size, size);
      pts.forEach((p) => {
        o.fillStyle = p.color;
        o.beginPath();
        o.arc(size / 2 + p.ox, size / 2 + p.oy, DOT_R + 0.4, 0, Math.PI * 2);
        o.fill();
      });
      out.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "dot-emoji.png";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
      label.dataset.state = "saved";
      lastSwap = performance.now(); // hold this emoji a moment after saving
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="dot-field" />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      />
      <button
        ref={labelRef}
        type="button"
        data-emoji-label
        data-state="ready"
        tabIndex={-1}
        onClick={() => saveRef.current()}
        style={{ opacity: 0, pointerEvents: "none" }}
        className="group fixed left-0 top-0 z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[16px] font-semibold text-foreground transition-opacity duration-700 hover:bg-card"
      >
        <span className="group-data-[state=saved]:hidden">Save the emoji?</span>
        <span className="hidden group-data-[state=saved]:inline">Saved</span>
        <Check className="h-4 w-4" strokeWidth={2} />
      </button>
    </>
  );
};

export default DotField;
