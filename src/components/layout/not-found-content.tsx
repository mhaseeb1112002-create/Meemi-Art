import Image from "next/image";
import Link from "next/link";

import { PlumButtonLink } from "@/components/ui/plum-button";
import { getCategoriesWithListedCounts } from "@/lib/queries/categories";
import { isCategoryShown, SHOP_CATEGORIES } from "@/lib/shop-categories";

/**
 * The body of the 404 page, without any header or footer.
 *
 * Two routes render it. Inside the storefront the layout already supplies the
 * Plum header and footer, so `(storefront)/not-found.tsx` draws only this. An
 * unmatched URL never enters that layout, so `app/not-found.tsx` wraps it in the
 * same Plum header and footer itself. Either way there is exactly one header.
 *
 * Meemi may appear here: 404 is one of the few places the illustration rules
 * allow the character.
 */
export async function NotFoundContent() {
  const counts = new Map(
    (await getCategoriesWithListedCounts()).map((category) => [
      category.slug,
      category._count.products,
    ]),
  );
  const shown = SHOP_CATEGORIES.filter((spec) => {
    const count = counts.get(spec.slug) ?? 0;
    return count > 0 && isCategoryShown(spec.slug, count);
  });

  return (
    <div className="font-figtree w-full flex-1 bg-pl-page text-pl-text">
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-8 px-4 py-12 sm:px-8 lg:grid-cols-[1fr_440px] lg:gap-12 lg:py-20">
        <div className="order-2 lg:order-1">
          <p className="pl-eyebrow">Page not found</p>
          <h1 className="pl-display mt-3 text-[44px] leading-[46px] tracking-[-0.035em] sm:text-[64px] sm:leading-[66px]">
            This page came undone
          </h1>
          <p className="pl-lead mt-4 max-w-[480px]">
            The link may be old, or the page may have moved. Everything else is still where you
            left it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PlumButtonLink href="/shop" size="lg">
              Go to the shop
            </PlumButtonLink>
            <PlumButtonLink href="/" style="secondary" size="lg">
              Back to home
            </PlumButtonLink>
          </div>
        </div>
        <Image
          src="/states/lost.svg"
          alt=""
          width={480}
          height={320}
          unoptimized
          className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:order-2 lg:max-w-none"
        />
      </div>

      {shown.length > 0 && (
        <section className="mx-auto w-full max-w-[1120px] px-4 pb-16 sm:px-8 lg:pb-24">
          <h2 className="pl-h3">Or start here</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {shown.map((spec) => (
              <li key={spec.slug}>
                <Link
                  href={`/c/${spec.slug}`}
                  className={`pl-focus group flex items-center gap-4 rounded-[20px] p-4 pr-6 transition-shadow hover:shadow-pl-md ${spec.tint}`}
                >
                  <Image src={spec.art} alt="" width={88} height={88} unoptimized className="size-[88px] object-contain p-2" />
                  <span className="min-w-0 flex-1">
                    <span className="pl-strong block">{spec.name}</span>
                    <span className="block text-sm leading-[22px] text-pl-muted">
                      {counts.get(spec.slug)} {counts.get(spec.slug) === 1 ? spec.singular : spec.plural}
                    </span>
                  </span>
                  <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
