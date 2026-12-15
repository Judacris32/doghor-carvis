"use client";

import { LayoutGroup, motion } from "framer-motion";
import { useRef, useState } from "react";
import { categories, pieces, type CategoryId } from "@/content/collection";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PieceCard } from "@/components/collection/PieceCard";
import { GoldCurve } from "@/components/ui/Decor";

type Filter = "all" | CategoryId;
const filters: { id: Filter; name: string }[] = [{ id: "all", name: "All" }, ...categories.map((c) => ({ id: c.id, name: c.name }))];

/** The home page's only collection section: a short, filterable row that points to the full collection. */
export function LookbookRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Filter>("all");
  // Doghor's own photos already appear on the home and About pages, so the teaser shows the other pieces.
  const teaser = pieces.filter((p) => !p.worn);
  const shown = (active === "all" ? teaser : teaser.filter((p) => p.category === active)).slice(0, 6);

  const scroll = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 760), behavior: "smooth" });
  };
  const choose = (id: Filter) => {
    setActive(id);
    rail.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <Section tone="sand" glow="top">
      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-16 w-full md:h-24">
        <defs>
          <linearGradient id="rail-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6A0D25" stopOpacity="0.9" />
            <stop offset="0.6" stopColor="#6A0D25" stopOpacity="0.25" />
            <stop offset="1" stopColor="#6A0D25" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0 H1440 V10 C 1100 30, 700 10, 420 60 C 260 88, 120 110, 0 120 Z" fill="url(#rail-top)" />
        <path d="M1440 10 C 1100 30, 700 10, 420 60 C 260 88, 120 110, 0 120" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.8" />
      </svg>
      <GoldCurve className="inset-x-0 top-[48%] h-[38%] w-full" d="M0 250 C 260 60, 620 300, 900 140 S 1150 40, 1200 70" opacity={0.65} />
      <Container>
        <div className="text-center">
          <Reveal>
            <Label className="text-burgundy">The collection</Label>
          </Reveal>
          <SplitHeading text="Recent *pieces*" accentClass="accent marker text-burgundy" className="mt-5 font-display text-display-lg font-medium" />
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-5 md:flex-row">
          <LayoutGroup id="home-filters">
            <div role="tablist" aria-label="Filter recent pieces" className="flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-ebony/10 bg-ivory-soft p-1.5 shadow-card">
              {filters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active === f.id}
                  onClick={() => choose(f.id)}
                  className={cn("relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300", active === f.id ? "text-ivory" : "text-ebony/70 hover:text-ebony")}
                >
                  {active === f.id && <motion.span layoutId="home-filter-pill" className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{f.name}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <div className="hidden items-center gap-3 md:flex">
            <button type="button" onClick={() => scroll(-1)} aria-label="Scroll left" className="grid h-12 w-12 place-items-center rounded-full border border-ebony/20 transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory">
              <Icon name="chevronLeft" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Scroll right" className="grid h-12 w-12 place-items-center rounded-full border border-ebony/20 transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory">
              <Icon name="chevronRight" />
            </button>
          </div>
        </div>
      </Container>
      <div
        ref={rail}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-pl-5 gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:scroll-pl-8 sm:px-8 lg:scroll-pl-[max(3rem,calc((100vw_-_1280px)/2_+_3rem))] lg:px-[max(3rem,calc((100vw_-_1280px)/2_+_3rem))]"
      >
        {shown.map((p) => (
          <motion.div key={`${active}-${p.slug}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-[320px]">
            <PieceCard piece={p} sizes="(min-width: 1024px) 320px, 72vw" />
          </motion.div>
        ))}
      </div>
      <Container className="mt-10 text-center">
        <Button href={active === "all" ? "/collection" : `/collection?category=${active}`} variant="ebony">
          See the full collection
        </Button>
      </Container>
    </Section>
  );
}
