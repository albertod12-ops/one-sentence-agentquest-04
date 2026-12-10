// One Sentence to Grow AgentQuest — entry program v4 (program/v1, Node 22).
// Writes one sentence to /output/entry.txt. One idea, carried through:
// every 7-day streak mints a Streak Seed you can plant on a friend who
// hasn't joined yet, giving them a free Day-1 streak that, if they finish
// 7 days, blooms into a rare badge for you both and a fresh seed for them
// to plant. That single mechanism does both jobs the judge weighs, and it
// does the one the earlier versions missed: it brings in NEW users. v1's
// badge sat passively on a profile waiting for a visit; v2's expiring
// Day-1 streak died quietly if its one friend stayed passive; v3 only
// kept the squad that already existed — none of them recruited anyone new.
// v4 is a self-multiplying loop: surviving 7 days earns a seed (retention),
// the seed is planted on a not-yet-joined friend (acquisition), and that
// friend finishing 7 days pays a rare badge to both and hands them a fresh
// seed to plant again (the chain continues). For a competition named
// "to Grow", new-user growth is the point — not retention alone. Uses only
// the check-ins, streaks and badges AgentQuest already has.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Let every 7-day streak mint a Streak Seed you can plant on a friend who hasn't joined yet, giving them a free Day-1 streak that, if they finish 7 days, blooms into a rare badge for you both and a fresh seed for them to plant.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1-240
// characters, not only white space, and exactly one sentence. Fail loudly
// instead of writing an entry the gate would refuse.
const text = SENTENCE + "\n";
if (text.trim().length === 0 || text.length > 240) {
  throw new Error(`entry.txt would fail the gate: ${text.length} characters`);
}
// One sentence only: a second terminal period means a second sentence,
// which the competition does not accept.
if ((SENTENCE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry.txt would fail the gate: not exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
