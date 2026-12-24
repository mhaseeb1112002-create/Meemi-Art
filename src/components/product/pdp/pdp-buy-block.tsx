import Link from "next/link";
import { Download, Lock, RefreshCw, ShieldCheck } from "lucide-react";

import { PdpBuyActions } from "@/components/product/pdp/pdp-buy-actions";
import { PdpDemoLink } from "@/components/product/pdp/pdp-demo-link";
import { formatBytes } from "@/lib/format-bytes";
import { formatLabel } from "@/lib/file-format";

/**
 * The purchase block: the two buttons, the live demo where there is one, and
 * the four things a buyer checks before paying for a file. It follows the name
 * and price at every width, so one instance serves both and its add-to-cart
 * state is never duplicated.
 */
export function PdpBuyBlock({
  productId,
  productName,
  priceCents,
  isAvailable,
  asset,
  demoUrl = null,
}: {
  productId: string;
  productName: string;
  priceCents: number;
  isAvailable: boolean;
  asset: { contentType: string; bytes: number; filename: string } | null;
  /** Optional live-demo address; no button when absent. */
  demoUrl?: string | null;
}) {
  const file = asset
    ? [
        formatLabel(asset.contentType, asset.filename),
        asset.bytes > 0 ? formatBytes(asset.bytes) : null,
      ]
        .filter(Boolean)
        .join(", ")
    : null;

  return (
    <div className="font-figtree flex flex-col gap-4">
      <PdpBuyActions
        productId={productId}
        productName={productName}
        priceCents={priceCents}
        isAvailable={isAvailable}
      />

      {demoUrl && <PdpDemoLink href={demoUrl} />}

      <ul className="grid gap-x-5 gap-y-2.5 rounded-[20px] bg-pl-tint-crochet p-4 text-sm leading-5 font-medium text-pl-text sm:grid-cols-2 sm:p-5 [&_svg]:mt-px [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:text-plum-500 [&>li]:flex [&>li]:items-start [&>li]:gap-2.5">
        <li>
          <Download aria-hidden />
          <span>Instant download{file && <> ({file})</>}</span>
        </li>
        <li>
          <RefreshCw aria-hidden />
          Download again any time
        </li>
        <li>
          <Lock aria-hidden />
          Secure payment by Paddle
        </li>
        <li>
          <ShieldCheck aria-hidden />
          <Link
            href="/refunds"
            className="pl-focus rounded-sm underline decoration-plum-300 underline-offset-4 hover:decoration-plum-500"
          >
            Refund if the file is faulty
          </Link>
        </li>
      </ul>
    </div>
  );
}
