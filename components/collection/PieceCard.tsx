import Image from "next/image";
import Link from "next/link";
import { categoryName, toneClasses, type Piece } from "@/content/collection";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

export function PieceCard({ piece, className, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 85vw" }: { piece: Piece; className?: string; sizes?: string }) {
  const light = piece.tone === "sand";
  return (
    <Link href={`/collection/${piece.slug}`} className={cn("group block", className)}>
      <div className={cn("relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-gradient-to-b shadow-card", toneClasses[piece.tone])}>
        {piece.worn ? (
          <>
            <Image src={piece.cutout} alt={`${piece.name}, worn by Doghor Carvis`} fill sizes={sizes} placeholder="blur" className="object-cover object-top transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.04]" />
            <div aria-hidden className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-gold/40" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ebony/70 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" /> Worn by Doghor
            </span>
          </>
        ) : (
          <>
            <div aria-hidden className={cn("absolute left-1/2 top-[18%] h-[60%] w-[80%] -translate-x-1/2 rounded-full blur-3xl", light ? "bg-white/50" : "bg-white/10")} />
            <div className="absolute inset-x-[9%] bottom-0 top-[7%]">
              <Image
                src={piece.cutout}
                alt={piece.name}
                fill
                sizes={sizes}
                className="object-contain object-bottom drop-shadow-[0_22px_30px_rgba(0,0,0,0.35)] transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.04]"
              />
            </div>
          </>
        )}
        <span className={cn("absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full transition-all duration-500 ease-lux", light && !piece.worn ? "bg-ebony text-gold group-hover:bg-burgundy group-hover:text-ivory" : "bg-ivory/15 text-ivory backdrop-blur group-hover:bg-gold group-hover:text-ebony")}>
          <Icon name="arrow" className="h-[18px] w-[18px] transition-transform duration-500 ease-lux group-hover:-rotate-45" />
        </span>
      </div>
      <div className="mt-5 flex items-start gap-3 px-1">
        <span aria-hidden className="mt-2.5 h-[2px] w-6 shrink-0 bg-gold transition-all duration-500 ease-lux group-hover:w-10" />
        <div>
          <h3 className="font-display text-[1.45rem] leading-snug">{piece.name}</h3>
          <p className="mt-1 text-sm opacity-70">{categoryName(piece.category)}</p>
        </div>
      </div>
    </Link>
  );
}
