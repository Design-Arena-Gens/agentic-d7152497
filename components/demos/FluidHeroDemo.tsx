"use client";
/* eslint-disable react-hooks/exhaustive-deps */
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const gradientStages = [
  {
    "--g1": "rgba(255, 111, 181, 0.75)",
    "--g2": "rgba(0, 206, 201, 0.65)",
    "--g3": "rgba(111, 66, 193, 0.75)",
    glow: "0 0 30px rgba(0, 206, 201, 0.45)"
  },
  {
    "--g1": "rgba(64, 0, 255, 0.75)",
    "--g2": "rgba(255, 94, 205, 0.65)",
    "--g3": "rgba(97, 192, 255, 0.6)",
    glow: "0 0 30px rgba(255, 94, 205, 0.45)"
  },
  {
    "--g1": "rgba(94, 255, 212, 0.7)",
    "--g2": "rgba(0, 150, 255, 0.65)",
    "--g3": "rgba(255, 0, 153, 0.6)",
    glow: "0 0 30px rgba(94, 255, 212, 0.45)"
  }
] as const;

export function FluidHeroDemo() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStage((value) => (value + 1) % gradientStages.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const current = useMemo(() => gradientStages[stage], [stage]);

  return (
    <div className="liquid-shape flex w-full max-w-xl flex-col gap-6 overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-8 shadow-[0_30px_120px_rgba(12,0,60,0.45)]">
      <motion.div
        className="pointer-events-none absolute inset-0 blur-3xl"
        animate={{
          scale: [1.1, 1.18, 1.1],
          rotate: [0, 30, -25, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        style={{
          background: `radial-gradient(circle at 20% 20%, ${current["--g1"]} 0%, transparent 55%), radial-gradient(circle at 80% 30%, ${current["--g2"]} 0%, transparent 65%), radial-gradient(circle at 50% 80%, ${current["--g3"]} 0%, transparent 60%)`
        }}
      />
      <div className="relative z-10 flex flex-col gap-4">
        <motion.span
          key={stage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.8, y: 0 }}
          className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-white/70"
        >
          Immersive Vision
        </motion.span>
        <motion.h3
          className="font-display text-3xl font-semibold text-white drop-shadow-[0_6px_30px_rgba(5,0,60,0.6)]"
          animate={{ textShadow: `${current.glow}` }}
        >
          Fluid Aurora Launchpad
        </motion.h3>
        <p className="text-sm text-white/80">
          Seamless liquid gradient breathing through the hero to highlight premium content with depth and motion.
        </p>
        <div className="flex flex-wrap gap-3 text-xs text-white/70">
          {["Aurora Sync", "Ink Diffusion", "Gradient Bloom"].map((chip) => (
            <motion.span
              key={chip}
              whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.15)" }}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-1 backdrop-blur"
            >
              {chip}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}
