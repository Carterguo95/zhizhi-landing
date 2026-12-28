"use client";

import { memo, useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { questions } from "@/data/questions";

const tau = Math.PI * 2;
const samples = 256;
const strands = 124;

// A tube of light. Each closed curve follows one thread around its changing cross-section.
function weave(ctx: CanvasRenderingContext2D, time: number, turn: number, width: number) {
  const phase = (turn * Math.PI) / 180;
  const light = ctx.createLinearGradient(-280, -270, 300, 300);
  const tone = (turn * questions.length) / 360;
  const base = Math.floor(tone);
  const from = ((base % questions.length) + questions.length) % questions.length;
  const to = (from + 1) % questions.length;
  const accent =
    "color-mix(in srgb, " +
    questions[from].color +
    ", " +
    questions[to].color +
    " " +
    (tone - base) * 100 +
    "%)";
  light.addColorStop(0, "#638eff");
  light.addColorStop(0.28, accent);
  light.addColorStop(0.59, "#4272ff");
  light.addColorStop(0.8, accent);
  light.addColorStop(1, "#c2eaff");

  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = light;
  ctx.fillStyle = light;
  ctx.lineWidth = 1.05;

  // Precompute the cross-section and its orientation once per angle.
  const rings = [];
  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * tau;
    const a = t + phase * 0.55;
    const ripple = Math.sin(3 * a + time * 0.44) * 30 + Math.sin(5 * a - time * 0.24) * 13;
    const twist = 2 * a + time * 0.28 + 1.4 * Math.sin(3 * a - time * 0.25);
    rings.push({
      x: Math.cos(t),
      y: Math.sin(t),
      r: 269 + ripple * 0.7,
      w: 59 + 10 * Math.cos(2 * a - time * 0.38) + 10 * Math.sin(5 * a + time * 0.2),
      sin: Math.sin(twist),
      cos: Math.cos(twist),
    });
  }

  const lines = width < 480 ? 88 : strands;
  for (let line = 0; line < lines; line++) {
    const v = (line / lines) * tau;
    const c = Math.cos(v);
    const s = Math.sin(v);
    const drift = time * 0.33 + 3 * v;
    ctx.beginPath();
    for (let i = 0; i < samples; i++) {
      const p = rings[i];
      const z = c * p.sin + s * p.cos;
      const radius = p.r + p.w * (c * p.cos - s * p.sin) + 12 * Math.sin(2 * z + drift);
      const x = p.x * radius + 15 * z;
      const y = p.y * radius * 0.97 + 22 * z;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.globalAlpha = (0.115 + (1 + c) * 0.145) * (strands / lines);
    ctx.stroke();
  }
}

export const AstrolabeCanvas = memo(function AstrolabeCanvas({
  angle,
  paused,
}: {
  angle: MotionValue<number>;
  paused: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let elapsed = 0;
    let last = 0;
    let width = 0;
    // Dust motes share the dial's rotation but move at different depths.
    const dust = Array.from({ length: 3800 }, () => ({
      angle: Math.random() * tau,
      radius: 280 + (Math.random() + Math.random() - 1) * 215,
      depth: Math.random(),
      size: 0.45 + Math.random() ** 4 * 2.6,
    }));

    function paint(context: CanvasRenderingContext2D) {
      const rotation = angle.get();
      context.clearRect(-500, -500, 1000, 1000);
      weave(context, elapsed, rotation, width);
      context.fillStyle = "#bbe8ff";
      for (const mote of dust) {
        const a = mote.angle + elapsed * (0.012 + 0.028 * mote.depth) + rotation * 0.014;
        const r = mote.radius + Math.cos(a * 3 + elapsed * 0.44) * 30;
        if (r < 155 || r > 380) continue;
        context.globalAlpha = (1 + Math.sin(a * 17 + elapsed + mote.depth * 23)) * 0.32;
        context.fillRect(r * Math.cos(a), r * Math.sin(a), mote.size, mote.size);
      }
      context.globalAlpha = 1;
    }

    const tick = (now: number) => {
      if (now - last >= 1000 / 32) {
        elapsed += Math.min(64, now - last) / 1000;
        last = now;
        paint(ctx);
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden || paused) return;
      paint(ctx);
      if (!reduce.matches) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      const size = Math.round(width * Math.min(devicePixelRatio, 2));
      canvas.width = canvas.height = size;
      ctx.setTransform(size / 1000, 0, 0, size / 1000, size / 2, size / 2);
      sync();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const unsubscribe = angle.on("change", () => {
      if (reduce.matches) sync();
    });
    resize.observe(canvas);
    intersection.observe(canvas);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      unsubscribe();
    };
  }, [angle, paused]);

  return <canvas className="absolute inset-0 size-full" ref={ref} aria-hidden="true" />;
});
