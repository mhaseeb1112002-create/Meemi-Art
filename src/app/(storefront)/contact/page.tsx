import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, FileText, HelpCircle, Mail, RotateCcw } from "lucide-react";

import { PlumColumn, PlumGround, PlumHero } from "@/components/content/plum";
import { plumButtonClass } from "@/components/ui/plum-button";
import { siteConfig } from "@/lib/config";

// The supplied copy, with the reply time the owner gave on 3 December 2026 in
// place of the placeholder that was in the original.
const CONTACT_TITLE = "Contact Meemi Art | Pattern Questions and Orders";

export const metadata: Metadata = {
  // `absolute`: the title already ends in the brand.
  title: { absolute: CONTACT_TITLE },
  description: `Questions about a pattern or an order? Write to ${siteConfig.email}. We reply within 2 working days.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    siteName: siteConfig.name,
    title: CONTACT_TITLE,
    description: `Get in touch with ${siteConfig.name}.`,
    url: `${siteConfig.url}/contact`,
    images: [siteConfig.ogImage],
  },
};

/**
 * Contact.
 *
 * One mailbox, stated plainly, because one mailbox is what the business has —
 * see lib/email/config.ts. No phone number, no postal address and no support
 * hours are published here: none of them exist in this project, and a contact
 * page that invents them is worse than one that does not.
 *
 * The shortcuts point at pages that answer the questions this shop actually
 * generates. They previously pointed at order tracking, shipping and a size
 * guide — none of which apply to a file you download.
 */
const SHORTCUTS = [
  {
    href: "/account/downloads",
    title: "Find your downloads",
    description: "Everything you have bought, ready to download again.",
    Icon: Download,
    tint: "bg-pl-tint-crochet",
  },
  {
    href: "/refunds",
    title: "Refunds & cancellations",
    description: "How refunds work for digital products.",
    Icon: RotateCcw,
    tint: "bg-pl-tint-templates",
  },
  {
    href: "/terms",
    title: "Terms & licence",
    description: "What you may do with a file you have bought.",
    Icon: FileText,
    tint: "bg-pl-tint-printables",
  },
  {
    href: "/faq",
    title: "Read the FAQ",
    description: "Ordering, downloading, formats and payment.",
    Icon: HelpCircle,
    tint: "bg-pl-tint-assets",
  },
] as const;

export default function ContactPage() {
  return (
    <PlumGround>
      <PlumHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Help"
        title="Get in touch"
        lead="Questions about an order, a download that will not open, or a refund. One person reads this mailbox and answers everything personally."
      />

      <PlumColumn className="grid gap-6 py-10 [&>*]:min-w-0 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-14">
        <section className="flex flex-col items-start rounded-[28px] bg-plum-900 p-7 sm:p-10">
          <span className="flex size-14 items-center justify-center rounded-[16px] bg-plum-800 text-plum-200">
            <Mail className="size-6" aria-hidden />
          </span>
          <h2 className="pl-eyebrow mt-7 !text-plum-200">Email us</h2>
          <a
            href={`mailto:${siteConfig.email}`}
            className="pl-focus pl-display mt-2 rounded-sm text-[26px] leading-[32px] tracking-[-0.02em] break-all !text-pl-on-dark underline-offset-[6px] hover:underline sm:text-[36px] sm:leading-[42px]"
          >
            {siteConfig.email}
          </a>
          <p className="mt-4 max-w-[440px] text-base leading-[26px] text-plum-200">
            We reply within 2 working days. Include your order number if you have one. It is on
            your confirmation email, and it makes everything faster.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className={plumButtonClass({ style: "secondary", size: "lg", className: "mt-8" })}
          >
            Write to us
          </a>

          <div className="mt-10 w-full border-t border-plum-800 pt-6">
            <h2 className="text-base leading-[22px] font-bold text-pl-on-dark">
              A problem with a file?
            </h2>
            <p className="mt-1.5 text-[15px] leading-6 text-plum-200">
              Tell us the product and what you are opening it with. We would rather send you a
              working file than process a refund, and we will offer that first. See the{" "}
              <Link
                href="/refunds"
                className="font-bold text-pl-on-dark underline underline-offset-4"
              >
                refund policy
              </Link>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="faster">
          <h2 id="faster" className="pl-display pl-h2">
            Answers, faster
          </h2>
          <ul className="mt-5 grid gap-4">
            {SHORTCUTS.map(({ href, title, description, Icon, tint }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="pl-focus group flex items-center gap-4 rounded-[20px] border border-pl-line bg-pl-surface p-5 transition-[border-color,box-shadow] duration-200 hover:border-plum-300 hover:shadow-pl-md"
                >
                  <span
                    className={`flex size-14 shrink-0 items-center justify-center rounded-[16px] text-plum-900 ${tint}`}
                  >
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="pl-strong block">{title}</span>
                    <span className="mt-0.5 block text-sm leading-[22px] text-pl-muted">
                      {description}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 text-plum-500 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </PlumColumn>
    </PlumGround>
  );
}
