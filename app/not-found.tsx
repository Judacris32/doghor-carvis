import Image from "next/image";
import { images } from "@/content/images";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center justify-center overflow-hidden bg-ebony px-5 pb-20 pt-36 text-center text-ivory">
      <Image src={images.mood.emeraldBrocade} alt="" fill priority placeholder="blur" sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ebony/80" />
      <div>
        <Label className="text-gold-light">Page not found</Label>
        <h1 className="mt-6 font-display text-display-xl font-medium">
          This thread <em className="accent text-foil">came loose</em>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lead text-ivory/80">The page you&apos;re looking for has moved or never existed. Let&apos;s get you back to something beautiful.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to the homepage</Button>
          <Button href="/collection" variant="outlineLight">
            Browse the collection
          </Button>
        </div>
      </div>
    </section>
  );
}
