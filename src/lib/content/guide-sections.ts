import { headingId, type Block } from "@/lib/content/blocks";

export type GuideSection = { id: string; heading: string; blocks: Block[] };

/** An article's blocks, cut at each main heading. */
export function guideSections(body: Block[]): { intro: Block[]; sections: GuideSection[] } {
  const intro: Block[] = [];
  const sections: GuideSection[] = [];
  for (const block of body) {
    if (block.type === "heading" && block.level === 2) {
      sections.push({ id: headingId(block.text), heading: block.text, blocks: [] });
    } else {
      (sections.at(-1)?.blocks ?? intro).push(block);
    }
  }
  return { intro, sections };
}

type ListBlock = Extract<Block, { type: "list" }>;
type TableBlock = Extract<Block, { type: "table" }>;

/** The first numbered list of a section, with what comes before and after it. */
export function splitAtSteps(blocks: Block[]): { before: Block[]; steps: ListBlock["items"]; after: Block[] } | null {
  const at = blocks.findIndex((block) => block.type === "list" && block.ordered === true);
  if (at === -1) return null;
  return { before: blocks.slice(0, at), steps: (blocks[at] as ListBlock).items, after: blocks.slice(at + 1) };
}

/** A section that opens with a table of a set number of columns, and what follows it. */
export function openingTable(blocks: Block[], columns: number): { table: TableBlock; after: Block[] } | null {
  const [first, ...after] = blocks;
  if (first?.type !== "table" || first.columns.length !== columns) return null;
  return first.rows.every((row) => row.length === columns) ? { table: first, after } : null;
}

/** Questions (`###`) and the blocks that answer them. Null if anything comes before the first one. */
export function questions(blocks: Block[]): { question: string; answer: Block[] }[] | null {
  const items: { question: string; answer: Block[] }[] = [];
  for (const block of blocks) {
    if (block.type === "heading") items.push({ question: block.text, answer: [] });
    else if (items.length === 0) return null;
    else items[items.length - 1].answer.push(block);
  }
  return items.length > 0 && items.every((item) => item.answer.length > 0) ? items : null;
}
