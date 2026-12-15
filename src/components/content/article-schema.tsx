import { entityIds, siteConfig } from "@/lib/config";
import { isoDateTime } from "@/lib/content/page-dates";
import { safeJsonLd } from "@/lib/json-ld";

/**
 * Article structured data for a hand-written reference page.
 *
 * The values come from the page's own title and the shared page dates, never
 * from stored content, and are serialised with `safeJsonLd`. It lives apart from
 * `learn-page.tsx` so that the layout components stay free of raw-markup
 * injection (a rule `scripts/test-content.ts` enforces).
 *
 * Author and publisher are the Organization block every page already carries,
 * which holds the name and the logo.
 */
export function ArticleSchema({
  path,
  headline,
  description,
  published,
  updated,
  image,
}: {
  /** Site path of an image at least 1200px wide; defaults to the site share image. */
  image?: string;
  path: string;
  headline: string;
  description: string;
  published: string;
  updated: string;
}) {
  const url = `${siteConfig.url}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    headline,
    description,
    // A full URL, 1200px wide or more, as Google asks.
    image: [`${siteConfig.url}${image ?? siteConfig.ogImage}`],
    datePublished: isoDateTime(published),
    dateModified: isoDateTime(updated),
    inLanguage: "en",
    isAccessibleForFree: true,
    author: { "@id": entityIds.organization },
    publisher: { "@id": entityIds.organization },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />;
}
