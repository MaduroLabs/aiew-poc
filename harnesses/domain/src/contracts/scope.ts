import type { Operation, ResourceScope } from "./types.js";

function normalizePath(path: string): string | undefined {
  if (!path || path.startsWith("/") || path.includes("\\")) {
    return undefined;
  }
  const parts = path.split("/").filter((part) => part.length > 0 && part !== ".");
  if (parts.some((part) => part === "..")) {
    return undefined;
  }
  return parts.join("/") || ".";
}

function pathContained(parent: string, child: string): boolean {
  const normalizedParent = normalizePath(parent);
  const normalizedChild = normalizePath(child);
  if (!normalizedParent || !normalizedChild) {
    return false;
  }
  return normalizedParent === "."
    || normalizedChild === normalizedParent
    || normalizedChild.startsWith(`${normalizedParent}/`);
}

export function scopeContains(parent: ResourceScope, child: ResourceScope, childOperations: readonly Operation[], parentOperations: readonly Operation[]): boolean {
  const repositoriesContained = child.repositoryIds.every((repositoryId) => parent.repositoryIds.includes(repositoryId));
  const pathsContained = child.allowedPaths.every((childPath) => parent.allowedPaths.some((parentPath) => pathContained(parentPath, childPath)));
  const operationsContained = childOperations.every((operation) => parentOperations.includes(operation));
  return repositoriesContained
    && pathsContained
    && operationsContained
    && child.behaviorScopeRef === parent.behaviorScopeRef
    && child.targetBinding === parent.targetBinding;
}

export function scopeAllows(
  scope: ResourceScope,
  operations: readonly Operation[],
  repositoryId: string,
  path: string,
  operation: Operation,
): boolean {
  return operations.includes(operation)
    && scope.repositoryIds.includes(repositoryId)
    && scope.allowedPaths.some((allowedPath) => pathContained(allowedPath, path));
}

export function isSafeRelativePath(path: string): boolean {
  return normalizePath(path) !== undefined;
}
