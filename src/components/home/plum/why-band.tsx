import Image from "next/image";

import { PlumButtonLink } from "@/components/ui/plum-button";

/**
 * Why the shop exists, in one band: the feed on a phone unwinds into a thread
 * and becomes something made. The drawing uses objects only; Meemi is reserved
 * for the hero and the other places the design names.
 */
export function WhyBand() {
  return (
    <section
      aria-labelledby="home-why"
      className="font-figtree mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-8 lg:py-8"
    >
      <div className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-pl-inverse px-6 pt-9 sm:px-10 lg:grid-cols-[1fr_1.2fr] lg:gap-6 lg:py-0 lg:pr-0 lg:pl-14">
        <div className="lg:py-14">
          <h2
            id="home-why"
            className="pl-display text-[42px] leading-[44px] tracking-[-0.035em] !text-pl-on-dark sm:text-[60px] sm:leading-[60px]"
          >
            Scroll less.
            <br />
            Make more.
          </h2>
          <p className="mt-5 max-w-[440px] text-base leading-[26px] text-plum-200 sm:text-lg sm:leading-7">
            We take in more than ever and make less than ever. Meemi Art is here to change that,
            one small project at a time.
          </p>
          <PlumButtonLink href="/about" style="secondary" size="lg" className="mt-7">
            Why we do this
          </PlumButtonLink>
        </div>
        <Image
          src="/home/plum/scroll-to-make.svg"
          alt=""
          width={640}
          height={440}
          unoptimized
          className="-mx-6 h-auto w-[calc(100%+48px)] max-w-none sm:mx-0 sm:w-full"
        />
      </div>
    </section>
  );
}
