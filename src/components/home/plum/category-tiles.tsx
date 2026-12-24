import Image from "next/image";
import Link from "next/link";

import { isCategoryShown } from "@/lib/shop-categories";
import { cn } from "@/lib/utils";

/** What the homepage needs to know about a shop category. */
export type ShopCategory = {
  slug: string;
  /** Products the category page will actually list — see getCategoriesWithListedCounts. */
  productCount: number;
  /** Photographs of its newest products, for the wide tiles. */
  photos?: { src: string; alt: string }[];
};

/**
 * Where an illustration's artwork sits inside its 128px box, and how far the
 * stroke bleeds past it — both straight from the Figma "Illustration" instances,
 * as CSS `inset` shorthand (top right bottom left).
 */
type Placement = { group: string; bleed: string };

type TileSpec = {
  /** Display name, exactly as the design sets it. */
  name: string;
  /** The slug the category must have for the tile to link to it. */
  slug: string;
  singular: string;
  plural: string;
  /** Resting fill. */
  tint: string;
  /** Hover and pressed fill — the design's `tint/*-deep`. */
  tintDeep: string;
  art: string;
  placement: Placement;
};

/**
 * "Shop by category" — Figma "Categories" (17:262).
 *
 * These five are fixed: the design makes them the shop's top-level categories,
 * in this order, each with its own tint and its own mascot or object. They are
 * not derived from whatever categories happen to exist.
 */
const TILES: readonly TileSpec[] = [
  {
    name: "Crochet patterns",
    slug: "crochet-patterns",
    singular: "pattern",
    plural: "patterns",
    tint: "bg-pl-tint-crochet",
    tintDeep: "hover:bg-pl-tint-crochet-deep active:bg-pl-tint-crochet-deep",
    art: "/home/plum/cat-loop.svg",
    placement: { group: "13.5% 13.73% 13.5% 13.75%", bleed: "-1.37% -1.38%" },
  },
  {
    name: "Wedding templates",
    slug: "wedding-templates",
    singular: "template",
    plural: "templates",
    tint: "bg-pl-tint-templates",
    tintDeep:
      "hover:bg-pl-tint-templates-deep active:bg-pl-tint-templates-deep",
    art: "/home/plum/cat-templates.svg",
    placement: {
      group: "15% 18.35% 15% 18.65%",
      bleed: "-1.43% -1.59% -1.43% -1.98%",
    },
  },
  {
    name: "Templates",
    slug: "templates",
    singular: "template",
    plural: "templates",
    tint: "bg-pl-tint-templates",
    tintDeep:
      "hover:bg-pl-tint-templates-deep active:bg-pl-tint-templates-deep",
    art: "/home/plum/cat-templates.svg",
    placement: {
      group: "15% 18.35% 15% 18.65%",
      bleed: "-1.43% -1.59% -1.43% -1.98%",
    },
  },
  {
    name: "Printables",
    slug: "printables",
    singular: "printable",
    plural: "printables",
    tint: "bg-pl-tint-printables",
    tintDeep:
      "hover:bg-pl-tint-printables-deep active:bg-pl-tint-printables-deep",
    art: "/home/plum/cat-printables.svg",
    placement: {
      group: "10.83% 15.58% 10.83% 16.08%",
      bleed: "-1.6% -1.83% -1.6% -2.44%",
    },
  },
  {
    name: "Creator assets",
    slug: "creator-assets",
    singular: "pack",
    plural: "packs",
    tint: "bg-pl-tint-assets",
    tintDeep: "hover:bg-pl-tint-assets-deep active:bg-pl-tint-assets-deep",
    art: "/home/plum/cat-assets.svg",
    placement: { group: "18% 13%", bleed: "-1.56% -1.35%" },
  },
  {
    name: "eBooks & guides",
    slug: "ebooks-guides",
    singular: "book",
    plural: "books",
    tint: "bg-pl-tint-ebooks",
    tintDeep: "hover:bg-pl-tint-ebooks-deep active:bg-pl-tint-ebooks-deep",
    art: "/home/plum/cat-ebooks.svg",
    placement: { group: "11.67% 18.33%", bleed: "-1.63% -1.97%" },
  },
];

/** The wide tiles use the deeper tint at rest: they carry photographs. */
const TILE_FILL: Record<string, string> = {
  "crochet-patterns": "bg-pl-tint-crochet-deep",
  "wedding-templates": "bg-pl-tint-templates-deep",
  templates: "bg-pl-tint-templates-deep",
  printables: "bg-pl-tint-printables-deep",
  "creator-assets": "bg-pl-tint-assets-deep",
  "ebooks-guides": "bg-pl-tint-ebooks-deep",
};

