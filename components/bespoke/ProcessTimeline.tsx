"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { steps } from "@/content/bespoke";
import { whatsappLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";

/** A gold thread that draws itself down the page as you scroll, with the steps alternating either side. */
export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <div ref={ref} className="relative mt-20">
      <div aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-ivory/12 md:left-1/2" />
      <motion.div aria-hidden style={{ scaleY: reduce ? 1 : scaleY }} className="absolute bottom-0 left-5 top-0 w-[2px] origin-top bg-gradient-to-b from-gold via-gold-light to-gold md:left-1/2 md:-translate-x-[0.5px]" />

      <ol className="space-y-16 md:space-y-24">
        {steps.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={s.title} className="relative grid items-center gap-8 pl-14 md:grid-cols-2 md:gap-16 md:pl-0">
              <span aria-hidden className="absolute left-5 top-6 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-ebony ring-2 ring-gold md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <div className={cn(flip && "md:order-2")}>
                <ImageReveal className="aspect-[4/3] rounded-[1.75rem] bg-ebony-soft shadow-lift" from={flip ? "bottom" : "left"}>
                  <Image src={s.image} alt={s.alt} fill placeholder="blur" sizes="(min-width: 768px) 42vw, 85vw" className="object-cover" />
                </ImageReveal>
              </div>
              <Reveal className={cn(flip ? "md:order-1 md:text-right" : "")}>
                <p className={cn("label flex items-center gap-3 text-gold", flip && "md:justify-end")}>
                  <span className="h-px w-7 bg-current opacity-60" />
                  {i === 0 ? "Where it starts" : i === steps.length - 1 ? "Where it ends" : "Then"}
                </p>
                <h3 className="mt-4 font-display text-display-md">{s.title}</h3>
                <p className={cn("mt-4 max-w-md text-lead text-ivory/80", flip && "md:ml-auto")}>{s.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="relative mt-20 pl-14 md:pl-0">
        <div className="mx-auto max-w-xl rounded-[1.75rem] border border-gold/30 bg-gradient-to-br from-burgundy to-burgundy-deep p-8 text-center shadow-lift md:p-10">
          <p className="label text-gold-light">And then</p>
          <p className="mt-4 font-display text-display-sm">You wear it, and it fits like it was made for you. Because it was.</p>
          <div className="mt-8 flex justify-center">
            <Button href={whatsappLink()} icon="whatsapp">
              Start your piece
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
