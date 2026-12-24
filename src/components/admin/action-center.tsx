import Link from "next/link";
import { ArrowRight, ShieldCheck, TriangleAlert, Info, CircleAlert } from "lucide-react";
import type { CSSProperties } from "react";

import type { OperationalAlert, AlertTone } from "@/lib/queries/operational-alerts";
import { cn } from "@/lib/utils";

/**
 * "What needs my attention?" — the second question the dashboard answers.
 *
 * Every row is a real count from `getOperationalAlerts`, every row goes
 * somewhere, and a signal with a count of zero is not rendered at all. There
 * are no placeholder alerts and no severity that was assigned to make the
 * section look busy.
 *
 * When nothing is wrong this does not disappear. An operator who sees an empty
 * space cannot tell "nothing is wrong" from "the check is broken", so the
 * healthy state is stated explicitly and is the reassuring thing the section
 * was built to be able to say.
 *
 * Server component: it renders props and links. No client JavaScript is
 * shipped for it.
 */

const TONE_ICON: Record<AlertTone, typeof TriangleAlert> = {
  critical: CircleAlert,
  warning: TriangleAlert,
  info: Info,
};

function AlertRow({ alert }: { alert: OperationalAlert }) {
  const Icon = TONE_ICON[alert.tone];

  return (
    <Link
      href={alert.href}
      className="pl-focus group flex items-start gap-4 rounded-xl p-3 transition-colors duration-150 hover:bg-[var(--admin-raised)]"
    >
      <span
        aria-hidden
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-lg",
          alert.tone === "critical" && "bg-[#fde8e5] text-[#a42c22]",
          alert.tone === "warning" && "bg-pl-tint-templates text-[#7a4b00]",
          alert.tone === "info" && "bg-plum-100 text-plum-800",
        )}
      >
        <Icon className="size-5" />
      </span>

      <span className="min-w-0 flex-1">
        {/* The count carries the weight and the wording repeats what the icon
            says, so the row survives being read in greyscale. */}
        <span className="block text-[0.9375rem] leading-[22px] font-bold text-foreground">
          {alert.count > 0 && <span className="tabular-nums">{alert.count} </span>}
          {alert.label}
        </span>
        <span className="mt-0.5 block text-sm leading-[21px] text-muted-foreground">
          {alert.detail}
        </span>
        <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-bold text-plum-500 underline-offset-4 group-hover:underline">
          {alert.action}
          <ArrowRight className="size-4" aria-hidden />
        </span>
      </span>
    </Link>
  );
}

export function ActionCenter({
  alerts,
  style,
}: {
  alerts: OperationalAlert[];
  style?: CSSProperties;
}) {
  const critical = alerts.filter((a) => a.tone === "critical").length;

  return (
    <section className="admin-card admin-rise overflow-hidden" style={style} aria-labelledby="needs-attention">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 pt-5">
        <h2 id="needs-attention" className="admin-heading">
          Needs attention
        </h2>
        {alerts.length > 0 && (
          <span className="rounded-full bg-plum-100 px-2.5 py-1 text-[0.8125rem] leading-4 font-bold text-plum-800 tabular-nums">
            {critical > 0 && (
              <span className="text-[#a42c22]">{critical} urgent · </span>
            )}
            {alerts.length} {alerts.length === 1 ? "item" : "items"}
          </span>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="flex items-center gap-4 px-6 py-6">
          <span
            aria-hidden
            className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-pl-tint-printables text-[#17613e]"
          >
            <ShieldCheck className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.9375rem] font-bold text-foreground">
              Everything looks healthy
            </span>
            <span className="mt-0.5 block text-sm leading-[21px] text-muted-foreground">
              No stuck payments, undelivered orders, failed emails or unsellable
              products. Checked live against the database.
            </span>
          </span>
        </div>
      ) : (
        <div className="p-3">
          {alerts.map((alert) => (
            <AlertRow key={alert.id} alert={alert} />
          ))}
        </div>
      )}
    </section>
  );
}
