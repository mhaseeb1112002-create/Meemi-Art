/**
 * Permanent redirects for SEO consolidation.
 *
 * Plain data and no imports, on purpose: `next.config.ts` reads this file, and
 * the config cannot use the `@/` path alias or anything that touches the
 * runtime. The sitemap reads it too, so a URL that redirects can never be
 * listed — one list, two consumers.
 *
 * Next.js answers a `permanent: true` redirect with **308**, not 301. The two
 * mean the same to a search engine (Google treats 308 as a permanent move that
 * passes signals); 308 additionally preserves the request method, which is
 * irrelevant for a page view.
 */

/**
 * Pages that were merged into a stronger duplicate.
 *
 * Both pages exist, so these redirects are declared in `next.config.ts` where
 * they run before routing and shadow the old page. They are not self-healing:
 * if one of these pages is ever deliberately brought back, its entry has to be
 * deleted here.
 *
 * The destination is always the page with more to say. Word counts when the
 * merge was decided (2 December 2026):
 *
 *   /tutorials/how-to-crochet-a-magic-ring   925 words  ->  /blog/how-to-crochet-magic-ring            1,471 words
 *   /resources/reading-patterns              940 words  ->  /blog/how-to-read-a-crochet-pattern        2,025 words
 */
export const MERGED_PAGES: readonly { from: string; to: string }[] = [
  { from: "/tutorials/how-to-crochet-a-magic-ring", to: "/blog/how-to-crochet-magic-ring" },
  { from: "/resources/reading-patterns", to: "/blog/how-to-read-a-crochet-pattern" },
];

/**
 * Addresses that used to hold a page which has since been removed.
 *
 * Unlike `MERGED_PAGES` these are *not* in `next.config.ts`. They are applied
 * only at the moment a request would otherwise be a 404 — see
 * `removedPageDestination` — so if a product or category is later restored at
 * the same address, the page simply comes back. A config-level redirect would
 * keep shadowing it, and nobody would see why the restored page does not load.
 *
 * Each goes to `/shop`: the nearest page that still exists and still answers
 * the question the old URL was asking. A removed product has no successor.
 */
const REMOVED_PAGES: Readonly<Record<string, string>> = {
  "/c/crochet-accessories": "/shop",
  "/c/crochet-plushies": "/shop",
  // The CMS first used addresses without a dash; the shop links to these.
  "/c/crochetpatterns": "/c/crochet-patterns",
  "/c/ebooksguides": "/c/ebooks-guides",
  "/c/creatorassets": "/c/creator-assets",
  "/products/spider-web-crochet-top-pattern-pdf": "/shop",
  "/products/no-sew-succulent-crochet-pattern": "/shop",
};

/** Where a removed page should now go, or null if the address was never one. */
export function removedPageDestination(path: string): string | null {
  return REMOVED_PAGES[path] ?? null;
}

/** True when the path is the old side of a merge and must stay out of the sitemap. */
export function isMergedAway(path: string): boolean {
  return MERGED_PAGES.some((page) => page.from === path);
}

/** Slugs of tutorials that now live on as an article, so no list offers them. */
export const MERGED_TUTORIAL_SLUGS: string[] = MERGED_PAGES.flatMap(({ from }) =>
  from.startsWith("/tutorials/") ? [from.slice("/tutorials/".length)] : [],
);

/**
 * Stored content with its links brought up to date: an old address becomes the
 * page it now leads to, and a link that would lead back to the page it is on
 * becomes plain text. `here` is the path of the page showing the content.
 */
export function withCurrentLinks<T>(content: T, here: string): T {
  return JSON.parse(JSON.stringify(content), (_key, value) => {
    if (!value || typeof value !== "object" || typeof value.href !== "string") return value;
    const href = MERGED_PAGES.find((page) => page.from === value.href)?.to ?? value.href;
    if (href !== here) return { ...value, href };
    const { href: _dropped, ...rest } = value;
    void _dropped;
    return rest;
  }) as T;
}

/** Every removed address, for tests. */
export const REMOVED_PATHS = Object.keys(REMOVED_PAGES);
