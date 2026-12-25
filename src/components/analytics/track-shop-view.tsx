"use client";

import { useEffect, useRef } from "react";

import { trackShop, type ShopItem } from "@/lib/gtag";

/**
 * Tells GA4 that a product page or the checkout was opened. Draws nothing.
 *
 * Once per visit to the page: a refresh of the server data (a coupon applied,
 * say) re-renders this without sending the event again.
 */
export function TrackShopView({
  name,
  items,
  valueCents,
}: {
  name: "view_item" | "begin_checkout";
  items: ShopItem[];
  valueCents?: number;
}) {
  const sent = useRef<string | null>(null);
  const key = name === "view_item" ? items[0]?.slug : name;

  useEffect(() => {
    if (!key || sent.current === key) return;
    sent.current = key;
    trackShop(name, items, { valueCents });
  }, [key, name, items, valueCents]);

  return null;
}
