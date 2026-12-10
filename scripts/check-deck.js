// Usage: node scripts/check-deck.js content/models/<file>.js
// Checks one deck file on its own, so writers can fix cards before the full test run.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { readdirSync } from 'node:fs';
import { validateModel } from '../src/core/content.js';
import categories from '../content/categories.js';

const file = process.argv[2];
if (!file) {
  process.stderr.write('Usage: node scripts/check-deck.js content/models/<file>.js\n');
  process.exit(2);
}

const deck = (await import(pathToFileURL(resolve(file)).href)).default;
const modelsDir = resolve('content/models');
const allIds = new Set();
for (const name of readdirSync(modelsDir).filter((n) => n.endsWith('.js'))) {
  try {
    const other = (await import(pathToFileURL(resolve(modelsDir, name)).href)).default;
    other.forEach((m) => allIds.add(m.id));
  } catch {
    // another writer's file may be half-written; cross-references are checked by npm test later
  }
}

const errors = deck.flatMap((m) => validateModel(m, categories));
const seen = new Set();
for (const m of deck) {
  if (seen.has(m.id)) errors.push(`[${m.id}] duplicate id in this file`);
  seen.add(m.id);
}
const unknownRefs = deck.flatMap((m) => (m.confusableWith ?? []).filter((id) => !allIds.has(id)).map((id) => `[${m.id}] confusableWith "${id}" not written yet (fine if another file will add it)`));

process.stdout.write(`${deck.length} cards checked in ${file}\n`);
unknownRefs.forEach((w) => process.stdout.write(`note: ${w}\n`));
if (errors.length) {
  errors.forEach((e) => process.stdout.write(`ERROR ${e}\n`));
  process.exit(1);
}
process.stdout.write('OK\n');
