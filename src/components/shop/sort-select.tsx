"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";

import { SORT_OPTIONS } from "@/lib/config";

/**
 * The sort control on the shop, search and category pages, with a Plum list
 * instead of the browser's own. Base UI keeps what a native select gives:
 * arrow keys, type-ahead, Escape, and the right roles for a screen reader.
 */
export function SortSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <SelectPrimitive.Root
      items={SORT_OPTIONS}
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") onChange(next);
      }}
      modal={false}
    >
      <SelectPrimitive.Trigger
        aria-label="Sort products"
        className="pl-focus font-figtree group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-pl-line-strong bg-pl-surface pr-3.5 pl-4 text-[14px] leading-[18px] font-bold whitespace-nowrap text-pl-text transition-colors hover:bg-plum-100 data-popup-open:border-plum-500"
      >
        <span className="font-medium text-pl-muted">Sort:</span>
        <SelectPrimitive.Value />
        <SelectPrimitive.Icon
          render={
            <ChevronDown
              aria-hidden
              className="size-4 transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
            />
          }
        />
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          side="bottom"
          align="end"
          sideOffset={8}
          alignItemWithTrigger={false}
          className="z-50"
        >
          <SelectPrimitive.Popup className="font-figtree min-w-[max(var(--anchor-width),220px)] origin-(--transform-origin) rounded-[20px] border border-pl-line bg-pl-surface p-2 text-pl-text shadow-[0_20px_40px_-16px_rgba(36,18,64,0.35)] transition-[opacity,transform] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
            <SelectPrimitive.List>
              {SORT_OPTIONS.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-[12px] px-3 text-[15px] leading-5 font-medium outline-none select-none data-highlighted:bg-plum-100 data-selected:font-bold"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator render={<Check aria-hidden className="size-4 text-plum-500" />} />
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
