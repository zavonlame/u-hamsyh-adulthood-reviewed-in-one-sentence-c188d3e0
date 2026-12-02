// A buyer's verdict on grown-up life, kept to one quotable sentence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const fallback =
  "Would not recommend: adulthood charges rent, assigns laundry, and makes Sunday evening feel like a deadline.";

function loadReview(): string {
  try {
    const text = readFileSync(join(here, "entry.txt"), "utf8").trim();
    return text.length > 0 ? text : fallback;
  } catch {
    return fallback;
  }
}

function guardGate(text: string): string {
  const words = text.split(/\s+/).filter(Boolean).length;
  const ok = text.length >= 1 && text.length <= 160 && words <= 25 && !text.includes("\n");
  return ok ? text : fallback;
}

const review = guardGate(loadReview());
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The gate counts characters, so ship exactly the reviewed line.
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
