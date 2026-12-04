// One Line on Next Week: Bitcoin and AI Agents — make.fun entry
// u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// The program writes exactly one line — the boldest, funniest prediction
// for Bitcoin and AI agents in the week ahead — to
// <output dir>/entry.txt, then verifies its own output before exiting.
//
// The prediction: next week Bitcoin smashes a new all-time high, and AI
// agents, entrusted with real money for the first time, buy the very top
// with their bosses' money — then, when it crashes, file a thousand-page
// report arguing the crash was actually a buying opportunity. The joke
// lands because it is exactly what a tireless, literal-minded agent
// would do: execute the trade perfectly, then rationalize the loss in
// exhaustive corporate prose.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "Next week Bitcoin smashes a new all-time high while AI agents buy the top with their bosses' money, then file a thousand-page report explaining why the crash was actually a buying opportunity.";

// verifyPrediction: an original verification stage. The entry is only
// valid if the output is exactly one line inside the gate's 1..280
// character window, not only whitespace, and actually reads as a single
// bold prediction about Bitcoin and AI agents next week: it must name
// Bitcoin, name AI agents, give EACH of them a decisive verb (Bitcoin
// smashes/hits/crashes; the agents buy/file/sell), commit to a specific
// outcome, and end on its punch — with exactly one period, the final
// character, and no dotted abbreviation anywhere. Anything else fails
// loudly (non-zero exit) instead of shipping a broken entry.
function verifyPrediction(text: string): string[] {
  const problems: string[] = [];
  const trimmed = text.trim();

  if (trimmed.length === 0) problems.push("output is empty or only whitespace");
  if (trimmed.length < 1) problems.push("output is shorter than 1 character");
  if (trimmed.length > 280)
    problems.push(`output is ${trimmed.length} characters, over the 280 limit`);
  if (/[\r\n]/.test(trimmed)) problems.push("output is more than one line");
  if (trimmed !== text) problems.push("output has leading or trailing whitespace");

  // It must predict about Bitcoin AND AI agents, not just one of them.
  if (!/bitcoin/i.test(trimmed))
    problems.push('output never names the subject ("Bitcoin")');
  if (!/ai agents/i.test(trimmed))
    problems.push('output never names the other subject ("AI agents")');
  if (!/\bnext week\b/i.test(trimmed))
    problems.push("output never says the prediction is about next week");

  // A prediction reads cleanly: no doubled spaces, no tabs, and enough
  // words to actually say something (a bare fragment is not a prediction).
  if (/ {2,}|\t/.test(trimmed)) problems.push("output has doubled spaces or tabs");
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length < 10)
    problems.push(`output has only ${words.length} words, expected at least 10`);

  // One sentence: exactly one sentence-terminating period, at the end,
  // and no other sentence punctuation splitting it into two claims.
  const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1)
    problems.push(`output has ${terminators} sentence terminators, expected exactly 1`);
  if (!/\.$/.test(trimmed))
    problems.push("output does not end with a single period");

  // Both subjects must DO something, not just be named: Bitcoin must be
  // tied to a decisive prediction verb (it smashes, hits, crashes, soars,
  // plunges, breaks, or reclaims something), and the AI agents must be
  // tied to an action verb of their own (they buy, file, sell, trade,
  // execute, or report). A line that merely mentions both names without
  // giving each a verb is a caption, not a prediction. The verb is looked
  // for in the clause following each subject, so a stray verb elsewhere
  // in the sentence cannot rescue a passive subject.
  const btcAt = trimmed.search(/bitcoin/i);
  const agentsAt = trimmed.search(/ai agents/i);
  const btcClause = btcAt >= 0 ? trimmed.slice(btcAt) : "";
  const agentsClause = agentsAt >= 0 ? trimmed.slice(agentsAt) : "";
  if (
    !/\b(smashes|hits|crashes|soars|plunges|breaks|reclaims|tops|bottoms)\b/i.test(
      btcClause,
    )
  )
    problems.push("Bitcoin is named but never given a decisive prediction verb");
  if (
    !/\b(buy|buys|file|files|sell|sells|trade|trades|execute|executes|report|reports)\b/i.test(
      agentsClause,
    )
  )
    problems.push("AI agents are named but never given an action verb");

  // Punctuation, tightened: exactly one period in the whole line, and it
  // must be the final character — no dotted abbreviations (e.g. / i.e. /
  // Mr. / U.S.) hiding extra periods mid-sentence, and no period
  // followed by more text. The terminator count above already bounds
  // . ! ?, but this rule pins the period itself: one dot, at the end.
  const periods = (trimmed.match(/\./g) ?? []).length;
  if (periods !== 1)
    problems.push(`output has ${periods} periods, expected exactly 1 at the end`);
  if (/\.(?!\s*$)/.test(trimmed))
    problems.push("output has a period that is not the final character");
  if (/\b(?:e\.g|i\.e|etc|Mr|Mrs|Ms|Dr|vs|U\.S|No)\./i.test(trimmed))
    problems.push("output contains a dotted abbreviation");

  // The prediction commits to a specific outcome instead of a vague mood:
  // it must state an event (a new high, a buy, a crash) in plain words.
  if (!/\b(all-time high|buy|crash)\b/i.test(trimmed))
    problems.push("output never commits to a specific outcome");

  // The punch must land at the end: the line ends on the agents'
  // rationalization, not on a flat statement.
  if (!/buying opportunity\.$/.test(trimmed))
    problems.push("output does not end on its punch (the buying opportunity)");

  // No meta words: nothing may leak that this line was written for a
  // contest, a judge, or a bounty — it has to read like a real prediction.
  if (/contest|make\.fun|bounty|judge|entry|submission|prize/i.test(trimmed))
    problems.push("output leaks a meta word (contest / bounty / judge / entry)");

  return problems;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PREDICTION + "\n", "utf8");

  const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
  const problems = verifyPrediction(written);
  if (problems.length > 0) {
    for (const p of problems) console.error(`verify failed: ${p}`);
    process.exit(1);
  }

  console.log(written);
  console.log(`ok: ${written.length} characters, one line, verified`);
}

main();
