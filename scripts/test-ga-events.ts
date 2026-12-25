/**
 * Google Analytics shop events: the shape GA4 expects, and what must stay out.
 *
 * No network, no database, no browser. Run: npm run test:ga-events
 */
import { readFileSync } from "node:fs";

import { shopEventParams } from "@/lib/gtag";
import { isAdminPath, isLiveHost, isPrivatePath } from "@/components/layout/google-analytics";

let failed = 0;
function check(name: string, ok: boolean) {
  console.log(`${ok ? "  ok  " : "  FAIL"} ${name}`);
  if (!ok) failed += 1;
}

const coat = { slug: "dog-coat", name: "Dog Coat", priceCents: 349 };
const one = shopEventParams([coat]) as { value: number; currency: string; items: Record<string, unknown>[] };
check("cents become dollars", one.value === 3.49 && one.items[0].price === 3.49);
check("currency is always sent", one.currency === "USD");
check("the slug is the item id", one.items[0].item_id === "dog-coat");
check("quantity defaults to one", one.items[0].quantity === 1);

const two = shopEventParams([coat, { ...coat, slug: "b", priceCents: 1699, quantity: 2 }]);
check("value adds the lines up", two.value === 37.47);

const sale = shopEventParams([coat], { valueCents: 299, transactionId: "MA-1" });
check("a discounted total wins over the list price", sale.value === 2.99);
check("a sale carries its order number", sale.transaction_id === "MA-1");
check("nothing about the shopper is sent", !/email|user|customer/i.test(JSON.stringify(sale)));

check("admin is not measured", isAdminPath("/admin/orders") && !isAdminPath("/administer"));
check("addresses holding an email or token are not measured",
  isPrivatePath("/verify-email/sent") && isPrivatePath("/reset-password") && !isPrivatePath("/shop"));
check("only the live shop is measured",
  isLiveHost("www.meemiart.com") && !isLiveHost("localhost") && !isLiveHost("x.vercel.app") && !isLiveHost("notmeemiart.com"));

const panel = readFileSync("src/components/checkout/paddle-checkout-panel.tsx", "utf8");
const done = panel.indexOf('case "checkout.completed"');
check("a sale is reported on completion only", panel.split('"purchase"').length === 2 && panel.indexOf('"purchase"') > done);

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
