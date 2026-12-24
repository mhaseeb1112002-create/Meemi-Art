import type { Metadata, Viewport } from "next";

import { siteConfig } from "@/lib/config";
import { GoogleAnalytics } from "@/components/layout/google-analytics";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionProvider } from "@/components/motion/motion-provider";

import "./globals.css";

/**
 * Typefaces.
 *
 * All six faces — DM Sans, Fraunces, Kalam, Caveat, Source Sans 3 and Raleway —
 * are self-hosted from `public/fonts` and declared in `src/app/fonts.css`,
 * which also defines the `--font-*` custom properties this file used to inject
 * through `next/font/google` classes on <html>.
 *
 * Nothing is imported here any more, and that is the point: `next/font/google`
 * downloads each binary at compile time under a 3 s dev-only timeout, and a
 * slow response leaves Turbopack caching a failed module resolution that 500s
 * every route. See the header of `fonts.css` for the full explanation.
 *
 * Clash Grotesk is the exception and still comes from Fontshare's CDN — see the
 * <head> below.
 */

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "crochet patterns",
    "digital crochet patterns",
    "crochet pattern PDF",
    "amigurumi patterns",
    siteConfig.name,
    siteConfig.alternateName,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    /**
     * The share image for every page that does not set its own.
     *
     * Product pages override this with their own photography via
     * `generateMetadata`; everything else — the homepage, /shop, /about, the
     * policy pages — had no image at all, which meant the `summary_large_image`
     * card declared just below rendered as an empty box wherever the site was
     * linked.
     */
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    // The card type above promises an image; without one the post renders as a
    // blank panel. Same asset as `openGraph.images`, and product pages still
    // override both with their own photography.
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
  /**
   * Pinterest website claim. Public by design: Pinterest reads this tag from the
   * home page to confirm the site belongs to the @MeemiArt account. Keep it in
   * place, because removing it can undo the claim.
   */
  other: { "p:domain_verify": "5371f4990331bb7bcbab6e8b5198fb2f" },
};

export const viewport: Viewport = {
  themeColor: "#24113f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full"
    >
      <head>
        {/* The two faces every page uses, fetched beside the stylesheet
            instead of after it. */}
        <link rel="preload" href="/fonts/figtree-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/*
          Google AdSense site verification.

          Written as a plain tag in the document head rather than through
          `next/script`, because AdSense's crawler looks for this exact snippet
          inside `<head>` and that is the one place `next/script` does not
          promise to put it. Being in the root layout, it is served on every
          route.

          `async` keeps it off the critical path, so a slow or blocked response
          from Google cannot delay first render.
        */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6533323345817151"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col">
        <MotionProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </MotionProvider>
        <Toaster position="bottom-right" closeButton />
        {/* Google Analytics 4 — customer-facing pages only; see the component. */}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
