"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Icon } from "@/components/ui/Icon";

export function StudioView({ src, name, worn }: { src: StaticImageData; name: string; worn?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <button type="button" onClick={() => setOpen(0)} className="group flex w-full items-center gap-4 rounded-2xl border border-ivory/12 bg-ivory/[0.04] p-3 text-left transition-colors duration-500 hover:border-gold/50">
        <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl">
          <Image src={src} alt="" fill sizes="64px" className="object-cover" />
        </span>
        <span className="flex-1">
          <span className="block font-semibold text-ivory">{worn ? "See the full photo" : "See it in the studio"}</span>
          <span className="block text-sm text-ivory/60">{worn ? "Designed, made and worn by Doghor Carvis" : "The unedited photo, taken in our showroom"}</span>
        </span>
        <span className="mr-2 grid h-10 w-10 place-items-center rounded-full bg-ivory/10 text-ivory transition-colors group-hover:bg-gold group-hover:text-ebony">
          <Icon name="expand" className="h-4 w-4" />
        </span>
      </button>
      <Lightbox items={[{ src, alt: worn ? `${name}, worn by Doghor Carvis` : `${name} photographed in the Doghor Couture Home studio`, caption: worn ? `${name}, worn by Doghor Carvis` : `${name}, in the studio` }]} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
