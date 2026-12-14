"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { images } from "@/content/images";
import { whatsappLink } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Label } from "@/components/ui/Label";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

export function CtaBanner() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <section className="bg-ivory pb-20 pt-4 md:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ebony px-6 py-20 text-center text-ivory sm:px-12 md:rounded-[2.5rem] md:py-28">
          <Image src={images.mood.tools} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" placeholder="blur" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ebony/80 via-ebony/70 to-burgundy-deep/85" />
          <Reveal>
            <Label className="text-gold-light">Your piece, your story</Label>
          </Reveal>
          <SplitHeading text="Let's make *your next outfit*" accentClass="accent text-foil" className="mx-auto mt-6 max-w-3xl font-display text-display-lg font-medium" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-lead text-ivory/85">
              Tell us the occasion and the look you want. We&apos;ll handle the rest, wherever you are.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Button href={whatsappLink()} icon="whatsapp">
                Chat on WhatsApp
              </Button>
            </Magnetic>
            <Button href="/contact" variant="outlineLight">
              Other ways to reach us
            </Button>
            <CopyEmail />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
