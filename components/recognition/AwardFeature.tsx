"use client";

import Image from "next/image";
import { useState } from "react";
import type { Award } from "@/content/recognition";
import { cn } from "@/lib/cn";
import { Lightbox } from "@/components/ui/Lightbox";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

export function AwardFeature({ award, flip, tone = "light" }: { award: Award; flip?: boolean; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(null);
  const dark = tone === "dark";
  const [badgeTop, badgeYear] = award.short.split(" ");
  const facts: { icon: IconName; k: string; v: string }[] = [
    { icon: "medal", k: "Presented by", v: `${award.organiser}, ${award.edition}` },
    { icon: "calendar", k: "Date", v: award.date },
    { icon: "pin", k: "Venue", v: award.venue },
  ];

  return (
    <div className="grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
      {/* Trophy */}
      <div className={cn("relative mx-auto w-full max-w-md lg:max-w-none", flip && "lg:order-2")}>
        <div
          aria-hidden
          className={cn(
            "absolute -top-5 h-[55%] w-[60%] sm:-top-6",
            flip ? "-right-5 rounded-tr-[2.4rem] sm:-right-6" : "-left-5 rounded-tl-[2.4rem] sm:-left-6",
            dark ? "bg-gradient-to-br from-gold-light to-gold" : "bg-gradient-to-br from-burgundy-soft to-burgundy-deep",
          )}
        />
        <button type="button" onClick={() => setOpen(0)} aria-label={`View the ${award.short} trophy`} className="group relative block w-full">
          <ImageReveal className={cn("aspect-[4/5] bg-ebony shadow-lift", flip ? "rounded-[2rem] rounded-tl-[6rem]" : "rounded-[2rem] rounded-tr-[6rem]")}>
            <Image src={award.trophy} alt="" fill sizes="40vw" className="scale-125 object-cover opacity-55 blur-2xl" />
            <div className="absolute inset-0 bg-gradient-to-b from-ebony/10 to-ebony/50" />
            <div className="absolute inset-[6%]">
              <Image src={award.trophy} alt={`${award.short} trophy`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)] transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.03]" />
            </div>
          </ImageReveal>
          <span className="absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-ebony/70 px-4 py-2 text-xs font-semibold text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
            <Icon name="expand" className="h-3.5 w-3.5" /> View full size
          </span>
        </button>
        {/* gold medallion */}
        <Reveal delay={0.5} className={cn("absolute -bottom-7 z-10", flip ? "-left-3 sm:-left-7" : "-right-3 sm:-right-7")}>
          <div className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-gold-light via-gold to-[#B08A2E] p-1.5 shadow-lift">
            <div className="grid h-full w-full place-items-center rounded-full border border-ebony/25 text-center text-ebony">
              <div>
                <Icon name="medal" className="mx-auto h-5 w-5" />
                <p className="mt-1 font-display text-lg font-semibold leading-none">{badgeTop}</p>
                <p className="text-[0.65rem] font-bold tracking-[0.25em]">{badgeYear}</p>
              </div>
            </div>
          </div>
        </Reveal>
        <svg aria-hidden viewBox="0 0 400 220" className={cn("pointer-events-none absolute -bottom-12 w-[115%] text-gold", flip ? "-right-8 -scale-x-100" : "-left-8")} fill="none">
          <path d="M0 90 C 110 200, 280 230, 420 170" stroke="currentColor" strokeWidth="1.6" opacity="0.8" />
        </svg>
      </div>

      {/* Details */}
      <div>
        <Reveal>
          <p className={cn("label flex items-center gap-3", dark ? "text-gold-light" : "text-burgundy")}>
            <span className="h-px w-7 bg-current opacity-60" />
            {award.short} · {award.city}
          </p>
        </Reveal>
        <SplitHeading text={award.title} className="mt-5 font-display text-display-lg font-medium" />
        <Reveal delay={0.1}>
          <p className={cn("mt-6 text-lead", dark ? "text-ivory/85" : "text-muted")}>{award.summary}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className={cn("mt-9 rounded-[1.5rem] p-px", dark ? "bg-gradient-to-br from-gold-light/70 via-gold/30 to-transparent" : "bg-gradient-to-br from-gold/70 via-gold/25 to-burgundy/20")}>
            <dl className={cn("divide-y rounded-[calc(1.5rem-1px)] px-6 py-2", dark ? "divide-ivory/10 bg-burgundy-deep/80 backdrop-blur" : "divide-ebony/[0.07] bg-ivory-soft")}>
              {facts.map((f) => (
                <div key={f.k} className="flex items-center gap-4 py-4">
                  <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full", dark ? "bg-gold/15 text-gold-light ring-1 ring-gold/30" : "bg-gradient-to-br from-gold-light/60 to-gold/40 text-ebony ring-1 ring-gold/40")}>
                    <Icon name={f.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <dt className={cn("text-xs font-semibold uppercase tracking-[0.16em]", dark ? "text-ivory/55" : "text-ebony/50")}>{f.k}</dt>
                    <dd className="mt-0.5 font-medium">{f.v}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
          <Button href={award.coverage.url} variant={dark ? "gold" : "burgundy"} icon="arrowUpRight">
            {award.coverage.label}
          </Button>
        </Reveal>
      </div>

      <Lightbox items={[{ src: award.trophy, alt: `${award.short} trophy`, caption: `${award.short} · ${award.title}` }]} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
