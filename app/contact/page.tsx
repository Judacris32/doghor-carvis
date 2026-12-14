import type { Metadata } from "next";
import { images } from "@/content/images";
import { mailtoLink, site, whatsappLink } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";
import { SplitHeading } from "@/components/motion/SplitHeading";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a consultation with ${site.name}. Email ${site.email}, WhatsApp or call ${site.phoneDisplay}. Serving clients across Nigeria and abroad.`,
};

const include = [
  "The occasion and the date you need the piece by",
  "A photo or description of the style you have in mind",
  "Where you are, so we can plan measurements and delivery",
  "Your fabric, if you already have one",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={images.mood.stepDelivery}
        alt="A finished burgundy kaftan folded in gold tissue inside a black box"
        position="center 45%"
        crumb="Contact"
        label="Get in touch"
        title="Let's talk about *your outfit*"
        intro="Email is the best place to start. For quick questions, WhatsApp works too."
      />

      <Section tone="ivory" glow="top">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <Label className="text-burgundy">Write to us</Label>
            </Reveal>
            <Reveal delay={0.1}>
              <a href={mailtoLink()} className="mt-6 inline-block break-all font-display text-[clamp(2rem,6.5vw,5rem)] leading-tight text-ebony transition-colors duration-500 hover:text-burgundy">
                {site.email}
              </a>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href={mailtoLink()} variant="burgundy" icon="mail">
                Send an email
              </Button>
              <CopyEmail tone="light" />
            </Reveal>
          </div>

          <StaggerGroup className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem className="h-full">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-[1.5rem] bg-emerald p-7 text-ivory shadow-card transition-transform duration-500 hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ebony">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <h2 className="mt-6 font-display text-2xl">WhatsApp</h2>
                <p className="mt-2 text-ivory/80">{site.phoneDisplay}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-gold-light">Start a chat →</span>
              </a>
            </StaggerItem>
            <StaggerItem className="h-full">
              <a href={site.phoneHref} className="group flex h-full flex-col rounded-[1.5rem] bg-burgundy p-7 text-ivory shadow-card transition-transform duration-500 hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ebony">
                  <Icon name="phone" />
                </span>
                <h2 className="mt-6 font-display text-2xl">Call</h2>
                <p className="mt-2 text-ivory/80">{site.phoneDisplay}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-gold-light">Call the studio →</span>
              </a>
            </StaggerItem>
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col rounded-[1.5rem] bg-navy p-7 text-ivory shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ebony">
                  <Icon name="pin" />
                </span>
                <h2 className="mt-6 font-display text-2xl">The studio</h2>
                <p className="mt-2 text-ivory/80">{site.studio}</p>
                <span className="mt-auto pt-6 text-sm text-ivory/60">Where every piece is made</span>
              </div>
            </StaggerItem>
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col rounded-[1.5rem] bg-ebony p-7 text-ivory shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ebony">
                  <Icon name="globe" />
                </span>
                <h2 className="mt-6 font-display text-2xl">Anywhere else</h2>
                <p className="mt-2 text-ivory/80">Across Nigeria and abroad, with remote consultations and delivery.</p>
                <a href="/bespoke#measurements" className="mt-auto pt-6 text-sm font-semibold text-gold-light">
                  Measurement guide →
                </a>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </Container>
      </Section>

      <Section tone="sand" glow="bottom">
        <Container>
          <div className="mx-auto grid max-w-5xl items-start gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <Label center={false} className="text-burgundy">
                  Before you write
                </Label>
              </Reveal>
              <SplitHeading text="What to *include*" accentClass="accent marker text-burgundy" className="mt-5 font-display text-display-lg font-medium" />
              <Reveal delay={0.1}>
                <p className="mt-6 text-lead text-muted">A few details up front help us reply with a proper answer, not just more questions.</p>
              </Reveal>
            </div>
            <StaggerGroup className="space-y-3">
              {include.map((t) => (
                <StaggerItem key={t}>
                  <div className="flex items-start gap-4 rounded-2xl bg-ivory-soft p-5 shadow-card">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-burgundy text-gold-light">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <p className="leading-relaxed">{t}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Container>
      </Section>
    </>
  );
}
