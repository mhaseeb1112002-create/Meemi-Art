"use client";

import { trackEvent } from "@/lib/gtag";

/**
 * "Get the PDF on Etsy", with a click event.
 *
 * The event is how the owner sees how many visitors to the free pattern go on
 * to the paid one: `pattern_get_click` with `button: "etsy"`, the same event
 * the website's own buy buttons send with `button: "website"`. It does nothing
 * if the analytics script is absent, so the link always works.
 */
export function EtsyPdfLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-outbound="etsy-pdf"
      onClick={() =>
        trackEvent({
          name: "pattern_get_click",
          params: { button: "etsy", page_path: window.location.pathname, link_url: href },
        })
      }
      className="pl-focus font-figtree inline-flex h-14 items-center justify-center rounded-full bg-pl-inverse px-7 text-[15px] leading-[18px] font-bold text-pl-on-dark"
    >
      {label}
    </a>
  );
}
