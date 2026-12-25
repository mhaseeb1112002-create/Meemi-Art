"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Loader2, Check, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { addToCart } from "@/lib/actions/cart";
import { trackEvent, trackShop } from "@/lib/gtag";
import { emitProductEvent } from "@/lib/product-events";
import { useCartUI } from "@/lib/stores/cart-ui";
import { formatMoney } from "@/lib/money";
import { plumButtonClass } from "@/components/ui/plum-button";

/**
 * "Add to cart" and "Buy now" — Plum Studio "Buy row" (19:1385).
 *
 *   primary   Buy / Large: marigold, 2px plum outline, 56px pill, takes the
 *             remaining width. The only marigold control on the page.
 *   secondary Secondary / Large: white, 1.5px outline.
 *
 * The two do different things on purpose. "Add To Cart" adds and opens the
 * drawer, leaving the shopper on the page. "Checkout Now" adds and then goes
 * straight to checkout — so it has to wait for the add to succeed before
 * navigating, or it would send someone to an empty bag.
 */
export function PdpBuyActions({
  productId,
  productName,
  priceCents,
  isAvailable,
}: {
  productId: string;
  productName: string;
  priceCents: number;
  isAvailable: boolean;
}) {
  const router = useRouter();
  const { setCount, open } = useCartUI();
  const [pending, startTransition] = useTransition();
  const [justAdded, setJustAdded] = useState(false);
  const [busy, setBusy] = useState<"cart" | "checkout" | null>(null);
  const row = useRef<HTMLDivElement>(null);
  /** The buttons have scrolled away above, so the phone bar takes over. */
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const node = row.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      const gone = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      setPassed(gone);
      document.body.toggleAttribute("data-buy-bar", gone);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.body.removeAttribute("data-buy-bar");
    };
  }, [isAvailable]);

  function add(then: "drawer" | "checkout") {
    setBusy(then === "drawer" ? "cart" : "checkout");
    // The website's "get it" buttons. The Etsy button sends the same event with
    // `button: "etsy"`, so the two can be compared in GA4.
    trackEvent({
      name: "pattern_get_click",
      params: {
        button: "website",
        page_path: window.location.pathname,
        action: then === "drawer" ? "add_to_cart" : "buy_now",
        product_id: productId,
      },
    });

    startTransition(async () => {
      const result = await addToCart({ productId, quantity: 1 });

      if (!result.ok) {
        toast.error(result.error);
        setBusy(null);
        return;
      }

      setCount(result.data.itemCount);
      if (result.data.added) trackShop("add_to_cart", [result.data.added]);
      // Announced only after the add succeeded; nothing depends on a listener.
      emitProductEvent({ type: "cart-added", productId });

      if (then === "checkout") {
        // Deliberately not clearing `busy` — the button stays disabled through
        // the navigation so it cannot be pressed twice.
        router.push("/checkout");
        return;
      }

      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1600);
      setBusy(null);
      open();
    });
  }

  if (!isAvailable) {
    return (
      <p
        role="status"
        className="font-figtree rounded-[20px] border border-pl-line bg-pl-surface px-6 py-4 text-center text-base text-pl-muted"
      >
        This piece isn&apos;t available to buy at the moment.
      </p>
    );
  }

  return (
    // Side by side from 380 up — comfortable at 390 and wider, where two pills
    // still clear 150px each. Stacked below that (320, 360), where a row would
    // squeeze both under the 44px target. `sm` (640) was too late: it left 390
    // and 430 stacked for no reason.
    <div ref={row} className="flex flex-col gap-3 min-[380px]:flex-row min-[380px]:gap-3 sm:gap-4">
      {/* The design's primary is a full-height pill that takes the remaining
          width of the row (8211:1508 — `flex-1`, 60px radius). It is the one
          filled control on the page, so nothing else competes with it. */}
      <button
        type="button"
        onClick={() => add("drawer")}
        disabled={pending}
        aria-busy={pending}
        /* `min-[380px]:flex-1`, never a bare `flex-1`: below `sm` this row is a
           column, so `flex: 1 1 0%` would set a zero basis on the *vertical*
           axis and collapse the button to 24px — measured, at 320. Full width
           in the column, remaining width in the row. */
        className={plumButtonClass({
          style: "buy",
          size: "lg",
          className: "w-full min-[380px]:w-auto min-[380px]:flex-1",
        })}
      >
        {busy === "cart" ? (
          <Loader2 className="size-5 animate-spin" aria-hidden />
        ) : justAdded ? (
          <Check className="size-5" aria-hidden />
        ) : (
          <ShoppingBag className="size-5" aria-hidden />
        )}
        {justAdded ? "Added to cart" : "Add to cart"}
      </button>

      {/* Secondary, and visibly so: a hairline pill rather than a second
          filled button. Same behaviour as before — it adds, waits for the add
          to succeed, then navigates, so it can never land on an empty bag. */}
      <button
        type="button"
        onClick={() => add("checkout")}
        disabled={pending}
        aria-busy={pending}
        className={plumButtonClass({
          style: "secondary",
          size: "lg",
          className: "w-full shrink-0 min-[380px]:w-auto",
        })}
      >
        {busy === "checkout" && <Loader2 className="size-5 animate-spin" aria-hidden />}
        Buy now
      </button>

      {/* The same action, still in reach once the buttons have scrolled away.
          Below `lg` only, and drawn only then, so there is never a second
          "Add to cart" on screen with the first. In a portal because an
          animated ancestor would otherwise trap `position: fixed`. */}
      {passed &&
        createPortal(
          <div className="font-figtree fixed inset-x-0 bottom-0 z-40 border-t border-pl-line bg-pl-surface px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-12px_24px_-12px_rgba(36,18,64,0.25)] lg:hidden">
            <div className="mx-auto flex max-w-[720px] items-center gap-4">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm leading-5 font-medium text-pl-muted">
                  {productName}
                </span>
                <span className="pl-display pl-price block">{formatMoney(priceCents)}</span>
              </span>
              <button
                type="button"
                onClick={() => add("drawer")}
                disabled={pending}
                aria-busy={pending}
                className={plumButtonClass({ style: "buy", size: "lg", className: "h-12 shrink-0" })}
              >
                {busy === "cart" ? (
                  <Loader2 className="size-5 animate-spin" aria-hidden />
                ) : (
                  <ShoppingBag className="size-5" aria-hidden />
                )}
                Add to cart
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
