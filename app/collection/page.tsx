import type { Metadata } from "next";
import { Suspense } from "react";
import { images } from "@/content/images";
import { pieces } from "@/content/collection";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CollectionGrid } from "@/components/collection/CollectionGrid";
import { PieceCard } from "@/components/collection/PieceCard";

export const metadata: Metadata = {
  title: "Collection",
  description: "Native sets, printed shirts and textured shirts by Doghor Couture Home. Every style is made to order and cut to your measurements.",
};

export default function CollectionPage() {
  return (
    <>
      <PageHero
        image={images.mood.garmentRail}
        alt="Embroidered native garments in burgundy, ivory, emerald and gold on a brass rail"
        crumb="Collection"
        label="The collection"
        title="Styles you can *make your own*"
        intro="Every style you see here was made in our workshop. Choose one you love and we'll cut it to your measurements, in the fabric and colour you prefer."
      />
      <Section tone="ivory" glow="top">
        <Container>
          <Suspense
            fallback={
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
                {pieces.map((p) => (
                  <PieceCard key={p.slug} piece={p} />
                ))}
              </div>
            }
          >
            <CollectionGrid />
          </Suspense>
          <Reveal className="mx-auto mt-20 max-w-2xl rounded-[1.5rem] border border-gold/40 bg-sand-soft/60 px-7 py-6 text-center">
            <p className="font-display text-xl">Don&apos;t see exactly what you want?</p>
            <p className="mt-2 leading-relaxed text-muted">
              Most clients start with a style from here and change the fabric, colour or details. Others bring a completely new idea. Both are welcome.
            </p>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
