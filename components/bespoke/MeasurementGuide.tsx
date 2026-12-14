"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { measurements } from "@/content/bespoke";
import { cn } from "@/lib/cn";
import { ease } from "@/components/motion/ease";

const GOLD = "#B8902C";

/** Line drawing of a man in a kaftan. Each measurement has its own guide line. */
function Figure({ active }: { active: string }) {
  const on = (id: string) => (active === id ? { stroke: GOLD, strokeWidth: 2.6, opacity: 1 } : { stroke: "#1A0E0A", strokeWidth: 1, opacity: 0.18 });
  return (
    <svg viewBox="0 0 200 400" className="h-full w-full" aria-hidden>
      <g fill="none" stroke="#1A0E0A" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" opacity="0.85">
        <circle cx="100" cy="38" r="19" />
        <path d="M92 56v12M108 56v12" />
        <path d="M92 68c-14 4-28 8-34 16-6 10-14 50-20 82l16 4 10-52v114h72V118l10 52 16-4c-6-32-14-72-20-82-6-8-20-12-34-16" />
        <path d="M92 68c4 6 12 6 16 0M100 72v42" />
        <path d="M38 166l-2 46c0 6 8 8 10 2l6-44M162 166l2 46c0 6-8 8-10 2l-6-44" />
        <path d="M70 232l-2 148h26l6-120 6 120h26l-2-148" />
        <path d="M68 380h-6M138 380h6" />
      </g>
      <g fill="none" strokeLinecap="round" strokeDasharray="5 4">
        <ellipse cx="100" cy="66" rx="12" ry="4" {...on("neck")} />
        <path d="M58 86h84" {...on("shoulder")} />
        <ellipse cx="100" cy="124" rx="44" ry="7" {...on("chest")} />
        <path d="M57 88 41 168" {...on("sleeve")} />
        <ellipse cx="100" cy="180" rx="38" ry="6" {...on("waist")} />
        <path d="M134 74v158" {...on("length")} />
        <path d="M124 182v196" {...on("trouser")} />
      </g>
    </svg>
  );
}

export function MeasurementGuide() {
  const [active, setActive] = useState(measurements[0].id);
  const current = measurements.find((m) => m.id === active)!;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div className="mx-auto w-full max-w-[300px] rounded-[2rem] bg-gradient-to-b from-ivory-soft to-sand-soft p-6 shadow-card ring-1 ring-ebony/5">
        <div className="relative aspect-[1/2] w-full">
        <Figure active={active} />
        {measurements.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setActive(m.id)}
            aria-label={`Show how to measure ${m.name}`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            <span className={cn("relative grid h-6 w-6 place-items-center rounded-full transition-all duration-300", active === m.id ? "bg-burgundy" : "bg-ivory ring-1 ring-ebony/20 hover:ring-burgundy")}>
              {active === m.id && <span className="absolute inset-0 animate-ping rounded-full bg-burgundy/40 motion-reduce:animate-none" />}
              <span className={cn("h-2 w-2 rounded-full", active === m.id ? "bg-gold-light" : "bg-burgundy")} />
            </span>
          </button>
        ))}
        </div>
      </div>
      <div>
        <div role="tablist" aria-label="Measurements" className="flex flex-wrap gap-2">
          {measurements.map((m) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={active === m.id}
              onClick={() => setActive(m.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300",
                active === m.id ? "bg-burgundy text-ivory" : "border border-ebony/15 text-ebony/75 hover:border-burgundy hover:text-burgundy",
              )}
            >
              {m.name}
            </button>
          ))}
        </div>
        <div className="mt-8 min-h-[170px] rounded-[1.5rem] border border-ebony/10 bg-ivory-soft p-7 shadow-card">
          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }}>
              <p className="label text-burgundy">How to measure</p>
              <p className="mt-3 font-display text-3xl">{current.name}</p>
              <p className="mt-3 text-lead text-muted">{current.how}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <ul className="mt-6 space-y-2 text-sm text-muted">
          <li>• Use a soft tape measure and keep it snug, not tight.</li>
          <li>• Wear light clothing and stand relaxed.</li>
          <li>• Ask someone to help. We&apos;re happy to guide you both on a video call.</li>
        </ul>
      </div>
    </div>
  );
}
