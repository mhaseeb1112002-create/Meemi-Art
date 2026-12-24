import "server-only";

import { paymentConfig } from "@/lib/payments/config";
import { paddleApi } from "@/lib/payments/paddle-api";
import { prisma } from "@/lib/prisma";
import { FAILED_EMAIL } from "@/lib/queries/email-health";

/**
 * What needs an operator's attention right now.
 *
 * Every signal below is a real state the database can be asked about, and each
 * one has somewhere to go and something to do about it. Nothing here is
 * computed to fill a slot: if a count is zero the alert does not exist, and if
 * every count is zero the dashboard says so rather than showing an empty box.
 *
 * The order of `SEVERITY` is the order an operator should care about — money
 * that may be stuck first, then undelivered goods, then everything else.
 *
 * Read-only. This module never mutates; the actions it links to are the
 * existing ones, with their existing guards.
 */

export type AlertTone = "critical" | "warning" | "info";

/**
 * Published, therefore purchasable, but with no file to deliver.
 *
 * Exported so the admin notifications raise the same condition this dashboard
 * counts, from one definition — the two can never disagree about which
 * products are undeliverable.
 */
export const UNSELLABLE_PRODUCT = { isActive: true, asset: { is: null } } as const;

export type OperationalAlert = {
  id: string;
  tone: AlertTone;
  /** Rendered as "{count} {label}" — label already agrees with the count. */
  /** Zero means the label stands alone: a state, not a tally. */
  count: number;
  label: string;
  /** One line on what it means and why it matters. */
  detail: string;
  href: string;
  action: string;
};

/**
 * Every count is a single indexed aggregate — six `count` queries in one
 * round trip, no row bodies fetched. This runs on the dashboard, so it stays
 * cheap by construction rather than by convention.
 */
/** One call to Paddle at most every five minutes, whoever opens the dashboard. */
let paddleCheck: { at: number; problem: Promise<string | null> } | null = null;

function paymentsProblem(): Promise<string | null> {
  if (paymentConfig.driver !== "paddle") return Promise.resolve(null);
  if (!paddleCheck || Date.now() - paddleCheck.at > 5 * 60_000) {
    paddleCheck = {
      at: Date.now(),
      // Only a refused or missing key counts. A slow or failed reply says
      // nothing about the key, and must not hold the dashboard up either.
      problem: Promise.race([
        paddleApi
          .check()
          .then((result) =>
            !result.ok && /API[ _]key/i.test(result.reason) ? result.reason : null,
          ),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 4_000)),
      ]),
    };
  }
  return paddleCheck.problem;
}

export async function getOperationalAlerts(): Promise<OperationalAlert[]> {
  const [
    paddleProblem,
    processingPayments,
    failedEmails,
    pendingReviews,
    unsellableProducts,
    undeliveredOrders,
    paidButIncomplete,
  ] = await Promise.all([
    // Without a working key nobody can pay, and nothing else here would show it.
    paymentsProblem(),

    // Checkout was created and the provider never told us how it ended. These
    // are the ones that can still settle, which is why they are first.
    prisma.payment.count({ where: { status: "PROCESSING" } }),

    // A failed send on a digital shop usually means a customer never received
    // their download link. The filter is shared with the Email Health page, so
    // the dashboard's count and that page's can never disagree.
    prisma.emailLog.count({ where: FAILED_EMAIL }),

    // Only counts reviews actually waiting on a decision. APPROVED is the
    // column default, so this is not "every review".
    prisma.review.count({ where: { status: "PENDING" } }),

    // Published, therefore purchasable, but with no file to deliver.
    prisma.product.count({ where: UNSELLABLE_PRODUCT }),

    // Paid and completed, but nothing was granted — the customer has been
    // charged for a file they cannot download. The worst state in the system.
    prisma.order.count({
      where: {
        status: "COMPLETED",
        payment: { status: "PAID" },
        access: { none: {} },
      },
    }),

    // Money arrived but the order never reached its terminal state, so
    // fulfilment may not have run. Distinct from the row above, which did
    // complete and still granted nothing.
    prisma.order.count({
      where: { payment: { status: "PAID" }, status: { not: "COMPLETED" } },
    }),
  ]);

  const alerts: OperationalAlert[] = [];

  if (paddleProblem) {
    alerts.push({
      id: "paddle",
      tone: "critical",
      count: 0,
      label: "Customers can't pay right now",
      detail: `${paddleProblem} Add a working PADDLE_API_KEY in Vercel, then redeploy.`,
      href: "/admin/settings",
      action: "Open payment settings",
    });
  }

  if (undeliveredOrders > 0) {
    alerts.push({
      id: "undelivered",
      tone: "critical",
      count: undeliveredOrders,
      label: undeliveredOrders === 1 ? "paid order not delivered" : "paid orders not delivered",
      detail:
        "Payment cleared and the order completed, but no download was granted. The customer has paid and cannot access their file.",
      href: "/admin/orders?status=COMPLETED",
      action: "Review orders",
    });
  }

  if (paidButIncomplete > 0) {
    alerts.push({
      id: "paid-incomplete",
      tone: "critical",
      count: paidButIncomplete,
      label: paidButIncomplete === 1 ? "paid order is incomplete" : "paid orders are incomplete",
      detail:
        "The payment is marked paid but the order never reached COMPLETED, so fulfilment may not have run.",
      href: "/admin/payments",
      action: "Inspect payments",
    });
  }

  if (processingPayments > 0) {
    alerts.push({
      id: "processing",
      tone: "warning",
      count: processingPayments,
      label: processingPayments === 1 ? "payment is processing" : "payments are processing",
      detail:
        "Checkout was created and the provider has not reported the outcome. Reconciling asks the provider directly.",
      href: "/admin/payments/reconcile",
      action: "Reconcile",
    });
  }

  if (failedEmails > 0) {
    alerts.push({
      id: "failed-emails",
      tone: "warning",
      count: failedEmails,
      label: failedEmails === 1 ? "email failed to send" : "emails failed to send",
      detail:
        "The provider rejected these. On a digital shop a failed send usually means a download link never arrived.",
      href: "/admin/emails?status=FAILED",
      action: "View failures",
    });
  }

  if (unsellableProducts > 0) {
    alerts.push({
      id: "unsellable",
      tone: "warning",
      count: unsellableProducts,
      label: unsellableProducts === 1 ? "product cannot be delivered" : "products cannot be delivered",
      detail:
        "Published and purchasable, but with no digital file attached. A sale would take money for nothing.",
      href: "/admin/products?fileState=unsellable",
      action: "Fix products",
    });
  }

  if (pendingReviews > 0) {
    alerts.push({
      id: "pending-reviews",
      tone: "info",
      count: pendingReviews,
      label: pendingReviews === 1 ? "review awaits moderation" : "reviews await moderation",
      detail: "Held back from the storefront until approved or hidden.",
      href: "/admin/reviews?status=PENDING",
      action: "Moderate",
    });
  }

  return alerts;
}
