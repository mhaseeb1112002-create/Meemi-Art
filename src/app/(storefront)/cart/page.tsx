import type { Metadata } from "next";
import { ShoppingBag, ArrowLeft, Lock, ShieldCheck } from "lucide-react";

import { CartLineItem } from "@/components/cart/cart-line-item";
import { CouponForm } from "@/components/cart/coupon-form";
import { OrderSummary } from "@/components/cart/order-summary";
import { EmptyState } from "@/components/brand/empty-state";
import { PlumButtonLink } from "@/components/ui/plum-button";
import { getCartWithCoupon } from "@/lib/cart/cart-service";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false, follow: true },
};

export default async function CartPage() {
  const cart = await getCartWithCoupon();

  if (cart.lines.length === 0) {
    // The empty bag is where an empty checkout lands (checkout redirects here),
    // so it takes the Plum Studio treatment.
    return (
      <div data-fill data-quiet-footer className="font-figtree flex-1 bg-pl-page px-4 py-10 text-pl-text sm:px-8 lg:py-14">
        <div className="mx-auto w-full max-w-[1120px]">
          <h1 className="pl-display pl-h1">Your cart</h1>
          <EmptyState
            tone="plum"
            icon={ShoppingBag}
            title="Your cart is empty"
            description="You haven't added anything yet. Have a look at what's new, or pick up where you left off."
            action={
              <PlumButtonLink href="/shop" style="primary">
                Start shopping
              </PlumButtonLink>
            }
            secondaryAction={
              <PlumButtonLink href="/account/wishlist" style="secondary">
                View wishlist
              </PlumButtonLink>
            }
          />
        </div>
      </div>
    );
  }

  const hasUnavailable = cart.lines.some((line) => !line.isAvailable);

  return (
    <div data-fill data-quiet-footer className="font-figtree w-full flex-1 bg-pl-page text-pl-text">
      <div className="mx-auto w-full max-w-[1120px] px-4 pt-8 pb-16 sm:px-8 lg:pt-12 lg:pb-20">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="pl-display pl-h1">Your cart</h1>
            <p className="pl-lead mt-2">
              {cart.itemCount} {cart.itemCount === 1 ? "digital item" : "digital items"} · instant
              download after payment
            </p>
          </div>
          <PlumButtonLink href="/shop" style="secondary">
            <ArrowLeft className="size-4" aria-hidden />
            Continue shopping
          </PlumButtonLink>
        </header>

        <div className="grid gap-6 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-8">
          <ul className="divide-y divide-pl-line rounded-[20px] border border-pl-line bg-pl-surface px-4 shadow-pl-sm sm:px-6">
            {cart.lines.map((line) => (
              <CartLineItem key={line.id} line={line} />
            ))}
          </ul>

          <aside className="lg:sticky lg:top-28">
            <div className="rounded-[20px] border border-pl-line bg-pl-surface p-6 shadow-pl-sm">
              <h2 className="pl-h3">Order summary</h2>
              <div className="mt-4" />


              <OrderSummary variant="plum" totals={cart.totals} coupon={cart.coupon}>
                {hasUnavailable && (
                  <p
                    role="alert"
                    className="rounded-[12px] border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                  >
                    Remove the item that is no longer available before checking out.
                  </p>
                )}

                <PlumButtonLink
                  href="/checkout"
                  style="buy"
                  size="lg"
                  className="w-full"
                  aria-disabled={hasUnavailable}
                  tabIndex={hasUnavailable ? -1 : undefined}
                >
                  <Lock className="size-4" aria-hidden />
                  Checkout
                </PlumButtonLink>

                <p className="flex items-center justify-center gap-1.5 text-center text-[13px] leading-[18px] font-medium text-pl-muted">
                  <ShieldCheck className="size-4 text-plum-500" aria-hidden />
                  Secure payment by Paddle
                </p>
                <div className="border-t border-pl-line pt-2">
                  <CouponForm variant="plum" appliedCode={cart.coupon?.code ?? null} />
                </div>
              </OrderSummary>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
