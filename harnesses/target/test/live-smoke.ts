import { runLiveExperimentSuite } from "../src/supervision/live-experiment.js";

const result = await runLiveExperimentSuite();
console.log(JSON.stringify({
  platform: result.platform,
  nodeVersion: result.nodeVersion,
  durationMs: result.durationMs,
  cleanupVerified: result.cleanupVerified,
  remainingFixturePids: result.remainingFixturePids,
  observations: result.observations.map((observation) => ({
    name: observation.name,
    result: observation.result,
    details: observation.details,
    stopOutcome: observation.stop?.outcome,
    signals: observation.stop?.signalAttempts.map((attempt) => ({ signal: attempt.signal, sent: attempt.sent })),
  })),
}, null, 2));

if (!result.cleanupVerified || result.observations.some((observation) => observation.result === "fail")) {
  process.exitCode = 1;
}
