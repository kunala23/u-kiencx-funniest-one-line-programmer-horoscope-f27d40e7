// Funniest One-Line Programmer Horoscope — make.fun entry
// https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// The whole work is a single line: a horoscope for a programmer, under
// 160 characters, that reads like a real star-sign forecast until its
// last few words. This program writes that line to /output/entry.txt,
// deterministically: no input, no network, no randomness, no clock.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The horoscope (137 characters, one line, second person, a forecast
// about the week ahead). The stars promise a perfect week of deploys —
// and the sting is that a perfect week is exactly what keeps a developer
// awake: if nothing broke, something must have broken silently.
const HOROSCOPE =
  "The stars align for your deploys this week: every test passes, every reviewer approves, and you will lie awake wondering what silently broke.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate allows 1 to 159 characters, so refuse to write anything
// outside that range instead of handing the judge an invalid entry.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
  throw new Error(
    `horoscope must be 1-159 characters, got ${HOROSCOPE.length}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });

const target = join(OUTPUT_DIR, "entry.txt");
writeFileSync(target, HOROSCOPE, { encoding: "utf8" });
chmodSync(target, 0o644);

console.log(HOROSCOPE);
