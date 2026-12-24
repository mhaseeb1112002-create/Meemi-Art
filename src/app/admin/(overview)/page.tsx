import type { Metadata } from "next";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Receipt,
  ShoppingBag,
  Store,
  Users,
  Wallet,
} from "lucide-react";

import { ActionCenter } from "@/components/admin/action-center";
import { AdminSection } from "@/components/admin/admin-page-header";
import {
  CustomerGrowthChart,
  OrdersChart,
  RevenueChart,
  SalesByCategoryChart,
} from "@/components/admin/charts";
import { PlumButtonLink } from "@/components/ui/plum-button";
import { requireAdmin } from "@/lib/auth-guards";
import { formatMoney } from "@/lib/money";
import {
  getBestSellers,
  getCustomerGrowth,
  getDashboardStats,
  getRecentOrders,
  getRevenueSeries,
  getSalesByCategory,
} from "@/lib/queries/analytics";
import { getOperationalAlerts } from "@/lib/queries/operational-alerts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

/** Stagger index, as an inline custom property `.admin-rise` reads. */
const step = (index: number) => ({ "--admin-i": index }) as CSSProperties;

function Delta({ value, onDark = false }: { value: number; onDark?: boolean }) {
  const up = value >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[0.8125rem] leading-4 font-bold tabular-nums",
        onDark
          ? up
            ? "bg-[#7ee2b0]/15 text-[#8debbb]"
            : "bg-[#ffb4ae]/15 text-[#ffc1bc]"
          : up
            ? "bg-white text-[#17613e]"
            : "bg-white text-[#a42c22]",
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden />
      {up ? "+" : ""}
      {value}%
    </span>
  );
}

/** One headline figure on its own tint. `.admin-kpi-row` supplies the colour. */
function Kpi({
  label,
  value,
  note,
  delta,
  icon: Icon,
}: {
  label: string;
  value: string;
  note: string;
  delta?: number | null;
  icon: ComponentType<{ className?: string }>;
}) {
  return (
    <div className="admin-card flex min-w-0 flex-col p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="admin-eyebrow">{label}</p>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white">
          <Icon className="size-5" aria-hidden />
        </span>
      </div>
      <p className="admin-figure mt-3 !text-[1.625rem] sm:!text-[2.125rem]">{value}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.8125rem] leading-4 font-medium text-pl-muted">
        {delta !== null && delta !== undefined && <Delta value={delta} />}
        {note}
      </div>
    </div>
  );
}

