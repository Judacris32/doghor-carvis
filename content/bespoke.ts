import type { StaticImageData } from "next/image";
import { images } from "./images";

export type Step = { title: string; short: string; text: string; image: StaticImageData; alt: string };

export const steps: Step[] = [
  {
    title: "Consultation",
    short: "We talk about the occasion, the look you want and how you like your clothes to fit.",
    text: "Every outfit starts with a conversation, in the studio, on a call or on WhatsApp. Bring a photo, a fabric or just an idea, and we'll help you choose a style that suits you and the occasion.",
    image: images.mood.stepConsultation,
    alt: "A designer sketching a flowing agbada next to fabric swatches",
  },
  {
    title: "Measurements",
    short: "We take your measurements in person, or guide you through taking them at home.",
    text: "Fit is everything. If you're near the studio, we measure you in person. If you're elsewhere in Nigeria or abroad, we walk you through each measurement on a video call so nothing is left to guesswork.",
    image: images.mood.stepMeasurements,
    alt: "A tailor measuring across the shoulders of a client in a white shirt",
  },
  {
    title: "Fabric",
    short: "Pick from our fabrics or bring your own. We'll tell you what works best for the style.",
    text: "Lace, jacquard, brocade, plain or printed. We'll help you choose a fabric that suits the style and a colour that suits you.",
    image: images.mood.stepFabric,
    alt: "Hands leafing through rich jacquard fabric swatches",
  },
  {
    title: "Cutting",
    short: "Your pattern is drawn from your measurements, then the fabric is cut by hand.",
    text: "Your pattern is drawn from your own measurements, not a size chart. Then the fabric is marked and cut by hand, with prints lined up properly.",
    image: images.mood.stepCutting,
    alt: "Brass tailoring shears cutting navy fabric along chalk lines",
  },
  {
    title: "Fitting",
    short: "You try it on and we adjust it until it fits just right.",
    text: "Before the final finish, you try the outfit on and we make any adjustments. If you're outside Yenagoa, we sort out the changes with you over video and photos.",
    image: images.mood.stepFitting,
    alt: "A pinned cream toile on a dress form, marked for adjustments",
  },
  {
    title: "Delivery",
    short: "Your outfit is finished, ironed, packed and delivered to you wherever you are.",
    text: "Your outfit is finished, ironed and carefully packed, then delivered anywhere in Nigeria or shipped abroad.",
    image: images.mood.stepDelivery,
    alt: "A folded burgundy kaftan wrapped in gold tissue inside a black box",
  },
];

export const remote = [
  {
    title: "Consult from anywhere",
    text: "Send us a message on WhatsApp or join a video call. Show us what you like and we'll help you choose.",
  },
  {
    title: "Measure with guidance",
    text: "We'll guide you through each measurement on a call and check the numbers before we cut anything.",
  },
  {
    title: "Delivered to your door",
    text: "We deliver across Nigeria and ship abroad, packed carefully so your outfit arrives in good shape.",
  },
];

// Measurement guide: positions are percentages on the figure drawing.
export const measurements = [
  { id: "neck", name: "Neck", how: "Measure around the base of the neck, keeping one finger under the tape for comfort.", x: 56, y: 16.5 },
  { id: "shoulder", name: "Shoulder", how: "Measure straight across the back, from the edge of one shoulder to the other.", x: 70, y: 21.5 },
  { id: "chest", name: "Chest", how: "Measure around the fullest part of the chest, with the tape level under the arms.", x: 72, y: 31 },
  { id: "sleeve", name: "Sleeve", how: "Measure from the shoulder edge down to where you want the sleeve to end.", x: 24.5, y: 32 },
  { id: "waist", name: "Waist", how: "Measure around the natural waist, where you usually wear your trousers.", x: 69, y: 45 },
  { id: "length", name: "Top length", how: "Measure from the highest point of the shoulder down to where you want the top to end.", x: 67, y: 54 },
  { id: "trouser", name: "Trouser length", how: "Measure from the waist down the outside of the leg to just above the ankle.", x: 62, y: 75 },
];

// Answers avoid figures the client hasn't confirmed. Update with real timelines and prices when available.
export const faqs = [
  {
    q: "Do you make pieces for clients outside Yenagoa?",
    a: "Yes. Doghor Couture Home serves clients across Nigeria and abroad. Consultations and measurements can be done remotely, and finished pieces are delivered to you.",
  },
  {
    q: "How long does a bespoke piece take?",
    a: "It depends on the design, the fabric and how busy the studio is. We'll give you a clear timeline at your consultation, so if you have a date in mind, mention it early.",
  },
  {
    q: "How much does a piece cost?",
    a: "Every piece is made to order, so the price depends on the style, the fabric and the finish. Send us what you have in mind and we'll give you a quote.",
  },
  {
    q: "Can I bring my own fabric?",
    a: "Yes. Bring or send your fabric and we'll advise on whether it suits the style you want.",
  },
  {
    q: "Can I order a style from the collection in a different colour?",
    a: "Yes. Every piece in the collection can be remade to your measurements, and most can be made in a different fabric or colour.",
  },
  {
    q: "Do you make outfits for weddings and events?",
    a: "Yes, including matching looks for groups. Get in touch early so there's enough time for fittings.",
  },
];
