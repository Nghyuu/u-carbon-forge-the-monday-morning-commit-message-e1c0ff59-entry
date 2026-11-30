import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "fix: revert Friday's 'temporary' hotfix, which spent the weekend promoting itself to production and took the database down at 6am";

mkdirSync(outDir, { recursive: true });
const path = `${outDir}/entry.txt`;
writeFileSync(path, line, "utf8");
try {
  chmodSync(path, 0o644);
} catch {
  // chmod is best-effort; the file content is what matters
}
