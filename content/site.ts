export const site = {
  name: "Doghor Couture Home",
  shortName: "Doghor",
  tagline: "every style tells a story",
  url: "https://doghorcouturehome.com", // TODO before launch: replace with the real domain
  description:
    "Bespoke African menswear by award-winning designer Doghor Carvis. Made-to-measure native wear and casual shirts for clients across Nigeria and around the world.",
  founder: "Doghor Carvis",
  founderRole: "Founder & Creative Director",
  email: "Doghor47@gmail.com",
  phoneDisplay: "+234 912 802 0108",
  phoneHref: "tel:+2349128020108",
  whatsappNumber: "2349128020108", // assumed to be the same as the phone line; confirm with the client
  studio: "Yenagoa, Bayelsa State, Nigeria",
  reach: "Clients across Nigeria and abroad",
  // Fill these in when the client shares his handles. Empty values are hidden on the site.
  socials: {
    instagram: "",
    tiktok: "",
    facebook: "",
    x: "",
  },
} as const;

export const nav = [
  { href: "/collection", label: "Collection" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/behind-the-scenes", label: "Behind the scenes" },
  { href: "/about", label: "About" },
  { href: "/recognition", label: "Recognition" },
] as const;

export function whatsappLink(message?: string) {
  const text = message ?? "Hello Doghor Couture Home, I'd like to book a consultation.";
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject = "Bespoke enquiry") {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
