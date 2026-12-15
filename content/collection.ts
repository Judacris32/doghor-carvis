import type { StaticImageData } from "next/image";
import { images } from "./images";

export type CategoryId = "native" | "prints" | "textured";
export type Tone = "burgundy" | "emerald" | "navy" | "sand" | "caramel";

export const categories: { id: CategoryId; name: string; blurb: string }[] = [
  {
    id: "native",
    name: "Native sets",
    blurb: "Kaftans and matching two-piece sets, finished with patterned or lace yokes.",
  },
  {
    id: "prints",
    name: "Printed shirts",
    blurb: "Bright, bold prints on relaxed shirts. Great for outings, parties and weekends.",
  },
  {
    id: "textured",
    name: "Textured classics",
    blurb: "Simple shirts in textured fabrics that look even better up close.",
  },
];

export type Piece = {
  slug: string;
  name: string;
  category: CategoryId;
  tone: Tone;
  cutout: StaticImageData;
  studio: StaticImageData;
  summary: string;
  details: string[];
  /** photographed on Doghor himself: shown as a full photo instead of a cut-out */
  worn?: boolean;
};

export const pieces: Piece[] = [
  {
    slug: "white-embroidered-agbada",
    name: "White Embroidered Agbada",
    category: "native",
    tone: "burgundy",
    cutout: images.real.doghorAgbada,
    studio: images.real.doghorAgbada,
    worn: true,
    summary:
      "A flowing white agbada with black and silver embroidery down the chest: a striped panel, a row of diamonds and a knotted emblem below. Worn over a black long-sleeve top and black trousers.",
    details: ["Embroidered chest panel", "Wide, flowing sleeves", "Worn over a black long-sleeve top", "Black trousers"],
  },
  {
    slug: "charcoal-kaftan-set",
    name: "Charcoal Kaftan Set",
    category: "native",
    tone: "navy",
    cutout: images.real.doghorCharcoal,
    studio: images.real.doghorCharcoal,
    worn: true,
    summary:
      "A charcoal kaftan in a fine tonal stripe, with a round neck and a short button placket that ends in a neat point. Paired with matching trousers for a clean, everyday look.",
    details: ["Round neck", "Button placket with a pointed tab", "Long sleeves", "Matching trousers"],
  },
  {
    slug: "ivory-zigzag-kaftan",
    name: "Ivory Zigzag Kaftan",
    category: "native",
    tone: "emerald",
    cutout: images.garments.ivoryZigzagKaftan,
    studio: images.studio.ivoryZigzagKaftan,
    summary:
      "An ivory kaftan with a woven zigzag yoke in gold and caramel across the chest and shoulders, finished with a neat half placket and worn with matching trousers.",
    details: ["Woven zigzag yoke", "Half placket with a band collar", "Short sleeves", "Matching ivory trousers"],
  },
  {
    slug: "cobalt-camo-shirt",
    name: "Cobalt Camo Shirt",
    category: "prints",
    tone: "sand",
    cutout: images.garments.cobaltCamoShirt,
    studio: images.studio.cobaltCamoShirt,
    summary:
      "A camp-collar shirt in a bold cobalt camouflage print, with a flash of orange across the chest that makes it impossible to miss.",
    details: ["Camp collar", "Relaxed short sleeves", "All-over cobalt print", "Straight hem to wear untucked"],
  },
  {
    slug: "crimson-kaftan-set",
    name: "Crimson Kaftan Set",
    category: "native",
    tone: "sand",
    cutout: images.garments.crimsonKaftanSet,
    studio: images.studio.crimsonKaftanSet,
    summary:
      "A long crimson tunic with a clean stand collar, paired with matching trousers. Simple lines that let the colour do the talking.",
    details: ["Stand collar with a single button", "Long tunic length", "Elbow-length sleeves", "Matching crimson trousers"],
  },
  {
    slug: "monochrome-split-shirt",
    name: "Monochrome Split Shirt",
    category: "prints",
    tone: "sand",
    cutout: images.garments.monochromeSplitShirt,
    studio: images.studio.monochromeSplitShirt,
    summary:
      "A half-and-half shirt: a black and ivory geometric panel down one side, plain black on the other, with a printed pocket to tie it together.",
    details: ["Split-panel front", "Printed chest pocket", "Point collar", "Short sleeves"],
  },
  {
    slug: "teal-textured-shirt",
    name: "Teal Textured Shirt",
    category: "textured",
    tone: "sand",
    cutout: images.garments.tealTexturedShirt,
    studio: images.studio.tealTexturedShirt,
    summary:
      "A deep teal shirt in an open-weave texture with a classic collar. Easy enough for the weekend, sharp enough for dinner.",
    details: ["Open-weave texture", "Classic collar", "Full button front", "Short sleeves"],
  },
  {
    slug: "grey-lace-kaftan",
    name: "Grey Lace Kaftan",
    category: "native",
    tone: "burgundy",
    cutout: images.garments.greyLaceKaftan,
    studio: images.studio.greyLaceKaftan,
    summary:
      "A dove-grey kaftan with a black lace yoke that frames the shoulders, finished with a half placket and matching trousers.",
    details: ["Black lace yoke", "Band collar and half placket", "Short sleeves", "Matching grey trousers"],
  },
  {
    slug: "green-abstract-shirt",
    name: "Green Abstract Shirt",
    category: "prints",
    tone: "burgundy",
    cutout: images.garments.greenAbstractShirt,
    studio: images.studio.greenAbstractShirt,
    summary:
      "A bright green abstract print with gold and white strokes, cut into a relaxed camp-collar shape for maximum ease.",
    details: ["Camp collar", "Abstract all-over print", "Relaxed fit", "Short sleeves"],
  },
  {
    slug: "champagne-jacquard-shirt",
    name: "Champagne Jacquard Shirt",
    category: "textured",
    tone: "burgundy",
    cutout: images.garments.champagneJacquardShirt,
    studio: images.studio.champagneJacquardShirt,
    summary:
      "A champagne jacquard shirt with a soft tonal pattern and contrast black buttons. Polished without trying too hard.",
    details: ["Tonal jacquard pattern", "Contrast black buttons", "Classic collar", "Short sleeves"],
  },
  {
    slug: "amber-brushstroke-shirt",
    name: "Amber Brushstroke Shirt",
    category: "prints",
    tone: "emerald",
    cutout: images.garments.amberBrushstrokeShirt,
    studio: images.studio.amberBrushstrokeShirt,
    summary:
      "An amber and black brushstroke print set against solid black sleeves and collar, styled with black trousers.",
    details: ["Printed front panel", "Solid black sleeves and collar", "Point collar", "Styled with black trousers"],
  },
  {
    slug: "ivory-paisley-polo-set",
    name: "Ivory Paisley Polo Set",
    category: "native",
    tone: "navy",
    cutout: images.garments.ivoryPaisleyPoloSet,
    studio: images.studio.ivoryPaisleyPoloSet,
    summary:
      "A polo-collar top in a tonal paisley jacquard with plain ivory sleeves, paired with ivory trousers for a light, clean set.",
    details: ["Polo collar with two buttons", "Tonal paisley front", "Plain ivory sleeves", "Matching ivory trousers"],
  },
  {
    slug: "red-geometric-shirt",
    name: "Red Geometric Shirt",
    category: "prints",
    tone: "navy",
    cutout: images.garments.redGeometricShirt,
    studio: images.studio.redGeometricShirt,
    summary:
      "Blocks of red, green and black on a white ground. A graphic camp-collar shirt made for sunshine and good company.",
    details: ["Camp collar", "Colour-block print", "Relaxed fit", "Short sleeves"],
  },
  {
    slug: "blush-textured-shirt",
    name: "Blush Textured Shirt",
    category: "textured",
    tone: "navy",
    cutout: images.garments.blushTexturedShirt,
    studio: images.studio.blushTexturedShirt,
    summary: "A soft pink shirt in a striped eyelet texture with a relaxed camp collar. Light, breathable and quietly bold.",
    details: ["Striped eyelet texture", "Camp collar", "Full button front", "Short sleeves"],
  },
  {
    slug: "ember-floral-shirt",
    name: "Ember Floral Shirt",
    category: "prints",
    tone: "emerald",
    cutout: images.garments.emberFloralShirt,
    studio: images.studio.emberFloralShirt,
    summary: "A relaxed short-sleeve shirt in a dense orange-and-black floral print with a soft camp collar.",
    details: ["Camp collar", "Dense floral print", "Relaxed fit", "Short sleeves"],
  },
  {
    slug: "safari-print-shirt",
    name: "Safari Print Shirt",
    category: "prints",
    tone: "burgundy",
    cutout: images.garments.safariPrintShirt,
    studio: images.studio.safariPrintShirt,
    summary: "Tiger stripes meet cowhide shapes in orange, black and white. A shirt for people who enjoy being noticed.",
    details: ["Camp collar", "Mixed animal print", "Relaxed fit", "Short sleeves"],
  },
];

export const toneClasses: Record<Tone, string> = {
  burgundy: "from-burgundy-soft to-burgundy-deep",
  emerald: "from-emerald-soft to-emerald-deep",
  navy: "from-navy-soft to-navy-deep",
  sand: "from-sand-soft to-sand-deep",
  caramel: "from-caramel-soft to-caramel-deep",
};

export function getPiece(slug: string) {
  return pieces.find((p) => p.slug === slug);
}

export function categoryName(id: CategoryId) {
  return categories.find((c) => c.id === id)?.name ?? "";
}
