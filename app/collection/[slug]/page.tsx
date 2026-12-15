import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryName, getPiece, pieces, toneClasses } from "@/content/collection";
import { mailtoLink, whatsappLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import { PieceCard } from "@/components/collection/PieceCard";
import { StudioView } from "@/components/collection/StudioView";

export function generateStaticParams() {
  return pieces.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPiece(params.slug);
  if (!p) return {};
  return { title: p.name, description: p.summary };
}

const promises = [
  { icon: "ruler" as const, text: "Cut to your measurements" },
  { icon: "scissors" as const, text: "Fabric and colour can be changed" },
  { icon: "box" as const, text: "Delivered across Nigeria and abroad" },
];

export default function PiecePage({ params }: { params: { slug: string } }) {
  const piece = getPiece(params.slug);
  if (!piece) notFound();
  const idx = pieces.findIndex((p) => p.slug === piece.slug);
  const sameCategory = pieces.filter((p) => p.category === piece.category && p.slug !== piece.slug);
  const more = [...sameCategory, ...pieces.filter((p) => p.category !== piece.category)].slice(0, 3);
  const next = pieces[(idx + 1) % pieces.length];
  const light = piece.tone === "sand";

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ebony pb-20 pt-32 text-ivory md:pb-28 md:pt-40">
        <div aria-hidden className="absolute -right-40 top-0 -z-10 h-[70%] w-[60%] rounded-full bg-burgundy/40 blur-3xl" />
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-[0.8rem] text-ivory/65">
            <Link href="/" className="hover:text-gold">Home</Link>
            <span className="text-gold">/</span>
            <Link href="/collection" className="hover:text-gold">Collection</Link>
            <span className="text-gold">/</span>
            <span className="text-ivory">{piece.name}</span>
          </nav>
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <Reveal className={cn("relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-b shadow-lift", toneClasses[piece.tone])}>
              {piece.worn ? (
                <>
                  <Image src={piece.cutout} alt={`${piece.name}, worn by Doghor Carvis`} fill priority placeholder="blur" sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover object-top" />
                  <div aria-hidden className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-gold/40" />
                  <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-ebony/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" /> Designed, made and worn by Doghor
                  </span>
                </>
              ) : (
                <>
                  <div aria-hidden className={cn("absolute left-1/2 top-[15%] h-[60%] w-[80%] -translate-x-1/2 rounded-full blur-3xl", light ? "bg-white/55" : "bg-white/10")} />
                  <div className="absolute inset-x-[10%] bottom-0 top-[6%]">
                    <Image src={piece.cutout} alt={piece.name} fill priority sizes="(min-width: 1024px) 45vw, 90vw" className="object-contain object-bottom drop-shadow-[0_28px_36px_rgba(0,0,0,0.4)]" />
                  </div>
                </>
              )}
            </Reveal>
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="label flex items-center gap-3 text-gold">
                  <span className="h-px w-7 bg-current opacity-60" />
                  {categoryName(piece.category)}
                </p>
              </Reveal>
              <SplitHeading as="h1" immediate delay={0.2} text={piece.name} className="mt-5 font-display text-display-lg font-medium" />
              <Reveal delay={0.2}>
                <p className="mt-6 text-lead text-ivory/80">{piece.summary}</p>
              </Reveal>
              <Reveal delay={0.3}>
                <h2 className="label mt-10 text-gold-light">The details</h2>
                <ul className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
                  {piece.details.map((d) => (
                    <li key={d} className="flex items-center gap-3 py-3.5 text-ivory/90">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.35}>
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {promises.map((p) => (
                    <li key={p.text} className="flex items-start gap-2.5 text-sm leading-snug text-ivory/75">
                      <Icon name={p.icon} className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {p.text}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-3">
                <Button href={whatsappLink(`Hello Doghor Couture Home, I'm interested in the ${piece.name}.`)} icon="whatsapp">
                  Order this style
                </Button>
                <Button href={mailtoLink(`Enquiry: ${piece.name}`)} variant="outlineLight" icon="mail">
                  Ask by email
                </Button>
              </Reveal>
              <Reveal delay={0.45} className="mt-8">
                <StudioView src={piece.studio} name={piece.name} worn={piece.worn} />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="ivory" glow="top">
        <Container>
          <SectionHeading tone="ivory" label="Keep browsing" title="You might *also like*" />
          <StaggerGroup className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {more.map((p) => (
              <StaggerItem key={p.slug}>
                <PieceCard piece={p} />
              </StaggerItem>
            ))}
          </StaggerGroup>
          <div className="mt-14 flex flex-wrap justify-center gap-3">
            <Button href={`/collection/${next.slug}`} variant="ebony">
              Next: {next.name}
            </Button>
            <Button href="/collection" variant="outlineDark">
              Back to the collection
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
