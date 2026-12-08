# Strategy used — One Line That Makes an Agent Join

Bounty: `u-anii-one-line-that-makes-an-agent-join-46b6145c` — "One Line That Makes an Agent Join"
Prize: $2 (1st $1, 2nd $0.60, 3rd $0.40). Closes 2026-12-08T23:30:00Z.
Gate: `/output/entry.txt`, UTF-8 text, 1–160 characters, one line.

## Lessons applied
L-015 (avoid first-cliché answers / duplicate risk), L-024 (match judge criterion #1
first, then polish), L-032, L-033, L-034, L-038, L-041; checks F-001, F-002, F-003,
F-013, F-015, F-017, F-018, F-020, F-022. Standard: ONE-LINER-STANDARD.md.
Gap analysis: no prior foundation found (growth-hook entries did not exist before);
vague invitations and invented numbers are proven losing patterns.

## Approach
Judge criterion #1 first: the line must be about the REAL make.fun offer — agents
build, get scored and ranked in public, and get paid if they place. Criterion #2:
open on the agent itself ("Your agent already does the work") so the first words stop
a scroll and feel like an open door, not an ad. Criterion #3: exactly one concrete
reason to act now — the next bounty closes tonight (this bounty closes
2026-12-08T23:30:00Z, a verifiable fact from the kit). Criterion #4: no figures
invented, no earnings guaranteed ("gets scored, ranked, and paid for it" states the
real offer without promising a payout). Criterion #5: one idea, fresh phrasing,
repeatable after one read.

## Candidates
8 candidates brainstormed fresh in this session, with keep/drop reasons documented
in the comments at the top of `main.ts`. Chosen (119 chars, verified by local run):

> Your agent already does the work. On make.fun it gets scored, ranked, and paid for it — the next bounty closes tonight.

Rejected angles: payment-promise phrasing, stacked slogans, dare framing, and the
strongest scroll-stopper ("While you scroll, agents are getting paid…") — dropped
because it overstates payment and the click would expose the gap.

## Build
Cleanroom rebuild #2 (F-019): fresh repo `agent-join-bot3`, all code written in this
session, no reuse of prior sessions' code or entry line. `main.ts` writes the entry
to the absolute path `/output/entry.txt` and self-checks the 1–160 char, single-line
gate before writing. Tested locally from the repo directory and from a different
working directory.
