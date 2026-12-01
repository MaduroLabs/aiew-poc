import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const knowledgeDir = join(root, "docs", "knowledge");
const manifestPath = join(knowledgeDir, "SOURCE_MANIFEST.md");
const manifestBytes = readFileSync(manifestPath);
const approvedManifestSha256 = "7b63c1e0586fffba46ee010570c964402d75ecee3a67a103c78bef45e0efc3b5";
const manifestSha256 = createHash("sha256").update(manifestBytes).digest("hex");
if (manifestSha256 !== approvedManifestSha256) {
  throw new Error(`SOURCE_MANIFEST digest is not the approved v1.6 baseline: ${manifestSha256}`);
}
const manifest = manifestBytes.toString("utf8");
const version = manifest.match(/^Version:\s*([^·\n]+)/m)?.[1]?.trim();
if (version !== "1.6") {
  throw new Error(`expected SOURCE_MANIFEST v1.6, found ${version ?? "unknown"}`);
}

const rows = [...manifest.matchAll(/^\|\s+`([^`]+)`\s+\|[^|]+\|\s+(\d+)\s+\|\s+`([0-9a-f]{64})`\s+\|/gm)]
  .map((match) => ({ file: match[1], bytes: Number(match[2]), sha256: match[3] }));
if (rows.length === 0) {
  throw new Error("SOURCE_MANIFEST contains no canonical payload rows");
}

const expectedFiles = new Set([...rows.map((row) => row.file), "SOURCE_MANIFEST.md"]);
const actualFiles = new Set(readdirSync(knowledgeDir).filter((file) => statSync(join(knowledgeDir, file)).isFile()));
const unexpected = [...actualFiles].filter((file) => !expectedFiles.has(file));
const missing = [...expectedFiles].filter((file) => !actualFiles.has(file));
if (unexpected.length > 0 || missing.length > 0 || actualFiles.size !== expectedFiles.size) {
  throw new Error(`canonical file set mismatch; missing=${missing.join(",") || "none"}; unexpected=${unexpected.join(",") || "none"}`);
}

for (const row of rows) {
  const path = join(knowledgeDir, row.file);
  const bytes = readFileSync(path);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  if (bytes.length !== row.bytes || sha256 !== row.sha256) {
    throw new Error(`canonical mismatch ${row.file}: expected ${row.bytes}/${row.sha256}, found ${bytes.length}/${sha256}`);
  }
}

console.log(`source integrity PASS: manifest v${version}; ${rows.length} payload files plus SOURCE_MANIFEST.md; exact bytes and SHA-256 match`);
