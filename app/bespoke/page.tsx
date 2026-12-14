import type { Metadata } from "next";
import { images } from "@/content/images";
import { faqs, remote } from "@/content/bespoke";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Faq } from "@/components/ui/Faq";
import { Icon, type IconName } from "@/components/ui/Icon";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessTimeline } from "@/components/bespoke/ProcessTimeline";
import { MeasurementGuide } from "@/components/bespoke/MeasurementGuide";

export const metadata: Metadata = {
  title: "Bespoke",
  description: "How a Doghor Couture Home piece is made: consultation, measurements, fabric, cutting, fitting and delivery, for clients across Nigeria and abroad.",
};

const icons: IconName[] = ["chat", "ruler", "box"];

export default function BespokePage() {
  return (
    <>
      <PageHero
        image={images.mood.designDesk}
        alt="A navy kaftan on a dress form beside a design sketch, fabric and tailoring tools"
        crumb="Bespoke"
        label="How bespoke works"
        title="Made for you, *not a size chart*"
        intro="Six simple steps from your first message to the day your outfit arrives, whether you live near the studio or in another country."
      />

      <Section tone="ebony" glow="top">
        <Container>
          <SectionHeading tone="ebony" label="The process" title="Step by step, *stitch by stitch*" intro="We take our time at every stage, because that's how you get a good fit." />
          <ProcessTimeline />
        </Container>
      </Section>

      <Section tone="navy" glow="sides">
        <Container>
          <SectionHeading
            tone="navy"
            label="Ordering from afar"
            title="Not in Yenagoa? *No problem*"
            intro="We work with clients in other states and other countries. Here's how we make distance disappear."
          />
          <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
            {remote.map((r, k) => (
              <StaggerItem key={r.title}>
                <div className="h-full rounded-[1.5rem] border border-ivory/10 bg-navy-soft/60 p-7 transition-colors duration-500 hover:border-gold/40">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ebony">
                    <Icon name={icons[k]} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl">{r.title}</h3>
                  <p className="mt-3 leading-relaxed text-ivory/80">{r.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <Section tone="ivory" glow="top" id="measurements">
        <Container>
          <SectionHeading
            tone="ivory"
            label="Measurement guide"
            title="Measure yourself *with confidence*"
            intro="Tap a point on the figure or a name below to see how to take each measurement. We'll always double-check them with you before cutting."
          />
          <Reveal className="mt-16">
            <MeasurementGuide />
          </Reveal>
        </Container>
      </Section>

      <Section tone="sand" glow="bottom">
        <Container>
          <div className="mx-auto max-w-4xl">
            <SectionHeading tone="sand" label="Good to know" title="Questions people *often ask*" />
            <Reveal className="mt-12">
              <Faq items={faqs} />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
