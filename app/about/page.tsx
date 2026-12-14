import type { Metadata } from "next";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/about/Timeline";
import { StoryIntro } from "@/components/about/StoryIntro";
import { Values } from "@/components/about/Values";

export const metadata: Metadata = {
  title: "About",
  description: `The story of ${site.name} and its founder, award-winning menswear designer ${site.founder}.`,
};


export default function AboutPage() {
  return (
    <>
      <PageHero
        image={images.real.classWide}
        alt="The Doghor Couture Home workshop during a pattern-drafting session"
        dim
        crumb="About"
        label="Our story"
        title="A brand built on *craft and culture*"
        intro="How a designer's belief that clothes should tell a story became an award-winning menswear brand."
      />

      <StoryIntro />

      <Values />

      <Section tone="sand" glow="top">
        <Container>
          <SectionHeading tone="sand" label="The story so far" title="2025, *a year to remember*" intro="Two awards, two award nights and three national press features, all in a few months." size="xl" />
          <Timeline />
        </Container>
      </Section>
    </>
  );
}
