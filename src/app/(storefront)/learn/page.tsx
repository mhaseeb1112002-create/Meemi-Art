import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Breadcrumbs } from "@/components/brand/breadcrumbs";
import { PlumColumn, PlumGround, PlumSectionHead } from "@/components/content/plum";
import styles from "@/components/guides/guides.module.css";
import { LearnPath } from "@/components/guides/learn-path";
import { LearnSearch, type SearchEntry } from "@/components/guides/learn-search";
import { StitchGrid } from "@/components/guides/stitch-grid";
import { plumButtonClass } from "@/components/ui/plum-button";
import { liveGuides } from "@/lib/content/crochet-top-guides";
import { RESOURCES, resourcePath } from "@/lib/content/resources";
import { learnMetadata } from "@/lib/content/seo";
import { FIRST_FIVE, PROBLEMS, STITCH_GUIDES, stitchGuide } from "@/lib/content/stitch-guides";
import { getPublishedArticleSlugs, recentArticles } from "@/lib/queries/articles";
import { recentTutorials } from "@/lib/queries/tutorials";
import { ArticleCardLink } from "@/components/content/article-card";
import { TutorialCardLink } from "@/components/content/tutorial-card";

export const metadata = learnMetadata({
  title: "Learn crochet — guides and references",
  description:
    "Free crochet guides for beginners: abbreviations, hook sizes, yarn weights and your first stitches. No account needed.",
  path: "/learn",
});

/**
 * The way into everything written rather than sold.
 *
 * Someone arrives here for one of three reasons: they are new, something went
 * wrong, or they need one stitch. So the page offers a first path, pictures of
 * common problems and a wall of stitches, with a search across all of it.
 *
 * Every card links to a page that is live. The stitch guides are listed in
 * `lib/content/stitch-guides.ts` and appear by themselves when their article is
 * published; a group with too few live guides is left out rather than shown
 * half empty.
 */
/** The reference's own drawing, shared with the homepage's guide tiles. */
function GuidePicture({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="relative block size-24 shrink-0 overflow-hidden rounded-[18px] sm:size-40"
    >
      <Image
        src={`/learn/guides/${name}.svg`}
        alt=""
        fill
        unoptimized
        className="object-cover"
      />
    </span>
  );
}

/** Fewer live guides than this and a group is not worth its own heading. */
const ENOUGH = 3;

