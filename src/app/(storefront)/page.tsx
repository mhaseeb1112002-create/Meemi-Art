import type { Metadata } from "next";

import { PlumHero, type HeroProduct } from "@/components/home/plum/plum-hero";
import { CategoryTiles } from "@/components/home/plum/category-tiles";
import { LatestPatterns } from "@/components/home/plum/latest-patterns";
import { WhyBand } from "@/components/home/plum/why-band";
import { WeddingBand } from "@/components/home/plum/wedding-band";
import { HowItWorks } from "@/components/home/plum/how-it-works";
import { MakerReviews } from "@/components/home/plum/maker-reviews";
import { GuidesBand } from "@/components/home/plum/guides-band";
import { getCategoriesWithListedCounts } from "@/lib/queries/categories";
import { getLatestReviews } from "@/lib/queries/reviews";
import { getNewArrivals, getNewestInCategory, getProductsBySlugs } from "@/lib/queries/products";
import { HOME_PICKS, picksFirst } from "@/lib/home-picks";
import { productNoun } from "@/lib/product-noun";
import { isAssistantConfigured } from "@/lib/ai/client";

export const metadata: Metadata = {
  // `absolute` bypasses the "%s | Meemi Art" template, which would otherwise
  // repeat the brand name twice in the homepage title. Title and description
  // are the SEO copy as supplied, used verbatim.
  title: { absolute: "Crochet Patterns for Beginners | Meemi Art" },
  description:
    "Easy crochet patterns for beginners, test-crocheted before they go live, plus Canva wedding website templates. Instant download.",
  alternates: { canonical: "/" },
};

/**
 * The homepage — Plum Studio "Home" (17:96): the hero, "Shop by category", a
 * product rail, "How it works" and a closing band, between the shared header
 * and footer.
 *
 * Everything shown is read from the shop. The hero's picker and card, the
 * category counts and the rail all come from the live catalogue, so the page
 * can never name a product, count or price that the shop does not have. The
 * five category tiles are the one fixed element — they are the design's
 * required categories — and an unstocked one says so instead of being hidden.
 *
 * The canonical is unchanged. The title, description and H1 were rewritten
 * separately, in the SEO pass of 3 December 2026 — see `PlumHero` for how the
 * heading moved without the hero changing shape.
 */
export default async function HomePage() {
  // The five category tiles are fixed by the design. CategoryTiles pairs each
  // with its category by slug and counts only products the category page will
  // actually list.
  const [categories, picks, newest, wedding, reviews] = await Promise.all([
    getCategoriesWithListedCounts(),
    getProductsBySlugs([...HOME_PICKS]),
    getNewArrivals(24),
    getNewestInCategory("wedding-templates"),
    getLatestReviews(3),
  ]);

  // The chosen products lead; the newest ones only fill a gap.
  const listed = picksFirst(picks, newest);
  const lead = listed.slice(0, 4);
  const crochet = listed.filter((product) => productNoun(product) === "pattern").slice(0, 3);

  // The hero's "what should Meemi make?" chips: the crochet patterns the
  // page leads with, three at most. Meemi crochets, so a book or a wedding template is not
  // offered as something she makes; those have their own sections below.
  const heroProducts: HeroProduct[] = (crochet.length > 0 ? crochet : lead).slice(0, 3).map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    categorySlug: product.categorySlug,
    priceCents: product.priceCents,
    imageUrl: product.imageUrl,
    imageAlt: product.imageAlt,
    categoryName: product.categoryName,
  }));

  return (
    <div data-fill className="font-figtree w-full bg-pl-page text-pl-text">
      <PlumHero
        products={heroProducts}
        hasWedding={wedding.length > 0}
        askMeemi={isAssistantConfigured() || process.env.NODE_ENV === "development"}
      />
      <CategoryTiles
        categories={categories.map((category) => ({
          slug: category.slug,
          productCount: category._count.products,
          photos: (category.slug === "wedding-templates"
            ? wedding
            : category.slug === "crochet-patterns"
              ? crochet
              : category.slug === "ebooks-guides"
                ? newest.filter((product) => productNoun(product) === "book")
                : []
          ).flatMap((product) =>
            product.imageUrl ? [{ src: product.imageUrl, alt: product.imageAlt }] : [],
          ),
        }))}
      />
      <LatestPatterns products={lead} />
      <WhyBand />
      <WeddingBand products={wedding} />
      <HowItWorks />
      <MakerReviews reviews={reviews} />
      <GuidesBand />
    </div>
  );
}
