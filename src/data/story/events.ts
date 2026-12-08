/**
 * Upcoming and past events — the data behind /story's "Upcoming" section.
 *
 * PLACEHOLDERS: every event below is invented so the page can be designed.
 * Replace with real events (or empty the arrays — the page then says nothing
 * is scheduled). Dates are ISO dates in the studio's time zone.
 */

export interface StudioEvent {
  id: string;
  /** e.g. "Exhibition", "Live painting", "Pop-up", "Workshop". */
  type: string;
  title: string;
  venue: string;
  city: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  /** Optional last day, for runs (exhibitions). */
  endDate?: string;
  /** Free text, e.g. "7 – 11 PM". */
  time?: string;
  /** Where to RSVP / buy tickets / read more. */
  link?: { label: string; href: string };
}

export const UPCOMING_EVENTS: StudioEvent[] = [
  {
    id: "see-your-future-show",
    type: "Exhibition",
    title: "See Your Future",
    venue: "Gallery to be announced",
    city: "City TBA",
    date: "2027-02-12",
    endDate: "2027-02-28",
    time: "Opening night 7 – 10 PM",
    link: { label: "RSVP", href: "/contact" },
  },
  {
    id: "live-paint-night",
    type: "Live painting",
    title: "Live Canvas Night",
    venue: "Venue to be announced",
    city: "City TBA",
    date: "2027-03-20",
    time: "8 PM – late",
    link: { label: "Details", href: "/contact" },
  },
  {
    id: "spring-popup",
    type: "Pop-up",
    title: "SUPARFLYY Spring Pop-up",
    venue: "Location to be announced",
    city: "City TBA",
    date: "2027-04-17",
    endDate: "2027-04-18",
    time: "11 AM – 6 PM",
  },
];

export const PAST_EVENTS: StudioEvent[] = [
  {
    id: "after-hours-preview",
    type: "Private view",
    title: "After Hours — preview",
    venue: "Studio",
    city: "City TBA",
    date: "2026-10-04",
  },
  {
    id: "first-drop",
    type: "Pop-up",
    title: "First Drop",
    venue: "Location TBA",
    city: "City TBA",
    date: "2026-06-21",
  },
];
