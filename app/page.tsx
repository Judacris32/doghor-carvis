import { Hero } from "@/components/home/Hero";
import { RecognitionMarquee } from "@/components/home/RecognitionMarquee";
import { MeetDesigner } from "@/components/home/MeetDesigner";
import { LookbookRail } from "@/components/home/LookbookRail";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { WorkshopPreview } from "@/components/home/WorkshopPreview";
import { RecognitionPreview } from "@/components/home/RecognitionPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RecognitionMarquee />
      <MeetDesigner />
      <LookbookRail />
      <ProcessPreview />
      <WorkshopPreview />
      <RecognitionPreview />
    </>
  );
}
