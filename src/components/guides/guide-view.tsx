import Image from "next/image";
import type { ReactNode } from "react";

import { ContentBlocks, InlineText } from "@/components/content/content-blocks";
import { headingId, type Block, type Inline } from "@/lib/content/blocks";
import { guideSections, openingTable, questions, splitAtSteps, type GuideSection } from "@/lib/content/guide-sections";
import {
  FIRST_FIVE,
  GLANCE_HEADING,
  MISTAKES_HEADING,
  MISTAKE_PICTURES,
  stitchGuide,
  type StitchGuide,
} from "@/lib/content/stitch-guides";
import { FAQ_HEADING } from "@/lib/seo/article-faq";
import { cn } from "@/lib/utils";

import { FinishBand } from "./finish-band";
import styles from "./guides.module.css";
import { Checklist, StitchCounter } from "./practice";
import { SectionNav } from "./section-nav";
import { StepPlayer, type PlayerStep } from "./step-player";
import { StitchHeights } from "./stitch-heights";

/** "**Over.** Wrap the yarn" becomes a title and its text. */
function titleAndText(item: Inline[]): { title: string; text: Inline[] } {
  const [first, ...rest] = item;
  if (first !== undefined && typeof first !== "string" && first.strong) {
    return { title: first.text.replace(/[.:]\s*$/, ""), text: rest };
  }
  return { title: "", text: item };
}

/** Joins the clip and labels of the guide to the words of the article. */
function playerSteps(guide: StitchGuide, items: Inline[][]): PlayerStep[] | null {
  if (!guide.moves || guide.moves.steps.length !== items.length) return null;
  return items.map((item, index) => {
    const { title, text } = titleAndText(item);
    return { ...guide.moves!.steps[index], title, text: <InlineText nodes={text} /> };
  });
}

