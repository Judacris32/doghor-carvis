import Image from "next/image";
import Link from "next/link";
import { images } from "@/content/images";
import { cn } from "@/lib/cn";

export function Logo({ className, size = "md", onClick }: { className?: string; size?: "md" | "lg"; onClick?: () => void }) {
  const lg = size === "lg";
  return (
    <Link href="/" onClick={onClick} aria-label="Doghor Couture Home, home" className={cn("group flex items-center gap-2.5", className)}>
      <Image src={images.brand.emblemGold} alt="" priority className={cn("w-auto transition-transform duration-700 ease-lux group-hover:scale-105", lg ? "h-20" : "h-10 md:h-11")} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/wordmark-gold.svg" alt="Doghor Couture Home" width={196} height={58} className={cn("w-auto", lg ? "h-14" : "h-[26px] md:h-[30px]")} />
    </Link>
  );
}
