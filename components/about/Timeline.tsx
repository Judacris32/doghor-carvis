"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { timeline } from "@/content/recognition";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/motion/Reveal";
import { ease } from "@/components/motion/ease";

/**
 * 2025 in four moments. On desktop a sticky panel on the left shows the real document
 * for whichever card is in view; every card also carries its own thumbnail.
 */
export function Timeline() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 65%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const current = timeline[active];
  const lightboxItems = timeline.map((t) => ({ src: t.image, alt: t.imageAlt, caption: t.caption }));

  return (
    <>
      <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        {/* Sticky evidence panel (desktop) */}
        <div className="relative hidden lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tr-[6rem] bg-ebony shadow-lift">
              <AnimatePresence mode="sync">
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease }}
                >
                  {/* blurred fill so documents of any shape sit nicely in the frame */}
                  <Image src={current.image} alt="" fill sizes="40vw" className="scale-125 object-cover opacity-50 blur-2xl" />
                  <div className="absolute inset-0 bg-ebony/35" />
                  <div className="absolute inset-[7%]">
                    <Image src={current.image} alt={current.imageAlt} fill sizes="38vw" className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]" />
                  </div>
                </motion.div>
              </AnimatePresence>
              <button
                type="button"
                onClick={() => setOpen(active)}
                className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-full bg-ebony/70 py-2 pl-5 pr-2 text-left text-sm text-ivory backdrop-blur-md transition-colors hover:bg-ebony/85"
              >
                <span className="truncate">{current.caption}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-ebony">
                  <Icon name="expand" className="h-4 w-4" />
                </span>
              </button>
            </div>
            <svg aria-hidden viewBox="0 0 400 200" className="pointer-events-none absolute -bottom-16 -left-10 w-[115%] text-gold" fill="none">
              <path d="M0 40 C 120 170, 260 200, 400 120" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
            </svg>
          </div>
        </div>

        {/* Cards */}
        <div ref={list} className="relative lg:pl-8">
          <div aria-hidden className="absolute bottom-4 left-0 top-4 hidden w-px bg-burgundy/15 lg:block" />
          <motion.div aria-hidden style={{ scaleY: reduce ? 1 : progress }} className="absolute bottom-4 left-0 top-4 hidden w-[2px] origin-top bg-gradient-to-b from-gold via-gold to-burgundy lg:block" />
          <ol className="space-y-5">
            {timeline.map((t, i) => (
              <motion.li
                key={t.title}
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: "-45% 0px -45% 0px" }}
                onMouseEnter={() => setActive(i)}
                className="relative"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-8 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-500 lg:block",
                    active === i ? "border-gold bg-burgundy" : "border-burgundy/30 bg-ivory",
                  )}
                />
                <Reveal delay={i * 0.05}>
                  <article
                    className={cn(
                      "grid gap-5 rounded-[1.5rem] border bg-ivory-soft/90 p-5 shadow-card backdrop-blur transition-all duration-500 sm:grid-cols-[1fr_9.5rem] sm:items-center sm:p-6",
                      active === i ? "border-gold/60 shadow-lift" : "border-ebony/[0.07]",
                    )}
                  >
                    <div className="order-2 sm:order-1">
                      <p className="label flex items-center gap-2.5 text-burgundy">
                        <Icon name="calendar" className="h-4 w-4" />
                        {t.date}
                      </p>
                      <h3 className="mt-3 font-display text-[1.55rem] leading-snug">{t.title}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted">{t.text}</p>
                      {t.link && (
                        <a href={t.link.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy underline decoration-gold/60 underline-offset-4 hover:decoration-burgundy">
                          {t.link.label} <span aria-hidden>↗</span>
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      aria-label={`View: ${t.caption}`}
                      className="group relative order-1 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ebony ring-1 ring-ebony/10 sm:order-2 sm:aspect-[4/5]"
                    >
                      <Image src={t.image} alt="" fill sizes="160px" className="scale-125 object-cover opacity-50 blur-md" />
                      <Image src={t.image} alt={t.imageAlt} fill sizes="(min-width: 640px) 160px, 90vw" className="object-contain p-1.5 transition-transform duration-700 ease-lux group-hover:scale-105" />
                      <span className="absolute inset-0 grid place-items-center bg-ebony/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-ebony/40 group-hover:opacity-100">
                        <Icon name="expand" className="h-5 w-5" />
                      </span>
                    </button>
                  </article>
                </Reveal>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      {/* What's next */}
      <Reveal className="mt-16">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-burgundy-deep via-burgundy to-burgundy-soft px-7 py-9 text-ivory shadow-lift sm:px-12 md:py-11">
          <svg aria-hidden viewBox="0 0 600 200" preserveAspectRatio="none" className="absolute inset-y-0 right-0 -z-10 hidden h-full w-1/2 opacity-90 sm:block">
            <defs>
              <linearGradient id="silk" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8A1A36" stopOpacity="0" />
                <stop offset="0.6" stopColor="#A2213F" />
                <stop offset="1" stopColor="#4A0819" />
              </linearGradient>
            </defs>
            <path d="M60 200 C 240 185, 400 140, 600 95 L600 200 Z" fill="url(#silk)" />
            <path d="M60 200 C 240 185, 400 140, 600 95" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
          </svg>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
            <div className="shrink-0">
              <p className="label text-gold-light">What&apos;s next</p>
              <span aria-hidden className="mt-3 block h-px w-14 bg-gold" />
            </div>
            <span aria-hidden className="hidden h-16 w-px bg-gold/50 md:block" />
            <p className="relative max-w-2xl font-display text-[clamp(1.4rem,2.6vw,2.1rem)] italic leading-snug">
              New pieces, new clients and more men wearing Doghor, at home and abroad.
            </p>
          </div>
        </div>
      </Reveal>

      <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
