import Image from "next/image";
import { images } from "@/content/images";
import { remote } from "@/content/bespoke";
import { whatsappLink } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

const icons: IconName[] = ["chat", "ruler", "box"];

export function Anywhere() {
  return (
    <Section tone="ivory" glow="bottom">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <SectionHeading
              tone="ivory"
              align="left"
              label="Across Nigeria and abroad"
              title="Wherever you are, *we'll fit you*"
              intro="You don't have to visit the studio to get a Doghor outfit. Clients in other states and other countries order from home, and the fit is just as good."
            />
            <StaggerGroup className="mt-10 space-y-4">
              {remote.map((r, k) => (
                <StaggerItem key={r.title}>
                  <div className="flex gap-5 rounded-2xl border border-ebony/10 bg-ivory-soft p-5 transition-colors duration-500 hover:border-gold/50">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-burgundy text-gold-light">
                      <Icon name={icons[k]} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl">{r.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-muted">{r.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={whatsappLink("Hello, I'm outside Yenagoa and would like to order a bespoke piece.")} icon="whatsapp" variant="burgundy">
                Start a remote order
              </Button>
              <Button href="/bespoke#measurements" variant="outlineDark">
                Measurement guide
              </Button>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div aria-hidden className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-burgundy/25 via-gold/20 to-transparent blur-2xl" />
            <ImageReveal className="aspect-[4/5] rounded-[2rem] bg-ebony shadow-lift" from="left">
              <Image src={images.mood.stepMeasurements} alt="A tailor measuring a client across the shoulders" fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </ImageReveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
