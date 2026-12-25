import { CURRENCY } from "@/lib/money";

/**
 * Send a GA4 event from the browser.
 *
 * Uses the `gtag` the site's analytics script defines (see
 * `components/layout/google-analytics.tsx`). If that script is absent — an ad
 * blocker, no consent, a private window — this does nothing, so an event can
 * never be the reason a link or a button fails.
 *
 * Events in use:
 *
 *   pattern_get_click   a "get it" button was pressed.
 *                       button: "website" (add to cart or buy now) or "etsy"
 *   demo_click          the "View live demo" button on a product page
 *
 * Shop events, under Google's own names so the built-in shopping reports fill
 * in by themselves (`trackShop` below):
 *
 *   view_item           a product page was opened
 *   add_to_cart         an item really went into the bag, from any button
 *   begin_checkout      the checkout page was opened with something in the bag
 *   purchase            Paddle reported the checkout as completed
 */
type GtagFn = (command: "event", name: string, params?: Record<string, unknown>) => void;

export type AnalyticsEvent =
  | { name: "pattern_get_click"; params: { button: "website" | "etsy"; page_path: string; [key: string]: unknown } }
  | { name: "demo_click"; params: { page_path: string; link_url: string; [key: string]: unknown } };

export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  try {
    gtag?.("event", event.name, event.params);
  } catch {
    // Analytics must never break the page.
  }
}

/** One product, as the bag and the product page both know it. */
export type ShopItem = { slug: string; name: string; priceCents: number; quantity?: number };

export type ShopEvent = "view_item" | "add_to_cart" | "begin_checkout" | "purchase";

/** Money leaves here in dollars: GA4 wants 3.49, the shop stores 349. */
const dollars = (cents: number) => Math.round(cents) / 100;

/** The parameters GA4 expects. Product facts only, never who the shopper is. */
export function shopEventParams(
  items: ShopItem[],
  extra: { valueCents?: number; transactionId?: string } = {},
): Record<string, unknown> {
  const total = items.reduce((sum, item) => sum + item.priceCents * (item.quantity ?? 1), 0);
  return {
    currency: CURRENCY,
    value: dollars(extra.valueCents ?? total),
    ...(extra.transactionId ? { transaction_id: extra.transactionId } : {}),
    items: items.map((item) => ({
      item_id: item.slug,
      item_name: item.name,
      price: dollars(item.priceCents),
      quantity: item.quantity ?? 1,
    })),
  };
}

export function trackShop(
  name: ShopEvent,
  items: ShopItem[],
  extra?: { valueCents?: number; transactionId?: string },
): void {
  if (typeof window === "undefined" || items.length === 0) return;
  const params = shopEventParams(items, extra);
  let tries = 0;

  // `view_item` and `begin_checkout` fire as the page mounts, which on a first
  // visit is before Google's script has defined `gtag`. Wait for it briefly
  // rather than losing the visit that matters most: the one from an ad, a pin
  // or a search result straight onto a product.
  const send = () => {
    const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
    if (!gtag) {
      if (tries++ < 20) window.setTimeout(send, 500);
      return;
    }
    try {
      gtag("event", name, params);
    } catch {
      // Analytics must never break the page.
    }
  };
  send();
}
