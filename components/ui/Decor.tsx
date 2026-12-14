/** Shared decorative layers: draped silk folds for burgundy sections and a silk wave with a gold edge. */

const folds = {
  burgundy: { top: "rgba(162,33,63,0.9)", light: "via-burgundy-soft/70", dark: "via-burgundy-deep/80", base: "from-burgundy-deep/70" },
  emerald: { top: "rgba(26,130,110,0.55)", light: "via-emerald-soft/70", dark: "via-emerald-deep/80", base: "from-emerald-deep/70" },
} as const;

export function SilkFolds({ tone = "burgundy" }: { tone?: keyof typeof folds }) {
  const f = folds[tone];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 0%, ${f.top}, transparent 60%)` }} />
      <div className={`absolute -left-[20%] top-[10%] h-[140%] w-[45%] -rotate-[28deg] bg-gradient-to-r from-transparent ${f.light} to-transparent blur-2xl`} />
      <div className={`absolute -left-[5%] top-[30%] h-[120%] w-[18%] -rotate-[28deg] bg-gradient-to-r from-transparent ${f.dark} to-transparent blur-xl`} />
      <div className={`absolute -right-[20%] top-[5%] h-[140%] w-[45%] rotate-[28deg] bg-gradient-to-r from-transparent ${f.light} to-transparent blur-2xl`} />
      <div className={`absolute -right-[4%] top-[25%] h-[120%] w-[16%] rotate-[28deg] bg-gradient-to-r from-transparent ${f.dark} to-transparent blur-xl`} />
      <div className={`absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t ${f.base} to-transparent`} />
    </div>
  );
}

/** Thin gold line that sweeps across a section, behind the content. */
export function GoldCurve({ className, d = "M0 160 C 300 40, 700 300, 1200 90", opacity = 0.7 }: { className?: string; d?: string; opacity?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 320" preserveAspectRatio="none" className={`pointer-events-none absolute -z-10 ${className ?? ""}`} fill="none">
      <path d={d} stroke="#D4AF37" strokeWidth="1.6" vectorEffect="non-scaling-stroke" opacity={opacity} />
    </svg>
  );
}

export function SilkWave({ side = "right", id }: { side?: "left" | "right"; id: string }) {
  const flip = side === "left";
  return (
    <svg
      aria-hidden
      viewBox="0 0 700 320"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -bottom-2 -z-10 h-[150px] w-[80%] sm:h-[220px] lg:w-[44%] ${flip ? "left-0 -scale-x-100" : "right-0"}`}
    >
      <defs>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8A1A36" />
          <stop offset="0.55" stopColor="#6A0D25" />
          <stop offset="1" stopColor="#3B0614" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A2213F" stopOpacity="0" />
          <stop offset="1" stopColor="#A2213F" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <path d="M0 320 C 180 300, 330 250, 470 160 C 560 100, 630 40, 700 0 L700 320 Z" fill={`url(#${id}-a)`} />
      <path d="M140 320 C 300 290, 430 230, 540 150 C 610 100, 660 70, 700 55 L700 320 Z" fill={`url(#${id}-b)`} />
      <path d="M0 320 C 180 300, 330 250, 470 160 C 560 100, 630 40, 700 0" stroke="#D4AF37" strokeWidth="2" fill="none" />
    </svg>
  );
}
