import Link from "next/link";
import { ChevronDown, Star } from "lucide-react";

import { PdpDescription } from "@/components/product/pdp/pdp-description";
import { formatMoney, discountPercent } from "@/lib/money";
import { formatBytes } from "@/lib/format-bytes";
import { formatLabel } from "@/lib/file-format";
import { PdpDifficulty } from "@/components/product/pdp/pdp-difficulty";
import { PATTERN_LICENCE, WEDDING_LICENCE } from "@/lib/licence";
import {
  evaluatePublicDifficulty,
  type StoredDifficulty,
} from "@/lib/difficulty/engine";

type Asset = {
  contentType: string;
  bytes: number;
  version: string;
  filename: string;
} | null;

/**
 * What it is and what it costs — caption, title, rating, price. Always directly
 * above the buy buttons: nobody should be asked to add something to a cart
 * before they have been told its name and price.
 */
export function PdpHead({
  brand,
  name,
  categoryName,
  priceCents,
  compareAtCents,
  ratingAvg,
  reviewCount,
  soldCount,
  asset,
}: {
  brand: string;
  name: string;
  categoryName?: string;
  priceCents: number;
  compareAtCents: number | null;
  ratingAvg: number;
  reviewCount: number;
  soldCount: number;
  asset: Asset;
}) {
  const off = discountPercent(priceCents, compareAtCents);
  const format = asset ? formatLabel(asset.contentType, asset.filename) : null;
  const caption = [categoryName, format].filter(Boolean).join(" · ");

  return (
    <div className="font-figtree flex flex-col gap-3 lg:gap-4">
      <p className="text-[13px] leading-[18px] font-bold text-plum-500 lg:text-sm">
        {caption || brand}
      </p>

      <h1 className="pl-display text-[34px] leading-[37px] tracking-[-0.03em] text-balance sm:text-[44px] sm:leading-[47px] lg:text-[52px] lg:leading-[54px]">
        {name}
      </h1>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-[22px] text-pl-muted">
        {reviewCount > 0 ? (
          <span className="flex items-center gap-2">
            <span className="flex gap-0.5" aria-hidden>
              {[1, 2, 3, 4, 5].map((step) => (
                <Star
                  key={step}
                  className={
                    step <= Math.round(ratingAvg)
                      ? "size-4 shrink-0 fill-plum-500 text-plum-500"
                      : "size-4 shrink-0 fill-transparent text-pl-line-strong"
                  }
                />
              ))}
            </span>
            <span>{ratingAvg.toFixed(1)}</span>
            <a
              href="#reviews"
              className="pl-focus rounded-sm text-pl-text underline-offset-4 hover:underline"
            >
              {reviewCount.toLocaleString("en-US")}{" "}
              {reviewCount === 1 ? "review" : "reviews"}
            </a>
            <span className="sr-only">
              Rated {ratingAvg.toFixed(1)} out of 5
            </span>
          </span>
        ) : (
          <span>No reviews yet</span>
        )}

        {soldCount > 0 && (
          <>
            <span aria-hidden>·</span>
            <span>{soldCount.toLocaleString("en-US")} sold</span>
          </>
        )}
      </div>

      <p className="flex flex-wrap items-baseline gap-3">
        <span className="pl-display text-[38px] leading-[42px] tracking-[-0.015em]">
          {formatMoney(priceCents)}
        </span>
        {compareAtCents && off !== null && (
          <>
            <span className="text-lg font-medium text-pl-muted line-through">
              {formatMoney(compareAtCents)}
            </span>
            <span className="rounded-full bg-plum-900 px-2.5 py-1 text-[13px] leading-4 font-bold text-pl-on-dark">
              −{off}%
            </span>
          </>
        )}
      </p>
    </div>
  );
}

/** One folded section: a full-width row to press, the answer beneath it. */
function Fold({
  title,
  open = false,
  children,
}: {
  title: string;
  open?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details
      className="group border-t border-pl-line last:border-b"
      open={open}
    >
      <summary className="pl-focus flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-[8px] py-3 text-[17px] leading-6 font-bold tracking-[-0.005em] text-pl-text [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          className="size-5 shrink-0 text-plum-500 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden
        />
      </summary>
      <div className="pb-5 text-base leading-[26px] text-pl-muted">
        {children}
      </div>
    </details>
  );
}

const TEXT_LINK =
  "pl-focus font-bold text-pl-text underline underline-offset-2";

/**
 * Everything to read before deciding, beneath the buy buttons: the description,
 * the project difficulty where the product has one, then the questions buyers
 * ask. Folded rows rather than tabs, because a tab hides its neighbours and is
 * easily missed on a phone.
 *
 * Every line is real. The product record holds no yarn, hook or finished size,
 * so none is drawn; add fields for them and they belong at the top of "What you
 * get".
 */
export function PdpDetails({
  description,
  asset,
  isWedding,
  difficulty = null,
}: {
  description: string;
  asset: Asset;
  isWedding: boolean;
  /** The stored difficulty inputs, when the product has them. */
  difficulty?: StoredDifficulty | null;
}) {
  const difficultyResult = evaluatePublicDifficulty(difficulty);

  return (
    <div className="font-figtree flex flex-col gap-7">
      <PdpDescription text={description} />

      {difficultyResult && <PdpDifficulty result={difficultyResult} />}

      <div>
        <Fold title="What you get" open>
          {asset ? (
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-1.5">
              <dt>Format</dt>
              <dd className="font-bold text-pl-text">
                {formatLabel(asset.contentType, asset.filename)}
              </dd>
              {asset.bytes > 0 && (
                <>
                  <dt>Size</dt>
                  <dd className="font-bold text-pl-text">
                    {formatBytes(asset.bytes)}
                  </dd>
                </>
              )}
              <dt>File</dt>
              <dd className="font-bold break-all text-pl-text">
                {asset.filename}
              </dd>
            </dl>
          ) : (
            <p>File details are added when the download is attached.</p>
          )}
          <p className="mt-3">
            This is a digital file. Nothing is posted. It appears in{" "}
            <Link href="/account/downloads" className={TEXT_LINK}>
              My Downloads
            </Link>{" "}
            when your payment is confirmed.
          </p>
        </Fold>
        <Fold
          title={
            isWedding
              ? "How can I use this template?"
              : "Can I sell what I make?"
          }
        >
          <p>{isWedding ? WEDDING_LICENCE : PATTERN_LICENCE}</p>
        </Fold>
        <Fold title="What if something is wrong with the file?">
          <p>
            We refund in full if the file is faulty, will not open, or is
            materially different from its description. Tell us within 14 days.
            Digital purchases are not refundable for other reasons. Read the{" "}
            <Link href="/refunds" className={TEXT_LINK}>
              refund policy
            </Link>
            .
          </p>
        </Fold>
      </div>
    </div>
  );
}
