"use client";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

const layers = [
  {
    id: "aurora",
    title: "Aurora Vault",
    palette: ["#0f172a", "#1e3a8a"],
    accent: "rgba(59, 130, 246, 0.55)"
  },
  {
    id: "nebula",
    title: "Nebula Theatre",
    palette: ["#1f2937", "#f472b6"],
    accent: "rgba(236, 72, 153, 0.55)"
  }
] as const;

export function WaveCurtainDemo() {
  const [index, setIndex] = useState(0);

  const current = useMemo(() => layers[index], [index]);

  return (
    <div className="wave-mask relative flex w-full max-w-xl flex-col gap-4 overflow-hidden rounded-2xl border border-white/15 bg-black/40 p-6 shadow-[0_45px_120px_rgba(5,0,35,0.6)]">
      <motion.div
        key={current.id}
        initial={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 0.8 }}
        animate={{ clipPath: "path('M0 0 Q25 15 50 0 T100 0 L100 100 L0 100 Z')", opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
        style={{
          background: `linear-gradient(135deg, ${current.palette[0]}, ${current.palette[1]})`
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <h4 className="font-display text-2xl font-semibold text-white">{current.title}</h4>
          <p className="text-xs text-white/75">Curtain sweep that rinses content with a viscous wave reveal.</p>
        </div>
        <motion.button
          onClick={() => setIndex((value) => (value + 1) % layers.length)}
          whileTap={{ scale: 0.9 }}
          className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-white/70"
        >
          Trigger wave
        </motion.button>
      </div>
      <div className="relative z-10 grid gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/75">
        <span className="font-semibold uppercase tracking-[0.2em] text-white/50">Scene Notes</span>
        <ul className="grid gap-1">
          <li>• Blur-backed curtain with clipPath wave curve.</li>
          <li>• Uses transform-only animation for GPU smoothness.</li>
          <li>• Works as hero overlay or modal entrance.</li>
        </ul>
      </div>
      <motion.span
        layoutId="wave-glow"
        className="pointer-events-none absolute inset-x-10 bottom-4 h-32 rounded-full blur-3xl"
        style={{ background: current.accent, opacity: 0.8 }}
      />
    </div>
  );
}
