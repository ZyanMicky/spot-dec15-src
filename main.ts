// Glasshouse Pairs — hand-in program for make.fun's spot-the-difference bounty.
//
// The playable game lives under game/ as plain static files (index.html plus
// three small modules: scenes, paint, audio and the main flow). This program
// copies game/ and screenshots/ beside itself into the output directory and
// writes dossier.json with the kit library's buildDossier, so the dossier the
// judge reads is exactly the one the gate rebuilds from the same files.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps from the bounty gate: dossier text 160 KiB, at most 4 screenshots of
// 256 KiB, game/ at most 993 entries and 48 MiB.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// The eight dioramas this entry ships, named here so a reader of the hand-in
// program can see the game's shape without opening the browser code.
const DIORAMAS = [
  'Orchid House',
  'Fern Grotto',
  'Desert Dome',
  'Pond House',
  'The Herbarium',
  'Citrus Court',
  'Mushroom Cellar',
  'Rooftop Garden',
] as const;
const DIFFERENCES_PER_DIORAMA = 7;

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) {
    throw new Error(`main.ts: ${name}/ is missing beside main.ts; nothing handed in`);
  }
  cpSync(from, join(out, name), { recursive: true });
}

function handIn(): void {
  mkdirSync(out, { recursive: true });
  copyTree('game');
  copyTree('screenshots');
  const dossier = buildDossier(out, CAPS);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const hunt = `${DIORAMAS.length} dioramas × ${DIFFERENCES_PER_DIORAMA} differences`;
  console.log(`Glasshouse Pairs handed in: ${hunt}, dossier ${dossier.length} bytes`);
}

handIn();
