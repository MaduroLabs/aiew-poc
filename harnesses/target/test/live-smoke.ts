import { runLiveExperimentSuite } from "../src/supervision/live-experiment.js";

const result = await runLiveExperimentSuite();
console.log(JSON.stringify({
  platform: result.platform,
  nodeVersion: result.nodeVersion,
  durationMs: result.durationMs,
  passed: result.passed,
  cleanupVerified: result.cleanupVerified,
  cleanupState: result.cleanupState,
  cleanupReason: result.cleanupReason,
  observations: result.observations.map((observation) => ({
    name: observation.name,
    result: observation.result,
    details: observation.details,
    childExit: observation.childExit,
    stopOutcome: observation.stop?.outcome,
    signals: observation.stop?.signalAttempts.map((attempt) => ({ signal: attempt.signal, sent: attempt.sent })),
  })),
}, null, 2));

if (!result.passed) {
  process.exitCode = 1;
}
