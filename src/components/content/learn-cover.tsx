import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The brand's illustrated guide covers (`public/learn/covers`), used when a
 * guide has no photograph of its own. Which drawing a guide gets is decided by
 * its subject, so the same guide always shows the same cover.
 */
const COVERS: readonly [RegExp, string][] = [
  [/hook/, "stitch-cream"],
  [/yarn|colou?r/, "yarn-blue"],
  [/magic-ring/, "ring"],
  [/round|increase|decrease/, "critter-green"],
  [/abbreviation|count|repeat/, "stitch"],
  [/pattern|read/, "pattern-cream"],
];

export function learnCoverFor(slug: string) {
  return `/learn/covers/${COVERS.find(([test]) => test.test(slug))?.[1] ?? "yarn"}.svg`;
}

export function LearnCover({
  slug,
  imageUrl,
  imageAlt,
  className,
}: {
  slug: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative block aspect-[1200/630] overflow-hidden rounded-[20px] bg-pl-tint-crochet",
        className,
      )}
    >
      <Image
        src={imageUrl ?? learnCoverFor(slug)}
        alt={imageUrl ? (imageAlt ?? "") : ""}
        fill
        unoptimized={!imageUrl}
        sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 90vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </span>
  );
}
