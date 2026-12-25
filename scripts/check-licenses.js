/*
 * Fails when the committed THIRD-PARTY-LICENSES.md isn't up to date. Used by
 * the pre-push hook and by CI. It compares with the last commit, not the file
 * on disk: a list that is regenerated but not committed would still fail in CI.
 */
import { spawnSync } from "node:child_process";

const FILE = "THIRD-PARTY-LICENSES.md";

await import("./third-party-licenses.ts");

const { status } = spawnSync(
  "git",
  ["diff", "--stat", "--exit-code", "HEAD", "--", FILE],
  { stdio: "inherit" },
);

if (status !== 0) {
  console.error(`${FILE} was out of date and is now regenerated: commit it.`);
  process.exit(1);
}
