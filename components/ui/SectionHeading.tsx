import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { Label } from "./Label";
import { accentFor, bodyColor, labelColor, type SectionTone } from "./tones";

export function SectionHeading({
  label,
  title,
  intro,
  tone = "ivory",
  align = "center",
  className,
  size = "lg",
}: {
  label: string;
  title: string;
  intro?: string;
  tone?: SectionTone;
  align?: "center" | "left";
  className?: string;
  size?: "lg" | "xl";
}) {
  const center = align === "center";
  return (
    <div className={cn(center ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      <Reveal>
        <Label center={center} className={labelColor[tone]}>
          {label}
        </Label>
      </Reveal>
      <SplitHeading
        text={title}
        accentClass={accentFor[tone]}
        className={cn("mt-5 font-display font-medium", size === "xl" ? "text-display-xl" : "text-display-lg")}
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className={cn("mt-6 text-lead", bodyColor[tone], center && "mx-auto max-w-2xl")}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
