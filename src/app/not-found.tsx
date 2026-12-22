import type { Metadata } from "next";

import { PlumHeader } from "@/components/layout/plum/plum-header";
import { PlumFooter } from "@/components/layout/plum/plum-footer";
import { NotFoundContent } from "@/components/layout/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/**
 * Branded 404 for URLs that match no route. These never enter the storefront
 * layout, so the current (Plum) header and footer are drawn here. A missing
 * page inside the storefront uses `(storefront)/not-found.tsx` instead, which
 * relies on the layout's own header and footer.
 */
export default function NotFound() {
  return (
    <>
      <PlumHeader />
      <main id="main" className="flex flex-1 flex-col">
        <NotFoundContent />
      </main>
      <PlumFooter />
    </>
  );
}
