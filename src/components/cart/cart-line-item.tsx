"use client";

import { useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Trash2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { QuantityStepper } from "@/components/cart/quantity-stepper";
import { updateCartItem, removeCartItem } from "@/lib/actions/cart";
import { formatMoney } from "@/lib/money";
import { commerceConfig } from "@/lib/config";
import type { CartLineView } from "@/lib/cart/cart-service";

export function CartLineItem({ line }: { line: CartLineView }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function changeQuantity(quantity: number) {
    startTransition(async () => {
      const result = await updateCartItem({ itemId: line.id, quantity });
      if (!result.ok) toast.error(result.error);
      router.refresh();
    });
  }

  function remove() {
    startTransition(async () => {
      const result = await removeCartItem(line.id);
      if (!result.ok) {
        toast.error(result.error);
      } else {
        toast.success(`${line.name} removed from your cart`);
      }
      router.refresh();
    });
  }

  return (
    <li
      className="flex gap-4 py-5 data-[pending=true]:opacity-60"
      data-pending={pending}
    >
      <Link
        href={`/products/${line.slug}`}
        className="relative size-24 shrink-0 overflow-hidden rounded-[16px] bg-pl-tint-crochet sm:size-[120px]"
      >
        {line.imageUrl && (
          <Image
            src={line.imageUrl}
            alt={line.name}
            fill
            sizes="120px"
            className="object-cover"
          />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] leading-[18px] font-medium text-muted-foreground">
              Digital download
            </p>
            <h3 className="mt-0.5 text-[17px] leading-6 font-bold tracking-[-0.005em] text-foreground">
              <Link
                href={`/products/${line.slug}`}
                className="hover:text-brand-600"
              >
                {line.name}
              </Link>
            </h3>
          </div>

          <button
            type="button"
            onClick={remove}
            disabled={pending}
            aria-label={`Remove ${line.name} from cart`}
            // 44px on touch — this deletes a line, so it is the one control
            // here worth making hard to hit by accident. Reverts to the drawn
            // density from sm up, where a cursor is doing the pointing.
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-alt hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:size-auto sm:p-1.5"
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        </div>

        {!line.isAvailable && (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-destructive">
            <AlertTriangle className="size-4" aria-hidden />
            No longer available — remove this to check out
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          {/* Only a cart from before the one-copy rule can hold more than one. */}
          {line.quantity > commerceConfig.maxQuantityPerItem ? (
            <QuantityStepper
              value={line.quantity}
              onChange={changeQuantity}
              max={line.quantity}
              disabled={pending || !line.isAvailable}
              label={line.name}
            />
          ) : (
            <span className="text-[13px] leading-[18px] font-medium text-pl-muted">
              Yours to download again any time
            </span>
          )}

          <div className="text-right">
            <p className="font-display text-xl font-extrabold tracking-[-0.015em] text-foreground tabular-nums">
              {formatMoney(line.lineTotalCents)}
            </p>
            {line.quantity > 1 && (
              <p className="text-xs text-muted-foreground">
                {formatMoney(line.unitPriceCents)} each
              </p>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
