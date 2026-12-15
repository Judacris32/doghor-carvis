import Image from "next/image";
import Link from "next/link";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SilkWave } from "@/components/ui/Decor";

const facts = [
  { k: "Role", v: site.founderRole },
  { k: "Recognition", v: "Two industry awards in 2025" },
  { k: "Clients", v: "Across Nigeria and abroad" },
];

const wearing = [
  { href: "/collection/white-embroidered-agbada", label: "White Embroidered Agbada" },
  { href: "/collection/charcoal-kaftan-set", label: "Charcoal Kaftan Set" },
];

export function MeetDesigner() {
  return (
    <Section tone="ivory" glow="top" id="meet">
      <SilkWave id="meet-wave" />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Photo composition: main portrait, inset portrait in a gold frame, name tag */}
          <div className="relative mx-auto w-full max-w-md pb-14 sm:pb-16 lg:max-w-none lg:pr-10">
            <div aria-hidden className="absolute -left-4 -top-4 h-[50%] w-[58%] rounded-tl-[2.4rem] rounded-br-[1rem] bg-gradient-to-br from-burgundy-soft to-burgundy-deep sm:-left-6 sm:-top-6" />
            <div aria-hidden className="absolute -right-2 top-[18%] h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.35),transparent)] blur-xl" />

            <ImageReveal className="aspect-[4/5] rounded-[2rem] rounded-tr-[6rem] bg-ebony shadow-lift">
              <Image
                src={images.real.doghorAgbada}
                alt="Doghor Carvis wearing the White Embroidered Agbada, one of his own designs"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-top"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ebony/55 to-transparent" />
            </ImageReveal>

            {/* inset portrait */}
            <Reveal delay={0.45} y={40} className="absolute bottom-0 right-0 w-[42%] sm:-right-2 lg:right-0">
              <div className="rounded-[1.6rem] bg-gradient-to-br from-gold-light via-gold to-[#B08A2E] p-[3px] shadow-lift">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(1.6rem-3px)]">
                  <Image src={images.real.doghorCharcoal} alt="Doghor Carvis wearing the Charcoal Kaftan Set, one of his own designs" fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover object-top" />
                </div>
              </div>
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ebony px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-light shadow-card">
                His own designs
              </span>
            </Reveal>

            {/* name tag */}
            <Reveal delay={0.6} className="absolute -left-3 bottom-20 max-w-[54%] sm:-left-6 sm:bottom-28 sm:max-w-none">
              <div className="rounded-2xl bg-ebony/90 px-4 py-3 text-ivory shadow-lift backdrop-blur sm:px-5 sm:py-4">
                <p className="font-display text-base italic text-gold-light sm:text-lg">Doghor Carvis</p>
                <p className="text-[0.6rem] uppercase tracking-[0.16em] text-ivory/60 sm:text-[0.65rem] sm:tracking-[0.2em]">Founder &amp; Creative Director</p>
              </div>
            </Reveal>

            <svg aria-hidden viewBox="0 0 400 260" className="pointer-events-none absolute -bottom-4 -left-8 w-[90%] text-gold" fill="none">
              <path d="M0 120 C 110 230, 260 250, 400 190" stroke="currentColor" strokeWidth="1.6" opacity="0.85" />
            </svg>
          </div>

          <div>
            <SectionHeading tone="ivory" align="left" label="Meet the designer" title="The man behind *the brand*" />
            <Reveal delay={0.1}>
              <p className="mt-7 text-lead text-muted">
                Doghor Carvis started Doghor Couture Home because he believes a man&apos;s clothes should say something about him. He takes traditional African styles and gives them a clean, modern finish, so you can wear your culture proudly anywhere you go.
              </p>
              <p className="mt-5 leading-relaxed text-muted">
                Nothing here is mass-produced. Every outfit is sewn only after you order it, using your own measurements. In 2025, his work won two awards: one at the African Fashion Designers Award in Lagos and another at the African Fashion and Arts Awards in Abuja.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <dl className="mt-9 grid gap-4 border-y border-ebony/10 py-6 sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="label text-burgundy">{f.k}</dt>
                    <dd className="mt-2 font-display text-lg leading-snug">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="mr-1 text-sm text-muted">In the photos:</span>
                {wearing.map((w) => (
                  <Link
                    key={w.href}
                    href={w.href}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-ivory-soft px-3.5 py-1.5 text-sm font-semibold transition-colors duration-500 hover:border-burgundy hover:bg-burgundy hover:text-ivory"
                  >
                    {w.label}
                    <Icon name="arrow" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-3">
              <Button href="/about" variant="ebony">
                Read his story
              </Button>
              <Button href="/recognition" variant="outlineDark">
                See the awards
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
