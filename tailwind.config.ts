import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  safelist: [
    // tones chosen at runtime from content files
    { pattern: /^bg-(ebony|burgundy|emerald|navy|ivory|sand|gold|caramel)(-deep|-soft)?$/ },
    { pattern: /^text-(ebony|burgundy|emerald|navy|ivory|sand|gold)(-deep|-light)?$/ },
    { pattern: /^from-(burgundy|emerald|navy|caramel|sand|ivory)(-deep|-soft)?$/ },
    { pattern: /^to-(burgundy|emerald|navy|caramel|sand|ivory|ebony)(-deep|-soft)?$/ },
  ],
  theme: {
    extend: {
      colors: {
        ebony: { DEFAULT: "#1A0E0A", soft: "#251611", deep: "#120906" },
        burgundy: { DEFAULT: "#6A0D25", deep: "#4A0819", soft: "#8A1A36" },
        emerald: { DEFAULT: "#0E5B4E", deep: "#09403A", soft: "#14705F" },
        navy: { DEFAULT: "#0F1F3D", deep: "#0A152B", soft: "#1A2E54" },
        gold: { DEFAULT: "#D4AF37", light: "#EBD27F", deep: "#7A5B14" },
        ivory: { DEFAULT: "#F6EFE4", deep: "#EDE2D2", soft: "#FBF7F0" },
        sand: { DEFAULT: "#E3C9A6", deep: "#D6B78E", soft: "#EFDDC4" },
        caramel: { DEFAULT: "#8B5E3C", deep: "#6E4A2E", soft: "#A97A55" },
        muted: "#5E4B42",
      },
      fontFamily: {
        display: ['"Bodoni Moda"', "Didot", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3rem, 7.4vw, 7.25rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2.6rem, 5.6vw, 5.25rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-lg": ["clamp(2.15rem, 4.2vw, 3.9rem)", { lineHeight: "1.06", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(1.7rem, 2.8vw, 2.5rem)", { lineHeight: "1.12" }],
        "display-sm": ["clamp(1.35rem, 1.9vw, 1.7rem)", { lineHeight: "1.2" }],
        lead: ["clamp(1.05rem, 1.25vw, 1.2rem)", { lineHeight: "1.7" }],
      },
      maxWidth: { container: "1280px" },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 60px -30px rgba(18,9,6,0.55)",
        lift: "0 30px 80px -35px rgba(18,9,6,0.65)",
        nav: "0 18px 50px -22px rgba(0,0,0,0.6)",
      },
      transitionTimingFunction: { lux: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-rev": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
      },
      animation: {
        marquee: "marquee 46s linear infinite",
        "marquee-rev": "marquee-rev 52s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
