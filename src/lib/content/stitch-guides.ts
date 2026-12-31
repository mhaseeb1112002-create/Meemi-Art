/**
 * How each stitch guide is shown: its picture, its short name, where it sits on
 * the Learn page, and which of its sections get a richer layout.
 *
 * The words live in the article (admin or `content/seed/guides.ts`). Nothing
 * here repeats them. A guide is matched by its slug and its sections by their
 * headings, so if an editor renames a heading that section simply falls back to
 * the ordinary article layout. An article that is not listed here is untouched.
 *
 * Plain data with no imports, so client components can use it too.
 */

const DIR = "/learn/guide-pages";

/** One move in the step player, in the order of the article's numbered list. */
export type GuideMove = {
  /** The small label on the picture, e.g. "3 loops on hook". */
  label?: string;
  /** A part of `clip`, in seconds. */
  from?: number;
  to?: number;
  /** A still picture, for a move with no clip. */
  picture?: string;
};

export type StitchGuide = {
  slug: string;
  name: string;
  /** The abbreviation a pattern uses. */
  short?: string;
  line: string;
  /** Only Basic and Texture are stitches; the others have their own place on the Learn page. */
  group: "Basic" | "Texture" | "Fix" | "Project";
  picture: string;
  /** Extra words someone might type in the search. */
  words: string;
  moves?: { heading: string; clip?: string; poster: string; alt: string; steps: GuideMove[] };
  /** The section whose numbered list becomes a checklist, and its stitch count. */
  practice?: { heading: string; count: number };
  /** The section that gets the three-heights drawing above its table. */
  heights?: { heading: string; current: "sc" | "hdc" | "dc" };
};

export const MISTAKES_HEADING = "Common mistakes";
export const GLANCE_HEADING = "At a glance";

const DC_CLIP = `${DIR}/double-crochet.mp4`;
const PRACTICE = "Make a small practice piece";

