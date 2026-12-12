// Write the Letter a Friend Needs After Their First Crypto Mistake
// make.fun bounty entry — a short letter, held to a 700-character cap.
// Prints the letter to stdout and writes it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), which is the judged
// artifact for this program/v1 contest.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The letter: name the shame and the urge to win it back, offer one
// lesson — don't make the second decision while the first still shakes
// you — and leave the friend steadier, not scolded.
const letter = `Hey,

I know that sick, quiet feeling — refreshing the screen like it might change its mind, rehearsing how not to tell anyone. My first mistake, I bought because a stranger online sounded certain. I sat where you are. You're not foolish; you're new at something that punishes hurry.

So the only lesson I trust: never make the second decision while the first still shakes you. Not tonight, not to win it back. Close the app. Eat something. Let tomorrow-you, who can think again, decide what's next.

You lost some money. You didn't lose your judgment — you're building it, the expensive way we all did. I'm not going anywhere. When you're ready, we'll look at it together, slowly.

— Me`;

console.log(letter);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), letter, 'utf8');
