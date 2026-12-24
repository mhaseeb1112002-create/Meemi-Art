import { cn } from "@/lib/utils";

/**
 * The crocheted edge: a row of scallops with a small eyelet in each, the shop's
 * signature trim for full-width bands. Give it the same `bg-*` class as the band
 * it hangs from (the band needs `relative`). It lies over the section beside it
 * without adding height.
 */
export function ScallopTrim({
  side = "bottom",
  className,
}: {
  side?: "top" | "bottom";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("pl-scallop", side === "top" ? "pl-scallop-top" : "pl-scallop-bottom", className)}
    />
  );
}
