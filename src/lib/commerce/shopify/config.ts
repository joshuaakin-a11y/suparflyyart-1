/**
 * Shopify connection settings, read from environment variables.
 *
 * Set these in `.env.local` (your computer) and in Vercel → Project →
 * Settings → Environment Variables (the live site). They come from Shopify
 * admin → Sales channels → Headless → your storefront.
 *
 * - SHOPIFY_STORE_DOMAIN               e.g. suparflyy.myshopify.com
 * - SHOPIFY_STOREFRONT_PRIVATE_TOKEN   the *private* access token (server-side only;
 *                                      never prefix it with NEXT_PUBLIC_)
 * - SHOPIFY_STOREFRONT_API_VERSION     optional, defaults below
 * - SHOPIFY_ART_COLLECTION             optional collection handle whose products
 *                                      appear on /art (default "art"; if that
 *                                      collection doesn't exist, every product shows)
 *
 * When the domain or token is missing, the site keeps using the placeholder
 * catalogue, so it always builds and runs.
 */

/** Latest stable Storefront API version at the time of writing (Dec 2026). */
const DEFAULT_API_VERSION = "2026-10";

export interface ShopifyConfig {
  domain: string;
  token: string;
  apiVersion: string;
  artCollection: string;
}

export function getShopifyConfig(): ShopifyConfig | null {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN?.trim();
  if (!domain || !token) return null;
  return {
    domain,
    token,
    apiVersion: process.env.SHOPIFY_STOREFRONT_API_VERSION?.trim() || DEFAULT_API_VERSION,
    artCollection: process.env.SHOPIFY_ART_COLLECTION?.trim() || "art",
  };
}
