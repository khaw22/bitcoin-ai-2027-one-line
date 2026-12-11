// bitcoin-ai-2027-one-line: a program/v1 entry for make.fun
// "One Line for 2027: Bitcoin and AI".
// Writes one honest, checkable prediction to /output/entry.txt.
// Gate: UTF-8, 1-200 chars, not only whitespace, one line.
// No trailing newline: ties break toward fewer bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The forecast, with its confidence stated plainly (~65%, not a
// guarantee) and two claims the end of 2027 can prove right or
// wrong: (1) AI agents paying for APIs mostly in stablecoins rather
// than Bitcoin — agents need dollar-denominated, predictable unit
// costs for metered services, so the payment rail is unlikely to be
// a volatile reserve asset; (2) BTC still ending 2027 above $100k.
// The interaction: Bitcoin's role around agents is the reserve
// behind them, not the pocket money they spend.
const LINE =
  "~65%: by Dec 2027, AI agents will pay for APIs mostly in stablecoins, not Bitcoin — yet BTC ends 2027 above $100k: the reserve behind agents, not pocket money for bots.";

// Self-check the gate the sealed scorer applies: UTF-8 text of
// 1-200 characters, not only whitespace, exactly one line. Throws
// instead of writing an invalid entry.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200 || text.trim().length === 0 || text.includes("\n")) {
    throw new Error(`gate failed: entry is ${chars} chars`);
  }
}
assertGate(LINE);

const out = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
