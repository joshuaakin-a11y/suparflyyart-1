import type { Metadata } from "next";
import { PaintingsGallery } from "@/components/art/PaintingsGallery";
import { SiteHeader } from "@/components/site/SiteHeader";
import { LightLift } from "@/components/transition/LightLift";
import { WarmLink } from "@/components/transition/WarmLink";
import { PAINTINGS } from "@/data/products/paintings";
import { HOME_ROUTE } from "@/lib/site/nav";

export const metadata: Metadata = {
  title: "Paintings — SUPARFLYY",
  description: "Original painted canvases by SUPARFLYY. Every one started blank.",
};

/**
 * /art — SUPARFLYY's original paintings. Reached from the balloon scene by
 * clicking the man or his canvas: the warm light rises there and lifts here.
 *
 * Layout follows a gallery catalogue: breadcrumb, a very large title, the
 * filter row with the count, then the works on warm walls in three columns.
 * Themed from the scene — cream light, denim-navy type, balloon-red accents,
 * Chakra Petch (the S mark's geometry) for the title and names, Jost for the rest.
 */
export default function ArtPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-dvh bg-sunset pt-[3.75rem] text-denim">
        <header className="art-container pb-14 pt-16 lg:pb-20 lg:pt-24">
          <p className="font-ui text-[0.7rem] font-medium uppercase tracking-[0.32em] text-denim/70">
            Suparflyy <span aria-hidden="true">·</span> Originals
          </p>
          <h1 className="art-title mt-6 font-display font-light uppercase leading-[0.9] text-denim">Paintings</h1>
          <p className="mt-8 max-w-md font-ui text-[1.05rem] leading-relaxed text-denim/80">
            Original painted canvases. Every one started blank.
          </p>
        </header>

        <PaintingsGallery works={PAINTINGS} />

        <footer className="art-container flex flex-wrap items-center justify-between gap-6 border-t border-denim/20 py-10 font-ui text-[0.75rem] uppercase tracking-[0.24em]">
          <WarmLink href={HOME_ROUTE} className="text-denim underline-offset-8 hover:underline">
            <span aria-hidden="true">←</span> Back to the balloon
          </WarmLink>
          <WarmLink href="/contact" className="text-denim underline-offset-8 hover:underline">
            Commissions <span aria-hidden="true">→</span>
          </WarmLink>
        </footer>
      </main>
      <LightLift />
    </>
  );
}
