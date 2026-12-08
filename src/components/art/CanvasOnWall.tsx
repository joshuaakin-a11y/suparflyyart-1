import Image from "next/image";
import type { CSSProperties } from "react";
import type { ProductImage } from "@/lib/commerce/types";

interface CanvasOnWallProps {
  image: ProductImage;
  /** Size on the wall tile, as fractions of the tile (see canvasScale). */
  scale: { w: number; h: number };
  /** Load eagerly (first row) instead of lazily. */
  eager?: boolean;
}

/**
 * A painted canvas hung on a warm gallery wall: lit from above, with a stretcher
 * edge and a soft shadow so it reads as an object, not a thumbnail. Photos of
 * the painted surface only — the wall, depth and light are added here, so every
 * work is presented the same way.
 */
export function CanvasOnWall({ image, scale, eager }: CanvasOnWallProps) {
  const style = { "--cw": `${scale.w * 100}%`, "--ch": `${scale.h * 100}%` } as CSSProperties;
  return (
    <div className="art-wall" style={style}>
      <div className="art-canvas">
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
  );
}
