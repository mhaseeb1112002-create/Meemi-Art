import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

import type { HomeReview } from "@/lib/queries/reviews";

/**
 * What buyers wrote, newest first. Only real, approved reviews, and nothing at
 * all until there are three: a lone quote reads as a gap, not as proof.
 */
export function MakerReviews({ reviews }: { reviews: HomeReview[] }) {
  if (reviews.length < 3) return null;

  return (
    <section
      aria-labelledby="home-reviews"
      className="font-figtree mx-auto w-full max-w-[1280px] px-4 pt-6 pb-14 sm:px-8 lg:pb-20"
    >
      <h2 id="home-reviews" className="pl-display pl-h2 lg:!text-[44px] lg:!leading-[48px]">
        What makers say
      </h2>
      <ul className="mt-7 grid gap-4 md:grid-cols-3 md:gap-6">
        {reviews.map((review) => (
          <li
            key={review.id}
            className="flex flex-col rounded-[28px] border border-pl-line bg-pl-surface p-6 lg:p-7"
          >
            <span className="flex gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((step) => (
                <Star
                  key={step}
                  aria-hidden
                  className={
                    step <= review.rating
                      ? "size-5 fill-plum-500 text-plum-500"
                      : "size-5 fill-transparent text-pl-line-strong"
                  }
                />
              ))}
            </span>
            <p className="mt-4 text-lg leading-6 font-bold text-pl-text">{review.title}</p>
            <p className="mt-1.5 line-clamp-4 text-base leading-[26px] text-pl-muted">{review.body}</p>
            <div className="mt-auto flex items-center gap-3 pt-6">
              <span className="relative size-14 shrink-0 pl-coaster bg-pl-tint-crochet">
                {review.imageUrl && (
                  <Image src={review.imageUrl} alt="" fill sizes="56px" className="object-cover" />
                )}
              </span>
              <span className="min-w-0 text-sm leading-5">
                <span className="block font-bold text-pl-text">{review.author}</span>
                <Link
                  href={`/products/${review.productSlug}`}
                  className="pl-focus rounded-sm text-pl-muted underline-offset-4 hover:underline"
                >
                  {review.productName}
                </Link>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
