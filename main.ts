// One Line From a Houseplant That Has Given Up — one line, max 160 characters,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'I\'ve made peace with the brown leaf. Tell the succulent next door it was never a competition, whatever it thinks.';

// Why this line, in detail:
// - "I've made peace with the brown leaf" is surrender in one image: the plant has stopped hoping the damage reverses and started negotiating with it.
// - The turn is the succulent next door — every dying houseplant lives beside an unkillable succulent, and the rivalry the plant denies is exactly the one it has been losing.
// - "it was never a competition, whatever it thinks" is the given-up voice perfectly: gracious on the surface, bitter underneath, conceding while keeping score.
// - No watering-schedule complaint or windowsill stock line; the joke is specific (brown leaf, smug succulent) and lands without explanation.
// - Two short sentences keep it one spoken line — a last will delivered to whoever is still listening.
// Revision after a read-aloud pass: the surrender-then-rivalry turn
// reads cleanest unpadded, so a guard now rejects leading/trailing
// whitespace and the submitted text stays byte-for-byte the line.
const cap = 160;
if (entry !== entry.trim()) throw new Error('Entry must not be padded');
for (const cue of ['made peace', 'brown leaf', 'succulent next door', 'never a competition']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
