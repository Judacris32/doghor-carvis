export type SectionTone = "ivory" | "sand" | "burgundy" | "emerald" | "navy" | "ebony" | "gold";

export const darkTones: SectionTone[] = ["burgundy", "emerald", "navy", "ebony"];
export const isDark = (t: SectionTone) => darkTones.includes(t);

export const toneBg: Record<SectionTone, string> = {
  ivory: "bg-ivory text-ebony",
  sand: "bg-sand-soft text-ebony",
  burgundy: "bg-burgundy text-ivory",
  emerald: "bg-emerald text-ivory",
  navy: "bg-navy text-ivory",
  ebony: "bg-ebony text-ivory",
  gold: "bg-gold text-ebony",
};

/** Accent word style per background: foil on dark, highlighter on light. */
export const accentFor: Record<SectionTone, string> = {
  ivory: "accent marker text-burgundy",
  sand: "accent marker text-burgundy",
  gold: "accent text-ebony",
  burgundy: "accent text-foil",
  emerald: "accent text-gold-light",
  navy: "accent text-foil",
  ebony: "accent text-foil",
};

export const labelColor: Record<SectionTone, string> = {
  ivory: "text-burgundy",
  sand: "text-burgundy",
  gold: "text-ebony",
  burgundy: "text-gold-light",
  emerald: "text-gold-light",
  navy: "text-gold",
  ebony: "text-gold",
};

export const bodyColor: Record<SectionTone, string> = {
  ivory: "text-muted",
  sand: "text-muted",
  gold: "text-ebony/85",
  burgundy: "text-ivory/85",
  emerald: "text-ivory/90",
  navy: "text-ivory/80",
  ebony: "text-ivory/75",
};
