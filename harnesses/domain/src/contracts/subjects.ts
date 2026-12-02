export interface ExplorationRef {
  readonly kind: "exploration";
  readonly conversationId: string;
  readonly projectId: string;
}

export interface TaskRevisionRef {
  readonly kind: "task-revision";
  readonly taskId: string;
  readonly revision: number;
  readonly projectId: string;
}

export type ExecutionSubject = ExplorationRef | TaskRevisionRef;

export function explorationRef(conversationId: string, projectId: string): ExplorationRef {
  if (!conversationId || !projectId) {
    throw new Error("EXPLORATION_ID_REQUIRED");
  }
  return { kind: "exploration", conversationId, projectId };
}

export function taskRevisionRef(taskId: string, revision: number, projectId: string): TaskRevisionRef {
  if (!taskId || !projectId || !Number.isSafeInteger(revision) || revision < 1) {
    throw new Error("TASK_REVISION_REQUIRED");
  }
  return { kind: "task-revision", taskId, revision, projectId };
}

export function subjectKey(subject: ExecutionSubject): string {
  return subject.kind === "exploration"
    ? `exploration:${subject.projectId}:${subject.conversationId}`
    : `task-revision:${subject.projectId}:${subject.taskId}:${subject.revision}`;
}

export function sameSubject(left: ExecutionSubject, right: ExecutionSubject): boolean {
  if (left.kind !== right.kind) {
    return false;
  }
  if (left.kind === "exploration" && right.kind === "exploration") {
    return left.projectId === right.projectId && left.conversationId === right.conversationId;
  }
  if (left.kind === "task-revision" && right.kind === "task-revision") {
    return left.projectId === right.projectId
      && left.taskId === right.taskId
      && left.revision === right.revision;
  }
  return false;
}

export function managedTaskId(subject: ExecutionSubject): string | undefined {
  return subject.kind === "task-revision" ? subject.taskId : undefined;
}
