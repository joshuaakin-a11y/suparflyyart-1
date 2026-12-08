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

/** Details of an original artwork (a painted canvas, say). */
export interface ArtworkDetails {
  year: number;
  /** e.g. "Acrylic on canvas". */
  medium: string;
  /** Real size of the work, in centimetres. The gallery shows canvases at relative scale. */
  widthCm: number;
  heightCm: number;
  /** The series the work belongs to, if any. */
  series?: string;
  /** Originals are one of a kind: once sold, they stay listed as sold. */
  sold: boolean;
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
