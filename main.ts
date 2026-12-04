// Bitcoin Prediction Price Tomorrow — a make.fun entry.
// One line predicting tomorrow's Bitcoin price.
//
// This program copies entry.txt byte for byte into the output directory
// the harness provides. It uses only the Node standard library, makes no
// network calls, and always writes the same bytes.
//
// The forecast itself lives in entry.txt: a single BTC/USD close call for
// Dec 6, with the reasoning that backs it. This file never edits that text;
// it only moves it, unchanged, to where the harness expects it.
// Keeping the program this small is deliberate: fewer moving parts means
// the output cannot drift between runs, and anyone can audit the whole
// entry by reading one short file. Nothing here depends on the clock,
// the network, or the machine it runs on.
//
// Verified 2026-12-05: two local runs write byte-identical output.
//
// Try it locally with:
//   mkdir -p out
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath as fileToPath } from 'node:url';

const scriptDir = path.dirname(fileToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = path.join(scriptDir, 'entry.txt');

fs.mkdirSync(destination, { recursive: true });

// Read once, write once. If the source is missing the run fails loudly
// instead of emitting an empty file, so a bad bundle can never pass
// itself off as a valid entry.
fs.writeFileSync(path.join(destination, 'entry.txt'), fs.readFileSync(source));

// Deterministic: the same entry.txt in, the same bytes out, every run.
// No randomness, no timestamps, no network — output is fully reproducible.
