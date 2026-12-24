import type { Metadata } from "next";

import { NotFoundContent } from "@/components/layout/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/** A missing page inside the storefront: the layout supplies header and footer. */
export default function StorefrontNotFound() {
  return <NotFoundContent />;
}
