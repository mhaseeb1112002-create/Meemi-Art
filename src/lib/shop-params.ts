import { productFiltersSchema, type ProductFilters } from "@/lib/validations/commerce";

export type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

/**
 * Parse untrusted URL search params into validated filters.
 *
 * Anything malformed is dropped rather than throwing, so a hand-edited URL
 * degrades to the default listing instead of a 500.
 */
export function parseFilters(raw: RawSearchParams): ProductFilters {
  const candidate = {
    q: first(raw.q),
    category: first(raw.category),
    brand: first(raw.brand),
    minPrice: first(raw.minPrice),
    maxPrice: first(raw.maxPrice),
    rating: first(raw.rating),
    sort: first(raw.sort),
    page: first(raw.page),
  };

  const parsed = productFiltersSchema.safeParse(candidate);
  if (parsed.success) return parsed.data;

  // Retry with only the fields that validated, falling back to defaults.
  const fallback = productFiltersSchema.safeParse({});
  return fallback.success ? fallback.data : { sort: "newest", page: 1 };
}

/**
 * The page number when the URL is plain pagination, otherwise null.
 *
 * Page 2 of a list holds products that page 1 does not, so search engines have
 * to be able to read it. Filters and sorts only rearrange the same products and
 * stay out of the index; a page number combined with one of those does too.
 */
export function plainPageNumber(raw: RawSearchParams): number | null {
  const { page, ...rest } = raw;
  const value = first(page);
  if (!value || !/^[1-9]\d{0,3}$/.test(value)) return null;
  if (isFacetedView(rest) || first(rest.category)) return null;
  return Number(value);
}

/**
 * What a list page tells search engines: its own address, and whether to index.
 *
 * Google asks for a separate canonical on each page of a sequence rather than
 * pointing them all at page 1. A page past the end of the list is empty, so it
 * is kept out.
 */
export function listingSeo(
  raw: RawSearchParams,
  path: string,
  pageCount: number,
): { canonical: string; index: boolean; page: number } {
  const page = plainPageNumber(raw);
  if (page === null) return { canonical: path, index: !isFacetedView(raw), page: 1 };
  if (page === 1) return { canonical: path, index: true, page: 1 };
  if (page > pageCount) return { canonical: path, index: false, page: 1 };
  return { canonical: `${path}?page=${page}`, index: true, page };
}

/**
 * True when the URL carries filter, sort or page state.
 *
 * Faceted combinations multiply fast — colour × price × rating × sort would
 * generate thousands of near-duplicate URLs. Views like this keep their
 * canonical pointed at the clean category or shop page rather than competing
 * with it, and are excluded from the sitemap. Plain page numbers are the
 * exception: see `listingSeo`.
 */
export function isFacetedView(raw: RawSearchParams): boolean {
  const facets = ["q", "brand", "minPrice", "maxPrice", "rating", "skill", "sort", "page"];
  return facets.some((key) => Boolean(first(raw[key])));
}

/**
 * True when any of `keys` is set in the URL.
 *
 * Lets an empty list tell the difference between "your filters matched nothing"
 * and "there is nothing here yet" — offering to clear filters that were never
 * applied is the kind of detail that makes a new store feel broken.
 */
export function hasAnyParam(raw: RawSearchParams, keys: readonly string[]): boolean {
  return keys.some((key) => Boolean(first(raw[key])));
}

/** Rebuilds the query string minus `page`, for pagination links. */
export function buildBaseQuery(raw: RawSearchParams): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(raw)) {
    if (key === "page") continue;
    const single = first(value);
    if (single) params.set(key, single);
  }
  return params.toString();
}
