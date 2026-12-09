import type { ArtworkDetails, Auction, Money, Product } from "@/lib/commerce/types";

export interface GalleryFilter {
  id: string;
  label: string;
  matches: (p: Product) => boolean;
}

const isOpenForBids = (p: Product) => !!p.artwork?.auction && !p.artwork.sold;

/**
 * The filter row: All · Original Artworks · Art Prints · Available · Sold ·
 * Bid. "Available" means buyable now at a fixed price; works open for bids
 * live under "Bid" instead.
 */
export const GALLERY_FILTERS: GalleryFilter[] = [
  { id: "all", label: "All", matches: () => true },
  { id: "originals", label: "Original Artworks", matches: (p) => p.artwork?.kind === "original" },
  { id: "prints", label: "Art Prints", matches: (p) => p.artwork?.kind === "print" },
  { id: "available", label: "Available", matches: (p) => !!p.artwork && !p.artwork.sold && !p.artwork.auction },
  { id: "sold", label: "Sold", matches: (p) => !!p.artwork?.sold },
  { id: "bid", label: "Bid", matches: isOpenForBids },
];

/** The lowest bid that will be accepted next. */
export function nextMinimumBid(auction: Auction): number {
  return auction.currentBid != null ? auction.currentBid + auction.minIncrement : auction.startingBid;
}

/** "3d 4h left", "5h 12m left", "Closing now" — or null once bidding has closed. */
export function timeLeft(endsAt: string, now: number): string | null {
  const ms = new Date(endsAt).getTime() - now;
  if (ms <= 0) return null;
  const m = Math.floor(ms / 60000);
  const d = Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60);
  const mm = m % 60;
  if (d > 0) return `${d}d ${h}h left`;
  if (h > 0) return `${h}h ${mm}m left`;
  return mm > 0 ? `${mm}m left` : "Closing now";
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * "Ends 20 Dec, 8:00 PM" — the closing time exactly as written in the data
 * (ISO with the studio's own offset, e.g. 2026-12-20T20:00:00-07:00). It reads
 * the written wall-clock time instead of converting through a time zone, so
 * the server and every browser print identical text (time-zone data differs
 * between Node and browsers, which caused a hydration mismatch).
 */
export function formatEnds(endsAt: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(endsAt);
  if (!m) return "Ends soon";
  const [, , month, day, hh, mm] = m;
  const h = Number(hh);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `Ends ${Number(day)} ${MONTHS[Number(month) - 1]}, ${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
}

export function formatPrice({ amount, currencyCode }: Money): string {
  return formatAmount(amount, currencyCode);
}

export function formatAmount(amount: number, currencyCode = "CAD"): string {
  // Thousands separators by hand: identical on server and browser, whatever their locale data.
  const n = String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `$${n} ${currencyCode}`;
}

export function formatSize(widthCm: number, heightCm: number): string {
  return `${widthCm} × ${heightCm} cm`;
}

/** "Acrylic on canvas · 90 × 120 cm" — whichever of medium and size the store has filled in, or null. */
export function mediumAndSize(art: ArtworkDetails): string | null {
  const parts = [art.medium, art.sizeKnown ? formatSize(art.widthCm, art.heightCm) : undefined].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}

/** The largest side across the collection, which the gallery scales every canvas against. */
export function largestSideCm(works: Product[]): number {
  // Works without a known size are hung at a stand-in size, so only real sizes set the scale.
  const sides = works.map((w) => (w.artwork?.sizeKnown ? Math.max(w.artwork.widthCm, w.artwork.heightCm) : 0));
  return Math.max(...sides, 80);
}

/**
 * How big a canvas sits on its wall tile, as a fraction of the tile — real
 * sizes kept in proportion, but compressed (power 0.6) so a 40 cm piece is
 * still worth looking at next to a 150 cm one — and never below 42% of the tile.
 */
export function canvasScale(widthCm: number, heightCm: number, largestCm: number): { w: number; h: number } {
  const MAX = 0.74;
  const MIN = 0.42; // smallest works (and prints) still get a fair share of the wall
  const long = Math.max(widthCm, heightCm);
  const longFrac = Math.max(MIN, MAX * Math.pow(long / largestCm, 0.6));
  return widthCm >= heightCm
    ? { w: longFrac, h: longFrac * (heightCm / widthCm) }
    : { w: longFrac * (widthCm / heightCm), h: longFrac };
}
