/**
 * Ways to book SUPARFLYY — the "Collaborate" section of /story.
 * PLACEHOLDER COPY: adjust the offers and notes to what the studio really takes on.
 */

export interface CollabOffer {
  id: string;
  title: string;
  description: string;
}

export const COLLAB_OFFERS: CollabOffer[] = [
  {
    id: "live-painting",
    title: "Live painting",
    description: "A canvas painted start to finish in front of your guests — launches, galas, weddings, festivals.",
  },
  {
    id: "brand",
    title: "Brand collaborations",
    description: "Artwork, drops and limited editions with brands that want a world of their own.",
  },
  {
    id: "commissions",
    title: "Commissions",
    description: "An original canvas made for a space, a person or a moment.",
  },
  {
    id: "workshops",
    title: "Workshops & talks",
    description: "Sessions on seeing the future you want and making it — for schools, teams and communities.",
  },
];

export const COLLAB_NOTE = "Booking for 2027 is open. Available for events and travel — tell us where.";
