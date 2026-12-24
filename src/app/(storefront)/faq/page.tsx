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
    a: "A digital product: a file you download. Nothing physical is made, packed or posted, and no delivery address is ever collected. Each product page states the file format and size before you buy.",
  },
  {
    q: "How long will my order take?",
    a: "Delivery is immediate. As soon as your payment is confirmed the file appears under My Downloads in your account, and a confirmation email is sent to the address on the order.",
  },
  {
    q: "Where do I find what I have bought?",
    a: "Sign in and go to My Downloads. Everything you have ever bought is listed there, and you can download it again whenever you need to — a purchase is not a one-time link.",
  },
  {
    q: "My download link stopped working.",
    a: "That is expected. Links are generated fresh each time you click and expire after a few minutes, so a link cannot be usefully forwarded or shared. Go back to My Downloads and click again for a new one.",
  },
  {
    q: "Who takes the payment?",
    a: "Paddle, which acts as the merchant of record for your purchase. It handles the card details, calculates and remits any sales tax or VAT due in your country, and appears on your statement. We never see or store your card number.",
  },
  {
    q: "Why is the total higher than the listed price?",
    a: "Listed prices exclude sales tax. Paddle adds whatever tax applies where you are at its checkout, so the amount shown there is the amount you pay.",
  },
  {
    q: "Can I get a refund?",
    a: "Because files are delivered immediately and cannot be returned, digital purchases are not automatically refundable. We will refund a file that is faulty, will not open, or is materially different from its description — see the refund policy for the full position, and get in touch either way.",
  },
  {
    q: "What am I allowed to do with a file I have bought?",
    a: "You are buying a licence to use it, not the work itself. You may download it, keep it on your own devices and print it for your own use. You may not resell, redistribute, share or republish it. A wedding template is for one wedding.",
  },
  {
    q: "Can I sell what I make from a pattern?",
    a: PATTERN_LICENCE,
  },
  {
    q: "How do I use a discount code?",
    a: "Enter it in the coupon box in your cart or at checkout and press Apply. Codes are checked against their expiry, usage limit and minimum spend, and only one can be applied per order.",
  },
  {
    q: "Do I need an account?",
    a: "Yes. A download has to be authorised against someone, so purchases are tied to an account rather than to a link that anyone holding it could use.",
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
        lead="Ordering, downloads, payment and refunds."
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
