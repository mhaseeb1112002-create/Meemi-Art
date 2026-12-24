import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const STEPS = ["Cart", "Details", "Pay", "Download"] as const;

/** Where the shopper is, and how little is left. `current` counts from 1. */
export function CheckoutSteps({ current }: { current: 1 | 2 | 3 | 4 }) {
  return (
    <ol className="font-figtree mt-5 flex max-w-[560px] items-center gap-2" aria-label="Checkout steps">
      {STEPS.map((step, index) => {
        const done = index + 1 < current;
        const now = index + 1 === current;
        return (
          <li
            key={step}
            aria-current={now ? "step" : undefined}
            className={cn("flex items-center gap-2", index < STEPS.length - 1 && "flex-1")}
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold",
                done && "bg-plum-500 text-pl-on-dark",
                now && "bg-plum-900 text-pl-on-dark",
                !done && !now && "bg-plum-100 text-pl-muted",
              )}
            >
              {done ? <Check className="size-4" strokeWidth={3} aria-hidden /> : index + 1}
            </span>
            <span
              className={cn(
                "text-[13px] leading-[18px] font-bold sm:text-sm",
                now ? "text-pl-text" : "text-pl-muted",
                !now && "max-[430px]:sr-only",
              )}
            >
              {step}
              {done && <span className="sr-only"> (done)</span>}
            </span>
            {index < STEPS.length - 1 && (
              <span
                aria-hidden
                className={cn("h-0.5 min-w-3 flex-1 rounded-full", done ? "bg-plum-500" : "bg-plum-200")}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
