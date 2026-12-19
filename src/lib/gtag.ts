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
