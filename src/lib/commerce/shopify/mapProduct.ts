import type { ArtworkDetails, Auction, Product, ProductImage } from "../types";

/** The product shape returned by the ArtworkProduct fragment (queries.ts). */
export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  images: { nodes: { url: string; altText: string | null; width: number | null; height: number | null }[] };
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      price: { amount: string; currencyCode: string };
      selectedOptions: { name: string; value: string }[];
    }[];
  };
  /** One entry per requested identifier, null where the product has no value. */
  metafields: ({ key: string; value: string } | null)[];
}

const num = (v: string | undefined): number | undefined => {
  if (v == null || v.trim() === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

/**
 * "original" or "print": the `custom.kind` metafield if set, otherwise read
 * from the product type or tags ("print" anywhere → print). Defaults to original.
 */
function kindOf(p: ShopifyProduct, field: string | undefined): ArtworkDetails["kind"] {
  const k = field?.trim().toLowerCase();
  if (k === "print" || k === "original") return k;
  const hay = [p.productType, ...p.tags].join(" ").toLowerCase();
  return /\bprints?\b/.test(hay) ? "print" : "original";
}

/**
 * Converts one Shopify product into the site's Product. Tolerates missing
 * details (a product with only a title, a photo and a price still shows):
 * - no size  → proportions taken from the photo, no size printed;
 * - no year / medium → those lines are left out;
 * - sold     → nothing left for sale (Shopify's availableForSale);
 * - auction  → present when an auction end time is set.
 * `stock` maps variant id → quantity available, when the store allows reading it.
 */
export function mapShopifyProduct(p: ShopifyProduct, stock: Map<string, number> = new Map()): Product {
  const f = new Map(p.metafields.filter((m): m is { key: string; value: string } => !!m).map((m) => [m.key, m.value]));

  const images: ProductImage[] = p.images.nodes.map((img, i) => ({
    src: img.url,
    alt: img.altText || (i === 0 ? `${p.title}, by SUPARFLYY.` : `${p.title}, detail ${i + 1}.`),
    width: img.width ?? 1200,
    height: img.height ?? 1200,
  }));

  const kind = kindOf(p, f.get("kind"));
  const widthCm = num(f.get("width_cm"));
  const heightCm = num(f.get("height_cm"));
  const sizeKnown = widthCm != null && heightCm != null && widthCm > 0 && heightCm > 0;
  // Without a size, hang it at the photo's proportions with a mid-sized stand-in.
  const ref = images[0];
  const ratio = ref ? ref.width / ref.height : 1;
  const fallback = ratio >= 1 ? { w: 80, h: 80 / ratio } : { w: 80 * ratio, h: 80 };

  const variants = p.variants.nodes.map((v) => ({
    id: v.id,
    title: v.title,
    price: { amount: Number(v.price.amount), currencyCode: v.price.currencyCode },
    available: v.availableForSale,
    options: Object.fromEntries(v.selectedOptions.map((o) => [o.name, o.value])),
  }));

  const editionSize = num(f.get("edition_size"));
  const remaining = p.variants.nodes.reduce<number | undefined>((sum, v) => {
    const q = stock.get(v.id);
    return q == null ? sum : (sum ?? 0) + Math.max(0, q);
  }, undefined);

  const endsAt = f.get("auction_ends_at");
  const startingBid = num(f.get("auction_starting_bid"));
  const auction: Auction | undefined = endsAt
    ? {
        startingBid: startingBid ?? Number(p.priceRange.minVariantPrice.amount),
        currentBid: num(f.get("auction_current_bid")),
        bids: num(f.get("auction_bid_count")) ?? 0,
        minIncrement: num(f.get("auction_min_increment")) ?? 50,
        endsAt,
      }
    : undefined;

  const artwork: ArtworkDetails = {
    kind,
    year: num(f.get("year")),
    medium: f.get("medium")?.trim() || undefined,
    widthCm: sizeKnown ? widthCm! : Math.round(fallback.w),
    heightCm: sizeKnown ? heightCm! : Math.round(fallback.h),
    sizeKnown,
    series: f.get("series")?.trim() || undefined,
    sold: !p.availableForSale,
    // Without a stock count we can't say how many are left, so only the edition size is kept.
    edition: kind === "print" && editionSize ? { size: editionSize, remaining } : undefined,
    auction,
  };

  const price = p.priceRange.minVariantPrice;
  return {
    id: p.id,
    handle: p.handle,
    name: p.title,
    description: p.description,
    category: "art",
    price: { amount: Number(price.amount), currencyCode: price.currencyCode },
    images,
    variants,
    materials: artwork.medium ? [artwork.medium] : [],
    featured: p.tags.some((t) => t.toLowerCase() === "featured"),
    artwork,
  };
}
