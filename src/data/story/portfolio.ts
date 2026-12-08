/**
 * The portfolio section of /story: statement, bio, disciplines and highlights.
 *
 * PLACEHOLDER COPY: written in the brand's voice so the page reads finished,
 * but the bio and every highlight below need the artist's real details.
 */

export const STATEMENT = "You must first see your future. Only then can you create it.";

export const BIO: string[] = [
  "SUPARFLYY is an art and collectibles studio. Every piece starts the same way the man in the painting does — holding a blank canvas, looking up at something that hasn't happened yet.",
  "The work moves between original paintings, limited prints and collectible objects, built around one bright, saturated world and the S that flies over it.",
];

export const DISCIPLINES = ["Painting", "Limited prints", "Collectible toys", "Live painting", "Brand collaborations"];

export interface Highlight {
  year: string;
  title: string;
  /** Where, or what kind (exhibition, feature, collaboration). */
  detail: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { year: "2026", title: "After Hours", detail: "Series — private preview" },
  { year: "2026", title: "First Drop", detail: "Pop-up — debut of the S mark" },
  { year: "2025", title: "See Your Future", detail: "Series — begun" },
];