export default async function LearnPage() {
  const [recent, tutorials, live] = await Promise.all([
    recentArticles(24),
    recentTutorials(3),
    getPublishedArticleSlugs(),
  ]);
  const published = new Set(live.map((article) => article.slug));

  const guides = STITCH_GUIDES.filter((guide) => published.has(guide.slug));
  const stitches = guides.filter((guide) => guide.group === "Basic" || guide.group === "Texture");
  const problems = PROBLEMS.filter((problem) => published.has(problem.slug));
  const path = FIRST_FIVE.flatMap((slug) => {
    const guide = published.has(slug) ? stitchGuide(slug) : undefined;
    return guide ? [{ slug, name: guide.name, line: guide.line, picture: guide.picture }] : [];
  });

  const showPath = path.length >= ENOUGH;
  const showProblems = problems.length >= ENOUGH;
  const showStitches = stitches.length >= ENOUGH;
  // Articles that already have a card above are not listed a second time.
  const shown = new Set([
    ...(showPath ? path.map((step) => step.slug) : []),
    ...(showProblems ? problems.map((problem) => problem.slug as string) : []),
    ...(showStitches ? stitches.map((guide) => guide.slug) : []),
  ]);
  const articles = recent
    .filter((article) => !shown.has(article.slug))
    .slice(0, 3);

  const search: SearchEntry[] = [
    ...problems.map((problem) => ({
      href: `/blog/${problem.slug}`,
      title: problem.title,
      line: problem.line,
      words: problem.words,
      picture: problem.picture,
    })),
    ...guides.map((guide) => ({
      href: `/blog/${guide.slug}`,
      title: guide.name,
      line: guide.line,
      words: `${guide.words} ${guide.short ?? ""}`,
      picture: guide.picture,
    })),
    ...RESOURCES.map((resource) => ({
      href: resourcePath(resource.slug),
      title: resource.shortTitle,
      line: resource.title,
      words: resource.description,
      picture: `/learn/guides/${resource.slug}.svg`,
    })),
  ];
  const ideas = [
    ...(showProblems ? [{ label: "Edges lean", search: "lean" }, { label: "Circle curls", search: "circle" }] : []),
    { label: "Hook sizes", search: "hook" },
    ...(showProblems ? [] : [{ label: "Abbreviations", search: "abbreviation" }]),
  ];

  return (
    <PlumGround>
      <div className={styles.hero}>
        <Image
          src="/learn/guide-pages/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroPicture}
        />
        <PlumColumn>
          <div className={styles.heroText}>
            <Breadcrumbs items={[{ label: "Learn" }]} variant="plum" />
            <h1 className="pl-display pl-h1">Free crochet guides</h1>
            <p>Learn a stitch, fix a mistake, or look something up. Every guide is free, with no account needed.</p>
            <LearnSearch entries={search} ideas={ideas} />
          </div>
        </PlumColumn>
      </div>

      {showPath && (
        <section aria-labelledby="start-here" className="bg-pl-tint-crochet">
          <PlumColumn className="py-12 lg:py-16">
            <h2 id="start-here" className="pl-display pl-h2">
              New to crochet? Start here
            </h2>
            <p className="pl-body mt-2 mb-5 max-w-xl text-pl-muted">
              Short guides, in order. Tick each one off when you can do it.
            </p>
            <LearnPath steps={path} />
          </PlumColumn>
        </section>
      )}

      <PlumColumn className="flex flex-col gap-14 py-12 lg:gap-20 lg:py-16">
        {showProblems && (
          <section aria-labelledby="problems">
            <h2 id="problems" className="pl-display pl-h2">
              Does yours look like this?
            </h2>
            <p className="pl-body mt-2 text-pl-muted">
              Pick the picture that looks like your work. Pink shows you where to look.
            </p>
            <ul className={styles.problems}>
              {problems.map((problem) => (
                <li key={problem.title}>
                  <Link href={`/blog/${problem.slug}`} className="pl-focus">
                    <span className={styles.problemPicture}>
                      <Image src={problem.picture} alt={problem.alt} fill sizes="(min-width: 1024px) 38rem, 50vw" />
                      {problem.good && <span className={styles.good}>What you want</span>}
                    </span>
                    <span className="pl-h3">{problem.title}</span>
                    <span className={styles.problemLine}>{problem.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {showStitches && (
          <section aria-labelledby="stitches">
            <h2 id="stitches" className="pl-display pl-h2 mb-5">
              Learn a stitch
            </h2>
            <StitchGrid
              guides={stitches.map(({ slug, name, short, line, group, picture }) => ({
                slug,
                name,
                short,
                line,
                group,
                picture,
              }))}
            />
          </section>
        )}

        <section aria-labelledby="references" className="scroll-mt-24">
          <PlumSectionHead id="references" title="Keep these to hand" />

          <ul className="mt-6 grid gap-4 sm:gap-6 lg:grid-cols-2">
            {RESOURCES.map((resource) => (
              <li key={resource.slug}>
                <Link
                  href={resourcePath(resource.slug)}
                  className="pl-focus group flex h-full items-start gap-5 rounded-[24px] bg-pl-surface p-4 shadow-pl-sm transition-shadow hover:shadow-[0_18px_32px_-18px_rgba(36,18,64,0.4)]"
                >
                  <GuidePicture name={resource.slug} />
                  <span className="flex min-w-0 flex-col gap-1.5 py-1">
                    <span className="pl-eyebrow">{resource.shortTitle}</span>
                    <span className="pl-h3 block group-hover:underline group-hover:underline-offset-4">
                      {resource.title}
                    </span>
                    <span className="block flex-1 text-sm leading-[22px] text-pl-muted">
                      {resource.description}
                    </span>
                    <span className="mt-2 block text-[13px] leading-[18px] font-medium text-pl-muted">
                      <span className="font-bold text-pl-text">Good for:</span>{" "}
                      {resource.audience}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            {/* Crochet-top guides the owner has approved, one card each as they go live. */}
            {liveGuides().map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={guide.path}
                  className="pl-focus group flex h-full items-start gap-5 rounded-[24px] bg-pl-surface p-4 shadow-pl-sm transition-shadow hover:shadow-[0_18px_32px_-18px_rgba(36,18,64,0.4)]"
                >
                  <GuidePicture name="comparison" />
                  <span className="flex min-w-0 flex-col gap-1.5 py-1">
                    <span className="pl-eyebrow">{guide.eyebrow}</span>
                    <span className="pl-h3 block group-hover:underline group-hover:underline-offset-4">
                      {guide.h1}
                    </span>
                    <span className="block flex-1 text-sm leading-[22px] text-pl-muted">
                      {guide.metaDescription}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {tutorials.length > 0 && (
          <section aria-labelledby="recent-tutorials">
            <PlumSectionHead
              id="recent-tutorials"
              title="Step-by-step tutorials"
              href="/tutorials"
              hrefLabel="All tutorials"
            />
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tutorials.map((tutorial) => (
                <li key={tutorial.slug}>
                  <TutorialCardLink tutorial={tutorial} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {articles.length > 0 && (
          <section aria-labelledby="recent-articles">
            <PlumSectionHead
              id="recent-articles"
              title={showStitches ? "More to read" : "Latest articles"}
              href="/blog"
              hrefLabel="All articles"
            />
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <li key={article.slug}>
                  <ArticleCardLink article={article} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="flex flex-col items-start gap-3 rounded-[20px] bg-plum-900 p-6 text-pl-on-dark sm:p-8">
          <h2 className="pl-h3 !text-pl-on-dark">
            Ready to make something?
          </h2>
          <p className="max-w-2xl text-base leading-[26px] text-plum-200">
            Put it into practice. Pick an easy pattern and start today.
          </p>
          <Link
            href="/shop"
            className={plumButtonClass({ style: "ghost", size: "md" })}
          >
            Browse crochet patterns
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </section>
      </PlumColumn>
    </PlumGround>
  );
}
