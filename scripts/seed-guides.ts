/**
 * Seed the beginner stitch guides, and nothing else.
 *
 * Separate from `seed:content` so that adding the guides never refreshes the
 * other articles and tutorials that may have been edited in the admin.
 *
 *   - New guides are written as DRAFTS. Nothing here can publish.
 *   - A guide that already exists, draft or published, is left alone. Pass
 *     `--refresh-drafts` to rewrite the ones that are still drafts.
 *
 * Usage: npm run seed:guides
 */
import "dotenv/config";

import { SEED_TOPICS } from "../src/content/seed/articles";
import { SEED_GUIDES } from "../src/content/seed/guides";

async function main() {
  const target = process.env.DATABASE_URL;
  if (!target) {
    console.error("DATABASE_URL is not set.");
    process.exit(1);
  }
  const refreshDrafts = process.argv.includes("--refresh-drafts");
  console.log(`Seeding stitch guides into: ${new URL(target).hostname}`);

  const { prisma } = await import("../src/lib/prisma");
  const { parseAuthoringText } = await import("../src/lib/content/authoring");
  const { readingMinutes } = await import("../src/lib/content/blocks");

  try {
    for (const guide of SEED_GUIDES) {
      const existing = await prisma.article.findUnique({
        where: { slug: guide.slug },
        select: { id: true, status: true },
      });
      if (existing && (existing.status !== "DRAFT" || !refreshDrafts)) {
        console.log(`  ${guide.slug}: already exists (${existing.status}), left untouched`);
        continue;
      }

      const topicSeed = SEED_TOPICS.find((topic) => topic.slug === guide.topicSlug);
      const topic =
        (await prisma.contentTopic.findUnique({ where: { slug: guide.topicSlug }, select: { id: true } })) ??
        (topicSeed ? await prisma.contentTopic.create({ data: topicSeed, select: { id: true } }) : null);

      const body = parseAuthoringText(guide.body);
      const data = {
        title: guide.title,
        excerpt: guide.excerpt,
        body,
        topicId: topic?.id ?? null,
        teaches: guide.teaches,
        tags: guide.tags,
        seoTitle: guide.seoTitle ?? null,
        seoDescription: guide.seoDescription ?? null,
        coverImageUrl: guide.coverImageUrl ?? null,
        coverImageAlt: guide.coverImageAlt ?? null,
        readingMinutes: readingMinutes(body),
      };

      if (existing) {
        await prisma.article.update({ where: { id: existing.id }, data });
        console.log(`  ${guide.slug}: draft refreshed`);
      } else {
        await prisma.article.create({ data: { ...data, slug: guide.slug, status: "DRAFT" } });
        console.log(`  ${guide.slug}: created as DRAFT`);
      }
    }
    await prisma.$disconnect();
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  }
}

void main();
