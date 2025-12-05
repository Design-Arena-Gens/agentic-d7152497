 "use client";

import { ReactNode } from "react";
import { clsx } from "clsx";

interface TransitionCardProps {
  title: string;
  description: string;
  code: string;
  Demo: React.ComponentType;
  badge?: string;
  className?: string;
  footer?: ReactNode;
}

export function TransitionCard({ title, description, code, Demo, badge, className, footer }: TransitionCardProps) {
  return (
    <section
      className={clsx(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/40 backdrop-blur-2xl",
        "transition duration-500 hover:-translate-y-1 hover:border-white/20 focus-within:-translate-y-1 focus-within:border-white/25",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/0 pointer-events-none" />
      <div className="relative grid gap-8 p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:grid-cols-1 md:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            {badge ? (
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/70">
                {badge}
              </span>
            ) : null}
            <span className="text-sm text-white/60">Liquid Transition</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-4xl font-semibold text-white">{title}</h2>
          <p className="text-base leading-relaxed text-white/75">{description}</p>
          <div className="relative isolate flex min-h-[220px] items-center justify-center rounded-2xl bg-black/20 p-6">
            <Demo />
            <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/5" />
            <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_60px_rgba(15,10,35,0.6)]" />
          </div>
          {footer}
        </div>
        <div className="relative flex flex-col gap-4">
          <h3 className="flex items-center gap-3 font-semibold text-white/80">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
            Implementation Snapshot
          </h3>
          <pre className="code-block text-sm leading-relaxed text-white/80">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
