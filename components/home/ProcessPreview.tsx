import Image from "next/image";
import Link from "next/link";
import { steps } from "@/content/bespoke";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import { SilkFolds } from "@/components/ui/Decor";

/** Compact preview: six photo tiles with titles only. The full story lives on the Bespoke page. */
export function ProcessPreview() {
  return (
    <Section tone="emerald">
      <SilkFolds tone="emerald" />
      <Container>
        <SectionHeading tone="emerald" label="How bespoke works" title="From first message to *final fitting*" intro="Six simple steps, whether you're near the studio or in another state or country." />
      </Container>
      <StaggerGroup className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-2 sm:scroll-pl-8 sm:px-8 lg:mx-auto lg:grid lg:max-w-container lg:grid-cols-6 lg:overflow-visible lg:px-12">
        {steps.map((s) => (
          <StaggerItem key={s.title} className="w-[42vw] shrink-0 snap-start sm:w-[28vw] lg:w-auto">
            <Link href="/bespoke" className="group relative block aspect-[3/4] overflow-hidden rounded-[1.25rem] shadow-lift ring-1 ring-gold/45 transition-all duration-500 hover:-translate-y-1 hover:ring-2 hover:ring-gold">
              <Image src={s.image} alt={s.alt} fill placeholder="blur" sizes="(min-width: 1024px) 16vw, 42vw" className="object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4">
                <span aria-hidden className="h-[2px] w-4 bg-gold" />
                <span className="font-display text-lg leading-tight">{s.title}</span>
              </span>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
      <Container className="mt-12 text-center">
        <Button href="/bespoke" variant="gold">
          See how it works
        </Button>
      </Container>
    </Section>
  );
}
