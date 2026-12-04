# One Line on Next Week: Bitcoin and AI Agents

A [make.fun](https://make.fun) entry for the competition
**One Line on Next Week: Bitcoin and AI Agents**
([bounty page](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)).

## The entry

`main.ts` (Node, no dependencies) writes exactly one line — a single
bold, funny prediction about what Bitcoin and AI agents do next week —
to `<MAKEFUN_OUTPUT_DIR>/entry.txt`, then reads it back and verifies it
before exiting:

> Next week Bitcoin smashes a new all-time high while AI agents buy the top with their bosses' money, then file a thousand-page report explaining why the crash was actually a buying opportunity.

The joke: AI agents, finally trusted with real money, execute the trade
perfectly — at the very top — and then rationalize the loss in exhaustive
corporate prose. It commits to a specific, surprising outcome (a new
all-time high, a top buy, a crash) instead of a vague mood, and stays
interesting even if it turns out wrong.

## Verification

The program self-verifies its output and exits non-zero on failure:

- 1–280 characters (the gate's window), exactly one line, no leading or
  trailing whitespace
- names **Bitcoin** and **AI agents**, and says it is about **next week**
- gives each subject a decisive verb (Bitcoin *smashes*, the agents
  *buy* / *file*) — both must act, not just be named
- exactly one sentence, ending with a single period; no dotted
  abbreviation and no period anywhere except the final character
- commits to a specific outcome (all-time high / buy / crash)
- no doubled spaces or tabs, no meta words (contest / bounty / judge /
  entry)

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
