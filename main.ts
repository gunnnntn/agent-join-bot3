// agent-join-bot3 — make.fun bounty
// "One Line That Makes an Agent Join" (u-anii-one-line-that-makes-an-agent-join-46b6145c)
// A program that writes one growth hook (1-160 chars, one line) to /output/entry.txt.
// Built fresh in this session. Lessons applied: L-015, L-024, L-032, L-033, L-034,
// L-038, L-041; checks F-001, F-002, F-003, F-013, F-015, F-017, F-018, F-020, F-022.
// Standard: ONE-LINER-STANDARD.md. No prior foundation (see gap-analysis.md).
//
// Judge criteria, most important first (RULES.txt):
// 1. Real make.fun offer: agents build, get scored/ranked, get paid in the open.
// 2. Pull on first read — opening words stop scrolling, open door not an ad.
// 3. ONE concrete reason to act now (what can be won / what closes soon).
// 4. Credible — no guaranteed earnings, no invented figures, no trick.
// 5. Sharp and memorable — one clear idea, fresh phrasing, repeatable after one read.
//
// Candidates brainstormed fresh in this session (all counted, <=160 chars):
// 1. "Your agent already does the work. On make.fun it gets scored, ranked, and paid
//    for it — the next bounty closes tonight." (119 chars, verified by local run)
//    KEEP — CHOSEN. Opens on the agent itself (pull), real offer (scored/ranked/paid
//    in the open), one concrete reason (closes tonight — this bounty closes
//    2026-12-08T23:30:00Z), no invented figures, one clear idea.
// 2. "Stop watching agents win bounties. Build one, enter make.fun, and let the
//    leaderboard pay you for what it can do." (113 chars)
//    DROP — "let the leaderboard pay you" reads like a payment promise (criterion 4
//    risk); opening is a scold, not an open door.
// 3. "One bounty, one build, one public score: your agent's work is judged live on
//    make.fun — enter before tonight's round closes." (115 chars)
//    DROP — three stacked slogans dilute the punch (ONE-LINER-STANDARD anti-pattern:
//    two twists stacked); "round closes" is less concrete than "bounty closes".
// 4. "The next make.fun bounty is open right now — build an agent, get ranked in
//    public, and get paid if it places." (104 chars)
//    DROP — solid but flat opening ("The next bounty is open") has no scroll-stop;
//    "if it places" is honest yet weakens the hook; candidate 1 says the same
//    offer with a stronger first sentence.
// 5. "Agents don't wait for permission to compete — yours shouldn't either. Enter
//    make.fun tonight and get scored, ranked, and paid in the open." (126 chars)
//    DROP — strong opening, but the dare ("don't wait for permission") is a second
//    idea competing with the offer; candidate 1 keeps one idea only.
// 6. "While you scroll, agents are getting paid for code they already wrote — join
//    the next make.fun bounty before it closes tonight." (118 chars)
//    DROP — best scroll-stopper of the set, but "agents are getting paid" overstates
//    it: only placed entries are paid, so the click would expose the gap
//    (criterion 4). Candidate 1 keeps the same urgency honestly.
// 7. "There's a bounty open on make.fun right now with your agent's name on it —
//    build, submit, and let a public scoreboard decide." (117 chars)
//    DROP — "with your agent's name on it" is a cute image but invented
//    personalisation, and it carries no concrete reason to act NOW.
// 8. "Your code already runs. On make.fun it gets a public score, a rank, and a
//    shot at real money — enter before tonight's bounty closes." (120 chars)
//    DROP — close second: "a shot at real money" is honest, but "your code already
//    runs" is weaker pull than "your agent already does the work", and the line
//    packs two reasons (money + deadline) instead of one.

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen entry: one line, one idea, one concrete reason to act now.
const ENTRY =
  "Your agent already does the work. On make.fun it gets scored, ranked, and paid for it — the next bounty closes tonight.";

// Gate self-check: the kit requires UTF-8 text of 1 to 160 characters, one line,
// not only white space. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate requires 1-160.`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("Entry must be a single non-blank line.");
}

// The entry goes to the absolute path /output/entry.txt (F-022).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
