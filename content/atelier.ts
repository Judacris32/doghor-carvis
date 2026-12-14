import { images } from "./images";

// Landscape classroom shots and portrait workshop shots are shown in separate rows,
// so every photo appears in full and cards in the same row stay the same size.
export const gallery = [
  { src: images.real.classTeaching, alt: "Doghor explaining a pattern at the whiteboard while the team works on green fabric", caption: "Pattern drafting at the board", shape: "landscape" },
  { src: images.real.classWide, alt: "Doghor leading a pattern-drafting session in the workshop", caption: "A session in progress", shape: "landscape" },
  { src: images.real.classRoom, alt: "The team following a pattern-drafting lesson", caption: "Learning the craft", shape: "landscape" },
  { src: images.real.workshopSewing, alt: "A tailor sewing a white garment while a colleague works behind him", caption: "On the machines", shape: "portrait" },
  { src: images.real.workshopCutting, alt: "A tailor cutting light-blue fabric on the cutting table", caption: "Cutting by hand", shape: "portrait" },
  { src: images.real.workshopSupervising, alt: "A tailor in a teal kaftan sewing while a colleague checks the work", caption: "Every seam checked", shape: "portrait" },
] as const;

export const glossary = [
  { term: "Agbada", def: "A flowing, wide-sleeved outer robe worn over a tunic and trousers, usually for ceremonies and big occasions." },
  { term: "Kaftan", def: "A long tunic, often with a band collar and a short front opening, worn with matching trousers." },
  { term: "Senator", def: "A tailored native set: a longer, structured top with trousers, cleaner and more fitted than a kaftan." },
  { term: "Yoke", def: "The panel across the shoulders and upper chest. On our kaftans it's often where the pattern or lace goes." },
  { term: "Placket", def: "The strip of fabric that holds the buttons or opening at the front of a top." },
  { term: "Band collar", def: "A short, upright collar without points. Neat, modern and a favourite on native wear." },
  { term: "Camp collar", def: "A relaxed, open collar that lies flat. The classic shape for printed summer shirts." },
  { term: "Toile", def: "A test version of a garment, sewn in plain fabric, used to perfect the fit before cutting the real thing." },
];

// Hotspots on the Ivory Zigzag Kaftan cutout, as percentages of the image.
export const anatomy = [
  { id: "collar", name: "Band collar", text: "A short, upright collar finished in the same ivory fabric for a clean neckline.", x: 46, y: 20.5 },
  { id: "yoke", name: "Woven yoke", text: "The zigzag panel is cut and placed so the pattern runs evenly across both shoulders.", x: 33, y: 27 },
  { id: "placket", name: "Half placket", text: "A concealed front opening that keeps the line of the kaftan uninterrupted.", x: 52, y: 34 },
  { id: "sleeve", name: "Sleeve", text: "Cut short and straight to balance the long body of the tunic.", x: 13, y: 46 },
  { id: "hem", name: "Side slit and hem", text: "Side slits at the hem give the kaftan room to move as you walk and sit.", x: 76, y: 86 },
];