/**
 * The 128px illustration box, with the artwork placed exactly as drawn.
 *
 * The design's hover state grows the box to 140px and lifts it 8px; pressed
 * grows it to 134px and lifts it 3px. Those are the scale and translate below
 * (140/128, 134/128), applied to the box rather than the artwork so it scales
 * about its own centre, as the design's does.
 */
function Illustration({
  src,
  placement,
}: {
  src: string;
  placement: Placement;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative block size-32 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.09375] group-focus-visible:-translate-y-2 group-focus-visible:scale-[1.09375] group-active:-translate-y-[3px] group-active:scale-[1.046875] motion-reduce:transition-none",
      )}
    >
      <span className="absolute" style={{ inset: placement.group }}>
        <span className="absolute" style={{ inset: placement.bleed }}>
          <Image
            src={src}
            alt=""
            fill
            unoptimized
            className="max-w-none object-fill"
          />
        </span>
      </span>
    </span>
  );
}

/**
 * The category's own products, cut to crocheted coasters and spilling off the
 * corner of its tile: one large, one small behind it.
 */
function TilePhotos({
  photos,
  stacked,
  book,
}: {
  photos: { src: string; alt: string }[];
  /** Three tiles are too narrow for words beside photos: photos go below. */
  stacked: boolean;
  /** A book is shown as its whole cover, never cut to a circle. */
  book: boolean;
}) {
  const [front, back] = photos;
  if (!front) return null;
  if (book) {
    return (
      <span aria-hidden className="relative block h-[290px] w-full">
        <span className="absolute top-6 left-1/2 aspect-[4/5] w-[232px] -translate-x-1/2 rotate-[-4deg] overflow-hidden rounded-[14px] border-[6px] border-pl-surface bg-pl-surface shadow-[0_18px_36px_-16px_rgba(36,18,64,0.5)] transition-transform duration-500 group-hover:rotate-0 motion-reduce:transition-none">
          <Image src={front.src} alt="" fill sizes="232px" className="object-cover" />
        </span>
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={cn("relative block h-[290px] w-full", !stacked && "lg:static lg:h-auto lg:w-0")}
    >
      {back && (
        <span className={cn("absolute top-2 left-0 size-[180px] rounded-full bg-pl-surface p-2.5 pl-coaster transition-transform duration-500 group-hover:-rotate-6 motion-reduce:transition-none", !stacked && "lg:top-6 lg:right-7 lg:left-auto lg:size-[190px]")}>
          <span className="relative block size-full pl-coaster">
            <Image
              src={back.src}
              alt=""
              fill
              sizes="190px"
              className="object-cover"
            />
          </span>
        </span>
      )}
      <span className={cn("absolute -right-10 -bottom-16 size-[310px] bg-pl-surface p-3.5 pl-coaster transition-transform duration-500 group-hover:rotate-6 motion-reduce:transition-none", !stacked && "lg:-right-12 lg:-bottom-20 lg:size-[350px]")}>
        <span className="relative block size-full pl-coaster">
          <Image
            src={front.src}
            alt=""
            fill
            sizes="350px"
            className="object-cover"
          />
        </span>
      </span>
    </span>
  );
}

/**
 * One tile per category that is not hidden (`HIDDEN_CATEGORY_SLUGS` in
 * `lib/shop-categories.ts` — Templates, Printables and Creator assets are hidden
 * until they launch; Wedding templates and eBooks & guides appear with their
 * first product). A tile links to its category and
 * shows the real number of products in it; while the category has nothing listed
 * it links to the whole shop and says "Shop all", never a "Coming soon" label.
 * No count is ever invented.
 *
 * From 820px the tiles share the content width in equal columns with a 24px gap;
 * below that the row scrolls sideways with scroll-snap and a 12px gap.
 */
export function CategoryTiles({ categories }: { categories: ShopCategory[] }) {
  const countFor = (slug: string) =>
    categories.find((candidate) => candidate.slug === slug)?.productCount ?? 0;
  const photosFor = (slug: string) =>
    categories.find((candidate) => candidate.slug === slug)?.photos ?? [];
  const shown = TILES.filter((spec) =>
    isCategoryShown(spec.slug, countFor(spec.slug)),
  );

  // Five equal columns look unfinished with two categories live, so a short
  // list is drawn as wide tiles that fill the row.
  if (shown.length <= 3) {
    const stacked = shown.length === 3;
    return (
      <section
        aria-labelledby="home-categories"
        className="font-figtree mx-auto w-full max-w-[1280px] px-4 pt-16 pb-8 sm:px-8 lg:pt-24 lg:pb-10"
      >
        <h2
          id="home-categories"
          className="pl-display pl-h2 lg:!text-[44px] lg:!leading-[48px]"
        >
          Shop by category
        </h2>
        <ul className="mt-6 flex flex-col gap-4 md:flex-row md:gap-6">
          {shown.map((spec) => {
            const count = countFor(spec.slug);
            return (
              <li key={spec.slug} className="flex min-w-0 flex-1">
                <Link
                  href={count > 0 ? `/c/${spec.slug}` : "/shop"}
                  className={cn(
                    "pl-focus group relative flex w-full flex-col justify-between overflow-hidden rounded-[32px] transition-shadow duration-200 hover:shadow-[0_24px_40px_-20px_rgba(36,18,64,0.45)] motion-reduce:transition-none",
                    !stacked && "lg:min-h-[420px] lg:flex-row",
                    TILE_FILL[spec.slug] ?? spec.tint,
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 flex flex-col items-start p-6 pb-0 sm:p-8 sm:pb-0",
                      !stacked && "lg:max-w-[56%] lg:p-10",
                    )}
                  >
                    <span
                      className={cn(
                        "pl-display block text-[34px] leading-[36px] tracking-[-0.03em]",
                        !stacked && "sm:text-[44px] sm:leading-[45px]",
                      )}
                    >
                      {spec.name}
                    </span>
                    <span className="mt-2.5 block text-base leading-6 font-medium text-pl-text">
                      {count} {count === 1 ? spec.singular : spec.plural},
                      ready to download
                    </span>
                    <span className="mt-6 inline-flex h-12 items-center rounded-full bg-plum-900 px-6 text-[15px] font-bold text-pl-on-dark transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                      {count > 0 ? `See ${count === 1 ? "the" : "all"} ${count === 1 ? spec.singular : spec.plural}` : "See the shop"} →
                    </span>
                  </span>
                  <TilePhotos
                    photos={photosFor(spec.slug)}
                    stacked={stacked}
                    book={spec.slug === "ebooks-guides"}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="home-categories"
      className="font-figtree mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-8 lg:py-14"
    >
      <h2 id="home-categories" className="pl-display pl-h2">
        Shop by category
      </h2>

      {/* `scroll-px-*` repeats the padding as scroll-padding. Without it the
          first snap point is the tile's own edge, which scrolls the row past its
          padding on load and leaves the first tile flush against the screen. */}
      <ul className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 min-[820px]:mx-0 min-[820px]:grid min-[820px]:grid-cols-5 min-[820px]:gap-6 min-[820px]:overflow-visible min-[820px]:px-0 min-[820px]:pb-0">
        {shown.map((spec) => {
          const category = categories.find(
            (candidate) => candidate.slug === spec.slug,
          );
          const count = category?.productCount ?? 0;
          const live = count > 0;
          // A visible tile is always a way into the shop. While its own category
          // page has nothing listed it goes to the whole shop, and says so, rather
          // than being a dead tile with a "Coming soon" label.
          const href = live ? `/c/${spec.slug}` : "/shop";

          const body = (
            <>
              <span className="relative flex h-[140px] w-full items-center justify-center overflow-hidden">
                <Illustration src={spec.art} placement={spec.placement} />
              </span>
              <span className="relative flex flex-col gap-0.5 pl-2">
                <span className="text-base leading-[22px] font-bold tracking-[-0.005em] text-pl-text">
                  {spec.name}
                </span>
                {live ? (
                  /* The count gives way to "Shop →" on hover, focus and press. */
                  <span className="relative block h-[18px] text-[13px] leading-[18px] font-medium text-pl-muted">
                    <span className="transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0 group-active:opacity-0">
                      {count} {count === 1 ? spec.singular : spec.plural}
                    </span>
                    <span
                      aria-hidden
                      className="absolute inset-0 font-bold text-pl-text opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
                    >
                      Shop →
                    </span>
                  </span>
                ) : (
                  <span className="block h-[18px] text-[13px] leading-[18px] font-bold text-pl-text">
                    Shop all →
                  </span>
                )}
              </span>
            </>
          );

          return (
            <li
              key={spec.slug}
              className="w-[184px] shrink-0 snap-start min-[820px]:w-auto"
            >
              <Link
                href={href}
                className={cn(
                  "pl-focus group flex h-full flex-col gap-2 rounded-[20px] px-2 pt-2 pb-4 transition-[background-color,box-shadow] duration-200 hover:shadow-[0_14px_28px_-12px_rgba(36,18,64,0.32)] active:shadow-[0_6px_14px_-12px_rgba(36,18,64,0.18)] motion-reduce:transition-none",
                  spec.tint,
                  spec.tintDeep,
                )}
              >
                {body}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
