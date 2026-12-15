/**
 * When each hand-written page was first published and last changed.
 *
 * One record, three consumers: the sitemap's `lastmod`, the visible "Last
 * updated" line on a guide, and that guide's Article `dateModified`. Because
 * they read the same value, the three can never disagree, and none of them is
 * the deploy date — a page keeps its date until somebody edits it.
 *
 * Update `updated` in the same commit that changes the page's content or
 * markup. `scripts/test-seo.ts` compares each entry with the page file's last
 * commit and fails if the file has changed since the date given here.
 *
 * `published` is the day the page first went into the repository, which is when
 * it first shipped. Correct it here if a page was announced on a different day.
 *
 * Pages whose content comes from the database (the shop, the blog and its
 * articles, products, tutorials) take their dates from the records instead —
 * see `app/sitemap.ts`. `blog` and `tutorials` below are only the fallback for
 * the day the listing page itself was last changed.
 */
export type PageDates = {
  /** ISO date, YYYY-MM-DD. */
  published: string;
  /** ISO date, YYYY-MM-DD. */
  updated: string;
  /** Repo path of the page file, for the test that keeps the date honest. */
  file: string;
};

const page = (route: string) => `src/app/(storefront)/${route}page.tsx`;

export const PAGE_DATES = {
  home: { published: "2026-08-28", updated: "2026-12-03", file: page("") },
  learn: { published: "2026-09-27", updated: "2026-12-03", file: page("learn/") },
  about: { published: "2026-08-28", updated: "2026-12-03", file: page("about/") },
  contact: { published: "2026-08-28", updated: "2026-12-03", file: page("contact/") },
  faq: { published: "2026-08-28", updated: "2026-09-28", file: page("faq/") },
  blog: { published: "2026-09-27", updated: "2026-10-20", file: page("blog/") },
  tutorials: { published: "2026-09-27", updated: "2026-10-20", file: page("tutorials/") },
  "beginner-guide": { published: "2026-09-27", updated: "2026-12-03", file: page("resources/beginner-guide/") },
  "hook-sizes": { published: "2026-09-27", updated: "2026-12-03", file: page("resources/hook-sizes/") },
  abbreviations: { published: "2026-09-27", updated: "2026-12-03", file: page("resources/abbreviations/") },
  "yarn-weights": { published: "2026-09-27", updated: "2026-12-03", file: page("resources/yarn-weights/") },
} as const satisfies Record<string, PageDates>;

export type PageDateKey = keyof typeof PAGE_DATES;

/**
 * `2026-12-03` -> `2026-12-03T00:00:00+05:00`, for structured data.
 *
 * Google's Article guidance wants a full ISO 8601 value with a time zone. The
 * pages are dated to the day only, so the time is midnight in the studio's own
 * zone (Lahore, UTC+5) rather than an invented hour. The visible "Last updated"
 * line keeps showing the plain date.
 */
export const isoDateTime = (iso: string) => `${iso}T00:00:00+05:00`;

/** `2026-12-03` -> a Date at midnight UTC, for the sitemap. */
export const isoToDate = (iso: string) => new Date(`${iso}T00:00:00.000Z`);

/** `2026-12-03` -> "December 3, 2026". Read as UTC so the day never shifts. */
export function formatPageDate(iso: string) {
  return isoToDate(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
