import type { Product } from "@/lib/commerce/types";
import { canvasScale, formatPrice, mediumAndSize } from "@/lib/art/gallery";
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

  const details = mediumAndSize(art);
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

      <div className="mt-3 font-ui text-denim sm:mt-6">
        <h3 id={`${work.id}-title`} className="font-display text-[1.02rem] font-normal leading-tight tracking-[0.01em] sm:text-[1.4rem]">
          {work.name}
          {art.kind === "print" && <span className="sr-only"> (print)</span>}
        </h3>
        <p className="mt-1 text-[0.72rem] leading-snug text-denim/75 sm:text-[0.9rem]">
          SUPARFLYY
          {art.year && (
            <>
              {" "}
              <span aria-hidden="true">·</span> {art.year}
            </>
          )}
        </p>
        {details && <p className="mt-1 text-[0.72rem] leading-snug text-denim/75 sm:text-[0.9rem]">{details}</p>}
        {art.edition ? (
          <p className="mt-1 text-[0.72rem] leading-snug text-denim/75 sm:text-[0.9rem]">
            Edition of {art.edition.size}
            {!art.sold && art.edition.remaining != null && (
              <>
                {" "}
                <span aria-hidden="true">·</span> {art.edition.remaining} left
              </>
            )}
          </p>
        ) : (
          art.series && (
            <p className="mt-1 text-[0.72rem] leading-snug text-denim/75 sm:text-[0.9rem]">
              From the series <span className="text-denim">{art.series}</span>
            </p>
          )
        )}

        {art.sold ? (
          <p className="mt-2 text-[0.8rem] font-medium tracking-[0.02em] sm:mt-3 sm:text-[0.95rem] text-denim/55">
            {art.kind === "print" ? "Sold out" : "Sold"}
          </p>
        ) : art.auction ? (
          <AuctionStatus auction={art.auction} onBid={() => onBid(work)} />
        ) : (
          <p className="mt-2 text-[0.8rem] font-medium tracking-[0.02em] sm:mt-3 sm:text-[0.95rem]">{formatPrice(work.price)}</p>
        )}
      </div>
    </article>
  );
}
