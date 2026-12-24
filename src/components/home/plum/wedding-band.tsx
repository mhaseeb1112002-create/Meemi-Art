import Image from "next/image";

import { PlumButtonLink } from "@/components/ui/plum-button";
import { ScallopTrim } from "@/components/ui/scallop-trim";
import type { ProductCardData } from "@/lib/queries/products";
import { cn } from "@/lib/utils";

/**
 * Homepage band for the wedding website templates: a few words beside the real
 * covers, fanned like cards. Everything shown is a published product, and the
 * band renders nothing when there are fewer than two to show.
 */
const FAN = [
  "z-10 -rotate-6 translate-y-4",
  "z-20 -ml-[14%]",
  "z-10 -ml-[14%] rotate-6 translate-y-4",
] as const;

export function WeddingBand({ products }: { products: ProductCardData[] }) {
  const covers = products.filter((product) => product.imageUrl).slice(0, 3);
  if (covers.length < 2) return null;

  return (
    <section
      aria-labelledby="home-wedding"
      className="font-figtree relative bg-pl-tint-templates-deep"
    >
      <ScallopTrim className="bg-pl-tint-templates-deep" />
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-4 pt-14 pb-20 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10 lg:py-24">
        <div>
          <p className="pl-eyebrow !text-[#7a4b00]">Wedding templates</p>
          <h2
            id="home-wedding"
            className="pl-display mt-3 text-[38px] leading-[40px] tracking-[-0.035em] sm:text-[60px] sm:leading-[60px]"
          >
            A wedding website your guests will remember
          </h2>
          <p className="mt-4 max-w-[430px] text-base leading-[26px] text-pl-text sm:text-lg sm:leading-7">
            Painted doors and shutters open to your invitation, schedule and
            RSVP. Add your own words and photos in Canva, then send one link. A
            free Canva account works.
          </p>
          <PlumButtonLink
            href="/c/wedding-templates"
            size="lg"
            className="mt-8"
          >
            See the templates
          </PlumButtonLink>
        </div>

        <div className="flex items-center justify-center px-2">
          {covers.map((product, index) => (
            <span
              key={product.id}
              className={cn(
                "relative block aspect-[4/5] w-[42%] overflow-hidden rounded-[20px] border-4 border-pl-surface bg-pl-surface shadow-[0_24px_40px_-18px_rgba(36,17,63,0.5)]",
                FAN[index],
              )}
            >
              <Image
                src={product.imageUrl!}
                alt={product.imageAlt}
                fill
                sizes="(min-width: 1024px) 270px, 40vw"
                className="object-cover"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
