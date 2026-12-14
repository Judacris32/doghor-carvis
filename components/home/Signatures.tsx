import Image from "next/image";
import Link from "next/link";
import { categories, pieces } from "@/content/collection";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

const cover: Record<string, string> = { native: "ivory-zigzag-kaftan", prints: "cobalt-camo-shirt", textured: "teal-textured-shirt" };

export function Signatures() {
  return (
    <Section tone="burgundy" glow="top">
      <Container>
        <SectionHeading
          tone="burgundy"
          label="The collection"
          title="Find *your style*"
          intro="From native sets for big occasions to bold shirts for everyday wear. Any style can be sewn to your size, in the fabric you like."
        />
        <StaggerGroup className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {categories.map((c) => {
            const p = pieces.find((x) => x.slug === cover[c.id])!;
            return (
              <StaggerItem key={c.id}>
                <Link href={`/collection?category=${c.id}`} className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ivory/10 bg-burgundy-deep/60 transition-colors duration-500 hover:border-gold/40">
                  <div className="relative aspect-[4/4.2] overflow-hidden bg-gradient-to-b from-sand-soft to-sand-deep">
                    <div aria-hidden className="absolute left-1/2 top-[15%] h-[60%] w-[75%] -translate-x-1/2 rounded-full bg-white/55 blur-3xl" />
                    <div className="absolute inset-x-[14%] bottom-0 top-[8%]">
                      <Image src={p.cutout} alt={p.name} fill sizes="(min-width: 768px) 30vw, 85vw" className="object-contain object-bottom drop-shadow-[0_20px_28px_rgba(0,0,0,0.3)] transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.05]" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-3">
                      <span aria-hidden className="h-[2px] w-7 bg-gold transition-all duration-500 group-hover:w-11" />
                      <h3 className="font-display text-[1.7rem]">{c.name}</h3>
                    </div>
                    <p className="mt-3 flex-1 leading-relaxed text-ivory/80">{c.blurb}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-light">
                      Explore
                      <Icon name="arrow" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
