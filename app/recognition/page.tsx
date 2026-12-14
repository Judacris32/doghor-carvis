import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/content/images";
import { awards, press } from "@/content/recognition";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { SilkFolds, SilkWave } from "@/components/ui/Decor";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import { AwardFeature } from "@/components/recognition/AwardFeature";

export const metadata: Metadata = {
  title: "Recognition",
  description: "Awards and press for Doghor Couture Home and Doghor Carvis, including AFAA 2025 Emerging Menswear Designer of the Year and AFDA 2025.",
};

const stats = [
  { n: 2, label: "Industry awards in 2025" },
  { n: 3, label: "National press features" },
  { n: 2, label: "Award nights, Lagos and Abuja" },
];

export default function RecognitionPage() {
  const [afaa, afda] = awards;
  return (
    <>
      <PageHero
        image={images.awards.afaaTrophy}
        alt="The AFAA 2025 trophy"
        soft
        crumb="Recognition"
        label="Awards and press"
        title="Recognised by *the industry*"
        intro="In 2025, Doghor Couture Home was honoured at two of Africa's fashion award nights and featured in the national press."
      />

      {/* AFAA: ivory with gold glow and a burgundy silk wave */}
      <section className="relative isolate overflow-clip bg-ivory pb-32 pt-20 text-ebony md:pb-40 md:pt-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 top-0 h-[60%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.18),transparent)] blur-2xl" />
          <div className="absolute -left-40 bottom-10 h-[50%] w-[45%] rounded-full bg-[radial-gradient(closest-side,rgba(106,13,37,0.08),transparent)] blur-2xl" />
        </div>
        <SilkWave side="left" id="rec-wave" />
        <Container>
          <SectionHeading tone="ivory" label="The awards" title="Two stages, *two honours*" intro="One in Abuja and one in Lagos, less than three weeks apart." />
          <div className="mt-20">
            <AwardFeature award={afaa} />
          </div>
        </Container>
      </section>

      {/* AFDA: burgundy silk */}
      <section className="relative isolate overflow-clip bg-burgundy py-24 text-ivory md:py-32">
        <SilkFolds />
        <Container>
          <AwardFeature award={afda} flip tone="dark" />
        </Container>
      </section>

      {/* Stats band */}
      <section className="relative isolate overflow-clip bg-gold py-14 text-ebony md:py-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(110deg,#C9A12E_0%,#E7C964_35%,#D4AF37_55%,#B88F27_100%)]" />
          <div className="absolute -top-1/2 left-1/4 h-[200%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </div>
        <Container>
          <div className="grid gap-8 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ebony/20">
            {stats.map((s) => (
              <Reveal key={s.label} className="px-4">
                <p className="font-display text-6xl font-medium md:text-7xl">
                  <CountUp to={s.n} />
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-ebony/75">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Press */}
      <section className="relative isolate overflow-clip bg-sand-soft py-24 text-ebony md:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-20%] h-[60%] w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.7),transparent)] blur-2xl" />
          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(106,13,37,0.12),transparent)] blur-2xl" />
        </div>
        <Container>
          <SectionHeading
            tone="sand"
            label="In the press"
            title="In *the news*"
            intro="What newspapers and magazines have written about Doghor's work and awards. Each article opens on the publisher's website."
          />
          <StaggerGroup className="mt-16 grid gap-7 md:grid-cols-3">
            {press.map((p) => (
              <StaggerItem key={p.outlet} className="h-full">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full rounded-[1.75rem] bg-gradient-to-b from-gold/80 via-gold/35 to-burgundy/25 p-px shadow-card transition-all duration-700 ease-lux hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.75rem-1px)] bg-ivory-soft">
                    <div className="relative aspect-[16/11] overflow-hidden bg-ebony">
                      <Image src={p.image} alt="" fill sizes="30vw" className="scale-125 object-cover opacity-50 blur-xl" />
                      <div className="absolute inset-[6%]">
                        <Image src={p.image} alt={`Screenshot of the ${p.outlet} article`} fill sizes="(min-width: 768px) 28vw, 85vw" className="rounded-lg object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.4)] transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.04]" />
                      </div>
                      <span className="absolute left-4 top-4 rounded-full bg-ebony/75 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur">
                        {p.kind}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <p className="label text-burgundy">{p.outlet}</p>
                      <h3 className="mt-3 font-display text-[1.35rem] leading-snug">{p.title}</h3>
                      <p className="mt-4 text-sm text-muted">
                        By {p.author} · {p.date}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-3 pt-7 text-sm font-semibold">
                        Read the article
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-burgundy text-ivory transition-colors duration-500 group-hover:bg-gold group-hover:text-ebony">
                          <Icon name="arrowUpRight" className="h-4 w-4" />
                        </span>
                      </span>
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    </>
  );
}
