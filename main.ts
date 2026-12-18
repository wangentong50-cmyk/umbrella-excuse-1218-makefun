import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I didn't vanish, I retired mid-shift: you left me dripping in a taxi, a stranger adopted me by the door, and frankly my ribs were tired of being your personal lightning rod for weather you had already checked on an app.";
const MAX_CHARS = 280;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  if (!/^I /.test(text)) throw new Error("entry must speak in the umbrella's own voice");
  if (!/taxi|ribs/i.test(text)) throw new Error("entry must keep its concrete details");
}

function checkMargin(text: string, limit: number): void {
  const margin = limit - text.length;
  if (margin < 0) throw new Error(`over limit by ${-margin} chars`);
  console.log(`margin: ${margin} chars under the ${limit} limit`);
}

validate(ENTRY);
checkMargin(ENTRY, MAX_CHARS);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${ENTRY.length} chars to ${out}`);
