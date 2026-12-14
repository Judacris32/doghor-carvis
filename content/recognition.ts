import type { StaticImageData } from "next/image";
import { images } from "./images";

export type PressItem = {
  outlet: string;
  title: string;
  author: string;
  date: string;
  url: string;
  image: StaticImageData;
  kind: string;
};

// Links were copied from the client's supporting documents. Open each one before launch to confirm it works.
export const press: PressItem[] = [
  {
    outlet: "Exquisite Magazine",
    kind: "Editorial feature",
    title: "The New Face of African Menswear: Doghor Carvis and the Art of Dressing the Modern Nigerian Man",
    author: "Aliyah Owoloye",
    date: "29 December 2025",
    url: "https://exquisitemag.com/the-new-face-of-african-menswear-doghor-carvis-and-the-art-of-dressing-the-modern-nigerian-man/",
    image: images.press.exquisite,
  },
  {
    outlet: "Independent Newspaper Nigeria",
    kind: "News",
    title: "Doghor Carvis Wins Emerging Menswear Designer of the Year at African Fashion and Arts Awards 2025",
    author: "Abisola Shojobi",
    date: "6 December 2025",
    url: "https://independent.ng/doghor-carvis-wins-emerging-menswear-designer-of-the-year-at-african-fashion-and-arts-awards-2025/",
    image: images.press.independent,
  },
  {
    outlet: "New Telegraph",
    kind: "News",
    title: "Doghor Carvis Receives AFDA 2025 Impact Award for Emerging Contemporary African Menswear Brand",
    author: "Caleb Onwe",
    date: "17 November 2025",
    url: "https://newtelegraphng.com/doghor-carvis-receives-afda-2025-impact-award-for-emerging-contemporary-african-menswear-brand/",
    image: images.press.newTelegraph,
  },
];

export type Award = {
  id: string;
  short: string;
  title: string;
  organiser: string;
  edition: string;
  date: string;
  venue: string;
  summary: string;
  trophy: StaticImageData;
  city: string;
  coverage: { label: string; url: string };
};

export const awards: Award[] = [
  {
    id: "afaa-2025",
    short: "AFAA 2025",
    title: "Emerging Menswear Designer of the Year",
    organiser: "African Fashion and Arts Awards",
    edition: "2025 edition",
    date: "5 December 2025",
    venue: "Transcorp Hilton, Abuja",
    summary:
      "Doghor was named Emerging Menswear Designer of the Year at the 2025 African Fashion and Arts Awards, a platform that honours people making a positive mark on Africa's fashion and creative industries.",
    trophy: images.awards.afaaTrophy,
    city: "Abuja",
    coverage: { label: "Read the Independent report", url: press[1].url },
  },
  {
    id: "afda-2025",
    short: "AFDA 2025",
    title: "Emerging Contemporary African Menswear Brand of the Year",
    organiser: "African Fashion Designers Award",
    edition: "8th edition",
    date: "16 November 2025",
    venue: "The Podium, Lekki, Lagos",
    summary:
      "The organisers of the 8th African Fashion Designers Award recognised Doghor Couture Home for its craftsmanship, its made-to-order quality and its contribution to contemporary African menswear.",
    trophy: images.awards.afdaTrophy,
    city: "Lagos",
    coverage: { label: "Read the New Telegraph report", url: press[2].url },
  },
];

// Each moment shows a real document or photo from the client's records.
export const timeline = [
  {
    date: "November 2025",
    title: "Named an AFDA Impact Award winner",
    text: "The 8th African Fashion Designers Award announces Doghor Couture Home as its Emerging Contemporary African Menswear Brand, ahead of the ceremony at The Podium in Lekki.",
    image: images.awards.afdaFlyer,
    imageAlt: "The AFDA Impact Award 2025 announcement poster featuring Doghor Carvis of Doghor Couture Home",
    caption: "AFDA Impact Award 2025 announcement",
    link: undefined as { label: string; url: string } | undefined,
  },
  {
    date: "November 2025",
    title: "On stage in Lagos",
    text: "The award is presented at The Podium in Lekki on 16 November. New Telegraph reports the win the next day.",
    image: images.awards.afdaTrophy,
    imageAlt: "The AFDA 2025 trophy presented to Doghor Couture Home",
    caption: "The AFDA 2025 trophy",
    link: { label: "Read in New Telegraph", url: press[2].url },
  },
  {
    date: "December 2025",
    title: "Designer of the Year in Abuja",
    text: "At the Transcorp Hilton on 5 December, Doghor is named Emerging Menswear Designer of the Year at the African Fashion and Arts Awards. Independent Newspaper covers it the next day.",
    image: images.awards.afaaTrophy,
    imageAlt: "The AFAA 2025 trophy presented to Doghor Carvis",
    caption: "The AFAA 2025 trophy",
    link: { label: "Read in Independent", url: press[1].url },
  },
  {
    date: "December 2025",
    title: "A feature in Exquisite Magazine",
    text: "Exquisite Magazine profiles Doghor as part of a new generation changing how the modern Nigerian man dresses.",
    image: images.press.exquisite,
    imageAlt: "Screenshot of the Exquisite Magazine feature on Doghor Carvis",
    caption: "Exquisite Magazine, 29 December 2025",
    link: { label: "Read the feature", url: press[0].url },
  },
];
