import Image from "next/image";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

const pillars: { icon: IconName; label: string }[] = [
  { icon: "scissors", label: "Bespoke craftsmanship" },
  { icon: "pattern", label: "African heritage" },
  { icon: "layers", label: "Modern menswear" },
];

export function StoryIntro() {
  return (
    <section className="relative isolate overflow-hidden bg-ivory py-20 text-ebony md:py-28 lg:py-32">
      {/* soft sheen + burgundy silk wave, bottom right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.14),transparent)] blur-2xl" />
        <svg viewBox="0 0 700 320" preserveAspectRatio="none" className="absolute -bottom-2 right-0 h-[170px] w-[78%] sm:h-[230px] lg:w-[46%]">
          <defs>
            <linearGradient id="story-silk" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8A1A36" />
              <stop offset="0.55" stopColor="#6A0D25" />
              <stop offset="1" stopColor="#3B0614" />
            </linearGradient>
            <linearGradient id="story-silk-2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#A2213F" stopOpacity="0" />
              <stop offset="1" stopColor="#A2213F" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path d="M0 320 C 180 300, 330 250, 470 160 C 560 100, 630 40, 700 0 L700 320 Z" fill="url(#story-silk)" />
          <path d="M140 320 C 300 290, 430 230, 540 150 C 610 100, 660 70, 700 55 L700 320 Z" fill="url(#story-silk-2)" />
          <path d="M0 320 C 180 300, 330 250, 470 160 C 560 100, 630 40, 700 0" stroke="#D4AF37" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* burgundy corner frame behind the portrait */}
            <div aria-hidden className="absolute -left-4 -top-4 h-[55%] w-[62%] rounded-tl-[2.4rem] rounded-br-[1rem] bg-gradient-to-br from-burgundy-soft to-burgundy-deep sm:-left-6 sm:-top-6" />
            <ImageReveal className="aspect-[4/5] rounded-[2rem] rounded-tr-[6rem] bg-ebony shadow-lift">
              <Image src={images.real.doghorCharcoal} alt={`${site.founder}, ${site.founderRole}, wearing the Charcoal Kaftan Set he designed`} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
            </ImageReveal>
            <svg aria-hidden viewBox="0 0 400 260" className="pointer-events-none absolute -bottom-10 -left-6 w-[120%] text-gold" fill="none">
              <path d="M0 120 C 110 230, 280 260, 420 200" stroke="currentColor" strokeWidth="1.6" opacity="0.85" />
            </svg>
          </div>

          <div>
            <SectionHeading tone="ivory" align="left" label="Meet Doghor Carvis" title="Clothes that say *who you are*" />
            <Reveal delay={0.1}>
              <p className="mt-7 text-lead text-ebony/80">
                {site.founder} is the founder and creative director of {site.name}. He loves fine craftsmanship, and he wants modern menswear to carry African identity with pride.
              </p>
            </Reveal>
            <StaggerGroup className="mt-9 grid grid-cols-1 gap-4 border-y border-ebony/10 py-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gold/40">
              {pillars.map((p) => (
                <StaggerItem key={p.label} className="flex items-center gap-3.5 sm:px-5 sm:first:pl-0">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-gold-light/60 to-gold/40 text-ebony ring-1 ring-gold/40">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <span className="text-[0.95rem] font-semibold leading-snug">{p.label}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <Reveal delay={0.15}>
              <p className="mt-8 leading-relaxed text-muted">
                The brand mixes traditional African style with modern design. Every outfit is made to order, for clients in Nigeria and around the world.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
              <Button href="/collection" variant="burgundy">
                See the collection
              </Button>
              <Button href="/recognition" variant="outlineDark">
                Awards and press
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
