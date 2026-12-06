import { writeFileSync, mkdirSync } from "node:fs";
// Nightshift tagline: names what it measures (x402 agent payments, counted on-chain) + the honesty angle (corrections published). Judge: crypto-dev persona, under 15 words, top 3 paid.
const entry = "Nightshift counts x402 agent payments on-chain, corrections published.";
// Gate guard (kit: /output/entry.txt must be 1-100 UTF-8 chars): refuse to write an out-of-gate entry.
if ([...entry].length < 1 || [...entry].length > 100) throw new Error(`entry length ${[...entry].length} outside gate 1-100`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
