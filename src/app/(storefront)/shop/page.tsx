import type { Metadata } from "next";

import { PlumPage, PlumPageHead } from "@/components/shop/plum-page-head";
import { ShopResults } from "@/components/shop/shop-results";
import { listProducts } from "@/lib/queries/products";
import { getAllCategories } from "@/lib/queries/categories";
import { parseFilters, buildBaseQuery, listingSeo, plainPageNumber } from "@/lib/shop-params";
import { siteConfig } from "@/lib/config";

export async function generateMetadata({
  searchParams,
}: PageProps<"/shop">): Promise<Metadata> {
  const raw = await searchParams;
  // Only a page-two address needs the length of the list.
  const pageCount = (plainPageNumber(raw) ?? 1) > 1 ? (await listProducts(parseFilters(raw))).pageCount : 1;
  const seo = listingSeo(raw, "/shop", pageCount);
  const title = `Shop Crochet Patterns and Canva Templates${seo.page > 1 ? `, page ${seo.page}` : ""}`;

  return {
    title,
    description: `Shop digital crochet patterns and Canva wedding website templates from ${siteConfig.name}. Pay once, download instantly, and download again any time.`,
    // Filter and sort permutations consolidate on the clean URL. Each further
    // page of the list keeps its own address, because its products are its own.
    alternates: { canonical: seo.canonical },
    // Faceted permutations add no crawlable value of their own; links out of
    // them are still followed.
    robots: { index: seo.index, follow: true },
    openGraph: {
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description: `Digital crochet patterns and Canva templates, ready to download.`,
      url: `${siteConfig.url}${seo.canonical}`,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const raw = await searchParams;
  const filters = parseFilters(raw);

  const [result, categories] = await Promise.all([
    listProducts(filters),
    getAllCategories(),
  ]);

  return (
    <PlumPage>
      <PlumPageHead
        crumbs={[{ label: "Shop" }]}
        title="Everything in the shop"
        lead="Pick a project, download it and start today."
      />

      <ShopResults
        result={result}
        categories={categories}
        params={raw}
        basePath="/shop"
        baseQuery={buildBaseQuery(raw)}
      />
    </PlumPage>
  );
}
