"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { duration, ease, fadeUp, staggerContainer } from "@/lib/motion";

/**
 * The moment an order lands — Plum Studio "Order success" (28:2946).
 *
 * A centred panel: Meemi (or a plum tick while payment is still being confirmed),
 * a large Bricolage heading, the files, then the ways onward. It is a beat of acknowledgement, not
 * a celebration — no confetti, no bounce, nothing that has to finish before the
 * shopper can read their order number.
 *
 * As in the design, each file has its own download button here, so nobody has
 * to go and find another page to get what they just paid for.
 *
 * The panel is a client component only because of this animation; the order
 * data it displays is still rendered on the server and passed through.
 */
export function OrderConfirmed({
  heading,
  children,
  actions,
  celebrate = false,
}: {
  heading: ReactNode;
  children: ReactNode;
  actions: ReactNode;
  /** Payment is confirmed: Meemi on her doily takes the place of the tick. */
  celebrate?: boolean;
}) {
  return (
    <motion.div
      data-reveal
      variants={staggerContainer(0.09, 0.12)}
      initial="hidden"
      animate="visible"
      className="font-figtree mb-10 rounded-[24px] bg-pl-subtle px-6 py-10 text-center sm:px-10"
    >
      <motion.span
        aria-hidden
        data-reveal
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: duration.slow, ease: ease.enter }}
        className={
          celebrate
            ? "relative mx-auto block size-[200px] sm:size-[240px]"
            : "mx-auto flex size-16 items-center justify-center rounded-full bg-plum-500 text-pl-on-dark"
        }
      >
        {celebrate ? (
          <>
            <Image src="/home/plum/doily.svg" alt="" fill unoptimized />
            <Image
              src="/home/plum/meemi-celebrate.svg"
              alt=""
              fill
              unoptimized
              className="object-contain p-[14%]"
            />
          </>
        ) : (
          <Check className="size-8" strokeWidth={3} />
        )}
      </motion.span>

      <motion.h1
        data-reveal
        variants={fadeUp}
        className="pl-display mx-auto mt-5 max-w-[16ch] text-[34px] leading-[38px] tracking-[-0.03em] text-balance sm:max-w-none sm:text-[44px] sm:leading-[48px]"
      >
        {heading}
      </motion.h1>

      <motion.div
        data-reveal
        variants={fadeUp}
        className="mx-auto mt-3 max-w-xl text-base leading-[26px] text-pl-muted [&_span]:font-bold [&_span]:text-pl-text"
      >
        {children}
      </motion.div>

      <motion.div
        data-reveal
        variants={fadeUp}
        className="mt-7"
      >
        {actions}
      </motion.div>
    </motion.div>
  );
}
