// Entry for make.fun bounty u-pucuys-one-line-office-joke-laugh-off-6a6d93c1: writes the one text entry to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), "Our office printer only works when nobody needs it, which makes it the most honest employee we have.", 'utf8');
