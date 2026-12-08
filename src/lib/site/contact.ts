/**
 * Where enquiries from the site go (bids, collaboration bookings).
 *
 * PLACEHOLDER: set this to the studio's real inbox before launch. Until a
 * commerce/booking backend exists, forms open the visitor's email app with
 * the message filled in, addressed here.
 */
export const CONTACT_EMAIL = "hello@suparflyy.com";

/** A mailto: link with subject and body filled in. */
export function mailto(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