export const STITCH_GUIDES: readonly StitchGuide[] = [
  {
    slug: "how-to-make-a-slip-knot-crochet",
    name: "Slip knot",
    line: "The first loop on your hook",
    group: "Basic",
    picture: "/learn/stitches/knot-2-grab.webp",
    words: "start begin first loop",
    moves: {
      heading: "Make it in 4 steps",
      poster: "/learn/stitches/knot-1-loop.webp",
      alt: "A slip knot being made in pink yarn with a lilac tail",
      steps: [
        { picture: "/learn/stitches/knot-1-loop.webp", label: "Lilac is the tail" },
        { picture: "/learn/stitches/knot-1-loop.webp", label: "Tail on top" },
        { picture: "/learn/stitches/knot-2-grab.webp", label: "Catch the pink yarn" },
        { picture: "/learn/stitches/knot-3-pull.webp", label: "Now pull both ends" },
      ],
    },
  },
  {
    slug: "how-to-single-crochet",
    name: "Single crochet",
    short: "sc",
    line: "Short and tight. Good for toys",
    group: "Basic",
    picture: "/learn/stitches/sc-3-done.webp",
    words: "basic toy tight sc",
    moves: {
      heading: "The 4 moves",
      clip: `${DIR}/single-crochet.mp4`,
      poster: `${DIR}/single-crochet.webp`,
      alt: "One single crochet stitch being made with a gold hook",
      steps: [
        { from: 0, to: 1.75, label: "Under both loops" },
        { from: 1.8, to: 3.05, label: "2 loops on hook" },
        { from: 3.1, to: 3.8, label: "Yarn over" },
        { from: 3.8, to: 5.3, label: "1 loop left" },
      ],
    },
    practice: { heading: PRACTICE, count: 12 },
  },
  {
    slug: "how-to-half-double-crochet",
    name: "Half double crochet",
    short: "hdc",
    line: "Soft and warm. Good for hats",
    group: "Basic",
    picture: "/learn/stitches/dc-3-up.webp",
    words: "hdc half treble htr hat",
    moves: {
      heading: "The 4 moves",
      clip: DC_CLIP,
      poster: `${DIR}/double-crochet.webp`,
      alt: "The first moves of a half double crochet stitch with a gold hook",
      steps: [
        { from: 0, to: 2.3, label: "Yarn over first" },
        { from: 2.35, to: 4.7, label: "Under both loops" },
        { from: 4.75, to: 9.5, label: "3 loops on hook" },
        { picture: "/learn/stitches/dc-3-up.webp", label: "Pull through all 3" },
      ],
    },
    practice: { heading: PRACTICE, count: 12 },
  },
  {
    slug: "how-to-double-crochet",
    name: "Double crochet",
    short: "dc",
    line: "Tall and quick. Good for blankets",
    group: "Basic",
    picture: "/learn/stitches/dc-height.webp",
    words: "dc treble tr tall blanket",
    moves: {
      heading: "The 5 moves",
      clip: DC_CLIP,
      poster: `${DIR}/double-crochet.webp`,
      alt: "One double crochet stitch being made with a gold hook",
      steps: [
        { from: 0, to: 2.3, label: "Yarn over first" },
        { from: 2.35, to: 4.7, label: "Under both loops" },
        { from: 4.75, to: 9.5, label: "3 loops on hook" },
        { from: 9.55, to: 13.5, label: "2 loops left" },
        { from: 13.55, to: 17.1, label: "1 loop left" },
      ],
    },
    practice: { heading: PRACTICE, count: 14 },
    heights: { heading: "Single, half double or double?", current: "dc" },
  },
  {
    slug: "slip-stitch-crochet",
    name: "Slip stitch",
    short: "sl st",
    line: "Joins rounds and neatens edges",
    group: "Basic",
    picture: "/learn/stitches/ring-closed.webp",
    words: "join sl st ss round",
    practice: { heading: "Practice it in five minutes", count: 10 },
  },
  {
    slug: "how-to-crochet-magic-ring",
    name: "Magic ring",
    short: "MR",
    line: "A circle with no hole in the middle",
    group: "Basic",
    picture: "/learn/stitches/ring-open.webp",
    words: "magic circle hole start toy mr amigurumi",
  },
  {
    slug: "how-to-change-colors-in-crochet",
    name: "Change colors",
    line: "A clean line between two colors",
    group: "Basic",
    picture: "/learn/stitches/color-4.webp",
    words: "color colour stripe new yarn join ball",
    moves: {
      heading: "The change, step by step",
      clip: `${DIR}/change-colors.mp4`,
      poster: `${DIR}/change-colors.webp`,
      alt: "Pink yarn changing to lilac on a gold hook",
      steps: [
        { from: 0, to: 1.9, label: "Stop at 2 loops" },
        { from: 2.05, to: 4.5, label: "Pink hangs at the back" },
        { from: 4.55, to: 9.9, label: "Lay lilac over the hook" },
        { from: 9.95, to: 11.6, label: "Pull through both" },
        { from: 13.6, to: 19.3, label: "All lilac now" },
      ],
    },
  },
  {
    slug: "how-to-crochet-a-granny-square",
    name: "Granny square",
    line: "Your first real project",
    group: "Project",
    picture: `${DIR}/card-granny.webp`,
    words: "granny square blanket",
  },
  {
    slug: "moss-stitch-crochet",
    name: "Moss stitch",
    line: "Looks woven and lies flat",
    group: "Texture",
    picture: `${DIR}/card-moss.webp`,
    words: "linen granite woven",
    practice: { heading: "The moss stitch pattern", count: 6 },
  },
  {
    slug: "bobble-stitch-crochet",
    name: "Bobble stitch",
    short: "bo",
    line: "Round, raised dots",
    group: "Texture",
    picture: `${DIR}/card-bobble.webp`,
    words: "bobble dots dc5tog",
    practice: { heading: PRACTICE, count: 13 },
  },
  {
    slug: "puff-stitch-crochet",
    name: "Puff stitch",
    short: "puff",
    line: "Soft and squishy",
    group: "Texture",
    picture: `${DIR}/card-puff.webp`,
    words: "puff soft squishy",
    practice: { heading: PRACTICE, count: 13 },
  },
  {
    slug: "front-post-back-post-double-crochet",
    name: "Post stitches",
    short: "FPdc",
    line: "Ribbing for hats and cuffs",
    group: "Texture",
    picture: `${DIR}/card-post.webp`,
    words: "rib ribbing front back post cuff bpdc fpdc",
    practice: { heading: "Make a small piece of ribbing", count: 12 },
  },
  {
    slug: "waffle-stitch-crochet",
    name: "Waffle stitch",
    line: "Thick little squares",
    group: "Texture",
    picture: `${DIR}/card-waffle.webp`,
    words: "waffle blanket thick dishcloth",
    practice: { heading: "The waffle stitch pattern", count: 15 },
  },
  {
    slug: "crochet-getting-smaller-or-wider",
    name: "Straight edges",
    line: "Keep both sides even",
    group: "Fix",
    picture: `${DIR}/straight.webp`,
    words: "edge edges uneven lean straight count",
  },
  {
    slug: "how-to-crochet-a-flat-circle",
    name: "Flat circle",
    line: "The easy stitch chart",
    group: "Fix",
    picture: `${DIR}/flat.webp`,
    words: "circle round chart increase coaster",
  },
  {
    slug: "why-is-my-crochet-curling",
    name: "Curling",
    line: "Make your work lie flat",
    group: "Fix",
    picture: `${DIR}/bowl.webp`,
    words: "curl curling corners tight tension",
  },
];

