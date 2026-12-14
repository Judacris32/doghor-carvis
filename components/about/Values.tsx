import Image from "next/image";
import { images } from "@/content/images";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

const values = [
  {
    title: "Made for you",
    text: "Nothing comes off a rack. Every outfit is drawn and cut to the client's own measurements.",
    image: images.mood.chalkBurgundy,
    alt: "A tailor marking burgundy fabric with chalk before cutting",
  },
  {
    title: "Proud of its roots",
    text: "Traditional styles with modern details, so your culture looks fresh, not old-fashioned.",
    image: images.mood.atelierAgbada,
    alt: "An embroidered burgundy agbada on a dress form",
  },
  {
    title: "Skills passed on",
    text: "Doghor trains his team himself, so every outfit is made to the same standard.",
    image: images.real.classWhiteboard,
    alt: "Doghor teaching pattern drafting at the whiteboard",
  },
];

export function Values() {
  return (
    <section className="relative isolate overflow-hidden bg-burgundy py-20 text-ivory md:py-28 lg:py-32">
      {/* draped-silk feel: soft folds of light and shadow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(162,33,63,0.9),transparent_60%)]" />
        <div className="absolute -left-[20%] top-[10%] h-[140%] w-[45%] -rotate-[28deg] bg-gradient-to-r from-transparent via-burgundy-soft/70 to-transparent blur-2xl" />
        <div className="absolute -left-[5%] top-[30%] h-[120%] w-[18%] -rotate-[28deg] bg-gradient-to-r from-transparent via-burgundy-deep/80 to-transparent blur-xl" />
        <div className="absolute -right-[20%] top-[5%] h-[140%] w-[45%] rotate-[28deg] bg-gradient-to-r from-transparent via-burgundy-soft/60 to-transparent blur-2xl" />
        <div className="absolute -right-[4%] top-[25%] h-[120%] w-[16%] rotate-[28deg] bg-gradient-to-r from-transparent via-burgundy-deep/80 to-transparent blur-xl" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-burgundy-deep/70 to-transparent" />
      </div>
      <Container>
        <SectionHeading tone="burgundy" label="What we stand for" title="Three things|*we never compromise on*" size="xl" />
        <StaggerGroup className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {values.map((v) => (
            <StaggerItem key={v.title} className="h-full">
              <article className="group h-full rounded-[1.75rem] bg-gradient-to-b from-gold-light/80 via-gold/50 to-gold/20 p-px shadow-lift transition-transform duration-700 ease-lux hover:-translate-y-1.5">
                <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.75rem-1px)] bg-burgundy-deep/90 backdrop-blur">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image src={v.image} alt={v.alt} fill placeholder="blur" sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition-transform duration-[1400ms] ease-lux group-hover:scale-105" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/80 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-7 text-center">
                    <h3 className="font-display text-[1.7rem] leading-tight">{v.title}</h3>
                    <span aria-hidden className="mx-auto mt-3 block h-px w-10 bg-gold" />
                    <p className="mt-4 leading-relaxed text-ivory/80">{v.text}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
