import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Package, Heart, Wallet, Clock, ArrowRight } from "lucide-react";

import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { EmptyState } from "@/components/brand/empty-state";
import { ButtonLink } from "@/components/ui/button-link";
import { requireUser } from "@/lib/auth-guards";
import { listUserOrders, getCustomerSummary } from "@/lib/queries/orders";
import { formatMoney } from "@/lib/money";

export const metadata: Metadata = {
  title: "Account overview",
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const user = await requireUser("/account");

  const [summary, { orders }] = await Promise.all([
    getCustomerSummary(user.id),
    listUserOrders(user.id, { perPage: 3 }),
  ]);

  const stats = [
    { label: "Orders placed", value: String(summary.orderCount), Icon: Package, tint: "bg-pl-tint-crochet" },
    { label: "In progress", value: String(summary.activeOrders), Icon: Clock, tint: "bg-pl-tint-templates" },
    { label: "Total spent", value: formatMoney(summary.totalSpentCents), Icon: Wallet, tint: "bg-pl-tint-printables" },
    { label: "Saved items", value: String(summary.wishlistCount), Icon: Heart, tint: "bg-pl-tint-assets" },
  ];

  return (
    <div className="space-y-10">
      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="sr-only">
          Account summary
        </h2>

        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(({ label, value, Icon, tint }) => (
            <div
              key={label}
              className={`flex flex-col rounded-[20px] p-5 ${tint}`}
            >
              <dt className="flex items-center gap-2 text-sm leading-[22px] font-bold text-pl-text">
                <Icon className="size-[18px]" aria-hidden />
                {label}
              </dt>
              <dd className="pl-display mt-3 text-[30px] leading-9 tracking-[-0.02em] tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="recent-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="recent-heading" className="pl-h3">
            Recent orders
          </h2>
          {orders.length > 0 && (
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline"
            >
              View all
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          )}
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card shadow-card">
            <EmptyState
              variant="inline"
              icon={Package}
              title="No orders yet"
              description="When you place your first order it'll appear here, with tracking."
              action={
                <ButtonLink href="/shop" variant="brand" size="pill">
                  Start shopping
                </ButtonLink>
              }
            />
          </div>
        ) : (
          <ul className="space-y-3">
            {orders.map((order) => (
              <li key={order.id}>
                <Link
                  href={`/account/orders/${order.orderNumber}`}
                  className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card transition-colors hover:border-brand-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  <ul className="flex -space-x-3">
                    {order.items.slice(0, 3).map((item) => (
                      <li
                        key={item.id}
                        className="relative size-14 overflow-hidden rounded-[12px] bg-pl-tint-crochet ring-2 ring-card"
                      >
                        {item.imageUrl && (
                          <Image
                            src={item.imageUrl}
                            alt=""
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="min-w-[9.5rem] flex-1">
                    <p className="text-base font-bold text-foreground">
                      {order.orderNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {order.placedAt.toLocaleDateString("en-US", { dateStyle: "medium" })}{" "}
                      · {order.items.length} {order.items.length === 1 ? "item" : "items"}
                    </p>
                  </div>

                  <OrderStatusBadge status={order.status} />

                  <span className="font-semibold text-foreground tabular-nums">
                    {formatMoney(order.totalCents)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
