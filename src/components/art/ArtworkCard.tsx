import type { Product } from "@/lib/commerce/types";
import { canvasScale, formatPrice, formatSize } from "@/lib/art/gallery";
import { AuctionStatus } from "./AuctionStatus";
import { CanvasOnWall } from "./CanvasOnWall";

interface ArtworkCardProps {
  work: Product;
  largestCm: number;
  eager?: boolean;
  /** Opens the bid panel for this work (works open for bids only). */
  onBid: (work: Product) => void;
}

/**
 * One work in the gallery: the canvas (or framed print) on its wall, then the
 * label beneath. Sold works sit under a grey veil with no hover response, so
 * they read as part of the record rather than something to buy.
 */
export function ArtworkCard({ work, largestCm, eager, onBid }: ArtworkCardProps) {
  const art = work.artwork;
  const image = work.images[0];
  if (!art || !image) return null;

  const tag = art.sold ? "Sold" : art.auction ? "Open for bids" : art.kind === "print" ? "Print" : null;

  return (
    <article
      className="art-card"
      aria-labelledby={`${work.id}-title`}
      data-lift-wait={eager || undefined}
      data-sold={art.sold || undefined}
    >
      <div className="relative">
        <CanvasOnWall image={image} kind={art.kind} scale={canvasScale(art.widthCm, art.heightCm, largestCm)} eager={eager} />
        {tag && (
          <span className="art-tag" data-tone={art.sold ? "sold" : art.auction ? "bid" : "plain"}>
            {tag}
          </span>
        )}
      </div>

      <div className="mt-6 font-ui text-denim">
        <h3 id={`${work.id}-title`} className="font-display text-[1.4rem] font-normal leading-tight tracking-[0.01em]">
          {work.name}
          {art.kind === "print" && <span className="sr-only"> (print)</span>}
        </h3>
        <p className="mt-2 text-[0.9rem] text-denim/75">
          SUPARFLYY <span aria-hidden="true">·</span> {art.year}
        </p>
        <p className="mt-1 text-[0.9rem] text-denim/75">
          {art.medium} <span aria-hidden="true">·</span> {formatSize(art.widthCm, art.heightCm)}
        </p>
        {art.edition ? (
          <p className="mt-1 text-[0.9rem] text-denim/75">
            Edition of {art.edition.size}
            {!art.sold && (
              <>
                {" "}
                <span aria-hidden="true">·</span> {art.edition.remaining} left
              </>
            )}
          </p>
        ) : (
          art.series && (
            <p className="mt-1 text-[0.9rem] text-denim/75">
              From the series <span className="text-denim">{art.series}</span>
            </p>
          )
        )}

        {art.sold ? (
          <p className="mt-3 text-[0.95rem] font-medium tracking-[0.02em] text-denim/55">
            {art.kind === "print" ? "Sold out" : "Sold"}
          </p>
        ) : art.auction ? (
          <AuctionStatus auction={art.auction} onBid={() => onBid(work)} />
        ) : (
          <p className="mt-3 text-[0.95rem] font-medium tracking-[0.02em]">{formatPrice(work.price)}</p>
        )}
      </div>
    </article>
  );
}
