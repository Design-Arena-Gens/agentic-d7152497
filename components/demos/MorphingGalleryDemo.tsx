"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const pieces = [
  {
    title: "Prismatic Bloom",
    detail: "Blurred conic gradient morphing between gallery cards with liquid easing.",
    hue: "rgba(255, 99, 176, 0.6)"
  },
  {
    title: "Celestial Flux",
    detail: "Layered with glass reflections and morph targets tied to section scroll.",
    hue: "rgba(97, 192, 255, 0.6)"
  },
  {
    title: "Viscous Spectrum",
    detail: "Highlights rare drops with saturated ink pools and depth maps.",
    hue: "rgba(94, 255, 212, 0.6)"
  }
] as const;

export function MorphingGalleryDemo() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % pieces.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="fluid-morph relative grid w-full max-w-xl gap-4 overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-6 shadow-[0_60px_140px_rgba(5,0,45,0.5)]">
      <div className="flex items-center justify-between">
        <h4 className="font-display text-2xl font-semibold text-white">Morph Gallery Cluster</h4>
        <span className="text-xs uppercase tracking-[0.25em] text-white/60">Auto cycling</span>
      </div>
      <div className="relative grid gap-3">
        {pieces.map((piece, index) => {
          const isActive = index === active;
          return (
            <motion.div
              key={piece.title}
              onMouseEnter={() => setActive(index)}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-4 transition"
              animate={{
                borderColor: isActive ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)",
                scale: isActive ? 1.02 : 1
              }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
            >
              <motion.span
                layoutId="morph-spot"
                className="pointer-events-none absolute -inset-16 blur-3xl opacity-70"
                style={{
                  background: piece.hue
                }}
                animate={{
                  opacity: isActive ? 0.8 : 0.3,
                  filter: isActive ? "blur(120px)" : "blur(80px)"
                }}
              />
              <div className="relative z-10 flex flex-col gap-1">
                <span className="text-xs uppercase tracking-[0.2em] text-white/60">{piece.title}</span>
                <p className="text-sm text-white/80">{piece.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
