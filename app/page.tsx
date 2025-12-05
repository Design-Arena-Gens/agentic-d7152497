import { TransitionCard } from "@/components/TransitionCard";
import { FluidHeroDemo } from "@/components/demos/FluidHeroDemo";
import { GooeyTabsDemo } from "@/components/demos/GooeyTabsDemo";
import { InkRippleDemo } from "@/components/demos/InkRippleDemo";
import { MorphingGalleryDemo } from "@/components/demos/MorphingGalleryDemo";
import { WaveCurtainDemo } from "@/components/demos/WaveCurtainDemo";

const transitions = [
  {
    title: "Aurora Gradient Breathe",
    description:
      "A premium hero composition where multiple radial gradients drift through blurred space. Framer Motion drives subtle rotation and scale shifts to mimic fluid convection for attention-grabbing launches.",
    Demo: FluidHeroDemo,
    badge: "Flagship Hero",
    code: String.raw`import { motion } from "framer-motion";

export function AuroraHero() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-8">
      <motion.div
        className="absolute inset-0 blur-3xl"
        animate={{ rotate: [0, 30, -25, 0], scale: [1.1, 1.18, 1.1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,111,181,.75) 0%, transparent 55%)," +
            "radial-gradient(circle at 75% 30%, rgba(0,206,201,.65) 0%, transparent 65%)," +
            "radial-gradient(circle at 50% 80%, rgba(111,66,193,.75) 0%, transparent 60%)"
        }}
      />
      <div className="relative z-10 space-y-6 text-white">
        <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs uppercase tracking-[.35em]">
          Immersive Vision
        </span>
        <h1 className="font-display text-4xl font-semibold">Fluid Aurora Launchpad</h1>
        <p className="text-sm text-white/75">
          Seamless liquid gradients breathing through the hero to keep focus on high-value content.
        </p>
      </div>
    </section>
  );
}`
  },
  {
    title: "Gooey Chromatic Tabs",
    description:
      "Layered blur fields form a viscous highlight that morphs on tab change. LayoutId animations keep the gooey blob coherent, while blur kernels and color palettes carry the luxurious feel.",
    Demo: GooeyTabsDemo,
    badge: "Interactive UX",
    code: String.raw`import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const tabs = [
  { id: "design", label: "Design", color: "rgba(255,94,205,.65)" },
  { id: "motion", label: "Motion", color: "rgba(97,192,255,.7)" },
  { id: "performance", label: "Performance", color: "rgba(94,255,212,.65)" }
] as const;

export function GooeyTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("design");

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-6">
      <div className="flex gap-2">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className="relative flex-1 overflow-hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm"
          >
            {tab.label}
            {active === tab.id ? (
              <motion.span
                layoutId="gooey-pill"
                className="absolute inset-0 rounded-full"
                style={{ background: tab.color, filter: "blur(2px)" }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
              />
            ) : null}
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(16px)" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-6 text-sm text-white/75"
        >
          Gooey highlight follows the active tab to surface deeper context.
        </motion.div>
      </AnimatePresence>
    </div>
  );
}`
  },
  {
    title: "Wave Curtain Reveal",
    description:
      "A curtain sweep built with clip-path waves that rinse content in. The animation mixes shimmering overlays, radial bloom, and call-to-action to deliver an elevated reveal moment.",
    Demo: WaveCurtainDemo,
    badge: "Content Entrance",
    code: String.raw`import { motion } from "framer-motion";
import { useState } from "react";

export function WaveCurtain() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-6">
      <motion.div
        animate={{
          clipPath: open
            ? "path('M0 0 Q25 15 50 0 T100 0 L100 100 L0 100 Z')"
            : "inset(0% 0% 0% 0%)"
        }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #0f172a, #1e3a8a)" }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <h3 className="font-display text-2xl text-white">Curtain Reveal</h3>
        <button
          onClick={() => setOpen((value) => !value)}
          className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em]"
        >
          Trigger wave
        </button>
      </div>
    </section>
  );
}`
  },
  {
    title: "Ink Ripple Pointer Sync",
    description:
      "Pointer-tracked liquid bloom that follows the user with delayed motion and diffused overlays. It feels tactile without requiring WebGL, ideal for hero CTAs and modals on dark canvases.",
    Demo: InkRippleDemo,
    badge: "Pointer Response",
    code: String.raw`import { motion } from "framer-motion";
import { useState } from "react";

export function InkRipple() {
  const [coords, setCoords] = useState({ x: 120, y: 80 });

  return (
    <div
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setCoords({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
      }}
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-purple-700/40 to-sky-500/40 p-6"
    >
      <motion.span
        className="absolute h-32 w-32 rounded-full bg-white/30 mix-blend-overlay blur-xl"
        animate={{ x: coords.x - 64, y: coords.y - 64 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
      <p className="relative z-10 text-sm text-white/75">
        Glide your cursor to sculpt an ink ripple highlight that sticks to the CTA.
      </p>
    </div>
  );
}`
  },
  {
    title: "Morphing Gallery Bloom",
    description:
      "Auto-cycling showcase where cards absorb a morphing conic gradient. Works perfectly for premium galleries, drop collections, or VR previews without relying on heavy shaders.",
    Demo: MorphingGalleryDemo,
    badge: "Highlight Carousel",
    code: String.raw`import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const items = ["Prismatic Bloom", "Celestial Flux", "Viscous Spectrum"];

export function MorphingGallery() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((value) => (value + 1) % items.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-6">
      {items.map((item, i) => (
        <motion.article
          key={item}
          className="relative mb-3 overflow-hidden rounded-xl border border-white/10 bg-black/30 p-4"
          animate={{
            borderColor: i === index ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)",
            scale: i === index ? 1.02 : 1
          }}
        >
          {item}
        </motion.article>
      ))}
    </div>
  );
}`
  }
] as const;

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-24 pt-24 sm:px-12 lg:px-20">
      <header className="relative isolate overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-12 text-white shadow-[0_80px_160px_rgba(5,0,55,0.65)] blur-blob">
        <div className="relative z-10 flex flex-col gap-6 md:max-w-3xl">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/70">
            Liquid Lux Toolkit
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl">
            Top-Tier Liquid Transitions For Cooler Web Experiences
          </h1>
          <p className="text-lg text-white/75">
            Borrow these meticulously crafted fluid transitions to inject premium motion into any brand, product
            showcase, or experiential landing page. Every section pairs a live demo with the exact implementation code.
          </p>
        </div>
        <div className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-[#ff6fd1]/30 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[#61c0ff]/30 blur-[120px]" />
      </header>
      <div className="grid gap-20">
        {transitions.map((item) => (
          <TransitionCard key={item.title} {...item} />
        ))}
      </div>
      <footer className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-sm text-white/60 backdrop-blur-xl">
        Curated by your autonomous motion partner — engineered for Vercel-ready experiences with no compromises.
      </footer>
    </main>
  );
}
