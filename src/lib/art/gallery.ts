import type { Auction, Money, Product } from "@/lib/commerce/types";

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

/** "Ends 20 Dec, 8:00 PM" in the studio's time zone (Edmonton). */
export function formatEnds(endsAt: string): string {
  return `Ends ${new Intl.DateTimeFormat("en-CA", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Edmonton",
  }).format(new Date(endsAt))}`;
}

export function formatPrice({ amount, currencyCode }: Money): string {
  return formatAmount(amount, currencyCode);
}

export function formatAmount(amount: number, currencyCode = "CAD"): string {
  const n = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 0 }).format(amount);
  return `$${n} ${currencyCode}`;
}

export function formatSize(widthCm: number, heightCm: number): string {
  return `${widthCm} × ${heightCm} cm`;
}

/** The largest side across the collection, which the gallery scales every canvas against. */
export function largestSideCm(works: Product[]): number {
  return Math.max(...works.map((w) => (w.artwork ? Math.max(w.artwork.widthCm, w.artwork.heightCm) : 0)), 1);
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
