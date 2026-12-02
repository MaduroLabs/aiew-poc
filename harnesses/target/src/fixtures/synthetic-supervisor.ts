import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";

function value(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const fixtureEntry = value("--fixture-entry");
const recordFile = value("--record-file");
const controllerRunId = value("--run-id");
const fixtureRunId = value("--fixture-run-id");
const selfExpiryMs = value("--self-expiry-ms");
if (!fixtureEntry || !recordFile || !controllerRunId || !fixtureRunId || !selfExpiryMs) {
  throw new Error("SUPERVISOR_ARGUMENTS_REQUIRED");
}

const fixture = spawn(process.execPath, [
  fixtureEntry,
  "--mode", "replacement-fixture",
  "--ready-file", `${recordFile}.fixture-ready`,
  "--run-id", fixtureRunId,
  "--self-expiry-ms", selfExpiryMs,
], { detached: true, stdio: "ignore" });
fixture.unref();
writeFileSync(recordFile, JSON.stringify({ runId: fixtureRunId, pid: fixture.pid, supervisorRunId: controllerRunId }));
setTimeout(() => process.exit(0), 100).unref();