function Section({ section, children, wide }: { section: GuideSection; children: ReactNode; wide?: boolean }) {
  return (
    <section aria-labelledby={section.id} className={cn(styles.section, !wide && styles.columns)}>
      <h2 id={section.id} className="pl-display pl-h2">
        {section.heading}
      </h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function Glance({ section, rows }: { section: GuideSection; rows: string[][] }) {
  return (
    <section aria-labelledby={section.id} className={styles.glance}>
      <h2 id={section.id} className="sr-only">
        {section.heading}
      </h2>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Mistakes({ section, rows, after }: { section: GuideSection; rows: string[][]; after: Block[] }) {
  // All or none: a row of cards where only some have a picture looks unfinished.
  const pictures = rows.every(([see]) => MISTAKE_PICTURES[see]);
  return (
    <Section section={section} wide>
      <ul className={styles.mistakes}>
        {rows.map(([see, why, fix]) => (
          <li key={see}>
            {pictures && (
              <span className={styles.mistakePicture}>
                <Image src={MISTAKE_PICTURES[see]} alt="" fill sizes="(min-width: 1024px) 22rem, 90vw" />
              </span>
            )}
            <span className={styles.mistakeText}>
              <h3 className="pl-h3">{see}</h3>
              <span className={styles.why}>{why}</span>
              <span className={styles.fix}>{fix}</span>
            </span>
          </li>
        ))}
      </ul>
      {after.length > 0 && (
        <div className={cn(styles.stack, "mt-5 max-w-[760px]")}>
          <ContentBlocks blocks={after} />
        </div>
      )}
    </Section>
  );
}

function Practice({ guide, section }: { guide: StitchGuide; section: GuideSection }) {
  const split = splitAtSteps(section.blocks);
  if (!split || !guide.practice) return null;
  // The pattern lines belong with the steps; pictures and tips read better at full width.
  const beside = split.after.filter((block) => block.type !== "image");
  const below = split.after.filter((block) => block.type === "image");
  return (
    <Section section={section} wide>
      <div className={styles.practice}>
        <div className={styles.stack}>
          <ContentBlocks blocks={split.before} />
          <Checklist slug={guide.slug} steps={split.steps.map((item, index) => <InlineText key={index} nodes={item} />)} />
          <ContentBlocks blocks={beside} />
        </div>
        <div className={styles.practiceSide}>
          <StitchCounter target={guide.practice.count} />
          {below.length > 0 && <ContentBlocks blocks={below} />}
        </div>
      </div>
    </Section>
  );
}

function Questions({ section, items }: { section: GuideSection; items: { question: string; answer: Block[] }[] }) {
  return (
    <Section section={section}>
      <div className={styles.questions}>
        {items.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary className="pl-focus">
              <h3 className="pl-h3" id={headingId(item.question)}>
                {item.question}
              </h3>
            </summary>
            <div className={styles.answer}>
              <ContentBlocks blocks={item.answer} />
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}

/**
 * A stitch guide, laid out for someone holding a hook.
 *
 * The article's own words are the only source. This decides how each section
 * looks: the numbered moves become a step player, the practice list becomes a
 * checklist with a stitch counter, the mistakes table becomes cards and the
 * questions fold away. A section it does not recognise is shown exactly as any
 * other article would show it, so nothing an editor writes can disappear.
 */
export function GuideView({
  guide,
  body,
  head,
  published,
}: {
  guide: StitchGuide;
  body: Block[];
  /** Breadcrumbs, title, byline and introduction. */
  head: ReactNode;
  /** Slugs that are live, so nothing links to a draft. */
  published: readonly string[];
}) {
  const { intro, sections } = guideSections(body);

  const movesSection = guide.moves && sections.find((section) => section.heading === guide.moves!.heading);
  const split = movesSection ? splitAtSteps(movesSection.blocks) : null;
  const steps = split ? playerSteps(guide, split.steps) : null;
  const rest = steps ? sections.filter((section) => section !== movesSection) : sections;

  const glance = rest.find((section) => section.heading === GLANCE_HEADING);
  const opening = glance ? openingTable(glance.blocks, 2) : null;
  const glanceTable = opening && opening.after.length === 0 ? opening.table : null;
  const main = glanceTable ? rest.filter((section) => section !== glance) : rest;

  const order = FIRST_FIVE.filter((slug) => published.includes(slug));
  const nextSlug = order[order.findIndex((slug) => slug === guide.slug) + 1];
  const next =
    order.some((slug) => slug === guide.slug) && nextSlug
      ? { href: `/blog/${nextSlug}`, name: stitchGuide(nextSlug)?.name ?? "" }
      : null;

  const introduction = (
    <>
      {head}
      {intro.length > 0 && (
        <div className={styles.intro}>
          <ContentBlocks blocks={intro} />
        </div>
      )}
    </>
  );

  return (
    <div className={styles.guide}>
      {steps && split && movesSection && guide.moves ? (
        <StepPlayer
          heading={movesSection.heading}
          headingId={movesSection.id}
          steps={steps}
          clip={guide.moves.clip}
          poster={guide.moves.poster}
          alt={guide.moves.alt}
          head={introduction}
        >
          {/* The step pictures of the article are what the player shows. */}
          <div className={styles.movesNotes}>
            <ContentBlocks blocks={[...split.before, ...split.after].filter((block) => block.type !== "image")} />
          </div>
        </StepPlayer>
      ) : (
        <div className={styles.plainHead}>
          <div>{introduction}</div>
          <div className={styles.plainPicture}>
            <Image src={guide.picture} alt="" width={1200} height={800} priority sizes="(min-width: 1024px) 42rem, 100vw" />
          </div>
        </div>
      )}

      {glance && glanceTable && <Glance section={glance} rows={glanceTable.rows} />}

      {main.length > 2 && <SectionNav items={main.map(({ id, heading }) => ({ id, heading }))} />}

      {main.map((section) => {
        if (section.heading === MISTAKES_HEADING) {
          const opens = openingTable(section.blocks, 3);
          if (opens) return <Mistakes key={section.id} section={section} rows={opens.table.rows} after={opens.after} />;
        }
        if (section.heading === FAQ_HEADING) {
          const items = questions(section.blocks);
          if (items) return <Questions key={section.id} section={section} items={items} />;
        }
        if (section.heading === guide.practice?.heading && splitAtSteps(section.blocks)) {
          return <Practice key={section.id} guide={guide} section={section} />;
        }
        if (section.heading === guide.heights?.heading) {
          return (
            <Section key={section.id} section={section} wide>
              <div className={styles.stack}>
                <StitchHeights current={guide.heights.current} />
                <ContentBlocks blocks={section.blocks} />
              </div>
            </Section>
          );
        }
        return (
          <Section key={section.id} section={section}>
            <div className={styles.stack}>
              <ContentBlocks blocks={section.blocks} />
            </div>
          </Section>
        );
      })}

      <FinishBand slug={guide.slug} next={next} />
    </div>
  );
}
