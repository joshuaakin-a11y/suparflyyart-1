import { ARTWORKS } from "@/data/products/artworks";
import type { Product } from "./types";
import { getShopifyConfig } from "./shopify/config";
import { storefrontFetch, ShopifyError } from "./shopify/client";
import { mapShopifyProduct, type ShopifyProduct } from "./shopify/mapProduct";
import { ALL_PRODUCTS_QUERY, ART_COLLECTION_QUERY, VARIANT_STOCK_QUERY } from "./shopify/queries";

/** Where the artworks on the page came from — shown nowhere, but handy when debugging. */
export type CatalogSource = "shopify" | "placeholder";

/**
 * Every artwork for /art (and the selected works on /story).
 *
 * With Shopify configured (see shopify/config.ts) it reads the "art"
 * collection — or every product if that collection doesn't exist — and maps
 * each to the site's Product. Without it, or if Shopify fails, it returns the
 * placeholder catalogue, so the gallery never breaks. Requests are cached and
 * refreshed every few minutes (and on demand via the "shopify-products" tag).
 */
export async function getArtworks(): Promise<{ works: Product[]; source: CatalogSource }> {
  const config = getShopifyConfig();
  if (!config) return { works: ARTWORKS, source: "placeholder" };

  try {
    const fromCollection = await storefrontFetch<{ collection: { products: { nodes: ShopifyProduct[] } } | null }>(
      config,
      ART_COLLECTION_QUERY,
      { handle: config.artCollection },
    );
    const nodes =
      fromCollection.collection?.products.nodes ??
      (await storefrontFetch<{ products: { nodes: ShopifyProduct[] } }>(config, ALL_PRODUCTS_QUERY)).products.nodes;

    const stock = await variantStock(config, nodes);
    return { works: nodes.map((n) => mapShopifyProduct(n, stock)), source: "shopify" };
  } catch (err) {
    // Keep the site up: log for Vercel's logs and fall back to placeholders.
    console.error("[catalog] Shopify unavailable, showing placeholder artworks:", err instanceof ShopifyError ? err.message : err);
    return { works: ARTWORKS, source: "placeholder" };
  }
}

/** Stock per variant for prints, or an empty map if the store doesn't allow reading inventory. */
async function variantStock(config: NonNullable<ReturnType<typeof getShopifyConfig>>, nodes: ShopifyProduct[]) {
  const ids = nodes.flatMap((n) => n.variants.nodes.map((v) => v.id));
  if (!ids.length) return new Map<string, number>();
  try {
    const data = await storefrontFetch<{ nodes: ({ id: string; quantityAvailable: number | null } | null)[] }>(
      config,
      VARIANT_STOCK_QUERY,
      { ids },
    );
    return new Map(
      data.nodes.filter((n): n is { id: string; quantityAvailable: number } => n?.quantityAvailable != null).map((n) => [n.id, n.quantityAvailable]),
    );
  } catch {
    return new Map<string, number>();
  }
}
