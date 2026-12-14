"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { anatomy } from "@/content/atelier";
import { images } from "@/content/images";
import { cn } from "@/lib/cn";
import { ease } from "@/components/motion/ease";

export function Anatomy() {
  const [active, setActive] = useState(anatomy[0].id);
  const current = anatomy.find((a) => a.id === active)!;
  const img = images.garments.ivoryZigzagKaftan;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-b from-emerald-soft to-emerald-deep px-[10%] pt-[8%] shadow-lift">
        <div aria-hidden className="absolute left-1/2 top-[12%] h-[60%] w-[80%] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="relative" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
          <Image src={img} alt="Ivory Zigzag Kaftan" fill sizes="(min-width: 1024px) 34vw, 80vw" className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]" />
          {anatomy.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setActive(a.id)}
              aria-label={a.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${a.x}%`, top: `${a.y}%` }}
            >
              <span className={cn("relative grid h-8 w-8 place-items-center rounded-full border-2 transition-all duration-300", active === a.id ? "border-gold bg-burgundy" : "border-ivory/80 bg-ebony/50 backdrop-blur hover:border-gold")}>
                {active === a.id && <span className="absolute inset-0 animate-ping rounded-full bg-gold/40 motion-reduce:animate-none" />}
                <span className={cn("h-2 w-2 rounded-full", active === a.id ? "bg-gold-light" : "bg-ivory")} />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <ul className="space-y-2">
          {anatomy.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => setActive(a.id)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition-colors duration-300",
                  active === a.id ? "bg-ebony text-ivory" : "text-ebony hover:bg-ebony/5",
                )}
              >
                <span aria-hidden className={cn("h-[2px] transition-all duration-500", active === a.id ? "w-10 bg-gold" : "w-5 bg-burgundy/50")} />
                <span className="font-display text-xl">{a.name}</span>
              </button>
              <AnimatePresence initial={false}>
                {active === a.id && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className="overflow-hidden px-5 text-muted"
                  >
                    <span className="block py-3 leading-relaxed">{current.text}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
