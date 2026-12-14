import Image from "next/image";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SilkWave } from "@/components/ui/Decor";

const facts = [
  { k: "Role", v: site.founderRole },
  { k: "Recognition", v: "Two industry awards in 2025" },
  { k: "Clients", v: "Across Nigeria and abroad" },
];

export function MeetDesigner() {
  return (
    <Section tone="ivory" glow="top" id="meet">
      <SilkWave id="meet-wave" />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden className="absolute -left-4 -top-4 h-[55%] w-[62%] rounded-tl-[2.4rem] rounded-br-[1rem] bg-gradient-to-br from-burgundy-soft to-burgundy-deep sm:-left-6 sm:-top-6" />
            <ImageReveal className="aspect-[4/5] rounded-[2rem] bg-caramel shadow-lift">
              <Image src={images.real.doghorPortrait} alt="Doghor Carvis, founder and creative director of Doghor Couture Home" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
            </ImageReveal>
            <Reveal delay={0.5} className="absolute -bottom-6 right-4 rounded-2xl bg-ebony px-5 py-4 text-ivory shadow-lift sm:-right-6">
              <p className="font-display text-lg italic text-gold-light">Doghor Carvis</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ivory/60">Founder &amp; Creative Director</p>
            </Reveal>
            <svg aria-hidden viewBox="0 0 400 260" className="pointer-events-none absolute -bottom-10 -left-6 w-[115%] text-gold" fill="none">
              <path d="M0 120 C 110 230, 280 260, 420 200" stroke="currentColor" strokeWidth="1.6" opacity="0.85" />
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
