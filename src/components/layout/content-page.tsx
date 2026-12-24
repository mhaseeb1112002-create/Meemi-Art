import { Children, isValidElement, type ReactNode } from "react";

import { PlumColumn, PlumGround, PlumHero, PlumToc } from "@/components/content/plum";
import type { Crumb } from "@/components/brand/breadcrumbs";

const idFor = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Shared shell for policy pages: the Plum page head, an "On this page" list
 * built from the sections themselves, and one readable column on a white sheet.
 */
export function ContentPage({
  title,
  intro,
  eyebrow = "Good to know",
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  crumbs: Crumb[];
  children: ReactNode;
}) {
  const sections = Children.toArray(children).flatMap((child) =>
    isValidElement<{ title?: string }>(child) && child.type === ContentSection && child.props.title
      ? [child.props.title]
      : [],
  );

  return (
    <PlumGround>
      <PlumHero crumbs={crumbs} eyebrow={eyebrow} title={title} lead={intro} />

      <PlumColumn className="grid gap-8 py-10 [&>*]:min-w-0 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-12 lg:py-14">
        <PlumToc
          label="On this page"
          items={sections.map((section) => ({
            key: section,
            href: `#${idFor(section)}`,
            text: section,
          }))}
        />
        <div className="max-w-[800px] space-y-10 rounded-[20px] border border-pl-line bg-pl-surface p-6 shadow-pl-sm sm:p-10">
          {children}
        </div>
      </PlumColumn>
    </PlumGround>
  );
}

export function ContentSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={idFor(title)} className="scroll-mt-28">
      <h2 className="pl-h3">{title}</h2>
      <div className="mt-2.5 space-y-3 text-base leading-[27px] text-pl-muted [&_a]:font-bold [&_a]:text-plum-500 [&_strong]:text-pl-text">
        {children}
      </div>
    </section>
  );
}
