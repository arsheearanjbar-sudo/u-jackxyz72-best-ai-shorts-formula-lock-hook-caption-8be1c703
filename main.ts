import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One compact, repeatable formula for AI Shorts (60s or under), applied
// beat by beat to "I Let My AI Farm a Testnet While I Slept".
const ENTRY =
  "H: 06:00 alarm, wallet +$41; 'My AI farmed while I slept.' Loop $? " +
  "C: word-by-word bold bottom; $ green=money. " +
  "R: 8 rehook, 16 fail, 24 payoff 29 loop " +
  "X: 02:00 swap, 03:30 stake, 05:00 claim; gas fail; +$41 tomorrow? " +
  "T: Runway/ElevenLabs/CapCut 9:16 30fps " +
  "S: same locks nightly";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside the output directory, never the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const file = join(outDir, "entry.txt");
writeFileSync(file, ENTRY, "utf8");
chmodSync(file, 0o644);
