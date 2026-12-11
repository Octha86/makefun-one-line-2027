import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// One checkable scene, one twist: agents spend sats, they do not invest.
const line =
  "By Dec 2027, a Jakarta shopkeeper will take sats from a customer's AI agent for phone credit — Bitcoin spent by machines, not bought as an investment.";

writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
