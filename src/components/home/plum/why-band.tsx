import Image from "next/image";

import { PlumButtonLink } from "@/components/ui/plum-button";
import { ScallopTrim } from "@/components/ui/scallop-trim";

/**
 * Why the shop exists, edge to edge: the feed on a phone unwinds into a thread
 * and becomes something made. The drawing uses objects only; Meemi is reserved
 * for the hero and the other places the design names.
 */
export function WhyBand() {
  return (
    <section
      aria-labelledby="home-why"
      className="font-figtree relative z-10 bg-pl-inverse pl-stitches"
    >
      <ScallopTrim side="top" className="bg-pl-inverse" />
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-8 px-4 pt-14 pb-6 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-10 lg:py-14">
        <div>
          <h2
            id="home-why"
            className="pl-display text-[52px] leading-[52px] tracking-[-0.04em] !text-pl-on-dark sm:text-[84px] sm:leading-[82px]"
          >
            Scroll less.
            <br />
            Make more.
          </h2>
          <p className="mt-6 max-w-[460px] text-[17px] leading-7 text-plum-200 sm:text-xl sm:leading-8">
            We take in more than ever and make less than ever. Meemi Art is here
            to change that, one small project at a time.
          </p>
          <PlumButtonLink
            href="/about"
            style="secondary"
            size="lg"
            className="mt-8"
          >
            Why we do this
          </PlumButtonLink>
        </div>
        <Image
          src="/home/plum/scroll-to-make.svg"
          alt=""
          width={720}
          height={477}
          unoptimized
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
