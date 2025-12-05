"use client";
import { motion } from "framer-motion";
import { useCallback, useState } from "react";

export function InkRippleDemo() {
  const [coords, setCoords] = useState({ x: 160, y: 90 });

  const handlePointer = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top
    });
  }, []);

  return (
    <div
      className="ink-ripple group relative flex h-48 w-full max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-white/15 p-6 text-sm text-white/75 shadow-[0_50px_140px_rgba(0,0,0,0.45)]"
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
    >
      <motion.span
        className="pointer-events-none absolute h-32 w-32 rounded-full bg-white/30 mix-blend-overlay blur-xl opacity-70"
        animate={{
          x: coords.x - 64,
          y: coords.y - 64,
          scale: [0.9, 1.15, 0.95],
          opacity: [0.4, 0.7, 0.45]
        }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#ff6fd1]/40 mix-blend-screen blur-2xl"
        animate={{
          x: coords.x - 96,
          y: coords.y - 96,
          scale: [0.8, 1.25, 0.9],
          rotate: [0, 30, -25, 0]
        }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative z-10 text-center leading-relaxed">
        Glide your cursor to sculpt an ink ripple highlight that sticks to the hero CTA while breathing organically.
      </div>
    </div>
  );
}
