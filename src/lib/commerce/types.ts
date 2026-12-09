/**
 * Commerce domain types. UI components consume these shapes only, never a
 * backend's raw response — so swapping local data for Shopify later means
 * writing one adapter, not touching components.
 */

export interface Money {
  /** Decimal amount, e.g. 240.00 (adapters convert Shopify's decimal strings). */
  amount: number;
  currencyCode: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductModel {
  /** Draco/Meshopt-compressed GLB. */
  src: string;
  /** Lighter GLB for phones; falls back to `src` when absent. */
  mobileSrc?: string;
  /** Rendered still used when 3D is unavailable or too costly. */
  poster: string;
  /** Named lighting rig, chosen per product category. */
  lighting: "gallery" | "studio" | "toy" | "sculpture";
}

export interface ProductVariant {
  id: string;
  title: string;
  price: Money;
  available: boolean;
  options: Record<string, string>;
}

/** An artwork open for bids instead of a fixed price. */
export interface Auction {
  /** Opening bid, same currency as the product price. */
  startingBid: number;
  /** Highest bid so far; absent until someone bids. */
  currentBid?: number;
  bids: number;
  /** Each new bid must beat the current one by at least this much. */
  minIncrement: number;
  /** ISO date-time when bidding closes. */
  endsAt: string;
}

/** Details of an artwork: an original painted canvas or a print of one. */
export interface ArtworkDetails {
  /** "original": the one-of-a-kind canvas. "print": an edition reproduced from it. */
  kind: "original" | "print";
  /** Year made; absent if the store hasn't filled it in. */
  year?: number;
  /** e.g. "Acrylic on canvas"; absent if the store hasn't filled it in. */
  medium?: string;
  /** Real size of the work, in centimetres. The gallery shows canvases at relative scale. */
  widthCm: number;
  heightCm: number;
  /**
   * False when the store gave no size: widthCm/heightCm then only carry the
   * photo's proportions (for hanging it on the wall) and no size is printed.
   */
  sizeKnown: boolean;
  /** The series the work belongs to, if any. */
  series?: string;
  /** Once sold (or, for a print, the edition sold out), it stays listed as sold. */
  sold: boolean;
  /** Prints only: edition size and, when the store shares stock, how many are left. */
  edition?: { size: number; remaining?: number };
  /** Present when the work is sold by bidding rather than at a fixed price. */
  auction?: Auction;
}

export interface Product {
  id: string;
  handle: string;
  name: string;
  description: string;
  category: "art" | "toys" | "apparel" | "objects";
  price: Money;
  images: ProductImage[];
  model?: ProductModel;
  variants: ProductVariant[];
  materials: string[];
  featured: boolean;
  /** Present for original artworks. */
  artwork?: ArtworkDetails;
  /** True while the listing uses stand-in images and details (remove when real work is added). */
  placeholder?: boolean;
}
