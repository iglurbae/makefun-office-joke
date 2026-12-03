// Entry for make.fun bounty u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.
//
// The joke: the daily standup exists to surface blockers, yet its social
// contract forbids naming one while the blocker is standing in the circle.
// Fifteen minutes of "no blockers" next to the person doing the blocking.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Our standup is fifteen minutes long, which is exactly how long it takes everyone to say "no blockers" while standing next to the person blocking them.';

// The bounty gate: one line, 1–200 characters. Also reject leading or
// trailing whitespace — a joke padded with spaces is still a failed entry
// if the grader trims differently than we do.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1..200`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error('entry must be a single line');
  }
  if (text !== text.trim()) {
    throw new Error('entry must not have leading or trailing whitespace');
  }
}

checkGate(ENTRY);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
