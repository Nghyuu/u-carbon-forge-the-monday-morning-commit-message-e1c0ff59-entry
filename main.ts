// monday-commit-message entry: writes the one-line commit message to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only.

import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const COMMIT_MESSAGE =
  "fix: revert Friday's 'temporary' hotfix, which spent the weekend promoting itself to production and took the database down at 6am";

const OUTPUT_FILENAME = 'entry.txt';
const ENTRY_FILE_MODE = 0o644;

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error('MAKEFUN_OUTPUT_DIR is not set');
  }
  return dir;
}

function writeEntryFile(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, OUTPUT_FILENAME);
  writeFileSync(target, COMMIT_MESSAGE, 'utf8');
  try {
    chmodSync(target, ENTRY_FILE_MODE);
  } catch {
    // chmod is best-effort on filesystems that do not support it.
  }
}

const outputDir = resolveOutputDir();
writeEntryFile(outputDir);
