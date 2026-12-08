import type { Product } from "@/lib/commerce/types";

/**
 * SUPARFLYY original paintings — the data behind /art.
 *
 * PLACEHOLDERS: every entry below is a stand-in (generated abstract images in
 * the balloon scene's colours, made-up titles and prices) so the gallery can
 * be designed before the real canvases are photographed. Replace each entry
 * with a real work — photo in public/art/, true size, medium, year and price —
 * and drop `placeholder: true`. Nothing in the UI is hardcoded to these.
 *
 * Photos: shoot each canvas straight on, cropped to the painted surface, long
 * side about 1400–2000 px. The gallery adds the wall, depth and shadow itself.
 */

interface PaintingEntry {
  handle: string;
  name: string;
  description: string;
  year: number;
  medium: string;
  widthCm: number;
  heightCm: number;
  series?: string;
  /** In CAD. */
  price: number;
  sold?: boolean;
  featured?: boolean;
  image: { src: string; width: number; height: number };
}

const P = "/art/placeholder";

const ENTRIES: PaintingEntry[] = [
  {
    handle: "first-light",
    name: "First Light",
    description: "The moment the sky decides what colour the day will be.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 120,
    heightCm: 150,
    series: "See Your Future",
    price: 4800,
    featured: true,
    image: { src: `${P}/first-light.webp`, width: 1120, height: 1400 },
  },
  {
    handle: "red-ascent",
    name: "Red Ascent",
    description: "The balloon leaves the ground before anyone is ready.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 90,
    heightCm: 120,
    series: "See Your Future",
    price: 3600,
    image: { src: `${P}/red-ascent.webp`, width: 1050, height: 1400 },
  },
  {
    handle: "city-hum",
    name: "City Hum",
    description: "The city at dusk, heard more than seen.",
    year: 2024,
    medium: "Acrylic and oil pastel on canvas",
    widthCm: 150,
    heightCm: 100,
    series: "After Hours",
    price: 4200,
    image: { src: `${P}/city-hum.webp`, width: 1400, height: 933 },
  },
  {
    handle: "blank-future",
    name: "Blank Future",
    description: "Almost nothing on it yet — which is the point.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 100,
    heightCm: 100,
    series: "See Your Future",
    price: 3900,
    sold: true,
    image: { src: `${P}/blank-future.webp`, width: 1400, height: 1400 },
  },
  {
    handle: "dusk-mauve",
    name: "Dusk Mauve",
    description: "The last ten minutes of colour.",
    year: 2024,
    medium: "Oil on canvas",
    widthCm: 80,
    heightCm: 100,
    series: "After Hours",
    price: 2900,
    image: { src: `${P}/dusk-mauve.webp`, width: 1120, height: 1400 },
  },
  {
    handle: "ember-field",
    name: "Ember Field",
    description: "Heat that stays in the ground after the sun is gone.",
    year: 2024,
    medium: "Oil on canvas",
    widthCm: 120,
    heightCm: 90,
    series: "After Hours",
    price: 3400,
    image: { src: `${P}/ember-field.webp`, width: 1400, height: 1050 },
  },
  {
    handle: "amber-drift",
    name: "Amber Drift",
    description: "A small square of late gold.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 60,
    heightCm: 60,
    price: 1400,
    image: { src: `${P}/amber-drift.webp`, width: 1400, height: 1400 },
  },
  {
    handle: "night-signal",
    name: "Night Signal",
    description: "Neon after midnight.",
    year: 2025,
    medium: "Acrylic and spray paint on canvas",
    widthCm: 40,
    heightCm: 50,
    price: 950,
    sold: true,
    image: { src: `${P}/night-signal.webp`, width: 1120, height: 1400 },
  },
  {
    handle: "high-air",
    name: "High Air",
    description: "Where the balloon goes when you stop watching.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 50,
    heightCm: 40,
    price: 900,
    image: { src: `${P}/high-air.webp`, width: 1400, height: 1120 },
  },
];

function toProduct(e: PaintingEntry): Product {
  const price = { amount: e.price, currencyCode: "CAD" };
  const sold = e.sold ?? false;
  return {
    id: `painting-${e.handle}`,
    handle: e.handle,
    name: e.name,
    description: e.description,
    category: "art",
    price,
    images: [
      {
        ...e.image,
        alt: `${e.name}, ${e.medium.toLowerCase()}, ${e.widthCm} × ${e.heightCm} cm, by SUPARFLYY.`,
      },
    ],
    variants: [{ id: `painting-${e.handle}-original`, title: "Original", price, available: !sold, options: {} }],
    materials: [e.medium],
    featured: e.featured ?? false,
    artwork: {
      year: e.year,
      medium: e.medium,
      widthCm: e.widthCm,
      heightCm: e.heightCm,
      series: e.series,
      sold,
    },
    placeholder: true,
  };
}

/** Every original painting, newest-first as listed. */
export const PAINTINGS: Product[] = ENTRIES.map(toProduct);
