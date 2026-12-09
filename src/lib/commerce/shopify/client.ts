import type { ShopifyConfig } from "./config";

/** Cache tag on every product request, so a product edit in Shopify can refresh them all at once. */
export const PRODUCTS_TAG = "shopify-products";

/** How long product data is reused before Next.js fetches it again in the background, seconds. */
export const PRODUCTS_REVALIDATE = 300;

export class ShopifyError extends Error {
  constructor(
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ShopifyError";
  }
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: { message: string }[];
}

/**
 * Sends one Storefront API GraphQL request from the server, with the private
 * token. Responses are cached (ISR) and tagged, so pages stay static and fast.
 * Throws ShopifyError on network, HTTP or GraphQL errors.
 */
export async function storefrontFetch<T>(
  config: ShopifyConfig,
  query: string,
  variables: Record<string, unknown> = {},
  tags: string[] = [PRODUCTS_TAG],
): Promise<T> {
  const url = `https://${config.domain}/api/${config.apiVersion}/graphql.json`;
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Shopify-Storefront-Private-Token": config.token,
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: PRODUCTS_REVALIDATE, tags },
    });
  } catch (err) {
    throw new ShopifyError(`Could not reach Shopify at ${config.domain}`, err);
  }

  if (!res.ok) {
    throw new ShopifyError(`Shopify responded ${res.status} ${res.statusText}`, await res.text().catch(() => undefined));
  }

  const body = (await res.json()) as GraphQLResponse<T>;
  if (body.errors?.length) {
    throw new ShopifyError(body.errors.map((e) => e.message).join("; "), body.errors);
  }
  if (!body.data) throw new ShopifyError("Shopify returned no data");
  return body.data;
}
