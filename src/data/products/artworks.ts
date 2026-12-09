import type { Auction, Product } from "@/lib/commerce/types";

/**
 * SUPARFLYY artworks — the data behind /art: original canvases, prints of
 * them, and works open for bids.
 *
 * PLACEHOLDERS: every entry below is a stand-in (generated abstract images in
 * the balloon scene's colours, made-up titles, prices, editions and auction
 * dates) so the gallery can be designed before the real work is photographed.
 * Replace each entry with a real work — photo in public/art/, true size,
 * medium, year and price — and drop `placeholder: true`. Nothing in the UI is
 * hardcoded to these.
 *
 * Photos: shoot each work straight on, cropped to the painted/printed surface,
 * long side about 1400–2000 px. The gallery adds the wall, frame, depth and
 * shadow itself.
 */

interface ArtworkEntry {
  handle: string;
  kind: "original" | "print";
  name: string;
  description: string;
  year: number;
  medium: string;
  widthCm: number;
  heightCm: number;
  series?: string;
  /** In CAD. For a work open for bids this is the reserve / buy-now guide. */
  price: number;
  sold?: boolean;
  featured?: boolean;
  edition?: { size: number; remaining: number };
  auction?: Auction;
  image: { src: string; width: number; height: number };
}

const P = "/art/placeholder";

const IMG = {
  firstLight: { src: `${P}/first-light.webp`, width: 1120, height: 1400 },
  redAscent: { src: `${P}/red-ascent.webp`, width: 1050, height: 1400 },
  cityHum: { src: `${P}/city-hum.webp`, width: 1400, height: 933 },
  blankFuture: { src: `${P}/blank-future.webp`, width: 1400, height: 1400 },
  duskMauve: { src: `${P}/dusk-mauve.webp`, width: 1120, height: 1400 },
  emberField: { src: `${P}/ember-field.webp`, width: 1400, height: 1050 },
  amberDrift: { src: `${P}/amber-drift.webp`, width: 1400, height: 1400 },
  nightSignal: { src: `${P}/night-signal.webp`, width: 1120, height: 1400 },
  highAir: { src: `${P}/high-air.webp`, width: 1400, height: 1120 },
};

const PRINT_MEDIUM = "Giclée print on cotton rag";

