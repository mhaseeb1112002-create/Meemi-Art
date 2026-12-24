/**
 * What to call one product in a sentence: "See pattern", "Here's your book".
 *
 * The shop sells more than patterns, so no component may assume the word. The
 * category decides; a category this list does not know falls back to the
 * product's own name, and then to "download", which is true of everything here.
 */
export type ProductNoun = "pattern" | "template" | "book" | "printable" | "pack" | "download";

const BY_CATEGORY: readonly [RegExp, ProductNoun][] = [
  [/template|wedding|notion|canva/, "template"],
  [/book|guide/, "book"],
  [/printable|planner/, "printable"],
  [/asset|preset/, "pack"],
  [/crochet|pattern|amigurumi/, "pattern"],
];

export function productNoun(product: { categorySlug?: string | null; name: string }): ProductNoun {
  const slug = product.categorySlug?.toLowerCase() ?? "";
  const byCategory = BY_CATEGORY.find(([test]) => test.test(slug));
  if (byCategory) return byCategory[1];
  const name = product.name.toLowerCase();
  if (/\btemplate\b/.test(name)) return "template";
  if (/\be?-?book\b/.test(name)) return "book";
  if (/\bpattern\b/.test(name)) return "pattern";
  return "download";
}
