/**
 * Site sections. The header splits them either side of the wordmark, exactly
 * as in docs/design/home-mockup.jpg; the mobile menu lists them in order.
 */
export interface NavItem {
  slug: string;
  label: string;
  /** One-line description shown on the section's placeholder page. */
  blurb: string;
  /** True once the section has its own page (src/app/<slug>); it then gets no placeholder. */
  built?: boolean;
}

export const NAV_LEFT: NavItem[] = [
  { slug: "shop", label: "Shop", blurb: "Art pieces and collectible objects." },
  { slug: "collections", label: "Collections", blurb: "Series and limited drops, gathered by world." },
  { slug: "art", label: "Art", blurb: "Original works from the studio.", built: true },
];

export const NAV_RIGHT: NavItem[] = [
  { slug: "story", label: "Story", blurb: "Where SUPARFLYY comes from, and where it is going.", built: true },
  { slug: "journal", label: "Journal", blurb: "Notes, process and releases." },
  { slug: "contact", label: "Contact", blurb: "Commissions, stockists and press." },
];

export const NAV_ALL: NavItem[] = [...NAV_LEFT, ...NAV_RIGHT];

/** The originals gallery — where the man and his canvas lead. */
export const ART_ROUTE = "/art";

/** Upcoming events, portfolio and collaborations — where the balloon leads. */
export const STORY_ROUTE = "/story";

/** The home page (the room). The intro rain lives at "/". */
export const HOME_ROUTE = "/home";
