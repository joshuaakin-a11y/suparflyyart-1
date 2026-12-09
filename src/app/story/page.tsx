import type { Metadata } from "next";
import { BookingForm } from "@/components/story/BookingForm";
import { EventsList } from "@/components/story/EventsList";
import { Portfolio } from "@/components/story/Portfolio";
import { SectionNav } from "@/components/story/SectionNav";
import { SiteHeader } from "@/components/site/SiteHeader";
import { LightLift } from "@/components/transition/LightLift";
import { WarmLink } from "@/components/transition/WarmLink";
import { getArtworks } from "@/lib/commerce/catalog";
import { COLLAB_NOTE, COLLAB_OFFERS } from "@/data/story/collaborations";
import { PAST_EVENTS, UPCOMING_EVENTS } from "@/data/story/events";
import { ART_ROUTE, HOME_ROUTE } from "@/lib/site/nav";
import "./story.css";

export const metadata: Metadata = {
  title: "Story — SUPARFLYY",
  description: "Upcoming events, portfolio and collaborations with SUPARFLYY.",
};

const sectionLabel = "font-ui text-[0.7rem] font-medium uppercase tracking-[0.32em] text-denim/70";

/**
 * /story — where the balloon leads: what's next (upcoming events), where it
 * comes from (portfolio) and how to work together (collaborations). Same
 * catalogue look as /art: warm light, denim type, balloon-red accents,
 * Chakra Petch for titles, names and dates, Jost for the rest.
 */
/** Re-read the catalogue from Shopify at most every 5 minutes (sooner on demand via the products tag). */
export const revalidate = 300;

export default async function StoryPage() {
  const { works } = await getArtworks();
  return (
    <>
      <SiteHeader />
      <main className="min-h-dvh bg-sunset pt-[3.75rem] text-denim">
        <header className="art-container pb-14 pt-16 lg:pb-20 lg:pt-24">
          <p className={sectionLabel}>
            Suparflyy <span aria-hidden="true">·</span> Story
          </p>
          <h1 className="art-title mt-6 font-display font-light uppercase leading-[0.9] text-denim">Story</h1>
        </header>

        <SectionNav />

        <section id="upcoming" aria-labelledby="upcoming-title" className="art-container scroll-mt-24 py-16 lg:py-24">
          <h2 id="upcoming-title" className={`${sectionLabel} mb-10`}>
            Upcoming
          </h2>
          <EventsList upcoming={UPCOMING_EVENTS} past={PAST_EVENTS} />
        </section>

        <section
          id="portfolio"
          aria-labelledby="portfolio-title"
          className="art-container scroll-mt-24 border-t border-denim/20 py-16 lg:py-24"
        >
          <h2 id="portfolio-title" className={`${sectionLabel} mb-10`}>
            Portfolio
          </h2>
          <Portfolio works={works} />
        </section>

        <section
          id="collaborate"
          aria-labelledby="collaborate-title"
          className="art-container scroll-mt-24 border-t border-denim/20 py-16 lg:py-24"
        >
          <p className={sectionLabel}>Collaborate</p>
          <h2 id="collaborate-title" className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] font-light uppercase leading-none">
            Book Suparflyy
          </h2>
          <p className="mt-5 max-w-xl font-ui text-[1rem] text-denim/80">{COLLAB_NOTE}</p>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLLAB_OFFERS.map((o) => (
              <li key={o.id} className="story-offer p-6">
                <h3 className="font-display text-[1.3rem] leading-tight">{o.title}</h3>
                <p className="mt-3 font-ui text-[0.9rem] leading-relaxed text-denim/75">{o.description}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 max-w-3xl">
            <h3 className={`${sectionLabel} mb-8`}>Enquire</h3>
            <BookingForm />
          </div>
        </section>

        <footer className="art-container flex flex-wrap items-center justify-between gap-6 border-t border-denim/20 py-10 font-ui text-[0.75rem] uppercase tracking-[0.24em]">
          <WarmLink href={HOME_ROUTE} className="text-denim underline-offset-8 hover:underline">
            <span aria-hidden="true">←</span> Back to the balloon
          </WarmLink>
          <WarmLink href={ART_ROUTE} className="text-denim underline-offset-8 hover:underline">
            Paintings <span aria-hidden="true">→</span>
          </WarmLink>
        </footer>
      </main>
      <LightLift />
    </>
  );
}
