import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";

interface Arguments {
  readonly mode: string;
  readonly readyFile: string;
  readonly runId: string;
  readonly selfExpiryMs: number;
  readonly terminationFile?: string;
  readonly childReadyFile?: string;
  readonly grandchildReadyFile?: string;
  readonly childRunId?: string;
  readonly grandchildRunId?: string;
  readonly escapedReadyFile?: string;
  readonly escapedRunId?: string;
}

function value(args: readonly string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

function parseArgs(): Arguments {
  const args = process.argv.slice(2);
  const mode = value(args, "--mode");
  const readyFile = value(args, "--ready-file");
  const runId = value(args, "--run-id");
  const selfExpiry = value(args, "--self-expiry-ms");
  if (!mode || !readyFile || !runId || !selfExpiry) {
    throw new Error("FIXTURE_ARGUMENTS_REQUIRED");
  }
  const selfExpiryMs = Number(selfExpiry);
  if (!Number.isFinite(selfExpiryMs) || selfExpiryMs <= 0 || selfExpiryMs > 30_000) {
    throw new Error("INVALID_SELF_EXPIRY");
  }
  const childReadyFile = value(args, "--child-ready-file");
  const grandchildReadyFile = value(args, "--grandchild-ready-file");
  const childRunId = value(args, "--child-run-id");
  const grandchildRunId = value(args, "--grandchild-run-id");
  const escapedReadyFile = value(args, "--escaped-ready-file");
  const escapedRunId = value(args, "--escaped-run-id");
  const terminationFile = value(args, "--termination-file");
  const optional = {
    ...(childReadyFile === undefined ? {} : { childReadyFile }),
    ...(grandchildReadyFile === undefined ? {} : { grandchildReadyFile }),
    ...(childRunId === undefined ? {} : { childRunId }),
    ...(grandchildRunId === undefined ? {} : { grandchildRunId }),
    ...(escapedReadyFile === undefined ? {} : { escapedReadyFile }),
    ...(escapedRunId === undefined ? {} : { escapedRunId }),
    ...(terminationFile === undefined ? {} : { terminationFile }),
  };
  return {
    mode,
    readyFile,
    runId,
    selfExpiryMs,
    ...optional,
  };
}

function spawnChild(argumentsForChild: readonly string[], detached: boolean): void {
  const child = spawn(process.execPath, [process.argv[1] ?? "", ...argumentsForChild], {
    detached,
    stdio: "ignore",
  });
  if (detached) {
    child.unref();
  }
}

const parsed = parseArgs();
writeFileSync(parsed.readyFile, JSON.stringify({ runId: parsed.runId, pid: process.pid, ppid: process.ppid, role: parsed.mode }));

if (parsed.mode === "graceful" || parsed.mode === "tree-parent" || parsed.mode === "tree-child" || parsed.mode === "escaped-parent") {
  process.once("SIGTERM", () => {
    if (parsed.mode === "graceful" && parsed.terminationFile) {
      writeFileSync(parsed.terminationFile, JSON.stringify({ runId: parsed.runId, pid: process.pid, signal: "SIGTERM", exitMode: "graceful" }));
    }
    process.exit(0);
  });
}

if (parsed.mode === "uncooperative") {
  process.on("SIGTERM", () => undefined);
}

if (parsed.mode === "tree-parent" && parsed.childReadyFile && parsed.grandchildReadyFile && parsed.childRunId && parsed.grandchildRunId) {
  spawnChild([
    "--mode", "tree-child", "--ready-file", parsed.childReadyFile, "--run-id", parsed.childRunId,
    "--grandchild-ready-file", parsed.grandchildReadyFile, "--grandchild-run-id", parsed.grandchildRunId,
    "--self-expiry-ms", String(parsed.selfExpiryMs),
  ], false);
}

if (parsed.mode === "tree-child" && parsed.grandchildReadyFile && parsed.grandchildRunId) {
  spawnChild([
    "--mode", "tree-grandchild", "--ready-file", parsed.grandchildReadyFile, "--run-id", parsed.grandchildRunId,
    "--self-expiry-ms", String(parsed.selfExpiryMs),
  ], false);
}

if (parsed.mode === "escaped-parent" && parsed.escapedReadyFile && parsed.escapedRunId) {
  spawnChild([
    "--mode", "escaped-child", "--ready-file", parsed.escapedReadyFile, "--run-id", parsed.escapedRunId,
    "--self-expiry-ms", String(parsed.selfExpiryMs),
  ], true);
}

setTimeout(() => {
  process.exit(0);
}, parsed.selfExpiryMs);
