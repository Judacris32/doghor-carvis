import Image from "next/image";
import { awards } from "@/content/recognition";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import { Icon } from "@/components/ui/Icon";

export function RecognitionPreview() {
  return (
    <Section tone="gold">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(110deg,#C9A12E_0%,#E7C964_35%,#D4AF37_55%,#B88F27_100%)]" />
        <div className="absolute -top-1/4 left-[18%] h-[150%] w-1/4 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="absolute -top-1/4 right-[12%] h-[150%] w-[12%] rotate-12 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>
      <Container>
        <SectionHeading
          tone="gold"
          label="Recognition"
          title="An award-winning *year*"
          intro="In 2025, Doghor Couture Home won two African fashion awards."
        />
        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {awards.map((a) => (
            <StaggerItem key={a.id}>
              <article className="group relative grid h-full overflow-hidden rounded-[1.75rem] bg-ebony text-ivory shadow-lift ring-1 ring-ebony/20 sm:grid-cols-[0.85fr_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden bg-ebony-soft sm:aspect-auto">
                  <Image src={a.trophy} alt={`${a.short} trophy`} fill placeholder="blur" sizes="(min-width: 768px) 22vw, 90vw" className="object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-105" />
                  <span aria-hidden className="absolute bottom-4 right-4 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-gold-light via-gold to-[#B08A2E] p-1 shadow-lift">
                    <span className="grid h-full w-full place-items-center rounded-full border border-ebony/25 text-ebony">
                      <Icon name="medal" className="h-5 w-5" />
                    </span>
                  </span>
                </div>
                <div className="flex flex-col p-7">
                  <p className="label text-gold">{a.short}</p>
                  <h3 className="mt-4 pr-2 font-display text-2xl leading-snug">{a.title}</h3>
                  <p className="mt-3 text-sm text-ivory/70">{a.organiser}</p>
                  <p className="mt-auto pt-6 text-sm text-ivory/60">
                    {a.date} · {a.venue}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-12 text-center">
          <Button href="/recognition" variant="ebony">
            Awards and press coverage
          </Button>
        </div>
      </Container>
    </Section>
  );
}
