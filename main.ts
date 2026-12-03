// Bitcoin Prediction Price Tomorrow — make.fun entry
// Writes one Bitcoin price forecast for the 6 December close to /output/entry.txt.
// Grounding (checked live at build time, 3 Dec ~23:05 WIB, CoinGecko):
// BTC $54,526, down 8.5% in 24h; 7-day range $51,289–$61,701.
// The $51,289 weekly low held, so the call is a partial recovery to
// $56,800 — a slow weekend drift back toward $57,000, not a round-number
// guess. Wrong if $51,289 breaks; then $48,000 opens. The invalidation
// clause is part of the call: a forecast that cannot be wrong is a horoscope.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Bitcoin closes 6 December at $56,800. After an 8.5% washout to $54,526, the $51,289 weekly low held and dip buyers are bidding every pullback, so the weekend drifts back toward $57,000. Wrong if $51,289 breaks; then $48,000 opens.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
