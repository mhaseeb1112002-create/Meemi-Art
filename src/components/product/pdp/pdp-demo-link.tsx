"use client";

import { ExternalLink } from "lucide-react";

import { plumButtonClass } from "@/components/ui/plum-button";
import { trackEvent } from "@/lib/gtag";

/**
 * "View live demo": opens the product's demo address in a new tab.
 *
 * Shown only when the product has one (set per product in admin). `noopener`
 * and `noreferrer` keep the demo site from reaching back into this one, and
 * the press sends a `demo_click` event.
 */
export function PdpDemoLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-outbound="demo"
      onClick={() =>
        trackEvent({
          name: "demo_click",
          params: { page_path: window.location.pathname, link_url: href },
        })
      }
      className={plumButtonClass({
        style: "secondary",
        size: "lg",
        className: "w-full justify-center",
      })}
    >
      Try the live demo
      <ExternalLink className="size-5" aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
