import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";

function value(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const fixtureEntry = value("--fixture-entry");
const recordFile = value("--record-file");
const runId = value("--run-id");
const selfExpiryMs = value("--self-expiry-ms");
if (!fixtureEntry || !recordFile || !runId || !selfExpiryMs) {
  throw new Error("SUPERVISOR_ARGUMENTS_REQUIRED");
}

const fixture = spawn(process.execPath, [
  fixtureEntry,
  "--mode", "replacement-fixture",
  "--ready-file", `${recordFile}.fixture-ready`,
  "--run-id", runId,
  "--self-expiry-ms", selfExpiryMs,
], { detached: true, stdio: "ignore" });
fixture.unref();
writeFileSync(recordFile, JSON.stringify({ runId, pid: fixture.pid }));
setTimeout(() => process.exit(0), 100).unref();
