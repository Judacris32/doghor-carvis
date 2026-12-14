const rowOne = [
  "Emerging Menswear Designer of the Year · AFAA 2025",
  "Emerging Contemporary African Menswear Brand of the Year · AFDA 2025",
];
const rowTwo = ["Featured in Exquisite Magazine", "Independent Newspaper Nigeria", "New Telegraph"];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className={`flex shrink-0 items-center gap-10 pr-10 ${reverse ? "animate-marquee-rev" : "animate-marquee"} motion-reduce:animate-none`}>
        {[...doubled, ...doubled].map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 whitespace-nowrap">
            <span className={reverse ? "font-sans text-sm uppercase tracking-[0.22em] text-ivory/60" : "font-display text-2xl italic text-ivory/90 md:text-[1.75rem]"}>{t}</span>
            <span aria-hidden className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function RecognitionMarquee() {
  return (
    <section aria-label="Awards and press" className="relative border-y border-gold/15 bg-ebony py-8 text-ivory md:py-10">
      <div className="space-y-5">
        <Row items={rowOne} />
        <Row items={rowTwo} reverse />
      </div>
    </section>
  );
}
