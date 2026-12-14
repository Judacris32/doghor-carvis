import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/content/images";
import { glossary } from "@/content/atelier";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import { Gallery } from "@/components/atelier/Gallery";
import { Anatomy } from "@/components/atelier/Anatomy";

export const metadata: Metadata = {
  title: "Behind the scenes",
  description: "Inside the Doghor Couture Home workshop: pattern drafting, cutting, sewing and the team that makes every piece.",
};

export default function BehindTheScenesPage() {
  return (
    <>
      <PageHero
        image={images.mood.stitching}
        alt="Close-up of a sewing machine stitching burgundy fabric"
        crumb="Behind the scenes"
        label="Inside the workshop"
        title="Where every piece *begins*"
        intro="No factory line. A small team, a cutting table, a row of machines and a whiteboard full of patterns."
      />

      <Section tone="ebony" glow="top">
        <Container>
          <SectionHeading
            tone="ebony"
            label="The workshop"
            title="Inside *our workshop*"
            intro="Real photos from our workshop. Tap any photo to see it larger."
          />
          <div className="mt-14">
            <Gallery />
          </div>
        </Container>
      </Section>

      <Section tone="burgundy" glow="sides">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                tone="burgundy"
                align="left"
                label="Teaching the craft"
                title="Good tailoring is *passed on*"
                intro="Doghor doesn't just design. He teaches his team how to draw patterns at the whiteboard, line by line, so every outfit that leaves the workshop meets the same standard."
              />
              <Reveal delay={0.2}>
                <p className="mt-6 leading-relaxed text-ivory/80">
                  A good fit starts with a good pattern. When it&apos;s right on paper, the cutting is cleaner and the outfit sits well on the body.
                </p>
              </Reveal>
            </div>
            <div className="relative">
              <div aria-hidden className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-gold/20 blur-2xl" />
              <ImageReveal className="aspect-[1600/1247] rounded-[2rem] bg-burgundy-deep shadow-lift">
                <Image src={images.real.classWhiteboard} alt="Doghor teaching pattern drafting at the whiteboard" fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
              </ImageReveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" glow="top">
        <Container>
          <SectionHeading
            tone="sand"
            label="Anatomy of a piece"
            title="Up close with *the details*"
            intro="Take a closer look at the Ivory Zigzag Kaftan. Tap a point to see what goes into each part."
          />
          <Reveal className="mt-16">
            <Anatomy />
          </Reveal>
          <div className="mt-14 text-center">
            <Button href="/collection/ivory-zigzag-kaftan" variant="ebony">
              View this piece
            </Button>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" glow="bottom">
        <Container>
          <SectionHeading
            tone="ivory"
            label="Words we use"
            title="A short *tailoring glossary*"
            intro="New to bespoke or native wear? Here are a few words you'll hear in the studio."
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {glossary.map((g) => (
              <StaggerItem key={g.term} className="h-full">
                <div className="h-full rounded-[1.25rem] border border-ebony/10 bg-ivory-soft p-6 shadow-card transition-colors duration-500 hover:border-gold/60">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="h-[2px] w-5 bg-gold" />
                    <h3 className="font-display text-xl">{g.term}</h3>
                  </div>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{g.def}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>
    </>
  );
}
