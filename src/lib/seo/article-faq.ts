import { blocksToPlainText, type Block } from "@/lib/content/blocks";

/** The section heading that marks an article's questions. */
export const FAQ_HEADING = "Questions people ask";

/**
 * FAQPage structured data, read out of the article itself.
 *
 * The questions are the `###` headings under "Questions people ask" and the
 * answers are the text below them, so the markup can only ever say what the
 * page visibly says. Google stopped showing FAQ results in May 2026; this is
 * here because it is still valid schema.org and other search engines and AI
 * assistants can read it. An article with no such section gets no markup.
 */
export function articleFaqJsonLd(body: Block[], url: string) {
  const start = body.findIndex((block) => block.type === "heading" && block.level === 2 && block.text === FAQ_HEADING);
  if (start === -1) return null;

  const items: { question: string; answer: Block[] }[] = [];
  for (const block of body.slice(start + 1)) {
    if (block.type === "heading") {
      if (block.level === 2) break;
      items.push({ question: block.text, answer: [] });
    } else {
      items.at(-1)?.answer.push(block);
    }
  }

  const mainEntity = items
    .map((item) => ({ name: item.question, text: blocksToPlainText(item.answer).replace(/\s+([.,!?])/g, "$1").trim() }))
    .filter((item) => item.text.length > 0)
    .map((item) => ({
      "@type": "Question",
      name: item.name,
      acceptedAnswer: { "@type": "Answer", text: item.text },
    }));

  return mainEntity.length > 0
    ? { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${url}#faq`, mainEntity }
    : null;
}
