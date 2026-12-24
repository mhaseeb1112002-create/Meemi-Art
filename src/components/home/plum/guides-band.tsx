import Image from "next/image";
import Link from "next/link";

import { plumButtonClass } from "@/components/ui/plum-button";

/**
 * The free guides, as covers you can pick from. The design's band offers "a free
 * Mini Heart Keychain" behind an email form; there is no free pattern and no
 * email capture here, so the free thing on show is the one the shop really has:
 * its references, each linked directly.
 */
const GUIDES = [
  {
    title: "Beginner’s guide",
    href: "/resources/beginner-guide",
    cover: "beginner-guide",
  },
  {
    title: "Abbreviations",
    href: "/resources/abbreviations",
    cover: "abbreviations",
  },
  { title: "Hook sizes", href: "/resources/hook-sizes", cover: "hook-sizes" },
  {
    title: "Yarn weights",
    href: "/resources/yarn-weights",
    cover: "yarn-weights",
  },
] as const;

export function GuidesBand() {
  return (
    <section
      aria-labelledby="home-guides"
      className="font-figtree mx-auto w-full max-w-[1280px] px-4 pt-6 pb-24 sm:px-8 lg:pb-32"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h2
            id="home-guides"
            className="pl-display pl-h2 lg:!text-[44px] lg:!leading-[48px]"
          >
            Start with a free guide
          </h2>
          <p className="mt-2 text-base leading-[26px] text-pl-muted lg:text-lg">
            Free to read, no account needed.
          </p>
        </div>
        <Link
          href="/learn"
          className={plumButtonClass({ style: "secondary", size: "md" })}
        >
          Browse all guides
        </Link>
      </div>

      <ul className="mt-7 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {GUIDES.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="pl-focus group block rounded-[24px]"
            >
              <span className="relative block aspect-square overflow-hidden rounded-[24px]">
                <Image
                  src={`/learn/guides/${guide.cover}.svg`}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              </span>
              <span className="mt-3 block text-base leading-6 font-bold text-pl-text underline-offset-4 group-hover:underline sm:text-lg">
                {guide.title} <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
