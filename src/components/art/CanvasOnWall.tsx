import Image from "next/image";
import type { CSSProperties } from "react";
import type { ProductImage } from "@/lib/commerce/types";

interface CanvasOnWallProps {
  image: ProductImage;
  /** Size on the wall tile, as fractions of the tile (see canvasScale). */
  scale: { w: number; h: number };
  /** "original": a stretched canvas with a painted edge. "print": framed, with a white mat. */
  kind: "original" | "print";
  /** Load eagerly (first row) instead of lazily. */
  eager?: boolean;
}

/**
 * An artwork hung on a warm gallery wall, lit from above, with a soft shadow
 * so it reads as an object, not a thumbnail. Originals hang as stretched
 * canvases; prints hang framed behind a white mat. Photos of the painted or
 * printed surface only — the wall, frame, depth and light are added here, so
 * every work is presented the same way.
 */
export function CanvasOnWall({ image, scale, kind, eager }: CanvasOnWallProps) {
  const style = { "--cw": `${scale.w * 100}%`, "--ch": `${scale.h * 100}%` } as CSSProperties;
  return (
    <div className="art-wall" style={style}>
      <div className={kind === "print" ? "art-canvas art-print" : "art-canvas"}>
        <div className="art-surface">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover"
          />
          <span className="art-sheen" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
