"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

const tabs = [
  {
    id: "design",
    label: "Design",
    blurb: "Sculpt cinematic entry points with chromatic flow that responds to curiosity.",
    color: "rgba(255, 94, 205, 0.65)"
  },
  {
    id: "motion",
    label: "Motion",
    blurb: "Stage micro-interactions that ripple with viscous inertia and optical depth.",
    color: "rgba(97, 192, 255, 0.7)"
  },
  {
    id: "performance",
    label: "Performance",
    blurb: "Blend GPU-friendly shaders with CSS blur fields for smoothness at scale.",
    color: "rgba(94, 255, 212, 0.65)"
  }
] as const;

export function GooeyTabsDemo() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("design");
  const activeTab = useMemo(() => tabs.find((tab) => tab.id === active) ?? tabs[0], [active]);

  return (
    <div className="gooey-card relative grid w-full max-w-xl gap-6 rounded-2xl border border-white/15 bg-white/10 p-6 shadow-[0_40px_120px_rgba(10,0,45,0.4)]">
      <div className="flex gap-2">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className="relative flex-1 overflow-hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/70 transition"
              whileTap={{ scale: 0.96 }}
            >
              <span className="relative z-10">{tab.label}</span>
              {isActive ? (
                <motion.span
                  layoutId="gooey-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: tab.color, filter: "blur(2px)" }}
                  transition={{ type: "spring", stiffness: 180, damping: 18 }}
                />
              ) : null}
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 12, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(16px)" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-6 text-sm leading-relaxed text-white/75"
        >
          <motion.span
            layoutId="gooey-spot"
            className="pointer-events-none absolute -inset-12 opacity-70 blur-3xl"
            style={{ background: activeTab.color }}
          />
          <p className="relative z-10">{activeTab.blurb}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
