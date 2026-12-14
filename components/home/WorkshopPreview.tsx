import Image from "next/image";
import { images } from "@/content/images";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { GoldCurve } from "@/components/ui/Decor";

// One landscape and two portrait photos. Column widths follow each photo's shape,
// so all three line up at the same height and are shown in full.
const shots = [
  { src: images.real.classWhiteboard, alt: "Doghor teaching pattern drafting at the whiteboard", caption: "Pattern drafting class", frame: "aspect-[4/3]", span: "col-span-2 lg:col-span-1" },
  { src: images.real.workshopSewing, alt: "A tailor sewing a white garment in the workshop", caption: "On the machines", frame: "aspect-[5/7]", span: "" },
  { src: images.real.workshopCutting, alt: "A tailor cutting light-blue fabric on the cutting table", caption: "At the cutting table", frame: "aspect-[5/7]", span: "" },
];

export function WorkshopPreview() {
  return (
    <Section tone="ebony" glow="top">
      <Container>
        <SectionHeading
          tone="ebony"
          label="Behind the scenes"
          title="Made by hand, *in our workshop*"
          intro="This is where it all happens. Patterns are drawn on the board, fabric is cut on the table, and every seam is checked before an outfit leaves."
        />
        <div className="relative mt-16 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-[1.333fr_0.714fr_0.714fr]">
          {shots.map((s, k) => (
            <figure key={s.caption} className={`relative ${s.span}`}>
              {k === 0 && <div aria-hidden className="absolute -left-3 -top-3 h-[55%] w-[45%] rounded-tl-[2rem] bg-gradient-to-br from-burgundy-soft to-burgundy-deep sm:-left-4 sm:-top-4" />}
              <ImageReveal className={`${s.frame} rounded-[1.5rem] bg-ebony-soft`} delay={k * 0.08}>
                <Image src={s.src} alt={s.alt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
              </ImageReveal>
              <figcaption className="mt-3 flex items-center gap-2 text-sm text-ivory/70">
                <span aria-hidden className="h-[2px] w-4 bg-gold" />
                {s.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="relative mt-14 text-center">
          <GoldCurve className="-left-[5%] -top-4 h-24 w-[110%]" d="M0 220 C 300 40, 900 320, 1200 90" opacity={0.75} />
          <Button href="/behind-the-scenes" variant="outlineLight">
            Step inside the workshop
          </Button>
        </div>
      </Container>
    </Section>
  );
}
