"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery } from "@/content/atelier";
import { cn } from "@/lib/cn";
import { Lightbox } from "@/components/ui/Lightbox";
import { Icon } from "@/components/ui/Icon";
import { StaggerGroup, StaggerItem } from "@/components/motion/Stagger";

// Frames match the photos' own shape (classroom shots ~4:3, workshop shots ~5:7), so nothing important is cut off.
const frame = { landscape: "aspect-[4/3]", portrait: "aspect-[5/7]" } as const;

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const items = gallery.map((g, i) => ({ ...g, index: i }));
  const rows = [items.filter((g) => g.shape === "landscape"), items.filter((g) => g.shape === "portrait")];

  return (
    <>
      <div className="space-y-10 md:space-y-12">
        {rows.map((row, r) => (
          <StaggerGroup key={r} className="grid gap-x-5 gap-y-8 sm:grid-cols-2 md:gap-x-6 lg:grid-cols-3">
            {row.map((g) => (
              <StaggerItem key={g.caption}>
                <button type="button" onClick={() => setOpen(g.index)} className="group block w-full text-left" aria-label={`Open photo: ${g.caption}`}>
                  <span className={cn("relative block overflow-hidden rounded-[1.25rem] bg-ebony-soft", frame[g.shape])}>
                    <Image src={g.src} alt={g.alt} fill placeholder="blur" sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.03]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ebony/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ebony/40 text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                      <Icon name="expand" className="h-4 w-4" />
                    </span>
                  </span>
                  <span className="mt-3 flex items-center gap-2 text-sm text-ivory/75">
                    <span aria-hidden className="h-[2px] w-4 bg-gold" />
                    {g.caption}
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        ))}
      </div>
      <Lightbox items={[...gallery]} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
