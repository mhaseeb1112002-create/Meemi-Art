import { entityIds, siteConfig } from "@/lib/config";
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
}: {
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
    datePublished: published,
    dateModified: updated,
    inLanguage: "en",
    isAccessibleForFree: true,
    author: { "@id": entityIds.organization },
    publisher: { "@id": entityIds.organization },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />;
}
