// Christmas Day Bitcoin Call — deterministic entry writer.
//
// Writes a tight, evidence-based Bitcoin outlook for Christmas Day 2026
// to /output/entry.txt. The analysis is embedded as a constant: no network
// access, no external binaries, no files read from outside the repository.
// Node 22, standard library only.
//
// Facts are as of 7 Dec 2026 (checked against live market sources while
// building): BTC ~$47,000, weekend low $40,953 (lowest since Jan 2024),
// -21% on the week, -63% from the ~$126,000 Oct 2025 peak; Fed 25bp hike
// on 9 Dec ~99% priced (CME FedWatch); record $6.2bn US spot ETF outflows
// in November; 29 Oct Binance hack ($6.3bn affected); stablecoin supply
// ~$278bn.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin trades near $47,000 on 7 Dec, up ~7% in 24 hours after a weekend flush to $40,953, its lowest since January 2024. " +
  "It is down 21% in a week and 63% from its ~$126,000 peak of October 2025. " +
  "Three drivers decide the next 18 days. " +
  "(1) The Fed: a 25bp hike on 9 Dec is ~99% priced (CME FedWatch), so the 2027 guidance, not the hike, is the event. " +
  "(2) Flows: US spot ETFs lost a record $6.2bn in November, with redemptions on 18 of 20 sessions; the bid returns only when outflows stop. " +
  "(3) Confidence: the 29 Oct Binance hack ($6.3bn affected) and AI-encryption fears drove the panic, and stablecoin supply has shrunk to $278bn. " +
  "Call: $44,000-$52,000 on Christmas Day, central $48,000, confidence 55%. " +
  "Invalidation: a daily close below $41,000 opens $35,000.";

// The gate requires /output/entry.txt to be UTF-8 text of 1-800 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800) {
  throw new Error(`entry is ${chars} characters, outside the 1-800 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ENTRY, "utf8");

// Read-back verification: the written file must match ENTRY exactly.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt read-back does not match ENTRY");
}
console.log(`wrote ${outputDir}/entry.txt (${chars} characters)`);