function SeeAll({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="pl-focus inline-flex items-center gap-1 rounded-md text-sm font-bold text-plum-500 underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  );
}

function Thumb({ src }: { src: string | null | undefined }) {
  return (
    <span className="relative block size-12 shrink-0 overflow-hidden rounded-lg bg-plum-100">
      {src && <Image src={src} alt="" fill sizes="48px" className="object-cover" />}
    </span>
  );
}

const when = (date: Date) =>
  date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

/**
 * The overview.
 *
 * Read top to bottom it answers four questions in order: how the last 30 days
 * went, how that compares with the year, what needs doing, and who bought what.
 * Every figure comes from the same queries as before.
 */
export default async function AdminDashboardPage() {
  const [admin, stats, revenue, bestSellers, recentOrders, growth, salesByCategory, alerts] =
    await Promise.all([
      requireAdmin(),
      getDashboardStats(),
      getRevenueSeries(),
      getBestSellers(5),
      getRecentOrders(6),
      getCustomerGrowth(),
      getSalesByCategory(),
      getOperationalAlerts(),
    ]);

  const firstName = admin.name?.split(" ")[0];
  const topRevenue = Math.max(1, ...bestSellers.map((product) => product.revenueCents));

  return (
    <div className="space-y-6">
      <header className="admin-rise flex flex-wrap items-end justify-between gap-4" style={step(0)}>
        <div>
          <h1 className="admin-title">{firstName ? `Hello, ${firstName}` : "Overview"}</h1>
          <p className="mt-2 text-base leading-[26px] text-muted-foreground">
            Your last 30 days, compared with the 30 before.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PlumButtonLink href="/" style="secondary">
            <Store className="size-4" aria-hidden />
            View shop
          </PlumButtonLink>
          <PlumButtonLink href="/admin/products/new">
            <Plus className="size-4" aria-hidden />
            New product
          </PlumButtonLink>
        </div>
      </header>

      <div className="admin-kpi-row grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Kpi
          label="Revenue"
          value={formatMoney(stats.revenue30Cents)}
          delta={stats.revenueDelta}
          note="last 30 days"
          icon={Wallet}
        />
        <Kpi
          label="Orders"
          value={String(stats.orders30)}
          delta={stats.ordersDelta}
          note="last 30 days"
          icon={ShoppingBag}
        />
        <Kpi
          label="New customers"
          value={String(stats.customers30)}
          note={`${stats.customersTotal} in total`}
          icon={Users}
        />
        <Kpi
          label="Average order"
          value={formatMoney(stats.averageOrderCents)}
          note={`${stats.ordersTotal} paid orders so far`}
          icon={Receipt}
        />
      </div>

      <div className="grid gap-6 [&>*]:min-w-0 xl:grid-cols-[1.9fr_1fr]">
        <section
          className="admin-hero admin-rise flex flex-col"
          style={step(2)}
          aria-labelledby="hero-revenue"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 p-6 sm:p-8">
            <div className="min-w-0">
              <h2 id="hero-revenue" className="text-[0.9375rem] font-bold text-plum-200">
                Total revenue
              </h2>
              <p className="admin-display admin-reveal-figure mt-2 text-white">
                {formatMoney(stats.revenueTotalCents)}
              </p>
              <p className="mt-3 text-sm text-plum-200">All paid orders, by month</p>
            </div>
            <PlumButtonLink href="/admin/analytics" style="ghost" size="sm">
              Open analytics
              <ArrowRight className="size-4" aria-hidden />
            </PlumButtonLink>
          </div>
          <div className="mt-auto min-w-0 overflow-hidden px-3 pb-5 sm:px-5">
            <RevenueChart data={revenue} onDark height="h-64" />
          </div>
        </section>

        <ActionCenter alerts={alerts} style={step(3)} />
      </div>

      <div className="grid gap-6 [&>*]:min-w-0 xl:grid-cols-[1.25fr_1fr]">
        <AdminSection
          title="Recent orders"
          action={<SeeAll href="/admin/orders">All orders</SeeAll>}
          className="admin-rise"
          bodyClassName="px-3 pb-3"
          style={step(4)}
        >
          {recentOrders.length === 0 ? (
            // "No orders yet" would be a lie on a store with unpaid attempts
            // sitting in the table — this feed only ever counts paid ones.
            <p className="px-3 py-10 text-center text-[0.9375rem] text-balance text-muted-foreground">
              No completed sales yet.{" "}
              <Link href="/admin/orders" className="font-bold text-plum-500 hover:underline">
                See all orders
              </Link>{" "}
              for checkouts that were started but never paid.
            </p>
          ) : (
            <ol>
              {recentOrders.map((order) => (
                <li key={order.id}>
                  <Link
                    href={`/admin/orders/${order.orderNumber}`}
                    className="pl-focus flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-[var(--admin-raised)]"
                  >
                    <Thumb src={order.items[0]?.imageUrl} />
                    <span className="min-w-0 flex-1">
                      <span className="admin-cell-primary">
                        {order.items[0]?.name ?? order.orderNumber}
                        {order._count.items > 1 && ` + ${order._count.items - 1} more`}
                      </span>
                      <span className="admin-cell-meta">
                        {order.user?.name ?? order.email} · {order.orderNumber}
                      </span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-[0.9375rem] font-bold text-foreground tabular-nums">
                        {formatMoney(order.totalCents)}
                      </span>
                      <span className="mt-0.5 block text-[0.8125rem] text-muted-foreground">
                        {when(order.placedAt)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </AdminSection>

        <AdminSection
          title="Best sellers"
          action={<SeeAll href="/admin/products/performance">Performance</SeeAll>}
          className="admin-rise"
          bodyClassName="px-3 pb-3"
          style={step(5)}
        >
          {bestSellers.length === 0 ? (
            <p className="px-3 py-10 text-center text-[0.9375rem] text-muted-foreground">
              No sales recorded yet.
            </p>
          ) : (
            <ol>
              {bestSellers.map((product) => (
                <li key={product.productId ?? product.slug}>
                  <Link
                    href={
                      product.productId
                        ? `/admin/products/performance/${product.productId}`
                        : `/products/${product.slug}`
                    }
                    className="pl-focus flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-[var(--admin-raised)]"
                  >
                    <Thumb src={product.imageUrl} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-3">
                        <span className="admin-cell-primary flex-1">{product.name}</span>
                        <span className="shrink-0 text-[0.9375rem] font-bold text-foreground tabular-nums">
                          {formatMoney(product.revenueCents)}
                        </span>
                      </span>
                      <span className="mt-1.5 flex items-center gap-3">
                        <span
                          aria-hidden
                          className="h-2 flex-1 overflow-hidden rounded-full bg-plum-100"
                        >
                          <span
                            className="block h-full rounded-full bg-plum-500"
                            style={{ width: `${(product.revenueCents / topRevenue) * 100}%` }}
                          />
                        </span>
                        <span className="w-14 shrink-0 text-right text-[0.8125rem] text-muted-foreground tabular-nums">
                          {product.unitsSold} sold
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </AdminSection>
      </div>

      <div className="grid gap-6 [&>*]:min-w-0 lg:grid-cols-2 2xl:grid-cols-3">
        <AdminSection title="Orders per month" className="admin-rise" style={step(6)}>
          <OrdersChart data={revenue} />
        </AdminSection>
        <AdminSection title="New customers" className="admin-rise" style={step(7)}>
          <CustomerGrowthChart data={growth} />
        </AdminSection>
        <AdminSection
          title="Revenue by category"
          className="admin-rise lg:col-span-2 2xl:col-span-1"
          style={step(8)}
        >
          <SalesByCategoryChart data={salesByCategory} />
        </AdminSection>
      </div>
    </div>
  );
}
