import "server-only";

import { revalidateTag, unstable_cache } from "next/cache";

/**
 * Shared shop data, kept between visits.
 *
 * Every page reads the visitor's cart and session, so no page is static. That
 * also meant the catalogue, the same for everyone, was read from the database
 * on each visit: some 25 round trips for one product page.
 *
 * Rules for what may go through here:
 *   - Only data every visitor sees alike. Never a cart, session, wishlist,
 *     order or anything keyed by a user.
 *   - Never a price that is about to be charged. The cart and checkout read
 *     the product row themselves.
 *
 * Every admin write calls `refreshCatalogue`. The time limit covers changes
 * that do not come through the admin, such as units sold.
 */
const TAG = "catalogue";
const SECONDS = 300;

/** The cache stores JSON, which would turn a Date into a string. */
const encode = (value: unknown) =>
  JSON.stringify(value, function (this: Record<string, unknown>, key, current) {
    const original = this[key];
    return original instanceof Date ? { $date: original.toISOString() } : current;
  });

const decode = (text: string) =>
  JSON.parse(text, (_key, value) =>
    value && typeof value === "object" && typeof value.$date === "string"
      ? new Date(value.$date)
      : value,
  );

/** Test scripts import the queries outside Next, where there is no cache. */
const inNext = () => Boolean(process.env.NEXT_RUNTIME);

/** Wrap a read. `name` must be unique; the arguments become part of the key. */
export function cachedRead<Args extends unknown[], Result>(
  name: string,
  read: (...args: Args) => Promise<Result>,
): (...args: Args) => Promise<Result> {
  return async (...args) => {
    if (!inNext()) return read(...args);
    const text = await unstable_cache(
      async () => encode((await read(...args)) ?? null),
      ["catalogue", name, JSON.stringify(args)],
      { tags: [TAG], revalidate: SECONDS },
    )();
    return decode(text) as Result;
  };
}

/** Call after any write to products, categories or reviews. Shows at once. */
export function refreshCatalogue(): void {
  if (inNext()) revalidateTag(TAG, { expire: 0 });
}
