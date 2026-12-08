"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/lib/commerce/types";
import { GALLERY_FILTERS, largestSideCm } from "@/lib/art/gallery";
import { ArtworkCard } from "./ArtworkCard";
import { BidPanel } from "./BidPanel";

/** Cards in the first row load eagerly (they're above the fold on desktop). */
const EAGER = 3;

/**
 * The filter row (All · Original Artworks · Art Prints · Available · Sold ·
 * Bid, with the count at the right) and the gallery grid beneath it.
 * Filtering is instant; the works that remain rise into place with a short
 * stagger (script-driven, so a stylesheet reload can't replay it). "Place a
 * bid" opens the bid panel over the gallery.
 */
export function ArtworksGallery({ works }: { works: Product[] }) {
  const largestCm = useMemo(() => largestSideCm(works), [works]);
  const [active, setActive] = useState("all");
  const [bidding, setBidding] = useState<Product | null>(null);
  const closeBid = useCallback(() => setBidding(null), []);
  const shown = useMemo(
    () => works.filter((w) => (GALLERY_FILTERS.find((f) => f.id === active) ?? GALLERY_FILTERS[0]).matches(w)),
    [works, active],
  );

  const gridRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(gridRef.current?.children ?? []) as HTMLElement[];
    const anims = cards.map((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "translateY(18px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 650, delay: Math.min(i, 8) * 55, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" },
      ),
    );
    return () => anims.forEach((a) => a.cancel());
  }, [active]);

  return (
    <>
      <div className="border-y border-denim/20">
        <div className="art-container flex items-center gap-8 py-6">
          <div
            role="group"
            aria-label="Filter artworks"
            className="art-filters -mx-1 flex min-w-0 flex-1 gap-x-7 overflow-x-auto px-1 pr-8 [scrollbar-width:none]"
          >
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={active === f.id}
                onClick={() => setActive(f.id)}
                className="art-filter shrink-0 font-ui text-[0.8rem] uppercase tracking-[0.18em] text-denim"
                data-tone={f.id === "bid" ? "bid" : undefined}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="shrink-0 font-ui text-[0.8rem] uppercase tracking-[0.18em] text-denim/70" aria-live="polite">
            {shown.length} {shown.length === 1 ? "work" : "works"}
          </p>
        </div>
      </div>

      <div className="art-container py-16 lg:py-20">
        <h2 className="sr-only">Works</h2>
        {active === "bid" && shown.length > 0 && (
          <p className="mb-12 max-w-xl font-ui text-[0.95rem] leading-relaxed text-denim/80">
            These works go to the highest bid when the clock runs out. Bids are confirmed by the studio.
          </p>
        )}
        {shown.length ? (
          <div ref={gridRef} className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-20">
            {shown.map((w, i) => (
              <ArtworkCard key={w.id} work={w} largestCm={largestCm} eager={i < EAGER} onBid={setBidding} />
            ))}
          </div>
        ) : (
          <p className="font-ui text-denim/75">Nothing here right now. New work is on the way.</p>
        )}
      </div>

      <BidPanel work={bidding} onClose={closeBid} />
    </>
  );
}