export function stitchGuide(slug: string): StitchGuide | undefined {
  return STITCH_GUIDES.find((guide) => guide.slug === slug);
}

/** The first five guides for someone new, in order. */
export const FIRST_FIVE = [
  "how-to-make-a-slip-knot-crochet",
  "how-to-single-crochet",
  "crochet-getting-smaller-or-wider",
  "how-to-double-crochet",
  "how-to-crochet-a-granny-square",
] as const;

/** "Does yours look like this?" Each picture opens the guide that fixes it. */
export const PROBLEMS = [
  {
    title: "Getting smaller",
    line: "A stitch is missing at the edge.",
    picture: `${DIR}/smaller.webp`,
    alt: "A crochet piece that gets narrower, with the edge stitches in pink",
    slug: "crochet-getting-smaller-or-wider",
    words: "smaller narrow narrower shrinking edges lean",
    good: false,
  },
  {
    title: "Getting wider",
    line: "There is an extra stitch at the edge.",
    picture: `${DIR}/wider.webp`,
    alt: "A crochet piece that gets wider, with the edge stitches in pink",
    slug: "crochet-getting-smaller-or-wider",
    words: "wider growing edges lean",
    good: false,
  },
  {
    title: "Turning into a bowl",
    line: "It needs more stitches in each round.",
    picture: `${DIR}/bowl.webp`,
    alt: "A crochet circle that has curled up into a bowl, with a pink rim",
    slug: "how-to-crochet-a-flat-circle",
    words: "circle bowl curl cup",
    good: false,
  },
  {
    title: "Going wavy",
    line: "It has too many stitches.",
    picture: `${DIR}/wavy.webp`,
    alt: "A crochet circle with a wavy pink edge",
    slug: "how-to-crochet-a-flat-circle",
    words: "circle wavy ruffle",
    good: false,
  },
  {
    title: "A flat circle",
    line: "Save the easy stitch chart, round by round.",
    picture: `${DIR}/flat.webp`,
    alt: "A flat crochet circle with a pink edge",
    slug: "how-to-crochet-a-flat-circle",
    words: "circle flat chart",
    good: true,
  },
] as const;

/** Pictures for rows of the "Common mistakes" table, by the row's first cell. */
export const MISTAKE_PICTURES: Record<string, string> = {
  "Your stitch is too short": "/learn/stitches/dc-1-over.webp",
  "There is a gap at the edge": "/learn/stitches/dc-5-done.webp",
  "The piece gets narrower": `${DIR}/smaller.webp`,
  "It gets narrower": `${DIR}/smaller.webp`,
  "The piece gets wider": `${DIR}/wider.webp`,
  "It gets wider": `${DIR}/wider.webp`,
};
