// Boost-X entry carrier.
//
// The entry itself lives on X: four quote posts answering make.fun's
// newest posts, each carrying make.fun and the entrant's play code.
// This program has one job only — ferry POSTS.json from the repository
// root into the grader's output folder, byte for byte, so the house
// reads exactly the post addresses the entrant handed in.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const manifestName = 'POSTS.json';

const sourcePath = join(sourceDir, manifestName);
if (!existsSync(sourcePath)) {
  console.error(`boost-x carrier: ${manifestName} missing under ${sourceDir}`);
  process.exit(1);
}

// Guard the manifest's shape before ferrying it: the house refuses a
// list longer than four posts, and a malformed file earns nothing.
const manifest = JSON.parse(readFileSync(sourcePath, 'utf8')) as { posts?: unknown };
if (!Array.isArray(manifest.posts) || manifest.posts.length > 4) {
  console.error('boost-x carrier: POSTS.json must name at most four post addresses');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, manifestName));
