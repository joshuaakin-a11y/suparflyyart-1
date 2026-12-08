import type { Product } from "@/lib/commerce/types";
import { canvasScale, formatPrice, formatSize } from "@/lib/art/gallery";
import { CanvasOnWall } from "./CanvasOnWall";

interface PaintingCardProps {
  work: Product;
  largestCm: number;
  eager?: boolean;
}

/** One original in the gallery: the canvas on its wall, then the label card beneath. */
export function PaintingCard({ work, largestCm, eager }: PaintingCardProps) {
  const art = work.artwork;
  const image = work.images[0];
  if (!art || !image) return null;

  return (
    <article className="art-card" aria-labelledby={`${work.id}-title`} data-lift-wait={eager || undefined}>
      <CanvasOnWall image={image} scale={canvasScale(art.widthCm, art.heightCm, largestCm)} eager={eager} />

      <div className="mt-6 font-ui text-denim">
        <h3 id={`${work.id}-title`} className="font-display text-[1.4rem] font-normal leading-tight tracking-[0.01em]">
          {work.name}
        </h3>
        <p className="mt-2 text-[0.9rem] text-denim/75">
          SUPARFLYY <span aria-hidden="true">·</span> {art.year}
        </p>
        <p className="mt-1 text-[0.9rem] text-denim/75">
          {art.medium} <span aria-hidden="true">·</span> {formatSize(art.widthCm, art.heightCm)}
        </p>
        {art.series && (
          <p className="mt-1 text-[0.9rem] text-denim/75">
            From the series <span className="text-denim">{art.series}</span>
          </p>
        )}
        <p className="mt-3 text-[0.95rem] font-medium tracking-[0.02em]">
          {art.sold ? (
            <span className="inline-flex items-center gap-2 text-balloon">
              <span className="h-1.5 w-1.5 rounded-full bg-balloon" aria-hidden="true" />
              Sold
            </span>
          ) : (
            formatPrice(work.price)
          )}
        </p>
      </div>
    </article>
  );
}
