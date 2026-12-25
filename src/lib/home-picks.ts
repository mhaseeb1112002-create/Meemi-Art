/**
 * The four products the homepage leads with, in this order.
 *
 * Chosen by hand. "Newest" filled the page with whatever was uploaded last, so
 * nine tops hid everything else. Change the list here; a product that is
 * unpublished drops out by itself and the newest products fill its place.
 */
export const HOME_PICKS: readonly string[] = [
  "winter-woodland-reindeer-crochet-pattern",
  "crochet-paw-scarf-pattern-pdf-knit-plaid-scarf-with-crochet-paw-ends-cat-dog",
  "crochet-dog-coat-pattern-pdf",
  "burgundy-wedding-website-template",
];

/** The picks first, then `rest` in its own order, with nothing shown twice. */
export function picksFirst<T extends { id: string }>(picks: readonly T[], rest: readonly T[]): T[] {
  const seen = new Set(picks.map((item) => item.id));
  return [...picks, ...rest.filter((item) => !seen.has(item.id))];
}
