import type { Money, Product } from "@/lib/commerce/types";

/** Works this size or smaller (longest side, cm) count as "small works". */
const SMALL_WORK_CM = 60;

export interface GalleryFilter {
  id: string;
  label: string;
  matches: (p: Product) => boolean;
}

/**
 * The filter row: All, one tab per series (in order of first appearance),
 * Small works and Available. Built from the data, so new series appear on
 * their own.
 */
export function buildFilters(works: Product[]): GalleryFilter[] {
  const series = [...new Set(works.map((w) => w.artwork?.series).filter((s): s is string => !!s))];
  return [
    { id: "all", label: "All", matches: () => true },
    ...series.map((name) => ({
      id: `series-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      label: name,
      matches: (p: Product) => p.artwork?.series === name,
    })),
    {
      id: "small",
      label: "Small works",
      matches: (p: Product) => !!p.artwork && Math.max(p.artwork.widthCm, p.artwork.heightCm) <= SMALL_WORK_CM,
    },
    { id: "available", label: "Available", matches: (p: Product) => !!p.artwork && !p.artwork.sold },
  ];
}

export function formatPrice({ amount, currencyCode }: Money): string {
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
 * still worth looking at next to a 150 cm one.
 */
export function canvasScale(widthCm: number, heightCm: number, largestCm: number): { w: number; h: number } {
  const MAX = 0.74;
  const long = Math.max(widthCm, heightCm);
  const longFrac = MAX * Math.pow(long / largestCm, 0.6);
  return widthCm >= heightCm
    ? { w: longFrac, h: longFrac * (heightCm / widthCm) }
    : { w: longFrac * (widthCm / heightCm), h: longFrac };
}
