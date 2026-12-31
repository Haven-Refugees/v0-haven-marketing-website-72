/**
 * The current year in Toronto, worked out each time it is called. Pages render per request
 * (the root layout reads headers()), so the footer year changes on January 1 without a redeploy.
 * A fixed time zone keeps the server render and the browser in agreement.
 */
export function currentYear(): string {
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", timeZone: "America/Toronto" }).format(new Date())
}