const ENTRIES: ArtworkEntry[] = [
  {
    handle: "red-ascent",
    kind: "original",
    name: "Red Ascent",
    description: "The balloon leaves the ground before anyone is ready.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 90,
    heightCm: 120,
    series: "See Your Future",
    price: 3600,
    auction: { startingBid: 1800, currentBid: 2450, bids: 7, minIncrement: 50, endsAt: "2026-12-20T20:00:00-07:00" },
    image: IMG.redAscent,
  },
  {
    handle: "first-light",
    kind: "original",
    name: "First Light",
    description: "The moment the sky decides what colour the day will be.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 120,
    heightCm: 150,
    series: "See Your Future",
    price: 4800,
    featured: true,
    image: IMG.firstLight,
  },
  {
    handle: "city-hum",
    kind: "original",
    name: "City Hum",
    description: "The city at dusk, heard more than seen.",
    year: 2024,
    medium: "Acrylic and oil pastel on canvas",
    widthCm: 150,
    heightCm: 100,
    series: "After Hours",
    price: 4200,
    image: IMG.cityHum,
  },
  {
    handle: "blank-future",
    kind: "original",
    name: "Blank Future",
    description: "Almost nothing on it yet — which is the point.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 100,
    heightCm: 100,
    series: "See Your Future",
    price: 3900,
    sold: true,
    image: IMG.blankFuture,
  },
  {
    handle: "ember-field",
    kind: "original",
    name: "Ember Field",
    description: "Heat that stays in the ground after the sun is gone.",
    year: 2024,
    medium: "Oil on canvas",
    widthCm: 120,
    heightCm: 90,
    series: "After Hours",
    price: 3400,
    auction: { startingBid: 1500, bids: 0, minIncrement: 50, endsAt: "2027-01-10T20:00:00-07:00" },
    image: IMG.emberField,
  },
  {
    handle: "first-light-print",
    kind: "print",
    name: "First Light",
    description: "A print of the original canvas, signed and numbered.",
    year: 2025,
    medium: PRINT_MEDIUM,
    widthCm: 40,
    heightCm: 50,
    series: "See Your Future",
    price: 180,
    edition: { size: 25, remaining: 12 },
    image: IMG.firstLight,
  },
  {
    handle: "dusk-mauve",
    kind: "original",
    name: "Dusk Mauve",
    description: "The last ten minutes of colour.",
    year: 2024,
    medium: "Oil on canvas",
    widthCm: 80,
    heightCm: 100,
    series: "After Hours",
    price: 2900,
    image: IMG.duskMauve,
  },
  {
    handle: "city-hum-print",
    kind: "print",
    name: "City Hum",
    description: "A print of the original canvas, signed and numbered.",
    year: 2024,
    medium: PRINT_MEDIUM,
    widthCm: 60,
    heightCm: 40,
    series: "After Hours",
    price: 220,
    sold: true,
    edition: { size: 25, remaining: 0 },
    image: IMG.cityHum,
  },
  {
    handle: "amber-drift",
    kind: "original",
    name: "Amber Drift",
    description: "A small square of late gold.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 60,
    heightCm: 60,
    price: 1400,
    image: IMG.amberDrift,
  },
  {
    handle: "red-ascent-print",
    kind: "print",
    name: "Red Ascent",
    description: "A print of the original canvas, signed and numbered.",
    year: 2025,
    medium: PRINT_MEDIUM,
    widthCm: 30,
    heightCm: 40,
    series: "See Your Future",
    price: 140,
    edition: { size: 50, remaining: 31 },
    image: IMG.redAscent,
  },
  {
    handle: "night-signal",
    kind: "original",
    name: "Night Signal",
    description: "Neon after midnight.",
    year: 2025,
    medium: "Acrylic and spray paint on canvas",
    widthCm: 40,
    heightCm: 50,
    price: 950,
    sold: true,
    image: IMG.nightSignal,
  },
  {
    handle: "high-air",
    kind: "original",
    name: "High Air",
    description: "Where the balloon goes when you stop watching.",
    year: 2025,
    medium: "Acrylic on canvas",
    widthCm: 50,
    heightCm: 40,
    price: 900,
    image: IMG.highAir,
  },
];

function toProduct(e: ArtworkEntry): Product {
  const price = { amount: e.price, currencyCode: "CAD" };
  const sold = e.sold ?? false;
  const what = e.kind === "print" ? "print" : e.medium.toLowerCase();
  return {
    id: `artwork-${e.handle}`,
    handle: e.handle,
    name: e.name,
    description: e.description,
    category: "art",
    price,
    images: [
      {
        ...e.image,
        alt: `${e.name}, ${what}, ${e.widthCm} × ${e.heightCm} cm, by SUPARFLYY.`,
      },
    ],
    variants: [
      {
        id: `artwork-${e.handle}-${e.kind}`,
        title: e.kind === "print" ? "Print" : "Original",
        price,
        available: !sold,
        options: {},
      },
    ],
    materials: [e.medium],
    featured: e.featured ?? false,
    artwork: {
      kind: e.kind,
      year: e.year,
      medium: e.medium,
      widthCm: e.widthCm,
      heightCm: e.heightCm,
      sizeKnown: true,
      series: e.series,
      sold,
      edition: e.edition,
      auction: e.auction,
    },
    placeholder: true,
  };
}

/** Every placeholder artwork, in display order. Pages read artworks through getArtworks() (src/lib/commerce/catalog.ts), which uses these only until Shopify is connected. */
export const ARTWORKS: Product[] = ENTRIES.map(toProduct);
