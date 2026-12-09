/**
 * Storefront API queries for artworks.
 *
 * Artwork details live in product metafields, namespace "custom" (see
 * ARTWORK_METAFIELDS for the keys and types). Each definition must have
 * "Storefront API access" turned on in Shopify, or the field comes back null.
 */

/** The metafields the site reads, namespace "custom". Types are the Shopify definition types to create. */
export const ARTWORK_METAFIELDS = [
  { key: "kind", type: "single_line_text_field", note: '"original" or "print"' },
  { key: "year", type: "number_integer", note: "Year made" },
  { key: "medium", type: "single_line_text_field", note: 'e.g. "Acrylic on canvas"' },
  { key: "width_cm", type: "number_decimal", note: "Width in cm" },
  { key: "height_cm", type: "number_decimal", note: "Height in cm" },
  { key: "series", type: "single_line_text_field", note: "Series name (optional)" },
  { key: "edition_size", type: "number_integer", note: "Prints: total in the edition" },
  { key: "auction_starting_bid", type: "number_decimal", note: "Bids: opening bid (CAD)" },
  { key: "auction_current_bid", type: "number_decimal", note: "Bids: highest bid so far" },
  { key: "auction_bid_count", type: "number_integer", note: "Bids: number of bids" },
  { key: "auction_min_increment", type: "number_decimal", note: "Bids: minimum raise (default 50)" },
  { key: "auction_ends_at", type: "date_time", note: "Bids: when bidding closes" },
] as const;

const METAFIELD_IDENTIFIERS = ARTWORK_METAFIELDS.map((m) => `{ namespace: "custom", key: "${m.key}" }`).join(", ");

const PRODUCT_FIELDS = /* GraphQL */ `
  fragment ArtworkProduct on Product {
    id
    handle
    title
    description
    productType
    tags
    availableForSale
    priceRange {
      minVariantPrice { amount currencyCode }
    }
    images(first: 6) {
      nodes { url altText width height }
    }
    variants(first: 10) {
      nodes {
        id
        title
        availableForSale
        price { amount currencyCode }
        selectedOptions { name value }
      }
    }
    metafields(identifiers: [${METAFIELD_IDENTIFIERS}]) {
      key
      value
    }
  }
`;

/** Products in the art collection, in the collection's own order (set it in Shopify by dragging). */
export const ART_COLLECTION_QUERY = /* GraphQL */ `
  ${PRODUCT_FIELDS}
  query ArtCollection($handle: String!) {
    collection(handle: $handle) {
      products(first: 100, sortKey: COLLECTION_DEFAULT) {
        nodes { ...ArtworkProduct }
      }
    }
  }
`;

/** Every product, newest first — used when there's no art collection yet. */
export const ALL_PRODUCTS_QUERY = /* GraphQL */ `
  ${PRODUCT_FIELDS}
  query AllProducts {
    products(first: 100, sortKey: CREATED_AT, reverse: true) {
      nodes { ...ArtworkProduct }
    }
  }
`;

/**
 * Stock left per variant, for "Edition of 25 · 12 left". Needs the Headless
 * storefront's "product inventory" permission; it's asked separately so that
 * without the permission only the "left" count disappears, not the gallery.
 */
export const VARIANT_STOCK_QUERY = /* GraphQL */ `
  query VariantStock($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on ProductVariant { id quantityAvailable }
    }
  }
`;
