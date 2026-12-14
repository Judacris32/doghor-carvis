"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { images } from "@/content/images";
import { whatsappLink } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Magnetic } from "@/components/motion/Magnetic";
import { ease } from "@/components/motion/ease";

const slides = [
  { src: images.mood.atelierAgbada, alt: "A burgundy agbada with an embroidered chest on a dress form in a warmly lit atelier", position: "70% center" },
  { src: images.mood.emeraldBrocade, alt: "Folded emerald brocade, ivory jacquard and burgundy silk with a spool of gold thread", position: "center" },
  { src: images.mood.chalkBurgundy, alt: "A tailor marking burgundy fabric with chalk beside brass shears and a tape measure", position: "center" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "20%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ebony pb-28 pt-36 text-ivory">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.6, ease: "easeInOut" }, scale: { duration: 8, ease: "linear" } }}
          >
            <Image src={slides[i].src} alt={slides[i].alt} fill priority={i === 0} placeholder="blur" sizes="100vw" className="object-cover" style={{ objectPosition: slides[i].position }} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(18,9,6,0.62)_0%,rgba(18,9,6,0.86)_75%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ebony to-transparent" />

      <motion.div style={{ opacity: fade }} className="w-full">
        <Container className="text-center">
          <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.3 }}>
            <Label className="text-gold-light">Bespoke African menswear</Label>
          </motion.div>
          <SplitHeading
            as="h1"
            immediate
            delay={0.4}
            text="Every style|tells *a story*"
            accentClass="accent text-foil pr-[0.06em]"
            className="mx-auto mt-7 max-w-5xl font-display text-display-2xl font-medium"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.95 }}
            className="mx-auto mt-8 max-w-2xl text-lead text-ivory/85"
          >
            Native wear and casual shirts designed by Doghor Carvis and sewn to your exact measurements, whether you live in Nigeria or abroad.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
            className="mt-11 flex flex-wrap items-center justify-center gap-3"
          >
            <Magnetic>
              <Button href={whatsappLink()} icon="whatsapp">
                Book a consultation
              </Button>
            </Magnetic>
            <Button href="/collection" variant="outlineLight">
              View the collection
            </Button>
          </motion.div>
        </Container>
      </motion.div>

      <div className="absolute inset-x-0 bottom-8">
        <Container className="flex items-end justify-between gap-6">
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="hidden max-w-xs text-left text-sm leading-relaxed text-ivory/70 md:block"
          >
            <span className="text-gold-light">Emerging Menswear Designer of the Year</span>
            <br />
            African Fashion and Arts Awards 2025
          </motion.p>
          <div className="mx-auto flex items-center gap-2 md:mx-0" role="tablist" aria-label="Hero images">
            {slides.map((s, k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`Show image ${k + 1}`}
                onClick={() => setI(k)}
                className="group relative h-6 w-10"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-ivory/25">
                  {k === i && (
                    <motion.span
                      key={i}
                      className="absolute inset-y-0 left-0 bg-gold"
                      initial={{ width: reduce ? "100%" : "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: reduce ? 0 : 6.5, ease: "linear" }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <motion.a
            href="#meet"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="hidden items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-gold-light md:flex"
          >
            Scroll
            <span className="relative block h-10 w-[1.5px] overflow-hidden bg-ivory/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-gold"
                animate={reduce ? undefined : { y: ["-100%", "200%"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.a>
        </Container>
      </div>
    </section>
  );
}
