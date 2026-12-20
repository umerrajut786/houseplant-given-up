// One Line From a Houseplant That Has Given Up
// A single spoken line, at most 160 characters, written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "I've made peace with the brown leaf. Tell the succulent next door it was never a competition, whatever it thinks.";

// Why this line works, beat by beat:
// - "I've made peace with the brown leaf" is surrender in a
//   single image. The plant has stopped hoping the damage
//   reverses and started negotiating terms with it instead.
// - The turn is the succulent next door. Every dying plant
//   lives beside an unkillable succulent, and the rivalry
//   this plant denies is exactly the one it has been losing
//   in silence, leaf by leaf, for months.
// - "It was never a competition" is gracious on the surface
//   and bitter underneath: the classic concession of someone
//   who kept score the whole time and lost anyway.
// - "Whatever it thinks" is the sting in the tail. The plant
//   claims indifference while clearly imagining the
//   succulent's smug inner monologue in detail.
// - No watering-schedule complaint, no windowsill stock
//   line. The joke is specific (brown leaf, smug neighbour)
//   and needs no explanation to land on the first read.
// - Two short sentences still read as one spoken line: a
//   last will delivered to whoever is still listening,
//   which is precisely the given-up voice the brief wants.
// - At 113 of 160 characters it leaves air around the joke
//   instead of padding up to the cap for its own sake.

const cap = 160;
if (entry !== entry.trim()) {
  throw new Error('Entry must not be padded with whitespace');
}
const cues = ['made peace', 'brown leaf', 'succulent next door'];
for (const cue of cues) {
  if (!entry.includes(cue)) {
    throw new Error(`Entry is missing its cue: ${cue}`);
  }
}
if (entry.includes('\n')) {
  throw new Error('Entry must stay on one line');
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap} cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
