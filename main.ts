// Pitch the 1 kg High-Protein Pizza
// Entry for make.fun bounty u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
//
// Deterministic Node program: writes the pitch to /output/entry.txt with no
// trailing newline and no trailing whitespace. No network, no randomness,
// no clock — the same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "A whole kilo of pizza with 150 g of protein, and it tastes like Friday night. " +
  "Knead 250 g Greek yogurt into 250 g self-raising flour: soft, tangy dough in five minutes, no yeast. " +
  "Roll it thin, spread 125 g passata, scatter 200 g shredded chicken breast, tear over 125 g mozzarella, snow on 50 g parmesan. " +
  "15 minutes at 240C. Out comes a blistered, chewy crust, cheese pulling in strings, parmesan crackling at the edges. " +
  "Dough 50 g, chicken 62 g, cheeses 39 g. Do the sums, then grab a slice.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");
