import type { Product } from "@/lib/commerce/types";
import { BIO, DISCIPLINES, HIGHLIGHTS, STATEMENT } from "@/data/story/portfolio";
import { canvasScale, largestSideCm } from "@/lib/art/gallery";
import { ART_ROUTE } from "@/lib/site/nav";
import { CanvasOnWall } from "@/components/art/CanvasOnWall";
import { WarmLink } from "@/components/transition/WarmLink";

/** Four originals for "Selected work": available ones first, then the rest. */
function selectedWork(works: Product[]): Product[] {
  const originals = works.filter((w) => w.artwork?.kind === "original");
  return [...originals.filter((w) => !w.artwork?.sold), ...originals.filter((w) => w.artwork?.sold)].slice(0, 4);
}

export function Portfolio({ works }: { works: Product[] }) {
  const picks = selectedWork(works);
  const largestCm = largestSideCm(works);

  return (
    <>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <blockquote className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.08]">
          <p>{STATEMENT}</p>
        </blockquote>
        <div className="font-ui">
          {BIO.map((para) => (
            <p key={para.slice(0, 24)} className="mb-5 text-[1.02rem] leading-relaxed text-denim/85">
              {para}
            </p>
          ))}
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Disciplines">
            {DISCIPLINES.map((d) => (
              <li
                key={d}
                className="rounded-full border border-denim/30 px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.2em]"
              >
                {d}
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-denim/60">Highlights</h3>
          <ul className="mt-3 border-t border-denim/20">
            {HIGHLIGHTS.map((h) => (
              <li key={`${h.year}-${h.title}`} className="grid grid-cols-[4rem_1fr] gap-x-4 border-b border-denim/20 py-3.5">
                <span className="tabular-nums text-denim/60">{h.year}</span>
                <span>
                  <span className="font-display text-[1.1rem]">{h.title}</span>
                  <span className="block text-[0.85rem] text-denim/65">{h.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {picks.length > 0 && (
        <div className="mt-24">
          <div className="flex items-end justify-between gap-6">
            <h3 className="font-ui text-[0.7rem] font-medium uppercase tracking-[0.3em] text-denim/60">Selected work</h3>
            <WarmLink
              href={ART_ROUTE}
              className="font-ui text-[0.72rem] font-medium uppercase tracking-[0.24em] underline-offset-8 hover:underline"
            >
              View all work <span aria-hidden="true">→</span>
            </WarmLink>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {picks.map((w) => {
              const art = w.artwork!;
              const image = w.images[0];
              if (!image) return null;
              return (
                <li key={w.id} className="art-card story-pick" data-sold={art.sold || undefined}>
                  <WarmLink href={ART_ROUTE} className="block" aria-label={`${w.name} — view in the gallery`}>
                    <CanvasOnWall
                      image={image}
                      kind={art.kind}
                      scale={canvasScale(art.widthCm, art.heightCm, largestCm)}
                    />
                    <p className="mt-3 font-display text-[1.05rem]">{w.name}</p>
                    {art.year && <p className="font-ui text-[0.8rem] text-denim/65">{art.year}</p>}
                  </WarmLink>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
