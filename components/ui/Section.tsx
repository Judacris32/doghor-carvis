import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { toneBg, type SectionTone } from "./tones";

type Glow = "top" | "bottom" | "sides" | "none";

const glowColors: Record<SectionTone, string> = {
  ivory: "rgba(212,175,55,0.16)",
  sand: "rgba(255,255,255,0.55)",
  gold: "rgba(255,240,190,0.55)",
  burgundy: "rgba(212,175,55,0.16)",
  emerald: "rgba(235,210,127,0.13)",
  navy: "rgba(106,13,37,0.55)",
  ebony: "rgba(106,13,37,0.45)",
};

/** Vertical rhythm and background tone are defined once here. */
export function Section({
  children,
  tone = "ivory",
  glow = "none",
  className,
  id,
  tight,
}: {
  children: ReactNode;
  tone?: SectionTone;
  glow?: Glow;
  className?: string;
  id?: string;
  tight?: boolean;
}) {
  const c = glowColors[tone];
  return (
    <section id={id} className={cn("relative isolate overflow-clip", toneBg[tone], tight ? "py-16 md:py-20" : "py-20 md:py-28 lg:py-32", className)}>
      {glow !== "none" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {(glow === "top" || glow === "sides") && (
            <div className="absolute left-1/2 top-[-30%] h-[70%] w-[80%] -translate-x-1/2 rounded-full blur-3xl" style={{ background: `radial-gradient(closest-side, ${c}, transparent)` }} />
          )}
          {glow === "bottom" && (
            <div className="absolute bottom-[-35%] left-1/2 h-[70%] w-[85%] -translate-x-1/2 rounded-full blur-3xl" style={{ background: `radial-gradient(closest-side, ${c}, transparent)` }} />
          )}
          {glow === "sides" && (
            <>
              <div className="absolute -left-[15%] top-1/3 h-[60%] w-[40%] rounded-full blur-3xl" style={{ background: `radial-gradient(closest-side, ${c}, transparent)` }} />
              <div className="absolute -right-[15%] bottom-0 h-[60%] w-[40%] rounded-full blur-3xl" style={{ background: `radial-gradient(closest-side, ${c}, transparent)` }} />
            </>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
