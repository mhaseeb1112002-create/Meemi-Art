import type { SeedArticle } from "@/content/seed/articles";

/**
 * The beginner stitch guides, as source, in the authoring format.
 *
 * `npm run seed:guides` writes them as DRAFTS. Publishing is done in the admin,
 * by a person, after a crocheter has read the guide.
 *
 * The order is the publishing order, three at a time. A guide links only to
 * guides in its own group of three or an earlier one, so no published page ever
 * points at a draft. `scripts/test-content.ts` checks that.
 */
export const GUIDE_GROUP_SIZE = 3;

export const SEED_GUIDES: SeedArticle[] = [
  {
    slug: "how-to-single-crochet",
    title: "How to single crochet for beginners, step by step",
    excerpt:
      "To single crochet, put your hook in the stitch, yarn over and pull up a loop, then yarn over and pull through both loops. It is the short, tight stitch behind most crochet toys, and a good first stitch to learn.",
    topicSlug: "techniques",
    teaches: ["chain", "single-crochet", "working-in-rows"],
    tags: ["beginner", "stitches"],
    seoTitle: "How to Single Crochet for Beginners: Easy 4 Steps",
    seoDescription:
      "Learn how to single crochet in 4 easy moves: go in, pull up, yarn over, pull through. Includes a small practice piece, straight edges and common mistakes.",
    coverImageUrl: "/learn/covers/guides/how-to-single-crochet.jpg",
    coverImageAlt: "A gold hook finishing a pink single crochet stitch on a lilac row",
    body: `Patterns write single crochet as \`sc\`. Once your hands know it, you can make toys, bags, baskets and washcloths with hardly anything else.

## At a glance

| Single crochet | In short |
| What it is | The short, tight basic stitch |
| Short name | sc (UK: dc, double crochet) |
| First stitch | 2nd chain from the hook |
| Turning chain | Chain 1, not counted as a stitch |
| Loops before the last pull | 2 |
| Good for | Toys, bags, baskets, coasters |

## What you need

- Smooth, light-colored medium yarn, so you can see each stitch
- A 5.0 or 5.5 mm hook. The [hook size guide](/resources/hook-sizes) shows the letters and millimeters side by side
- Scissors and a yarn needle

You should already know how to put a loop on your hook and make a chain. If not, start with the [beginner's guide](/resources/beginner-guide).

## The 4 moves

Say it as you go: in, up, over, through.

1. **In.** Put your hook under both top loops of the stitch, from front to back.
2. **Up.** Yarn over and pull up a loop. You now have 2 loops on your hook.
3. **Over.** Yarn over again.
4. **Through.** Pull the yarn through both loops. One loop is left, and the stitch is done.

:: image /learn/stitches/sc-1-in.webp | A gold hook going under the top loops of a lilac stitch | In: your hook goes under both top loops.

:: image /learn/stitches/sc-2-loops.webp | Two pink loops sitting on a gold crochet hook above a lilac row | Up: you should see 2 loops on your hook.

:: image /learn/stitches/sc-3-done.webp | One pink loop left on the hook after a finished single crochet | Through: one loop is left. That is 1 single crochet.

## Make a small practice piece

This makes a little square that is 12 stitches wide.

1. Chain 13. That is 12 for the row and 1 for the turn.
2. **Row 1:** make your first single crochet in the 2nd chain from the hook. Don't count the loop on your hook. Make 1 single crochet in each chain to the end. Count 12.
3. Chain 1 and turn your work, like turning a page.
4. **Row 2:** make 1 single crochet in the very first stitch, then 1 in each stitch to the end. Count 12.
5. Repeat row 2 until you have a square.

A pattern would write the same thing like this:

\`\`\`
Row 1: Sc in 2nd ch from hook and in each ch across, turn. (12)
Row 2: Ch 1, sc in each st across, turn. (12)
\`\`\`

The number in brackets is how many stitches you should have at the end of the row.

> tip: The first row is the hardest one, because a chain is thin and it twists. It gets easier from row 2, so don't give up on row 1.

## Where does my hook go?

Look at the top of your last row from above. You will see a line of little V shapes. Each V is one stitch. Put your hook under **both** sides of the V.

If you only go under one side, you get a ridge across your work. Some patterns ask for that on purpose. They will say "front loop only" or "back loop only". If the pattern says nothing, use both.

## How to keep the edges straight

Two stitches cause nearly all edge problems: the first one and the last one.

- The chain 1 at the start of a row does not count as a stitch. Work into the very first stitch.
- The last stitch likes to hide beside the turning chain. Put a stitch marker in it, so you can find it again.

Count at the end of every row while you are learning. If the number changes, look at our guide to [crochet that gets smaller or wider](/blog/crochet-getting-smaller-or-wider).

## Common mistakes

| What you see | Why | What to do |
| The piece gets narrower | You missed the last stitch | Mark the last stitch of each row |
| The piece gets wider | You made two stitches in one place | Make 1 stitch in each V |
| Your hook won't go in | Your stitches are tight | Relax your yarn hand, or try a hook one size bigger |
| There are ridges you didn't want | You went under one loop | Go under both sides of the V |
| The stitch looks loose and leggy | The loop you pulled up was too long | Pull it up only as high as your hook |

## Single crochet in a circle

The stitch is the same in a circle. The only change is where you start. Most toys begin with 6 single crochet in a [magic ring](/blog/how-to-crochet-magic-ring), and then grow by adding stitches in each round.

In a pattern, \`inc\` means 2 single crochet in the same stitch, and \`dec\` means 2 stitches turned into 1. Both are just the stitch you already know. The [abbreviations page](/resources/abbreviations) has the rest.

## Questions people ask

### Is US single crochet the same as UK double crochet?

Yes. It is one stitch with two names. Check the first page of your pattern to see which terms it uses.

### Which chain do I start in?

The 2nd chain from your hook. The loop on your hook does not count as a chain.

### How many extra chains do I need?

One. For a row of 20 single crochet, chain 21.

### What is single crochet good for?

Anything that needs to hold its shape: toys, bags, baskets and coasters. For a soft blanket or scarf, a taller stitch is quicker and looser.`,
  },
  {
    slug: "crochet-getting-smaller-or-wider",
    title: "Why is my crochet getting smaller or wider? How to get straight edges",
    excerpt:
      "If your crochet is getting smaller, you are missing a stitch, usually the last one in the row. If it is getting wider, you are adding one. When the count stays the same in every row, the edges stay straight.",
    topicSlug: "techniques",
    teaches: ["single-crochet", "double-crochet", "working-in-rows"],
    tags: ["beginner", "fixes"],
    seoTitle: "Why Is My Crochet Getting Smaller or Wider? Easy Fixes",
    seoDescription:
      "Crochet getting narrower or wider? You are losing or adding a stitch at the edge. Find the first and last stitch, count each row, and get straight sides.",
    coverImageUrl: "/learn/covers/guides/crochet-getting-smaller-or-wider.jpg",
    coverImageAlt: "A crochet piece that gets narrower with every row",
    body: `This happens to almost everyone in their first few projects. It is a counting problem, not a talent problem, and it is easy to fix once you know which stitch is hiding.

:: image /learn/stitches/small.webp | A pink and lilac crochet piece that is wide at the bottom and narrow at the top | One stitch lost in each row. The sides lean in.

:: image /learn/stitches/wide.webp | A pink and lilac crochet piece that is narrow at the bottom and wide at the top | One stitch added in each row. The sides lean out.

## Find your problem

| What you see | What is happening | What to do |
| Both sides lean in | You lose a stitch in most rows | Look for the last stitch of the row |
| Both sides lean out | You add a stitch in most rows | Make only one stitch in the last stitch |
| One dent in the side | One stitch was missed in that row | Undo to that row |
| One bump in the side | One extra stitch in that row | Undo to that row |
| The count is right, but the edge is bumpy | The turning chain is too tall | Make one chain fewer when you turn |

## Where the first and last stitch go

Most edge problems come from the turning chain. That is the small chain you make before you turn. Sometimes it counts as a stitch, and sometimes it doesn't. Your pattern should tell you which.

| | Single crochet | Double crochet |
| Turning chain | Chain 1 | Chain 3 |
| Does it count as a stitch? | Almost never | Usually yes |
| First stitch goes in | The first stitch | The second stitch, because the chain is already the first |
| Last stitch goes in | The last stitch, not the chain | The top of the last row's turning chain |

These are US terms. In UK patterns, single crochet is called double crochet, and double crochet is called treble.

:: image /learn/stitches/last-stitch.webp | The end of a crochet row with the last lilac stitch still empty | The last stitch sits right at the edge. It is the one people miss.

## How to keep your edges straight

1. **Count your first row.** Write the number down. This is the number you want in every row.
2. **Mark the first and last stitch.** Put a stitch marker in each one. A scrap of yarn or a safety pin works too.
3. **Find the last stitch before you finish the row.** It sits close to the edge and is easy to miss.
4. **Make one stitch in it.** Only one.
5. **Turn, and move your markers up.** Do this in every row until you can see the edge stitches without them.
6. **Count again.** It is much quicker to undo one row than ten.

:: image /learn/stitches/two-in-one.webp | Two lilac stitches made in the same pink stitch at the edge of a row | Two stitches in one place. This is what makes a piece grow wider.

:: image /learn/stitches/straight.webp | A crochet piece with the same number of stitches in every row and straight sides | The same count in every row, so the sides stay straight.

## How to count a row

Lay your work flat and look at the top edge. Each little V is one stitch. Don't count the loop on your hook.

Touch each V with your hook as you count, so you don't skip one. If the row is long, put a marker after every 10 stitches. Then you only need to count the last few.

If you are not sure what a finished stitch looks like, go back to [how to single crochet](/blog/how-to-single-crochet) and make a small square first.

## Can I fix it without starting again?

- **Only a row or two is wrong:** pull out the yarn back to that row, count, and carry on.
- **It is a small wobble:** dampen the piece, pin it straight and let it dry. This is called blocking.
- **You are nearly finished:** add a border. Use taller stitches over the dents and shorter ones over the bumps.
- **The sides lean in or out all the way up:** undo to the first row with the wrong number. A border will not hide it.

> tip: Before you undo anything, put a marker in the last good row. Then you can pull the yarn without worrying about going too far.

## When the pattern wants it to change

Sometimes the shape is meant to grow or shrink. A triangle shawl gets wider on purpose, and the top of a hat gets smaller on purpose. Look for the words \`inc\` (increase) and \`dec\` (decrease) in the row you are working on. If they are there, the number in brackets at the end of the row should change too. You can look up any short word on the [abbreviations page](/resources/abbreviations).

## Practice on a small square

Make a square that is 12 stitches wide, in two colors, and change color every row. Each row stands out, so you can see at once where a stitch went missing or an extra one slipped in. Put a marker in the first and last stitch, and count 12 at the end of each row. When you can make 10 rows without the number changing, you are ready for a bigger project.

## Questions people ask

### Why does my single crochet keep getting smaller?

You are probably turning one stitch too early. The last stitch hides beside the turning chain. Put a marker in it and you will see it.

### Do I count the turning chain in single crochet?

Almost never. Chain 1, turn, and work into the very first stitch.

### Why are my double crochet edges uneven?

Check two places. The first stitch should go in the second stitch of the row, and the last one goes in the top of the turning chain.

### How often should I count?

Every row while you are learning. Later, every few rows is enough.`,
  },
  {
    slug: "how-to-crochet-a-flat-circle",
    title: "How to crochet a flat circle (and stop it turning into a bowl)",
    excerpt:
      "To crochet a flat circle, add the same number of stitches in every round. For single crochet, start with 6 and add 6 each round: 6, 12, 18, 24, 30. Too few and it turns into a bowl. Too many and the edge goes wavy.",
    topicSlug: "techniques",
    teaches: ["magic-ring", "single-crochet", "increase", "working-in-rounds"],
    tags: ["beginner", "fixes", "circles"],
    seoTitle: "How to Crochet a Flat Circle: Easy Stitch Chart",
    seoDescription:
      "Crochet circle curling into a bowl or going wavy? Use this simple stitch chart for single, half double and double crochet to keep every circle flat.",
    coverImageUrl: "/learn/covers/guides/how-to-crochet-a-flat-circle.jpg",
    coverImageAlt: "A flat pink and lilac crochet circle",
    body: `Almost every hat, coaster, basket and toy starts with this circle, so it is worth learning once and keeping the chart.

## The flat circle chart

The number you start with is also the number you add in every round. Counts are in US terms.

| Round | Single crochet (add 6) | Half double crochet (add 8) | Double crochet (add 12) |
| 1 | 6 | 8 | 12 |
| 2 | 12 | 16 | 24 |
| 3 | 18 | 24 | 36 |
| 4 | 24 | 32 | 48 |
| 5 | 30 | 40 | 60 |
| 6 | 36 | 48 | 72 |
| 7 | 42 | 56 | 84 |
| 8 | 48 | 64 | 96 |

Taller stitches need more, because each round makes the circle grow by a bigger step. These numbers are a starting point. Some designers begin double crochet with 10, and your yarn and tension make a difference too. If your pattern gives a number, use that one.

## How to make it, round by round

This is a single crochet circle. An increase means 2 stitches in the same stitch. If the stitch is new to you, start with [how to single crochet](/blog/how-to-single-crochet).

1. **Round 1:** make 6 single crochet in a [magic ring](/blog/how-to-crochet-magic-ring). (6)
2. **Round 2:** increase in every stitch. (12)
3. **Round 3:** 1 single crochet, then an increase. Do this 6 times. (18)
4. **Round 4:** 2 single crochet, then an increase. Do this 6 times. (24)
5. **Round 5:** 3 single crochet, then an increase. Do this 6 times. (30)
6. **Keep going:** each round has one more plain stitch before the increase.

Put a marker in the first stitch of each round, so you know where you started.

:: image /learn/stitches/circle-inc.webp | A hook working around the edge of a small pink and lilac crochet circle | Each increase is 2 stitches in the same place. That is what makes the circle grow.

In a pattern, the same rounds look like this:

\`\`\`
Rnd 1: 6 sc in MR (6)
Rnd 2: inc x 6 (12)
Rnd 3: (sc, inc) x 6 (18)
Rnd 4: (2 sc, inc) x 6 (24)
Rnd 5: (3 sc, inc) x 6 (30)
\`\`\`

## Why is my circle a bowl or a wave?

:: image /learn/stitches/circle-bowl.webp | A crochet circle that has curled up into a bowl shape | Not enough stitches. The edge pulls in and the sides go up.

:: image /learn/stitches/circle-wave.webp | A crochet circle with a wavy, ruffled edge | Too many stitches. The edge has nowhere to go, so it ruffles.

| What you see | Why | What to do |
| The edge curls up like a bowl | Not enough stitches | Count the round. Add the increases you missed |
| The edge is wavy | Too many stitches | Count the round. Take out the extra increases |
| The count is right, but it still curls | Your stitches are tight | Try a hook one size bigger |
| The count is right, but it is a little wavy | Your stitches are loose | Try a hook one size smaller |
| It looks like a hexagon | Every increase sits on top of the last one | Move the increases in every other round |

:: image /learn/stitches/circle-flat.webp | A flat pink and lilac crochet circle with an even edge | The right number in every round. The circle lies flat.

## How to hide the corners

After a few rounds, a single crochet circle can start to show six corners. This happens because the increases stack up. In every other round, start with half of the plain stitches, then increase, and finish with the other half.

For example, round 4 can be: 1 single crochet, an increase, then 2 single crochet and an increase 5 times, then 1 single crochet. You still have 24 stitches, but the corners move.

## Check your circle as you go

Put the circle on a table after every second round and let go of it. If the edge touches the table all the way around, carry on. If one side lifts, count that round before you make another. A mistake is easy to undo while it is only one round deep.

## When you want a bowl

Stop adding stitches and the sides start to go up. That is how hats, baskets and toy bodies are made. So a circle that curls is not always a mistake. It just needs to happen when you choose.

- **For a coaster:** keep adding until it is as wide as your cup, then stop and finish.
- **For a basket:** make the flat base first, then work rounds with no increases for the sides.
- **For a hat:** add until the circle is as wide as the pattern says, then work straight.

## Questions people ask

### How many stitches do I add in each round?

Six for single crochet, about 8 for half double crochet and about 12 for double crochet.

### My circle curled a little after round 3. Is it ruined?

Count first. If the number is right, keep going for a round or two, because small circles often settle. If the number is wrong, undo to the last correct round.

### Do I need a magic ring?

No. You can also chain 2 and make 6 single crochet in the second chain from your hook. A magic ring closes tighter.

### How do I know which round I am on?

Count the rings of stitches from the middle to the edge, or tick each round on paper as you finish it.`,
  },
  {
    slug: "how-to-make-a-slip-knot-crochet",
    title: "How to make a slip knot for crochet",
    excerpt:
      "To make a slip knot, make a loop with the tail lying on top of the ball yarn. Put your hook through the loop, catch the ball yarn and pull it through. Then pull both ends to tighten.",
    topicSlug: "techniques",
    teaches: ["chain"],
    tags: ["beginner", "first steps"],
    seoTitle: "How to Make a Slip Knot for Crochet: 4 Easy Steps",
    seoDescription:
      "A slip knot is the first step of most crochet projects. Learn to make one in 4 easy steps, which end to pull, and how to fix a knot that won't move.",
    coverImageUrl: "/learn/covers/guides/how-to-make-a-slip-knot-crochet.jpg",
    coverImageAlt: "A gold hook pulling the ball yarn through a loop of pink yarn",
    body: `A slip knot is the very first loop on your hook. It should hold your yarn in place but still slide, so you can make it bigger or smaller.

## Two words to know

- **Tail:** the short, loose end of the yarn. It is lilac in the pictures.
- **Ball yarn:** the long end that goes to the ball. Patterns call it the working yarn. It is pink in the pictures.

Most slip knot trouble comes from mixing up these two, so take a second to find them before you start.

## Make it in 4 steps

1. **Leave a tail.** Pull out about 15 cm (6 inches) of yarn. You need it later to hide the end.
2. **Make a loop.** Lay the yarn on a table. Cross the tail over the ball yarn, so the ball yarn lies behind.
3. **Pull a loop through.** Put your hook in the middle of the loop, from front to back. Catch the ball yarn and pull it back through.
4. **Tighten.** Hold both ends and pull gently until the knot closes. Then pull the ball yarn to make the loop fit your hook.

:: image /learn/stitches/knot-1-loop.webp | A loop of pink yarn with a lilac tail on a cream background | Step 2: make a loop. The lilac tail is on top, and the pink ball yarn is behind.

:: image /learn/stitches/knot-2-grab.webp | A gold hook inside a yarn loop, catching the pink ball yarn | Step 3: catch the ball yarn, not the tail.

:: image /learn/stitches/knot-3-pull.webp | A new pink loop pulled up through the yarn loop on a gold hook | Step 3: pull it back through, and keep the new loop on your hook.

> tip: Do it slowly on a table the first few times. It is much easier to see the crossing when your hands are not holding everything.

## How tight should it be?

It should touch your hook but still slide up and down. If you have to push it, it is too tight. If it falls off, it is too loose.

Pull the ball yarn to change the size of the loop. Pull the tail to snug up the knot itself.

Try this quick test. Move the loop up to the thick part of your hook and back down again. If it glides, you are ready to chain.

## Make your first chain

Now that you have a loop, the next move is the chain:

1. Yarn over. That means wrap the ball yarn over your hook.
2. Pull it through the loop on your hook. That is 1 chain.
3. Do it again until you have as many as your pattern says.

Don't count the slip knot, and don't count the loop on your hook. Start counting at the first chain after the knot. Patterns write it as \`ch\`, so \`ch 13\` means 13 chains.

When your chain is ready, you can start [your first row of single crochet](/blog/how-to-single-crochet).

## Common mistakes

| What you see | Why | What to do |
| The knot falls apart | The yarn was not pulled through the loop | Start again and check step 3 |
| The loop does not change size | You made a normal knot | Pull a loop through, not the end of the yarn |
| The loop shrinks when you pull the tail | You caught the tail, not the ball yarn | It still works, but start again if you can, so you don't lose the tail |
| You run out of tail | The tail is too short | Leave at least 15 cm (6 inches) |
| Your chain has the wrong number | You counted the slip knot | Start counting at the first chain after it |

## Slip knot or magic ring?

They look alike at the start, but they do different jobs.

- **Slip knot:** for anything that starts with a chain, like a scarf, a blanket or a washcloth.
- **Magic ring:** for circles with a closed center, like toys and hats. You work the first round into the loop, then pull it shut. See [how to crochet a magic ring](/blog/how-to-crochet-magic-ring).

If your pattern starts with \`ch\`, you need a slip knot. If it starts with \`MR\`, you need a magic ring.

## What to do with the tail

Leave it hanging while you work. When you finish, thread it on a yarn needle and hide it in the stitches. Go one way, then back the other way, so it stays put. Don't cut it close to the knot, because the knot can open.

Try not to crochet with the tail by accident. If your yarn runs out after a few stitches, that is what happened. It is a very common mistake and nothing is broken. Undo and pick up the long end.

## Questions people ask

### Does the slip knot count as a chain?

No. Don't count it, and don't work into it.

### Do I always need a slip knot?

No. Many toys and hats start with a magic ring instead.

### Is a slip knot the same as a slip stitch?

No. A slip knot starts your project. A slip stitch is a stitch you make later, for example to join a round.

### Can I make it with my fingers?

Yes. Make the loop, reach through it with your finger and thumb, and pull the ball yarn through. Then put the new loop on your hook.

There are more first steps in our [beginner's guide to crochet](/resources/beginner-guide).`,
  },
  {
    slug: "how-to-double-crochet",
    title: "How to double crochet for beginners, in 5 small moves",
    excerpt:
      "To double crochet, yarn over, put your hook in the stitch, and pull up a loop. You have 3 loops. Yarn over and pull through 2, then yarn over and pull through the last 2. It is taller than single crochet, so your work grows faster.",
    topicSlug: "techniques",
    teaches: ["double-crochet", "working-in-rows"],
    tags: ["beginner", "stitches"],
    seoTitle: "How to Double Crochet for Beginners: 5 Small Moves",
    seoDescription:
      "Learn how to double crochet step by step: yarn over, go in, pull up, then through two and two again. Includes rows, edges, mistakes and US and UK names.",
    coverImageUrl: "/learn/covers/guides/how-to-double-crochet.jpg",
    coverImageAlt: "A row of tall pink double crochet stitches on a lilac crochet piece",
    body: `Patterns write double crochet as \`dc\`. It is the stitch in granny squares and in a great many blankets, scarves and tops.

## At a glance

| Double crochet | In short |
| What it is | A tall, quick stitch |
| Short name | dc (UK: tr, treble) |
| First stitch | 4th chain from the hook |
| Turning chain | Chain 3, usually counted as a stitch |
| Loops after you pull up | 3 |
| Good for | Blankets, scarves, tops, granny squares |

## What you need

- Smooth, light-colored medium yarn, so you can see each stitch. The [yarn weight guide](/resources/yarn-weights) shows what medium means on a label
- A 5.0 or 5.5 mm hook
- Scissors and a yarn needle

You should already know how to make a slip knot and a chain. It also helps to try [single crochet](/blog/how-to-single-crochet) first.

## The 5 moves

Say it as you go: over, in, up, two, two.

1. **Over.** Wrap the yarn over your hook before you go in. This is what makes the stitch tall.
2. **In.** Put your hook under both top loops of the stitch.
3. **Up.** Yarn over and pull up a loop. You now have 3 loops on your hook.
4. **Two.** Yarn over and pull through the first 2 loops. Two loops are left.
5. **Two.** Yarn over and pull through the last 2 loops. One loop is left, and the stitch is done.

:: image /learn/stitches/dc-1-over.webp | Pink yarn wrapped over a gold hook before it goes into the stitch | Over: wrap the yarn first.

:: image /learn/stitches/dc-2-in.webp | A gold hook going under the top loops of a lilac stitch | In: go under both top loops.

:: image /learn/stitches/dc-3-up.webp | A tall pink loop pulled up beside the other loops on the hook | Up: count 3 loops on your hook.

:: image /learn/stitches/dc-4-two.webp | Two pink loops left on the gold hook | Two: pull through 2, and 2 are left.

:: image /learn/stitches/dc-5-done.webp | One pink loop left on the hook and a finished tall stitch | Two: pull through the last 2. Done.

## Make a small practice piece

1. **Chain 16.** That is 13 chains for the row and 3 for the height.
2. **Row 1:** make your first double crochet in the 4th chain from the hook. Don't count the loop on your hook. Make 1 double crochet in each chain to the end.
3. **Count.** You should have 14 stitches. The 3 chains you skipped count as the first one.
4. **Chain 3 and turn.** This chain is the first stitch of the new row.
5. **Row 2:** skip the first stitch and work into the next one. Make 1 double crochet in each stitch.
6. **Finish the row** with 1 double crochet in the top of the turning chain. Count again: 14.

Repeat row 2 until you have a square. You can use it as a coaster.

In a pattern, it looks like this:

\`\`\`
Row 1: Dc in 4th ch from hook and in each ch across, turn. (14)
Row 2: Ch 3 (counts as dc), dc in each st across, turn. (14)
\`\`\`

> note: Some patterns say chain 2, and some say the chain does not count. Neither is wrong. Look at the notes at the start of your pattern and follow that one.

## Common mistakes

| What you see | Why | What to do |
| Your stitch is too short | You forgot the first yarn over | Wrap the yarn before you go in |
| The piece gets wider | You worked into the first stitch as well as the chain | Skip the first stitch after you turn |
| The piece gets narrower | You missed the turning chain at the end | Make the last stitch in the top of the chain |
| There is a gap at the edge | The turning chain is a bit tall | Try chain 2, and keep the same count |

If your sides still lean in or out, our guide to [straight edges](/blog/crochet-getting-smaller-or-wider) shows where the first and last stitch go.

## How to make your stitches look even

- Pull up each loop to the same height, about as tall as the row. Short loops make short stitches.
- Work on the thick part of your hook, not near the tip. The thick part sets the size of the loop.
- Let the yarn slide through your fingers. If you have to tug it, hold it more loosely.

Your first row will look uneven, and that is fine. Make four or five rows, then compare the last one with the first. The difference is your hands learning.

## Single, half double or double?

| Stitch | US short name | Yarn over before you go in | Turning chain | UK name |
| Single crochet | sc | No | Usually 1 | Double crochet |
| Half double crochet | hdc | Once | Usually 2 | Half treble |
| Double crochet | dc | Once | Usually 3 | Treble |

Use single crochet for toys and bags, because the fabric is tight. Use double crochet for blankets, scarves and tops, because it is softer and quicker.

:: image /learn/stitches/dc-height.webp | Tall pink double crochet stitches above shorter lilac single crochet rows | Pink is one row of double crochet. The lilac rows below are single crochet, so you can see the difference in height.

## Questions people ask

### Is double crochet the same as treble?

In UK patterns, yes. A US double crochet is a UK treble. Check the first page of your pattern to see which terms it uses. Our [abbreviations page](/resources/abbreviations) helps with the short names.

### Which chain do I start in?

The 4th chain from your hook.

### Is double crochet hard for beginners?

No. It has one more step than single crochet. Most people find it easier after a row or two.

### Why are my edges uneven?

It is usually the first or last stitch of the row. Mark both with a stitch marker until you can see them on your own.`,
  },
  {
    slug: "how-to-half-double-crochet",
    title: "How to half double crochet (hdc) for beginners",
    excerpt:
      "To half double crochet, yarn over, put your hook in the stitch, yarn over and pull up a loop. You have 3 loops. Yarn over once more and pull through all 3. It is taller than single crochet and shorter than double crochet.",
    topicSlug: "techniques",
    teaches: ["half-double-crochet", "working-in-rows"],
    tags: ["beginner", "stitches"],
    seoTitle: "How to Half Double Crochet (hdc): Easy 4-Step Guide",
    seoDescription:
      "Learn how to half double crochet in 4 easy moves. See where the first and last stitch go, what the third loop is, and how to fix common mistakes.",
    coverImageUrl: "/learn/covers/guides/how-to-half-double-crochet.jpg",
    coverImageAlt: "Pink loops on a gold hook, ready to finish a half double crochet",
    body: `Patterns write it as \`hdc\`. It is a friendly middle stitch: quicker than single crochet, and with smaller gaps than double crochet.

## At a glance

| Half double crochet | In short |
| What it is | A middle-height stitch |
| Short name | hdc (UK: htr, half treble) |
| First stitch | 3rd chain from the hook |
| Turning chain | Chain 2, not counted in this guide |
| Loops before the last pull | 3 |
| Good for | Hats, scarves, warm blankets |

## What you need

- Smooth, light-colored medium yarn
- A hook that matches your yarn label. The [hook size guide](/resources/hook-sizes) can help
- A stitch marker, or a scrap of yarn in another color

If you can already [single crochet](/blog/how-to-single-crochet), you know almost all of this stitch.

## The 4 moves

Say it as you go: over, in, up, three.

1. **Over.** Wrap the yarn over your hook before you go in.
2. **In.** Put your hook under both top loops of the stitch.
3. **Up.** Yarn over and pull up a loop. You have 3 loops on your hook.
4. **Three.** Yarn over and pull through all 3 loops. One loop is left, and the stitch is done.

:: image /learn/stitches/dc-1-over.webp | Pink yarn wrapped over a gold hook before it goes into the stitch | Over: wrap the yarn first.

:: image /learn/stitches/dc-2-in.webp | A gold hook going under the top loops of a lilac stitch | In: go under both top loops.

:: image /learn/stitches/dc-3-up.webp | A tall pink loop pulled up beside the other loops on the hook | Up: 3 loops on your hook. Now yarn over and pull through all of them at once.

> note: The first 3 moves are the same as double crochet. The last one is different. In a [double crochet](/blog/how-to-double-crochet) you pull through 2 loops and then 2 again. Here you pull through all 3 in one go. Our pictures show the moves the two stitches share.

## Make a small practice piece

In this sample, the turning chain does not count as a stitch. That makes the edges easier to follow.

1. **Chain 14.** That is 12 for the row and 2 for the height.
2. **Row 1:** make your first half double crochet in the 3rd chain from the hook. Make 1 in each chain to the end. Count 12.
3. **Chain 2 and turn.**
4. **Row 2:** work into the very first stitch, then 1 in each stitch. Your last one goes in the last stitch, not in the chain. Count 12.
5. Repeat row 2 until you have a square.

\`\`\`
Row 1: Hdc in 3rd ch from hook and in each ch across, turn. (12)
Row 2: Ch 2 (does not count), hdc in each st across, turn. (12)
\`\`\`

## Does the turning chain count?

It depends on your pattern, so check the notes at the start.

| | It does not count | It counts |
| First stitch goes in | The first stitch | The second stitch |
| Last stitch goes in | The last stitch | The top of the turning chain |

Pick one way and keep it for the whole piece. Mixing the two is what makes edges uneven. If that has already happened, see [why crochet gets smaller or wider](/blog/crochet-getting-smaller-or-wider).

## What is the third loop?

Look at the back of a half double crochet, and you will see an extra bar under the usual two loops. That is the third loop. The first yarn over makes it. Some patterns ask you to work into it, because it makes the fabric look a bit like knitting.

If your pattern only says \`hdc\`, ignore the third loop and use the two loops on top, as always.

## Common mistakes

| What you see | Why | What to do |
| You only have 2 loops, not 3 | You forgot the first yarn over | Wrap the yarn before you go in |
| The hook gets stuck at the end | The first yarn over is too tight | Relax it a little |
| The piece gets wider or narrower | The turning chain was counted in some rows only | Choose one way and count each row |
| There is a gap at the edge | Chain 2 is a bit tall for you | Try chain 1, and keep the same count |

> tip: If the yarn catches when you pull through 3 loops, turn the hook a little so it faces down. It slides through more easily.

## A quick way to check your row

Before you turn, look at the tops of your stitches. You should see one V for each stitch, all about the same height. If one looks shorter, it is probably a single crochet, because the first yarn over was missed. Undo back to that stitch. It takes a few seconds now, and a long time ten rows later.

## When to use it

Choose the stitch by how you want the fabric to feel.

- **Single crochet** is short and firm. Good for toys and bags.
- **Half double crochet** is a little softer and still quite solid. Good for hats, scarves and warm blankets.
- **Double crochet** is tall and drapes well. Good for light blankets and tops.

You can also use half double crochet as a step between the two in one row, going from short to tall. That is how many leaves and petals get their curve.

## Questions people ask

### What is half double crochet called in the UK?

Half treble crochet. The short name is htr. You can check other names on the [abbreviations page](/resources/abbreviations).

### Which chain do I start in?

The 3rd chain from your hook.

### Is it harder than single crochet?

No. You add one yarn over at the start and pull through 3 loops instead of 2.

### What is it good for?

Hats, scarves and blankets. It works up faster than single crochet and has smaller gaps than double crochet.`,
  },
  {
    slug: "slip-stitch-crochet",
    title: "How to slip stitch in crochet, and when to use it",
    excerpt:
      "To slip stitch, put your hook in the stitch, yarn over, and pull the yarn through the stitch and through the loop on your hook in one go. It adds almost no height. You use it to join rounds, move along and tidy edges.",
    topicSlug: "techniques",
    teaches: ["slip-stitch", "joining-pieces", "working-in-rounds"],
    tags: ["beginner", "stitches"],
    seoTitle: "Slip Stitch Crochet: How to Do It and When to Use It",
    seoDescription:
      "The slip stitch is the smallest crochet stitch. Learn how to make it, how to join a round, sew pieces together and stop it getting too tight.",
    coverImageUrl: "/learn/covers/guides/slip-stitch-crochet.jpg",
    coverImageAlt: "A small pink crochet round with a gold hook, ready to be joined",
    body: `Patterns write it as \`sl st\`, and some write \`ss\`. It is the smallest stitch in crochet and one of the most useful.

## At a glance

| Slip stitch | In short |
| What it is | The smallest stitch, with almost no height |
| Short name | sl st or ss (the same name in the UK) |
| Loops before the pull | 1, plus the stitch |
| Counts as a stitch? | Not when it joins a round |
| Good for | Joining rounds, moving along, neat edges |

## How to make it

1. **Go in.** Put your hook under both top loops of the stitch.
2. **Yarn over.**
3. **Pull through everything.** Bring the yarn through the stitch, then straight through the loop on your hook. One loop is left.

Keep it loose. A slip stitch is easy to pull too tight, and then the next row is hard to work into.

If you know [single crochet](/blog/how-to-single-crochet), the start is the same. The difference is at the end. In single crochet you stop with 2 loops on your hook and yarn over again. In a slip stitch you don't stop.

## When to use it

| Job | What to do |
| Join a round | Slip stitch into the top of the first stitch of that round |
| Turn a chain into a ring | Slip stitch into the first chain you made |
| Move without adding height | Slip stitch into each stitch until you reach the right place |
| Join two pieces | Hold the pieces together and slip stitch through one loop from each |
| Neaten an edge | Slip stitch loosely all the way around |

## How to join a round

1. Finish the last stitch of the round.
2. Find the first stitch you made in that round. A marker helps.
3. Put your hook in the top of it, yarn over, and pull through both loops.
4. If the round started with a chain that counts as a stitch, join to the top of that chain instead.

:: image /learn/stitches/ring-closed.webp | A small pink crochet round with a gold hook beside the first stitch | The end of a round. The slip stitch goes into the first stitch you made.

The slip stitch is only a join, so don't count it as a stitch. If you want to keep the circle flat as it grows, the count matters more than the join. Our [flat circle guide](/blog/how-to-crochet-a-flat-circle) has a chart you can save.

Toys are often made in a spiral, and then you don't join at all. If your pattern never says \`sl st\` or "join", keep going around and use a marker for the first stitch.

## How to turn a chain into a ring

Some patterns start with a small ring made from a chain. A granny square often begins this way.

1. Chain 4, or the number your pattern gives.
2. Put your hook in the first chain you made, the one next to the slip knot.
3. Yarn over and pull through both the chain and the loop on your hook.

Now you have a tiny circle, and your next stitches go into the hole in the middle. If you need a center with no hole, use a [magic ring](/blog/how-to-crochet-magic-ring) instead.

> tip: Before you join, check that the chain is not twisted. Lay it flat and make sure all the little V shapes face the same way.

## How to move along without adding height

You will see lines like \`sl st in next 2 sts\`. The pattern wants you to start the next part from a different place, but without leaving a bump. Slip stitches carry the yarn there so you don't have to cut it.

You will meet this in granny squares, and in tops where the armholes begin a few stitches in from the edge. Work them loosely. They will be covered later, so nobody will see them.

## Slip stitch or slip knot?

They sound alike, but they are different.

- A **slip knot** is the first loop you put on your hook, before you start. See [how to make a slip knot](/blog/how-to-make-a-slip-knot-crochet).
- A **slip stitch** is a stitch you make while you work.

## Common mistakes

| What you see | Why | What to do |
| You can't get your hook into it later | It is too tight | Loosen your yarn, or use a bigger hook for slip stitches |
| Your round has one stitch too many | You counted the join | Leave the slip stitch out of your count |
| The circle has a big step at the join | You joined to the wrong stitch | Mark the first stitch of each round |
| The edge puckers | Slip stitches along the edge are too tight | Undo them and work with a hook one size bigger |

## Practice it in five minutes

1. Chain 11.
2. Slip stitch in the 2nd chain from the hook.
3. Slip stitch in each chain to the end. Count 10.

You get a thin cord that you can use as a bookmark or a gift tie. If the cord curls up tightly, your stitches are snug. Make a second one and leave the loops a little bigger. Compare the two and you will feel the difference in your hands, which is the whole trick with this stitch.

## Questions people ask

### Does a slip stitch count as a stitch?

Not when you use it to join a round. If your pattern has a row of slip stitches, it will tell you to count them.

### What does sl st mean?

It is short for slip stitch. You can look up other short names on the [abbreviations page](/resources/abbreviations).

### Is it the same in US and UK patterns?

Yes. Slip stitch has the same name in both, which is rare in crochet.

### Can I make a whole project in slip stitch?

Yes, but it is slow and makes a dense fabric. It is easier to learn single crochet first.`,
  },
  {
    slug: "moss-stitch-crochet",
    title: "Moss stitch crochet: an easy step-by-step guide",
    excerpt:
      "Moss stitch is single crochet, chain 1, skip 1, repeated across the row. In every new row, your single crochet goes in the small gap under the chain. You only need two stitches you may already know: chain and single crochet.",
    topicSlug: "techniques",
    teaches: ["chain", "single-crochet", "working-in-rows"],
    tags: ["beginner", "stitch patterns"],
    seoTitle: "Moss Stitch Crochet: Easy Step-by-Step for Beginners",
    seoDescription:
      "Learn the crochet moss stitch with just chains and single crochet. Get the 2-row pattern, how to keep straight edges, and fixes for common mistakes.",
    coverImageUrl: "/learn/covers/guides/moss-stitch-crochet.jpg",
    coverImageAlt: "A crochet chart of moss stitch with pink stitches and lilac chains",
    body: `It is also called linen stitch or granite stitch. It looks woven, it lies nice and flat, and once the first two rows are done it is very relaxing.

## At a glance

| Moss stitch | In short |
| What it is | Single crochet and chain 1, taking turns |
| Other names | Linen stitch, granite stitch, woven stitch |
| Starting chain | Any even number |
| Rows to repeat | 1 (row 2) |
| Stitches you need | Chain and single crochet |
| Good for | Blankets, scarves, washcloths, bags |

## What you need

- Any smooth yarn. A light color makes the gaps easier to see
- The hook size on your yarn label, or one size bigger for a softer fabric
- A stitch marker for the edge

If you are new to the stitch itself, read [how to single crochet](/blog/how-to-single-crochet) first.

## The moss stitch pattern

US terms. Start with any even number of chains. To copy this small sample, chain 14.

1. **Row 1:** make 1 single crochet in the 4th chain from your hook. Then chain 1, skip 1 chain, 1 single crochet in the next chain. Repeat to the end. Your last stitch is a single crochet in the last chain.
2. **Row 2:** chain 2 and turn. Make 1 single crochet in the first gap under a chain. Then chain 1, skip the single crochet, 1 single crochet in the next gap. Repeat to the end. Your last single crochet goes in the gap beside the turning chain.
3. **Keep going:** repeat row 2 until it is as long as you like.

Say it like this: single, chain, skip.

In pattern language:

\`\`\`
Row 1: Sc in 4th ch from hook, *ch 1, skip 1 ch, sc in next ch; repeat from * across, turn.
Row 2: Ch 2, *sc in next ch-1 gap, ch 1; repeat from * across, sc in turning ch gap, turn.
\`\`\`

With 14 chains you should have 6 single crochets in every row.

:: image /learn/stitches/chart-moss.webp | Moss stitch chart where each single crochet sits above a chain from the row below | The chart. A cross is a single crochet and an oval is a chain. Every cross sits above an oval.

## Where does my hook go?

This is the part that confuses people. Look at the row below. You will see a stitch, then a small gap, then a stitch. Your hook goes **in the gap**, not in the top of a stitch. The whole hook goes under the chain.

If you are not sure, push a finger up from below. The place where your finger can peek through is the gap.

After a few rows you will see that the stitches make a neat brick pattern. Each stitch sits between two stitches of the row below. If two stitches ever sit right on top of each other, something slipped in that row.

## How to keep the edges straight

The last gap is easy to miss, because it sits next to the turning chain. Put a stitch marker in the turning chain each time you make it. When you reach the marker, you know the last gap is right there.

Count your single crochets at the end of each row. The number should stay the same. If your sides already lean, our [straight edges guide](/blog/crochet-getting-smaller-or-wider) shows how to find the row that went wrong.

## How many chains do I need for a project?

Any even number works, so you can choose the width by eye.

1. Make the 14-chain sample and measure it across.
2. Divide the width you want by the width of your sample.
3. Multiply that by 14, and round to an even number.

Your sample may come out narrower or wider than someone else's. That is normal, because everyone holds the yarn a little differently.

> tip: Make the starting chain with a hook one size bigger, then change back for row 1. The bottom edge will not pull in.

## Common mistakes

| What you see | Why | What to do |
| It gets narrower | You missed the last gap | Mark the turning chain and work into the gap beside it |
| It gets wider | You made two stitches in one gap | Make only 1 single crochet in each gap |
| The pattern does not line up | You worked into a stitch, not a gap | Undo to that stitch and go into the gap |
| It feels stiff | Your stitches are tight | Try a bigger hook |
| The holes look big | You made 2 chains between stitches | Chain only 1 |

## What can I make with it?

Moss stitch looks nice on both sides, so it is great for blankets, scarves, washcloths and bags.

- **One color:** soft and even, a good choice for busy or speckled yarn.
- **A new color every row:** gives a woven look, because each color peeks through the gaps of the next.
- **Two rows of each color:** simple stripes, with fewer ends to hide.

## Questions people ask

### Is moss stitch the same as linen stitch?

Yes, in crochet these names are used for the same stitch. Some people also call it granite stitch or woven stitch.

### Is moss stitch good for beginners?

Yes. If you can chain and single crochet, you can make it.

### Do I need an even or odd number of chains?

Even, for the version in this guide. Some patterns begin in a different way and use an odd number, so follow your pattern.

### Does moss stitch curl?

It curls less than plain single crochet, because the chains give it room to move. If yours curls at the bottom, the starting chain is probably too tight.

You can look up any short word from a pattern on our [abbreviations page](/resources/abbreviations).`,
  },
  {
    slug: "how-to-change-colors-in-crochet",
    title: "How to change colors in crochet (clean and easy)",
    excerpt:
      "Change color one stitch early. Make the last stitch in the old color, but stop before the final pull. Drop the old yarn, put the new color on your hook, and pull it through. Your next stitch will be fully in the new color.",
    topicSlug: "techniques",
    teaches: ["color-changes", "single-crochet", "double-crochet"],
    tags: ["beginner", "color"],
    seoTitle: "How to Change Colors in Crochet: Clean, Easy Method",
    seoDescription:
      "Change colors in crochet without a messy line. Switch on the last pull of the stitch before. Works for single, half double and double crochet.",
    coverImageUrl: "/learn/covers/guides/how-to-change-colors-in-crochet.jpg",
    coverImageAlt: "A crochet row changing from pink yarn to lilac yarn on a gold hook",
    body: `This one small habit is the difference between a clean stripe and a messy one. It works the same way in every basic stitch.

## Why one stitch early?

The last pull of a stitch makes the loop that sits on top of the next one. If that loop is still the old color, you see a small spot of it in your new stripe. Finishing with the new color keeps the line clean.

## The change, step by step

This is a [single crochet](/blog/how-to-single-crochet), changing from pink to lilac.

1. **Stop early.** Start your last pink stitch and stop when you have 2 loops on your hook.
2. **Drop the pink.** Let it hang at the back. Don't cut it yet.
3. **Pick up the lilac.** Leave a tail of about 15 cm (6 inches) and lay the lilac yarn over your hook.
4. **Pull it through both loops.** The pink stitch is finished, and the loop on your hook is lilac.
5. **Carry on in lilac.** Your next stitch is all one color.

:: image /learn/stitches/color-2.webp | Two pink loops on a gold hook, with the last stitch of the old color not finished | Stop with 2 loops on your hook, then let go of the old color.

:: image /learn/stitches/color-3.webp | Lilac yarn joining behind the two pink loops on the hook | Bring in the new color.

:: image /learn/stitches/color-4.webp | A lilac stitch next to pink stitches after the color change | The next stitch is all lilac.

Give both ends a gentle pull after a few stitches. That closes any small hole at the change.

## How to do it in each stitch

| Stitch | Stop when you have | Then |
| Single crochet | 2 loops on your hook | Pull the new color through both |
| Half double crochet | 3 loops on your hook | Pull the new color through all 3 |
| Double crochet | The last 2 loops on your hook | Pull the new color through both |

If [double crochet](/blog/how-to-double-crochet) is new to you, the last 2 loops are what you have after the first "two".

## Change color at the end of a row

1. Work to the last stitch of the row.
2. Stop before the final pull.
3. Drop the old yarn, and leave a tail of about 15 cm (6 inches) on the new one.
4. Pull the new color through to finish the stitch.
5. Make your turning chain in the new color and turn.

If you don't need the old color again soon, cut it and leave a tail.

## Change color in a round

**Joined rounds:** finish the last stitch in the old color. Then use the new color for the [slip stitch](/blog/slip-stitch-crochet) that joins the round.

**Spiral rounds:** change on the last pull of the last stitch. You will see a small step where the colors meet. That is normal in a spiral. On a toy, plan for that line to sit at the back.

Whichever way you work, count the stitches after the change. A dropped yarn can look like an extra stitch.

## What to do with the ends

- **Sew them in:** thread each end on a yarn needle and hide it in stitches of the same color.
- **Work over them:** lay the end along the top of the row and crochet over it.
- **Carry the yarn:** for thin stripes, don't cut. Bring the yarn up the side when you need it again. Keep it loose, so the edge doesn't pull in.

> tip: Hide your ends every few rows, not all at the end. Ten ends now and then is easy. Sixty ends on the last evening is not.

## Good first color projects

- **Stripes in moss stitch.** The colors peek through the gaps and look woven. See [moss stitch](/blog/moss-stitch-crochet).
- **A striped washcloth.** Change every 2 rows, and you can carry both yarns up the side.
- **A two-color coaster.** Change once per round and practice the join.

Pick two colors that are easy to tell apart, one light and one dark. You will see at once if the change happened one stitch too late.

## Common mistakes

| What you see | Why | What to do |
| A spot of the old color in the new stripe | You changed one pull too late | Switch before the last pull of the stitch before |
| A loose hole at the change | The ends are not snug | Pull both ends gently before you go on |
| The side pulls in | The carried yarn is too tight | Leave it a little looser |
| The ends come out | The tails are too short | Leave about 15 cm (6 inches) |

## Questions people ask

### Do I need to tie a knot?

No. A long end that is sewn in well will hold, and it stays softer than a knot.

### Can I change color in the middle of a row?

Yes. It works the same way. Stop before the last pull of the stitch before the new color.

### Is this the same as joining a new ball?

Yes, the move is the same. You just use the same color.

### Can I mix two kinds of yarn?

It is easier if both are the same thickness and wash the same way. The [yarn weight guide](/resources/yarn-weights) helps you match them.`,
  },
  {
    slug: "how-to-crochet-a-granny-square",
    title: "How to crochet a granny square for beginners",
    excerpt:
      "A granny square is made of small groups of 3 double crochet. Four corners give it the square shape, and each round adds one more group to every side. If you can chain and double crochet, you can make one today.",
    topicSlug: "techniques",
    teaches: ["double-crochet", "chain", "slip-stitch", "working-in-rounds", "motifs"],
    tags: ["beginner", "squares"],
    seoTitle: "How to Crochet a Granny Square: Easy First Square",
    seoDescription:
      "Crochet a classic granny square round by round. Simple steps, stitch counts for every round, how to change colors, and fixes for a square that won't sit flat.",
    coverImageUrl: "/learn/covers/guides/how-to-crochet-a-granny-square.jpg",
    coverImageAlt: "A crochet chart of a granny square with rounds in pink, lilac and gold",
    body: `You make it from the middle out, in rounds. The same few moves repeat, so by round 3 you will hardly need to look at the instructions.

## At a glance

| Granny square | In short |
| What it is | A square made from the middle out |
| Stitches you need | Chain, double crochet, slip stitch |
| Each group | 3 double crochet in one gap |
| Each corner | 3 double crochet, chain 2, 3 double crochet |
| Stitches in round 1 | 12 |
| Each new round adds | 12 double crochet |

## What you need

- Medium yarn in 1 color, or a few leftover colors
- A 5.0 mm hook, or the size on your yarn label
- Scissors and a yarn needle

It helps to know [double crochet](/blog/how-to-double-crochet) and [slip stitch](/blog/slip-stitch-crochet) first.

## Three things to know before you start

- **A group** is 3 double crochet made in the same gap.
- **A corner** is a group, 2 chains, and another group, all in the same gap.
- **You work into the gaps**, not into the tops of the stitches. That makes it quick.

:: image /learn/stitches/chart-granny.webp | Granny square chart with three rounds in pink, lilac and gold | The first 3 rounds. Each T shape is a double crochet and each oval is a chain. Read it from the middle out. The first T of each round is really your chain 3.

## Round 1: the middle

1. Make a [magic ring](/blog/how-to-crochet-magic-ring), or chain 4 and slip stitch into the first chain.
2. Chain 3. This counts as your first double crochet.
3. Make 2 double crochet in the ring. That is your first group.
4. Chain 2 for the corner.
5. Make 3 double crochet in the ring, then chain 2. Do this 3 times.
6. Slip stitch into the top of the first chain 3 to join.

**Count:** 4 groups and 4 corners.

## Round 2: the corners

1. Slip stitch across the next 2 stitches and into the corner gap. Now you are in the right place to start.
2. In that gap: chain 3, 2 double crochet, chain 2, 3 double crochet. That is your first corner. Chain 1.
3. In the next corner gap: 3 double crochet, chain 2, 3 double crochet. Chain 1.
4. Do step 3 in the last 2 corners as well.
5. Slip stitch into the top of the first chain 3.

**Count:** 8 groups, 2 in each corner.

## Round 3: corners and sides

1. Slip stitch across to the corner gap, as before.
2. Make your first corner: chain 3, 2 double crochet, chain 2, 3 double crochet. Chain 1.
3. In the side gap: 3 double crochet. Chain 1.
4. In the next corner gap: 3 double crochet, chain 2, 3 double crochet. Chain 1.
5. Do steps 3 and 4 around the square. Finish with a group in the last side gap and chain 1.
6. Slip stitch into the top of the first chain 3.

**Count:** 12 groups.

## Keep going

Every round is the same: a corner in each corner gap, and one group in each side gap, with 1 chain between them. Each side gets one more group than the round before.

| Round | Groups in total | Double crochet in total |
| 1 | 4 | 12 |
| 2 | 8 | 24 |
| 3 | 12 | 36 |
| 4 | 16 | 48 |
| 5 | 20 | 60 |

The chain 3 at the start counts as 1 double crochet in these numbers.

In a pattern, rounds 1 and 2 look like this:

\`\`\`
Rnd 1: Ch 3, 2 dc in ring, ch 2, (3 dc in ring, ch 2) x 3, sl st to top of ch-3. (12 dc)
Rnd 2: Sl st to corner. (Ch 3, 2 dc, ch 2, 3 dc) in same corner, ch 1, *(3 dc, ch 2, 3 dc) in next corner, ch 1; repeat from * 2 more times, sl st to top of ch-3. (24 dc)
\`\`\`

> note: You will find small differences between patterns. Some use 3 chains in the corners, some leave out the chain on the sides, and some turn the square after every round. They are all granny squares. Pick one way and use it for every square in the project.

## How to use a new color in each round

Finish the round and cut the old yarn, leaving a tail. Then join the new color in any corner gap with a slip stitch and chain 3. You can skip the slip stitches across, because you are already in the corner.

Start each color in a different corner, so the ends don't pile up in one place. There is more in our guide to [changing colors](/blog/how-to-change-colors-in-crochet).

## Common mistakes

| What you see | Why | What to do |
| It has 3 or 5 corners | A corner was missed or added | Count 4 corner gaps at the end of each round |
| It looks round, not square | The 2 chains in the corners are missing or tight | Chain 2 loosely in each corner |
| The middle domes up | Your stitches are tight | Try a hook one size bigger |
| The edge is wavy | Too many chains between groups | Chain only 1 on the sides |
| The square leans to one side | All rounds go in the same direction | Turn the work after each round, or block it at the end |

## Questions people ask

### How many granny squares do I need for a blanket?

Make one and measure it. Divide the width and the length you want by the size of your square, then multiply the two numbers.

### Do I have to change color every round?

No. One color looks calm and modern, and you have fewer ends to hide.

### Can I use any yarn?

Yes. Keep the same yarn and hook for all the squares, so they come out the same size.

### How do I join the squares?

The simplest way is to hold two squares together and slip stitch along the edge. You can also sew them with a yarn needle.`,
  },
  {
    slug: "why-is-my-crochet-curling",
    title: "Why is my crochet curling? Simple ways to make it lie flat",
    excerpt:
      "Crochet usually curls because the stitches are too tight. A bigger hook fixes most of it. If only the bottom curls, the starting chain is too tight. If a circle curls, it needs more stitches.",
    topicSlug: "techniques",
    teaches: ["single-crochet", "working-in-rows", "working-in-rounds"],
    tags: ["beginner", "fixes"],
    seoTitle: "Why Is My Crochet Curling? 5 Causes and Easy Fixes",
    seoDescription:
      "Crochet curling at the corners, the bottom or the edge? Find out where it curls, what causes it, and how to make your work lie flat again.",
    coverImageUrl: "/learn/covers/guides/why-is-my-crochet-curling.jpg",
    coverImageAlt: "A crochet circle that has curled up into a bowl",
    body: `A little curl is normal, above all in the first few rows. Look at **where** it curls, and you will know what to change.

## Find your curl

| Where it curls | Most likely cause | What to do |
| All the corners | Your stitches are tight | Go up one hook size |
| Only the bottom edge | The starting chain is tight | Make the chain with a bigger hook |
| The whole circle, like a bowl | Not enough stitches | Count each round and add the missing ones |
| The edge of a circle, like a wave | Too many stitches | Count each round and take some out |
| Only the border | Too few or too many border stitches | Undo the border and space it evenly |

## 1. Your stitches are too tight

This is the most common reason. Tight stitches have no room, so the fabric bends to find some.

Try this test. Pinch your work between two fingers. If it feels like cardboard, it is too tight for a flat piece. Toys are the exception, because they should be firm.

- Use a hook one size bigger. Go up again if it still feels stiff. The [hook size guide](/resources/hook-sizes) shows the order.
- Let each loop sit on the thick part of your hook, not on the thin part near the tip.
- Hold the yarn a little more loosely. If your hand gets tired, that is often a sign that you are pulling.

## 2. Your starting chain is too tight

If the bottom edge curls up and the rest is fine, look at the chain. A tight chain is shorter than the row above it, so it pulls the bottom in.

Make the chain with a hook one or two sizes bigger, then change back for row 1. This small trick saves a lot of blankets.

If the piece is already half made, carry on and add a border later. A border and some blocking will relax the bottom edge a good deal.

## 3. Your circle doesn't have enough stitches

A flat circle needs extra stitches in every round. If you miss some, the edge is too short and the sides come up.

:: image /learn/stitches/circle-bowl.webp | A pink and lilac crochet circle that has curled into a bowl | Too few stitches: the circle becomes a bowl.

:: image /learn/stitches/circle-flat.webp | A flat pink and lilac crochet circle | The right number of stitches: the circle lies flat.

For single crochet, the count goes 6, 12, 18, 24, and so on. Our [flat circle guide](/blog/how-to-crochet-a-flat-circle) has the full chart for three stitches.

## 4. You are losing stitches in your rows

If a square or a scarf curls **and** gets narrower, count your stitches. You may be missing the last stitch of each row. See [why crochet gets smaller or wider](/blog/crochet-getting-smaller-or-wider).

## 5. The stitch itself likes to curl

Short, tight stitches curl more than tall ones. Single crochet worked in one direction, without turning, bends the most.

- Turn your work after every row if the pattern lets you. Each row bends the other way, so they balance out.
- Try a taller stitch, or one with small gaps, for blankets and scarves.
- Working in rounds always bends a little. For a toy, that is just what you want.

## How to flatten a piece you have finished

This is called blocking. It means you wet the piece, shape it and let it dry.

1. Read the yarn label first, so you know the yarn can get wet.
2. Dampen the piece with cool water. Press the water out with a towel. Don't twist it.
3. Lay it on a foam mat or a folded towel.
4. Pull it gently into shape and pin the edges and corners.
5. Leave it until it is fully dry.

> warning: Don't put a hot iron on acrylic yarn. The heat can flatten and melt the fibers, and that can't be undone.

Wool changes shape easily and holds it well. Cotton holds it until the next wash. Acrylic changes less when it is only wet, so a bigger hook matters more there.

## How to stop it next time

1. Make a small test square with your yarn and hook. Ten rows are enough.
2. Lay it on a table and let go. If the corners lift, go up one hook size and try again.
3. Make your starting chain loosely.
4. Count your stitches at the end of each row or round.

Ten minutes here can save you from undoing a whole evening of work.

## Can I leave it and see?

Yes, for a few rows. Small pieces often curl at the start and settle when they get heavier. Give it about 5 rows. If it still curls, stop and check your hook size and your count, because it won't fix itself after that.

A curl on the edge of a finished blanket can also be hidden by a simple border. Work 1 stitch into each stitch along the top, about 1 stitch per row down the sides if you use [single crochet](/blog/how-to-single-crochet), and 3 stitches in each corner.

## Questions people ask

### Will washing stop the curl?

It can help a little, if you dry the piece flat. It won't fix a wrong stitch count.

### Why does my scarf curl along the long sides?

The stitches are most likely tight, or the last stitch of each row is being missed. Count one row near the start and one near the end.

### Is my yarn the problem?

Sometimes. Cotton and stiff yarns show a curl more than soft yarns do. Try the same stitch with a bigger hook before you change the yarn.

### Why does my amigurumi curl the wrong way?

It may be inside out. Early rounds often curl toward you. Turn the piece so the neat V shapes are on the outside.`,
  },
  {
    slug: "bobble-stitch-crochet",
    title: "Bobble stitch crochet: how to make neat, round bobbles",
    excerpt:
      "A bobble is 5 double crochet made in the same stitch and closed together at the top. You stop each one before its last pull, so you end with 6 loops on your hook. Then you pull through all 6, and the bobble pops out.",
    topicSlug: "techniques",
    teaches: ["single-crochet", "double-crochet", "working-in-rows"],
    tags: ["texture", "stitch patterns"],
    seoTitle: "Bobble Stitch Crochet: Easy Steps for Round Bobbles",
    seoDescription:
      "Learn the crochet bobble stitch step by step. Make 5 half-finished double crochets in one stitch, close them together, and get bobbles that really pop.",
    coverImageUrl: "/learn/covers/guides/bobble-stitch-crochet.jpg",
    coverImageAlt: "A crochet chart of bobble stitches in pink between lilac single crochet",
    body: `Bobbles make soft, raised dots. You will see them on blankets, cushions, hats and as little feet or noses on toys. Patterns write the stitch as \`bo\`, \`bobble\` or \`dc5tog\`.

## At a glance

| Bobble stitch | In short |
| What it is | 5 double crochet closed together in 1 stitch |
| Short name | bo or dc5tog |
| Loops before you close | 6 |
| Work it on | The wrong side, so it pops out on the front |
| Starting chain here | 14, for 13 stitches |
| Good for | Blankets, cushions, hats, toy details |

## What you need

- Smooth medium yarn. Fuzzy yarn hides the bobbles
- The hook size on your yarn label
- A stitch marker, to mark the right side of your work

You should know [single crochet](/blog/how-to-single-crochet) and [double crochet](/blog/how-to-double-crochet) first.

## The most useful thing to know

Bobbles pop out at the **back** of the row you are working on. So you make them on the wrong side of your piece, the side people won't see. When you turn, the bobbles are on the front.

If your first bobble looks flat, turn your work over before you undo it. It is probably on the other side.

## How to make one bobble

1. **Over.** Yarn over and put your hook in the stitch.
2. **Up.** Yarn over and pull up a loop. You have 3 loops.
3. **Two, then stop.** Yarn over and pull through 2 loops. Two loops are left. Don't finish the stitch.
4. **Do it 4 more times in the same stitch.** Each time, stop after the first "two". You get one more loop each time.
5. **Count 6 loops** on your hook.
6. **Close it.** Yarn over and pull through all 6 loops.

:: image /learn/stitches/loops-6.webp | A gold crochet hook with six pink loops on it | Before you close the bobble, you should have 6 loops on your hook.

| Half-finished stitches | Loops on your hook |
| 1 | 2 |
| 2 | 3 |
| 3 | 4 |
| 4 | 5 |
| 5 | 6 |

The next stitch is a single crochet. Because it is short, it pulls the tall bobble down and makes it pop.

## Make a small practice piece

US terms. Chain 14.

1. **Row 1 (right side):** 1 single crochet in the 2nd chain from the hook, then 1 in each chain. Count 13. Put a marker on this side.
2. **Row 2 (wrong side):** chain 1 and turn. 1 single crochet in the first stitch. Then 1 bobble in the next stitch and 1 single crochet in the next. Repeat to the end. You have 6 bobbles.
3. **Row 3:** chain 1 and turn. 1 single crochet in each stitch and in the top of each bobble. Count 13.
4. **Row 4 (wrong side):** chain 1 and turn. 1 single crochet in the first 2 stitches. Then 1 bobble and 1 single crochet, 5 times. End with 1 more single crochet. You have 5 bobbles, and they sit between the ones below.
5. **Row 5:** the same as row 3.

Repeat rows 2 to 5.

\`\`\`
Row 1 (RS): Sc in 2nd ch from hook and in each ch across, turn. (13)
Row 2 (WS): Ch 1, sc, (bo, sc) x 6, turn. (13)
Row 3: Ch 1, sc in each st across, turn. (13)
Row 4 (WS): Ch 1, sc in first 2 sts, (bo, sc) x 5, sc, turn. (13)
Row 5: As row 3. (13)
\`\`\`

:: image /learn/stitches/chart-bobble.webp | Chart of a bobble stitch sample with bobbles in rows 2 and 4 | The chart for this sample. The bobbles in row 4 sit between the bobbles in row 2.

## How to make them pop

- Pull each loop up to the same height. Uneven loops make a lumpy bobble.
- Make the single crochet after each bobble a little snug.
- On the next row, push the bobble through with your finger before you work on.

> tip: If 5 is hard to pull through, turn your hook to face down, or pull through a few loops at a time. The bobble will look the same.

## Common mistakes

| What you see | Why | What to do |
| The bobble is flat | It is on the other side | Turn your work and push it through |
| Every bobble is on the back | You made them on the right side | Make them on wrong side rows |
| There are more stitches each row | You worked into the bobble twice | 1 stitch in the top of each bobble |
| There is a hole beside the bobble | The next stitch is loose | Make the next single crochet snug |
| The piece pulls in | The bobbles use up width | Try a hook one size bigger |

## Bobble, puff or popcorn?

All three are raised dots, and patterns sometimes mix up the names. So always check the stitch notes.

- **Bobble:** several half-finished double crochets, closed together. Firm and round.
- **Puff:** long loops pulled up in one stitch, closed together. Softer and flatter.
- **Popcorn:** finished double crochets that you gather with your hook at the end. It stands out the most.

## Questions people ask

### How many double crochets are in a bobble?

Five is the most common number. Some patterns use 3 or 4, mostly with thick yarn. Your pattern will say.

### Does the bobble stitch use more yarn?

Yes, quite a lot more than plain rows. Each bobble is nearly 5 stitches in one place, so buy extra yarn.

### Can I make bobbles in the round?

Yes. The right side always faces you in the round, so push each bobble to the front with your finger as you go.

### Do I need to chain 1 after a bobble?

Only if your pattern says so. In this guide, the single crochet closes it.`,
  },
  {
    slug: "puff-stitch-crochet",
    title: "Puff stitch crochet: a soft, easy stitch for beginners",
    excerpt:
      "A puff stitch is made of long loops pulled up in the same stitch. Yarn over and pull up a loop 3 times, until you have 7 loops on your hook. Pull through all 7, then chain 1 to close it.",
    topicSlug: "techniques",
    teaches: ["half-double-crochet", "single-crochet", "chain", "working-in-rows"],
    tags: ["texture", "stitch patterns"],
    seoTitle: "Puff Stitch Crochet: Step by Step for Beginners",
    seoDescription:
      "Learn the crochet puff stitch in 5 easy steps. Pull up 3 long loops, close them together and chain 1. Includes a practice piece and fixes for snagged loops.",
    coverImageUrl: "/learn/covers/guides/puff-stitch-crochet.jpg",
    coverImageAlt: "A crochet chart of puff stitches in pink above a lilac row",
    body: `It is soft, squishy and quick. It looks lovely on scarves, baby blankets, hats and flowers. Patterns write it as \`puff\`, \`ps\` or \`puff st\`.

## At a glance

| Puff stitch | In short |
| What it is | 3 long loops closed together in 1 stitch |
| Short name | puff, ps or puff st |
| Loops before you close | 7 (some patterns use 9 or 11) |
| To finish it | Chain 1 |
| Starting chain here | 14, for 13 stitches |
| Good for | Scarves, headbands, blankets, flowers |

## What you need

- Soft, smooth medium yarn. Yarn that splits will catch on the hook
- The hook size on your yarn label, or one size bigger

If you can make a [half double crochet](/blog/how-to-half-double-crochet), you already know the first move.

## How to make one puff stitch

1. **Over and in.** Yarn over and put your hook in the stitch.
2. **Up, nice and tall.** Yarn over and pull up a long loop. You have 3 loops.
3. **Do it again in the same stitch.** Now you have 5 loops.
4. **And once more.** Now you have 7 loops.
5. **Close it.** Yarn over and pull through all 7 loops. Then chain 1 to lock the top.

:: image /learn/stitches/loops-7.webp | A gold crochet hook with seven long pink loops on it | Before you close the puff, you should have 7 loops on your hook.

That small chain 1 at the end is part of the puff. It holds the top closed, so don't count it as a stitch.

## How big should it be?

The number of loops changes how full the puff looks. Your pattern will tell you which one it wants.

| Times you pull up a loop | Loops on your hook | How it looks |
| 3 | 7 | Light and flat |
| 4 | 9 | Round, the size many patterns use |
| 5 | 11 | Big and very full |

Start with 7 while you are learning. It is the easiest one to pull through.

## Make a small practice piece

US terms. Chain 14.

1. **Row 1:** 1 single crochet in the 2nd chain from the hook, then 1 in each chain. Count 13.
2. **Row 2:** chain 2 and turn. This chain does not count. Make 1 half double crochet in the first stitch.
3. Make 1 puff in the next stitch. Then chain 1 and skip 1 stitch. Repeat until 2 stitches are left.
4. Make 1 puff in the next stitch and 1 half double crochet in the last. You have 6 puffs.
5. **Row 3:** chain 1 and turn. Make 1 single crochet in each stitch, in the top of each puff and in each gap between puffs. Count 13.

Repeat rows 2 and 3.

\`\`\`
Row 1: Sc in 2nd ch from hook and in each ch across, turn. (13)
Row 2: Ch 2, hdc in first st, *puff in next st, ch 1, skip 1 st; repeat from * to last 2 sts, puff in next st, hdc in last st, turn. (6 puffs)
Row 3: Ch 1, sc in each st, puff and ch-1 gap across, turn. (13)
\`\`\`

:: image /learn/stitches/chart-puff.webp | Chart of a puff stitch sample with six puffs in one row | The chart for this sample. There is a chain between the puffs, so they have room to open.

> tip: Row 3 is where people lose stitches. Count to 13 before you start the next row of puffs.

## How to get full, even puffs

- **Pull the loops up tall.** They should be about as high as a double crochet. Short loops make a flat, tight puff.
- **Keep them the same height.** Hold the loops on the hook with your finger while you pull up the next one.
- **Relax your yarn hand.** The last pull has to go through a lot of yarn.

## Common mistakes

| What you see | Why | What to do |
| The hook gets stuck in the loops | The loops are tight | Pull them up taller and turn the hook to face down |
| The puff looks thin | The loops are short | Pull them up to the height of a double crochet |
| The top is open | The closing chain is missing | Chain 1 after you pull through |
| One loop hangs out | The hook missed it | Undo the puff and close it again |
| The count changes each row | You missed a gap or a puff | Count 13 at the end of row 3 |

## Puff or bobble?

They look alike in photos, but they feel different.

- A **puff** is made of long, loose loops. It is soft and you can see the strands. It looks much the same on both sides.
- A **bobble** is made of half-finished double crochets. It is firmer and rounder, and it pops out on one side. See [bobble stitch](/blog/bobble-stitch-crochet).

If your pattern only shows a picture, look at the strands. Long smooth strands usually mean a puff.

## What can I make with it?

Puffs look best where they have a little space around them. Try them on a scarf, a soft headband, the edge of a blanket or a flower with 5 or 6 petals. They are not the best choice for bags or toys, because the long loops can catch on things.

## Questions people ask

### Is the puff stitch good for beginners?

Yes, once you can keep an even row. There is only one new idea: pulling up tall loops.

### Does it use a lot of yarn?

Yes. The long loops need more yarn than plain stitches, so buy a little extra.

### Is it the same as a half double crochet cluster?

Very nearly. The first move is the same, and then you repeat it in the same stitch. Your pattern's stitch notes are the ones to follow.

### Why does my pattern say 9 loops?

It wants a fuller puff. Pull up a loop 4 times instead of 3. You can check other short names on the [abbreviations page](/resources/abbreviations).`,
  },
  {
    slug: "front-post-back-post-double-crochet",
    title: "Front post and back post double crochet, made simple",
    excerpt:
      "A post stitch is a normal double crochet, but your hook goes around the body of the stitch below, not into the top. From the front, the stitch stands out. From the back, it sinks in. Use both together and you get ribbing.",
    topicSlug: "techniques",
    teaches: ["double-crochet", "working-in-rows"],
    tags: ["texture", "ribbing"],
    seoTitle: "Front Post and Back Post Double Crochet for Beginners",
    seoDescription:
      "Learn front post and back post double crochet step by step. See where your hook goes, how to make stretchy ribbing, and how to keep the ribs lined up.",
    coverImageUrl: "/learn/covers/guides/front-post-back-post-double-crochet.jpg",
    coverImageAlt: "A crochet chart of ribbing with front post and back post stitches",
    body: `Patterns write them as \`FPdc\` and \`BPdc\`. They look advanced, but there is only one new thing to learn: where your hook goes.

## At a glance

| Post stitches | In short |
| What it is | Double crochet worked around the stitch below |
| Short names | FPdc and BPdc (UK: FPtr and BPtr) |
| Front post | Hook goes front, back, front. The stitch stands out |
| Back post | Hook goes back, front, back. The stitch sinks in |
| Starting chain here | 14, for 12 stitches |
| Good for | Ribbing, cables, hat brims, cuffs |

## What is the post?

Every stitch has a top and a body. The top is the little V you usually work into. The **post** is the body, the tall part that stands under the V.

Double crochet has a long post, so there is plenty of room for your hook. That is why most post stitches use it. If you need a reminder, here is [how to double crochet](/blog/how-to-double-crochet).

## How to make a front post double crochet

1. Yarn over.
2. Look at the next stitch in the row below. Put your hook in on the right side of its post, from **front to back**.
3. Bring the tip out again on the left side of the post, from back to front. The post now sits **in front of** your hook.
4. Yarn over and pull up a loop. You have 3 loops.
5. Finish it like any double crochet: pull through 2, then pull through 2.

The stitch stands out toward you, like a small column.

If you are left-handed, swap right and left. Everything else is the same.

## How to make a back post double crochet

1. Yarn over.
2. Put your hook in from the back of your work, on the right side of the post, from **back to front**.
3. Take it across the front of the post and out to the back again on the left side. The post now sits **behind** your hook.
4. Yarn over and pull up a loop. You have 3 loops.
5. Pull through 2, then pull through 2.

The stitch sinks away from you.

| | Front post (FPdc) | Back post (BPdc) |
| Hook starts at | The front | The back |
| The post sits | In front of your hook | Behind your hook |
| The stitch | Stands out | Sinks in |

> tip: Bend the edge of your work toward you for a back post stitch. It is much easier to see where the hook comes out.

## Make a small piece of ribbing

US terms. Chain 14. The turning chain does not count as a stitch.

1. **Row 1:** 1 double crochet in the 3rd chain from the hook, then 1 in each chain. Count 12.
2. **Row 2:** chain 2 and turn. 1 double crochet in the first stitch. Then 1 front post and 1 back post, 5 times. End with 1 double crochet in the last stitch. Count 12.
3. Repeat row 2 until it is as long as you like.

\`\`\`
Row 1: Dc in 3rd ch from hook and in each ch across, turn. (12)
Row 2: Ch 2 (does not count), dc in first st, (FPdc, BPdc) x 5, dc in last st, turn. (12)
\`\`\`

:: image /learn/stitches/chart-post.webp | Ribbing chart where columns of front post and back post stitches line up | Two rows of ribbing, seen from the front. The columns that stand out and the ones that sink in stay in line.

## How to keep the ribs lined up

When you turn your work, everything flips. A stitch that stood out on one side sinks in on the other. So don't try to remember what you did in the last row. Just look.

- If the stitch below **stands out** toward you, make a **front post** stitch around it.
- If the stitch below **sinks in**, make a **back post** stitch around it.

After 3 or 4 rows you will see clear columns and you can stop counting.

## The stitch behind the post

When you work around a post, the top of that stitch stays empty. It sits behind your new stitch. Leave it there. If you work into it as well, you add a stitch, and your piece gets wider.

This is the most common mistake with post stitches. If your count grows, look for a place where you used both the post and the top.

## Common mistakes

| What you see | Why | What to do |
| The piece gets wider | You worked into the top as well as the post | Skip the empty top behind each post stitch |
| The ribs move sideways | You started with the wrong stitch after turning | Match what you see: out is front, in is back |
| There are gaps between the ribs | The loop was pulled up too high | Pull it up only to the height of the row |
| The edge is untidy | You used a post stitch at the end | Make a plain double crochet at both edges |
| The rows look short | Post stitches start lower down | This is normal. Add a row if you need more length |

## Where you will use them

- **Hat brims, cuffs and waistbands,** because ribbing stretches and springs back.
- **Cables,** which are front post stitches made in a different order.
- **Waffle stitch,** where front post stitches make the raised squares.
- **Flowers and baskets,** where a round of post stitches makes a clean edge.

## Questions people ask

### What are they called in UK patterns?

Front post treble and back post treble, or FPtr and BPtr. A US double crochet is a UK treble. Our [abbreviations page](/resources/abbreviations) explains the difference.

### Can I work post stitches in the first row?

No. You need a row of normal stitches first, so there is a post to work around.

### Can I use other stitches?

Yes. You can work half double crochet and taller stitches around a post too. Single crochet has a very short post, so it is fiddly.

### Do post stitches use more yarn?

A little more. The fabric is thicker and warmer, and each row is slightly shorter than plain double crochet.`,
  },
  {
    slug: "waffle-stitch-crochet",
    title: "Waffle stitch crochet: an easy 2-row pattern",
    excerpt:
      "Waffle stitch is made of double crochet and front post double crochet. The post stitches stand up and make little squares, like a waffle. You start with a multiple of 3 chains plus 2, and then you repeat two easy rows.",
    topicSlug: "techniques",
    teaches: ["double-crochet", "working-in-rows"],
    tags: ["texture", "stitch patterns", "blankets"],
    seoTitle: "Waffle Stitch Crochet: Easy 2-Row Pattern for Beginners",
    seoDescription:
      "Make the crochet waffle stitch with just two rows to repeat. Learn how many chains to start with, how to line up the squares and how to fix mistakes.",
    coverImageUrl: "/learn/covers/guides/waffle-stitch-crochet.jpg",
    coverImageAlt: "A crochet chart of waffle stitch with raised pink stitches and lilac double crochet",
    body: `The fabric is thick, warm and full of texture. It is a favorite for blankets, dishcloths and cushions.

## At a glance

| Waffle stitch | In short |
| What it is | Double crochet with raised post stitches |
| Starting chain | A multiple of 3, plus 2 |
| Rows to repeat | 2 (rows 2 and 3) |
| Stitches you need | Double crochet and front post double crochet |
| Turning chain | Chain 2, not counted as a stitch |
| Good for | Blankets, dishcloths, cushions |

## What you need

- Medium yarn. Cotton is best for dishcloths, and a soft yarn is best for blankets
- The hook size on your yarn label, or one size bigger, because the fabric is thick
- A stitch marker

You need two stitches: [double crochet](/blog/how-to-double-crochet) and [front post double crochet](/blog/front-post-back-post-double-crochet). In a front post stitch, your hook goes around the body of the stitch below, from front to back to front again.

## How many chains do I need?

Chain any multiple of 3, then add 2.

| Chain | Stitches in each row | Good for |
| 17 | 15 | This practice piece |
| 32 | 30 | A dishcloth |
| 122 | 120 | A small blanket |

The size depends on your yarn and hook, so make the small piece first and measure it.

## The waffle stitch pattern

US terms. The turning chain does not count as a stitch. For the practice piece, chain 17.

1. **Row 1:** 1 double crochet in the 3rd chain from the hook, then 1 in each chain. Count 15.
2. **Row 2:** chain 2 and turn. 1 double crochet in the first stitch. Then 1 front post, 2 double crochet. Repeat until 2 stitches are left. End with 1 front post and 1 double crochet. Count 15.
3. **Row 3:** chain 2 and turn. 1 double crochet in the first stitch. Then 1 double crochet, 2 front post. Repeat until 2 stitches are left. End with 2 double crochet. Count 15.

Repeat rows 2 and 3. Finish with a row 2, so the last squares are complete.

\`\`\`
Row 1: Dc in 3rd ch from hook and in each ch across, turn. (15)
Row 2: Ch 2, dc in first st, *FPdc in next st, dc in next 2 sts; repeat from * to last 2 sts, FPdc, dc, turn. (15)
Row 3: Ch 2, dc in first st, *dc in next st, FPdc in next 2 sts; repeat from * to last 2 sts, dc in last 2 sts, turn. (15)
\`\`\`

:: image /learn/stitches/chart-waffle.webp | Waffle stitch chart with front post stitches in pink and plain double crochet in lilac | The chart. Pink is a front post stitch and lilac is a plain double crochet. Row 2 has single post stitches, and row 3 has pairs.

## An easy way to remember it

Look at the row below before each stitch.

- In **row 2**, put a front post stitch around each stitch that already stands out toward you. Make a plain double crochet in the two stitches between.
- In **row 3**, it is the other way round. The stitches that stood out now sink in, so they get a plain double crochet. The two between them get front post stitches.

The first row 2 is the only time you can't see it yet, because row 1 is all plain. Count that one with care, and the rest will show you the way.

:: image /learn/stitches/dc-height.webp | Pink double crochet stitches with tall bodies on a lilac piece | The tall body of each double crochet is the post. Your hook goes around it for a front post stitch.

## Which side is the front?

The side facing you in row 2 is the front, with deep squares. The back is flatter, with soft lines. Put a marker on the front, so you don't have to guess.

## How to keep the edges straight

Every row starts and ends with a plain double crochet. Never use a post stitch at the edge, because it leaves a gap.

Count 15 at the end of each row. If you have 14, you probably missed the last double crochet. If you have 16, look for an empty stitch top behind a post stitch that you worked into by mistake.

## Common mistakes

| What you see | Why | What to do |
| The squares don't line up | You mixed up row 2 and row 3 | Row 2 has single post stitches. Row 3 has pairs |
| The piece gets wider | You worked into the top behind a post stitch | Skip the top behind each post stitch |
| The waffle looks flat | Your hook went into the top, not around the post | Go around the body of the stitch |
| It feels very stiff | Your hook is too small | Try one or two sizes bigger |
| The edge has gaps | A post stitch was used at the edge | Use a plain double crochet at both ends |

> tip: Waffle stitch uses more yarn than plain double crochet, because the post stitches add a second layer. Buy one ball more than you think you need.

## Questions people ask

### Is waffle stitch good for beginners?

It is a good second project. Learn double crochet first, make a small square, and then try this.

### Why do some patterns chain a different number?

Some count the turning chain as a stitch, so row 1 starts in the 4th chain. The result looks the same. Follow one pattern from start to finish and don't mix two.

### Can I change colors?

Yes. Change at the end of a row, on the last pull of the last stitch. Two rows of each color look neat. See [how to change colors](/blog/how-to-change-colors-in-crochet).

### Is it good for baby blankets?

Yes. It is thick and has no big holes. Use a soft yarn that can go in the washing machine, and don't leave loose ends.`,
  },
];
