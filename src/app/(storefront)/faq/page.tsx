import type { Metadata } from "next";

import { PlumColumn, PlumGround, PlumHero } from "@/components/content/plum";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { PlumButtonLink } from "@/components/ui/plum-button";
import { PATTERN_LICENCE } from "@/lib/licence";
import { siteConfig } from "@/lib/config";
import { safeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Answers about ordering, downloads, payment and refunds at ${siteConfig.name}.`,
  alternates: { canonical: "/faq" },
  openGraph: {
    siteName: siteConfig.name,
    title: `FAQ | ${siteConfig.name}`,
    description: `Common questions about buying digital products from ${siteConfig.name}.`,
    url: `${siteConfig.url}/faq`,
    images: [siteConfig.ogImage],
  },
};

/**
 * Every answer here describes something the application actually does.
 *
 * The previous set answered a physical shop — shipping timings, free-shipping
 * thresholds, international delivery, washing instructions, returning an
 * unused item within 30 days. None of that is true of a downloadable file, and
 * the returns answer directly contradicted the product pages.
 */
const FAQS = [
  {
    q: "What exactly am I buying?",
    a: "A file you download. Nothing comes in the post, so we never ask for your address. Every product page tells you the file type and size before you buy.",
  },
  {
    q: "When do I get my file?",
    a: "Right after you pay. You can download it from the thank-you page or from My Downloads in your account. We also email you a receipt.",
  },
  {
    q: "Where are my files?",
    a: "Log in and open My Downloads. Everything you have bought is there, and you can download it again any time.",
  },
  {
    q: "My download link stopped working. What do I do?",
    a: "Open My Downloads and press Download again. Each link works for a few minutes to keep your files safe, so you just need a new one.",
  },
  {
    q: "Is it safe to pay here?",
    a: "Yes. Paddle, a payment company, takes your payment and handles any tax. We never see your card number. You will see Paddle's name on your bank statement.",
  },
  {
    q: "Why is the total higher than the price?",
    a: "Some countries add sales tax or VAT. Paddle works it out for where you live and shows you the full amount before you pay.",
  },
  {
    q: "Can I get a refund?",
    a: "Yes, if the file is faulty, will not open, or is not what we described. Tell us within 14 days. We usually can't refund a file because you changed your mind, since it can't be sent back. If something is wrong, write to us and we will try to fix it.",
  },
  {
    q: "How can I use my file?",
    a: "Keep it on your devices and print it for yourself. Please don't share, sell or post the file. One wedding template is for one wedding.",
  },
  {
    q: "Can I sell what I make from a pattern?",
    a: PATTERN_LICENCE,
  },
  {
    q: "How do I use a coupon code?",
    a: "In your cart or at checkout, open \"Have a coupon code?\", type the code and press Apply. You can use one code per order. If it doesn't work, it may have ended or need a bigger order.",
  },
  {
    q: "Do I need an account?",
    a: "Yes. It's free, and it keeps your files in one place so you can download them again.",
  },
] as const;

export default function FaqPage() {
  /**
   * FAQPage structured data, describing the questions and answers that are
   * visible on this page and nowhere else — same wording, same order, no extra
   * entries. Google restricted FAQ rich results to a narrow set of sites in
   * 2023, so this is not here to win a snippet; it is here because the page is
   * genuinely a question-and-answer document and saying so plainly is what the
   * vocabulary is for.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteConfig.url}/faq#faq`,
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <PlumGround>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />

      <PlumHero
        crumbs={[{ label: "FAQ" }]}
        eyebrow="Help"
        title="Questions, answered"
        lead="Quick answers about files, payment and refunds."
      />

      <PlumColumn className="grid gap-8 py-10 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-12 lg:py-14">
        {/*
          `hiddenUntilFound` renders every answer into the HTML and hides the
          closed ones with `hidden="until-found"` rather than unmounting them.
          Three things follow: the browser's own find-in-page can locate an
          answer and open the panel around it, a reader with JavaScript off
          still gets the text, and anything reading the page for its content
          sees all ten answers instead of only the ten questions.
        */}
        <Accordion hiddenUntilFound defaultValue={[FAQS[0].q]} className="gap-3">
          {FAQS.map((faq) => (
            <AccordionItem
              key={faq.q}
              value={faq.q}
              className="rounded-[16px] border border-pl-line bg-pl-surface px-5 transition-colors not-last:border-b hover:border-plum-300 sm:px-6"
            >
              <AccordionTrigger className="font-figtree items-center gap-4 py-5 text-[17px] leading-6 font-bold tracking-[-0.005em] hover:no-underline [&_[data-slot=accordion-trigger-icon]]:size-5 [&_[data-slot=accordion-trigger-icon]]:text-plum-500">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5">
                <p className="max-w-[68ch] text-base leading-[27px] text-pl-muted">{faq.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <aside className="rounded-[20px] bg-pl-tint-crochet p-6 lg:sticky lg:top-28">
          <h2 className="pl-h3">Still stuck?</h2>
          <p className="mt-2 text-[15px] leading-6 text-pl-muted">
            Write to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-bold text-pl-text underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            . We reply within 2 working days.
          </p>
          <PlumButtonLink href="/contact" className="mt-5 w-full">
            Contact us
          </PlumButtonLink>
          <PlumButtonLink
            href="/account/downloads"
            style="secondary"
            className="mt-3 w-full"
          >
            Find my downloads
          </PlumButtonLink>
        </aside>
      </PlumColumn>
    </PlumGround>
  );
}
