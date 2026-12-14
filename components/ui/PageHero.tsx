"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ease } from "@/components/motion/ease";
import { Label } from "./Label";
import { Container } from "./Container";

type Props = {
  image: StaticImageData;
  alt: string;
  label: string;
  title: string;
  intro?: string;
  crumb: string;
  position?: string;
  /** soften low-resolution photos */
  soft?: boolean;
  /** extra darkening for bright, real-world photos */
  dim?: boolean;
};

export function PageHero({ image, alt, label, title, intro, crumb, position = "center", soft, dim }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-ebony pb-20 pt-36 text-ivory md:min-h-[82svh]">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.14 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 2.4, ease }}
        >
          <Image src={image} alt={alt} fill priority placeholder="blur" sizes="100vw" className={soft ? "scale-110 object-cover blur-[6px]" : "object-cover"} style={{ objectPosition: position }} />
        </motion.div>
      </motion.div>
      <div aria-hidden className={dim ? "absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(18,9,6,0.78)_0%,rgba(18,9,6,0.9)_70%)]" : "absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(18,9,6,0.58)_0%,rgba(18,9,6,0.82)_70%)]"} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ebony/80 to-transparent" />

      <Container className="text-center">
        <motion.nav
          aria-label="Breadcrumb"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="mb-8 flex items-center justify-center gap-2 text-[0.8rem] text-ivory/70"
        >
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span aria-hidden className="text-gold">/</span>
          <span className="text-ivory">{crumb}</span>
        </motion.nav>
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <Label className="text-gold-light">{label}</Label>
        </motion.div>
        <SplitHeading
          as="h1"
          text={title}
          immediate
          delay={0.35}
          accentClass="accent text-foil"
          className="mx-auto mt-6 max-w-5xl font-display text-display-xl font-medium"
        />
        {intro && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.8 }}
            className="mx-auto mt-7 max-w-2xl text-lead text-ivory/85"
          >
            {intro}
          </motion.p>
        )}
      </Container>
    </section>
  );
}
