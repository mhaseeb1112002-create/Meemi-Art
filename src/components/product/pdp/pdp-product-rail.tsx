import Link from "next/link";

import { PlumProductCard } from "@/components/product/plum-product-card";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { staggerStep } from "@/lib/motion";
import type { ProductCardData } from "@/lib/queries/products";

/**
 * "You may also like" / "Popular this week": the shop's own Plum cards, up to
 * four, under the standard section heading.
 *
 * Renders nothing at all when there is nothing to show. An empty rail under a
 * heading reads as a page that failed to load, and this catalogue is new — the
 * product page should look finished with one product in it, not broken.
 */
export function PdpProductRail({
  title,
  href,
  products,
}: {
  title: string;
  href: string;
  products: ProductCardData[];
}) {
  if (products.length === 0) return null;


  return (
    <section className="w-full">
      <div className="flex items-baseline justify-between gap-4 ">
        <h2 className="pl-display pl-h2">
          {title}
        </h2>
        <Link
          href={href}
          className="pl-focus shrink-0 rounded-sm text-sm leading-[22px] font-bold text-plum-500 underline-offset-4 hover:underline"
        >
          View all →
        </Link>
      </div>

      <RevealGroup
        step={staggerStep.small}
        as="ul"
        className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4"
      >
        {products.slice(0, 4).map((product) => (
          <RevealItem as="li" key={product.id} className="flex">
            <PlumProductCard product={product} className="w-full" />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
